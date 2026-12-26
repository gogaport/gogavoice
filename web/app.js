(() => {
  "use strict";

  const I18N = {
    ru: {
      page_title: "gogaVoice — Расшифровка аудио, голосовых и видео в текст",
      hero_title: "Аудио, голосовые и видео — в точный текст",
      hero_subtitle:
        "Приватная расшифровка на Whisper без рекламы и подписок. Поддержка Telegram-голосовых, YouTube, Reels, TikTok и записи с микрофона.",
      tab_file: "Файл",
      tab_url: "Ссылка",
      tab_mic: "Микрофон",
      drop_title: "Перетащите файл сюда или нажмите для выбора",
      drop_hint: "MP3, WAV, M4A, Telegram-голосовые (.ogg / .opus), MP4, MOV, WebM · до {maxMb} МБ",
      url_placeholder: "https://youtube.com/watch?v=... или ссылка на Shorts, Reels, TikTok, подкаст",
      direct_links: "Прямые ссылки",
      mic_ready: "Нажмите, чтобы начать запись",
      mic_recording: "Идёт запись... нажмите «Стоп», чтобы завершить",
      mic_recorded: "Запись готова к расшифровке",
      mic_start: "Записать",
      mic_stop: "Стоп",
      mic_discard: "Сбросить",
      opt_language: "Язык",
      opt_quality: "Качество",
      qual_fast: "Быстро",
      qual_accurate: "Точно",
      opt_vad: "Фильтр тишины",
      btn_transcribe: "Расшифровать",
      btn_cancel: "Отмена",
      btn_new: "Новая",
      btn_delete: "Удалить",
      btn_copy: "Копировать",
      btn_copy_ts: "[00:00]",
      stage_download: "Загрузка",
      stage_prepare: "Подготовка аудио",
      stage_transcribe: "Распознавание",
      stage_queued: "В очереди на обработку...",
      stage_downloading: "Скачивание аудио по ссылке...",
      stage_preparing: "Конвертация и нормализация аудио...",
      stage_transcribing: "Распознавание речи Whisper...",
      badge_live: "В эфире",
      search_placeholder: "Поиск по тексту...",
      edit_hint: "Нажмите на таймкод, чтобы перейти к моменту в аудио, или кликните по тексту для быстрого редактирования.",
      segments_empty: "Речь не обнаружена. Попробуйте отключить фильтр тишины (VAD).",
      footer_privacy: "Приватно · файлы автоматически удаляются после обработки",
      err_select_file: "Выберите аудио- или видеофайл для расшифровки.",
      err_enter_url: "Вставьте ссылку на видео или аудио.",
      err_record_mic: "Сначала запишите голос с микрофона.",
      err_file_too_big: "Файл превышает максимальный размер ({maxMb} МБ).",
      err_bad_ext: "Формат файла не поддерживается.",
      err_mic_denied: "Нет доступа к микрофону. Проверьте разрешения браузера.",
      err_mic_unsupported: "Запись с микрофона не поддерживается в этом браузере (нужен HTTPS).",
      err_network: "Не удалось связаться с сервером. Проверьте подключение.",
      toast_copied: "Текст скопирован",
      toast_copied_ts: "Текст с таймкодами скопирован",
      toast_saved: "Изменения сохранены",
      toast_deleted: "Файлы удалены с сервера",
      toast_cancelled: "Задача отменена",
      toast_pasted: "Ссылка вставлена",
      words_one: "слово",
      words_few: "слова",
      words_many: "слов",
      lang_auto: "Автоопределение",
    },
    en: {
      page_title: "gogaVoice — Fast Private Audio & Video Transcription",
      hero_title: "Audio, voice notes & video — into clean text",
      hero_subtitle:
        "Fast, private Whisper transcription with zero ads. Supports Telegram voice notes, YouTube, Reels, TikTok, and browser mic recording.",
      tab_file: "File",
      tab_url: "URL",
      tab_mic: "Microphone",
      drop_title: "Drop a file here or click to browse",
      drop_hint: "MP3, WAV, M4A, Telegram voice (.ogg / .opus), MP4, MOV, WebM · up to {maxMb} MB",
      url_placeholder: "https://youtube.com/watch?v=... or Shorts, Reels, TikTok, podcast URL",
      direct_links: "Direct links",
      mic_ready: "Click Record to capture your voice",
      mic_recording: "Recording... click Stop when finished",
      mic_recorded: "Recording ready to transcribe",
      mic_start: "Record",
      mic_stop: "Stop",
      mic_discard: "Discard",
      opt_language: "Language",
      opt_quality: "Quality",
      qual_fast: "Fast",
      qual_accurate: "Accurate",
      opt_vad: "Silence filter",
      btn_transcribe: "Transcribe",
      btn_cancel: "Cancel",
      btn_new: "New",
      btn_delete: "Delete",
      btn_copy: "Copy",
      btn_copy_ts: "[00:00]",
      stage_download: "Download",
      stage_prepare: "Prepare audio",
      stage_transcribe: "Transcribe",
      stage_queued: "Queued for processing...",
      stage_downloading: "Downloading audio from URL...",
      stage_preparing: "Normalizing audio stream...",
      stage_transcribing: "Transcribing with Whisper...",
      badge_live: "Live",
      search_placeholder: "Search transcript...",
      edit_hint: "Click any timestamp to jump in the audio player, or click any text line to edit inline.",
      segments_empty: "No speech detected. Try turning off the silence filter (VAD).",
      footer_privacy: "Private · files are automatically deleted after processing",
      err_select_file: "Please choose an audio or video file first.",
      err_enter_url: "Please enter a video or audio URL.",
      err_record_mic: "Please record audio from your microphone first.",
      err_file_too_big: "File exceeds the maximum allowed size ({maxMb} MB).",
      err_bad_ext: "Unsupported file format.",
      err_mic_denied: "Microphone access denied. Check browser permissions.",
      err_mic_unsupported: "Microphone recording is unavailable in this browser (HTTPS required).",
      err_network: "Could not reach the server. Please check your connection.",
      toast_copied: "Text copied to clipboard",
      toast_copied_ts: "Timestamped text copied",
      toast_saved: "Edits saved",
      toast_deleted: "Deleted from server",
      toast_cancelled: "Job cancelled",
      toast_pasted: "URL pasted",
      words_one: "word",
      words_few: "words",
      words_many: "words",
      lang_auto: "Auto-detect",
    },
  };

  const SPEED_STEPS = [0.75, 1, 1.25, 1.5, 2];

  const state = {
    uiLang: localStorage.getItem("gv_lang") || (navigator.language?.startsWith("ru") ? "ru" : "en"),
    theme:
      localStorage.getItem("gv_theme") ||
      (window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark"),
    activeTab: "file",
    selectedFile: null,
    recordedBlob: null,
    recordedExt: "webm",
    quality: "fast",
    config: {
      max_file_size_mb: 200,
      allowed_extensions: [
        "mp3", "wav", "m4a", "ogg", "opus", "flac", "aac", "webm", "mp4", "mkv", "mov", "amr", "3gp",
      ],
    },
    currentJobId: null,
    currentJobStatus: null,
    currentTitle: "",
    currentDuration: 0,
    currentLanguage: null,
    currentLanguageProb: null,
    hasAudio: false,
    segments: [],
    activeSegmentId: null,
    eventSource: null,
    searchQuery: "",
    searchMatches: [],
    searchMatchIdx: -1,
    speedIdx: 1,
    // Mic recording state
    isRecording: false,
    mediaRecorder: null,
    mediaStream: null,
    audioCtx: null,
    analyser: null,
    micAnimId: null,
    micTimerId: null,
    micStartedAt: 0,
    micChunks: [],
    toastTimer: null,
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const els = {
    uiLangRu: $("uiLangRu"),
    uiLangEn: $("uiLangEn"),
    themeToggle: $("themeToggle"),
    inputPanel: $("inputPanel"),
    tabs: document.querySelectorAll(".mode-tab"),
    paneFile: $("paneFile"),
    paneUrl: $("paneUrl"),
    paneMic: $("paneMic"),
    dropzone: $("dropzone"),
    dropzoneHint: $("dropzoneHint"),
    fileInput: $("fileInput"),
    selectedFileChip: $("selectedFileChip"),
    selectedFileExt: $("selectedFileExt"),
    selectedFileName: $("selectedFileName"),
    selectedFileSize: $("selectedFileSize"),
    clearFileBtn: $("clearFileBtn"),
    urlInput: $("urlInput"),
    platformBadge: $("platformBadge"),
    pasteUrlBtn: $("pasteUrlBtn"),
    micVisualizer: $("micVisualizer"),
    recDot: $("recDot"),
    micTimer: $("micTimer"),
    micStateLabel: $("micStateLabel"),
    micToggleBtn: $("micToggleBtn"),
    micBtnLabel: $("micBtnLabel"),
    micDiscardBtn: $("micDiscardBtn"),
    languageSelect: $("languageSelect"),
    qualButtons: document.querySelectorAll(".seg-btn"),
    vadCheckbox: $("vadCheckbox"),
    startBtn: $("startBtn"),
    errorBanner: $("errorBanner"),
    progressPanel: $("progressPanel"),
    progressTitle: $("progressTitle"),
    progressSub: $("progressSub"),
    progressPct: $("progressPct"),
    progressFill: $("progressFill"),
    stageSteps: document.querySelectorAll(".stage-step"),
    cancelJobBtn: $("cancelJobBtn"),
    transcriptPanel: $("transcriptPanel"),
    transcriptTitle: $("transcriptTitle"),
    badgeLang: $("badgeLang"),
    badgeDuration: $("badgeDuration"),
    badgeWords: $("badgeWords"),
    badgeLive: $("badgeLive"),
    newJobBtn: $("newJobBtn"),
    deleteJobBtn: $("deleteJobBtn"),
    audioPlayer: $("audioPlayer"),
    audioElement: $("audioElement"),
    playPauseBtn: $("playPauseBtn"),
    playerCurrent: $("playerCurrent"),
    playerDuration: $("playerDuration"),
    playerSeek: $("playerSeek"),
    speedBtn: $("speedBtn"),
    searchInput: $("searchInput"),
    searchCount: $("searchCount"),
    searchPrev: $("searchPrev"),
    searchNext: $("searchNext"),
    searchClear: $("searchClear"),
    copyPlainBtn: $("copyPlainBtn"),
    copyTsBtn: $("copyTsBtn"),
    exportButtons: document.querySelectorAll(".export-btn"),
    segmentsList: $("segmentsList"),
    segmentsEmpty: $("segmentsEmpty"),
    toast: $("toast"),
  };

  function t(key, vars = {}) {
    const dict = I18N[state.uiLang] || I18N.ru;
    let text = dict[key] ?? I18N.ru[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      text = text.replace(`{${k}}`, String(v));
    }
    return text;
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0));
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatWordCount(count) {
    if (state.uiLang === "en") {
      return `${count} ${count === 1 ? t("words_one") : t("words_many")}`;
    }
    const mod10 = count % 10;
    const mod100 = count % 100;
    let unit = t("words_many");
    if (mod10 === 1 && mod100 !== 11) unit = t("words_one");
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) unit = t("words_few");
    return `${count} ${unit}`;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2400);
  }

  function showError(message) {
    if (!message) {
      els.errorBanner.classList.add("hidden");
      els.errorBanner.textContent = "";
      return;
    }
    els.errorBanner.textContent = message;
    els.errorBanner.classList.remove("hidden");
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("gv_theme", state.theme);

    const sun = els.themeToggle.querySelector(".icon-sun");
    const moon = els.themeToggle.querySelector(".icon-moon");
    sun.classList.toggle("hidden", state.theme === "light");
    moon.classList.toggle("hidden", state.theme === "dark");

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "light" ? "#f5f7fb" : "#0d1015");
    }
    drawIdleVisualizer();
  }

  function applyLanguage(lang) {
    state.uiLang = lang === "en" ? "en" : "ru";
    document.documentElement.lang = state.uiLang;
    document.title = t("page_title");
    localStorage.setItem("gv_lang", state.uiLang);

    els.uiLangRu.classList.toggle("active", state.uiLang === "ru");
    els.uiLangEn.classList.toggle("active", state.uiLang === "en");

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key === "drop_hint") {
        node.textContent = t(key, { maxMb: state.config.max_file_size_mb });
      } else {
        node.textContent = t(key);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
    });

    const autoOpt = els.languageSelect.querySelector('option[value="auto"]');
    if (autoOpt) autoOpt.textContent = t("lang_auto");

    updateMicUiLabels();
    updateWordBadge();
  }

  function updateMicUiLabels() {
    if (state.isRecording) {
      els.micStateLabel.textContent = t("mic_recording");
      els.micBtnLabel.textContent = t("mic_stop");
    } else if (state.recordedBlob) {
      els.micStateLabel.textContent = `${t("mic_recorded")} (${formatFileSize(state.recordedBlob.size)})`;
      els.micBtnLabel.textContent = t("mic_start");
    } else {
      els.micStateLabel.textContent = t("mic_ready");
      els.micBtnLabel.textContent = t("mic_start");
    }
  }

  // Tabs
  function switchTab(tab) {
    state.activeTab = tab;
    showError("");
    els.tabs.forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    els.paneFile.classList.toggle("hidden", tab !== "file");
    els.paneUrl.classList.toggle("hidden", tab !== "url");
    els.paneMic.classList.toggle("hidden", tab !== "mic");
    if (tab === "mic" && !state.isRecording) {
      drawIdleVisualizer();
    }
  }

  // File Selection
  function handleFileSelection(file) {
    showError("");
    if (!file) return;

    const maxBytes = state.config.max_file_size_mb * 1024 * 1024;
    if (file.size > maxBytes) {
      showError(t("err_file_too_big", { maxMb: state.config.max_file_size_mb }));
      return;
    }

    const parts = file.name.split(".");
    const ext = parts.length > 1 ? parts.pop().toLowerCase() : "";
    if (!ext || !state.config.allowed_extensions.includes(ext)) {
      showError(`${t("err_bad_ext")} (.${ext || "?"})`);
      return;
    }

    state.selectedFile = file;
    els.selectedFileExt.textContent = ext.toUpperCase();
    els.selectedFileName.textContent = file.name;
    els.selectedFileSize.textContent = formatFileSize(file.size);
    els.dropzone.classList.add("hidden");
    els.selectedFileChip.classList.remove("hidden");
  }

  function clearSelectedFile() {
    state.selectedFile = null;
    els.fileInput.value = "";
    els.selectedFileChip.classList.add("hidden");
    els.dropzone.classList.remove("hidden");
  }

  // URL Platform Detector
  function detectPlatform(url) {
    const val = (url || "").trim();
    if (!/^https?:\/\//i.test(val)) return "";
    try {
      const host = new URL(val).hostname.toLowerCase().replace(/^www\./, "");
      if (host === "youtu.be" || host.endsWith("youtube.com")) {
        return val.includes("/shorts/") ? "Shorts" : "YouTube";
      }
      if (host.endsWith("tiktok.com")) return "TikTok";
      if (host.endsWith("instagram.com")) return "Instagram";
      if (host === "x.com" || host.endsWith("twitter.com")) return "X / Twitter";
      if (host.endsWith("twitch.tv")) return "Twitch";
      if (host.endsWith("reddit.com") || host === "v.redd.it") return "Reddit";
      if (/\.(mp3|wav|m4a|ogg|opus|flac|mp4|webm)(\?|$)/i.test(val)) return "Direct";
    } catch {
      return "";
    }
    return "";
  }

  function updatePlatformBadge() {
    const label = detectPlatform(els.urlInput.value);
    if (label) {
      els.platformBadge.textContent = label;
      els.platformBadge.classList.remove("hidden");
    } else {
      els.platformBadge.classList.add("hidden");
    }
  }

  // Microphone Recording + Live Visualizer
  function drawIdleVisualizer() {
    const canvas = els.micVisualizer;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bars = 48;
    const gap = 5;
    const barW = (w - gap * (bars + 1)) / bars;
    const style = getComputedStyle(document.documentElement);
    ctx.fillStyle = style.getPropertyValue("--border-strong").trim() || "rgba(255,255,255,0.18)";

    for (let i = 0; i < bars; i++) {
      const bh = 6;
      const x = gap + i * (barW + gap);
      const y = (h - bh) / 2;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, bh, 3);
      ctx.fill();
    }
  }

  function drawLiveVisualizer() {
    if (!state.isRecording || !state.analyser) return;
    const canvas = els.micVisualizer;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const data = new Uint8Array(state.analyser.frequencyBinCount);
    state.analyser.getByteFrequencyData(data);

    ctx.clearRect(0, 0, w, h);
    const bars = 48;
    const gap = 5;
    const barW = (w - gap * (bars + 1)) / bars;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#38bdf8";
    ctx.fillStyle = accent;

    const step = Math.max(1, Math.floor(data.length / bars));
    for (let i = 0; i < bars; i++) {
      const val = data[i * step] || 0;
      const norm = val / 255;
      const bh = Math.max(6, norm * (h - 14));
      const x = gap + i * (barW + gap);
      const y = (h - bh) / 2;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, bh, 3);
      ctx.fill();
    }
    state.micAnimId = requestAnimationFrame(drawLiveVisualizer);
  }

  function pickRecorderMime() {
    if (typeof MediaRecorder === "undefined") return { mime: "", ext: "webm" };
    const candidates = [
      { mime: "audio/webm;codecs=opus", ext: "webm" },
      { mime: "audio/webm", ext: "webm" },
      { mime: "audio/ogg;codecs=opus", ext: "ogg" },
      { mime: "audio/mp4", ext: "m4a" },
    ];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported(c.mime)) return c;
    }
    return { mime: "", ext: "webm" };
  }

  async function toggleMicRecording() {
    showError("");
    if (state.isRecording) {
      stopMicRecording();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      showError(t("err_mic_unsupported"));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      state.mediaStream = stream;
      state.micChunks = [];
      state.recordedBlob = null;

      const { mime, ext } = pickRecorderMime();
      state.recordedExt = ext;
      const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      state.mediaRecorder = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) state.micChunks.push(ev.data);
      };

      recorder.onstop = () => {
        const blobType = mime || "audio/webm";
        if (state.micChunks.length > 0) {
          state.recordedBlob = new Blob(state.micChunks, { type: blobType });
          els.recDot.classList.remove("recording");
          els.recDot.classList.add("ready");
          els.micDiscardBtn.classList.remove("hidden");
        }
        cleanupMicStream();
        drawIdleVisualizer();
        updateMicUiLabels();
      };

      // Audio visualizer setup
      const AudioContextCls = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCls) {
        state.audioCtx = new AudioContextCls();
        const source = state.audioCtx.createMediaStreamSource(stream);
        state.analyser = state.audioCtx.createAnalyser();
        state.analyser.fftSize = 256;
        source.connect(state.analyser);
      }

      recorder.start(250);
      state.isRecording = true;
      state.micStartedAt = Date.now();
      els.recDot.classList.remove("ready");
      els.recDot.classList.add("recording");
      els.micToggleBtn.classList.add("recording");
      els.micDiscardBtn.classList.add("hidden");
      updateMicUiLabels();

      els.micTimer.textContent = "00:00";
      state.micTimerId = setInterval(() => {
        const elapsed = (Date.now() - state.micStartedAt) / 1000;
        els.micTimer.textContent = formatTime(elapsed);
      }, 250);

      drawLiveVisualizer();
    } catch (err) {
      cleanupMicStream();
      showError(t("err_mic_denied"));
    }
  }

  function stopMicRecording() {
    if (!state.isRecording) return;
    state.isRecording = false;
    clearInterval(state.micTimerId);
    cancelAnimationFrame(state.micAnimId);
    els.micToggleBtn.classList.remove("recording");
    if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
      state.mediaRecorder.stop();
    } else {
      cleanupMicStream();
    }
  }

  function cleanupMicStream() {
    if (state.mediaStream) {
      state.mediaStream.getTracks().forEach((tr) => tr.stop());
      state.mediaStream = null;
    }
    if (state.audioCtx) {
      state.audioCtx.close().catch(() => {});
      state.audioCtx = null;
      state.analyser = null;
    }
  }

  function discardMicRecording() {
    stopMicRecording();
    state.recordedBlob = null;
    state.micChunks = [];
    els.micTimer.textContent = "00:00";
    els.recDot.classList.remove("recording", "ready");
    els.micDiscardBtn.classList.add("hidden");
    drawIdleVisualizer();
    updateMicUiLabels();
  }

  // Job Submission & SSE Lifecycle
  function closeEventSource() {
    if (state.eventSource) {
      state.eventSource.close();
      state.eventSource = null;
    }
  }

  async function startTranscription() {
    showError("");

    const language = els.languageSelect.value || "auto";
    const quality = state.quality;
    const vadFilter = Boolean(els.vadCheckbox.checked);

    let resp;
    els.startBtn.disabled = true;

    try {
      if (state.activeTab === "file") {
        if (!state.selectedFile) {
          showError(t("err_select_file"));
          return;
        }
        const form = new FormData();
        form.append("file", state.selectedFile);
        form.append("language", language);
        form.append("quality", quality);
        form.append("vad_filter", String(vadFilter));
        resp = await fetch("/api/jobs/upload", { method: "POST", body: form });
      } else if (state.activeTab === "url") {
        const url = els.urlInput.value.trim();
        if (!url) {
          showError(t("err_enter_url"));
          return;
        }
        resp = await fetch("/api/jobs/url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url, language, quality, vad_filter: vadFilter }),
        });
      } else {
        if (state.isRecording) {
          stopMicRecording();
          await new Promise((r) => setTimeout(r, 250));
        }
        if (!state.recordedBlob) {
          showError(t("err_record_mic"));
          return;
        }
        const stamp = new Date().toISOString().slice(0, 19).replace(/[T:]/g, "-");
        const recFile = new File([state.recordedBlob], `voice_${stamp}.${state.recordedExt}`, {
          type: state.recordedBlob.type || "audio/webm",
        });
        const form = new FormData();
        form.append("file", recFile);
        form.append("language", language);
        form.append("quality", quality);
        form.append("vad_filter", String(vadFilter));
        resp = await fetch("/api/jobs/upload", { method: "POST", body: form });
      }

      if (!resp.ok) {
        let detail = `HTTP ${resp.status}`;
        try {
          const errJson = await resp.json();
          if (errJson?.detail) detail = typeof errJson.detail === "string" ? errJson.detail : JSON.stringify(errJson.detail);
        } catch {
          // ignore
        }
        showError(detail);
        return;
      }

      const job = await resp.json();
      beginJobTracking(job);
    } catch {
      showError(t("err_network"));
    } finally {
      els.startBtn.disabled = false;
    }
  }

  function beginJobTracking(job) {
    closeEventSource();
    resetTranscriptView();

    state.currentJobId = job.id;
    state.currentJobStatus = job.status;
    state.currentTitle = job.title || "Transcript";
    state.currentDuration = job.duration || 0;
    state.hasAudio = Boolean(job.has_audio);

    els.inputPanel.classList.add("hidden");
    els.progressPanel.classList.remove("hidden");
    els.transcriptPanel.classList.add("hidden");
    els.badgeLive.classList.remove("hidden");

    updateProgressUi(job.status, job.progress || 0, job.title);

    const es = new EventSource(`/api/jobs/${encodeURIComponent(job.id)}/events`);
    state.eventSource = es;

    es.addEventListener("status", (ev) => {
      const data = JSON.parse(ev.data);
      state.currentJobStatus = data.status;
      if (data.title) state.currentTitle = data.title;
      if (data.duration) state.currentDuration = data.duration;
      if (data.language_detected) {
        state.currentLanguage = data.language_detected;
        state.currentLanguageProb = data.language_probability;
      }
      if (data.has_audio && !state.hasAudio) {
        state.hasAudio = true;
        setupAudioPlayer(job.id, data.duration);
      }
      updateProgressUi(data.status, data.progress || 0, state.currentTitle);
      updateTranscriptHeader();
    });

    es.addEventListener("progress", (ev) => {
      const data = JSON.parse(ev.data);
      updateProgressUi(data.status || state.currentJobStatus, data.progress || 0, state.currentTitle);
    });

    es.addEventListener("segment", (ev) => {
      const data = JSON.parse(ev.data);
      if (data.segment) {
        appendSegment(data.segment);
        els.transcriptPanel.classList.remove("hidden");
      }
      if (typeof data.progress === "number") {
        updateProgressUi("transcribing", data.progress, state.currentTitle);
      }
    });

    es.addEventListener("done", (ev) => {
      const data = JSON.parse(ev.data);
      closeEventSource();
      state.currentJobStatus = "done";
      if (data.title) state.currentTitle = data.title;
      if (data.duration) state.currentDuration = data.duration;
      if (data.language_detected) {
        state.currentLanguage = data.language_detected;
        state.currentLanguageProb = data.language_probability;
      }
      if (data.has_audio && !state.hasAudio) {
        state.hasAudio = true;
        setupAudioPlayer(job.id, data.duration);
      }
      finishJobUi();
    });

    es.addEventListener("error", (ev) => {
      if (ev.data) {
        try {
          const data = JSON.parse(ev.data);
          closeEventSource();
          handleJobError(data.error || "Transcription failed");
          return;
        } catch {
          // fall through to reconnect/poll check
        }
      }
      // Network hiccup or closed stream — verify job status via REST
      if (state.currentJobId && state.currentJobStatus !== "done" && state.currentJobStatus !== "error") {
        verifyJobViaRest(state.currentJobId);
      }
    });
  }

  async function verifyJobViaRest(jobId) {
    try {
      const resp = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`);
      if (!resp.ok) return;
      const job = await resp.json();
      if (job.status === "done") {
        closeEventSource();
        state.currentTitle = job.title;
        state.currentDuration = job.duration || 0;
        state.currentLanguage = job.language_detected;
        state.currentLanguageProb = job.language_probability;
        if (Array.isArray(job.segments)) {
          syncAllSegments(job.segments);
        }
        if (job.has_audio && !state.hasAudio) {
          state.hasAudio = true;
          setupAudioPlayer(jobId, job.duration);
        }
        finishJobUi();
      } else if (job.status === "error") {
        closeEventSource();
        handleJobError(job.error || "Transcription failed");
      }
    } catch {
      // let EventSource retry if still open
    }
  }

  function updateProgressUi(status, progress, title) {
    els.progressTitle.textContent = title || "...";
    const pct = Math.min(100, Math.max(0, Math.round(Number(progress) || 0)));
    els.progressPct.textContent = `${pct}%`;
    els.progressFill.style.width = `${pct}%`;

    const subMap = {
      queued: t("stage_queued"),
      downloading: t("stage_downloading"),
      preparing: t("stage_preparing"),
      transcribing: `${t("stage_transcribing")} ${pct}%`,
    };
    els.progressSub.textContent = subMap[status] || status || "";

    const order = ["downloading", "preparing", "transcribing"];
    const currentIdx = order.indexOf(status);
    els.stageSteps.forEach((step) => {
      const idx = order.indexOf(step.dataset.stage);
      step.classList.remove("active", "done");
      if (status === "done") {
        step.classList.add("done");
      } else if (currentIdx >= 0) {
        if (idx < currentIdx) step.classList.add("done");
        else if (idx === currentIdx) step.classList.add("active");
      }
    });
  }

  function finishJobUi() {
    els.progressPanel.classList.add("hidden");
    els.transcriptPanel.classList.remove("hidden");
    els.badgeLive.classList.add("hidden");
    updateTranscriptHeader();
    els.segmentsEmpty.classList.toggle("hidden", state.segments.length > 0);
  }

  function handleJobError(message) {
    state.currentJobStatus = "error";
    els.progressPanel.classList.add("hidden");
    els.inputPanel.classList.remove("hidden");
    showError(message);
  }

  // Transcript Rendering, Live Append, Editing, Search
  function resetTranscriptView() {
    state.segments = [];
    state.activeSegmentId = null;
    state.currentLanguage = null;
    state.currentLanguageProb = null;
    state.hasAudio = false;
    state.searchQuery = "";
    state.searchMatches = [];
    state.searchMatchIdx = -1;
    els.searchInput.value = "";
    els.segmentsList.innerHTML = "";
    els.segmentsEmpty.classList.add("hidden");
    els.audioPlayer.classList.add("hidden");
    els.audioElement.pause();
    els.audioElement.removeAttribute("src");
    els.audioElement.load();
    updateSearchControls();
  }

  function updateTranscriptHeader() {
    els.transcriptTitle.textContent = state.currentTitle || "Transcript";
    if (state.currentLanguage) {
      const prob = state.currentLanguageProb ? ` · ${Math.round(state.currentLanguageProb * 100)}%` : "";
      els.badgeLang.textContent = `${state.currentLanguage.toUpperCase()}${prob}`;
      els.badgeLang.classList.remove("hidden");
    } else {
      els.badgeLang.classList.add("hidden");
    }

    if (state.currentDuration > 0) {
      els.badgeDuration.textContent = formatTime(state.currentDuration);
      els.badgeDuration.classList.remove("hidden");
    } else {
      els.badgeDuration.classList.add("hidden");
    }

    updateWordBadge();
  }

  function updateWordBadge() {
    const words = state.segments.reduce((acc, s) => {
      const trimmed = (s.text || "").trim();
      return acc + (trimmed ? trimmed.split(/\s+/).length : 0);
    }, 0);
    els.badgeWords.textContent = formatWordCount(words);
  }

  function createSegmentNode(seg) {
    const row = document.createElement("div");
    row.className = "segment-row";
    row.setAttribute("role", "listitem");
    row.dataset.segId = String(seg.id);

    const tsBtn = document.createElement("button");
    tsBtn.type = "button";
    tsBtn.className = "seg-ts";
    tsBtn.textContent = formatTime(seg.start);
    tsBtn.addEventListener("click", () => seekToSegment(seg));

    const textEl = document.createElement("div");
    textEl.className = "seg-text";
    textEl.contentEditable = "true";
    textEl.spellcheck = true;
    textEl.textContent = seg.text;

    textEl.addEventListener("focus", () => {
      // Remove highlight markup while editing so user edits plain text cleanly
      textEl.textContent = seg.text;
    });

    textEl.addEventListener("keydown", (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
        ev.preventDefault();
        textEl.blur();
      }
    });

    textEl.addEventListener("blur", () => {
      const updated = (textEl.textContent || "").trim();
      if (updated !== seg.text) {
        seg.text = updated;
        updateWordBadge();
        persistSegmentEdit(seg.id, updated);
      }
      if (state.searchQuery) {
        applySearchFilter();
      }
    });

    row.appendChild(tsBtn);
    row.appendChild(textEl);
    return row;
  }

  function appendSegment(seg) {
    if (state.segments.some((s) => s.id === seg.id)) return;
    state.segments.push(seg);
    const node = createSegmentNode(seg);
    els.segmentsList.appendChild(node);
    updateWordBadge();
    if (state.searchQuery) {
      applySearchFilter();
    }
  }

  function syncAllSegments(segments) {
    state.segments = [];
    els.segmentsList.innerHTML = "";
    for (const seg of segments) {
      appendSegment(seg);
    }
  }

  async function persistSegmentEdit(segId, text) {
    if (!state.currentJobId) return;
    try {
      const resp = await fetch(`/api/jobs/${encodeURIComponent(state.currentJobId)}/segments`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segments: [{ id: segId, text }] }),
      });
      if (resp.ok) showToast(t("toast_saved"));
    } catch {
      // ignore offline save error
    }
  }

  // Search with highlighting
  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function applySearchFilter() {
    const query = els.searchInput.value.trim();
    state.searchQuery = query;
    state.searchMatches = [];
    state.searchMatchIdx = -1;

    const rows = els.segmentsList.querySelectorAll(".segment-row");
    if (!query) {
      rows.forEach((row) => {
        row.classList.remove("search-hidden");
        const seg = state.segments.find((s) => String(s.id) === row.dataset.segId);
        const textEl = row.querySelector(".seg-text");
        if (seg && textEl && document.activeElement !== textEl) {
          textEl.textContent = seg.text;
        }
      });
      updateSearchControls();
      return;
    }

    const regex = new RegExp(escapeRegex(query), "gi");
    rows.forEach((row) => {
      const seg = state.segments.find((s) => String(s.id) === row.dataset.segId);
      if (!seg) return;
      const textEl = row.querySelector(".seg-text");
      const hasMatch = regex.test(seg.text);
      regex.lastIndex = 0;

      if (!hasMatch) {
        row.classList.add("search-hidden");
        if (textEl && document.activeElement !== textEl) textEl.textContent = seg.text;
        return;
      }

      row.classList.remove("search-hidden");
      if (textEl && document.activeElement !== textEl) {
        const escaped = escapeHtml(seg.text);
        const hlRegex = new RegExp(escapeRegex(escapeHtml(query)), "gi");
        textEl.innerHTML = escaped.replace(hlRegex, (m) => `<mark>${m}</mark>`);
        textEl.querySelectorAll("mark").forEach((mark) => state.searchMatches.push(mark));
      }
    });

    if (state.searchMatches.length > 0) {
      focusSearchMatch(0);
    }
    updateSearchControls();
  }

  function focusSearchMatch(index) {
    if (state.searchMatches.length === 0) return;
    state.searchMatches.forEach((m) => m.classList.remove("current-match"));
    const wrapped = (index + state.searchMatches.length) % state.searchMatches.length;
    state.searchMatchIdx = wrapped;
    const target = state.searchMatches[wrapped];
    target.classList.add("current-match");
    target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    updateSearchControls();
  }

  function updateSearchControls() {
    const hasQuery = state.searchQuery.length > 0;
    const total = state.searchMatches.length;
    els.searchCount.classList.toggle("hidden", !hasQuery);
    els.searchPrev.classList.toggle("hidden", !hasQuery || total === 0);
    els.searchNext.classList.toggle("hidden", !hasQuery || total === 0);
    els.searchClear.classList.toggle("hidden", !hasQuery);
    if (hasQuery) {
      els.searchCount.textContent = total > 0 ? `${state.searchMatchIdx + 1} / ${total}` : "0 / 0";
    }
  }

  // Synchronized Audio Player
  function setupAudioPlayer(jobId, durationHint) {
    els.audioElement.src = `/api/jobs/${encodeURIComponent(jobId)}/audio`;
    els.audioElement.playbackRate = SPEED_STEPS[state.speedIdx];
    els.playerCurrent.textContent = "00:00";
    els.playerDuration.textContent = formatTime(durationHint || 0);
    els.playerSeek.max = String(durationHint || 100);
    els.playerSeek.value = "0";
    els.audioPlayer.classList.remove("hidden");
    updatePlayIcon(false);
  }

  function updatePlayIcon(isPlaying) {
    els.playPauseBtn.querySelector(".icon-play").classList.toggle("hidden", isPlaying);
    els.playPauseBtn.querySelector(".icon-pause").classList.toggle("hidden", !isPlaying);
  }

  function seekToSegment(seg) {
    if (!state.hasAudio) return;
    els.audioElement.currentTime = Math.max(0, Number(seg.start) || 0);
    els.audioElement.play().catch(() => {});
    highlightSegment(seg.id, false);
  }

  function highlightSegment(segId, autoScroll) {
    if (state.activeSegmentId === segId) return;
    state.activeSegmentId = segId;
    const rows = els.segmentsList.querySelectorAll(".segment-row");
    rows.forEach((row) => {
      const isActive = Number(row.dataset.segId) === segId;
      row.classList.toggle("active", isActive);
      if (isActive && autoScroll && !els.segmentsList.contains(document.activeElement)) {
        row.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  function handleAudioTimeUpdate() {
    const cur = els.audioElement.currentTime || 0;
    const dur = Number.isFinite(els.audioElement.duration) ? els.audioElement.duration : state.currentDuration;
    els.playerCurrent.textContent = formatTime(cur);
    if (dur > 0) {
      els.playerSeek.max = String(dur);
      els.playerDuration.textContent = formatTime(dur);
    }
    els.playerSeek.value = String(cur);

    // Find segment covering current playback time
    let activeId = null;
    for (let i = 0; i < state.segments.length; i++) {
      const seg = state.segments[i];
      if (cur >= seg.start - 0.08 && cur <= seg.end + 0.15) {
        activeId = seg.id;
        break;
      }
    }
    if (activeId !== null) {
      highlightSegment(activeId, true);
    }
  }

  // Copy & Export
  async function copyToClipboard(text, toastKey) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(t(toastKey));
  }

  function buildPlainText() {
    return state.segments.map((s) => s.text).filter(Boolean).join(" ");
  }

  function buildTimestampedText() {
    return state.segments
      .filter((s) => s.text)
      .map((s) => `[${formatTime(s.start)}] ${s.text}`)
      .join("\n");
  }

  function downloadExport(fmt) {
    if (!state.currentJobId) return;
    const url = `/api/jobs/${encodeURIComponent(state.currentJobId)}/export?format=${encodeURIComponent(fmt)}`;
    const link = document.createElement("a");
    link.href = url;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function cancelOrDeleteCurrentJob(showMsgKey) {
    const jobId = state.currentJobId;
    closeEventSource();
    state.currentJobId = null;
    state.currentJobStatus = null;
    if (jobId) {
      try {
        await fetch(`/api/jobs/${encodeURIComponent(jobId)}`, { method: "DELETE" });
      } catch {
        // ignore
      }
    }
    resetTranscriptView();
    els.progressPanel.classList.add("hidden");
    els.transcriptPanel.classList.add("hidden");
    els.inputPanel.classList.remove("hidden");
    if (showMsgKey) showToast(t(showMsgKey));
  }

  function startNewJobFlow() {
    closeEventSource();
    els.audioElement.pause();
    els.progressPanel.classList.add("hidden");
    els.transcriptPanel.classList.add("hidden");
    els.inputPanel.classList.remove("hidden");
    showError("");
  }

  // Load server config
  async function loadServerConfig() {
    try {
      const resp = await fetch("/api/config");
      if (!resp.ok) return;
      const cfg = await resp.json();
      if (cfg.max_file_size_mb) state.config.max_file_size_mb = cfg.max_file_size_mb;
      if (Array.isArray(cfg.allowed_extensions) && cfg.allowed_extensions.length > 0) {
        state.config.allowed_extensions = cfg.allowed_extensions;
      }
      els.dropzoneHint.textContent = t("drop_hint", { maxMb: state.config.max_file_size_mb });
    } catch {
      // use defaults
    }
  }

  // Event Wiring
  function bindEvents() {
    els.uiLangRu.addEventListener("click", () => applyLanguage("ru"));
    els.uiLangEn.addEventListener("click", () => applyLanguage("en"));
    els.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.tabs.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Dropzone
    els.dropzone.addEventListener("click", () => els.fileInput.click());
    els.dropzone.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        els.fileInput.click();
      }
    });
    els.fileInput.addEventListener("change", () => {
      if (els.fileInput.files?.[0]) handleFileSelection(els.fileInput.files[0]);
    });
    ["dragenter", "dragover"].forEach((evt) => {
      els.dropzone.addEventListener(evt, (ev) => {
        ev.preventDefault();
        els.dropzone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      els.dropzone.addEventListener(evt, (ev) => {
        ev.preventDefault();
        els.dropzone.classList.remove("drag-over");
      });
    });
    els.dropzone.addEventListener("drop", (ev) => {
      const file = ev.dataTransfer?.files?.[0];
      if (file) handleFileSelection(file);
    });
    els.clearFileBtn.addEventListener("click", clearSelectedFile);

    // URL
    els.urlInput.addEventListener("input", updatePlatformBadge);
    els.urlInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        startTranscription();
      }
    });
    els.pasteUrlBtn.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          els.urlInput.value = text.trim();
          updatePlatformBadge();
          showToast(t("toast_pasted"));
        }
      } catch {
        els.urlInput.focus();
      }
    });

    // Mic
    els.micToggleBtn.addEventListener("click", toggleMicRecording);
    els.micDiscardBtn.addEventListener("click", discardMicRecording);

    // Options
    els.qualButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quality = btn.dataset.quality;
        els.qualButtons.forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Actions
    els.startBtn.addEventListener("click", startTranscription);
    els.cancelJobBtn.addEventListener("click", () => cancelOrDeleteCurrentJob("toast_cancelled"));
    els.deleteJobBtn.addEventListener("click", () => cancelOrDeleteCurrentJob("toast_deleted"));
    els.newJobBtn.addEventListener("click", startNewJobFlow);

    // Audio player
    els.playPauseBtn.addEventListener("click", () => {
      if (els.audioElement.paused) {
        els.audioElement.play().catch(() => {});
      } else {
        els.audioElement.pause();
      }
    });
    els.audioElement.addEventListener("play", () => updatePlayIcon(true));
    els.audioElement.addEventListener("pause", () => updatePlayIcon(false));
    els.audioElement.addEventListener("ended", () => updatePlayIcon(false));
    els.audioElement.addEventListener("timeupdate", handleAudioTimeUpdate);
    els.audioElement.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(els.audioElement.duration)) {
        els.playerSeek.max = String(els.audioElement.duration);
        els.playerDuration.textContent = formatTime(els.audioElement.duration);
      }
    });
    els.playerSeek.addEventListener("input", () => {
      els.audioElement.currentTime = Number(els.playerSeek.value) || 0;
    });
    els.speedBtn.addEventListener("click", () => {
      state.speedIdx = (state.speedIdx + 1) % SPEED_STEPS.length;
      const rate = SPEED_STEPS[state.speedIdx];
      els.audioElement.playbackRate = rate;
      els.speedBtn.textContent = `${rate}×`;
    });

    // Search
    els.searchInput.addEventListener("input", applySearchFilter);
    els.searchInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        focusSearchMatch(state.searchMatchIdx + (ev.shiftKey ? -1 : 1));
      } else if (ev.key === "Escape") {
        els.searchInput.value = "";
        applySearchFilter();
      }
    });
    els.searchPrev.addEventListener("click", () => focusSearchMatch(state.searchMatchIdx - 1));
    els.searchNext.addEventListener("click", () => focusSearchMatch(state.searchMatchIdx + 1));
    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      applySearchFilter();
    });

    // Copy & Export
    els.copyPlainBtn.addEventListener("click", () => copyToClipboard(buildPlainText(), "toast_copied"));
    els.copyTsBtn.addEventListener("click", () => copyToClipboard(buildTimestampedText(), "toast_copied_ts"));
    els.exportButtons.forEach((btn) => {
      btn.addEventListener("click", () => downloadExport(btn.dataset.export));
    });
  }

  // Boot
  applyTheme(state.theme);
  applyLanguage(state.uiLang);
  bindEvents();
  drawIdleVisualizer();
  loadServerConfig();
})();
