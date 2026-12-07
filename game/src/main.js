// Boot: size the canvas to the window, run the frame loop, and stage a
// screenshot scene when the page is opened with ?shot=<name>&seed=<n>.
// In shot mode the clock is frozen, so the same seed always paints the same frame.
import { newGameState } from './state.js';
import { render, VIEW_W, VIEW_H } from './render.js';
import { attachInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

const state = newGameState();
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const shotMode = shotName !== null;
let showLabels = false;
if (shotMode) {
  const staged = stageShot(shotName, state);
  showLabels = staged.showLabels;
}

/** Say a line: update the dialogue bar and the screen-reader status. */
function say(speaker, line) {
  state.speaker = speaker;
  state.line = line;
  if (status) status.textContent = `${speaker}: ${line}`;
}

attachInput(canvas, state, say);

/** Fit the 1280x800 game view into the window without stretching it. */
function resize() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = Math.round(VIEW_W * scale);
  canvas.height = Math.round(VIEW_H * scale);
  canvas.style.width = `${canvas.width}px`;
  canvas.style.height = `${canvas.height}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}
window.addEventListener('resize', resize);
resize();

// The clock: frozen in shot mode, live in play.
const SHOT_T = 2.0;
const start = performance.now();
function frame(now) {
  const t = shotMode ? SHOT_T : (now - start) / 1000;
  render(ctx, state, t, showLabels);
  if (!shotMode) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A small hook for automated play-testing: the state, the screen and the
// dialogue, readable without touching the game itself.
window.__tidehollow = {
  state,
  screen: () => state.screen,
  line: () => `${state.speaker}: ${state.line}`,
};
