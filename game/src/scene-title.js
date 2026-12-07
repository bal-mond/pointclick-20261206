// The title screen: the lighthouse on its cliff at dusk, the game's name,
// and the one instruction a new player needs.
import { PALETTE, vgrad, glow } from './art.js';
import { makeRng } from './random.js';

const W = 1280;
const H = 800; // the title fills the whole frame, sea and cliff included

export function paintTitle(ctx, t) {
  vgrad(ctx, 0, 0, W, H, '#0d1b33', '#3a2c22');
  // Stars and moon.
  const rng = makeRng(7);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 120; i += 1) {
    ctx.globalAlpha = 0.25 + rng() * 0.65;
    ctx.fillRect(rng() * W, rng() * 340, 2, 2);
  }
  ctx.globalAlpha = 1;
  glow(ctx, 1060, 300, 80, 'rgba(242,234,216,0.7)', 0.9);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(1060, 300, 36, 0, Math.PI * 2);
  ctx.fill();
  // Sea.
  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 480, W, 320);
  ctx.fillStyle = 'rgba(242,234,216,0.22)';
  for (let i = 0; i < 8; i += 1) {
    ctx.fillRect(60 + i * 150, 500 + (i % 3) * 22, 100, 3);
  }
  // Three ships waiting in the fog.
  const shipRng = makeRng(41);
  for (let i = 0; i < 3; i += 1) {
    const sx = 760 + shipRng() * 320;
    const sy = 470 + shipRng() * 30;
    ctx.fillStyle = '#0a1420';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + 70, sy);
    ctx.lineTo(sx + 60, sy + 14);
    ctx.lineTo(sx + 10, sy + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(sx + 33, sy - 40, 3, 40);
    ctx.fillStyle = 'rgba(232,226,212,0.7)';
    ctx.beginPath();
    ctx.moveTo(sx + 36, sy - 38);
    ctx.lineTo(sx + 60, sy - 8);
    ctx.lineTo(sx + 36, sy - 8);
    ctx.closePath();
    ctx.fill();
  }
  // Fog banks.
  ctx.fillStyle = 'rgba(159,180,196,0.22)';
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.ellipse(200 + i * 220 + Math.sin(t * 0.2 + i) * 16, 470 + (i % 2) * 18, 170, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The lighthouse, dark — its lamp is the whole story. It stands clear of
  // the title card above it, so the tower reads from lamp room to cliff.
  ctx.fillStyle = '#23262e';
  ctx.beginPath();
  ctx.moveTo(300, 710);
  ctx.lineTo(330, 260);
  ctx.lineTo(410, 260);
  ctx.lineTo(440, 710);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a2e2e';
  for (let y = 350; y < 620; y += 84) {
    ctx.fillRect(312 + (y - 260) * 0.05, y, 116 - (y - 260) * 0.1, 28);
  }
  ctx.fillStyle = '#141a24';
  ctx.fillRect(316, 216, 108, 48);
  ctx.fillStyle = '#2c2f3a';
  ctx.beginPath();
  ctx.moveTo(306, 216);
  ctx.lineTo(370, 188);
  ctx.lineTo(434, 216);
  ctx.closePath();
  ctx.fill();
  // A faint, cold glint in the dark lamp room: the light that should be.
  const glint = 0.5 + Math.sin(t * 1.4) * 0.3;
  ctx.fillStyle = `rgba(180,200,220,${glint.toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(370, 240, 10, 0, Math.PI * 2);
  ctx.fill();
  // Cliff.
  ctx.fillStyle = '#1a1e28';
  ctx.beginPath();
  ctx.moveTo(220, 710);
  ctx.lineTo(260, 590);
  ctx.lineTo(480, 590);
  ctx.lineTo(520, 710);
  ctx.closePath();
  ctx.fill();
  // Title card.
  ctx.fillStyle = 'rgba(10,12,22,0.78)';
  ctx.fillRect(0, 70, W, 140);
  ctx.fillStyle = '#ffe08a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The Last Lamp of Tidehollow', 640, 132);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('A point-and-click tale in one lighthouse, one night, one lamp.', 640, 172);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = '#ffe08a';
  const pulse = 0.78 + Math.sin(t * 2.4) * 0.22;
  ctx.globalAlpha = pulse;
  ctx.fillText('Click to begin', 640, 748);
  ctx.globalAlpha = 1;
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#9fb4c4';
  ctx.fillText('Mouse to explore · Click to use · 1 / 2 to choose an object · Tab to look around', 640, 780);
  ctx.textAlign = 'left';
}
