// The apartment and the garage. Everything that stands still comes from the baked model (baked.ts); this file puts
// it together with what the game needs: where he stands and sits (spots), what paths go around (blocks), what can
// be tapped, the screens, the lamps, the things that move (chair, stool, door, pan, roll-up door) and the things
// his real progress unlocks. 1 unit = 1 metre; the back wall is z = 0, the open side faces +z.
import * as THREE from 'three';
import { AW, GX, TW, D, House, Spot, Stove, BedInfo, Glow, at } from './house';
import { rbox, box, cyl, mat, panel, CanvasTex, texMat, FONT } from './core';
import { BakedPlace, lit, LIGHT } from './baked';
import { pillowGeometry } from './bed';

const DOOR_Z = [2.35, 3.3] as const;

// a soft round glow, for the halo around a lit shade (added light, no depth)
let halo: THREE.Texture | null = null;
function haloTexture() {
  if (halo) return halo;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,222,170,0.95)'); r.addColorStop(0.18, 'rgba(255,205,140,0.45)'); r.addColorStop(0.5, 'rgba(255,180,110,0.12)'); r.addColorStop(1, 'rgba(255,170,100,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  }
  halo = new THREE.CanvasTexture(c);
  halo.colorSpace = THREE.SRGBColorSpace;
  return halo;
}

// the pan on the front-left ring: cast iron with a wooden grip pointing at the cook; its food; the ring's glow
function buildPan() {
  const pan = new THREE.Group();
  const iron = mat('#26262b', { rough: 0.42, metal: 0.35 });
  const prof = [[0.001, 0.004], [0.105, 0.004], [0.114, 0.008], [0.128, 0.044], [0.131, 0.046], [0.134, 0.044], [0.12, 0.004], [0.108, 0], [0.001, 0]].map(([x, y]) => new THREE.Vector2(x, y));
  pan.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 44), mat('#26262b', { rough: 0.42, metal: 0.35, side: THREE.DoubleSide })));
  const handle = new THREE.Group();
  handle.add(rbox(0.018, 0.009, 0.07, iron, 0.004, { y: -0.006, z: 0.03 }));
  handle.add(rbox(0.027, 0.02, 0.14, mat('#6d4630', { rough: 0.5 }), 0.009, { y: -0.011, z: 0.13 }));
  handle.position.set(0, 0.044, 0.125); handle.rotation.set(0.18, 0.5, 0); handle.rotation.order = 'YXZ';
  pan.add(handle);
  const grip = new THREE.Object3D(); grip.position.set(0, 0, 0.17); handle.add(grip);
  const food = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.07, 0], [0.08, 0.008], [0.079, 0.018], [0.066, 0.026], [0.001, 0.029]].map(([x, y]) => new THREE.Vector2(x, y)), 26), new THREE.MeshStandardMaterial({ color: '#7a3f22', roughness: 0.7 }));
  food.position.y = 0.008; food.visible = false; pan.add(food);
  return { pan, food, handle: grip };
}

export function buildApartment(B: BakedPlace): House {
  const root = new THREE.Group();
  const spots: Record<string, Spot> = {};
  const blocks: House['blocks'] = [];
  const lamps: THREE.PointLight[] = [];
  const glows: Glow[] = [];

  // the car stands on its own, so that it can shake with the engine
  const CAR = { x: GX + 3.65, z: 3.0 }, car = new THREE.Group();
  car.position.set(CAR.x, 0, CAR.z);
  root.add(car);
  // ---------- the baked shell and furniture ----------
  // (they sit on layer 1: the camera sees them, taps and contact rays use the simple boxes below instead)
  const hideable: Record<string, THREE.Object3D[]> = {};
  for (const [name, m] of B.meshes) {
    m.layers.set(1);
    m.userData.baked = true;
    const g = name.split('|')[0];
    if (g === 'wallL') m.userData.wallX = -0.11;
    if (g === 'wallM') m.userData.wallX = AW + 0.11;
    if (g === 'wallR') m.userData.wallX = TW + 0.11;
    if (g.startsWith('hide_')) (hideable[g.slice(5)] ??= []).push(m);
    if (g === 'car') { m.userData.m0 ??= m.matrix.clone(); m.matrix.copy(m.userData.m0).premultiply(new THREE.Matrix4().makeTranslation(-CAR.x, 0, -CAR.z)); car.add(m); continue; }
    root.add(m);
  }
  // the floor, and a box around everything that answers a tap
  const probe = new THREE.MeshBasicMaterial();
  const hit = (id: string | null, a: number[], b: number[]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]), probe);
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.visible = false;
    if (id) m.userData.id = id;
    root.add(m);
  };
  hit(null, [-0.3, -0.2, -0.3], [TW + 0.3, 0, D + 0.1]);
  for (const [id, [a, b]] of Object.entries(B.info.ids)) if (id !== 'nightstand') hit(id, a, b);
  // what the windows look out on
  const views: Record<string, THREE.Texture> = { day: B.tex.view_day, dusk: B.tex.view_dusk, night: B.tex.view_night };
  const viewM = new THREE.MeshBasicMaterial({ map: views.day, toneMapped: false });
  for (const [x0, x1, y0, y1] of [[0.98, 2.62, 1.36, 2.46], [8.74, 9.98, 1.14, 2.36], [3.66, 4.44, 0.04, 2.38], [GX + 3.6, GX + 5.3, 1.6, 2.38]]) {
    const w = x1 - x0 + 0.5, h = y1 - y0 + 0.45, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - 0.1, g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (cx + (uv.getX(i) - 0.5) * w) / 19, 1 - (cy + (uv.getY(i) - 0.5) * h + 0.4) / 3.3);
    const p = new THREE.Mesh(g, viewM);
    p.position.set(cx, cy, -0.42); p.layers.set(1);
    root.add(p);
  }

  // ---------- lamps: how far they are lit is kept in these (never drawn as lights: their light is baked) ----------
  const lamp = (x: number, y: number, z: number, size: number, k = 1) => {
    const l = new THREE.PointLight('#ffd49a', 0, 0.01);
    l.visible = false; l.position.set(x, y, z); root.add(l); lamps.push(l);
    const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTexture(), color: '#ffd9a6', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    h.position.set(x, y, z + 0.02); h.scale.setScalar(size); h.visible = false; h.raycast = () => {};
    root.add(h);
    glows.push({ light: l, halo: h, max: 2.2, k });
  };
  lamp(0.40, 0.79, 0.23, 0.95); lamp(3.20, 0.79, 0.23, 0.95); lamp(6.66, 1.50, 0.42, 1.5); lamp(9.81, 0.98, 3.74, 0.6); lamp(7.46, 1.20, 0.27, 0.45, 0.8);

  // ---------- bedroom ----------
  const BX = 1.8, BW = 1.74, TOP = 0.52;
  const crumple = B.tex.crumple;
  const pillows: THREE.Mesh[] = [];
  for (const sx of [-1, 1]) {
    const pm = new THREE.Mesh(pillowGeometry(), new THREE.MeshPhysicalMaterial({ color: sx < 0 ? '#e9e4da' : '#e3dccf', roughness: 0.95, normalMap: crumple, normalScale: new THREE.Vector2(0.55, 0.55), sheen: 0.35, sheenRoughness: 0.8, sheenColor: new THREE.Color('#fff4e2') }));
    pm.position.set(BX + sx * 0.43, TOP + 0.026, 0.42);
    pm.castShadow = pm.receiveShadow = true;
    root.add(pm); pillows.push(pm);
  }
  const bed: BedInfo = { x0: BX - BW / 2, x1: BX + BW / 2, z0: 0.13, z1: 2.33, top: TOP, pillows };
  hit('bed', [bed.x0, 0.1, 0], [bed.x1, 0.62, bed.z1]);
  blocks.push({ x0: 0.88, x1: 2.72, z0: 0, z1: 2.4 });
  spots.sleep = { x: BX + 0.43, y: TOP, z: 0.45, face: 0, pose: 'sleep' };
  for (const x of [0.33, 3.27]) blocks.push({ x0: x - 0.3, x1: x + 0.3, z0: 0, z1: 0.55 });
  blocks.push({ x0: 0, x1: 0.66, z0: 3.55, z1: 4.95 });
  spots.wardrobe = { x: 1.05, z: 4.25, face: -90 };

  // ---------- living room ----------
  blocks.push({ x0: 4.52, x1: 6.28, z0: 0, z1: 0.55 });
  const tv = new CanvasTex(512, 288);
  const screen = (t: CanvasTex, w: number, h: number) => {
    const m = texMat(t, { emissive: true, rough: 0.12 });
    m.color.set('#111114'); m.emissiveIntensity = 1.15; lit(m);
    const p = panel(w, h, m, { cast: false });
    p.receiveShadow = false;
    return p;
  };
  const tvP = screen(tv, 1.46, 0.82); tvP.position.set(5.4, 1.51, 0.0608); tvP.userData.id = 'tv'; root.add(tvP);
  blocks.push({ x0: 4.36, x1: 6.44, z0: 3.78, z1: 4.8 });
  spots.couch = { x: 5.4, y: 0.493, z: 4.25, face: 180, pose: 'sit' };
  blocks.push({ x0: 4.75, x1: 6.05, z0: 1.98, z1: 2.66 }); // the coffee table
  blocks.push({ x0: 3.72, x1: 4.2, z0: 4.42, z1: 4.95 }); // the monstera's basket
  blocks.push({ x0: 6.48, x1: 6.84, z0: 0.24, z1: 0.6 }); // the floor lamp

  // ---------- desk ----------
  blocks.push({ x0: 7.18, x1: 8.62, z0: 0, z1: 0.75 });
  const monitor = new CanvasTex(512, 300);
  const monP = screen(monitor, 0.735, 0.43); monP.position.set(7.9, 0.775 + 0.238 + 0.2275, 0.2135); monP.userData.id = 'desk'; root.add(monP);
  spots.keys = { x: 7.9, y: 0.795, z: 0.6, face: 180 };
  spots.mouse = { x: 8.32, y: 0.8, z: 0.6, face: 180 };
  const take = (n: string) => { const g = B.dyn.get(n); if (!g) throw new Error('home.glb: no ' + n); return g.clone(true); };
  const chair = at(root, take('chair'), 7.9, 0, 0.98, 180);
  chair.userData.id = 'desk';
  spots.desk = { x: 7.9, y: 0.49, z: 0.98, face: 180, pose: 'type', seat: chair, pull: 0.42 };

  // ---------- kitchen and dining ----------
  blocks.push({ x0: 8.7, x1: 11.4, z0: 0, z1: 0.68 });
  spots.kitchen = { x: 10.21, z: 1.0, face: 180, pose: 'cook' };
  const { pan, food, handle } = buildPan();
  const range = new THREE.Group();
  range.position.set(10.39, 0, 0.32);
  pan.position.set(-0.18, 0.915, 0.12);
  const burner = new THREE.Mesh(new THREE.CircleGeometry(0.075, 36), new THREE.MeshStandardMaterial({ color: '#170c0b', emissive: '#ff3b1a', emissiveIntensity: 0, roughness: 0.5 }));
  burner.rotation.x = -Math.PI / 2; burner.position.set(-0.18, 0.9118, 0.12);
  range.add(pan, burner); range.userData.id = 'stove';
  root.add(range);
  const stove: Stove = { pan, food, burner, handle };
  blocks.push({ x0: 10.78, x1: 11.5, z0: 1.2, z1: 1.9 });
  spots.fridge = { x: 10.2, z: 1.55, face: 90 };
  const stool = at(root, take('stool'), 9.6, 0, 4.62, 0);
  stool.userData.id = 'eat';
  blocks.push({ x0: 9.1, x1: 10.1, z0: 3.4, z1: 4.4 });
  hit('eat', [9.15, 0, 3.45], [10.05, 0.8, 4.35]);
  spots.eat = { x: 9.6, y: 0.49, z: 4.62, face: 180, pose: 'sit', seat: stool, pull: 0.36 };
  const plate = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0.006], [0.07, 0.006], [0.118, 0.017], [0.121, 0.0155], [0.075, 0.001], [0.001, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 56), mat('#f6f1e7', { rough: 0.25, side: THREE.DoubleSide }));
  plate.position.set(9.6, 0.7645, 4.02); plate.castShadow = false; root.add(plate);
  spots.plate = { x: 9.6, y: 0.78, z: 4.02, face: 0 };
  blocks.push({ x0: 10.84, x1: 11.5, z0: 4.5, z1: 5.5 }); // the fig's basket

  // ---------- the door to the garage ----------
  const leaf = take('door');
  leaf.position.set(AW - 0.05, 0, DOOR_Z[0] + 0.02);
  leaf.userData.id = 'door';
  root.add(leaf);
  blocks.push({ x0: AW - 0.98, x1: AW - 0.1, z0: DOOR_Z[0], z1: DOOR_Z[0] + 0.05 });
  spots.doorA = { x: AW - 0.55, z: (DOOR_Z[0] + DOOR_Z[1]) / 2, face: 90 };
  spots.doorG = { x: GX + 0.55, z: (DOOR_Z[0] + DOOR_Z[1]) / 2, face: -90 };

  // ---------- garage ----------
  blocks.push({ x0: GX + 1.4, x1: GX + 5.9, z0: 2.0, z1: 4.0 });
  spots.car = { x: GX + 3.4, y: 0.35, z: 2.7, face: 90, pose: 'drive' };
  spots.carDoor = { x: GX + 3.75, z: 1.5, face: 0 };
  // the roll-up door: eleven slats, drawn together
  const slatSrc = B.dyn.get('slat')!;
  const slats = slatSrc.children.map((o) => {
    const s = o as THREE.Mesh, im = new THREE.InstancedMesh(s.geometry, s.material as THREE.Material, 11);
    im.userData.base = s.matrix.clone(); s.updateMatrix(); im.userData.base.copy(s.matrix);
    im.receiveShadow = true; im.castShadow = false; im.frustumCulled = false;
    root.add(im);
    return im;
  });
  const setRoll = (open: number) => {
    const M = new THREE.Matrix4();
    for (const im of slats) {
      for (let i = 0; i < 11; i++) {
        const y = 0.02 + i * 0.205 + open * 1.05;
        M.makeTranslation(TW - 0.02, y < 2.1 ? Math.min(y, 2.08) : -50, 2.8).multiply(im.userData.base);
        im.setMatrixAt(i, M);
      }
      im.instanceMatrix.needsUpdate = true;
    }
  };
  setRoll(0);
  spots.smoke = { x: TW - 0.8, z: 2.8, face: 90 };
  blocks.push({ x0: GX + 0.7, x1: GX + 2.7, z0: 0, z1: 0.8 }, { x0: TW - 1.75, x1: TW, z0: 0, z1: 0.6 }, { x0: GX + 3.0, x1: GX + 3.8, z0: 0.15, z1: 0.95 }, { x0: GX, x1: GX + 0.62, z0: 3.3, z1: 5.3 }, { x0: GX, x1: GX + 0.5, z0: 1.3, z1: 1.8 });

  // ---------- what his real progress unlocks ----------
  const unlock: Record<string, THREE.Object3D> = {};
  const add = (id: string, o: THREE.Object3D, x: number, y: number, z: number, ry = 0) => { o.userData.id = id; o.visible = false; o.position.set(x, y, z); o.rotation.y = ry; unlock[id] = o; root.add(o); return o; };
  add('plant', take('u_plant'), 4.05, 0, 0.46);
  add('piggy', take('u_piggy'), 7.36, 0.775, 0.44, -0.6);
  {
    const m2 = take('u_monitor'), c = new CanvasTex(256, 160);
    c.ctx.fillStyle = '#101a2e'; c.ctx.fillRect(0, 0, 256, 160);
    c.ctx.strokeStyle = '#ffc933'; c.ctx.lineWidth = 4; c.ctx.beginPath();
    for (let x = 0; x < 256; x += 12) c.ctx.lineTo(x, 120 - x * 0.3 + Math.sin(x / 18) * 12);
    c.ctx.stroke(); c.update();
    const p = screen(c, 0.58, 0.36); p.position.set(0, 0.41, 0.0105); m2.add(p);
    add('monitor', m2, 8.43, 0.775, 0.20, -0.42);
  }
  {
    const d = new CanvasTex(512, 380), g = d.ctx;
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 512, 380);
    g.strokeStyle = '#c9a24a'; g.lineWidth = 10; g.strokeRect(22, 22, 468, 336); g.lineWidth = 2; g.strokeRect(36, 36, 440, 308);
    g.fillStyle = '#2b1b6e'; g.font = FONT(54); g.textAlign = 'center'; g.fillText('DIPLOMA', 256, 140);
    g.font = FONT(27, 600); g.fillText('Practical Engineer · Electronics', 256, 200);
    g.fillStyle = '#b5342b'; g.beginPath(); g.arc(256, 288, 32, 0, 7); g.fill();
    d.update();
    const fr = new THREE.Group();
    fr.add(rbox(0.56, 0.44, 0.03, mat('#5e3d28', { rough: 0.45 }), 0.006));
    fr.add(panel(0.51, 0.385, texMat(d, { rough: 0.7 }), { y: 0.22, z: 0.0165 }));
    add('diploma', fr, 3.20, 1.42, 0.02);
  }
  add('sofa', take('u_sofa'), 3.4, 0, 3.0, Math.PI / 2);
  add('tv', take('u_tv'), 4.88, 0.62, 0.30);
  {
    const aq = take('u_aquarium');
    const water = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.38, 0.34), new THREE.MeshPhysicalMaterial({ color: '#8fdcff', transparent: true, opacity: 0.32, roughness: 0.04, emissive: '#2aa7d8', emissiveIntensity: 0.18 }));
    water.position.y = 0.52 + 0.19;
    aq.add(water);
    for (let i = 0; i < 4; i++) {
      const fish = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), mat(['#ff922b', '#ffd43b', '#f06595', '#4dabf7'][i], { rough: 0.3, emissive: '#331100', ei: 0.2 }));
      fish.scale.set(1.7, 1, 0.55);
      fish.position.set(-0.2 + i * 0.13, 0.66 + (i % 2) * 0.12, 0);
      fish.name = 'fish';
      aq.add(fish);
    }
    add('aquarium', aq, 0.24, 0, 2.98, Math.PI / 2);
  }
  const wallscreen = new CanvasTex(512, 288);
  {
    const ws = new THREE.Group();
    ws.add(rbox(1.25, 0.72, 0.035, mat('#19181d', { rough: 0.35 }), 0.008));
    const p = screen(wallscreen, 1.215, 0.685); p.position.set(0, 0.36, 0.0185); ws.add(p);
    add('wallscreen', ws, 7.9, 1.5, 0.03);
  }
  add('trophy', take('u_trophy'), 4.72, 0.62, 0.30);
  {
    const n = new CanvasTex(1024, 256), g = n.ctx;
    g.font = FONT(150); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#19d3a2'; g.shadowBlur = 36; g.fillStyle = '#c8fff0';
    g.fillText('CLOCK IN', 512, 128);
    n.update();
    const ng = new THREE.Group();
    ng.add(panel(1.2, 0.3, new THREE.MeshBasicMaterial({ map: n.tex, transparent: true, toneMapped: false, depthWrite: false }), { y: 0, cast: false }));
    add('neon', ng, 5.4, 2.2, 0.03);
  }
  const setUnlocked = (ids: Set<string>) => {
    for (const [id, o] of Object.entries(unlock)) o.visible = ids.has(id);
    // a picture or a shelf gives up its place on the wall when something he earned hangs there
    for (const [id, os] of Object.entries(hideable)) for (const o of os) o.visible = !ids.has(id);
  };
  const unlockBlocks = () => {
    const out: House['blocks'] = [];
    for (const o of Object.values(unlock)) {
      if (!o.visible) continue;
      const b = new THREE.Box3().setFromObject(o);
      if (b.isEmpty() || b.min.y > 0.3 || b.max.y < 0.15) continue;
      out.push({ x0: b.min.x + 0.05, x1: b.max.x - 0.05, z0: b.min.z + 0.05, z1: b.max.z - 0.05 });
    }
    return out;
  };

  let lastMode = '';
  const setTime = (mode: 'day' | 'dusk' | 'night') => {
    if (mode === lastMode) return;
    lastMode = mode;
    viewM.map = views[mode]; viewM.needsUpdate = true;
  };
  LIGHT.uTvPos.value.set(5.4, 1.5, 0.12);
  // every ordinary material in here takes its light from the room
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || m.userData.baked) return;
    for (const x of Array.isArray(m.material) ? m.material : [m.material]) if (x !== viewM && x !== probe) lit(x);
  });
  return { root, spots, tv, monitor, lamps, car, paintCar: () => {}, setTime, blocks, setUnlocked, wallscreen, bed, glows, door: leaf, setRoll, stove, unlockBlocks };
}
