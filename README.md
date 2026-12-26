# gogaVoice

**Быстрая и приватная расшифровка аудио, голосовых сообщений и видео в текст** — без рекламы, подписок и сторонних облаков.  
**Fast, private, ad-free audio, voice note, and video transcription** powered by `faster-whisper` + `yt-dlp` + `ffmpeg`.

Live service: [voice.gogaportwine.online](https://voice.gogaportwine.online) · Part of [gogaportwine.online](https://gogaportwine.online)

---

## Возможности / Features

- **Три способа ввода / Three Input Modes:**
  1. **Файл (Drag & Drop):** `mp3, wav, m4a, ogg, opus` (включая голосовые из Telegram), `flac, aac, webm, mp4, mkv, mov, amr, 3gp`.
  2. **Ссылка (URL):** YouTube, Shorts, TikTok, Instagram Reels, X/Twitter, Twitch, Reddit и прямые ссылки на медиафайлы.
  3. **Микрофон (Запись в браузере):** встроенная запись через `MediaRecorder` с визуализацией уровня звука в реальном времени.
- **Стриминг в реальном времени (SSE):** отображение этапов (`Загрузка → Подготовка аудио → Распознавание XX%`) и живое появление строк расшифровки по мере работы Whisper.
- **Интерактивный плеер и редактор:**
  - Синхронизированное воспроизведение с HTTP Range-перемоткой: клик по любому таймкоду перематывает аудио, текущая фраза автоматически подсвечивается.
  - Мгновенный поиск по тексту с подсветкой совпадений.
  - Быстрое редактирование сегментов прямо в браузере (`PATCH /api/jobs/{id}/segments`) перед экспортом.
- **Экспорт в 6 форматов:** `.txt`, `.txt` с таймкодами `[MM:SS]`, `.srt` (SubRip), `.vtt` (WebVTT), `.md` (Markdown) и `.json`.
- **Приватность и защита VPS:** автоматическая очистка временных файлов по TTL (`JOB_TTL_SEC`), ограничение параллельных задач (`MAX_CONCURRENT_JOBS`), per-IP rate limiting и защита от SSRF.
- **UI:** тёмная/светлая тема, переключатель `RU / EN`, zero-build фронтенд на Vanilla HTML/CSS/JS.

---

## Быстрый старт (Docker Compose — Hetzner VPS)

```bash
git clone https://github.com/gogaport/gogavoice.git
cd gogavoice
cp .env.example .env
# При необходимости отредактируйте .env (например, WHISPER_MODEL=small или medium)
docker compose up -d --build
```

Сервис запустится на `http://127.0.0.1:8001`.  
Скачанные веса Whisper сохраняются в Docker-томе `whisper_models:/data/models` и не перекачиваются при пересборке контейнера.

### Рекомендации по модели Whisper для CPU VPS

| Модель | RAM | Качество RU/EN | Скорость на CPU (`int8`) |
| --- | --- | --- | --- |
| `base` | ~0.5 ГБ | Базовое | Очень быстро |
| `small` *(по умолчанию)* | ~1.2 ГБ | Отличный баланс | Быстро |
| `medium` | ~2.8 ГБ | Высокое | Средне |
| `large-v3-turbo` / `turbo` | ~3.2 ГБ | Максимальное | Требует 4+ vCPU |

---

## Настройка Reverse Proxy для `voice.gogaportwine.online`

### Вариант 1: Nginx (+ Certbot SSL)

> **Важно:** для SSE-стриминга (`/api/jobs/*/events`) необходимо отключить буферизацию (`proxy_buffering off;`), а для загрузки крупных файлов увеличить `client_max_body_size`.

```nginx
server {
    listen 80;
    server_name voice.gogaportwine.online;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name voice.gogaportwine.online;

    ssl_certificate     /etc/letsencrypt/live/voice.gogaportwine.online/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/voice.gogaportwine.online/privkey.pem;

    # Allow uploads slightly above MAX_FILE_SIZE_MB (200 MB)
    client_max_body_size 220m;

    # SSE live progress & streaming segments
    location ~ ^/api/jobs/[^/]+/events$ {
        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Connection "";

        proxy_buffering off;
        proxy_cache off;
        chunked_transfer_encoding on;
        proxy_read_timeout 3600s;
    }

    location / {
        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_read_timeout 600s;
        proxy_send_timeout 600s;
    }
}
```

### Вариант 2: Caddy (автоматический HTTPS)

```caddyfile
voice.gogaportwine.online {
    request_body {
        max_size 220MB
    }

    reverse_proxy 127.0.0.1:8001 {
        flush_interval -1
    }
}
```

*(Параметр `flush_interval -1` отключает буферизацию для мгновенной доставки SSE-событий.)*

---

## Локальная разработка и тесты / Local Development & Tests

Требуется Python 3.12+ и `ffmpeg`.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt pytest httpx

# Запуск сервера
WHISPER_MODEL_DIR=./data/models uvicorn app.main:app --reload --port 8001

# Запуск тестов
pytest -v
```

---

## API Reference

| Method & Path | Description |
| --- | --- |
| `GET /api/health` | Health check (`status`, `model`, `active_jobs`) |
| `GET /api/config` | Public limits, supported extensions, languages, modes |
| `POST /api/jobs/upload` | Multipart upload (`file`, `language`, `quality`, `vad_filter`) |
| `POST /api/jobs/url` | JSON URL job (`{ url, language, quality, vad_filter }`) |
| `GET /api/jobs/{job_id}` | Full job state, metadata & segments |
| `GET /api/jobs/{job_id}/events` | SSE stream (`status`, `progress`, `segment`, `done`, `error`) |
| `GET /api/jobs/{job_id}/audio` | Playback audio stream with HTTP `Range` (`206 Partial Content`) |
| `PATCH /api/jobs/{job_id}/segments` | Save inline segment text edits before export |
| `GET /api/jobs/{job_id}/export?format=...` | Download transcript (`txt`, `txt_ts`, `srt`, `vtt`, `md`, `json`) |
| `DELETE /api/jobs/{job_id}` | Cancel active job and remove temporary files immediately |
