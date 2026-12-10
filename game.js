/**
 * Petualangan Simbol Pancasila — Core Game Controller
 * Mengelola Beranda, Mode Belajar Interaktif, Mini-Game Susun Perisai, dan Kuis Latihan
 */

(function () {
  const STORAGE_KEY = "petualangan_pancasila_v1";
  const DATA = window.PANCASILA_DATA;

  const state = {
    screen: "home",
    playerName: "",
    score: 0,
    earnedBadges: [],
    puzzleCompleted: false,
    quizBestScore: 0,
    speechAuto: false,

    // Home
    homeActiveSilaId: null,
    resetConfirmArmed: false,

    // Learn Mode
    learnTab: "garuda", // "garuda" | 1..5
    learnSubTab: "makna", // "makna" | "contoh" | "tantangan"
    activeHotspotId: "sayap",
    miniCheckSelected: null,
    miniCheckPassed: false,

    // Puzzle Mode
    puzzleStage: 1, // 1: Shield slots, 2: Secret meaning match, 3: Victory
    puzzlePlaced: [], // array of silaIds placed
    puzzleSelectedSila: null,
    puzzleTrayOrder: [],
    puzzleGaraMsg:
      "Pilih salah satu simbol di sebelah kanan, lalu klik atau seret ke posisi yang tepat pada Perisai Garuda!",
    puzzleGaraMood: "idle",

    // Stage 2 Match
    matchParts: [],
    matchMeanings: [],
    matchSelectedPartId: null,
    matchSelectedMeaningId: null,
    matchedIds: [],
    matchShakeId: null,

    // Quiz Mode
    quizQuestions: [],
    quizIndex: 0,
    quizHearts: 3,
    quizStreak: 0,
    quizHintsLeft: 2,
    quizHintUsedOnCurrent: false,
    quizEliminatedOpts: [],
    quizAnsweredIndex: null,
    quizCorrectCount: 0,
    quizRoundScore: 0,
    quizMissedSilas: [],
    quizShowOutOfHearts: false,
    quizFinished: false
  };

  // DOM References
  const els = {};

  function cacheDOM() {
    els.screens = {
      home: document.getElementById("screen-home"),
      learn: document.getElementById("screen-learn"),
      puzzle: document.getElementById("screen-puzzle"),
      quiz: document.getElementById("screen-quiz")
    };
    els.modeNav = document.getElementById("modeNav");
    els.hudScore = document.getElementById("hudScore");
    els.hudBadges = document.getElementById("hudBadges");
    els.btnHomeBrand = document.getElementById("btnHomeBrand");
    els.btnToggleSpeech = document.getElementById("btnToggleSpeech");
    els.btnToggleMusic = document.getElementById("btnToggleMusic");
    els.btnToggleMute = document.getElementById("btnToggleMute");
    els.muteEmoji = document.getElementById("muteEmoji");

    els.playerNameInput = document.getElementById("playerNameInput");
    els.homeShieldContainer = document.getElementById("homeShieldContainer");
    els.homeShieldPreview = document.getElementById("homeShieldPreview");
    els.homeGaraText = document.getElementById("homeGaraText");
    els.btnHomeSpeak = document.getElementById("btnHomeSpeak");
    els.homeLearnProgress = document.getElementById("homeLearnProgress");
    els.homePuzzleStatus = document.getElementById("homePuzzleStatus");
    els.homeQuizBest = document.getElementById("homeQuizBest");
    els.homeBadgeShelf = document.getElementById("homeBadgeShelf");
    els.btnResetProgress = document.getElementById("btnResetProgress");

    els.learnWorldTabs = document.getElementById("learnWorldTabs");
    els.learnStage = document.getElementById("learnStage");
    els.puzzleStage = document.getElementById("puzzleStage");
    els.quizStage = document.getElementById("quizStage");

    els.celebrationModal = document.getElementById("celebrationModal");
    els.modalTitle = document.getElementById("modalTitle");
    els.modalBody = document.getElementById("modalBody");
    els.modalCloseBtn = document.getElementById("modalCloseBtn");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.playerName === "string") state.playerName = saved.playerName;
      if (typeof saved.score === "number") state.score = saved.score;
      if (Array.isArray(saved.earnedBadges)) state.earnedBadges = saved.earnedBadges;
      if (typeof saved.puzzleCompleted === "boolean") state.puzzleCompleted = saved.puzzleCompleted;
      if (typeof saved.quizBestScore === "number") state.quizBestScore = saved.quizBestScore;
    } catch {
      // Ignore storage access issues
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          playerName: state.playerName,
          score: state.score,
          earnedBadges: state.earnedBadges,
          puzzleCompleted: state.puzzleCompleted,
          quizBestScore: state.quizBestScore
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  function addScore(points) {
    state.score += points;
    saveProgress();
    updateHUD();
  }

  function updateHUD() {
    els.hudScore.textContent = String(state.score);
    els.hudBadges.textContent = `${state.earnedBadges.length} / 5`;
    els.homeLearnProgress.textContent = `${state.earnedBadges.length} / 5 Lencana Sila`;
    els.homePuzzleStatus.textContent = state.puzzleCompleted
      ? "Selesai! Perisai Sempurna ✓"
      : "2 Tahap Interaktif";
    els.homeQuizBest.textContent = `Skor Terbaik: ${state.quizBestScore} Bintang`;
  }

  function renderModal(title, body) {
    els.modalTitle.textContent = title;
    els.modalBody.textContent = body;
    els.celebrationModal.classList.remove("is-hidden");
  }

  function closeModal() {
    els.celebrationModal.classList.add("is-hidden");
  }

  function maybeSpeak(text) {
    if (state.speechAuto) {
      window.GameAudio.speak(text);
    }
  }

  function goToScreen(target) {
    window.GameAudio.playClick();
    window.GameAudio.stopSpeech();
    state.screen = target;

    Object.entries(els.screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === target);
    });

    els.modeNav.classList.toggle("is-hidden", target === "home");
    els.modeNav.querySelectorAll(".nav-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-nav") === target);
    });

    if (target === "home") {
      renderHome();
    } else if (target === "learn") {
      renderLearnScreen();
    } else if (target === "puzzle") {
      if (state.puzzleStage === 3 || state.puzzleTrayOrder.length === 0) {
        initPuzzleGame();
      } else {
        renderPuzzleScreen();
      }
    } else if (target === "quiz") {
      if (state.quizQuestions.length === 0 || state.quizFinished) {
        initQuizGame();
      } else {
        renderQuizScreen();
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     SCREEN 1: HOME
     ======================================================================== */
  function renderHome() {
    updateHUD();
    if (els.playerNameInput.value !== state.playerName) {
      els.playerNameInput.value = state.playerName;
    }

    window.GarudaShieldUI.render({
      container: els.homeShieldContainer,
      filledIds: [1, 2, 3, 4, 5],
      activeId: state.homeActiveSilaId,
      interactive: true,
      onSelectSlot: (silaId, slotEl, event) => {
        const sila = DATA.silas.find((s) => s.id === silaId);
        if (!sila) return;
        state.homeActiveSilaId = silaId;
        window.GameAudio.playMagicSparkle();

        const rect = slotEl.getBoundingClientRect();
        window.MagicFX.spawnSparkles(
          event?.clientX || rect.left + rect.width / 2,
          event?.clientY || rect.top + rect.height / 2,
          20
        );

        els.homeShieldPreview.innerHTML = `
          <strong>${escapeHtml(sila.silaNumber)}: ${escapeHtml(sila.symbolName)}</strong> —
          "${escapeHtml(sila.bunyi)}"<br/>
          <small>Letak: ${escapeHtml(sila.shieldPositionLabel)}</small>
        `;
        const msg = `Ini simbol ${sila.symbolName} untuk ${sila.silaNumber}: ${sila.bunyi}! ${sila.meaningPoints[0].text}`;
        els.homeGaraText.textContent = `"${msg}"`;
        maybeSpeak(msg);
        renderHome();
      }
    });

    // Render badge shelf
    els.homeBadgeShelf.innerHTML = DATA.silas
      .map((s) => {
        const earned = state.earnedBadges.includes(s.id);
        return `
          <div class="sila-badge-chip ${earned ? "is-earned" : ""}" title="${escapeHtml(s.silaNumber)}: ${escapeHtml(s.symbolName)}">
            <span>${s.badgeIcon}</span>
            <span>${escapeHtml(s.symbolName)}</span>
            ${earned ? "<span>✓</span>" : ""}
          </div>
        `;
      })
      .join("");
  }

  /* ========================================================================
     SCREEN 2: LEARN MODE (MATERI PKN KELAS 4 SD)
     ======================================================================== */
  function openLearnTab(tab) {
    window.GameAudio.playClick();
    window.GameAudio.stopSpeech();
    state.learnTab = tab;
    state.learnSubTab = "makna";
    state.miniCheckSelected = null;
    state.miniCheckPassed = false;
    renderLearnScreen();
  }

  function renderLearnScreen() {
    const tabs = [
      { id: "garuda", label: "🦅 Rahasia Garuda", earned: false },
      ...DATA.silas.map((s) => ({
        id: s.id,
        label: `${s.badgeIcon} ${s.silaNumber}`,
        earned: state.earnedBadges.includes(s.id)
      }))
    ];

    els.learnWorldTabs.innerHTML = tabs
      .map((t) => {
        const isActive = state.learnTab === t.id;
        return `
          <button
            class="world-tab-btn ${isActive ? "is-active" : ""}"
            data-learn-tab="${t.id}"
            type="button"
            role="tab"
            aria-selected="${isActive}"
          >
            <span>${escapeHtml(t.label)}</span>
            ${t.earned ? '<span class="tab-check">✓</span>' : ""}
          </button>
        `;
      })
      .join("");

    els.learnWorldTabs.querySelectorAll("[data-learn-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-learn-tab");
        openLearnTab(val === "garuda" ? "garuda" : Number(val));
      });
    });

    if (state.learnTab === "garuda") {
      renderGarudaIntroTab();
    } else {
      renderSilaWorldTab(state.learnTab);
    }
  }

  function renderGarudaIntroTab() {
    const info = DATA.garudaIntro;
    const activeSpot = info.hotspots.find((h) => h.id === state.activeHotspotId) || info.hotspots[0];

    els.learnStage.innerHTML = `
      <section class="sila-visual-card">
        <div class="showcase-label">✨ Lambang Negara Republik Indonesia ✨</div>
        <div id="learnGarudaShield" class="shield-svg-wrap" style="margin: 8px auto;"></div>
        <div class="sila-meta-pills">
          <span class="meta-pill">🗓️ Kemerdekaan: 17-8-1945</span>
          <span class="meta-pill">📜 Kitab Sutasoma</span>
        </div>

        <div class="gara-companion-card" style="margin-top: 16px; text-align: left;">
          <div class="gara-portrait-wrap">
            <div class="gara-aura-ring"></div>
            <img src="assets/images/mascot-gara.jpg" alt="Gara" class="gara-portrait" />
          </div>
          <div class="gara-bubble">
            <div class="gara-name-tag">Pesan Gara</div>
            <p>"${escapeHtml(activeSpot.desc)}"</p>
            <button id="btnSpeakLearn" class="mini-speak-btn" type="button">🔊 Dengarkan Gara</button>
          </div>
        </div>
      </section>

      <section class="storybook-panel">
        <span class="sila-header-tag">Pendahuluan Materi PKN</span>
        <h2>${escapeHtml(info.title)}</h2>
        <div class="bunyi-sila-banner">${escapeHtml(info.summary)}</div>
        <p style="margin: 0 0 8px; font-weight: 800; color: var(--ink-muted);">
          ${escapeHtml(info.subtitle)}
        </p>

        <div class="hotspot-grid">
          ${info.hotspots
            .map(
              (h) => `
              <button
                type="button"
                class="hotspot-btn ${h.id === activeSpot.id ? "is-active" : ""}"
                data-hotspot-id="${h.id}"
              >
                <span>${escapeHtml(h.badge)}</span>
                <strong>${escapeHtml(h.label)}</strong>
              </button>
            `
            )
            .join("")}
        </div>

        <div class="hotspot-detail-box">
          <h3>✨ ${escapeHtml(activeSpot.label)} (${escapeHtml(activeSpot.badge)})</h3>
          <p>${escapeHtml(activeSpot.desc)}</p>
        </div>

        <div class="learn-footer-nav">
          <button id="btnBackHomeFromLearn" class="disney-btn btn-royal" type="button">
            🏰 Kembali ke Beranda
          </button>
          <button id="btnNextToSila1" class="disney-btn btn-gold" type="button">
            Jelajahi Sila ke-1 →
          </button>
        </div>
      </section>
    `;

    window.GarudaShieldUI.render({
      container: document.getElementById("learnGarudaShield"),
      filledIds: [1, 2, 3, 4, 5],
      interactive: true,
      onSelectSlot: (silaId) => {
        openLearnTab(silaId);
      }
    });

    els.learnStage.querySelectorAll("[data-hotspot-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        window.GameAudio.playMagicSparkle();
        state.activeHotspotId = btn.getAttribute("data-hotspot-id");
        const rect = btn.getBoundingClientRect();
        window.MagicFX.spawnSparkles(
          e.clientX || rect.left + rect.width / 2,
          e.clientY || rect.top + rect.height / 2,
          14
        );
        renderGarudaIntroTab();
        const spot = info.hotspots.find((h) => h.id === state.activeHotspotId);
        if (spot) maybeSpeak(spot.label + ". " + spot.desc);
      });
    });

    document.getElementById("btnSpeakLearn").addEventListener("click", () => {
      window.GameAudio.speak(`${activeSpot.label}. ${activeSpot.desc}`);
    });
    document.getElementById("btnBackHomeFromLearn").addEventListener("click", () => goToScreen("home"));
    document.getElementById("btnNextToSila1").addEventListener("click", () => openLearnTab(1));
  }

  function renderSilaWorldTab(silaId) {
    const sila = DATA.silas.find((s) => s.id === silaId);
    if (!sila) return;
    const isEarned = state.earnedBadges.includes(sila.id);

    let subTabHtml = "";
    if (state.learnSubTab === "makna") {
      subTabHtml = `
        <div class="meaning-list">
          ${sila.meaningPoints
            .map(
              (m) => `
              <div class="meaning-item">
                <div class="meaning-icon">${m.icon}</div>
                <div>
                  <strong>${escapeHtml(m.title)}</strong>
                  <p>${escapeHtml(m.text)}</p>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
        <div class="magic-fact-box">
          💡 <strong>Fakta Ajaib:</strong> ${escapeHtml(sila.magicFact)}
        </div>
      `;
    } else if (state.learnSubTab === "contoh") {
      subTabHtml = `
        <div class="meaning-list">
          ${sila.examples
            .map(
              (ex, i) => `
              <div class="meaning-item">
                <div class="meaning-icon">${ex.icon}</div>
                <div>
                  <strong>Contoh Sikap ${i + 1}</strong>
                  <p>${escapeHtml(ex.text)}</p>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    } else {
      // Tantangan Lencana
      const mc = sila.miniCheck;
      const optionsHtml = mc.options
        .map((opt, idx) => {
          let cls = "mini-opt-btn";
          if (state.miniCheckSelected !== null) {
            if (idx === mc.correctIndex && state.miniCheckPassed) cls += " is-correct";
            else if (idx === state.miniCheckSelected && idx !== mc.correctIndex) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-mini-opt="${idx}">${escapeHtml(opt)}</button>`;
        })
        .join("");

      let feedbackHtml = "";
      if (state.miniCheckSelected !== null) {
        if (state.miniCheckPassed) {
          feedbackHtml = `<div class="mini-feedback ok">🎉 ${escapeHtml(mc.feedbackOk)}</div>`;
        } else {
          feedbackHtml = `<div class="mini-feedback try">💭 ${escapeHtml(mc.feedbackTry)}</div>`;
        }
      }

      subTabHtml = `
        <div class="mini-check-card">
          <h3>🏅 Tebak Cepat untuk Membuka Lencana ${escapeHtml(sila.symbolName)}!</h3>
          <p style="margin: 0 0 12px; font-weight: 800; font-size: 1rem;">${escapeHtml(mc.question)}</p>
          <div class="mini-options">${optionsHtml}</div>
          ${feedbackHtml}
        </div>
      `;
    }

    const prevActionLabel = sila.id === 1 ? "← Rahasia Garuda" : `← Sila ke-${sila.id - 1}`;
    const nextActionLabel =
      sila.id === 5 ? "Misi Susun Perisai 🛡️" : `Sila ke-${sila.id + 1} →`;

    els.learnStage.innerHTML = `
      <section class="sila-visual-card">
        <div class="showcase-label">✨ ${escapeHtml(sila.worldTitle)} ✨</div>
        <div class="sila-art-frame">
          <img src="${escapeHtml(sila.image)}" alt="Simbol ${escapeHtml(sila.symbolName)}" />
          <div class="sila-art-shimmer"></div>
        </div>
        <h3 style="margin: 4px 0 6px; font-family: var(--font-display); color: var(--gold-light); font-size: 1.35rem;">
          ${sila.badgeIcon} Simbol: ${escapeHtml(sila.symbolName)}
        </h3>
        <div class="sila-meta-pills">
          <span class="meta-pill">🎨 Latar: ${escapeHtml(sila.bgColorName)}</span>
          <span class="meta-pill">🛡️ ${escapeHtml(sila.shieldPositionLabel)}</span>
          <span class="meta-pill">${isEarned ? "🏅 Lencana Terbuka!" : "🔒 Selesaikan Tantangan"}</span>
        </div>

        <div class="gara-companion-card" style="margin-top: 16px; text-align: left;">
          <div class="gara-portrait-wrap ${state.miniCheckPassed ? "is-joy" : ""}">
            <div class="gara-aura-ring"></div>
            <img src="assets/images/mascot-gara.jpg" alt="Gara" class="gara-portrait" />
          </div>
          <div class="gara-bubble">
            <div class="gara-name-tag">Gara si Garuda Muda</div>
            <p>"${escapeHtml(sila.garaIntro)}"</p>
            <button id="btnSpeakSila" class="mini-speak-btn" type="button">🔊 Bacakan Materi Sila ${sila.id}</button>
          </div>
        </div>
      </section>

      <section class="storybook-panel">
        <span class="sila-header-tag">${escapeHtml(sila.silaNumber)} • Pancasila</span>
        <h2>Simbol ${escapeHtml(sila.symbolName)}</h2>
        <div class="bunyi-sila-banner">"${escapeHtml(sila.bunyi)}"</div>

        <div class="sub-tabs">
          <button type="button" class="sub-tab-btn ${state.learnSubTab === "makna" ? "is-active" : ""}" data-sub-tab="makna">
            ✨ Makna Simbol
          </button>
          <button type="button" class="sub-tab-btn ${state.learnSubTab === "contoh" ? "is-active" : ""}" data-sub-tab="contoh">
            🌟 Contoh Sikap
          </button>
          <button type="button" class="sub-tab-btn ${state.learnSubTab === "tantangan" ? "is-active" : ""}" data-sub-tab="tantangan">
            🏅 Tantangan Lencana ${isEarned ? "✓" : ""}
          </button>
        </div>

        ${subTabHtml}

        <div class="learn-footer-nav">
          <button id="btnPrevLearn" class="disney-btn btn-royal" type="button">${prevActionLabel}</button>
          <button id="btnNextLearn" class="disney-btn btn-gold" type="button">${nextActionLabel}</button>
        </div>
      </section>
    `;

    els.learnStage.querySelectorAll("[data-sub-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.GameAudio.playClick();
        state.learnSubTab = btn.getAttribute("data-sub-tab");
        renderSilaWorldTab(sila.id);
      });
    });

    els.learnStage.querySelectorAll("[data-mini-opt]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const chosen = Number(btn.getAttribute("data-mini-opt"));
        state.miniCheckSelected = chosen;
        if (chosen === sila.miniCheck.correctIndex) {
          state.miniCheckPassed = true;
          window.GameAudio.playBadgeUnlock();
          const rect = btn.getBoundingClientRect();
          window.MagicFX.spawnSparkles(
            e.clientX || rect.left + rect.width / 2,
            e.clientY || rect.top + rect.height / 2,
            26
          );
          if (!state.earnedBadges.includes(sila.id)) {
            state.earnedBadges.push(sila.id);
            addScore(25);
            window.MagicFX.spawnCelebration();
            renderModal(
              `Lencana ${sila.symbolName} Terbuka!`,
              `Hebat! Kamu mendapatkan +25 Bintang dan lencana ${sila.silaNumber} (${sila.symbolName}).`
            );
          }
        } else {
          state.miniCheckPassed = false;
          window.GameAudio.playWrong();
        }
        renderLearnScreen();
      });
    });

    document.getElementById("btnSpeakSila").addEventListener("click", () => {
      const spoken = `${sila.silaNumber}: ${sila.bunyi}. Simbolnya adalah ${sila.symbolName}. ${sila.meaningPoints
        .map((m) => m.title + ", " + m.text)
        .join(" ")}`;
      window.GameAudio.speak(spoken);
    });

    document.getElementById("btnPrevLearn").addEventListener("click", () => {
      openLearnTab(sila.id === 1 ? "garuda" : sila.id - 1);
    });
    document.getElementById("btnNextLearn").addEventListener("click", () => {
      if (sila.id === 5) {
        goToScreen("puzzle");
      } else {
        openLearnTab(sila.id + 1);
      }
    });
  }

  /* ========================================================================
     SCREEN 3: MINI-GAME SUSUN PERISAI GARUDA
     ======================================================================== */
  function initPuzzleGame() {
    state.puzzleStage = 1;
    state.puzzlePlaced = [];
    state.puzzleSelectedSila = null;
    state.puzzleTrayOrder = shuffleArray(DATA.silas.map((s) => s.id));
    state.puzzleGaraMsg =
      "Ayo susun kembali Perisai Garuda! Klik salah satu simbol di sebelah kanan (atau seret), lalu klik tempat yang tepat di perisai!";
    state.puzzleGaraMood = "idle";

    state.matchParts = shuffleArray(DATA.secretMatchPairs);
    state.matchMeanings = shuffleArray(DATA.secretMatchPairs);
    state.matchSelectedPartId = null;
    state.matchSelectedMeaningId = null;
    state.matchedIds = [];
    state.matchShakeId = null;

    renderPuzzleScreen();
  }

  function attemptPlaceSymbolOnSlot(chosenSilaId, targetSlotSilaId, event) {
    if (!chosenSilaId || state.puzzlePlaced.includes(targetSlotSilaId)) return;

    const targetSila = DATA.silas.find((s) => s.id === targetSlotSilaId);
    const chosenSila = DATA.silas.find((s) => s.id === chosenSilaId);

    if (chosenSilaId === targetSlotSilaId) {
      state.puzzlePlaced.push(targetSlotSilaId);
      state.puzzleSelectedSila = null;
      addScore(30);
      window.GameAudio.playCorrect();
      window.MagicFX.spawnSparkles(
        event?.clientX || window.innerWidth * 0.4,
        event?.clientY || window.innerHeight * 0.45,
        24
      );
      state.puzzleGaraMood = "joy";
      state.puzzleGaraMsg = `Tepat sekali! ${chosenSila.symbolName} (${chosenSila.silaNumber}) berada di ${chosenSila.shieldPositionLabel}! (+30 Bintang)`;

      if (state.puzzlePlaced.length === 5) {
        window.GameAudio.playBadgeUnlock();
        window.MagicFX.spawnCelebration();
        state.puzzleGaraMsg =
          "Horeee! Kelima simbol sudah kembali ke Perisai Garuda! Sekarang klik tombol 'Lanjut ke Tahap 2' untuk membuka rahasia maknanya!";
      }
    } else {
      window.GameAudio.playWrong();
      state.puzzleGaraMood = "think";
      state.puzzleGaraMsg = `Ups! Kotak itu adalah posisi untuk ${targetSila.silaNumber} (berlatar warna ${targetSila.bgColorName}). Coba cari letak ${chosenSila.symbolName} (${chosenSila.shieldPositionLabel}) ya!`;
    }

    renderPuzzleScreen();
  }

  function renderPuzzleScreen() {
    if (state.puzzleStage === 1) {
      const slotDefs = [
        { silaId: 4, label: "Kiri Atas (Merah)", cls: "" },
        { silaId: 3, label: "Kanan Atas (Putih)", cls: "" },
        { silaId: 1, label: "Tengah Perisai (Hitam)", cls: "slot-center" },
        { silaId: 5, label: "Kiri Bawah (Putih)", cls: "" },
        { silaId: 2, label: "Kanan Bawah (Merah)", cls: "" }
      ];

      const stage1Complete = state.puzzlePlaced.length === 5;

      els.puzzleStage.innerHTML = `
        <div class="puzzle-card-shell">
          <div class="puzzle-header">
            <div>
              <span class="sila-header-tag">Tahap 1 dari 2 • Mini-Game Perisai</span>
              <h2>🛡️ Susun Kembali Perisai Garuda Pancasila</h2>
            </div>
            <div class="stat-pill">Terpasang: ${state.puzzlePlaced.length} / 5</div>
          </div>

          <div class="gara-companion-card" style="margin-bottom: 18px;">
            <div class="gara-portrait-wrap ${state.puzzleGaraMood === "joy" ? "is-joy" : state.puzzleGaraMood === "think" ? "is-think" : ""}">
              <div class="gara-aura-ring"></div>
              <img src="assets/images/mascot-gara.jpg" alt="Gara" class="gara-portrait" />
            </div>
            <div class="gara-bubble">
              <div class="gara-name-tag">Petunjuk Gara</div>
              <p>"${escapeHtml(state.puzzleGaraMsg)}"</p>
            </div>
          </div>

          <div class="puzzle-grid">
            <div class="puzzle-shield-board">
              <div class="showcase-label">Klik slot perisai atau seret simbol ke tombol posisi!</div>
              <div id="puzzleShieldSvg" class="shield-svg-wrap" style="max-width: 280px;"></div>
              <div class="slot-target-buttons">
                ${slotDefs
                  .map((slot) => {
                    const solved = state.puzzlePlaced.includes(slot.silaId);
                    const sila = DATA.silas.find((s) => s.id === slot.silaId);
                    return `
                      <button
                        type="button"
                        class="slot-drop-btn ${slot.cls} ${solved ? "is-solved" : ""}"
                        data-drop-slot="${slot.silaId}"
                        ${solved ? "disabled" : ""}
                      >
                        ${solved ? `✓ ${escapeHtml(sila.symbolName)} (${escapeHtml(sila.silaNumber)})` : `📍 ${escapeHtml(slot.label)}`}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <div>
              <h3 style="margin: 0 0 10px; font-family: var(--font-display); color: var(--gold-light);">
                Pilih atau Seret Simbol Pancasila:
              </h3>
              <div class="symbol-tray">
                ${state.puzzleTrayOrder
                  .map((silaId) => {
                    const s = DATA.silas.find((item) => item.id === silaId);
                    const placed = state.puzzlePlaced.includes(s.id);
                    const selected = state.puzzleSelectedSila === s.id;
                    return `
                      <div
                        class="tray-tile ${placed ? "is-placed" : ""} ${selected ? "is-selected" : ""}"
                        data-tray-sila="${s.id}"
                        draggable="${placed ? "false" : "true"}"
                        role="button"
                        tabindex="${placed ? "-1" : "0"}"
                      >
                        <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.symbolName)}" />
                        <div>
                          <strong>${escapeHtml(s.symbolName)}</strong>
                          <small>${escapeHtml(s.silaNumber)} • Latar ${escapeHtml(s.bgColorName)}</small>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>

              ${
                stage1Complete
                  ? `<div style="margin-top: 16px; text-align: right;">
                       <button id="btnGoPuzzleStage2" class="disney-btn btn-gold" type="button">
                         Lanjut ke Tahap 2: Cocokkan Makna Rahasia! ✨
                       </button>
                     </div>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;

      window.GarudaShieldUI.render({
        container: document.getElementById("puzzleShieldSvg"),
        filledIds: state.puzzlePlaced,
        interactive: true,
        puzzleMode: true,
        onSelectSlot: (slotSilaId, _el, e) => {
          if (state.puzzleSelectedSila) {
            attemptPlaceSymbolOnSlot(state.puzzleSelectedSila, slotSilaId, e);
          } else if (!state.puzzlePlaced.includes(slotSilaId)) {
            window.GameAudio.playClick();
            state.puzzleGaraMsg =
              "Pilih dahulu salah satu kartu simbol di sebelah kanan, baru klik slot pada perisai!";
            renderPuzzleScreen();
          }
        }
      });

      els.puzzleStage.querySelectorAll("[data-tray-sila]").forEach((tile) => {
        const sId = Number(tile.getAttribute("data-tray-sila"));
        if (state.puzzlePlaced.includes(sId)) return;

        tile.addEventListener("click", () => {
          window.GameAudio.playClick();
          state.puzzleSelectedSila = state.puzzleSelectedSila === sId ? null : sId;
          const s = DATA.silas.find((item) => item.id === sId);
          if (state.puzzleSelectedSila) {
            state.puzzleGaraMsg = `Kamu memilih ${s.symbolName} (${s.silaNumber}). Sekarang klik posisi ${s.bgColorName} yang tepat di Perisai Garuda!`;
          }
          renderPuzzleScreen();
        });

        tile.addEventListener("dragstart", (e) => {
          state.puzzleSelectedSila = sId;
          e.dataTransfer.setData("text/plain", String(sId));
        });
      });

      els.puzzleStage.querySelectorAll("[data-drop-slot]").forEach((btn) => {
        const targetId = Number(btn.getAttribute("data-drop-slot"));
        btn.addEventListener("click", (e) => {
          if (state.puzzleSelectedSila) {
            attemptPlaceSymbolOnSlot(state.puzzleSelectedSila, targetId, e);
          } else {
            window.GameAudio.playClick();
            state.puzzleGaraMsg = "Klik salah satu simbol di sebelah kanan dulu ya!";
            renderPuzzleScreen();
          }
        });
        btn.addEventListener("dragover", (e) => {
          e.preventDefault();
          btn.classList.add("is-dragover");
        });
        btn.addEventListener("dragleave", () => btn.classList.remove("is-dragover"));
        btn.addEventListener("drop", (e) => {
          e.preventDefault();
          btn.classList.remove("is-dragover");
          const draggedId = Number(e.dataTransfer.getData("text/plain")) || state.puzzleSelectedSila;
          attemptPlaceSymbolOnSlot(draggedId, targetId, e);
        });
      });

      const btnStage2 = document.getElementById("btnGoPuzzleStage2");
      if (btnStage2) {
        btnStage2.addEventListener("click", () => {
          window.GameAudio.playMagicSparkle();
          state.puzzleStage = 2;
          state.puzzleGaraMood = "idle";
          state.puzzleGaraMsg =
            "Hebat! Sekarang cocokkan Bagian Simbol di sebelah kiri dengan Maknanya di sebelah kanan!";
          renderPuzzleScreen();
        });
      }
      return;
    }

    if (state.puzzleStage === 2) {
      els.puzzleStage.innerHTML = `
        <div class="puzzle-card-shell">
          <div class="puzzle-header">
            <div>
              <span class="sila-header-tag">Tahap 2 dari 2 • Tantangan Makna</span>
              <h2>✨ Cocokkan Bagian Simbol &amp; Makna Rahasia</h2>
            </div>
            <div class="stat-pill">Cocok: ${state.matchedIds.length} / 5</div>
          </div>

          <div class="gara-companion-card" style="margin-bottom: 16px;">
            <div class="gara-portrait-wrap ${state.puzzleGaraMood === "joy" ? "is-joy" : ""}">
              <div class="gara-aura-ring"></div>
              <img src="assets/images/mascot-gara.jpg" alt="Gara" class="gara-portrait" />
            </div>
            <div class="gara-bubble">
              <div class="gara-name-tag">Petunjuk Gara</div>
              <p>"${escapeHtml(state.puzzleGaraMsg)}"</p>
            </div>
          </div>

          <div class="match-columns">
            <div class="match-col">
              <h3 style="margin: 0; font-family: var(--font-display); color: var(--gold-light);">
                1. Pilih Bagian Simbol:
              </h3>
              ${state.matchParts
                .map((p) => {
                  const isMatched = state.matchedIds.includes(p.id);
                  const isSel = state.matchSelectedPartId === p.id;
                  const isShake = state.matchShakeId === p.id;
                  return `
                    <button
                      type="button"
                      class="match-card-btn ${isMatched ? "is-matched" : ""} ${isSel ? "is-selected" : ""} ${isShake ? "is-shake" : ""}"
                      data-match-part="${p.id}"
                      ${isMatched ? "disabled" : ""}
                    >
                      ${isMatched ? "✓ " : "✨ "}${escapeHtml(p.part)} <small>(${escapeHtml(p.sila)})</small>
                    </button>
                  `;
                })
                .join("")}
            </div>

            <div class="match-col">
              <h3 style="margin: 0; font-family: var(--font-display); color: var(--gold-light);">
                2. Pilih Makna yang Sesuai:
              </h3>
              ${state.matchMeanings
                .map((m) => {
                  const isMatched = state.matchedIds.includes(m.id);
                  const isSel = state.matchSelectedMeaningId === m.id;
                  const isShake = state.matchShakeId === m.id;
                  return `
                    <button
                      type="button"
                      class="match-card-btn ${isMatched ? "is-matched" : ""} ${isSel ? "is-selected" : ""} ${isShake ? "is-shake" : ""}"
                      data-match-meaning="${m.id}"
                      ${isMatched ? "disabled" : ""}
                    >
                      ${isMatched ? "✓ " : "💡 "}${escapeHtml(m.meaning)}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      `;

      const checkPair = (event) => {
        if (!state.matchSelectedPartId || !state.matchSelectedMeaningId) return;
        if (state.matchSelectedPartId === state.matchSelectedMeaningId) {
          state.matchedIds.push(state.matchSelectedPartId);
          state.matchSelectedPartId = null;
          state.matchSelectedMeaningId = null;
          addScore(25);
          window.GameAudio.playCorrect();
          window.MagicFX.spawnSparkles(
            event?.clientX || window.innerWidth * 0.5,
            event?.clientY || window.innerHeight * 0.5,
            22
          );
          state.puzzleGaraMood = "joy";
          state.puzzleGaraMsg = "Mantap! Pasangan makna simbolnya sangat tepat! (+25 Bintang)";

          if (state.matchedIds.length === DATA.secretMatchPairs.length) {
            state.puzzleCompleted = true;
            addScore(50);
            window.GameAudio.playVictory();
            window.MagicFX.spawnCelebration();
            state.puzzleStage = 3;
          }
        } else {
          const badId = state.matchSelectedMeaningId;
          state.matchShakeId = badId;
          state.matchSelectedPartId = null;
          state.matchSelectedMeaningId = null;
          window.GameAudio.playWrong();
          state.puzzleGaraMood = "think";
          state.puzzleGaraMsg = "Hmm, belum cocok nih! Coba baca lagi bagian simbol dan maknanya dengan teliti ya!";
          setTimeout(() => {
            state.matchShakeId = null;
            if (state.screen === "puzzle" && state.puzzleStage === 2) renderPuzzleScreen();
          }, 480);
        }
        renderPuzzleScreen();
      };

      els.puzzleStage.querySelectorAll("[data-match-part]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          window.GameAudio.playClick();
          state.matchSelectedPartId = btn.getAttribute("data-match-part");
          checkPair(e);
          if (state.puzzleStage === 2) renderPuzzleScreen();
        });
      });

      els.puzzleStage.querySelectorAll("[data-match-meaning]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          window.GameAudio.playClick();
          state.matchSelectedMeaningId = btn.getAttribute("data-match-meaning");
          checkPair(e);
          if (state.puzzleStage === 2) renderPuzzleScreen();
        });
      });
      return;
    }

    // Stage 3: Victory
    els.puzzleStage.innerHTML = `
      <div class="certificate-scroll">
        <img src="assets/images/mascot-gara.jpg" alt="Gara" class="cert-seal" />
        <div class="storybook-ribbon" style="background:#fef3c7; color:#92400e; border-color:#d97706;">
          🛡️ Misi Perisai Selesai! 🛡️
        </div>
        <h2>Perisai Garuda Telah Bersinar Sempurna!</h2>
        <p style="font-weight: 700; color: var(--ink-muted); max-width: 560px; margin: 0 auto 16px;">
          Luar biasa! Kamu berhasil menempatkan kelima simbol Pancasila di posisinya yang benar dan
          mencocokkan seluruh makna rahasianya. Bonus <strong>+50 Bintang</strong> telah ditambahkan!
        </p>
        <div style="max-width: 240px; margin: 0 auto 18px;" id="puzzleVictoryShield"></div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px;">
          <button id="btnReplayPuzzle" class="disney-btn btn-royal" type="button">🔄 Main Lagi</button>
          <button id="btnPuzzleToQuiz" class="disney-btn btn-emerald" type="button">
            Lanjut ke Kuis Latihan ⭐
          </button>
        </div>
      </div>
    `;

    window.GarudaShieldUI.render({
      container: document.getElementById("puzzleVictoryShield"),
      filledIds: [1, 2, 3, 4, 5],
      interactive: false
    });

    document.getElementById("btnReplayPuzzle").addEventListener("click", () => {
      window.GameAudio.playClick();
      initPuzzleGame();
    });
    document.getElementById("btnPuzzleToQuiz").addEventListener("click", () => goToScreen("quiz"));
  }

  /* ========================================================================
     SCREEN 4: KUIS BINTANG NUSANTARA (15 SOAL LATIHAN)
     ======================================================================== */
  function initQuizGame() {
    state.quizQuestions = shuffleArray(DATA.quizQuestions);
    state.quizIndex = 0;
    state.quizHearts = 3;
    state.quizStreak = 0;
    state.quizHintsLeft = 2;
    state.quizHintUsedOnCurrent = false;
    state.quizEliminatedOpts = [];
    state.quizAnsweredIndex = null;
    state.quizCorrectCount = 0;
    state.quizRoundScore = 0;
    state.quizMissedSilas = [];
    state.quizShowOutOfHearts = false;
    state.quizFinished = false;

    renderQuizScreen();
  }

  function renderQuizScreen() {
    if (state.quizFinished) {
      renderQuizCertificate();
      return;
    }

    const q = state.quizQuestions[state.quizIndex];
    const total = state.quizQuestions.length;
    const progressPct = Math.round(((state.quizIndex + (state.quizAnsweredIndex !== null ? 1 : 0)) / total) * 100);
    const letters = ["A", "B", "C", "D"];

    const heartsHtml = Array.from({ length: 3 }, (_, i) => (i < state.quizHearts ? "❤️" : "🤍")).join("");

    let garaSpeech =
      "Baca soalnya pelan-pelan ya! Jika bingung, kamu bisa pakai Bantuan Gara (💡) untuk menyisihkan 2 jawaban salah!";
    let garaMood = "idle";

    if (state.quizShowOutOfHearts) {
      garaSpeech = "Jangan sedih! Gara siap mengisi ulang 3 hati semangatmu supaya kamu bisa menamatkan kuis ini!";
      garaMood = "think";
    } else if (state.quizAnsweredIndex !== null) {
      if (state.quizAnsweredIndex === q.correctIndex) {
        garaSpeech = "Yeay! Jawabanmu benar! Kamu memang anak cerdas kebanggaan Nusantara!";
        garaMood = "joy";
      } else {
        garaSpeech = "Tidak apa-apa salah, belajar itu butuh proses! Yuk baca penjelasannya di sebelah kanan!";
        garaMood = "think";
      }
    } else if (state.quizHintUsedOnCurrent) {
      garaSpeech = `Petunjuk Gara: ${q.hint}`;
      garaMood = "joy";
    }

    const optionsHtml = q.options
      .map((opt, idx) => {
        const isElim = state.quizEliminatedOpts.includes(idx);
        const answered = state.quizAnsweredIndex !== null;
        let cls = "quiz-opt-btn";
        if (isElim) cls += " is-eliminated";
        if (answered) {
          if (idx === q.correctIndex) cls += " is-correct";
          else if (idx === state.quizAnsweredIndex) cls += " is-wrong";
        }
        return `
          <button
            type="button"
            class="${cls}"
            data-quiz-opt="${idx}"
            ${answered || isElim || state.quizShowOutOfHearts ? "disabled" : ""}
          >
            <span class="quiz-opt-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    let explanationHtml = "";
    if (state.quizAnsweredIndex !== null) {
      const isRight = state.quizAnsweredIndex === q.correctIndex;
      const nextBtnHtml = state.quizShowOutOfHearts
        ? ""
        : `<div style="margin-top: 14px; text-align: right;">
             <button id="btnQuizNext" class="disney-btn btn-gold" type="button">
               ${state.quizIndex + 1 === total ? "Lihat Sertifikat Pahlawan! 🏆" : "Soal Berikutnya →"}
             </button>
           </div>`;
      explanationHtml = `
        <div class="quiz-explanation-box ${isRight ? "" : "is-wrong-exp"}">
          <strong>${isRight ? "✅ Benar Sekali!" : "❌ Kurang Tepat:"}</strong>
          ${escapeHtml(q.explanation)}
        </div>
        ${nextBtnHtml}
      `;
    }

    const outOfHeartsBanner = state.quizShowOutOfHearts
      ? `
        <div class="mini-check-card" style="margin-bottom: 16px; border-color: #e11d48; text-align: center;">
          <h3 style="color: #9f1239;">💖 Hati Semangat Habis!</h3>
          <p style="margin: 0 0 12px; font-weight: 700;">
            Tenang, Gara akan memulihkan 3 hatimu agar kamu tetap bisa menyelesaikan latihan ini!
          </p>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:10px;">
            <button id="btnRefillHearts" class="disney-btn btn-ruby" type="button">💖 Isi Ulang 3 Hati &amp; Lanjut</button>
            <button id="btnEndQuizEarly" class="disney-btn btn-royal" type="button">Lihat Hasil Sekarang</button>
          </div>
        </div>
      `
      : "";

    els.quizStage.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-topbar">
          <div class="stat-pill">📝 Soal ${state.quizIndex + 1} / ${total}</div>
          <div class="quiz-hearts" title="Sisa Hati">${heartsHtml}</div>
          <div class="stat-pill">🔥 Kombo: ${state.quizStreak}</div>
          <div class="stat-pill">⭐ Skor Kuis: ${state.quizRoundScore}</div>
          <button
            id="btnQuizHint"
            class="disney-btn btn-gold"
            style="padding: 8px 16px; font-size: 0.9rem;"
            type="button"
            ${state.quizHintsLeft <= 0 || state.quizHintUsedOnCurrent || state.quizAnsweredIndex !== null || state.quizShowOutOfHearts ? "disabled" : ""}
          >
            💡 Bantuan Gara (${state.quizHintsLeft})
          </button>
        </div>

        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width: ${progressPct}%;"></div>
        </div>

        ${outOfHeartsBanner}

        <div class="quiz-main-grid">
          <div>
            <div class="quiz-visual-box">
              <img src="${escapeHtml(q.image)}" alt="${escapeHtml(q.category)}" />
              <div style="font-family: var(--font-display); color: var(--gold-light); font-size: 0.96rem;">
                ${escapeHtml(q.category)}
              </div>
            </div>

            <div class="gara-companion-card" style="margin-top: 14px;">
              <div class="gara-portrait-wrap ${garaMood === "joy" ? "is-joy" : garaMood === "think" ? "is-think" : ""}">
                <div class="gara-aura-ring"></div>
                <img src="assets/images/mascot-gara.jpg" alt="Gara" class="gara-portrait" />
              </div>
              <div class="gara-bubble">
                <div class="gara-name-tag">Gara si Garuda Muda</div>
                <p>"${escapeHtml(garaSpeech)}"</p>
                <button id="btnSpeakQuiz" class="mini-speak-btn" type="button">🔊 Bacakan Soal</button>
              </div>
            </div>
          </div>

          <div class="quiz-question-card">
            <span class="quiz-category-chip">Soal ${state.quizIndex + 1} • ${escapeHtml(q.category)}</span>
            <h2 class="quiz-question-text">${escapeHtml(q.question)}</h2>
            <div class="quiz-options-grid">${optionsHtml}</div>
            ${explanationHtml}
          </div>
        </div>
      </div>
    `;

    els.quizStage.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const chosen = Number(btn.getAttribute("data-quiz-opt"));
        state.quizAnsweredIndex = chosen;

        if (chosen === q.correctIndex) {
          state.quizStreak += 1;
          state.quizCorrectCount += 1;
          const pts = 20 + Math.min(state.quizStreak - 1, 4) * 5;
          state.quizRoundScore += pts;
          addScore(pts);
          window.GameAudio.playCorrect();
          const rect = btn.getBoundingClientRect();
          window.MagicFX.spawnSparkles(
            e.clientX || rect.left + rect.width / 2,
            e.clientY || rect.top + rect.height / 2,
            24
          );
          maybeSpeak("Benar! " + q.explanation);
        } else {
          state.quizStreak = 0;
          state.quizHearts = Math.max(0, state.quizHearts - 1);
          if (q.silaId >= 1 && q.silaId <= 5 && !state.quizMissedSilas.includes(q.silaId)) {
            state.quizMissedSilas.push(q.silaId);
          }
          window.GameAudio.playWrong();
          maybeSpeak("Kurang tepat. " + q.explanation);
          if (state.quizHearts === 0 && state.quizIndex + 1 < total) {
            state.quizShowOutOfHearts = true;
          }
        }
        renderQuizScreen();
      });
    });

    const btnHint = document.getElementById("btnQuizHint");
    if (btnHint) {
      btnHint.addEventListener("click", () => {
        if (state.quizHintsLeft <= 0 || state.quizHintUsedOnCurrent) return;
        window.GameAudio.playMagicSparkle();
        state.quizHintsLeft -= 1;
        state.quizHintUsedOnCurrent = true;
        const wrongIndices = q.options
          .map((_, idx) => idx)
          .filter((idx) => idx !== q.correctIndex);
        state.quizEliminatedOpts = shuffleArray(wrongIndices).slice(0, 2);
        maybeSpeak(q.hint);
        renderQuizScreen();
      });
    }

    const btnSpeakQuiz = document.getElementById("btnSpeakQuiz");
    if (btnSpeakQuiz) {
      btnSpeakQuiz.addEventListener("click", () => {
        window.GameAudio.speak(`${q.question}. Pilihan jawabannya: ${q.options.join(". ")}`);
      });
    }

    const btnNext = document.getElementById("btnQuizNext");
    if (btnNext) {
      btnNext.addEventListener("click", () => {
        window.GameAudio.playClick();
        window.GameAudio.stopSpeech();
        if (state.quizIndex + 1 >= total) {
          finishQuiz();
        } else {
          state.quizIndex += 1;
          state.quizAnsweredIndex = null;
          state.quizHintUsedOnCurrent = false;
          state.quizEliminatedOpts = [];
          renderQuizScreen();
        }
      });
    }

    const btnRefill = document.getElementById("btnRefillHearts");
    if (btnRefill) {
      btnRefill.addEventListener("click", () => {
        window.GameAudio.playBadgeUnlock();
        state.quizHearts = 3;
        state.quizShowOutOfHearts = false;
        state.quizIndex += 1;
        state.quizAnsweredIndex = null;
        state.quizHintUsedOnCurrent = false;
        state.quizEliminatedOpts = [];
        renderQuizScreen();
      });
    }

    const btnEndEarly = document.getElementById("btnEndQuizEarly");
    if (btnEndEarly) {
      btnEndEarly.addEventListener("click", () => {
        finishQuiz();
      });
    }
  }

  function finishQuiz() {
    state.quizFinished = true;
    if (state.quizRoundScore > state.quizBestScore) {
      state.quizBestScore = state.quizRoundScore;
      saveProgress();
    }
    updateHUD();
    window.GameAudio.playVictory();
    window.MagicFX.spawnCelebration();
    renderQuizScreen();
  }

  function renderQuizCertificate() {
    const total = state.quizQuestions.length;
    const correct = state.quizCorrectCount;
    const accuracy = Math.round((correct / total) * 100);
    const stars = correct >= 13 ? "⭐⭐⭐" : correct >= 9 ? "⭐⭐" : "⭐";
    const titleRank =
      correct >= 13
        ? "Kesatria Utama Pancasila"
        : correct >= 9
          ? "Penjaga Perisai Nusantara"
          : "Petualang Muda Bersemangat";

    const displayName = state.playerName.trim() || "Pahlawan Muda Kelas 4 SD";
    const todayStr = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const reviewButtons = state.quizMissedSilas.length
      ? `
        <div style="margin: 14px 0; padding: 12px; border-radius: 16px; background: #fffbeb; border: 1.5px dashed #d97706;">
          <strong>💡 Rekomendasi Belajar Gara:</strong> Yuk ulangi sebentar materi
          ${state.quizMissedSilas
            .map((sid) => `<button type="button" class="mini-speak-btn" data-review-sila="${sid}">Sila ke-${sid}</button>`)
            .join(" ")}
          agar pemahamanmu makin sempurna!
        </div>
      `
      : "";

    els.quizStage.innerHTML = `
      <div class="certificate-scroll">
        <img src="assets/images/mascot-gara.jpg" alt="Cap Resmi Gara" class="cert-seal" />
        <div class="storybook-ribbon" style="background:#fef3c7; color:#92400e; border-color:#d97706;">
          🏆 Sertifikat Resmi Negeri Garuda 🏆
        </div>
        <h2>Sertifikat Pahlawan Pancasila</h2>
        <p style="margin: 0; font-weight: 700; color: var(--ink-muted);">
          Diberikan dengan bangga oleh Gara si Garuda Muda kepada:
        </p>
        <div class="cert-recipient">${escapeHtml(displayName)}</div>
        <p style="margin: 4px 0 12px; font-weight: 700;">
          Atas keberhasilan menyelesaikan Petualangan &amp; Latihan Soal PKN Kelas 4 SD<br />
          Materi: <strong>Makna Simbol-Simbol Pancasila</strong>
        </p>

        <div style="font-size: 2rem; margin: 6px 0;">${stars}</div>
        <div style="font-family: var(--font-display); color: #7c2d12; font-size: 1.15rem;">
          Gelar: ${escapeHtml(titleRank)}
        </div>

        <div class="cert-metrics">
          <div class="cert-metric-pill">✅ Benar: ${correct} / ${total}</div>
          <div class="cert-metric-pill">🎯 Ketepatan: ${accuracy}%</div>
          <div class="cert-metric-pill">⭐ Skor Ronde: ${state.quizRoundScore}</div>
        </div>

        <p style="font-size: 0.85rem; color: var(--ink-muted); font-weight: 700;">
          Diterbitkan pada ${escapeHtml(todayStr)} • Bhinneka Tunggal Ika
        </p>

        ${reviewButtons}

        <div class="no-print" style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top: 18px;">
          <button id="btnPrintCert" class="disney-btn btn-gold" type="button">🖨️ Cetak Sertifikat</button>
          <button id="btnRetryQuiz" class="disney-btn btn-emerald" type="button">🔄 Ulangi Kuis</button>
          <button id="btnCertHome" class="disney-btn btn-royal" type="button">🏰 Kembali ke Beranda</button>
        </div>
      </div>
    `;

    els.quizStage.querySelectorAll("[data-review-sila]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = Number(btn.getAttribute("data-review-sila"));
        state.learnTab = sid;
        state.learnSubTab = "makna";
        goToScreen("learn");
      });
    });

    document.getElementById("btnPrintCert").addEventListener("click", () => window.print());
    document.getElementById("btnRetryQuiz").addEventListener("click", () => {
      window.GameAudio.playClick();
      initQuizGame();
    });
    document.getElementById("btnCertHome").addEventListener("click", () => goToScreen("home"));
  }

  /* ========================================================================
     GLOBAL EVENT BINDING & BOOTSTRAP
     ======================================================================== */
  function bindEvents() {
    els.btnHomeBrand.addEventListener("click", () => goToScreen("home"));

    els.modeNav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => goToScreen(btn.getAttribute("data-nav")));
    });

    document.getElementById("btnGoLearn").addEventListener("click", () => goToScreen("learn"));
    document.getElementById("btnGoPuzzle").addEventListener("click", () => goToScreen("puzzle"));
    document.getElementById("btnGoQuiz").addEventListener("click", () => goToScreen("quiz"));

    els.playerNameInput.addEventListener("input", (e) => {
      state.playerName = e.target.value;
      saveProgress();
    });

    els.btnHomeSpeak.addEventListener("click", () => {
      window.GameAudio.speak(els.homeGaraText.textContent);
    });

    els.btnToggleSpeech.addEventListener("click", () => {
      state.speechAuto = !state.speechAuto;
      els.btnToggleSpeech.classList.toggle("is-active", state.speechAuto);
      window.GameAudio.playClick();
      if (!state.speechAuto) {
        window.GameAudio.stopSpeech();
      } else {
        window.GameAudio.speak("Halo! Suara Gara siap membantumu belajar Pancasila!");
      }
    });

    els.btnToggleMusic.addEventListener("click", () => {
      const on = window.GameAudio.toggleMusic();
      els.btnToggleMusic.classList.toggle("is-active", on);
      window.GameAudio.playClick();
    });

    els.btnToggleMute.addEventListener("click", () => {
      const muted = window.GameAudio.toggleMute();
      els.muteEmoji.textContent = muted ? "🔇" : "🔊";
      els.btnToggleMute.classList.toggle("is-active", muted);
    });

    els.btnResetProgress.addEventListener("click", () => {
      if (!state.resetConfirmArmed) {
        state.resetConfirmArmed = true;
        els.btnResetProgress.textContent = "⚠️ Klik sekali lagi untuk hapus kemajuan";
        setTimeout(() => {
          state.resetConfirmArmed = false;
          if (els.btnResetProgress) {
            els.btnResetProgress.textContent = "↺ Ulangi Kemajuan";
          }
        }, 3500);
        return;
      }
      state.resetConfirmArmed = false;
      state.score = 0;
      state.earnedBadges = [];
      state.puzzleCompleted = false;
      state.quizBestScore = 0;
      state.homeActiveSilaId = null;
      els.btnResetProgress.textContent = "↺ Ulangi Kemajuan";
      saveProgress();
      window.GameAudio.playClick();
      renderHome();
    });

    els.modalCloseBtn.addEventListener("click", () => {
      window.GameAudio.playClick();
      closeModal();
    });
    els.celebrationModal.addEventListener("click", (e) => {
      if (e.target === els.celebrationModal) closeModal();
    });
  }

  function init() {
    cacheDOM();
    loadProgress();
    window.MagicFX.init(document.getElementById("magicCanvas"));
    bindEvents();
    renderHome();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
