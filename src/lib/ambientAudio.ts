/**
 * Non-intrusive Ambient Cosmic Pad Synthesizer (Web Audio API)
 * Strictly OFF by default (PRDPortofolio.md §9.1 — never autoplays).
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return this.isPlaying;
  }

  start(): void {
    if (this.isPlaying || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = this.ctx ?? new AudioCtx();
      this.ctx = ctx;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.9);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, ctx.currentTime);

      filter.connect(master);
      master.connect(ctx.destination);

      // Warm Cmaj9 ambient chord frequencies
      const freqs = [130.81, 196.0, 246.94, 293.66];
      const oscs = freqs.map((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
        osc.connect(filter);
        osc.start();
        return osc;
      });

      this.masterGain = master;
      this.oscillators = oscs;
      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      const oldOscs = this.oscillators;
      window.setTimeout(() => {
        oldOscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // Already stopped
          }
        });
      }, 400);
    } catch {
      // Ignore audio teardown errors
    }
    this.oscillators = [];
    this.isPlaying = false;
  }
}

export const ambientAudio = new AmbientAudioEngine();
