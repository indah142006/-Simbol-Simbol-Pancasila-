/**
 * Fairy-Tale Web Audio Synthesizer & Bahasa Indonesia Narration Helper
 * Zero external audio files required.
 */

window.GameAudio = (function () {
  let ctx = null;
  let muted = false;
  let musicEnabled = false;
  let musicTimer = null;
  let musicStep = 0;

  // Gentle whimsical fairytale marimba melody (C major pentatonic + warm 7ths)
  const MELODY_NOTES = [
    523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 659.25,
    523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 523.25
  ];

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.18, type = "triangle", gainPeak = 0.14, delay = 0) {
    if (muted) return;
    const ac = ensureCtx();
    if (!ac) return;

    const now = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    playTone(660, 0.09, "sine", 0.09, 0);
    playTone(880, 0.09, "triangle", 0.07, 0.03);
  }

  function playMagicSparkle() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((f, idx) => {
      playTone(f, 0.24, "sine", 0.08, idx * 0.045);
    });
  }

  function playCorrect() {
    playTone(523.25, 0.14, "triangle", 0.14, 0);
    playTone(659.25, 0.14, "triangle", 0.14, 0.08);
    playTone(783.99, 0.18, "triangle", 0.15, 0.16);
    playTone(1046.5, 0.35, "sine", 0.16, 0.24);
  }

  function playWrong() {
    playTone(349.23, 0.16, "triangle", 0.11, 0);
    playTone(277.18, 0.24, "triangle", 0.1, 0.11);
  }

  function playBadgeUnlock() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((f, idx) => {
      playTone(f, idx === notes.length - 1 ? 0.5 : 0.18, "triangle", 0.13, idx * 0.075);
    });
  }

  function playVictory() {
    const fanfare = [
      [523.25, 0.14, 0],
      [659.25, 0.14, 0.11],
      [783.99, 0.14, 0.22],
      [1046.5, 0.28, 0.34],
      [783.99, 0.14, 0.55],
      [1046.5, 0.55, 0.68]
    ];
    fanfare.forEach(([f, dur, d]) => {
      playTone(f, dur, "triangle", 0.15, d);
      playTone(f * 1.5, dur * 0.8, "sine", 0.05, d);
    });
  }

  function startMusicLoop() {
    if (musicTimer) return;
    musicStep = 0;
    musicTimer = setInterval(() => {
      if (muted || !musicEnabled) return;
      const freq = MELODY_NOTES[musicStep % MELODY_NOTES.length];
      playTone(freq, 0.45, "sine", 0.038, 0);
      if (musicStep % 4 === 0) {
        playTone(freq / 2, 0.6, "triangle", 0.025, 0);
      }
      musicStep++;
    }, 520);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function toggleMute() {
    muted = !muted;
    if (muted) {
      stopSpeech();
    }
    return muted;
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    if (musicEnabled) {
      ensureCtx();
      startMusicLoop();
    } else {
      stopMusicLoop();
    }
    return musicEnabled;
  }

  function speak(text) {
    if (muted || !("speechSynthesis" in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "id-ID";
      utter.rate = 0.96;
      utter.pitch = 1.12;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("id"));
      if (idVoice) utter.voice = idVoice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speech cancellation errors
      }
    }
  }

  return {
    playClick,
    playMagicSparkle,
    playCorrect,
    playWrong,
    playBadgeUnlock,
    playVictory,
    toggleMute,
    toggleMusic,
    isMuted: () => muted,
    isMusicOn: () => musicEnabled,
    speak,
    stopSpeech
  };
})();
