// =====================================================================
// PAPER PRACTICE - Animalese Voice Engine + Procedural SFX + Crossfade BGM
// Works 100% offline (file://) and online (GitHub Pages / HTTPS)
// =====================================================================

// Full 14-Character Cast Voice Profiles (Animalese / Bebebese Formant Synth)
const THERAPY_VOICES = {
  krista: {
    name: "Krista", preset: "Soft Breathy Whisper",
    wave: "sine", pitch: 430, formant: 1.24, speed: 46,
    bounce: 18, grit: 16, hp: 240, scoop: 0.1, tail: 0.02, soft: true
  },
  kayo: {
    name: "Kayo Hinazuki", preset: "Muffled Kazoo (Shy Guy)",
    wave: "square", pitch: 440, formant: 1.2, speed: 30,
    bounce: 48, grit: 26, hp: 240, scoop: 0.15, tail: 0.04
  },
  barclay: {
    name: "Reginald Barclay", preset: "Blathers",
    wave: "triangle", pitch: 397, formant: 1.16, speed: 35,
    bounce: 48, grit: 14, hp: 205, scoop: 0.15, tail: 0.02, vibrato: 12
  },
  tony: {
    name: "Tony Soprano", preset: "Resetti",
    wave: "sawtooth", pitch: 270, formant: 0.98, speed: 37,
    bounce: 78, grit: 64, hp: 190, scoop: 0.2, tail: 0.08
  },
  lip: {
    name: "Lip Gallagher", preset: "Fast-Talking Cynic",
    wave: "sawtooth", pitch: 320, formant: 1.14, speed: 23,
    bounce: 36, grit: 34, hp: 195, scoop: 0.11, tail: 0.11
  },
  rad: {
    name: "Rad Cunningham", preset: "Unhinged Witness",
    wave: "triangle", pitch: 482, formant: 1.3, speed: 34,
    bounce: 96, grit: 22, hp: 230, scoop: 0.2, tail: -0.04, stutter: true
  },
  dexter: {
    name: "Dexter Morgan", preset: "Lazy Goofball",
    wave: "triangle", pitch: 258, formant: 1.12, speed: 29,
    bounce: 52, grit: 40, hp: 195, scoop: 0.1, tail: 0.09, vibrato: 7
  },
  michael: {
    name: "Michael Scott", preset: "Smug Smooth-Talker",
    wave: "triangle", pitch: 398, formant: 1.23, speed: 29,
    bounce: 70, grit: 12, hp: 225, scoop: 0.25, tail: -0.04
  },
  joel: {
    name: "Joel Miller", preset: "Stoic Weathered Veteran",
    wave: "sawtooth", pitch: 272, formant: 0.96, speed: 44,
    bounce: 14, grit: 36, hp: 180, scoop: 0.07, tail: 0.05
  },
  hannibal: {
    name: "Hannibal Lecter", preset: "Stoic Weathered Veteran",
    wave: "sawtooth", pitch: 242, formant: 0.96, speed: 44,
    bounce: 14, grit: 14, hp: 180, scoop: 0.07, tail: 0.05, soft: true
  },
  squidward: {
    name: "Squidward", preset: "Nasal Clarinet Grump",
    wave: "square", pitch: 345, formant: 1.18, speed: 36,
    bounce: 50, grit: 14, hp: 200, scoop: 0.12, tail: 0.16, nasal: 1350
  },
  gordon: {
    name: "Gordon Ramsay", preset: "Acoustic Guitar Pluck",
    wave: "triangle", pitch: 328, formant: 1.21, speed: 31,
    bounce: 60, grit: 14, hp: 220, scoop: 0.11, tail: 0.01, instrument: "pluck"
  },
  walter: {
    name: "Walter White", preset: "Deadpan Bureaucrat",
    wave: "triangle", pitch: 200, formant: 1.08, speed: 48,
    bounce: 4, grit: 36, hp: 190, scoop: 0.05, tail: 0.01
  },
  raccoons: {
    name: "Three Raccoons", preset: "Chaotic Trio",
    wave: "triangle", pitch: 223, formant: 1.19, speed: 28,
    bounce: 68, grit: 16, hp: 230, scoop: 0.22, tail: -0.02, trio: true
  }
};

// Shared Web Audio Context so SFX and Animalese stay unlocked across Firefox & Chrome
const SharedAudio = (() => {
  let ctx = null;
  let noiseBuf = null;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function unlock() { ensure(); }
  ["click", "mousedown", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlock, { capture: true, passive: true });
  });

  return {
    ensure,
    unlock,
    getNoiseBuffer() {
      ensure();
      return noiseBuf;
    }
  };
})();

// Dual-Formant Animalese / Bebebese Dialogue Voice Engine
const AudioVoices = (() => {
  const FORMANTS = {
    a:{f1:730,f2:1120,p:0.04,c:"v"}, e:{f1:530,f2:1840,p:0.08,c:"v"},
    i:{f1:310,f2:2290,p:0.13,c:"v"}, o:{f1:560,f2:880,p:-0.04,c:"v"},
    u:{f1:340,f2:910,p:-0.07,c:"v"}, y:{f1:330,f2:2150,p:0.10,c:"v"},
    b:{f1:420,f2:1150,p:-0.03,c:"p"}, c:{f1:480,f2:1780,p:0.05,c:"s"},
    d:{f1:410,f2:1620,p:0.01,c:"p"}, f:{f1:450,f2:1480,p:0.06,c:"s"},
    g:{f1:380,f2:1380,p:-0.05,c:"p"}, h:{f1:600,f2:1520,p:0.02,c:"s"},
    j:{f1:360,f2:1920,p:0.04,c:"p"}, k:{f1:460,f2:1780,p:0.07,c:"p"},
    l:{f1:440,f2:1220,p:0.00,c:"v"}, m:{f1:350,f2:1080,p:-0.06,c:"v"},
    n:{f1:380,f2:1480,p:-0.02,c:"v"}, p:{f1:450,f2:1220,p:0.03,c:"p"},
    q:{f1:360,f2:980,p:-0.04,c:"p"}, r:{f1:490,f2:1350,p:-0.01,c:"v"},
    s:{f1:420,f2:2050,p:0.09,c:"s"}, t:{f1:440,f2:1820,p:0.06,c:"p"},
    v:{f1:410,f2:1320,p:-0.02,c:"v"}, w:{f1:340,f2:920,p:-0.05,c:"v"},
    x:{f1:460,f2:1950,p:0.07,c:"s"}, z:{f1:400,f2:1880,p:0.05,c:"s"}
  };

  let enabled = true;
  let mode = "animalese"; // "animalese" | "bebebese"
  let volume = 0.85;
  let master = null;
  let trioIndex = 0;
  let lastSpeakAt = 0;

  function ensureChain() {
    const c = SharedAudio.ensure();
    if (!c) return null;
    if (!master) {
      master = c.createGain();
      master.gain.value = volume;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.ratio.value = 5;
      master.connect(comp);
      comp.connect(c.destination);
    }
    return c;
  }

  function speakLetter(ch, charId = "krista", prosody = {}, timeOffset = 0) {
    if (!enabled) return;
    if (!ch || !/[a-z0-9]/i.test(ch)) return;

    // Throttle rapid bursts (except scheduled stutter echoes)
    if (timeOffset === 0) {
      const nowMs = performance.now();
      if (nowMs - lastSpeakAt < 48) return;
      lastSpeakAt = nowMs;
    }

    const c = ensureChain();
    if (!c || !master) return;

    const v = THERAPY_VOICES[charId] || THERAPY_VOICES.krista;
    const f = mode === "bebebese"
      ? FORMANTS.e
      : (FORMANTS[ch.toLowerCase()] || FORMANTS.a);

    const now = c.currentTime + timeOffset;
    const isPluck = v.instrument === "pluck";
    const dur = isPluck ? 0.095 : (v.speed >= 42 ? 0.076 : 0.062);

    let basePitch = v.pitch;
    if (v.trio) {
      const trioMults = [0.78, 1.35, 1.85];
      basePitch *= trioMults[trioIndex % 3];
      trioIndex++;
    }

    let freq = basePitch * (1 + f.p + (prosody.rise || 0) * 0.24) + (Math.random() * 2 - 1) * v.bounce;
    if (prosody.punch || prosody.isCaps) freq *= 1.09;
    if (prosody.mood === "whisper") freq *= 0.90;
    freq = Math.max(70, freq);

    const osc = c.createOscillator();
    osc.type = v.wave || "triangle";
    const startFreq = Math.max(60, freq * (1 - (v.scoop || 0.14)));
    const endFreq = Math.max(60, freq * (1 - (v.tail || 0.02)));
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.016);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

    // Vibrato LFO (Barclay, Dexter)
    if (v.vibrato) {
      const lfo = c.createOscillator();
      const lfoGain = c.createGain();
      lfo.frequency.value = v.vibrato;
      lfoGain.gain.value = freq * 0.045;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + dur + 0.02);
    }

    const hp = c.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = v.hp || 200;

    const env = c.createGain();
    const peakGain = (v.soft ? 0.36 : 0.48) * (prosody.mood === "whisper" ? 0.65 : prosody.mood === "shout" ? 1.18 : 1);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + (isPluck ? 0.003 : 0.006));
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (isPluck) {
      const overtone = c.createOscillator();
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, now);
      const overGain = c.createGain();
      overGain.gain.setValueAtTime(peakGain * 0.45, now);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(freq * 6, now);
      lp.frequency.exponentialRampToValueAtTime(freq * 1.5, now + dur);

      osc.connect(hp);
      hp.connect(lp);
      lp.connect(env);
      overtone.connect(overGain);
      overGain.connect(master);
      env.connect(master);
      overtone.start(now);
      overtone.stop(now + 0.05);
    } else {
      const f1 = c.createBiquadFilter();
      f1.type = "bandpass";
      f1.frequency.value = f.f1 * v.formant;
      f1.Q.value = 4.2;

      const f2 = c.createBiquadFilter();
      f2.type = "bandpass";
      f2.frequency.value = f.f2 * v.formant;
      f2.Q.value = 5.2;

      // Subtle direct fundamental warmth so bright formants stay audible over BGM
      const dryGain = c.createGain();
      dryGain.gain.value = v.soft ? 0.22 : 0.16;

      osc.connect(hp);
      hp.connect(f1);
      hp.connect(f2);
      hp.connect(dryGain);
      f1.connect(env);
      f2.connect(env);
      dryGain.connect(env);

      if (v.nasal) {
        const nasal = c.createBiquadFilter();
        nasal.type = "peaking";
        nasal.frequency.value = v.nasal;
        nasal.Q.value = 4.0;
        nasal.gain.value = 11;
        env.connect(nasal);
        nasal.connect(master);
      } else {
        env.connect(master);
      }
    }

    // Consonant breath/grit noise burst
    if (v.grit > 0) {
      const nBuf = SharedAudio.getNoiseBuffer();
      if (nBuf) {
        const noiseSrc = c.createBufferSource();
        noiseSrc.buffer = nBuf;
        const nFilter = c.createBiquadFilter();
        nFilter.type = "bandpass";
        nFilter.frequency.value = f.c === "s" ? 3200 : 1600;
        nFilter.Q.value = 2.2;
        const nGain = c.createGain();
        const gritVol = (v.grit / 100) * (f.c === "v" ? 0.08 : 0.18);
        nGain.gain.setValueAtTime(gritVol, now);
        nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);
        noiseSrc.connect(nFilter);
        nFilter.connect(nGain);
        nGain.connect(master);
        noiseSrc.start(now);
        noiseSrc.stop(now + 0.03);
      }
    }

    osc.start(now);
    osc.stop(now + dur + 0.02);

    // Occasional nervous double-tap stutter (Rad)
    if (v.stutter && timeOffset === 0 && Math.random() < 0.22) {
      speakLetter(ch, charId, prosody, 0.045);
    }
  }

  return {
    VOICES: THERAPY_VOICES,
    getProfile(charId) { return THERAPY_VOICES[charId] || THERAPY_VOICES.krista; },
    setEnabled(v) { enabled = !!v; },
    isEnabled() { return enabled; },
    setMode(m) { mode = m === "bebebese" ? "bebebese" : "animalese"; },
    getMode() { return mode; },
    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0.85));
      if (master) master.gain.value = volume;
    },
    getVolume() { return volume; },
    unlock() { ensureChain(); },
    speakLetter
  };
})();

const AudioSFX = (() => {
  let enabled = true;

  function ensure() {
    if (!enabled) return null;
    return SharedAudio.ensure();
  }

  function tone(freq, dur = 0.08, type = "sine", vol = 0.07, slideTo = null, delay = 0) {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function noise(dur = 0.09, vol = 0.04, cutoff = 1200) {
    const c = ensure();
    if (!c) return;
    const nBuf = SharedAudio.getNoiseBuffer();
    if (!nBuf) return;
    const src = c.createBufferSource();
    src.buffer = nBuf;
    const filt = c.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.value = cutoff;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(c.destination);
    src.start();
    src.stop(c.currentTime + dur + 0.02);
  }

  return {
    setEnabled(v) { enabled = !!v; },
    isEnabled() { return enabled; },
    unlock() { SharedAudio.unlock(); },
    blip(speaker = "krista", ch = "a", prosody = {}) {
      AudioVoices.speakLetter(ch, speaker, prosody);
    },
    paper() { noise(0.085, 0.055, 1900); },
    select() { tone(520, 0.06, "triangle", 0.055, 620); },
    cluePin() {
      tone(587, 0.09, "triangle", 0.075, null, 0);
      tone(880, 0.14, "triangle", 0.085, null, 0.07);
    },
    wrong() {
      tone(175, 0.14, "sawtooth", 0.05, 120, 0);
      tone(135, 0.16, "triangle", 0.045, 95, 0.09);
    },
    knock() {
      noise(0.05, 0.12, 340);
      tone(120, 0.06, "sine", 0.09, 75, 0);
      setTimeout(() => { noise(0.05, 0.12, 350); tone(125, 0.06, "sine", 0.09, 75, 0); }, 155);
      setTimeout(() => { noise(0.055, 0.13, 330); tone(118, 0.07, "sine", 0.1, 70, 0); }, 315);
    },
    tick() { tone(900, 0.025, "square", 0.018, 600); },
    breakthrough() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, "triangle", 0.08, null, i * 0.075));
    },
    commbadge() {
      tone(1175, 0.13, "sine", 0.09, 1568, 0);
      tone(1568, 0.17, "sine", 0.08, 1175, 0.13);
      tone(1976, 0.19, "triangle", 0.05, null, 0.28);
    },
    stamp() {
      noise(0.11, 0.16, 480);
      tone(110, 0.19, "triangle", 0.16, 46, 0);
    },
    fanfare() {
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.34, "triangle", 0.085, null, i * 0.09));
    },
    doorSlam() {
      noise(0.18, 0.18, 220);
      tone(95, 0.24, "sawtooth", 0.08, 38, 0);
    }
  };
})();

const AudioBGM = (() => {
  const TRACKS = {
    menu:    { src: "assets/audio/bgm_menu.mp3",    label: "Trés Bien (Case Select)",      wrapFade: 0.25 },
    prep:    { src: "assets/audio/bgm_prep.mp3",    label: "Excess Express at Day (Prep)", wrapFade: 0.22 },
    session: { src: "assets/audio/bgm_session.mp3", label: "Calming Drizzle (Session)",    wrapFade: 0.70 },
    noir:    { src: "assets/audio/bgm_noir.mp3",    label: "Play It Again (Session)",      wrapFade: 0.70 },
    late:    { src: "assets/audio/bgm_late.mp3",    label: "2:00 AM - Clear (Session)",    wrapFade: 0.75 },
    tense:   { src: "assets/audio/bgm_tense.mp3",   label: "Butterfly Kiss (Evaluation)",  wrapFade: 0.65 },
    heart:   { src: "assets/audio/bgm_heart.mp3",   label: "Tenderhearted (Breakthrough)", wrapFade: 0.75 }
  };

  let enabled = true;
  let volume = 0.45;
  let currentKey = null;
  let pendingKey = null;
  let activeIdx = 0;
  let fadeRaf = null;
  let loopMonitor = null;
  let isWrapping = false;
  let waitingUnlock = false;
  let playToken = 0;
  let onTrackChange = null;
  let onStatusChange = null;

  const decks = [new Audio(), new Audio()];
  decks.forEach((d) => {
    d.preload = "auto";
    d.loop = false;
    d.volume = 0;
  });

  function clampVol(v) {
    return Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0.45));
  }

  function emitStatus() {
    if (onStatusChange) {
      onStatusChange({
        enabled,
        waitingUnlock,
        playing: enabled && !!currentKey && !decks[activeIdx].paused,
        label: getCurrentLabel()
      });
    }
  }

  function getCurrentLabel() {
    const k = pendingKey || currentKey;
    return k && TRACKS[k] ? TRACKS[k].label : "Paused";
  }

  function stopFade() {
    if (fadeRaf) {
      cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  }

  function crossfade(fromDeck, toDeck, durationMs = 850) {
    stopFade();
    const startTime = performance.now();
    const fromStart = fromDeck ? fromDeck.volume : 0;
    const targetVol = enabled ? volume : 0;

    function step(now) {
      const p = Math.min(1, (now - startTime) / Math.max(40, durationMs));
      const ease = p * (2 - p);
      if (toDeck) toDeck.volume = clampVol(targetVol * ease);
      if (fromDeck && fromDeck !== toDeck) {
        fromDeck.volume = clampVol(fromStart * (1 - ease));
      }
      if (p < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else {
        fadeRaf = null;
        if (fromDeck && fromDeck !== toDeck) {
          fromDeck.pause();
          fromDeck.volume = 0;
        }
        isWrapping = false;
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function startLoopMonitor() {
    if (loopMonitor) return;
    loopMonitor = setInterval(() => {
      if (!enabled || !currentKey || isWrapping) return;
      const deck = decks[activeIdx];
      if (!deck || deck.paused || !deck.duration || !Number.isFinite(deck.duration)) return;
      const track = TRACKS[currentKey];
      const wrapLead = track ? track.wrapFade : 0.6;
      const remaining = deck.duration - deck.currentTime;
      if (remaining <= wrapLead && remaining > 0) {
        isWrapping = true;
        const myToken = ++playToken;
        const nextIdx = 1 - activeIdx;
        const nextDeck = decks[nextIdx];
        nextDeck.src = track.src;
        nextDeck.currentTime = 0;
        nextDeck.volume = 0;
        const p = nextDeck.play();
        const finishWrap = () => {
          if (myToken !== playToken || !enabled) {
            nextDeck.pause();
            isWrapping = false;
            return;
          }
          const oldDeck = decks[activeIdx];
          activeIdx = nextIdx;
          crossfade(oldDeck, nextDeck, Math.round(wrapLead * 1000));
        };
        if (p && typeof p.then === "function") {
          p.then(finishWrap).catch(() => { isWrapping = false; });
        } else {
          finishWrap();
        }
      }
    }, 110);
  }

  function startTrack(key, fadeMs = 850) {
    const track = TRACKS[key];
    if (!track) return;
    pendingKey = key;
    if (onTrackChange) onTrackChange(track.label, key);
    if (!enabled) {
      waitingUnlock = false;
      currentKey = key;
      emitStatus();
      return;
    }

    const activeDeck = decks[activeIdx];
    if (currentKey === key && !activeDeck.paused && !waitingUnlock) {
      emitStatus();
      return;
    }

    const myToken = ++playToken;
    const nextIdx = 1 - activeIdx;
    const nextDeck = decks[nextIdx];
    nextDeck.pause();
    nextDeck.src = track.src;
    nextDeck.currentTime = 0;
    nextDeck.volume = 0;

    const onSuccess = () => {
      if (myToken !== playToken || !enabled) {
        nextDeck.pause();
        nextDeck.volume = 0;
        return;
      }
      waitingUnlock = false;
      const prevDeck = decks[activeIdx];
      activeIdx = nextIdx;
      currentKey = key;
      isWrapping = false;
      crossfade(prevDeck, nextDeck, fadeMs);
      startLoopMonitor();
      emitStatus();
    };

    const onFail = () => {
      if (myToken !== playToken) return;
      currentKey = null;
      waitingUnlock = true;
      emitStatus();
    };

    try {
      const playPromise = nextDeck.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(onSuccess).catch(onFail);
      } else {
        onSuccess();
      }
    } catch {
      onFail();
    }
  }

  function onUserGesture(e) {
    if (e && e.target && e.target.closest && e.target.closest("#btn-music-home, #btn-music-hud, #opt-bgm")) return;
    if (enabled && pendingKey && (waitingUnlock || !currentKey || decks[activeIdx].paused)) {
      startTrack(pendingKey, 550);
    }
  }
  ["click", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, onUserGesture, { capture: true, passive: true });
  });

  return {
    TRACKS,
    play(key, fadeMs = 850) { startTrack(key, fadeMs); },
    unlock() { onUserGesture(); },
    setEnabled(v) {
      enabled = !!v;
      if (!enabled) {
        playToken++;
        stopFade();
        waitingUnlock = false;
        decks.forEach((d) => { d.pause(); d.volume = 0; });
        emitStatus();
      } else if (pendingKey) {
        currentKey = null;
        startTrack(pendingKey, 450);
      } else {
        emitStatus();
      }
    },
    setVolume(v) {
      volume = clampVol(v);
      if (enabled && !fadeRaf && decks[activeIdx] && !decks[activeIdx].paused) {
        decks[activeIdx].volume = volume;
      }
    },
    getVolume() { return volume; },
    isEnabled() { return enabled; },
    isWaitingUnlock() { return waitingUnlock; },
    getCurrentLabel,
    onChange(fn) { onTrackChange = fn; },
    onStatus(fn) { onStatusChange = fn; emitStatus(); }
  };
})();
