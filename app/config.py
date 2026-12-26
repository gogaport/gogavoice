from __future__ import annotations

import os
import tempfile
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

ALLOWED_EXTENSIONS: frozenset[str] = frozenset(
    {
        "mp3",
        "wav",
        "m4a",
        "ogg",
        "opus",
        "flac",
        "aac",
        "webm",
        "mp4",
        "mkv",
        "mov",
        "amr",
        "3gp",
    }
)

SUPPORTED_LANGUAGES: tuple[dict[str, str], ...] = (
    {"code": "auto", "label_ru": "Автоопределение", "label_en": "Auto-detect"},
    {"code": "ru", "label_ru": "Русский", "label_en": "Russian"},
    {"code": "en", "label_ru": "Английский", "label_en": "English"},
    {"code": "uk", "label_ru": "Украинский", "label_en": "Ukrainian"},
    {"code": "es", "label_ru": "Испанский", "label_en": "Spanish"},
    {"code": "de", "label_ru": "Немецкий", "label_en": "German"},
    {"code": "fr", "label_ru": "Французский", "label_en": "French"},
    {"code": "it", "label_ru": "Итальянский", "label_en": "Italian"},
    {"code": "pt", "label_ru": "Португальский", "label_en": "Portuguese"},
    {"code": "pl", "label_ru": "Польский", "label_en": "Polish"},
    {"code": "tr", "label_ru": "Турецкий", "label_en": "Turkish"},
    {"code": "zh", "label_ru": "Китайский", "label_en": "Chinese"},
    {"code": "ja", "label_ru": "Японский", "label_en": "Japanese"},
    {"code": "ko", "label_ru": "Корейский", "label_en": "Korean"},
)

SUPPORTED_LANGUAGE_CODES: frozenset[str] = frozenset(item["code"] for item in SUPPORTED_LANGUAGES)

QUALITY_BEAM_SIZES: dict[str, int] = {
    "fast": 1,
    "accurate": 5,
}

EXPORT_FORMATS: tuple[str, ...] = ("txt", "txt_ts", "srt", "vtt", "md", "json")


def _env_int(name: str, default: int, minimum: int = 0) -> int:
    raw = os.getenv(name, "").strip()
    if not raw:
        return default
    try:
        val = int(raw)
    except ValueError:
        return default
    return max(minimum, val)


@dataclass(frozen=True)
class Settings:
    whisper_model: str = "small"
    whisper_device: str = "cpu"
    whisper_compute_type: str = "int8"
    whisper_cpu_threads: int = 0
    whisper_model_dir: str = "/data/models"
    max_file_size_mb: int = 200
    max_duration_sec: int = 7200
    max_concurrent_jobs: int = 2
    job_ttl_sec: int = 1800
    rate_limit_per_min: int = 20
    yt_cookies_file: str = ""
    yt_cookies_base64: str = ""
    yt_cookies_content: str = ""
    cors_origins_raw: str = "*"
    port: int = 8001
    download_timeout_sec: int = 300
    ffmpeg_timeout_sec: int = 300
    temp_dir: str = ""

    @property
    def max_file_size_bytes(self) -> int:
        return self.max_file_size_mb * 1024 * 1024

    @property
    def cors_origins(self) -> list[str]:
        raw = self.cors_origins_raw.strip()
        if not raw or raw == "*":
            return ["*"]
        return [origin.strip() for origin in raw.split(",") if origin.strip()]

    @property
    def jobs_temp_root(self) -> Path:
        if self.temp_dir.strip():
            return Path(self.temp_dir.strip())
        return Path(tempfile.gettempdir()) / "gogavoice_jobs"

    def public_config(self) -> dict:
        return {
            "service": "gogaVoice",
            "whisper_model": self.whisper_model,
            "max_file_size_mb": self.max_file_size_mb,
            "max_duration_sec": self.max_duration_sec,
            "max_concurrent_jobs": self.max_concurrent_jobs,
            "job_ttl_sec": self.job_ttl_sec,
            "allowed_extensions": sorted(ALLOWED_EXTENSIONS),
            "languages": list(SUPPORTED_LANGUAGES),
            "quality_modes": list(QUALITY_BEAM_SIZES.keys()),
            "export_formats": list(EXPORT_FORMATS),
        }

    @classmethod
    def from_env(cls) -> "Settings":
        return cls(
            whisper_model=os.getenv("WHISPER_MODEL", "small").strip() or "small",
            whisper_device=os.getenv("WHISPER_DEVICE", "cpu").strip() or "cpu",
            whisper_compute_type=os.getenv("WHISPER_COMPUTE_TYPE", "int8").strip() or "int8",
            whisper_cpu_threads=_env_int("WHISPER_CPU_THREADS", 0, minimum=0),
            whisper_model_dir=os.getenv("WHISPER_MODEL_DIR", "/data/models").strip() or "/data/models",
            max_file_size_mb=_env_int("MAX_FILE_SIZE_MB", 200, minimum=1),
            max_duration_sec=_env_int("MAX_DURATION_SEC", 7200, minimum=10),
            max_concurrent_jobs=_env_int("MAX_CONCURRENT_JOBS", 2, minimum=1),
            job_ttl_sec=_env_int("JOB_TTL_SEC", 1800, minimum=60),
            rate_limit_per_min=_env_int("RATE_LIMIT_PER_MIN", 20, minimum=0),
            yt_cookies_file=os.getenv("YT_COOKIES_FILE", "").strip(),
            yt_cookies_base64=os.getenv("YT_COOKIES_BASE64", "").strip(),
            yt_cookies_content=os.getenv("YT_COOKIES_CONTENT", "").strip(),
            cors_origins_raw=os.getenv("CORS_ORIGINS", "*").strip() or "*",
            port=_env_int("PORT", 8001, minimum=1),
            download_timeout_sec=_env_int("DOWNLOAD_TIMEOUT_SEC", 300, minimum=15),
            ffmpeg_timeout_sec=_env_int("FFMPEG_TIMEOUT_SEC", 300, minimum=15),
            temp_dir=os.getenv("TEMP_DIR", "").strip(),
        )


settings = Settings.from_env()
