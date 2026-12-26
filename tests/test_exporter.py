from __future__ import annotations

import json

import pytest

from app.exporter import (
    content_disposition_header,
    export_json,
    export_md,
    export_srt,
    export_transcript,
    export_txt,
    export_txt_ts,
    export_vtt,
    format_short_ts,
    format_srt_ts,
    format_vtt_ts,
)


def test_timestamp_formatting_and_over_one_hour():
    assert format_short_ts(0) == "00:00"
    assert format_short_ts(65.4) == "01:05"
    assert format_short_ts(3661.2) == "01:01:01"
    assert format_short_ts(-5) == "00:00"

    assert format_srt_ts(0.0) == "00:00:00,000"
    assert format_srt_ts(3661.505) == "01:01:01,505"
    # Millisecond rounding overflow must roll cleanly to next minute/second
    assert format_srt_ts(59.9999) == "00:01:00,000"
    assert format_srt_ts(-2.5) == "00:00:00,000"

    assert format_vtt_ts(3661.505) == "01:01:01.505"
    assert format_vtt_ts(59.9999) == "00:01:00.000"


def test_export_txt_paragraph_grouping():
    segments = [
        {"id": 0, "start": 0.0, "end": 2.0, "text": "Привет, это тест."},
        {"id": 1, "start": 2.3, "end": 4.0, "text": "Продолжение первого абзаца."},
        {"id": 2, "start": 8.0, "end": 10.5, "text": "Новый абзац после паузы."},
        {"id": 3, "start": 10.6, "end": 11.0, "text": "   "},  # skipped
    ]
    out = export_txt(segments)
    assert out == "Привет, это тест. Продолжение первого абзаца.\n\nНовый абзац после паузы.\n"


def test_export_txt_ts():
    segments = [
        {"id": 0, "start": 5.0, "end": 8.0, "text": "First line"},
        {"id": 1, "start": 3725.0, "end": 3730.0, "text": "After one hour"},
    ]
    out = export_txt_ts(segments)
    assert out == "[00:05] First line\n[01:02:05] After one hour\n"


def test_export_srt_and_vtt_valid_structure():
    segments = [
        {"id": 0, "start": 0.0, "end": 1.25, "text": "Hello world"},
        {"id": 1, "start": 3600.0, "end": 3600.0, "text": "Zero-duration edge case"},
    ]
    srt = export_srt(segments)
    assert "1\n00:00:00,000 --> 00:00:01,250\nHello world" in srt
    assert "2\n01:00:00,000 --> 01:00:00,001\nZero-duration edge case" in srt

    vtt = export_vtt(segments)
    assert vtt.startswith("WEBVTT\n\n")
    assert "00:00:00.000 --> 00:00:01.250\nHello world" in vtt
    assert "01:00:00.000 --> 01:00:00.001\nZero-duration edge case" in vtt


def test_export_md_and_json():
    segments = [
        {"id": 0, "start": 0.0, "end": 2.5, "text": "Добро пожаловать"},
        {"id": 1, "start": 65.0, "end": 68.0, "text": "Вторая минута"},
    ]
    md = export_md(segments, title="Интервью", language="ru", duration=70.0)
    assert md.startswith("# Интервью\n")
    assert "**Language:** `ru`" in md
    assert "**Duration:** `01:10`" in md
    assert "## 00:00" in md
    assert "## 01:05" in md
    assert "- **[01:05]** Вторая минута" in md

    raw_json = export_json(
        segments,
        title="Интервью",
        language="ru",
        duration=70.0,
        language_probability=0.98765,
    )
    parsed = json.loads(raw_json)
    assert parsed["title"] == "Интервью"
    assert parsed["language"] == "ru"
    assert parsed["language_probability"] == 0.9877
    assert len(parsed["segments"]) == 2
    assert parsed["segments"][1]["text"] == "Вторая минута"


def test_export_transcript_all_formats_and_errors():
    segments = [{"id": 0, "start": 1.0, "end": 2.0, "text": "Test"}]
    expected_exts = {
        "txt": "txt",
        "txt_ts": "txt",
        "srt": "srt",
        "vtt": "vtt",
        "md": "md",
        "json": "json",
    }
    for fmt, ext in expected_exts.items():
        data, mime, got_ext = export_transcript(fmt, segments, title="Demo", language="en", duration=2.0)
        assert isinstance(data, bytes) and len(data) > 0
        assert "utf-8" in mime
        assert got_ext == ext

    with pytest.raises(ValueError):
        export_transcript("docx", segments)


def test_empty_transcript_exports():
    assert export_txt([]) == ""
    assert export_txt_ts([]) == ""
    assert export_srt([]) == ""
    assert export_vtt([]) == "WEBVTT\n"
    assert "_No speech detected._" in export_md([])


def test_content_disposition_unicode():
    header = content_disposition_header("Голосовое сообщение.srt")
    assert header.startswith('attachment; filename="')
    assert "filename*=UTF-8''" in header
    assert ".srt" in header
