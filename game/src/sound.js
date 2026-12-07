// Sound: tiny WebAudio blips, oscillators only, no files. Everything is
// guarded, so a browser without audio still plays the game silently.
let audio = null;

function context() {
  if (audio) return audio;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audio = new Ctor();
  } catch {
    return null;
  }
  return audio;
}

/** One short tone: frequency, seconds, shape and loudness. */
function tone(freq, seconds, type, gainValue, when = 0) {
  const ctx = context();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(gainValue, ctx.currentTime + when + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + when);
    osc.stop(ctx.currentTime + when + seconds + 0.05);
  } catch {
    // Sound is garnish; a failure here must never break the game.
  }
}

export const sfx = {
  click() { tone(660, 0.07, 'triangle', 0.08); },
  pickup() {
    tone(523, 0.09, 'triangle', 0.1);
    tone(784, 0.12, 'triangle', 0.1, 0.08);
  },
  unlock() {
    tone(220, 0.12, 'square', 0.06);
    tone(330, 0.16, 'square', 0.06, 0.1);
  },
  win() {
    tone(523, 0.16, 'triangle', 0.1);
    tone(659, 0.16, 'triangle', 0.1, 0.12);
    tone(784, 0.22, 'triangle', 0.1, 0.24);
    tone(1047, 0.3, 'triangle', 0.1, 0.36);
  },
};
