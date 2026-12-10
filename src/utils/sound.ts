let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  delay = 0,
  type: OscillatorType = 'sine',
  gainPeak = 0.08
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playGiftOpenSound(muted: boolean): void {
  if (muted) return;
  // Cheerful arpeggio chime: C5 - E5 - G5 - C6
  playTone(523.25, 0.16, 0, 'triangle', 0.09);
  playTone(659.25, 0.16, 0.08, 'triangle', 0.09);
  playTone(783.99, 0.18, 0.16, 'triangle', 0.09);
  playTone(1046.5, 0.34, 0.24, 'sine', 0.1);
}

export function playStepPopSound(muted: boolean): void {
  if (muted) return;
  playTone(587.33, 0.08, 0, 'sine', 0.045);
  playTone(783.99, 0.1, 0.045, 'sine', 0.04);
}

export function playKeyClickSound(muted: boolean): void {
  if (muted) return;
  playTone(440, 0.05, 0, 'triangle', 0.05);
  playTone(660, 0.07, 0.025, 'sine', 0.04);
}

export function playCelebrationFanfare(muted: boolean): void {
  if (muted) return;
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, idx === notes.length - 1 ? 0.42 : 0.14, idx * 0.08, 'triangle', 0.08);
  });
}

export function playDodgeSound(muted: boolean): void {
  if (muted) return;
  playTone(520, 0.09, 0, 'triangle', 0.06);
  playTone(390, 0.12, 0.06, 'sine', 0.055);
}
