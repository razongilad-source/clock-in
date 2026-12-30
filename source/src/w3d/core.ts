import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Shared building blocks for the 3D world: cached materials, rounded shapes and canvas textures.
// World units: metres. y is up; the back wall sits at z = 0 and the open, cut side faces +z.
export { THREE };

const mats = new Map<string, THREE.Material>();
export type MatOpt = { rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number; side?: THREE.Side; clearcoat?: number; env?: number };
export function mat(color: string, o: MatOpt = {}): THREE.MeshStandardMaterial {
  const key = `${color}|${JSON.stringify(o)}`;
  let m = mats.get(key) as THREE.MeshStandardMaterial | undefined;
  if (!m) {
    const P = o.clearcoat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    m = new P({ color: new THREE.Color(color), roughness: o.rough ?? 0.78, metalness: o.metal ?? 0 });
    if (o.clearcoat && m instanceof THREE.MeshPhysicalMaterial) { m.clearcoat = o.clearcoat; m.clearcoatRoughness = 0.06; }
    if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; }
    if (o.opacity !== undefined && o.opacity < 1) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = o.opacity > 0.6; }
    if (o.side !== undefined) m.side = o.side;
    if (o.env !== undefined) m.envMapIntensity = o.env;
    mats.set(key, m);
  }
  return m;
}

export type At = { x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; s?: number; sx?: number; sy?: number; sz?: number; id?: string; cast?: boolean; recv?: boolean };
export function place<T extends THREE.Object3D>(o: T, a: At = {}): T {
  o.position.set(a.x ?? 0, a.y ?? 0, a.z ?? 0);
  o.rotation.set(a.rx ?? 0, a.ry ?? 0, a.rz ?? 0);
  if (a.s !== undefined) o.scale.setScalar(a.s);
  if (a.sx !== undefined || a.sy !== undefined || a.sz !== undefined) o.scale.set(a.sx ?? 1, a.sy ?? 1, a.sz ?? 1);
  if (a.id) o.userData.id = a.id;
  o.traverse(c => { if ((c as THREE.Mesh).isMesh) { c.castShadow = a.cast ?? true; c.receiveShadow = a.recv ?? true; } });
  return o;
}
const geos = new Map<string, THREE.BufferGeometry>();
function cg<T extends THREE.BufferGeometry>(key: string, make: () => T): T {
  let g = geos.get(key) as T | undefined; if (!g) { g = make(); geos.set(key, g); } return g;
}
// A box with softly rounded edges; the main shape of most furniture. Its origin is the bottom center.
export function rbox(w: number, h: number, d: number, m: THREE.Material, r = 0.08, a: At = {}) {
  const rad = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  const g = cg(`rb${w}|${h}|${d}|${rad}`, () => { const geo = new RoundedBoxGeometry(w, h, d, 3, Math.max(0.001, rad)); geo.translate(0, h / 2, 0); return geo; });
  return place(new THREE.Mesh(g, m), a);
}
export function box(w: number, h: number, d: number, m: THREE.Material, a: At = {}) {
  const g = cg(`b${w}|${h}|${d}`, () => { const geo = new THREE.BoxGeometry(w, h, d); geo.translate(0, h / 2, 0); return geo; });
  return place(new THREE.Mesh(g, m), a);
}
export function cyl(rt: number, rb: number, h: number, m: THREE.Material, a: At = {}, seg = 28) {
  const g = cg(`c${rt}|${rb}|${h}|${seg}`, () => { const geo = new THREE.CylinderGeometry(rt, rb, h, seg); geo.translate(0, h / 2, 0); return geo; });
  return place(new THREE.Mesh(g, m), a);
}
export function sph(r: number, m: THREE.Material, a: At = {}, ws = 28, hs = 20) {
  const g = cg(`s${r}|${ws}|${hs}`, () => new THREE.SphereGeometry(r, ws, hs));
  return place(new THREE.Mesh(g, m), a);
}
export function cap(r: number, len: number, m: THREE.Material, a: At = {}) {
  const g = cg(`cp${r}|${len}`, () => new THREE.CapsuleGeometry(r, len, 8, 18));
  return place(new THREE.Mesh(g, m), a);
}
export function torus(r: number, t: number, m: THREE.Material, a: At = {}, arc = Math.PI * 2) {
  const g = cg(`t${r}|${t}|${arc}`, () => new THREE.TorusGeometry(r, t, 12, 36, arc));
  return place(new THREE.Mesh(g, m), a);
}
export function group(children: THREE.Object3D[], a: At = {}) {
  const g = new THREE.Group(); children.forEach(c => g.add(c)); return place(g, a);
}
// A flat panel facing +z (or rotated), for posters, screens and signs.
export function panel(w: number, h: number, m: THREE.Material, a: At = {}) {
  const g = cg(`p${w}|${h}`, () => new THREE.PlaneGeometry(w, h));
  const mesh = place(new THREE.Mesh(g, m), { cast: false, ...a });
  return mesh;
}

// A canvas that becomes a texture; redraw it and call update() to refresh.
export class CanvasTex {
  canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture;
  constructor(public w: number, public h: number) {
    this.canvas = document.createElement('canvas'); this.canvas.width = w; this.canvas.height = h;
    const g = this.canvas.getContext('2d');
    if (!g) throw new Error(`canvas ${w}x${h} unavailable (memory)`);
    this.ctx = g;
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
  }
  update() { this.tex.needsUpdate = true; }
}
export function texMat(t: CanvasTex, o: { emissive?: boolean; transparent?: boolean; rough?: number } = {}) {
  const m = new THREE.MeshStandardMaterial({ map: t.tex, roughness: o.rough ?? 0.6, transparent: !!o.transparent });
  if (o.emissive) { m.emissive = new THREE.Color('#ffffff'); m.emissiveMap = t.tex; m.emissiveIntensity = 0.9; }
  return m;
}
// A texture drawn once.
export function drawnTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, repeat?: [number, number]) {
  const t = new CanvasTex(w, h); draw(t.ctx); t.update();
  if (repeat) { t.tex.wrapS = t.tex.wrapT = THREE.RepeatWrapping; t.tex.repeat.set(repeat[0], repeat[1]); }
  return t.tex;
}

export const FONT = (px: number, w = 900) => `${w} ${px}px Rubik_900Black, Rubik, system-ui, sans-serif`;
export function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

// No shadow from this part (too small to show one at phone size). The flag survives the house's final shadow pass.
export function noShadow<T extends THREE.Object3D>(o: T): T {
  o.traverse((c) => { if ((c as THREE.Mesh).isMesh) { c.castShadow = false; c.userData.noCast = true; } });
  return o;
}

// Every mesh is a draw call, and a second one in the shadow map. Furniture built from many small primitives is
// therefore baked: the static meshes under `into` get their transforms (relative to `into`) baked into their
// geometry, and those sharing a material and shadow flags become one mesh each, added to `into`. `keep`: parts that
// move, deform or are referenced on their own; they and everything under them stay as they are. Looks identical.
export function mergeStatic(into: THREE.Object3D, keep: THREE.Object3D[] = []): THREE.Mesh[] {
  const skip = new Set(keep);
  into.updateMatrixWorld(true);
  const inv = into.matrixWorld.clone().invert();
  type Batch = { list: THREE.Mesh[]; mat: THREE.Material; cast: boolean; recv: boolean; noCast: boolean; id?: string };
  const sets = new Map<string, Batch>();
  const walk = (o: THREE.Object3D) => {
    for (const c of o.children) {
      if (skip.has(c) || !c.visible) continue;
      const m = c as THREE.Mesh;
      if (m.isMesh && !(m as THREE.SkinnedMesh).isSkinnedMesh && !(m as THREE.InstancedMesh).isInstancedMesh && !Array.isArray(m.material) && !c.children.length && !m.morphTargetInfluences) {
        const mt = m.material as THREE.Material, id = m.userData.id as string | undefined;
        const key = `${mt.uuid}|${m.castShadow}|${m.receiveShadow}|${!!m.userData.noCast}|${id ?? ''}|${m.renderOrder}`;
        let s = sets.get(key);
        if (!s) { s = { list: [], mat: mt, cast: m.castShadow, recv: m.receiveShadow, noCast: !!m.userData.noCast, id }; sets.set(key, s); }
        s.list.push(m);
      } else walk(c);
    }
  };
  walk(into);
  const out: THREE.Mesh[] = [];
  const rel = new THREE.Matrix4();
  for (const s of sets.values()) {
    if (s.list.length < 2) continue;
    let gs = s.list.map((m) => { const g = m.geometry.clone(); g.applyMatrix4(rel.multiplyMatrices(inv, m.matrixWorld)); return g; });
    // the same attributes everywhere (position, normal, uv), all indexed or none
    const names = Object.keys(gs[0].attributes).filter((n) => gs.every((g) => g.getAttribute(n)));
    for (const g of gs) for (const n of Object.keys(g.attributes)) if (!names.includes(n)) g.deleteAttribute(n);
    if (gs.some((g) => !g.index) && gs.some((g) => g.index)) gs = gs.map((g) => (g.index ? g.toNonIndexed() : g));
    for (const g of gs) { g.morphAttributes = {}; g.clearGroups(); }
    const merged = mergeGeometries(gs, false);
    gs.forEach((g) => g.dispose());
    if (!merged) continue; // incompatible: leave these parts as they were
    const mesh = new THREE.Mesh(merged, s.mat);
    mesh.castShadow = s.cast; mesh.receiveShadow = s.recv;
    if (s.noCast) mesh.userData.noCast = true;
    if (s.id) mesh.userData.id = s.id;
    for (const m of s.list) {
      const p = m.parent!;
      p.remove(m);
      // a plain group left empty by the merge (a curtain, a set of legs) goes too
      if (p !== into && (p as THREE.Group).isGroup && !p.children.length && !skip.has(p) && !Object.keys(p.userData).length) p.parent?.remove(p);
    }
    into.add(mesh);
    out.push(mesh);
  }
  return out;
}

// Marks a whole object as one tappable thing.
export function tag<T extends THREE.Object3D>(o: T, id: string): T { o.traverse(c => { c.userData.id = id; }); return o; }

// Lerp an angle the short way round.
export function lerpAngle(a: number, b: number, k: number) {
  let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * k;
}
export const ease = (dt: number, speed: number) => 1 - Math.exp(-dt * speed);

export function dispose(o: THREE.Object3D) {
  o.traverse(c => {
    const m = c as THREE.Mesh;
    if (m.isMesh) {
      const mm = m.material as THREE.Material | THREE.Material[];
      for (const x of Array.isArray(mm) ? mm : [mm]) { const sm = x as THREE.MeshStandardMaterial; if (sm.map && !geos.size) sm.map.dispose(); }
    }
  });
}

// iPhone/iPad (including iPads that report themselves as Macs)
export const IOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

// Soft round contact shadow used under furniture and the avatar.
let blobTex: THREE.Texture | null = null;
export function blob() {
  if (blobTex) return blobTex;
  const S = 128;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(0,0,0,0.5)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.22)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, S, S);
  blobTex = new THREE.CanvasTexture(c);
  return blobTex;
}
