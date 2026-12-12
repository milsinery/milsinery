import { SoundKind } from "./cues";

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

/**
 * Short sounds made with oscillators. No audio files.
 * Call unlock() inside a pointer or click handler before the first play
 * (iOS Safari will not start an AudioContext otherwise).
 */
export class GameAudio {
  muted: boolean;
  private context: AudioContext | null;

  constructor() {
    this.muted = false;
    this.context = null;
  }

  unlock(): void {
    if (this.context !== null) {
      if (this.context.state === "suspended") {
        void this.context.resume();
      }
      return;
    }
    const host = window as WindowWithWebkitAudio;
    const Context = window.AudioContext || host.webkitAudioContext;
    if (Context === undefined) {
      return;
    }
    try {
      this.context = new Context();
    } catch (error) {
      void error;
      this.context = null;
    }
  }

  /** delay is in seconds. */
  play(kind: SoundKind, delay: number = 0): void {
    if (this.muted) {
      return;
    }
    const context = this.context;
    if (context === null) {
      return;
    }
    if (context.state === "suspended") {
      void context.resume();
    }
    const now = context.currentTime + delay;
    if (kind === "step") {
      this.noise(context, now, 0.05, 0.05);
      this.tone(context, 150, now, 0.05, "triangle", 0.04);
      return;
    }
    if (kind === "hit") {
      this.tone(context, 320, now, 0.07, "square", 0.04, 160);
      this.noise(context, now, 0.06, 0.05);
      return;
    }
    if (kind === "hurt") {
      this.tone(context, 200, now, 0.14, "sawtooth", 0.045, 90);
      return;
    }
    if (kind === "pickup") {
      this.tone(context, 520, now, 0.07, "triangle", 0.05, 780);
      this.tone(context, 780, now + 0.07, 0.09, "triangle", 0.05, 1040);
      return;
    }
    if (kind === "death") {
      this.tone(context, 260, now, 0.18, "square", 0.04, 60);
      this.noise(context, now, 0.12, 0.05);
      return;
    }
    if (kind === "heartbeat") {
      this.tone(context, 70, now, 0.1, "sine", 0.09);
      this.tone(context, 62, now + 0.16, 0.1, "sine", 0.07);
      return;
    }
    // over
    this.tone(context, 330, now, 0.2, "sawtooth", 0.05, 220);
    this.tone(context, 220, now + 0.22, 0.3, "sawtooth", 0.05, 110);
  }

  /** Stand-in for haptics. No-op where vibrate is missing (including iOS Safari). */
  haptic(pattern: number | number[]): void {
    if (this.muted || typeof navigator.vibrate !== "function") {
      return;
    }
    navigator.vibrate(pattern);
  }

  private tone(
    context: AudioContext,
    frequency: number,
    when: number,
    duration: number,
    type: OscillatorType,
    gainValue: number,
    slideTo?: number
  ): void {
    const oscillator = context.createOscillator();
    const amp = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, when);
    if (slideTo !== undefined) {
      oscillator.frequency.linearRampToValueAtTime(slideTo, when + duration);
    }
    amp.gain.setValueAtTime(gainValue, when);
    amp.gain.exponentialRampToValueAtTime(0.001, when + duration);
    oscillator.connect(amp);
    amp.connect(context.destination);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.02);
  }

  private noise(context: AudioContext, when: number, duration: number, gainValue: number): void {
    const length = Math.max(1, Math.floor(context.sampleRate * duration));
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < length; index++) {
      data[index] = Math.random() * 2 - 1;
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, when);
    const amp = context.createGain();
    amp.gain.setValueAtTime(gainValue, when);
    amp.gain.exponentialRampToValueAtTime(0.001, when + duration);
    source.connect(filter);
    filter.connect(amp);
    amp.connect(context.destination);
    source.start(when);
    source.stop(when + duration + 0.02);
  }
}
