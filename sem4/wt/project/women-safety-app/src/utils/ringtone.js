/**
 * Simple looping ringtone using Web Audio API (no external audio file).
 */

let audioCtx = null;
let intervalId = null;

function ensureContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBeep(ctx, freq, duration) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = freq;
  osc.type = 'sine';
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

export function startRingtone() {
  stopRingtone();
  const ctx = ensureContext();
  const ring = () => {
    playBeep(ctx, 880, 0.15);
    setTimeout(() => playBeep(ctx, 660, 0.15), 200);
  };
  ring();
  intervalId = window.setInterval(ring, 1800);
}

export function stopRingtone() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
