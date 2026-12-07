// The keeper's hut: one rich painted scene — the arched door, the iron stove,
// Bram by the fire, the table with the brass lantern, and the foggy window.
import { PALETTE, vgrad, glow, planks, flame, drawLantern, roundRectPath } from './art.js';
import { hutHotspots } from './hotspots.js';
import { makeRng } from './random.js';

const W = 1280;
const H = 640; // scene height; dialogue and inventory are drawn below by render.js

/** Paint the whole hut scene into ctx. `t` is the frozen-or-running clock. */
export function paintHut(ctx, state, t, showLabels) {
  // Wall and floor.
  vgrad(ctx, 0, 0, W, 560, '#232c47', '#4a3423');
  vgrad(ctx, 0, 560, W, 80, '#3a2c20', '#241a12');
  // Floor boards.
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, 560);
    ctx.lineTo(x - 24, 640);
    ctx.stroke();
  }
  // Ceiling beams.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 0, W, 26);
  ctx.fillRect(0, 26, W, 4);
  for (const bx of [300, 640, 980]) {
    ctx.fillRect(bx, 26, 22, 34);
  }

  paintWindow(ctx, t);
  paintDoor(ctx, state, t);
  paintStove(ctx, t);
  paintBram(ctx, state, t);
  paintTable(ctx, state, t);
  paintShelf(ctx);
  paintRug(ctx);
  paintHangingLantern(ctx, t);

  // Warm pool of light at the centre: the scene's focal point.
  glow(ctx, 640, 330, 420, 'rgba(255,186,92,0.20)', 0.9);

  paintHotspotMarks(ctx, state, showLabels);
}

/** The window: night sea, moon, fog and three ships waiting for the light. */
function paintWindow(ctx, t) {
  const x = 1008, y = 88, w = 226, h = 312;
  ctx.save();
  roundRectPath(ctx, x - 10, y - 10, w + 20, h + 20, 10);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fill();
  // Sky and sea.
  vgrad(ctx, x, y, w, h * 0.55, '#0d1b33', '#274b66');
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(x, y + h * 0.55, w, h * 0.45);
  // Moon and its path on the water.
  glow(ctx, x + 168, y + 52, 46, 'rgba(242,234,216,0.8)', 0.9);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(x + 168, y + 52, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(242,234,216,0.35)';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(x + 138 + i * 6, y + h * 0.55 + 12 + i * 16, 60 - i * 8, 4);
  }
  // Three ships, hulls and masts, half lost in fog.
  const rng = makeRng(41);
  for (let i = 0; i < 3; i += 1) {
    const sx = x + 18 + rng() * 150;
    const sy = y + h * 0.58 + rng() * 26;
    ctx.fillStyle = '#0a1420';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 52, sy);
    ctx.lineTo(sx + 44, sy + 12);
    ctx.lineTo(sx + 8, sy + 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(sx + 24, sy - 30, 3, 30);
    ctx.fillStyle = 'rgba(232,226,212,0.75)';
    ctx.beginPath();
    ctx.moveTo(sx + 27, sy - 28);
    ctx.lineTo(sx + 44, sy - 6);
    ctx.lineTo(sx + 27, sy - 6);
    ctx.closePath();
    ctx.fill();
  }
  // Fog drifting across the glass.
  ctx.fillStyle = 'rgba(159,180,196,0.28)';
  for (let i = 0; i < 4; i += 1) {
    const fy = y + 60 + i * 66 + Math.sin(t * 0.4 + i) * 6;
    ctx.beginPath();
    ctx.ellipse(x + 90 + Math.sin(t * 0.22 + i * 2) * 18, fy, 96, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Mullions.
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.55);
  ctx.lineTo(x + w, y + h * 0.55);
  ctx.stroke();
  ctx.restore();
}

/** The arched lamp-room door, ajar once the key has turned. */
function paintDoor(ctx, state, t) {
  const x = 46, y = 168, w = 172, h = 452;
  ctx.save();
  // Stone arch.
  ctx.fillStyle = '#2c2f3a';
  ctx.beginPath();
  ctx.moveTo(x - 14, y + h);
  ctx.lineTo(x - 14, y + 60);
  ctx.arc(x + w / 2, y + 60, w / 2 + 14, Math.PI, 0);
  ctx.lineTo(x + w + 14, y + h);
  ctx.closePath();
  ctx.fill();
  if (state.doorUnlocked) {
    // Open: cold blue light from the lamp room spills out.
    ctx.fillStyle = '#0e2233';
    ctx.fillRect(x + 8, y + 40, w - 16, h - 40);
    glow(ctx, x + w / 2, y + h / 2, 130, 'rgba(140,190,230,0.35)', 0.9);
    ctx.fillStyle = PALETTE.wood;
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 40);
    ctx.lineTo(x + 58, y + 52);
    ctx.lineTo(x + 58, y + h);
    ctx.lineTo(x + 8, y + h);
    ctx.closePath();
    ctx.fill();
  } else {
    planks(ctx, x, y + 40, w, h - 40, PALETTE.wood, PALETTE.woodDark, 64);
    ctx.beginPath();
    ctx.moveTo(x, y + 40);
    ctx.arc(x + w / 2, y + 40, w / 2, Math.PI, 0);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fillStyle = PALETTE.wood;
    ctx.fill();
    // Iron bands and a brass lock.
    ctx.fillStyle = '#20242e';
    ctx.fillRect(x, y + 200, w, 14);
    ctx.fillRect(x, y + 420, w, 14);
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(x + w - 30, y + 310, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(x + w - 30, y + 310, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + w - 32, y + 312, 4, 12);
  }
  ctx.restore();
}

/** The iron stove with a fire in its belly. */
function paintStove(ctx, t) {
  const x = 252, y = 430;
  ctx.save();
  // Pipe.
  ctx.fillStyle = '#1c1f26';
  ctx.fillRect(x + 58, 120, 34, y - 120);
  // Body.
  ctx.fillStyle = '#23262e';
  roundRectPath(ctx, x, y, 168, 190, 12);
  ctx.fill();
  ctx.strokeStyle = '#101216';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Fire window.
  ctx.fillStyle = '#120b06';
  roundRectPath(ctx, x + 34, y + 56, 100, 74, 8);
  ctx.fill();
  glow(ctx, x + 84, y + 92, 90, 'rgba(255,150,50,0.5)', 0.85);
  flame(ctx, x + 84, y + 112, 30, t);
  // Kettle on top.
  ctx.fillStyle = '#2e3138';
  ctx.beginPath();
  ctx.arc(x + 84, y - 6, 26, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x + 58, y - 8, 52, 10);
  ctx.restore();
}

/** Bram, the old mariner: big red coat, white beard, cap — readable by silhouette. */
function paintBram(ctx, state, t) {
  const bx = 438, by = 372;
  ctx.save();
  // Chair.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(bx + 8, by + 150, 14, 118);
  ctx.fillRect(bx + 150, by + 150, 14, 118);
  ctx.fillRect(bx, by + 140, 172, 16);
  ctx.fillRect(bx, by + 40, 14, 110);
  // Coat: a broad seated shape.
  ctx.fillStyle = PALETTE.cloth;
  ctx.beginPath();
  ctx.moveTo(bx + 34, by + 268);
  ctx.lineTo(bx + 44, by + 120);
  ctx.quadraticCurveTo(bx + 86, by + 96, bx + 128, by + 120);
  ctx.lineTo(bx + 140, by + 268);
  ctx.closePath();
  ctx.fill();
  // Collar and buttons.
  ctx.fillStyle = '#5d2121';
  ctx.beginPath();
  ctx.moveTo(bx + 66, by + 118);
  ctx.lineTo(bx + 86, by + 146);
  ctx.lineTo(bx + 106, by + 118);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  for (const yy of [170, 200, 230]) {
    ctx.beginPath();
    ctx.arc(bx + 86, by + yy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Boots.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(bx + 40, by + 252, 26, 16);
  ctx.fillRect(bx + 106, by + 252, 26, 16);
  // Head, beard, cap.
  ctx.fillStyle = '#d9a583';
  ctx.beginPath();
  ctx.arc(bx + 86, by + 78, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.beard;
  ctx.beginPath();
  ctx.moveTo(bx + 60, by + 82);
  ctx.quadraticCurveTo(bx + 86, by + 150, bx + 112, by + 82);
  ctx.quadraticCurveTo(bx + 86, by + 104, bx + 60, by + 82);
  ctx.fill();
  // Moustache and nose.
  ctx.fillStyle = '#d9a583';
  ctx.beginPath();
  ctx.arc(bx + 86, by + 82, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2c20';
  ctx.beginPath();
  ctx.arc(bx + 76, by + 66, 3, 0, Math.PI * 2);
  ctx.arc(bx + 96, by + 66, 3, 0, Math.PI * 2);
  ctx.fill();
  // Cap.
  ctx.fillStyle = '#2e4a3a';
  ctx.beginPath();
  ctx.arc(bx + 86, by + 56, 31, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(bx + 54, by + 50, 64, 10);
  // Pipe in his hand, smoke curling.
  ctx.strokeStyle = '#3a2c20';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(bx + 138, by + 190);
  ctx.lineTo(bx + 168, by + 178);
  ctx.stroke();
  ctx.fillStyle = '#1c1f26';
  ctx.fillRect(bx + 164, by + 168, 16, 12);
  ctx.fillStyle = 'rgba(200,210,220,0.35)';
  for (let i = 0; i < 3; i += 1) {
    const sy = by + 150 - i * 22 - ((t * 12 + i * 30) % 22);
    ctx.beginPath();
    ctx.arc(bx + 172 + Math.sin(t + i * 2) * 6, sy, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // He watches you when you carry the lantern.
  if (state.hasLantern) {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(bx + 76, by + 66, 1.6, 0, Math.PI * 2);
    ctx.arc(bx + 96, by + 66, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** The table: lantern (until taken), logbook, mug. */
function paintTable(ctx, state, t) {
  const x = 680, y = 480;
  ctx.save();
  // Legs and top.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 16, y + 60, 18, 100);
  ctx.fillRect(x + 266, y + 60, 18, 100);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y + 40, 300, 22);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(x, y + 40, 300, 5);
  // Logbook and mug.
  ctx.fillStyle = '#31435c';
  ctx.save();
  ctx.translate(x + 130, y + 22);
  ctx.rotate(-0.06);
  ctx.fillRect(-42, -12, 84, 24);
  ctx.fillStyle = '#d8cdb4';
  ctx.fillRect(-38, -9, 76, 18);
  ctx.restore();
  ctx.fillStyle = '#7a2e2e';
  ctx.fillRect(x + 218, y + 8, 26, 30);
  ctx.strokeStyle = '#7a2e2e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 248, y + 22, 9, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  // The brass lantern, until the keeper takes it.
  if (!state.hasLantern) {
    glow(ctx, x + 126, y - 8, 90, 'rgba(255,190,90,0.45)', 0.85);
    drawLantern(ctx, x + 126, y - 4, 1.05, t, true);
  } else {
    // The empty hook where it hung, and a dust ring.
    ctx.strokeStyle = 'rgba(217,164,65,0.7)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + 126, y + 36, 12, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/** A shelf of jars above the table. */
function paintShelf(ctx) {
  ctx.save();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(700, 330, 260, 12);
  const jars = ['#5c7a4a', '#7a5c3a', '#4a6a7a', '#7a4a5c'];
  jars.forEach((color, i) => {
    ctx.fillStyle = color;
    const jx = 716 + i * 62;
    ctx.beginPath();
    ctx.moveTo(jx, 330);
    ctx.quadraticCurveTo(jx + 6, 296, jx + 22, 292);
    ctx.quadraticCurveTo(jx + 38, 296, jx + 44, 330);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(jx + 8, 300, 6, 24);
  });
  ctx.restore();
}

/** A worn rug on the floorboards, under the table — clear of Bram's chair. */
function paintRug(ctx) {
  ctx.save();
  ctx.fillStyle = '#5c2e2e';
  ctx.beginPath();
  ctx.ellipse(830, 612, 220, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(830, 612, 198, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** The hanging lantern over the table: the warm heart of the room. */
function paintHangingLantern(ctx, t) {
  ctx.save();
  ctx.strokeStyle = '#1c1f26';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 26);
  ctx.lineTo(640, 66);
  ctx.stroke();
  glow(ctx, 640, 116, 150, 'rgba(255,190,90,0.5)', 0.9);
  drawLantern(ctx, 640, 112, 1.15, t, true);
  ctx.restore();
}

/** Dashed outlines and label chips over the hotspots. */
function paintHotspotMarks(ctx, state, showLabels) {
  for (const spot of hutHotspots(state)) {
    const active = state.hovered === spot.id || state.focused === spot.id;
    if (!showLabels && !active) continue;
    ctx.save();
    ctx.strokeStyle = active ? '#ffe08a' : 'rgba(255,224,138,0.75)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([10, 8]);
    roundRectPath(ctx, spot.x - 6, spot.y - 6, spot.w + 12, spot.h + 12, 12);
    ctx.stroke();
    ctx.setLineDash([]);
    // Label chip.
    ctx.font = 'bold 17px Georgia, serif';
    const text = `${spot.verb} — ${spot.label}`;
    const tw = ctx.measureText(text).width;
    const lx = Math.max(8, Math.min(1272 - tw - 24, spot.x + spot.w / 2 - tw / 2 - 12));
    const ly = spot.y - 34 < 30 ? spot.y + spot.h + 10 : spot.y - 34;
    ctx.fillStyle = 'rgba(12,14,24,0.88)';
    roundRectPath(ctx, lx, ly, tw + 24, 28, 8);
    ctx.fill();
    ctx.fillStyle = '#ffe08a';
    ctx.fillText(text, lx + 12, ly + 20);
    ctx.restore();
  }
}
