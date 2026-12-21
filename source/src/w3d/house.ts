// The player's home as a cut-away diorama: apartment on the left, a door, and the garage on the right.
// 1 unit = 1 metre. Back wall at z = 0, the open (cut) side faces +z, floor at y = 0.
import * as THREE from 'three';
import { Kit, KK } from './kit';
import { woodFloor, plaster, concrete, oilStain, panelling, windowView, blob } from './tex';
import { rbox, box, cyl, sph, mat, panel, CanvasTex, texMat, FONT, mergeStatic, noShadow } from './core';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const AW = 11.5; // apartment width
export const GW = 7; // garage width
export const T = 0.22; // wall thickness
export const GX = AW + T; // garage starts here
export const TW = GX + GW; // total width
export const D = 5.5; // depth
export const WALL = 2.75; // wall height

// seat: furniture that is pulled out before sitting and scooted in after (desk chair, stool); pull: how far
export type Spot = { x: number; z: number; face: number; y?: number; pose?: string; seat?: THREE.Object3D; pull?: number };
export type House = {
  root: THREE.Group;
  spots: Record<string, Spot>;
  tv: CanvasTex;
  monitor: CanvasTex;
  lamps: THREE.PointLight[];
  car: THREE.Group;
  paintCar: (hex: string) => void;
  setTime: (mode: 'day' | 'dusk' | 'night') => void;
  blocks: { x0: number; x1: number; z0: number; z1: number }[];
  setUnlocked: (ids: Set<string>) => void;
  wallscreen: CanvasTex;
  bed: BedInfo;
  glows: Glow[]; // the visible light of each lamp (halo + pool)
  door: THREE.Object3D; // the leaf between the apartment and the garage (swings into the apartment)
  setRoll: (open: number) => void; // the garage roll-up door, 0 closed .. 1 fully up
  stove: Stove;
  unlockBlocks: () => { x0: number; x1: number; z0: number; z1: number }[];
};
// the range: the pan (its handle points at the cook), the food in it and the glowing burner under it
export type Stove = { pan: THREE.Group; food: THREE.Mesh; burner: THREE.Mesh; handle: THREE.Object3D };
// the bed in world coordinates: frame edges, mattress top, and the two pillows (the head dents the right one)
export type BedInfo = { x0: number; x1: number; z0: number; z1: number; top: number; pillows: THREE.Mesh[] };

// Re-centre a kit piece so its footprint is centred on x/z and its base sits on y = 0.
export function fit<O extends THREE.Object3D>(o: O): O {
  o.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(o);
  const inner = o.children[0];
  inner.position.x -= (b.min.x + b.max.x) / 2 - o.position.x;
  inner.position.z -= (b.min.z + b.max.z) / 2 - o.position.z;
  inner.position.y -= b.min.y - o.position.y;
  return o;
}

export function piece(kit: Kit, name: string, s = KK, sxyz?: [number, number, number]) {
  const o = kit.get(name, s);
  if (sxyz) o.children[0].scale.set(sxyz[0], sxyz[1], sxyz[2]);
  return fit(o);
}

export function at<O extends THREE.Object3D>(parent: THREE.Object3D, o: O, x: number, y: number, z: number, rotDeg = 0): O {
  o.position.set(x, y, z);
  o.rotation.y = (rotDeg * Math.PI) / 180;
  parent.add(o);
  return o;
}

// A real double bed (the kit's was child-sized next to the avatar, with its blanket and pillows baked in): an oak
// frame, a 24 cm mattress with its top at 52 cm, an upholstered channel headboard and two soft pillows. The quilt
// belongs to the world, which drapes it over him when he sleeps.
function buildBed(cx: number) {
  const g = new THREE.Group();
  const W = 1.74, L = 2.2, TOP = 0.52, Z0 = 0.13;
  const oak = mat('#b98a5e', { rough: 0.5 });
  const sheet = mat('#f6f3ee', { rough: 0.95 });
  const uph = mat('#4f5f96', { rough: 0.88 });
  g.add(rbox(W + 0.12, 1.1, 0.06, oak, 0.02, { y: 0.16, z: 0.035 }));
  const ch = 5, cw = (W + 0.06) / ch;
  for (let i = 0; i < ch; i++) g.add(rbox(cw - 0.012, 0.86, 0.07, uph, 0.03, { x: -((W + 0.06) / 2) + cw * (i + 0.5), y: 0.36, z: 0.095 }));
  g.add(rbox(W + 0.08, 0.17, L + 0.03, oak, 0.03, { y: 0.11, z: Z0 + L / 2 }));
  for (const sx of [-1, 1]) for (const z of [Z0 + 0.06, Z0 + L - 0.06]) g.add(cyl(0.035, 0.03, 0.11, oak, { x: sx * (W / 2 - 0.02), z }, 10));
  g.add(rbox(W, 0.25, L - 0.02, sheet, 0.07, { y: TOP - 0.25, z: Z0 + L / 2 }));
  const pillows: THREE.Mesh[] = [];
  for (const sx of [-1, 1]) {
    const geo = new RoundedBoxGeometry(0.66, 0.13, 0.42, 4, 0.06);
    const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / 0.33, z = p.getZ(i) / 0.21;
      const y = p.getY(i); // a puffy top that thins to the seams, and a flat underside resting on the sheet
      p.setY(i, y > 0 ? y * (1 - 0.42 * x * x * x * x) * (1 - 0.3 * z * z * z * z) : y * 0.45);
    }
    geo.computeVertexNormals();
    geo.userData.rest = Float32Array.from(p.array as Float32Array);
    const pm = new THREE.Mesh(geo, mat(sx < 0 ? '#ffffff' : '#fbf8f2', { rough: 0.92 }));
    pm.position.set(sx * 0.43, TOP + 0.026, 0.42);
    pm.castShadow = pm.receiveShadow = true;
    g.add(pm);
    pillows.push(pm);
  }
  g.position.x = cx;
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  mergeStatic(g, pillows); // frame, headboard and legs: one oak mesh; the channels: one; the pillows stay (they dent)
  return { g, info: { x0: cx - W / 2, x1: cx + W / 2, z0: Z0, z1: Z0 + L, top: TOP, pillows } as BedInfo };
}

// A range at counter height: oven with a window, a black glass cooktop with four rings, knobs, and a pan on the
// front-left ring (handle toward the cook) holding the food. Built facing +z, 0.76 wide, cooktop at 0.91.
function buildRange() {
  const g = new THREE.Group();
  const steel = mat('#d9dce3', { rough: 0.3, metal: 0.7 });
  const dark = mat('#1d1c24', { rough: 0.15, metal: 0.2 });
  const glass = mat('#2c2a3a', { rough: 0.1, metal: 0.3, opacity: 0.85 });
  g.add(rbox(0.76, 0.86, 0.6, steel, 0.02));
  g.add(rbox(0.76, 0.04, 0.6, dark, 0.01, { y: 0.87 }));
  const ovenWin = rbox(0.58, 0.38, 0.02, glass, 0.03, { y: 0.24, z: 0.3 }); g.add(ovenWin);
  g.add(rbox(0.52, 0.03, 0.03, steel, 0.012, { y: 0.66, z: 0.33 })); // oven handle
  g.add(rbox(0.76, 0.1, 0.03, dark, 0.01, { y: 0.74, z: 0.3 })); // control strip
  for (let i = 0; i < 4; i++) g.add(cyl(0.02, 0.02, 0.025, steel, { x: -0.255 + i * 0.17, y: 0.79, z: 0.32, rx: Math.PI / 2 }, 14));
  const ringM = mat('#55525e', { rough: 0.4, metal: 0.5 });
  let burner: THREE.Mesh | null = null;
  const ringG = new THREE.TorusGeometry(0.075, 0.006, 6, 32);
  const rings: THREE.Mesh[] = [];
  for (const [x, z] of [[-0.18, 0.12], [0.18, 0.12], [-0.18, -0.14], [0.18, -0.14]]) {
    const ring = new THREE.Mesh(ringG, ringM); rings.push(ring);
    ring.rotation.x = Math.PI / 2; ring.position.set(x, 0.912, z); g.add(ring);
    if (!burner) {
      // the front-left ring glows while he cooks
      burner = new THREE.Mesh(new THREE.CircleGeometry(0.07, 32), new THREE.MeshStandardMaterial({ color: '#3a1410', emissive: '#ff3b1a', emissiveIntensity: 0, roughness: 0.6 }));
      burner.rotation.x = -Math.PI / 2; burner.position.set(x, 0.911, z); g.add(burner);
    }
  }
  // the pan: a dark body, a lighter rim and a long handle pointing out toward the cook (+z, a little to +x)
  const pan = new THREE.Group();
  const panM = mat('#2b2a31', { rough: 0.35, metal: 0.6 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.05, 28, 1, true), panM); body.position.y = 0.025; pan.add(body);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.11, 28), panM); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.002; pan.add(bottom);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.006, 6, 28), mat('#6b6a73', { rough: 0.3, metal: 0.8 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.05; pan.add(rim);
  const handle = new THREE.Group();
  handle.add(rbox(0.032, 0.022, 0.2, mat('#1a1920', { rough: 0.6 }), 0.01, { y: -0.011, z: 0.1 }));
  handle.position.set(0, 0.045, 0.13); handle.rotation.set(0.18, 0.5, 0); pan.add(handle);
  const grip = new THREE.Object3D(); grip.position.set(0, 0.0, 0.17); handle.add(grip); // where the hand holds it
  const food = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.025, 20), mat('#7a3f22', { rough: 0.7 }));
  food.position.y = 0.018; food.visible = false; pan.add(food);
  pan.position.set(-0.18, 0.915, 0.12);
  g.add(pan);
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // flat or tiny parts whose shadow can't be seen: the rings and the burner lie on the glass, the rim is inside the
  // pan's own shadow, the oven window sits flush on the door
  for (const o of [...rings, burner!, rim, ovenWin]) noShadow(o);
  // the pan moves while he cooks: bake its body and bottom together, keep the handle (grip) and the food on their own
  mergeStatic(pan, [handle, food]);
  // the static range: one steel mesh (body, oven handle, knobs), one dark (cooktop, control strip), one for the rings
  mergeStatic(g, [pan, burner!]);
  return { g, stove: { pan, food, burner: burner!, handle: grip } as Stove };
}

// ---- light you can see: a soft halo around a lit shade and a warm pool on the surface below it ----
let glowTex: THREE.Texture | null = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  if (g) {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,214,150,1)'); r.addColorStop(0.45, 'rgba(255,190,120,0.45)'); r.addColorStop(1, 'rgba(255,170,100,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  }
  glowTex = new THREE.CanvasTexture(c);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}
export type Glow = { light: THREE.PointLight; halo: THREE.Sprite; pool: THREE.Mesh; max: number; shade?: THREE.MeshStandardMaterial };
// the kit lamps are one mesh each: split off the triangles above `frac` of the height (the shade) into their own
// mesh with a cloned material, so the shade can glow while the stand stays matte (+1 draw call per lamp)
function splitShade(lamp: THREE.Object3D, frac: number): THREE.MeshStandardMaterial | undefined {
  let mesh: THREE.Mesh | undefined;
  lamp.traverse((o) => { if (!mesh && (o as THREE.Mesh).isMesh) mesh = o as THREE.Mesh; });
  if (!mesh) return undefined;
  lamp.updateWorldMatrix(true, true);
  const g = mesh.geometry, pos = g.getAttribute('position');
  const idx = g.index ? Array.from(g.index.array) : Array.from({ length: pos.count }, (_, i) => i);
  const v = new THREE.Vector3(), ys = new Float32Array(pos.count);
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld); ys[i] = v.y; lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); }
  const cut = lo + (hi - lo) * frac, keep: number[] = [], top: number[] = [];
  for (let t = 0; t < idx.length; t += 3) {
    const cy = (ys[idx[t]] + ys[idx[t + 1]] + ys[idx[t + 2]]) / 3;
    (cy > cut ? top : keep).push(idx[t], idx[t + 1], idx[t + 2]);
  }
  if (!top.length || !keep.length) return undefined;
  const shadeGeo = new THREE.BufferGeometry();
  for (const k of Object.keys(g.attributes)) shadeGeo.setAttribute(k, g.getAttribute(k));
  shadeGeo.setIndex(top);
  const base = new THREE.BufferGeometry();
  for (const k of Object.keys(g.attributes)) base.setAttribute(k, g.getAttribute(k));
  base.setIndex(keep);
  mesh.geometry = base;
  const sm = (mesh.material as THREE.MeshStandardMaterial).clone();
  sm.emissive = new THREE.Color('#ffc477');
  sm.emissiveMap = sm.map;
  sm.emissiveIntensity = 0;
  const shade = new THREE.Mesh(shadeGeo, sm);
  shade.castShadow = false; shade.receiveShadow = mesh.receiveShadow;
  mesh.add(shade);
  return sm;
}
function addGlow(root: THREE.Object3D, light: THREE.PointLight, halo: [number, number, number, number], pool: [number, number, number, number], max = 2.2): Glow {
  const hm = new THREE.SpriteMaterial({ map: glowTexture(), color: '#ffd8a0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const h = new THREE.Sprite(hm);
  h.position.set(halo[0], halo[1], halo[2]); h.scale.setScalar(halo[3]);
  const pm = new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#ffc98a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2 });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(pool[3], pool[3]), pm);
  p.rotation.x = -Math.PI / 2; p.position.set(pool[0], pool[1], pool[2]);
  h.visible = p.visible = false;
  h.raycast = p.raycast = () => {}; // light is not a thing: taps and contact rays pass through it
  root.add(h, p);
  return { light, halo: h, pool: p, max };
}

// ---- pictures for the frames: small paintings drawn in code, in the app palette, no text ----
// drawn at the frame's own proportions (longest side 240 px) so nothing is stretched; k scales the fixed sizes
function painting(kind: 'sunset' | 'cat' | 'skyline' | 'abstract', aspect: number) {
  const a = THREE.MathUtils.clamp(aspect, 0.4, 2.5);
  const W = Math.round(a >= 1 ? 240 : 240 * a), H = Math.round(a >= 1 ? 240 / a : 240), k = Math.min(W, H) / 192;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  if (g) {
    if (kind === 'sunset') {
      const sky = g.createLinearGradient(0, 0, 0, H * 0.62); sky.addColorStop(0, '#7b5cc9'); sky.addColorStop(0.55, '#ff7ac6'); sky.addColorStop(1, '#ffc933');
      g.fillStyle = sky; g.fillRect(0, 0, W, H * 0.62);
      g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(W / 2, H * 0.6, 34 * k, Math.PI, 0); g.fill();
      g.fillStyle = '#2b6fae'; g.fillRect(0, H * 0.62, W, H * 0.38);
      g.fillStyle = 'rgba(255,214,120,0.75)'; for (let i = 0; i < 6; i++) g.fillRect(W / 2 - (30 - i * 4) * k, H * 0.66 + i * H * 0.055, (60 - i * 8) * k, 4 * k);
    } else if (kind === 'cat') {
      g.fillStyle = '#19d3a2'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#f0a050'; g.beginPath(); g.ellipse(W / 2, H * 0.6, 62 * k, 58 * k, 0, 0, Math.PI * 2); g.fill();
      for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(W / 2 + sx * 58 * k, H * 0.6 - 24 * k); g.lineTo(W / 2 + sx * 36 * k, H * 0.6 - 82 * k); g.lineTo(W / 2 + sx * 12 * k, H * 0.6 - 44 * k); g.fill(); }
      g.fillStyle = '#2b1b6e'; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(W / 2 + sx * 24 * k, H * 0.6 - 8 * k, 7 * k, 11 * k, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = '#f7e3c4'; g.beginPath(); g.ellipse(W / 2, H * 0.6 + 22 * k, 26 * k, 16 * k, 0, 0, Math.PI * 2); g.fill();
    } else if (kind === 'skyline') {
      g.fillStyle = '#2b1b6e'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(W * 0.75, H * 0.2, 16 * k, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4a4278'; const bs = [[0, 0.55, 0.2], [0.18, 0.4, 0.16], [0.32, 0.62, 0.14], [0.45, 0.33, 0.18], [0.62, 0.5, 0.16], [0.77, 0.42, 0.23]];
      for (const [x, y, w] of bs) g.fillRect(x * W, y * H, w * W, H);
      g.fillStyle = '#ffc933'; for (let i = 0; i < 26; i++) g.fillRect(((i * 37) % 180) / 192 * W + 6 * k, H * 0.45 + ((i * 53) % 110) / 240 * H, 5 * k, 7 * k);
    } else {
      g.fillStyle = '#f6f1ea'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ffc933'; g.beginPath(); g.arc(W * 0.35, H * 0.35, 50 * k, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2b1b6e'; g.fillRect(W * 0.45, H * 0.45, W * 0.45, H * 0.4);
      g.fillStyle = '#19d3a2'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.6, H * 0.55); g.lineTo(W * 0.75, H); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// lays a painting into a kit frame: 74% of the frame's face, 2 mm in front of it
function hangPainting(root: THREE.Object3D, frame: THREE.Object3D, kind: Parameters<typeof painting>[0]) {
  frame.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(frame), s = b.getSize(new THREE.Vector3());
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s.x * 0.74, s.y * 0.74), new THREE.MeshStandardMaterial({ map: painting(kind, s.x / s.y), roughness: 0.8 }));
  m.position.set((b.min.x + b.max.x) / 2, (b.min.y + b.max.y) / 2, b.max.z + 0.002);
  m.castShadow = false; m.receiveShadow = true;
  root.add(m);
}

// ---- real-size kitchen and dining pieces (the kit's were stretched or faceted next to the avatar) ----
// A retro two-door fridge, 0.70 wide x 0.70 deep x 1.80 tall, built facing +z.
function buildFridge() {
  const g = new THREE.Group();
  const body = mat('#3fc9a6', { rough: 0.35 });
  const chrome = mat('#dfe3ea', { rough: 0.2, metal: 0.85 });
  const dark = mat('#24443d', { rough: 0.6 });
  g.add(rbox(0.70, 1.76, 0.66, body, 0.07, { y: 0.04 }));
  // the small parts cast no shadow (invisible at this size, and each would cost a shadow-pass draw call)
  g.add(noShadow(rbox(0.66, 0.012, 0.02, dark, 0.004, { y: 1.22, z: 0.33 }))); // the line between freezer and fridge doors
  for (const [y, h] of [[0.72, 0.36], [1.3, 0.24]]) g.add(noShadow(rbox(0.035, h, 0.045, chrome, 0.015, { x: 0.27, y, z: 0.35 })));
  g.add(noShadow(rbox(0.12, 0.035, 0.01, chrome, 0.012, { y: 1.62, z: 0.335 }))); // badge
  for (const x of [-0.27, 0.27]) for (const z of [-0.25, 0.25]) g.add(noShadow(cyl(0.03, 0.025, 0.04, dark, { x, z }, 12)));
  mergeStatic(g);
  return g;
}
// The sink counter: 1.29 wide, 0.62 deep, top at 0.91, a basin and a faucet 0.34 m above the top.
function buildSinkCounter() {
  const g = new THREE.Group();
  const cab = mat('#f3efe8', { rough: 0.6 });
  const top = mat('#e8843f', { rough: 0.45 });
  const knob = top;
  const steel = mat('#c9ced8', { rough: 0.25, metal: 0.8 });
  const line = mat('#d9d3c9', { rough: 0.7 });
  g.add(rbox(1.29, 0.85, 0.60, cab, 0.02));
  g.add(rbox(1.33, 0.06, 0.64, top, 0.02, { y: 0.85, z: 0.01 }));
  for (const x of [-0.32, 0.32]) {
    g.add(noShadow(rbox(0.6, 0.012, 0.01, line, 0.004, { x, y: 0.62, z: 0.3 })));
    g.add(noShadow(sph(0.028, knob, { x: x + (x < 0 ? 0.2 : -0.2), y: 0.42, z: 0.31 }, 16, 12)));
    g.add(noShadow(sph(0.022, knob, { x, y: 0.7, z: 0.31 }, 14, 10)));
  }
  g.add(noShadow(rbox(1.29, 0.012, 0.01, line, 0.004, { y: 0.06, z: 0.3 })));
  // basin set into the top, and a goose-neck faucet behind it
  g.add(noShadow(rbox(0.5, 0.012, 0.36, steel, 0.05, { x: -0.18, y: 0.906, z: 0.02 })));
  g.add(noShadow(cyl(0.022, 0.026, 0.26, steel, { x: -0.18, y: 0.91, z: -0.22 }, 16)));
  const neck = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.016, 10, 24, Math.PI), steel);
  neck.position.set(-0.18, 1.17, -0.14); neck.rotation.y = Math.PI / 2;
  g.add(noShadow(neck));
  g.add(noShadow(cyl(0.016, 0.02, 0.06, steel, { x: -0.18, y: 1.11, z: -0.06 }, 12)));
  g.add(noShadow(cyl(0.012, 0.012, 0.05, steel, { x: -0.1, y: 0.91, z: -0.22 }, 10)));
  mergeStatic(g);
  return g;
}
// A round dining table, 0.80 across with its top at 0.76, and smooth edges (64 segments).
function buildDiningTable() {
  const g = new THREE.Group();
  const wood = mat('#e07b39', { rough: 0.5 });
  const dark = mat('#3b3742', { rough: 0.45, metal: 0.3 });
  g.add(cyl(0.40, 0.40, 0.035, wood, { y: 0.725 }, 64));
  g.add(cyl(0.385, 0.37, 0.02, wood, { y: 0.705 }, 64));
  g.add(cyl(0.045, 0.05, 0.68, dark, { y: 0.03 }, 24));
  g.add(cyl(0.24, 0.26, 0.03, dark, { y: 0 }, 48));
  mergeStatic(g);
  return g;
}
// A round stool. seat: seat-top height; foot: a footrest ring (bar stools).
export function buildStool(seat: number, foot = false) {
  const g = new THREE.Group();
  const wood = mat('#8a5a3c', { rough: 0.55 });
  const leg = mat('#6b4630', { rough: 0.6 });
  g.add(cyl(0.18, 0.18, 0.045, wood, { y: seat - 0.045 }, 48));
  g.add(cyl(0.165, 0.16, 0.02, leg, { y: seat - 0.065 }, 48));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const l = cyl(0.018, 0.022, seat - 0.06, leg, { x: Math.sin(a) * 0.12, z: Math.cos(a) * 0.12 }, 12);
    l.rotation.set(Math.cos(a) * 0.08, 0, -Math.sin(a) * 0.08);
    g.add(l);
  }
  if (foot) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 48), mat('#c9ced8', { rough: 0.3, metal: 0.8 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = seat * 0.38;
    g.add(noShadow(ring));
  }
  mergeStatic(g);
  return g;
}

// A task chair built around the avatar: seat at 49 cm, the backrest where his back really is, a gas lift and
// five casters. Built facing +z (the backrest at -z).
function officeChair() {
  const g = new THREE.Group();
  const fab = mat('#3b3650', { rough: 0.85 });
  const fab2 = mat('#4a4463', { rough: 0.9 });
  const metal = mat('#2a2833', { rough: 0.35, metal: 0.6 });
  const chrome = mat('#c9ccd6', { rough: 0.2, metal: 0.9 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    g.add(rbox(0.05, 0.035, 0.3, metal, 0.012, { x: Math.sin(a) * 0.15, y: 0.05, z: Math.cos(a) * 0.15, ry: a }));
    g.add(sph(0.03, metal, { x: Math.sin(a) * 0.29, y: 0.03, z: Math.cos(a) * 0.29 }, 10, 8));
  }
  g.add(cyl(0.045, 0.05, 0.05, metal, { y: 0.04 }, 14));
  g.add(cyl(0.04, 0.04, 0.14, metal, { y: 0.08 }, 14));
  g.add(cyl(0.022, 0.022, 0.18, chrome, { y: 0.2 }, 12));
  g.add(rbox(0.2, 0.035, 0.2, metal, 0.01, { y: 0.37 }));
  g.add(rbox(0.5, 0.085, 0.48, fab, 0.035, { y: 0.405, z: 0.03 }));
  g.add(rbox(0.05, 0.035, 0.22, metal, 0.01, { y: 0.375, z: -0.2 }));
  g.add(rbox(0.05, 0.36, 0.03, metal, 0.01, { y: 0.39, z: -0.305 }));
  g.add(rbox(0.46, 0.46, 0.07, fab2, 0.03, { y: 0.6, z: -0.285 }));
  mergeStatic(g); // it rolls as a whole: 18 parts become one mesh per material (metal, chrome, seat, back)
  return g;
}

const SECTION = '#3b3552'; // colour of the cut edges

type Hole = { x0: number; x1: number; y0: number; y1: number };

export function buildHouse(kit: Kit): House {
  const root = new THREE.Group();
  const spots: Record<string, Spot> = {};
  const lamps: THREE.PointLight[] = [];
  const glows: Glow[] = [];
  const views: THREE.MeshBasicMaterial[] = [];
  const blocks: House['blocks'] = [];
  const cut = mat(SECTION, { rough: 0.9 });

  // ---------- floor slabs ----------
  const wood = woodFloor(7, 28, 46, 47);
  wood.repeat.set(AW / 2, D / 2);
  const woodMat = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.42, envMapIntensity: 0.6 });
  const conc = concrete(11);
  conc.repeat.set(GW / 4, D / 4);
  const concMat = new THREE.MeshStandardMaterial({ map: conc, roughness: 0.8 });
  const slab = (x0: number, x1: number, m: THREE.Material) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.35, D + T), [cut, cut, m, cut, cut, cut]);
    s.position.set((x0 + x1) / 2, -0.175, (D - T) / 2);
    s.receiveShadow = true;
    root.add(s);
  };
  slab(-T, AW + T / 2, woodMat);
  slab(AW + T / 2, TW + T, concMat);
  const found = new THREE.Mesh(new THREE.BoxGeometry(TW + 2 * T + 0.6, 0.5, D + T + 0.3), mat('#4d4466', { rough: 1 }));
  found.position.set(TW / 2, -0.6, (D - T) / 2);
  root.add(found);

  // ---------- walls ----------
  const wallTex = (c: string, seed: number, rep = 2.5) => {
    const t = plaster(c, seed);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.93, userData: { rep } });
  };
  const upper = wallTex('#f7e7d6', 3);
  const garageWall = wallTex('#dfe3ec', 4);
  const backWall = (x0: number, x1: number, m: THREE.Material, holes: Hole[]) => {
    const shape = new THREE.Shape();
    shape.moveTo(x0, 0); shape.lineTo(x1, 0); shape.lineTo(x1, WALL); shape.lineTo(x0, WALL); shape.lineTo(x0, 0);
    for (const o of holes) {
      const p = new THREE.Path();
      p.moveTo(o.x0, o.y0); p.lineTo(o.x0, o.y1); p.lineTo(o.x1, o.y1); p.lineTo(o.x1, o.y0); p.lineTo(o.x0, o.y0);
      shape.holes.push(p);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false });
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.5, uv.getY(i) / 2.5);
    const mesh = new THREE.Mesh(geo, [m, cut]);
    mesh.position.z = -T;
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  };
  const sideWall = (x: number, m: THREE.Material, holes: { z0: number; z1: number; h: number }[] = []) => {
    const shape = new THREE.Shape();
    shape.moveTo(-T, 0); shape.lineTo(D, 0); shape.lineTo(D, WALL); shape.lineTo(-T, WALL); shape.lineTo(-T, 0);
    for (const o of holes) {
      const p = new THREE.Path();
      p.moveTo(o.z0, 0.001); p.lineTo(o.z0, o.h); p.lineTo(o.z1, o.h); p.lineTo(o.z1, 0.001); p.lineTo(o.z0, 0.001);
      shape.holes.push(p);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false });
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.5, uv.getY(i) / 2.5);
    const mesh = new THREE.Mesh(geo, [m, cut]);
    mesh.rotation.y = -Math.PI / 2;
    mesh.position.set(x + T / 2, 0, 0);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData.wallX = x; // lets the camera see through it from the side
    root.add(mesh);
  };
  const winBed: Hole = { x0: 1.15, x1: 2.45, y0: 1.1, y1: 2.35 };
  const winKit: Hole = { x0: 8.75, x1: 9.95, y0: 1.4, y1: 2.35 };
  const winGar: Hole = { x0: GX + 3.75, x1: GX + 5.15, y0: 1.65, y1: 2.35 };
  backWall(-T, AW, upper, [winBed, winKit]);
  backWall(AW, TW + T, garageWall, [winGar]);
  sideWall(-T / 2, upper);
  const doorZ = [2.35, 3.3] as const;
  sideWall(AW + T / 2 - T / 2, upper, [{ z0: doorZ[0], z1: doorZ[1], h: 2.1 }]);
  sideWall(TW + T / 2, garageWall, [{ z0: 1.0, z1: 4.6, h: 2.3 }]);

  // wainscot panelling in the apartment + skirting
  const pan = panelling('#9cc3b8', 5);
  pan.repeat.set(AW / 2, 1);
  const panM = new THREE.MeshStandardMaterial({ map: pan, roughness: 0.7 });
  const wains = (x0: number, x1: number) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 0.95), panM);
    p.position.set((x0 + x1) / 2, 0.475, 0.004);
    p.receiveShadow = true;
    root.add(p);
  };
  wains(0, winBed.x0 - 0.15);
  wains(winBed.x1 + 0.15, AW);
  wains(winBed.x0 - 0.15, winBed.x1 + 0.15);
  const trim = mat('#fff8ee', { rough: 0.5 });
  root.add(rbox(AW, 0.05, 0.04, trim, 0.01, { x: AW / 2, y: 0.95, z: 0.02 }));
  root.add(rbox(AW, 0.1, 0.03, trim, 0.008, { x: AW / 2, y: 0, z: 0.015 }));
  root.add(rbox(0.03, 0.1, D, trim, 0.008, { x: 0.015, y: 0, z: D / 2 }));
  root.add(rbox(GW, 0.1, 0.03, mat('#9aa2b3', { rough: 0.7 }), 0.008, { x: GX + GW / 2, y: 0, z: 0.015 }));
  // garage wall: painted lower band
  {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(GW, 1.1), mat('#b7bfd0', { rough: 0.9 }));
    p.position.set(GX + GW / 2, 0.55, 0.004);
    p.receiveShadow = true;
    root.add(p);
  }

  // ---------- windows ----------
  const frameM = mat('#fdfbf7', { rough: 0.45 });
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#d6ecff', roughness: 0.05, transparent: true, opacity: 0.14, envMapIntensity: 1.4 });
  const addWindow = (h: Hole, curtains: string | null) => {
    const cx = (h.x0 + h.x1) / 2, w = h.x1 - h.x0, hh = h.y1 - h.y0;
    const g = new THREE.Group();
    g.position.set(cx, h.y0, 0);
    const vm = new THREE.MeshBasicMaterial({ map: windowView('day'), toneMapped: false });
    views.push(vm);
    g.add(panel(w + 0.6, hh + 0.6, vm, { y: hh / 2, z: -T - 0.3, recv: false }));
    const f = 0.06;
    g.add(box(w, f, T + 0.04, frameM, { y: 0, z: -T / 2 }));
    g.add(box(w, f, T + 0.04, frameM, { y: hh - f, z: -T / 2 }));
    g.add(box(f, hh, T + 0.04, frameM, { x: -w / 2 + f / 2, z: -T / 2 }));
    g.add(box(f, hh, T + 0.04, frameM, { x: w / 2 - f / 2, z: -T / 2 }));
    g.add(box(0.035, hh, 0.04, frameM, { z: -T / 2 }));
    g.add(box(w, 0.035, 0.04, frameM, { y: hh * 0.62, z: -T / 2 }));
    const gl = panel(w, hh, glassM, { y: hh / 2, z: -T / 2 + 0.01, cast: false });
    g.add(gl);
    g.add(rbox(w + 0.22, 0.05, 0.2, frameM, 0.015, { y: -0.05, z: 0.08 }));
    if (curtains) {
      const cm = mat(curtains, { rough: 0.95 });
      for (const s of [-1, 1]) {
        const cg = new THREE.Group();
        for (let i = 0; i < 4; i++) cg.add(cyl(0.05, 0.068, hh + 0.5, cm, { x: i * 0.08 * s, y: -0.4 }, 10));
        cg.position.set(s * (w / 2 + 0.08), 0, 0.12);
        g.add(cg);
      }
      g.add(cyl(0.018, 0.018, w + 0.8, mat('#3d3a4a', { rough: 0.4, metal: 0.6 }), { x: (w + 0.8) / 2, y: hh + 0.12, z: 0.13, rz: Math.PI / 2 }, 8));
    }
    mergeStatic(g); // the frame bars and the sill: one mesh; the curtain folds: one
    root.add(g);
  };
  addWindow(winBed, '#f0a98c');
  addWindow(winKit, null);
  addWindow(winGar, null);

  // ---------- bedroom ----------
  const { g: bed, info: bedInfo } = buildBed(1.8);
  root.add(bed);
  bed.userData.id = 'bed';
  blocks.push({ x0: 0.88, x1: 2.72, z0: 0, z1: 2.4 });
  // x/z: where his head rests (the right pillow, his side of the double bed); y: the mattress top
  spots.sleep = { x: 1.8 + 0.43, y: bedInfo.top, z: 0.45, face: 0, pose: 'sleep' };
  const nightstand = (x: number) => {
    at(root, piece(kit, 'cabsmall', KK * 0.7), x, 0, 0.27, 0);
    const tl = at(root, piece(kit, 'lamptable', KK * 0.48), x, 0.48, 0.28, 0);
    const pl = new THREE.PointLight('#ffcf8a', 0, 3.2, 1.6);
    pl.position.set(x, 0.85, 0.45);
    root.add(pl);
    lamps.push(pl);
    glows.push({ ...addGlow(root, pl, [x, 0.8, 0.3, 0.55], [x, 0.488, 0.3, 0.6]), shade: splitShade(tl, 0.45) });
    blocks.push({ x0: x - 0.3, x1: x + 0.3, z0: 0, z1: 0.55 });
  };
  nightstand(0.33);
  nightstand(3.27);
  at(root, piece(kit, 'rugoval', KK * 0.85), 1.8, 0.004, 3.05, 0);
  // wardrobe against the left wall (for changing clothes)
  const wardrobe = new THREE.Group();
  const wm = mat('#c79a6b', { rough: 0.55 });
  const wd = mat('#ddb68c', { rough: 0.5 });
  wardrobe.add(rbox(0.62, 2.0, 1.3, wm, 0.03));
  for (const s of [-1, 1]) {
    wardrobe.add(rbox(0.03, 1.8, 0.6, wd, 0.012, { x: 0.32, y: 0.12, z: s * 0.31 }));
    // no shadow from the pulls: they face away from the sun, and theirs would fall inside the wardrobe's own
    wardrobe.add(noShadow(cyl(0.012, 0.012, 0.22, mat('#3d3a4a', { metal: 0.8, rough: 0.3 }), { x: 0.35, y: 1.05, z: s * 0.06 }, 8)));
  }
  wardrobe.add(rbox(0.66, 0.06, 1.34, wm, 0.02, { y: 2.0 }));
  mergeStatic(wardrobe);
  wardrobe.userData.id = 'wardrobe';
  at(root, wardrobe, 0.33, 0, 4.25);
  blocks.push({ x0: 0, x1: 0.66, z0: 3.55, z1: 4.95 });
  spots.wardrobe = { x: 1.05, z: 4.25, face: -90 };
  hangPainting(root, at(root, piece(kit, 'frameA', KK * 0.72), 3.25, 1.4, 0.02, 0), 'sunset');

  // ---------- living room ----------
  at(root, piece(kit, 'rug', KK * 1.02), 5.4, 0.004, 2.85, 0);
  const tvStand = at(root, piece(kit, 'cabinet', KK * 0.85, [KK * 0.85, KK * 0.85 * 0.72, KK * 0.85 * 0.62]), 5.4, 0, 0.3, 0);
  tvStand.userData.id = 'tv';
  blocks.push({ x0: 4.55, x1: 6.25, z0: 0, z1: 0.62 });
  const tv = new CanvasTex(512, 288);
  const tvG = new THREE.Group();
  tvG.add(rbox(1.5, 0.86, 0.06, mat('#17151c', { rough: 0.35, metal: 0.2 }), 0.025));
  tvG.add(panel(1.42, 0.78, texMat(tv, { emissive: true, rough: 0.25 }), { y: 0.43, z: 0.031 }));
  at(root, tvG, 5.4, 1.08, 0.05);
  at(root, piece(kit, 'books', KK * 0.45), 4.95, 0.62, 0.3, 0);
  at(root, piece(kit, 'cactussmall', KK * 0.7), 5.95, 0.62, 0.3, 0);
  // the sofa stands on tapered walnut legs, which lifts the seat to 49 cm: a real sofa's height, so he sits on
  // the cushion instead of hovering above it
  const LIFT = 0.18;
  const couch = at(root, piece(kit, 'couch', KK * 0.92), 5.4, LIFT, 4.25, 180);
  couch.userData.id = 'couch';
  const legM = mat('#5b3a29', { rough: 0.42 });
  const couchLegs = new THREE.Group();
  for (const sx of [-0.82, 0.82]) for (const sz of [-0.38, 0.38]) couchLegs.add(cyl(0.03, 0.017, LIFT, legM, { x: 5.4 + sx, z: 4.25 + sz }, 10));
  mergeStatic(couchLegs); // the four legs: one mesh
  root.add(couchLegs);
  blocks.push({ x0: 4.4, x1: 6.4, z0: 3.75, z1: 4.8 });
  spots.couch = { x: 5.4, y: 0.313 + LIFT, z: 4.25, face: 180, pose: 'sit' };
  at(root, piece(kit, 'tablelow', KK * 0.55), 5.4, 0, 2.3, 0);
  blocks.push({ x0: 4.75, x1: 6.05, z0: 1.9, z1: 2.7 });
  const fl = at(root, piece(kit, 'lampstand', 0.635), 3.95, 0, 4.7, 0); // 1.60 m tall
  fl.userData.id = 'lamp';
  blocks.push({ x0: 3.75, x1: 4.15, z0: 4.5, z1: 4.9 }); // its base: walk around it
  const fpl = new THREE.PointLight('#ffd49a', 0, 4.5, 1.4);
  fpl.position.set(3.95, 1.42, 4.7); // inside the shade
  root.add(fpl);
  lamps.push(fpl);
  glows.push({ ...addGlow(root, fpl, [3.95, 1.45, 4.7, 0.9], [3.95, 0.006, 4.7, 1.8]), shade: splitShade(fl, 0.78) });
  at(root, piece(kit, 'shelfsmall', KK * 0.8), 4.1, 1.55, 0.02, 0);
  hangPainting(root, at(root, piece(kit, 'frameB', KK * 0.58), 6.75, 1.6, 0.02, 0), 'cat');
  hangPainting(root, at(root, piece(kit, 'frameM', KK * 0.55), 6.75, 1.05, 0.02, 0), 'skyline');

  // ---------- desk ----------
  const desk = new THREE.Group();
  const deskTop = mat('#e9d6bb', { rough: 0.5 });
  const deskLeg = mat('#3f3a4d', { rough: 0.4, metal: 0.5 });
  desk.add(rbox(1.35, 0.045, 0.68, deskTop, 0.015, { y: 0.73 }));
  for (const sx of [-0.62, 0.62]) {
    desk.add(rbox(0.05, 0.73, 0.05, deskLeg, 0.01, { x: sx, z: -0.27 }));
    desk.add(rbox(0.05, 0.73, 0.05, deskLeg, 0.01, { x: sx, z: 0.27 }));
  }
  desk.add(rbox(0.42, 0.5, 0.6, mat('#d5c1a4', { rough: 0.55 }), 0.012, { x: 0.43, y: 0.2 }));
  mergeStatic(desk); // the four legs: one mesh
  desk.userData.id = 'desk';
  at(root, desk, 7.9, 0, 0.38);
  blocks.push({ x0: 7.2, x1: 8.6, z0: 0, z1: 0.75 });
  const monitor = new CanvasTex(512, 300);
  const mon = new THREE.Group();
  mon.add(rbox(0.74, 0.45, 0.03, mat('#1b1a22', { rough: 0.3 }), 0.012, { y: 0.24 }));
  mon.add(panel(0.7, 0.41, texMat(monitor, { emissive: true, rough: 0.25 }), { y: 0.465, z: 0.017 }));
  mon.add(cyl(0.02, 0.02, 0.24, mat('#2a2833'), { y: 0.0 }, 8));
  mon.add(rbox(0.22, 0.02, 0.14, mat('#2a2833'), 0.008));
  mergeStatic(mon); // stand and foot: one mesh
  at(root, mon, 7.9, 0.775, 0.2);
  // keyboard and mouse close to the front edge, where his hands reach them sitting at the desk
  root.add(rbox(0.46, 0.02, 0.15, mat('#efedf5', { rough: 0.5 }), 0.008, { x: 7.9, y: 0.775, z: 0.6 }));
  root.add(rbox(0.07, 0.025, 0.11, mat('#efedf5', { rough: 0.5 }), 0.012, { x: 8.32, y: 0.775, z: 0.6 }));
  spots.keys = { x: 7.9, y: 0.795, z: 0.6, face: 180 };
  spots.mouse = { x: 8.32, y: 0.8, z: 0.6, face: 180 };
  root.add(cyl(0.045, 0.04, 0.11, mat('#e86a4a', { rough: 0.4 }), { x: 8.42, y: 0.775, z: 0.42 }, 16)); // the mug: right of the monitor (Mitzi lies left of it)
  const chair = at(root, officeChair(), 7.9, 0, 0.98, 180);
  chair.userData.id = 'desk';
  spots.desk = { x: 7.9, y: 0.49, z: 0.98, face: 180, pose: 'type', seat: chair, pull: 0.42 };

  // ---------- kitchen ----------
  const sink = at(root, buildSinkCounter(), 9.35, 0, 0.31, 0);
  sink.userData.id = 'sink';
  // a real range at counter height (the kit's was a camping hotplate on the floor)
  const { g: range, stove } = buildRange();
  at(root, range, 10.39, 0, 0.32, 0);
  range.userData.id = 'stove';
  blocks.push({ x0: 8.7, x1: 11.4, z0: 0, z1: 0.68 });
  spots.kitchen = { x: 10.21, z: 1.0, face: 180, pose: 'cook' }; // in front of the pan, clear of the fridge
  // a real fridge (0.70 x 0.70 x 1.80) with its back to the garage wall, the door facing the kitchen
  const fridge = at(root, buildFridge(), 11.13, 0, 1.55, -90);
  fridge.userData.id = 'fridge';
  blocks.push({ x0: 10.78, x1: 11.5, z0: 1.2, z1: 1.9 });
  spots.fridge = { x: 10.2, z: 1.55, face: 90 };
  // dining height: table top at 76 cm, stool seat at 49 cm (the kit pieces were coffee-table sized)
  at(root, buildDiningTable(), 9.6, 0, 3.9, 0);
  const stool = at(root, buildStool(0.49), 9.6, 0, 4.62, 0);
  stool.userData.id = 'eat';
  blocks.push({ x0: 9.1, x1: 10.1, z0: 3.4, z1: 4.4 });
  spots.eat = { x: 9.6, y: 0.49, z: 4.62, face: 180, pose: 'sit', seat: stool, pull: 0.36 };
  // a smooth plate (64 segments), resting on the table top
  root.add(cyl(0.12, 0.09, 0.016, mat('#f7f4ee', { rough: 0.3 }), { x: 9.6, y: 0.76, z: 4.02 }, 64));
  spots.plate = { x: 9.6, y: 0.78, z: 4.02, face: 0 };
  at(root, piece(kit, 'jarB', KK * 0.6), 8.95, 0.9, 0.3, 0);

  // ---------- door between apartment and garage ----------
  const doorM = mat('#f6f1ea', { rough: 0.5 });
  const leaf = new THREE.Group();
  leaf.add(rbox(0.05, 2.05, 0.92, doorM, 0.015, { z: 0.46 }));
  leaf.add(rbox(0.06, 0.9, 0.7, mat('#ece4d8', { rough: 0.5 }), 0.01, { y: 1.0, z: 0.46 }));
  leaf.add(cyl(0.02, 0.02, 0.14, mat('#c9a24a', { metal: 0.8, rough: 0.3 }), { x: 0.05, y: 1.0, z: 0.82, rz: Math.PI / 2 }, 8));
  leaf.position.set(AW - 0.05, 0, doorZ[0] + 0.02);
  leaf.rotation.y = 0; // closed; the world opens it as he comes near (it swings into the apartment, along the fridge)
  leaf.userData.id = 'door';
  root.add(leaf);
  // where the open leaf stands, so paths go around it
  blocks.push({ x0: AW - 0.98, x1: AW - 0.1, z0: doorZ[0], z1: doorZ[0] + 0.05 });
  // frame
  const frame = mat('#fffaf2', { rough: 0.5 });
  for (const s of [-1, 1]) root.add(box(T + 0.06, 2.12, 0.06, frame, { x: AW + T / 2 - T / 2, z: (s < 0 ? doorZ[0] : doorZ[1]) + s * 0.03 }));
  root.add(box(T + 0.06, 0.06, doorZ[1] - doorZ[0] + 0.12, frame, { x: AW + T / 2 - T / 2, y: 2.1, z: (doorZ[0] + doorZ[1]) / 2 }));
  spots.doorA = { x: AW - 0.55, z: (doorZ[0] + doorZ[1]) / 2, face: 90 };
  spots.doorG = { x: GX + 0.55, z: (doorZ[0] + doorZ[1]) / 2, face: -90 };

  // ---------- garage ----------
  const car = piece(kit, 'car', 1.55);
  car.userData.id = 'car';
  at(root, car, GX + 3.65, 0, 3.0, 90);
  blocks.push({ x0: GX + 1.4, x1: GX + 5.9, z0: 2.0, z1: 4.0 });
  const stain = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.5), new THREE.MeshBasicMaterial({ map: oilStain(), transparent: true, depthWrite: false }));
  stain.rotation.x = -Math.PI / 2;
  stain.position.set(GX + 4.0, 0.006, 3.05);
  root.add(stain);
  spots.car = { x: GX + 3.4, y: 0.35, z: 2.7, face: 90, pose: 'drive' };
  // the driver's door: the car faces the roll-up door (+x), so its left side, the driver's, is toward the back wall
  spots.carDoor = { x: GX + 3.75, z: 1.5, face: 0 };
  const line = mat('#f2c94c', { rough: 0.7 });
  root.add(box(5.2, 0.004, 0.08, line, { x: GX + 3.7, y: 0.003, z: 4.55 }));
  root.add(box(5.2, 0.004, 0.08, line, { x: GX + 3.7, y: 0.003, z: 1.6 }));
  // roll-up door in the right wall (inside face)
  const slats = mat('#e8e6ee', { rough: 0.55, metal: 0.25 });
  const rollSlats: THREE.Mesh[] = [];
  for (let i = 0; i < 11; i++) { const sl = rbox(0.05, 0.19, 3.55, slats, 0.012, { x: TW - 0.02, y: 0.02 + i * 0.205, z: 2.8 }); sl.userData.y0 = sl.position.y; rollSlats.push(sl); root.add(sl); }
  root.add(rbox(0.16, 0.22, 3.7, mat('#5d5f73', { rough: 0.5, metal: 0.4 }), 0.02, { x: TW - 0.08, y: 2.27, z: 2.8 })); // the roll housing
  const setRoll = (open: number) => {
    const lift = open * 1.05;
    for (const sl of rollSlats) {
      const y = sl.userData.y0 + lift;
      sl.position.y = Math.min(y, 2.08);
      sl.visible = y < 2.1; // slats that reach the top roll into the housing
    }
  };
  spots.smoke = { x: TW - 0.8, z: 2.8, face: 90 }; // smoking: in the garage, by the roll-up door opened a little
  root.add(box(0.06, 0.08, 0.3, mat('#4a4a58', { metal: 0.6, rough: 0.4 }), { x: TW - 0.06, y: 0.95, z: 4.75 }));
  // pegboard with tools
  const peg = new CanvasTex(512, 256);
  {
    const g = peg.ctx;
    g.fillStyle = '#c9a57a'; g.fillRect(0, 0, 512, 256);
    g.fillStyle = 'rgba(70,50,30,0.55)';
    for (let y = 10; y < 256; y += 18) for (let x = 10; x < 512; x += 18) { g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
    const tool = (x: number, y: number, w: number, h: number, c: string, r = 6) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    tool(40, 40, 14, 120, '#d9483b'); tool(28, 40, 38, 26, '#3b3f4f');
    tool(90, 50, 10, 110, '#3d6fd6'); tool(88, 40, 14, 22, '#c8cbd6', 4);
    tool(130, 50, 10, 110, '#f2b134'); tool(128, 40, 14, 22, '#c8cbd6', 4);
    tool(175, 45, 60, 18, '#8c93a6', 9); tool(220, 45, 18, 70, '#8c93a6', 6);
    tool(270, 40, 80, 60, '#f28c28', 10); tool(290, 100, 20, 60, '#2f2f3a', 5);
    g.strokeStyle = '#2f2f3a'; g.lineWidth = 7; g.beginPath(); g.arc(410, 90, 40, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#e9c74a'; g.beginPath(); g.arc(410, 90, 33, 0, Math.PI * 2); g.fill();
    tool(380, 160, 110, 14, '#7b8194', 4);
    peg.update();
  }
  root.add(rbox(2.5, 1.3, 0.03, mat('#a8845c', { rough: 0.8 }), 0.01, { x: GX + 1.7, y: 0.9, z: 0.015 }));
  root.add(panel(2.44, 1.24, texMat(peg, { rough: 0.85 }), { x: GX + 1.7, y: 1.55, z: 0.033 }));
  const bench = new THREE.Group();
  bench.add(rbox(2.0, 0.08, 0.7, mat('#b88758', { rough: 0.6 }), 0.015, { y: 0.86 }));
  for (const sx of [-0.92, 0.92]) for (const sz of [-0.28, 0.28]) bench.add(box(0.06, 0.86, 0.06, mat('#4a4a58', { rough: 0.5, metal: 0.5 }), { x: sx, z: sz }));
  bench.add(rbox(1.9, 0.04, 0.62, mat('#9a7048', { rough: 0.7 }), 0.01, { y: 0.25 }));
  mergeStatic(bench);
  at(root, bench, GX + 1.7, 0, 0.4);
  blocks.push({ x0: GX + 0.7, x1: GX + 2.7, z0: 0, z1: 0.8 });
  at(root, piece(kit, 'generator', 0.5), GX + 1.15, 0.94, 0.42, 0);
  at(root, piece(kit, 'box', 2.6), GX + 2.35, 0.94, 0.4, 12);
  at(root, piece(kit, 'box', 3.0), GX + 1.8, 0.29, 0.38, -8);
  const shelf = new THREE.Group();
  const sm = mat('#5d5f73', { rough: 0.5, metal: 0.4 });
  for (const sx of [-0.7, 0.7]) for (const sz of [-0.22, 0.22]) shelf.add(box(0.04, 2.0, 0.04, sm, { x: sx, z: sz }));
  for (const y of [0.15, 0.75, 1.35, 1.95]) shelf.add(box(1.48, 0.03, 0.5, mat('#c2c5d2', { rough: 0.6 }), { y }));
  mergeStatic(shelf); // posts and boards (the boxes on it are kit pieces and stay as they are)
  ([[-0.4, 0.18, 2.4], [0.3, 0.18, 2.8], [-0.35, 0.78, 2.2], [0.35, 0.78, 2.4], [0, 1.38, 2.6], [0.45, 1.38, 2.0]] as const)
    .forEach(([x, y, s], i) => at(shelf, piece(kit, 'box', s), x, y, 0.02, i * 7 - 10));
  at(root, shelf, TW - 0.95, 0, 0.3);
  blocks.push({ x0: TW - 1.75, x1: TW, z0: 0, z1: 0.6 });
  at(root, piece(kit, 'barrel', 1.5), GX + 0.6, 0, 4.85, 0);
  for (let i = 0; i < 3; i++) {
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.12, 12, 28), mat('#26252d', { rough: 0.9 }));
    tyre.rotation.x = Math.PI / 2;
    tyre.position.set(GX + 3.4, 0.12 + i * 0.24, 0.55);
    tyre.castShadow = tyre.receiveShadow = true;
    root.add(tyre);
  }
  blocks.push({ x0: GX + 3.0, x1: GX + 3.8, z0: 0.15, z1: 0.95 });

  // contact shadows
  const blobM = new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, opacity: 0.5 });
  const addBlob = (x: number, z: number, w: number, d: number) => {
    const b = new THREE.Mesh(new THREE.PlaneGeometry(w, d), blobM);
    b.rotation.x = -Math.PI / 2;
    b.position.set(x, 0.008, z);
    root.add(b);
  };
  addBlob(GX + 3.65, 3.0, 5.0, 2.4);
  addBlob(5.4, 4.25, 2.6, 1.3);
  addBlob(1.8, 1.15, 2.6, 2.6);

  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m.material !== blobM && !(m.material as THREE.Material).transparent) { m.castShadow = !m.userData.noCast; m.receiveShadow = true; }
  });

  const paintCar = (hex: string) => {
    const col = new THREE.Color(hex);
    car.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      const geo = m.geometry as THREE.BufferGeometry;
      const role = geo.getAttribute('_role');
      const k = geo.getAttribute('_k');
      const base = geo.getAttribute('color');
      if (!role || !base || !k) return;
      if (!m.userData.split) {
        // split triangles into body paint vs everything else, once
        const idx = geo.index!;
        const paint: number[] = [], rest: number[] = [];
        for (let i = 0; i < idx.count; i += 3) {
          const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2);
          ([20, 21].includes(role.getX(a)) && [20, 21].includes(role.getX(b)) && [20, 21].includes(role.getX(c)) ? paint : rest).push(a, b, c);
        }
        const g2 = geo.clone();
        g2.setIndex([...rest, ...paint]);
        g2.clearGroups();
        g2.addGroup(0, rest.length, 0);
        g2.addGroup(rest.length, paint.length, 1);
        g2.setAttribute('color', base.clone());
        m.geometry = g2;
        const trimM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
        const paintM = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4 });
        m.material = [trimM, paintM];
        m.userData.split = true;
      }
      const g2 = m.geometry as THREE.BufferGeometry;
      const c = g2.getAttribute('color') as THREE.BufferAttribute;
      const glass = new THREE.Color('#1c2433'), trimC = new THREE.Color('#202027'), rim = new THREE.Color('#8d93a3');
      for (let i = 0; i < c.count; i++) {
        const r = role.getX(i), kk = k.getX(i);
        const src = r === 20 ? col : r === 21 ? glass : r === 22 ? trimC : r === 23 ? rim : null;
        if (src) c.setXYZ(i, src.r * kk, src.g * kk, src.b * kk);
        else c.setXYZ(i, base.getX(i), base.getY(i), base.getZ(i));
      }
      c.needsUpdate = true;
    });
  };

  let lastMode = '';
  const setTime = (mode: 'day' | 'dusk' | 'night') => {
    if (mode === lastMode) return;
    lastMode = mode;
    const t = windowView(mode);
    for (const v of views) { v.map?.dispose(); v.map = t; v.needsUpdate = true; }
  };

  // ---------- things your real progress unlocks ----------
  const unlock: Record<string, THREE.Object3D> = {};
  const add = (id: string, o: THREE.Object3D) => { o.userData.id = id; o.visible = false; unlock[id] = o; root.add(o); return o; };
  add('plant', at(new THREE.Group(), piece(kit, 'cactus', KK * 1.05), 0, 0, 0)).position.set(3.95, 0, 0.5);
  {
    const pig = new THREE.Group();
    const pink = mat('#ff9fc0', { rough: 0.35 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 16), pink);
    body.scale.set(1.25, 0.95, 1);
    body.position.y = 0.09;
    pig.add(body);
    pig.add(cyl(0.035, 0.035, 0.03, pink, { x: 0.11, y: 0.08, rz: Math.PI / 2 }, 14));
    for (const z of [-0.04, 0.04]) for (const x of [-0.05, 0.05]) pig.add(cyl(0.015, 0.015, 0.05, pink, { x, z }, 8));
    for (const z of [-0.035, 0.035]) pig.add(new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.04, 8), pink).translateX(0.06).translateY(0.18).translateZ(z));
    pig.add(box(0.05, 0.005, 0.008, mat('#2b1b2e'), { y: 0.175 }));
    pig.position.set(7.4, 0.775, 0.6);
    pig.rotation.y = -0.6;
    add('piggy', pig);
  }
  {
    const m2 = new THREE.Group();
    m2.add(rbox(0.6, 0.38, 0.03, mat('#1b1a22', { rough: 0.3 }), 0.012, { y: 0.22 }));
    const c = new CanvasTex(256, 160);
    c.ctx.fillStyle = '#101a2e'; c.ctx.fillRect(0, 0, 256, 160);
    c.ctx.strokeStyle = '#ffc933'; c.ctx.lineWidth = 4; c.ctx.beginPath();
    for (let x = 0; x < 256; x += 12) c.ctx.lineTo(x, 120 - x * 0.3 + Math.sin(x / 18) * 12);
    c.ctx.stroke(); c.update();
    m2.add(panel(0.56, 0.34, texMat(c, { emissive: true, rough: 0.25 }), { y: 0.41, z: 0.017 }));
    m2.add(cyl(0.02, 0.02, 0.22, mat('#2a2833'), {}, 8));
    m2.position.set(8.35, 0.775, 0.22);
    m2.rotation.y = -0.35;
    add('monitor', m2);
  }
  {
    const d = new CanvasTex(512, 380);
    const g = d.ctx;
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 512, 380);
    g.strokeStyle = '#c9a24a'; g.lineWidth = 14; g.strokeRect(20, 20, 472, 340);
    g.fillStyle = '#2b1b6e'; g.font = FONT(56); g.textAlign = 'center'; g.fillText('DIPLOMA', 256, 140);
    g.font = FONT(28, 600); g.fillText('Practical Engineer · Electronics', 256, 200);
    g.fillStyle = '#c92a2a'; g.beginPath(); g.arc(256, 290, 34, 0, 7); g.fill();
    d.update();
    const fr = new THREE.Group();
    fr.add(rbox(0.56, 0.44, 0.03, mat('#6b4a2f', { rough: 0.5 }), 0.01));
    fr.add(panel(0.5, 0.37, texMat(d, { rough: 0.7 }), { y: 0.22, z: 0.017 }));
    fr.position.set(6.75, 1.25, 0.02);
    add('diploma', fr);
  }
  add('sofa', at(new THREE.Group(), piece(kit, 'armchair', KK * 0.85), 0, 0, 0)).position.set(3.4, 0, 3.0);
  unlock.sofa.rotation.y = Math.PI / 2;
  {
    const con = new THREE.Group();
    con.add(rbox(0.36, 0.07, 0.26, mat('#f1f3f5', { rough: 0.35 }), 0.02));
    con.add(rbox(0.04, 0.01, 0.2, mat('#4dabf7', { emissive: '#4dabf7', ei: 1.2 }), 0.004, { x: 0.12, y: 0.07 }));
    con.add(rbox(0.16, 0.03, 0.1, mat('#212529', { rough: 0.4 }), 0.012, { x: -0.3, z: 0.05 }));
    con.position.set(5.6, 0.62, 0.32);
    add('tv', con);
  }
  {
    const aq = new THREE.Group();
    aq.add(at(new THREE.Group(), piece(kit, 'cabsmall', KK * 0.75), 0, 0, 0));
    const water = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.38, 0.32), new THREE.MeshPhysicalMaterial({ color: '#7fd1ff', transparent: true, opacity: 0.45, roughness: 0.05, envMapIntensity: 1.5 }));
    water.position.y = 0.52 + 0.19;
    aq.add(water);
    aq.add(box(0.62, 0.04, 0.32, mat('#e9c46a', { rough: 0.9 }), { y: 0.52 }));
    for (let i = 0; i < 4; i++) {
      const fish = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), mat(['#ff922b', '#ffd43b', '#f06595', '#4dabf7'][i], { rough: 0.3, emissive: '#331100', ei: 0.2 }));
      fish.scale.set(1.6, 1, 0.6);
      fish.position.set(-0.2 + i * 0.13, 0.62 + (i % 2) * 0.12, 0);
      fish.name = 'fish';
      aq.add(fish);
    }
    aq.position.set(6.95, 0, 0.34);
    add('aquarium', aq);
  }
  const wallscreen = new CanvasTex(512, 288);
  {
    const ws = new THREE.Group();
    ws.add(rbox(1.25, 0.72, 0.05, mat('#121117', { rough: 0.3, metal: 0.3 }), 0.02));
    ws.add(panel(1.18, 0.65, texMat(wallscreen, { emissive: true, rough: 0.25 }), { y: 0.36, z: 0.026 }));
    ws.position.set(7.9, 1.42, 0.03);
    add('wallscreen', ws);
  }
  {
    const gold = mat('#f2c14e', { rough: 0.22, metal: 0.95 });
    const tr = new THREE.Group();
    tr.add(rbox(0.16, 0.05, 0.16, mat('#2b2b33', { rough: 0.4 }), 0.01));
    tr.add(cyl(0.02, 0.03, 0.1, gold, { y: 0.05 }, 12));
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.04, 0.14, 20, 1, true), gold);
    cup.position.y = 0.22;
    tr.add(cup);
    for (const s of [-1, 1]) tr.add(new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.01, 8, 16, Math.PI), gold).translateX(s * 0.09).translateY(0.22).rotateZ(s > 0 ? -Math.PI / 2 : Math.PI / 2));
    tr.position.set(4.85, 0.62, 0.32);
    add('trophy', tr);
  }
  {
    const n = new CanvasTex(1024, 256);
    const g = n.ctx;
    g.font = FONT(150); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#19d3a2'; g.shadowBlur = 36; g.fillStyle = '#c8fff0';
    g.fillText('CLOCK IN', 512, 128);
    n.update();
    const sign = panel(1.4, 0.35, new THREE.MeshBasicMaterial({ map: n.tex, transparent: true, toneMapped: false }), { y: 0, cast: false });
    const ng = new THREE.Group();
    ng.add(sign);
    ng.position.set(5.4, 2.38, 0.03);
    add('neon', ng);
  }
  blocks.push({ x0: 2.95, x1: 3.85, z0: 2.55, z1: 3.45 }, { x0: 6.6, x1: 7.3, z0: 0, z1: 0.65 }, { x0: 3.7, x1: 4.2, z0: 0.25, z1: 0.75 });
  const setUnlocked = (ids: Set<string>) => { for (const [id, o] of Object.entries(unlock)) o.visible = ids.has(id); };
  // furniture that was unlocked and stands on the floor: walking paths must go around it
  const unlockBlocks = () => {
    const out: { x0: number; x1: number; z0: number; z1: number }[] = [];
    for (const o of Object.values(unlock)) {
      if (!o.visible) continue;
      const b = new THREE.Box3().setFromObject(o);
      if (b.isEmpty() || b.min.y > 0.3 || b.max.y < 0.15) continue;
      out.push({ x0: b.min.x + 0.05, x1: b.max.x - 0.05, z0: b.min.z + 0.05, z1: b.max.z - 0.05 });
    }
    return out;
  };

  return { root, spots, tv, monitor, lamps, car, paintCar, setTime, blocks, setUnlocked, wallscreen, bed: bedInfo, glows, door: leaf, setRoll, stove, unlockBlocks };
}
