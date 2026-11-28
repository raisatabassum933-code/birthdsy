import confetti from 'canvas-confetti';

export function triggerConfettiCannon(): void {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#FCD5CE', '#FEF08A', '#BAE6FD', '#E9D5FF', '#F472B6'],
  });
}

export function triggerSparkles(): void {
  confetti({
    particleCount: 30,
    spread: 50,
    startVelocity: 20,
    ticks: 100,
    origin: { y: 0.7 },
    colors: ['#FDE047', '#FF8FAB', '#C084FC'],
  });
}

const BIRTHDAY_MELODY = [
  { f: 261.63, d: 0.3 }, // C4
  { f: 261.63, d: 0.3 }, // C4
  { f: 293.66, d: 0.6 }, // D4
  { f: 261.63, d: 0.6 }, // C4
  { f: 349.23, d: 0.6 }, // F4
  { f: 329.63, d: 1.0 }, // E4
  { f: 261.63, d: 0.3 }, // C4
  { f: 261.63, d: 0.3 }, // C4
  { f: 293.66, d: 0.6 }, // D4
  { f: 261.63, d: 0.6 }, // C4
  { f: 392.0, d: 0.6 }, // G4
  { f: 349.23, d: 1.2 }, // F4
];

export class HappyBirthdayPlayer {
  private audioCtx: AudioContext | null = null;
  private endTimer: number | null = null;

  play(onComplete: () => void): void {
    this.stop();
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextCtor) {
        onComplete();
        return;
      }

      const ctx = new AudioContextCtor();
      this.audioCtx = ctx;
      let time = ctx.currentTime;

      BIRTHDAY_MELODY.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, time);

        gain.gain.setValueAtTime(0.12, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + n.d);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(time);
        osc.stop(time + n.d);
        time += n.d + 0.08;
      });

      const durationMs = Math.max(0, (time - ctx.currentTime) * 1000);
      this.endTimer = window.setTimeout(() => {
        this.stop();
        onComplete();
      }, durationMs);
    } catch {
      onComplete();
    }
  }

  stop(): void {
    if (this.endTimer !== null) {
      window.clearTimeout(this.endTimer);
      this.endTimer = null;
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
  }
}
