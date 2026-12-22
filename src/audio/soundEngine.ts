/**
 * Gentle procedural Web Audio music-box engine ("Paper Waltz").
 * - Default silent until deliberate user activation.
 * - Optional local licensed music path replaces the synthesizer cleanly.
 * - Safe under autoplay rejection, tab backgrounding, rapid toggling, replay, and voice ducking.
 */

export type SoundState = 'off' | 'playing' | 'blocked';

interface NoteEvent {
  freq: number;
  beat: number;
  duration: number;
  gain: number;
}

// Original gentle 3/4 music-box motif in D major (warm, nostalgic, loops seamlessly).
const WALTZ_MOTIF: NoteEvent[] = [
  // Bar 1 (Dmaj7)
  { freq: 293.66, beat: 0, duration: 2.2, gain: 0.085 },
  { freq: 369.99, beat: 1, duration: 1.4, gain: 0.055 },
  { freq: 440.0, beat: 2, duration: 1.4, gain: 0.06 },
  // Bar 2
  { freq: 554.37, beat: 3, duration: 2.1, gain: 0.09 },
  { freq: 440.0, beat: 4, duration: 1.2, gain: 0.055 },
  { freq: 369.99, beat: 5, duration: 1.2, gain: 0.05 },
  // Bar 3 (Bm7)
  { freq: 246.94, beat: 6, duration: 2.2, gain: 0.08 },
  { freq: 369.99, beat: 7, duration: 1.3, gain: 0.055 },
  { freq: 493.88, beat: 8, duration: 1.5, gain: 0.075 },
  // Bar 4
  { freq: 440.0, beat: 9, duration: 2.5, gain: 0.085 },
  { freq: 392.0, beat: 11, duration: 1.1, gain: 0.055 },
  // Bar 5 (Gmaj7)
  { freq: 196.0, beat: 12, duration: 2.4, gain: 0.085 },
  { freq: 369.99, beat: 13, duration: 1.4, gain: 0.06 },
  { freq: 493.88, beat: 14, duration: 1.4, gain: 0.07 },
  // Bar 6 (Em7 -> A)
  { freq: 587.33, beat: 15, duration: 2.0, gain: 0.085 },
  { freq: 493.88, beat: 16, duration: 1.1, gain: 0.06 },
  { freq: 440.0, beat: 17, duration: 1.2, gain: 0.065 },
  // Bar 7 (A9sus4)
  { freq: 220.0, beat: 18, duration: 2.6, gain: 0.08 },
  { freq: 329.63, beat: 19, duration: 1.5, gain: 0.06 },
  { freq: 440.0, beat: 20, duration: 1.5, gain: 0.065 },
  // Bar 8 (resolve)
  { freq: 369.99, beat: 21, duration: 2.8, gain: 0.08 },
  { freq: 293.66, beat: 22.5, duration: 2.2, gain: 0.065 },
];

const BEAT_SECONDS = 0.62;
const LOOP_MS = Math.round(24 * BEAT_SECONDS * 1000);

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private externalAudio: HTMLAudioElement | null = null;
  private musicPath: string | undefined;
  private enabled = false;
  private ducked = false;
  private pausedByVisibility = false;
  private onStateChange: (state: SoundState) => void;

  constructor(musicPath: string | undefined, onStateChange: (state: SoundState) => void) {
    this.musicPath = musicPath;
    this.onStateChange = onStateChange;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private getTargetGain(): number {
    if (!this.enabled || this.pausedByVisibility) return 0.0001;
    return this.ducked ? 0.14 : 0.72;
  }

  private applyGain(rampSeconds = 0.35): void {
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(this.getTargetGain(), now + rampSeconds);
    }
    if (this.externalAudio) {
      this.externalAudio.volume = this.ducked ? 0.16 : 0.6;
    }
  }

  private playMotifCycle(): void {
    if (!this.enabled || this.pausedByVisibility || !this.ctx || !this.masterGain) return;
    if (this.ctx.state !== 'running') return;

    const startTime = this.ctx.currentTime + 0.06;
    for (const note of WALTZ_MOTIF) {
      const t = startTime + note.beat * BEAT_SECONDS;
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, t);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(note.freq * 2, t);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, t);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(note.gain, t + 0.028);
      env.gain.exponentialRampToValueAtTime(0.0001, t + note.duration * BEAT_SECONDS);

      osc.connect(env);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(env);
      env.connect(this.masterGain);

      osc.start(t);
      harmonic.start(t);
      const stopAt = t + note.duration * BEAT_SECONDS + 0.08;
      osc.stop(stopAt);
      harmonic.stop(stopAt);
    }
  }

  private stopLoop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  async enable(): Promise<boolean> {
    this.enabled = true;
    this.pausedByVisibility = false;

    if (this.musicPath) {
      try {
        if (!this.externalAudio) {
          this.externalAudio = new Audio(this.musicPath);
          this.externalAudio.loop = true;
          this.externalAudio.preload = 'none';
        }
        this.externalAudio.volume = this.ducked ? 0.16 : 0.6;
        await this.externalAudio.play();
        this.onStateChange('playing');
        return true;
      } catch {
        // Fall back smoothly to synthesized music box if local file fails or is blocked.
        this.externalAudio = null;
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) {
      this.enabled = false;
      this.onStateChange('blocked');
      return false;
    }

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state !== 'running') {
        this.enabled = false;
        this.onStateChange('blocked');
        return false;
      }
      this.applyGain(0.45);
      this.stopLoop();
      this.playMotifCycle();
      this.loopTimer = window.setInterval(() => this.playMotifCycle(), LOOP_MS);
      this.onStateChange('playing');
      return true;
    } catch {
      this.enabled = false;
      this.onStateChange('blocked');
      return false;
    }
  }

  disable(): void {
    this.enabled = false;
    this.stopLoop();
    if (this.externalAudio) {
      this.externalAudio.pause();
    }
    this.applyGain(0.25);
    this.onStateChange('off');
  }

  async toggle(): Promise<boolean> {
    if (this.enabled) {
      this.disable();
      return false;
    }
    return this.enable();
  }

  setDucked(duck: boolean): void {
    this.ducked = duck;
    if (this.enabled) {
      this.applyGain(0.28);
    }
  }

  handleVisibilityChange(hidden: boolean): void {
    this.pausedByVisibility = hidden;
    if (!this.enabled) return;

    if (hidden) {
      this.stopLoop();
      if (this.externalAudio) this.externalAudio.pause();
      this.applyGain(0.18);
    } else {
      if (this.externalAudio) {
        void this.externalAudio.play().catch(() => {
          this.onStateChange('blocked');
        });
      } else if (this.ctx?.state === 'running') {
        this.applyGain(0.4);
        this.stopLoop();
        this.playMotifCycle();
        this.loopTimer = window.setInterval(() => this.playMotifCycle(), LOOP_MS);
      }
    }
  }

  playPaperFoley(): void {
    if (!this.enabled || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.14);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.1, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 0.14);
  }

  playChime(freq = 587.33): void {
    if (!this.enabled || !this.ctx || !this.masterGain || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.09, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.25);
  }

  dispose(): void {
    this.disable();
    this.stopLoop();
    if (this.externalAudio) {
      this.externalAudio.pause();
      this.externalAudio.src = '';
      this.externalAudio = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
