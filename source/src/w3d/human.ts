// The avatar: Quaternius' Universal Base Characters (CC0) with modern clothes grown from the body itself,
// recoloured skin and hair, and the Universal Animation Library (CC0) clips plus a few hand-made poses.
import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type Body = 'm' | 'f';
export type Top = 'tee' | 'longsleeve' | 'hoodie' | 'tank' | 'polo';
export type Bottom = 'jeans' | 'chinos' | 'shorts' | 'joggers';
export type HumanLook = {
  body: Body;
  skin: string;
  hair: string; // a hair model name, or 'none'
  hairColor: string;
  beard: string; // a beard model name, or 'none'
  top: Top;
  topColor: string;
  bottom: Bottom;
  bottomColor: string;
  shoes: string; // colour
  sole: string;
  head: number; // head scale, 1 = realistic
};

export type Sources = {
  bodies: Record<Body, THREE.Object3D>;
  hair: Record<string, THREE.Object3D>;
  clips: THREE.AnimationClip[];
};

const fabricTex = new Map<string, THREE.Texture>();
// A tiny tiling knit / denim texture so clothes don't read as plastic.
function weave(kind: 'knit' | 'denim') {
  const hit = fabricTex.get(kind);
  if (hit) return hit;
  const S = 128;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, S, S);
  if (kind === 'denim') {
    for (let i = -S; i < S * 2; i += 3) {
      g.strokeStyle = `rgba(0,0,0,${0.07 + Math.random() * 0.05})`;
      g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + S, S); g.stroke();
    }
    for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.18})`; g.fillRect(Math.random() * S, Math.random() * S, 1, 2); }
  } else {
    for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) {
      const v = 235 + Math.random() * 20;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, 2, 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(10, 10);
  t.colorSpace = THREE.SRGBColorSpace;
  fabricTex.set(kind, t);
  return t;
}

type Garment = 'top' | 'bottom' | 'shoe';

// Body landmarks in the bind (T) pose, in metres.
function landmarks(mesh: THREE.SkinnedMesh) {
  mesh.updateMatrixWorld(true);
  const bones = mesh.skeleton.bones;
  const at = (n: string) => { const b = bones.find((x) => x.name === n); return b ? new THREE.Vector3().setFromMatrixPosition(b.matrixWorld) : new THREE.Vector3(); };
  return { sh: at('upperarm_l'), el: at('lowerarm_l'), wr: at('hand_l'), hip: at('pelvis'), kn: at('calf_l'), an: at('foot_l'), ball: at('ball_l'), neck: at('neck_01'), sp3: at('spine_03') };
}

// Which bones a garment's shell is grown over. The exact hem lines are cut in the shader, so this can be generous.
const GROW: Record<Garment, RegExp> = {
  top: /spine|clavicle|upperarm|lowerarm|neck|pelvis|thigh/,
  bottom: /pelvis|thigh|calf|spine_01/,
  shoe: /foot|ball|calf/,
};

function hems(g: Garment, look: HumanLook, L: ReturnType<typeof landmarks>) {
  // x: sleeve end (|x| beyond is cut); y0: lowest kept; y1: highest kept; neck: collar height
  const arm = (k: number) => Math.abs(L.sh.x) + (Math.abs(L.el.x) - Math.abs(L.sh.x)) * k;
  if (g === 'top') {
    const sleeve = look.top === 'tank' ? Math.abs(L.sh.x) * 0.72 : look.top === 'tee' || look.top === 'polo' ? arm(0.5) : Math.abs(L.wr.x) - 0.035;
    return new THREE.Vector4(sleeve, L.hip.y + (look.top === 'hoodie' ? -0.01 : 0.02), L.neck.y - 0.03, look.top === 'tank' ? 0.06 : look.top === 'polo' ? 0.0 : 0.012);
  }
  if (g === 'bottom') {
    const low = look.bottom === 'shorts' ? L.kn.y + 0.1 : L.an.y + 0.02;
    return new THREE.Vector4(99, low, L.hip.y + 0.06, 0);
  }
  return new THREE.Vector4(99, -1, L.an.y + 0.03, 0);
}

function shell(body: THREE.SkinnedMesh, g: Garment, look: HumanLook, offset: number, mat: THREE.MeshStandardMaterial, L: ReturnType<typeof landmarks>, colorFn?: (y: number) => THREE.Color) {
  const src = body.geometry as THREE.BufferGeometry;
  const idx = src.index!;
  const si = src.getAttribute('skinIndex') as THREE.BufferAttribute;
  const sw = src.getAttribute('skinWeight') as THREE.BufferAttribute;
  const names = body.skeleton.bones.map((b) => b.name);
  const p = (src.getAttribute('position') as THREE.BufferAttribute).clone();
  const nrm = src.getAttribute('normal') as THREE.BufferAttribute;
  body.updateMatrixWorld(true);
  const bindPos = new Float32Array(p.count * 3);
  const grow = new Uint8Array(p.count);
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(body.matrixWorld);
    bindPos.set([v.x, v.y, v.z], i * 3);
    let best = 0, bw = -1;
    for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
    grow[i] = GROW[g].test(names[best] || '') ? 1 : 0;
  }
  const hb = hems(g, look, L);
  const inBox = (i: number) => g === 'top' && Math.abs(bindPos[i * 3]) < hb.x + 0.04 && bindPos[i * 3 + 1] > hb.y - 0.05 && bindPos[i * 3 + 1] < hb.z + 0.1;
  const tri: number[] = [];
  for (let i = 0; i < idx.count; i += 3) {
    const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
    if (grow[a] + grow[b] + grow[c] >= 1 || (inBox(a) && inBox(b) && inBox(c))) tri.push(a, b, c);
  }
  // vertices on the same spot (UV seams) must move together or the shell cracks
  const key = (i: number) => `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;
  const acc = new Map<string, THREE.Vector3>();
  const keys: string[] = [];
  for (let i = 0; i < p.count; i++) { const k = key(i); keys.push(k); const s = acc.get(k) || new THREE.Vector3(); s.x += nrm.getX(i); s.y += nrm.getY(i); s.z += nrm.getZ(i); acc.set(k, s); }
  // relax the shape so cloth hides the anatomy underneath (Laplacian smoothing on welded vertices)
  const ids = new Map<string, number>();
  const wid = keys.map((k) => { let n = ids.get(k); if (n === undefined) { n = ids.size; ids.set(k, n); } return n; });
  const W = ids.size;
  const P = new Float32Array(W * 3);
  for (let i = 0; i < p.count; i++) P.set([p.getX(i), p.getY(i), p.getZ(i)], wid[i] * 3);
  const nb: Set<number>[] = Array.from({ length: W }, () => new Set<number>());
  for (let t = 0; t < tri.length; t += 3) {
    const a = wid[tri[t]], b = wid[tri[t + 1]], c = wid[tri[t + 2]];
    nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b);
  }
  const iters = g === 'shoe' ? 6 : g === 'bottom' ? 3 : 8;
  const P0 = P.slice();
  for (let it = 0; it < iters; it++) {
    const Q = P.slice();
    for (let w = 0; w < W; w++) {
      if (!nb[w].size) continue;
      let x = 0, y = 0, z = 0;
      nb[w].forEach((o) => { x += P[o * 3]; y += P[o * 3 + 1]; z += P[o * 3 + 2]; });
      const k = 1 / nb[w].size, lam = 0.55;
      Q[w * 3] += (x * k - P[w * 3]) * lam; Q[w * 3 + 1] += (y * k - P[w * 3 + 1]) * lam; Q[w * 3 + 2] += (z * k - P[w * 3 + 2]) * lam;
    }
    P.set(Q);
  }
  // the shirt may smooth outward over hollows but sink only a little over the bulges (shoulders, the seat), or what
  // is underneath (skin, the trousers' waist) shows through it
  if (g === 'top') {
    const N = new Float32Array(W * 3);
    const BY = new Float32Array(W);
    for (let i = 0; i < p.count; i++) { const a = acc.get(keys[i])!; N.set([a.x, a.y, a.z], wid[i] * 3); BY[wid[i]] = bindPos[i * 3 + 1]; }
    for (let w = 0; w < W; w++) {
      const l = Math.hypot(N[w * 3], N[w * 3 + 1], N[w * 3 + 2]) || 1;
      const nx = N[w * 3] / l, ny = N[w * 3 + 1] / l, nz = N[w * 3 + 2] / l;
      const d = (P[w * 3] - P0[w * 3]) * nx + (P[w * 3 + 1] - P0[w * 3 + 1]) * ny + (P[w * 3 + 2] - P0[w * 3 + 2]) * nz;
      // over the chest it may sink 12 mm (that hides the muscles); toward the hem, over the trousers' waist, not at all
      const lim = -0.012 * THREE.MathUtils.smoothstep(BY[w], hb.y + 0.06, hb.y + 0.2);
      if (d < lim) { const k = d - lim; P[w * 3] -= k * nx; P[w * 3 + 1] -= k * ny; P[w * 3 + 2] -= k * nz; }
    }
  }
  for (let i = 0; i < p.count; i++) {
    const s = acc.get(keys[i])!.clone().normalize();
    const w = wid[i];
    let off = offset;
    if (g === 'top') {
      const by = bindPos[i * 3 + 1], bx = Math.abs(bindPos[i * 3]);
      const chest = L.neck.y - 0.22;
      if (bx < Math.abs(L.sh.x)) off += 0.011 * THREE.MathUtils.smoothstep(chest - by, 0, chest - hb.y) * (s.z > 0 ? 1 : 0.6); // hangs off the belly
      if (bx > Math.abs(L.sh.x)) off += 0.01 * THREE.MathUtils.smoothstep(bx, hb.x - 0.07, hb.x); // the sleeve opens toward its end
      if (bx < Math.abs(L.sh.x)) off += 0.009 * (1 - THREE.MathUtils.smoothstep(by, hb.y, hb.y + 0.09)); // the hem sits over the trousers' waist
      if (bx < 0.07 && s.z < 0) off += 0.012 * (1 - THREE.MathUtils.smoothstep(by, hb.y, hb.y + 0.14)) * (1 - bx / 0.07); // bridges the small of the back
    }
    p.setXYZ(i, P[w * 3] + s.x * off, P[w * 3 + 1] + s.y * off, P[w * 3 + 2] + s.z * off);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', p);
  geo.setAttribute('normal', nrm.clone());
  geo.setAttribute('uv', src.getAttribute('uv'));
  geo.setAttribute('skinIndex', si);
  geo.setAttribute('skinWeight', sw);
  geo.setAttribute('aBind', new THREE.BufferAttribute(bindPos, 3));
  if (colorFn) {
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const c = colorFn(bindPos[i * 3 + 1]); col.set([c.r, c.g, c.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  geo.setIndex(tri);
  geo.computeVertexNormals();
  // smooth hem lines: cut in the fragment shader against the bind pose
  const h = hems(g, look, L);
  const neck = L.neck.clone();
  mat.side = THREE.DoubleSide; // the inside shows at the sleeves, hem and neck, as real cloth does
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uHem = { value: h };
    sh.uniforms.uNeck = { value: neck };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBind;\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = aBind;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uHem;\nuniform vec3 uNeck;\nvarying vec3 vBind;').replace('void main() {', `void main() {
      if (abs(vBind.x) > uHem.x) discard;
      if (vBind.y < uHem.y) discard;
      // the neckline: a round opening, an upright oval around the neck that closes in a shallow scoop at the
      // front (half an ellipsoid below, straight up above), so its edge is one smooth curve on any body
      vec3 nq = vBind - vec3(uNeck.x, uHem.z, uNeck.z + 0.012);
      // (the scoop is only at the front: at the back the neckline runs straight across, as on a real T-shirt)
      vec3 nr = vec3(0.085 + uHem.w * 0.6, (0.03 + uHem.w) * smoothstep(-0.03, 0.05, nq.z) + 0.004, 0.08 + uHem.w);
      float ne = nq.y > 0.0 ? length(nq.xz / nr.xz) : length(nq / nr);
      if (vBind.y > uHem.z + 0.06 || ne < 1.0) discard;
      float neckD = (ne - 1.0) * 0.075;
      // distance to the nearest edge (hem, sleeve end, neckline), for the sewn band along it
      float edge = min(min(vBind.y - uHem.y, uHem.x - abs(vBind.x)), neckD);`).replace('#include <map_fragment>', `#include <map_fragment>
      diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.006, 0.017, edge));                       // the folded band
      diffuseColor.rgb *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, 0.0016, abs(edge - 0.013)));        // its stitch line
      if (neckD < 0.019) diffuseColor.rgb *= 0.92 + 0.08 * step(0.5, fract(atan(nq.z, nq.x) * 11.0)); // a ribbed collar
      if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;                                            // the inside`);
  };
  mat.customProgramCacheKey = () => 'garment';
  const m = new THREE.SkinnedMesh(geo, mat);
  m.bind(body.skeleton, body.bindMatrix);
  m.castShadow = true;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}

// A polo shirt's collar, placket and buttons, built on his own neck and chest. The neck is measured from the body
// (its radius all the way round, just above the shirt's neckline); the collar is a band that stands up against the
// neck and folds over and down onto the shoulders, longer at the front where it ends in two points either side of
// the placket. The placket is a strip down the front of the shirt, found on the shirt by casting rays at it, with
// two buttons. Each part moves with the bones of the shirt nearest to it. No logo, by design.
function poloParts(body: THREE.SkinnedMesh, shirt: THREE.SkinnedMesh, look: HumanLook, L: ReturnType<typeof landmarks>) {
  const group = new THREE.Group();
  const h = hems('top', look, L), nk = L.neck;
  const inv = new THREE.Matrix4().copy(body.matrixWorld).invert();
  const sg = shirt.geometry as THREE.BufferGeometry;
  const spos = sg.getAttribute('position') as THREE.BufferAttribute;
  const ssi = sg.getAttribute('skinIndex') as THREE.BufferAttribute, ssw = sg.getAttribute('skinWeight') as THREE.BufferAttribute;
  // --- the neck's radius around its axis (24 sectors, from the front, +z, toward +x)
  const bg = body.geometry as THREE.BufferGeometry, bp = bg.getAttribute('position') as THREE.BufferAttribute;
  const SEC = 24, sum = new Float32Array(SEC), cnt = new Float32Array(SEC), v = new THREE.Vector3();
  const base = h.z; // where the collar sits: the shirt's neckline height (world, bind pose)
  for (let i = 0; i < bp.count; i++) {
    v.fromBufferAttribute(bp, i).applyMatrix4(body.matrixWorld);
    if (v.y < base + 0.005 || v.y > base + 0.05) continue;
    const dx = v.x - nk.x, dz = v.z - nk.z, r = Math.hypot(dx, dz);
    if (r > 0.1) continue;
    const k = Math.floor(((Math.atan2(dx, dz) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2) * SEC) % SEC;
    sum[k] += r; cnt[k]++;
  }
  const rawR = Array.from({ length: SEC }, (_, k) => (cnt[k] ? sum[k] / cnt[k] : NaN));
  const known = rawR.filter((x) => !isNaN(x));
  const meanR = known.length ? known.reduce((a, b) => a + b, 0) / known.length : 0.058;
  const neckR = rawR.map((x) => (isNaN(x) ? meanR : x));
  for (let pass = 0; pass < 2; pass++) { const c = neckR.slice(); for (let k = 0; k < SEC; k++) neckR[k] = (c[(k + SEC - 1) % SEC] + 2 * c[k] + c[(k + 1) % SEC]) / 4; }
  const rAt = (phi: number) => { const f = ((phi / (Math.PI * 2)) * SEC + SEC) % SEC, k = Math.floor(f), t = f - k; return neckR[k] * (1 - t) + neckR[(k + 1) % SEC] * t; };
  // --- skin weights: copy those of the nearest shirt vertex (geometry space)
  const weightsFor = (geo: THREE.BufferGeometry) => {
    const pa = geo.getAttribute('position') as THREE.BufferAttribute;
    const si = new Uint16Array(pa.count * 4), sw = new Float32Array(pa.count * 4), q = new THREE.Vector3(), w = new THREE.Vector3();
    for (let n = 0; n < pa.count; n++) {
      q.fromBufferAttribute(pa, n);
      let bi = 0, bd = Infinity;
      for (let i = 0; i < spos.count; i++) { w.fromBufferAttribute(spos, i); const d = w.distanceToSquared(q); if (d < bd) { bd = d; bi = i; } }
      for (let c = 0; c < 4; c++) { si[n * 4 + c] = ssi.getComponent(bi, c); sw[n * 4 + c] = ssw.getComponent(bi, c); }
    }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  };
  const skinned = (geo: THREE.BufferGeometry, m: THREE.Material) => {
    weightsFor(geo);
    const mesh = new THREE.SkinnedMesh(geo, m);
    mesh.bind(body.skeleton, body.bindMatrix);
    mesh.castShadow = false; mesh.receiveShadow = true; mesh.frustumCulled = false;
    return mesh;
  };
  const col = new THREE.Color(look.topColor);
  // the same cloth as the shirt (sheen included), so collar and body match in any light
  const fabric = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff'), map: weave('knit'), side: THREE.DoubleSide });
  const under = new THREE.MeshPhysicalMaterial({ color: col.clone().multiplyScalar(0.95), roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff'), map: weave('knit'), side: THREE.DoubleSide });
  // where the shirt's visible surface is under a point (a ray straight down; parts the shader cuts away don't count)
  const sb = sg.getAttribute('aBind') as THREE.BufferAttribute;
  const shown = (i: number) => {
    const x = sb.getX(i), y = sb.getY(i), z = sb.getZ(i);
    if (Math.abs(x) > h.x || y < h.y || y > h.z + 0.06) return false;
    const q = new THREE.Vector3(x - nk.x, y - h.z, z - nk.z - 0.012);
    const ry = (0.03 + h.w) * THREE.MathUtils.smoothstep(q.z, -0.03, 0.05) + 0.004;
    const e = q.y > 0 ? Math.hypot(q.x / (0.085 + h.w * 0.6), q.z / (0.08 + h.w)) : Math.hypot(q.x / (0.085 + h.w * 0.6), q.y / ry, q.z / (0.08 + h.w));
    return e >= 1;
  };
  const probe = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  const ray = new THREE.Raycaster(), downDir = new THREE.Vector3(0, -1, 0).transformDirection(inv);
  const surfaceBelow = (xw: number, zw: number) => {
    ray.set(new THREE.Vector3(xw, base + 0.2, zw).applyMatrix4(inv), downDir);
    for (const hit of ray.intersectObject(probe, false)) {
      const f = hit.face!;
      if ([f.a, f.b, f.c].filter(shown).length < 2) continue;
      // only the shirt's top, near the neckline: a ray that slips past it must not land far down the back
      const wy = hit.point.clone().applyMatrix4(body.matrixWorld).y;
      return wy > base - 0.08 ? hit.point.clone() : null;
    }
    return null;
  };

  // --- the collar: a loft around the neck (phi from the front gap round the back to the other side) through a
  // cross-section that goes up the stand, rolls over, and falls outward and down
  const GAP = 0.2, NP = 56, prof = [[0.012, -0.01], [0.008, 0.018], [0.009, 0.032], [0.02, 0.042], [0.034, 0.034], [0.046, 0.016], [0.058, 0.0], [0.068, -0.012], [0.076, -0.022]];
  const LIE = 5; // from this point of the section on, the collar lies on the shirt
  const NS = prof.length, cp: number[] = [], cuv: number[] = [], cidx: number[] = [], found: boolean[] = [], ccol: number[] = [];
  for (let a = 0; a <= NP; a++) {
    const phi = GAP + (a / NP) * (Math.PI * 2 - 2 * GAP);
    const front = 1 - THREE.MathUtils.smoothstep(Math.min(phi, Math.PI * 2 - phi), GAP, 1.1); // 1 at the collar points
    const r0 = rAt(phi), sx = Math.sin(phi), cz = Math.cos(phi);
    for (let j = 0; j < NS; j++) {
      const t = j / (NS - 1);
      let dr = prof[j][0], dy = prof[j][1];
      // the points: the fall reaches further out and down at the front
      dr += 0.02 * front * t * t; dy -= 0.04 * front * t * t;
      // at the front the stand is lower, as a real collar is
      dy -= 0.012 * front * (1 - t);
      const xw = nk.x + sx * (r0 + dr), zw = nk.z + cz * (r0 + dr);
      v.set(xw, base + dy, zw).applyMatrix4(inv);
      let ok = j < LIE;
      if (j >= LIE) { const sp = surfaceBelow(xw, zw); if (sp) { const lift = new THREE.Vector3(0, 1, 0).transformDirection(inv).multiplyScalar(0.009); v.copy(sp).add(lift); ok = true; } }
      cp.push(v.x, v.y, v.z); cuv.push(a / NP * 6, t); found.push(ok);
      // the outer edge is a little darker, with a stitch line, so the collar reads against the shirt
      const shade = j === NS - 1 ? 0.8 : j === NS - 2 ? 0.9 : j === LIE - 1 ? 0.88 : 1;
      ccol.push(shade, shade, shade);
    }
  }
  // a point whose ray found no shirt takes the nearest found point along the neck in its row
  for (let j = LIE; j < NS; j++) for (let a = 0; a <= NP; a++) {
    if (found[a * NS + j]) continue;
    for (let d = 1; d <= NP; d++) {
      const b = [a - d, a + d].find((x) => x >= 0 && x <= NP && found[x * NS + j]);
      if (b !== undefined) { for (let k = 0; k < 3; k++) cp[(a * NS + j) * 3 + k] = cp[(b * NS + j) * 3 + k]; break; }
    }
  }
  // smooth the collar along the neck (each row of the section), so one odd ray can't make a spike
  for (let pass = 0; pass < 3; pass++) {
    const c = cp.slice();
    for (let a = 1; a < NP; a++) for (let j = 0; j < NS; j++) for (let k = 0; k < 3; k++) {
      const i = (a * NS + j) * 3 + k;
      cp[i] = (c[i - NS * 3] + 2 * c[i] + c[i + NS * 3]) / 4;
    }
  }
  for (let a = 0; a < NP; a++) for (let j = 0; j < NS - 1; j++) {
    const i0 = a * NS + j, i1 = i0 + 1, i2 = i0 + NS, i3 = i2 + 1;
    cidx.push(i0, i1, i2, i1, i3, i2); // outward-facing
  }
  const cg = new THREE.BufferGeometry();
  cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
  cg.setAttribute('uv', new THREE.Float32BufferAttribute(cuv, 2));
  cg.setAttribute('color', new THREE.Float32BufferAttribute(ccol, 3));
  cg.setIndex(cidx); cg.computeVertexNormals();
  const collarMesh = skinned(cg, fabric.clone());
  (collarMesh.material as THREE.MeshPhysicalMaterial).vertexColors = true;
  collarMesh.castShadow = true; // its soft shadow on the shirt shows where the collar lies
  group.add(collarMesh);

  // --- the placket: a strip down the front of the shirt, 3 cm wide and 12 cm long, a little proud of it
  const fwdDir = new THREE.Vector3(0, 0, -1).transformDirection(inv);
  const hitAt = (x: number, y: number) => {
    ray.set(new THREE.Vector3(nk.x + x, y, nk.z + 0.4).applyMatrix4(inv), fwdDir);
    const hit = ray.intersectObject(probe, false)[0];
    return hit && hit.face ? { p: hit.point.clone(), n: hit.face.normal.clone() } : null;
  };
  const top = base - 0.012 - 0.03, rows = 12, pp: number[] = [], pidx: number[] = [], buttons: { p: THREE.Vector3; n: THREE.Vector3 }[] = [];
  let ok = true;
  for (let r = 0; r <= rows; r++) {
    const y = top - (r / rows) * 0.12;
    for (const x of [-0.016, 0.016]) {
      const hh = hitAt(x, y);
      if (!hh) { ok = false; break; }
      hh.p.addScaledVector(hh.n, 0.003);
      pp.push(hh.p.x, hh.p.y, hh.p.z);
    }
    if (!ok) break;
    if (r) { const k = r * 2; pidx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  }
  if (ok) {
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3));
    pg.setIndex(pidx); pg.computeVertexNormals();
    group.add(skinned(pg, under));
    for (const dy of [0.03, 0.075]) { const hh = hitAt(0, top - dy); if (hh) buttons.push(hh); }
    const btnGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.003, 14);
    const parts: THREE.BufferGeometry[] = [];
    for (const b of buttons) {
      const g = btnGeo.clone();
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.n.clone().normalize()));
      const at = b.p.clone().addScaledVector(b.n, 0.0055);
      g.translate(at.x, at.y, at.z);
      parts.push(g);
    }
    if (parts.length) {
      const bgeo = mergeGeometries(parts);
      group.add(skinned(bgeo, new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.35 })));
    }
  }
  probe.material.dispose();
  return group;
}

// joins geometries that share position and normal attributes (the buttons)
function mergeGeometries(gs: THREE.BufferGeometry[]) {
  const pos: number[] = [], nor: number[] = [], idx: number[] = [];
  let o = 0;
  for (const g0 of gs) {
    const g = g0.index ? g0 : g0;
    const pa = g.getAttribute('position') as THREE.BufferAttribute, na = g.getAttribute('normal') as THREE.BufferAttribute;
    for (let i = 0; i < pa.count; i++) { pos.push(pa.getX(i), pa.getY(i), pa.getZ(i)); nor.push(na.getX(i), na.getY(i), na.getZ(i)); }
    const ix = g.index ? Array.from(g.index.array) : Array.from({ length: pa.count }, (_, i) => i);
    for (const i of ix) idx.push(i + o);
    o += pa.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setIndex(idx);
  return out;
}

// Skin tone: keep the painted detail (lips, shading) but move the hue to the chosen colour.
// joins two non-indexed geometries that both have position, normal and color
function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  const g = new THREE.BufferGeometry();
  for (const n of ['position', 'normal', 'color']) {
    const x = a.getAttribute(n) as THREE.BufferAttribute, y = b.getAttribute(n) as THREE.BufferAttribute;
    const arr = new Float32Array(x.count * 3 + y.count * 3);
    for (let i = 0; i < x.count; i++) { arr[i * 3] = x.getX(i); arr[i * 3 + 1] = x.getY(i); arr[i * 3 + 2] = x.getZ(i); }
    const o = x.count * 3;
    for (let i = 0; i < y.count; i++) { arr[o + i * 3] = y.getX(i); arr[o + i * 3 + 1] = y.getY(i); arr[o + i * 3 + 2] = y.getZ(i); }
    g.setAttribute(n, new THREE.BufferAttribute(arr, 3));
  }
  return g;
}

function skinMaterial(base: THREE.MeshStandardMaterial, skin: string) {
  const m = base.clone();
  m.vertexColors = false;
  m.metalnessMap = null;
  m.roughnessMap = null;
  m.roughness = 0.62;
  m.metalness = 0;
  const uSkin = { value: new THREE.Color(skin) };
  const uFootCut = { value: 0.06 };
  const uSock = { value: 0.135 }; // below this (bind height) the foot is in a sock
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSkin = uSkin;
    sh.uniforms.uFootCut = uFootCut;
    sh.uniforms.uSock = uSock;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float vRawY;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRawY = position.y;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSkin;\nuniform float uFootCut;\nuniform float uSock;\nvarying float vRawY;')
      .replace('void main() {', 'void main() {\n  if (vRawY < uFootCut) discard; // the foot is inside the shoe')
      .replace('#include <map_fragment>', `
        vec4 texel = texture2D( map, vMapUv );
        float l = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
        vec3 tone = uSkin * (l / 0.42);
        diffuseColor.rgb *= mix(texel.rgb, tone, 0.85);
        // a sock between the shoe and the trouser hem
        if (vRawY < uSock) diffuseColor.rgb = vec3(0.93, 0.93, 0.95) * (0.9 + 0.1 * texel.r);
      `);
  };
  m.userData.uSkin = uSkin;
  m.userData.uFootCut = uFootCut;
  m.userData.uSock = uSock;
  m.customProgramCacheKey = () => 'skin-tone';
  return m;
}

// Lift the mouth corners into a small smile and raise the inner brows, so faces read calm and happy.
// The lips are found from the skin texture's UV layout (face island, top-left of the atlas).
function soften(body: THREE.SkinnedMesh, others: THREE.SkinnedMesh[]) {
  const geo = body.geometry as THREE.BufferGeometry;
  if (geo.userData.soft) return;
  geo.userData.soft = true;
  const pos = geo.getAttribute('position') as THREE.BufferAttribute;
  const uv = geo.getAttribute('uv') as THREE.BufferAttribute;
  body.updateMatrixWorld(true);
  const toW = body.matrixWorld.clone(), toL = toW.clone().invert();
  const lips: THREE.Vector3[] = [];
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i), w = uv.getY(i);
    if (u > 0.15 && u < 0.22 && w > 0.245 && w < 0.285) lips.push(v.fromBufferAttribute(pos, i).applyMatrix4(toW).clone());
  }
  if (lips.length < 6) return;
  const cx = lips.reduce((a, p) => a + p.x, 0) / lips.length;
  const left = lips.reduce((a, p) => (p.x < a.x ? p : a)), right = lips.reduce((a, p) => (p.x > a.x ? p : a));
  const R = Math.max(0.012, Math.abs(right.x - left.x) * 0.42);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(toW);
    for (const c of [left, right]) {
      const d = v.distanceTo(c);
      if (d > R) continue;
      const f = (1 - d / R) ** 2;
      v.y += 0.0032 * f;
      v.x += Math.sign(c.x - cx) * 0.0012 * f;
      v.z -= 0.0012 * f;
    }
    v.applyMatrix4(toL);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  pos.needsUpdate = true;
  // inner brows up a touch: relaxed instead of stern
  for (const m of others) {
    if (!/Hair/i.test((m.material as THREE.Material).name)) continue;
    const g = m.geometry as THREE.BufferGeometry;
    if (g.userData.soft) continue;
    g.userData.soft = true;
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    m.updateMatrixWorld(true);
    const W = m.matrixWorld.clone(), Li = W.clone().invert();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(W);
      const inner = Math.max(0, 1 - Math.abs(v.x - cx) / 0.045);
      v.y += 0.0035 * inner;
      v.applyMatrix4(Li);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    p.needsUpdate = true;
  }
}

// one foot's hold on the floor: where the ball of the foot is planted, its heading, and a step under way
type Foot = {
  lock: THREE.Vector3; yaw: number; w: number; down: boolean; off: THREE.Vector3; offYaw: number;
  step: null | { t: number; dur: number; p0: THREE.Vector3; y0: number; p1: THREE.Vector3 | null; y1: number; lift: number; started: boolean; rel?: THREE.Vector3; ry0?: number };
};
const newFoot = (): Foot => ({ lock: new THREE.Vector3(), yaw: 0, w: 0, down: false, off: new THREE.Vector3(), offYaw: 0, step: null });
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const _Y = new THREE.Vector3(0, 1, 0);
const _m4 = new THREE.Matrix4(), _m3 = new THREE.Matrix4();
const [_ab, _tg, _h, _k, _a, _b, _rel, _at, _dv, _pl, _k2, _u1, _u2] = Array.from({ length: 13 }, () => new THREE.Vector3());
const _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _qF = new THREE.Quaternion(), _qY = new THREE.Quaternion(), _qC = new THREE.Quaternion(), _qd = new THREE.Quaternion(), _qp = new THREE.Quaternion();
// world rotation of a bone (the skeleton carries no scale below the head)
function worldQ(o: THREE.Object3D, out: THREE.Quaternion) { _m3.extractRotation(o.matrixWorld); return out.setFromRotationMatrix(_m3); }
// rotate a bone so that a world direction 'from' (measured now) points along 'to'
function turnBone(bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) {
  if (from.lengthSq() < 1e-10 || to.lengthSq() < 1e-10) return;
  _qd.setFromUnitVectors(from.normalize(), to.normalize());
  worldQ(bone, _qC);
  _qd.multiply(_qC);
  if (bone.parent) { worldQ(bone.parent, _qp); bone.quaternion.copy(_qp.invert().multiply(_qd)); }
  else bone.quaternion.copy(_qd);
}

export class Human {
  root = new THREE.Group();
  model!: THREE.Object3D;
  body!: THREE.SkinnedMesh;
  mixer!: THREE.AnimationMixer;
  actions = new Map<string, THREE.AnimationAction>();
  current: THREE.AnimationAction | null = null;
  bones = new Map<string, THREE.Bone>();
  look!: HumanLook;
  extras: THREE.Object3D[] = [];
  constructor(private src: Sources, look: HumanLook) {
    this.setLook(look);
  }

  setLook(look: HumanLook) {
    const prevClip = this.current?.getClip().name;
    if (this.model) { this.root.remove(this.model); this.mixer.stopAllAction(); }
    this.look = look;
    // build in a neutral frame: the clothes and shoes are measured from the bind pose
    const keep = { p: this.root.position.clone(), q: this.root.quaternion.clone(), s: this.root.scale.clone() };
    this.root.position.set(0, 0, 0);
    this.root.quaternion.identity();
    this.root.scale.set(1, 1, 1);
    this.root.updateMatrixWorld(true);
    const model = skClone(this.src.bodies[look.body]);
    this.model = model;
    this.root.add(model);
    model.updateMatrixWorld(true);
    let body: THREE.SkinnedMesh | null = null;
    const others: THREE.SkinnedMesh[] = [];
    model.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isSkinnedMesh) return;
      m.castShadow = true;
      m.receiveShadow = true;
      m.frustumCulled = false;
      const mm = m.material as THREE.MeshStandardMaterial;
      if (/Regular|Male|Female/i.test(mm.name)) body = m;
      else others.push(m);
    });
    this.body = body!;
    this.body.skeleton.bones.forEach((b) => this.bones.set(b.name, b));
    // a gentle smile and softer brows, once per source mesh
    soften(this.body, others);
    // skin
    this.body.material = skinMaterial(this.body.material as THREE.MeshStandardMaterial, look.skin);
    // brows (hair material) and eyes
    for (const m of others) {
      const mm = (m.material as THREE.MeshStandardMaterial).clone();
      mm.vertexColors = false;
      if (/Hair/i.test(mm.name)) { mm.color = new THREE.Color(look.hairColor).lerp(new THREE.Color(look.skin), 0.25).multiplyScalar(1.6); mm.roughness = 0.7; mm.transparent = true; mm.opacity = 0.82; }
      if (/Eye/i.test(mm.name)) { mm.roughness = 0.15; mm.envMapIntensity = 1.2; }
      m.material = mm;
    }
    // hair and beard bound to this skeleton
    const addHair = (name: string) => {
      if (!name || name === 'none') return;
      const src = this.src.hair[name];
      if (!src) return;
      src.traverse((o) => {
        const h = o as THREE.SkinnedMesh;
        if (!h.isSkinnedMesh) return;
        const mat = (h.material as THREE.MeshStandardMaterial).clone();
        mat.color = new THREE.Color(look.hairColor).multiplyScalar(1.75);
        mat.roughness = 0.62;
        mat.side = THREE.DoubleSide;
        const mesh = new THREE.SkinnedMesh(h.geometry, mat);
        const bones = h.skeleton.bones.map((b) => this.bones.get(b.name)!);
        mesh.bind(new THREE.Skeleton(bones, h.skeleton.boneInverses), this.body.bindMatrix);
        mesh.castShadow = true;
        mesh.frustumCulled = false;
        this.body.parent!.add(mesh);
      });
    };
    this.measureHandAndMouth();
    addHair(look.hair);
    addHair(look.beard);
    // clothes grown from the body
    const L = landmarks(this.body);
    (globalThis as unknown as { __L: unknown }).__L = L;
    // which way the face and the chest point, in the Head and spine_03 bones' own frames (he faces +z when built)
    for (const [n, out] of [['Head', this.headFwd], ['spine_03', this.chestFwd]] as const) { const b = this.bones.get(n); if (b) out.set(0, 0, 1).applyQuaternion(worldQ(b, new THREE.Quaternion()).invert()); }
    // where the balls of the feet stand in the calm idle (its legs are the bind pose), relative to him
    for (const sd of ['l', 'r'] as const) { const b = this.body.skeleton.bones.find((x) => x.name === 'ball_' + sd); if (b) { const v = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld); this.stance[sd].set(v.x, 0, v.z); } }
    const topM = new THREE.MeshPhysicalMaterial({ color: look.topColor, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff'), map: weave('knit') });
    const botM = new THREE.MeshPhysicalMaterial({ color: look.bottomColor, roughness: 0.86, sheen: 0.4, sheenRoughness: 0.7, map: weave(look.bottom === 'jeans' ? 'denim' : 'knit') });
    const shoeM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
    const sole = new THREE.Color(look.sole), upper = new THREE.Color(look.shoes);
    const parent = this.body.parent!;
    parent.add(shell(this.body, 'bottom', look, 0.02, botM, L));
    const shirt = shell(this.body, 'top', look, look.top === 'hoodie' ? 0.036 : 0.03, topM, L);
    parent.add(shirt);
    if (look.top === 'polo') parent.add(poloParts(this.body, shirt, look, L));
    this.addSneakers(L, upper, sole);
    this.setHead(look.head);
    this.root.position.copy(keep.p);
    this.root.quaternion.copy(keep.q);
    this.root.scale.copy(keep.s);
    // animation
    this.mixer = new THREE.AnimationMixer(model);
    this.actions.clear();
    for (const clip of this.src.clips) this.actions.set(clip.name, this.mixer.clipAction(clip));
    this.current = null;
    this.measureWalk();
    this.feetReset();
    this.play(prevClip || 'Idle_Loop', 0);
  }

  // ---- feet that stick ----
  // The walk clip is in place (no root motion): its stance foot travels backwards under the body at the speed the
  // clip "walks". Measured once here, so the game can play it exactly as fast as he really moves.
  walkSpeed = 0.98; // m/s covered by Walk_Loop at timeScale 1 (measured from the stance foot)
  contactY = 0.022; // a ball bone lower than this (above the floor) is planted
  standY = 0.0155; // height of the ball bone above the floor with the foot flat (from the walk's stance)
  private flatQ = { l: new THREE.Quaternion(), r: new THREE.Quaternion() }; // a flat foot, relative to him
  private stance = { l: new THREE.Vector3(0.09, 0, 0.2), r: new THREE.Vector3(-0.09, 0, 0.2) }; // idle ball spots, his frame
  private kneeFwd = { l: new THREE.Vector3(0, 0, 1), r: new THREE.Vector3(0, 0, 1) }; // knee direction, thigh space
  private measureWalk() {
    const act = this.actions.get('Walk_Loop'), ball = this.bones.get('ball_l');
    if (!act || !ball) return;
    const dur = act.getClip().duration, N = 72, ys: number[] = [], zs: number[] = [];
    act.reset(); act.setEffectiveWeight(1); act.play();
    this.root.updateMatrixWorld(true);
    const inv = this.root.matrixWorld.clone().invert(), p = new THREE.Vector3();
    const rootQi = this.root.getWorldQuaternion(new THREE.Quaternion()).invert();
    const flatAt = { l: 9, r: 9 }, bend = { l: 0, r: 0 };
    for (let i = 0; i <= N; i++) {
      act.time = (dur * i) / N;
      this.mixer.update(0);
      this.root.updateMatrixWorld(true);
      p.setFromMatrixPosition(ball.matrixWorld).applyMatrix4(inv);
      ys.push(p.y); zs.push(p.z);
      for (const s of ['l', 'r'] as const) {
        const b = this.bones.get('ball_' + s), f = this.bones.get('foot_' + s), th = this.bones.get('thigh_' + s), ca = this.bones.get('calf_' + s);
        if (!b || !f || !th || !ca) continue;
        // mid-stance (the ball right under the hip): the foot lies flat; keep that as the standing foot
        const q = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv);
        if (q.y < 0.03 && Math.abs(q.z) < flatAt[s]) { flatAt[s] = Math.abs(q.z); worldQ(f, this.flatQ[s]).premultiply(rootQi); }
        // the deepest knee bend: which way the knee points, in the thigh's own frame (the knee is a hinge)
        const h = new THREE.Vector3().setFromMatrixPosition(th.matrixWorld), k = new THREE.Vector3().setFromMatrixPosition(ca.matrixWorld);
        const ad = new THREE.Vector3().setFromMatrixPosition(f.matrixWorld).sub(h).normalize();
        const kd = k.sub(h); kd.addScaledVector(ad, -kd.dot(ad));
        if (kd.length() > bend[s]) { bend[s] = kd.length(); this.kneeFwd[s].copy(kd.normalize().applyQuaternion(worldQ(th, new THREE.Quaternion()).invert())); }
      }
    }
    act.stop();
    const lo = Math.min(...ys), v: number[] = [];
    this.standY = lo + 0.0005;
    // flat stance: both samples on the floor; the foot moves backwards at the walking speed
    for (let i = 1; i <= N; i++) if (ys[i] < lo + 0.003 && ys[i - 1] < lo + 0.003) v.push(-(zs[i] - zs[i - 1]) / (dur / N));
    v.sort((a, b) => a - b);
    const med = v.length ? v[v.length >> 1] : 0;
    if (med > 0.3 && med < 3) this.walkSpeed = med;
    this.contactY = lo + 0.0065;
  }
  /** 0/1 set by the world each frame: plant and hold the feet (walking or standing on the floor) */
  footOn = 0;
  /** standing still (or stepping round on the spot): both feet count as planted, even mid-blend */
  footHold = false;
  private footK = 0;
  private idleW = 0;
  static HIP_DROP = 0.05; // soft knees: a straight knee makes the IK jumpy (1 cm shorter = ~18° more bend)
  feet: Record<'l' | 'r', Foot> = { l: newFoot(), r: newFoot() };
  private lastRoot = new THREE.Vector3();
  private lastYaw = 0;
  private settleWait = 0;
  private wasHold = false;
  /** a foot is in the middle of a step (finish it before walking off) */
  stepping() { return !!(this.feet.l.step?.started || this.feet.r.step?.started); }
  feetReset() {
    for (const s of ['l', 'r'] as const) { const F = this.feet[s]; F.w = 0; F.down = false; F.step = null; }
    this.settleWait = 0.15;
  }
  /** step round on the spot to face yaw1 over dur seconds: the foot on the turning side first, then the other */
  turnSteps(yaw1: number, dur: number) {
    const r = this.root, yaw = r.rotation.y, d = wrapA(yaw1 - yaw);
    // placed somewhere new just now (before this frame's feet ran): forget the old footholds first
    if (r.position.distanceTo(this.lastRoot) > 0.3 || Math.abs(wrapA(yaw - this.lastYaw)) > 0.7) this.feetReset();
    this.lastRoot.copy(r.position); this.lastYaw = yaw; // planned from here: not a jump
    r.updateMatrixWorld(true);
    _m4.copy(r.matrixWorld).invert();
    const lead: 'l' | 'r' = d > 0 ? 'l' : 'r', trail = lead === 'l' ? 'r' : 'l';
    // the lead foot lifts once the stand has blended in a little (it may still be coming down from a walking step)
    const sd = dur * 0.5;
    for (const [s, t0] of [[lead, -dur * 0.12], [trail, -dur * 0.44]] as const) {
      // where that foot stands in his calm stance, at the new heading
      const p1 = this.stance[s].clone().applyAxisAngle(_Y, yaw1).add(r.position);
      this.feet[s].step = { t: t0, dur: sd, p0: new THREE.Vector3(), y0: 0, p1, y1: yaw1, lift: 0.06, started: false };
    }
  }
  private footStep(s: 'l' | 'r', F: Foot, ab: THREE.Vector3, yaw: number, dt: number) {
    const S = F.step!;
    S.t += dt;
    if (S.t < 0) return 0;
    if (!S.started) {
      // start from exactly where the foot is shown (its hold may be partly let go)
      S.started = true;
      if (F.w > 0.001) { S.p0.copy(F.lock); S.y0 = F.yaw; } else { S.p0.copy(ab); S.y0 = yaw; }
      // a step round on the spot swings in an arc about him (in his own turning frame), not straight under him
      S.rel = S.p0.clone().sub(this.root.position).applyAxisAngle(_Y, -yaw); S.ry0 = yaw;
    }
    // the foot lifts first, travels, and sets down last (moving it along the floor read as a slide)
    const u = Math.min(1, S.t / S.dur), ue = THREE.MathUtils.clamp((u - 0.12) / 0.76, 0, 1), e = ue * ue * (3 - 2 * ue);
    if (S.p1 && S.rel && S.ry0 !== undefined) {
      const relEnd = _u2.copy(S.p1).sub(this.root.position).applyAxisAngle(_Y, -S.y1);
      const th = S.ry0 + wrapA(S.y1 - S.ry0) * e;
      F.lock.copy(S.rel).lerp(relEnd, e).applyAxisAngle(_Y, th).add(this.root.position).setY(0);
      F.yaw = S.y0 + wrapA(S.y1 - S.y0) * e;
      F.w = 1; F.down = true;
      if (u >= 1) { F.step = null; this.settleWait = 0.06; }
      const sn = Math.sin(Math.PI * u);
      return S.lift * sn * sn;
    }
    // a step with no fixed target goes to his calm stance (standing) or to where the clip has the foot
    if (!S.p1 && this.footHold) _tg.copy(this.stance[s]).applyAxisAngle(_Y, yaw).add(this.root.position); else _tg.copy(ab);
    const p1x = S.p1 ? S.p1.x : _tg.x, p1z = S.p1 ? S.p1.z : _tg.z, y1 = S.p1 ? S.y1 : yaw;
    F.lock.set(S.p0.x + (p1x - S.p0.x) * e, 0, S.p0.z + (p1z - S.p0.z) * e);
    F.yaw = S.y0 + wrapA(y1 - S.y0) * e;
    F.w = 1;
    F.down = true;
    if (u >= 1) { F.step = null; this.settleWait = 0.06; }
    const sn = Math.sin(Math.PI * u);
    return S.lift * sn * sn; // eases off the floor and back onto it
  }
  private stepFeet(dt: number) {
    this.footK += (this.footOn - this.footK) * (1 - Math.exp(-dt / 0.22)); // feet take hold / let go gently
    const r = this.root, yaw = r.rotation.y;
    // a jump of the whole body (placed somewhere new, out of the car): the old footholds mean nothing
    const dYaw = wrapA(yaw - this.lastYaw);
    const jumped = r.position.distanceTo(this.lastRoot) > 0.3 || Math.abs(dYaw) > 0.7;
    this.lastRoot.copy(r.position); this.lastYaw = yaw;
    // when he turns, a planted foot pivots on its ball (the ball stays put, the leg never winds up): fully while
    // walking round a bend; by half while standing until its own step comes (stepping round on the spot)
    if (jumped || (this.footOn === 0 && this.footK < 0.003)) { this.feetReset(); if (this.footOn === 0) { this.footK = 0; return; } }
    r.updateMatrixWorld(true);
    if (this.footHold && !this.wasHold) this.settleWait = Math.max(this.settleWait, 0.12);
    this.wasHold = this.footHold;
    for (const s of ['l', 'r'] as const) {
      const F = this.feet[s], B = this.bones.get('ball_' + s);
      if (!B) continue;
      const ab = _ab.setFromMatrixPosition(B.matrixWorld);
      let lift = 0, stepping = false;
      // a step still waiting for its turn leaves the foot to the usual hold below
      if (F.step) { lift = this.footStep(s, F, ab, yaw, dt); stepping = !F.step || F.step.started; }
      if (stepping) { /* the step places the foot */ }
      // planted or not: by the height the foot is put at (the idle pose's own feet hang in the air, pointed)
      // standing (footHold) keeps a planted foot planted, but never freezes one that is mid-swing (a walk cut short):
      // that one follows the blend until it comes down
      else if ((this.footHold && F.down) || ab.y + (r.position.y + this.standY - ab.y) * this.idleW - r.position.y < this.contactY) {
        // planted: F.lock/F.yaw already hold where the foot is shown (or, fully let go, it lands where the clip has it)
        if (!F.down && F.w < 0.001) { F.lock.copy(ab); F.yaw = yaw; }
        else if (F.down) F.yaw += dYaw * (!this.footHold ? 1 : F.step && !F.step.started ? 0.5 : 0);
        F.down = true;
        F.w = 1;
      } else {
        // lift-off: keep the foot's offset from where the clip has it and let that offset fade over the swing
        // (fading toward a fixed world point jerked the foot backwards first)
        if (F.down) { F.off.set(F.lock.x - ab.x, 0, F.lock.z - ab.z); F.offYaw = wrapA(F.yaw - yaw); F.down = false; }
        F.w = Math.max(0, F.w - dt / 0.4); // may still be under way at the next touch-down: it lands where it is shown
        const kw = F.w * F.w * (3 - 2 * F.w);
        F.lock.set(ab.x + F.off.x * kw, 0, ab.z + F.off.z * kw);
        F.yaw = yaw + F.offYaw * kw;
      }
      const k = stepping ? 1 : F.w * F.w * (3 - 2 * F.w);
      // standing in the calm idle: the foot flat on the floor (that pose's own feet point down, in the air)
      const flat = this.idleW;
      if (k < 0.001 && lift === 0 && flat < 0.001) continue;
      const T = this.bones.get('thigh_' + s)!, C = this.bones.get('calf_' + s)!, Fb = this.bones.get('foot_' + s)!;
      _q0.copy(T.quaternion); _q1.copy(C.quaternion); _q2.copy(Fb.quaternion);
      const fy = ab.y + (r.position.y + this.standY - ab.y) * flat;
      if (F.w > 0.001 || stepping) _tg.set(F.lock.x, fy + lift, F.lock.z); else _tg.set(ab.x, fy + lift, ab.z);
      this.legIK(s, _tg, F.w > 0.001 || stepping ? wrapA(F.yaw - yaw) : 0, flat);
      // the sole never goes into the floor (a rigid shoe rolls onto its toe instead of bending)
      const S = this.sole[s];
      if (S.length) {
        let lo = 9;
        for (const q of S) lo = Math.min(lo, _u1.copy(q).applyMatrix4(Fb.matrixWorld).y);
        const under = r.position.y + 0.001 - lo;
        if (under > 0.0005) { _tg.copy(_ab.setFromMatrixPosition(this.bones.get('ball_' + s)!.matrixWorld)); _tg.y += under; this.legIK(s, _tg, 0, 0); }
      }
      // fade the whole correction in and out with the feet (no snap when a seat, the bed or a clip takes the legs)
      if (this.footK < 0.999) {
        T.quaternion.copy(_q0.slerp(T.quaternion, this.footK)); C.quaternion.copy(_q1.slerp(C.quaternion, this.footK)); Fb.quaternion.copy(_q2.slerp(Fb.quaternion, this.footK));
        T.updateMatrixWorld(true);
      }
    }
    // standing still: a foot left out of place (after a stop, a turn of the body) steps back under him, one at a time
    if (this.footHold && this.footK > 0.8 && !this.feet.l.step && !this.feet.r.step) {
      this.settleWait -= dt;
      if (this.settleWait <= 0) {
        let best: 'l' | 'r' | null = null, bestE = 1;
        for (const s of ['l', 'r'] as const) {
          const F = this.feet[s], B = this.bones.get('ball_' + s);
          if (!B) continue;
          const ab = _ab.copy(this.stance[s]).applyAxisAngle(_Y, yaw).add(r.position);
          const e = Math.max(Math.hypot(F.lock.x - ab.x, F.lock.z - ab.z) / 0.03, Math.abs(wrapA(F.yaw - yaw)) / 0.22);
          if (e > bestE) { bestE = e; best = s; }
        }
        if (best) this.feet[best].step = { t: 0, dur: 0.4, p0: new THREE.Vector3(), y0: 0, p1: null, y1: 0, lift: 0.04, started: false };
      }
    }
  }
  // two-bone leg IK: the ball of the foot to a world point, the foot turned about the vertical by yawOff
  private legIK(s: 'l' | 'r', ball: THREE.Vector3, yawOff: number, flat: number) {
    const T = this.bones.get('thigh_' + s), C = this.bones.get('calf_' + s), F = this.bones.get('foot_' + s), B = this.bones.get('ball_' + s);
    if (!T || !C || !F || !B) return;
    const h = _h.setFromMatrixPosition(T.matrixWorld), k = _k.setFromMatrixPosition(C.matrixWorld);
    const a = _a.setFromMatrixPosition(F.matrixWorld), b = _b.setFromMatrixPosition(B.matrixWorld);
    worldQ(F, _qF);
    // the foot's new world orientation: the clip's (or flat on the floor, by 'flat'), turned about the vertical by yawOff
    _qY.setFromAxisAngle(_Y, yawOff);
    _qp.copy(this.root.quaternion).multiply(this.flatQ[s]);
    _qd.copy(_qF).slerp(_qp, flat);
    const rel = _rel.subVectors(b, a).applyQuaternion(_qC.copy(_qF).invert()).applyQuaternion(_qd).applyQuaternion(_qY);
    _qY.multiply(_qd); // full target orientation
    const at = _at.subVectors(ball, rel);
    const la = k.distanceTo(h), lb = a.distanceTo(k);
    const dv = _dv.subVectors(at, h), len = dv.length();
    if (len < 1e-4) return;
    // soft reach: near full stretch the leg eases toward straight instead of snapping (a knee near straight turns
    // ~18° for 1 cm, so a hard limit popped it whenever a target crossed it)
    const max = la + lb - 0.002, SOFT = 0.035;
    const dist = len < max - SOFT ? Math.max(0.08, len) : max - SOFT * Math.exp(-(len - (max - SOFT)) / SOFT);
    const dir = dv.multiplyScalar(1 / len);
    // the knee points where the clip's thigh says it does (the knee is a hinge fixed in the thigh): smooth through
    // every blend, defined even for a straight leg (the knee position's offset is noise there), and a zero
    // correction gives back the clip. Never from the foot's pitch (a foot pointing down at toe-off flipped it).
    const pole = _pl.copy(this.kneeFwd[s]).applyQuaternion(worldQ(T, _qp));
    pole.addScaledVector(dir, -pole.dot(dir));
    if (pole.lengthSq() < 1e-8) { const hd = this.root.rotation.y + yawOff; pole.set(Math.sin(hd), 0, Math.cos(hd)).addScaledVector(dir, -Math.sin(hd) * dir.x - Math.cos(hd) * dir.z); }
    pole.normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), hh = Math.sqrt(Math.max(0, la * la - x * x));
    const k2 = _k2.copy(h).addScaledVector(dir, x).addScaledVector(pole, hh);
    turnBone(T, _u1.subVectors(k, h), _u2.subVectors(k2, h));
    T.updateMatrixWorld(true);
    const k3 = _k.setFromMatrixPosition(C.matrixWorld), a3 = _a.setFromMatrixPosition(F.matrixWorld);
    const tgt = _at.copy(h).addScaledVector(dir, dist);
    turnBone(C, _u1.subVectors(a3, k3), _u2.subVectors(tgt, k3));
    C.updateMatrixWorld(true);
    // the foot takes its target world orientation (_qY; turnBone does not touch it)
    worldQ(C, _qC);
    F.quaternion.copy(_qC.invert().multiply(_qY));
    F.updateMatrixWorld(true);
  }

  // Sneakers, measured from the foot itself: every vertex that moves with the foot gives the shoe its length,
  // width and toe-box height, so the shoe hugs the foot. Built in the mesh's bind space, then moved into the foot
  // bone's space through the skeleton's inverse bind matrix, so it follows any animation exactly.
  footCut = 0.06;
  sole: Record<'l' | 'r', THREE.Vector3[]> = { l: [], r: [] };
  shoes: Partial<Record<'l' | 'r', THREE.Mesh>> = {};
  private addSneakers(_L: ReturnType<typeof landmarks>, upper: THREE.Color, sole: THREE.Color) {
    const body = this.body;
    const geo = body.geometry;
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    const si = geo.getAttribute('skinIndex') as THREE.BufferAttribute;
    const sw = geo.getAttribute('skinWeight') as THREE.BufferAttribute;
    const bones = body.skeleton.bones, inv = body.skeleton.boneInverses;
    const bindAt = (i: number) => new THREE.Vector3().setFromMatrixPosition(inv[i].clone().invert());
    const SOLE = 0.021; // a normal sneaker sole is about 2 cm
    let collarMax = 0;
    const made: { mesh: THREE.Mesh; bone: THREE.Bone }[] = [];
    for (const side of ['l', 'r']) {
      const fi = bones.findIndex((b) => b.name === 'foot_' + side);
      const bi = bones.findIndex((b) => b.name === 'ball_' + side);
      if (fi < 0 || bi < 0) continue;
      const own = new Set<number>();
      bones.forEach((b, i) => { if (/^(foot|ball)/.test(b.name) && b.name.endsWith('_' + side)) own.add(i); });
      const A = bindAt(fi), B = bindAt(bi);
      const f = new THREE.Vector3(B.x - A.x, 0, B.z - A.z).normalize();
      const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize();
      // the foot's own vertices, in a frame along the foot: s = along, q = across, y = up
      const P: { s: number; q: number; y: number }[] = [];
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        let w = 0;
        for (let k = 0; k < 4; k++) if (own.has(si.getComponent(i, k))) w += sw.getComponent(i, k);
        if (w < 0.5) continue;
        v.fromBufferAttribute(pos, i).applyMatrix4(body.bindMatrix);
        P.push({ s: (v.x - A.x) * f.x + (v.z - A.z) * f.z, q: (v.x - A.x) * r.x + (v.z - A.z) * r.z, y: v.y });
      }
      if (P.length < 20) continue;
      const sMin = Math.min(...P.map((p) => p.s)) - 0.01, sMax = Math.max(...P.map((p) => p.s)) + 0.014;
      const ankleY = A.y;
      const collar = ankleY + 0.004; // a low-top: the collar sits just under the ankle bone
      collarMax = Math.max(collarMax, collar);
      // per-slice outline of the foot
      const N = 26;
      const qa: number[] = [], qb: number[] = [], top: number[] = [];
      for (let j = 0; j < N; j++) {
        const s0 = sMin + ((sMax - sMin) * j) / (N - 1), ds = (sMax - sMin) / (N - 1);
        let lo = Infinity, hi = -Infinity, ty = 0;
        for (const p of P) if (Math.abs(p.s - s0) < ds * 0.9 && p.y < collar + 0.02) { lo = Math.min(lo, p.q); hi = Math.max(hi, p.q); ty = Math.max(ty, p.y); }
        qa.push(lo); qb.push(hi); top.push(ty);
      }
      // fill gaps at the very ends, then smooth so the shoe has clean lines
      for (let j = 0; j < N; j++) if (!isFinite(qa[j])) { const k = j < N / 2 ? qa.findIndex(isFinite) : N - 1 - [...qa].reverse().findIndex(isFinite); qa[j] = qa[k]; qb[j] = qb[k]; top[j] = top[k]; }
      const smooth = (a: number[], n: number) => { for (let it = 0; it < n; it++) { const c = a.slice(); for (let j = 1; j < N - 1; j++) a[j] = (c[j - 1] + c[j] * 2 + c[j + 1]) / 4; } };
      smooth(qa, 3); smooth(qb, 3); smooth(top, 4);
      const toMesh = (s0: number, q: number, y: number) => new THREE.Vector3(A.x + f.x * s0 + r.x * q, y, A.z + f.z * s0 + r.z * q);
      const end = (t: number) => {
        // round the heel and the toe: 1 in the middle, easing to 0 at both tips
        const h = Math.min(1, t / 0.1), e = Math.min(1, (1 - t) / 0.16);
        return Math.sqrt(Math.max(0, 1 - (1 - h) * (1 - h))) * Math.sqrt(Math.max(0, 1 - (1 - e) * (1 - e)));
      };
      const lift = (t: number) => (t > 0.82 ? ((t - 0.82) / 0.18) ** 2 * 0.007 : 0); // a little toe spring
      // ---- upper: a lofted tube around the foot, flattened onto the sole ----
      const M = 20;
      const up: number[] = [], col: number[] = [], idx: number[] = [];
      const cU = upper, cS = sole, cTrim = upper.clone().lerp(new THREE.Color('#000000'), 0.14), lum = upper.r * 0.3 + upper.g * 0.59 + upper.b * 0.11, cLace = upper.clone().lerp(new THREE.Color(lum > 0.6 ? '#9aa0ad' : '#f4f4f4'), 0.75);
      const ring = (j: number) => {
        const t = j / (N - 1), e = Math.max(0.04, end(t));
        const mid = (qa[j] + qb[j]) / 2, hw = ((qb[j] - qa[j]) / 2 + 0.008) * (0.35 + 0.65 * e);
        const toeBox = Math.max(top[j] + 0.009, SOLE + 0.038);
        const tp = (t < 0.42 ? collar : Math.min(collar, toeBox)) * (0.55 + 0.45 * e) + SOLE * (1 - (0.55 + 0.45 * e));
        const bt = SOLE - 0.003;
        for (let i = 0; i < M; i++) {
          const a = (i / M) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
          // upper half: a soft dome; lower half: straight down onto the sole
          const y = sn >= 0 ? bt + (tp - bt) * Math.pow(sn, 0.7) : bt;
          const w = sn >= 0 ? c : Math.sign(c) * 1;
          const p = toMesh(sMin + (sMax - sMin) * t, mid + hw * w, y + lift(t));
          up.push(p.x, p.y, p.z);
          // colour: rubber foxing along the bottom, darker heel counter, light laces on the instep
          const k = t < 0.18 && y > SOLE + 0.006 && y < tp - 0.01 ? cTrim : cU; // a slightly darker heel counter
          col.push(k.r, k.g, k.b);
        }
      };
      for (let j = 0; j < N; j++) ring(j);
      for (let j = 0; j < N - 1; j++) for (let i = 0; i < M; i++) {
        const a = j * M + i, b = j * M + ((i + 1) % M), c = (j + 1) * M + i, d = (j + 1) * M + ((i + 1) % M);
        idx.push(a, c, b, b, c, d);
      }
      // laces: short bars across the instep, sitting on the top of the upper
      for (const t of [0.47, 0.53, 0.59, 0.65]) {
        const j = Math.round(t * (N - 1)), e = Math.max(0.04, end(t));
        const mid = (qa[j] + qb[j]) / 2, hw = ((qb[j] - qa[j]) / 2 + 0.008) * (0.35 + 0.65 * e) * 0.42;
        const toeBox = Math.max(top[j] + 0.009, SOLE + 0.038);
        const tp = (t < 0.42 ? collar : Math.min(collar, toeBox)) * (0.55 + 0.45 * e) + SOLE * (1 - (0.55 + 0.45 * e));
        const s0 = sMin + (sMax - sMin) * t, y0 = tp + lift(t) + 0.0012, th = 0.0035, wd = 0.0045;
        const corners = [[-wd, -hw, 0], [wd, -hw, 0], [wd, hw, 0], [-wd, hw, 0], [-wd, -hw, th], [wd, -hw, th], [wd, hw, th], [-wd, hw, th]]
          .map(([ds, dq, dy]) => toMesh(s0 + ds, mid + dq, y0 + dy - Math.abs(dq) * 0.35));
        const base = up.length / 3;
        for (const c of corners) { up.push(c.x, c.y, c.z); col.push(cLace.r, cLace.g, cLace.b); }
        for (const [a1, b1, c1, d1] of [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) idx.push(base + a1, base + b1, base + c1, base + a1, base + c1, base + d1);
      }
      // close both ends with a fan
      for (const [j, flip] of [[0, true], [N - 1, false]] as const) {
        let cx = 0, cy = 0, cz = 0;
        for (let i = 0; i < M; i++) { cx += up[(j * M + i) * 3]; cy += up[(j * M + i) * 3 + 1]; cz += up[(j * M + i) * 3 + 2]; }
        const ci = up.length / 3;
        up.push(cx / M, cy / M, cz / M); col.push(cU.r, cU.g, cU.b);
        for (let i = 0; i < M; i++) { const a = j * M + i, b = j * M + ((i + 1) % M); if (flip) idx.push(ci, a, b); else idx.push(ci, b, a); }
      }
      // ---- sole: the foot's outline, a touch wider, extruded with rounded edges ----
      const shape = new THREE.Shape();
      const outline: [number, number][] = [];
      for (let j = 0; j < N; j++) { const t = j / (N - 1), e = Math.max(0.04, end(t)); const mid = (qa[j] + qb[j]) / 2, hw = ((qb[j] - qa[j]) / 2 + 0.012) * (0.35 + 0.65 * e); outline.push([sMin + (sMax - sMin) * t, mid - hw]); }
      for (let j = N - 1; j >= 0; j--) { const t = j / (N - 1), e = Math.max(0.04, end(t)); const mid = (qa[j] + qb[j]) / 2, hw = ((qb[j] - qa[j]) / 2 + 0.012) * (0.35 + 0.65 * e); outline.push([sMin + (sMax - sMin) * t, mid + hw]); }
      outline.forEach(([a, b], i) => (i ? shape.lineTo(a, b) : shape.moveTo(a, b)));
      const sg = new THREE.ExtrudeGeometry(shape, { depth: SOLE - 0.008, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.0035, bevelSegments: 2, curveSegments: 4 });
      const sp = sg.getAttribute('position') as THREE.BufferAttribute;
      const span = sMax - sMin;
      for (let i = 0; i < sp.count; i++) {
        const a = sp.getX(i), b = sp.getY(i), z = sp.getZ(i);
        const p = toMesh(a, b, z + 0.004 + lift((a - sMin) / span));
        sp.setXYZ(i, p.x, p.y, p.z);
      }
      sg.computeVertexNormals();
      const sc = new Float32Array(sp.count * 3);
      for (let i = 0; i < sp.count; i++) { sc[i * 3] = cS.r; sc[i * 3 + 1] = cS.g; sc[i * 3 + 2] = cS.b; }
      sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
      const ug = new THREE.BufferGeometry();
      ug.setAttribute('position', new THREE.Float32BufferAttribute(up, 3));
      ug.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      ug.setIndex(idx);
      ug.computeVertexNormals();
      // one mesh per shoe, moved from bind space into the foot bone's own space
      const merged = mergeTwo(sg.index ? sg.toNonIndexed() : sg, ug.toNonIndexed());
      merged.applyMatrix4(inv[fi]);
      const mesh = new THREE.Mesh(merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      made.push({ mesh, bone: bones[fi] });
      // the bottom of the sole at the heel, the ball and the toe, in the foot bone's space (keeps the sole out of the floor)
      const mq = (qa[Math.round(0.7 * (N - 1))] + qb[Math.round(0.7 * (N - 1))]) / 2;
      this.sole[side as 'l' | 'r'] = [toMesh(sMin + 0.01, (qa[0] + qb[0]) / 2, 0), toMesh(sMin + (sMax - sMin) * 0.7, mq, 0), toMesh(sMax - 0.005, (qa[N - 1] + qb[N - 1]) / 2, lift(1))].map((p) => p.applyMatrix4(inv[fi]));
      this.shoes[side as 'l' | 'r'] = mesh;
    }
    // bind-space vertices are relative to the skinned mesh: put the shoe under the bone with no extra offset
    for (const m of made) m.bone.add(m.mesh);
    (globalThis as unknown as { __bind: number[] }).__bind = body.bindMatrix.elements.slice();
    this.footCut = collarMax - 0.006;
    const u = (body.material as THREE.Material).userData;
    if (u.uFootCut) u.uFootCut.value = this.footCut;
    if (u.uSock) u.uSock.value = this.footCut + 0.075;
    this.shoesWorn = true;
    if (this.floorPair) { this.floorPair.removeFromParent(); this.floorPair.geometry.dispose(); this.floorPair = null; }
  }

  // ---- shoes off for bed: the pair is set down on the floor where his feet stand, he is in his socks ----
  shoesWorn = true;
  floorPair: THREE.Mesh | null = null;
  /** take the shoes off where his feet are now: one static mesh for the pair, set flat on the floor (y = floorY) */
  takeOffShoes(parent: THREE.Object3D, floorY = 0) {
    const L = this.shoes.l, R = this.shoes.r;
    if (!this.shoesWorn || !L || !R) return null;
    this.root.updateMatrixWorld(true);
    const parts: THREE.BufferGeometry[] = [];
    for (const [sd, m] of [['l', L], ['r', R]] as const) {
      const F = this.bones.get('foot_' + sd)!, S = this.sole[sd];
      // heading of the shoe now (heel to toe), and the shoe flat on the floor turned to that heading
      const heel = S[0].clone().applyMatrix4(F.matrixWorld), toe = S[2].clone().applyMatrix4(F.matrixWorld);
      const flat = this.root.quaternion.clone().multiply(this.flatQ[sd]);
      const h0 = S[0].clone().applyQuaternion(flat), t0 = S[2].clone().applyQuaternion(flat);
      const turn = new THREE.Quaternion().setFromAxisAngle(_Y, Math.atan2(toe.x - heel.x, toe.z - heel.z) - Math.atan2(t0.x - h0.x, t0.z - h0.z));
      const q = turn.multiply(flat);
      const g = m.geometry.clone().applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));
      // lowest point of the sole just on the floor; the heel where it is now
      g.computeBoundingBox();
      const hNow = S[0].clone().applyQuaternion(q);
      g.translate(heel.x - hNow.x, floorY + 0.002 - g.boundingBox!.min.y, heel.z - hNow.z);
      parts.push(g);
    }
    const pair = new THREE.Mesh(mergeTwo(parts[0], parts[1]), L.material);
    parts.forEach((g) => g.dispose());
    pair.castShadow = pair.receiveShadow = true;
    pair.userData.shoes = true;
    parent.add(pair);
    this.floorPair = pair;
    this.wearShoes(false);
    return pair;
  }
  /** put the shoes back on (the pair on the floor goes) */
  putOnShoes() {
    if (this.shoesWorn) return;
    if (this.floorPair) { this.floorPair.removeFromParent(); this.floorPair.geometry.dispose(); this.floorPair = null; }
    this.wearShoes(true);
  }
  private wearShoes(on: boolean) {
    this.shoesWorn = on;
    for (const m of [this.shoes.l, this.shoes.r]) if (m) m.visible = on;
    const u = (this.body.material as THREE.Material).userData;
    if (u.uFootCut) u.uFootCut.value = on ? this.footCut : -1; // in socks: the whole foot shows
  }

  setHead(s: number) {
    const h = this.bones.get('Head');
    if (h) h.scale.setScalar(s);
  }

  play(name: string, fade = 0.25, once = false) {
    const a = this.actions.get(name);
    if (!a || a === this.current) return a;
    a.reset();
    a.setEffectiveWeight(1); // reset() keeps the weight, and mix() may have left it at 0
    a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    a.clampWhenFinished = once;
    a.enabled = true;
    a.play();
    // a clip left playing by an interrupted mix() (e.g. getting out of bed cut short) must not keep blending in
    this.actions.forEach((x) => { if (x !== a && x !== this.current && x.isRunning() && x.getEffectiveWeight() > 0) { if (fade > 0) x.fadeOut(fade); else x.stop(); } });
    if (this.current && fade > 0) this.current.crossFadeTo(a, fade, false);
    else if (this.current) this.current.stop();
    this.current = a;
    return a;
  }

  /** hold two clips mixed by w (0 = a, 1 = b), for moves the game drives itself frame by frame (lying down,
   * sitting up); any other clip still playing is let go */
  mix(a: string, b: string, w: number) {
    const A = this.actions.get(a), B = this.actions.get(b);
    if (!A || !B) return;
    for (const x of [A, B]) {
      if (!x.isRunning()) { x.reset(); x.setLoop(THREE.LoopRepeat, Infinity); x.clampWhenFinished = false; x.play(); }
      x.stopFading();
      x.enabled = true;
    }
    this.actions.forEach((x) => { if (x !== A && x !== B && x.isRunning()) { x.stopFading(); x.stop(); } });
    A.setEffectiveWeight(1 - w);
    B.setEffectiveWeight(w);
    this.current = w >= 0.5 ? B : A;
    if (w <= 0) B.stop();
    if (w >= 1) A.stop();
  }

  relax = 0.8; // 0 = clip as authored, 1 = straight open hands
  // ---- holding things and bringing them to the mouth ----
  grip = 0; // 0..1 the right hand closes around what it holds
  carry = 0; // 0..1 the right arm holds a drink in front of the waist (elbow bent, can upright)
  reach = 0; // 0..1 from the carry pose up to the mouth
  sip = 0; // 0..1 how far the held drink tips at the lips
  held: THREE.Object3D | null = null;
  heldTop = new THREE.Vector3(0, 0.06, 0); // the drinking end of the held object, in its own space
  private hand: null | {
    pos: THREE.Vector3; quat: THREE.Quaternion; // where a 3.3 cm cylinder sits in the closed hand (hand-bone space)
    curl: { bone: string; axis: THREE.Vector3; angle: number }[];
  } = null;
  private mouth: THREE.Vector3 | null = null; // lips, in head-bone space
  private measureHandAndMouth() {
    const body = this.body, bones = body.skeleton.bones, inv = body.skeleton.boneInverses;
    const idx = (n: string) => bones.findIndex((b) => b.name === n);
    const at = (n: string) => { const i = idx(n); return i < 0 ? null : new THREE.Vector3().setFromMatrixPosition(inv[i].clone().invert()); };
    const rotInv = (n: string) => { const i = idx(n); const q = new THREE.Quaternion(); inv[i].decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
    // the mouth: centre of the lip vertices (found by their place on the face texture)
    const geo = body.geometry, pos = geo.getAttribute('position') as THREE.BufferAttribute, uv = geo.getAttribute('uv') as THREE.BufferAttribute;
    const c = new THREE.Vector3(); let n = 0; const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) { const u = uv.getX(i), w = uv.getY(i); if (u > 0.15 && u < 0.22 && w > 0.245 && w < 0.285) { c.add(v.fromBufferAttribute(pos, i).applyMatrix4(body.bindMatrix)); n++; } }
    const hi = idx('Head');
    this.mouth = n > 5 && hi >= 0 ? c.multiplyScalar(1 / n).applyMatrix4(inv[hi]) : null;
    // the right hand: wrist, knuckles and palm direction in bind space
    const W = at('hand_r'), M = at('middle_01_r'), I = at('index_01_r'), P = at('pinky_01_r');
    if (!W || !M || !I || !P) { this.hand = null; return; }
    const d = M.clone().sub(W).normalize(); // along the fingers
    const u = I.clone().sub(P).normalize(); // across the palm, pinky -> index
    let nrm = new THREE.Vector3().crossVectors(d, u).normalize();
    if (nrm.y > 0) nrm.negate(); // in the bind pose the palms face down
    const C = W.clone().lerp(M, 0.78).addScaledVector(nrm, 0.033 + 0.011);
    const hq = rotInv('hand_r');
    const pos2 = C.clone().applyMatrix4(inv[idx('hand_r')]);
    const qWorld = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u); // cylinder axis along the palm width, top at the index side
    const quat = hq.clone().multiply(qWorld);
    // finger curls: each segment rotates around the palm-width axis toward the palm
    const sign = Math.sign(new THREE.Vector3().crossVectors(u, d).dot(nrm)) || 1;
    const curl: { bone: string; axis: THREE.Vector3; angle: number }[] = [];
    for (const f of ['index', 'middle', 'ring', 'pinky']) [72, 62, 40].forEach((deg, k) => {
      const name = `${f}_0${k + 1}_r`; if (idx(name) < 0) return;
      curl.push({ bone: name, axis: u.clone().applyQuaternion(rotInv(name)).normalize(), angle: sign * THREE.MathUtils.degToRad(deg) });
    });
    // the thumb closes over the other side
    [['thumb_01_r', 18], ['thumb_02_r', 30], ['thumb_03_r', 25]].forEach(([name, deg]) => {
      if (idx(name as string) < 0) return;
      curl.push({ bone: name as string, axis: d.clone().applyQuaternion(rotInv(name as string)).normalize(), angle: -sign * THREE.MathUtils.degToRad(deg as number) });
    });
    this.hand = { pos: pos2, quat, curl };
  }
  /** where to put something held in the right hand (hand-bone space), for a cylinder of radius r */
  holdPose(r = 0.033) {
    if (!this.hand) return { pos: new THREE.Vector3(0, 0.09, 0.04), quat: new THREE.Quaternion() };
    return { pos: this.hand.pos.clone(), quat: this.hand.quat.clone(), r };
  }
  // two-bone IK for the right arm toward the mouth, blended over the animation by `reach`
  private tmp = { a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), q: new THREE.Quaternion(), q2: new THREE.Quaternion() };
  private reachToMouth() {
    const S = this.bones.get('upperarm_r'), E = this.bones.get('lowerarm_r'), H = this.bones.get('hand_r'), head = this.bones.get('Head');
    if (!S || !E || !H || !head || !this.mouth || !this.held) return;
    const k = Math.max(this.carry, this.reach), up = this.reach;
    const keep = [S.quaternion.clone(), E.quaternion.clone(), H.quaternion.clone()];
    this.root.updateMatrixWorld(true);
    const wp = (o: THREE.Object3D) => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    const wq = (o: THREE.Object3D) => o.getWorldQuaternion(new THREE.Quaternion());
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(wq(this.root)).setY(0).normalize();
    const mouthAt = head.localToWorld(this.mouth.clone()).addScaledVector(fwd, 0.012);
    // the carry spot: in front of the waist on the right side, can upright
    const sh = wp(S), outSide = sh.clone().sub(wp(this.bones.get('neck_01') || head)).setY(0).normalize();
    const carryAt = sh.clone().add(new THREE.Vector3(0, -0.36, 0)).addScaledVector(fwd, 0.3).addScaledVector(outSide, -0.02);
    const ez = up * up * (3 - 2 * up);
    const mouth = carryAt.lerp(mouthAt, ez);
    // 1) the can's axis: upright while carried, tipped toward the face (bottom up) while sipping
    const a = THREE.MathUtils.degToRad((62 + 48 * this.sip) * ez);
    const want = new THREE.Vector3(0, Math.cos(a), 0).addScaledVector(fwd, -Math.sin(a)).normalize();
    const heldQ = wq(this.held);
    const axisNow = new THREE.Vector3(0, 1, 0).applyQuaternion(heldQ);
    const fix = new THREE.Quaternion().setFromUnitVectors(axisNow, want);
    const handQ = fix.multiply(wq(H)); // target world rotation of the hand
    // 2) wrist target: so the can's top lands on the lips
    const topInHand = this.held.position.clone().add(this.heldTop.clone().applyQuaternion(this.held.quaternion));
    const target = mouth.clone().sub(topInHand.applyQuaternion(handQ));
    // 3) two-bone solve with the elbow down and out
    const s = wp(S), e = wp(E), w = wp(H);
    const la = s.distanceTo(e), lb = e.distanceTo(w);
    const dv = target.clone().sub(s); const dist = THREE.MathUtils.clamp(dv.length(), 0.05, la + lb - 0.002); const dir = dv.normalize();
    const out = s.clone().sub(wp(this.bones.get('neck_01') || head)).setY(0).normalize();
    const pole = out.multiplyScalar(0.55).add(new THREE.Vector3(0, -1, 0)).addScaledVector(fwd, -0.1);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, la * la - x * x));
    const e2 = s.clone().addScaledVector(dir, x).addScaledVector(pole, h);
    const turn = (bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) => {
      const q = new THREE.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const parentQ = bone.parent ? wq(bone.parent) : new THREE.Quaternion();
      const world = q.multiply(wq(bone));
      bone.quaternion.copy(parentQ.invert().multiply(world));
      bone.updateMatrixWorld(true);
    };
    turn(S, e.clone().sub(s), e2.clone().sub(s));
    const e3 = wp(E), w3 = wp(H);
    turn(E, w3.clone().sub(e3), target.clone().sub(e3));
    const parentQ = wq(E).invert();
    H.quaternion.copy(parentQ.multiply(handQ));
    // blend with the animated pose
    S.quaternion.copy(keep[0].slerp(S.quaternion, k));
    E.quaternion.copy(keep[1].slerp(E.quaternion, k));
    H.quaternion.copy(keep[2].slerp(H.quaternion, k));
  }
  // ---- hands placed in the world: a two-bone solve per arm (typing on a keyboard, a hand resting on the belly
  // in bed, hands on a pan). Each target is a wrist position in world space plus an elbow direction; w blends.
  // keep: 'world' holds the hand's orientation in the world (palms stay down on a keyboard), 'arm' lets it follow
  // the forearm (a hand resting on the belly); handQ, when set, is the hand's world orientation to use instead
  // lay: when set, the hand is laid flat (fingers level, sloping by this much, knuckles side by side) on a surface
  // surf: when set, the hand rests on a surface at this height: fingers straightened, no fingertip below it
  arms: Record<'l' | 'r', { at: THREE.Vector3; pole: THREE.Vector3; w: number; keep: 'world' | 'arm'; handQ: THREE.Quaternion | null; lay: number | null; surf?: number | null }> = {
    l: { at: new THREE.Vector3(), pole: new THREE.Vector3(1, -1, 0), w: 0, keep: 'arm', handQ: null, lay: null, surf: null },
    r: { at: new THREE.Vector3(), pole: new THREE.Vector3(-1, -1, 0), w: 0, keep: 'arm', handQ: null, lay: null, surf: null },
  };
  private armTo(side: 'l' | 'r') {
    const A = this.arms[side];
    if (A.w < 0.001) return;
    const S = this.bones.get('upperarm_' + side), E = this.bones.get('lowerarm_' + side), H = this.bones.get('hand_' + side);
    if (!S || !E || !H) return;
    const keep = [S.quaternion.clone(), E.quaternion.clone(), H.quaternion.clone()];
    const handW = H.getWorldQuaternion(new THREE.Quaternion());
    S.updateMatrixWorld(true);
    const wp = (o: THREE.Object3D) => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    const wq = (o: THREE.Object3D) => o.getWorldQuaternion(new THREE.Quaternion());
    const s = wp(S), e = wp(E), w = wp(H);
    const la = s.distanceTo(e), lb = e.distanceTo(w);
    const dv = A.at.clone().sub(s);
    const dist = THREE.MathUtils.clamp(dv.length(), 0.05, la + lb - 0.004);
    const dir = dv.normalize();
    const pole = A.pole.clone().addScaledVector(dir, -A.pole.dot(dir)).normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, la * la - x * x));
    const e2 = s.clone().addScaledVector(dir, x).addScaledVector(pole, h);
    const tgt = s.clone().addScaledVector(dir, dist);
    const turn = (bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) => {
      const q = new THREE.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const world = q.multiply(wq(bone));
      bone.quaternion.copy((bone.parent ? wq(bone.parent) : new THREE.Quaternion()).invert().multiply(world));
      bone.updateMatrixWorld(true);
    };
    turn(S, e.clone().sub(s), e2.clone().sub(s));
    const e3 = wp(E);
    turn(E, wp(H).sub(e3), tgt.clone().sub(e3));
    if (A.handQ) H.quaternion.copy(wq(E).invert().multiply(A.handQ));
    else if (A.keep === 'world') H.quaternion.copy(wq(E).invert().multiply(handW));
    if (A.lay !== null) {
      // lay the hand flat: fingers level (with the given slope), then roll so the knuckles line up side by side
      const mid = this.bones.get('middle_01_' + side), ix = this.bones.get('index_01_' + side), pk = this.bones.get('pinky_01_' + side);
      if (mid && ix && pk) {
        H.updateMatrixWorld(true);
        const hw = wp(H), fing = wp(mid).sub(hw).normalize();
        const want = fing.clone().setY(0);
        if (want.lengthSq() > 1e-4) {
          want.normalize().setY(A.lay).normalize();
          const q1 = new THREE.Quaternion().setFromUnitVectors(fing, want);
          const side3 = wp(ix).sub(wp(pk)).applyQuaternion(q1);
          const flat = side3.clone().addScaledVector(want, -side3.dot(want));
          const level = flat.clone().setY(0).addScaledVector(want, -flat.clone().setY(0).dot(want));
          let q2 = new THREE.Quaternion();
          if (flat.lengthSq() > 1e-6 && level.lengthSq() > 1e-6) q2 = new THREE.Quaternion().setFromUnitVectors(flat.normalize(), level.normalize());
          const worldNow = q2.multiply(q1).multiply(wq(H));
          H.quaternion.copy(wq(E).invert().multiply(worldNow));
        }
      }
    }
    S.quaternion.copy(keep[0].slerp(S.quaternion, A.w));
    E.quaternion.copy(keep[1].slerp(E.quaternion, A.w));
    H.quaternion.copy(keep[2].slerp(H.quaternion, A.w));
    S.updateMatrixWorld(true);
    if (A.surf !== null && A.surf !== undefined) this.restFingers(side, A.surf, A.w);
  }
  // a hand lying on a surface: the fingers lie out (not curled into it), and no fingertip goes below the surface
  private restFingers(side: 'l' | 'r', surf: number, w: number) {
    for (const f of ['thumb', 'index', 'middle', 'ring', 'pinky']) {
      for (const k of [1, 2, 3]) { const b = this.bones.get(`${f}_0${k}_${side}`), q = this.rest.get(`${f}_0${k}_${side}`); if (b && q) b.quaternion.slerp(q, 0.85 * w); }
      const base = this.bones.get(`${f}_01_${side}`), tip = this.bones.get(`${f}_04_leaf_${side}`);
      if (!base || !tip) continue;
      base.updateMatrixWorld(true);
      const K = _h.setFromMatrixPosition(base.matrixWorld), T = _k.setFromMatrixPosition(tip.matrixWorld);
      const d = _dv.subVectors(T, K), L = d.length(), want = surf + 0.011; // the pad of the finger under the bone
      if (L < 1e-4 || T.y >= want) continue;
      const now = Math.asin(THREE.MathUtils.clamp(d.y / L, -1, 1)), to = Math.asin(THREE.MathUtils.clamp((want - K.y) / L, -1, 1));
      const ax = _u1.set(d.z, 0, -d.x);
      if (ax.lengthSq() < 1e-8) continue;
      ax.normalize();
      // rotate the finger up about a level axis across it (world), as an offset on its base bone
      _qd.setFromAxisAngle(ax, -(to - now) * w);
      worldQ(base, _qC); _qd.multiply(_qC);
      worldQ(base.parent!, _qp); base.quaternion.copy(_qp.invert().multiply(_qd));
      base.updateMatrixWorld(true);
    }
  }
  // ---- gaze: his head and neck turn toward what he is doing or what moves near him ----
  // The world sets `gazeAt` (a point, or null). The point he looks at glides after it; the head's yaw and pitch
  // offsets ease toward it (time constant GAZE_TAU) and are applied fresh each frame on top of the clip (every bone
  // is restored to the clip first), split neck 40 % / head 60 %, within yaw ±70° of his chest and pitch -30..+20°.
  gazeAt: THREE.Vector3 | null = null;
  lookW = 0;
  static GAZE_TAU = 0.2;
  private gYaw = 0;
  private gPitch = 0;
  private gPt = new THREE.Vector3();
  private gRaw = new THREE.Vector3();
  private gVel = new THREE.Vector3();
  private gHas = false;
  private headFwd = new THREE.Vector3(0, 0, 1);
  private chestFwd = new THREE.Vector3(0, 0, 1);
  /** the head's forward direction in the world now (for tests) */
  headForward(out = new THREE.Vector3()) { const h = this.bones.get('Head'); if (!h) return out.set(0, 0, 1); h.updateWorldMatrix(true, false); return out.copy(this.headFwd).applyQuaternion(worldQ(h, new THREE.Quaternion())).normalize(); }
  private stepGaze(dt: number) {
    const on = this.gazeAt && !this.lying && this.upright > 0.9 ? 1 : 0;
    this.lookW += (on - this.lookW) * (1 - Math.exp(-dt / 0.12)); // the angles themselves ease (GAZE_TAU): no jump
    if (this.gazeAt) {
      if (!this.gHas) { this.gPt.copy(this.gazeAt); this.gHas = true; }
      else {
        // a target that moves (Mitzi walking) carries the look point along; a new target is glided to
        _u2.subVectors(this.gazeAt, this.gRaw);
        const moving = _u2.lengthSq() < 0.06 * 0.06;
        if (moving) this.gPt.add(_u2);
        this.gPt.lerp(this.gazeAt, 1 - Math.exp(-dt / 0.1));
        // its velocity (smoothed), so the head can lead it by its own lag instead of trailing behind
        if (moving && dt > 0) this.gVel.lerp(_u2.multiplyScalar(1 / dt), 1 - Math.exp(-dt / 0.15)); else this.gVel.set(0, 0, 0);
      }
      this.gRaw.copy(this.gazeAt);
    }
    const head = this.bones.get('Head'), neck = this.bones.get('neck_01'), chest = this.bones.get('spine_03');
    if (!head || !neck || !chest) return;
    if (this.lookW < 0.002 && Math.abs(this.gYaw) < 1e-4 && Math.abs(this.gPitch) < 1e-4) { this.gYaw = this.gPitch = 0; this.gHas = !!this.gazeAt; return; }
    chest.updateMatrixWorld(true);
    const hp = _h.setFromMatrixPosition(head.matrixWorld);
    const f = _k.copy(this.headFwd).applyQuaternion(worldQ(head, _qF));
    const cf = _a.copy(this.chestFwd).applyQuaternion(worldQ(chest, _qC));
    const cy = Math.atan2(cf.x, cf.z);
    let dy = 0, dp = 0;
    if (this.gHas && this.lookW > 0.001) {
      const d = _dv.subVectors(this.gPt, hp).addScaledVector(this.gVel, Human.GAZE_TAU), D = THREE.MathUtils.degToRad;
      const ty = THREE.MathUtils.clamp(wrapA(Math.atan2(d.x, d.z) - cy), -D(70), D(70)), ny = wrapA(Math.atan2(f.x, f.z) - cy);
      const tp = THREE.MathUtils.clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -D(30), D(20)), np = Math.atan2(f.y, Math.hypot(f.x, f.z));
      dy = wrapA(ty - ny) * this.lookW; dp = (tp - np) * this.lookW;
    }
    const k = 1 - Math.exp(-dt / Human.GAZE_TAU);
    this.gYaw += (dy - this.gYaw) * k;
    this.gPitch += (dp - this.gPitch) * k;
    // yaw about the vertical, pitch about the head's level side axis (looking up = positive)
    const side = _u1.crossVectors(f, _Y);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize();
    for (const [b, w] of [[neck, 0.4], [head, 0.6]] as const) {
      _qd.setFromAxisAngle(_Y, this.gYaw * w);
      _qY.setFromAxisAngle(side, this.gPitch * w);
      _qd.multiply(_qY).multiply(worldQ(b, _qC));
      worldQ(b.parent!, _qp);
      b.quaternion.copy(_qp.invert().multiply(_qd));
      b.updateMatrixWorld(true);
    }
    // never more than 70° from the chest, whatever the clip adds: take any excess back off the head now
    // (only while head and chest are fairly level: the heading of a vector pointing down is noise; and gently, a few
    // degrees a frame at most, so the clamp itself can never pop)
    const f2 = _k.copy(this.headFwd).applyQuaternion(worldQ(head, _qF)), rel = wrapA(Math.atan2(f2.x, f2.z) - cy), lim = THREE.MathUtils.degToRad(70);
    if (Math.abs(rel) > lim && Math.abs(f2.y) < 0.7 && Math.abs(cf.y) < 0.7) {
      const ex = THREE.MathUtils.clamp(rel - Math.sign(rel) * lim, -0.06, 0.06);
      _qd.setFromAxisAngle(_Y, -ex).multiply(worldQ(head, _qC));
      worldQ(neck, _qp);
      head.quaternion.copy(_qp.invert().multiply(_qd));
      head.updateMatrixWorld(true);
    }
  }
  // a calm, living layer on top of the clips: breathing, a soft look-around, chin slightly up
  calm = 1;
  private life = 0;
  static tune = { chinAxis: 'x', chin: -0.2, lookAxis: 'y', look: 0.16, breathAxis: 'x', breath: 0.018 };
  lying = false; // straight legs for lying in bed
  pillow = 0.62; // how far the neck bends forward to rest the head on a pillow (radians, split neck/head)
  asleep = 0; // 0..1 the face turns a little to the side
  private rest = new Map<string, THREE.Quaternion>();
  private legRest = new Map<string, THREE.Quaternion>();
  private pelvisRest = new THREE.Vector3();
  // what the clips left on each bone before the procedural layers (breathing, pillow, look, IK) were added.
  // The mixer skips writing a bone whose value did not change, so for a clip that holds still (Lie_Back) the
  // layers would pile up frame after frame (the head spun round in bed). Restoring this first makes every
  // layer an offset on the clip, never a running sum.
  private post = new Map<THREE.Object3D, THREE.Quaternion>();
  private upright = 1;
  update(dt: number) {
    this.post.forEach((q, b) => b.quaternion.copy(q));
    this.mixer.update(dt);
    if (!this.post.size) this.bones.forEach((b) => this.post.set(b, new THREE.Quaternion()));
    this.post.forEach((q, b) => q.copy(b.quaternion));
    // straight, relaxed legs while standing calm or lying, blended in with the clip's own weight (a hard switch
    // at the end of a crossfade made the knees pop by ~40° in one frame)
    // the calm idle's real weight, also while it fades out (a switch to 0 when another clip takes over popped the legs)
    const ic = this.actions.get('Idle_Calm');
    const cw = ic && ic.isRunning() && ic.enabled ? ic.getEffectiveWeight() : 0;
    this.idleW = this.lying ? 0 : cw;
    const legK = this.lying ? 1 : cw;
    if (legK > 0.001) {
      if (!this.legRest.size) this.src.bodies[this.look.body].traverse((o) => {
        if (/^(thigh|calf|foot|ball)_[lr]$/.test(o.name)) this.legRest.set(o.name, o.quaternion.clone());
        if (o.name === 'pelvis') this.pelvisRest.copy(o.position);
      });
      this.legRest.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.slerp(q, legK); });
      const p = this.bones.get('pelvis');
      // standing: the hips a little lower than the bind pose, so the legs reach the floor with the feet flat
      if (p && !this.lying) p.position.lerp(_u1.copy(this.pelvisRest).setZ(this.pelvisRest.z - Human.HIP_DROP * this.footK), cw);
    }
    this.stepFeet(dt);
    if (this.relax > 0) {
      if (!this.rest.size) this.src.bodies[this.look.body].traverse((o) => { if (/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(o.name)) this.rest.set(o.name, o.quaternion.clone()); });
      this.rest.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.slerp(q, this.relax * 0.8); });
    }
    if (this.grip > 0 && this.hand) {
      for (const c of this.hand.curl) { const b = this.bones.get(c.bone); if (b) b.quaternion.multiply(this.tmp.q.setFromAxisAngle(c.axis, c.angle * this.grip)); }
    }
    this.life += dt;
    // in bed: head on the pillow, face turned a little, slow breathing. Driven by the eased pillow/asleep values
    // (not by the lying flag) so the head comes off the pillow smoothly when he gets up.
    if (this.lying || this.pillow > 0.001 || this.asleep > 0.001) {
      const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
      const neck = this.bones.get('neck_01'), head = this.bones.get('Head'), chest = this.bones.get('spine_03'), belly = this.bones.get('spine_01');
      if (neck) neck.rotateOnAxis(X, this.pillow * 0.55);
      if (head) { head.rotateOnAxis(X, this.pillow * 0.45); head.rotateOnAxis(Y, 0.22 * this.asleep); }
      const b = Math.sin(this.life * 1.45) * (this.lying ? 1 : 0);
      if (chest) chest.rotateOnAxis(X, b * 0.014);
      if (belly) belly.rotateOnAxis(X, -b * 0.008);
    }
    // the standing look-around and chin fade out as he lies down (no jump of the head when lying starts)
    this.upright += ((this.lying ? 0 : 1) - this.upright) * (1 - Math.exp(-dt * 4));
    if (this.calm > 0 && this.upright > 0.001) {
      const T = Human.tune, k = this.calm * this.upright, t = this.life, kl = k * (1 - this.lookW);
      const head = this.bones.get('Head'), neck = this.bones.get('neck_01'), chest = this.bones.get('spine_03');
      const ax = (a: string) => (a === 'x' ? new THREE.Vector3(1, 0, 0) : a === 'y' ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1));
      if (chest) chest.rotateOnAxis(ax(T.breathAxis), Math.sin(t * 1.25) * T.breath * k);
      if (neck) neck.rotateOnAxis(ax(T.lookAxis), (Math.sin(t * 0.33) * 0.6 + Math.sin(t * 0.13 + 1.7) * 0.4) * T.look * kl);
      if (head) head.rotateOnAxis(ax(T.chinAxis), T.chin * k);
    }
    // keep the head size after the clip has written its pose
    const h = this.bones.get('Head');
    if (h && this.look.head !== 1) h.scale.setScalar(this.look.head);
    this.stepGaze(dt);
    if (this.carry > 0.001 || this.reach > 0.001) this.reachToMouth();
    this.armTo('l');
    this.armTo('r');
  }
}

// A calm standing idle: the talking idle's gentle sway with the arms hanging, taken from the walk where they pass the hips.
export function calmIdle(clips: THREE.AnimationClip[]) {
  const base = clips.find((c) => c.name === 'Idle_Talking_Loop');
  const walk = clips.find((c) => c.name === 'Walk_Formal_Loop') || clips.find((c) => c.name === 'Walk_Loop');
  const land = clips.find((c) => c.name === 'Jump_Land');
  if (!base || !walk || !land) return null;
  const arm = /^(clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb)/;
  const leg = /^(root|pelvis|thigh|calf|foot|ball)/;
  const hold = (src: THREE.AnimationClip, at: number, test: RegExp) => {
    const out: THREE.KeyframeTrack[] = [];
    for (const t of src.tracks) {
      const bone = t.name.split('.')[0];
      if (!test.test(bone)) continue;
      const v = Array.from((t as unknown as { createInterpolant: () => THREE.Interpolant }).createInterpolant().evaluate(at) as Float32Array);
      const T = t.name.endsWith('.quaternion') ? THREE.QuaternionKeyframeTrack : THREE.VectorKeyframeTrack;
      out.push(new T(t.name, [0, base.duration], [...v, ...v]));
    }
    return out;
  };
  const tracks = base.tracks.filter((t) => { const b = t.name.split('.')[0]; return !arm.test(b) && !leg.test(b); });
  tracks.push(...hold(walk, walk.duration * 0.25, arm), ...hold(land, land.duration, leg));
  return new THREE.AnimationClip('Idle_Calm', base.duration, tracks);
}

// Lying on the back: the body straight as modelled (spine, legs, head) with the calm idle's relaxed arms, so on
// a mattress the back, hips and calves all rest flat instead of keeping a standing posture's curve.
export function lieBack(clips: THREE.AnimationClip[], body: THREE.Object3D) {
  const calm = clips.find((c) => c.name === 'Idle_Calm');
  if (!calm) return null;
  const arm = /^(clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb)/;
  const D = 4;
  const tracks: THREE.KeyframeTrack[] = [];
  body.traverse((o) => {
    if (!(o as THREE.Bone).isBone || arm.test(o.name)) return;
    const q = o.quaternion;
    tracks.push(new THREE.QuaternionKeyframeTrack(o.name + '.quaternion', [0, D], [q.x, q.y, q.z, q.w, q.x, q.y, q.z, q.w]));
    if (o.name === 'pelvis' || o.name === 'root') {
      const p = o.position;
      tracks.push(new THREE.VectorKeyframeTrack(o.name + '.position', [0, D], [p.x, p.y, p.z, p.x, p.y, p.z]));
    }
  });
  for (const t of calm.tracks) if (arm.test(t.name.split('.')[0])) tracks.push(t.clone());
  return new THREE.AnimationClip('Lie_Back', D, tracks);
}

// Remove root motion so the avatar walks in place and the game moves it.
export function inPlace(clip: THREE.AnimationClip) {
  const c = clip.clone();
  c.tracks = c.tracks.filter((t) => !(/^root\.position$/.test(t.name)));
  for (const t of c.tracks) {
    if (t.name === 'pelvis.position') {
      const v = t.values;
      const x0 = v[0], z0 = v[2];
      for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
    }
  }
  return c;
}

// Load the packed people file: bodies, hairstyles and clips. Node names carry a prefix per source so
// they stay unique inside one file; strip it once loaded so clips bind by plain bone names.
export async function loadPeople(url: string): Promise<Sources> {
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
  const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  const strip = (n: string) => n.replace(/^(F|A|H\d+)__/, '');
  gltf.scene.traverse((o) => { o.name = strip(o.name); });
  const hold = (n: string) => gltf.scene.children.find((c) => c.name === n)!;
  const hair: Record<string, THREE.Object3D> = {};
  for (const c of gltf.scene.children) if (c.name.startsWith('hair_')) hair[c.name.slice(5)] = c;
  const clips = gltf.animations.map((a) => {
    const c = a.clone();
    c.tracks.forEach((t) => { const [node, ...rest] = t.name.split('.'); t.name = [strip(node), ...rest].join('.'); });
    return c;
  });
  const calm = calmIdle(clips);
  if (calm) clips.push(calm);
  const lie = lieBack(clips, hold('body_m'));
  if (lie) clips.push(lie);
  return { bodies: { m: hold('body_m'), f: hold('body_f') }, hair, clips };
}
