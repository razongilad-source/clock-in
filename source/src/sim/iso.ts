import { shade } from './look';

// A small isometric renderer on a 2D canvas. World units: the room is 8 x 8, walls 4.2 high.
// x runs down-right on screen, y down-left, z up. Faces that look toward +x, +y and +z are the visible ones.
export type Ctx = CanvasRenderingContext2D;
export type Hit = { id: string; x0: number; y0: number; x1: number; y1: number };
export type V = { c: Ctx; u: number; ox: number; oy: number; t: number; hits: Hit[]; line: string; lw: number };
export type P3 = [number, number, number];
export const K = 0.8660254;
export const RX = 8, RY = 8, WH = 4.2, WT = 0.24;

export function P(v: V, x: number, y: number, z = 0): [number, number] {
  return [v.ox + (x - y) * K * v.u, v.oy + (x + y) * 0.5 * v.u - z * v.u];
}
// The floor point under a screen point.
export function toFloor(v: V, sx: number, sy: number): [number, number] {
  const a = (sx - v.ox) / (K * v.u), b = (sy - v.oy) / (0.5 * v.u);
  return [(a + b) / 2, (b - a) / 2];
}

export function poly(v: V, pts: P3[], fill: string | CanvasGradient | null, stroke = true, lw = v.lw) {
  const c = v.c;
  c.beginPath();
  pts.forEach((p, i) => { const [x, y] = P(v, p[0], p[1], p[2]); if (i) c.lineTo(x, y); else c.moveTo(x, y); });
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = v.line; c.stroke(); }
}

export function hitBox(v: V, id: string, x: number, y: number, z: number, w: number, d: number, h: number) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [a, b, e] of [[x, y, z], [x + w, y, z], [x, y + d, z], [x + w, y + d, z], [x, y, z + h], [x + w, y, z + h], [x, y + d, z + h], [x + w, y + d, z + h]]) {
    const [sx, sy] = P(v, a, b, e); x0 = Math.min(x0, sx); y0 = Math.min(y0, sy); x1 = Math.max(x1, sx); y1 = Math.max(y1, sy);
  }
  v.hits.push({ id, x0, y0, x1, y1 });
}

export type BoxOpt = { top?: string; left?: string; right?: string; stroke?: boolean; hit?: string; lw?: number };
// A box: the +y face shows on the left, the +x face on the right, then the top.
export function box(v: V, x: number, y: number, z: number, w: number, d: number, h: number, col: string, o: BoxOpt = {}) {
  const s = o.stroke !== false, lw = o.lw ?? v.lw;
  poly(v, [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], o.left ?? col, s, lw);
  poly(v, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], o.right ?? shade(col, -0.16), s, lw);
  poly(v, [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], o.top ?? shade(col, 0.14), s, lw);
  if (o.hit) hitBox(v, o.hit, x, y, z, w, d, h);
}

// An upright cylinder.
export function cyl(v: V, cx: number, cy: number, z: number, r: number, h: number, col: string, top?: string, hit?: string) {
  const c = v.c;
  const [bx, by] = P(v, cx, cy, z), [tx, ty] = P(v, cx, cy, z + h);
  const rx = r * v.u * 1.2247, ry = r * v.u * 0.7071;
  c.beginPath(); c.ellipse(bx, by, rx, ry, 0, 0, Math.PI); c.lineTo(tx - rx, ty); c.ellipse(tx, ty, rx, ry, 0, Math.PI, 0, true); c.closePath();
  c.fillStyle = col; c.fill(); c.lineWidth = v.lw; c.strokeStyle = v.line; c.stroke();
  c.beginPath(); c.ellipse(tx, ty, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = top ?? shade(col, 0.16); c.fill(); c.stroke();
  if (hit) v.hits.push({ id: hit, x0: bx - rx, y0: ty - ry, x1: bx + rx, y1: by + ry });
}

// A flat ellipse on the floor, for shadows and rugs.
export function floorEllipse(v: V, cx: number, cy: number, z: number, r: number, col: string) {
  const [x, y] = P(v, cx, cy, z);
  v.c.beginPath(); v.c.ellipse(x, y, r * v.u * 1.2247, r * v.u * 0.7071, 0, 0, Math.PI * 2); v.c.fillStyle = col; v.c.fill();
}

// Draw in the plane y = yc (the right-hand wall and anything facing the viewer's left).
// Inside fn, 100 units = 1 world unit; x runs along +x from x0 and y runs down from ztop.
export function onPlaneY(v: V, yc: number, x0: number, ztop: number, fn: (c: Ctx) => void) {
  const c = v.c, f = 0.01, [ox, oy] = P(v, x0, yc, ztop);
  c.save(); c.transform(K * v.u * f, 0.5 * v.u * f, 0, v.u * f, ox, oy); fn(c); c.restore();
}
// Draw in the plane x = xc (the left-hand wall). x runs from y0 toward smaller y, so text reads left to right.
export function onPlaneX(v: V, xc: number, y0: number, ztop: number, fn: (c: Ctx) => void) {
  const c = v.c, f = 0.01, [ox, oy] = P(v, xc, y0, ztop);
  c.save(); c.transform(K * v.u * f, -0.5 * v.u * f, 0, v.u * f, ox, oy); fn(c); c.restore();
}
// Draw flat on a horizontal plane at height z (a rug, a mat, a tabletop). x along +x, y along +y.
export function onPlaneZ(v: V, z: number, x0: number, y0: number, fn: (c: Ctx) => void) {
  const c = v.c, f = 0.01, [ox, oy] = P(v, x0, y0, z);
  c.save(); c.transform(K * v.u * f, 0.5 * v.u * f, -K * v.u * f, 0.5 * v.u * f, ox, oy); fn(c); c.restore();
}

export function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const k = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + k, y); c.lineTo(x + w - k, y); c.quadraticCurveTo(x + w, y, x + w, y + k);
  c.lineTo(x + w, y + h - k); c.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
  c.lineTo(x + k, y + h); c.quadraticCurveTo(x, y + h, x, y + h - k);
  c.lineTo(x, y + k); c.quadraticCurveTo(x, y, x + k, y); c.closePath();
}

// An extruded side profile (x, z pairs), between y0 and y1. Draws the visible strips, then the y1 cap.
// strip(i) may return a color for strip i, or null to skip it; cap is the side color.
export function extrude(v: V, prof: [number, number][], x0: number, y0: number, y1: number, z0: number,
  strip: (i: number, nz: number) => string | null, cap: string | null) {
  const n = prof.length;
  let cx = 0, cz = 0; for (const [a, b] of prof) { cx += a / n; cz += b / n; }
  for (let i = 0; i < n; i++) {
    const [ax, az] = prof[i], [bx, bz] = prof[(i + 1) % n];
    let nx = bz - az, nz = -(bx - ax);
    const mx = (ax + bx) / 2 - cx, mz = (az + bz) / 2 - cz;
    if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
    if (nx + nz <= 0.0001) continue;
    const len = Math.hypot(nx, nz) || 1;
    const col = strip(i, nz / len);
    if (!col) continue;
    poly(v, [[x0 + ax, y0, z0 + az], [x0 + bx, y0, z0 + bz], [x0 + bx, y1, z0 + bz], [x0 + ax, y1, z0 + az]], col);
  }
  if (cap) poly(v, prof.map(([a, b]) => [x0 + a, y1, z0 + b] as P3), cap);
}
// A point along strip i of a profile: u from 0 to 1 along the edge.
export function onStrip(prof: [number, number][], i: number, u: number): [number, number] {
  const [ax, az] = prof[i], [bx, bz] = prof[(i + 1) % prof.length];
  return [ax + (bx - ax) * u, az + (bz - az) * u];
}
