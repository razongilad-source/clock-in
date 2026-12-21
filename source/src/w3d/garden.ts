// The garden behind the house, at golden hour: a lawn, a pergola over a stone patio with a seating corner he can
// sit in, string lights, an olive tree and lavender, and a gate in the right-hand fence that opens onto a field of
// wildflowers under a wide sky, crossed by a mown path that ends in a clearing. Built for the iPhone: grass, pavers, stones, lights and far trees are one instanced draw each,
// small things cast no shadow, and the sky is a single dome.
import * as THREE from 'three';
import { Kit } from './kit';
import { Spot } from './house';
import { rbox, box, cyl, sph, mat, mergeStatic, noShadow } from './core';
import type { Place } from './places';

export const GARDEN_SUN = new THREE.Vector3(-1, 0.48, 0.3).normalize(); // low, from the left: long warm shadows

// a small seeded random, so the garden looks the same every visit
function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function lawnTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = '#6f9a3e'; g.fillRect(0, 0, 128, 128);
    const r = rng(7);
    const cols = ['#5f8a33', '#7fae48', '#86b44f', '#58802f', '#94bf5a'];
    for (let i = 0; i < 1400; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(r() * 128, r() * 128, 1 + r() * 2, 2 + r() * 3); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(44, 44);
  return t;
}

// the sky: deep blue overhead to peach and gold at the horizon, brightest toward the low sun
function skyDome(cx: number, cz: number) {
  const geo = new THREE.SphereGeometry(70, 40, 20);
  const pos = geo.getAttribute('position'), col: number[] = [];
  const top = new THREE.Color('#4a63b2'), mid = new THREE.Color('#f39a66'), low = new THREE.Color('#ffd296'), sun = new THREE.Color('#fff3cf');
  const v = new THREE.Vector3(), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const h = Math.max(0, v.y);
    if (h > 0.25) c.copy(mid).lerp(top, Math.min(1, (h - 0.25) / 0.55));
    else c.copy(low).lerp(mid, h / 0.25);
    const s = Math.max(0, v.dot(GARDEN_SUN));
    c.lerp(sun, Math.pow(s, 8) * 0.9);
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const dome = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.position.set(cx, 0, cz);
  dome.renderOrder = -1;
  noShadow(dome);
  dome.receiveShadow = false;
  dome.raycast = () => {};
  return dome;
}

// many copies of one shape in one draw call, each with its own place, turn, size and colour
function scatter(geo: THREE.BufferGeometry, m: THREE.Material, items: { x: number; y: number; z: number; ry?: number; rx?: number; rz?: number; s?: number; sy?: number; color?: string }[], cast = false) {
  const im = new THREE.InstancedMesh(geo, m, items.length);
  const o = new THREE.Object3D(), c = new THREE.Color();
  items.forEach((it, i) => {
    o.position.set(it.x, it.y, it.z);
    o.rotation.set(it.rx ?? 0, it.ry ?? 0, it.rz ?? 0);
    o.scale.set(it.s ?? 1, (it.sy ?? 1) * (it.s ?? 1), it.s ?? 1);
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
    if (it.color) im.setColorAt(i, c.set(it.color));
  });
  im.castShadow = cast;
  if (!cast) im.userData.noCast = true;
  im.receiveShadow = true;
  im.computeBoundingSphere();
  return im;
}

// An outdoor three-seater: teak frame, cream cushions, built facing +z. Measured on him, not guessed: sitting,
// his pelvis is 33 cm behind his feet's root (15 cm behind the sofa's centre), so the seat runs from 32 cm behind
// the centre to 26 cm in front, its top at 49 cm like the sofa indoors, and the back cushions start behind his hips.
function buildLounge() {
  const g = new THREE.Group();
  const teak = mat('#a8683c', { rough: 0.55 });
  const cushion = mat('#f1e7d6', { rough: 0.85 });
  g.add(rbox(1.96, 0.22, 0.8, teak, 0.03, { y: 0.13, z: -0.13 })); // seat frame
  for (const x of [-0.92, 0.92]) for (const z of [-0.48, 0.2]) g.add(rbox(0.07, 0.14, 0.07, teak, 0.015, { x, z })); // legs
  for (const s of [-1, 1]) g.add(rbox(0.13, 0.31, 0.8, teak, 0.03, { x: s * 0.985, y: 0.33, z: -0.13 })); // arms
  g.add(rbox(1.96, 0.52, 0.08, teak, 0.03, { y: 0.35, z: -0.53 })); // back frame
  for (const x of [-0.6, 0, 0.6]) {
    g.add(rbox(0.59, 0.143, 0.58, cushion, 0.045, { x, y: 0.35, z: -0.03 })); // seat cushions: top at 0.493
    g.add(rbox(0.58, 0.44, 0.2, cushion, 0.06, { x, y: 0.43, z: -0.4, rx: -0.12 })); // back cushions
  }
  mergeStatic(g);
  // throw pillows at the two ends, where he does not sit
  g.add(rbox(0.36, 0.34, 0.12, mat('#e2774b', { rough: 0.8 }), 0.06, { x: -0.68, y: 0.49, z: -0.25, rx: -0.2, ry: 0.25 }));
  g.add(rbox(0.36, 0.34, 0.12, mat('#4fb79a', { rough: 0.8 }), 0.06, { x: 0.68, y: 0.49, z: -0.25, rx: -0.2, ry: -0.25 }));
  return g;
}

function buildOlive(r: () => number) {
  const g = new THREE.Group();
  const pot = mat('#c8714a', { rough: 0.7 });
  g.add(cyl(0.3, 0.22, 0.5, pot, {}, 24));
  g.add(noShadow(cyl(0.27, 0.27, 0.02, mat('#5a4332', { rough: 1 }), { y: 0.47 }, 20)));
  const bark = mat('#6e5a45', { rough: 0.9 });
  g.add(cyl(0.05, 0.07, 1.1, bark, { y: 0.48, rz: 0.08 }, 8));
  g.add(cyl(0.03, 0.04, 0.5, bark, { x: 0.06, y: 1.3, rz: -0.5 }, 6));
  const leaf = mat('#6f8456', { rough: 0.85 });
  const geo = new THREE.IcosahedronGeometry(0.2, 1);
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, d = 0.12 + r() * 0.38;
    const m = new THREE.Mesh(geo, leaf);
    m.position.set(Math.cos(a) * d, 1.45 + r() * 0.5, Math.sin(a) * d);
    m.scale.set(1, 0.7 + r() * 0.3, 1);
    g.add(m);
  }
  mergeStatic(g);
  return g;
}

function buildLavender(r: () => number) {
  const g = new THREE.Group();
  g.add(rbox(0.46, 0.34, 0.46, mat('#e7dccb', { rough: 0.8 }), 0.03));
  const stem = mat('#7d9a5c', { rough: 0.8 }), bloom = mat('#9a7fd1', { rough: 0.7 });
  for (let i = 0; i < 22; i++) {
    const x = (r() - 0.5) * 0.34, z = (r() - 0.5) * 0.34, h = 0.25 + r() * 0.18;
    g.add(cyl(0.006, 0.006, h, stem, { x, y: 0.33, z, rx: (r() - 0.5) * 0.4, rz: (r() - 0.5) * 0.4 }, 4));
    g.add(cyl(0.014, 0.02, 0.08, bloom, { x: x * 1.2, y: 0.33 + h - 0.04, z: z * 1.2 }, 6));
  }
  mergeStatic(g);
  noShadow(g);
  return g;
}

// value noise, for flower colours that come in patches as they do in a real meadow
function noise2(x: number, z: number) {
  const h = (i: number, j: number) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); };
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return h(i, j) * (1 - u) * (1 - v) + h(i + 1, j) * u * (1 - v) + h(i, j + 1) * (1 - u) * v + h(i + 1, j + 1) * u * v;
}
// distance from a point to a polyline
function distTo(pts: number[][], x: number, z: number) {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return best;
}
// the field's mown path, from the gate to a clearing (sampled smooth), and the clearing itself
const FIELD_PATH = new THREE.CatmullRomCurve3([[12.0, 5.7], [13.6, 5.95], [15.4, 6.6], [17.3, 6.9], [19.0, 6.15], [20.6, 5.05], [22.3, 4.7]].map(([x, z]) => new THREE.Vector3(x, 0, z)))
  .getPoints(48).map((v) => [v.x, v.z]);
const CLEARING = { x: 23.6, z: 4.9, r: 1.5 };
const PATH_HALF = 0.55;

export function buildGarden(_kit: Kit, _label: string): Place & { fog: THREE.Fog; mask: (x: number, z: number) => boolean } {
  const root = new THREE.Group();
  const W = 12, D = 8.5;
  const spots: Record<string, Spot> = {};
  const blocks: Place['blocks'] = [];
  const r = rng(11);

  // ---- ground: a big lawn that fades into the haze, grass blades near the house, a stone patio and stepping stones
  const lawn = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: lawnTexture(), roughness: 0.95 }));
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.set(W / 2, 0, D / 2);
  lawn.receiveShadow = true;
  lawn.userData.noCast = true;
  root.add(lawn);

  const PX0 = 6.2, PX1 = 10.2, PZ0 = 1.35, PZ1 = 4.85; // the patio
  const stoneM = mat('#d8cdbb', { rough: 0.85 });
  const pavers: { x: number; y: number; z: number; color: string }[] = [];
  for (let x = PX0 + 0.3; x < PX1; x += 0.64) for (let z = PZ0 + 0.3; z < PZ1; z += 0.64) pavers.push({ x, y: -0.018, z, color: ['#ddd2c0', '#d3c6b2', '#e3d9c9'][Math.floor(r() * 3)] });
  root.add(scatter(rbox(0.6, 0.03, 0.6, stoneM, 0.015).geometry, stoneM, pavers));

  const stones: { x: number; y: number; z: number; ry: number; s: number }[] = [];
  const path = [[2.0, 0.85], [2.35, 1.45], [2.95, 1.95], [3.65, 2.3], [4.4, 2.55], [5.15, 2.75], [5.85, 2.95], // door → patio
    [10.6, 4.95], [11.0, 5.35], [11.45, 5.7]]; // patio → gate
  for (const [x, z] of path) stones.push({ x, y: -0.02, z, ry: r() * 3, s: 0.9 + r() * 0.25 });
  const stoneGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.035, 14);
  stoneGeo.translate(0, 0.0175, 0);
  stoneGeo.scale(1, 1, 0.75);
  root.add(scatter(stoneGeo, mat('#cfc4b2', { rough: 0.9 }), stones));

  // grass blades: one triangle each, lit like the lawn (their normals point up)
  const blade = new THREE.BufferGeometry();
  blade.setAttribute('position', new THREE.Float32BufferAttribute([-0.013, 0, 0, 0.013, 0, 0, 0, 1, 0], 3));
  blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0.2, 0, 1, 0.2, 0, 1, 0.2], 3));
  const onStone = (x: number, z: number) => path.some(([px, pz]) => Math.hypot(px - x, (pz - z) / 0.75) < 0.3);
  const grass: { x: number; y: number; z: number; ry: number; rx: number; rz: number; s: number; sy: number; color: string }[] = [];
  const greens = ['#7aa843', '#86b44c', '#94c158', '#6f9c3b', '#a2cb63', '#8bb04a'];
  while (grass.length < 11000) {
    const x = -0.5 + r() * (W + 1), z = 0.35 + r() * (D + 1.5);
    if (x > PX0 - 0.05 && x < PX1 + 0.05 && z > PZ0 - 0.05 && z < PZ1 + 0.05) continue;
    if (onStone(x, z)) continue;
    grass.push({ x, y: 0, z, ry: r() * Math.PI, rx: (r() - 0.5) * 0.5, rz: (r() - 0.5) * 0.5, s: 1, sy: 0.07 + r() * 0.09, color: greens[Math.floor(r() * greens.length)] });
  }
  root.add(scatter(blade, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide }), grass));

  // ---- the house: a real single-storey house, not a wall. A body 6.3 m deep, so from the field its side and corner
  // show; a gabled roof of terracotta tiles with a fascia and a gutter; plaster with grain, a stone plinth and
  // corner stones; the back door under a small tiled canopy with a step; shuttered windows; a solar water heater
  // on the roof. It casts no shadow (the low sun is in front of it), and its parts are merged by material.
  const HD = 6.3, HX0 = -0.2, HX1 = W + 0.2, HH = 3.0;
  const plasterM = new THREE.MeshStandardMaterial({ map: plasterTexture(), roughness: 0.92 });
  const tileM = new THREE.MeshStandardMaterial({ map: tileTexture(), roughness: 0.75 });
  const house = new THREE.Group();
  // the body and the two gable ends
  const body = new THREE.Mesh(new THREE.BoxGeometry(HX1 - HX0, HH, HD), plasterM);
  body.position.set((HX0 + HX1) / 2, HH / 2, -HD / 2);
  house.add(body);
  const RIDGE = 4.45, EAVE = 2.95, FRONT = 0.55, BACK = -HD - 0.55, RZ = -HD / 2;
  for (const x of [HX0, HX1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, HH); sh.lineTo(-HD, HH); sh.lineTo(RZ, RIDGE - 0.05); sh.lineTo(0, HH);
    const g = new THREE.ShapeGeometry(sh);
    g.rotateY(-Math.PI / 2); // shape x -> world z
    const m = new THREE.Mesh(g, plasterM);
    m.position.x = x;
    m.material = plasterM;
    (m.geometry as THREE.BufferGeometry).computeVertexNormals();
    house.add(m);
    const back = m.clone(); back.rotation.y = Math.PI; back.position.set(x, 0, -HD); house.add(back); // two-sided gable
  }
  // the roof: two tiled slopes, 8 cm thick, overhanging 55 cm all round
  for (const [z0, z1] of [[FRONT, RZ], [BACK, RZ]]) {
    const len = Math.hypot(z1 - z0, RIDGE - EAVE), tilt = Math.atan2(RIDGE - EAVE, Math.abs(z1 - z0));
    const slope = new THREE.Mesh(new THREE.BoxGeometry(HX1 - HX0 + 1.0, 0.08, len), tileM);
    const uv = slope.geometry.getAttribute('uv') as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 13, uv.getY(i) * 4.2);
    slope.position.set((HX0 + HX1) / 2, (EAVE + RIDGE) / 2 + 0.04, (z0 + z1) / 2);
    slope.rotation.x = z0 > z1 ? tilt : -tilt; // the eave end down
    house.add(slope);
  }
  house.add(cyl(0.09, 0.09, HX1 - HX0 + 1.0, mat('#a9462f', { rough: 0.7 }), { x: (HX0 + HX1) / 2, y: RIDGE + 0.04, z: RZ, rz: Math.PI / 2 }, 10)); // ridge cap
  const white = mat('#f6f1e8', { rough: 0.5 });
  house.add(box(HX1 - HX0 + 1.0, 0.2, 0.04, white, { x: (HX0 + HX1) / 2, y: EAVE - 0.17, z: FRONT })); // fascia
  house.add(cyl(0.065, 0.065, HX1 - HX0 + 1.0, mat('#d9d6cf', { rough: 0.4, metal: 0.3 }), { x: (HX0 + HX1) / 2, y: EAVE - 0.12, z: FRONT + 0.07, rz: Math.PI / 2 }, 10)); // gutter
  house.add(cyl(0.045, 0.045, EAVE - 0.1, mat('#d9d6cf', { rough: 0.4, metal: 0.3 }), { x: HX1 - 0.12, z: 0.07 }, 10)); // downpipe
  // plinth and corner stones
  const stone = mat('#bfa98b', { rough: 0.9 });
  house.add(box(HX1 - HX0 + 0.04, 0.42, 0.05, stone, { x: (HX0 + HX1) / 2, z: 0.0 }));
  house.add(box(0.05, 0.42, HD, stone, { x: HX1 + 0.005, z: -HD / 2 }));
  const quoin = mat('#e6d3b6', { rough: 0.9 });
  for (const x of [HX0 + 0.12, HX1 - 0.12]) for (let i = 0; i < 9; i++) house.add(box(i % 2 ? 0.24 : 0.36, 0.26, 0.04, quoin, { x: x + (x > W / 2 ? -1 : 1) * (i % 2 ? 0 : 0.06), y: 0.45 + i * 0.28, z: 0.012 }));
  // the back door: frame, door, handle, step, a small tiled canopy on two brackets, a wall lamp
  const doorX = 2.0;
  house.add(box(1.12, 2.22, 0.07, white, { x: doorX, z: 0 }));
  house.add(rbox(0.94, 2.1, 0.05, mat('#7b4b2e', { rough: 0.5 }), 0.01, { x: doorX, z: 0.04 }));
  for (const y of [0.55, 1.45]) house.add(box(0.7, 0.03, 0.015, mat('#6a3f26', { rough: 0.5 }), { x: doorX, y, z: 0.07 })); // panels
  house.add(noShadow(sph(0.035, mat('#d9b25a', { rough: 0.3, metal: 0.8 }), { x: doorX + 0.36, y: 1.02, z: 0.1 }, 12, 8)));
  house.add(box(1.4, 0.14, 0.34, stone, { x: doorX, z: 0.17 })); // step
  const canopy = box(1.55, 0.06, 0.62, tileM, { x: doorX, y: 2.42, z: 0.3, rx: 0.22 });
  house.add(canopy);
  for (const s of [-1, 1]) house.add(box(0.05, 0.05, 0.5, white, { x: doorX + s * 0.66, y: 2.3, z: 0.25, rx: -0.6 }));
  house.add(noShadow(rbox(0.16, 0.24, 0.1, mat('#2f2a33', { rough: 0.5 }), 0.02, { x: doorX + 0.85, y: 1.9, z: 0.03 }))); // wall lamp
  house.add(noShadow(sph(0.055, mat('#ffe2a6', { emissive: '#ffcf7a', ei: 1.4 }), { x: doorX + 0.85, y: 1.96, z: 0.12 }, 12, 8)));
  // windows with green shutters, sills and a little warm light inside
  const glass = mat('#a9c0d4', { rough: 0.12, emissive: '#ffd6a0', ei: 0.22 });
  const shutterM = new THREE.MeshStandardMaterial({ map: slatTexture(), roughness: 0.7 });
  for (const [x, w] of [[4.7, 1.5], [8.2, 1.9]] as const) {
    house.add(box(w + 0.12, 1.34, 0.06, white, { x, y: 0.94, z: 0 }));
    house.add(box(w - 0.04, 1.18, 0.03, glass, { x, y: 1.02, z: 0.03 }));
    house.add(box(0.04, 1.18, 0.05, white, { x, y: 1.02, z: 0.04 }));
    house.add(box(w + 0.3, 0.05, 0.16, white, { x, y: 0.9, z: 0.06 })); // sill
    for (const s of [-1, 1]) house.add(box(w / 2, 1.34, 0.035, shutterM, { x: x + s * (w / 2 + 0.06 + w / 4), y: 0.94, z: 0.02 }));
  }
  // a solar water heater on the front slope, near the right end: a tilted collector and the white tank above it
  const tPos = (t: number) => ({ z: FRONT + (RZ - FRONT) * t, y: EAVE + (RIDGE - EAVE) * t + 0.08 });
  const tilt = Math.atan2(RIDGE - EAVE, FRONT - RZ);
  const p1 = tPos(0.42), p2 = tPos(0.74);
  house.add(box(1.0, 0.05, 1.5, mat('#24324f', { rough: 0.2, metal: 0.4 }), { x: 10.3, y: p1.y, z: p1.z, rx: tilt + 0.35 }));
  house.add(box(0.04, 0.5, 0.04, white, { x: 9.85, y: p1.y, z: p1.z - 0.5 }));
  house.add(box(0.04, 0.5, 0.04, white, { x: 10.75, y: p1.y, z: p1.z - 0.5 }));
  house.add(cyl(0.27, 0.27, 1.15, white, { x: 10.3, y: p2.y + 0.3, z: p2.z, rz: Math.PI / 2 }, 16));
  mergeStatic(house);
  house.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = false; o.userData.noCast = true; } }); // the sun is in front of it
  root.add(house);
  blocks.push({ x0: -1, x1: W + 1, z0: -1, z1: 0.32 });

  // ---- fences: a tall one on the left with bougainvillea, one on the right with an open gate to the field
  const fenceM = mat('#8a5c3b', { rough: 0.75 });
  const fence = new THREE.Group();
  const run = (x: number, z0: number, z1: number) => {
    for (let z = z0; z <= z1 + 1e-6; z += 1.5) fence.add(box(0.1, 1.7, 0.1, fenceM, { x, z }));
    for (const y of [0.25, 0.85, 1.45]) fence.add(box(0.04, 0.18, z1 - z0, fenceM, { x: x + (x < 1 ? 0.06 : -0.06), y, z: (z0 + z1) / 2 }));
  };
  run(-0.1, 0.3, 7.8);
  run(W + 0.1, 0.3, 4.8);
  run(W + 0.1, 6.6, 7.8);
  // the gate opening: two taller posts and an arch beam
  for (const z of [4.8, 6.6]) fence.add(box(0.14, 2.2, 0.14, fenceM, { x: W + 0.1, z }));
  fence.add(box(0.14, 0.14, 1.94, fenceM, { x: W + 0.1, y: 2.1, z: 5.7 }));
  mergeStatic(fence);
  root.add(fence);
  blocks.push({ x0: -1, x1: 0.15, z0: 0, z1: 9 }, { x0: W - 0.15, x1: W + 1, z0: 0, z1: 4.95 }, { x0: W - 0.15, x1: W + 1, z0: 6.45, z1: 9 });
  const flowers: { x: number; y: number; z: number; s: number; color: string }[] = [];
  for (let i = 0; i < 110; i++) {
    const z = 0.5 + r() * 6.8, y = 0.5 + r() * 1.35 + Math.sin(z * 1.3) * 0.15;
    flowers.push({ x: 0.04 + r() * 0.14, y, z, s: 0.7 + r() * 0.7, color: i % 3 ? ['#d6338a', '#e64c9b', '#c2257a'][i % 3] : '#4f8a3a' });
  }
  root.add(scatter(new THREE.IcosahedronGeometry(0.11, 0), mat('#ffffff', { rough: 0.8 }), flowers));

  // a low box hedge along the front of the garden: the gate is the way into the field
  const hedge = new THREE.Group();
  const hedgeM = mat('#4f7a36', { rough: 0.9 });
  for (let x = 0.4; x < W; x += 1.45) hedge.add(rbox(1.5, 0.55, 0.55, hedgeM, 0.2, { x: x + 0.3, z: 8.75 }));
  mergeStatic(hedge);
  root.add(hedge);
  blocks.push({ x0: -1, x1: W + 0.2, z0: 8.45, z1: 9.1 });

  // ---- the pergola: four posts, two beams, rafters whose shadows stripe the patio
  const wood = mat('#9b6a43', { rough: 0.6 });
  const perg = new THREE.Group();
  const posts = [[6.5, 1.65], [9.9, 1.65], [6.5, 4.55], [9.9, 4.55]];
  for (const [x, z] of posts) {
    perg.add(box(0.13, 2.45, 0.13, wood, { x, z }));
    perg.add(box(0.2, 0.08, 0.2, wood, { x, z })); // foot plate
    blocks.push({ x0: x - 0.16, x1: x + 0.16, z0: z - 0.16, z1: z + 0.16 });
  }
  mergeStatic(perg);
  root.add(perg);
  // the roof (beams, rafters and the vine on them) is its own group: when he is under it, it fades so the camera
  // sees him from above, as the walls do indoors; its shadow stays, so the striped light on the patio remains
  const roof = new THREE.Group();
  roof.name = 'pergola-roof';
  roof.userData.area = { x0: 6.25, x1: 10.15, z0: 1.4, z1: 4.8 };
  const roofWood = mat('#9b6a43', { rough: 0.6 }).clone();
  for (const z of [1.65, 4.55]) roof.add(box(4.0, 0.2, 0.09, roofWood, { x: 8.2, y: 2.3, z }));
  for (let i = 0; i < 10; i++) roof.add(box(0.055, 0.14, 3.5, roofWood, { x: 6.35 + i * 0.41, y: 2.5, z: 3.1 }));
  mergeStatic(roof);
  root.add(roof);
  // a vine along the rafters: leafy clumps, with their own (dappled) shadow
  const vine: { x: number; y: number; z: number; s: number; sy: number; color: string }[] = [];
  for (let i = 0; i < 80; i++) {
    const t = r();
    const onFront = i < 30;
    vine.push({ x: onFront ? 6.3 + t * 3.8 : 6.35 + Math.floor(r() * 10) * 0.41, y: onFront ? 2.22 + r() * 0.36 : 2.6 + r() * 0.06, z: onFront ? 4.55 + (r() - 0.5) * 0.22 : 1.6 + r() * 3.0, s: 0.42 + r() * 0.45, sy: 0.5, color: ['#4e7d34', '#5f9140', '#3f6b2a', '#6a9a45'][i % 4] });
  }
  roof.add(scatter(new THREE.IcosahedronGeometry(0.17, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 }), vine, true));
  const climb: typeof vine = [];
  for (let i = 0; i < 10; i++) climb.push({ x: 6.5 + (r() - 0.5) * 0.1, y: 0.4 + i * 0.2, z: 4.55 + (r() - 0.5) * 0.15, s: 0.45 + r() * 0.3, sy: 0.8, color: '#4e7d34' });
  root.add(scatter(new THREE.IcosahedronGeometry(0.17, 0), mat('#ffffff', { rough: 0.8 }), climb, true));

  // string lights: three strands from the back beam to the front one, sagging; the bulbs glow, the wire is thin
  const bulbs: { x: number; y: number; z: number }[] = [];
  const wirePts: THREE.Vector3[][] = [];
  for (const x of [7.2, 8.2, 9.2]) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24, z = 1.7 + t * 2.8, y = 2.36 - Math.sin(Math.PI * t) * 0.32;
      pts.push(new THREE.Vector3(x, y, z));
      if (i % 2 === 1) bulbs.push({ x, y: y - 0.04, z });
    }
    wirePts.push(pts);
  }
  root.add(scatter(new THREE.SphereGeometry(0.028, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd89a', toneMapped: false }), bulbs));
  const wires = wirePts.map((p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 24, 0.004, 4, false));
  const wireMesh = new THREE.Mesh(mergeGeos(wires), mat('#2a2630', { rough: 0.6 }));
  noShadow(wireMesh);
  root.add(wireMesh);

  // ---- the seating corner: the lounge facing the garden, a low round table, a rug
  const LX = 8.2, LZ = 2.4;
  const lounge = buildLounge();
  lounge.position.set(LX, 0, LZ);
  lounge.userData.id = 'lounge';
  root.add(lounge);
  blocks.push({ x0: LX - 1.05, x1: LX + 1.05, z0: LZ - 0.6, z1: LZ + 0.3 });
  spots.lounge = { x: LX, z: LZ, face: 0, pose: 'sit' };
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.5), new THREE.MeshStandardMaterial({ map: rugTexture(), roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1 }));
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(LX, 0.014, 3.75);
  rug.receiveShadow = true; rug.userData.noCast = true;
  root.add(rug);
  const table = new THREE.Group();
  table.add(cyl(0.4, 0.4, 0.04, mat('#e9e2d6', { rough: 0.6 }), { y: 0.38 }, 40));
  table.add(cyl(0.05, 0.07, 0.38, wood, {}, 12));
  table.add(cyl(0.22, 0.24, 0.025, wood, {}, 24));
  mergeStatic(table);
  table.add(noShadow(cyl(0.05, 0.04, 0.1, mat('#5b8fbf', { rough: 0.4 }), { x: 0.12, y: 0.42, z: -0.05 }, 12))); // a jug
  table.add(noShadow(cyl(0.035, 0.03, 0.09, mat('#f3efe6', { rough: 0.3 }), { x: -0.1, y: 0.42, z: 0.08 }, 12))); // a cup
  table.position.set(LX, 0, 3.85);
  root.add(table);
  blocks.push({ x0: LX - 0.45, x1: LX + 0.45, z0: 3.4, z1: 4.3 });

  const olive = buildOlive(r);
  olive.position.set(5.35, 0, 1.15); // the back corner by the house: it frames the seating, never blocks the view
  root.add(olive);
  blocks.push({ x0: 5.0, x1: 5.7, z0: 0.8, z1: 1.5 });
  for (const [x, z] of [[10.6, 2.0], [10.65, 2.65], [3.0, 0.62]]) {
    const lv = buildLavender(r);
    lv.position.set(x, 0, z);
    root.add(lv);
    blocks.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3 });
  }

  // ---- the flower field beyond the gate: a mown path to a clearing, wildflowers in patches of colour all around,
  // running on into the haze. Blooms and stems are one draw each and cast no shadow.
  const dryM = new THREE.MeshStandardMaterial({ color: '#c9b47e', roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 });
  {
    const pos: number[] = [], idx: number[] = [];
    FIELD_PATH.forEach(([x, z], i) => {
      const [ax, az] = FIELD_PATH[Math.max(0, i - 1)], [bx, bz] = FIELD_PATH[Math.min(FIELD_PATH.length - 1, i + 1)];
      const l = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / l, nz = (bx - ax) / l;
      pos.push(x + nx * PATH_HALF, 0.006, z + nz * PATH_HALF, x - nx * PATH_HALF, 0.006, z - nz * PATH_HALF);
      if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const path = new THREE.Mesh(g, dryM);
    path.receiveShadow = true; path.userData.noCast = true;
    root.add(path);
    const clear = new THREE.Mesh(new THREE.CircleGeometry(CLEARING.r, 40), dryM);
    clear.rotation.x = -Math.PI / 2; clear.position.set(CLEARING.x, 0.006, CLEARING.z);
    clear.receiveShadow = true; clear.userData.noCast = true;
    root.add(clear);
  }
  const offPath = (x: number, z: number, m: number) => distTo(FIELD_PATH, x, z) > PATH_HALF + m && Math.hypot(x - CLEARING.x, z - CLEARING.z) > CLEARING.r + m;
  const palette = ['#e03c31', '#f5f1e6', '#f2c641', '#9a78d4', '#5f86e0', '#f08bb5'];
  const blooms: { x: number; y: number; z: number; ry: number; s: number; sy: number; color: string }[] = [];
  const stems: { x: number; y: number; z: number; ry: number; rx: number; s: number; sy: number; color: string }[] = [];
  const addFlower = (x: number, z: number, big: number) => {
    const n = noise2(x * 0.35, z * 0.35), k = Math.floor(n * palette.length * 0.999);
    const color = r() < 0.18 ? palette[Math.floor(r() * palette.length)] : palette[k];
    const h = (0.16 + r() * 0.24) * big;
    blooms.push({ x, y: h, z, ry: r() * 3, s: (1.0 + r() * 0.7) * big, sy: 0.6, color });
    stems.push({ x, y: 0, z, ry: r() * 3, rx: (r() - 0.5) * 0.3, s: big, sy: h / big, color: '#86ad50' });
  };
  // near: where he walks (x 12.3 - 26.5, z 0.2 - 12.5), dense, never on the path
  for (let n = 0; n < 13000;) { const x = 12.35 + r() * 14.2, z = 0.25 + r() * 12.3; if (!offPath(x, z, 0.05)) continue; addFlower(x, z, 1); n++; }
  // and the meadow's own grass between the flowers, a little taller than the lawn's
  for (let n = 0; n < 7000;) {
    const x = 12.35 + r() * 14.2, z = 0.25 + r() * 12.3;
    if (!offPath(x, z, 0.02)) continue;
    stems.push({ x, y: 0, z, ry: r() * 3, rx: (r() - 0.5) * 0.5, s: 1.3, sy: (0.12 + r() * 0.16) / 1.3, color: ['#7aa843', '#8fb653', '#a3b95c'][n % 3] }); n++;
  }
  // far: on into the haze behind and beside it, sparser and larger so they still read from afar
  for (let n = 0; n < 6000;) {
    const x = 12 + r() * 36, z = -24 + r() * 42;
    if (x < 26.6 && z > 0.2 && z < 12.6) continue;
    if (x < 13 && z > -0.5) continue;
    addFlower(x, z, 1.7 + r() * 0.8); n++;
  }
  root.add(scatter(new THREE.OctahedronGeometry(0.035, 0), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.7 }), blooms));
  root.add(scatter(blade, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide }), stems));
  root.userData.fieldPath = FIELD_PATH;
  root.userData.clearing = CLEARING;
  // low hills on the horizon, behind the field
  const hills: { x: number; y: number; z: number; s: number; sy: number; color: string }[] = [];
  for (let i = 0; i < 7; i++) hills.push({ x: -10 + i * 10 + r() * 4, y: -4, z: -38 - r() * 6, s: 9 + r() * 5, sy: 0.55, color: ['#8fa35e', '#a0ad66', '#7f9654'][i % 3] });
  const hillM = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  root.add(scatter(new THREE.IcosahedronGeometry(1, 2), hillM, hills));

  // ---- far away: a line of trees and low hills in the haze
  const far: { x: number; y: number; z: number; s: number; sy: number; color: string }[] = [];
  for (let i = 0; i < 46; i++) {
    const a = -0.4 + (i / 45) * 3.9; // around the left, front and right of the garden
    const d = 20 + r() * 9;
    far.push({ x: W / 2 + Math.cos(a + Math.PI) * d * 1.2, y: 0, z: D / 2 + Math.sin(a) * d, s: 2 + r() * 2.2, sy: 1.4 + r() * 0.9, color: ['#5d7a4a', '#6b8655', '#566f45'][i % 3] });
  }
  const treeGeo = new THREE.IcosahedronGeometry(1, 1);
  treeGeo.translate(0, 0.8, 0);
  root.add(scatter(treeGeo, new THREE.MeshLambertMaterial({ color: '#ffffff' }), far.filter((_, i) => i % 3)));
  // tall slim cypresses among them, as along a Mediterranean field
  const cyp = new THREE.ConeGeometry(0.55, 1, 8);
  cyp.translate(0, 0.5, 0);
  root.add(scatter(cyp, new THREE.MeshLambertMaterial({ color: '#ffffff' }), far.filter((_, i) => !(i % 3)).map((t) => ({ ...t, s: 1.4 + r() * 0.6, sy: 4 + r() * 2, color: '#3f5f37' }))));

  root.add(skyDome(W / 2, D / 2));
  const fog = new THREE.Fog('#f2c08c', 24, 70);

  // everything static that the iPhone should not have to redo each frame
  root.traverse((o) => { o.matrixAutoUpdate = o === root; o.updateMatrix(); });
  root.updateMatrixWorld(true);
  // where he may walk: the garden (fences and hedge are blocks) and, beyond the gate, only the path and the clearing
  const mask = (x: number, z: number) => x > W + 0.25 && offPath(x, z, -0.12);
  return { id: 'garden', root, spots, blocks, width: 26.6, depth: 12.4, screens: [], lamps: [], night: false, fog, mask };
}

function mergeGeos(gs: THREE.BufferGeometry[]) {
  const g = new THREE.BufferGeometry();
  let n = 0;
  for (const x of gs) n += x.getAttribute('position').count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), idx: number[] = [];
  let o = 0;
  for (const x of gs) {
    pos.set(x.getAttribute('position').array as Float32Array, o * 3);
    nor.set(x.getAttribute('normal').array as Float32Array, o * 3);
    const ix = x.index ? Array.from(x.index.array) : Array.from({ length: x.getAttribute('position').count }, (_, i) => i);
    for (const i of ix) idx.push(i + o);
    o += x.getAttribute('position').count;
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

function plasterTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = '#efdcc2'; g.fillRect(0, 0, 128, 128);
    const r = rng(3);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(150,110,70,0.07)'; g.fillRect(r() * 128, r() * 128, 1 + r() * 3, 1 + r() * 3); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 1.3);
  return t;
}
// rows of round terracotta tiles: each tile lit on top and shaded below, rows offset by half a tile
function tileTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = '#9e3f2a'; g.fillRect(0, 0, 128, 64);
    for (let row = 0; row < 2; row++) for (let i = -1; i < 5; i++) {
      const x = i * 32 + (row ? 16 : 0), y = row * 32;
      const gr = g.createLinearGradient(x, 0, x + 32, 0);
      gr.addColorStop(0, '#a8452e'); gr.addColorStop(0.45, '#d46b47'); gr.addColorStop(1, '#963b27');
      g.fillStyle = gr; g.fillRect(x + 1, y, 30, 29);
      g.fillStyle = 'rgba(60,20,10,0.35)'; g.fillRect(x + 1, y + 27, 30, 3);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// louvred shutters, sage green
function slatTexture() {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 64;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = '#7f9e88'; g.fillRect(0, 0, 32, 64);
    for (let y = 2; y < 64; y += 5) { g.fillStyle = '#5f7d69'; g.fillRect(2, y + 3, 28, 1.5); g.fillStyle = '#93b29c'; g.fillRect(2, y, 28, 1); }
    g.fillStyle = '#6c8a75'; g.fillRect(0, 0, 2, 64); g.fillRect(30, 0, 2, 64);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function rugTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 96;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = '#e8dcc6'; g.fillRect(0, 0, 128, 96);
    g.fillStyle = '#c96f4a'; g.fillRect(0, 0, 128, 8); g.fillRect(0, 88, 128, 8);
    g.fillStyle = '#3f7f74'; for (let x = 10; x < 128; x += 18) g.fillRect(x, 18, 6, 60);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
