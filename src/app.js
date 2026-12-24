import { Sky, fight } from './kite.js';
import { PAPER, MINE, makeView, backdrop, flyer, kite, string, ring } from './draw.js';
const $ = (id) => document.getElementById(id), canvas = $('sky'), g = canvas.getContext('2d'), back = document.createElement('canvas'), still = matchMedia('(prefers-reduced-motion: reduce)');
let v, sky, playing = false, last = 0, seed = 3, trail = [], shout = null, round = 1, note = null, timer = 0, learnt = 0, stale = true;
const held = new Set(), RIVALS = () => Math.min(7, 3 + round), LIT = { '#7a1fa2': '#cf9bf5', '#0b8f4d': '#4fd693', '#d9141e': '#ff7d78', '#ffffff': '#ffd400', '#e5007d': '#ff72b8' }, lit = (k) => { const c = PAPER[k.kind % 7][0]; return LIT[c] ?? c; };
/** Kites stay below the words. On a wide window the demo may fly beside them. */
function top() { const q = canvas.getBoundingClientRect(), b = document.querySelector('header').getBoundingClientRect().bottom - q.top; return playing || v.wide < 1 ? Math.max(0.6, Math.min(0.92, 1 - b / q.height - 0.06)) : 0.92; }
function size() { const q = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); canvas.width = back.width = Math.max(1, Math.round(q.width * d)); canvas.height = back.height = Math.max(1, Math.round(q.height * d)); v = makeView(canvas); backdrop(back, v); if (sky) sky.fit(v.wide, top()); else fresh(); trail = []; stale = true; }
function fresh() { clearTimeout(timer); sky = new Sky(v.wide, seed++, RIVALS(), top()); trail = []; shout = note = null; board(); stale = true; }
function board() { $('cut').textContent = sky.wins; $('lost').textContent = sky.losses; $('left').textContent = sky.rivals.length; }
const tell = (text, secs = 2) => { note = { text, left: secs }; $('news').textContent = text; };
/** The line of advice follows what is happening, so it is never out of date. */
function advise() { if (!playing) return; const t = sky.wait > 0 ? 'Yours is cut. A new kite is going up.' : sky.rubs.length ? 'Crossed! Hold to cut it.' : note ? note.text : !sky.rivals.length ? 'The sky is yours.' : 'Let go to turn. Hold when it points at a string.'; if ($('say').textContent !== t) $('say').textContent = t; }
function step(dt) {
  const me = sky.me; for (const n of sky.step(playing ? held.size > 0 : fight(sky), dt)) {
    if (n.what === 'cut') { shout = { t: 0, x: n.k.x, y: n.k.y, text: 'Kai po che!' }; const all = !sky.rivals.length; if (playing) { tell(all ? 'The sky is yours.' : `You cut one. ${sky.rivals.length} left.`); if (all) { $('again').textContent = 'Next sky'; $('again').hidden = false; } } else if (all) timer = setTimeout(() => { if (!playing) fresh(); }, 2500); board(); }
    if (n.what === 'lost') { trail = []; board(); if (playing) { shout = { t: 0, x: me.x, y: me.y, text: 'Yours is cut' }; tell('Yours is cut. A new kite is going up.'); } }
    if (n.what === 'crash' && playing) tell('You hit a roof. Hold to climb again.', 1.6);
  }
  if (sky.wait <= 0) { trail.push([sky.me.x, sky.me.y, sky.me.pull]); if (trail.length > 200) trail.shift(); } if (shout && (shout.t += dt) > 1.8) shout = null; if (note && (note.left -= dt) < 0) note = null;
}
const teaching = () => playing && learnt < 2.5;
function draw() {
  const { X, Y, h } = v, u = h / 900, S = Math.max(0.034, Math.min(0.045, 0.034 + (0.8 - v.wide) * -0.01)) * h, me = sky.me, up = sky.wait <= 0, rub = new Set(sky.rubs.map((q) => q.k)); g.drawImage(back, 0, 0); g.lineCap = g.lineJoin = 'round';
  for (const k of sky.rivals) flyer(g, X(k.home[0]), Y(k.home[1]) + 12 * u, 0.72 * u, PAPER[k.kind % 7][0], k.pull);
  for (const q of sky.gone) { g.globalAlpha = 0.45 * Math.min(1, (3 - q.cut) / 0.8); string(g, v, { home: [q.x - 0.055, q.y - 0.1], x: q.x, y: q.y, pull: 0.2 }, '#1e143c', 1.5 * u); kite(g, X(q.x), Y(q.y), S, q.angle, 0.1, q.kind === undefined ? MINE : PAPER[q.kind % 7]); } g.globalAlpha = 1;
  for (let i = 1; i < trail.length; i++) { const [a, b, p] = trail[i], [c, d] = trail[i - 1]; g.strokeStyle = `rgba(255,255,255,${(0.55 * i / trail.length).toFixed(3)})`; g.lineWidth = (1 + 3.4 * p) * u; g.beginPath(); g.moveTo(X(c), Y(d)); g.lineTo(X(a), Y(b)); g.stroke(); }
  for (const k of sky.rivals) { if (rub.has(k)) string(g, v, k, '#23123a', 6.5 * u); string(g, v, k, rub.has(k) ? lit(k) : 'rgba(30,20,60,.55)', (rub.has(k) ? 3.5 : 1.5) * u); }
  if (up) string(g, v, me, '#fff', 3 * u);
  // in the first sky, a line shows where the nose points
  if (up && playing && round === 1 && !sky.wins) { const a = 1 - 0.65 * me.pull, dx = Math.sin(me.angle), dy = Math.cos(me.angle); g.globalAlpha = a; g.setLineDash([3 * u, 13 * u]); g.lineWidth = 5 * u; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(X(me.x + dx * 0.07), Y(me.y + dy * 0.07)); g.lineTo(X(me.x + dx * 0.24), Y(me.y + dy * 0.24)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
  for (const k of sky.rivals) kite(g, X(k.x), Y(k.y), S, k.angle, k.pull, PAPER[k.kind % 7]); if (up) kite(g, X(me.x), Y(me.y), S * 1.3, me.angle, me.pull, MINE, still.matches ? 0 : (1 - me.pull) * Math.sin(sky.t * 13) * 0.07);
  for (const { at, k } of sky.rubs) ring(g, X(at[0]), Y(at[1]), u, me.line, k.line, lit(k), teaching());
  flyer(g, X(0), h * 0.888 - 13 * u, 1.35 * u, '#d9141e', me.pull);
  if (shout) { const e = Math.min(1, shout.t / 0.18), a = shout.t > 1.3 ? 1 - (shout.t - 1.3) / 0.5 : 1, px = Math.min(58 * u, v.w * 0.125); g.globalAlpha = Math.max(0, a); g.font = `${Math.round((still.matches ? 1 : 0.7 + 0.3 * e) * px)}px Kumar, serif`; g.textAlign = 'center'; const m = g.measureText(shout.text).width / 2 + 12 * u, x = Math.max(m, Math.min(v.w - m, X(shout.x))), y = Math.max(Y(sky.top) + 50 * u, Y(shout.y) - 50 * u); g.lineWidth = 10 * u; g.strokeStyle = '#23123a'; g.strokeText(shout.text, x, y); g.fillStyle = '#ffd400'; g.fillText(shout.text, x, y); g.globalAlpha = 1; }
}
function frame(t) {
  requestAnimationFrame(frame); let dt = last ? Math.min(0.1, Math.max(0, t - last) / 1000) : 0; last = t; if (!playing && still.matches) { if (stale) draw(); stale = false; return; }
  if (teaching() && sky.rubs.length) { learnt += dt; dt *= 0.3; } const n = Math.ceil(dt * 120); for (let i = 0; i < n; i++) step(dt / n); advise(); draw();
}
function start() { if (playing) return; playing = true; round = 1; document.body.classList.add('playing'); $('again').hidden = true; fresh(); }
const press = (id) => { start(); held.add(id); canvas.classList.add('held'); }, release = (id) => { held.delete(id); if (!held.size) canvas.classList.remove('held'); }, drop = () => { held.clear(); canvas.classList.remove('held'); };
canvas.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); canvas.setPointerCapture(e.pointerId); press(e.pointerId); canvas.focus({ preventScroll: true }); }); canvas.addEventListener('pointerup', (e) => { if (!e.button) release(e.pointerId); }); for (const n of ['pointercancel', 'lostpointercapture']) canvas.addEventListener(n, (e) => release(e.pointerId)); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
// Space works anywhere while the sky is on screen, unless a button or a link has the focus
const seen = () => canvas.getBoundingClientRect().bottom > innerHeight * 0.5; addEventListener('keydown', (e) => { if (e.key !== ' ' || e.ctrlKey || e.altKey || e.metaKey || e.target.closest?.('button,a') || !seen()) return; e.preventDefault(); if (!e.repeat) press('space'); }); addEventListener('keyup', (e) => { if (e.key === ' ') release('space'); });
addEventListener('blur', drop); document.addEventListener('visibilitychange', () => { drop(); last = 0; });
$('again').onclick = () => { if (!playing) start(); else { round++; $('again').hidden = true; fresh(); tell(`Sky ${round}. ${sky.rivals.length} kites.`); } canvas.focus({ preventScroll: true }); };
new ResizeObserver(size).observe(canvas); size(); document.fonts?.load('40px Kumar').then(() => { stale = true; sky.fit(v.wide, top()); }); requestAnimationFrame(frame);
