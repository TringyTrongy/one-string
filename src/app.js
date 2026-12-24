import { Sky, steer, FLOOR, TAU, random } from './kite.js';
import { PAPER, MINE, makeView, backdrop, flyer, kite, string } from './draw.js';
const $ = (id) => document.getElementById(id), canvas = $('sky'), g = canvas.getContext('2d'), back = document.createElement('canvas'), still = matchMedia('(prefers-reduced-motion: reduce)');
let v, sky, playing = false, holding = false, last = 0, carry = 0, seed = 3, trail = [], shout = null, round = 1, told = '';
const RIVALS = () => Math.min(7, 3 + round);
function size() { const q = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); canvas.width = back.width = Math.max(1, Math.round(q.width * d)); canvas.height = back.height = Math.max(1, Math.round(q.height * d)); v = makeView(canvas); backdrop(back, v); if (!sky || Math.abs(sky.wide - v.wide) > 0.02) fresh(); }
function fresh() { sky = new Sky(v.wide, seed++, RIVALS()); trail = []; shout = null; board(); }
const say = (t) => { if (t !== told) { told = t; $('say').textContent = t; } };
function board() { $('cut').textContent = sky.wins; $('lost').textContent = sky.losses; $('left').textContent = sky.rivals.length; }
/** The demo flies with the same button you get. */
function demo() { const me = sky.me; if (sky.wait > 0) return false; if (sky.rubs.length) return me.y > FLOOR + 0.16 || Math.abs(me.angle) < 1.4; const k = [...sky.rivals].sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; return k ? steer(me, k.x, Math.min(0.9, k.y + 0.08)) : steer(me, 0, 0.7); }
function step(dt) {
  const hold = playing ? holding : demo(), me = sky.me; for (const n of sky.step(hold, dt)) {
    if (n.what === 'cut') { shout = { t: 0, x: n.k.x, y: n.k.y, text: 'Kai po che!' }; say(sky.rivals.length ? `Kai po che! You cut one. ${sky.rivals.length} left.` : playing ? 'The sky is yours.' : ''); if (!sky.rivals.length) { $('again').hidden = false; $('again').textContent = playing ? 'Next sky' : 'Fly'; if (!playing) setTimeout(() => { if (!playing) fresh(); }, 2500); } board(); }
    if (n.what === 'lost') { shout = { t: 0, x: me.x, y: me.y, text: 'Yours is cut' }; say('Your line is cut. A new kite is going up.'); trail = []; board(); }
    if (n.what === 'crash' && playing) say('You hit a roof. Hold to climb again.');
  }
  if (sky.wait <= 0) { trail.push([sky.me.x, sky.me.y, sky.me.pull]); if (trail.length > 200) trail.shift(); }
  if (shout && (shout.t += dt) > 1.8) shout = null;
}
function draw() {
  const { X, Y, h } = v, u = h / 900, S = Math.max(0.034, Math.min(0.045, 0.034 + (0.8 - v.wide) * -0.01)) * h; g.drawImage(back, 0, 0); g.lineCap = g.lineJoin = 'round';
  for (const k of sky.rivals) flyer(g, X(k.home[0]), Y(k.home[1]) + 12 * u, 0.72 * u, PAPER[k.kind % 7][0], k.pull);
  for (let i = 1; i < trail.length; i++) { const [a, b, p] = trail[i], [c, d] = trail[i - 1]; g.strokeStyle = `rgba(255,255,255,${(0.55 * i / trail.length).toFixed(3)})`; g.lineWidth = (1 + 3.4 * p) * u; g.beginPath(); g.moveTo(X(c), Y(d)); g.lineTo(X(a), Y(b)); g.stroke(); }
  for (const k of sky.rivals) string(g, X(k.home[0]), Y(k.home[1]) - 18 * u, X(k.x), Y(k.y), k.pull, 'rgba(30,20,60,.55)', 1.5 * u);
  const me = sky.me, up = sky.wait <= 0; if (up) string(g, X(me.home[0]), Y(me.home[1]) - 30 * u, X(me.x), Y(me.y), me.pull, '#fff', 3 * u);
  for (const q of sky.gone) string(g, X(q.x) - 50 * u, Y(q.y) + 90 * u, X(q.x), Y(q.y), 0.2, 'rgba(30,20,60,.4)', 1.5 * u);
  for (const q of sky.gone) kite(g, X(q.x), Y(q.y), S, q.angle, 0.1, q === me || q.kind === undefined ? MINE : PAPER[q.kind % 7]);
  for (const k of sky.rivals) kite(g, X(k.x), Y(k.y), S, k.angle, k.pull, PAPER[k.kind % 7]); if (up) kite(g, X(me.x), Y(me.y), S * 1.3, me.angle, me.pull, MINE, still.matches ? 0 : (1 - me.pull) * Math.sin(sky.t * 13) * 0.07);
  for (const { at, k } of sky.rubs) { const x = X(at[0]), y = Y(at[1]), r = 21 * u; g.fillStyle = '#23123a'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.lineWidth = 6 * u; g.lineCap = 'butt'; for (const [c, part, d] of [['#fff', me.line, -1], [PAPER[k.kind % 7][0] === '#ffffff' ? '#ffd400' : PAPER[k.kind % 7][0], k.line, 1]]) { g.strokeStyle = c; g.beginPath(); g.arc(x, y, r - 5 * u, Math.PI / 2 - d * 0.14, Math.PI / 2 - d * (0.14 + 2.85 * Math.max(0, part)), d > 0); g.stroke(); } g.lineCap = 'round'; }
  flyer(g, X(0), h * 0.888 - 13 * u, 1.35 * u, '#d9141e', me.pull);
  if (shout) { const e = Math.min(1, shout.t / 0.18), a = shout.t > 1.3 ? 1 - (shout.t - 1.3) / 0.5 : 1; g.globalAlpha = Math.max(0, a); g.font = `${Math.round((still.matches ? 1 : 0.7 + 0.3 * e) * 58 * u)}px Kumar, serif`; g.textAlign = 'center'; const m = g.measureText(shout.text).width / 2 + 12 * u, x = Math.max(m, Math.min(v.w - m, X(shout.x))), y = Math.max(h * 0.2, Y(shout.y) - 50 * u); g.lineWidth = 10 * u; g.strokeStyle = '#23123a'; g.strokeText(shout.text, x, y); g.fillStyle = '#ffd400'; g.fillText(shout.text, x, y); g.globalAlpha = 1; }
}
function frame(t) { requestAnimationFrame(frame); const dt = Math.min(0.1, Math.max(0, t - last) / 1000); last = t; if (playing || !still.matches) { carry += dt; while (carry > 1 / 120) { step(1 / 120); carry -= 1 / 120; } } draw(); }
function start() { if (playing) return; playing = true; round = 1; fresh(); document.body.classList.add('playing'); $('again').hidden = true; say('Hold to pull. Let go to turn.'); }
const press = (e) => { e?.preventDefault?.(); start(); holding = true; canvas.classList.add('held'); }, release = () => { holding = false; canvas.classList.remove('held'); };
canvas.addEventListener('pointerdown', (e) => { if (e.button) return; canvas.setPointerCapture(e.pointerId); press(e); canvas.focus({ preventScroll: true }); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(n, release); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); } }); canvas.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') release(); }); canvas.addEventListener('blur', release); addEventListener('blur', release);
$('again').onclick = () => { if (!playing) start(); else { round++; fresh(); say(`Sky ${round}. ${sky.rivals.length} kites.`); } $('again').hidden = true; canvas.focus({ preventScroll: true }); };
new ResizeObserver(size).observe(canvas); size(); document.fonts?.load('40px Kumar'); requestAnimationFrame(frame);
