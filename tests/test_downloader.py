from __future__ import annotations

import subprocess
from pathlib import Path

import pytest

from app.downloader import (
    DownloadError,
    normalize_audio,
    prepare_uploaded_file,
    probe_duration,
    validate_upload_filename,
    validate_url,
)


def _generate_tone(path: Path, duration: float = 1.5, codec_args: list[str] | None = None) -> Path:
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-f",
        "lavfi",
        "-i",
        f"sine=frequency=440:duration={duration}",
        *(codec_args or []),
        str(path),
    ]
    subprocess.run(cmd, check=True)
    return path


def _probe_stream(path: Path) -> tuple[int, int]:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "a:0",
            "-show_entries",
            "stream=sample_rate,channels",
            "-of",
            "csv=p=0",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    sr_str, ch_str = proc.stdout.strip().split(",")
    return int(sr_str), int(ch_str)


@pytest.mark.parametrize(
    "good_url",
    [
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        "https://youtu.be/dQw4w9WgXcQ",
        "https://www.tiktok.com/@user/video/123456",
        "https://cdn.example.com/podcast/ep1.mp3",
    ],
)
def test_validate_url_accepts_public_urls(good_url: str):
    assert validate_url(good_url) == good_url


@pytest.mark.parametrize(
    "bad_url",
    [
        "",
        "   ",
        "-o /tmp/evil",
        "ftp://example.com/file.mp3",
        "file:///etc/passwd",
        "http://localhost:8001/api/health",
        "http://127.0.0.1:8000/secret",
        "http://192.168.1.10/audio.mp3",
        "http://10.0.0.5/audio.mp3",
        "http://169.254.169.254/latest/meta-data/",
        "http://[::1]:8001/",
        "http://service.internal/data",
        "https://example.com/" + "a" * 2100,
    ],
)
def test_validate_url_blocks_invalid_and_ssrf(bad_url: str):
    with pytest.raises(DownloadError):
        validate_url(bad_url)


@pytest.mark.parametrize(
    ("name", "expected_title", "expected_ext"),
    [
        ("voice_note.ogg", "voice_note", "ogg"),
        ("telegram.OPUS", "telegram", "opus"),
        ("podcast.mp3", "podcast", "mp3"),
        ("clip.mov", "clip", "mov"),
        ("phone.amr", "phone", "amr"),
        ("video.3gp", "video", "3gp"),
    ],
)
def test_validate_upload_filename_accepts_supported(name: str, expected_title: str, expected_ext: str):
    title, ext = validate_upload_filename(name)
    assert title == expected_title
    assert ext == expected_ext


@pytest.mark.parametrize("bad_name", ["", "no_extension", "malware.exe", "notes.txt", "archive.zip"])
def test_validate_upload_filename_rejects_unsupported(bad_name: str):
    with pytest.raises(DownloadError):
        validate_upload_filename(bad_name)


def test_real_ffmpeg_normalize_wav_and_mp3(tmp_path: Path):
    src_mp3 = _generate_tone(tmp_path / "sample.mp3", duration=1.5, codec_args=["-c:a", "libmp3lame", "-ar", "44100", "-ac", "2"])
    work_dir = tmp_path / "work"

    media = normalize_audio(src_mp3, work_dir, title="sample", max_duration_sec=60)
    assert media.wav_path.is_file()
    assert media.playback_path.is_file()
    assert media.playback_mime == "audio/mpeg"
    assert 1.2 <= media.duration <= 1.8

    sample_rate, channels = _probe_stream(media.wav_path)
    assert sample_rate == 16000
    assert channels == 1


def test_real_ffmpeg_telegram_ogg_opus_and_cleanup(tmp_path: Path):
    src_ogg = _generate_tone(tmp_path / "tg_voice.ogg", duration=1.2, codec_args=["-c:a", "libopus"])
    work_dir = tmp_path / "work_ogg"

    media = prepare_uploaded_file(src_ogg, "tg_voice.ogg", work_dir, max_duration_sec=60)
    assert not src_ogg.exists()  # raw upload cleaned up
    assert media.wav_path.is_file()
    assert media.playback_path.is_file()
    assert media.title == "tg_voice"
    assert probe_duration(media.wav_path) is not None


def test_real_ffmpeg_enforces_max_duration(tmp_path: Path):
    src_wav = _generate_tone(tmp_path / "too_long.wav", duration=3.0)
    with pytest.raises(DownloadError) as exc_info:
        normalize_audio(src_wav, tmp_path / "work_limit", title="too_long", max_duration_sec=2)
    assert "лимит" in exc_info.value.message
