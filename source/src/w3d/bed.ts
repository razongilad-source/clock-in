// The quilt: one cloth surface over the bed. Its top edge moves (made bed, turned back, pulled up to his chest),
// and while he lies in bed it drapes over his body: the body becomes a height field that is widened the way
// falling cloth spreads (a cone around every high point), so it covers him instead of floating above the bed.
// Cheap enough for the iPhone: ~1,600 vertices, rebuilt only while something moves.
import * as THREE from 'three';
import type { BedInfo } from './house';
import { BakedPlace, litOnBed } from './baked';

const NU = 84, NV = 64;
const HANG = 0.25; // how far it falls over the sides and the foot end
const R = 0.05; // radius of the rounded edge where it goes over the mattress
const TH = 0.042; // quilt height above the sheet (a thick duvet)
const CELL = 0.04;

export class Quilt {
  mesh: THREE.Mesh;
  private geo = new THREE.BufferGeometry();
  private pos: Float32Array;
  private col: Float32Array;
  top: number; // world z of the top edge now
  private topT: number;
  private roll = 0.03; // height of the turned-down sheet at the top edge
  private rollT = 0.03;
  private field: Float32Array | null = null; // drape height (world y) per cell over the bed
  private fnx: number;
  private fnz: number;
  private dirty = true;
  private quiltColor = new THREE.Color('#dfd8cb');
  private sheetColor = new THREE.Color('#ebe5da');

  constructor(private b: BedInfo, top: number, B: BakedPlace) {
    this.top = this.topT = top;
    const n = (NU + 1) * (NV + 1);
    this.pos = new Float32Array(n * 3);
    this.col = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2);
    const idx: number[] = [];
    for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) {
      const a = v * (NU + 1) + u, c = a + NU + 1;
      idx.push(a, c, a + 1, a + 1, c, c + 1);
    }
    this.geo.setIndex(idx);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    // washed cotton with a fine stripe and real creases; the sun from the window falls on it as it was baked
    const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide, map: B.tex.duvet, normalMap: B.tex.crumple, normalScale: new THREE.Vector2(0.48, 0.48), sheen: 0.3, sheenRoughness: 0.8, sheenColor: new THREE.Color('#fff4e2') });
    litOnBed(m, B);
    this.mesh = new THREE.Mesh(this.geo, m);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.fnx = Math.ceil((b.x1 - b.x0) / CELL) + 1;
    this.fnz = Math.ceil((b.z1 - b.z0) / CELL) + 1;
    this.rebuild();
  }

  /** where the top edge should go, and how big the folded-down sheet is */
  setTop(z: number, roll = 0.03) { this.topT = z; this.rollT = roll; }

  /** drape over a body (world points of its skin) or lie flat (null) */
  drape(points: ArrayLike<number> | null) {
    if (!points) { this.field = null; this.dirty = true; return; }
    const { x0, z0, top } = this.b, nx = this.fnx, nz = this.fnz;
    const raw = new Float32Array(nx * nz).fill(-1);
    for (let i = 0; i < points.length; i += 3) {
      const ix = Math.round((points[i] - x0) / CELL), iz = Math.round((points[i + 2] - z0) / CELL);
      if (ix < 0 || iz < 0 || ix >= nx || iz >= nz) continue;
      const k = iz * nx + ix;
      if (points[i + 1] > raw[k]) raw[k] = points[i + 1];
    }
    // cloth falls away from every high point at about 50 degrees: a cone dilation, then one soft blur
    const RC = 6, slope = 1.2 * CELL;
    const dil = new Float32Array(nx * nz).fill(top);
    for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) {
      let best = top;
      for (let dz = -RC; dz <= RC; dz++) {
        const zz = z + dz;
        if (zz < 0 || zz >= nz) continue;
        for (let dx = -RC; dx <= RC; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= nx) continue;
          const h = raw[zz * nx + xx];
          if (h < 0) continue;
          const v = h - Math.sqrt(dx * dx + dz * dz) * slope;
          if (v > best) best = v;
        }
      }
      dil[z * nx + x] = best;
    }
    const out = new Float32Array(nx * nz);
    for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) {
      let s = 0, c = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const zz = z + dz, xx = x + dx;
        if (zz < 0 || zz >= nz || xx < 0 || xx >= nx) continue;
        s += dil[zz * nx + xx]; c++;
      }
      out[z * nx + x] = s / c;
    }
    this.field = out;
    this.dirty = true;
  }

  /** the quilt's surface height at a world point over the bed */
  heightAt(x: number, z: number) { return this.height(x, z); }
  private height(x: number, z: number) {
    const { x0, z0, top } = this.b;
    let h = top + TH;
    if (this.field) {
      const fx = THREE.MathUtils.clamp((x - x0) / CELL, 0, this.fnx - 1.001), fz = THREE.MathUtils.clamp((z - z0) / CELL, 0, this.fnz - 1.001);
      const ix = Math.floor(fx), iz = Math.floor(fz), tx = fx - ix, tz = fz - iz, nx = this.fnx, F = this.field;
      const a = F[iz * nx + ix], b = F[iz * nx + ix + 1], c = F[(iz + 1) * nx + ix], d = F[(iz + 1) * nx + ix + 1];
      const f = (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
      h = Math.max(h, f + 0.028);
    }
    return h;
  }

  /** ease the edge toward its target; returns true while moving */
  update(dt: number) {
    const k = 1 - Math.exp(-dt * 5);
    const moving = Math.abs(this.topT - this.top) > 0.002 || Math.abs(this.rollT - this.roll) > 0.001;
    if (moving) { this.top += (this.topT - this.top) * k; this.roll += (this.rollT - this.roll) * k; this.dirty = true; }
    if (this.dirty) this.rebuild();
    return moving;
  }

  private rebuild() {
    this.dirty = false;
    const { x0, x1, z1 } = this.b, W = x1 - x0;
    const len = z1 - this.top + HANG, span = W + 2 * HANG;
    const over = (d: number) => {
      // a rounded edge: first a quarter circle of radius R, then straight down
      if (d <= 0) return [0, 0];
      const arc = (R * Math.PI) / 2;
      if (d < arc) { const a = d / R; return [R * Math.sin(a), R * (1 - Math.cos(a))]; }
      return [R, R + (d - arc)];
    };
    const uv = this.geo.attributes.uv as THREE.BufferAttribute;
    const ROLL = 0.17;
    for (let v = 0; v <= NV; v++) {
      // rows bunch up near the top edge so the folded sheet is smooth
      const t = v / NV, along = len * (t * t * 0.35 + t * 0.65);
      const a = this.top + along;
      for (let u = 0; u <= NU; u++) {
        const c = -HANG + (u / NU) * span;
        let x = x0 + c, z = a, down = 0;
        if (c < 0) { const [o, dn] = over(-c); x = x0 - o; down = dn; }
        else if (c > W) { const [o, dn] = over(c - W); x = x1 + o; down = dn; }
        if (a > z1) { const [o, dn] = over(a - z1); z = z1 + o; down = Math.max(down, dn); }
        let y = this.height(THREE.MathUtils.clamp(x, x0, x1), Math.min(z, z1)) - down;
        // the turned-down sheet: a soft roll along the top edge, its very edge tucked a little lower
        const r = along / ROLL;
        if (r < 1) y += this.roll * Math.sin(Math.PI * Math.min(1, r * 1.15)) - (v === 0 ? 0.012 : 0);
        // a real duvet is never flat: feathers gather in soft hills, long folds run off toward the corners, and where
        // it hangs the hem swings in and out
        const s1 = Math.sin(c * 5.1 + 1.3 * Math.sin(along * 2.3)) * Math.sin(along * 4.3 + 0.8 * Math.sin(c * 3.1)), s2 = Math.sin((c * 0.8 + along) * 9.7 + 2 * Math.sin(c * 2.2 + 1)) , s3 = Math.sin((c - along * 0.6) * 14.3 + 1.7 * Math.sin(along * 3.7));
        const flat = r < 1 ? r * r : 1, hang = Math.min(1, Math.max(0, down - R * 0.6) / 0.16);
        y += (0.0085 * s1 + 0.0034 * Math.max(0, s2) * s2 + 0.0022 * s3) * flat * (1 - 0.6 * hang);
        if (hang > 0) {
          const w = hang * (0.013 * Math.sin(along * 17 + 1.5 * Math.sin(along * 5)) + 0.006 * Math.sin(along * 41));
          if (c < 0) x -= w + 0.004; else if (c > W) x += w + 0.004;
          if (a > z1) z += hang * (0.014 * Math.sin(c * 15 + 1.2 * Math.sin(c * 6)) + 0.006 * Math.sin(c * 37)) + 0.004;
          y -= 0.010 * hang * Math.sin((c + along) * 7);
        }
        const i = v * (NU + 1) + u;
        this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
        const cc = r < 1 ? this.sheetColor : this.quiltColor;
        this.col[i * 3] = cc.r; this.col[i * 3 + 1] = cc.g; this.col[i * 3 + 2] = cc.b;
        uv.setXY(i, c * 1.15, along * 1.15); // along the cloth, so the stripes hang straight down the sides
      }
    }
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    uv.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.geo.computeBoundingSphere();
  }

  dispose() {
    this.geo.dispose();
    const m = this.mesh.material as THREE.MeshStandardMaterial;
    m.dispose();
  }
}

// A soft pillow: two fabric panels sewn together at the edge, the top one puffed up (thickest in the middle,
// thinning to the seam and its corner "ears"), the bottom one lying flat on the sheet. A real grid of vertices
// across the top, so a head can press a dent into it. w x d footprint; the mesh's origin sits `lift` above the
// sheet (the old pillow's placement), so it drops in where the old one was. One mesh, one material.
export function pillowGeometry(w = 0.66, d = 0.42, thick = 0.105, seam = 0.016, lift = 0.026, nu = 34, nv = 24) {
  const pos: number[] = [], idx: number[] = [], dentK: number[] = [], uv: number[] = [];
  const g = (t: number) => Math.sqrt(Math.max(0, 1 - t * t * t * t)); // flat-ish middle, falling to the seam
  const yb = -lift; // the sheet
  for (const top of [true, false]) {
    const base = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      // cosine spacing: more rows near the seam, where the shape turns
      const u = -Math.cos((Math.PI * i) / nu), v = -Math.cos((Math.PI * j) / nv);
      const h = g(u) * g(v);
      const y = top ? yb + seam / 2 + (thick - seam / 2) * h : yb + seam / 2 - (seam / 2) * Math.min(1, h * 4);
      // the seam is drawn in between its corners, and the filling lies a little unevenly
      const inU = 1 - 0.075 * (1 - u * u), inV = 1 - 0.055 * (1 - v * v), lump = top ? 0.006 * h * Math.sin(u * 5.2 + 1.1) * Math.sin(v * 3.7 + 0.4) + 0.0035 * h * (1 - h) * 4 * Math.sin(Math.atan2(v, u) * 11) : 0;
      pos.push((u * w) / 2 * inV, y + lump, (v * d) / 2 * inU);
      uv.push(u * w * 0.9, v * d * 0.9);
      dentK.push(top ? 1 : 0);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, e = c + 1;
      if (top) idx.push(a, c, b, b, c, e); else idx.push(a, b, c, b, e, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.userData.rest = Float32Array.from(pos);
  geo.userData.dentK = Float32Array.from(dentK);
  geo.userData.fine = true;
  return geo;
}

// The pillow under his head gives way: the top panel sinks around the head with a smooth falloff (and springs
// back with null). depth: how far the middle of the dent goes down; radius: about a head's width.
export function dentPillow(p: THREE.Mesh, headWorld: THREE.Vector3 | null, depth = 0.03, radius = 0.13) {
  const geo = p.geometry as THREE.BufferGeometry;
  const rest = geo.userData.rest as Float32Array | undefined;
  if (!rest) return;
  const dk = geo.userData.dentK as Float32Array | undefined;
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const arr = pos.array as Float32Array;
  if (!headWorld) { arr.set(rest); }
  else {
    const local = p.worldToLocal(headWorld.clone());
    for (let i = 0; i < pos.count; i++) {
      const x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2];
      const d = Math.hypot(x - local.x, z - local.z) / radius;
      const f = d < 1 ? (1 - d * d) * (1 - d * d) : 0;
      // the top sinks; the underside stays on the sheet
      const k = dk ? dk[i] : THREE.MathUtils.clamp((y + 0.04) / 0.12, 0, 1);
      arr[i * 3] = x; arr[i * 3 + 1] = y - depth * f * k; arr[i * 3 + 2] = z;
    }
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

/** the height of a pillow's top (world y) right above a world point, in its rest shape or as it is now */
export function pillowTop(p: THREE.Mesh, x: number, z: number, rest = false) {
  const geo = p.geometry as THREE.BufferGeometry, pos = geo.attributes.position as THREE.BufferAttribute;
  const src = rest ? (geo.userData.rest as Float32Array) : (pos.array as Float32Array);
  const ray = new THREE.Raycaster(new THREE.Vector3(x, 5, z), new THREE.Vector3(0, -1, 0));
  const tmp = new THREE.Mesh(new THREE.BufferGeometry(), p.material);
  tmp.geometry.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(src), 3));
  tmp.geometry.setIndex(geo.index);
  tmp.matrixWorld.copy(p.matrixWorld);
  const h = ray.intersectObject(tmp, false)[0];
  tmp.geometry.dispose();
  return h ? h.point.y : null;
}
