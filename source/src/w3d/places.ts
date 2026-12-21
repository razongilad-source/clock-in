// The two workplaces: an electronics test station, and the Friday-night bar.
import * as THREE from 'three';
import { Kit, KK } from './kit';
import { at, piece, Spot, buildStool } from './house';
const barStool = () => buildStool(0.76, true);
import { woodFloor, plaster, concrete, windowView } from './tex';
import { rbox, box, cyl, mat, panel, CanvasTex, texMat, FONT } from './core';

export type Place = {
  id: 'work' | 'bar' | 'garden';
  root: THREE.Group;
  spots: Record<string, Spot>;
  blocks: { x0: number; x1: number; z0: number; z1: number }[];
  width: number;
  depth: number;
  screens: CanvasTex[];
  lamps: THREE.PointLight[];
  night: boolean;
};

const T = 0.22;
const WALL = 2.75;
const SECTION = '#3b3552';

function shell(root: THREE.Group, W: number, D: number, floorMat: THREE.Material, wallMat: THREE.Material, windows: { x0: number; x1: number; y0: number; y1: number }[]) {
  const cut = mat(SECTION, { rough: 0.9 });
  const s = new THREE.Mesh(new THREE.BoxGeometry(W + 2 * T, 0.35, D + T), [cut, cut, floorMat, cut, cut, cut]);
  s.position.set(W / 2, -0.175, (D - T) / 2);
  s.receiveShadow = true;
  root.add(s);
  const found = new THREE.Mesh(new THREE.BoxGeometry(W + 2 * T + 0.6, 0.5, D + T + 0.3), mat('#4d4466', { rough: 1 }));
  found.position.set(W / 2, -0.6, (D - T) / 2);
  root.add(found);
  const shape = new THREE.Shape();
  shape.moveTo(-T, 0); shape.lineTo(W + T, 0); shape.lineTo(W + T, WALL); shape.lineTo(-T, WALL); shape.lineTo(-T, 0);
  for (const o of windows) {
    const p = new THREE.Path();
    p.moveTo(o.x0, o.y0); p.lineTo(o.x0, o.y1); p.lineTo(o.x1, o.y1); p.lineTo(o.x1, o.y0); p.lineTo(o.x0, o.y0);
    shape.holes.push(p);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false });
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2.5, uv.getY(i) / 2.5);
  const back = new THREE.Mesh(geo, [wallMat, cut]);
  back.position.z = -T;
  back.castShadow = back.receiveShadow = true;
  root.add(back);
  for (const x of [-T / 2, W + T / 2]) {
    const sh = new THREE.Shape();
    sh.moveTo(-T, 0); sh.lineTo(D, 0); sh.lineTo(D, WALL); sh.lineTo(-T, WALL); sh.lineTo(-T, 0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: false });
    const m = new THREE.Mesh(g, [wallMat, cut]);
    m.rotation.y = -Math.PI / 2;
    m.position.set(x + T / 2, 0, 0);
    m.castShadow = m.receiveShadow = true;
    m.userData.wallX = x;
    root.add(m);
  }
  for (const o of windows) {
    const w = o.x1 - o.x0, h = o.y1 - o.y0;
    const g = new THREE.Group();
    g.position.set((o.x0 + o.x1) / 2, o.y0, 0);
    g.add(panel(w + 0.6, h + 0.6, new THREE.MeshBasicMaterial({ map: windowView('day', 33), toneMapped: false }), { y: h / 2, z: -T - 0.3, recv: false }));
    const fm = mat('#e9edf5', { rough: 0.45, metal: 0.3 });
    g.add(box(w, 0.05, T + 0.04, fm, { z: -T / 2 }), box(w, 0.05, T + 0.04, fm, { y: h - 0.05, z: -T / 2 }));
    g.add(box(0.05, h, T + 0.04, fm, { x: -w / 2 + 0.025, z: -T / 2 }), box(0.05, h, T + 0.04, fm, { x: w / 2 - 0.025, z: -T / 2 }));
    for (let k = 1; k < 3; k++) g.add(box(0.03, h, 0.04, fm, { x: -w / 2 + (w * k) / 3, z: -T / 2 }));
    root.add(g);
  }
}

// ---------------------------------------------------------------- electronics test station
export function buildWork(kit: Kit, label: string): Place {
  const root = new THREE.Group();
  const W = 9, D = 5.5;
  const spots: Record<string, Spot> = {};
  const blocks: Place['blocks'] = [];
  const screens: CanvasTex[] = [];
  const fl = concrete(41);
  fl.repeat.set(W / 4, D / 4);
  const floorMat = new THREE.MeshStandardMaterial({ map: fl, color: '#cfd8e6', roughness: 0.55, envMapIntensity: 0.7 });
  const wallMat = new THREE.MeshStandardMaterial({ map: plaster('#e4ebf4', 8), roughness: 0.92 });
  shell(root, W, D, floorMat, wallMat, [{ x0: 5.6, x1: 8.4, y0: 1.7, y1: 2.45 }]);
  // ESD floor zone and safety lines
  root.add(box(4.4, 0.004, 2.4, mat('#4f8f88', { rough: 0.7 }), { x: 2.6, y: 0.003, z: 1.45 }));
  root.add(box(W, 0.004, 0.08, mat('#f2c94c', { rough: 0.7 }), { x: W / 2, y: 0.004, z: 3.05 }));
  // company sign
  const sign = new CanvasTex(1024, 256);
  {
    const g = sign.ctx;
    g.fillStyle = '#1f3c88'; g.beginPath(); g.roundRect(0, 0, 1024, 256, 40); g.fill();
    g.fillStyle = '#ffffff'; g.font = FONT(110); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(label || 'Electronics Lab', 512, 120);
    g.font = FONT(46, 700); g.fillStyle = '#9fc2ff'; g.fillText('HARNESS TEST UNIT', 512, 205);
    sign.update();
  }
  root.add(panel(2.2, 0.55, texMat(sign, { rough: 0.5 }), { x: 2.0, y: 2.4, z: 0.02 }));
  // the test bench
  const bench = new THREE.Group();
  bench.add(rbox(3.0, 0.06, 0.85, mat('#d7dde8', { rough: 0.5 }), 0.015, { y: 0.88 }));
  bench.add(rbox(2.9, 0.01, 0.78, mat('#3b8f87', { rough: 0.85 }), 0.004, { y: 0.94 }));
  for (const sx of [-1.4, 1.4]) bench.add(rbox(0.08, 0.88, 0.75, mat('#5b6478', { rough: 0.4, metal: 0.5 }), 0.01, { x: sx }));
  bench.add(rbox(2.8, 0.04, 0.7, mat('#9aa3b5', { rough: 0.5, metal: 0.3 }), 0.01, { y: 0.25 }));
  bench.userData.id = 'bench';
  at(root, bench, 2.6, 0, 0.5);
  blocks.push({ x0: 1.05, x1: 4.15, z0: 0, z1: 0.95 });
  // harness board on the wall with wires between connectors
  const board = new CanvasTex(1024, 512);
  {
    const g = board.ctx;
    g.fillStyle = '#e9e2d0'; g.fillRect(0, 0, 1024, 512);
    g.fillStyle = 'rgba(0,0,0,0.12)';
    for (let y = 16; y < 512; y += 32) for (let x = 16; x < 1024; x += 32) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    const cols = ['#e03131', '#1971c2', '#2f9e44', '#f08c00', '#7048e8', '#212529', '#e64980', '#fab005'];
    const conn = [[90, 120], [90, 380], [512, 70], [930, 150], [930, 400], [520, 450]];
    for (let i = 0; i < 26; i++) {
      const a = conn[i % conn.length], b = conn[(i * 3 + 2) % conn.length];
      g.strokeStyle = cols[i % cols.length]; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(a[0], a[1] + (i % 5) * 6); g.bezierCurveTo(400, a[1] + 40, 600, b[1] - 40, b[0], b[1] + (i % 4) * 6); g.stroke();
    }
    g.fillStyle = '#343a40';
    for (const [x, y] of conn) { g.beginPath(); g.roundRect(x - 34, y - 26, 68, 52, 8); g.fill(); }
    board.update();
  }
  root.add(rbox(2.2, 1.0, 0.04, mat('#b9a37f', { rough: 0.8 }), 0.015, { x: 2.0, y: 1.05, z: 0.02 }));
  root.add(panel(2.12, 0.92, texMat(board, { rough: 0.8 }), { x: 2.0, y: 1.55, z: 0.045 }));
  // CableTest tester with a live screen
  const tester = new THREE.Group();
  tester.add(rbox(0.62, 0.36, 0.42, mat('#2b2f3a', { rough: 0.4 }), 0.03));
  tester.add(rbox(0.6, 0.05, 0.4, mat('#f08c00', { rough: 0.5 }), 0.02, { y: 0.36 }));
  const scr = new CanvasTex(512, 288);
  screens.push(scr);
  const sp = panel(0.42, 0.24, texMat(scr, { emissive: true, rough: 0.3 }), { x: -0.03, y: 0.19, z: 0.212 });
  tester.add(sp);
  for (let i = 0; i < 4; i++) tester.add(cyl(0.018, 0.018, 0.02, mat(['#2f9e44', '#e03131', '#fab005', '#1971c2'][i], { emissive: ['#2f9e44', '#e03131', '#fab005', '#1971c2'][i], ei: 0.6 }), { x: 0.24, y: 0.07 + i * 0.065, z: 0.21, rx: Math.PI / 2 }, 10));
  tester.userData.id = 'tester';
  at(root, tester, 3.55, 0.94, 0.45);
  // magnifier lamp, bins, tools on the bench
  const arm = mat('#e9ecef', { rough: 0.4, metal: 0.4 });
  root.add(cyl(0.07, 0.09, 0.04, arm, { x: 1.35, y: 0.94, z: 0.35 }));
  const lampArm = new THREE.Group();
  lampArm.add(cyl(0.012, 0.012, 0.55, arm, { rz: -0.5 }));
  lampArm.add(cyl(0.14, 0.14, 0.04, arm, { x: 0.27, y: 0.47, rz: 0.15 }));
  lampArm.add(cyl(0.12, 0.12, 0.01, mat('#ddf3ff', { emissive: '#ddf3ff', ei: 0.8 }), { x: 0.27, y: 0.46, rz: 0.15 }));
  lampArm.position.set(1.35, 0.98, 0.35);
  lampArm.userData.id = 'lamp2';
  root.add(lampArm);
  const binCols = ['#e03131', '#1971c2', '#fab005', '#2f9e44', '#7048e8'];
  for (let i = 0; i < 10; i++) root.add(rbox(0.12, 0.08, 0.16, mat(binCols[i % 5], { rough: 0.5 }), 0.012, { x: 1.9 + (i % 5) * 0.14, y: 0.94 + Math.floor(i / 5) * 0.09, z: 0.18 }));
  // a loose harness laid out on the bench
  const wireCols = ['#e03131', '#1971c2', '#2f9e44', '#212529', '#f08c00'];
  for (let i = 0; i < 5; i++) {
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(1.9, 0.955, 0.55 + i * 0.02), new THREE.Vector3(2.4, 0.955, 0.75), new THREE.Vector3(2.9, 0.955, 0.6 - i * 0.015), new THREE.Vector3(3.2, 0.955, 0.7)]);
    const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.008, 6), mat(wireCols[i], { rough: 0.5 }));
    t.castShadow = true;
    root.add(t);
  }
  root.add(rbox(0.1, 0.05, 0.08, mat('#343a40'), 0.01, { x: 1.9, y: 0.955, z: 0.58 }), rbox(0.1, 0.05, 0.08, mat('#343a40'), 0.01, { x: 3.2, y: 0.955, z: 0.7 }));
  spots.bench = { x: 2.6, z: 1.35, face: 180, pose: 'work' };
  spots.kneel = { x: 6.2, z: 2.0, face: 180, pose: 'kneel' };
  // cable drums
  const drum = (x: number, z: number, c: string) => {
    const g = new THREE.Group();
    g.add(cyl(0.38, 0.38, 0.05, mat('#a07850', { rough: 0.8 }), { y: 0.38, rx: Math.PI / 2, z: -0.18 }));
    g.add(cyl(0.38, 0.38, 0.05, mat('#a07850', { rough: 0.8 }), { y: 0.38, rx: Math.PI / 2, z: 0.18 }));
    g.add(cyl(0.28, 0.28, 0.32, mat(c, { rough: 0.55 }), { y: 0.38, rx: Math.PI / 2 }));
    g.position.set(x, 0, z);
    g.rotation.y = 0.5;
    g.userData.id = 'drum';
    root.add(g);
    blocks.push({ x0: x - 0.45, x1: x + 0.45, z0: z - 0.45, z1: z + 0.45 });
  };
  drum(5.1, 0.75, '#e03131');
  drum(5.95, 0.7, '#1971c2');
  // a harness laid on a floor jig for the kneeling work
  const jig = new THREE.Group();
  jig.add(rbox(1.4, 0.06, 0.7, mat('#ced4da', { rough: 0.6 }), 0.015));
  for (let i = 0; i < 4; i++) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.6, 0.07, -0.2 + i * 0.05), new THREE.Vector3(0, 0.07, 0.1), new THREE.Vector3(0.6, 0.07, -0.15 + i * 0.06)]);
    jig.add(new THREE.Mesh(new THREE.TubeGeometry(c, 20, 0.01, 6), mat(wireCols[i], { rough: 0.5 })));
  }
  jig.position.set(6.2, 0, 1.35);
  root.add(jig);
  blocks.push({ x0: 5.5, x1: 6.9, z0: 1.0, z1: 1.7 });
  // shelving with boxes + extinguisher + parts cart
  const shelf = new THREE.Group();
  const sm = mat('#5d5f73', { rough: 0.5, metal: 0.4 });
  for (const sx of [-0.7, 0.7]) for (const sz of [-0.22, 0.22]) shelf.add(box(0.04, 2.0, 0.04, sm, { x: sx, z: sz }));
  for (const y of [0.15, 0.75, 1.35, 1.95]) shelf.add(box(1.48, 0.03, 0.5, mat('#c2c5d2', { rough: 0.6 }), { y }));
  ([[-0.4, 0.18, 2.4], [0.35, 0.18, 2.8], [-0.35, 0.78, 2.2], [0.35, 0.78, 2.4], [0, 1.38, 2.6]] as const).forEach(([x, y, s], i) => at(shelf, piece(kit, 'box', s), x, y, 0.02, i * 7 - 10));
  at(root, shelf, 8.05, 0, 0.3);
  blocks.push({ x0: 7.25, x1: 8.9, z0: 0, z1: 0.6 });
  root.add(cyl(0.09, 0.09, 0.5, mat('#e03131', { rough: 0.35 }), { x: 4.55, y: 0.9, z: 0.1 }));
  root.add(cyl(0.035, 0.035, 0.1, mat('#212529'), { x: 4.55, y: 1.4, z: 0.1 }));
  const cart = new THREE.Group();
  cart.add(rbox(0.8, 0.04, 0.5, mat('#1971c2', { rough: 0.4 }), 0.01, { y: 0.8 }), rbox(0.8, 0.04, 0.5, mat('#1971c2', { rough: 0.4 }), 0.01, { y: 0.35 }));
  for (const sx of [-0.37, 0.37]) for (const sz of [-0.22, 0.22]) cart.add(cyl(0.015, 0.015, 0.8, sm, { x: sx, z: sz, y: 0.05 }));
  cart.userData.id = 'cart';
  at(root, cart, 7.6, 0, 3.6, 15);
  blocks.push({ x0: 7.1, x1: 8.1, z0: 3.25, z1: 3.95 });
  // fluorescent strips along the top of the wall
  for (const x of [1.6, 4.5, 7.4]) root.add(rbox(1.3, 0.06, 0.14, mat('#ffffff', { emissive: '#f3f7ff', ei: 1.4 }), 0.02, { x, y: 2.55, z: 0.12 }));
  const lamps: THREE.PointLight[] = [];
  return { id: 'work', root, spots, blocks, width: W, depth: D, screens, lamps, night: false };
}

// ---------------------------------------------------------------- the bar
function bricks() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  g.fillStyle = '#3a2430'; g.fillRect(0, 0, S, S);
  const bh = 32, bw = 96;
  for (let r = 0; r < S / bh; r++) for (let k = -1; k < S / bw + 1; k++) {
    const x = k * bw + (r % 2 ? bw / 2 : 0), y = r * bh;
    const v = 70 + Math.random() * 30;
    g.fillStyle = `rgb(${v + 50},${v - 10},${v - 5})`;
    g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildBar(kit: Kit, label: string): Place {
  const root = new THREE.Group();
  const W = 9, D = 5.5;
  const spots: Record<string, Spot> = {};
  const blocks: Place['blocks'] = [];
  const screens: CanvasTex[] = [];
  const wood = woodFloor(17, 20, 38, 30);
  wood.repeat.set(W / 2, D / 2);
  const floorMat = new THREE.MeshStandardMaterial({ map: wood, roughness: 0.35, envMapIntensity: 0.8 });
  const br = bricks();
  br.repeat.set(4, 1.3);
  const wallMat = new THREE.MeshStandardMaterial({ map: br, roughness: 0.9 });
  shell(root, W, D, floorMat, wallMat, []);
  // back bar: shelves of bottles under warm light
  const shelfM = mat('#5a3825', { rough: 0.5 });
  for (const y of [1.25, 1.7, 2.15]) {
    root.add(rbox(4.0, 0.05, 0.28, shelfM, 0.01, { x: 4.1, y, z: 0.15 }));
    root.add(rbox(3.8, 0.02, 0.02, mat('#ffd08a', { emissive: '#ffb347', ei: 1.6 }), 0.005, { x: 4.1, y: y + 0.4, z: 0.03 }));
  }
  const bottleCols = ['#2f9e44', '#c92a2a', '#f08c00', '#5c7cfa', '#e9ecef', '#8d6e63', '#fab005', '#20c997'];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 13; i++) {
    const x = 2.3 + i * 0.29 + (row % 2) * 0.1, y = 1.25 + row * 0.45 + 0.025;
    const c = bottleCols[(i * 3 + row) % bottleCols.length];
    const tall = 0.22 + ((i + row) % 3) * 0.04;
    const glass = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.85, envMapIntensity: 1.6 });
    root.add(cyl(0.04, 0.045, tall, glass, { x, y, z: 0.15 }, 12));
    root.add(cyl(0.014, 0.02, 0.08, glass, { x, y: y + tall, z: 0.15 }, 8));
  }
  // neon sign
  const neon = new CanvasTex(1024, 300);
  {
    const g = neon.ctx;
    g.clearRect(0, 0, 1024, 300);
    g.font = FONT(150);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#ff4fd8'; g.shadowBlur = 40;
    g.fillStyle = '#ffd1f4';
    g.fillText(label || 'The Bar', 512, 150);
    neon.update();
  }
  const neonM = new THREE.MeshBasicMaterial({ map: neon.tex, transparent: true, toneMapped: false });
  root.add(panel(2.0, 0.58, neonM, { x: 7.35, y: 2.32, z: 0.03, cast: false }));
  // counter with a brass foot rail; the bartender works behind it
  const counter = new THREE.Group();
  counter.add(rbox(5.4, 1.02, 0.62, mat('#6b3f2a', { rough: 0.55 }), 0.03));
  counter.add(rbox(5.6, 0.06, 0.78, mat('#2b1c16', { rough: 0.25, metal: 0.1, clearcoat: 0.8 }), 0.02, { y: 1.02 }));
  for (let i = 0; i < 9; i++) counter.add(box(0.02, 0.8, 0.01, mat('#8a5a3c', { rough: 0.6 }), { x: -2.4 + i * 0.6, y: 0.1, z: 0.315 }));
  const brass = mat('#d4a64a', { rough: 0.25, metal: 0.9 });
  counter.add(cyl(0.025, 0.025, 5.2, brass, { x: 2.6, y: 0.22, z: 0.45, rz: Math.PI / 2 }, 10));
  counter.userData.id = 'counter';
  at(root, counter, 4.5, 0, 1.75);
  blocks.push({ x0: 1.7, x1: 7.3, z0: 1.4, z1: 2.15 });
  // glasses + tip jar + shaker on the counter
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transparent: true, opacity: 0.35, envMapIntensity: 2 });
  for (let i = 0; i < 4; i++) root.add(cyl(0.04, 0.03, 0.12, glassM, { x: 3.0 + i * 0.25, y: 1.08, z: 1.6 }, 14));
  const jar = cyl(0.07, 0.07, 0.18, glassM, { x: 6.4, y: 1.08, z: 1.6 }, 16);
  jar.userData.id = 'tipjar';
  root.add(jar);
  for (let i = 0; i < 6; i++) root.add(cyl(0.012, 0.012, 0.002, mat('#ffc933', { metal: 0.9, rough: 0.3 }), { x: 6.38 + (i % 3) * 0.02, y: 1.09 + i * 0.012, z: 1.6 }, 10));
  // stools and a couple of tables
  for (let i = 0; i < 6; i++) {
    const s = at(root, barStool(), 2.25 + i * 0.9, 0, 2.55, 0); // seat at 0.76 m for the 1.08 m bar, with a footrest
    s.userData.id = 'stool';
    blocks.push({ x0: 2.0 + i * 0.9, x1: 2.5 + i * 0.9, z0: 2.3, z1: 2.8 });
  }
  for (const [x, z] of [[1.3, 4.3], [7.6, 4.3]]) {
    at(root, piece(kit, 'roundtable', KK * 0.8), x, 0, z, 0);
    blocks.push({ x0: x - 0.5, x1: x + 0.5, z0: z - 0.5, z1: z + 0.5 });
  }
  // fridges behind the bar
  const fridgeM = mat('#1d1f27', { rough: 0.3, metal: 0.4 });
  for (const x of [0.75, 8.25]) {
    root.add(rbox(1.0, 1.9, 0.6, fridgeM, 0.03, { x, z: 0.35 }));
    root.add(panel(0.8, 1.5, new THREE.MeshStandardMaterial({ color: '#a5d8ff', emissive: '#4dabf7', emissiveIntensity: 0.6, roughness: 0.1 }), { x, y: 0.95, z: 0.66 }));
    blocks.push({ x0: x - 0.55, x1: x + 0.55, z0: 0, z1: 0.7 });
  }
  // pendant lamps
  const lamps: THREE.PointLight[] = [];
  for (const x of [2.6, 4.5, 6.4]) {
    root.add(cyl(0.006, 0.006, 0.9, mat('#111111'), { x, y: 1.85, z: 1.75 }, 6));
    root.add(cyl(0.05, 0.22, 0.2, mat('#2b2b2b', { rough: 0.4, metal: 0.6 }), { x, y: 1.65, z: 1.75 }, 20));
    root.add(cyl(0.1, 0.1, 0.02, mat('#fff4d6', { emissive: '#ffd08a', ei: 2.5 }), { x, y: 1.64, z: 1.75 }, 16));
    const pl = new THREE.PointLight('#ffc07a', 3.2, 4.5, 1.6);
    pl.position.set(x, 1.55, 1.75);
    root.add(pl);
    lamps.push(pl);
  }
  spots.bar = { x: 4.5, z: 0.95, face: 0, pose: 'shake' };
  return { id: 'bar', root, spots, blocks, width: W, depth: D, screens, lamps, night: true };
}
