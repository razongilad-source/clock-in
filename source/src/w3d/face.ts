// His face: a head sculpted for him in Blender, with lids that close, a mouth that smiles, talks and chews, eyes that
// turn on their own, and hair made of thousands of thin ribbons of strands grown from the scalp.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import type { HumanLook } from './human';

const EK = 0.04; // metres: the largest move stored for an expression (tools/packman.mjs)
const MORPHS = ['blink', 'smile', 'brow', 'jaw'] as const;
export type Morph = (typeof MORPHS)[number];
type Part = { geo: THREE.BufferGeometry; extras: Record<string, unknown> };
export type Head = { head: THREE.BufferGeometry; teeth: THREE.BufferGeometry; eye: THREE.Vector3; R: number; mouth: THREE.Vector3 };

function unpack(m: THREE.Mesh): THREE.BufferGeometry {
  const s = m.geometry, g = new THREE.BufferGeometry(), p = s.attributes.position, n = p.count, P = new Float32Array(n * 3), v = new THREE.Vector3(), A = s.attributes;
  for (let i = 0; i < n; i++) v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).toArray(P, i * 3);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  if (A.normal) { const N = new Float32Array(n * 3); for (let i = 0; i < n; i++) v.fromBufferAttribute(A.normal, i).normalize().toArray(N, i * 3); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); }
  const put = (from: string, to: string) => { if (A[from]) g.setAttribute(to, A[from]); };
  put('_uv', 'uv'); put('_m', 'aM'); put('_x', 'aX'); put('_d', 'aD'); put('_c', 'color');
  if (A._j) { const J = new Uint16Array(n * 4); for (let i = 0; i < n * 4; i++) J[i] = A._j.getComponent(i >> 2, i & 3); g.setAttribute('skinIndex', new THREE.BufferAttribute(J, 4)); g.setAttribute('skinWeight', A._w); }
  const mo: THREE.BufferAttribute[] = [];
  for (const k of MORPHS) {
    const e = A['_e' + k], a = new Float32Array(n * 3);
    if (e) for (let i = 0; i < n; i++) { a[i * 3] = e.getX(i) * EK; a[i * 3 + 1] = e.getY(i) * EK; a[i * 3 + 2] = e.getZ(i) * EK; }
    mo.push(new THREE.BufferAttribute(a, 3));
  }
  if (MORPHS.some((k) => A['_e' + k])) { g.morphAttributes.position = mo; g.morphTargetsRelative = true; }
  g.setIndex(s.index);
  return g;
}

/** everything of the head and hair, fetched when a look first needs it */
export class Looks {
  private parts = new Map<string, Part>();
  heads = new Map<string, Head>();
  private tex = new Map<string, THREE.Texture>();
  private busy = new Map<string, Promise<void>>();
  constructor(private base: string, private q: string) {}
  private need(l: HumanLook) {
    const h = (n: string) => (n && n !== 'none' ? ['hair_' + l.body + '_' + n] : []);
    return ['head_' + l.body, 'hair_' + l.body + '_brows', ...h(l.hair), ...(l.body === 'm' || l.beard !== 'none' ? h(l.beard) : [])];
  }
  private texs(l: HumanLook) { return ['strands', `head_${l.body}_c`, `head_${l.body}_n`, `body_${l.body}_c`, `body_${l.body}_n`]; }
  has(l: HumanLook) { return this.need(l).every((n) => this.parts.has(n) || this.heads.has(n)) && this.texs(l).every((n) => this.tex.has(n)); }
  load(l: HumanLook) {
    const once = (id: string, f: () => Promise<void>) => { let p = this.busy.get(id); if (!p) { p = f().then(() => { this.busy.delete(id); }, (e) => { this.busy.delete(id); throw new Error('look: ' + id + ' ' + (e?.message || e)); }); this.busy.set(id, p); } return p; };
    return Promise.all([...this.need(l).filter((n) => !this.parts.has(n) && !this.heads.has(n)).map((n) => once(n, () => this.fetch(n))), ...this.texs(l).filter((n) => !this.tex.has(n)).map((n) => once('tex ' + n, () => this.texture(n)))]).then(() => {});
  }
  private async texture(n: string) {
    const t = await new THREE.TextureLoader().loadAsync(`${this.base}tex/${n}.webp${this.q}`);
    t.flipY = false; t.anisotropy = 8; t.colorSpace = n.endsWith('_c') ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    this.tex.set(n, t);
  }
  private async fetch(n: string) {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const g = await loader.loadAsync(`${this.base}${n}.glb${this.q}`);
    g.scene.updateMatrixWorld(true);
    const M: Record<string, THREE.Mesh> = {};
    let ex: Record<string, unknown> = {};
    g.scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) { M[o.name.replace(/_\d+$/, '')] = o as THREE.Mesh; } if (o.userData.eye) ex = o.userData; });
    if (n.startsWith('head_')) this.heads.set(n, { head: unpack(M.head), teeth: unpack(M.teeth), eye: new THREE.Vector3(...(ex.eye as [number, number, number])), R: ex.R as number, mouth: new THREE.Vector3(...(ex.mouth as [number, number, number])) });
    else this.parts.set(n, { geo: unpack(M.hair), extras: ex });
  }
  t(n: string) { return this.tex.get(n)!; }
  hair(body: string, n: string) { return this.parts.get('hair_' + body + '_' + n)?.geo; }
  head(body: string) { return this.heads.get('head_' + body)!; }
}

/** the outer corners of the eyes a little higher: an open, friendly look (the lids, the lashes and the skin round them together) */
function lift(g: THREE.BufferGeometry | undefined, eye: THREE.Vector3) {
  if (!g || g.userData.lifted) return;
  g.userData.lifted = true;
  const p = g.attributes.position as THREE.BufferAttribute, ex = eye.x + 0.0125;
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(p.getX(i)) - ex, y = p.getY(i) - eye.y, z = p.getZ(i) - eye.z - 0.004;
    if (Math.abs(x) > 0.03 || Math.abs(y) > 0.035 || z < -0.03) continue;
    p.setY(i, p.getY(i) + 0.0016 * Math.exp(-((x / 0.0085) ** 2) - (y / 0.012) ** 2) + 0.0010 * Math.exp(-(((x + 0.004) / 0.013) ** 2) - ((y - 0.020) / 0.008) ** 2));
  }
  p.needsUpdate = true;
}

// ---- skin ------------------------------------------------------------------------------------------------------------
export type SkinU = { uSkin: { value: THREE.Color }; uHair: { value: THREE.Color }; uBeard: { value: THREE.Vector4 }; uCrown: { value: number }; uFootCut: { value: number }; uSock: { value: number }; uUnder: { value: THREE.Vector4 } };
/** the painted skin in his own tone: light goes a little into it (red first), pores, an oily nose, and the shadow of
 * the hair that grows there */
export function skinMaterial(map: THREE.Texture, nmap: THREE.Texture, look: HumanLook, face: boolean) {
  const m = new THREE.MeshStandardMaterial({ map, normalMap: nmap, normalScale: new THREE.Vector2(face ? 1.5 : 1.15, face ? 1.5 : 1.15), roughness: 0.52, metalness: 0 });
  m.defines!.FORM = '';
  const hair = new THREE.Color(look.hairColor);
  const U: SkinU = { uSkin: { value: new THREE.Color(look.skin) }, uHair: { value: hair }, uBeard: { value: new THREE.Vector4(0, 0, 0, 0) }, uCrown: { value: 9 }, uFootCut: { value: 0.06 }, uSock: { value: 0.135 }, uUnder: { value: new THREE.Vector4(0, 0, 0, 0) } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vBind;${face ? '\nattribute vec4 aM, aX; varying vec4 vM, vX; uniform vec4 uUnder;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvBind = position;${face ? '\nvM = aM; vX = aX;\n// the shoulders go in a little under his shirt (x: how far; y, z: the neck\'s height and depth)\ntransformed -= normal * uUnder.x * smoothstep(0.072, 0.112, length(position.xz - vec2(0.0, uUnder.z))) * (1.0 - smoothstep(uUnder.y + 0.03, uUnder.y + 0.07, position.y));' : ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uSkin, uHair; uniform vec4 uBeard; uniform float uCrown, uFootCut, uSock; varying vec3 vBind; float gOil = 0.3, gHair = 0.0;${face ? '\nvarying vec4 vM, vX;' : ''}
        float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('void main() {', face ? 'void main() {' : 'void main() {\n  if (vBind.y < uFootCut) discard; // the foot is inside the shoe')
      .replace('#include <map_fragment>', `{
          vec3 k = texture2D(map, vMapUv).rgb * 1.6 * vec3(0.84, 0.85, 0.89); diffuseColor.rgb = uSkin * k;
          ${face ? `float fine = vn(vBind * 1700.0), soft = vn(vBind * 260.0);
          float b = dot(vM.rgb, uBeard.xyz), s = vM.a * uBeard.w * (1.0 - smoothstep(uCrown - 0.03, uCrown, vBind.y));
          gHair = clamp(max(b * (0.80 + 0.45 * soft), s * (0.95 + 0.25 * soft)) - 0.04, 0.0, 1.0);
          float d = gHair * mix(mix(0.62, 1.0, fine), 1.0, smoothstep(0.5, 0.9, gHair)); vec3 root = mix(uSkin * vec3(0.30, 0.31, 0.35), uHair * 0.95, mix(0.62, 0.90, gHair));
          diffuseColor.rgb = mix(diffuseColor.rgb, root, clamp(d * 1.12, 0.0, 0.97));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(uSkin * 0.45, uHair, 0.5), vX.a * 0.45);` : 'if (vBind.y < uSock) diffuseColor.rgb = vec3(0.86, 0.86, 0.88);'}
        }`)
      .replace('#include <normal_fragment_maps>', `{
          vec3 q = texture2D(normalMap, vNormalMapUv).xyz; vec2 nxy = (q.xy * 2.0 - 1.0) * normalScale; gOil = q.z; if (vBind.y < uSock) nxy *= 0.2;
          normal = normalize(tbn * vec3(nxy, sqrt(max(0.05, 1.0 - dot(nxy, nxy)))));
        }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.56, 0.29, gOil) + 0.25 * gHair;')
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/, `float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
        vec3 wr = vec3(0.34, 0.13, 0.08); vec3 irradiance = pow(clamp((dot(geometryNormal, directLight.direction) + wr) / (1.0 + wr), 0.0, 1.0), vec3(1.25)) * directLight.color;`).replace('reflectedLight.directSpecular += irradiance * specularBRDF', 'reflectedLight.directSpecular += dotNL * min(directLight.color, vec3(1.6)) * 0.62 * specularBRDF'));
  };
  m.customProgramCacheKey = () => 'skin6' + (face ? 'f' : 'b');
  m.userData.U = U;
  return m;
}

// ---- hair ------------------------------------------------------------------------------------------------------------
export function hairMaterial(strands: THREE.Texture, color: THREE.Color, sway: { value: THREE.Vector3 }, kind: 'hair' | 'beard' | 'brow') {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 1, metalness: 0, side: THREE.DoubleSide });
  m.defines!.FORM = '';
  m.alphaToCoverage = true;
  // the coverage softens the edges; the picture itself stays opaque
  m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.ZeroFactor; m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor;
  const uS = { value: strands };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uS, uSway: sway });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aX, aD; uniform vec3 uSway; varying vec4 vX; varying vec2 vUvH; varying vec3 vT; varying vec3 vBind;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vX = aX; vUvH = uv; vBind = position; vT = normalize(normalMatrix * aD.xyz);
        ${kind === 'hair' ? 'float far = aX.z * 0.20; float hang = clamp(far * far * 34.0 + aX.w * aX.w * 1.0, 0.0, 1.3); vec3 sw = uSway * hang; transformed += sw - aD.xyz * dot(sw, sw) * 1.6 * hang;' : ''}`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uS; varying vec4 vX; varying vec2 vUvH; varying vec3 vT; varying vec3 vBind; float gSh = 0.5; vec3 gTint = vec3(1.0);`)
      .replace('#include <map_fragment>', `{
          vec3 t = texture2D(uS, vUvH).rgb; float a = t.b; vec2 dx = dFdx(vUvH * vec2(1024.0, 512.0)), dy = dFdy(vUvH * vec2(1024.0, 512.0)); float lod = 0.5 * log2(max(dot(dx, dx), dot(dy, dy)) + 1e-6);
          // near: single strands with clean edges; far: the strands melt into a soft, thinning tuft
          float far = clamp(lod * 0.5, 0.0, 1.0); a = mix(clamp((a - 0.40) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0), smoothstep(0.06, 0.74, a), far);
          a += (fract(52.9829189 * fract(dot(gl_FragCoord.xy + vX.x * 97.0, vec2(0.06711056, 0.00583715)))) - 0.5) * 0.30 * step(0.03, a) * step(a, 0.97); if (a < 0.06) discard; diffuseColor.a = clamp(a, 0.0, 1.0);
          gSh = t.r; float id = vX.x;
          gTint = diffuseColor.rgb * mix(0.60, 1.50, gSh) * mix(0.92, 1.09, id) + vec3(0.006, 0.004, 0.002);
          diffuseColor.rgb = gTint * ${kind === 'beard' ? 'mix(0.55, 1.0, vX.y)' : kind === 'brow' ? '0.85' : 'mix(0.26, 1.0, vX.y) * mix(0.75, 1.0, smoothstep(0.0, 0.12, vUvH.y))'};
        }`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <normal_fragment_maps>', '')
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace(/float dotNL = saturate\( dot\( geometryNormal, directLight\.direction \) \);\s*vec3 irradiance = dotNL \* directLight\.color;/, `float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
        // light passes among the strands: softer than on a solid, and a strand shines in a band across its length
        vec3 TT = normalize(vT), LH = normalize(directLight.direction + geometryViewDir); float sl = length(cross(TT, directLight.direction)); vec3 irradiance = (0.45 * clamp(dot(geometryNormal, directLight.direction) * 0.65 + 0.35, 0.0, 1.0) + 0.55 * sl * dotNL) * directLight.color;
        float front = smoothstep(-0.15, 0.45, dot(geometryNormal, directLight.direction)); float t1 = dot(normalize(TT - geometryNormal * (0.10 + 0.10 * (gSh - 0.5))), LH), t2 = dot(normalize(TT + geometryNormal * (0.14 - 0.12 * (gSh - 0.5))), LH);
        reflectedLight.directSpecular += directLight.color * front * (pow(max(0.0, 1.0 - t1 * t1), 60.0) * 0.028 + pow(max(0.0, 1.0 - t2 * t2), 12.0) * 0.26 * gTint) * mix(0.3, 1.0, vX.y) * ${kind === 'beard' ? '0.45' : '1.0'};`).replace('reflectedLight.directSpecular += irradiance * specularBRDF', 'reflectedLight.directSpecular += 0.0 * specularBRDF'))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        #ifdef LIT_ROOM
        if (uProbeOn > 0.5) {
          vec3 TT = normalize(vT), nb = normalize(geometryViewDir - TT * dot(geometryViewDir, TT)); nb = normalize(mix(nb, geometryNormal, 0.35)); vec3 rw = inverseTransformDirection(reflect(-geometryViewDir, nb), viewMatrix);
          reflectedLight.directSpecular += roomReflect(vPw, rw, 0.42) * clamp(dot(irradiance, vec3(0.25)), 0.08, 1.0) * (0.022 + 0.20 * gTint) * mix(0.25, 1.0, vX.y) * (0.5 + gSh) * ${kind === 'beard' ? '0.5' : '1.0'};
        }
        #endif`);
  };
  m.customProgramCacheKey = () => 'hair4' + kind;
  return m;
}

// ---- eyes ------------------------------------------------------------------------------------------------------------
function eyeGeometry(R: number) {
  const P: number[] = [0, 0, 1], T: number[] = [], n = 28, rings = [4, 8, 12, 16, 20, 24, 28, 33, 42, 55, 70, 88, 108];
  rings.forEach((a) => { const t = (a * Math.PI) / 180; for (let j = 0; j < n; j++) { const f = (2 * Math.PI * j) / n; P.push(Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)); } });
  for (let j = 0; j < n; j++) T.push(0, 1 + j, 1 + ((j + 1) % n));
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) { const a = 1 + i * n + j, b = 1 + i * n + ((j + 1) % n); T.push(a, a + n, b + n, a, b + n, b); }
  const g = new THREE.BufferGeometry(), pos = new Float32Array(P), nor = new Float32Array(P.length);
  for (let i = 0; i < P.length; i += 3) { const th = Math.acos(Math.min(1, P[i + 2])) * 57.3, k = R * (1 + 0.042 * THREE.MathUtils.smoothstep(30 - th, 0, 22)); nor[i] = P[i]; nor[i + 1] = P[i + 1]; nor[i + 2] = P[i + 2]; pos[i] *= k; pos[i + 1] *= k; pos[i + 2] *= k; }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(T); g.userData.own = true;
  return g;
}
function eyeMaterial(lid: { value: number }, side: number) {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.08, metalness: 0 });
  const uRot = { value: new THREE.Vector2() };
  m.userData.uRot = uRot;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uLid: lid, uRot });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vE, vEV;').replace('#include <project_vertex>', '#include <project_vertex>\nvE = normal; vEV = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz - position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uLid; uniform vec2 uRot; varying vec3 vE, vEV; float gIris = 0.0;
        float eh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float en(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(eh(i), eh(i + vec2(1, 0)), f.x), mix(eh(i + vec2(0, 1)), eh(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <map_fragment>', `{
          vec3 n = normalize(vE), v = normalize(vEV); float c = n.z;
          // the iris lies a little behind the cornea: look through it along the bent ray
          vec2 p = n.xy; float ir = 0.395; if (c > 0.80) p -= (v.xy / max(v.z, 0.35)) * 0.10 * (1.0 - smoothstep(0.10, 0.42, length(n.xy))); float r = length(p) / ir, a = atan(p.y, p.x);
          vec3 scl = mix(vec3(0.80, 0.775, 0.75), vec3(0.74, 0.50, 0.45), smoothstep(0.45, 0.95, abs(n.x)) * 0.55); float vein = smoothstep(0.66, 0.90, en(vec2(a * 6.0 + en(n.xy * 9.0) * 2.0, r * 2.2))) * smoothstep(0.5, 0.95, length(n.xy)); scl = mix(scl, vec3(0.70, 0.33, 0.30), vein * 0.22);
          float fib = en(vec2(a * 17.0, r * 2.6)) * 0.6 + en(vec2(a * 41.0, r * 5.0)) * 0.4, pup = 0.34; vec3 ic = mix(vec3(0.175, 0.078, 0.028), vec3(0.055, 0.024, 0.010), smoothstep(0.42, 0.95, r)) * (0.55 + 0.95 * fib); ic += vec3(0.10, 0.045, 0.012) * (1.0 - smoothstep(0.42, 0.62, r)) * fib; ic *= 1.0 - 0.78 * smoothstep(0.80, 1.0, r); ic *= smoothstep(pup - 0.03, pup + 0.05, r);
          // light gathers on the far side of the iris, as through a lens
          ic *= 1.0 + 0.9 * smoothstep(-0.2, 0.8, -p.y / ir) * smoothstep(0.35, 0.6, r);
          float w = fwidth(r) + 0.05; gIris = 1.0 - smoothstep(1.0 - w, 1.0 + w * 0.8, r); vec3 col = mix(scl, ic, gIris);
          // the shade of the upper lid and the corners (in the head's frame, the ball turns under it)
          float cy = cos(uRot.x), sy = sin(uRot.x), up = n.y * cy + n.z * sy, fw = n.z * cy - n.y * sy; float ang = atan(up, fw); float lidA = mix(0.30, -0.42, uLid); col *= mix(0.34, 1.0, (1.0 - smoothstep(-0.34, 0.02, ang - lidA))) * mix(0.60, 1.0, smoothstep(-0.66, -0.34, ang)); col *= mix(1.0, 0.55, smoothstep(0.62, 0.95, abs(n.x)));
          col = mix(col, vec3(0.05, 0.022, 0.016), smoothstep(0.80, 0.96, uLid));
          diffuseColor.rgb = col;
        }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.07, 0.6, smoothstep(0.7, 0.95, uLid));')
      .replace('#include <opaque_fragment>', `{
          // a small, steady catch light: it is what makes a look alive
          vec3 nv = normalize(vNormal), R = reflect(-normalize(vViewPosition), nv); float s = smoothstep(0.985, 0.993, dot(R, normalize(vec3(-0.42, 0.55, 0.72)))) * (1.0 - smoothstep(0.3, 0.6, uLid)); float lum = dot(reflectedLight.indirectDiffuse + reflectedLight.directDiffuse, vec3(0.5)); outgoingLight += s * (0.25 + 1.4 * clamp(lum * 2.0, 0.0, 1.0)) * 0.55;
        }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'eye2';
  void side;
  return m;
}

/** the head on his skeleton: skin, teeth, eyes, brows, lashes, hair and beard, and the life in them */
export class Face {
  rig = new THREE.Group(); // carries everything stiff, in the head's own bind space
  head: THREE.SkinnedMesh;
  private lid = { value: 0 };
  private sway = { value: new THREE.Vector3() };
  private eyes: THREE.Mesh[] = [];
  private morphed: THREE.Mesh[] = [];
  private inv: THREE.Matrix4;
  amount: Record<Morph, number> = { blink: 0, smile: 0, brow: 0, jaw: 0 };
  constructor(body: THREE.SkinnedMesh, private bone: THREE.Bone, src: Looks, look: HumanLook) {
    const H = src.head(look.body), i = body.skeleton.bones.indexOf(bone);
    this.inv = body.skeleton.boneInverses[i].clone();
    lift(H.head, H.eye); lift(src.hair(look.body, 'brows'), H.eye);
    const sm = skinMaterial(src.t(`head_${look.body}_c`), src.t(`head_${look.body}_n`), look, true), U = sm.userData.U as SkinU;
    const bd = look.beard, dark = look.body === 'm';
    U.uBeard.value.set(bd === 'Beard' ? 0.92 : dark && bd === 'none' ? 0.13 : dark ? 0.15 : 0, bd === 'Moustache' ? 0.75 : 0, bd === 'MuttonChops' ? 0.75 : 0, look.hair === 'none' ? 0.13 : look.hair === 'Buzzed' || look.hair === 'Mohawk' ? 0.86 : 0.98);
    if (look.hair === 'Balding') { U.uCrown.value = look.body === 'm' ? 1.762 : 1.72; }
    const nk = body.skeleton.bones.findIndex((b) => b.name === 'neck_01'), np = new THREE.Vector3().setFromMatrixPosition(body.skeleton.boneInverses[nk].clone().invert());
    U.uUnder.value.set(look.top === 'tank' ? 0 : 0.008, np.y, np.z, 0);
    this.head = new THREE.SkinnedMesh(H.head, sm);
    this.head.name = 'head'; this.head.bind(body.skeleton, body.bindMatrix); this.head.castShadow = this.head.receiveShadow = true; this.head.frustumCulled = false;
    body.parent!.add(this.head);
    this.morphed.push(this.head);
    this.rig.matrixAutoUpdate = false; this.rig.matrix.copy(this.inv); this.rig.name = 'face';
    bone.add(this.rig);
    const teeth = new THREE.Mesh(H.teeth, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.28 }));
    teeth.name = 'teeth'; this.rig.add(teeth); this.morphed.push(teeth);
    const eg = eyeGeometry(H.R);
    for (const s of [1, -1]) { const e = new THREE.Mesh(eg, eyeMaterial(this.lid, s)); e.position.set(H.eye.x * s, H.eye.y, H.eye.z); e.name = 'eye'; e.receiveShadow = true; this.rig.add(e); this.eyes.push(e); }
    const hc = new THREE.Color(look.hairColor), st = src.t('strands');
    const add = (n: string, kind: 'hair' | 'beard' | 'brow', c: THREE.Color) => {
      const g = n && n !== 'none' ? src.hair(look.body, n) : undefined;
      if (!g) return;
      const h = new THREE.Mesh(g, hairMaterial(st, c, this.sway, kind));
      h.name = 'hair-' + kind; h.castShadow = kind === 'hair'; h.receiveShadow = true; h.frustumCulled = false;
      if (kind === 'hair') h.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
      this.rig.add(h);
      if (g.morphAttributes.position) this.morphed.push(h);
    };
    add('brows', 'brow', hc.clone().lerp(new THREE.Color('#1c120c'), 0.35));
    add(look.hair, 'hair', hc); add(look.beard, 'beard', hc.clone().multiplyScalar(0.95));
    for (const m of this.morphed) m.updateMorphTargets();
  }
  /** where the lips meet, in the head bone's space */
  mouthAt(src: Looks, body: string) { return src.head(body).mouth.clone().applyMatrix4(this.inv); }
  /** the middle between the eyes, in the head bone's space */
  eyesAt(src: Looks, body: string) { const e = src.head(body).eye; return new THREE.Vector3(0, e.y, e.z).applyMatrix4(this.inv); }

  // ---- hair and its weight: it lags behind the head and swings back ----
  private v = new THREE.Vector3();
  private lastP = new THREE.Vector3();
  private lastV = new THREE.Vector3();
  private fresh = true;
  private tmp = new THREE.Vector3();
  private m3 = new THREE.Matrix3();
  swing(dt: number, wind: THREE.Vector3 | null) {
    if (dt <= 0) return;
    const p = this.tmp.setFromMatrixPosition(this.bone.matrixWorld);
    if (this.fresh || p.distanceTo(this.lastP) > 0.4) { this.lastP.copy(p); this.lastV.set(0, 0, 0); this.v.set(0, 0, 0); this.sway.value.set(0, 0, 0); this.fresh = false; return; }
    // the push on the strands: against the head's velocity (drag) and its acceleration, in the head's own frame
    const vx = (p.x - this.lastP.x) / dt, vy = (p.y - this.lastP.y) / dt, vz = (p.z - this.lastP.z) / dt, k = Math.min(1, dt * 14), ox = this.lastV.x, oy = this.lastV.y, oz = this.lastV.z;
    this.lastV.x += (vx - ox) * k; this.lastV.y += (vy - oy) * k; this.lastV.z += (vz - oz) * k; this.lastP.copy(p);
    const f = this.tmp.set(-(this.lastV.x - ox) / dt * 0.010 - this.lastV.x * 0.020, -(this.lastV.y - oy) / dt * 0.008, -(this.lastV.z - oz) / dt * 0.010 - this.lastV.z * 0.020);
    if (wind) f.addScaledVector(wind, 0.016);
    this.m3.setFromMatrix4(this.bone.matrixWorld).invert(); f.applyMatrix3(this.m3);
    const S = this.sway.value, n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n;
    for (let i = 0; i < n; i++) { this.v.x += ((f.x - S.x) * 150 - this.v.x * 9) * h; this.v.y += ((f.y - S.y) * 190 - this.v.y * 11) * h; this.v.z += ((f.z - S.z) * 150 - this.v.z * 9) * h; S.x += this.v.x * h; S.y += this.v.y * h; S.z += this.v.z * h; }
    if (S.length() > 0.07) S.setLength(0.07);
  }
  /** turn the eyes: yaw (his left positive) and pitch (up positive), radians */
  aim(yaw: number, pitch: number) { for (const e of this.eyes) { e.rotation.set(-pitch, yaw, 0, 'YXZ'); ((e.material as THREE.Material).userData.uRot.value as THREE.Vector2).set(pitch, yaw); } }
  apply() {
    const A = this.amount, rest = 0.10, lid = rest + (1 - rest) * A.blink; this.lid.value = lid;
    for (const m of this.morphed) { const I = m.morphTargetInfluences; if (I) MORPHS.forEach((k, i) => { I[i] = k === 'blink' ? lid : A[k]; }); }
  }
  dispose() { this.rig.removeFromParent(); this.head.removeFromParent(); }
}
