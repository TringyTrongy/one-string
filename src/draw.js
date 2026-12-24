/** The sky, the roofs and the paper. World: 1 high, x from the middle. */
import { random, hang, TAU } from './kite.js';
export const PAPER = [['#e5007d', '#ffd400', 'cross'], ['#ffd400', '#0b6b3a', 'moon'], ['#0b8f4d', '#ffffff', 'half'], ['#ff6a13', '#5b1a8b', 'stripe'], ['#7a1fa2', '#ffd400', 'eye'], ['#d9141e', '#ffffff', 'moon'], ['#ffffff', '#e5007d', 'cross']], MINE = ['#ffffff', '#d9141e', 'mine'];
export function makeView(canvas) { const w = canvas.width, h = canvas.height; return { w, h, wide: w / h, X: (x) => w / 2 + x * h, Y: (y) => h - y * h }; }
export function backdrop(canvas, v) {
  const g = canvas.getContext('2d'), { w, h } = v, s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#1579c9'); s.addColorStop(0.62, '#6db9e8'); s.addColorStop(0.9, '#d8ecf0'); g.fillStyle = s; g.fillRect(0, 0, w, h); const r = random(77), u = h / 900;
  // far away kites, only specks
  for (let i = 0; i < 34; i++) { const x = r() * w, y = h * (0.12 + r() * 0.6), z = (3 + r() * 5) * u; g.save(); g.translate(x, y); g.rotate(r() * 6); g.fillStyle = PAPER[Math.floor(r() * 7)][0]; g.globalAlpha = 0.75; g.beginPath(); g.moveTo(0, -z); g.lineTo(z, 0); g.lineTo(0, z); g.lineTo(-z, 0); g.fill(); g.restore(); }
  const row = (base, tall, walls, seed) => { const q = random(seed); let x = -20 * u; while (x < w) { const wide = (90 + q() * 150) * u, top = h - (base + q() * tall) * h, c = walls[Math.floor(q() * walls.length)]; g.fillStyle = c; g.fillRect(x, top, wide + 1, h - top); g.fillStyle = 'rgba(60,20,60,.22)'; g.fillRect(x + wide * 0.86, top, wide * 0.14 + 1, h - top); g.fillStyle = c; g.fillRect(x - 3 * u, top - 9 * u, wide + 6 * u, 10 * u); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 3 * u, top - 9 * u, wide + 6 * u, 3 * u);
    const n = Math.max(1, Math.floor(wide / (44 * u))); for (let k = 0; k < n; k++) { const X = x + wide * (k + 0.5) / n - 10 * u; g.fillStyle = q() < 0.25 ? '#f7c948' : '#3b2a52'; g.beginPath(); g.roundRect(X, top + 24 * u, 18 * u, 30 * u, [9 * u, 9 * u, 0, 0]); g.fill(); }
    const extra = q(); if (extra < 0.3) { g.fillStyle = '#20242e'; g.fillRect(x + wide * 0.2, top - 34 * u, 34 * u, 25 * u); g.fillRect(x + wide * 0.2 + 3 * u, top - 38 * u, 28 * u, 5 * u); } else if (extra < 0.5) { g.strokeStyle = '#3b2a52'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(x + wide * 0.6, top - 9 * u); g.lineTo(x + wide * 0.6, top - 48 * u); for (let k = 0; k < 4; k++) { g.moveTo(x + wide * 0.6 - (16 - k * 3) * u, top - (46 - k * 6) * u); g.lineTo(x + wide * 0.6 + (16 - k * 3) * u, top - (46 - k * 6) * u); } g.stroke(); } x += wide; } };
  row(0.105, 0.045, ['#b7a4cf', '#a9b9da', '#c9b2c6'], 5); row(0.05, 0.05, ['#f0a35e', '#e98a9a', '#7fc4b4', '#f2d06b', '#c98bc0'], 9);
  // your roof
  const W = 300 * u, top = h * 0.888, x = w / 2 - W / 2; g.fillStyle = '#e9573f'; g.fillRect(x, top, W, h); g.fillStyle = 'rgba(60,20,60,.25)'; g.fillRect(x + W * 0.88, top, W * 0.12, h); g.fillStyle = '#ffd9c2'; g.fillRect(x - 6 * u, top - 12 * u, W + 12 * u, 13 * u);
}
/** A person on a roof with both hands on the string. */
export function flyer(g, x, y, s, cloth, pull) {
  g.save(); g.translate(x, y); g.scale(s, s); const lean = pull * 0.18; g.rotate(-lean); g.fillStyle = '#2a1a3a'; g.fillRect(-5, -16, 4, 17); g.fillRect(1.5, -16, 4, 17); g.fillStyle = cloth; g.beginPath(); g.roundRect(-7, -36, 14, 22, 4); g.fill(); g.fillStyle = '#5b3420'; g.beginPath(); g.arc(0, -42, 5.6, 0, TAU); g.fill(); g.fillStyle = '#1c1020'; g.beginPath(); g.arc(0, -43.5, 5.8, Math.PI, 0); g.fill(); g.strokeStyle = '#5b3420'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-5, -32); g.lineTo(2 - pull * 4, -38 - pull * 5); g.moveTo(5, -32); g.lineTo(3 + pull * 2, -46 + pull * 10); g.stroke(); g.restore();
}
export function kite(g, x, y, s, angle, pull, [a, b, look], shake = 0) {
  const bend = 0.12 + 0.24 * pull, W = 1.02 - 0.12 * pull; g.save(); g.translate(x, y); g.rotate(angle + shake); g.scale(s, s);
  const paper = () => { g.beginPath(); g.moveTo(0, -0.92); g.quadraticCurveTo(-W * 0.72, -0.62, -W, 0.02 + bend * 0.7); g.lineTo(0, 0.95); g.lineTo(W, 0.02 + bend * 0.7); g.quadraticCurveTo(W * 0.72, -0.62, 0, -0.92); g.closePath(); };
  g.fillStyle = a; g.beginPath(); g.moveTo(0, 0.78); g.lineTo(-0.27, 1.3); g.lineTo(0.27, 1.3); g.fill(); paper(); g.fillStyle = a; g.fill(); g.save(); paper(); g.clip(); g.fillStyle = b;
  if (look === 'mine') { g.beginPath(); g.moveTo(0, -1); g.lineTo(1.2, 0.3); g.lineTo(0, 1); g.fill(); g.fillStyle = a; g.beginPath(); g.arc(0, 0, 0.3, -Math.PI / 2, Math.PI / 2); g.fill(); g.fillStyle = b; g.beginPath(); g.arc(0, 0, 0.3, Math.PI / 2, -Math.PI / 2); g.fill(); }
  if (look === 'half') g.fillRect(-1.2, 0.12, 2.4, 1); if (look === 'moon') { g.beginPath(); g.arc(0, 0, 0.36, 0, TAU); g.fill(); } if (look === 'stripe') { g.fillRect(-1.2, -0.28, 2.4, 0.2); g.fillRect(-1.2, 0.12, 2.4, 0.2); } if (look === 'cross') { g.beginPath(); g.moveTo(0, -1); g.lineTo(-1.2, 0.2); g.lineTo(0, 0.1); g.fill(); g.beginPath(); g.moveTo(0, 1); g.lineTo(1.2, 0.2); g.lineTo(0, 0.1); g.fill(); } if (look === 'eye') for (const q of [-0.36, 0.36]) { g.beginPath(); g.arc(q, -0.02, 0.17, 0, TAU); g.fill(); }
  g.fillStyle = `rgba(30,10,60,${(0.05 + 0.2 * pull).toFixed(3)})`; g.fillRect(0, -1, 1.3, 2.2); g.restore(); g.strokeStyle = '#4b2c1a'; g.lineWidth = 0.055; g.beginPath(); g.moveTo(0, -0.95); g.lineTo(0, 0.98); g.moveTo(-W, 0.02 + bend * 0.7); g.quadraticCurveTo(0, -0.72 - bend * 0.35, W, 0.02 + bend * 0.7); g.stroke(); g.restore();
}
export function string(g, { X, Y }, k, colour, wide) { const [a, b, c] = hang(k); g.strokeStyle = colour; g.lineWidth = wide; g.beginPath(); g.moveTo(X(a[0]), Y(a[1])); g.quadraticCurveTo(X(b[0]), Y(b[1]), X(c[0]), Y(c[1])); g.stroke(); }
/** What is left of both strings, at the place where they rub. Yours on the left, theirs on the right. */
export function ring(g, x, y, u, mine, theirs, colour, words) {
  const r = 30 * u; g.fillStyle = '#23123a'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.lineCap = 'butt'; g.lineWidth = 9 * u;
  for (const [c, part, d] of [['#ffffff', mine, -1], [colour, theirs, 1]]) for (const [a, amount] of [[0.28, 1], [1, Math.max(0, part)]]) { g.globalAlpha = a; g.strokeStyle = c; g.beginPath(); g.arc(x, y, r - 7 * u, Math.PI / 2 - d * 0.16, Math.PI / 2 - d * (0.16 + 2.82 * amount), d > 0); g.stroke(); } g.globalAlpha = 1; g.lineCap = 'round';
  if (words) { g.font = `600 ${Math.max(16, 24 * u)}px Mukta, sans-serif`; g.lineWidth = 6 * u; g.strokeStyle = '#23123a'; for (const [t, side, c] of [['You', -1, '#ffffff'], ['Them', 1, colour]]) { g.textAlign = side < 0 ? 'right' : 'left'; g.strokeText(t, x + side * (r + 9 * u), y + 8 * u); g.fillStyle = c; g.fillText(t, x + side * (r + 9 * u), y + 8 * u); } }
}
