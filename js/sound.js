(() => {
  const mutedKey = "meridyen_muted";
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioContext = null;
  let muted = false;
  let warnedAboutAudio = false;

  try {
    muted = window.localStorage.getItem(mutedKey) === "true";
  } catch (error) {
    console.error("Ses tercihleri okunamadı.", error);
  }

  function getAudioContext() {
    if (!AudioContextClass) {
      if (!warnedAboutAudio) {
        console.warn("Bu tarayıcı Web Audio API desteklemiyor.");
        warnedAboutAudio = true;
      }
      return null;
    }

    if (!audioContext) audioContext = new AudioContextClass();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(error => {
        console.error("Ses motoru başlatılamadı.", error);
      });
    }
    return audioContext;
  }

  function playTone({
    frequency,
    endFrequency = frequency,
    duration = 0.12,
    delay = 0,
    type = "sine",
    volume = 0.08,
    filterFrequency = 2400
  }) {
    if (muted) return;
    const context = getAudioContext();
    if (!context) return;

    const startAt = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), startAt + duration);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(filterFrequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.015);
    oscillator.addEventListener("ended", () => {
      oscillator.disconnect();
      filter.disconnect();
      gain.disconnect();
    }, { once: true });
  }

  function unlockAudio() {
    getAudioContext();
    document.removeEventListener("pointerdown", unlockAudio, true);
    document.removeEventListener("keydown", unlockAudio, true);
  }

  document.addEventListener("pointerdown", unlockAudio, true);
  document.addEventListener("keydown", unlockAudio, true);

  window.SoundFX = Object.freeze({
    select() {
      playTone({ frequency: 720, duration: 0.045, volume: 0.045 });
    },
    placeToken() {
      playTone({ frequency: 185, endFrequency: 125, duration: 0.14, type: "triangle", volume: 0.11, filterFrequency: 900 });
      playTone({ frequency: 310, endFrequency: 220, duration: 0.08, delay: 0.025, type: "sine", volume: 0.035 });
    },
    pass() {
      playTone({ frequency: 470, endFrequency: 285, duration: 0.2, type: "triangle", volume: 0.065 });
    },
    stageChange() {
      playTone({ frequency: 440, duration: 0.12, volume: 0.055 });
      playTone({ frequency: 660, duration: 0.16, delay: 0.09, volume: 0.06 });
    },
    tickWarning() {
      playTone({ frequency: 1050, duration: 0.035, volume: 0.035 });
    },
    roundReveal(hasPoints) {
      if (hasPoints) {
        [523.25, 659.25, 783.99].forEach((frequency, index) => {
          playTone({ frequency, duration: 0.32, delay: index * 0.075, volume: 0.055 });
        });
      } else {
        playTone({ frequency: 392, endFrequency: 330, duration: 0.28, type: "triangle", volume: 0.05 });
      }
    },
    victory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
        playTone({ frequency, duration: 0.42, delay: index * 0.11, volume: 0.06 });
      });
    },
    toggleMuted() {
      muted = !muted;
      try {
        window.localStorage.setItem(mutedKey, String(muted));
      } catch (error) {
        console.error("Ses tercihi kaydedilemedi.", error);
      }
      if (!muted) getAudioContext();
      return muted;
    },
    get muted() {
      return muted;
    }
  });
})();
