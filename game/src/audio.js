// Every sound in Lantern Twins is a small WebAudio oscillator phrase: a
// rising chime when a difference is found (higher with the combo streak),
// a low buzz for a wrong click, a soft tick as the clock runs out, and a
// short fanfare when a scene is cleared. No audio files, no network.

let audioContext = null;
let muted = false;

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

function ensureContext() {
  if (audioContext === null) {
    const Factory = window.AudioContext || window.webkitAudioContext;
    if (!Factory) return null;
    audioContext = new Factory();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, type, volume) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFindChime(comboStreak) {
  const base = 523.25 * Math.pow(1.059463, Math.min(comboStreak, 8));
  playTone(base, 0, 0.22, 'sine', 0.16);
  playTone(base * 1.25, 0.07, 0.22, 'sine', 0.14);
  playTone(base * 1.5, 0.14, 0.34, 'triangle', 0.15);
  playTone(base * 2, 0.2, 0.28, 'sine', 0.07);
}

export function playWrongBuzz() {
  playTone(146.83, 0, 0.2, 'sawtooth', 0.07);
  playTone(138.59, 0.05, 0.24, 'sawtooth', 0.06);
}

export function playHintShimmer() {
  playTone(880, 0, 0.3, 'sine', 0.08);
  playTone(1318.5, 0.1, 0.36, 'sine', 0.07);
}

export function playClockTick() {
  playTone(1046.5, 0, 0.06, 'square', 0.035);
}

export function playButtonClick() {
  playTone(659.25, 0, 0.09, 'triangle', 0.08);
}

export function playLevelFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((frequency, index) => {
    playTone(frequency, index * 0.11, 0.34, 'triangle', 0.14);
  });
}

export function playGameOverFall() {
  const notes = [392, 349.23, 311.13, 261.63];
  notes.forEach((frequency, index) => {
    playTone(frequency, index * 0.16, 0.4, 'sine', 0.12);
  });
}
