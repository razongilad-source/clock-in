// His wardrobe. Every garment was cut for this very body in Blender and dropped on it with cloth physics, so its
// folds are where real cloth folds; here it is loaded, hung on the skeleton and given its fabric: the weave as a
// normal map, stitched seams, ribbed cuffs, buttons, and the shade that sits in its folds and under its collar.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { Drape } from './drapes';

type Fabric = { normal: string; tile: number; bump: number; map?: string; mapTile?: number; rough: number; sheen: number; stitch: [number, number, number]; thread?: string };
// tile: how many metres one repeat of the weave covers; stitch: hem rows (m from the edge) and how dark the thread is
const FABRIC: Record<string, Fabric> = {
  polo: { normal: 'pique_n', tile: 0.040, bump: 0.75, rough: 0.92, sheen: 0.24, stitch: [0.020, 0, 0.30] },
  tee: { normal: 'jersey_n', tile: 0.040, bump: 0.38, rough: 0.95, sheen: 0.24, stitch: [0.019, 0.023, 0.28] },
  longsleeve: { normal: 'jersey_n', tile: 0.040, bump: 0.38, rough: 0.95, sheen: 0.24, stitch: [0.019, 0.023, 0.28] },
  tank: { normal: 'jersey_n', tile: 0.046, bump: 0.45, rough: 0.95, sheen: 0.22, stitch: [0.019, 0.023, 0.28] },
  hoodie: { normal: 'fleece_n', tile: 0.16, bump: 0.5, rough: 1, sheen: 0.8, stitch: [0.004, 0.009, 0.25] },
  jeans: { normal: 'denim_n', tile: 0.055, bump: 0.7, map: 'denim', mapTile: 0.16, rough: 0.88, sheen: 0.15, stitch: [0.013, 0, 1], thread: '#a87842' },
  chinos: { normal: 'twill_n', tile: 0.05, bump: 0.5, rough: 0.9, sheen: 0.25, stitch: [0.030, 0, 0.22] },
  shorts: { normal: 'twill_n', tile: 0.05, bump: 0.5, rough: 0.9, sheen: 0.25, stitch: [0.030, 0, 0.22] },
  joggers: { normal: 'fleece_n', tile: 0.16, bump: 0.4, rough: 1, sheen: 0.6, stitch: [0.004, 0, 0.2] },
};

type Garment = { geo: THREE.BufferGeometry; hides: Uint8Array };
export class Wardrobe {
  private g = new Map<string, Garment>();
  private busy = new Map<string, Promise<void>>();
  private tex = new Map<string, THREE.Texture>();
  shoe: THREE.BufferGeometry | null = null;
  private shoeP: Promise<void> | null = null;
  constructor(private base: string, private q: string) {}
  has(body: string, kinds: string[]) { return !!this.shoe && kinds.every((k) => this.g.has(body + '_' + k)); }
  load(body: string, kinds: string[]) {
    this.shoeP ||= this.fetchShoe().catch((e) => { this.shoeP = null; throw e; });
    return Promise.all([this.shoeP, ...kinds.map((k) => {
      const id = body + '_' + k;
      if (this.g.has(id)) return Promise.resolve();
      let p = this.busy.get(id);
      if (!p) {
        const F = FABRIC[k];
        p = Promise.all([this.fetch(id), this.texture(F.normal, false), F.map ? this.texture(F.map, true) : null]).then(() => { this.busy.delete(id); }, (e) => { this.busy.delete(id); throw new Error('clothes: ' + id + ' ' + (e?.message || e)); });
        this.busy.set(id, p);
      }
      return p;
    })]).then(() => {});
  }
  private async texture(n: string, srgb: boolean) {
    if (this.tex.has(n)) return;
    const t = await new THREE.TextureLoader().loadAsync(`${this.base}tex/${n}.webp${this.q}`);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    this.tex.set(n, t);
  }
  private async fetchShoe() {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(`${this.base}shoe.glb${this.q}`);
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const g = new THREE.BufferGeometry(), p = m.geometry.attributes.position, n = p.count, P = new Float32Array(n * 3), v = new THREE.Vector3();
      for (let i = 0; i < n; i++) v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, i * 3);
      g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', m.geometry.attributes.normal); g.setAttribute('_c', m.geometry.attributes._c); g.setIndex(m.geometry.index);
      this.shoe = g;
    });
  }
  private async fetch(id: string) {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(`${this.base}cl_${id}.glb${this.q}`);
    let m: THREE.Mesh | null = null, hid = '';
    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) m = o as THREE.Mesh; if (typeof o.userData.hid === 'string') hid = o.userData.hid; });
    const src = (m as unknown as THREE.Mesh).geometry, M = (m as unknown as THREE.Mesh).matrixWorld;
    const n = src.attributes.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), J = new Uint16Array(n * 4), W = new Float32Array(n * 4), E = new Float32Array(n * 4), v = new THREE.Vector3();
    const p = src.attributes.position, nn = src.attributes.normal, u = src.attributes._uv, j = src.attributes._j, w = src.attributes._w, e = src.attributes._e;
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(M).toArray(P, i * 3);
      v.fromBufferAttribute(nn, i).normalize().toArray(N, i * 3);
      U[i * 2] = u.getX(i) * 4; U[i * 2 + 1] = u.getY(i) * 4;
      for (let k = 0; k < 4; k++) { J[i * 4 + k] = j.getComponent(i, k); W[i * 4 + k] = w.getComponent(i, k); E[i * 4 + k] = e.getComponent(i, k); }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); geo.setAttribute('aE', new THREE.BufferAttribute(E, 4));
    geo.setIndex(src.index);
    const bits = Uint8Array.from(atob(hid), (c) => c.charCodeAt(0)), hides = new Uint8Array(bits.length * 8);
    for (let i = 0; i < hides.length; i++) hides[i] = (bits[i >> 3] >> (7 - (i & 7))) & 1;
    this.g.set(id, { geo, hides });
  }

  /** the waist of the trousers goes in a little where a top hangs over it, so it never shows through the hem */
  private tuck(g: THREE.BufferGeometry, top: THREE.BufferGeometry) {
    const T = top.attributes.position, P = g.attributes.position, N = g.attributes.normal, A = new Float32Array(P.array as Float32Array);
    let hem = Infinity;
    for (let i = 0; i < T.count; i++) if (Math.abs(T.getX(i)) < 0.2) hem = Math.min(hem, T.getY(i));
    for (let i = 0; i < P.count; i++) {
      const d = 0.016 * THREE.MathUtils.smoothstep(P.getY(i), hem - 0.004, hem + 0.030);
      if (d > 0) { A[i * 3] -= N.getX(i) * d; A[i * 3 + 2] -= N.getZ(i) * d; }
    }
    const o = new THREE.BufferGeometry();
    for (const [n, a] of Object.entries(g.attributes)) o.setAttribute(n, n === 'position' ? new THREE.BufferAttribute(A, 3) : (a as THREE.BufferAttribute));
    o.setIndex(g.index); o.userData.own = true;
    return o;
  }

  /** hang a garment on his skeleton */
  wear(body: THREE.SkinnedMesh, who: string, kind: string, color: string, under?: string): THREE.SkinnedMesh {
    const g = this.g.get(who + '_' + kind)!, shape = under ? this.tuck(g.geo, this.g.get(who + '_' + under)!.geo) : g.geo, F = FABRIC[kind], nm = this.tex.get(F.normal)!.clone();
    nm.repeat.set(1 / F.tile, 1 / F.tile);
    const map = F.map ? this.tex.get(F.map)!.clone() : null;
    if (map) map.repeat.set(1 / F.mapTile!, 1 / F.mapTile!);
    const c = new THREE.Color(color), dark = c.r * 0.3 + c.g * 0.6 + c.b * 0.1 < 0.04;
    const m = new THREE.MeshPhysicalMaterial({ color: c, map, normalMap: nm, normalScale: new THREE.Vector2(F.bump, F.bump), roughness: F.rough, sheen: F.sheen, sheenRoughness: 0.75, sheenColor: c.clone().lerp(new THREE.Color('#ffffff'), 0.55), side: THREE.DoubleSide });
    m.defines!.FORM = '';
    const s = new THREE.SkinnedMesh(shape, m), net = new Drape(s, body.geometry.attributes.position);
    const uS = { value: new THREE.Vector4(F.stitch[0], F.stitch[1] || -1, F.stitch[2], dark ? 1 : 0) }, uT = { value: new THREE.Color(F.thread || '#000000') }, jean = kind === 'jeans';
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uS = uS; sh.uniforms.uT = uT; Object.assign(sh.uniforms, net.uniforms);
      sh.vertexShader = Drape.patch(sh.vertexShader).replace('#include <common>', '#include <common>\nattribute vec4 aE; varying vec4 vE; varying vec2 vFab;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE = aE; vFab = uv;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform vec4 uS; uniform vec3 uT; varying vec4 vE; varying vec2 vFab; float gBtn = 0.0;
          // a sewn row at distance d from an edge, w metres wide, in little stitches
          float row(float x, float d, float w) { float f = max(fwidth(x), 1e-5); return (1.0 - smoothstep(w * 0.5, w * 0.5 + f, abs(x - d))) * min(1.0, w / f); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          {
            float eh = vE.x / 255.0 * 0.05, en = vE.y / 255.0 * 0.05, code = vE.z, mt = floor(code / 16.0 + 0.02), kd = code - mt * 16.0;
            float ao = min(1.0, vE.w / 127.5), wear = max(0.0, vE.w / 127.5 - 1.0);
            float dash = smoothstep(0.30, 0.42, abs(fract((vFab.x + vFab.y) * 210.0) - 0.5) * 2.0 + clamp(fwidth(vFab.x + vFab.y) * 210.0 - 0.6, 0.0, 1.0));
            float st = 0.0;
            if (eh < 0.045) st = max(row(eh, uS.x, 0.0011), uS.y > 0.0 ? row(eh, uS.y, 0.0011) : 0.0);
            if (kd > 0.5 && kd < 1.5) st = max(st, row(en, 0.0045, 0.0011));
            if (kd > 1.5 && kd < 2.5 && en < 0.04) { ${jean ? 'st = max(st, row(en, 0.0040, 0.0010) * 0.38);' : 'st = max(st, row(en, 0.0035, 0.0010) * 0.7);'} diffuseColor.rgb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0004, 0.0014 + fwidth(en), en)); }
            st *= dash;
            ${jean ? 'diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * 2.6 + 0.05, vec3(0.42, 0.50, 0.60), 0.35), clamp(wear * 1.5, 0.0, 0.8)); diffuseColor.rgb = mix(diffuseColor.rgb, uT, st * 0.9);' : 'diffuseColor.rgb = mix(diffuseColor.rgb, uS.w > 0.5 ? diffuseColor.rgb * 1.8 + 0.012 : diffuseColor.rgb * 0.55, st * uS.z * 2.2);'}
            if (mt > 0.5 && mt < 1.5) { float r = vFab.x / 0.0036, k = clamp(1.4 - fwidth(r) * 1.6, 0.0, 1.0); diffuseColor.rgb *= 1.0 - k * 0.30 * smoothstep(0.15, 0.95, abs(fract(r) - 0.5) * 2.0); }
            if (mt > 1.5 && mt < 2.5) { gBtn = 1.0; diffuseColor.rgb = mix(vec3(0.80, 0.78, 0.73), diffuseColor.rgb, 0.22); }
            diffuseColor.rgb *= mix(0.30, 1.0, pow(ao, 1.25));
            if (!gl_FrontFacing) diffuseColor.rgb *= 0.55;
          }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.28, gBtn);');
    };
    m.customProgramCacheKey = () => 'cloth2' + (jean ? 'j' : '') + (map ? 'm' : '');
    s.userData.drape = net;
    s.bind(body.skeleton, body.bindMatrix);
    s.castShadow = s.receiveShadow = true;
    s.frustumCulled = false;
    return s;
  }

  /** the skin that is well under the clothes is not drawn: nothing can show through */
  cover(body: THREE.SkinnedMesh, who: string, kinds: string[]) {
    const src = body.geometry, I = src.index!, H = kinds.map((k) => this.g.get(who + '_' + k)!.hides), out: number[] = [];
    const si = src.attributes.skinIndex, sw = src.attributes.skinWeight, up = body.skeleton.bones.map((b) => b.name === 'Head' || b.name === 'neck_01');
    // (the head and the neck always stay: a hood stands round them, it does not cover them)
    const face = (i: number) => { let w = 0; for (let k = 0; k < 4; k++) if (up[si.getComponent(i, k)]) w += sw.getComponent(i, k); return w > 0.35; };
    const n = src.attributes.position.count, on = new Uint8Array(n), all = new Uint16Array(n), under = new Uint16Array(n);
    for (let i = 0; i < n; i++) on[i] = H.some((h) => h[i]) && !face(i) ? 1 : 0;
    // small islands of skin in the middle of covered cloth are covered too
    for (let pass = 0; pass < 3; pass++) {
      all.fill(0); under.fill(0);
      for (let t = 0; t < I.count; t += 3) for (let k = 0; k < 3; k++) { const a = I.getX(t + k), b = I.getX(t + ((k + 1) % 3)), c = I.getX(t + ((k + 2) % 3)); all[a] += 2; under[a] += on[b] + on[c]; }
      for (let i = 0; i < n; i++) if (!on[i] && all[i] && under[i] >= all[i] * 0.66 && !face(i)) on[i] = 1;
    }
    // whatever skin is left uncovered must belong to a hand, an arm, a leg or the neck; a stray patch in the middle of the cloth goes
    const pos = src.attributes.position, nor = src.attributes.normal, same = new Map<string, number>(), w = new Int32Array(n), v = new THREE.Vector3(), root = new Int32Array(n).map((_, i) => i);
    for (let i = 0; i < n; i++) { v.fromBufferAttribute(pos, i); const k = `${Math.round(v.x * 2e4)},${Math.round(v.y * 2e4)},${Math.round(v.z * 2e4)}`; let j = same.get(k); if (j === undefined) same.set(k, (j = i)); w[i] = j; }
    const nb = body.skeleton.bones.findIndex((b) => b.name === 'neck_01'), up0 = new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nb].clone().invert());
    const find = (i: number) => { while (root[i] !== i) { root[i] = root[root[i]]; i = root[i]; } return i; }, bare = new Uint8Array(n), keep = new Set<number>(), ends = body.skeleton.bones.map((b) => /^(Head|neck|hand|index|middle|ring|pinky|thumb|lowerarm|foot|ball|calf)/.test(b.name));
    for (let i = 0; i < n; i++) if (!on[i]) bare[w[i]] = 1;
    for (let t = 0; t < I.count; t += 3) for (let k = 0; k < 3; k++) { const a = w[I.getX(t + k)], b = w[I.getX(t + ((k + 1) % 3))]; if (bare[a] && bare[b]) root[find(a)] = find(b); }
    for (let i = 0; i < n; i++) if (bare[w[i]]) { let q = 0; for (let k = 0; k < 4; k++) if (ends[si.getComponent(i, k)]) q += sw.getComponent(i, k); if (q > 0.5 || (pos.getY(i) > up0.y - 0.15 && Math.abs(pos.getX(i)) < 0.11)) keep.add(find(w[i])); }
    for (let i = 0; i < n; i++) if (!on[i] && !keep.has(find(w[i]))) on[i] = 1;
    const hid = (i: number) => on[i];
    for (let t = 0; t < I.count; t += 3) { const a = I.getX(t), b = I.getX(t + 1), c = I.getX(t + 2); if (!(hid(a) && hid(b) && hid(c))) out.push(a, b, c); }
    // round every edge of the clothes the skin that goes in under them draws back a little, so it cannot show through a cuff
    const P = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) v.fromBufferAttribute(pos, i).toArray(P, i * 3);
    let ring = new Uint8Array(n); const draw = new Float32Array(n);
    for (let i = 0; i < n; i++) if (on[i]) { ring[w[i]] = 1; draw[w[i]] = 0.005; }
    for (const d of [0.0046, 0.0030, 0.0012]) {
      const next = ring.slice();
      for (let t = 0; t < I.count; t += 3) { const q = [w[I.getX(t)], w[I.getX(t + 1)], w[I.getX(t + 2)]]; if (ring[q[0]] || ring[q[1]] || ring[q[2]]) for (const x of q) if (!next[x]) { next[x] = 1; draw[x] = d; } }
      ring = next;
    }
    for (let i = 0; i < n; i++) { const d = draw[w[i]]; if (d > 0 && !face(i)) { P[i * 3] -= nor.getX(i) * d; P[i * 3 + 1] -= nor.getY(i) * d; P[i * 3 + 2] -= nor.getZ(i) * d; } }
    const g = new THREE.BufferGeometry();
    for (const [n, a] of Object.entries(src.attributes)) g.setAttribute(n, n === 'position' ? new THREE.BufferAttribute(P, 3) : (a as THREE.BufferAttribute));
    g.setIndex(out); g.userData = { own: true };
    body.geometry = g;
  }
}
