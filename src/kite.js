/** A kite on one line. The sky is 1 high; x runs from -wide/2 to wide/2. Angle 0 points up, and grows clockwise. */
export const random = (seed) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const FAST = 0.52, SPIN = 3.4, FLOOR = 0.17, ROOF = 0.93, TAU = Math.PI * 2;
const near = (a) => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
export class Kite {
  constructor(home, x, y, angle = 0) { this.home = home; this.x = x; this.y = y; this.angle = angle; this.pull = 0; this.spin = 0; this.v = 0; this.line = 1; this.cut = 0; this.stun = 0; this.lift = 0.02; }
  /** One step of dt seconds. `hold` is the only control there is. */
  step(hold, dt, half, top = ROOF) {
    if (this.stun > 0) { this.stun -= dt; hold = false; }
    this.pull += ((hold ? 1 : 0) - this.pull) * (1 - Math.exp(-dt / (hold ? 0.06 : 0.1)));
    // tight: the paper bends back, and the kite keeps its line. slack: it goes flat and turns.
    const p = this.pull, turn = this.stun > 0 ? 0 : SPIN * (1 - p) ** 2; this.spin += (turn - this.spin) * (1 - Math.exp(-dt * (4 + 14 * p))); this.angle = near(this.angle + this.spin * dt);
    this.v += (FAST * p - this.v) * (1 - Math.exp(-dt * 9)); this.x += Math.sin(this.angle) * this.v * dt; this.y += (Math.cos(this.angle) * this.v - 0.075 * (1 - p)) * dt;
    this.x = Math.max(-half, Math.min(half, this.x)); this.y = Math.min(top, this.y); let hit = false;
    if (this.y < FLOOR) { this.y = FLOOR; if (this.stun <= 0 && Math.abs(this.angle) > 1.3 && this.v > 0.2) { this.stun = 0.7; hit = true; } this.angle *= Math.exp(-dt * 12.6); if (this.stun > 0 || p < 0.5) { this.angle *= Math.exp(-dt * 8); this.y += 0.1 * dt; } }
    return hit;
  }
}
/** Hold or let go, to get from here to there. The rivals use this, and so does the demo. */
export function steer(k, tx, ty, slop = 0.2) {
  const want = Math.atan2(tx - k.x, ty - k.y), off = near(want - k.angle), low = k.y < FLOOR + 0.14 && Math.abs(k.angle) > 1.4;
  if (low) return false; if (k.y < FLOOR + 0.1 && Math.abs(k.angle) < 1) return true; // near the roofs: first of all, up
  const lead = k.spin * 0.07; return Math.abs(near(off - lead)) < slop + (k.pull > 0.5 ? 0.12 : 0);
}
/** The string as it hangs: hand, middle and kite of one curve. Slack string sags more. What is drawn is what can be cut. */
export function hang(k) { const x = k.home[0], y = k.home[1] + (k.lift ?? 0), d = Math.hypot(k.x - x, k.y - y); return [[x, y], [(x + k.x) / 2, (y + k.y) / 2 - d * (0.02 + 0.06 * (1 - (k.pull ?? 1)))], [k.x, k.y]]; }
const on = ([a, b, c], t) => { const s = 1 - t; return [s * s * a[0] + 2 * s * t * b[0] + t * t * c[0], s * s * a[1] + 2 * s * t * b[1] + t * t * c[1]]; }, BITS = 10;
function meet([x1, y1], [x2, y2], [x3, y3], [x4, y4]) { const dx = x2 - x1, dy = y2 - y1, ex = x4 - x3, ey = y4 - y3, d = dx * ey - dy * ex; if (Math.abs(d) < 1e-12) return null; const t = ((x3 - x1) * ey - (y3 - y1) * ex) / d, s = ((x3 - x1) * dy - (y3 - y1) * dx) / d; return t >= 0 && t <= 1 && s >= 0 && s <= 1 ? [x1 + t * dx, y1 + t * dy] : null; }
/** Where two strings cross, or nothing. Of two crossings, the one nearer the kites. */
export function cross(a, b) {
  if (Math.max(a.home[0], a.x) < Math.min(b.home[0], b.x) || Math.max(b.home[0], b.x) < Math.min(a.home[0], a.x)) return null; const A = hang(a), B = hang(b), P = [], Q = []; for (let i = 0; i <= BITS; i++) { P.push(on(A, i / BITS)); Q.push(on(B, i / BITS)); }
  for (let i = BITS; i > 0; i--) for (let j = BITS; j > 0; j--) { const at = meet(P[i - 1], P[i], Q[j - 1], Q[j]); if (at) return at; } return null;
}
/** While two lines rub, each is worn by how fast the other one runs. */
export const wear = (other, dt) => (0.06 + 0.95 * other.v / FAST) * dt;

export class Sky {
  constructor(wide, seed = 1, rivals = 5, top = ROOF) { this.r = random(seed); this.fit(wide, top); this.me = this.mine(); this.rivals = []; this.gone = []; this.wins = 0; this.losses = 0; this.rubs = []; this.wait = 0; this.t = 0; for (let i = 0; i < rivals; i++) this.add(i, rivals); }
  /** The window can change size in the middle of a fight. */
  fit(wide, top = this.top) { const old = this.half; this.wide = wide; this.half = Math.max(0.06, wide / 2 - 0.05); this.top = top; if (old) for (const k of this.rivals) { const f = this.half / old; k.home[0] *= f; k.x *= f; k.aim = null; } }
  mine() { const k = new Kite([0, 0.13], 0, 0.42, 0); k.lift = 0.033; return k; }
  add(i, n) { const r = this.r, side = (i + 0.5) / n * 2 - 1, mine = Math.min(0.17, this.half * 0.7), k = new Kite([(side < 0 ? -1 : 1) * (mine + (this.half * 0.96 - mine) * Math.abs(side)), 0.13 + r() * 0.03], side * this.half * 0.9, 0.4 + r() * (this.top - 0.53), r() * 6 - 3); k.kind = i; k.aim = null; k.nerve = r() * 0.2; this.rivals.push(k); }
  think(k, dt) { k.next = (k.next ?? 0) - dt; if (!k.aim || k.next < 0 || Math.hypot(k.aim[0] - k.x, k.aim[1] - k.y) < 0.06) { k.next = 2 + this.r() * 3; k.aim = this.r() < 0.3 ? [Math.max(-this.half, Math.min(this.half, this.me.x + this.r() * 0.3 - 0.15)), Math.min(this.top - 0.03, this.me.y + 0.1)] : [(this.r() * 2 - 1) * this.half * 0.92, 0.36 + this.r() * (this.top - 0.41)]; k.brave = this.r() < k.nerve; } if (k.rubbing && k.brave && k.y > FLOOR + 0.16) return true; return steer(k, ...k.aim, 0.26); }
  /** Returns what happened: cut, lost, crash. */
  step(hold, dt) {
    const news = []; this.t += dt; if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) this.me = this.mine(); } const me = this.wait > 0 ? null : this.me;
    if (me && me.step(hold, dt, this.half, this.top)) news.push({ what: 'crash' }); for (const k of this.rivals) k.step(this.think(k, dt), dt, this.half, this.top);
    this.rubs = []; for (const k of this.rivals) k.rubbing = false;
    if (me) for (const k of this.rivals) { const at = cross(me, k); if (!at) continue; k.rubbing = true; this.rubs.push({ at, k }); k.line -= wear(me, dt); me.line -= wear(k, dt); }
    const heal = (k) => (k.line = Math.min(1, k.line + 0.07 * dt)); if (me && !this.rubs.length) heal(me); for (const k of this.rivals) if (!k.rubbing) heal(k);
    for (const k of this.rivals.filter((q) => q.line <= 0)) { this.wins++; this.lose(k); news.push({ what: 'cut', k }); } this.rivals = this.rivals.filter((q) => q.line > 0); if (me && !this.rivals.length) me.line = Math.max(me.line, 0.01); // both cut at once: the last one counts as yours
    if (me && me.line <= 0) { this.losses++; this.lose(me); this.wait = 1.8; news.push({ what: 'lost' }); }
    for (const g of this.gone) { g.cut += dt; g.x += (0.1 + 0.05 * Math.sin(g.cut * 3)) * dt * g.drift; g.y -= (0.045 + 0.03 * Math.sin(g.cut * 4)) * dt; g.angle += Math.sin(g.cut * 3.1) * 2.4 * dt; } this.gone = this.gone.filter((g) => g.cut < 3); return news;
  }
  lose(k) { k.drift = 1; k.cut = 0.001; this.gone.push(k); }
}
/** What a steady player does: fly at the nearest rival, and pull when the strings cross. The demo and the tests use it. */
export function fight(sky) { const me = sky.me; if (sky.wait > 0) return false; if (sky.rubs.length) return me.y > FLOOR + 0.16 || Math.abs(me.angle) < 1.4; const far = (k) => Math.hypot(k.x - me.x, k.y - me.y), k = [...sky.rivals].sort((a, b) => far(a) - far(b))[0]; return k ? steer(me, k.x, Math.min(sky.top - 0.03, k.y + 0.08)) : steer(me, 0, 0.7); }
