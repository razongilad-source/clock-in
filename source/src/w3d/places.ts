// His other places. Their rooms are baked models (baked.ts); here each gets what the game needs on top: where he
// stands, what paths go around, what answers a tap, and the few things that change (screens, signs, the neon).
import * as THREE from 'three';
import { Spot } from './house';
import { panel, CanvasTex, texMat, FONT } from './core';
import { BakedPlace, lit } from './baked';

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

/** puts a baked place in the scene (on layer 1) with simple boxes that answer taps and contact rays */
export function bakedRoot(B: BakedPlace, W: number, D: number) {
  const root = new THREE.Group(), T = 0.22;
  for (const [name, m] of B.meshes) {
    m.layers.set(1);
    m.userData.baked = true;
    const g = name.split('|')[0];
    if (g === 'wallL') m.userData.wallX = -T / 2;
    if (g === 'wallR') m.userData.wallX = W + T / 2;
    if (g !== 'roof') root.add(m);
  }
  const probe = new THREE.MeshBasicMaterial();
  const hit = (id: string | null, a: number[], b: number[]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]), probe);
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.visible = false;
    if (id) m.userData.id = id;
    root.add(m);
  };
  hit(null, [-1, -0.2, -1], [W + 1, 0, D + 1]);
  for (const [id, [a, b]] of Object.entries(B.info.ids)) hit(id, a, b);
  return { root, hit };
}

// ---------------------------------------------------------------- the electronics lab
export function buildWork(B: BakedPlace, label: string): Place {
  const W = 9, D = 5.5, { root } = bakedRoot(B, W, D);
  const spots: Record<string, Spot> = { bench: { x: 2.6, z: 1.35, face: 180, pose: 'work' }, kneel: { x: 6.2, z: 2.0, face: 180, pose: 'kneel' } };
  const blocks: Place['blocks'] = [
    { x0: 1.05, x1: 4.15, z0: 0, z1: 0.95 }, { x0: 4.45, x1: 4.8, z0: 0, z1: 0.3 }, { x0: 4.68, x1: 5.56, z0: 0.15, z1: 1.05 }, { x0: 5.52, x1: 6.42, z0: 0.15, z1: 1.05 },
    { x0: 5.5, x1: 6.9, z0: 1.0, z1: 1.7 }, { x0: 7.2, x1: 8.9, z0: 0, z1: 0.62 }, { x0: 7.1, x1: 8.1, z0: 3.25, z1: 3.95 }, { x0: 8.4, x1: 9, z0: 4.65, z1: 5.3 }];
  // what the window looks out on
  const view = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.35), new THREE.MeshBasicMaterial({ map: B.tex.view_day, toneMapped: false }));
  const uv = view.geometry.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.28 + uv.getX(i) * 0.2, 0.62 - uv.getY(i) * 0.4);
  view.position.set(7.0, 2.0, -0.42); view.layers.set(1); root.add(view);
  // the sign with the name of the job
  const sign = new CanvasTex(1024, 220), g = sign.ctx;
  g.fillStyle = '#f3f4f1'; g.fillRect(0, 0, 1024, 220);
  g.fillStyle = '#1f3d4d'; g.font = FONT(104); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label || 'Electronics Lab', 512, 92, 960);
  g.font = FONT(38, 700); g.fillStyle = '#3f8f8c'; g.fillText('TEST LAB', 512, 174);
  sign.update();
  const sp = panel(1.72, 0.37, texMat(sign, { rough: 0.5 }), { x: 2.0, y: 2.32, z: 0.012, cast: false });
  lit(sp.material as THREE.Material); root.add(sp);
  // the tester's screen
  const scr = new CanvasTex(512, 288), m = texMat(scr, { emissive: true, rough: 0.2 });
  m.color.set('#101114'); lit(m);
  const p = panel(0.43, 0.25, m, { cast: false });
  p.position.set(3.55 - 0.055, 0.943 + 0.197, 0.45 + 0.2222); p.userData.id = 'tester'; root.add(p);
  return { id: 'work', root, spots, blocks, width: W, depth: D, screens: [scr], lamps: [], night: false };
}

// ---------------------------------------------------------------- the bar
export function buildBar(B: BakedPlace, label: string): Place {
  const W = 9, D = 5.5, { root } = bakedRoot(B, W, D);
  const spots: Record<string, Spot> = { bar: { x: 4.5, z: 0.95, face: 0, pose: 'shake' } };
  const blocks: Place['blocks'] = [{ x0: 1.4, x1: 7.6, z0: 0, z1: 0.46 }, { x0: 1.7, x1: 7.3, z0: 1.4, z1: 2.15 }, { x0: 0.2, x1: 1.3, z0: 0, z1: 0.75 }, { x0: 7.7, x1: 8.8, z0: 0, z1: 0.75 }];
  for (let i = 0; i < 6; i++) blocks.push({ x0: 2.0 + i * 0.9, x1: 2.5 + i * 0.9, z0: 2.3, z1: 2.8 });
  for (const [x, z] of [[1.3, 4.3], [7.6, 4.3]]) blocks.push({ x0: x - 0.4, x1: x + 0.4, z0: z - 0.4, z1: z + 0.4 });
  for (const [x, z] of [[0.62, 3.92], [1.95, 4.78], [8.32, 3.98], [6.98, 4.84]]) blocks.push({ x0: x - 0.36, x1: x + 0.36, z0: z - 0.36, z1: z + 0.36 });
  // the neon with the bar's name: the lit tube, and its glow on the wall behind it
  const neon = new CanvasTex(1024, 320), g = neon.ctx;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = FONT(150);
  const t = label || 'The Bar';
  for (const [blur, a] of [[70, 0.9], [34, 1], [12, 1]]) { g.shadowColor = `rgba(255,50,170,${a})`; g.shadowBlur = blur; g.lineWidth = 9; g.strokeStyle = '#ff6fc4'; g.strokeText(t, 512, 160, 900); }
  g.shadowBlur = 6; g.shadowColor = '#ffd6f0'; g.lineWidth = 4; g.strokeStyle = '#fff2fb'; g.strokeText(t, 512, 160, 900);
  neon.update();
  root.add(panel(1.5, 0.47, new THREE.MeshBasicMaterial({ map: neon.tex, transparent: true, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }), { x: 4.5, y: 2.56, z: 0.27, cast: false }));
  return { id: 'bar', root, spots, blocks, width: W, depth: D, screens: [], lamps: [], night: true };
}
