from __future__ import annotations

import json
import subprocess
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.downloader import normalize_audio
from app.main import create_app
from app.transcriber import WhisperTranscriber


@dataclass
class _FakeWord:
    start: float
    end: float
    word: str
    probability: float = 0.95


@dataclass
class _FakeSegment:
    start: float
    end: float
    text: str
    words: list[_FakeWord]


@dataclass
class _FakeInfo:
    language: str = "ru"
    language_probability: float = 0.97
    duration: float = 1.5


class _FakeWhisperModel:
    def __init__(self) -> None:
        self.calls: list[dict[str, Any]] = []

    def transcribe(self, audio_path: str, **kwargs: Any):
        self.calls.append({"audio_path": audio_path, **kwargs})
        segments = [
            _FakeSegment(
                start=0.0,
                end=0.75,
                text=" Привет, мир!",
                words=[_FakeWord(0.0, 0.4, "Привет,"), _FakeWord(0.41, 0.75, " мир!")],
            ),
            _FakeSegment(
                start=0.8,
                end=1.5,
                text=" Тест расшифровки gogaVoice.",
                words=[_FakeWord(0.8, 1.5, "Тест расшифровки gogaVoice.")],
            ),
        ]
        return iter(segments), _FakeInfo()


def _make_wav_bytes(tmp_path: Path, name: str = "tone.wav", duration: float = 1.5) -> bytes:
    target = tmp_path / name
    subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "lavfi",
            "-i",
            f"sine=frequency=520:duration={duration}",
            str(target),
        ],
        check=True,
    )
    return target.read_bytes()


def _wait_for_terminal(client: TestClient, job_id: str, timeout: float = 10.0) -> dict[str, Any]:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        resp = client.get(f"/api/jobs/{job_id}")
        assert resp.status_code == 200
        data = resp.json()
        if data["status"] in ("done", "error"):
            return data
        time.sleep(0.05)
    raise AssertionError(f"Job {job_id} did not finish within {timeout}s")


@pytest.fixture()
def test_env(tmp_path: Path):
    fake_model = _FakeWhisperModel()
    cfg = Settings(
        whisper_model="small",
        whisper_model_dir=str(tmp_path / "models"),
        max_file_size_mb=5,
        max_duration_sec=60,
        max_concurrent_jobs=2,
        job_ttl_sec=300,
        rate_limit_per_min=50,
        temp_dir=str(tmp_path / "jobs"),
    )
    transcriber = WhisperTranscriber(cfg, model_factory=lambda *args: fake_model)

    wav_fixture = _make_wav_bytes(tmp_path, "url_fixture.wav", duration=1.4)

    def fake_url_downloader(raw_url: str, work_dir: Path, settings: Settings, progress_cb=None, stage_cb=None, cancel_check=None):
        if progress_cb:
            progress_cb(50.0, "downloading")
            progress_cb(100.0, "downloading")
        if stage_cb:
            stage_cb("preparing")
        raw = work_dir / "source.wav"
        raw.write_bytes(wav_fixture)
        return normalize_audio(raw, work_dir, title="YouTube Demo", max_duration_sec=settings.max_duration_sec)

    app = create_app(app_settings=cfg, transcriber=transcriber, url_downloader=fake_url_downloader)
    with TestClient(app) as client:
        yield client, fake_model, cfg, tmp_path


def test_health_config_and_frontend_index(test_env):
    client, _, _, _ = test_env

    r_health = client.get("/api/health")
    assert r_health.status_code == 200
    assert r_health.json()["status"] == "ok"
    assert r_health.json()["service"] == "gogavoice"

    r_cfg = client.get("/api/config")
    assert r_cfg.status_code == 200
    body = r_cfg.json()
    assert body["max_file_size_mb"] == 5
    assert "opus" in body["allowed_extensions"]
    assert any(lang["code"] == "ru" for lang in body["languages"])

    r_root = client.get("/")
    assert r_root.status_code == 200
    assert "gogaVoice" in r_root.text


def test_upload_end_to_end_sse_range_patch_export_delete(test_env):
    client, fake_model, _, tmp_path = test_env
    wav_bytes = _make_wav_bytes(tmp_path, "voice_note.wav", duration=1.5)

    r_create = client.post(
        "/api/jobs/upload",
        files={"file": ("голосовое.wav", wav_bytes, "audio/wav")},
        data={"language": "auto", "quality": "accurate", "vad_filter": "true"},
    )
    assert r_create.status_code == 202
    job_id = r_create.json()["id"]

    # Stream SSE events (replays status + segments + done cleanly)
    sse_events: list[tuple[str, dict[str, Any]]] = []
    with client.stream("GET", f"/api/jobs/{job_id}/events") as sse_resp:
        assert sse_resp.status_code == 200
        assert "text/event-stream" in sse_resp.headers["content-type"]
        event_name = ""
        for line in sse_resp.iter_lines():
            if line.startswith("event: "):
                event_name = line[len("event: ") :].strip()
            elif line.startswith("data: "):
                sse_events.append((event_name, json.loads(line[len("data: ") :])))

    event_names = [e[0] for e in sse_events]
    assert "status" in event_names
    assert "segment" in event_names
    assert "done" in event_names

    # Verify Whisper options were passed properly
    assert len(fake_model.calls) == 1
    assert fake_model.calls[0]["beam_size"] == 5
    assert fake_model.calls[0]["language"] is None
    assert fake_model.calls[0]["vad_filter"] is True

    # Verify full job JSON
    job_data = _wait_for_terminal(client, job_id)
    assert job_data["status"] == "done"
    assert job_data["language_detected"] == "ru"
    assert job_data["has_audio"] is True
    assert len(job_data["segments"]) == 2
    assert job_data["segments"][0]["text"] == "Привет, мир!"

    # Verify audio streaming + HTTP Range seeking
    r_full = client.get(f"/api/jobs/{job_id}/audio")
    assert r_full.status_code == 200
    assert r_full.headers["accept-ranges"] == "bytes"
    total_size = len(r_full.content)
    assert total_size > 1024

    r_part = client.get(f"/api/jobs/{job_id}/audio", headers={"Range": "bytes=0-1023"})
    assert r_part.status_code == 206
    assert r_part.headers["content-range"] == f"bytes 0-1023/{total_size}"
    assert len(r_part.content) == 1024
    assert r_part.content == r_full.content[:1024]

    r_suffix = client.get(f"/api/jobs/{job_id}/audio", headers={"Range": "bytes=-256"})
    assert r_suffix.status_code == 206
    assert len(r_suffix.content) == 256
    assert r_suffix.content == r_full.content[-256:]

    r_oob = client.get(f"/api/jobs/{job_id}/audio", headers={"Range": f"bytes={total_size + 50}-"})
    assert r_oob.status_code == 416

    # Inline edit segment before export
    r_patch = client.patch(
        f"/api/jobs/{job_id}/segments",
        json={"segments": [{"id": 0, "text": "Привет, gogaVoice!"}]},
    )
    assert r_patch.status_code == 200
    assert r_patch.json()["segments"][0]["text"] == "Привет, gogaVoice!"

    # Export all 6 formats and verify edited text is present
    for fmt in ("txt", "txt_ts", "srt", "vtt", "md", "json"):
        r_exp = client.get(f"/api/jobs/{job_id}/export", params={"format": fmt})
        assert r_exp.status_code == 200
        assert "attachment;" in r_exp.headers["content-disposition"]
        assert "Привет, gogaVoice!" in r_exp.text

    # Delete job and verify disk cleanup + 404 afterwards
    work_dir = tmp_path / "jobs" / f"job_{job_id}"
    assert work_dir.is_dir()

    r_del = client.delete(f"/api/jobs/{job_id}")
    assert r_del.status_code == 200
    assert r_del.json() == {"deleted": True, "id": job_id}
    assert not work_dir.exists()
    assert client.get(f"/api/jobs/{job_id}").status_code == 404


def test_url_job_and_validation(test_env):
    client, _, _, _ = test_env

    # SSRF / invalid URL rejected immediately
    r_bad = client.post("/api/jobs/url", json={"url": "http://127.0.0.1:8001/secret"})
    assert r_bad.status_code == 400

    # Valid URL runs through downloader -> transcriber
    r_ok = client.post(
        "/api/jobs/url",
        json={"url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ", "language": "ru", "quality": "fast"},
    )
    assert r_ok.status_code == 202
    job_id = r_ok.json()["id"]

    job_data = _wait_for_terminal(client, job_id)
    assert job_data["status"] == "done"
    assert job_data["title"] == "YouTube Demo"
    assert len(job_data["segments"]) == 2


def test_upload_validation_errors(test_env):
    client, _, _, _ = test_env

    # Unsupported extension
    r_ext = client.post(
        "/api/jobs/upload",
        files={"file": ("script.py", b"print(1)", "text/plain")},
    )
    assert r_ext.status_code == 400

    # Empty file
    r_empty = client.post(
        "/api/jobs/upload",
        files={"file": ("empty.mp3", b"", "audio/mpeg")},
    )
    assert r_empty.status_code == 400

    # Exceeds MAX_FILE_SIZE_MB (5 MB in test_env)
    oversized = b"\x00" * (5 * 1024 * 1024 + 1024)
    r_big = client.post(
        "/api/jobs/upload",
        files={"file": ("huge.mp3", oversized, "audio/mpeg")},
    )
    assert r_big.status_code == 413


def test_rate_limiting(tmp_path: Path):
    cfg = Settings(
        whisper_model="small",
        whisper_model_dir=str(tmp_path / "models"),
        rate_limit_per_min=2,
        temp_dir=str(tmp_path / "jobs"),
    )
    transcriber = WhisperTranscriber(cfg, model_factory=lambda *args: _FakeWhisperModel())
    app = create_app(app_settings=cfg, transcriber=transcriber)

    with TestClient(app) as client:
        # First 2 requests from same IP pass rate limit (rejected as 400 for bad URL, not 429)
        headers = {"X-Forwarded-For": "203.0.113.42"}
        assert client.post("/api/jobs/url", json={"url": "http://localhost/x"}, headers=headers).status_code == 400
        assert client.post("/api/jobs/url", json={"url": "http://localhost/x"}, headers=headers).status_code == 400

        # 3rd request within 60s must be rate-limited with 429 + Retry-After
        r_limited = client.post("/api/jobs/url", json={"url": "http://localhost/x"}, headers=headers)
        assert r_limited.status_code == 429
        assert "retry-after" in r_limited.headers


def test_invalid_options_and_ttl_cleanup(test_env):
    client, _, cfg, tmp_path = test_env
    wav_bytes = _make_wav_bytes(tmp_path, "ttl_sample.wav", duration=1.0)

    # Invalid language & quality rejected
    r_bad_lang = client.post(
        "/api/jobs/upload",
        files={"file": ("clip.wav", wav_bytes, "audio/wav")},
        data={"language": "klingon", "quality": "fast"},
    )
    assert r_bad_lang.status_code == 400

    r_bad_qual = client.post("/api/jobs/url", json={"url": "https://example.com/a.mp3", "quality": "ultra"})
    assert r_bad_qual.status_code == 400

    # Create valid job, verify unsupported export format returns 400
    r_ok = client.post(
        "/api/jobs/upload",
        files={"file": ("clip.wav", wav_bytes, "audio/wav")},
    )
    assert r_ok.status_code == 202
    job_id = r_ok.json()["id"]
    _wait_for_terminal(client, job_id)

    assert client.get(f"/api/jobs/{job_id}/export", params={"format": "pdf"}).status_code == 400

    # Simulate TTL expiration and verify cleanup deletes job + temp files
    manager = client.app.state.job_manager
    job = manager.get_job(job_id)
    work_dir = job.work_dir
    assert work_dir.is_dir()
    job.updated_at = time.time() - (cfg.job_ttl_sec + 10)

    removed = manager.cleanup_expired_jobs()
    assert removed == 1
    assert not work_dir.exists()
    assert client.get(f"/api/jobs/{job_id}").status_code == 404


def test_transcriber_caches_model_instance(tmp_path: Path):
    calls = 0

    def factory(*args):
        nonlocal calls
        calls += 1
        return _FakeWhisperModel()

    cfg = Settings(whisper_model="small", whisper_model_dir=str(tmp_path / "models"))
    transcriber = WhisperTranscriber(cfg, model_factory=factory)
    m1 = transcriber.get_model()
    m2 = transcriber.get_model()
    assert m1 is m2
    assert calls == 1

