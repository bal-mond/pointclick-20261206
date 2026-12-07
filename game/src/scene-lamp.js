// The lamp room at the top of the stairs, and the win screen when the great
// lamp wakes: a beam over the bay and the fog fleet coming home.
import { PALETTE, vgrad, glow, planks, drawLantern, roundRectPath } from './art.js';
import { lampHotspots } from './hotspots.js';
import { makeRng } from './random.js';

const W = 1280;
const H = 640;

/** Paint the lamp room. */
export function paintLampRoom(ctx, state, t, showLabels) {
  // Round stone tower walls.
  vgrad(ctx, 0, 0, W, H, '#1a2233', '#2c2a33');
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  for (let x = 60; x < W; x += 120) {
    ctx.fillRect(x, 0, 3, H);
  }
  // Two tall windows with the bay beyond.
  paintTowerWindow(ctx, 120, 110, 190, 300, t);
  paintTowerWindow(ctx, 970, 110, 190, 300, t);
  // Spiral stairs down, bottom left.
  paintStairs(ctx, t);
  // The great lamp: a Fresnel lens in a brass cage.
  paintGreatLamp(ctx, state, t);
  // The beam, once lit, sweeping over the sea.
  if (state.lampLit) paintBeam(ctx, t);
  paintHotspotMarks(ctx, state, showLabels);
}

function paintTowerWindow(ctx, x, y, w, h, t) {
  ctx.save();
  ctx.fillStyle = '#101623';
  roundRectPath(ctx, x - 8, y - 8, w + 16, h + 16, 12);
  ctx.fill();
  vgrad(ctx, x, y, w, h * 0.5, '#0d1b33', '#274b66');
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
  ctx.fillStyle = 'rgba(242,234,216,0.9)';
  ctx.beginPath();
  ctx.arc(x + w - 40, y + 44, 16, 0, Math.PI * 2);
  ctx.fill();
  // A ship waiting below.
  ctx.fillStyle = '#0a1420';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + h * 0.62);
  ctx.lineTo(x + 110, y + h * 0.62);
  ctx.lineTo(x + 100, y + h * 0.62 + 12);
  ctx.lineTo(x + 40, y + h * 0.62 + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 66, y + h * 0.62 - 34, 3, 34);
  ctx.fillStyle = 'rgba(159,180,196,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h * 0.8 + Math.sin(t * 0.3) * 5, 80, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#20242e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h * 0.5);
  ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();
  ctx.restore();
}

function paintStairs(ctx, t) {
  ctx.save();
  ctx.fillStyle = '#1e212b';
  for (let i = 0; i < 6; i += 1) {
    const sy = 640 - i * 26;
    ctx.fillRect(58 + i * 8, sy - 24, 190 - i * 16, 24);
    ctx.fillStyle = i % 2 === 0 ? '#2a2e3a' : '#1e212b';
  }
  // Handrail.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(58, 500);
  ctx.lineTo(240, 640);
  ctx.stroke();
  ctx.restore();
}

/** The great lamp: brass cage, Fresnel rings, a dark wick until it is lit. */
function paintGreatLamp(ctx, state, t) {
  const cx = 640, top = 108;
  ctx.save();
  // Pedestal.
  ctx.fillStyle = '#2a2e3a';
  ctx.fillRect(cx - 110, 520, 220, 26);
  ctx.fillStyle = '#1e212b';
  ctx.fillRect(cx - 70, 470, 140, 50);
  // Brass cage posts.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(cx - 112, top + 40, 16, 380);
  ctx.fillRect(cx + 96, top + 40, 16, 380);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 120, top + 40);
  ctx.lineTo(cx, top - 30);
  ctx.lineTo(cx + 120, top + 40);
  ctx.closePath();
  ctx.fill();
  // Lens: concentric Fresnel rings.
  const lit = state.lampLit;
  const lens = ctx.createRadialGradient(cx, 300, 10, cx, 300, 150);
  if (lit) {
    lens.addColorStop(0, '#fff6cf');
    lens.addColorStop(0.6, '#ffd76a');
    lens.addColorStop(1, 'rgba(255,190,90,0.25)');
  } else {
    lens.addColorStop(0, '#3a4a5c');
    lens.addColorStop(0.7, '#24303f');
    lens.addColorStop(1, 'rgba(36,48,63,0.4)');
  }
  ctx.fillStyle = lens;
  ctx.beginPath();
  ctx.arc(cx, 300, 148, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = lit ? '#ffe08a' : '#4a5a6c';
  ctx.lineWidth = 3;
  for (const r of [40, 76, 112, 148]) {
    ctx.beginPath();
    ctx.arc(cx, 300, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // The wick flame at the heart.
  if (lit) {
    glow(ctx, cx, 300, 260, 'rgba(255,196,90,0.55)', 0.9);
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(cx, 300, 26 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#141a24';
    ctx.beginPath();
    ctx.arc(cx, 300, 18, 0, Math.PI * 2);
    ctx.fill();
    // Your own lantern's small glow, held up to the glass.
    if (state.hasLantern) drawLantern(ctx, cx - 190, 430, 0.9, t, true);
  }
  ctx.restore();
}

/** The beam sweeping out to sea once the lamp is lit. */
function paintBeam(ctx, t) {
  const cx = 640, cy = 300;
  const angle = Math.sin(t * 0.35) * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, 640, 0);
  g.addColorStop(0, 'rgba(255,230,150,0.85)');
  g.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(640, -120);
  ctx.lineTo(640, 120);
  ctx.lineTo(0, 18);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // The three ships, now lit by the beam.
  const rng = makeRng(99);
  for (let i = 0; i < 3; i += 1) {
    const sx = 880 + rng() * 220;
    const sy = 470 + rng() * 60;
    ctx.fillStyle = '#0a1420';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 64, sy);
    ctx.lineTo(sx + 54, sy + 14);
    ctx.lineTo(sx + 10, sy + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(sx + 30, sy - 38, 3, 38);
    ctx.fillStyle = 'rgba(255,240,200,0.9)';
    ctx.beginPath();
    ctx.moveTo(sx + 33, sy - 36);
    ctx.lineTo(sx + 54, sy - 8);
    ctx.lineTo(sx + 33, sy - 8);
    ctx.closePath();
    ctx.fill();
  }
}

function paintHotspotMarks(ctx, state, showLabels) {
  for (const spot of lampHotspots(state)) {
    const active = state.hovered === spot.id || state.focused === spot.id;
    if (!showLabels && !active) continue;
    ctx.save();
    ctx.strokeStyle = active ? '#ffe08a' : 'rgba(255,224,138,0.75)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([10, 8]);
    roundRectPath(ctx, spot.x - 6, spot.y - 6, spot.w + 12, spot.h + 12, 12);
    ctx.stroke();
    ctx.setLineDash([]);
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

/** The win screen: the beam, the fleet, and the keeper's ending line. */
export function paintWin(ctx, state, t) {
  vgrad(ctx, 0, 0, W, H, '#0d1b33', '#1c2c47');
  // Stars.
  const rng = makeRng(7);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 90; i += 1) {
    const sx = rng() * W;
    const sy = rng() * 300;
    ctx.globalAlpha = 0.3 + rng() * 0.6;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Moon.
  glow(ctx, 1080, 110, 70, 'rgba(242,234,216,0.7)', 0.9);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(1080, 110, 34, 0, Math.PI * 2);
  ctx.fill();
  // The lighthouse and its beam.
  ctx.fillStyle = '#23262e';
  ctx.beginPath();
  ctx.moveTo(180, 640);
  ctx.lineTo(210, 220);
  ctx.lineTo(290, 220);
  ctx.lineTo(320, 640);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a2e2e';
  for (let y = 300; y < 620; y += 80) {
    ctx.fillRect(196 + (y - 220) * 0.04, y, 108 - (y - 220) * 0.08, 26);
  }
  ctx.fillStyle = '#1c1f26';
  ctx.fillRect(196, 180, 108, 44);
  paintBeam(ctx, t);
  glow(ctx, 250, 202, 120, 'rgba(255,220,130,0.8)', 0.9);
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(250, 202, 20, 0, Math.PI * 2);
  ctx.fill();
  // Sea and the three ships sailing home.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 560, W, 80);
  ctx.fillStyle = 'rgba(242,234,216,0.25)';
  for (let i = 0; i < 6; i += 1) {
    ctx.fillRect(420 + i * 130, 580 + (i % 2) * 18, 90, 3);
  }
  const shipRng = makeRng(99);
  for (let i = 0; i < 3; i += 1) {
    const sx = 560 + shipRng() * 420;
    const sy = 500 + shipRng() * 40;
    ctx.fillStyle = '#0a1420';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 84, sy);
    ctx.lineTo(sx + 72, sy + 18);
    ctx.lineTo(sx + 12, sy + 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(sx + 40, sy - 52, 4, 52);
    ctx.fillStyle = 'rgba(255,240,200,0.95)';
    ctx.beginPath();
    ctx.moveTo(sx + 44, sy - 50);
    ctx.lineTo(sx + 74, sy - 10);
    ctx.lineTo(sx + 44, sy - 10);
    ctx.closePath();
    ctx.fill();
  }
  // Cliff the lighthouse stands on.
  ctx.fillStyle = '#1a1e28';
  ctx.beginPath();
  ctx.moveTo(120, 640);
  ctx.lineTo(150, 560);
  ctx.lineTo(360, 560);
  ctx.lineTo(390, 640);
  ctx.closePath();
  ctx.fill();
  // Ending card.
  ctx.fillStyle = 'rgba(10,12,22,0.82)';
  roundRectPath(ctx, 380, 120, 520, 190, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe08a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The light is lit.', 640, 172);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '20px Georgia, serif';
  ctx.fillText('The fog fleet sees Tidehollow — and comes home.', 640, 212);
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillStyle = '#9fb4c4';
  ctx.fillText(`Mira kept the lamp in ${state.moves} moves. Bram is already making tea.`, 640, 250);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillStyle = '#ffe08a';
  ctx.fillText('Click anywhere to play again', 640, 292);
  ctx.textAlign = 'left';
}

export { planks };
