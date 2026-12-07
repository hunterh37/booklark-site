// Canvas port of Booklark/Onboarding/LinocutScene.swift (LinocutPainter). Same shapes, seeds and timing.
type P = { x: number; y: number };

export const TOTAL = 6.4;
export const LANDING = 4.8;

const BOOK_W = 96;
const FOCUS_Y = -60;
const BIRD_SCALE = 46;
const BIRD_RISE = 0.31;

const M64 = (1n << 64n) - 1n;
class Rng {
  private s: bigint;
  constructor(seed: number | bigint) {
    this.s = (BigInt(seed) * 0x9e3779b97f4a7c15n + 0xd1b54a32d192ed03n) & M64;
  }
  next(): number {
    this.s = (this.s + 0x9e3779b97f4a7c15n) & M64;
    let z = this.s;
    z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & M64;
    z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & M64;
    z = z ^ (z >> 31n);
    return Number(z >> 11n) / 2 ** 53;
  }
  uni(a: number, b: number) { return a + (b - a) * this.next(); }
}

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (v: number) => { const u = clamp(v); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const ramp = (t: number, a: number, b: number) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const descent = (t: number) => (t < 1.3 ? 0.05 * (t / 1.3) : 0.05 + 0.95 * ease((t - 1.3) / 3.0));

function rough(pts: P[], amp: number, rng: Rng, sub = 2, close = true): P[] {
  const out: P[] = [];
  const n = pts.length;
  const last = close ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    for (let s = 0; s < sub; s++) {
      const u = s / sub;
      const j = s === 0 ? amp * 0.4 : amp;
      const dx = rng.uni(-j, j), dy = rng.uni(-j, j);
      out.push({ x: a.x + (b.x - a.x) * u + dx, y: a.y + (b.y - a.y) * u + dy });
    }
  }
  if (!close && n) out.push(pts[n - 1]);
  return out;
}

function path(pts: P[], close = true) {
  const p = new Path2D();
  pts.forEach((q, i) => (i ? p.lineTo(q.x, q.y) : p.moveTo(q.x, q.y)));
  if (close) p.closePath();
  return p;
}
const seg = (a: P, b: P) => path([a, b], false);

function stroke(c: CanvasRenderingContext2D, p: Path2D, color: string, w: number) {
  c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(p);
}
function fill(c: CanvasRenderingContext2D, p: Path2D, color: string) { c.fillStyle = color; c.fill(p); }

const W = "#fff", B = "#000";

function bands(p: number, w: number, h: number) {
  const out = new Path2D();
  const bh = 14;
  const r = new Rng(90);
  for (let y = 0; y < h; y += bh) {
    const vis = clamp(1 - p * 1.3 + r.next() * 0.3);
    if (vis > 0.02) out.rect(0, y, w, bh * vis);
  }
  return out;
}

function spline(keys: P[], u: number): P {
  const n = keys.length;
  const v = clamp(u, 0, n - 1);
  const i = Math.min(n - 2, Math.floor(v));
  const f = v - i;
  const p0 = keys[Math.max(0, i - 1)], p1 = keys[i], p2 = keys[i + 1], p3 = keys[Math.min(n - 1, i + 2)];
  const cr = (a: number, b: number, c: number, d: number) => {
    const f2 = f * f, f3 = f2 * f;
    return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f2 + (3 * b - a - 3 * c + d) * f3);
  };
  return { x: cr(p0.x, p1.x, p2.x, p3.x), y: cr(p0.y, p1.y, p2.y, p3.y) };
}

function tree(c: CanvasRenderingContext2D, x: number, base: number, h: number, w: number, tiers: number, depth: number, z: number, rng: Rng) {
  const pts: P[] = [{ x, y: base - h }];
  const n = tiers;
  for (let i = 1; i <= tiers; i++) {
    const u = i / n, y = base - h + h * 0.86 * u;
    pts.push({ x: x + w * 0.5 * u, y });
    pts.push({ x: x + w * 0.5 * u * 0.55, y: y - (h * 0.5) / n });
  }
  pts.push({ x: x + w * 0.06, y: base - h * 0.14 }, { x: x + w * 0.06, y: base }, { x: x - w * 0.06, y: base }, { x: x - w * 0.06, y: base - h * 0.14 });
  for (let i = tiers; i >= 1; i--) {
    const u = i / n, y = base - h + h * 0.86 * u;
    pts.push({ x: x - w * 0.5 * u * 0.55, y: y - (h * 0.5) / n });
    pts.push({ x: x - w * 0.5 * u, y });
  }
  const shape = path(rough(pts, Math.max(0.7, 1.1 * z), rng));
  if (depth === 0) {
    fill(c, shape, W);
    for (let i = 1; i <= tiers; i++) {
      const u = i / n, y = base - h + h * 0.86 * u - 4 * z;
      stroke(c, seg({ x: x - w * 0.14 * u, y }, { x: x + w * 0.3 * u, y: y - 5 * z }), B, 1.5 * z);
    }
  } else if (depth === 1) {
    fill(c, shape, B);
    stroke(c, shape, W, 1.9 * z);
    for (let i = 1; i <= tiers; i++) {
      const u = i / n, y = base - h + h * 0.86 * u - 4 * z;
      stroke(c, seg({ x: x - w * 0.1 * u, y }, { x: x + w * 0.2 * u, y: y - 4 * z }), W, 1.1 * z);
    }
  } else {
    fill(c, shape, B);
    stroke(c, shape, W, 0.9 * z);
  }
}

function book(c: CanvasRenderingContext2D, foot: P, w: number, rng: Rng) {
  const { x, y } = foot;
  const h = w * 0.36;
  const pages: Path2D[] = [];
  for (const side of [-1, 1]) {
    const pts = [{ x, y }, { x, y: y - h },
      { x: x + side * w * 0.25, y: y - h - w * 0.06 }, { x: x + side * w * 0.5, y: y - h + w * 0.01 },
      { x: x + side * w * 0.5, y: y + w * 0.01 }, { x: x + side * w * 0.25, y: y - w * 0.04 }];
    pages.push(path(rough(pts, Math.max(0.6, w * 0.007), rng)));
  }
  for (const p of pages) stroke(c, p, W, Math.max(3, w * 0.045));
  for (const p of pages) fill(c, p, W);
  for (const p of pages) stroke(c, p, B, Math.max(0.8, w * 0.011));
  for (const side of [-1, 1]) {
    for (let f = 1; f <= 2; f++) {
      stroke(c, seg({ x: x + side * w * 0.05, y: y + f * w * 0.028 + 1 }, { x: x + side * w * 0.5, y: y + f * w * 0.03 + w * 0.012 }), W, Math.max(1, w * 0.008));
    }
  }
  stroke(c, seg({ x, y: y - h + w * 0.01 }, { x, y: y + 2 }), B, Math.max(1.2, w * 0.014));
}

function wing(side: number, a: number) {
  const s = { x: side * 0.07, y: -0.14 };
  const u = { x: side * Math.cos(a), y: -Math.sin(a) };
  const v = { x: side * Math.sin(a), y: Math.cos(a) };
  const at = (t: number, d: number): P => ({ x: s.x + t * u.x + d * v.x, y: s.y + t * u.y + d * v.y });
  const pts: P[] = [];
  for (const t of [0, 0.25, 0.5, 0.75, 1]) pts.push(at(t, -0.1 * Math.sin(Math.PI * t)));
  const n = 6;
  for (let i = n; i >= 1; i--) {
    const t = i / n;
    const d = 0.42 * Math.pow(1 - t, 0.45) + 0.05;
    pts.push(at(t - 0.02, d));
    pts.push(at(t - 0.6 / n, d * 0.66));
  }
  pts.push({ x: side * 0.05, y: 0.2 });
  return { pts, at };
}

function bird(c: CanvasRenderingContext2D, at: P, s: number, lift: number, tilt: number, inked: boolean, rng: Rng) {
  const cs = Math.cos(tilt), sn = Math.sin(tilt);
  const m = (q: P): P => ({ x: at.x + s * (q.x * cs - q.y * sn), y: at.y + s * (q.x * sn + q.y * cs) });
  const body: P[] = [[0, -0.4], [0.09, -0.34], [0.22, -0.31], [0.09, -0.26], [0.11, -0.05], [0.07, 0.24], [0.17, 0.62], [0.05, 0.52],
    [0, 0.64], [-0.05, 0.52], [-0.17, 0.62], [-0.07, 0.24], [-0.11, -0.05], [-0.1, -0.32]].map(([x, y]) => ({ x, y }));
  const left = wing(-1, lift), right = wing(1, lift);
  const shapes = [rough(left.pts, 0.012, rng), rough(right.pts, 0.012, rng), rough(body, 0.01, rng)].map((p) => path(p.map(m)));
  if (inked) for (const p of shapes) stroke(c, p, W, Math.max(2, s * 0.05));
  for (const p of shapes) fill(c, p, inked ? B : W);
  for (const wg of [left, right]) {
    for (const t of [0.35, 0.55, 0.75]) {
      stroke(c, seg(m(wg.at(t, 0.02)), m(wg.at(t - 0.06, 0.2 * (1 - t) + 0.08))), inked ? W : B, Math.max(0.8, s * 0.012));
    }
  }
}

/** One frame. `slot` is the hero frame for book and bird once the camera closes in. */
export function draw(c: CanvasRenderingContext2D, w: number, h: number, t: number, level: number, slot: { x: number; y: number; w: number; h: number }, boil: number) {
  c.fillStyle = B;
  c.fillRect(0, 0, w, h);
  if (w <= 20 || h <= 20) return;
  const T = t;
  const k = h / 852;
  const seed = BigInt(Math.max(0, boil));

  const zHero = (Math.min(slot.w, slot.h) * 0.94) / BOOK_W;
  const heroFoot = { x: slot.x + slot.w / 2, y: slot.y + slot.h / 2 + 70 * (slot.w / 230) };
  const clearFoot = { x: w / 2, y: h * 0.66 };

  const p = ease((T - 5.1) / 1.2);
  const drop = 760 * k * (1 - descent(T));
  const footX = lerp(clearFoot.x, heroFoot.x, p);
  const footY = lerp(clearFoot.y, heroFoot.y, p);
  const z = lerp(k, zHero, p);

  if (p < 1) {
    c.save();
    if (p > 0) c.clip(bands(p, w, h));
    const spread = 1 + 0.6 * p;

    const sky = new Rng(11);
    for (let i = 0; i < 16; i++) {
      const wx = (sky.uni(-0.6, 0.6) * w) / k;
      const wy = sky.uni(-1250, -640);
      const len = sky.uni(10, 34) * z;
      const x = footX + wx * z;
      const y = footY + drop * 0.5 + (wy - FOCUS_Y) * z;
      if (y > -10 && y < h + 10) stroke(c, seg({ x, y }, { x: x + len, y: y - len * 0.08 }), W, 1.3 * z);
    }

    const half = w / 2 / k + 60;
    for (const depth of [2, 1, 0]) {
      const gap = [150, 128, 100][depth], pitch = [84, 48, 34][depth];
      const hMin = [640, 470, 360][depth], hMax = [760, 560, 440][depth];
      const width = [130, 90, 60][depth], par = [1.0, 0.8, 0.62][depth], baseWorld = [6, -12, -24][depth];
      const baseY = footY + drop * par + (baseWorld - FOCUS_Y) * z;
      for (const side of [-1, 1]) {
        const place = new Rng(100 + depth * 10 + (side > 0 ? 1 : 0));
        let i = 0;
        for (;;) {
          const wx = gap + pitch * (i + place.uni(0.15, 0.85));
          const th = place.uni(hMin, hMax);
          i += 1;
          if (wx - width / 2 > half) break;
          const x = footX + side * wx * z * spread;
          const ws = width * z, hs = th * z;
          if (x + ws < 0 || x - ws > w || baseY - hs > h + 4 || baseY < -4) continue;
          const cut = new Rng((BigInt(1000 + depth * 100) + BigInt(i) * 7n + (side > 0 ? 3n : 0n) + seed * 131n) & M64);
          tree(c, x, baseY, hs, ws, Math.max(5, Math.floor(th / 40)), depth, z, cut);
        }
      }
    }

    const gy = footY + drop + (0 - FOCUS_Y) * z;
    if (gy < h + 80 * z) {
      const gr = new Rng(40n + seed * 17n);
      const pts: P[] = [];
      for (let gx = -8; gx < w + 16; gx += 12 * z) pts.push({ x: gx, y: gy + gr.uni(-1.6, 1.6) * z });
      stroke(c, path(pts, false), W, 2.4 * z);
      const hatch = new Rng(41);
      for (let i = 0; i < 26; i++) {
        const hx = hatch.uni(0, w), hy = gy + hatch.uni(8, 74) * z, hl = hatch.uni(10, 30) * z;
        stroke(c, seg({ x: hx, y: hy }, { x: hx + hl, y: hy + hatch.uni(-1, 1) }), W, 1.2 * z);
      }
      const st = new Rng(50n + seed * 19n);
      const seatTop = footY + drop + 1.5 * z;
      const seat = [{ x: footX - 35 * z, y: seatTop }, { x: footX + 35 * z, y: seatTop },
        { x: footX + 35 * z, y: seatTop + 7 * z }, { x: footX - 35 * z, y: seatTop + 7 * z }];
      for (const [a, b] of [[-25, -33], [25, 33], [0, 0]]) {
        stroke(c, seg({ x: footX + a * z, y: seatTop + 6 * z }, { x: footX + b * z, y: gy }), W, 3.4 * z);
      }
      fill(c, path(rough(seat, 0.7 * z, st)), W);
    }
    c.restore();
  }

  const foot = { x: footX, y: footY + drop };
  if (foot.y - 60 * z < h) book(c, foot, BOOK_W * z, new Rng(60n + seed * 23n));

  const perch = { x: footX, y: footY + drop - BIRD_RISE * BOOK_W * z };
  let at = perch, scale = BIRD_SCALE * z, tilt = 0;
  if (T < LANDING) {
    const end = { x: w / 2, y: clearFoot.y - BIRD_RISE * BOOK_W * k };
    const keys = [{ x: w / 2 + 120 * k, y: -0.07 * h }, { x: w / 2 - 40 * k, y: 0.25 * h },
      { x: w / 2 + 42 * k, y: 0.39 * h }, { x: w / 2 - 12 * k, y: 0.46 * h }, end];
    at = spline(keys, T / 1.2);
    const ahead = spline(keys, Math.min(4, (T + 0.06) / 1.2));
    const behind = spline(keys, Math.max(0, (T - 0.06) / 1.2));
    tilt = clamp((ahead.x - behind.x) / 0.12 / (520 * k), -0.32, 0.32) * (1 - ramp(T, 4.0, 4.8));
    scale = lerp(30, BIRD_SCALE, ramp(T, 0, LANDING)) * k;
  }
  let lift: number;
  if (T >= 5.0) {
    lift = 36 + 9 * level + 1.2 * Math.sin(T * 1.4);
  } else {
    const amp = lerp(lerp(lerp(40, 6, ramp(T, 1.4, 1.9)), 28, ramp(T, 3.3, 3.7)), 0, ramp(T, 4.5, 5.0));
    const base = lerp(lerp(lerp(14, 8, ramp(T, 1.4, 1.9)), 28, ramp(T, 3.3, 3.7)), 36, ramp(T, 4.5, 5.0));
    lift = base + amp * Math.sin(2 * Math.PI * 2.6 * T);
  }
  lift = clamp(lift, -40, 68);
  bird(c, at, scale, (lift * Math.PI) / 180, tilt, T >= 4.4, new Rng(70n + seed * 29n));
}
