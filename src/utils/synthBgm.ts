// Web Audio API Y2K Synth-Pop BGM Sequencer (120 BPM)

const BASS_NOTES = [
  130.81, 0, 130.81, 155.56, 174.61, 0, 196.0, 155.56,
  130.81, 0, 130.81, 233.08, 196.0, 0, 174.61, 155.56,
];

const LEAD_NOTES = [
  523.25, 622.25, 783.99, 622.25, 698.46, 783.99, 932.33, 783.99,
  523.25, 622.25, 783.99, 932.33, 1046.5, 932.33, 783.99, 622.25,
];

class SynthBgmEngine {
  private audioCtx: AudioContext | null = null;
  private timer: number | null = null;
  private playing = false;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private playKick(ctx: AudioContext, t: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  private playHat(ctx: AudioContext, t: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(6800, t);
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  private playSynth(
    ctx: AudioContext,
    freq: number,
    t: number,
    dur: number,
    type: OscillatorType,
    vol: number,
  ) {
    if (!freq) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private tick = () => {
    if (!this.audioCtx || !this.playing) return;
    const now = this.audioCtx.currentTime;
    const s = this.step % 16;
    if (s % 4 === 0) this.playKick(this.audioCtx, now);
    if (s % 2 === 1) this.playHat(this.audioCtx, now);
    this.playSynth(this.audioCtx, BASS_NOTES[s], now, 0.11, 'sawtooth', 0.08);
    this.playSynth(this.audioCtx, LEAD_NOTES[s], now, 0.1, 'triangle', 0.07);
    this.step += 1;
  };

  start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.playing = true;
    this.step = 0;
    this.tick();
    if (this.timer !== null) {
      window.clearInterval(this.timer);
    }
    this.timer = window.setInterval(this.tick, 125);
    return true;
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    return this.start();
  }

  isPlaying(): boolean {
    return this.playing;
  }
}

export const synthBgm = new SynthBgmEngine();
