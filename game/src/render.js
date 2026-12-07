// Render: one frame of the game — the scene, then the dialogue bar and the
// inventory strip every screen shares, then the cursor's answer.
import { PALETTE, roundRectPath, drawLantern, drawKey } from './art.js';
import { paintHut } from './scene-hut.js';
import { paintLampRoom, paintWin } from './scene-lamp.js';
import { paintTitle } from './scene-title.js';
import { ITEM_NAMES } from './inventory.js';
import { currentHotspots } from './hotspots.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
const SCENE_H = 640;
const DIALOGUE_Y = 646;
const INVENTORY_Y = 726;

/** Draw one frame. `showLabels` draws every hotspot's label (screenshot mode). */
export function render(ctx, state, t, showLabels) {
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  if (state.screen === 'title') {
    paintTitle(ctx, t);
    return;
  }
  if (state.screen === 'hut') paintHut(ctx, state, t, showLabels);
  else if (state.screen === 'lamp') paintLampRoom(ctx, state, t, showLabels);
  else if (state.screen === 'win') paintWin(ctx, state, t);

  paintDialogueBar(ctx, state);
  paintInventoryStrip(ctx, state);
  if (!showLabels) paintCursorLabel(ctx, state);
}

/** The dialogue bar: who speaks, and what they say, wrapped to two lines. */
function paintDialogueBar(ctx, state) {
  ctx.fillStyle = '#10131f';
  ctx.fillRect(0, DIALOGUE_Y, VIEW_W, 72);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, DIALOGUE_Y, VIEW_W, 3);
  ctx.fillStyle = '#ffe08a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(state.speaker, 24, DIALOGUE_Y + 24);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '19px Georgia, serif';
  const lines = wrapLine(ctx, state.line, VIEW_W - 48);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 24, DIALOGUE_Y + 50 + i * 22);
  });
}

/** The inventory strip: two slots, the objects inside, and what to do with them. */
function paintInventoryStrip(ctx, state) {
  ctx.fillStyle = '#0b0e1a';
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, 74);
  ctx.fillStyle = '#2a2e3a';
  ctx.fillRect(0, INVENTORY_Y, VIEW_W, 2);
  ctx.fillStyle = '#9fb4c4';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('INVENTORY', 24, INVENTORY_Y + 20);
  for (let slot = 0; slot < 2; slot += 1) {
    const x = 24 + slot * 88;
    const y = INVENTORY_Y + 26;
    const item = state.inventory[slot] ?? null;
    const selected = state.selected === item && item !== null;
    ctx.fillStyle = selected ? '#3a2c14' : '#171b28';
    roundRectPath(ctx, x, y, 76, 44, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe08a' : '#3a4152';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    if (item === 'lantern') drawLantern(ctx, x + 38, y + 22, 0.62, 1.2, true);
    if (item === 'key') drawKey(ctx, x + 38, y + 22, 0.8, -0.5);
    if (item) {
      ctx.fillStyle = selected ? '#ffe08a' : '#c8ccd8';
      ctx.font = '13px Georgia, serif';
      ctx.fillText(ITEM_NAMES[item], x + 2, y + 58);
    }
  }
  // Hint on the right: what the selected object is for.
  ctx.fillStyle = '#9fb4c4';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'right';
  const hint = state.selected
    ? `${ITEM_NAMES[state.selected]} — click where to use it (Esc to put it away)`
    : 'Click an object to pick it up, then click where to use it';
  ctx.fillText(hint, VIEW_W - 24, INVENTORY_Y + 46);
  ctx.textAlign = 'left';
}

/** The label that follows the cursor over a hotspot: verb + name. */
function paintCursorLabel(ctx, state) {
  const spot = state.hovered;
  if (!spot || !state.mouse) return;
  const defs = currentHotspots(state);
  const def = defs.find((d) => d.id === spot);
  if (!def) return;
  const text = state.selected
    ? `Use ${ITEM_NAMES[state.selected]} on ${def.label}`
    : `${def.verb} — ${def.label}`;
  ctx.font = 'bold 16px Georgia, serif';
  const tw = ctx.measureText(text).width;
  let x = state.mouse.x + 18;
  let y = state.mouse.y + 20;
  if (x + tw + 24 > VIEW_W) x = state.mouse.x - tw - 30;
  if (y + 28 > VIEW_H) y = state.mouse.y - 36;
  ctx.fillStyle = 'rgba(12,14,24,0.9)';
  roundRectPath(ctx, x, y, tw + 24, 28, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe08a';
  ctx.fillText(text, x + 12, y + 20);
}

/** Split a line into lines that fit `maxWidth`. */
function wrapLine(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current === '' ? word : `${current} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && current !== '') {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current !== '') lines.push(current);
  return lines;
}
