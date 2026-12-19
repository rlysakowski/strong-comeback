// Syntezator dźwięków Web Audio API (działa offline na iOS Safari po pierwszym dotknięciu)

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensureContext() {
    if (!this.enabled) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  unlock() {
    this.ensureContext();
  }

  playTone(freq, duration = 0.12, type = 'sine', volume = 0.14, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // ignoruj błędy audio w tle
    }
  }

  // Delikatne kliknięcie przy ukończeniu serii
  playSetDone() {
    this.playTone(523.25, 0.09, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.13, 'triangle', 0.14, 0.07);
  }

  // Odliczanie 3-2-1
  playCountdownTick() {
    this.playTone(440, 0.08, 'sine', 0.10, 0);
  }

  // Koniec przerwy / koniec czasu deski
  playTimerComplete() {
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(880.00, 0.18, 'triangle', 0.18, 0.13);
    this.playTone(1046.5, 0.25, 'triangle', 0.16, 0.28);
  }

  // Fanfara ukończenia treningu / Level Up RPG!
  playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone(f, 0.24, 'triangle', 0.15, i * 0.09);
    });
  }
}

export const sound = new SoundEngine();
