const MUTE_STORAGE_KEY = 'iho_bty_sound_muted';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (isSoundMuted()) return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage errors
  }
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, delay = 0): void {
  const ctx = getAudioContext();
  if (!ctx) return;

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
}

export function playClick(): void {
  playTone(520, 0.06, 'triangle', 0.04);
}

export function playStep(): void {
  playTone(440, 0.08, 'sine', 0.05);
}

export function playSuccess(): void {
  playTone(523.25, 0.11, 'sine', 0.07, 0);
  playTone(659.25, 0.16, 'sine', 0.08, 0.08);
}

export function playError(): void {
  playTone(260, 0.14, 'triangle', 0.08, 0);
  playTone(200, 0.2, 'triangle', 0.07, 0.1);
}

export function playVictory(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.18, 'sine', 0.08, idx * 0.09);
  });
}
