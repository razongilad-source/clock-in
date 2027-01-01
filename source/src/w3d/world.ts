// The 3D world engine: renderer, lighting, the home diorama, the avatar, walking, activities, the car.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BakedPlace, LIGHT, enterPlace, lightAt, lit, litAll, loadBaked, loadPlace, loadTex, mixProbes } from './baked';
import { buildApartment } from './apartment';
import { House, D, TW, AW, GX, Spot, WALL } from './house';
import { Human, HumanLook, Sources, loadPeople } from './human';
import { EngineSound } from './engine';
import { Place, buildWork, buildBar } from './places';
import { buildGarden, GARDEN_SUN } from './garden';
import { CanvasTex, IOS } from './core';
import { pillowTop } from './bed';
import { blob } from './core';
import { Quilt, dentPillow, pillowGeometry } from './bed';

export type Activity = 'idle' | 'walk' | 'sit' | 'type' | 'sleep' | 'drive' | 'cook' | 'eat' | 'wardrobe' | 'fridge' | 'tv' | 'dance' | 'smoke' | 'drink' | 'work' | 'kneel' | 'shake';
export type PlaceId = 'home' | 'work' | 'bar' | 'garden';
export type WorldEvent =
  | { type: 'item'; id: string }
  | { type: 'avatar' }
  | { type: 'floor' }
  | { type: 'engine'; state: 'off' | 'cranking' | 'running' }
  | { type: 'error'; message: string }
  | { type: 'loading'; on: boolean }
  | { type: 'lost' }
  | { type: 'restored' };

const cache: { people?: Promise<Sources>; home?: Promise<BakedPlace>; more: Partial<Record<PlaceId, Promise<BakedPlace>>> } = { more: {} };
// Loads both model files once; a failed download is forgotten so the next try starts fresh.
// the baked home: its model, its light, the garden views and the room's reflections (all in one folder, next to the model)
async function loadHome(homeUrl: string): Promise<BakedPlace> {
  const q = homeUrl.includes('?') ? homeUrl.slice(homeUrl.indexOf('?')) : '', base = homeUrl.slice(0, homeUrl.lastIndexOf('/') + 1);
  const B = await loadBaked(base, 'home', ['home', 'garage'], q);
  await Promise.all([
    ...['view_day', 'view_dusk', 'view_night', 'crumple', 'duvet', 'fabric'].map(async (n) => { B.tex[n] = await loadTex(`${base}tex/${n}.webp${q}`, n !== 'crumple', !n.startsWith('view'), 4); }),
  ]);
  const env = await Promise.all(['env_day', 'env_night'].map((n) => loadTex(`${base}${n}.webp${q}`, false, false, 1)));
  for (const t of env) t.wrapS = THREE.RepeatWrapping;
  B.env = [env[0], env[1]]; B.own.push(...env);
  return B;
}
// his other places: fetched once, in the background after the home is up, or at once when he goes there
function morePlace(homeUrl: string, id: PlaceId) {
  const q = homeUrl.includes('?') ? homeUrl.slice(homeUrl.indexOf('?')) : '', base = homeUrl.slice(0, homeUrl.lastIndexOf('/') + 1);
  return (cache.more[id] ||= loadPlace(base, id, q, id === 'garden' ? ['pano', 'flora'] : id === 'work' ? ['view_day'] : [], id === 'garden' ? 0.8 : 0.5).catch((e) => { delete cache.more[id]; throw new Error(id + ': ' + (e?.message || e)); }));
}
export function preload(homeUrl: string, peopleUrl: string, look?: HumanLook) {
  cache.home ||= loadHome(homeUrl).catch((e) => { cache.home = undefined; throw new Error('home: ' + (e?.message || e)); });
  cache.people ||= loadPeople(peopleUrl).catch((e) => { cache.people = undefined; throw new Error('people: ' + (e?.message || e)); });
  // his clothes and hair come along, so he is dressed the moment he appears
  const ready = look ? cache.people.then(async (p) => { await Promise.all([p.clothes.load(look.body, [look.bottom, look.top]), p.looks.load(look)]); return p; }) : cache.people;
  return Promise.all([ready, cache.home]);
}
// drawn at the screen's own sharpness (the baked world leaves room for it); setLow() steps down if a phone struggles
const FULL_DPR = () => Math.min(2, window.devicePixelRatio || 1);

const STANDS = new Set(['Idle_Calm', 'Reach', 'Stand_Work', 'Shake']); // moves made standing on both feet

// ---------- navigation on a 20 cm grid ----------
const CELL = 0.2;
type Rect = { x0: number; x1: number; z0: number; z1: number };
class Nav {
  cols: number;
  rows: number;
  block: Uint8Array;
  private solid: Rect[];
  constructor(W: number, Dp: number, blocks: Rect[], walls: Rect[] = [], mask?: (x: number, z: number) => boolean) {
    this.cols = Math.ceil((W + 0.2) / CELL);
    this.rows = Math.ceil(Dp / CELL);
    this.block = new Uint8Array(this.cols * this.rows);
    this.solid = [...blocks, ...walls];
    const pad = 0.22;
    const mark = (x0: number, x1: number, z0: number, z1: number) => {
      for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) {
        const x = (c + 0.5) * CELL, z = (r + 0.5) * CELL;
        if (x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad) this.block[r * this.cols + c] = 1;
      }
    };
    for (const b of blocks) mark(b.x0, b.x1, b.z0, b.z1);
    for (const b of walls) mark(b.x0, b.x1, b.z0, b.z1);
    // free-form areas he must not walk on (the flower field off its path)
    if (mask) for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) if (mask((c + 0.5) * CELL, (r + 0.5) * CELL)) this.block[r * this.cols + c] = 1;
    // stay off the back wall and the cut edge
    mark(-1, W + 1, -1, 0.05);
    mark(-1, W + 1, Dp - 0.2, Dp + 1);
    mark(-1, 0.1, -1, Dp + 1);
    mark(W - 0.1, W + 1, -1, Dp + 1);
  }
  cell(x: number, z: number) { return [Math.max(0, Math.min(this.cols - 1, Math.floor(x / CELL))), Math.max(0, Math.min(this.rows - 1, Math.floor(z / CELL)))] as const; }
  free(c: number, r: number) { return c >= 0 && r >= 0 && c < this.cols && r < this.rows && !this.block[r * this.cols + c]; }
  // the open cell closest to a point; of two as close, the one on his side of it
  nearestFree(x: number, z: number, fx = x, fz = z) {
    const [c0, r0] = this.cell(x, z);
    if (this.free(c0, r0)) return [c0, r0] as const;
    let best = [c0, r0] as readonly [number, number], bd = Infinity;
    for (let dr = -11; dr <= 11; dr++) for (let dc = -11; dc <= 11; dc++) {
      if (!this.free(c0 + dc, r0 + dr)) continue;
      const cx = (c0 + dc + 0.5) * CELL, cz = (r0 + dr + 0.5) * CELL, d = Math.hypot(cx - x, cz - z) + 0.3 * Math.hypot(cx - fx, cz - fz);
      if (d < bd) { bd = d; best = [c0 + dc, r0 + dr]; }
    }
    return best;
  }
  // can he go straight from a to b? Beside a seat or a counter he may pass closer to things than in the open room
  clear(ax: number, az: number, bx: number, bz: number) {
    const L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 0.05);
    for (let i = 0; i <= n; i++) {
      const t = i / Math.max(1, n), x = ax + (bx - ax) * t, z = az + (bz - az) * t, near = Math.min(t, 1 - t) * L;
      if (this.free(...this.cell(x, z))) continue;
      if (near > 0.8) return false;
      const pad = near < 0.35 ? 0.03 : 0.15;
      if (this.solid.some((q) => x > q.x0 - pad && x < q.x1 + pad && z > q.z0 - pad && z < q.z1 + pad)) return false;
    }
    return true;
  }
  line(ax: number, az: number, bx: number, bz: number) {
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / (CELL * 0.5));
    for (let i = 0; i <= n; i++) {
      const t = i / Math.max(1, n);
      const [c, r] = this.cell(ax + (bx - ax) * t, az + (bz - az) * t);
      if (!this.free(c, r)) return false;
    }
    return true;
  }
  path(ax: number, az: number, bx: number, bz: number): THREE.Vector2[] {
    if (this.clear(ax, az, bx, bz)) return [new THREE.Vector2(bx, bz)];
    const [sc, sr] = this.nearestFree(ax, az, bx, bz);
    const [ec, er] = this.nearestFree(bx, bz, ax, az);
    const N = this.cols * this.rows;
    const g = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1);
    const open: number[] = [];
    const s = sr * this.cols + sc, e = er * this.cols + ec;
    const h = (i: number) => Math.hypot((i % this.cols) - ec, Math.floor(i / this.cols) - er);
    const f = new Float32Array(N).fill(Infinity);
    g[s] = 0; f[s] = h(s); open.push(s);
    const closed = new Uint8Array(N);
    while (open.length) {
      let bi = 0;
      for (let i = 1; i < open.length; i++) if (f[open[i]] < f[open[bi]]) bi = i;
      const cur = open.splice(bi, 1)[0];
      if (cur === e) break;
      closed[cur] = 1;
      const cc = cur % this.cols, cr = Math.floor(cur / this.cols);
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nc = cc + dc, nr = cr + dr;
        if (!this.free(nc, nr)) continue;
        if (dr && dc && (!this.free(cc + dc, cr) || !this.free(cc, cr + dr))) continue;
        const ni = nr * this.cols + nc;
        if (closed[ni]) continue;
        const ng = g[cur] + (dr && dc ? 1.414 : 1);
        if (ng < g[ni]) { g[ni] = ng; f[ni] = ng + h(ni); came[ni] = cur; if (!open.includes(ni)) open.push(ni); }
      }
    }
    if (came[e] === -1 && e !== s) return [new THREE.Vector2(bx, bz)];
    const cells: THREE.Vector2[] = [];
    for (let i = e; i !== -1; i = came[i]) cells.unshift(new THREE.Vector2(((i % this.cols) + 0.5) * CELL, (Math.floor(i / this.cols) + 0.5) * CELL));
    cells.push(new THREE.Vector2(bx, bz));
    // string-pull: keep only the corners we can't see past
    const out: THREE.Vector2[] = [];
    let from = new THREE.Vector2(ax, az);
    let i = 0;
    while (i < cells.length) {
      let j = cells.length - 1;
      while (j > i && !this.line(from.x, from.y, cells[j].x, cells[j].y) && !(j === cells.length - 1 && this.clear(from.x, from.y, bx, bz))) j--;
      out.push(cells[j]);
      from = cells[j];
      i = j + 1;
    }
    return out;
  }
}

// ---------- smoke puffs from the exhaust ----------
type Puff = { m: THREE.Sprite; born: number; life: number; v: THREE.Vector3; z?: boolean };

export class World3D {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.3, 420);
  house!: House;
  avatar!: Human;
  nav!: Nav;
  engine = new EngineSound();
  onEvent?: (e: WorldEvent) => void;
  onScreens?: (screens: CanvasTex[], place: PlaceId, t: number) => void;
  private raf = 0;
  private last = 0;
  private w = 1;
  private h = 1;
  private t = 0;
  private path: THREE.Vector2[] = [];
  private goal: { spot: Spot; act: Activity; stage?: 'beside' | 'front' } | null = null;
  activity: Activity = 'idle';
  zoom = 1; // 1 = close follow, 0 = whole home (kept for older callers; viewAll() is the new way)
  // ---- camera controlled by the player: drag to orbit, pinch to zoom ----
  private yaw = 0; // 0 = looking at the open front of the room
  private pitch = THREE.MathUtils.degToRad(34);
  private yawS = 0;
  private pitchS = THREE.MathUtils.degToRad(34);
  private spanT = -1; // visible width at the target, in metres (-1 = not set yet)
  private spanS = -1;
  private camZ = D * 0.48;
  private fade: { mesh: THREE.Mesh; x: number; mats: THREE.Material[]; a: number }[] = [];
  /** one-finger drag in screen pixels */
  orbit(dx: number, dy: number) {
    this.yaw = THREE.MathUtils.clamp(this.yaw - dx * 0.0085, -1.95, 1.95);
    this.pitchT = null;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.005, THREE.MathUtils.degToRad(this.placeId === 'garden' ? 8 : 14), THREE.MathUtils.degToRad(72));
  }
  /** two-finger pinch: scale > 1 means the fingers moved apart (zoom in) */
  pinch(scale: number) {
    if (!(scale > 0)) return;
    const full = this.width + 1.5;
    this.spanT = THREE.MathUtils.clamp((this.spanT > 0 ? this.spanT : 4.8) / scale, 1.5, full);
  }
  /** the 🔭 button: whole place from the front, or back to a close follow */
  viewAll(all: boolean) {
    this.yaw = 0;
    const out = this.placeId === 'garden';
    this.pitchT = null; if (!all) this.gardenPart = -1;
    this.pitch = THREE.MathUtils.degToRad(out ? (all ? 24 : 10) : 34);
    this.spanT = all ? (out ? 15.5 : this.width + 1.5) : Math.min(4.8, this.width + 0.6);
    this.zoom = all ? 0 : 1;
  }
  private collectWalls(root: THREE.Object3D) {
    for (const f of this.fade) { const o = f.mesh.userData.origMats as THREE.Material[]; f.mesh.material = o.length === 1 ? o[0] : o; }
    this.fade = [];
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || typeof m.userData.wallX !== 'number') return;
      const orig = (Array.isArray(m.material) ? m.material : [m.material]) as THREE.Material[];
      m.userData.origMats = orig;
      // private copies so one wall can fade without touching the others that share its paint
      const mats = orig.map((x) => x.clone());
      m.material = mats.length === 1 ? mats[0] : mats;
      this.fade.push({ mesh: m, x: m.userData.wallX, mats, a: 1 });
    });
  }
  private camX = 5;
  private camZoom = 1;
  private sun: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  private fill: THREE.DirectionalLight;
  private rim: THREE.DirectionalLight;
  private puffs: Puff[] = [];
  private puffMat: THREE.SpriteMaterial;
  private zMat: THREE.SpriteMaterial;
  private headlights: THREE.SpotLight[] = [];
  private carBase = new THREE.Vector3();
  private prop: THREE.Object3D | null = null;
  private drinkT = 0;
  quilt!: Quilt;
  private bg = new THREE.Color('#ede7ff');
  hourOverride: number | null = null;
  placeId: PlaceId = 'home';
  present = true; // is the avatar in this place right now
  private places: Partial<Record<PlaceId, { root: THREE.Object3D; spots: Record<string, Spot>; width: number; nav: Nav; screens: CanvasTex[]; night: boolean; fog?: THREE.Fog; blocks?: Rect[] }>> = {};
  private width = TW;
  private screens: CanvasTex[] = [];
  private nextSwap = 0;
  private fish: THREE.Object3D[] = [];
  autopilot = true;
  private idleSince = 0;
  private focusX: number | null = null;
  private lastAct: Activity = 'idle';
  focus(x: number | null) { this.focusX = x; }
  setMuted(m: boolean) { this.engine.setMuted(m); }
  smoke() {
    if (this.seated()) { this.after(this.stand(), () => this.smoke()); return; }
    // at home he smokes in the garage by the roll-up door (opened a little), not in the living room
    const sp = this.house.spots.smoke, r = this.avatar.root.position;
    if (this.placeId === 'home' && Math.hypot(r.x - sp.x, r.z - sp.z) > 0.4) { this.doAt('smoke', 'smoke'); return; }
    this.startSmoke();
  }
  private startSmoke() {
    this.leaveActivity(); this.path = []; this.goal = null; this.activity = 'smoke';
    this.avatar.play('Idle_Calm', 0.3); this.setProp('cig'); this.drinkT = -1.2;
    this.after(24, () => { if (this.activity === 'smoke') this.stand(); });
  }
  dance() { if (this.seated()) { this.after(this.stand(), () => this.dance()); return; } this.leaveActivity(); this.path = []; this.goal = null; this.activity = 'dance'; this.avatar.play('Dance_Loop', 0.3); this.after(12, () => { if (this.activity === 'dance') this.stand(); }); }
  private seated() { return this.activity === 'sit' || this.activity === 'tv' || this.activity === 'eat' || this.activity === 'type' || this.activity === 'sleep'; }
  /** stand up; from a seat this plays the getting-up motion and steps out of the chair (first scooting the chair
   * back from the desk or table, or getting out from under the quilt). Returns how long it takes. */
  stand(): number {
    if (this.activity === 'sleep') return this.getUp();
    const wasSeated = this.seated();
    const sp = this.seatSpot;
    this.seatSpot = null;
    this.leaveActivity();
    this.activity = 'idle';
    if (!wasSeated) { this.avatar.play('Idle_Calm', 0.35); return 0; }
    const r = this.avatar.root, f = r.rotation.y;
    let lead = 0;
    if (sp?.seat && sp.pull) {
      // push back from the table with the chair, then get up
      lead = 0.6;
      this.moveSeat(sp, true, lead);
      this.settleTo(r.position.x - Math.sin(f) * sp.pull, r.position.z - Math.cos(f) * sp.pull, f, lead);
    }
    const ex = this.avatar.actions.get('Sitting_Exit');
    const dur = ex ? Math.max(0.5, ex.getClip().duration - 0.2) : 0.8;
    this.after(lead, () => {
      if (this.activity !== 'idle') return;
      this.avatar.play('Sitting_Exit', 0.3, true);
      this.settleTo(r.position.x + Math.sin(f) * 0.22, r.position.z + Math.cos(f) * 0.22, f, dur);
    });
    this.busyUntil = this.t + lead + dur;
    this.after(lead + dur, () => { if (this.activity === 'idle') this.avatar.play('Idle_Calm', 0.4); });
    return lead + dur;
  }
  // ---- seats that are pulled out (the desk chair, the stool at the table) ----
  private seatSpot: Spot | null = null;
  private seatMoves: { o: THREE.Object3D; fx: number; fz: number; tx: number; tz: number; t: number; dur: number; spin: number }[] = [];
  private moveSeat(s: Spot, out: boolean, dur: number) {
    const o = s.seat!;
    if (!o.userData.home) o.userData.home = o.position.clone();
    if (o.userData.ry0 === undefined) o.userData.ry0 = o.rotation.y;
    if (!!o.userData.out === out && !this.seatMoves.some((m) => m.o === o)) return;
    const h = o.userData.home as THREE.Vector3, f = (s.face * Math.PI) / 180, k = out ? s.pull! : 0;
    this.seatMoves = this.seatMoves.filter((m) => m.o !== o);
    this.seatMoves.push({ o, fx: o.position.x, fz: o.position.z, tx: h.x - Math.sin(f) * k, tz: h.z - Math.cos(f) * k, t: 0, dur, spin: out ? 0.16 : -0.12 });
    o.userData.out = out;
  }
  private seatOut(s: Spot) { const f = (s.face * Math.PI) / 180, k = s.pull || 0; return { x: s.x - Math.sin(f) * k, z: s.z - Math.cos(f) * k }; }

  // ---- the bed: sit on the edge, swing the legs in and lie back; the quilt comes up; and the reverse ----
  private static SIT_OFF = new THREE.Vector3(0, 0.542, -0.33); // pelvis in the root's space while sitting
  private static LIE_OFF = new THREE.Vector3(0, 0.949, -0.043); // ... and lying straight
  private bedMove: { t: number; dur: number; dir: 1 | -1; then: () => void } | null = null;
  private bedEnds() {
    const B = this.house.bed, s = this.house.spots.sleep;
    const lieRoot = new THREE.Vector3(s.x, B.top + 0.13, s.z + 1.6); // the root is at the feet; head on the pillow
    const lieQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const pz = lieRoot.z - 0.949; // sit on the edge right where the hips will be
    const sitRoot = new THREE.Vector3(B.x1 + 0.13, 0, pz);
    const sitQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
    return { lieRoot, lieQ, sitRoot, sitQ };
  }
  // one path for both ways: lean back first (legs come up off the floor as the knees open), then swing the legs
  // onto the bed and settle flat; e = 0 sitting on the edge, 1 lying with the head on the pillow
  private bedPose(e: number) {
    const { lieRoot, lieQ, sitRoot, sitQ } = this.bedEnds();
    const sm = (a: number, b: number, x: number) => { const v = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
    const LEAN = 1.05;
    const pitch = -LEAN * sm(0, 0.35, e) - (Math.PI / 2 - LEAN) * sm(0.35, 1, e);
    const yaw = (Math.PI / 2) * (1 - sm(0.3, 0.8, e));
    const w = 0.5 * sm(0, 0.35, e) + 0.5 * sm(0.35, 0.95, e);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, 0, 0)));
    const off = World3D.SIT_OFF.clone().lerp(World3D.LIE_OFF, w);
    const pSit = sitRoot.clone().add(World3D.SIT_OFF.clone().applyQuaternion(sitQ));
    const pLie = lieRoot.clone().add(World3D.LIE_OFF.clone().applyQuaternion(lieQ));
    const pivot = pSit.lerp(pLie, sm(0.3, 1, e));
    return { root: pivot.sub(off.applyQuaternion(q)), q, w };
  }
  private lieDown() {
    this.bedMove = {
      t: 0, dur: 2.3, dir: 1, then: () => {
        const r = this.avatar.root, { lieRoot, lieQ } = this.bedEnds();
        r.position.copy(lieRoot); r.quaternion.copy(lieQ);
        this.avatar.lying = true;
        // once the hands have settled, the quilt drapes over him and comes up to his chest
        this.after(0.9, () => {
          if (this.activity !== 'sleep' || !this.avatar.lying) return;
          this.quilt.drape(this.skinPoints());
          this.quilt.setTop(this.quiltLine(), 0.035);
        });
      },
    };
  }
  // where the quilt's top edge goes: across his chest, halfway between the armpits and the lowest ribs (measured on
  // his lying body: the armpit ~9 cm below the shoulder joint, the lowest rib ~30% of the way from spine_02 to spine_01)
  private quiltLine() {
    const b = (n: string) => { const o = this.avatar.bones.get(n); return o ? o.getWorldPosition(new THREE.Vector3()) : null; };
    this.avatar.root.updateMatrixWorld(true);
    const ul = b('upperarm_l'), ur = b('upperarm_r'), s2 = b('spine_02'), s1 = b('spine_01');
    if (!ul || !ur || !s2 || !s1) return this.house.spots.sleep.z + 0.4;
    const armpit = (ul.z + ur.z) / 2 + 0.09, rib = s2.z + (s1.z - s2.z) * 0.3;
    return (armpit + rib) / 2;
  }
  // the head on the pillow: the dent eases in under the lowest point of his head, as deep as it takes to touch (2-4 cm)
  private dent = { at: new THREE.Vector3(), d: 0, cur: 0, t: 0, idx: null as number[] | null };
  private headContact(out: THREE.Vector3) {
    const m = this.avatar.body, D = this.dent;
    if (!D.idx) {
      const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, hb = m.skeleton.bones.findIndex((x) => x.name === 'Head');
      D.idx = [];
      for (let i = 0; i < si.count; i++) { let bi = 0, bw = 0; for (let k = 0; k < 4; k++) { const wk = sw.getComponent(i, k); if (wk > bw) { bw = wk; bi = si.getComponent(i, k); } } if (bi === hb) D.idx.push(i); }
    }
    m.updateMatrixWorld(true); m.skeleton.update();
    const v = new THREE.Vector3();
    out.set(0, 9, 0);
    for (const i of D.idx) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); if (v.y < out.y) out.copy(v); }
    return out.y < 9;
  }
  private stepDent(dt: number, lying: boolean) {
    const D = this.dent, P = this.house.bed.pillows[1];
    D.t -= dt;
    // while he settles (the head turns as he falls asleep) look again now and then; then leave the pillow alone
    if (lying && this.avatar.asleep < 0.985 && D.t <= 0) {
      D.t = 0.25;
      const c = new THREE.Vector3();
      if (this.headContact(c)) {
        dentPillow(P, null);
        const top = pillowTop(P, c.x, c.z, true);
        if (top !== null) { D.at.copy(c); D.d = THREE.MathUtils.clamp(top - c.y, 0.02, 0.04); }
      }
    }
    if (!lying) D.d = 0;
    if (Math.abs(D.d - D.cur) < 0.0004) { if (D.cur !== D.d) { D.cur = D.d; D.d > 0 ? dentPillow(P, D.at, D.cur) : dentPillow(P, null); } return; }
    D.cur += (D.d - D.cur) * (1 - Math.exp(-dt * 4));
    dentPillow(P, D.at, D.cur);
  }
  private getUp(): number {
    const lying = this.avatar.lying || this.bedMove !== null;
    this.quilt.setTop(1.72, 0.07);
    if (!lying) { this.activity = 'sit'; this.avatar.putOnShoes(); return this.stand(); }
    this.after(0.45, () => {
      this.avatar.lying = false;
      this.bedMove = { t: 0, dur: 2.0, dir: -1, then: () => { this.quilt.drape(null); this.avatar.putOnShoes(); this.activity = 'sit'; this.stand(); } };
    });
    this.activity = 'sleep';
    this.busyUntil = this.t + 0.45 + 2.0 + 1.4;
    return 0.45 + 2.0 + 1.4;
  }
  // everything he wears and is, in world space (every other vertex): skin, clothes, shoes
  private skinPoints() {
    this.avatar.root.updateMatrixWorld(true); // the bones too, even if no frame was drawn since the pose changed
    const v = new THREE.Vector3(), out: number[] = [];
    this.avatar.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || !m.visible || /hair/i.test(m.name)) return;
      const p = m.geometry.attributes.position;
      const sk = (m as THREE.SkinnedMesh).isSkinnedMesh ? (m as THREE.SkinnedMesh) : null;
      if (sk) sk.skeleton.update();
      for (let i = 0; i < p.count; i += 2) {
        if (sk) sk.getVertexPosition(i, v); else v.fromBufferAttribute(p, i);
        v.applyMatrix4(m.matrixWorld);
        out.push(v.x, v.y + 0.008, v.z);
      }
    });
    return out;
  }
  // a short eased move of the avatar into place (no more snapping into seats or spinning on the spot)
  private settle: { fx: number; fz: number; fr: number; tx: number; tz: number; tr: number; t: number; dur: number } | null = null;
  private busyUntil = 0;
  private walkV = 0;
  private settleTo(x: number, z: number, rot: number, dur: number) {
    const r = this.avatar.root;
    this.settle = { fx: r.position.x, fz: r.position.z, fr: r.rotation.y, tx: x, tz: z, tr: rot, t: 0, dur };
  }
  // three steps of sharpness; a phone that cannot hold the frame rate goes one step down and stays there
  private quality = 2;
  setLow(low: boolean) { this.setQuality(low ? Math.min(this.quality, 0) : 2); }
  private setQuality(q: number) {
    if (q === this.quality) return;
    this.quality = q;
    this.renderer.setPixelRatio(Math.min(FULL_DPR(), [1.25, 1.6, 2][q]));
    this.resize(this.w, this.h);
  }
  private slow = 0;
  fps = 60;
  private frames = 0;
  private fpsT = 0;
  setUnlocked(ids: Set<string>) {
    this.house.setUnlocked(ids);
    // unlocked furniture on the floor becomes something to walk around
    const dz = this.house.spots.doorA.z;
    const nav = new Nav(TW, D, [...this.house.blocks, ...this.house.unlockBlocks()], [{ x0: AW, x1: GX, z0: -1, z1: dz - 0.42 }, { x0: AW, x1: GX, z0: dz + 0.42, z1: D + 1 }]);
    this.places.home!.nav = nav;
    if (this.placeId === 'home') this.nav = nav;
  }
  private timers: { at: number; fn: () => void }[] = [];
  // run fn after `sec` of world time (so it follows the game clock, pauses with it)
  private after(sec: number, fn: () => void) { this.timers.push({ at: this.t + sec, fn }); }

  constructor(public canvas: HTMLCanvasElement, private people: Sources, private baked: BakedPlace, look: HumanLook, opts: { dark?: boolean; low?: boolean; safe?: boolean; lite?: boolean } = {}) {
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch (e) {
      // iOS can hand out a graphics context that is already dead after its GPU process crashed; only a restart clears it
      let dead = true;
      try { const g = canvas.getContext('webgl2'); dead = !g || g.isContextLost(); } catch { /* treat as dead */ }
      throw new Error((dead ? 'gpu-stuck ' : '') + 'webgl: ' + ((e as Error)?.message || e));
    }
    canvas.addEventListener('webglcontextlost', (ev) => { ev.preventDefault(); this.stop(); if (!this.disposed) this.onEvent?.({ type: 'lost' }); });
    canvas.addEventListener('webglcontextrestored', () => { if (this.disposed) return; this.onEvent?.({ type: 'restored' }); this.start(); });
    this.mark('gl');
    this.quality = opts.safe || opts.low ? 0 : 2;
    this.renderer.setPixelRatio(opts.safe ? 1 : opts.low ? 1.25 : FULL_DPR());
    this.renderer.shadowMap.enabled = !opts.safe;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.backdrop(!!opts.dark);
    this.hemi = new THREE.HemisphereLight('#fff6ea', '#9c8fb5', opts.safe ? 1.5 : opts.lite ? 1.25 : 0.7);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff1dc', 2.6);
    this.sun.castShadow = !opts.safe;
    const sm = opts.low || IOS ? 1024 : 2048;
    this.sun.shadow.mapSize.set(sm, sm);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.02;
    Object.assign(this.sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
    this.sun.shadow.radius = 4;
    this.scene.add(this.sun, this.sun.target);
    this.fill = new THREE.DirectionalLight('#dfe6ff', 0.5);
    this.fill.position.set(6, 4, 14);
    this.scene.add(this.fill);
    // a soft lavender back light that outlines people and furniture
    this.rim = new THREE.DirectionalLight('#d9ccff', 0.9);
    this.rim.position.set(0, 7, -8);
    this.scene.add(this.rim, this.rim.target);

    this.house = buildApartment(baked);
    enterPlace(baked, true, [0, 0, -0.1], [11.5, 3.2, 7.5], [5.7, 1.4, 3.0]);
    this.scene.add(this.house.root);
    this.collectWalls(this.house.root);
    const dz = this.house.spots.doorA.z;
    this.nav = new Nav(TW, D, this.house.blocks, [{ x0: AW, x1: GX, z0: -1, z1: dz - 0.42 }, { x0: AW, x1: GX, z0: dz + 0.42, z1: D + 1 }]);
    this.places.home = { root: this.house.root, spots: this.house.spots, width: TW, nav: this.nav, screens: [this.house.tv, this.house.monitor, this.house.wallscreen], night: false };
    this.house.root.traverse((o) => { if (o.name === 'fish') this.fish.push(o); });
    // soft pillows the head can sink into (the rounded box had no vertices across its top: a flat slab that could
    // not dent). Skipped once house.ts builds them this way itself (geometry.userData.fine).
    for (const p of this.house.bed.pillows) if (!p.geometry.userData.fine) { p.geometry.dispose(); p.geometry = pillowGeometry(); }
    // where the screens are (for his gaze): the meshes showing the TV's and the monitor's pictures
    this.house.root.updateMatrixWorld(true);
    this.house.root.traverse((o) => {
      const m = o as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial | undefined;
      if (!m.isMesh || !mt) return;
      for (const [tex, out] of [[this.house.tv.tex, this.gz.tv], [this.house.monitor.tex, this.gz.mon]] as const) if (mt.map === tex || mt.emissiveMap === tex) new THREE.Box3().setFromObject(m).getCenter(out);
    });
    this.camera.layers.enable(1); // the baked surfaces live there
    this.quilt = new Quilt(this.house.bed, 0.66, baked);
    this.quilt.mesh.userData.id = 'bed';
    this.house.root.add(this.quilt.mesh);
    this.screens = this.places.home.screens;
    this.carBase.copy(this.house.car.position);
    // headlights for the running car
    for (const dz of [-0.45, 0.45]) {
      const s = new THREE.SpotLight('#fff3d6', 0, 7, 0.5, 0.6, 1.2);
      s.position.set(this.house.car.position.x + 2.0, 0.65, this.house.car.position.z + dz);
      s.target.position.set(s.position.x + 4, 0.1, s.position.z);
      this.scene.add(s, s.target);
      this.headlights.push(s);
    }

    this.avatar = new Human(people, look);
    this.avatar.onDressed = () => litAll(this.avatar.root);
    this.avatar.root.position.set(4.3, 0, 3.4);
    litAll(this.avatar.root);
    this.scene.add(this.avatar.root);
    this.avatar.play('Idle_Calm', 0);

    const pc = document.createElement('canvas');
    pc.width = pc.height = 64;
    const g = pc.getContext('2d')!;
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, 'rgba(230,230,240,0.9)');
    grd.addColorStop(1, 'rgba(230,230,240,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    this.puffMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(pc), transparent: true, depthWrite: false });
    const zc = document.createElement('canvas');
    zc.width = zc.height = 64;
    const zg = zc.getContext('2d');
    if (zg) {
      zg.font = '900 52px Rubik, system-ui, sans-serif'; zg.textAlign = 'center'; zg.textBaseline = 'middle';
      zg.lineWidth = 8; zg.strokeStyle = '#3b3552'; zg.strokeText('z', 32, 34);
      zg.fillStyle = '#ffffff'; zg.fillText('z', 32, 34);
    }
    const zt = new THREE.CanvasTexture(zc); zt.colorSpace = THREE.SRGBColorSpace;
    this.zMat = new THREE.SpriteMaterial({ map: zt, transparent: true, depthWrite: false });

    this.engine.onState = (s) => this.onEvent?.({ type: 'engine', state: s });
    this.applyTime();
    this.mark('built');
  }
  // remembers how far the world got, so a crash of the phone's graphics can be traced next time
  private born = performance.now();
  mark(stage: string) { try { localStorage.setItem('world.stage', `${stage}@${((performance.now() - this.born) / 1000).toFixed(1)}s`); } catch { /* ignore */ } }
  private ran = 0;

  static async create(canvas: HTMLCanvasElement, look: HumanLook, urls: { home: string; people: string }, opts: { dark?: boolean; low?: boolean; safe?: boolean; lite?: boolean } = {}) {
    const [people, home] = await preload(urls.home, urls.people, look);
    try {
      const w = new World3D(canvas, people, home, look, opts);
      w.homeUrl = urls.home;
      return w;
    } catch (e) {
      throw new Error('scene: ' + ((e as Error)?.message || e));
    }
  }

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setLook(look: HumanLook) {
    const act = this.avatar.current?.getClip().name;
    this.avatar.setLook(look);
    litAll(this.avatar.root);
    if (act) this.avatar.play(act, 0);
  }

  setDark(dark: boolean) { this.backdrop(dark); }
  // what the room floats in: the app's own colour at the edges, with a soft light behind the house
  private bgDark: boolean | null = null;
  private backdrop(dark: boolean) {
    if (this.bgDark === dark) return;
    this.bgDark = dark;
    const c = document.createElement('canvas');
    c.width = 96; c.height = 160;
    const g = c.getContext('2d');
    (this.scene.background as THREE.Texture | null)?.dispose?.();
    if (!g) { this.scene.background = this.bg.set(dark ? '#120d33' : '#ede7ff'); return; }
    g.fillStyle = dark ? '#120d33' : '#ede7ff'; g.fillRect(0, 0, 96, 160);
    const r = g.createRadialGradient(48, 76, 4, 48, 80, 80);
    r.addColorStop(0, dark ? 'rgba(74,60,150,0.85)' : 'rgba(255,252,246,0.95)'); r.addColorStop(0.55, dark ? 'rgba(44,34,104,0.45)' : 'rgba(250,244,250,0.55)'); r.addColorStop(1, dark ? 'rgba(18,13,51,0)' : 'rgba(237,231,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 96, 160);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = t;
  }

  // lighting follows the real clock
  private applyTime() {
    const d = new Date();
    const hour = this.hourOverride ?? d.getHours() + d.getMinutes() / 60;
    const night = hour < 6 || hour >= 20 ? 1 : hour >= 18 ? (hour - 18) / 2 : hour < 7 ? 1 - (hour - 6) : 0;
    if (this.placeId !== 'home') {
      // one baked light each: golden hour in the garden, lamps in the bar, bright panels in the lab. The real light
      // here is only the one that gives him his shadow and his edge
      const g = this.placeId === 'garden', b = this.placeId === 'bar';
      this.sun.intensity = g ? 2.1 : b ? 0.75 : 0.95; this.sun.color.set(g ? '#ffb873' : b ? '#ffbe80' : '#f4f7ff');
      this.hemi.intensity = 0.3; this.fill.intensity = g ? 0.5 : 0.25; this.fill.color.set(g ? '#ffe2c0' : '#ffffff');
      this.rim.intensity = g ? 0.5 : b ? 0.8 : 0.4; this.rim.color.set(g ? '#ffd9a8' : b ? '#ff7cc0' : '#e6f0ff');
      this.night = b ? 1 : 0;
      for (const l of this.house.lamps) l.userData.target = 0;
      return;
    }
    this.hemi.groundColor.set('#9c8fb5');
    const dusk = hour >= 17 && hour < 20 ? 1 - Math.abs(hour - 18.5) / 1.5 : 0;
    // the room's own light is baked; here only its tint by the hour, and the one real light that lets whoever
    // moves cast a shadow and stand out from the wall behind
    const morning = hour >= 6 && hour < 9 ? 1 - (hour - 6) / 3 : 0, warm = Math.max(dusk, morning * 0.6), day = 1 - night;
    this.dayTint.setRGB(1, 1, 1).lerp(new THREE.Color(1.06, 0.80, 0.56), warm).multiplyScalar(day * (1 - 0.35 * dusk)).add(new THREE.Color(0.200, 0.186, 0.222).multiplyScalar(night));
    this.sun.intensity = 1.15 * day + 0.1; this.sun.color.set(warm > 0.3 ? '#ffd2a0' : '#fff0dc');
    this.hemi.intensity = 0.4 + 0.75 * night;
    this.fill.intensity = 1.5 * night; this.fill.color.set('#ffcf9e'); this.rim.intensity = 0.55 * day + 0.2; this.rim.color.set(night > 0.5 ? '#8f9bff' : '#fff2e0');
    // lamps on in the evening; when he falls asleep they go out (only a dim glow stays)
    // (the lamps ease toward this in stepFurniture, so going out when he falls asleep is a 0.4 s fade, not a cut)
    for (const l of this.house.lamps) l.userData.target = night * 2.2 * (this.wasAsleep ? 0 : 1);
    this.night = night;
    this.house.setTime(night > 0.5 ? 'night' : dusk > 0.3 ? 'dusk' : 'day');
  }

  // the light of the moment for everything baked: daylight by the hour, the lamps as far as they are lit
  private lastMix = '';
  private sunIn = 1;
  private dayTint = new THREE.Color(1, 1, 1);
  private mixLight() {
    if (this.placeId !== 'home') {
      // under the pergola's leaves or in a wall's shadow the sun does not reach him: the probes know where that is
      if (this.placeId === 'garden') { const p = this.avatar.root.position, v = lightAt(p.x, 1.2, p.z, GARDEN_SUN); this.sunIn += (THREE.MathUtils.clamp(v / 1.5, 0.06, 1) - this.sunIn) * 0.12; this.sun.intensity = 2.1 * this.sunIn; }
      return;
    }
    const on = THREE.MathUtils.clamp(this.house.lamps[0].intensity / 2.2, 0, 1);
    LIGHT.uDay.value.copy(this.dayTint);
    LIGHT.uNight.value.setRGB(2.35 * on, 2.22 * on, 2.0 * on);
    LIGHT.uShade.value.setRGB(1.5 * on, 1.02 * on, 0.58 * on);
    const dl = this.dayTint.r * 0.35 + this.dayTint.g * 0.45 + this.dayTint.b * 0.2;
    LIGHT.uEnvMix.value.set(dl, on * 2.2);
    const key = `${this.dayTint.r.toFixed(3)},${this.dayTint.b.toFixed(3)},${on.toFixed(2)}`;
    if (key !== this.lastMix) { this.lastMix = key; mixProbes(); }
  }

  // ---------- input ----------
  private ray = new THREE.Raycaster();
  tap(px: number, py: number) {
    const v = new THREE.Vector2((px / this.w) * 2 - 1, -(py / this.h) * 2 + 1);
    this.ray.setFromCamera(v, this.camera);
    const hits = this.ray.intersectObjects(this.scene.children, true);
    for (const h of hits) {
      let o: THREE.Object3D | null = h.object;
      while (o) {
        if (o === this.avatar.root) { this.onEvent?.({ type: 'avatar' }); return; }
        if (o.userData.id) { this.onEvent?.({ type: 'item', id: o.userData.id }); return; }
        o = o.parent;
      }
      if (h.point.y < 0.05 && h.point.z > 0 && h.point.z < D) {
        this.walkTo(h.point.x, h.point.z);
        this.onEvent?.({ type: 'floor' });
        return;
      }
    }
  }

  walkTo(x: number, z: number, then: { spot: Spot; act: Activity; stage?: 'beside' | 'front' } | null = null) {
    // from a chair: get up first, then go
    if (this.seated()) { const d = this.stand(); this.after(d, () => this.walkTo(x, z, then)); return; }
    if (this.bedMove) { this.after(this.bedMove.dur - this.bedMove.t + 0.1, () => this.walkTo(x, z, then)); return; }
    if (this.t < this.busyUntil) { this.after(this.busyUntil - this.t, () => this.walkTo(x, z, then)); return; }
    this.settle = null;
    const was = this.activity;
    this.leaveActivity();
    const p = this.avatar.root.position;
    this.path = this.nav.path(p.x, p.z, x, z);
    this.goal = then;
    this.activity = 'walk';
    // the walk clip starts in stepWalk once he really moves (after a turn on the spot, if one is needed)
    if (was !== 'walk') { this.walkV = 0; this.turn = null; }
  }

  // ---- walking: calm speed, feet matched to the ground, sharp turns stepped on the spot ----
  private static CRUISE = 1.0; // m/s, a calm walk
  private static TURN_MIN = THREE.MathUtils.degToRad(100); // sharper than this: stop and step round
  private static TURN_START = THREE.MathUtils.degToRad(35); // setting off from standing: step round first beyond this
  private turn: { y0: number; y1: number; t: number; dur: number; then: (() => void) | null } | null = null;
  private startTurn(yaw1: number, then: (() => void) | null = null) {
    const r = this.avatar.root, d = Math.atan2(Math.sin(yaw1 - r.rotation.y), Math.cos(yaw1 - r.rotation.y));
    const dur = THREE.MathUtils.clamp(0.62 + 0.30 * Math.abs(d), 0.75, 1.35);
    this.turn = { y0: r.rotation.y, y1: r.rotation.y + d, t: 0, dur, then };
    this.walkV = 0;
    if (this.avatar.current?.getClip().name !== 'Idle_Calm') this.avatar.play('Idle_Calm', 0.3);
    this.avatar.footOn = 1; this.avatar.footHold = true;
    this.avatar.turnSteps(r.rotation.y + d, dur);
  }
  // the heading the activity at the end of the walk turns him to (so he turns by stepping, not by spinning in place)
  private arrivalFace(g: { spot: Spot; act: Activity; stage?: 'beside' | 'front' }) {
    const r = this.avatar.root.position, s = g.spot;
    if (g.stage === 'beside' && s.seat) return Math.atan2(s.seat.position.x - r.x, s.seat.position.z - r.z);
    switch (g.act) {
      case 'sit': case 'tv': case 'eat': case 'type': case 'cook': case 'smoke': case 'wardrobe': case 'fridge': return (s.face * Math.PI) / 180;
      case 'sleep': return Math.PI / 2;
      case 'drive': return 0;
      default: return null;
    }
  }
  private endWalk() {
    this.walkV = 0;
    const g = this.goal, r = this.avatar.root;
    const f = g ? this.arrivalFace(g) : null;
    if (f !== null && Math.abs(Math.atan2(Math.sin(f - r.rotation.y), Math.cos(f - r.rotation.y))) > 0.35) { this.startTurn(f, () => this.arrive()); return; }
    this.arrive();
  }
  private stepWalk(dt: number) {
    const r = this.avatar.root, av = this.avatar;
    if (this.turn) {
      const T = this.turn;
      T.t += dt;
      const x = Math.min(1, T.t / T.dur), e = x * x * (3 - 2 * x);
      r.rotation.y = T.y0 + (T.y1 - T.y0) * e;
      this.walkV = 0;
      if (x >= 1) { this.turn = null; r.rotation.y = Math.atan2(Math.sin(T.y1), Math.cos(T.y1)); if (T.then) T.then(); }
      return;
    }
    const tgt = this.path[0];
    if (!tgt) { this.endWalk(); return; }
    const dx = tgt.x - r.position.x, dz = tgt.y - r.position.z, dist = Math.hypot(dx, dz);
    const last = this.path.length === 1;
    if (dist < (last ? 0.004 : 0.06)) { this.path.shift(); if (!this.path.length) this.endWalk(); return; }
    const want = Math.atan2(dx, dz);
    const d = Math.atan2(Math.sin(want - r.rotation.y), Math.cos(want - r.rotation.y));
    // a sharp corner, or setting off in another direction than he faces: stop and step round on the spot
    const setOff = av.current !== av.actions.get('Walk_Loop');
    if (Math.abs(d) > (setOff ? World3D.TURN_START : World3D.TURN_MIN) && this.walkV < 0.35) { this.startTurn(want); return; }
    // setting off: first finish placing a foot that is mid-step
    if (setOff && av.stepping()) return;
    // distance to where he has to stop: the end of the path, or a corner too sharp to walk round
    let stopD = dist, px = tgt.x, pz = tgt.y, hx = dx / dist, hz = dz / dist;
    for (let i = 1; i < this.path.length; i++) {
      const q = this.path[i], sx = q.x - px, sz = q.y - pz, l = Math.hypot(sx, sz);
      if (l < 1e-3) continue;
      if ((sx * hx + sz * hz) / l < Math.cos(World3D.TURN_MIN)) break;
      stopD += l; px = q.x; pz = q.y; hx = sx / l; hz = sz / l;
    }
    if (dist > 0.12) r.rotation.y += d * (1 - Math.exp(-dt * 9));
    // speed: ease in, brake smoothly toward the stop (about 0.55 m/s² near the end), and slow right down while he
    // is not yet facing the way he goes (walking sideways at speed drags the planted foot out from under him)
    const bend = Math.abs(d) > World3D.TURN_MIN ? 0 : Math.max(0.15, 1 - Math.max(0, Math.abs(d) - 0.1) / 0.5);
    const vMax = World3D.CRUISE * bend * THREE.MathUtils.clamp(Math.sqrt(stopD / 0.9), 0.3, 1);
    this.walkV += (vMax - this.walkV) * (1 - Math.exp(-dt * 5));
    const k = Math.min(1, (this.walkV * dt) / dist);
    r.position.x += dx * k;
    r.position.z += dz * k;
    av.walkAt(this.walkV); // as fast as he moves, so the planted foot does not skate
  }

  doAt(spotName: string, act: Activity) {
    const s = (this.placeId === 'home' ? this.house.spots : this.places[this.placeId]?.spots ?? {})[spotName];
    if (!s) return;
    if (s.seat && s.pull && !s.seat.userData.out) {
      // a chair at a desk or table: go to its side, pull it out, then step in front of it
      const b = this.beside(s);
      this.walkTo(b.x, b.y, { spot: s, act, stage: 'beside' });
      return;
    }
    const a = this.approach(s, act);
    this.walkTo(a.x, a.y, { spot: s, act });
  }

  // where to stand before an activity: in front of seats, beside the car, at counters
  // standing beside a chair (on the side he comes from), to pull it out
  private beside(s: Spot) {
    const f = (s.face * Math.PI) / 180, r = this.avatar.root.position;
    const sx = Math.cos(f), sz = -Math.sin(f); // the chair's side axis
    const side = (r.x - s.x) * sx + (r.z - s.z) * sz >= 0 ? 1 : -1;
    return new THREE.Vector2(s.x + sx * side * 0.55 - Math.sin(f) * (s.pull || 0) * 0.5, s.z + sz * side * 0.55 - Math.cos(f) * (s.pull || 0) * 0.5);
  }
  // how far ahead of a seat's mark he sits down, so that his back meets the backrest
  private seatAhead(s: Spot) { return s === this.house.spots.couch ? 0.30 : s === this.places.garden?.spots.lounge ? 0.23 : 0.18; }
  private approach(s: Spot, act: Activity) {
    const f = (s.face * Math.PI) / 180;
    const dx = Math.sin(f), dz = Math.cos(f);
    if (act === 'sit' || act === 'type' || act === 'eat' || act === 'tv') {
      // a chair at a desk or table is pulled out first: stand in front of where it will be
      const o = s.seat && s.pull ? this.seatOut(s) : s;
      const k = 0.24 + this.seatAhead(s);
      return new THREE.Vector2(o.x + dx * k, o.z + dz * k);
    }
    if (act === 'sleep') { const e = this.bedEnds().sitRoot; return new THREE.Vector2(e.x + 0.37, e.z); }
    if (act === 'drive') return new THREE.Vector2(this.house.spots.carDoor.x, this.house.spots.carDoor.z);
    return new THREE.Vector2(s.x, s.z);
  }

  private leaveActivity() {
    const r = this.avatar.root;
    if (this.avatar.lying || this.bedMove) {
      // pulled out of bed at once (e.g. off to work): leave the quilt turned back
      this.bedMove = null;
      this.quilt.drape(null);
      this.quilt.setTop(1.72, 0.07);
      this.dent.d = this.dent.cur = 0;
      dentPillow(this.house.bed.pillows[1], null);
    }
    this.avatar.putOnShoes();
    this.armMode = 'none';
    r.rotation.set(0, r.rotation.y, 0);
    r.position.y = 0;
    r.visible = true;
    this.avatar.lying = false;
    this.setProp(null);
    if (this.activity === 'drive') this.engine.stop();
  }

  private arrive() {
    const g = this.goal;
    this.goal = null;
    const r = this.avatar.root;
    if (!g) { this.activity = 'idle'; this.avatar.play('Idle_Calm', 0.3); return; }
    const s = g.spot;
    const face = (s.face * Math.PI) / 180;
    if (g.stage === 'beside') {
      // face the chair, pull it out, then step in front of it
      this.activity = 'idle';
      const sp = s.seat!.position;
      this.settleTo(r.position.x, r.position.z, Math.atan2(sp.x - r.position.x, sp.z - r.position.z), 0.3);
      this.avatar.play('Reach', 0.25, true);
      this.busyUntil = this.t + 0.9;
      this.after(0.35, () => this.moveSeat(s, true, 0.55));
      this.after(0.9, () => { const a = this.approach(s, g.act); this.walkTo(a.x, a.y, { spot: s, act: g.act, stage: 'front' }); });
      return;
    }
    this.activity = g.act;
    switch (g.act) {
      case 'sit': case 'tv': case 'eat': case 'type': {
        // sit: back onto the seat, facing out; a pulled-out chair is then scooted in with him on it
        const f = face;
        const pull = s.seat && s.pull ? s.pull : 0;
        if (pull) this.moveSeat(s, true, 0.3);
        const o = pull ? this.seatOut(s) : s;
        this.seatSpot = s;
        const ahead = this.seatAhead(s);
        this.settleTo(o.x + Math.sin(f) * ahead, o.z + Math.cos(f) * ahead, f, 0.55);
        const enter = this.avatar.play('Sitting_Enter', 0.35, true);
        const back = g.act === 'tv' || g.act === 'sit', next = back ? 'Sit_Back' : 'Sitting_Idle_Loop';
        if (g.act === 'eat') this.setProp('burger');
        const dur = enter ? enter.getClip().duration : 0;
        this.after(Math.max(0.1, dur - 0.15), () => {
          if (this.activity !== g.act) return;
          this.avatar.play(next, back ? 0.9 : 0.3);
          if (pull) { this.moveSeat(s, false, 0.75); this.settleTo(s.x + Math.sin(f) * 0.18, s.z + Math.cos(f) * 0.18, f, 0.75); }
          this.after(pull ? 0.6 : 0.2, () => { if (this.activity === g.act) { this.armMode = g.act === 'type' ? 'type' : g.act === 'eat' ? 'eat' : 'none'; this.bites = 0; this.biteT = -1.5; } });
        });
        break;
      }
      case 'sleep': {
        // sit on the edge of the bed (the quilt is turned back), then swing in and lie back
        const { sitRoot } = this.bedEnds();
        this.settleTo(sitRoot.x, sitRoot.z, Math.PI / 2, 0.55);
        const enter = this.avatar.play('Sitting_Enter', 0.35, true);
        const d = enter ? enter.getClip().duration : 1;
        this.quilt.setTop(1.72, 0.07);
        this.after(Math.max(0.1, d - 0.15), () => { if (this.activity === 'sleep') this.avatar.play('Sitting_Idle_Loop', 0.3); });
        // sitting on the edge, feet on the floor: out of the shoes, which stay paired where his feet were
        this.after(d + 0.3, () => {
          if (this.activity !== 'sleep' || this.avatar.lying || this.bedMove) return;
          const pair = this.avatar.takeOffShoes(this.scene);
          // standing clear of the bed (a heel tucked right under the frame reads as lost): at least 21 cm out
          if (pair) { const bb = new THREE.Box3().setFromObject(pair); pair.position.x += Math.max(0, this.house.bed.x1 + 0.21 - bb.min.x); }
        });
        this.after(d + 0.6, () => { if (this.activity === 'sleep' && !this.avatar.lying && !this.bedMove) this.lieDown(); });
        break;
      }
      case 'drive': {
        // open the driver's door, sit in sideways, then the door shuts and the engine starts
        this.settleTo(r.position.x, r.position.z, 0, 0.3);
        this.avatar.play('Reach', 0.2, true);
        this.after(0.8, () => {
          if (this.activity !== 'drive') return;
          this.avatar.play('Sitting_Enter', 0.3, true);
          this.settleTo(r.position.x, r.position.z + 0.5, Math.PI / 2, 0.7);
        });
        this.after(1.5, () => { if (this.activity === 'drive') { r.visible = false; this.engine.start(); } });
        break;
      }
      case 'smoke': {
        this.settleTo(r.position.x, r.position.z, face, 0.35);
        this.after(0.35, () => { if (this.activity === 'smoke') this.startSmoke(); });
        break;
      }
      case 'cook': {
        // at the range: hand on the pan, the ring glows, the patty browns and steams; then he plates it and eats
        this.settleTo(s.x, s.z, face, 0.35);
        this.avatar.play('Idle_Calm', 0.3);
        const st = this.house.stove;
        this.after(0.4, () => {
          if (this.activity !== 'cook') return;
          this.cookT = 0; st.food.visible = true;
          this.armMode = 'cook';
        });
        break;
      }
      case 'wardrobe': case 'fridge': {
        this.settleTo(r.position.x, r.position.z, face, 0.35);
        this.avatar.play('Reach', 0.3, true);
        this.after(1.6, () => {
          if (this.activity !== g.act) return;
          this.avatar.play('Idle_Calm', 0.4);
          this.activity = 'idle';
          if (g.act === 'fridge') {
            this.setProp('can');
            this.activity = 'drink';
            this.drinkT = -0.7; // first turn away from the fridge to face the room, then drink
            const f = (s.face * Math.PI) / 180, bx = r.position.x - Math.sin(f) * 0.3, bz = r.position.z - Math.cos(f) * 0.3;
            this.settleTo(bx, bz, Math.atan2(this.width * 0.4 - bx, D * 0.75 - bz), 0.7);
          }
        });
        break;
      }
      case 'dance': this.avatar.play('Dance_Loop', 0.3); break;
      default: this.avatar.play('Idle_Calm', 0.3);
    }
  }

  // small props held in the right hand
  setProp(kind: 'can' | 'burger' | 'mug' | 'shaker' | 'cig' | null) {
    if (this.prop) { this.prop.removeFromParent(); this.prop = null; }
    this.avatar.held = null;
    this.avatar.grip = 0;
    this.avatar.reach = 0;
    this.avatar.sip = 0;
    this.avatar.carry = 0;
    if (!kind) return;
    const hand = this.avatar.bones.get('hand_r');
    if (!hand) return;
    let o: THREE.Object3D;
    if (kind === 'burger') o = this.baked.dyn.get('burger')!.clone(true);
    else if (kind === 'shaker') {
      const g = new THREE.Group();
      const st = new THREE.MeshStandardMaterial({ color: '#d6d9e0', metalness: 0.95, roughness: 0.18 });
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.16, 18), st));
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.04, 0.06, 18), st);
      cap.position.y = 0.11;
      g.add(cap);
      o = g;
    } else if (kind === 'cig') {
      const g = new THREE.Group();
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.085, 8), new THREE.MeshStandardMaterial({ color: '#f8f9fa', roughness: 0.8 }));
      g.add(c);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), new THREE.MeshStandardMaterial({ color: '#ff6b2b', emissive: '#ff4d00', emissiveIntensity: 2 }));
      tip.position.y = -0.044;
      tip.name = 'ember';
      g.add(tip);
      o = g;
    } else if (kind === 'can') {
      // a soda can: painted body, aluminium top and bottom with a ring pull
      const g = new THREE.Group();
      const alu = new THREE.MeshStandardMaterial({ color: '#c9ced6', metalness: 0.9, roughness: 0.25 });
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.1, 24), new THREE.MeshStandardMaterial({ color: '#d7263d', metalness: 0.35, roughness: 0.3 })));
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.033, 0.012, 24), alu); top.position.y = 0.056; g.add(top);
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.029, 0.01, 24), alu); bot.position.y = -0.055; g.add(bot);
      const pull = new THREE.Mesh(new THREE.TorusGeometry(0.007, 0.0018, 6, 12), alu); pull.rotation.x = Math.PI / 2; pull.position.set(0, 0.0625, 0.008); g.add(pull);
      o = g;
    } else {
      o = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.1, 20), new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.35 }));
    }
    // sit it in the closed hand (measured from the hand itself), fingers wrapped around
    const hold = this.avatar.holdPose();
    if (kind === 'cig') { const c = this.avatar.cigPose(); o.position.copy(c.pos); o.quaternion.copy(c.quat); c.bone.add(o); }
    else { o.position.copy(hold.pos); o.quaternion.copy(hold.quat); hand.add(o); }
    o.traverse((m) => { m.castShadow = true; });
    litAll(o);
    this.prop = o;
    o.userData.kind = kind;
    this.avatar.held = o;
    this.avatar.heldTop.set(0, kind === 'can' ? 0.062 : kind === 'cig' ? 0.040 : 0.05, 0);
    this.avatar.grip = kind === 'cig' ? 0.12 : 1;
  }

  // ---------- places ----------
  /** fetch the other places quietly, one after the other, so going there is instant */
  homeUrl = '';
  private warmUp() { (async () => { for (const id of ['garden', 'work', 'bar'] as PlaceId[]) { if (this.disposed) return; await morePlace(this.homeUrl, id).catch(() => {}); } })(); }
  private going: PlaceId | null = null;
  private ready = new Map<PlaceId, BakedPlace>();
  setPlace(id: PlaceId, label = '', present = true) {
    if (id === this.placeId) { if (this.going) { this.going = null; this.onEvent?.({ type: 'loading', on: false }); } return; }
    if (id !== 'home' && !this.ready.has(id)) {
      // not here yet: he stays where he is until the place has arrived
      this.going = id;
      this.onEvent?.({ type: 'loading', on: true });
      const go = () => morePlace(this.homeUrl, id);
      go().catch(go).then((B) => { this.ready.set(id, B); if (this.going !== id || this.disposed) return; this.going = null; this.setPlace(id, label, present); this.onEvent?.({ type: 'loading', on: false }); },
        (e) => { if (this.going === id) { this.going = null; this.onEvent?.({ type: 'error', message: String(e?.message || e) }); } });
      return;
    }
    this.going = null;
    if (!this.places[id]) {
      const B = this.ready.get(id)!;
      const p: Place & { fog?: THREE.Fog; mask?: (x: number, z: number) => boolean } = id === 'work' ? buildWork(B, label) : id === 'garden' ? buildGarden(B) : buildBar(B, label);
      this.places[id] = { root: p.root, spots: p.spots, width: p.width, nav: new Nav(p.width, p.depth, p.blocks, [], p.mask), screens: p.screens, night: p.night, fog: p.fog, blocks: p.blocks };
    }
    // the pictures only the place he leaves uses go off the graphics memory (they come back by themselves)
    for (const t of (this.placeId === 'home' ? this.baked : this.ready.get(this.placeId)!).own) t.dispose();
    const cur = this.places[this.placeId]!;
    const next = this.places[id]!;
    if (cur.root !== next.root) { this.scene.remove(cur.root); this.scene.add(next.root); this.collectWalls(next.root); }
    this.spanS = -1; this.spanT = -1; this.yaw = 0; this.pitch = THREE.MathUtils.degToRad(id === 'bar' ? 20 : id === 'work' ? 28 : 34);
    if (id !== 'home') this.engine.stop();
    for (const l of this.headlights) l.visible = id === 'home';
    this.placeId = id;
    this.scene.fog = next.fog ?? null; // the garden's haze; indoors none
    const lift = id === 'bar' ? 2.3 : id === 'work' ? 1.12 : 1; // the bar's lamps are few and warm: the eye opens up to them
    LIGHT.uDay.value.setRGB(lift, lift, lift); LIGHT.uNight.value.setRGB(0, 0, 0); LIGHT.uEnvMix.value.set(id === 'bar' ? 1.7 : 1, 0); LIGHT.uTv.value.setRGB(0, 0, 0);
    if (id === 'home') enterPlace(this.baked, true, [0, 0, -0.1], [11.5, 3.2, 7.5], [5.7, 1.4, 3.0]);
    else if (id === 'garden') { enterPlace(this.ready.get(id)!, false, [-400, -2, -400], [430, 400, 430], [13, 1.4, 5]); LIGHT.uShade.value.setRGB(1.7, 1.2, 0.62); }
    else { enterPlace(this.ready.get(id)!, false, [0, 0, -0.1], [9, 3.4, 8], [4.5, 1.5, 3.3]); LIGHT.uShade.value.setRGB(1.5, 1.02, 0.58); }
    this.lastMix = '';
    this.roof = next.root.getObjectByName('pergola-roof') ?? null;
    this.roofMats = [];
    this.roof?.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if ((o as THREE.Mesh).isMesh && m && !this.roofMats.includes(m)) this.roofMats.push(m); });
    this.roofA = 1;
    this.gardenPart = -1; this.pitchT = null;
    if (id === 'garden') this.pitch = THREE.MathUtils.degToRad(11);
    this.nav = next.nav;
    this.width = next.width;
    this.screens = next.screens;
    this.present = present;
    this.leaveActivity();
    this.path = [];
    this.goal = null;
    const r = this.avatar.root;
    r.visible = present;
    if (id === 'home') { r.position.set(4.3, 0, 3.4); r.rotation.y = 0; this.activity = 'idle'; this.avatar.play('Idle_Calm', 0); }
    else if (id === 'work') this.startShiftWork(true);
    else if (id === 'garden') { r.position.set(7.5, 0, 3.1); r.rotation.y = 0; this.activity = 'idle'; this.avatar.play('Idle_Calm', 0); } // in the seating corner, so the phone's narrow view opens on it
    else this.startBar();
    this.camX = id === 'home' ? r.position.x : next.width / 2;
    this.applyTime();
  }

  // at the lab: test at the bench, sometimes kneel at the floor jig
  private startShiftWork(bench: boolean) {
    const sp = this.places.work!.spots[bench ? 'bench' : 'kneel'];
    const r = this.avatar.root;
    r.position.set(sp.x, 0, sp.z);
    r.rotation.y = (sp.face * Math.PI) / 180;
    this.activity = bench ? 'work' : 'kneel';
    this.avatar.play(bench ? 'Stand_Work' : 'Fixing_Kneeling', 0.4);
    this.nextSwap = this.t + (bench ? 14 : 8);
  }
  private startBar() {
    const sp = this.places.bar!.spots.bar;
    const r = this.avatar.root;
    r.position.set(sp.x, 0, sp.z);
    r.rotation.y = 0;
    this.activity = 'shake';
    this.avatar.play('Shake', 0.3);
    this.setProp('shaker');
    this.nextSwap = this.t + 6;
  }

  // ---------- car ----------
  toggleEngine() {
    if (this.engine.state === 'off') this.doAt('car', 'drive');
    else {
      // out of the driver's door: from the seat, turn out and stand up beside the car
      this.engine.stop();
      const r = this.avatar.root, d = this.house.spots.carDoor;
      r.visible = true;
      r.position.set(d.x, 0, d.z + 0.4);
      r.rotation.set(0, Math.PI, 0);
      this.activity = 'sit';
      this.avatar.play('Sitting_Idle_Loop', 0);
      this.after(0.15, () => { if (this.activity === 'sit') this.stand(); });
    }
  }
  gas(on: boolean) { this.engine.throttle = on ? 1 : 0; }

  // ---------- per-frame ----------
  private warm = false;
  start() {
    cancelAnimationFrame(this.raf);
    if (!this.warm) { this.warm = true; setTimeout(() => this.warmUp(), 5000); }
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      try {
        this.step(dt);
        this.renderer.render(this.scene, this.camera);
      } catch (e) {
        // never die silently: stop and tell the screen what broke
        this.onEvent?.({ type: 'error', message: 'frame: ' + ((e as Error)?.message || e) });
        return;
      }
      this.frames++;
      if (this.ran < 2) { this.ran++; this.mark(this.ran === 1 ? 'frame1' : 'frame2'); }
      else if (this.ran === 2 && performance.now() - this.born > 6000) { this.ran = 3; this.mark('running'); }
      this.fpsT += dt;
      if (this.fpsT > 2) { this.fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0; this.slow = this.fps < 40 ? this.slow + 1 : 0; if (this.slow >= 2 && this.quality > 0) { this.slow = 0; this.setQuality(this.quality - 1); } }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { cancelAnimationFrame(this.raf); this.last = 0; }

  private step(dt: number) {
    this.t += dt;
    if (this.timers.length) { const due = this.timers.filter((x) => x.at <= this.t); this.timers = this.timers.filter((x) => x.at > this.t); due.forEach((x) => x.fn()); }
    const r = this.avatar.root;
    // walk the path
    if (this.activity === 'walk') this.stepWalk(dt);
    if (this.activity !== 'walk') { this.walkV = 0; this.turn = null; }
    if (this.settle) {
      const st = this.settle;
      st.t += dt;
      const x = Math.min(1, st.t / st.dur), e = x * x * (3 - 2 * x);
      let dr = st.tr - st.fr; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      r.position.x = st.fx + (st.tx - st.fx) * e;
      r.position.z = st.fz + (st.tz - st.fz) * e;
      r.rotation.y = st.fr + dr * e;
      if (x >= 1) this.settle = null;
    }
    if (this.activity !== this.lastAct) { this.lastAct = this.activity; if (this.activity === 'idle') this.idleSince = this.t; }
    this.tickNeeds(dt);
    // morning (or a nap that is over): he wakes up by himself once rested
    if (this.autopilot && this.activity === 'sleep' && this.avatar.lying && !this.bedMove) {
      const hour = this.hourOverride ?? new Date().getHours();
      if (hour >= 6 && hour < 23 && this.needs.energy >= 0.97) this.stand();
    }
    if (this.autopilot && this.placeId === 'home' && this.present && this.activity === 'idle' && this.t - this.idleSince > 8 && this.engine.state === 'off' && this.t > this.busyUntil) {
      this.idleSince = this.t;
      this.autoNext();
    }
    if (this.present && this.t > this.nextSwap) {
      if (this.placeId === 'work' && (this.activity === 'work' || this.activity === 'kneel')) this.startShiftWork(this.activity !== 'work');
      else if (this.placeId === 'bar' && this.activity === 'shake') {
        this.avatar.play('Reach', 0.3, true);
        this.after(1.4, () => { if (this.activity === 'shake') this.avatar.play('Shake', 0.4); });
        this.nextSwap = this.t + 5 + Math.random() * 4;
      }
    }
    if (this.activity === 'smoke' && this.prop) {
      // up to the lips, a slow draw, down again, and then the breath goes out
      this.drinkT += dt;
      const cyc = 8.5, t = this.drinkT < 0 ? 0 : this.drinkT % cyc, S = THREE.MathUtils.smootherstep;
      this.avatar.reach = S(t, 0, 1.1) * (1 - S(t, 2.5, 3.6)); this.avatar.sip = 0.35;
      if (t > 3.3 && t < 4.3 && Math.random() < dt * 16) {
        const m = new THREE.Sprite(this.puffMat.clone()), p = this.avatar.lips(new THREE.Vector3()), f = this.avatar.headForward();
        m.position.copy(p).addScaledVector(f, 0.02); m.scale.setScalar(0.03); this.scene.add(m);
        this.puffs.push({ m, born: this.t, life: 2.3, v: new THREE.Vector3(f.x * 0.22 + (Math.random() - 0.5) * 0.04, 0.05 + Math.random() * 0.05, f.z * 0.22 + (Math.random() - 0.5) * 0.04) });
      }
    }
    if (this.activity === 'smoke' && this.prop && Math.random() < dt * 3) {
      const tip = new THREE.Vector3();
      (this.prop.getObjectByName('ember') || this.prop).getWorldPosition(tip);
      const m = new THREE.Sprite(this.puffMat.clone());
      m.position.copy(tip);
      m.scale.setScalar(0.05);
      this.scene.add(m);
      this.puffs.push({ m, born: this.t, life: 2.2, v: new THREE.Vector3((Math.random() - 0.5) * 0.06, 0.18, (Math.random() - 0.5) * 0.06) });
    }
    if (Math.floor(this.t * 2) !== Math.floor((this.t - dt) * 2)) this.onScreens?.(this.screens, this.placeId, this.t);
    this.fish.forEach((f, i) => { f.position.x = Math.sin(this.t * 0.6 + i * 1.7) * 0.22; f.rotation.y = Math.cos(this.t * 0.6 + i * 1.7) > 0 ? 0 : Math.PI; });
    this.stepFurniture(dt);
    // feet: planted and held while he walks or stands on the floor in the calm idle; let go for seats, the bed,
    // the car, and any clip or glide that moves the feet itself
    {
      const av = this.avatar, clip = av.current?.getClip().name;
      const glide = this.settle && Math.hypot(this.settle.tx - this.settle.fx, this.settle.tz - this.settle.fz) > 0.05;
      av.footOn = r.visible && !av.lying && !this.bedMove && r.position.y === 0 && !glide && (this.activity === 'walk' || STANDS.has(clip!)) ? 1 : 0;
      av.footHold = STANDS.has(clip!);
    }
    this.avatar.gazeAt = this.gazeTarget();
    // his face goes with what he does: talking, chewing between bites, a smile when he enjoys himself
    this.talkT = Math.max(0, this.talkT - dt);
    const ease = 1 - Math.exp(-dt * 7), A = this.avatar, act = this.activity;
    A.talk += ((this.talkT > 0 ? 1 : 0) - A.talk) * ease;
    A.chew += ((act === 'eat' && this.bites > 0 && A.reach < 0.25 ? 1 : 0) - A.chew) * ease;
    A.smile += ((this.talkT > 0 ? 0.55 : act === 'dance' ? 0.75 : act === 'tv' || act === 'sit' ? 0.32 : act === 'type' || act === 'work' || act === 'kneel' ? 0.10 : 0.34) - A.smile) * ease * 0.4;
    this.avatar.eyesShut = this.activity === 'sleep' && this.avatar.lying;
    // outdoors a light breeze comes and goes, in his hair and his shirt as in the leaves
    if (this.placeId === 'garden') { const t = this.t, k = 0.45 + 0.35 * Math.sin(t * 0.31) * Math.sin(t * 0.17 + 1) + 0.2 * Math.sin(t * 1.9 + Math.sin(t * 0.7)); this.avatar.wind = this.breeze.set(0.9 * k, 0.12 * Math.sin(t * 2.3) * k, 0.35 * k * Math.sin(t * 0.43)); } else this.avatar.wind = null;
    this.avatar.update(dt);
    this.stepTouch(dt);

    // car: engine, shake, smoke, lights
    this.engine.tick(dt);
    const car = this.house.car;
    const running = this.engine.state === 'running';
    const rpmK = Math.min(1, this.engine.rpm / 6500);
    car.position.copy(this.carBase);
    if (this.engine.state !== 'off') {
      const amp = 0.004 + rpmK * 0.01;
      car.position.y += Math.sin(this.t * (40 + rpmK * 120)) * amp;
      car.rotation.z = Math.sin(this.t * 31) * amp * 0.6;
    } else car.rotation.z = 0;
    for (const l of this.headlights) l.intensity += ((running ? 18 : 0) - l.intensity) * Math.min(1, dt * 6);
    LIGHT.uTime.value = this.t;
    LIGHT.uCar.value += ((running ? 1 : 0) - LIGHT.uCar.value) * Math.min(1, dt * 6);
    if (running && Math.random() < dt * (6 + rpmK * 30)) {
      const m = new THREE.Sprite(this.puffMat.clone());
      const back = car.position.x - 2.25;
      m.position.set(back, 0.25, car.position.z + 0.45);
      m.scale.setScalar(0.18);
      this.scene.add(m);
      this.puffs.push({ m, born: this.t, life: 1.2 + Math.random() * 0.6, v: new THREE.Vector3(-0.6 - rpmK * 1.6, 0.25 + Math.random() * 0.2, (Math.random() - 0.5) * 0.2) });
    }
    this.puffs = this.puffs.filter((p) => {
      const a = (this.t - p.born) / p.life;
      if (a >= 1) { p.m.removeFromParent(); (p.m.material as THREE.Material).dispose(); return false; }
      p.m.position.addScaledVector(p.v, dt);
      p.m.scale.setScalar(p.z ? 0.07 + a * 0.09 : p.life > 2 ? 0.05 + a * 0.35 : 0.18 + a * 0.8);
      if (p.z) p.m.position.x += Math.sin(this.t * 2.2 + p.born) * dt * 0.05;
      (p.m.material as THREE.SpriteMaterial).opacity = p.z ? Math.min(1, a * 5) * (1 - a) : (1 - a) * (this.engine.popping ? 0.9 : 0.55);
      return true;
    });

    // carry a drink with the elbow bent; let the arm swing free otherwise
    const carrying = !!this.prop && (this.prop.userData.kind === 'can' || this.prop.userData.kind === 'mug') && !['sit', 'type', 'eat', 'tv', 'sleep', 'drive'].includes(this.activity);
    this.avatar.carry += ((carrying ? 1 : 0) - this.avatar.carry) * (1 - Math.exp(-dt * 6));
    if (this.activity === 'drink' && this.prop) {
      this.drinkT += dt;
      const cyc = 6.2, n = Math.floor(Math.max(0, this.drinkT) / cyc), t = this.drinkT < 0 ? 0 : this.drinkT - n * cyc;
      const sm = (a: number, b: number, x: number) => { const v = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
      this.avatar.reach = sm(0, 1.0, t) * (1 - sm(2.9, 3.9, t));
      this.avatar.sip = sm(1.0, 1.5, t) * (1 - sm(2.5, 2.9, t));
      if (n >= 3) { this.setProp(null); this.activity = 'idle'; }
    }
    // camera: follow the avatar (or show the whole place); the player can orbit and pinch
    const W = this.width;
    const full = W + 1.5, close = Math.min(4.3, W + 0.6);
    if (this.spanT < 0) this.spanT = this.zoom >= 0.5 ? close : full;
    if (this.spanS < 0) this.spanS = this.spanT;
    const k = (r: number) => 1 - Math.exp(-dt * r); // frame-rate independent easing
    this.spanS += (this.spanT - this.spanS) * k(7);
    this.yawS += (this.yaw - this.yawS) * k(9);
    this.pitchS += (this.pitch - this.pitchS) * k(9);
    const follow = THREE.MathUtils.clamp((full - this.spanS) / Math.max(0.01, full - close), 0, 1);
    this.camZoom = follow;
    const driving = this.activity === 'drive' || (!r.visible && this.engine.state !== 'off');
    const focus = this.focusX !== null ? this.focusX : this.placeId !== 'home' ? (this.present ? r.position.x : W / 2) : driving ? car.position.x : r.position.x;
    const focusZ = driving ? car.position.z : r.position.z;
    const half = this.spanS / 2;
    const turned = Math.min(1, Math.abs(this.yawS) / 0.8);
    const lo = half - 0.4, hi = W + 0.4 - half;
    const framed = lo < hi ? Math.max(lo, Math.min(hi, focus)) : W / 2;
    const want = follow > 0.5 ? framed + (focus - framed) * turned : W / 2;
    this.camX += (want - this.camX) * k(2.5);
    const cx = this.camX * follow + (W / 2) * (1 - follow);
    const zWant = D * 0.48 + (focusZ - D * 0.48) * follow * (0.35 + 0.65 * turned);
    this.camZ += (zWant - this.camZ) * k(2.5);
    const tz = this.camZ;
    const ty = 0.8 + 0.25 * THREE.MathUtils.clamp((close - this.spanS) / (close - 1.5), 0, 1);
    const aspect = this.w / this.h;
    const dist = half / Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2) / Math.max(0.35, aspect);
    const cp = Math.cos(this.pitchS), sp = Math.sin(this.pitchS);
    this.camera.position.set(cx + Math.sin(this.yawS) * cp * dist, ty + sp * dist, tz + Math.cos(this.yawS) * cp * dist);
    this.camera.lookAt(cx, ty, tz);
    // the evening haze begins behind him, however far the camera stands
    const fog = this.scene.fog as THREE.Fog | null;
    if (fog) { fog.near = dist + 16; fog.far = dist + 125; }
    // walls standing between the camera and the avatar turn see-through
    const cam = this.camera.position;
    for (const f of this.fade) {
      const across = (cam.x - f.x) * (cx - f.x) < 0;
      // (also when the camera is just inside but out in front: the wall's end would stand right before it)
      const hide = across || (cam.z > D && Math.abs(cam.x - f.x) < 0.8);
      const a = hide ? 0.10 : 1;
      f.a += (a - f.a) * k(10);
      const see = f.a < 0.985;
      for (const m of f.mats) {
        if (m.transparent !== see) { m.transparent = see; m.needsUpdate = true; }
        m.opacity = see ? f.a : 1;
        m.depthWrite = !see;
      }
      if (!f.mesh.userData.baked) f.mesh.castShadow = !see;
    }
    // outdoors the camera comes down to him: low under the pergola (so its beams and lights hang over him), a little
    // higher on the lawn, and low again in the field, where the sky opens. Only when he crosses from one to the
    // other: in between, the player tilts the view as he likes
    if (this.placeId === 'garden') {
      const p = this.avatar.root.position, A = this.roof?.userData.area;
      const part = p.x > 12.6 ? 2 : A && p.x > A.x0 && p.x < A.x1 && p.z > A.z0 && p.z < A.z1 ? 1 : 0;
      if (part !== this.gardenPart && !(this.spanT > 9)) { this.gardenPart = part; this.pitchT = THREE.MathUtils.degToRad([21, 11, 9.5][part]); }
      if (this.pitchT !== null) {
        this.pitch += (this.pitchT - this.pitch) * (1 - Math.exp(-dt * 2.2));
        if (Math.abs(this.pitchT - this.pitch) < 0.004) this.pitchT = null;
      }
    }
    // the pergola's roof fades while he is under it (its shadow stays)
    if (this.roof) {
      const A = this.roof.userData.area, p = this.avatar.root.position;
      const under = this.avatar.root.visible && p.x > A.x0 && p.x < A.x1 && p.z > A.z0 && p.z < A.z1 && this.pitch > 0.33;
      this.roofA += ((under ? 0 : 1) - this.roofA) * (1 - Math.exp(-dt * 6));
      const see = this.roofA < 0.985;
      this.roof.visible = this.roofA > 0.015;
      for (const m of this.roofMats) {
        if (m.transparent !== see) { m.transparent = see; m.needsUpdate = true; }
        m.opacity = see ? this.roofA : 1;
        m.depthWrite = !see;
      }
    }
    if (this.placeId === 'garden') { this.sun.position.set(cx + GARDEN_SUN.x * 14, GARDEN_SUN.y * 14, 3 + GARDEN_SUN.z * 14); this.sun.target.position.set(cx, 0, 3); }
    else { this.sun.position.set(cx - 5, 11, 9); this.sun.target.position.set(cx, 0, 2); }
    this.rim.position.set(cx + 2, 7, -8);
    this.rim.target.position.set(cx, 0.8, 3);
    if (Math.floor(this.t) !== Math.floor(this.t - dt) && Math.floor(this.t) % 30 === 0) this.applyTime();
  }

  // ---- what his body does to the things around him: it shades them, the cushions sink, the leaves he passes stir ----
  private sink = { k: 0, v: 0, at: new THREE.Vector3(), f: 0 };
  private stir = { x: 0, z: 0, vx: 0, vz: 0, px: 0, pz: 0 };
  private stepTouch(dt: number) {
    const L = LIGHT, a = this.avatar, r = a.root, B = L.uBody.value, on = r.visible, v = this.tmpV;
    const at = (n: string) => { const b = a.bones.get(n); return b ? v.setFromMatrixPosition(b.matrixWorld) : v.set(0, -9, 0); };
    const put = (i: number, n: string, R: number, dy = 0) => { const p = at(n); B[i].set(p.x, p.y + dy, p.z, on ? R : 0); };
    put(0, 'ball_l', 0.075, 0.035); put(1, 'ball_r', 0.075, 0.035); put(2, 'pelvis', 0.150); put(3, 'spine_03', 0.155); put(4, 'hand_l', 0.050); put(5, 'hand_r', 0.050); put(6, 'calf_l', 0.065); put(7, 'calf_r', 0.065);
    const P = at('pelvis'), low = P.y < 0.75;
    L.uMan.value.set(P.x, low ? P.y : 0.7, P.z, on ? 1.9 : 0);
    // a sofa's cushions: under his hips, under each thigh, and behind his back; they give with a soft spring
    const S = this.sink, soft = on && this.seatSpot !== null && (this.seatSpot === this.house.spots.couch || this.seatSpot === this.places.garden?.spots.lounge) && this.seated();
    const want = soft ? THREE.MathUtils.clamp((0.66 - P.y) / 0.11, 0, 1) : 0, n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n;
    for (let i = 0; i < n; i++) { S.v += ((want - S.k) * 90 - S.v * 11) * h; S.k += S.v * h; }
    if (soft) { S.at.copy(P); S.f = r.rotation.y; }
    const k = Math.max(0, S.k), fx = Math.sin(S.f), fz = Math.cos(S.f), Q = L.uPress.value, D = L.uPressD.value, top = this.seatSpot?.y ?? 0.49;
    Q[0].set(S.at.x, top, S.at.z, 0.19); D[0].set(0, -0.046 * k, 0);
    for (const [i, s] of [[1, 1], [2, -1]] as const) { Q[i].set(S.at.x + fx * 0.20 + fz * 0.11 * s, top, S.at.z + fz * 0.20 - fx * 0.11 * s, 0.12); D[i].set(0, -0.024 * k, 0); }
    Q[3].set(S.at.x - fx * 0.13, 0.78, S.at.z - fz * 0.13, 0.22); D[3].set(-fx * 0.045 * k, 0, -fz * 0.045 * k);
    // the air he moves: leaves beside him swing along, then back
    const T = this.stir, jump = Math.hypot(r.position.x - T.px, r.position.z - T.pz) > 0.4, mx = dt > 0 && !jump && on ? (r.position.x - T.px) / dt : 0, mz = dt > 0 && !jump && on ? (r.position.z - T.pz) / dt : 0;
    T.px = r.position.x; T.pz = r.position.z;
    for (let i = 0; i < n; i++) { T.vx += ((mx * 0.055 - T.x) * 55 - T.vx * 4.5) * h; T.vz += ((mz * 0.055 - T.z) * 55 - T.vz * 4.5) * h; T.x += T.vx * h; T.z += T.vz * h; }
    L.uStir.value.set(r.position.x, r.position.z, T.x, T.z);
  }
  private tmpV = new THREE.Vector3();
  // chairs rolling, getting in and out of bed, the quilt, hands resting while lying
  private stepFurniture(dt: number) {
    const r = this.avatar.root, a = this.avatar;
    const sm = (x: number) => x * x * (3 - 2 * x);
    this.seatMoves = this.seatMoves.filter((m) => {
      m.t += dt;
      const x = Math.min(1, m.t / m.dur), e = sm(x);
      m.o.position.x = m.fx + (m.tx - m.fx) * e;
      m.o.position.z = m.fz + (m.tz - m.fz) * e;
      m.o.rotation.y = m.o.userData.ry0 + Math.sin(Math.PI * x) * m.spin; // an office chair swivels a little as it rolls
      return x < 1;
    });
    // a chair left pulled out goes back once he has walked away from it
    if (this.placeId === 'home') for (const sp of Object.values(this.house.spots)) {
      const o = sp.seat;
      if (!o || !o.userData.out || sp === this.seatSpot || this.goal?.spot === sp || this.seatMoves.some((m) => m.o === o)) continue;
      const h = o.userData.home as THREE.Vector3;
      if (Math.hypot(r.position.x - h.x, r.position.z - h.z) > 0.85) this.moveSeat(sp, false, 0.7);
    }
    if (this.bedMove) {
      const b = this.bedMove;
      b.t += dt;
      const x = Math.min(1, b.t / b.dur), e = b.dir > 0 ? x : 1 - x;
      const { root, q, w } = this.bedPose(e);
      r.position.copy(root);
      r.quaternion.copy(q);
      this.avatar.mix('Sitting_Idle_Loop', 'Lie_Back', w);
      this.settle = null;
      if (x >= 1) { this.bedMove = null; b.then(); }
    }
    this.quilt.update(dt);
    // asleep: little z's float up, and the lamps go out
    const asleep = this.activity === 'sleep' && a.lying;
    if (asleep && Math.random() < dt * 0.55) {
      const hp = new THREE.Vector3(); a.bones.get('Head')?.getWorldPosition(hp);
      const m = new THREE.Sprite(this.zMat.clone());
      m.position.copy(hp).add(new THREE.Vector3(0.05, 0.18, 0.05));
      m.scale.setScalar(0.07);
      this.scene.add(m);
      this.puffs.push({ m, born: this.t, life: 3.2, v: new THREE.Vector3(0.03, 0.16, 0.02), z: true });
    }
    if (asleep !== this.wasAsleep) { this.wasAsleep = asleep; this.applyTime(); }
    // lamps fade to their target; the halo and the light pool show how much each lamp is on
    const lk = 1 - Math.exp(-dt * 8);
    for (const l of this.house.lamps) if (l.userData.target !== undefined) l.intensity += (l.userData.target - l.intensity) * lk;
    for (const gl of this.house.glows) {
      const on = THREE.MathUtils.clamp(gl.light.intensity / gl.max, 0, 1);
      (gl.halo.material as THREE.SpriteMaterial).opacity = on * 0.42 * (gl.k ?? 1);
      gl.halo.visible = on > 0.01;
    }
    this.mixLight();
    // the TV throws its cool, flickering light into the room (every baked and lit surface near it takes it)
    const tvOn = this.placeId === 'home' && this.activity === 'tv';
    this.tvMix += ((tvOn ? 1 : 0) - this.tvMix) * (1 - Math.exp(-dt * 3));
    const flick = (0.8 + 0.16 * Math.sin(this.t * 4.4) + 0.09 * Math.sin(this.t * 8.2 + 1.3) + 0.05 * Math.sin(this.t * 21)) * this.tvMix * (0.25 + 0.75 * this.night);
    LIGHT.uTv.value.setRGB(1.0 * flick, 1.45 * flick, 2.3 * flick);
    // cooking: shake the pan, glow, brown the patty, steam; done after ~10 s
    const st = this.house.stove;
    const cooking = this.activity === 'cook' && this.armMode === 'cook' && this.cookT >= 0;
    const bm = st.burner.material as THREE.MeshStandardMaterial;
    bm.emissiveIntensity += ((cooking ? 1.8 : 0) - bm.emissiveIntensity) * (1 - Math.exp(-dt * 2));
    if (cooking) {
      this.cookT += dt;
      const t = this.cookT, toss = Math.max(0, Math.sin(t * 2.2)) ** 6;
      st.pan.position.z = 0.12 + Math.sin(t * 7) * 0.012 + toss * 0.03;
      st.pan.rotation.x = -toss * 0.12;
      st.food.position.y = 0.018 + toss * 0.04;
      (st.food.material as THREE.MeshStandardMaterial).color.set('#c8735e').lerp(new THREE.Color('#6b3a20'), Math.min(1, t / 9));
      if (Math.random() < dt * 5) {
        const p = new THREE.Vector3(); st.food.getWorldPosition(p);
        const m = new THREE.Sprite(this.puffMat.clone());
        m.position.copy(p).add(new THREE.Vector3((Math.random() - 0.5) * 0.08, 0.03, (Math.random() - 0.5) * 0.08));
        m.scale.setScalar(0.05);
        this.scene.add(m);
        this.puffs.push({ m, born: this.t, life: 2.4, v: new THREE.Vector3((Math.random() - 0.5) * 0.05, 0.22, (Math.random() - 0.5) * 0.05) });
      }
      if (t > 10) {
        // done: the food goes onto the plate and he sits down to eat it
        this.cookT = -1; st.food.visible = false; st.pan.position.z = 0.12; st.pan.rotation.x = 0;
        this.armMode = 'none';
        this.activity = 'idle';
        this.after(0.4, () => { if (this.activity === 'idle') this.doAt('eat', 'eat'); });
      }
    } else if (this.activity !== 'cook' && st.food.visible) { st.food.visible = false; this.cookT = -1; }
    // the door between the apartment and the garage opens as he comes near and closes behind him
    if (this.placeId === 'home') {
      const dz = this.house.spots.doorA.z, near = Math.hypot(r.position.x - AW - 0.1, r.position.z - dz) < 1.9 && r.visible;
      this.doorA += ((near ? 1 : 0) - this.doorA) * (1 - Math.exp(-dt * (near ? 6 : 2.5)));
      this.house.door.rotation.y = -1.45 * this.doorA * (1 + 0.04 * Math.sin(this.doorA * Math.PI)); // a little overshoot as it swings
      const smoking = this.activity === 'smoke' && Math.hypot(r.position.x - this.house.spots.smoke.x, r.position.z - this.house.spots.smoke.z) < 0.6;
      const rt = smoking ? 0.42 : 0;
      if (Math.abs(rt - this.roll) > 0.001) { this.roll += (rt - this.roll) * (1 - Math.exp(-dt * 1.2)); this.house.setRoll(this.roll); }
    }
    // in bed: the head sinks into the pillow, the right hand rests on his belly and the left on the sheet
    const k = 1 - Math.exp(-dt * 3);
    const lying = a.lying && this.activity === 'sleep';
    // shoes are only ever off for bed
    if (!a.shoesWorn && this.activity !== 'sleep') a.putOnShoes();
    this.stepDent(dt, lying);
    a.pillow += ((lying ? 0.62 : 0) - a.pillow) * k;
    a.asleep += ((lying ? 1 : 0) - a.asleep) * (1 - Math.exp(-dt * (lying ? 0.6 : 3)));
    const ease = 1 - Math.exp(-dt * 7); // hands glide between targets (keyboard to mouse, belly to sheet), never jump
    for (const side of ['l', 'r'] as const) {
      const A = a.arms[side];
      A.surf = null;
      if (lying) {
        const p = a.bones.get('pelvis');
        if (p) {
          const P = p.getWorldPosition(new THREE.Vector3());
          if (side === 'r') { this.want.set(P.x - 0.07, P.y + 0.15, P.z - 0.1); A.pole.set(-1, -0.6, 0.2); A.lay = -0.12; }
          else { this.want.set(P.x + 0.3, this.house.bed.top + 0.035, P.z); A.pole.set(1, 0.15, -0.4); A.lay = 0; }
          A.at.lerp(this.want, A.w < 0.05 ? 1 : ease);
          A.keep = 'arm'; A.handQ = null;
          A.surf = side === 'l' ? this.house.bed.top : null; // the left hand lies on the sheet: fingers out, not into it
        }
      }
      let want = lying ? 1 : 0;
      const mode = this.activity === 'type' || this.activity === 'eat' || this.activity === 'cook' ? this.armMode : 'none';
      if (!lying && mode === 'type') {
        // typing: wrists at the front of the keyboard, quick light taps; now and then the right hand takes the mouse
        const K = this.house.spots.keys, M = this.house.spots.mouse, t = this.t;
        const sgn = side === 'r' ? 1 : -1, mouse = side === 'r' && Math.sin(t * 0.45) > 0.55;
        const tap = (ph: number) => 0.011 * Math.pow(Math.max(0, Math.sin(t * 15 + ph)), 3);
        if (mouse) this.want.set(M.x, M.y! + 0.03, M.z + 0.085);
        else this.want.set(K.x + sgn * (0.1 + 0.02 * Math.sin(t * 0.8 + sgn)), K.y! + 0.03 + tap(sgn * 1.3), K.z + 0.1);
        A.at.lerp(this.want, A.w < 0.05 ? 1 : ease);
        A.pole.set(sgn * 0.7, -1, 0.5); A.lay = -0.18; A.keep = 'arm'; A.handQ = null;
        want = 1;
      } else if (!lying && mode === 'cook') {
        // right hand on the pan's handle (it follows the pan as he shakes it), left hand on the edge of the range
        const st = this.house.stove;
        if (side === 'r') { st.handle.getWorldPosition(A.at); A.pole.set(0.8, -1, 0.4); A.lay = null; }
        else { A.at.set(st.pan.parent!.position.x - 0.3, 0.93, st.pan.parent!.position.z + 0.3); A.pole.set(-0.8, -1, 0.3); A.lay = -0.05; }
        A.keep = 'arm'; A.handQ = null;
        want = 1;
      } else if (!lying && mode === 'eat') {
        // eating at the table: the left forearm rests on the table, the right holds the burger between bites
        const Pl = this.house.spots.plate, sgn = side === 'r' ? 1 : -1;
        this.want.set(Pl.x + sgn * 0.17, Pl.y! + 0.02 + (side === 'r' ? 0.05 : 0), Pl.z + 0.36);
        A.at.lerp(this.want, A.w < 0.05 ? 1 : ease);
        A.pole.set(sgn * 0.7, -1, 0.5); A.lay = side === 'r' ? null : -0.05; A.keep = 'arm'; A.handQ = null;
        want = side === 'r' ? 1 - a.reach : 1;
      }
      A.w += (want - A.w) * k;
    }
    // bites: up to the mouth every few seconds; the burger gets smaller, and when it is gone he is done
    if (this.activity === 'eat' && this.armMode === 'eat' && this.prop) {
      this.biteT += dt;
      const cyc = 5.2, t = this.biteT;
      const smf = (x0: number, x1: number, x: number) => { const v = THREE.MathUtils.clamp((x - x0) / (x1 - x0), 0, 1); return v * v * (3 - 2 * v); };
      a.reach = t < 0 ? 0 : smf(0, 0.9, t) * (1 - smf(1.9, 2.8, t));
      a.sip = 0;
      if (t > 1.3 && this.prop.userData.bit !== this.bites) { this.prop.userData.bit = this.bites; this.prop.scale.multiplyScalar(0.84); }
      if (t >= cyc) { this.biteT = 0; this.bites++; }
      if (this.bites >= 4) { this.setProp(null); this.armMode = 'none'; this.after(2.5, () => { if (this.activity === 'eat') this.stand(); }); }
    }
  }
  // ---- where he looks: at what he is doing ----
  private gz = { tv: new THREE.Vector3(5.4, 1.5, 0.1), mon: new THREE.Vector3(7.9, 1.05, 0.3), pt: new THREE.Vector3() };
  private gazeTarget(): THREE.Vector3 | null {
    const G = this.gz, act = this.activity;
    if (!this.avatar.root.visible || this.bedMove || this.avatar.lying) return null;
    const r = this.avatar.root.position;
    // on his way he looks where he is going: round the corner before his body turns
    if (this.turn) return G.pt.set(r.x + Math.sin(this.turn.y1) * 2, 1.45, r.z + Math.cos(this.turn.y1) * 2);
    if (act === 'walk' && this.path.length) {
      let left = 1.5, x = r.x, z = r.z;
      for (const q of this.path) { const l = Math.hypot(q.x - x, q.y - z), k = Math.min(1, left / Math.max(1e-4, l)); x += (q.x - x) * k; z += (q.y - z) * k; left -= l; if (left <= 0) break; }
      const d = Math.hypot(x - r.x, z - r.z);
      return d > 0.5 ? G.pt.set(r.x + ((x - r.x) / d) * 2, 1.42, r.z + ((z - r.z) / d) * 2) : null;
    }
    if (this.talkT > 0) { const c = this.camera.position; if (Math.cos(Math.atan2(c.x - r.x, c.z - r.z) - this.avatar.root.rotation.y) > 0.1) return G.pt.copy(c); }
    // standing or sitting about, he looks up at you now and then
    if ((act === 'idle' || act === 'sit') && Math.sin(this.t * 0.37) + Math.sin(this.t * 0.23 + 2) > 1.05) {
      const c = this.camera.position, d = Math.atan2(c.x - r.x, c.z - r.z) - this.avatar.root.rotation.y;
      if (Math.cos(d) > 0.45 && c.y - 1.6 < 0.55 * Math.hypot(c.x - r.x, c.z - r.z)) return G.pt.copy(c);
    }
    if (this.placeId !== 'home') return null;
    if (act === 'tv') return G.tv;
    if (act === 'type' && this.armMode === 'type') return G.mon;
    if (act === 'cook' && this.armMode === 'cook') return this.house.stove.pan.getWorldPosition(G.pt);
    if (act === 'eat' && this.armMode === 'eat') { const P = this.house.spots.plate; return G.pt.set(P.x, P.y ?? 0.78, P.z); }
    return null;
  }
  private armMode: 'none' | 'type' | 'eat' | 'cook' = 'none';
  private want = new THREE.Vector3();
  private wasAsleep = false;
  private breeze = new THREE.Vector3();
  private talkT = 0;
  /** he says something: his mouth moves for this long, and he looks at you */
  speak(seconds: number) { this.talkT = Math.max(this.talkT, seconds); }
  private night = 0;
  private roof: THREE.Object3D | null = null;
  private roofMats: THREE.Material[] = [];
  private roofA = 1;
  private gardenPart = -1; // where in the garden he is: 0 lawn, 1 under the pergola, 2 the field
  private pitchT: number | null = null; // the tilt the camera is on its way to by itself
  private tvMix = 0;
  private cookT = -1;
  private doorA = 0; // the garage door leaf: 0 closed .. 1 open
  private roll = 0; // the roll-up door
  private bites = 0;
  private biteT = 0;

  // ---- what he does on his own: needs that rise and fall, and the clock ----
  // hunger grows over minutes, fun drains, energy drains while awake; each activity answers one of them,
  // and the time of day decides the big things (sleep at night, breakfast in the morning)
  needs = { hunger: 0.35, fun: 0.6, energy: 0.8 };
  private lastJobs: string[] = [];
  private tickNeeds(dt: number) {
    const n = this.needs, act = this.activity;
    const c = (v: number) => THREE.MathUtils.clamp(v, 0, 1);
    n.hunger = c(n.hunger + dt / 420);
    n.fun = c(n.fun - dt / 300 + (act === 'tv' || act === 'dance' ? dt / 35 : act === 'type' ? dt / 60 : 0));
    n.energy = c(n.energy - (act === 'sleep' ? -dt / 45 : dt / 900) + (act === 'tv' || act === 'sit' ? dt / 240 : 0));
    if (act === 'eat' && this.armMode === 'eat' && this.bites >= 3) n.hunger = c(n.hunger - dt / 3);
    if (act === 'drink') n.hunger = c(n.hunger - dt / 60);
  }
  private autoNext() {
    const hour = this.hourOverride ?? new Date().getHours() + new Date().getMinutes() / 60;
    const n = this.needs;
    const go = (sp: string, act: Activity, stay = 25 + Math.random() * 20) => {
      this.lastJobs = [sp, ...this.lastJobs].slice(0, 3);
      this.doAt(sp, act);
      if (act !== 'cook' && act !== 'sleep' && act !== 'eat') this.after(stay, () => { if (this.activity === act) { this.stand(); this.idleSince = this.t; } });
    };
    if (hour >= 23 || hour < 6 || n.energy < 0.12) { go('sleep', 'sleep'); return; }
    // weigh the options by need, a little noise, and less of what he just did
    const opts: [string, Activity, number][] = [
      ['kitchen', 'cook', n.hunger * 1.6 + (hour >= 6.5 && hour < 9 ? 0.4 : 0) + (hour >= 18 && hour < 21 ? 0.3 : 0)],
      ['fridge', 'fridge', 0.25 + n.hunger * 0.3],
      ['couch', 'tv', (1 - n.fun) * 1.1 + (1 - n.energy) * 0.6 + (hour >= 19 ? 0.3 : 0)],
      ['desk', 'type', 0.5 + (hour >= 9 && hour < 18 ? 0.4 : 0)],
    ];
    let best = opts[0], bw = -1;
    for (const o of opts) {
      const w = o[2] * (this.lastJobs[0] === o[0] ? 0.2 : this.lastJobs.includes(o[0]) ? 0.6 : 1) * (0.75 + Math.random() * 0.5);
      if (w > bw) { bw = w; best = o; }
    }
    go(best[0], best[1]);
  }

  // the avatar's head on screen, for speech bubbles and points
  headOnScreen() {
    const h = this.avatar.bones.get('Head');
    const v = new THREE.Vector3();
    if (h && this.avatar.root.visible) h.getWorldPosition(v);
    else v.copy(this.house.car.position).add(new THREE.Vector3(0, 1.3, 0));
    v.y += 0.25;
    v.project(this.camera);
    return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h };
  }

  private disposed = false;
  dispose() {
    if (this.disposed) return;
    this.mark('closed');
    this.disposed = true;
    this.stop();
    this.engine.dispose();
    const mats = new Set<THREE.Material>();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => mats.add(x));
    });
    mats.forEach((m) => {
      for (const v of Object.values(m)) if (v && (v as THREE.Texture).isTexture) (v as THREE.Texture).dispose();
      m.dispose();
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
    // hand the graphics memory back to the phone right away instead of waiting for garbage collection
    this.renderer.forceContextLoss();
  }
}
