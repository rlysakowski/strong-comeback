// Zaawansowany silnik dźwiękowy dla iOS Safari / iPhone 15 Pro Max (działa 100% offline!)
// Łączy:
// 1. Generowane w pamięci klipy WAV w elemencie HTML5 <audio> (działa na iOS nawet przy włączonym trybie cichym!)
// 2. Web Audio API (błyskawiczna reakcja na kliknięcia i fanfary RPG)
// 3. Screen Wake Lock (utrzymuje ekran iPhone'a wybudzony podczas aktywnego stopera przerwy / deski)

function generateWavDataUrl(notes, sampleRate = 22050) {
  // notes: array of { freq, startSec, durSec, gain }
  const totalSec = Math.max(...notes.map(n => n.startSec + n.durSec)) + 0.04;
  const numSamples = Math.ceil(totalSec * sampleRate);
  const pcm = new Int16Array(numSamples);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample = 0;
    for (const n of notes) {
      if (t >= n.startSec && t <= n.startSec + n.durSec) {
        const localT = t - n.startSec;
        const envAttack = Math.min(1, localT / 0.012);
        const envRelease = Math.max(0, 1 - Math.pow(localT / n.durSec, 1.5));
        const env = envAttack * envRelease;
        // Bogatsze brzmienie dzwonka (podstawowa + delikatna 2. harmoniczna)
        const wave = Math.sin(2 * Math.PI * n.freq * localT) * 0.78
                   + Math.sin(2 * Math.PI * n.freq * 2 * localT) * 0.22;
        sample += wave * env * (n.gain ?? 0.6);
      }
    }
    const clamped = Math.max(-0.98, Math.min(0.98, sample));
    pcm[i] = Math.round(clamped * 32767);
  }

  const buffer = new ArrayBuffer(44 + pcm.length * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + pcm.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, pcm.length * 2, true);

  let offset = 44;
  for (let i = 0; i < pcm.length; i++) {
    view.setInt16(offset, pcm[i], true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return 'data:audio/wav;base64,' + btoa(bin);
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.9; // 0.55 (normalna) lub 0.95 (głośna)
    this.clips = null;
    this.audioEl = null;
    this.wakeLock = null;
    this.unlocked = false;
  }

  initClips() {
    if (this.clips || typeof btoa === 'undefined') return;
    try {
      this.clips = {
        tick: generateWavDataUrl([
          { freq: 587.33, startSec: 0, durSec: 0.11, gain: 0.65 }
        ]),
        startGo: generateWavDataUrl([
          { freq: 783.99, startSec: 0, durSec: 0.12, gain: 0.72 },
          { freq: 1046.5, startSec: 0.12, durSec: 0.24, gain: 0.85 }
        ]),
        // Wyraźny, donośny potrójny gong na koniec przerwy lub ćwiczenia na czas
        timerDone: generateWavDataUrl([
          { freq: 659.25, startSec: 0.00, durSec: 0.18, gain: 0.85 },
          { freq: 880.00, startSec: 0.17, durSec: 0.20, gain: 0.90 },
          { freq: 1174.66, startSec: 0.35, durSec: 0.42, gain: 0.95 }
        ]),
        // Delikatny sygnał ostrzegawczy 10s przed końcem przerwy
        tenSecWarn: generateWavDataUrl([
          { freq: 440.00, startSec: 0.00, durSec: 0.09, gain: 0.45 },
          { freq: 440.00, startSec: 0.13, durSec: 0.09, gain: 0.45 }
        ]),
        setDone: generateWavDataUrl([
          { freq: 523.25, startSec: 0.00, durSec: 0.10, gain: 0.55 },
          { freq: 659.25, startSec: 0.09, durSec: 0.16, gain: 0.62 }
        ]),
        levelUp: generateWavDataUrl([
          { freq: 523.25, startSec: 0.00, durSec: 0.18, gain: 0.70 },
          { freq: 659.25, startSec: 0.11, durSec: 0.18, gain: 0.74 },
          { freq: 783.99, startSec: 0.22, durSec: 0.20, gain: 0.80 },
          { freq: 1046.50, startSec: 0.34, durSec: 0.45, gain: 0.88 }
        ])
      };
    } catch {
      this.clips = null;
    }
  }

  ensureContext() {
    if (!this.enabled) return null;
    try {
      // Ustaw typ sesji audio na 'playback' na iOS (dzięki temu alarm brzmi nawet w trybie cichym!)
      if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
        try { navigator.audioSession.type = 'playback'; } catch {}
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    } catch {
      return null;
    }
  }

  // Wywoływane przy pierwszym dotknięciu ekranu — odblokowuje audio na iOS Safari!
  unlock() {
    this.ensureContext();
    this.initClips();
    if (!this.unlocked && typeof Audio !== 'undefined') {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio();
          this.audioEl.preload = 'auto';
          this.audioEl.playsInline = true;
        }
        // Ciche „rozgrzanie” kanału multimedialnego iOS w reakcji na dotknięcie użytkownika
        if (this.clips && this.clips.tick) {
          this.audioEl.src = this.clips.tick;
          this.audioEl.volume = 0.001;
          const p = this.audioEl.play();
          if (p && p.then) {
            p.then(() => {
              this.audioEl.pause();
              this.audioEl.currentTime = 0;
              this.audioEl.volume = this.volume;
              this.unlocked = true;
            }).catch(() => {});
          }
        }
      } catch {
        // ignoruj
      }
    }
  }

  playClip(clipKey, fallbackFn) {
    if (!this.enabled) return;
    this.initClips();

    // Próba 1: HTML5 Audio (najpewniejsze na iPhone 15 Pro Max — działa też przy przełączniku ciszy!)
    if (this.clips && this.clips[clipKey] && typeof Audio !== 'undefined') {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio();
          this.audioEl.playsInline = true;
        }
        this.audioEl.pause();
        this.audioEl.src = this.clips[clipKey];
        this.audioEl.volume = this.volume;
        this.audioEl.currentTime = 0;
        const p = this.audioEl.play();
        if (p && p.catch) {
          p.catch(() => { if (fallbackFn) fallbackFn(); });
        }
        return;
      } catch {
        // fallback do Web Audio poniżej
      }
    }
    if (fallbackFn) fallbackFn();
  }

  playTone(freq, duration = 0.14, type = 'triangle', volume = 0.22, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume * this.volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch {}
  }

  playSetDone() {
    this.playClip('setDone', () => {
      this.playTone(523.25, 0.10, 'triangle', 0.18, 0);
      this.playTone(659.25, 0.15, 'triangle', 0.22, 0.08);
    });
  }

  playCountdownTick() {
    this.playClip('tick', () => {
      this.playTone(587.33, 0.10, 'sine', 0.22, 0);
    });
  }

  playStartGo() {
    this.playClip('startGo', () => {
      this.playTone(783.99, 0.12, 'triangle', 0.25, 0);
      this.playTone(1046.5, 0.24, 'triangle', 0.30, 0.12);
    });
  }

  playTenSecWarn() {
    this.playClip('tenSecWarn', () => {
      this.playTone(440, 0.08, 'sine', 0.14, 0);
      this.playTone(440, 0.08, 'sine', 0.14, 0.12);
    });
  }

  playTimerComplete() {
    this.playClip('timerDone', () => {
      this.playTone(659.25, 0.18, 'triangle', 0.28, 0);
      this.playTone(880.00, 0.20, 'triangle', 0.30, 0.17);
      this.playTone(1174.66, 0.40, 'triangle', 0.32, 0.35);
    });
  }

  playLevelUp() {
    this.playClip('levelUp', () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        this.playTone(f, 0.24, 'triangle', 0.22, i * 0.10);
      });
    });
  }

  // Utrzymuje ekran iPhone'a wybudzony podczas całego treningu (nie tylko podczas stopera!)
  isWakeLockActive() {
    return Boolean(this.wakeLock && !this.wakeLock.released);
  }

  async acquireWakeLock() {
    try {
      if (navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        if (this.wakeLock && !this.wakeLock.released) return true;
        this.wakeLock = await navigator.wakeLock.request('screen');
        this.wakeLock.addEventListener('release', () => { this.wakeLock = null; });
        return true;
      }
    } catch {
      // np. Tryb niskiego zużycia energii (Low Power Mode) na iOS
    }
    return false;
  }

  releaseWakeLock() {
    try {
      if (this.wakeLock) {
        this.wakeLock.release().catch(() => {});
        this.wakeLock = null;
      }
    } catch {
      this.wakeLock = null;
    }
  }
}

export const sound = new SoundEngine();
