// The 3D world engine: renderer, lighting, the home diorama, the avatar, walking, activities, the car.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { N8AOPass } from 'n8ao';
import { Kit, loadKit } from './kit';
import { House, buildHouse, D, TW, AW, GX, Spot, WALL } from './house';
import { Human, HumanLook, Sources, loadPeople } from './human';
import { EngineSound } from './engine';
import { Place, buildWork, buildBar } from './places';
import { CanvasTex, IOS } from './core';
import { blob } from './tex';

export type Activity = 'idle' | 'walk' | 'sit' | 'type' | 'sleep' | 'drive' | 'cook' | 'eat' | 'wardrobe' | 'fridge' | 'tv' | 'dance' | 'smoke' | 'drink' | 'work' | 'kneel' | 'shake';
export type PlaceId = 'home' | 'work' | 'bar';
export type WorldEvent =
  | { type: 'item'; id: string }
  | { type: 'avatar' }
  | { type: 'floor' }
  | { type: 'engine'; state: 'off' | 'cranking' | 'running' }
  | { type: 'error'; message: string }
  | { type: 'lost' }
  | { type: 'restored' };

const cache: { kit?: Promise<Kit>; people?: Promise<Sources> } = {};
// Loads both model files once; a failed download is forgotten so the next try starts fresh.
export function preload(kitUrl: string, peopleUrl: string) {
  cache.kit ||= loadKit(kitUrl).catch((e) => { cache.kit = undefined; throw new Error('kit: ' + (e?.message || e)); });
  cache.people ||= loadPeople(peopleUrl).catch((e) => { cache.people = undefined; throw new Error('people: ' + (e?.message || e)); });
  return Promise.all([cache.kit, cache.people]);
}
// iPhones share a small graphics memory budget with the whole system, so full quality renders at 1.5x there instead of 2x
const FULL_DPR = () => Math.min(IOS ? 1.5 : 2, window.devicePixelRatio || 1);

// ---------- navigation on a 20 cm grid ----------
const CELL = 0.2;
type Rect = { x0: number; x1: number; z0: number; z1: number };
class Nav {
  cols: number;
  rows: number;
  block: Uint8Array;
  constructor(W: number, Dp: number, blocks: Rect[], walls: Rect[] = []) {
    this.cols = Math.ceil((W + 0.2) / CELL);
    this.rows = Math.ceil(Dp / CELL);
    this.block = new Uint8Array(this.cols * this.rows);
    const pad = 0.22;
    const mark = (x0: number, x1: number, z0: number, z1: number) => {
      for (let r = 0; r < this.rows; r++) for (let c = 0; c < this.cols; c++) {
        const x = (c + 0.5) * CELL, z = (r + 0.5) * CELL;
        if (x > x0 - pad && x < x1 + pad && z > z0 - pad && z < z1 + pad) this.block[r * this.cols + c] = 1;
      }
    };
    for (const b of blocks) mark(b.x0, b.x1, b.z0, b.z1);
    for (const b of walls) mark(b.x0, b.x1, b.z0, b.z1);
    // stay off the back wall and the cut edge
    mark(-1, W + 1, -1, 0.05);
    mark(-1, W + 1, Dp - 0.2, Dp + 1);
    mark(-1, 0.1, -1, Dp + 1);
    mark(W - 0.1, W + 1, -1, Dp + 1);
  }
  cell(x: number, z: number) { return [Math.max(0, Math.min(this.cols - 1, Math.floor(x / CELL))), Math.max(0, Math.min(this.rows - 1, Math.floor(z / CELL)))] as const; }
  free(c: number, r: number) { return c >= 0 && r >= 0 && c < this.cols && r < this.rows && !this.block[r * this.cols + c]; }
  nearestFree(x: number, z: number) {
    const [c0, r0] = this.cell(x, z);
    if (this.free(c0, r0)) return [c0, r0] as const;
    for (let rad = 1; rad < 12; rad++) for (let dr = -rad; dr <= rad; dr++) for (let dc = -rad; dc <= rad; dc++) {
      if (Math.max(Math.abs(dr), Math.abs(dc)) !== rad) continue;
      if (this.free(c0 + dc, r0 + dr)) return [c0 + dc, r0 + dr] as const;
    }
    return [c0, r0] as const;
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
    const [sc, sr] = this.nearestFree(ax, az);
    const [ec, er] = this.nearestFree(bx, bz);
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
      while (j > i && !this.line(from.x, from.y, cells[j].x, cells[j].y)) j--;
      out.push(cells[j]);
      from = cells[j];
      i = j + 1;
    }
    return out;
  }
}

// ---------- smoke puffs from the exhaust ----------
type Puff = { m: THREE.Sprite; born: number; life: number; v: THREE.Vector3 };

export class World3D {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.3, 200);
  composer: EffectComposer | null = null;
  ao: N8AOPass | null = null;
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
  private goal: { spot: Spot; act: Activity } | null = null;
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
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.005, THREE.MathUtils.degToRad(14), THREE.MathUtils.degToRad(72));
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
    this.pitch = THREE.MathUtils.degToRad(34);
    this.spanT = all ? this.width + 1.5 : Math.min(4.8, this.width + 0.6);
    this.zoom = all ? 0 : 1;
  }
  private collectWalls(root: THREE.Object3D) {
    for (const f of this.fade) f.mats.forEach((m, i) => { const o = (f.mesh.userData.origMats as THREE.Material[])[i]; if (o) (f.mesh.material as THREE.Material[])[i] = o; });
    this.fade = [];
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || typeof m.userData.wallX !== 'number') return;
      const orig = (Array.isArray(m.material) ? m.material : [m.material]) as THREE.Material[];
      m.userData.origMats = orig;
      // private copies so one wall can fade without touching the others that share its paint
      const mats = orig.map((x) => x.clone());
      m.material = mats;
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
  private shadowBlob: THREE.Mesh;
  private headlights: THREE.SpotLight[] = [];
  private carBase = new THREE.Vector3();
  private prop: THREE.Object3D | null = null;
  private drinkT = 0;
  private blanket: THREE.Mesh | null = null;
  private bg = new THREE.Color('#ede7ff');
  hourOverride: number | null = null;
  placeId: PlaceId = 'home';
  present = true; // is the avatar in this place right now
  private places: Partial<Record<PlaceId, { root: THREE.Object3D; spots: Record<string, Spot>; width: number; nav: Nav; screens: CanvasTex[]; night: boolean }>> = {};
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
  smoke() { if (this.seated()) { this.after(this.stand(), () => this.smoke()); return; } this.leaveActivity(); this.path = []; this.goal = null; this.activity = 'smoke'; this.avatar.play('Idle_Talking_Loop', 0.3); this.setProp('cig'); this.after(24, () => { if (this.activity === 'smoke') this.stand(); }); }
  dance() { if (this.seated()) { this.after(this.stand(), () => this.dance()); return; } this.leaveActivity(); this.path = []; this.goal = null; this.activity = 'dance'; this.avatar.play('Dance_Loop', 0.3); this.after(12, () => { if (this.activity === 'dance') this.stand(); }); }
  private seated() { return this.activity === 'sit' || this.activity === 'tv' || this.activity === 'eat' || this.activity === 'type'; }
  /** stand up; from a seat this plays the getting-up motion and steps out of the chair. Returns how long it takes. */
  stand() {
    const wasSeated = this.seated();
    this.leaveActivity();
    this.activity = 'idle';
    if (!wasSeated) { this.avatar.play('Idle_Calm', 0.35); return 0; }
    const ex = this.avatar.play('Sitting_Exit', 0.3, true);
    const dur = ex ? Math.max(0.5, ex.getClip().duration - 0.2) : 0.8;
    const r = this.avatar.root, f = r.rotation.y;
    this.settleTo(r.position.x + Math.sin(f) * 0.22, r.position.z + Math.cos(f) * 0.22, f, dur);
    this.busyUntil = this.t + dur;
    this.after(dur, () => { if (this.activity === 'idle') this.avatar.play('Idle_Calm', 0.4); });
    return dur;
  }
  // a short eased move of the avatar into place (no more snapping into seats or spinning on the spot)
  private settle: { fx: number; fz: number; fr: number; tx: number; tz: number; tr: number; t: number; dur: number } | null = null;
  private busyUntil = 0;
  private walkV = 0;
  private settleTo(x: number, z: number, rot: number, dur: number) {
    const r = this.avatar.root;
    this.settle = { fx: r.position.x, fz: r.position.z, fr: r.rotation.y, tx: x, tz: z, tr: rot, t: 0, dur };
  }
  private lowQ = false;
  setLow(low: boolean) {
    if (low === this.lowQ || !this.composer) return;
    this.lowQ = low;
    const c = this.composer;
    c.passes.slice().forEach((p) => c.removePass(p));
    if (!low && this.ao) c.addPass(this.ao);
    else c.addPass(new RenderPass(this.scene, this.camera));
    c.addPass(new OutputPass());
    this.renderer.setPixelRatio(low ? 1.25 : FULL_DPR());
    this.resize(this.w, this.h);
  }
  fps = 60;
  private frames = 0;
  private fpsT = 0;
  setUnlocked(ids: Set<string>) { this.house.setUnlocked(ids); }
  private timers: { at: number; fn: () => void }[] = [];
  // run fn after `sec` of world time (so it follows the game clock, pauses with it)
  private after(sec: number, fn: () => void) { this.timers.push({ at: this.t + sec, fn }); }

  constructor(public canvas: HTMLCanvasElement, private kit: Kit, private people: Sources, look: HumanLook, opts: { dark?: boolean; low?: boolean; safe?: boolean; lite?: boolean } = {}) {
    // lite (the iPhone default): no post-processing and no generated environment lighting, the two heaviest GPU jobs
    const direct = !!opts.safe || !!opts.lite;
    try {
      // with post-processing the canvas only shows the finished picture, so it needs no multisample buffer of its own (saves phone memory)
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: direct, powerPreference: 'high-performance' });
    } catch (e) {
      // iOS can hand out a graphics context that is already dead after its GPU process crashed; only a restart clears it
      let dead = true;
      try { const g = canvas.getContext('webgl2'); dead = !g || g.isContextLost(); } catch { /* treat as dead */ }
      throw new Error((dead ? 'gpu-stuck ' : '') + 'webgl: ' + ((e as Error)?.message || e));
    }
    canvas.addEventListener('webglcontextlost', (ev) => { ev.preventDefault(); this.stop(); if (!this.disposed) this.onEvent?.({ type: 'lost' }); });
    canvas.addEventListener('webglcontextrestored', () => { if (this.disposed) return; this.onEvent?.({ type: 'restored' }); this.start(); });
    this.mark('gl');
    this.lowQ = !!opts.low || direct;
    this.renderer.setPixelRatio(opts.safe ? 1 : opts.low ? 1.25 : FULL_DPR());
    this.renderer.shadowMap.enabled = !opts.safe;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    if (!direct) {
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      this.scene.environmentIntensity = 0.35;
      pm.dispose();
    }
    this.bg.set(opts.dark ? '#120d33' : '#ede7ff');
    this.scene.background = this.bg;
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

    this.house = buildHouse(kit);
    this.house.paintCar('#15161b');
    this.scene.add(this.house.root);
    this.collectWalls(this.house.root);
    const dz = this.house.spots.doorA.z;
    this.nav = new Nav(TW, D, this.house.blocks, [{ x0: AW, x1: GX, z0: -1, z1: dz - 0.42 }, { x0: AW, x1: GX, z0: dz + 0.42, z1: D + 1 }]);
    this.places.home = { root: this.house.root, spots: this.house.spots, width: TW, nav: this.nav, screens: [this.house.tv, this.house.monitor, this.house.wallscreen], night: false };
    this.house.root.traverse((o) => { if (o.name === 'fish') this.fish.push(o); });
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
    this.avatar.root.position.set(4.3, 0, 3.4);
    this.scene.add(this.avatar.root);
    this.shadowBlob = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, opacity: 0.6 }));
    this.shadowBlob.rotation.x = -Math.PI / 2;
    this.scene.add(this.shadowBlob);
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

    // safe mode skips post-processing and draws straight to the screen
    if (!direct) {
      const c = new EffectComposer(this.renderer);
      if (!opts.low) {
        this.ao = new N8AOPass(this.scene, this.camera, 2, 2);
        Object.assign(this.ao.configuration, { aoRadius: 0.5, distanceFalloff: 0.5, intensity: 2.6, halfRes: true, aoSamples: 12, denoiseSamples: 6, gammaCorrection: false });
        c.addPass(this.ao);
      } else c.addPass(new RenderPass(this.scene, this.camera));
      c.addPass(new OutputPass());
      this.composer = c;
    }
    this.engine.onState = (s) => this.onEvent?.({ type: 'engine', state: s });
    this.applyTime();
    this.mark('built');
  }
  // remembers how far the world got, so a crash of the phone's graphics can be traced next time
  private born = performance.now();
  mark(stage: string) { try { localStorage.setItem('world.stage', `${stage}@${((performance.now() - this.born) / 1000).toFixed(1)}s`); } catch { /* ignore */ } }
  private ran = 0;

  static async create(canvas: HTMLCanvasElement, look: HumanLook, urls: { kit: string; people: string }, opts: { dark?: boolean; low?: boolean; safe?: boolean; lite?: boolean } = {}) {
    const [kit, people] = await preload(urls.kit, urls.people);
    try {
      return new World3D(canvas, kit, people, look, opts);
    } catch (e) {
      throw new Error('scene: ' + ((e as Error)?.message || e));
    }
  }

  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.composer?.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setLook(look: HumanLook) {
    const act = this.avatar.current?.getClip().name;
    this.avatar.setLook(look);
    if (act) this.avatar.play(act, 0);
  }

  setDark(dark: boolean) {
    this.bg.set(dark ? '#120d33' : '#ede7ff');
  }

  // lighting follows the real clock
  private applyTime() {
    const d = new Date();
    const hour = this.hourOverride ?? d.getHours() + d.getMinutes() / 60;
    let night = hour < 6 || hour >= 20 ? 1 : hour >= 18 ? (hour - 18) / 2 : hour < 7 ? 1 - (hour - 6) : 0;
    if (this.placeId === 'bar') night = 1;
    if (this.placeId === 'work') night = 0;
    const dusk = hour >= 17 && hour < 20 ? 1 - Math.abs(hour - 18.5) / 1.5 : 0;
    this.sun.intensity = 2.6 * (1 - night * 0.75);
    this.sun.color.set(dusk > 0.3 ? '#ffd2a8' : '#fff1dc');
    this.hemi.intensity = 0.7 * (1 - night * 0.45);
    this.hemi.color.set(night > 0.5 ? '#c9c4ff' : '#fff6ea');
    this.fill.intensity = 0.5 * (1 - night * 0.6);
    for (const l of this.house.lamps) l.intensity = night * 2.2;
    this.house.setTime(night > 0.5 ? 'night' : dusk > 0.3 ? 'dusk' : 'day');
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

  walkTo(x: number, z: number, then: { spot: Spot; act: Activity } | null = null) {
    // from a chair: get up first, then go
    if (this.seated()) { const d = this.stand(); this.after(d, () => this.walkTo(x, z, then)); return; }
    if (this.t < this.busyUntil) { this.after(this.busyUntil - this.t, () => this.walkTo(x, z, then)); return; }
    this.settle = null;
    this.leaveActivity();
    const p = this.avatar.root.position;
    this.path = this.nav.path(p.x, p.z, x, z);
    this.goal = then;
    this.activity = 'walk';
    const a = this.avatar.play('Walk_Loop', 0.25);
    if (a) a.timeScale = 0.92;
  }

  doAt(spotName: string, act: Activity) {
    const s = this.house.spots[spotName];
    if (!s) return;
    const a = this.approach(s, act);
    this.walkTo(a.x, a.y, { spot: s, act });
  }

  // where to stand before an activity: in front of seats, beside the car, at counters
  private approach(s: Spot, act: Activity) {
    const f = (s.face * Math.PI) / 180;
    const dx = Math.sin(f), dz = Math.cos(f);
    if (act === 'sit' || act === 'type' || act === 'eat' || act === 'tv') return new THREE.Vector2(s.x + dx * 0.55, s.z + dz * 0.55);
    if (act === 'sleep') return new THREE.Vector2(s.x + 1.4, 2.4);
    if (act === 'drive') return new THREE.Vector2(this.house.spots.carDoor.x, this.house.spots.carDoor.z);
    return new THREE.Vector2(s.x, s.z);
  }

  private leaveActivity() {
    const r = this.avatar.root;
    r.rotation.x = 0;
    r.position.y = 0;
    r.visible = true;
    this.avatar.lying = false;
    if (this.blanket) { this.blanket.visible = false; }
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
    this.activity = g.act;
    switch (g.act) {
      case 'sit': case 'tv': case 'eat': case 'type': {
        // sit: back onto the seat, facing out
        const f = face;
        this.settleTo(s.x + Math.sin(f) * 0.18, s.z + Math.cos(f) * 0.18, f, 0.55);
        const enter = this.avatar.play('Sitting_Enter', 0.35, true);
        const next = g.act === 'type' ? 'Sitting_Talking_Loop' : g.act === 'eat' ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop';
        if (g.act === 'eat') this.setProp('burger');
        const dur = enter ? enter.getClip().duration : 0;
        this.after(Math.max(0.1, dur - 0.15), () => { if (this.activity === g.act) this.avatar.play(next, 0.3); });
        break;
      }
      case 'sleep': {
        // the root is at the feet: lie back with the head on the pillow by the headboard
        r.position.set(s.x, 0.63, 2.02);
        r.rotation.set(-Math.PI / 2, 0, 0);
        this.avatar.lying = true;
        this.avatar.play('Idle_Calm', 0.2);
        this.showBlanket(s);
        break;
      }
      case 'drive': {
        this.settleTo(r.position.x, r.position.z, 0, 0.35);
        this.avatar.play('Interact', 0.2, true);
        this.after(0.9, () => { if (this.activity === 'drive') { r.visible = false; this.engine.start(); } });
        break;
      }
      case 'wardrobe': case 'fridge': case 'cook': {
        this.settleTo(r.position.x, r.position.z, face, 0.35);
        this.avatar.play('Interact', 0.3, true);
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

  private showBlanket(s: Spot) {
    if (!this.blanket) {
      const g = new THREE.Group();
      const quilt = new RoundedBoxGeometry(1.86, 0.3, 1.42, 4, 0.13);
      g.add(new THREE.Mesh(quilt, new THREE.MeshStandardMaterial({ color: '#8ec0f0', roughness: 0.95 })));
      const fold = new THREE.Mesh(new RoundedBoxGeometry(1.88, 0.32, 0.24, 4, 0.12), new THREE.MeshStandardMaterial({ color: '#f7f5ef', roughness: 0.9 }));
      fold.position.set(0, 0.015, -0.66);
      g.add(fold);
      g.traverse((o) => { o.castShadow = o.receiveShadow = true; });
      this.blanket = g as unknown as THREE.Mesh;
      this.scene.add(g);
    }
    this.blanket.position.set(s.x, 0.79, 1.42);
    this.blanket.visible = true;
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
    if (kind === 'burger') o = this.kit.get('burger', 0.13);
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
      c.rotation.z = Math.PI / 2;
      g.add(c);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0055, 8, 6), new THREE.MeshStandardMaterial({ color: '#ff6b2b', emissive: '#ff4d00', emissiveIntensity: 2 }));
      tip.position.x = 0.044;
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
    if (kind === 'cig') o.position.set(0, 0.09, 0.04);
    else { o.position.copy(hold.pos); o.quaternion.copy(hold.quat); }
    hand.add(o);
    o.traverse((m) => { m.castShadow = true; });
    this.prop = o;
    o.userData.kind = kind;
    this.avatar.held = kind === 'cig' ? null : o;
    this.avatar.heldTop.set(0, kind === 'can' ? 0.062 : 0.05, 0);
    this.avatar.grip = kind === 'cig' ? 0.45 : 1;
  }

  // ---------- places ----------
  setPlace(id: PlaceId, label = '', present = true) {
    if (!this.places[id]) {
      const p: Place = id === 'work' ? buildWork(this.kit, label) : buildBar(this.kit, label);
      p.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && !(m.material as THREE.Material).transparent) { m.castShadow = true; m.receiveShadow = true; } });
      this.places[id] = { root: p.root, spots: p.spots, width: p.width, nav: new Nav(p.width, p.depth, p.blocks), screens: p.screens, night: p.night };
    }
    const cur = this.places[this.placeId]!;
    const next = this.places[id]!;
    if (cur.root !== next.root) { this.scene.remove(cur.root); this.scene.add(next.root); this.collectWalls(next.root); }
    this.spanS = -1; this.spanT = -1; this.yaw = 0; this.pitch = THREE.MathUtils.degToRad(34);
    if (id !== 'home') this.engine.stop();
    for (const l of this.headlights) l.visible = id === 'home';
    this.placeId = id;
    this.nav = next.nav;
    this.width = next.width;
    this.screens = next.screens;
    this.present = present;
    this.leaveActivity();
    this.path = [];
    this.goal = null;
    const r = this.avatar.root;
    r.visible = present;
    this.shadowBlob.visible = present;
    if (id === 'home') { r.position.set(4.3, 0, 3.4); r.rotation.y = 0; this.activity = 'idle'; this.avatar.play('Idle_Calm', 0); }
    else if (id === 'work') this.startShiftWork(true);
    else this.startBar();
    this.camX = id === 'home' ? r.position.x : next.width / 2;
    this.applyTime();
  }

  // at Sabag: test at the bench, sometimes kneel at the floor jig
  private startShiftWork(bench: boolean) {
    const sp = this.places.work!.spots[bench ? 'bench' : 'kneel'];
    const r = this.avatar.root;
    r.position.set(sp.x, 0, sp.z);
    r.rotation.y = (sp.face * Math.PI) / 180;
    this.activity = bench ? 'work' : 'kneel';
    this.avatar.play(bench ? 'Idle_Talking_Loop' : 'Fixing_Kneeling', 0.4);
    this.nextSwap = this.t + (bench ? 14 : 8);
  }
  private startBar() {
    const sp = this.places.bar!.spots.bar;
    const r = this.avatar.root;
    r.position.set(sp.x, 0, sp.z);
    r.rotation.y = 0;
    this.activity = 'shake';
    this.avatar.play('Idle_Talking_Loop', 0.3);
    this.setProp('shaker');
    this.nextSwap = this.t + 6;
  }

  // ---------- car ----------
  toggleEngine() {
    if (this.engine.state === 'off') this.doAt('car', 'drive');
    else { this.engine.stop(); this.avatar.root.visible = true; this.activity = 'idle'; this.avatar.play('Idle_Calm', 0.2); }
  }
  gas(on: boolean) { this.engine.throttle = on ? 1 : 0; }

  // ---------- per-frame ----------
  start() {
    cancelAnimationFrame(this.raf);
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      try {
        this.step(dt);
        if (this.composer) this.composer.render(dt); else this.renderer.render(this.scene, this.camera);
      } catch (e) {
        // never die silently: stop and tell the screen what broke
        this.onEvent?.({ type: 'error', message: 'frame: ' + ((e as Error)?.message || e) });
        return;
      }
      this.frames++;
      if (this.ran < 2) { this.ran++; this.mark(this.ran === 1 ? 'frame1' : 'frame2'); }
      else if (this.ran === 2 && performance.now() - this.born > 6000) { this.ran = 3; this.mark('running'); }
      this.fpsT += dt;
      if (this.fpsT > 2) { this.fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0; if (this.fps < 34 && !this.lowQ) this.setLow(true); }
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
    if (this.activity === 'walk') {
      const tgt = this.path[0];
      if (!tgt) this.arrive();
      else {
        const dx = tgt.x - r.position.x, dz = tgt.y - r.position.z, dist = Math.hypot(dx, dz);
        if (dist < 0.05) this.path.shift();
        else {
          const want = Math.atan2(dx, dz);
          let d = want - r.rotation.y;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          r.rotation.y += d * (1 - Math.exp(-dt * 9));
          // speed: slow while turning sharply, ease in at the start and out at the end
          const last = this.path.length === 1;
          const vMax = 1.2 * (Math.abs(d) > 1.1 ? 0.15 : Math.abs(d) > 0.6 ? 0.55 : 1) * (last ? Math.max(0.35, Math.min(1, dist / 0.5)) : 1);
          this.walkV += (vMax - this.walkV) * (1 - Math.exp(-dt * 5));
          const k = Math.min(1, (this.walkV * dt) / dist);
          r.position.x += dx * k;
          r.position.z += dz * k;
          const wa = this.avatar.actions.get('Walk_Loop');
          if (wa) wa.timeScale = 0.92 * Math.max(0.45, this.walkV / 1.2);
        }
      }
    }
    if (this.activity !== 'walk') this.walkV = 0;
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
    if (this.autopilot && this.placeId === 'home' && this.present && this.activity === 'idle' && this.t - this.idleSince > 9 && this.engine.state === 'off') {
      const hour = this.hourOverride ?? new Date().getHours();
      if (hour < 6) this.doAt('sleep', 'sleep');
      else {
        const opts: [string, Activity][] = [['couch', 'tv'], ['desk', 'type'], ['desk', 'type'], ['eat', 'eat'], ['fridge', 'fridge'], ['kitchen', 'cook']];
        const [sp, act] = opts[Math.floor(Math.random() * opts.length)];
        this.doAt(sp, act);
        this.after(25 + Math.random() * 20, () => { if (this.activity === act) { this.stand(); this.idleSince = this.t; } });
      }
      this.idleSince = this.t;
    }
    if (this.present && this.t > this.nextSwap) {
      if (this.placeId === 'work' && (this.activity === 'work' || this.activity === 'kneel')) this.startShiftWork(this.activity !== 'work');
      else if (this.placeId === 'bar' && this.activity === 'shake') {
        this.avatar.play('Interact', 0.3, true);
        this.after(1.4, () => { if (this.activity === 'shake') this.avatar.play('Idle_Talking_Loop', 0.4); });
        this.nextSwap = this.t + 5 + Math.random() * 4;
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
    this.avatar.update(dt);
    this.shadowBlob.position.set(r.position.x, 0.012, r.position.z);
    this.shadowBlob.visible = r.visible && this.activity !== 'sleep';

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
      p.m.scale.setScalar(p.life > 2 ? 0.05 + a * 0.35 : 0.18 + a * 0.8);
      (p.m.material as THREE.SpriteMaterial).opacity = (1 - a) * (this.engine.popping ? 0.9 : 0.55);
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
    const full = W + 1.5, close = Math.min(4.8, W + 0.6);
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
    // walls standing between the camera and the avatar turn see-through
    const cam = this.camera.position;
    for (const f of this.fade) {
      const across = (cam.x - f.x) * (cx - f.x) < 0;
      let hide = false;
      if (across) {
        const yAt = ((f.x - cx) / (cam.x - cx)) * cam.y; // height of the line from the avatar's feet to the camera, where it crosses the wall
        hide = yAt < WALL + 0.25;
      }
      const a = hide ? 0.14 : 1;
      f.a += (a - f.a) * k(10);
      const see = f.a < 0.985;
      for (const m of f.mats) {
        if (m.transparent !== see) { m.transparent = see; m.needsUpdate = true; }
        m.opacity = see ? f.a : 1;
        m.depthWrite = !see;
      }
      f.mesh.castShadow = !see;
    }
    this.sun.position.set(cx - 5, 11, 9);
    this.sun.target.position.set(cx, 0, 2);
    this.rim.position.set(cx + 2, 7, -8);
    this.rim.target.position.set(cx, 0.8, 3);
    if (Math.floor(this.t) !== Math.floor(this.t - dt) && Math.floor(this.t) % 30 === 0) this.applyTime();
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
    this.composer?.dispose();
    this.renderer.dispose();
    // hand the graphics memory back to the phone right away instead of waiting for garbage collection
    this.renderer.forceContextLoss();
  }
}
