// The linocut lark as SVG paths in unit space. Same points as LarkPainter in Shared/LarkMark.swift.
type P = [number, number];
const d = (pts: P[]) => "M" + pts.map(([x, y]) => `${x.toFixed(3)} ${y.toFixed(3)}`).join("L") + "Z";

function wing(side: number, a: number) {
  const s: P = [side * 0.07, -0.14];
  const u: P = [side * Math.cos(a), -Math.sin(a)];
  const v: P = [side * Math.sin(a), Math.cos(a)];
  const at = (t: number, k: number): P => [s[0] + t * u[0] + k * v[0], s[1] + t * u[1] + k * v[1]];
  const pts: P[] = [0, 0.25, 0.5, 0.75, 1].map((t) => at(t, -0.1 * Math.sin(Math.PI * t)));
  const n = 6;
  for (let i = n; i >= 1; i--) {
    const t = i / n, k = 0.42 * Math.pow(1 - t, 0.45) + 0.05;
    pts.push(at(t - 0.02, k), at(t - 0.6 / n, k * 0.66));
  }
  pts.push([side * 0.05, 0.2]);
  const cuts = [0.35, 0.55, 0.75].map((t) => {
    const a0 = at(t, 0.02), a1 = at(t - 0.06, 0.2 * (1 - t) + 0.08);
    return `M${a0[0].toFixed(3)} ${a0[1].toFixed(3)}L${a1[0].toFixed(3)} ${a1[1].toFixed(3)}`;
  });
  return { d: d(pts), cuts };
}

const BODY: P[] = [[0, -0.4], [0.09, -0.34], [0.22, -0.31], [0.09, -0.26], [0.11, -0.05], [0.07, 0.24], [0.17, 0.62], [0.05, 0.52],
  [0, 0.64], [-0.05, 0.52], [-0.17, 0.62], [-0.07, 0.24], [-0.11, -0.05], [-0.1, -0.32]];

/** `lift` is the wing angle in degrees; 36 is the perched pose. */
export function lark(lift = 36) {
  const a = (lift * Math.PI) / 180;
  const l = wing(-1, a), r = wing(1, a);
  return { shapes: [l.d, r.d, d(BODY)], cuts: [...l.cuts, ...r.cuts].join("") };
}
