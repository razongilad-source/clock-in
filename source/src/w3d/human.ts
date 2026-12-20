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
  const tri: number[] = [];
  for (let i = 0; i < idx.count; i += 3) {
    const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
    if (grow[a] + grow[b] + grow[c] >= 1) tri.push(a, b, c);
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
  const iters = g === 'shoe' ? 6 : g === 'bottom' ? 3 : 5;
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
  for (let i = 0; i < p.count; i++) {
    const s = acc.get(keys[i])!.clone().normalize();
    const w = wid[i];
    p.setXYZ(i, P[w * 3] + s.x * offset, P[w * 3 + 1] + s.y * offset, P[w * 3 + 2] + s.z * offset);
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
  mat.side = THREE.FrontSide;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uHem = { value: h };
    sh.uniforms.uNeck = { value: neck };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aBind;\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = aBind;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uHem;\nuniform vec3 uNeck;\nvarying vec3 vBind;').replace('void main() {', `void main() {
      if (abs(vBind.x) > uHem.x) discard;
      if (vBind.y < uHem.y) discard;
      float dxz = length(vBind.xz - uNeck.xz);
      float dip = smoothstep(0.0, 0.08, vBind.z - uNeck.z) * (0.012 + uHem.w);
      if (vBind.y > uHem.z + 0.06 || (dxz < 0.095 && vBind.y > uHem.z - dip)) discard;`);
  };
  mat.customProgramCacheKey = () => 'garment';
  const m = new THREE.SkinnedMesh(geo, mat);
  m.bind(body.skeleton, body.bindMatrix);
  m.castShadow = true;
  m.receiveShadow = true;
  m.frustumCulled = false;
  return m;
}

// Skin tone: keep the painted detail (lips, shading) but move the hue to the chosen colour.
function skinMaterial(base: THREE.MeshStandardMaterial, skin: string) {
  const m = base.clone();
  m.vertexColors = false;
  m.metalnessMap = null;
  m.roughnessMap = null;
  m.roughness = 0.62;
  m.metalness = 0;
  const uSkin = { value: new THREE.Color(skin) };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSkin = uSkin;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSkin;')
      .replace('#include <map_fragment>', `
        vec4 texel = texture2D( map, vMapUv );
        float l = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
        vec3 tone = uSkin * (l / 0.42);
        diffuseColor.rgb *= mix(texel.rgb, tone, 0.85);
      `);
  };
  m.userData.uSkin = uSkin;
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
    addHair(look.hair);
    addHair(look.beard);
    // clothes grown from the body
    const L = landmarks(this.body);
    (globalThis as unknown as { __L: unknown }).__L = L;
    const topM = new THREE.MeshPhysicalMaterial({ color: look.topColor, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff'), map: weave('knit') });
    const botM = new THREE.MeshPhysicalMaterial({ color: look.bottomColor, roughness: 0.86, sheen: 0.4, sheenRoughness: 0.7, map: weave(look.bottom === 'jeans' ? 'denim' : 'knit') });
    const shoeM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
    const sole = new THREE.Color(look.sole), upper = new THREE.Color(look.shoes);
    const parent = this.body.parent!;
    parent.add(shell(this.body, 'bottom', look, 0.02, botM, L));
    parent.add(shell(this.body, 'top', look, look.top === 'hoodie' ? 0.036 : 0.03, topM, L));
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
    this.play(prevClip || 'Idle_Loop', 0);
  }

  // Sneakers: rigid shapes on the foot bones, sized from the bind pose so they cover the foot.
  private addSneakers(L: ReturnType<typeof landmarks>, upper: THREE.Color, sole: THREE.Color) {
    const upM = new THREE.MeshStandardMaterial({ color: upper, roughness: 0.55 });
    const soM = new THREE.MeshStandardMaterial({ color: sole, roughness: 0.7 });
    const laceM = new THREE.MeshStandardMaterial({ color: upper.clone().lerp(new THREE.Color('#ffffff'), 0.65), roughness: 0.6 });
    for (const side of ['l', 'r']) {
      const foot = this.bones.get('foot_' + side);
      const tip = this.bones.get('ball_leaf_' + side) || this.bones.get('ball_' + side);
      if (!foot || !tip) continue;
      this.model.updateMatrixWorld(true);
      const a = new THREE.Vector3().setFromMatrixPosition(foot.matrixWorld);
      const b = new THREE.Vector3().setFromMatrixPosition(tip.matrixWorld);
      const heel = a.z - 0.075, toe = b.z + 0.035, len = toe - heel, mid = (heel + toe) / 2;
      const g = new THREE.Group();
      const soleMesh = new THREE.Mesh(new RoundedBoxGeometry(0.112, 0.034, len, 3, 0.016), soM);
      soleMesh.position.set(a.x, 0.017, mid);
      const up = new THREE.Mesh(new RoundedBoxGeometry(0.104, 0.092, len - 0.03, 4, 0.042), upM);
      up.position.set(a.x, 0.034 + 0.042, mid - 0.006);
      const collar = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.05, 0.11, 3, 0.022), upM);
      collar.position.set(a.x, 0.105, heel + 0.06);
      const lace = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.012, 0.09, 2, 0.005), laceM);
      lace.position.set(a.x, 0.122, mid + 0.02);
      lace.rotation.x = -0.35;
      g.add(soleMesh, up, collar, lace);
      // express the shoe in the foot bone's space so it follows the animation
      const inv = foot.matrixWorld.clone().invert();
      g.children.forEach((c) => { c.applyMatrix4(inv); c.castShadow = true; c.receiveShadow = true; });
      foot.add(g);
    }
  }

  setHead(s: number) {
    const h = this.bones.get('Head');
    if (h) h.scale.setScalar(s);
  }

  play(name: string, fade = 0.25, once = false) {
    const a = this.actions.get(name);
    if (!a || a === this.current) return a;
    a.reset();
    a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    a.clampWhenFinished = once;
    a.enabled = true;
    a.play();
    if (this.current && fade > 0) this.current.crossFadeTo(a, fade, false);
    else if (this.current) this.current.stop();
    this.current = a;
    return a;
  }

  relax = 0.8; // 0 = clip as authored, 1 = straight open hands
  // a calm, living layer on top of the clips: breathing, a soft look-around, chin slightly up
  calm = 1;
  private life = 0;
  static tune = { chinAxis: 'x', chin: -0.2, lookAxis: 'y', look: 0.16, breathAxis: 'x', breath: 0.018 };
  lying = false; // straight legs for lying in bed
  private rest = new Map<string, THREE.Quaternion>();
  private legRest = new Map<string, THREE.Quaternion>();
  private pelvisRest = new THREE.Vector3();
  update(dt: number) {
    this.mixer.update(dt);
    const calm = this.current?.getClip().name === 'Idle_Calm' && this.current.getEffectiveWeight() > 0.99;
    if (this.lying || calm) {
      if (!this.legRest.size) this.src.bodies[this.look.body].traverse((o) => {
        if (/^(thigh|calf|foot|ball)_[lr]$/.test(o.name)) this.legRest.set(o.name, o.quaternion.clone());
        if (o.name === 'pelvis') this.pelvisRest.copy(o.position);
      });
      this.legRest.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.copy(q); });
      const p = this.bones.get('pelvis');
      if (p && calm) p.position.copy(this.pelvisRest);
    }
    if (this.relax > 0) {
      if (!this.rest.size) this.src.bodies[this.look.body].traverse((o) => { if (/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(o.name)) this.rest.set(o.name, o.quaternion.clone()); });
      this.rest.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.slerp(q, this.relax * 0.8); });
    }
    this.life += dt;
    if (this.calm > 0 && !this.lying) {
      const T = Human.tune, k = this.calm, t = this.life;
      const head = this.bones.get('Head'), neck = this.bones.get('neck_01'), chest = this.bones.get('spine_03');
      const ax = (a: string) => (a === 'x' ? new THREE.Vector3(1, 0, 0) : a === 'y' ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1));
      if (chest) chest.rotateOnAxis(ax(T.breathAxis), Math.sin(t * 1.25) * T.breath * k);
      if (neck) neck.rotateOnAxis(ax(T.lookAxis), (Math.sin(t * 0.33) * 0.6 + Math.sin(t * 0.13 + 1.7) * 0.4) * T.look * k);
      if (head) head.rotateOnAxis(ax(T.chinAxis), T.chin * k);
    }
    // keep the head size after the clip has written its pose
    const h = this.bones.get('Head');
    if (h && this.look.head !== 1) h.scale.setScalar(this.look.head);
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
  return { bodies: { m: hold('body_m'), f: hold('body_f') }, hair, clips };
}
