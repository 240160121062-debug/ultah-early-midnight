/* ============================================================
   VERSI 2 ENGINE: MIDNIGHT NIGHT-RIDE & FOODIE (HOPELESS VIBE)
   - Loud, Lush "Hopeless" Slowed + Reverb Instrumental Engine
     (A Minor: Am9 -> Fmaj7 -> Cmaj7 -> Em7 with real Convolver Reverb!)
   - Also supports dropping your own MP3 in `config.js` (`customAudioUrl`)
   - Preview Hari H ON/OFF Switch inside Birthday & Gift menus
   - Tappable Bubu & Dudu Bears + Tappable Night-Ride & Foodie Orbs
   - Starry Midnight Sky + Warm Streetlight Bokeh + Shooting Stars
   ============================================================ */

(() => {
  const CFG = window.BIRTHDAY_CONFIG;

  const MONTHS_ID = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const previewParam = new URLSearchParams(window.location.search).get("preview");
  const state = {
    route: "home",
    previewHariH:
      previewParam === "1"
        ? true
        : previewParam === "0"
          ? false
          : Boolean(CFG.defaultPreviewHariH),
    candleBlown: false,
    flowerOpen: false,
    musicOn: false,
    musicUserMuted: false,
    customAudioEl: null,
    micActive: false,
    micStream: null,
    micCtx: null,
    micRaf: null,
    blowFrames: 0,
    bearQuoteIdx: 0,
  };

  /* -------------------- DATE & LOCK LOGIC -------------------- */
  function getBirthdayInfo() {
    const now = new Date();
    const isTodayBirthday =
      now.getDate() === CFG.birthDay && now.getMonth() + 1 === CFG.birthMonth;

    let targetYear = now.getFullYear();
    const thisYearBday = new Date(targetYear, CFG.birthMonth - 1, CFG.birthDay, 0, 0, 0, 0);

    if (!isTodayBirthday && now > thisYearBday) {
      targetYear += 1;
    }

    const targetDate = new Date(targetYear, CFG.birthMonth - 1, CFG.birthDay, 0, 0, 0, 0);
    const age = targetYear - CFG.birthYear;
    const monthName = MONTHS_ID[CFG.birthMonth - 1];
    const formattedTarget = `${CFG.birthDay} ${monthName} ${targetYear}`;

    return {
      isTodayBirthday,
      isUnlocked: isTodayBirthday || state.previewHariH,
      targetDate,
      age,
      formattedTarget,
    };
  }

  /* -------------------- HYDRATE CONFIG TEXT -------------------- */
  function hydrateContent() {
    const info = getBirthdayInfo();

    document.title = `Happy ${info.age}th Birthday, ${CFG.recipientName} 🌙✨`;
    setText("splash-name", CFG.recipientNickname);

    // Home
    setText("home-top-label", CFG.home.topLabel);
    setText("home-name", CFG.recipientName);
    setText("home-age-badge", `🏍️ ${info.age}th Ride`);
    setText("home-headline", CFG.home.headline);
    setText("home-target-date", info.formattedTarget);
    setText("home-quote", `"${CFG.home.quote}"`);
    setText("home-sender", `- ${CFG.senderName}`);
    setText("home-cta-label", CFG.home.ctaLabel);

    // Gift
    setText("gift-prompt", CFG.gift.prompt);
    setText("gift-opening-text", CFG.gift.openingText);

    // Celebration
    setText("celebration-title-text", CFG.celebration.headline);
    setText("celebration-instruction", CFG.celebration.instruction);
    setText("celebration-blown-msg", CFG.celebration.blownMessage);

    // Countdown
    setText("countdown-title-prefix", CFG.countdown.titlePrefix);
    setText("countdown-accent-name", CFG.recipientName);
    setText("countdown-subheading", CFG.countdown.subheading);
    setText("cd-target-date", info.formattedTarget);
    setText("cd-date-caption", CFG.countdown.dateCaption);
    setText("cd-bottom-quote", `"${CFG.countdown.bottomQuote}"`);

    // Wishes
    setText("wishes-heading", CFG.wishes.heading);
    const wishesLetter = document.getElementById("wishes-letter");
    wishesLetter.innerHTML = CFG.wishes.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    setText("wishes-hobby-ps", CFG.wishes.hobbyPostscript);
    setText("wishes-sign", `— ${CFG.senderName}`);
    setText("wishes-glow-btn-label", CFG.wishes.glowButtonLabel);
    setText("glow-modal-name", CFG.wishes.glowTitle);
    setText("glow-modal-badge", `✨ ${CFG.wishes.glowBadge} ✨`);
    setText("glow-modal-caption", CFG.wishes.glowCaption);

    // Memories
    setText("memories-heading", CFG.memories.heading);
    const memoriesLetter = document.getElementById("memories-letter");
    const greetingHtml = `<p>${escapeHtml(CFG.memories.greeting)}</p>`;
    const memParas = CFG.memories.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    memoriesLetter.innerHTML = greetingHtml + memParas;
    setText("btn-toggle-flower", CFG.memories.openFlowerLabel);
    setText("memories-flower-caption", CFG.memories.flowerCaption);

    if (!CFG.showPreviewToggle) {
      document.getElementById("home-preview-card").classList.add("hidden");
      document.getElementById("gift-preview-card").classList.add("hidden");
    }

    syncPreviewSwitchUI();
    updateGiftStatusUI();
  }

  function syncPreviewSwitchUI() {
    const info = getBirthdayInfo();
    const isOn = state.previewHariH;

    [
      { btn: "switch-preview-home", txt: "switch-text-home" },
      { btn: "switch-preview-gift", txt: "switch-text-gift" },
    ].forEach(({ btn, txt }) => {
      const el = document.getElementById(btn);
      const t = document.getElementById(txt);
      if (!el || !t) return;
      el.classList.toggle("is-on", isOn);
      el.setAttribute("aria-checked", String(isOn));
      t.textContent = isOn ? "ON" : "OFF";
    });

    setText(
      "home-preview-desc",
      isOn
        ? "Simulasi Hari H aktif — kado langsung bisa dibuka!"
        : info.isTodayBirthday
          ? "Hari ini ulang tahun Er! Kado sudah terbuka otomatis 🌙"
          : `Mode asli — kado terkunci sampai ${info.formattedTarget}`
    );

    setText(
      "gift-preview-desc",
      isOn
        ? "Simulasi aktif — klik kadonya untuk buka kejutan!"
        : "Nyalakan untuk tes buka kado sebelum hari H"
    );
  }

  function updateGiftStatusUI() {
    const info = getBirthdayInfo();
    const alertEl = document.getElementById("gift-locked-alert");
    const statusLabel = document.getElementById("gift-status-label");
    const statusDate = document.getElementById("gift-status-date");
    const previewHint = document.getElementById("gift-preview-hint");

    if (info.isUnlocked) {
      alertEl.classList.add("hidden");
      statusLabel.textContent = CFG.gift.unlockedSubtitle;
      statusDate.textContent = info.formattedTarget;
      previewHint.classList.toggle("hidden", !(state.previewHariH && !info.isTodayBirthday));
    } else {
      statusLabel.textContent = "Hadiah ini terkunci sampai:";
      statusDate.textContent = info.formattedTarget;
      previewHint.classList.add("hidden");
    }

    setText("gift-locked-title", `Hadiah belum bisa dibuka sampai ${info.formattedTarget}!`);
    setText("gift-locked-sub", CFG.gift.lockedSubtitle);
  }

  function togglePreviewHariH() {
    state.previewHariH = !state.previewHariH;
    syncPreviewSwitchUI();
    updateGiftStatusUI();
    playSoftPluck(state.previewHariH ? 523.25 : 392.0);
  }

  /* -------------------- ROUTING -------------------- */
  const VALID_ROUTES = ["home", "gift", "celebration", "countdown", "wishes", "memories"];

  function navigateTo(route, pushHash = true) {
    if (!VALID_ROUTES.includes(route)) route = "home";

    if (state.route === "celebration" && route !== "celebration") {
      stopMicListening();
    }

    state.route = route;

    document.querySelectorAll(".page-view").forEach((sec) => {
      sec.classList.toggle("active", sec.dataset.route === route);
    });

    const dockRoute = route === "gift" || route === "celebration" ? "home" : route;
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === dockRoute);
    });

    if (pushHash) {
      const nextHash = route === "home" ? "#/" : `#/${route}`;
      try {
        if (window.location.hash !== nextHash) {
          if (window.location.protocol === "http:" || window.location.protocol === "https:") {
            history.pushState(null, "", nextHash);
          } else {
            window.location.hash = nextHash;
          }
        }
      } catch (_) {}
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncRouteFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    const target = VALID_ROUTES.includes(raw) ? raw : "home";
    navigateTo(target, false);
  }

  /* -------------------- INTERACTIVE BEARS & MIDNIGHT STICKERS -------------------- */
  function spawnMiniStickers(x, y, count = 8) {
    const layer = document.getElementById("sticker-burst-layer");
    const icons = ["🏍️", "🍜", "🧋", "🌙", "✨", "💗", "🍟", "🌸"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "mini-sticker-pop";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 48 + Math.random() * 58;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${Math.round(Math.cos(angle) * dist)}px`);
      el.style.setProperty("--dy", `${Math.round(Math.sin(angle) * dist - 28)}px`);
      el.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 50)}deg`);
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    }
  }

  function spawnFloatText(x, y, text) {
    const layer = document.getElementById("sticker-burst-layer");
    const el = document.createElement("span");
    el.className = "pop-float-text";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }

  const bubbleTimers = {};

  function setupCuteBearTaps() {
    document.querySelectorAll(".bear-tap-target").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const key = btn.dataset.bear;
        const rect = btn.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;

        btn.classList.remove("squish");
        void btn.offsetWidth;
        btn.classList.add("squish");

        const bubble = document.getElementById(`bubble-${key}`);
        if (bubble) {
          const quote = CFG.cuteBearQuotes[state.bearQuoteIdx % CFG.cuteBearQuotes.length];
          state.bearQuoteIdx++;
          bubble.textContent = quote;
          bubble.classList.remove("hidden");
          clearTimeout(bubbleTimers[key]);
          bubbleTimers[key] = setTimeout(() => {
            bubble.classList.add("hidden");
          }, 2800);
        }

        spawnMiniStickers(cx, cy, 8);
        playSoftPluck(587.33);
      });
    });
  }

  /* -------------------- TAPPABLE FLOATING NIGHT-RIDE & FOODIE ORBS -------------------- */
  function startFloatingOrbs() {
    const layer = document.getElementById("floating-orbs-layer");
    const emojis = ["🏍️", "🍜", "🧋", "🍟", "🌙", "✨"];

    function spawnOne() {
      if (state.route !== "home" && state.route !== "countdown") return;
      if (layer.childElementCount >= 5) return;

      const orb = document.createElement("div");
      orb.className = "night-orb";
      orb.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const leftPct = 8 + Math.random() * 82;
      const dur = 12 + Math.random() * 6;
      const sway = (Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 24);
      orb.style.left = `${leftPct}%`;
      orb.style.setProperty("--dur", `${dur}s`);
      orb.style.setProperty("--sway", `${sway}px`);

      orb.addEventListener("click", (e) => {
        e.stopPropagation();
        if (orb.classList.contains("popping")) return;
        orb.classList.add("popping");
        const r = orb.getBoundingClientRect();
        const px = e.clientX || r.left + r.width / 2;
        const py = e.clientY || r.top + r.height / 2;
        const txt = CFG.floatingPopTexts[Math.floor(Math.random() * CFG.floatingPopTexts.length)];
        spawnFloatText(px, py, txt);
        spawnMiniStickers(px, py, 7);
        playSoftPluck(659.25);
        setTimeout(() => orb.remove(), 260);
      });

      layer.appendChild(orb);
      setTimeout(() => {
        if (orb.parentNode) orb.remove();
      }, dur * 1000 + 300);
    }

    setTimeout(spawnOne, 1500);
    setTimeout(spawnOne, 3200);
    setInterval(spawnOne, 3500);
  }

  /* -------------------- GIFT INTERACTION -------------------- */
  function setupGiftInteraction() {
    const giftBtn = document.getElementById("gift-box-btn");
    const giftBox = document.getElementById("gift-box");
    const lockedAlert = document.getElementById("gift-locked-alert");
    const openingOverlay = document.getElementById("gift-opening-overlay");

    giftBtn.addEventListener("click", () => {
      const info = getBirthdayInfo();

      if (!info.isUnlocked) {
        giftBox.classList.remove("shake");
        void giftBox.offsetWidth;
        giftBox.classList.add("shake");
        lockedAlert.classList.remove("hidden");
        playSoftPluck(293.66);
        return;
      }

      if (!state.musicOn && !state.musicUserMuted) {
        startMusic(false);
      }

      lockedAlert.classList.add("hidden");
      openingOverlay.classList.remove("hidden");
      playMidnightChime();

      setTimeout(() => {
        openingOverlay.classList.add("hidden");
        resetCandleState();
        navigateTo("celebration");
      }, 1450);
    });
  }

  /* -------------------- CELEBRATION: TWIN 2-0 CANDLES + MIC BLOW -------------------- */
  function resetCandleState() {
    state.candleBlown = false;
    state.blowFrames = 0;

    ["candle-flame-1", "candle-flame-2"].forEach((id) => {
      const f = document.getElementById(id);
      if (f) f.classList.remove("extinguished", "blowing");
    });

    ["smoke-group-1", "smoke-group-2"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) s.classList.remove("rising");
    });

    document.getElementById("mic-panel").classList.remove("hidden");
    document.getElementById("blown-result").classList.add("hidden");
  }

  function blowOutCandle() {
    if (state.candleBlown) return;
    state.candleBlown = true;
    stopMicListening();

    ["candle-flame-1", "candle-flame-2"].forEach((id) => {
      const f = document.getElementById(id);
      if (f) {
        f.classList.remove("blowing");
        f.classList.add("extinguished");
      }
    });

    ["smoke-group-1", "smoke-group-2"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) {
        s.classList.remove("rising");
        void s.offsetWidth;
        s.classList.add("rising");
      }
    });

    document.getElementById("mic-panel").classList.add("hidden");
    document.getElementById("blown-result").classList.remove("hidden");

    launchConfettiBurst(160);
    playMidnightChime();
    if (!state.musicOn && !state.musicUserMuted) {
      setTimeout(() => {
        if (!state.musicOn && !state.musicUserMuted) startMusic(false);
      }, 650);
    }
  }

  async function startMicListening() {
    if (state.micActive || state.candleBlown) return;

    const micBtn = document.getElementById("btn-enable-mic");
    const micBtnText = document.getElementById("mic-btn-text");
    const meterWrap = document.getElementById("mic-meter-wrap");
    const meterFill = document.getElementById("mic-meter-fill");
    const f1 = document.getElementById("candle-flame-1");
    const f2 = document.getElementById("candle-flame-2");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      micBtnText.textContent = "Mic tidak tersedia — klik lilinnya saja ya!";
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);

      state.micActive = true;
      state.micStream = stream;
      state.micCtx = ctx;
      state.blowFrames = 0;

      micBtn.classList.add("hidden");
      meterWrap.classList.remove("hidden");

      const data = new Uint8Array(analyser.frequencyBinCount);

      const detect = () => {
        if (!state.micActive || state.candleBlown) return;

        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;

        const pct = Math.min(100, Math.max(6, Math.round((avg / 62) * 100)));
        meterFill.style.width = `${pct}%`;

        if (avg > 20) {
          f1.classList.add("blowing");
          f2.classList.add("blowing");
        } else {
          f1.classList.remove("blowing");
          f2.classList.remove("blowing");
        }

        if (avg > 40) {
          state.blowFrames += 1;
          if (state.blowFrames >= 5) {
            blowOutCandle();
            return;
          }
        } else {
          state.blowFrames = Math.max(0, state.blowFrames - 1);
        }

        state.micRaf = requestAnimationFrame(detect);
      };

      detect();
    } catch (_) {
      micBtnText.textContent = "Izin mic ditolak — klik lilinnya saja ya!";
    }
  }

  function stopMicListening() {
    state.micActive = false;
    if (state.micRaf) {
      cancelAnimationFrame(state.micRaf);
      state.micRaf = null;
    }
    if (state.micStream) {
      state.micStream.getTracks().forEach((t) => t.stop());
      state.micStream = null;
    }
    if (state.micCtx) {
      state.micCtx.close().catch(() => {});
      state.micCtx = null;
    }

    const micBtn = document.getElementById("btn-enable-mic");
    const meterWrap = document.getElementById("mic-meter-wrap");
    if (micBtn) micBtn.classList.remove("hidden");
    if (meterWrap) meterWrap.classList.add("hidden");
  }

  function setupCelebrationInteraction() {
    document.getElementById("btn-enable-mic").addEventListener("click", startMicListening);
    document.getElementById("cake-btn").addEventListener("click", blowOutCandle);
    document.getElementById("btn-click-blow").addEventListener("click", blowOutCandle);
    document.getElementById("btn-relight").addEventListener("click", resetCandleState);
    document.getElementById("btn-to-wishes-after-cake").addEventListener("click", () => {
      navigateTo("wishes");
    });
  }

  /* -------------------- GOLDEN & TWILIGHT CONFETTI ENGINE -------------------- */
  let confettiParticles = [];
  let confettiRunning = false;

  function launchConfettiBurst(count = 130) {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#ffe1ab", "#f6bd74", "#e68aa5", "#a9bcf5", "#ffffff", "#d89cf6"];

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.0 + Math.random() * 4.2,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 9,
        shape: Math.random() > 0.35 ? "rect" : "circle",
        alpha: 1,
      });
    }

    if (confettiRunning) return;
    confettiRunning = true;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      for (const p of confettiParticles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.038;
        p.rot += p.vrot;
        if (p.y > canvas.height * 0.82) p.alpha -= 0.015;

        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          if (p.shape === "rect") {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive > 0) {
        confettiParticles = confettiParticles.filter((p) => p.alpha > 0 && p.y < canvas.height + 40);
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = [];
        confettiRunning = false;
      }
    }

    requestAnimationFrame(tick);
  }

  /* -------------------- REAL-TIME COUNTDOWN -------------------- */
  function startCountdownLoop() {
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function update() {
      const info = getBirthdayInfo();
      if (info.isUnlocked) {
        setText("cd-days", "00");
        setText("cd-hours", "00");
        setText("cd-mins", "00");
        setText("cd-secs", "00");
        return;
      }

      const diff = info.targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setText("cd-days", "00");
        setText("cd-hours", "00");
        setText("cd-mins", "00");
        setText("cd-secs", "00");
        syncPreviewSwitchUI();
        updateGiftStatusUI();
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      setText("cd-days", pad(days));
      setText("cd-hours", pad(hours));
      setText("cd-mins", pad(mins));
      setText("cd-secs", pad(secs));
    }

    update();
    setInterval(update, 1000);
  }

  /* -------------------- GLOWING FLOWER MODAL + FIREFLIES -------------------- */
  let firefliesRaf = null;
  let fireflies = [];
  let burstSparks = [];

  function startFireflies() {
    const canvas = document.getElementById("fireflies-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    fireflies = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -0.14 - Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.4 ? "#ffe1a8" : "#f2a4bc",
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        f.phase += 0.032;

        if (f.y < -10) {
          f.y = canvas.height + 10;
          f.x = Math.random() * canvas.width;
        }
        if (f.x < -10) f.x = canvas.width + 10;
        if (f.x > canvas.width + 10) f.x = -10;

        const alpha = 0.24 + (Math.sin(f.phase) + 1) * 0.36;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 14;
        ctx.shadowColor = f.color;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      burstSparks = burstSparks.filter((s) => s.alpha > 0.02);
      for (const s of burstSparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy *= 0.97;
        s.alpha -= 0.02;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.shadowBlur = 16;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      firefliesRaf = requestAnimationFrame(draw);
    }

    firefliesRaf = requestAnimationFrame(draw);
  }

  function spawnGlowBurst() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.44;
    const palette = ["#ffffff", "#ffe1ab", "#f6bd74", "#f2a4bc", "#b5c6ff"];
    for (let i = 0; i < 38; i++) {
      const angle = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.2;
      const speed = 2 + Math.random() * 5.2;
      burstSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: 1.8 + Math.random() * 2.8,
        alpha: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  function stopFireflies() {
    if (firefliesRaf) {
      cancelAnimationFrame(firefliesRaf);
      firefliesRaf = null;
    }
    burstSparks = [];
  }

  function setupGlowFlowerModal() {
    const modal = document.getElementById("glow-flower-modal");
    const openBtn = document.getElementById("btn-open-glow-flower");
    const closeBtn = document.getElementById("btn-close-glow-modal");
    const flowerBtn = document.getElementById("glow-flower-interactive");

    const open = () => {
      modal.classList.remove("hidden");
      document.body.classList.add("modal-open");
      startFireflies();
      spawnGlowBurst();
      playMidnightChime();
    };

    const close = () => {
      modal.classList.add("hidden");
      document.body.classList.remove("modal-open");
      stopFireflies();
    };

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    flowerBtn.addEventListener("click", () => {
      spawnGlowBurst();
      playMidnightChime();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) close();
    });
  }

  /* -------------------- MEMORIES: BLOOMING FLOWER TOGGLE -------------------- */
  function setupMemoriesFlower() {
    const toggleBtn = document.getElementById("btn-toggle-flower");
    const panel = document.getElementById("flower-reveal-panel");
    const stage = document.getElementById("blooming-flower-stage");

    toggleBtn.addEventListener("click", () => {
      state.flowerOpen = !state.flowerOpen;
      if (state.flowerOpen) {
        panel.classList.remove("hidden");
        toggleBtn.textContent = CFG.memories.closeFlowerLabel;
        stage.classList.remove("is-blooming");
        void stage.offsetWidth;
        stage.classList.add("is-blooming");
        playMidnightChime();
        setTimeout(() => {
          panel.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      } else {
        panel.classList.add("hidden");
        stage.classList.remove("is-blooming");
        toggleBtn.textContent = CFG.memories.openFlowerLabel;
      }
    });
  }

  /* -------------------- STARRY NIGHT SKY + AMBER CITY BOKEH -------------------- */
  function startMidnightSkyCanvas() {
    const canvas = document.getElementById("bg-particles");
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.78,
      r: 0.7 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    const bokehs = Array.from({ length: 14 }, () => ({
      x: Math.random() * canvas.width,
      y: canvas.height * 0.45 + Math.random() * canvas.height * 0.55,
      r: 14 + Math.random() * 26,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.08 - Math.random() * 0.16,
      color: Math.random() > 0.35 ? "rgba(246, 189, 116, 0.075)" : "rgba(230, 138, 165, 0.065)",
    }));

    let shootingStar = null;

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft warm streetlight bokeh orbs
      for (const b of bokehs) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.y < -40) {
          b.y = canvas.height + 40;
          b.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.2 + (Math.sin(s.phase) + 1) * 0.38;
        ctx.fillStyle = `rgba(255, 246, 224, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional delicate shooting star
      if (!shootingStar && Math.random() < 0.004) {
        shootingStar = {
          x: Math.random() * canvas.width * 0.8 + canvas.width * 0.1,
          y: Math.random() * canvas.height * 0.3,
          vx: 5.5,
          vy: 2.4,
          life: 1,
        };
      }
      if (shootingStar) {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 232, 185, ${shootingStar.life.toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 8, shootingStar.y - shootingStar.vy * 8);
        ctx.stroke();
        ctx.restore();
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.025;
        if (shootingStar.life <= 0) shootingStar = null;
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  /* ============================================================
     AUDIO ENGINE: KHALID - HOPELESS (SLOWED + REVERB) + FALLBACK
     1) Custom MP3 (`config.customAudioUrl`) if configured
     2) Official YouTube IFrame Embed (`config.youtubeAudioIds`)
        with `strict-origin-when-cross-origin` Referrer + auto backup
        + gentle iOS Safari 1-tap helper if WebKit blocks auto-play
     3) Offline / fallback lush Slowed+Reverb Rhodes synth (G-Bm-C-Am)
     ============================================================ */
  let audioCtx = null;
  let dryBus = null;
  let wetBus = null;
  let bgmTimer = null;
  let barIndex = 0;

  const isHttpOrigin =
    window.location.protocol === "http:" || window.location.protocol === "https:";
  const ytAudioIds = Array.isArray(CFG.youtubeAudioIds) ? CFG.youtubeAudioIds : [];
  let ytPlayer = null;
  let ytReady = false;
  let ytPlaying = false;
  let ytFailedAll = false;
  let ytTrackIdx = 0;
  let ytPendingPlay = false;
  let ytLastIntentUser = false;
  let ytWatchdogTimer = null;
  let ytApiFallbackTimer = null;

  function setMusicButtonUI(isActive) {
    const btn = document.getElementById("music-toggle");
    const icon = document.getElementById("music-icon");
    const label = document.getElementById("music-label");
    const eq = document.getElementById("music-eq");
    if (!btn || !icon || !label || !eq) return;

    if (isActive) {
      icon.textContent = "🔊";
      label.textContent = "Sound ON";
      eq.classList.remove("hidden");
      btn.classList.add("active-mode");
      btn.classList.remove("pulse-invite");
    } else {
      icon.textContent = "🔈";
      label.textContent = "On Sound";
      eq.classList.add("hidden");
      btn.classList.remove("active-mode");
    }
  }

  function showYtDrawer(show) {
    const drawer = document.getElementById("yt-audio-drawer");
    if (!drawer) return;
    drawer.classList.toggle("is-prompting", Boolean(show));
    drawer.setAttribute("aria-hidden", show ? "false" : "true");
  }

  function initYouTubeAudioHost() {
    if (!isHttpOrigin || ytAudioIds.length === 0) {
      ytFailedAll = true;
      return;
    }

    const mount = document.getElementById("yt-player-mount");
    if (!mount || document.getElementById("yt-bg-iframe")) return;

    const firstId = ytAudioIds[0];
    const iframe = document.createElement("iframe");
    iframe.id = "yt-bg-iframe";
    iframe.title = "Background Sound";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
    iframe.allowFullscreen = false;
    iframe.src =
      `https://www.youtube.com/embed/${firstId}` +
      `?enablejsapi=1&playsinline=1&loop=1&playlist=${firstId}` +
      `&rel=0&modestbranding=1&controls=1` +
      `&origin=${encodeURIComponent(window.location.origin)}`;
    mount.appendChild(iframe);

    const createPlayer = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      ytPlayer = new window.YT.Player("yt-bg-iframe", {
        events: {
          onReady: () => {
            ytReady = true;
            clearTimeout(ytApiFallbackTimer);
            try {
              ytPlayer.setVolume(100);
            } catch (_) {}
            if (ytPendingPlay && state.musicOn) {
              ytPendingPlay = false;
              playYouTubeWithWatchdog(ytLastIntentUser);
            }
          },
          onStateChange: (ev) => {
            const YTState = window.YT && window.YT.PlayerState ? window.YT.PlayerState : {};
            if (ev.data === YTState.PLAYING || ev.data === 1) {
              ytPlaying = true;
              clearTimeout(ytWatchdogTimer);
              clearTimeout(bgmTimer);
              showYtDrawer(false);
              state.musicOn = true;
              state.musicUserMuted = false;
              setMusicButtonUI(true);
            } else if (ev.data === YTState.ENDED || ev.data === 0) {
              if (state.musicOn) {
                try {
                  ytPlayer.seekTo(0, true);
                  ytPlayer.playVideo();
                } catch (_) {}
              }
            } else if (ev.data === YTState.PAUSED || ev.data === 2) {
              ytPlaying = false;
            }
          },
          onError: () => {
            ytPlaying = false;
            clearTimeout(ytWatchdogTimer);
            ytTrackIdx += 1;
            if (ytTrackIdx < ytAudioIds.length && ytPlayer) {
              const nextId = ytAudioIds[ytTrackIdx];
              try {
                if (state.musicOn) {
                  ytPlayer.loadVideoById(nextId);
                  scheduleYtWatchdog(ytLastIntentUser);
                } else {
                  ytPlayer.cueVideoById(nextId);
                }
                return;
              } catch (_) {}
            }
            // All YouTube candidates failed — seamlessly use built-in slowed+reverb synth
            ytFailedAll = true;
            showYtDrawer(false);
            if (state.musicOn) {
              startFallbackSynth();
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === "function") prevReady();
        createPlayer();
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => {
        ytFailedAll = true;
        if (state.musicOn && !ytPlaying) startFallbackSynth();
      };
      document.head.appendChild(tag);
    }

    const closeBtn = document.getElementById("yt-drawer-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        showYtDrawer(false);
        if (state.musicOn && !ytPlaying) {
          startFallbackSynth();
        }
      });
    }
  }

  function scheduleYtWatchdog(isUserTap) {
    clearTimeout(ytWatchdogTimer);
    ytWatchdogTimer = setTimeout(() => {
      if (!state.musicOn || ytPlaying || ytFailedAll) return;

      let pState = -1;
      try {
        pState = ytPlayer && typeof ytPlayer.getPlayerState === "function"
          ? ytPlayer.getPlayerState()
          : -1;
      } catch (_) {}

      // If still buffering (3), wait a bit longer before showing the iOS 1-tap helper
      if (pState === 3) {
        ytWatchdogTimer = setTimeout(() => {
          if (!state.musicOn || ytPlaying || ytFailedAll) return;
          if (isUserTap) {
            showYtDrawer(true);
          } else {
            state.musicOn = false;
            setMusicButtonUI(false);
          }
        }, 2800);
        return;
      }

      if (pState !== 1) {
        if (isUserTap) {
          // On iPhone Safari, cross-origin playVideo() may require 1 direct tap inside iframe
          showYtDrawer(true);
        } else {
          // For auto-trigger (gift/candle), don't disturb UI with a popup
          state.musicOn = false;
          setMusicButtonUI(false);
        }
      }
    }, 1800);
  }

  function playYouTubeWithWatchdog(isUserTap) {
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(100);
      ytPlayer.playVideo();
      scheduleYtWatchdog(isUserTap);
    } catch (_) {
      if (isUserTap) showYtDrawer(true);
      else startFallbackSynth();
    }
  }

  function startFallbackSynth() {
    clearTimeout(bgmTimer);
    ensureAudioBus();
    barIndex = 0;
    scheduleNightBar();
  }

  function createReverbImpulse(ctx, seconds = 2.6, decay = 2.4) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function ensureAudioBus() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtx();

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-15, audioCtx.currentTime);
      compressor.knee.setValueAtTime(18, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.01, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.2, audioCtx.currentTime);

      const master = audioCtx.createGain();
      master.gain.setValueAtTime(0.96, audioCtx.currentTime);
      master.connect(compressor);
      compressor.connect(audioCtx.destination);

      const dry = audioCtx.createGain();
      dry.gain.setValueAtTime(0.75, audioCtx.currentTime);
      dry.connect(master);

      const convolver = audioCtx.createConvolver();
      convolver.buffer = createReverbImpulse(audioCtx, 2.7, 2.3);
      const wet = audioCtx.createGain();
      wet.gain.setValueAtTime(0.55, audioCtx.currentTime);
      convolver.connect(wet);
      wet.connect(master);

      dryBus = dry;
      wetBus = convolver;
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return { ctx: audioCtx, dry: dryBus, wet: wetBus };
  }

  // Fallback Dreamy Slowed + Reverb Progression in G Major (Gmaj7 -> Bm7 -> Cmaj7 -> Am9)
  const NIGHT_BARS = [
    {
      bass: 98.0, // G2
      chord: [196.0, 246.94, 293.66, 369.99, 493.88], // Gmaj7
      melody: [
        { beat: 0.0, freq: 587.33, dur: 1.5 }, // D5
        { beat: 1.5, freq: 493.88, dur: 1.1 }, // B4
        { beat: 2.7, freq: 440.0, dur: 1.2 }, // A4
      ],
    },
    {
      bass: 123.47, // B2
      chord: [246.94, 293.66, 369.99, 440.0, 493.88], // Bm7
      melody: [
        { beat: 0.0, freq: 587.33, dur: 1.4 }, // D5
        { beat: 1.5, freq: 659.25, dur: 1.1 }, // E5
        { beat: 2.75, freq: 587.33, dur: 1.2 }, // D5
      ],
    },
    {
      bass: 130.81, // C3
      chord: [261.63, 329.63, 392.0, 493.88, 523.25], // Cmaj7
      melody: [
        { beat: 0.0, freq: 659.25, dur: 1.4 }, // E5
        { beat: 1.5, freq: 587.33, dur: 1.1 }, // D5
        { beat: 2.75, freq: 493.88, dur: 1.2 }, // B4
      ],
    },
    {
      bass: 110.0, // A2
      chord: [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
      melody: [
        { beat: 0.0, freq: 523.25, dur: 1.5 }, // C5
        { beat: 1.7, freq: 493.88, dur: 1.1 }, // B4
        { beat: 2.9, freq: 392.0, dur: 1.1 }, // G4
      ],
    },
  ];

  function playRhodesTone(freq, startT, durSec, peakGain, type = "triangle", sendWet = true) {
    const { ctx, dry, wet } = ensureAudioBus();

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = type;
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, startT);
    osc2.frequency.setValueAtTime(freq * 1.003, startT);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1650, startT);
    filter.frequency.exponentialRampToValueAtTime(750, startT + durSec);

    gain.gain.setValueAtTime(0.0008, startT);
    gain.gain.linearRampToValueAtTime(peakGain, startT + 0.045);
    gain.gain.exponentialRampToValueAtTime(peakGain * 0.42, startT + durSec * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0008, startT + durSec * 1.15);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(dry);
    if (sendWet) gain.connect(wet);

    osc1.start(startT);
    osc2.start(startT);
    osc1.stop(startT + durSec * 1.2);
    osc2.stop(startT + durSec * 1.2);
  }

  function scheduleNightBar() {
    if (!state.musicOn || ytPlaying) return;

    const { ctx } = ensureAudioBus();
    const bar = NIGHT_BARS[barIndex % NIGHT_BARS.length];
    const beatSec = 0.9; // dreamy slowed R&B feel
    const barSec = beatSec * 4;
    const now = ctx.currentTime + 0.04;

    playRhodesTone(bar.bass, now, barSec * 0.95, 0.34, "sine", false);

    bar.chord.forEach((freq, idx) => {
      playRhodesTone(freq, now + idx * 0.11, barSec * 0.92, 0.15, "triangle", true);
    });

    bar.melody.forEach((note) => {
      const t = now + note.beat * beatSec;
      playRhodesTone(note.freq, t, note.dur * beatSec, 0.32, "triangle", true);
    });

    barIndex++;
    bgmTimer = setTimeout(scheduleNightBar, barSec * 1000);
  }

  function startMusic(isUserTap = true) {
    if (state.musicOn) return;
    state.musicOn = true;
    state.musicUserMuted = false;
    ytLastIntentUser = Boolean(isUserTap);
    setMusicButtonUI(true);

    // 1) Custom MP3 priority if configured
    if (CFG.customAudioUrl && CFG.customAudioUrl.trim() !== "") {
      if (!state.customAudioEl) {
        state.customAudioEl = new Audio(CFG.customAudioUrl);
        state.customAudioEl.loop = true;
        state.customAudioEl.volume = 0.95;
      }
      state.customAudioEl.play().catch(() => {
        startFallbackSynth();
      });
      return;
    }

    // 2) Official YouTube Embed for Khalid - Hopeless (Slowed + Reverb)
    if (isHttpOrigin && !ytFailedAll && ytAudioIds.length > 0) {
      clearTimeout(bgmTimer);
      if (ytPlayer && ytReady) {
        playYouTubeWithWatchdog(isUserTap);
      } else {
        ytPendingPlay = true;
        clearTimeout(ytApiFallbackTimer);
        ytApiFallbackTimer = setTimeout(() => {
          if (state.musicOn && !ytReady && !ytPlaying) {
            if (isUserTap) {
              showYtDrawer(true);
            } else {
              startFallbackSynth();
            }
          }
        }, 3200);
      }
      return;
    }

    // 3) Offline / fallback built-in synth
    startFallbackSynth();
  }

  function stopMusic() {
    state.musicOn = false;
    state.musicUserMuted = true;
    ytPendingPlay = false;
    ytPlaying = false;
    clearTimeout(bgmTimer);
    clearTimeout(ytWatchdogTimer);
    clearTimeout(ytApiFallbackTimer);
    showYtDrawer(false);

    if (state.customAudioEl) {
      state.customAudioEl.pause();
    }

    if (ytPlayer && ytReady) {
      try {
        ytPlayer.pauseVideo();
      } catch (_) {}
    }

    setMusicButtonUI(false);
  }

  function toggleMusic() {
    if (state.musicOn) stopMusic();
    else startMusic(true);
  }

  function playSoftPluck(freq = 523.25) {
    try {
      const { ctx } = ensureAudioBus();
      playRhodesTone(freq, ctx.currentTime, 0.42, 0.24, "sine", true);
    } catch (_) {}
  }

  function playMidnightChime() {
    try {
      const { ctx } = ensureAudioBus();
      [440.0, 523.25, 659.25, 783.99, 987.77].forEach((f, idx) => {
        playRhodesTone(f, ctx.currentTime + idx * 0.085, 0.85, 0.22, "triangle", true);
      });
    } catch (_) {}
  }

  /* -------------------- UTILITIES -------------------- */
  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -------------------- BOOTSTRAP -------------------- */
  function init() {
    // Dismiss splash screen immediately on schedule (plus CSS fallback)
    setTimeout(() => {
      const splash = document.getElementById("splash-screen");
      if (splash) {
        splash.classList.add("fade-out");
        splash.setAttribute("aria-hidden", "true");
      }
    }, 1250);

    try { hydrateContent(); } catch (_) {}
    try { startMidnightSkyCanvas(); } catch (_) {}
    try { startFloatingOrbs(); } catch (_) {}
    try { startCountdownLoop(); } catch (_) {}
    try { setupCuteBearTaps(); } catch (_) {}
    try { setupGiftInteraction(); } catch (_) {}
    try { setupCelebrationInteraction(); } catch (_) {}
    try { setupGlowFlowerModal(); } catch (_) {}
    try { setupMemoriesFlower(); } catch (_) {}
    try { initYouTubeAudioHost(); } catch (_) {}

    document.getElementById("btn-go-gift").addEventListener("click", () => {
      navigateTo("gift");
    });

    document.getElementById("switch-preview-home").addEventListener("click", togglePreviewHariH);
    document.getElementById("switch-preview-gift").addEventListener("click", togglePreviewHariH);

    document.getElementById("confetti-pop-btn").addEventListener("click", (e) => {
      launchConfettiBurst(100);
      spawnMiniStickers(e.clientX || window.innerWidth * 0.25, e.clientY || 60, 10);
      playMidnightChime();
    });

    document.getElementById("music-toggle").addEventListener("click", toggleMusic);

    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.dataset.nav);
      });
    });

    window.addEventListener("hashchange", syncRouteFromHash);
    try { syncRouteFromHash(); } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
