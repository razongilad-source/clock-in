// Mitzi, the house cat: an orange tabby built from smooth shapes (so she belongs with the rounded furniture),
// animated by hand: a real four-beat gait, sitting, curling up to sleep, jumping onto the bed, the sofa and the
// desk. She keeps him company: curls up at his feet when he sleeps, on the sofa beside him, begs in the kitchen,
// sits on the desk while he types, and otherwise follows him or wanders. Cheap for the iPhone: the head's pieces are
// baked into one mesh per material, so she is 21 meshes (18 of them cast a shadow).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mergeStatic } from './core';

type V2 = { x: number; y: number };
export type CatWorld = {
  t: number;
  avatar: THREE.Vector3; // his root position
  activity: string;
  lying: boolean;
  path: (ax: number, az: number, bx: number, bz: number) => V2[];
  free: (x: number, z: number) => boolean;
};
// a place up on furniture: where to stand on it, at what height, and the floor spot she jumps from
type Perch = { x: number; z: number; y: number; fromX: number; fromZ: number; face: number; pose: Pose; soft?: boolean };
type Pose = 'stand' | 'sit' | 'loaf' | 'curl';

function stripes() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  if (!g) return null;
  g.fillStyle = '#f0a050'; g.fillRect(0, 0, 64, 128);
  g.fillStyle = '#c96f2a';
  for (let y = 6; y < 128; y += 16) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(20, y + 5, 44, y - 5, 64, y + 2); g.lineTo(64, y + 7); g.bezierCurveTo(44, y + 1, 20, y + 11, 0, y + 6); g.fill(); }
  // a cream belly along the bottom of the body
  g.fillStyle = '#f7e3c4'; g.fillRect(24, 0, 16, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.offset.x = 0.5; // the cream strip goes under the belly
  return t;
}

export class Cat {
  root = new THREE.Group();
  private torso = new THREE.Group(); // pivots at the hips
  private body: THREE.Mesh;
  private head = new THREE.Group();
  private legs: { g: THREE.Group; front: boolean; side: number; ph: number }[] = [];
  private tail: THREE.Group[] = [];
  private pose: Record<string, number> = { sit: 0, loaf: 0, curl: 0 };
  private poseT: Pose = 'stand';
  private gait = 0;
  private speed = 0;
  private path: V2[] = [];
  private y = 0; // height of the ground she stands on (0 = floor)
  private perch: Perch | null = null; // the furniture she is on (or going to)
  private jump: { t: number; dur: number; from: THREE.Vector3; to: THREE.Vector3; then: () => void } | null = null;
  private plan = '';
  private next = 0;
  private look = new THREE.Vector3();
  private happy = 0;
  private m = new THREE.Matrix4();
  private inv = new THREE.Matrix4();
  private hb = new THREE.Box3();

  constructor(private perches: Record<string, Perch>) {
    const fur = new THREE.MeshStandardMaterial({ color: '#ffffff', map: stripes(), roughness: 0.85 });
    const orange = new THREE.MeshStandardMaterial({ color: '#ee9a4c', roughness: 0.85 });
    const cream = new THREE.MeshStandardMaterial({ color: '#f7e6cc', roughness: 0.9 });
    const pink = new THREE.MeshStandardMaterial({ color: '#f29aa0', roughness: 0.6 });
    const eye = new THREE.MeshStandardMaterial({ color: '#c9d94a', roughness: 0.25, emissive: '#3a4400', emissiveIntensity: 0.4 });
    const dark = new THREE.MeshStandardMaterial({ color: '#1c1a18', roughness: 0.3 });
    // body: a capsule lying along z
    const bg = new THREE.CapsuleGeometry(0.068, 0.2, 6, 14);
    bg.rotateX(Math.PI / 2);
    this.body = new THREE.Mesh(bg, fur);
    this.body.position.set(0, 0.035, 0.12);
    this.body.scale.set(1, 0.92, 1);
    this.torso.position.set(0, 0.155, -0.12);
    this.torso.add(this.body);
    // head
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.066, 18, 14), orange);
    skull.scale.set(1.05, 0.92, 0.95);
    this.head.add(skull);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 10), cream);
    muzzle.position.set(0, -0.022, 0.052); muzzle.scale.set(1.3, 0.8, 0.8);
    this.head.add(muzzle);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), pink);
    nose.position.set(0, -0.006, 0.08);
    this.head.add(nose);
    const whiskers: THREE.BufferGeometry[] = [];
    const inners: THREE.Mesh[] = [];
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), eye);
      e.position.set(s * 0.028, 0.012, 0.055);
      this.head.add(e);
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), dark);
      p.position.set(s * 0.029, 0.012, 0.064); p.scale.set(0.45, 1, 0.5);
      this.head.add(p);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.055, 4), orange);
      ear.position.set(s * 0.038, 0.056, -0.008); ear.rotation.set(-0.15, Math.PI / 4, s * -0.32);
      this.head.add(ear);
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.015, 0.035, 4), pink);
      inner.position.set(s * 0.037, 0.051, 0.002); inner.rotation.set(-0.15, Math.PI / 4, s * -0.32);
      this.head.add(inner); inners.push(inner);
      for (const k of [-1, 1]) {
        const wg = new THREE.CylinderGeometry(0.0009, 0.0009, 0.06, 3);
        wg.rotateZ(Math.PI / 2 + s * k * 0.15); wg.translate(s * 0.05, -0.02 + k * 0.006, 0.065);
        whiskers.push(wg);
      }
    }
    const wm = new THREE.Mesh(mergeGeometries(whiskers), cream);
    wm.userData.small = true;
    this.head.add(wm);
    this.head.position.set(0, 0.1, 0.33);
    this.torso.add(this.head);
    // legs: groups pivoting at the shoulder/hip, white socks
    const legG = new THREE.CapsuleGeometry(0.019, 0.1, 4, 8);
    const pawG = new THREE.SphereGeometry(0.024, 10, 8);
    for (const front of [true, false]) for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(side * 0.045, front ? 0 : 0, front ? 0.24 : 0);
      const leg = new THREE.Mesh(legG, orange); leg.position.y = -0.07; g.add(leg);
      const paw = new THREE.Mesh(pawG, cream); paw.position.set(0, -0.142, 0.01); paw.scale.set(1, 0.6, 1.3); g.add(paw);
      paw.userData.noCast = true; // the leg's shadow already reaches the ground
      this.torso.add(g);
      this.legs.push({ g, front, side, ph: (front ? 0 : Math.PI) + (side > 0 ? Math.PI : 0) });
    }
    // tail: a chain of joints
    let parent: THREE.Object3D = this.torso;
    for (let i = 0; i < 7; i++) {
      const j = new THREE.Group();
      j.position.set(0, i === 0 ? 0.06 : 0, i === 0 ? -0.04 : -0.042);
      const r = 0.017 - i * 0.0012;
      const seg = new THREE.Mesh(new THREE.CapsuleGeometry(r, 0.03, 4, 8), i === 6 ? new THREE.MeshStandardMaterial({ color: '#c96f2a', roughness: 0.85 }) : orange);
      seg.rotation.x = Math.PI / 2; seg.position.z = -0.021;
      if (i >= 3) seg.userData.noCast = true; // the thin end of the tail: its shadow would be a pencil line
      j.add(seg);
      parent.add(j);
      this.tail.push(j);
      parent = j;
    }
    this.root.add(this.torso);
    this.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        const g = m.geometry as THREE.BufferGeometry; g.computeBoundingSphere();
        m.castShadow = !m.userData.small && (g.boundingSphere?.radius ?? 0) > 0.02 && !m.userData.noCast;
        m.receiveShadow = false;
      }
      o.userData.id = 'cat';
    });
    // the head turns as one part: bake skull+ears, muzzle+whiskers, nose+inner ears, eyes and pupils into one mesh
    // each (5 draws instead of 11). The whiskers join the muzzle's shadow (too thin to show in it); the inner ears sit
    // inside the ears' own shadow, so the pink mesh casts none.
    wm.castShadow = true;
    for (const m of inners) m.castShadow = false;
    mergeStatic(this.head);
    this.root.position.set(4.0, 0, 3.0);
  }

  /** a pat: she perks up, tail high, and looks at him */
  pet() { this.happy = 2.5; }

  update(dt: number, W: CatWorld) {
    const r = this.root;
    this.happy = Math.max(0, this.happy - dt);
    this.look.set(W.avatar.x, 1.3, W.avatar.z);
    if (W.t > this.next && !this.jump) this.decide(W);
    // walking along the path (on the floor) or standing still
    let want = 0;
    if (this.jump) {
      const j = this.jump;
      j.t += dt;
      const x = Math.min(1, j.t / j.dur), e = x * x * (3 - 2 * x);
      r.position.lerpVectors(j.from, j.to, e);
      r.position.y += Math.sin(Math.PI * x) * (0.18 + Math.abs(j.to.y - j.from.y) * 0.4);
      const dx = j.to.x - j.from.x, dz = j.to.z - j.from.z;
      if (Math.hypot(dx, dz) > 0.02) r.rotation.y = Math.atan2(dx, dz);
      if (x >= 1) { this.jump = null; j.then(); }
    } else if (this.path.length) {
      const p = this.path[0];
      const dx = p.x - r.position.x, dz = p.y - r.position.z, d = Math.hypot(dx, dz);
      if (d < 0.04) this.path.shift();
      else {
        let a = Math.atan2(dx, dz) - r.rotation.y;
        a = Math.atan2(Math.sin(a), Math.cos(a));
        r.rotation.y += a * (1 - Math.exp(-dt * 8));
        const far = Math.hypot(W.avatar.x - r.position.x, W.avatar.z - r.position.z) > 2.6 || this.plan === 'hurry';
        want = (far ? 1.05 : 0.6) * (Math.abs(a) > 1 ? 0.3 : 1) * (this.path.length === 1 ? Math.min(1, d / 0.3 + 0.3) : 1);
        const k = Math.min(1, (this.speed * dt) / d);
        r.position.x += dx * k; r.position.z += dz * k;
      }
      if (!this.path.length) this.arrived(W);
    }
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * 6));
    if (!this.jump) r.position.y = this.y;
    // pose blend
    const k = 1 - Math.exp(-dt * 4);
    for (const n of ['sit', 'loaf', 'curl']) this.pose[n] += ((this.poseT === n && this.speed < 0.08 && !this.jump ? 1 : 0) - this.pose[n]) * k;
    this.animate(dt, W);
  }

  private animate(dt: number, W: CatWorld) {
    const { sit, loaf, curl } = this.pose, down = Math.max(loaf, curl), T = W.t;
    // one full stride carries her ~0.29 m (two paw sweeps of the 14 cm leg at ±0.55 rad), so the cadence follows
    // her speed and the paws do not skate; standing still, the legs stop
    this.gait += dt * this.speed * 21.5;
    const walk = Math.min(1, this.speed / 0.4) * (1 - down);
    const air = this.jump ? 1 : 0;
    // torso: sitting tips it up at the hips; loaf/curl lower it to the ground; breathing
    this.torso.rotation.x = -0.62 * sit;
    this.torso.position.y = 0.155 - 0.115 * loaf - 0.125 * curl - 0.07 * sit + Math.abs(Math.sin(this.gait * 2)) * 0.006 * walk;
    this.torso.rotation.z = curl * 0.38; // rolled a little onto her side
    this.torso.scale.y = 1 + Math.sin(T * (curl > 0.5 ? 1.6 : 2.6)) * 0.02;
    for (const L of this.legs) {
      const swing = Math.sin(this.gait + L.ph) * 0.55 * walk;
      let rx = swing;
      // sitting keeps the front legs upright and folds the haunches; in a loaf every paw is tucked out of sight
      // under her (front legs folded back under the chest, hind legs forward under the belly); curled up asleep
      // too, rolled a little onto her side
      if (L.front) rx += 0.62 * sit + 1.4 * loaf + 1.5 * curl - 0.6 * air;
      else rx += -0.9 * sit - 1.4 * loaf - 1.45 * curl + 0.7 * air;
      L.g.rotation.x = rx;
      L.g.scale.y = L.front ? 1 + 0.44 * sit : 1;
    }
    // head: level with the ground, looking at him (or the camera when petted); resting on the paws when curled
    const h = this.head;
    const target = this.look;
    const hw = h.getWorldPosition(new THREE.Vector3());
    let yaw = Math.atan2(target.x - hw.x, target.z - hw.z) - this.root.rotation.y;
    yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    const lookK = (1 - walk) * (1 - curl);
    h.rotation.y = THREE.MathUtils.clamp(yaw, -1.1, 1.1) * lookK - curl * 1.0;
    h.rotation.x = 0.62 * sit + 0.35 * curl - (this.happy > 0 ? 0.2 : 0) + Math.sin(T * 0.7) * 0.05 * (1 - curl);
    h.rotation.z = -0.4 * curl;
    h.position.y = 0.1 - 0.045 * curl;
    h.position.z = 0.33 - 0.05 * curl;
    // tail: up and swaying when walking or happy, down and wrapped when sitting, curled round when sleeping
    const up = Math.max(walk, this.happy > 0 ? 1 : 0) * (1 - down);
    this.tail.forEach((j, i) => {
      const f = i / 6;
      j.rotation.x = (-0.9 * up) * (i === 0 ? 1 : 0.18) + (0.35 * sit + 0.15 * loaf) * (i === 0 ? 1 : 0.1) + (1 - up) * (1 - sit) * (1 - down) * (i === 0 ? 0.6 : 0.05);
      j.rotation.y = Math.sin(T * (up > 0.5 ? 3 : 1.2) - i * 0.6) * (0.12 + 0.1 * f) * (1 - curl) - curl * 0.5 - loaf * 0.4 + sit * 0.22;
    });
    if (!air) this.gravity(walk, down, sit);
  }

  // the lowest point of a sphere (centre c, radius r, extra scale s) under object o, in her own space, where the
  // ground she stands on is y = 0
  private low(o: THREE.Object3D, cx: number, cy: number, cz: number, r: number, sx = 1, sy = 1, sz = 1) {
    const e = this.m.multiplyMatrices(this.inv, o.matrixWorld).elements;
    return e[1] * cx + e[5] * cy + e[9] * cz + e[13] - r * Math.hypot(e[1] * sx, e[5] * sy, e[9] * sz);
  }

  // Gravity, after the pose is set: when she sits or lies, her rump or belly rests on what is under her; her head
  // never goes into it; a paw that should stand on it stands on it, and no paw goes through it. Soft things (the
  // bed, the sofa) give a little under her weight.
  private gravity(walk: number, down: number, sit: number) {
    const rest = this.perch?.soft && this.y > 0.01 ? -0.012 : -0.003;
    this.root.updateMatrixWorld(true);
    this.inv.copy(this.root.matrixWorld).invert();
    const bodyLow = () => Math.min(this.low(this.body, 0, 0, 0.1, 0.068), this.low(this.body, 0, 0, -0.1, 0.068));
    // 1. the body: pulled down onto the ground as much as she sits or lies, and never into it
    const b = bodyLow();
    let dy = (rest - b) * Math.max(down, sit);
    if (b + dy < rest) dy = rest - b;
    if (Math.abs(dy) > 1e-4) { this.torso.position.y += dy; this.torso.updateMatrixWorld(true); }
    // 2. the head (skull and muzzle) stays on top of the ground
    const h = this.head;
    let hl = Math.min(this.low(h, 0, 0, 0, 0.066, 1.05, 0.92, 0.95), this.low(h, 0, -0.022, 0.052, 0.032, 1.3, 0.8, 0.8));
    if (down > 0.2) { this.hb.setFromObject(h, true); hl = this.hb.min.y - this.root.matrixWorld.elements[13]; }
    if (hl < rest) { h.position.y += rest - hl; h.updateMatrixWorld(true); }
    // 3. the paws: standing or sitting still, each one rests on the ground; walking or lying, none goes into it.
    // A leg is swung to fix its height; one that is nearly upright (a sitting cat's front legs) is shortened or
    // lengthened instead, since swinging it would barely change its height
    const plant = (1 - walk) * (1 - down);
    for (const L of this.legs) {
      const paw = L.g.children[1];
      const e = this.low(paw, 0, 0, 0, 0.024) - rest; // + floating, - sunk in
      const want = e < 0 ? e : e * plant;
      if (Math.abs(want) < 0.002) continue;
      const rx = L.g.rotation.x;
      L.g.rotation.x = rx + 0.05; L.g.updateMatrixWorld(true);
      const slope = (this.low(paw, 0, 0, 0, 0.024) - rest - e) / 0.05;
      if (Math.abs(slope) > 0.04) L.g.rotation.x = rx - THREE.MathUtils.clamp(want / slope, -0.6, 0.6);
      else {
        L.g.rotation.x = rx;
        const s0 = L.g.scale.y;
        L.g.scale.y = s0 + 0.1; L.g.updateMatrixWorld(true);
        const ss = (this.low(paw, 0, 0, 0, 0.024) - rest - e) / 0.1;
        L.g.scale.y = Math.abs(ss) > 0.02 ? THREE.MathUtils.clamp(s0 - want / ss, 0.75, 1.6) : s0;
      }
      L.g.updateMatrixWorld(true);
    }
  }

  private go(W: CatWorld, x: number, z: number) {
    const r = this.root.position;
    this.path = W.path(r.x, r.z, x, z);
    this.poseT = 'stand';
  }

  // what to do now, from what he is doing
  private decide(W: CatWorld) {
    this.next = W.t + 2 + Math.random() * 2;
    const a = W.avatar, r = this.root.position;
    let plan = 'follow';
    if (W.activity === 'sleep' && W.lying) plan = 'bed';
    else if (W.activity === 'tv' || W.activity === 'sit') plan = 'couch';
    else if (W.activity === 'type') plan = 'desk';
    else if (W.activity === 'cook') plan = 'beg';
    else if (W.activity === 'eat') plan = 'table';
    if (plan === this.plan && (this.path.length || this.jump)) return;
    if (plan === this.plan && plan !== 'follow') return;
    this.look.set(a.x, 0.9, a.z);
    const perch = this.perches[plan];
    if (perch) {
      this.plan = plan;
      if (this.perch === perch) return;
      this.leavePerch(W, () => this.go(W, perch.fromX, perch.fromZ));
      this.perch = perch;
      return;
    }
    // on the floor: beg by the stove, sit by the table, or keep near him / wander
    this.plan = plan;
    this.leavePerch(W, () => {
      if (plan === 'beg') this.go(W, 9.75, 1.55);
      else if (plan === 'table') this.go(W, 10.25, 3.95); // by the round table, across from his stool
      else {
        const d = Math.hypot(a.x - r.x, a.z - r.z);
        if (d > 1.5 || Math.random() < 0.25) {
          // somewhere near him, never right under his feet
          for (let i = 0; i < 8; i++) {
            const ang = Math.random() * Math.PI * 2, rad = 0.7 + Math.random() * 0.6;
            const x = a.x + Math.sin(ang) * rad, z = a.z + Math.cos(ang) * rad;
            if (W.free(x, z)) { this.go(W, x, z); return; }
          }
        } else this.poseT = Math.random() < 0.6 ? 'sit' : 'loaf';
      }
    });
  }

  private leavePerch(W: CatWorld, then: () => void) {
    const p = this.perch;
    if (p && this.y > 0.01) {
      this.perch = null;
      this.poseT = 'stand';
      this.jump = { t: 0, dur: 0.45, from: this.root.position.clone(), to: new THREE.Vector3(p.fromX, 0, p.fromZ), then: () => { this.y = 0; then(); } };
      return;
    }
    this.perch = null;
    then();
  }

  private arrived(W: CatWorld) {
    const p = this.perch;
    if (p && this.y < 0.01) {
      // at the foot of the furniture: jump up
      this.jump = { t: 0, dur: 0.5, from: this.root.position.clone(), to: new THREE.Vector3(p.x, p.y, p.z), then: () => {
        this.y = p.y;
        this.root.rotation.y = (p.face * Math.PI) / 180;
        this.poseT = p.pose;
      } };
      return;
    }
    this.poseT = this.plan === 'beg' || this.plan === 'table' ? 'sit' : Math.random() < 0.5 ? 'sit' : 'loaf';
    this.look.set(W.avatar.x, 0.9, W.avatar.z);
    const r = this.root;
    r.rotation.y = Math.atan2(W.avatar.x - r.position.x, W.avatar.z - r.position.z);
  }
}
