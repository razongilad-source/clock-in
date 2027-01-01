// Cloth that lives: every garment carries a light net of points that hangs on his moving body by springs. The net lags,
// swings and settles; each point may leave its place only as far as the cloth is loose there, and never goes into him.
// The garment's own thousands of points follow the net on the graphics chip.
import * as THREE from 'three';

const NP = 176; // points of one net
type V3 = [number, number, number];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _p = new THREE.Vector3();

export class Drape {
  uniforms: { uNet: { value: THREE.DataTexture }; uNetN: { value: number } };
  private data: Float32Array;
  private tex: THREE.DataTexture;
  private idx: Int32Array; // which vertex of the garment each point is
  private n: number;
  private P: Float32Array; private N: Float32Array; private J: Uint16Array; private W: Float32Array;
  private room: Float32Array; // how far it may swing
  private back: Float32Array; // how far it may go inward before it meets him
  private edge: Int32Array; private el: Float32Array;
  private down: Float32Array; // which way is down for it when he stands (in its bind frame)
  private x: Float32Array; private v: Float32Array; private t: Float32Array; private t0: Float32Array; private nr: Float32Array; private g: Float32Array;
  private fresh = true;
  /** geo: the garment in the bind space; skin: his body's points there. Gives the garment the attributes its shader needs */
  constructor(private mesh: THREE.SkinnedMesh, skin: THREE.BufferAttribute | THREE.InterleavedBufferAttribute) {
    const geo = mesh.geometry, pos = geo.attributes.position, nor = geo.attributes.normal, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight, aE = geo.attributes.aE, nv = pos.count;
    const X = pos.array as Float32Array;
    // spread the points evenly: each new one goes where it is farthest from all others
    const n = (this.n = Math.min(NP, nv)), far = new Float32Array(nv).fill(1e9), id = new Int32Array(n);
    let cur = 0;
    for (let i = 1; i < nv; i++) if (X[i * 3 + 1] < X[cur * 3 + 1]) cur = i;
    for (let k = 0; k < n; k++) {
      id[k] = cur; let best = 0, bi = 0;
      const ax = X[cur * 3], ay = X[cur * 3 + 1], az = X[cur * 3 + 2];
      for (let i = 0; i < nv; i++) { const dx = X[i * 3] - ax, dy = X[i * 3 + 1] - ay, dz = X[i * 3 + 2] - az, d = dx * dx + dy * dy + dz * dz; if (d < far[i]) far[i] = d; if (far[i] > best) { best = far[i]; bi = i; } }
      cur = bi;
    }
    this.idx = id;
    this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3); this.J = new Uint16Array(n * 4); this.W = new Float32Array(n * 4); this.room = new Float32Array(n); this.back = new Float32Array(n);
    const sn = skin.count, S = new Float32Array(sn * 3);
    for (let i = 0; i < sn; i++) { S[i * 3] = skin.getX(i); S[i * 3 + 1] = skin.getY(i); S[i * 3 + 2] = skin.getZ(i); }
    for (let k = 0; k < n; k++) {
      const i = id[k];
      _v.fromBufferAttribute(pos, i).toArray(this.P, k * 3); _p.fromBufferAttribute(nor, i).toArray(this.N, k * 3);
      for (let j = 0; j < 4; j++) { this.J[k * 4 + j] = si.getComponent(i, j); this.W[k * 4 + j] = sw.getComponent(i, j); }
      let d = 1e9; for (let q = 0; q < sn; q++) { const dx = S[q * 3] - _v.x, dy = S[q * 3 + 1] - _v.y, dz = S[q * 3 + 2] - _v.z, e = dx * dx + dy * dy + dz * dz; if (e < d) d = e; }
      d = Math.sqrt(d);
      const hem = aE.getX(i) / 255 * 0.05, neck = aE.getY(i) / 255 * 0.05, code = aE.getZ(i) % 16, atNeck = code < 0.5 && neck < 0.045 && hem > 0.045 ? 1 - neck / 0.045 : 0;
      this.room[k] = THREE.MathUtils.clamp((d - 0.009) * 0.75 + (hem < 0.045 ? 0.010 * (1 - hem / 0.045) : 0), 0, 0.034) * (1 - atNeck);
      this.back[k] = THREE.MathUtils.clamp(d - 0.007, 0, 0.02);
    }
    // who hangs beside whom (never from one leg or sleeve to the next: they move with different bones)
    const like = (a: number, b: number) => { let s = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (this.J[a * 4 + i] === this.J[b * 4 + j]) s += Math.min(this.W[a * 4 + i], this.W[b * 4 + j]); return s; };
    const E: number[] = [], L: number[] = [], has = new Set<number>();
    for (let a = 0; a < n; a++) {
      const c: [number, number][] = [];
      for (let b = 0; b < n; b++) if (b !== a) { const d = Math.hypot(this.P[a * 3] - this.P[b * 3], this.P[a * 3 + 1] - this.P[b * 3 + 1], this.P[a * 3 + 2] - this.P[b * 3 + 2]); if (d < 0.17 && like(a, b) > 0.35) c.push([d, b]); }
      c.sort((p, q) => p[0] - q[0]);
      for (const [d, b] of c.slice(0, 7)) { const key = Math.min(a, b) * 1000 + Math.max(a, b); if (!has.has(key)) { has.add(key); E.push(a, b); L.push(d); } }
    }
    this.edge = Int32Array.from(E); this.el = Float32Array.from(L);
    // each vertex follows the three points nearest to it that move with the same bones
    const aN = new Uint16Array(nv * 4), aNW = new Float32Array(nv * 4);
    for (let i = 0; i < nv; i++) {
      const b: V3 = [0, 0, 0], d: V3 = [1e9, 1e9, 1e9], x = X[i * 3], y = X[i * 3 + 1], z = X[i * 3 + 2];
      for (let k = 0; k < n; k++) {
        let e = (this.P[k * 3] - x) ** 2 + (this.P[k * 3 + 1] - y) ** 2 + (this.P[k * 3 + 2] - z) ** 2;
        if (e > d[2]) continue;
        let s = 0; for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) if (si.getComponent(i, a) === this.J[k * 4 + c]) s += Math.min(sw.getComponent(i, a), this.W[k * 4 + c]);
        e *= 1 + 6 * (1 - s) * (1 - s);
        if (e < d[0]) { d[2] = d[1]; b[2] = b[1]; d[1] = d[0]; b[1] = b[0]; d[0] = e; b[0] = k; } else if (e < d[1]) { d[2] = d[1]; b[2] = b[1]; d[1] = e; b[1] = k; } else if (e < d[2]) { d[2] = e; b[2] = k; }
      }
      // smooth weights that fade to nothing at the farthest of the three, so the cloth never jumps from one point to another
      const r = Math.sqrt(d[2]) * 1.35 + 0.01, w = d.map((e) => Math.max(0, 1 - Math.sqrt(e) / r) ** 2 + 1e-4), s = w[0] + w[1] + w[2];
      for (let j = 0; j < 3; j++) { aN[i * 4 + j] = b[j]; aNW[i * 4 + j] = w[j] / s; }
    }
    geo.setAttribute('aNet', new THREE.BufferAttribute(aN, 4)); geo.setAttribute('aNetW', new THREE.BufferAttribute(aNW, 4));
    this.data = new Float32Array(n * 2 * 4);
    this.tex = new THREE.DataTexture(this.data, n, 2, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true;
    this.uniforms = { uNet: { value: this.tex }, uNetN: { value: n } };
    this.down = new Float32Array(n * 3);
    this.x = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.t = new Float32Array(n * 3); this.t0 = new Float32Array(n * 3); this.nr = new Float32Array(n * 3); this.g = new Float32Array(n * 3);
  }
  /** call once while he stands in his calm pose: that is how the cloth was hung */
  learn() {
    this.place();
    const B = this.mesh.skeleton.bones, inv = this.mesh.skeleton.boneInverses;
    for (let k = 0; k < this.n; k++) { const b = this.J[k * 4]; _m.multiplyMatrices(B[b].matrixWorld, inv[b]); _q.setFromRotationMatrix(_m).invert(); _v.set(0, -1, 0).applyQuaternion(_q).toArray(this.down, k * 3); }
  }
  // where his body carries each point now, its outward direction, and how much its own weight has turned on it
  private place() {
    const sk = this.mesh.skeleton, B = sk.boneMatrices!, n = this.n, { P, N, J, W, t, nr, g, down } = this;
    sk.update();
    for (let k = 0; k < n; k++) {
      let x = 0, y = 0, z = 0, a = 0, b = 0, c = 0; const px = P[k * 3], py = P[k * 3 + 1], pz = P[k * 3 + 2], nx = N[k * 3], ny = N[k * 3 + 1], nz = N[k * 3 + 2];
      for (let j = 0; j < 4; j++) {
        const w = W[k * 4 + j]; if (w === 0) continue; const o = J[k * 4 + j] * 16;
        x += w * (B[o] * px + B[o + 4] * py + B[o + 8] * pz + B[o + 12]); y += w * (B[o + 1] * px + B[o + 5] * py + B[o + 9] * pz + B[o + 13]); z += w * (B[o + 2] * px + B[o + 6] * py + B[o + 10] * pz + B[o + 14]);
        a += w * (B[o] * nx + B[o + 4] * ny + B[o + 8] * nz); b += w * (B[o + 1] * nx + B[o + 5] * ny + B[o + 9] * nz); c += w * (B[o + 2] * nx + B[o + 6] * ny + B[o + 10] * nz);
      }
      t[k * 3] = x; t[k * 3 + 1] = y; t[k * 3 + 2] = z; const l = 1 / Math.max(1e-6, Math.hypot(a, b, c)); nr[k * 3] = a * l; nr[k * 3 + 1] = b * l; nr[k * 3 + 2] = c * l;
      const o = J[k * 4] * 16, dx = down[k * 3], dy = down[k * 3 + 1], dz = down[k * 3 + 2];
      g[k * 3] = -(B[o] * dx + B[o + 4] * dy + B[o + 8] * dz); g[k * 3 + 1] = -1 - (B[o + 1] * dx + B[o + 5] * dy + B[o + 9] * dz); g[k * 3 + 2] = -(B[o + 2] * dx + B[o + 6] * dy + B[o + 10] * dz);
    }
  }
  /** the boneMatrices are in the world (the skeleton knows no other frame), so the net lives there too */
  step(dt: number, wind: THREE.Vector3 | null) {
    if (dt <= 0) return;
    const { n, x, v, t, t0, nr, g, room, back, edge, el } = this;
    t0.set(t); this.place();
    if (this.fresh || Math.hypot(t[0] - t0[0], t[1] - t0[1], t[2] - t0[2]) > 0.35) { x.set(t); v.fill(0); t0.set(t); this.fresh = false; }
    const steps = Math.min(4, Math.max(1, Math.round(dt * 60))), h = Math.min(dt, 0.08) / steps, damp = Math.exp(-h * 3.2), K = 46;
    for (let s = 1; s <= steps; s++) {
      const u = s / steps, wx = wind ? wind.x : 0, wy = wind ? wind.y : 0, wz = wind ? wind.z : 0;
      for (let k = 0; k < n; k++) {
        const i = k * 3, r = room[k], tx = t0[i] + (t[i] - t0[i]) * u, ty = t0[i + 1] + (t[i + 1] - t0[i + 1]) * u, tz = t0[i + 2] + (t[i + 2] - t0[i + 2]) * u;
        if (r <= 0) { x[i] = tx; x[i + 1] = ty; x[i + 2] = tz; continue; }
        const px = x[i], py = x[i + 1], pz = x[i + 2];
        v[i] = v[i] * damp + (K * (tx - px) + g[i] * 5.5 + wx) * h; v[i + 1] = v[i + 1] * damp + (K * (ty - py) + g[i + 1] * 5.5 + wy) * h; v[i + 2] = v[i + 2] * damp + (K * (tz - pz) + g[i + 2] * 5.5 + wz) * h;
        x[i] += v[i] * h; x[i + 1] += v[i + 1] * h; x[i + 2] += v[i + 2] * h;
        this.hold(k, tx, ty, tz, r, back[k], nr);
        v[i] = (x[i] - px) / h; v[i + 1] = (x[i + 1] - py) / h; v[i + 2] = (x[i + 2] - pz) / h;
      }
      // neighbours pull on each other's swing, so the cloth moves in folds and not in points
      for (let it = 0; it < 2; it++) for (let e = 0; e < el.length; e++) {
        const a = edge[e * 2] * 3, b = edge[e * 2 + 1] * 3, ra = room[a / 3], rb = room[b / 3], w = ra + rb; if (w <= 0) continue;
        for (let c = 0; c < 3; c++) { const d = (x[a + c] - t0[a + c] - (t[a + c] - t0[a + c]) * u - (x[b + c] - t0[b + c] - (t[b + c] - t0[b + c]) * u)) * 0.16; x[a + c] -= d * ra / w * 2; x[b + c] += d * rb / w * 2; }
      }
    }
    this.write();
  }
  private hold(k: number, tx: number, ty: number, tz: number, r: number, b: number, nr: Float32Array) {
    const i = k * 3, x = this.x; let dx = x[i] - tx, dy = x[i + 1] - ty, dz = x[i + 2] - tz;
    const inw = dx * nr[i] + dy * nr[i + 1] + dz * nr[i + 2], lim = -Math.min(b, r);
    if (inw < lim) { const f = lim - inw; dx += nr[i] * f; dy += nr[i + 1] * f; dz += nr[i + 2] * f; }
    const l = Math.hypot(dx, dy, dz), soft = r * Math.tanh(l / r); if (l > 1e-7) { const f = soft / l; dx *= f; dy *= f; dz *= f; }
    x[i] = tx + dx; x[i + 1] = ty + dy; x[i + 2] = tz + dz;
  }
  // the net's offsets (in the garment's own frame), and how they tilt the surface
  private write() {
    const { n, x, t, nr, data, edge, el } = this;
    _m.copy(this.mesh.matrixWorld).invert(); const M = _m.elements, tilt = new Float32Array(n * 3), cnt = new Float32Array(n), H = new Float32Array(n);
    for (let k = 0; k < n; k++) { const i = k * 3, dx = x[i] - t[i], dy = x[i + 1] - t[i + 1], dz = x[i + 2] - t[i + 2]; H[k] = dx * nr[i] + dy * nr[i + 1] + dz * nr[i + 2]; data[k * 4] = M[0] * dx + M[4] * dy + M[8] * dz; data[k * 4 + 1] = M[1] * dx + M[5] * dy + M[9] * dz; data[k * 4 + 2] = M[2] * dx + M[6] * dy + M[10] * dz; }
    for (let e = 0; e < el.length; e++) {
      const a = edge[e * 2], b = edge[e * 2 + 1], i = a * 3, j = b * 3, ex = t[j] - t[i], ey = t[j + 1] - t[i + 1], ez = t[j + 2] - t[i + 2], l2 = ex * ex + ey * ey + ez * ez + 1e-6, s = (H[b] - H[a]) / l2;
      tilt[i] += ex * s; tilt[i + 1] += ey * s; tilt[i + 2] += ez * s; tilt[j] += ex * s; tilt[j + 1] += ey * s; tilt[j + 2] += ez * s; cnt[a]++; cnt[b]++;
    }
    for (let k = 0; k < n; k++) { const i = k * 3, c = 2 / Math.max(1, cnt[k]), a = tilt[i] * c, b = tilt[i + 1] * c, d = tilt[i + 2] * c, o = (n + k) * 4; data[o] = M[0] * a + M[4] * b + M[8] * d; data[o + 1] = M[1] * a + M[5] * b + M[9] * d; data[o + 2] = M[2] * a + M[6] * b + M[10] * d; }
    this.tex.needsUpdate = true;
  }
  /** the garment's shader: how its points follow the net */
  static patch(vertex: string) {
    return vertex
      .replace('#include <common>', '#include <common>\nattribute vec4 aNet, aNetW; uniform sampler2D uNet; uniform float uNetN;\nvec3 net(float row) { ivec3 i = ivec3(aNet.xyz + 0.5); int r = int(row); return texelFetch(uNet, ivec2(i.x, r), 0).xyz * aNetW.x + texelFetch(uNet, ivec2(i.y, r), 0).xyz * aNetW.y + texelFetch(uNet, ivec2(i.z, r), 0).xyz * aNetW.z; }')
      .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nobjectNormal = normalize(objectNormal - net(1.0));')
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\ntransformed += net(0.0);');
  }
  dispose() { this.tex.dispose(); }
}
