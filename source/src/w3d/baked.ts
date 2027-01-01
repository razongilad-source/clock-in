// The baked world. Its light was worked out beforehand (path traced in Blender, many bounces) and stored in
// lightmaps and per-vertex light, so on the phone a whole furnished room costs a handful of draw calls and no light
// calculations. Three kinds of things meet here:
//  - baked surfaces (BakedMaterial): colour x baked light (day and night mixed by the clock), a reflection of the
//    room on glossy ones, and the soft shadow of whoever moves over them;
//  - moving things (lit()): ordinary materials that take their ambient light from a grid of light probes measured
//    in the same room, so a person or a chair sits in the same light as the floor under it;
//  - Glow parts: lamp shades that brighten with the lamps.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

type ProbeGrid = { x: [number, number, number]; y: number[]; z: [number, number, number]; day: number[]; night: number[] };
export type BakedInfo = { ids: Record<string, [number[], number[]]>; dayMax: number; nightMax: number; probes: ProbeGrid; bedLM?: number[]; groundLM?: number[] };
export type BakedPlace = { name: string; info: BakedInfo; meshes: Map<string, THREE.Mesh>; dyn: Map<string, THREE.Group>; tex: Record<string, THREE.Texture>; lm: Record<string, { day: THREE.Texture; night: THREE.Texture }>; env?: [THREE.Texture, THREE.Texture]; own: THREE.Texture[] };

// ---- the light of the moment, shared by every material
export const LIGHT = {
  uDay: { value: new THREE.Color(1, 1, 1) }, // how strong and what tint the daylight is now
  uNight: { value: new THREE.Color(0, 0, 0) }, // the lamps
  uTv: { value: new THREE.Color(0, 0, 0) }, // the television's flicker
  uTvPos: { value: new THREE.Vector3(5.4, 1.5, 0.12) },
  uShade: { value: new THREE.Color(0, 0, 0) }, // what a lit lamp shade adds
  uCar: { value: 0 }, // the car's lamps
  uEnvD: { value: null as THREE.Texture | null },
  uEnvN: { value: null as THREE.Texture | null },
  uEnvMix: { value: new THREE.Vector2(1, 0) },
  uEnvTwo: { value: 1 }, // the reflection map holds two rooms (apartment and garage)
  uTime: { value: 0 },
  uProbe: { value: null as THREE.Data3DTexture | null },
  uPA: { value: new THREE.Vector4() }, // x0, 1/dx, z0, 1/dz
  uPN: { value: new THREE.Vector3(1, 1, 1) }, // grid size
  uPY: { value: new THREE.Vector4(0, 1, 2, 3) }, // the four heights
  uProbeOn: { value: 0 },
  uBoxA: { value: new THREE.Vector3(0, 0, -0.1) }, // the room's box, to place reflections
  uBoxB: { value: new THREE.Vector3(11.5, 3.2, 7.5) },
  uEnvC: { value: new THREE.Vector3(5.7, 1.4, 3.0) },
  // whoever is in the room: a few balls where his body is (he shades what he comes close to), what gives way under
  // his weight, and how he stirs the leaves he passes
  uBody: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, -9, 0, 0)) },
  uMan: { value: new THREE.Vector4(0, 0, 0, 0) }, // x, height of the middle, z, how far away it still matters (0 = nobody)
  uPress: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -9, 0, 0.2)) }, // where, and how wide
  uPressD: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) }, // which way and how deep
  uStir: { value: new THREE.Vector4(0, 0, 0, 0) }, // x, z and the swing he leaves behind him
};
const TOUCH_GLSL = /* glsl */ `
uniform vec4 uBody[8]; uniform vec4 uMan;
float bodyShade(vec3 P, vec3 N) {
  vec3 m = P - uMan.xyz; if (dot(m, m) > uMan.w * uMan.w) return 1.0;
  float o = 1.0;
  for (int i = 0; i < 8; i++) { vec3 q = uBody[i].xyz - P; float d2 = max(dot(q, q), uBody[i].w * uBody[i].w); o *= 1.0 - clamp(dot(N, q) * inversesqrt(d2) + 0.15, 0.0, 1.0) * uBody[i].w * uBody[i].w / d2 * 0.80; }
  return o;
}`;

const ENV_GLSL = /* glsl */ `
uniform sampler2D uEnvD, uEnvN; uniform vec2 uEnvMix; uniform vec3 uBoxA, uBoxB, uEnvC; uniform float uEnvTwo;
vec3 roomReflect(vec3 P, vec3 R, float rough) {
  // bend the reflection to the room's walls (box projection), so it slides as it should when the view moves;
  // the map holds two rooms: the apartment below, the garage above
  float g = step(11.61, P.x) * uEnvTwo; vec3 A = uBoxA + vec3(11.72 * g, 0.0, 0.0), B = vec3(mix(uBoxB.x, 18.72, g), uBoxB.yz), C = uEnvC + vec3(9.5 * g, 0.0, 0.0);
  vec3 q = clamp(P, A + 0.02, B - 0.02);
  vec3 t = max((A - q) / R, (B - q) / R);
  vec3 D = normalize(q + R * min(t.x, min(t.y, t.z)) - C);
  vec2 uv = vec2(atan(D.x, -D.z) * 0.15915494 + 0.5, asin(clamp(D.y, -1.0, 1.0)) * 0.31830989 + 0.5);
  if (uEnvTwo > 0.5) uv.y = uv.y * 0.484 + 0.008 + 0.5 * g;
  float lod = sqrt(rough) * 6.5;
  vec3 a = textureLod(uEnvD, uv, lod).rgb * uEnvMix.x + textureLod(uEnvN, uv, lod).rgb * uEnvMix.y;
  return a * a * 6.0;
}`;

const VERT = /* glsl */ `
#include <common>
#include <shadowmap_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 _col, _ld, _ln; attribute vec2 uv1;
varying vec4 vCol; varying vec3 vLd, vLn, vN, vW; varying float vV; varying vec2 vUv0, vUv1;
#ifdef SHEEN
uniform vec4 uPress[4]; uniform vec3 uPressD[4];
#endif
#ifdef LEAF
uniform vec4 uStir; uniform float uTime, uWind;
#endif
void main() {
  vCol = _col; vLd = _ld.rgb; vLn = _ln.rgb; vV = _ld.a; vUv0 = uv; vUv1 = uv1;
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  #ifdef SHEEN
  // cushions give way under him and swell a little round the dent
  for (int i = 0; i < 4; i++) { vec3 q = worldPosition.xyz - uPress[i].xyz; float w = uPress[i].w, r2 = dot(q, q) / (w * w); if (r2 < 7.0) { vec3 D = uPressD[i]; float l = length(D) + 1e-5, f = exp(-r2 * 1.1) - 0.16 * exp(-(sqrt(r2) - 1.7) * (sqrt(r2) - 1.7) * 3.5); worldPosition.xyz += D * f * smoothstep(0.0, 0.6, dot(vN, -D / l)); } }
  #endif
  #ifdef LEAF
  { vec2 q = worldPosition.xz - uStir.xy; float near = exp(-dot(q, q) * 2.2) * smoothstep(0.25, 0.9, worldPosition.y), ph = worldPosition.x * 9.0 + worldPosition.y * 13.0 + worldPosition.z * 7.0; worldPosition.xz += uStir.zw * near * (1.0 + 0.35 * sin(ph)); worldPosition.y -= length(uStir.zw) * near * 0.35;
    float g = sin(uTime * 1.3 + worldPosition.x * 0.55 + worldPosition.z * 0.35) * 0.6 + sin(uTime * 3.1 + ph * 0.35) * 0.4; worldPosition.xyz += vec3(0.9, 0.35, 0.5) * g * uWind; }
  #endif
  vW = worldPosition.xyz;
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`;

const FRAG = /* glsl */ `
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec4 vCol; varying vec3 vLd, vLn, vN, vW; varying float vV; varying vec2 vUv0, vUv1;
uniform sampler2D uDayT, uNightT; uniform float uDayMax, uNightMax, opacity, uShadowK; uniform vec3 uDay, uNight, uTv, uTvPos, uShade; uniform float uCar;
#ifdef TEX
uniform sampler2D map;
#endif
${ENV_GLSL}
${TOUCH_GLSL}
void main() {
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  vec3 alb = vCol.rgb * vCol.rgb;
  #ifdef TEX
  alb *= texture2D(map, vUv0).rgb;
  #endif
  vec3 d = vV > 0.5 ? vLd : texture2D(uDayT, vUv1).rgb, n = vV > 0.5 ? vLn : texture2D(uNightT, vUv1).rgb;
  vec3 Ed = d * d * uDayMax * uDay, En = n * n * uNightMax * uNight;
  #ifdef USE_SHADOWMAP
  Ed *= mix(1.0, getShadowMask(), uShadowK * clamp(N.y * 0.6 + N.z * 0.35 + 0.35, 0.0, 1.0));
  #endif
  vec3 E = (Ed + En) * bodyShade(vW, N);
  // the television throws its light into the room
  vec3 L = uTvPos - vW; float r2 = dot(L, L); E += uTv * max(0.0, dot(N, L) * inversesqrt(r2)) * max(0.0, L.z < 0.0 ? -L.z * inversesqrt(r2) : 0.0) / (1.6 + r2 * 0.45);
  float nv = clamp(dot(N, V), 0.0, 1.0), rough = vCol.a, f5 = pow(1.0 - nv, 5.0);
  vec3 col;
  float lum = dot(E, vec3(0.3, 0.5, 0.2)), a = opacity;
  #if defined(METAL)
  col = alb * (E * 0.18 + roomReflect(vW, reflect(-V, N), rough) * (0.55 + 0.45 * min(1.0, lum * 2.0)));
  #else
  col = alb * E;
  #ifdef SHEEN
  col += alb * E * pow(1.0 - nv, 2.5) * 0.55 + E * f5 * 0.05;
  #else
  float gloss = 1.0 - rough;
  if (gloss > 0.25) {
    float F = 0.04 + (gloss * 0.9 - 0.04) * f5;
    // dark corners do not mirror the bright room as strongly as open surfaces do
    col += roomReflect(vW, reflect(-V, N), rough) * F * clamp(lum * 1.6, 0.12, 1.0);
  }
  #endif
  #endif
  #if defined(PAINT) || defined(GLASS) || defined(LENS)
  // lacquer and glass: a clear, sharp mirror on top of the colour, stronger toward grazing angles
  vec3 mir = roomReflect(vW, reflect(-V, N), 0.004) * clamp(lum * 1.8, 0.42, 1.0); float fr = 0.055 + 0.90 * f5;
  col = alb * E * 0.9 + mir * fr;
  #ifdef PAINT
  col += roomReflect(vW, reflect(-V, N), 0.45) * 0.010;                                       // the soft depth under the lacquer
  #endif
  #ifdef GLASS
  a *= clamp(0.60 + fr, 0.0, 1.0);
  #endif
  #ifdef LENS
  float red = step(vCol.g, 0.55); a *= clamp(mix(0.08, 0.55, red) + fr * 1.2, 0.0, 1.0); col += alb * red * uCar * 0.9;
  #endif
  #endif
  #ifdef BOTTLE
  // coloured glass: deep and dark where it curves away, lit through in the middle, with a sharp gloss on it
  col = alb * E * (0.16 + 0.62 * pow(nv, 1.6)) + alb * alb * E * 0.55 * smoothstep(0.55, 1.0, nv) + roomReflect(vW, reflect(-V, N), 0.03) * (0.07 + 0.9 * f5) * clamp(lum * 1.4, 0.25, 1.2);
  #endif
  #ifdef WINDOW
  // a house window in the evening: the garden mirrored in the pane, and a warm lit room behind it
  float cx = vW.x < 6.4 ? 4.7 : 8.2, hw = vW.x < 6.4 ? 0.75 : 0.95, q = abs(vW.x - cx) / hw, up = (vW.y - 0.98) / 1.18;
  vec3 room = mix(vec3(0.34, 0.17, 0.065), vec3(1.0, 0.62, 0.27), exp(-pow((vW.x - cx - 0.25) * 1.7, 2.0) - pow((up - 0.62) * 1.9, 2.0)));
  float fold = 0.80 + 0.20 * sin(vW.x * 95.0); vec3 rm = mix(room * 0.62, vec3(0.86, 0.66, 0.42) * fold * (0.45 + 0.35 * up), smoothstep(0.60, 0.64, q + 0.05 * sin(up * 3.0)));  // drawn curtains at the sides
  col = rm + roomReflect(vW, reflect(-V, N), 0.35) * (0.12 + 0.88 * f5);
  #endif
  #ifdef GLOW
  col = vCol.rgb * vCol.rgb * 1.35;
  #endif
  #ifdef CARLIGHT
  col = alb * (0.10 + E * 0.65) + mix(vec3(1.0, 0.94, 0.84), vec3(1.0, 0.05, 0.02), step(vCol.g, 0.55)) * uCar * 2.2;
  #endif
  #ifdef SHADE
  col = col * 0.8 + vCol.rgb * uShade;
  #endif
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

type Opt = { cat: string; map?: THREE.Texture | null; day: THREE.Texture; night: THREE.Texture; dayMax: number; nightMax: number; shadowK?: number; wind?: number };
/** a material for baked surfaces; clone() keeps the shared light uniforms, so a wall can fade on its own */
export function bakedMaterial(o: Opt): THREE.ShaderMaterial {
  const defines: Record<string, string> = {};
  if (o.map) defines.TEX = '';
  if (o.cat === 'metal') defines.METAL = '';
  if (o.cat === 'sheen' || o.cat === 'fabric') defines.SHEEN = '';
  if (o.cat === 'leaf') defines.LEAF = '';
  if (o.cat === 'shade') defines.SHADE = '';
  if (o.cat === 'glow') defines.GLOW = '';
  if (o.cat === 'window') defines.WINDOW = '';
  if (o.cat === 'bottle') defines.BOTTLE = '';
  if (o.cat === 'paint') defines.PAINT = '';
  if (o.cat === 'carglass') defines.GLASS = '';
  if (o.cat === 'lens') defines.LENS = '';
  if (o.cat === 'carlight') defines.CARLIGHT = '';
  const clear = o.cat === 'carglass' || o.cat === 'lens';
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, defines, lights: true, fog: true, transparent: clear, depthWrite: !clear,
    side: o.cat === 'leaf' || o.cat === 'shade' || o.cat === 'fabric' || o.cat === 'sheen' ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, THREE.UniformsLib.fog]),
  });
  const L = LIGHT;
  let op = 1;
  Object.assign(m.uniforms, {
    uDayT: { value: o.day }, uNightT: { value: o.night }, uDayMax: { value: o.dayMax }, uNightMax: { value: o.nightMax }, uShadowK: { value: o.shadowK ?? 0.5 },
    uDay: L.uDay, uNight: L.uNight, uTv: L.uTv, uTvPos: L.uTvPos, uShade: L.uShade, uCar: L.uCar, uEnvD: L.uEnvD, uEnvN: L.uEnvN, uEnvMix: L.uEnvMix, uEnvTwo: L.uEnvTwo, uBoxA: L.uBoxA, uBoxB: L.uBoxB, uEnvC: L.uEnvC, uBody: L.uBody, uMan: L.uMan, uPress: L.uPress, uPressD: L.uPressD, uStir: L.uStir, uTime: L.uTime, uWind: { value: o.wind ?? 0 },
    opacity: { value: 1 }, map: { value: o.map ?? null },
  });
  Object.defineProperty(m, 'opacity', { get: () => op, set: (v: number) => { op = v; if (m.uniforms?.opacity) m.uniforms.opacity.value = v; } });
  m.clone = (() => bakedMaterial(o)) as typeof m.clone;
  return m;
}

// ---- moving things: ambient light and reflections from the same room
const PROBE_GLSL = /* glsl */ `
uniform highp sampler3D uProbe; uniform vec4 uPA, uPY; uniform vec3 uPN; uniform float uProbeOn;
varying vec3 vPw;
vec3 probeLight(vec3 P, vec3 N) {
  float fx = clamp((P.x - uPA.x) * uPA.y, 0.0, uPN.x - 1.0), fz = clamp((P.z - uPA.z) * uPA.w, 0.0, uPN.z - 1.0);
  float y = clamp(P.y, uPY.x, uPY.w), fy = y < uPY.y ? (y - uPY.x) / (uPY.y - uPY.x) : y < uPY.z ? 1.0 + (y - uPY.y) / (uPY.z - uPY.y) : 2.0 + (y - uPY.z) / (uPY.w - uPY.z);
  vec3 u = (vec3(fx, fy, fz) + 0.5) / vec3(uPN.x, uPN.y * 4.0, uPN.z);
  vec3 a = texture(uProbe, u).rgb, bx = texture(uProbe, u + vec3(0.0, 0.25, 0.0)).rgb, by = texture(uProbe, u + vec3(0.0, 0.5, 0.0)).rgb, bz = texture(uProbe, u + vec3(0.0, 0.75, 0.0)).rgb;
  return max(vec3(0.0), a + bx * N.x + by * N.y + bz * N.z);
}
${ENV_GLSL}`;
const seen = new WeakSet<THREE.Material>();
/** lets an ordinary material (skin, cloth, chairs, the car) take its ambient light and reflections from the room */
export function lit(mat: THREE.Material) {
  if (seen.has(mat) || !(mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) return mat;
  seen.add(mat);
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey?.bind(mat);
  mat.onBeforeCompile = (sh, r) => {
    prev?.call(mat, sh, r);
    const L = LIGHT;
    Object.assign(sh.uniforms, { uProbe: L.uProbe, uPA: L.uPA, uPN: L.uPN, uPY: L.uPY, uProbeOn: L.uProbeOn, uEnvD: L.uEnvD, uEnvN: L.uEnvN, uEnvMix: L.uEnvMix, uEnvTwo: L.uEnvTwo, uBoxA: L.uBoxA, uBoxB: L.uBoxB, uEnvC: L.uEnvC, uTv: L.uTv, uTvPos: L.uTvPos, uBody: L.uBody, uMan: L.uMan });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPw;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 pwT = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\npwT = instanceMatrix * pwT;\n#endif\nvPw = (modelMatrix * pwT).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n#define LIT_ROOM\nuniform vec3 uTv, uTvPos;\n' + PROBE_GLSL + '\n#ifdef BY_HIM\n' + TOUCH_GLSL + '\n#endif\n').replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
      if (uProbeOn > 0.5) {
        vec3 nW = inverseTransformDirection(geometryNormal, viewMatrix);
        #ifdef FORM
        irradiance = probeLight(vPw, normalize(nW) * 1.45) * 0.84 * PI; // (the probes hold only the broad sweep of the light: a face needs its turn from light to shade)
        #else
        irradiance = probeLight(vPw, nW) * PI;
        #endif
        vec3 tl = uTvPos - vPw; float t2 = dot(tl, tl); irradiance += uTv * PI * max(0.0, dot(nW, tl) * inversesqrt(t2)) / (1.2 + t2 * 0.40);
        #ifdef BY_HIM
        irradiance *= bodyShade(vPw, nW);
        #endif
        #if defined( RE_IndirectSpecular )
        vec3 rW = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix);
        #ifdef FORM
        radiance += min(roomReflect(vPw, rW, material.roughness) * clamp(dot(irradiance, vec3(0.25)), 0.05, 1.0) * 0.55, vec3(0.6));
        #else
        radiance += roomReflect(vPw, rW, material.roughness) * clamp(dot(irradiance, vec3(0.25)), 0.1, 1.0);
        #endif
        #ifdef USE_CLEARCOAT
        clearcoatRadiance += roomReflect(vPw, inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix), 0.05) * clamp(dot(irradiance, vec3(0.3)), 0.15, 1.0);
        #endif
        #endif
      }`);
  };
  mat.customProgramCacheKey = () => (key ? key() : '') + '|lit2' + (prev ? prev.toString().length : 0);
  mat.needsUpdate = true;
  return mat;
}
/** the quilt: where it faces up, it takes the light baked for the top of the bed (the sun through the window lies on it) */
export function litOnBed(mat: THREE.MeshStandardMaterial, B: BakedPlace) {
  lit(mat);
  const a = B.info.bedLM, lm = B.lm.home;
  if (!a || !lm) return;
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev.call(mat, sh, r);
    Object.assign(sh.uniforms, { uBedD: { value: lm.day }, uBedN: { value: lm.night }, uBedM: { value: new THREE.Vector2(B.info.dayMax, B.info.nightMax) }, uBedU: { value: new THREE.Vector3(a[0], a[1], a[2]) }, uBedV: { value: new THREE.Vector3(a[3], a[4], a[5]) }, uDay: LIGHT.uDay, uNight: LIGHT.uNight });
    sh.fragmentShader = sh.fragmentShader.replace('uniform vec3 uTv, uTvPos;', 'uniform vec3 uTv, uTvPos, uBedU, uBedV, uDay, uNight; uniform sampler2D uBedD, uBedN; uniform vec2 uBedM;').replace('irradiance = probeLight(vPw, nW) * PI;', `irradiance = probeLight(vPw, nW) * PI;
        vec3 bq = vec3(clamp(vPw.x, 0.88, 2.72), clamp(vPw.z, 0.12, 2.42), 1.0); vec2 buv = vec2(dot(uBedU, bq), dot(uBedV, bq));
        vec3 bd = texture2D(uBedD, buv).rgb, bn = texture2D(uBedN, buv).rgb;
        irradiance = mix(irradiance, min(bd * bd * uBedM.x * uDay + bn * bn * uBedM.y * uNight, vec3(1.22, 1.16, 1.08)) * PI * clamp(0.30 + 0.70 * dot(nW, vec3(0.10, 0.93, -0.36)), 0.0, 1.3), smoothstep(0.1, 0.75, nW.y));`);
  };
  mat.customProgramCacheKey = () => 'quilt';
}
export function litAll(root: THREE.Object3D) {
  root.traverse((o) => { const m = (o as THREE.Mesh).material; if (m) (Array.isArray(m) ? m : [m]).forEach(lit); });
}

// ---- the probe grid as one small 3D texture: four slabs along y (mean, x, y, z slopes), remixed when the clock moves
let probeSrc: ProbeGrid | null = null;
export function setProbes(p: ProbeGrid | null) {
  probeSrc = p;
  LIGHT.uProbeOn.value = p ? 1 : 0;
  if (!p) return;
  const nx = p.x[2], ny = p.y.length, nz = p.z[2];
  LIGHT.uPA.value.set(p.x[0], (nx - 1) / (p.x[1] - p.x[0]), p.z[0], (nz - 1) / (p.z[1] - p.z[0]));
  LIGHT.uPN.value.set(nx, ny, nz);
  LIGHT.uPY.value.set(p.y[0], p.y[1], p.y[2], p.y[3]);
  LIGHT.uProbe.value?.dispose();
  const t = new THREE.Data3DTexture(new Uint16Array(nx * ny * 4 * nz * 4), nx, ny * 4, nz);
  t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping;
  LIGHT.uProbe.value = t;
  mixProbes();
}
export function mixProbes() {
  const p = probeSrc, t = LIGHT.uProbe.value;
  if (!p || !t) return;
  const nx = p.x[2], ny = p.y.length, nz = p.z[2], out = t.image.data as unknown as Uint16Array, D = LIGHT.uDay.value, N = LIGHT.uNight.value;
  const h = THREE.DataUtils.toHalfFloat;
  const v = new Float32Array(12);
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const s = ((z * ny + y) * nx + x) * 12, T = [D.r, D.g, D.b], M = [N.r, N.g, N.b];
    for (let c = 0; c < 4; c++) for (let q = 0; q < 3; q++) v[c * 3 + q] = p.day[s + c * 3 + q] * T[q] + p.night[s + c * 3 + q] * M[q];
    // right beside a lamp the slope can outgrow the mean, and the far side would go negative in one colour first
    let k = 1;
    for (let q = 0; q < 3; q++) k = Math.min(k, (0.92 * v[q]) / (Math.hypot(v[3 + q], v[6 + q], v[9 + q]) + 1e-5));
    for (let c = 0; c < 4; c++) { const o = ((z * (ny * 4) + (c * ny + y)) * nx + x) * 4, f = c ? k : 1; out[o] = h(v[c * 3] * f); out[o + 1] = h(v[c * 3 + 1] * f); out[o + 2] = h(v[c * 3 + 2] * f); out[o + 3] = h(1); }
  }
  t.needsUpdate = true;
}

// ---- loading
export const loadTex = (url: string, srgb: boolean, repeat: boolean, aniso = 8) => new Promise<THREE.Texture>((ok, no) => new THREE.TextureLoader().load(url, (t) => {
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.flipY = false;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  ok(t);
}, undefined, () => no(new Error('texture ' + url))));

const TEXCAT: Record<string, string> = { wood: 'wood', fabric: 'fabric', sheen: 'fabric', plaster: 'plaster', concrete: 'concrete', floor: 'floor', atlas: 'atlas', lawn: 'lawn', marble: 'marble', brick: 'brick' };
const shared: Record<string, Promise<THREE.Texture>> = {};
let black: THREE.DataTexture | null = null;
export async function loadBaked(base: string, name: string, parts: string[], q = '', night = true, shadowK = 0.5): Promise<BakedPlace> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const tx = (n: string) => (shared[n] ??= loadTex(`${base}tex/${n}.webp${q}`, true, n !== 'atlas'));
  const [gltf, info] = await Promise.all([loader.loadAsync(`${base}${name}.glb${q}`), fetch(`${base}${name}.json${q}`).then((r) => r.json() as Promise<BakedInfo>)]);
  const lm: BakedPlace['lm'] = {};
  await Promise.all(parts.map(async (p) => { const [day, dark] = await Promise.all([loadTex(`${base}${p}_day.webp${q}`, false, false, 2), night ? loadTex(`${base}${p}_night.webp${q}`, false, false, 1) : null]);
    if (!dark && !black) { black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); black.needsUpdate = true; }
    lm[p] = { day, night: dark ?? black! };
  }));
  const cats = new Set<string>();
  const raw: THREE.Mesh[] = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) raw.push(o as THREE.Mesh); });
  const nameOf = (o: THREE.Object3D) => (o.userData.name as string) || o.name;
  for (const m of raw) cats.add(nameOf(m).split('|')[1] || nameOf(m).split('|')[0]);
  const tex: Record<string, THREE.Texture> = {};
  await Promise.all([...cats].map(async (c) => { if (TEXCAT[c]) tex[c] = await tx(TEXCAT[c]); }));
  const meshes = new Map<string, THREE.Mesh>(), dyn = new Map<string, THREE.Group>();
  for (const m of raw) {
    const nm = nameOf(m), [group, cat] = nm.split('|');
    const mesh = new THREE.Mesh(m.geometry);
    mesh.name = nm;
    // quantized positions carry their scale in the node
    m.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
    if (group.startsWith('dyn:')) {
      // a moving piece: an ordinary material lit by the probes
      const g = dyn.get(group.slice(4)) ?? new THREE.Group();
      g.name = group.slice(4);
      dyn.set(g.name, g);
      mesh.material = dynMaterial(cat, tex[cat] ?? null);
      mesh.castShadow = mesh.receiveShadow = true;
      g.add(mesh);
      continue;
    }
    const part = lm[group] ? group : (m.geometry.boundingBox ?? (m.geometry.computeBoundingBox(), m.geometry.boundingBox!)).clone().applyMatrix4(m.matrixWorld).min.x > 11.55 && lm.garage && group !== 'wallM' ? 'garage' : parts[0];
    mesh.material = bakedMaterial({ cat, map: tex[cat] ?? null, day: lm[part].day, night: lm[part].night, dayMax: info.dayMax, nightMax: info.nightMax, shadowK, wind: name === 'garden' ? 0.006 : 0 });
    if (cat === 'glass') mesh.visible = false;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    meshes.set(nm, mesh);
  }
  return { name, info, meshes, dyn, tex, lm, own: Object.values(lm).flatMap((l) => (night ? [l.day, l.night] : [l.day])) };
}
/** a place of its own (garden, bar, lab): one light, its own reflections, and any extra pictures it needs */
export async function loadPlace(base: string, name: string, q: string, extra: string[], shadowK: number): Promise<BakedPlace> {
  const [B, env] = await Promise.all([loadBaked(base, name, [name], q, false, shadowK), loadTex(`${base}${name}_env.webp${q}`, false, false, 1)]);
  env.wrapS = THREE.RepeatWrapping;
  B.env = [env, env];
  await Promise.all(extra.map(async (n) => { B.tex[n] = await loadTex(`${base}tex/${n}.webp${q}`, true, false, 2); B.own.push(B.tex[n]); }));
  B.own.push(env);
  return B;
}
/** make this place's probes, reflections and room size the ones everything reads */
export function enterPlace(B: BakedPlace, two: boolean, a: [number, number, number], b: [number, number, number], c: [number, number, number]) {
  const L = LIGHT;
  if (B.env) { L.uEnvD.value = B.env[0]; L.uEnvN.value = B.env[1]; }
  L.uEnvTwo.value = two ? 1 : 0;
  L.uBoxA.value.set(...a); L.uBoxB.value.set(...b); L.uEnvC.value.set(...c);
  setProbes(B.info.probes);
}
/** the light of the probes at a point, as a brightness (0 dark .. ~1 bright): how much sun reaches him there */
export function lightAt(x: number, y: number, z: number, dir: THREE.Vector3) {
  const p = probeSrc;
  if (!p) return 1;
  const nx = p.x[2], ny = p.y.length, nz = p.z[2], cl = (v: number, m: number) => Math.max(0, Math.min(m, v));
  const fx = cl(((x - p.x[0]) / (p.x[1] - p.x[0])) * (nx - 1), nx - 1), fz = cl(((z - p.z[0]) / (p.z[1] - p.z[0])) * (nz - 1), nz - 1), iy = y < 0.6 ? 0 : y < 1.3 ? 1 : y < 2 ? 2 : 3;
  let s = 0;
  for (const [i, wx] of [[Math.floor(fx), 1 - (fx % 1)], [Math.min(nx - 1, Math.floor(fx) + 1), fx % 1]]) for (const [k, wz] of [[Math.floor(fz), 1 - (fz % 1)], [Math.min(nz - 1, Math.floor(fz) + 1), fz % 1]]) {
    const o = ((k * ny + iy) * nx + i) * 12, g = (c: number) => p.day[o + c * 3] * 0.35 + p.day[o + c * 3 + 1] * 0.5 + p.day[o + c * 3 + 2] * 0.15;
    s += wx * wz * (g(1) * dir.x + g(2) * dir.y + g(3) * dir.z);
  }
  return s;
}

/** the moving pieces share the baked ones' vertex data: colour in _col (square-rooted), roughness in its alpha */
const dynMats = new Map<string, THREE.MeshStandardMaterial>();
export function dynMaterial(cat: string, map: THREE.Texture | null) {
  const have = dynMats.get(cat);
  if (have) return have;
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', map, metalness: cat === 'metal' ? 1 : 0, roughness: 1, side: cat === 'leaf' || cat === 'sheen' || cat === 'fabric' ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 _col; varying vec4 vC;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvC = _col;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vC;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= vC.rgb * vC.rgb;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vC.a;');
  };
  m.customProgramCacheKey = () => 'dyn2' + cat;
  m.defines = { ...m.defines, BY_HIM: '' };
  lit(m);
  dynMats.set(cat, m);
  return m;
}
