// Shared paint helpers: the brushwork every scene uses — wood, stone, warm
// lamplight, fire — so the hut, the lamp room and the title share one art voice.
export const PALETTE = {
  wallDeep: '#1c2438',
  wallWarm: '#3a2c22',
  wood: '#6b4a2f',
  woodDark: '#4a3120',
  woodLight: '#8a6242',
  brass: '#d9a441',
  brassDark: '#9c6f24',
  flame: '#ffb347',
  flameHot: '#ffe08a',
  sea: '#16324a',
  fog: '#9fb4c4',
  moon: '#f2ead8',
  cloth: '#7a2e2e',
  beard: '#e8e2d4',
};

/** Fill a rectangle with a vertical gradient. */
export function vgrad(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

/** A soft radial glow, for lamplight and fire. */
export function glow(ctx, x, y, radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

/** Wooden planks with grain lines and nail dots. */
export function planks(ctx, x, y, w, h, base, dark, plankH) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  for (let yy = y + plankH; yy < y + h; yy += plankH) {
    ctx.beginPath();
    ctx.moveTo(x, yy);
    ctx.lineTo(x + w, yy);
    ctx.stroke();
  }
  ctx.fillStyle = dark;
  for (let yy = y + plankH / 2; yy < y + h; yy += plankH) {
    ctx.beginPath();
    ctx.arc(x + 10, yy, 2.5, 0, Math.PI * 2);
    ctx.arc(x + w - 10, yy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A simple flame: three nested teardrops that sway with time t. */
export function flame(ctx, x, y, size, t) {
  const sway = Math.sin(t * 3.1) * size * 0.06;
  const flick = 1 + Math.sin(t * 7.3) * 0.08 + Math.sin(t * 13.7) * 0.05;
  const h = size * flick;
  ctx.save();
  ctx.translate(x + sway, y);
  flameDrop(ctx, 0, 0, size, PALETTE.flame);
  flameDrop(ctx, 0, size * 0.18, size * 0.62, '#ff7b2f');
  flameDrop(ctx, 0, size * 0.34, size * 0.34, PALETTE.flameHot);
  ctx.restore();
  return h;
}

function flameDrop(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.bezierCurveTo(x + size * 0.62, y - size * 0.28, x + size * 0.42, y + size * 0.42, x, y + size * 0.42);
  ctx.bezierCurveTo(x - size * 0.42, y + size * 0.42, x - size * 0.62, y - size * 0.28, x, y - size);
  ctx.fill();
}

/** A brass lantern: cap, glass with a flame, base and handle. */
export function drawLantern(ctx, x, y, s, t, lit) {
  ctx.save();
  ctx.translate(x, y);
  // Handle.
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(0, -34 * s, 22 * s, Math.PI, 0);
  ctx.stroke();
  // Cap and base.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(-20 * s, -36 * s, 40 * s, 8 * s);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-24 * s, 22 * s, 48 * s, 8 * s);
  // Glass.
  ctx.fillStyle = lit ? 'rgba(255,214,120,0.92)' : 'rgba(190,205,215,0.55)';
  ctx.fillRect(-16 * s, -28 * s, 32 * s, 50 * s);
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2 * s;
  ctx.strokeRect(-16 * s, -28 * s, 32 * s, 50 * s);
  ctx.beginPath();
  ctx.moveTo(-16 * s, -28 * s);
  ctx.lineTo(16 * s, -28 * s);
  ctx.moveTo(-16 * s, 22 * s);
  ctx.lineTo(16 * s, 22 * s);
  ctx.stroke();
  if (lit) {
    glow(ctx, 0, 0, 70 * s, 'rgba(255,190,90,0.55)', 0.8);
    flame(ctx, 0, 12 * s, 13 * s, t);
  }
  ctx.restore();
}

/** A rusty key: bow, shaft and two teeth. */
export function drawKey(ctx, x, y, s, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = '#8a6f4d';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.arc(-16 * s, 0, 9 * s, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-7 * s, 0);
  ctx.lineTo(24 * s, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(18 * s, 0);
  ctx.lineTo(18 * s, 9 * s);
  ctx.moveTo(24 * s, 0);
  ctx.lineTo(24 * s, 9 * s);
  ctx.stroke();
  ctx.restore();
}

/** Rounded rectangle path (no fill). */
export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
