// The avatar: the body and skeleton of Quaternius' Universal Base Characters (CC0) with a head, hair and skin of his own
// (face.ts), clothes tailored for him (clothes.ts), and the Universal Animation Library (CC0) clips plus hand-made moves.
import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

import { Wardrobe } from './clothes';
import { Drape } from './drapes';
import { Face, Looks, skinMaterial } from './face';
import { Rig, benchClip, idleClip, lieClip, reachClip, restHand, shakeClip, sitBackClip, soleProbe, walkClip } from './moves';

export type Body = 'm' | 'f';
export type Top = 'tee' | 'longsleeve' | 'hoodie' | 'tank' | 'polo';
export type Bottom = 'jeans' | 'chinos' | 'shorts' | 'joggers';
export type HumanLook = {
  body: Body;
  skin: string;
  hair: string; // a hair model name, or 'none'
  hairColor: string;
  beard: string; // a beard model name, or 'none'
  top: Top;
  topColor: string;
  bottom: Bottom;
  bottomColor: string;
  shoes: string; // colour
  sole: string;
  head: number; // kept from older saved looks; the head now has one natural size (HEAD)
};

export type Sources = {
  bodies: Record<Body, THREE.Object3D>;
  clips: THREE.AnimationClip[];
  moves: Record<Body, { clips: THREE.AnimationClip[]; hand: Map<string, THREE.Quaternion> }>; // made for each body's own bones
  clothes: Wardrobe;
  looks: Looks;
};
// the skeleton's head is a little small for the body it carries
const HEAD = 1.07;

// Body landmarks in the bind (T) pose, in metres.
function landmarks(mesh: THREE.SkinnedMesh) {
  mesh.updateMatrixWorld(true);
  const bones = mesh.skeleton.bones;
  const at = (n: string) => { const b = bones.find((x) => x.name === n); return b ? new THREE.Vector3().setFromMatrixPosition(b.matrixWorld) : new THREE.Vector3(); };
  return { sh: at('upperarm_l'), el: at('lowerarm_l'), wr: at('hand_l'), hip: at('pelvis'), kn: at('calf_l'), an: at('foot_l'), ball: at('ball_l'), neck: at('neck_01'), sp3: at('spine_03') };
}

function mergeTwo(a: THREE.BufferGeometry, b: THREE.BufferGeometry) {
  const g = new THREE.BufferGeometry();
  for (const n of ['position', 'normal', 'color']) {
    const x = a.getAttribute(n) as THREE.BufferAttribute, y = b.getAttribute(n) as THREE.BufferAttribute;
    const arr = new Float32Array(x.count * 3 + y.count * 3);
    for (let i = 0; i < x.count; i++) { arr[i * 3] = x.getX(i); arr[i * 3 + 1] = x.getY(i); arr[i * 3 + 2] = x.getZ(i); }
    const o = x.count * 3;
    for (let i = 0; i < y.count; i++) { arr[o + i * 3] = y.getX(i); arr[o + i * 3 + 1] = y.getY(i); arr[o + i * 3 + 2] = y.getZ(i); }
    g.setAttribute(n, new THREE.BufferAttribute(arr, 3));
  }
  if (a.index && b.index) {
    const n = a.getAttribute('position').count;
    g.setIndex([...Array.from(a.index.array), ...Array.from(b.index.array, (i) => i + n)]);
  }
  return g;
}

// one foot's hold on the floor: where the ball of the foot is planted, its heading, and a step under way
type Foot = {
  lock: THREE.Vector3; yaw: number; w: number; down: boolean; off: THREE.Vector3; offYaw: number;
  step: null | { t: number; dur: number; p0: THREE.Vector3; y0: number; p1: THREE.Vector3 | null; y1: number; lift: number; started: boolean; rel?: THREE.Vector3; ry0?: number };
};
const newFoot = (): Foot => ({ lock: new THREE.Vector3(), yaw: 0, w: 0, down: false, off: new THREE.Vector3(), offYaw: 0, step: null });
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const _Y = new THREE.Vector3(0, 1, 0);
const _m4 = new THREE.Matrix4(), _m3 = new THREE.Matrix4();
const [_ab, _tg, _h, _k, _a, _b, _rel, _at, _dv, _pl, _k2, _u1, _u2] = Array.from({ length: 13 }, () => new THREE.Vector3());
const _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _qF = new THREE.Quaternion(), _qY = new THREE.Quaternion(), _qC = new THREE.Quaternion(), _qd = new THREE.Quaternion(), _qp = new THREE.Quaternion();
// world rotation of a bone (the skeleton carries no scale below the head)
function worldQ(o: THREE.Object3D, out: THREE.Quaternion) { _m3.extractRotation(o.matrixWorld); return out.setFromRotationMatrix(_m3); }
// rotate a bone so that a world direction 'from' (measured now) points along 'to'
function turnBone(bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) {
  if (from.lengthSq() < 1e-10 || to.lengthSq() < 1e-10) return;
  _qd.setFromUnitVectors(from.normalize(), to.normalize());
  worldQ(bone, _qC);
  _qd.multiply(_qC);
  if (bone.parent) { worldQ(bone.parent, _qp); bone.quaternion.copy(_qp.invert().multiply(_qd)); }
  else bone.quaternion.copy(_qd);
}

export class Human {
  root = new THREE.Group();
  model!: THREE.Object3D;
  body!: THREE.SkinnedMesh;
  mixer!: THREE.AnimationMixer;
  actions = new Map<string, THREE.AnimationAction>();
  current: THREE.AnimationAction | null = null;
  bones = new Map<string, THREE.Bone>();
  look!: HumanLook;
  extras: THREE.Object3D[] = [];
  constructor(private src: Sources, look: HumanLook) {
    this.setLook(look);
  }

  /** called after a new look appears that had to be fetched first */
  onDressed: (() => void) | null = null;
  private wanted: HumanLook | null = null;
  setLook(look: HumanLook) {
    const kinds = [look.bottom, look.top], C = this.src.clothes, K = this.src.looks;
    this.wanted = null;
    if (!C.has(look.body, kinds) || !K.has(look)) {
      // the clothes or the hair are on their way: he keeps what he has on (or stays out of sight) until they are here
      this.wanted = look;
      const get = () => Promise.all([C.load(look.body, kinds), K.load(look)]);
      get().catch(get).then(() => { if (this.wanted === look) { this.setLook(look); this.root.visible = true; this.onDressed?.(); } }, () => { this.wanted = null; });
      if (!this.model) this.root.visible = false;
      return;
    }
    const prevClip = this.current?.getClip().name;
    if (this.model) {
      const old = this.model;
      this.root.remove(old); this.mixer.stopAllAction();
      // what was made only for the old look leaves the graphics memory, once the new one is on screen
      setTimeout(() => old.traverse((o) => { const m = o as THREE.SkinnedMesh; if (!m.isMesh) return; if (m.geometry.userData.own) m.geometry.dispose(); (m.material as THREE.Material).dispose(); if (m.isSkinnedMesh) m.skeleton.dispose(); }), 1500);
    }
    this.look = look;
    // build in a neutral frame: the clothes and shoes are measured from the bind pose
    const keep = { p: this.root.position.clone(), q: this.root.quaternion.clone(), s: this.root.scale.clone() };
    this.root.position.set(0, 0, 0);
    this.root.quaternion.identity();
    this.root.scale.set(1, 1, 1);
    this.root.updateMatrixWorld(true);
    const model = skClone(this.src.bodies[look.body]);
    this.model = model;
    this.root.add(model);
    model.updateMatrixWorld(true);
    let body: THREE.SkinnedMesh | null = null;
    model.traverse((o) => {
      const m = o as THREE.SkinnedMesh;
      if (!m.isSkinnedMesh) return;
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      body = m;
    });
    this.body = body!;
    this.body.skeleton.bones.forEach((b) => this.bones.set(b.name, b));
    this.body.material = skinMaterial(K.t(`body_${look.body}_c`), K.t(`body_${look.body}_n`), look, false);
    this.face = new Face(this.body, this.bones.get('Head')!, K, look);
    this.mouth = this.face.mouthAt(K, look.body);
    this.eyesMid = this.face.eyesAt(K, look.body);
    this.measureHand();
    // clothes grown from the body
    const L = landmarks(this.body);
    // which way the face and the chest point, in the Head and spine_03 bones' own frames (he faces +z when built)
    for (const [n, out] of [['Head', this.headFwd], ['spine_03', this.chestFwd]] as const) { const b = this.bones.get(n); if (b) out.set(0, 0, 1).applyQuaternion(worldQ(b, new THREE.Quaternion()).invert()); }
    this.faceQ.copy(worldQ(this.bones.get('Head')!, new THREE.Quaternion())).invert();
    const sole = new THREE.Color(look.sole), upper = new THREE.Color(look.shoes);
    const worn = [C.wear(this.body, look.body, look.bottom, look.bottomColor, look.top), C.wear(this.body, look.body, look.top, look.topColor)];
    this.body.parent!.add(...worn);
    this.nets.forEach((n) => n.dispose());
    this.nets = worn.map((w) => w.userData.drape as Drape);
    C.cover(this.body, look.body, kinds);
    this.addSneakers(L, upper, sole);
    for (const sd of ['l', 'r'] as const) { const b = this.bones.get('ball_' + sd); if (b) this.ballRest[sd].copy(b.quaternion); }
    this.bones.get('Head')?.scale.setScalar(HEAD);
    this.root.position.copy(keep.p);
    this.root.quaternion.copy(keep.q);
    this.root.scale.copy(keep.s);
    // animation
    this.mixer = new THREE.AnimationMixer(model);
    this.actions.clear();
    for (const clip of [...this.src.clips, ...this.src.moves[look.body].clips]) this.actions.set(clip.name, this.mixer.clipAction(clip));
    this.current = null;
    this.measureWalk();
    this.feetReset();
    // his clothes were hung on him in his calm stand
    this.play('Idle_Calm', 0); this.mixer.update(0); this.root.updateMatrixWorld(true);
    this.nets.forEach((n) => n.learn());
    this.play(prevClip || 'Idle_Calm', 0);
  }

  // ---- feet that stick ----
  // The walk clip is in place (no root motion): its stance foot travels backwards under the body at the speed the
  // clip "walks". Measured once here, so the game can play it exactly as fast as he really moves.
  walkSpeed = 0.98; // m/s covered by Walk_Loop at timeScale 1 (measured from the stance foot)
  private shortSpeed = 0.5; // the same for Walk_Short
  contactY = 0.022; // a ball bone lower than this (above the floor) is planted
  standY = 0.0155; // height of the ball bone above the floor with the foot flat (from the walk's stance)
  private flatQ = { l: new THREE.Quaternion(), r: new THREE.Quaternion() }; // a flat foot, relative to him
  private stance = { l: new THREE.Vector3(0.09, 0, 0.2), r: new THREE.Vector3(-0.09, 0, 0.2) }; // idle ball spots, his frame
  private kneeFwd = { l: new THREE.Vector3(0, 0, 1), r: new THREE.Vector3(0, 0, 1) }; // knee direction, thigh space
  private measureWalk() {
    const act = this.actions.get('Walk_Loop'), ball = this.bones.get('ball_l');
    if (!act || !ball) return;
    const dur = act.getClip().duration, N = 72, ys: number[] = [], zs: number[] = [];
    act.reset(); act.setEffectiveWeight(1); act.play();
    this.root.updateMatrixWorld(true);
    const inv = this.root.matrixWorld.clone().invert(), p = new THREE.Vector3();
    const rootQi = this.root.getWorldQuaternion(new THREE.Quaternion()).invert();
    const flatAt = { l: 9, r: 9 }, bend = { l: 0, r: 0 };
    for (let i = 0; i <= N; i++) {
      act.time = (dur * i) / N;
      this.mixer.update(0);
      this.root.updateMatrixWorld(true);
      p.setFromMatrixPosition(ball.matrixWorld).applyMatrix4(inv);
      ys.push(p.y); zs.push(p.z);
      for (const s of ['l', 'r'] as const) {
        const b = this.bones.get('ball_' + s), f = this.bones.get('foot_' + s), th = this.bones.get('thigh_' + s), ca = this.bones.get('calf_' + s);
        if (!b || !f || !th || !ca) continue;
        // mid-stance (the ball right under the hip): the foot lies flat; keep that as the standing foot
        const q = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv);
        if (q.y < 0.03 && Math.abs(q.z) < flatAt[s]) { flatAt[s] = Math.abs(q.z); worldQ(f, this.flatQ[s]).premultiply(rootQi); }
        // the deepest knee bend: which way the knee points, in the thigh's own frame (the knee is a hinge)
        const h = new THREE.Vector3().setFromMatrixPosition(th.matrixWorld), k = new THREE.Vector3().setFromMatrixPosition(ca.matrixWorld);
        const ad = new THREE.Vector3().setFromMatrixPosition(f.matrixWorld).sub(h).normalize();
        const kd = k.sub(h); kd.addScaledVector(ad, -kd.dot(ad));
        if (kd.length() > bend[s]) { bend[s] = kd.length(); this.kneeFwd[s].copy(kd.normalize().applyQuaternion(worldQ(th, new THREE.Quaternion()).invert())); }
      }
    }
    act.stop();
    const lo = Math.min(...ys), v: number[] = [];
    this.standY = lo + 0.0005;
    // flat stance: both samples on the floor; the foot moves backwards at the walking speed
    for (let i = 1; i <= N; i++) if (ys[i] < lo + 0.003 && ys[i - 1] < lo + 0.003) v.push(-(zs[i] - zs[i - 1]) / (dur / N));
    v.sort((a, b) => a - b);
    const med = v.length ? v[v.length >> 1] : 0;
    if (med > 0.3 && med < 3) this.walkSpeed = med;
    const b = this.actions.get('Walk_Short');
    if (b) {
      b.reset(); b.setEffectiveWeight(1); b.play();
      const z: number[] = [], y: number[] = [], w: number[] = [];
      for (let i = 0; i <= N; i++) { b.time = (dur * i) / N; this.mixer.update(0); this.root.updateMatrixWorld(true); p.setFromMatrixPosition(ball.matrixWorld).applyMatrix4(inv); z.push(p.z); y.push(p.y); }
      for (let i = 1; i <= N; i++) if (y[i] < lo + 0.004 && y[i - 1] < lo + 0.004) w.push(-(z[i] - z[i - 1]) / (dur / N));
      w.sort((m, n) => m - n); if (w.length && w[w.length >> 1] > 0.15) this.shortSpeed = w[w.length >> 1];
      b.stop();
    }
    this.contactY = lo + 0.0065;
    // where the balls of the feet stand in the calm idle, relative to him
    const idle = this.actions.get('Idle_Calm');
    if (!idle) return;
    idle.reset(); idle.setEffectiveWeight(1); idle.play(); idle.time = 0; this.mixer.update(0); this.root.updateMatrixWorld(true);
    for (const sd of ['l', 'r'] as const) { const b = this.bones.get('ball_' + sd); if (b) this.stance[sd].setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv).setY(0); }
    idle.stop();
  }
  /** 0/1 set by the world each frame: plant and hold the feet (walking or standing on the floor) */
  footOn = 0;
  /** standing still (or stepping round on the spot): both feet count as planted, even mid-blend */
  footHold = false;
  private footK = 0;
  private ballRest = { l: new THREE.Quaternion(), r: new THREE.Quaternion() };
  private idleW = 0;
  feet: Record<'l' | 'r', Foot> = { l: newFoot(), r: newFoot() };
  private lastRoot = new THREE.Vector3();
  private lastYaw = 0;
  private settleWait = 0;
  private wasHold = false;
  /** a foot is in the middle of a step (finish it before walking off) */
  stepping() { return !!(this.feet.l.step?.started || this.feet.r.step?.started); }
  feetReset() {
    for (const s of ['l', 'r'] as const) { const F = this.feet[s]; F.w = 0; F.down = false; F.step = null; }
    this.settleWait = 0.15;
  }
  /** step round on the spot to face yaw1 over dur seconds: the foot on the turning side first, then the other */
  turnSteps(yaw1: number, dur: number) {
    const r = this.root, yaw = r.rotation.y, d = wrapA(yaw1 - yaw);
    // placed somewhere new just now (before this frame's feet ran): forget the old footholds first
    if (r.position.distanceTo(this.lastRoot) > 0.3 || Math.abs(wrapA(yaw - this.lastYaw)) > 0.7) this.feetReset();
    this.lastRoot.copy(r.position); this.lastYaw = yaw; // planned from here: not a jump
    r.updateMatrixWorld(true);
    _m4.copy(r.matrixWorld).invert();
    const lead: 'l' | 'r' = d > 0 ? 'l' : 'r', trail = lead === 'l' ? 'r' : 'l';
    // the lead foot lifts once the stand has blended in a little (it may still be coming down from a walking step)
    const sd = dur * 0.5;
    for (const [s, t0] of [[lead, -dur * 0.12], [trail, -dur * 0.44]] as const) {
      // where that foot stands in his calm stance, at the new heading
      const p1 = this.stance[s].clone().applyAxisAngle(_Y, yaw1).add(r.position);
      this.feet[s].step = { t: t0, dur: sd, p0: new THREE.Vector3(), y0: 0, p1, y1: yaw1, lift: 0.06, started: false };
    }
  }
  private footStep(s: 'l' | 'r', F: Foot, ab: THREE.Vector3, yaw: number, dt: number) {
    const S = F.step!;
    S.t += dt;
    if (S.t < 0) return 0;
    if (!S.started) {
      // start from exactly where the foot is shown (its hold may be partly let go)
      S.started = true;
      if (F.w > 0.001) { S.p0.copy(F.lock); S.y0 = F.yaw; } else { S.p0.copy(ab); S.y0 = yaw; }
      // a step round on the spot swings in an arc about him (in his own turning frame), not straight under him
      S.rel = S.p0.clone().sub(this.root.position).applyAxisAngle(_Y, -yaw); S.ry0 = yaw;
    }
    // the foot lifts first, travels, and sets down last (moving it along the floor read as a slide)
    const u = Math.min(1, S.t / S.dur), ue = THREE.MathUtils.clamp((u - 0.12) / 0.76, 0, 1), e = ue * ue * (3 - 2 * ue);
    if (S.p1 && S.rel && S.ry0 !== undefined) {
      const relEnd = _u2.copy(S.p1).sub(this.root.position).applyAxisAngle(_Y, -S.y1);
      const th = S.ry0 + wrapA(S.y1 - S.ry0) * e;
      F.lock.copy(S.rel).lerp(relEnd, e).applyAxisAngle(_Y, th).add(this.root.position).setY(0);
      F.yaw = S.y0 + wrapA(S.y1 - S.y0) * e;
      F.w = 1; F.down = true;
      if (u >= 1) { F.step = null; this.settleWait = 0.06; }
      const sn = Math.sin(Math.PI * u);
      return S.lift * sn * sn;
    }
    // a step with no fixed target goes to his calm stance (standing) or to where the clip has the foot
    if (!S.p1 && this.footHold) _tg.copy(this.stance[s]).applyAxisAngle(_Y, yaw).add(this.root.position); else _tg.copy(ab);
    const p1x = S.p1 ? S.p1.x : _tg.x, p1z = S.p1 ? S.p1.z : _tg.z, y1 = S.p1 ? S.y1 : yaw;
    F.lock.set(S.p0.x + (p1x - S.p0.x) * e, 0, S.p0.z + (p1z - S.p0.z) * e);
    F.yaw = S.y0 + wrapA(y1 - S.y0) * e;
    F.w = 1;
    F.down = true;
    if (u >= 1) { F.step = null; this.settleWait = 0.06; }
    const sn = Math.sin(Math.PI * u);
    return S.lift * sn * sn; // eases off the floor and back onto it
  }
  private stepFeet(dt: number) {
    this.footK += (this.footOn - this.footK) * (1 - Math.exp(-dt / 0.22)); // feet take hold / let go gently
    const r = this.root, yaw = r.rotation.y;
    // a jump of the whole body (placed somewhere new, out of the car): the old footholds mean nothing
    const dYaw = wrapA(yaw - this.lastYaw);
    const jumped = r.position.distanceTo(this.lastRoot) > 0.3 || Math.abs(dYaw) > 0.7;
    this.lastRoot.copy(r.position); this.lastYaw = yaw;
    // when he turns, a planted foot pivots on its ball (the ball stays put, the leg never winds up): fully while
    // walking round a bend; by half while standing until its own step comes (stepping round on the spot)
    if (jumped || (this.footOn === 0 && this.footK < 0.003)) { this.feetReset(); if (this.footOn === 0) { this.footK = 0; return; } }
    r.updateMatrixWorld(true);
    if (this.footHold && !this.wasHold) this.settleWait = Math.max(this.settleWait, 0.12);
    this.wasHold = this.footHold;
    for (const s of ['l', 'r'] as const) {
      const F = this.feet[s], B = this.bones.get('ball_' + s);
      if (!B) continue;
      const ab = _ab.setFromMatrixPosition(B.matrixWorld);
      let lift = 0, stepping = false;
      // a step still waiting for its turn leaves the foot to the usual hold below
      if (F.step) { lift = this.footStep(s, F, ab, yaw, dt); stepping = !F.step || F.step.started; }
      if (stepping) { /* the step places the foot */ }
      // planted or not: by the height the foot is put at (the idle pose's own feet hang in the air, pointed)
      // standing (footHold) keeps a planted foot planted, but never freezes one that is mid-swing (a walk cut short):
      // that one follows the blend until it comes down
      else if ((this.footHold && F.down) || ab.y + (r.position.y + this.standY - ab.y) * this.idleW - r.position.y < this.contactY) {
        // planted: F.lock/F.yaw already hold where the foot is shown (or, fully let go, it lands where the clip has it)
        if (!F.down && F.w < 0.001) { F.lock.copy(ab); F.yaw = yaw; }
        else if (F.down) F.yaw += dYaw * (!this.footHold ? 1 : F.step && !F.step.started ? 0.5 : 0);
        F.down = true;
        F.w = 1;
      } else {
        // lift-off: keep the foot's offset from where the clip has it and let that offset fade over the swing
        // (fading toward a fixed world point jerked the foot backwards first)
        if (F.down) { F.off.set(F.lock.x - ab.x, 0, F.lock.z - ab.z); F.offYaw = wrapA(F.yaw - yaw); F.down = false; }
        F.w = Math.max(0, F.w - dt / 0.4); // may still be under way at the next touch-down: it lands where it is shown
        const kw = F.w * F.w * (3 - 2 * F.w);
        F.lock.set(ab.x + F.off.x * kw, 0, ab.z + F.off.z * kw);
        F.yaw = yaw + F.offYaw * kw;
      }
      const k = stepping ? 1 : F.w * F.w * (3 - 2 * F.w);
      // standing in the calm idle: the foot flat on the floor (that pose's own feet point down, in the air)
      const flat = this.idleW;
      if (k < 0.001 && lift === 0 && flat < 0.001) continue;
      const T = this.bones.get('thigh_' + s)!, C = this.bones.get('calf_' + s)!, Fb = this.bones.get('foot_' + s)!;
      _q0.copy(T.quaternion); _q1.copy(C.quaternion); _q2.copy(Fb.quaternion);
      const fy = ab.y + (r.position.y + this.standY - ab.y) * flat;
      if (F.w > 0.001 || stepping) _tg.set(F.lock.x, fy + lift, F.lock.z); else _tg.set(ab.x, fy + lift, ab.z);
      const turn = F.w > 0.001 || stepping ? wrapA(F.yaw - yaw) : 0;
      // the sole never goes into the floor: as he will hold the foot, how far below the ball its lowest point lies
      const S = this.sole[s];
      if (S.length) {
        _qp.copy(r.quaternion).multiply(this.flatQ[s]); _qd.copy(worldQ(Fb, _qF)).slerp(_qp, flat); _qY.setFromAxisAngle(_Y, turn).multiply(_qd);
        _qC.copy(B.quaternion).multiply(_qp.copy(this.ballRest[s]).invert()); // how far the toes are bent
        let lo = 9;
        S.forEach((q, i) => { _u1.copy(q).sub(B.position); if (i === 2) _u1.applyQuaternion(_qC); lo = Math.min(lo, _u1.applyQuaternion(_qY).y); });
        _tg.y = Math.max(_tg.y, r.position.y + 0.001 - lo);
      }
      this.legIK(s, _tg, turn, flat);
      // fade the whole correction in and out with the feet (no snap when a seat, the bed or a clip takes the legs)
      if (this.footK < 0.999) {
        T.quaternion.copy(_q0.slerp(T.quaternion, this.footK)); C.quaternion.copy(_q1.slerp(C.quaternion, this.footK)); Fb.quaternion.copy(_q2.slerp(Fb.quaternion, this.footK));
        T.updateMatrixWorld(true);
      }
    }
    // standing still: a foot left out of place (after a stop, a turn of the body) steps back under him, one at a time
    if (this.footHold && this.footK > 0.8 && !this.feet.l.step && !this.feet.r.step) {
      this.settleWait -= dt;
      if (this.settleWait <= 0) {
        let best: 'l' | 'r' | null = null, bestE = 1;
        for (const s of ['l', 'r'] as const) {
          const F = this.feet[s], B = this.bones.get('ball_' + s);
          if (!B) continue;
          const ab = _ab.copy(this.stance[s]).applyAxisAngle(_Y, yaw).add(r.position);
          const e = Math.max(Math.hypot(F.lock.x - ab.x, F.lock.z - ab.z) / 0.03, Math.abs(wrapA(F.yaw - yaw)) / 0.22);
          if (e > bestE) { bestE = e; best = s; }
        }
        if (best) this.feet[best].step = { t: 0, dur: 0.46, p0: new THREE.Vector3(), y0: 0, p1: null, y1: 0, lift: 0.04, started: false };
      }
    }
  }
  // two-bone leg IK: the ball of the foot to a world point, the foot turned about the vertical by yawOff
  private legIK(s: 'l' | 'r', ball: THREE.Vector3, yawOff: number, flat: number) {
    const T = this.bones.get('thigh_' + s), C = this.bones.get('calf_' + s), F = this.bones.get('foot_' + s), B = this.bones.get('ball_' + s);
    if (!T || !C || !F || !B) return;
    const h = _h.setFromMatrixPosition(T.matrixWorld), k = _k.setFromMatrixPosition(C.matrixWorld);
    const a = _a.setFromMatrixPosition(F.matrixWorld), b = _b.setFromMatrixPosition(B.matrixWorld);
    worldQ(F, _qF);
    // the foot's new world orientation: the clip's (or flat on the floor, by 'flat'), turned about the vertical by yawOff
    _qY.setFromAxisAngle(_Y, yawOff);
    _qp.copy(this.root.quaternion).multiply(this.flatQ[s]);
    _qd.copy(_qF).slerp(_qp, flat);
    const rel = _rel.subVectors(b, a).applyQuaternion(_qC.copy(_qF).invert()).applyQuaternion(_qd).applyQuaternion(_qY);
    _qY.multiply(_qd); // full target orientation
    const at = _at.subVectors(ball, rel);
    const la = k.distanceTo(h), lb = a.distanceTo(k);
    const dv = _dv.subVectors(at, h), len = dv.length();
    if (len < 1e-4) return;
    // the clip's own stretch is always right (no correction gives the clip back exactly); past it the leg eases toward
    // straight instead of snapping there (near straight, a centimetre turns the knee by 18°)
    const len0 = a.distanceTo(h), room = Math.max(0.0008, la + lb - 0.0012 - len0);
    const dist = len <= len0 ? Math.max(0.08, len) : len0 + room * (1 - Math.exp(-(len - len0) / room));
    const dir = dv.multiplyScalar(1 / len);
    // the knee points where the clip's thigh says it does (the knee is a hinge fixed in the thigh): smooth through
    // every blend, defined even for a straight leg (the knee position's offset is noise there), and a zero
    // correction gives back the clip. Never from the foot's pitch (a foot pointing down at toe-off flipped it).
    const pole = _pl.copy(this.kneeFwd[s]).applyQuaternion(worldQ(T, _qp));
    pole.addScaledVector(dir, -pole.dot(dir));
    if (pole.lengthSq() < 1e-8) { const hd = this.root.rotation.y + yawOff; pole.set(Math.sin(hd), 0, Math.cos(hd)).addScaledVector(dir, -Math.sin(hd) * dir.x - Math.cos(hd) * dir.z); }
    pole.normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), hh = Math.sqrt(Math.max(0, la * la - x * x));
    const k2 = _k2.copy(h).addScaledVector(dir, x).addScaledVector(pole, hh);
    turnBone(T, _u1.subVectors(k, h), _u2.subVectors(k2, h));
    T.updateMatrixWorld(true);
    const k3 = _k.setFromMatrixPosition(C.matrixWorld), a3 = _a.setFromMatrixPosition(F.matrixWorld);
    const tgt = _at.copy(h).addScaledVector(dir, dist);
    turnBone(C, _u1.subVectors(a3, k3), _u2.subVectors(tgt, k3));
    C.updateMatrixWorld(true);
    // the foot takes its target world orientation (_qY; turnBone does not touch it)
    worldQ(C, _qC);
    F.quaternion.copy(_qC.invert().multiply(_qY));
    F.updateMatrixWorld(true);
  }

  // Sneakers, measured from the foot itself: every vertex that moves with the foot gives the shoe its length,
  // width and toe-box height, so the shoe hugs the foot. Built in the bind space and hung on the foot and its toes.
  footCut = 0.06;
  sole: Record<'l' | 'r', THREE.Vector3[]> = { l: [], r: [] };
  shoes: Partial<Record<'l' | 'r', THREE.Mesh>> = {};
  private addSneakers(_L: ReturnType<typeof landmarks>, upper: THREE.Color, sole: THREE.Color) {
    const body = this.body, src = this.src.clothes.shoe;
    if (!src) return;
    const geo = body.geometry;
    const pos = geo.getAttribute('position') as THREE.BufferAttribute, si = geo.getAttribute('skinIndex') as THREE.BufferAttribute, sw = geo.getAttribute('skinWeight') as THREE.BufferAttribute;
    const bones = body.skeleton.bones, inv = body.skeleton.boneInverses;
    const bindAt = (i: number) => new THREE.Vector3().setFromMatrixPosition(inv[i].clone().invert());
    // its parts: leather, sole, heel tab, laces, lining, stitching
    const lum = upper.r * 0.3 + upper.g * 0.59 + upper.b * 0.11, black = new THREE.Color('#000000'), white = new THREE.Color('#f3f1ec');
    const tint = [upper, sole, lum > 0.55 ? new THREE.Color('#2c4a7c') : upper.clone().lerp(white, 0.75), lum > 0.6 ? white : upper.clone().lerp(white, 0.85), upper.clone().lerp(new THREE.Color('#8d8a86'), 0.6).multiplyScalar(0.55), upper.clone().lerp(black, lum > 0.4 ? 0.45 : 0.3)];
    const LEN = 0.294, HEEL = 0.061; // the model's length; the foot below this height is inside the shoe
    let cut = 0;
    for (const side of ['l', 'r'] as const) {
      const fi = bones.findIndex((b) => b.name === 'foot_' + side), bi = bones.findIndex((b) => b.name === 'ball_' + side);
      if (fi < 0 || bi < 0) continue;
      const own = new Set<number>();
      bones.forEach((b, i) => { if (/^(foot|ball)/.test(b.name) && b.name.endsWith('_' + side)) own.add(i); });
      const A = bindAt(fi), B = bindAt(bi), f = new THREE.Vector3(B.x - A.x, 0, B.z - A.z).normalize(), r = new THREE.Vector3().crossVectors(f, _Y).normalize();
      // how long this foot is, heel to toe
      let lo = Infinity, hi = -Infinity;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        let w = 0;
        for (let k = 0; k < 4; k++) if (own.has(si.getComponent(i, k))) w += sw.getComponent(i, k);
        if (w < 0.5) continue;
        v.fromBufferAttribute(pos, i).applyMatrix4(body.bindMatrix);
        const s = (v.x - A.x) * f.x + (v.z - A.z) * f.z;
        lo = Math.min(lo, s); hi = Math.max(hi, s);
      }
      if (!isFinite(lo)) continue;
      lo -= 0.011; hi += 0.013;
      const k = (hi - lo) / LEN, out = side === 'r' ? 1 : -1; // the model is a right shoe; the left one is its mirror
      const at = (x: number, y: number, q: number) => new THREE.Vector3(A.x + f.x * (lo + x * k) + r.x * q * out * k, y * k, A.z + f.z * (lo + x * k) + r.z * q * out * k);
      const p0 = src.getAttribute('position'), n0 = src.getAttribute('normal'), c0 = src.getAttribute('_c'), n = p0.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
      const o = at(0, 0, 0), long = this.look.bottom !== 'shorts';
      for (let i = 0; i < n; i++) {
        const q = at(p0.getX(i), p0.getY(i), p0.getZ(i)), up = long ? 0.13 * THREE.MathUtils.smoothstep(q.y, 0.062, 0.092) : 0; // (under a trouser leg the shoe's top draws in, so it never shows through)
        q.x += (A.x - q.x) * up; q.z += (A.z + f.z * 0.02 - q.z) * up; q.toArray(P, i * 3);
        at(n0.getX(i), n0.getY(i), n0.getZ(i)).sub(o).normalize().toArray(N, i * 3);
        tint[Math.min(5, Math.round(c0.getX(i)))].toArray(C, i * 3);
      }
      const g = new THREE.BufferGeometry(), idx = Array.from(src.index!.array);
      if (out < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
      g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(idx); g.userData.own = true;
      // it bends where his toes bend, as he rolls over them
      const SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4), bend = (B.x - A.x) * f.x + (B.z - A.z) * f.z;
      for (let i = 0; i < n; i++) { const w = THREE.MathUtils.smoothstep((P[i * 3] - A.x) * f.x + (P[i * 3 + 2] - A.z) * f.z, bend - 0.018, bend + 0.030); SI[i * 4] = fi; SI[i * 4 + 1] = bi; SW[i * 4] = 1 - w; SW[i * 4 + 1] = w; }
      g.setAttribute('skinIndex', new THREE.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(SW, 4));
      const mesh = new THREE.SkinnedMesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }));
      mesh.bind(body.skeleton, body.bindMatrix); mesh.frustumCulled = false; mesh.userData.toFoot = inv[fi].clone();
      mesh.castShadow = mesh.receiveShadow = true;
      body.parent!.add(mesh);
      // the bottom of the sole at the heel, the ball and the toe, in the foot bone's space (keeps the sole out of the floor)
      this.sole[side] = [at(0.012, 0, 0), at(LEN * 0.7, 0, 0.012), at(LEN - 0.012, 0.0085, 0.005)].map((p) => p.applyMatrix4(inv[fi]));
      this.shoes[side] = mesh;
      cut = Math.max(cut, HEEL * k);
    }
    this.footCut = cut;
    const u = (body.material as THREE.Material).userData;
    if (u.uFootCut) u.uFootCut.value = this.footCut;
    if (u.uSock) u.uSock.value = this.footCut + 0.075;
    this.shoesWorn = true;
    if (this.floorPair) { this.floorPair.removeFromParent(); this.floorPair.geometry.dispose(); this.floorPair = null; }
  }

  // ---- shoes off for bed: the pair is set down on the floor where his feet stand, he is in his socks ----
  shoesWorn = true;
  floorPair: THREE.Mesh | null = null;
  /** take the shoes off where his feet are now: one static mesh for the pair, set flat on the floor (y = floorY) */
  takeOffShoes(parent: THREE.Object3D, floorY = 0) {
    const L = this.shoes.l, R = this.shoes.r;
    if (!this.shoesWorn || !L || !R) return null;
    this.root.updateMatrixWorld(true);
    const parts: THREE.BufferGeometry[] = [];
    for (const [sd, m] of [['l', L], ['r', R]] as const) {
      const F = this.bones.get('foot_' + sd)!, S = this.sole[sd];
      // heading of the shoe now (heel to toe), and the shoe flat on the floor turned to that heading
      const heel = S[0].clone().applyMatrix4(F.matrixWorld), toe = S[2].clone().applyMatrix4(F.matrixWorld);
      const flat = this.root.quaternion.clone().multiply(this.flatQ[sd]);
      const h0 = S[0].clone().applyQuaternion(flat), t0 = S[2].clone().applyQuaternion(flat);
      const turn = new THREE.Quaternion().setFromAxisAngle(_Y, Math.atan2(toe.x - heel.x, toe.z - heel.z) - Math.atan2(t0.x - h0.x, t0.z - h0.z));
      const q = turn.multiply(flat);
      const g = m.geometry.clone().applyMatrix4(m.userData.toFoot as THREE.Matrix4).applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));
      // lowest point of the sole just on the floor; the heel where it is now
      g.computeBoundingBox();
      const hNow = S[0].clone().applyQuaternion(q);
      g.translate(heel.x - hNow.x, floorY + 0.002 - g.boundingBox!.min.y, heel.z - hNow.z);
      parts.push(g);
    }
    const pair = new THREE.Mesh(mergeTwo(parts[0], parts[1]), L.material);
    parts.forEach((g) => g.dispose());
    pair.castShadow = pair.receiveShadow = true;
    pair.userData.shoes = true;
    parent.add(pair);
    this.floorPair = pair;
    this.wearShoes(false);
    return pair;
  }
  /** put the shoes back on (the pair on the floor goes) */
  putOnShoes() {
    if (this.shoesWorn) return;
    if (this.floorPair) { this.floorPair.removeFromParent(); this.floorPair.geometry.dispose(); this.floorPair = null; }
    this.wearShoes(true);
  }
  private wearShoes(on: boolean) {
    this.shoesWorn = on;
    for (const m of [this.shoes.l, this.shoes.r]) if (m) m.visible = on;
    const u = (this.body.material as THREE.Material).userData;
    if (u.uFootCut) u.uFootCut.value = on ? this.footCut : -1; // in socks: the whole foot shows
  }

  play(name: string, fade = 0.25, once = false) {
    const a = this.actions.get(name);
    if (!a || a === this.current) return a;
    a.reset();
    a.setEffectiveWeight(1); // reset() keeps the weight, and mix() may have left it at 0
    a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    a.clampWhenFinished = once;
    a.enabled = true;
    a.play();
    // a clip left playing by an interrupted mix() (e.g. getting out of bed cut short) must not keep blending in
    this.actions.forEach((x) => { if (x !== a && x !== this.current && x.isRunning() && x.getEffectiveWeight() > 0) { if (fade > 0) x.fadeOut(fade); else x.stop(); } });
    if (this.current && fade > 0) this.current.crossFadeTo(a, fade, false);
    else if (this.current) this.current.stop();
    this.current = a;
    return a;
  }

  /** walking at v m/s: slow steps are shorter as well as slower, never a full stride in slow motion */
  walkAt(v: number) {
    const A = this.actions.get('Walk_Loop'), B = this.actions.get('Walk_Short');
    if (!A || !B) return;
    if (this.current !== A) { this.play('Walk_Loop', 0.3); A.time = 0.30 * A.getClip().duration; } // from the passing pose: one foot under him, the other about to swing
    if (!B.isRunning() || B.getEffectiveWeight() === 0) { B.reset(); B.setLoop(THREE.LoopRepeat, Infinity); B.play(); B.fadeIn(0.3); }
    const k = THREE.MathUtils.smoothstep(v, this.shortSpeed * 0.75, this.walkSpeed * 0.97), pace = Math.max(0.2, v / (this.shortSpeed + (this.walkSpeed - this.shortSpeed) * k));
    A.weight = Math.max(0.001, k); B.weight = Math.max(0.001, 1 - k); B.time = A.time; A.timeScale = B.timeScale = pace;
  }

  /** hold two clips mixed by w (0 = a, 1 = b), for moves the game drives itself frame by frame (lying down,
   * sitting up); any other clip still playing is let go */
  mix(a: string, b: string, w: number) {
    const A = this.actions.get(a), B = this.actions.get(b);
    if (!A || !B) return;
    for (const x of [A, B]) {
      if (!x.isRunning()) { x.reset(); x.setLoop(THREE.LoopRepeat, Infinity); x.clampWhenFinished = false; x.play(); }
      x.stopFading();
      x.enabled = true;
    }
    this.actions.forEach((x) => { if (x !== A && x !== B && x.isRunning()) { x.stopFading(); x.stop(); } });
    A.setEffectiveWeight(1 - w);
    B.setEffectiveWeight(w);
    this.current = w >= 0.5 ? B : A;
    if (w <= 0) B.stop();
    if (w >= 1) A.stop();
  }

  relax = 0.85; // 0 = the clip's own fingers, 1 = a hand at rest
  // ---- holding things and bringing them to the mouth ----
  grip = 0; // 0..1 the right hand closes around what it holds
  carry = 0; // 0..1 the right arm holds a drink in front of the waist (elbow bent, can upright)
  reach = 0; // 0..1 from the carry pose up to the mouth
  sip = 0; // 0..1 how far the held drink tips at the lips
  held: THREE.Object3D | null = null;
  heldTop = new THREE.Vector3(0, 0.06, 0); // the drinking end of the held object, in its own space
  private hand: null | {
    pos: THREE.Vector3; quat: THREE.Quaternion; // where a 3.3 cm cylinder sits in the closed hand (hand-bone space)
    curl: { bone: string; axis: THREE.Vector3; angle: number }[];
  } = null;
  private fingers = new THREE.Vector3(0, 1, 0); // along the right hand, wrist to knuckles, in the hand's own space
  private mouth: THREE.Vector3 | null = null; // lips, in head-bone space
  private eyesMid = new THREE.Vector3(); // between the eyes, in head-bone space
  face!: Face;
  private nets: Drape[] = [];
  wind: THREE.Vector3 | null = null; // the breeze where he is (m/s²), or none indoors
  private measureHand() {
    const body = this.body, bones = body.skeleton.bones, inv = body.skeleton.boneInverses;
    const idx = (n: string) => bones.findIndex((b) => b.name === n);
    const at = (n: string) => { const i = idx(n); return i < 0 ? null : new THREE.Vector3().setFromMatrixPosition(inv[i].clone().invert()); };
    const rotInv = (n: string) => { const i = idx(n); const q = new THREE.Quaternion(); inv[i].decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; };
    // the right hand: wrist, knuckles and palm direction in bind space
    const W = at('hand_r'), M = at('middle_01_r'), I = at('index_01_r'), P = at('pinky_01_r');
    if (!W || !M || !I || !P) { this.hand = null; return; }
    const d = M.clone().sub(W).normalize(); // along the fingers
    const u = I.clone().sub(P).normalize(); // across the palm, pinky -> index
    let nrm = new THREE.Vector3().crossVectors(d, u).normalize();
    if (nrm.y > 0) nrm.negate(); // in the bind pose the palms face down
    const C = W.clone().lerp(M, 0.78).addScaledVector(nrm, 0.033 + 0.011);
    const hq = rotInv('hand_r');
    this.fingers.copy(d).applyQuaternion(hq);
    const pos2 = C.clone().applyMatrix4(inv[idx('hand_r')]);
    const qWorld = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u); // cylinder axis along the palm width, top at the index side
    const quat = hq.clone().multiply(qWorld);
    // finger curls: each segment rotates around the palm-width axis toward the palm
    const sign = Math.sign(new THREE.Vector3().crossVectors(u, d).dot(nrm)) || 1;
    const curl: { bone: string; axis: THREE.Vector3; angle: number }[] = [];
    for (const f of ['index', 'middle', 'ring', 'pinky']) [72, 62, 40].forEach((deg, k) => {
      const name = `${f}_0${k + 1}_r`; if (idx(name) < 0) return;
      curl.push({ bone: name, axis: u.clone().applyQuaternion(rotInv(name)).normalize(), angle: sign * THREE.MathUtils.degToRad(deg) });
    });
    // the thumb closes over the other side
    [['thumb_01_r', 18], ['thumb_02_r', 30], ['thumb_03_r', 25]].forEach(([name, deg]) => {
      if (idx(name as string) < 0) return;
      curl.push({ bone: name as string, axis: d.clone().applyQuaternion(rotInv(name as string)).normalize(), angle: -sign * THREE.MathUtils.degToRad(deg as number) });
    });
    this.hand = { pos: pos2, quat, curl };
  }
  /** where to put something held in the right hand (hand-bone space), for a cylinder of radius r */
  holdPose(r = 0.033) {
    if (!this.hand) return { pos: new THREE.Vector3(0, 0.09, 0.04), quat: new THREE.Quaternion() };
    return { pos: this.hand.pos.clone(), quat: this.hand.quat.clone(), r };
  }
  /** where a cigarette sits: between the first two fingers, its filter on the palm side (in the first finger's space) */
  cigPose() {
    const bones = this.body.skeleton.bones, inv = this.body.skeleton.boneInverses, at = (n: string) => new THREE.Vector3().setFromMatrixPosition(inv[bones.findIndex((b) => b.name === n)].clone().invert());
    const c = at('index_02_r').lerp(at('middle_02_r'), 0.5), i = bones.findIndex((b) => b.name === 'index_01_r');
    const m = new THREE.Matrix4().makeRotationX(Math.PI).setPosition(c.x, c.y + 0.012, c.z).premultiply(inv[i]), pos = new THREE.Vector3(), quat = new THREE.Quaternion();
    m.decompose(pos, quat, new THREE.Vector3());
    return { bone: bones[i], pos, quat };
  }
  // two-bone IK for the right arm toward the mouth, blended over the animation by `reach`
  private tmp = { a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), q: new THREE.Quaternion(), q2: new THREE.Quaternion() };
  private reachToMouth() {
    const S = this.bones.get('upperarm_r'), E = this.bones.get('lowerarm_r'), H = this.bones.get('hand_r'), head = this.bones.get('Head');
    if (!S || !E || !H || !head || !this.mouth || !this.held) return;
    const k = Math.max(this.carry, this.reach), up = this.reach;
    const keep = [S.quaternion.clone(), E.quaternion.clone(), H.quaternion.clone()];
    this.root.updateMatrixWorld(true);
    const wp = (o: THREE.Object3D) => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    const wq = (o: THREE.Object3D) => o.getWorldQuaternion(new THREE.Quaternion());
    const fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(wq(this.root)).setY(0).normalize();
    const mouthAt = head.localToWorld(this.mouth.clone()).addScaledVector(fwd, 0.012);
    // the carry spot: in front of the waist on the right side, can upright
    const sh = wp(S), outSide = sh.clone().sub(wp(this.bones.get('neck_01') || head)).setY(0).normalize();
    const carryAt = sh.clone().add(new THREE.Vector3(0, -0.36, 0)).addScaledVector(fwd, 0.3).addScaledVector(outSide, -0.02);
    const ez = up * up * (3 - 2 * up);
    const mouth = carryAt.lerp(mouthAt, ez);
    // 1) the can's axis: upright while carried, tipped toward the face (bottom up) while sipping
    const a = THREE.MathUtils.degToRad((62 + 48 * this.sip) * ez);
    const want = new THREE.Vector3(0, Math.cos(a), 0).addScaledVector(fwd, -Math.sin(a)).normalize();
    const heldQ = wq(this.held);
    const axisNow = new THREE.Vector3(0, 1, 0).applyQuaternion(heldQ);
    const fix = new THREE.Quaternion().setFromUnitVectors(axisNow, want);
    const handQ = fix.multiply(wq(H)); // target world rotation of the hand
    if (this.held.userData.kind === 'cig') {
      // the hand comes up in front of his chin, fingers up and across, not over his eyes
      const f = this.fingers.clone().applyQuaternion(handQ), to = new THREE.Vector3(0, 0.62, 0).addScaledVector(new THREE.Vector3(0, 1, 0).cross(fwd), 0.78);
      for (const q of [f, to]) q.addScaledVector(want, -q.dot(want)).normalize();
      const roll = Math.atan2(new THREE.Vector3().crossVectors(f, to).dot(want), f.dot(to));
      handQ.premultiply(new THREE.Quaternion().setFromAxisAngle(want, roll * ez));
    }
    // 2) wrist target: so the can's top lands on the lips
    const topInHand = H.worldToLocal(this.held.localToWorld(this.heldTop.clone()));
    const target = mouth.clone().sub(topInHand.applyQuaternion(handQ));
    // 3) two-bone solve with the elbow down and out
    const s = wp(S), e = wp(E), w = wp(H);
    const la = s.distanceTo(e), lb = e.distanceTo(w);
    const dv = target.clone().sub(s); const dist = THREE.MathUtils.clamp(dv.length(), 0.05, la + lb - 0.002); const dir = dv.normalize();
    const out = s.clone().sub(wp(this.bones.get('neck_01') || head)).setY(0).normalize();
    const pole = out.multiplyScalar(0.55).add(new THREE.Vector3(0, -1, 0)).addScaledVector(fwd, -0.1);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, la * la - x * x));
    const e2 = s.clone().addScaledVector(dir, x).addScaledVector(pole, h);
    const turn = (bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) => {
      const q = new THREE.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const parentQ = bone.parent ? wq(bone.parent) : new THREE.Quaternion();
      const world = q.multiply(wq(bone));
      bone.quaternion.copy(parentQ.invert().multiply(world));
      bone.updateMatrixWorld(true);
    };
    turn(S, e.clone().sub(s), e2.clone().sub(s));
    const e3 = wp(E), w3 = wp(H);
    turn(E, w3.clone().sub(e3), target.clone().sub(e3));
    const parentQ = wq(E).invert();
    H.quaternion.copy(parentQ.multiply(handQ));
    // blend with the animated pose
    S.quaternion.copy(keep[0].slerp(S.quaternion, k));
    E.quaternion.copy(keep[1].slerp(E.quaternion, k));
    H.quaternion.copy(keep[2].slerp(H.quaternion, k));
  }
  // ---- hands placed in the world: a two-bone solve per arm (typing on a keyboard, a hand resting on the belly
  // in bed, hands on a pan). Each target is a wrist position in world space plus an elbow direction; w blends.
  // keep: 'world' holds the hand's orientation in the world (palms stay down on a keyboard), 'arm' lets it follow
  // the forearm (a hand resting on the belly); handQ, when set, is the hand's world orientation to use instead
  // lay: when set, the hand is laid flat (fingers level, sloping by this much, knuckles side by side) on a surface
  // surf: when set, the hand rests on a surface at this height: fingers straightened, no fingertip below it
  arms: Record<'l' | 'r', { at: THREE.Vector3; pole: THREE.Vector3; w: number; keep: 'world' | 'arm'; handQ: THREE.Quaternion | null; lay: number | null; surf?: number | null }> = {
    l: { at: new THREE.Vector3(), pole: new THREE.Vector3(1, -1, 0), w: 0, keep: 'arm', handQ: null, lay: null, surf: null },
    r: { at: new THREE.Vector3(), pole: new THREE.Vector3(-1, -1, 0), w: 0, keep: 'arm', handQ: null, lay: null, surf: null },
  };
  private armTo(side: 'l' | 'r') {
    const A = this.arms[side];
    if (A.w < 0.001) return;
    const S = this.bones.get('upperarm_' + side), E = this.bones.get('lowerarm_' + side), H = this.bones.get('hand_' + side);
    if (!S || !E || !H) return;
    const keep = [S.quaternion.clone(), E.quaternion.clone(), H.quaternion.clone()];
    const handW = H.getWorldQuaternion(new THREE.Quaternion());
    S.updateMatrixWorld(true);
    const wp = (o: THREE.Object3D) => new THREE.Vector3().setFromMatrixPosition(o.matrixWorld);
    const wq = (o: THREE.Object3D) => o.getWorldQuaternion(new THREE.Quaternion());
    const s = wp(S), e = wp(E), w = wp(H);
    const la = s.distanceTo(e), lb = e.distanceTo(w);
    const dv = A.at.clone().sub(s);
    const dist = THREE.MathUtils.clamp(dv.length(), 0.05, la + lb - 0.004);
    const dir = dv.normalize();
    const pole = A.pole.clone().addScaledVector(dir, -A.pole.dot(dir)).normalize();
    const x = (la * la - lb * lb + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, la * la - x * x));
    const e2 = s.clone().addScaledVector(dir, x).addScaledVector(pole, h);
    const tgt = s.clone().addScaledVector(dir, dist);
    const turn = (bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3) => {
      const q = new THREE.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const world = q.multiply(wq(bone));
      bone.quaternion.copy((bone.parent ? wq(bone.parent) : new THREE.Quaternion()).invert().multiply(world));
      bone.updateMatrixWorld(true);
    };
    turn(S, e.clone().sub(s), e2.clone().sub(s));
    const e3 = wp(E);
    turn(E, wp(H).sub(e3), tgt.clone().sub(e3));
    if (A.handQ) H.quaternion.copy(wq(E).invert().multiply(A.handQ));
    else if (A.keep === 'world') H.quaternion.copy(wq(E).invert().multiply(handW));
    if (A.lay !== null) {
      // lay the hand flat: fingers level (with the given slope), then roll so the knuckles line up side by side
      const mid = this.bones.get('middle_01_' + side), ix = this.bones.get('index_01_' + side), pk = this.bones.get('pinky_01_' + side);
      if (mid && ix && pk) {
        H.updateMatrixWorld(true);
        const hw = wp(H), fing = wp(mid).sub(hw).normalize();
        const want = fing.clone().setY(0);
        if (want.lengthSq() > 1e-4) {
          want.normalize().setY(A.lay).normalize();
          const q1 = new THREE.Quaternion().setFromUnitVectors(fing, want);
          const side3 = wp(ix).sub(wp(pk)).applyQuaternion(q1);
          const flat = side3.clone().addScaledVector(want, -side3.dot(want));
          const level = flat.clone().setY(0).addScaledVector(want, -flat.clone().setY(0).dot(want));
          let q2 = new THREE.Quaternion();
          if (flat.lengthSq() > 1e-6 && level.lengthSq() > 1e-6) q2 = new THREE.Quaternion().setFromUnitVectors(flat.normalize(), level.normalize());
          const worldNow = q2.multiply(q1).multiply(wq(H));
          H.quaternion.copy(wq(E).invert().multiply(worldNow));
        }
      }
    }
    S.quaternion.copy(keep[0].slerp(S.quaternion, A.w));
    E.quaternion.copy(keep[1].slerp(E.quaternion, A.w));
    H.quaternion.copy(keep[2].slerp(H.quaternion, A.w));
    S.updateMatrixWorld(true);
    if (A.surf !== null && A.surf !== undefined) this.restFingers(side, A.surf, A.w);
  }
  // a hand lying on a surface: the fingers lie out (not curled into it), and no fingertip goes below the surface
  private restFingers(side: 'l' | 'r', surf: number, w: number) {
    for (const f of ['thumb', 'index', 'middle', 'ring', 'pinky']) {
      for (const k of [1, 2, 3]) { const b = this.bones.get(`${f}_0${k}_${side}`), q = this.rest.get(`${f}_0${k}_${side}`); if (b && q) b.quaternion.slerp(q, 0.85 * w); }
      const base = this.bones.get(`${f}_01_${side}`), tip = this.bones.get(`${f}_04_leaf_${side}`);
      if (!base || !tip) continue;
      base.updateMatrixWorld(true);
      const K = _h.setFromMatrixPosition(base.matrixWorld), T = _k.setFromMatrixPosition(tip.matrixWorld);
      const d = _dv.subVectors(T, K), L = d.length(), want = surf + 0.011; // the pad of the finger under the bone
      if (L < 1e-4 || T.y >= want) continue;
      const now = Math.asin(THREE.MathUtils.clamp(d.y / L, -1, 1)), to = Math.asin(THREE.MathUtils.clamp((want - K.y) / L, -1, 1));
      const ax = _u1.set(d.z, 0, -d.x);
      if (ax.lengthSq() < 1e-8) continue;
      ax.normalize();
      // rotate the finger up about a level axis across it (world), as an offset on its base bone
      _qd.setFromAxisAngle(ax, -(to - now) * w);
      worldQ(base, _qC); _qd.multiply(_qC);
      worldQ(base.parent!, _qp); base.quaternion.copy(_qp.invert().multiply(_qd));
      base.updateMatrixWorld(true);
    }
  }
  // ---- gaze: his head and neck turn toward what he is doing or what moves near him ----
  // The world sets `gazeAt` (a point, or null). The point he looks at glides after it; the head's yaw and pitch
  // offsets ease toward it (time constant GAZE_TAU) and are applied fresh each frame on top of the clip (every bone
  // is restored to the clip first), split neck 40 % / head 60 %, within yaw ±70° of his chest and pitch -30..+20°.
  gazeAt: THREE.Vector3 | null = null;
  lookW = 0;
  static GAZE_TAU = 0.2;
  private gYaw = 0;
  private gPitch = 0;
  private gPt = new THREE.Vector3();
  private gRaw = new THREE.Vector3();
  private gVel = new THREE.Vector3();
  private gHas = false;
  private headFwd = new THREE.Vector3(0, 0, 1);
  private chestFwd = new THREE.Vector3(0, 0, 1);
  /** his lips, in the world */
  lips(out: THREE.Vector3) { const h = this.bones.get('Head'); return h && this.mouth ? h.localToWorld(out.copy(this.mouth)) : out; }
  /** the head's forward direction in the world now */
  headForward(out = new THREE.Vector3()) { const h = this.bones.get('Head'); if (!h) return out.set(0, 0, 1); h.updateWorldMatrix(true, false); return out.copy(this.headFwd).applyQuaternion(worldQ(h, new THREE.Quaternion())).normalize(); }
  private stepGaze(dt: number) {
    const on = this.gazeAt && !this.lying && this.upright > 0.9 ? 1 : 0;
    this.lookW += (on - this.lookW) * (1 - Math.exp(-dt / 0.12)); // the angles themselves ease (GAZE_TAU): no jump
    if (this.gazeAt) {
      if (!this.gHas) { this.gPt.copy(this.gazeAt); this.gHas = true; }
      else {
        // a target that moves (Mitzi walking) carries the look point along; a new target is glided to
        _u2.subVectors(this.gazeAt, this.gRaw);
        const moving = _u2.lengthSq() < 0.06 * 0.06;
        if (moving) this.gPt.add(_u2);
        this.gPt.lerp(this.gazeAt, 1 - Math.exp(-dt / 0.1));
        // its velocity (smoothed), so the head can lead it by its own lag instead of trailing behind
        if (moving && dt > 0) this.gVel.lerp(_u2.multiplyScalar(1 / dt), 1 - Math.exp(-dt / 0.15)); else this.gVel.set(0, 0, 0);
      }
      this.gRaw.copy(this.gazeAt);
    }
    const head = this.bones.get('Head'), neck = this.bones.get('neck_01'), chest = this.bones.get('spine_03');
    if (!head || !neck || !chest) return;
    if (this.lookW < 0.002 && Math.abs(this.gYaw) < 1e-4 && Math.abs(this.gPitch) < 1e-4) { this.gYaw = this.gPitch = 0; this.gHas = !!this.gazeAt; return; }
    chest.updateMatrixWorld(true);
    const hp = _h.setFromMatrixPosition(head.matrixWorld);
    const f = _k.copy(this.headFwd).applyQuaternion(worldQ(head, _qF));
    const cf = _a.copy(this.chestFwd).applyQuaternion(worldQ(chest, _qC));
    const cy = Math.atan2(cf.x, cf.z);
    let dy = 0, dp = 0;
    if (this.gHas && this.lookW > 0.001) {
      const d = _dv.subVectors(this.gPt, hp).addScaledVector(this.gVel, Human.GAZE_TAU), D = THREE.MathUtils.degToRad;
      const ty = THREE.MathUtils.clamp(wrapA(Math.atan2(d.x, d.z) - cy), -D(70), D(70)), ny = wrapA(Math.atan2(f.x, f.z) - cy);
      const tp = THREE.MathUtils.clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -D(30), D(20)), np = Math.atan2(f.y, Math.hypot(f.x, f.z));
      dy = wrapA(ty - ny) * this.lookW; dp = (tp - np) * this.lookW;
    }
    const k = 1 - Math.exp(-dt / Human.GAZE_TAU);
    this.gYaw += (dy - this.gYaw) * k;
    this.gPitch += (dp - this.gPitch) * k;
    // yaw about the vertical, pitch about the head's level side axis (looking up = positive)
    const side = _u1.crossVectors(f, _Y);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize();
    for (const [b, w] of [[neck, 0.4], [head, 0.6]] as const) {
      _qd.setFromAxisAngle(_Y, this.gYaw * w);
      _qY.setFromAxisAngle(side, this.gPitch * w);
      _qd.multiply(_qY).multiply(worldQ(b, _qC));
      worldQ(b.parent!, _qp);
      b.quaternion.copy(_qp.invert().multiply(_qd));
      b.updateMatrixWorld(true);
    }
    // never more than 70° from the chest, whatever the clip adds: take any excess back off the head now
    // (only while head and chest are fairly level: the heading of a vector pointing down is noise; and gently, a few
    // degrees a frame at most, so the clamp itself can never pop)
    const f2 = _k.copy(this.headFwd).applyQuaternion(worldQ(head, _qF)), rel = wrapA(Math.atan2(f2.x, f2.z) - cy), lim = THREE.MathUtils.degToRad(70);
    if (Math.abs(rel) > lim && Math.abs(f2.y) < 0.7 && Math.abs(cf.y) < 0.7) {
      const ex = THREE.MathUtils.clamp(rel - Math.sign(rel) * lim, -0.06, 0.06);
      _qd.setFromAxisAngle(_Y, -ex).multiply(worldQ(head, _qC));
      worldQ(neck, _qp);
      head.quaternion.copy(_qp.invert().multiply(_qd));
      head.updateMatrixWorld(true);
    }
  }
  // a calm, living layer on top of the clips: breathing, a soft look-around, chin slightly up
  calm = 1;
  private life = 0;
  static tune = { chinAxis: 'x', chin: -0.03, lookAxis: 'y', look: 0.14, breathAxis: 'x', breath: 0.006 };
  lying = false; // straight legs for lying in bed
  pillow = 0; // how far the neck bends forward to rest the head on a pillow (radians, split neck/head)
  asleep = 0; // 0..1 the face turns a little to the side
  private rest = new Map<string, THREE.Quaternion>();
  private legRest = new Map<string, THREE.Quaternion>();
  // what the clips left on each bone before the procedural layers (breathing, pillow, look, IK) were added.
  // The mixer skips writing a bone whose value did not change, so for a clip that holds still (Lie_Back) the
  // layers would pile up frame after frame (the head spun round in bed). Restoring this first makes every
  // layer an offset on the clip, never a running sum.
  // ---- eyelids: drawn on the eyeballs themselves, a skin-coloured lid that comes down over the eye
  eyesShut = false; // set by the world while he sleeps
  /** his mood, set by the world: how much he smiles, whether he talks or chews (0..1) */
  smile = 0.34;
  talk = 0;
  chew = 0;
  private blinkIn = 2;
  private blinkT = -1;
  private blink(dt: number) {
    const A = this.face.amount;
    if (this.eyesShut) { A.blink += (1 - A.blink) * (1 - Math.exp(-dt * 2.5)); this.blinkT = -1; return; }
    if (this.blinkT >= 0) {
      this.blinkT += dt;
      const t = this.blinkT / 0.21; // down fast, up a little slower
      A.blink = t < 0.32 ? THREE.MathUtils.smoothstep(t, 0, 0.32) : t < 0.44 ? 1 : 1 - THREE.MathUtils.smoothstep(t, 0.44, 1);
      if (t >= 1) { this.blinkT = -1; A.blink = 0; this.blinkIn = Math.random() < 0.18 ? 0.12 : 1.8 + Math.random() * 4; }
      return;
    }
    if (A.blink > 0.001) { A.blink = Math.max(0, A.blink - dt * 1.6); return; } // waking up: the lids open slowly
    if (dt > 0 && (this.blinkIn -= dt) <= 0) this.blinkT = 0;
  }
  /** the small life of a face: a smile that comes and goes, brows that answer, a jaw that talks or chews */
  private browT = 0;
  private express(dt: number) {
    const A = this.face.amount, t = this.life, k = 1 - Math.exp(-dt * 5), sl = this.eyesShut ? 1 : 0;
    const smile = sl ? 0.06 : THREE.MathUtils.clamp(this.smile + 0.10 * Math.sin(t * 0.21) * Math.sin(t * 0.083 + 1), 0, 1);
    A.smile += (smile - A.smile) * k * 0.5;
    if ((this.browT -= dt) < 0) this.browT = 3 + Math.random() * 6;
    const lift = sl ? 0 : Math.max(0, this.gPitch) * 0.9 + (this.browT < 0.9 && this.talk > 0 ? 0.35 : 0) + 0.06 * Math.sin(t * 0.37);
    A.brow += (THREE.MathUtils.clamp(lift, -0.1, 0.8) - A.brow) * k;
    // talking: syllables of uneven strength; chewing: a slow, closed, regular bite
    const syl = Math.max(0, Math.sin(t * 17) * 0.6 + Math.sin(t * 11.3 + 1.1) * 0.5) * (0.55 + 0.45 * Math.sin(t * 2.3)), bite = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI * 1.35);
    const jaw = this.talk * (0.12 + 0.85 * syl) + this.chew * 0.20 * bite + this.reach * 0.30 * (this.chew > 0 ? 0 : 1);
    A.jaw += (THREE.MathUtils.clamp(jaw, 0, 1) - A.jaw) * (1 - Math.exp(-dt * 22));
    this.face.apply();
  }
  /** the eyes lead the head: they jump to a new point at once and hold it while the head comes round */
  private eyeY = 0;
  private eyeP = 0;
  private dart = { y: 0, p: 0, t: 0 };
  private stepEyes(dt: number) {
    const head = this.bones.get('Head')!;
    head.updateWorldMatrix(true, true);
    let y = 0, p = 0;
    if ((this.dart.t -= dt) <= 0) { this.dart.t = 0.7 + Math.random() * 2.2; this.dart.y = (Math.random() - 0.5) * 0.14; this.dart.p = (Math.random() - 0.5) * 0.06; }
    if (!this.eyesShut) {
      if (this.gHas && this.lookW > 0.3) {
        const e = _h.copy(this.eyesMid).applyMatrix4(head.matrixWorld), q = _qd.copy(worldQ(head, _qF)).multiply(this.faceQ), d = _dv.subVectors(this.gRaw, e).applyQuaternion(q.invert());
        y = Math.atan2(d.x, d.z); p = Math.atan2(d.y, Math.hypot(d.x, d.z));
      }
      y = THREE.MathUtils.clamp(y + this.dart.y, -0.55, 0.55); p = THREE.MathUtils.clamp(p + this.dart.p * 0.7, -0.42, 0.30);
    }
    const k = 1 - Math.exp(-dt / 0.022);
    this.eyeY += (y - this.eyeY) * k; this.eyeP += (p - this.eyeP) * k;
    this.face.aim(this.eyeY, this.eyeP);
  }
  private faceQ = new THREE.Quaternion(); // from the head bone's own frame to the face's (x his left, y up, z forward)
  /** his weight: he leans into setting off and back into stopping, and into the inside of a bend */
  private bodyP = new THREE.Vector3();
  private bodyYaw = 0;
  private bodyV = 0;
  private leanF = { x: 0, v: 0 };
  private leanS = { x: 0, v: 0 };
  private stepBody(dt: number) {
    const r = this.root;
    if (dt <= 0) return;
    const dx = r.position.x - this.bodyP.x, dz = r.position.z - this.bodyP.z, dy = wrapA(r.rotation.y - this.bodyYaw), jump = Math.hypot(dx, dz) > 0.3 || Math.abs(dy) > 0.7;
    this.bodyP.copy(r.position); this.bodyYaw = r.rotation.y;
    const on = this.footOn > 0 && !jump && !this.lying, v = on ? (dx * Math.sin(r.rotation.y) + dz * Math.cos(r.rotation.y)) / dt : 0, w = on ? THREE.MathUtils.clamp(dy / dt, -3, 3) : 0;
    const acc = THREE.MathUtils.clamp((v - this.bodyV) / 0.12, -2.5, 2.5); this.bodyV += (v - this.bodyV) * (1 - Math.exp(-dt / 0.12));
    const want = [THREE.MathUtils.clamp(acc * 0.050 + this.bodyV * 0.022, -0.075, 0.10), THREE.MathUtils.clamp(-this.bodyV * w * 0.055, -0.09, 0.09)];
    [this.leanF, this.leanS].forEach((S, i) => { const n = Math.ceil(dt / 0.02), h = dt / n; for (let k = 0; k < n; k++) { S.v += ((want[i] - S.x) * 70 - S.v * 13) * h; S.x += S.v * h; } });
    if (Math.abs(this.leanF.x) + Math.abs(this.leanS.x) < 1e-4) return;
    r.updateMatrixWorld(true);
    const side = _u1.set(1, 0, 0).applyQuaternion(r.quaternion), ahead = _u2.set(0, 0, 1).applyQuaternion(r.quaternion);
    for (const [n, k] of [['pelvis', 0.45], ['spine_01', 0.35], ['spine_02', 0.30], ['neck_01', -0.35], ['Head', -0.35]] as const) {
      const b = this.bones.get(n); if (!b) continue;
      _qd.setFromAxisAngle(side, this.leanF.x * k).multiply(_qY.setFromAxisAngle(ahead, this.leanS.x * k)).multiply(worldQ(b, _qC));
      worldQ(b.parent!, _qp); b.quaternion.copy(_qp.invert().multiply(_qd)); b.updateMatrixWorld(true);
    }
  }
  private post = new Map<THREE.Object3D, THREE.Quaternion>();
  private upright = 1;
  update(dt: number) {
    this.blink(dt);
    this.post.forEach((q, b) => b.quaternion.copy(q));
    this.mixer.update(dt);
    if (!this.post.size) this.bones.forEach((b) => this.post.set(b, new THREE.Quaternion()));
    this.post.forEach((q, b) => q.copy(b.quaternion));
    // straight, relaxed legs while lying
    if (this.lying) {
      if (!this.legRest.size) this.src.bodies[this.look.body].traverse((o) => { if (/^(thigh|calf|foot|ball)_[lr]$/.test(o.name)) this.legRest.set(o.name, o.quaternion.clone()); });
      this.legRest.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.copy(q); });
    }
    this.stepBody(dt);
    this.stepFeet(dt);
    if (this.relax > 0) {
      if (!this.rest.size) this.src.bodies[this.look.body].traverse((o) => { if (/^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(o.name)) this.rest.set(o.name, o.quaternion.clone()); });
      this.src.moves[this.look.body].hand.forEach((q, n) => { const b = this.bones.get(n); if (b) b.quaternion.slerp(q, this.relax); });
    }
    if (this.grip > 0 && this.hand) {
      for (const c of this.hand.curl) { const b = this.bones.get(c.bone); if (b) b.quaternion.multiply(this.tmp.q.setFromAxisAngle(c.axis, c.angle * this.grip)); }
    }
    this.life += dt;
    // in bed: head on the pillow, face turned a little, slow breathing. Driven by the eased pillow/asleep values
    // (not by the lying flag) so the head comes off the pillow smoothly when he gets up.
    if (this.lying || this.pillow > 0.001 || this.asleep > 0.001) {
      const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
      const neck = this.bones.get('neck_01'), head = this.bones.get('Head'), chest = this.bones.get('spine_03'), belly = this.bones.get('spine_01');
      if (neck) neck.rotateOnAxis(X, this.pillow * 0.55);
      if (head) { head.rotateOnAxis(X, this.pillow * 0.45); head.rotateOnAxis(Y, 0.22 * this.asleep); }
      const b = Math.sin(this.life * 1.45) * (this.lying ? 1 : 0);
      if (chest) chest.rotateOnAxis(X, b * 0.014);
      if (belly) belly.rotateOnAxis(X, -b * 0.008);
    }
    // the standing look-around and chin fade out as he lies down (no jump of the head when lying starts)
    this.upright += ((this.lying ? 0 : 1) - this.upright) * (1 - Math.exp(-dt * 4));
    if (this.calm > 0 && this.upright > 0.001) {
      const T = Human.tune, k = this.calm * this.upright, t = this.life, kl = k * (1 - this.lookW);
      const head = this.bones.get('Head'), neck = this.bones.get('neck_01'), chest = this.bones.get('spine_03');
      const ax = (a: string) => (a === 'x' ? new THREE.Vector3(1, 0, 0) : a === 'y' ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1));
      if (chest) chest.rotateOnAxis(ax(T.breathAxis), Math.sin(t * 1.25) * T.breath * k);
      if (neck) neck.rotateOnAxis(ax(T.lookAxis), (Math.sin(t * 0.33) * 0.6 + Math.sin(t * 0.13 + 1.7) * 0.4) * T.look * kl);
      if (head) head.rotateOnAxis(ax(T.chinAxis), T.chin * k);
    }
    // keep the head size after the clip has written its pose
    const h = this.bones.get('Head');
    if (h) h.scale.setScalar(HEAD);
    this.stepGaze(dt);
    this.stepEyes(dt);
    this.express(dt);
    if (this.carry > 0.001 || this.reach > 0.001) this.reachToMouth();
    this.armTo('l');
    this.armTo('r');
    this.root.updateMatrixWorld(true);
    this.face.swing(dt, this.wind);
    for (const n of this.nets) n.step(dt, this.wind);
  }
}

// Remove root motion so the avatar walks in place and the game moves it.
export function inPlace(clip: THREE.AnimationClip) {
  const c = clip.clone();
  c.tracks = c.tracks.filter((t) => !(/^root\.position$/.test(t.name)));
  for (const t of c.tracks) {
    if (t.name === 'pelvis.position') {
      const v = t.values;
      const x0 = v[0], z0 = v[2];
      for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
    }
  }
  return c;
}

// Load the packed people file: bodies and clips. Node names carry a prefix per source so
// they stay unique inside one file; strip it once loaded so clips bind by plain bone names.
export async function loadPeople(url: string): Promise<Sources> {
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
  const { MeshoptDecoder } = await import('three/examples/jsm/libs/meshopt_decoder.module.js');
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  const strip = (n: string) => n.replace(/^(F|A)__/, '');
  gltf.scene.traverse((o) => { o.name = strip(o.name); });
  const hold = (n: string) => gltf.scene.children.find((c) => c.name === n)!;
  const clips = gltf.animations.map((a) => {
    const c = a.clone();
    c.tracks.forEach((t) => { const [node, ...rest] = t.name.split('.'); t.name = [strip(node), ...rest].join('.'); });
    return c;
  });
  const moves = (b: Body) => {
    let m: THREE.SkinnedMesh | null = null;
    hold('body_' + b).traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) m = o as THREE.SkinnedMesh; });
    const rig = new Rig(m!), rel: Record<string, THREE.Quaternion> = {};
    restHand(rel);
    const { q } = rig.local(rel, new THREE.Vector3()), hand = new Map([...q].filter(([n]) => /^(index|middle|ring|pinky|thumb)_0[123]_[lr]$/.test(n)));
    return { clips: [idleClip(rig), walkClip(rig, soleProbe(rig)), walkClip(rig, soleProbe(rig), 'Walk_Short', 0.52), lieClip(rig), sitBackClip(rig), benchClip(rig), shakeClip(rig), reachClip(rig)], hand };
  };
  const q = url.includes('?') ? url.slice(url.indexOf('?')) : '';
  const base = url.slice(0, url.lastIndexOf('/') + 1) + 'w/';
  return { bodies: { m: hold('body_m'), f: hold('body_f') }, clips: clips.filter((c) => c.name !== 'Walk_Loop'), moves: { m: moves('m'), f: moves('f') }, clothes: new Wardrobe(base, q), looks: new Looks(base, q) };
}
