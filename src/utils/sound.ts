// Web Audio API sound effects & cheerful looping background music synthesizer

let audioCtx: AudioContext | null = null;
let musicInterval: number | null = null;
let musicStep = 0;
let musicActive = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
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
  type: OscillatorType = 'sine',
  startTimeOffset = 0,
  volume = 0.12
) {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime + startTimeOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Gentle playful marimba-like melody in C major pentatonic (friendly for Grade 3 educational games)
const MELODY_NOTES = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  659.25, // E5
  523.25, // C5
  392.0,  // G4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  783.99, // G5
  659.25, // E5
  523.25, // C5
];

const BASS_NOTES = [
  261.63, // C4
  0,
  196.0,  // G3
  0,
  220.0,  // A3
  0,
  196.0,  // G3
  0,
  174.61, // F3
  0,
  261.63, // C4
  0,
  196.0,  // G3
  0,
  261.63, // C4
  0,
];

export function startBackgroundMusic() {
  if (typeof window === 'undefined') return;
  if (musicActive) return;

  musicActive = true;
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  musicInterval = window.setInterval(() => {
    if (!musicActive) return;
    const c = getAudioContext();
    if (!c || c.state !== 'running') return;

    const idx = musicStep % MELODY_NOTES.length;
    const note = MELODY_NOTES[idx];
    const bass = BASS_NOTES[idx];

    if (note > 0) {
      playTone(note, 0.28, 'sine', 0, 0.035);
    }
    if (bass > 0) {
      playTone(bass, 0.34, 'triangle', 0, 0.022);
    }
    musicStep += 1;
  }, 420);
}

export function stopBackgroundMusic() {
  musicActive = false;
  if (musicInterval !== null && typeof window !== 'undefined') {
    window.clearInterval(musicInterval);
    musicInterval = null;
  }
}

export function resumeAudioOnInteraction(musicEnabled: boolean) {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (musicEnabled && !musicActive) {
    startBackgroundMusic();
  }
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.06, 'triangle', 0, 0.08);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.11, 'sine', 0, 0.11);
  playTone(659.25, 0.11, 'sine', 0.09, 0.11);
  playTone(783.99, 0.18, 'sine', 0.18, 0.13);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(310, 0.14, 'triangle', 0, 0.09);
  playTone(255, 0.2, 'triangle', 0.12, 0.09);
}

export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.12, 'sine', 0, 0.11);
  playTone(659.25, 0.12, 'sine', 0.1, 0.11);
  playTone(783.99, 0.12, 'sine', 0.2, 0.11);
  playTone(1046.5, 0.32, 'sine', 0.3, 0.14);
}
