/** A kite on one line. The sky is 1 high; x runs from -wide/2 to wide/2. Angle 0 points up, and grows clockwise. */
export const random = (seed) => () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const FAST = 0.52, SPIN = 3.4, FLOOR = 0.17, ROOF = 0.93, TAU = Math.PI * 2;
const near = (a) => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
export class Kite {
  constructor(home, x, y, angle = 0) { this.home = home; this.x = x; this.y = y; this.angle = angle; this.pull = 0; this.spin = 0; this.v = 0; this.line = 1; this.cut = 0; this.stun = 0; }
  /** One step of dt seconds. `hold` is the only control there is. */
  step(hold, dt, half) {
    if (this.stun > 0) { this.stun -= dt; hold = false; }
    this.pull += ((hold ? 1 : 0) - this.pull) * (1 - Math.exp(-dt / (hold ? 0.06 : 0.1)));
    // tight: the paper bends back, and the kite keeps its line. slack: it goes flat and turns.
    const p = this.pull, turn = this.stun > 0 ? 0 : SPIN * (1 - p) ** 2; this.spin += (turn - this.spin) * (1 - Math.exp(-dt * (4 + 14 * p))); this.angle = near(this.angle + this.spin * dt);
    this.v += (FAST * p - this.v) * (1 - Math.exp(-dt * 9)); this.x += Math.sin(this.angle) * this.v * dt; this.y += (Math.cos(this.angle) * this.v - 0.075 * (1 - p)) * dt;
    this.x = Math.max(-half, Math.min(half, this.x)); this.y = Math.min(ROOF, this.y); let hit = false;
    if (this.y < FLOOR) { this.y = FLOOR; if (Math.abs(this.angle) > 1.3 && this.v > 0.2) { this.stun = 0.7; hit = true; } this.angle = near(this.angle * 0.9); if (this.stun > 0 || p < 0.5) { this.angle *= Math.exp(-dt * 8); this.y += 0.1 * dt; } }
    return hit;
  }
}
/** Hold or let go, to get from here to there. The rivals use this, and so does the demo. */
export function steer(k, tx, ty, slop = 0.2) {
  const want = Math.atan2(tx - k.x, ty - k.y), off = near(want - k.angle), low = k.y < FLOOR + 0.14 && Math.abs(k.angle) > 1.4;
  if (low) return false; if (k.y < FLOOR + 0.1 && Math.abs(k.angle) < 1) return true; // near the roofs: first of all, up
  const lead = k.spin * 0.07; return Math.abs(near(off - lead)) < slop + (k.pull > 0.5 ? 0.12 : 0);
}
/** Where two straight lines cross, or nothing. */
export function cross(a, b) {
  const [x1, y1] = a.home, [x3, y3] = b.home, dx = a.x - x1, dy = a.y - y1, ex = b.x - x3, ey = b.y - y3, d = dx * ey - dy * ex; if (Math.abs(d) < 1e-9) return null;
  const t = ((x3 - x1) * ey - (y3 - y1) * ex) / d, s = ((x3 - x1) * dy - (y3 - y1) * dx) / d; return t > 0.02 && t < 1 && s > 0.02 && s < 1 ? [x1 + t * dx, y1 + t * dy] : null;
}
/** While two lines rub, each is worn by how fast the other one runs. */
export const wear = (other, dt) => (0.06 + 0.95 * other.v / FAST) * dt;

export class Sky {
  constructor(wide, seed = 1, rivals = 5) { this.r = random(seed); this.wide = wide; this.half = wide / 2 - 0.05; this.me = this.mine(); this.rivals = []; this.gone = []; this.wins = 0; this.losses = 0; this.rubs = []; this.wait = 0; this.t = 0; for (let i = 0; i < rivals; i++) this.add(i, rivals); }
  mine() { return new Kite([0, 0.13], 0, 0.42, 0); }
  add(i, n) { const r = this.r, side = (i + 0.5) / n * 2 - 1, k = new Kite([side * this.half * 0.96 + (Math.abs(side) < 0.12 ? 0.16 : 0), 0.13 + r() * 0.03], side * this.half * 0.9, 0.4 + r() * 0.4, r() * 6 - 3); k.kind = i; k.aim = null; k.nerve = r() * 0.2; this.rivals.push(k); }
  think(k, dt) { k.next = (k.next ?? 0) - dt; if (!k.aim || k.next < 0 || Math.hypot(k.aim[0] - k.x, k.aim[1] - k.y) < 0.06) { k.next = 2 + this.r() * 3; k.aim = this.r() < 0.3 ? [Math.max(-this.half, Math.min(this.half, this.me.x + this.r() * 0.3 - 0.15)), Math.min(0.9, this.me.y + 0.1)] : [(this.r() * 2 - 1) * this.half * 0.92, 0.36 + this.r() * 0.52]; k.brave = this.r() < k.nerve; } if (k.rubbing && k.brave && k.y > FLOOR + 0.16) return true; return steer(k, ...k.aim, 0.26); }
  /** Returns what happened: cut, lost, crash. */
  step(hold, dt) {
    const news = []; this.t += dt; if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) this.me = this.mine(); } const me = this.wait > 0 ? null : this.me;
    if (me && me.step(hold, dt, this.half)) news.push({ what: 'crash' }); for (const k of this.rivals) k.step(this.think(k, dt), dt, this.half);
    this.rubs = []; for (const k of this.rivals) k.rubbing = false;
    if (me) for (const k of this.rivals) { const at = cross(me, k); if (!at) continue; k.rubbing = true; this.rubs.push({ at, k }); k.line -= wear(me, dt); me.line -= wear(k, dt); }
    const heal = (k) => (k.line = Math.min(1, k.line + 0.07 * dt)); if (me && !this.rubs.length) heal(me); for (const k of this.rivals) if (!k.rubbing) heal(k);
    for (const k of this.rivals.filter((q) => q.line <= 0)) { this.wins++; this.lose(k); news.push({ what: 'cut', k }); } this.rivals = this.rivals.filter((q) => q.line > 0);
    if (me && me.line <= 0) { this.losses++; this.lose(me); this.wait = 1.8; news.push({ what: 'lost' }); }
    for (const g of this.gone) { g.cut += dt; g.x += (0.1 + 0.05 * Math.sin(g.cut * 3)) * dt * g.drift; g.y -= (0.045 + 0.03 * Math.sin(g.cut * 4)) * dt; g.angle += Math.sin(g.cut * 3.1) * 2.4 * dt; } this.gone = this.gone.filter((g) => g.cut < 9); return news;
  }
  lose(k) { k.drift = 1; k.cut = 0.001; this.gone.push(k); }
}
