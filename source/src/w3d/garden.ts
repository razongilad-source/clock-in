// The garden behind the house at golden hour, and the flower field beyond its gate. The house, the terrace, the
// pergola and the trees are baked (baked.ts); here grow the things that move in the wind: the lawn's grass and
// the field's flowers, drawn from one small sheet of real modelled blooms, lit by the same baked ground light they
// stand on. Around it all lies a painted panorama of the countryside.
import * as THREE from 'three';
import { Spot } from './house';
import { Place, bakedRoot } from './places';
import { BakedPlace, LIGHT } from './baked';

export const GARDEN_SUN = new THREE.Vector3(-0.76, 0.5, 0.56).normalize(); // where the baked sun stands

// a small seeded random, so the garden looks the same every visit
function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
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
const STEPS = [[2.0, 0.85], [2.35, 1.45], [2.95, 1.95], [3.65, 2.3], [4.4, 2.55], [5.15, 2.75], [5.85, 2.95], [10.6, 4.95], [11.0, 5.35], [11.45, 5.7]];

// ---- plants on cards: each stands on its spot, turns to the viewer, and sways
type Card = { x: number; z: number; y: number; w: number; h: number; cell: number; c: [number, number, number]; bend: number };
const VERT = /* glsl */ `
attribute vec4 aP; attribute vec4 aS; attribute vec4 aC;
uniform float uTime; uniform vec3 uGu, uGv; uniform vec4 uGr; uniform vec3 uFar;
uniform sampler2D uLm; uniform float uMax; uniform vec3 uDay; uniform vec4 uMan, uStir;
varying vec2 vUv; varying vec3 vC; varying float vH; varying vec3 vW;
#include <fog_pars_vertex>
void main() {
  // aP: foot x, height of the card's bottom, foot z, phase;  aS: width, height, cell, how far it bends
  vec3 foot = vec3(aP.x, 0.0, aP.z); vec3 to = cameraPosition - foot; float r = length(to.xz) + 1e-4; vec3 right = vec3(to.z, 0.0, -to.x) / r;
  // the bloom also leans back toward a viewer who looks from above
  float lean = aP.y > 0.01 ? clamp(to.y / (r + to.y), 0.0, 0.8) : 0.0; vec3 up = normalize(vec3(-to.x / r * lean, 1.0 - lean * 0.6, -to.z / r * lean));
  float gust = sin(uTime * 1.3 + aP.x * 0.55 + aP.z * 0.35) * 0.6 + sin(uTime * 2.7 + aP.w * 6.28) * 0.4; float top = aP.y + position.y * aS.y;
  vec3 p = foot + right * position.x * aS.x + (aP.y > 0.01 ? vec3(0.0, aP.y, 0.0) + up * position.y * aS.y : vec3(0.0, position.y * aS.y, 0.0));
  p.x += (0.35 + gust) * aS.w * top * top * 3.0; p.z += gust * 0.4 * aS.w * top * top * 3.0;
  // they part round his legs, and nod after him
  vec2 away = foot.xz - uMan.xz; float dm = length(away) + 1e-3, by = uMan.w > 0.0 ? 1.0 - smoothstep(0.10, 0.62, dm) : 0.0, hi = min(1.0, top * 1.6);
  p.xz += away / dm * by * 0.26 * hi; p.y -= by * 0.10 * hi * hi; vec2 st = foot.xz - uStir.xy; p.xz += uStir.zw * 1.5 * exp(-dot(st, st) * 1.5) * hi;
  vec4 mvPosition = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
  float cx = mod(aS.z, 4.0), cy = floor(aS.z / 4.0); vUv = vec2((cx + position.x + 0.5) * 0.25, (cy + 1.0 - position.y) * 0.5);
  // the light that falls on the ground where it stands (read once per plant)
  vec3 q = vec3(foot.x, foot.z, 1.0); vec3 l = textureLod(uLm, vec2(dot(uGu, q), dot(uGv, q)), 1.0).rgb; float inside = step(uGr.x, foot.x) * step(foot.x, uGr.y) * step(uGr.z, foot.z) * step(foot.z, uGr.w);
  vec3 E = mix(uFar, l * l * uMax, inside); vH = position.y; vC = aC.rgb * E * uDay; vW = p;
  #include <fog_vertex>
}`;
const FRAG = /* glsl */ `
uniform sampler2D map; uniform vec3 uSun; varying vec2 vUv; varying vec3 vC; varying float vH; varying vec3 vW;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv); float a = t.a; a = clamp((a - 0.51) / max(fwidth(a), 0.0001) + 0.5, 0.0, 1.0); if (a < 0.05) discard;
  // the evening sun shines through petals and blades when you look toward it
  float thru = pow(max(0.0, dot(normalize(vW - cameraPosition), uSun)), 3.0); vec3 col = t.rgb * vC * (0.62 + 0.55 * vH) * (1.0 + 1.1 * thru);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
function cards(list: Card[], B: BakedPlace, r: () => number) {
  const g = new THREE.InstancedBufferGeometry(), n = list.length, P = new Float32Array(n * 4), S = new Float32Array(n * 4), C = new Float32Array(n * 4);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  list.forEach((c, i) => { P.set([c.x, c.y, c.z, r()], i * 4); S.set([c.w, c.h, c.cell, c.bend], i * 4); C.set([...c.c, 1], i * 4); });
  g.setAttribute('aP', new THREE.InstancedBufferAttribute(P, 4)); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.setAttribute('aC', new THREE.InstancedBufferAttribute(C, 4));
  g.instanceCount = n;
  const k = B.info.groundLM ?? [0, 0, 0, 0, 0, 0];
  const m = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, fog: true, side: THREE.DoubleSide, uniforms: {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), map: { value: B.tex.flora }, uTime: LIGHT.uTime, uMan: LIGHT.uMan, uStir: LIGHT.uStir, uGu: { value: new THREE.Vector3(k[0], k[1], k[2]) }, uGv: { value: new THREE.Vector3(k[3], k[4], k[5]) },
    uGr: { value: new THREE.Vector4(-1.1, 27.1, -1.1, 13.1) }, uFar: { value: new THREE.Color(1.55, 1.12, 0.80) }, uLm: { value: B.lm.garden.day }, uMax: { value: B.info.dayMax }, uDay: LIGHT.uDay, uSun: { value: GARDEN_SUN } } });
  m.alphaToCoverage = true;
  // the coverage softens the edges; the picture itself stays opaque (or the page would shine through the petals' rims)
  m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.ZeroFactor; m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor;
  const mesh = new THREE.Mesh(g, m);
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.userData.baked = true; mesh.raycast = () => {};
  return mesh;
}

export function buildGarden(B: BakedPlace): Place & { fog: THREE.Fog; mask: (x: number, z: number) => boolean } {
  const W = 12, D = 8.5, { root } = bakedRoot(B, 27, 12.5), r = rng(11);
  const spots: Record<string, Spot> = { lounge: { x: 8.2, z: 2.4, face: 0, pose: 'sit' } };
  const LX = 8.2, LZ = 2.4;
  const blocks: Place['blocks'] = [
    { x0: -1, x1: W + 1, z0: -1, z1: 0.32 }, { x0: -1, x1: 0.15, z0: 0, z1: 9 }, { x0: W - 0.15, x1: W + 1, z0: 0, z1: 4.95 }, { x0: W - 0.15, x1: W + 1, z0: 6.45, z1: 9 }, { x0: -1, x1: W + 0.2, z0: 8.45, z1: 9.1 },
    { x0: LX - 1.05, x1: LX + 1.05, z0: LZ - 0.6, z1: LZ + 0.3 }, { x0: LX - 0.45, x1: LX + 0.45, z0: 3.4, z1: 4.3 }, { x0: 5.0, x1: 5.7, z0: 0.8, z1: 1.5 }];
  for (const [x, z] of [[6.5, 1.65], [9.9, 1.65], [6.5, 4.55], [9.9, 4.55]]) blocks.push({ x0: x - 0.16, x1: x + 0.16, z0: z - 0.16, z1: z + 0.16 });
  for (const [x, z] of [[10.62, 2.0], [10.62, 2.62], [2.8, 0.62], [3.2, 0.62], [1.1, 0.62]]) blocks.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3 });
  // the pergola's roof is its own group: seen from above while he is under it, it fades so he stays in view
  const roof = new THREE.Group();
  roof.name = 'pergola-roof';
  roof.userData.area = { x0: 6.25, x1: 10.15, z0: 1.4, z1: 4.8 };
  for (const [name, m] of B.meshes) if (name.startsWith('roof|')) roof.add(m);
  root.add(roof);

  // ---- what grows
  const list: Card[] = [];
  const offPath = (x: number, z: number, m: number) => distTo(FIELD_PATH, x, z) > PATH_HALF + m && Math.hypot(x - CLEARING.x, z - CLEARING.z) > CLEARING.r + m;
  const onStone = (x: number, z: number) => (x > 6.05 && x < 10.35 && z > 1.2 && z < 5.0) || STEPS.some(([px, pz]) => Math.hypot(px - x, (pz - z) * 1.2) < 0.3);
  const shade = (v: number, warm: number): [number, number, number] => [v * (0.92 + warm * 0.2), v, v * (0.88 - warm * 0.22)];
  // the lawn: short tufts, thicker along the walls and fences
  for (let n = 0; n < 7600;) {
    const edge = r() < 0.2, x = edge && r() < 0.5 ? (r() < 0.5 ? 0.05 + r() * 0.2 : 11.75 + r() * 0.25) : r() * 12, z = edge ? 0.12 + r() * (r() < 0.5 ? 0.25 : 8.2) : 0.15 + r() * 8.3;
    if (onStone(x, z)) continue;
    const h = (edge ? 0.10 : 0.046) + r() * 0.040, v = 0.50 + r() * 0.30;
    list.push({ x, z, y: 0, w: h * (1.5 + r() * 0.6), h, cell: 6, c: shade(v, noise2(x * 0.7, z * 0.7)), bend: 0.6 }); n++;
  }
  // the field: tall grass and seed heads, and flowers whose kinds come in drifts
  const flower = (x: number, z: number, big: number) => {
    const n = noise2(x * 0.32 + 7, z * 0.32), kind = r() < 0.2 ? Math.floor(r() * 6) : Math.min(5, Math.floor(n * 6.2)), h = (0.20 + r() * 0.24) * big, v = 0.85 + r() * 0.35;
    if (kind === 5) { const H = (0.30 + r() * 0.16) * big; list.push({ x, z, y: 0, w: H, h: H, cell: 5, c: [v, v, v], bend: 0.5 }); return; }
    const s = [0.105, 0.085, 0.075, 0.062, 0.100][kind] * (0.8 + r() * 0.5) * big;
    list.push({ x, z, y: h - s * 0.5, w: s, h: s, cell: kind, c: [v, v, v], bend: 0.5 });
    list.push({ x, z, y: 0, w: 0.16 * big, h: h * 1.02, cell: 6, c: shade(0.62 + r() * 0.3, 0.3), bend: 0.5 });
  };
  const thin = (x: number, z: number) => offPath(x, z, 0.0);
  for (let n = 0; n < 9400;) { const x = 12.35 + r() * 15.6, z = -5.6 + r() * 18.4; if (!offPath(x, z, 0.06)) continue; flower(x, z, 1); n++; }
  for (let n = 0; n < 9200;) { const x = 12.3 + r() * 15.8, z = -5.8 + r() * 18.8; if (!thin(x, z)) continue; const near = !offPath(x, z, 0.3), dry = r() < 0.16 && !near, h = (near ? 0.10 : dry ? 0.36 : 0.19) + r() * 0.15; list.push({ x, z, y: 0, w: h * (dry ? 0.8 : 1.25), h, cell: dry ? 7 : 6, c: shade(0.72 + r() * 0.45, 0.3 + noise2(x * 0.4, z * 0.4) * 0.8), bend: 0.6 }); n++; }
  // the border at the front of the lawn: low by the grass, taller behind, in drifts of lavender, daisies and poppies
  for (let n = 0; n < 1500; n++) { const x = -1 + r() * 13.4, z = 8.45 + Math.pow(r(), 0.8) * 1.5, k = 0.62 + (z - 8.45) * 0.30; if (r() < 0.5) flower(x, z, k); else { const h = (0.13 + r() * 0.12) * (0.8 + k * 0.4); list.push({ x, z, y: 0, w: h * 1.3, h, cell: r() < 0.12 ? 7 : 6, c: shade(0.62 + r() * 0.4, 0.3 + r() * 0.4), bend: 0.5 }); } }
  for (let n = 0; n < 1300; n++) { const x = -2 + r() * 14.4, z = 9.9 + r() * 5; if (r() < 0.45) flower(x, z, 1.05); else { const h = 0.2 + r() * 0.2; list.push({ x, z, y: 0, w: h * 1.3, h, cell: r() < 0.2 ? 7 : 6, c: shade(0.7 + r() * 0.4, 0.4 + r() * 0.5), bend: 0.5 }); } }
  for (let n = 0; n < 2600; n++) { // the near edge of the field thins out instead of ending
    const x = -3 + r() * 34, z = 12.3 + Math.pow(r(), 1.7) * 11; if (r() < 0.6) flower(x, z, 1.05 + r() * 0.3); else { const h = 0.24 + r() * 0.2; list.push({ x, z, y: 0, w: h * 1.35, h, cell: r() < 0.2 ? 7 : 6, c: shade(0.7 + r() * 0.4, 0.4 + r() * 0.5), bend: 0.5 }); }
  }
  for (let n = 0; n < 2300; n++) { // and to the sides: past the clearing, and beyond the ivy fence
    const side = r() < 0.84, x = side ? 27.6 + Math.pow(r(), 1.4) * 34 : -1.6 - r() * 14, z = -5.6 + r() * 19.5, k = side ? 1.1 + (x - 27.6) * 0.035 : 1.4;
    if (r() < 0.58) flower(x, z, k); else { const h = (0.26 + r() * 0.24) * k; list.push({ x, z, y: 0, w: h * 1.4, h, cell: r() < 0.2 ? 7 : 6, c: shade(0.72 + r() * 0.4, 0.4 + r() * 0.5), bend: 0.45 }); }
  }
  for (let n = 0; n < 7600;) { // on into the distance, sparser and larger, so that they still read from afar
    const q = r(), x = -16 + r() * 78, z = q < 0.8 ? -5 - Math.pow(r(), 1.25) * 46 : 13 + r() * 14;
    if ((x < 28 && x > 12 && z > -5.6 && z < 13.1) || (x < 12.2 && x > -1 && z > -7.4 && z < 13.1)) continue;
    const far = Math.min(1, Math.max(0, (-z - 6) / 40)); if (r() < 0.55) flower(x, z, 1.4 + r() * 0.8 + far * 1.3); else { const h = (0.35 + r() * 0.35) * (1 + far * 1.2); list.push({ x, z, y: 0, w: h * 1.8, h, cell: r() < 0.25 ? 7 : 6, c: shade(0.75 + r() * 0.4, 0.5 + r() * 0.5), bend: 0.35 }); } n++;
  }
  root.add(cards(list, B, r));
  root.userData.fieldPath = FIELD_PATH;
  root.userData.clearing = CLEARING;

  // ---- the country around: a panorama from 12 degrees below the horizon to 78 above, far enough not to slide
  const R = 160, lo = THREE.MathUtils.degToRad(-12), hi = THREE.MathUtils.degToRad(78);
  const dome = new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, Math.PI / 2 - hi, hi - lo), P = dome.attributes.position as THREE.BufferAttribute, uv = dome.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    uv.setY(i, 1 - (Math.asin(THREE.MathUtils.clamp(y / R, -1, 1)) - lo) / (hi - lo));
    let u = Math.atan2(x, -z) / (Math.PI * 2) + 0.5;
    const lon = i % 65; if (lon === 0 || lon === 64) u = Math.round(u) ? u : u; // (the seam is handled below)
    uv.setX(i, u);
  }
  // unwrap the seam: each ring starts at its own angle and runs on without a jump
  for (let ring = 0; ring * 65 < P.count; ring++) for (let k = 1; k < 65; k++) { const a = uv.getX(ring * 65 + k - 1); let b = uv.getX(ring * 65 + k); while (b - a > 0.5) b -= 1; while (a - b > 0.5) b += 1; uv.setX(ring * 65 + k, b); }
  B.tex.pano.wrapS = THREE.RepeatWrapping;
  const sky = new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ map: B.tex.pano, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false }));
  sky.position.set(13, -8.5, 5); sky.renderOrder = -1; sky.layers.set(1); sky.userData.baked = true; sky.raycast = () => {};
  root.add(sky);
  const fog = new THREE.Fog('#f3cda6', 26, 120);

  root.traverse((o) => { o.matrixAutoUpdate = o === root; if (!o.userData.baked || o === sky) o.updateMatrix(); });
  root.updateMatrixWorld(true);
  // where he may walk: the garden (fences and hedge are blocks) and, beyond the gate, only the path and the clearing
  const mask = (x: number, z: number) => x > W + 0.25 && offPath(x, z, -0.12);
  void D;
  return { id: 'garden', root, spots, blocks, width: 26.6, depth: 12.4, screens: [], lamps: [], night: false, fog, mask };
}
