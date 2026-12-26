from __future__ import annotations

import asyncio
import re
import shutil
from collections.abc import Iterator
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, StreamingResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.config import EXPORT_FORMATS, Settings, settings as default_settings
from app.downloader import (
    DownloadError,
    download_from_url,
    resolve_yt_cookies_file,
    validate_upload_filename,
)
from app.exporter import content_disposition_header, export_transcript, sanitize_filename
from app.jobs import JobManager, validate_job_options
from app.transcriber import WhisperTranscriber

ROOT_DIR = Path(__file__).resolve().parent.parent
WEB_DIR = ROOT_DIR / "web"
CHUNK_SIZE = 64 * 1024
_RANGE_RE = re.compile(r"^bytes=(\d*)-(\d*)$")


class UrlJobRequest(BaseModel):
    url: str = Field(..., min_length=1, max_length=2048)
    language: str = "auto"
    quality: str = "fast"
    vad_filter: bool = True


class SegmentEditItem(BaseModel):
    id: int = Field(..., ge=0)
    text: str


class SegmentPatchRequest(BaseModel):
    segments: list[SegmentEditItem] = Field(..., min_length=1)


def _client_ip(request: Request) -> str:
    xff = (request.headers.get("x-forwarded-for") or "").strip()
    if xff:
        return xff.split(",")[0].strip()
    x_real = (request.headers.get("x-real-ip") or "").strip()
    if x_real:
        return x_real
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def _parse_byte_range(range_header: str, file_size: int) -> tuple[int, int]:
    """Parse an HTTP single byte Range header, returning inclusive (start, end)."""
    header = range_header.strip()
    match = _RANGE_RE.match(header)
    if not match:
        raise ValueError("Invalid Range header")

    start_str, end_str = match.groups()
    if not start_str and not end_str:
        raise ValueError("Empty Range header")

    if not start_str:
        # Suffix byte range: bytes=-N
        suffix_len = int(end_str)
        if suffix_len <= 0:
            raise ValueError("Invalid suffix range")
        start = max(0, file_size - suffix_len)
        end = file_size - 1
        return start, end

    start = int(start_str)
    if start >= file_size:
        raise ValueError("Range start past EOF")

    end = int(end_str) if end_str else file_size - 1
    end = min(end, file_size - 1)
    if end < start:
        raise ValueError("Range end before start")
    return start, end


def _iter_file_range(path: Path, start: int, end: int) -> Iterator[bytes]:
    remaining = end - start + 1
    with path.open("rb") as fh:
        fh.seek(start)
        while remaining > 0:
            chunk = fh.read(min(CHUNK_SIZE, remaining))
            if not chunk:
                break
            remaining -= len(chunk)
            yield chunk


def create_app(
    app_settings: Settings | None = None,
    transcriber: WhisperTranscriber | None = None,
    url_downloader: Any = download_from_url,
) -> FastAPI:
    cfg = app_settings or default_settings
    whisper = transcriber or WhisperTranscriber(cfg)
    manager = JobManager(cfg, whisper, url_downloader=url_downloader)

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        manager.cleanup_stale_temp_dirs(max_age_sec=0)

        async def _periodic_cleanup() -> None:
            while True:
                try:
                    await asyncio.sleep(60.0)
                    manager.cleanup_expired_jobs()
                    manager.cleanup_stale_temp_dirs(max_age_sec=float(cfg.job_ttl_sec))
                except asyncio.CancelledError:
                    break
                except Exception:
                    continue

        cleanup_task = asyncio.create_task(_periodic_cleanup())
        try:
            yield
        finally:
            cleanup_task.cancel()
            try:
                await cleanup_task
            except asyncio.CancelledError:
                pass
            await manager.shutdown()

    application = FastAPI(title="gogaVoice", version="1.0.0", lifespan=lifespan)
    application.state.settings = cfg
    application.state.job_manager = manager

    application.add_middleware(
        CORSMiddleware,
        allow_origins=cfg.cors_origins,
        allow_credentials=False,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["Content-Disposition", "Content-Range", "Accept-Ranges"],
    )

    @application.get("/api/health")
    async def health() -> dict[str, Any]:
        return {
            "status": "ok",
            "service": "gogavoice",
            "model": cfg.whisper_model,
            "active_jobs": manager.active_job_count,
            "yt_cookies": bool(resolve_yt_cookies_file(cfg)),
        }

    @application.get("/api/config")
    async def public_config() -> dict[str, Any]:
        return cfg.public_config()

    @application.post("/api/jobs/upload", status_code=202)
    async def create_upload_job(
        request: Request,
        file: UploadFile = File(...),
        language: str = Form("auto"),
        quality: str = Form("fast"),
        vad_filter: bool = Form(True),
    ) -> dict[str, Any]:
        manager.rate_limiter.check("job", _client_ip(request), cfg.rate_limit_per_min)
        validate_job_options(language, quality)

        original_filename = file.filename or ""
        try:
            _, ext = validate_upload_filename(original_filename)
        except DownloadError as exc:
            await file.close()
            raise HTTPException(status_code=exc.status_code, detail=exc.message) from exc

        job_id = manager.new_job_id()
        work_dir = manager.make_work_dir(job_id)
        upload_path = work_dir / f"upload.{ext}"
        max_bytes = cfg.max_file_size_bytes
        total_written = 0

        try:
            with upload_path.open("wb") as out:
                while True:
                    chunk = await file.read(CHUNK_SIZE)
                    if not chunk:
                        break
                    total_written += len(chunk)
                    if total_written > max_bytes:
                        raise HTTPException(
                            status_code=413,
                            detail=f"Файл превышает максимальный размер ({cfg.max_file_size_mb} МБ).",
                        )
                    out.write(chunk)
        except Exception:
            shutil.rmtree(work_dir, ignore_errors=True)
            raise
        finally:
            await file.close()

        if total_written == 0:
            shutil.rmtree(work_dir, ignore_errors=True)
            raise HTTPException(status_code=400, detail="Загруженный файл пуст.")

        job = manager.create_upload_job(
            job_id=job_id,
            work_dir=work_dir,
            upload_path=upload_path,
            original_filename=original_filename,
            language=language,
            quality=quality,
            vad_filter=vad_filter,
        )
        return job.to_dict()

    @application.post("/api/jobs/url", status_code=202)
    async def create_url_job(request: Request, payload: UrlJobRequest) -> dict[str, Any]:
        manager.rate_limiter.check("job", _client_ip(request), cfg.rate_limit_per_min)
        job = manager.create_url_job(
            raw_url=payload.url,
            language=payload.language,
            quality=payload.quality,
            vad_filter=payload.vad_filter,
        )
        return job.to_dict()

    @application.get("/api/jobs/{job_id}")
    async def get_job(job_id: str) -> dict[str, Any]:
        job = manager.get_job(job_id)
        return job.to_dict()

    @application.get("/api/jobs/{job_id}/events")
    async def stream_job_events(job_id: str) -> StreamingResponse:
        manager.get_job(job_id)  # Ensure 404 before opening stream
        return StreamingResponse(
            manager.subscribe(job_id),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache, no-transform",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            },
        )

    @application.get("/api/jobs/{job_id}/audio")
    async def stream_job_audio(job_id: str, request: Request) -> Response:
        job = manager.get_job(job_id)
        if not job.playback_path or not job.playback_path.is_file():
            raise HTTPException(status_code=404, detail="Аудиофайл ещё не готов или недоступен.")

        audio_path = job.playback_path
        file_size = audio_path.stat().st_size
        if file_size <= 0:
            raise HTTPException(status_code=404, detail="Аудиофайл пуст.")

        range_header = request.headers.get("range")
        if range_header:
            try:
                start, end = _parse_byte_range(range_header, file_size)
            except ValueError:
                return Response(
                    status_code=416,
                    headers={
                        "Content-Range": f"bytes */{file_size}",
                        "Accept-Ranges": "bytes",
                    },
                )
            content_length = end - start + 1
            return StreamingResponse(
                _iter_file_range(audio_path, start, end),
                status_code=206,
                media_type=job.playback_mime,
                headers={
                    "Accept-Ranges": "bytes",
                    "Content-Range": f"bytes {start}-{end}/{file_size}",
                    "Content-Length": str(content_length),
                    "Cache-Control": f"private, max-age={cfg.job_ttl_sec}",
                },
            )

        return StreamingResponse(
            _iter_file_range(audio_path, 0, file_size - 1),
            status_code=200,
            media_type=job.playback_mime,
            headers={
                "Accept-Ranges": "bytes",
                "Content-Length": str(file_size),
                "Cache-Control": f"private, max-age={cfg.job_ttl_sec}",
            },
        )

    @application.patch("/api/jobs/{job_id}/segments")
    async def patch_segments(job_id: str, payload: SegmentPatchRequest) -> dict[str, Any]:
        updates = [{"id": item.id, "text": item.text} for item in payload.segments]
        segments = manager.update_segments(job_id, updates)
        return {"id": job_id, "segments": segments}

    @application.get("/api/jobs/{job_id}/export")
    async def export_job(
        job_id: str,
        format: str = Query("txt", alias="format"),
    ) -> Response:
        job = manager.get_job(job_id)
        if format.strip().lower() not in EXPORT_FORMATS:
            raise HTTPException(
                status_code=400,
                detail=f"Неподдерживаемый формат экспорта: {format}. Доступны: {', '.join(EXPORT_FORMATS)}.",
            )
        if job.status not in ("done", "transcribing") and not job.segments:
            raise HTTPException(status_code=409, detail="Расшифровка ещё не завершена.")

        content, media_type, ext = export_transcript(
            format,
            job.segments,
            title=job.title,
            language=job.language_detected or job.language_requested,
            duration=job.duration or 0.0,
            language_probability=job.language_probability,
        )
        suffix = "_timestamps" if format.strip().lower() == "txt_ts" else ""
        filename = f"{sanitize_filename(job.title)}{suffix}.{ext}"
        return Response(
            content=content,
            media_type=media_type,
            headers={
                "Content-Disposition": content_disposition_header(filename),
                "Cache-Control": "no-store",
            },
        )

    @application.delete("/api/jobs/{job_id}")
    async def delete_job(job_id: str) -> dict[str, Any]:
        await manager.delete_job(job_id)
        return {"deleted": True, "id": job_id}

    if WEB_DIR.is_dir():
        application.mount("/", StaticFiles(directory=str(WEB_DIR), html=True), name="web")

    return application


app = create_app()
