// Moves made for his own bones: how he stands, shifts his weight and walks. Every pose is built from joint angles (the walk
// from the curves a gait lab measures), set on the skeleton from its bind pose, with the soles resting on the floor.
import * as THREE from 'three';

const Q = () => new THREE.Quaternion(), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), RAD = Math.PI / 180;
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
/** a rotation from degrees about his own axes: x points to his left, y up, z ahead; applied in the order z, x, y */
const rot = (x: number, y = 0, z = 0) => Q().setFromAxisAngle(Y, y * RAD).multiply(Q().setFromAxisAngle(X, x * RAD)).multiply(Q().setFromAxisAngle(Z, z * RAD));
const mir = (q: THREE.Quaternion) => new THREE.Quaternion(q.x, -q.y, -q.z, q.w);
const sides = ['l', 'r'] as const;
type Side = (typeof sides)[number];

/** the skeleton in its bind pose, and the poses that can be put on it */
export class Rig {
  names: string[] = [];
  private up: number[] = [];
  private W: THREE.Quaternion[] = []; // bind orientation
  P: THREE.Vector3[] = []; // bind position
  private rootInv = new THREE.Matrix4();
  at = new Map<string, number>();
  constructor(body: THREE.SkinnedMesh) {
    const B = body.skeleton.bones, inv = body.skeleton.boneInverses, order: THREE.Object3D[] = [];
    const walk = (o: THREE.Object3D) => { if (B.includes(o as THREE.Bone)) order.push(o); o.children.forEach(walk); };
    const top = B.find((b) => !B.includes(b.parent as THREE.Bone))!;
    walk(top);
    for (const b of order) {
      const m = inv[B.indexOf(b as THREE.Bone)].clone().invert(), p = V(), q = Q();
      m.decompose(p, q, V());
      this.at.set(b.name, this.names.length); this.names.push(b.name); this.P.push(p); this.W.push(q); this.up.push(order.indexOf(b.parent as THREE.Object3D));
      if (b === top) this.rootInv.copy(m).invert();
    }
  }
  p(n: string) { return this.P[this.at.get(n)!]; }
  /** turns (about his own axes, away from the bind pose) of every bone, each on top of its parent's; where they end up */
  solve(rel: Record<string, THREE.Quaternion>, pelvis: THREE.Vector3) {
    const D: THREE.Quaternion[] = [], at: THREE.Vector3[] = [], pi = this.at.get('pelvis')!;
    this.names.forEach((n, i) => {
      const u = this.up[i], d = u < 0 ? Q() : D[u].clone();
      if (rel[n]) d.multiply(rel[n]);
      D.push(d);
      at.push(u < 0 ? this.P[i].clone() : this.P[i].clone().sub(this.P[u]).applyQuaternion(D[u]).add(at[u]));
      if (i === pi) at[i].copy(this.P[i]).add(pelvis);
    });
    return { D, at };
  }
  /** the same as the numbers a clip stores: each bone's turn in its parent's frame, and the pelvis' place */
  local(rel: Record<string, THREE.Quaternion>, pelvis: THREE.Vector3) {
    const { D } = this.solve(rel, pelvis), q = new Map<string, THREE.Quaternion>();
    this.names.forEach((n, i) => { const u = this.up[i]; if (u < 0) return; q.set(n, D[u].clone().multiply(this.W[u]).invert().multiply(D[i].clone().multiply(this.W[i]))); });
    return { q, p: this.p('pelvis').clone().add(pelvis).applyMatrix4(this.rootInv) };
  }
  /** bend hip and knee so the ankle comes to a point, the knee looking along 'ahead'; the foot takes the world turn 'foot' */
  leg(rel: Record<string, THREE.Quaternion>, pelvis: THREE.Vector3, s: Side, ankle: THREE.Vector3, ahead: THREE.Vector3, foot: THREE.Quaternion) { this.limb(rel, pelvis, ['thigh_' + s, 'calf_' + s, 'foot_' + s], ankle, ahead, Z, foot); }
  /** bend shoulder and elbow so the wrist comes to a point, the elbow pointing along 'elbow'; the hand takes the world turn 'hand' */
  reach(rel: Record<string, THREE.Quaternion>, pelvis: THREE.Vector3, s: Side, wrist: THREE.Vector3, elbow: THREE.Vector3, hand: THREE.Quaternion) { this.limb(rel, pelvis, ['upperarm_' + s, 'lowerarm_' + s, 'hand_' + s], wrist, elbow, Z.clone().negate(), hand); }
  private limb(rel: Record<string, THREE.Quaternion>, pelvis: THREE.Vector3, [t, c, f]: string[], end: THREE.Vector3, ahead: THREE.Vector3, ahead0: THREE.Vector3, last: THREE.Quaternion) {
    const { D, at } = this.solve(rel, pelvis), ti = this.at.get(t)!, Dp = D[this.up[ti]], T = this.P[ti], C = this.p(c), F = this.p(f), h = at[ti], la = T.distanceTo(C), lb = C.distanceTo(F);
    const d = end.clone().sub(h), L = Math.min(d.length(), la + lb - 0.0008), dir = d.normalize(), x = (la * la - lb * lb + L * L) / (2 * L), up = Math.sqrt(Math.max(0, la * la - x * x));
    const pole = ahead.clone().addScaledVector(dir, -ahead.dot(dir)).normalize(), k = h.clone().addScaledVector(dir, x).addScaledVector(pole, up), a = h.clone().addScaledVector(dir, L);
    const s0 = V().crossVectors(ahead0, F.clone().sub(T)).normalize(), s1 = V().crossVectors(pole, dir).normalize();
    const frame = (v: THREE.Vector3, side: THREE.Vector3) => { const y = v.clone().normalize(), sx = side.clone().addScaledVector(y, -side.dot(y)).normalize(); return new THREE.Matrix4().makeBasis(sx, y, V().crossVectors(sx, y)); };
    const turn = (b0: THREE.Vector3, b1: THREE.Vector3) => Q().setFromRotationMatrix(frame(b1, s1).multiply(frame(b0, s0).transpose()));
    const Dt = turn(C.clone().sub(T), k.clone().sub(h)), Dc = turn(F.clone().sub(C), a.clone().sub(k));
    rel[t] = Dp.clone().invert().multiply(Dt); rel[c] = Dt.clone().invert().multiply(Dc); rel[f] = Dc.clone().invert().multiply(last);
  }
}

/** relaxed fingers: each bends a little more than the one before it, the thumb lies along the hand */
export function restHand(rel: Record<string, THREE.Quaternion>, k = 1, s?: Side) {
  const F: Record<string, [number, number, number, number]> = { index: [13, 20, 11, 3], middle: [19, 25, 14, 0], ring: [24, 28, 16, -3], pinky: [28, 30, 17, -7] };
  const put = (n: string, q: THREE.Quaternion) => { for (const sd of s ? [s] : sides) rel[n + '_' + sd] = sd === 'l' ? q.clone() : mir(q); };
  for (const f of Object.keys(F)) { const [a, b, c, sp] = F[f]; put(f + '_01', rot(0, sp * 0.6, -a * k)); put(f + '_02', rot(0, 0, -b * k)); put(f + '_03', rot(0, 0, -c * k)); }
  put('thumb_01', Q().setFromAxisAngle(V(0.50, 0.55, 0.67).normalize(), 13 * RAD)); put('thumb_02', Q().setFromAxisAngle(V(0.62, 0.70, 0.35).normalize(), 12 * RAD)); put('thumb_03', Q().setFromAxisAngle(V(0.62, 0.70, 0.35).normalize(), 16 * RAD));
}
/** an arm hanging from the shoulder: swing ahead, away from the side, turned inward, elbow bent, wrist */
function arm(rel: Record<string, THREE.Quaternion>, s: Side, swing: number, out: number, turn: number, elbow: number, wrist = [0, 0, 0]) {
  const put = (n: string, q: THREE.Quaternion) => { rel[n + '_' + s] = s === 'l' ? q : mir(q); };
  put('clavicle', rot(0, 0, -4 - 0.04 * (90 - out)).premultiply(Q().setFromAxisAngle(Y, -swing * 0.06 * RAD)));
  // from the T: down to the side, then ahead or back; the inward turn is about the arm itself
  put('upperarm', Q().setFromAxisAngle(X, -swing * RAD).multiply(Q().setFromAxisAngle(Z, -(84 - out) * RAD)).multiply(Q().setFromAxisAngle(X, turn * RAD)));
  put('lowerarm', rot(0, -elbow, 0)); put('hand', rot(wrist[0], wrist[1], wrist[2]));
}

function clip(name: string, rig: Rig, dur: number, n: number, pose: (t: number) => { rel: Record<string, THREE.Quaternion>; p: THREE.Vector3 }) {
  const times = new Float32Array(n + 1), P = new Float32Array((n + 1) * 3), T = new Map<string, Float32Array>(), last = new Map<string, THREE.Quaternion>();
  for (let i = 0; i <= n; i++) {
    times[i] = (dur * i) / n;
    const a = pose((i % n) / n), { q, p } = rig.local(a.rel, a.p);
    p.toArray(P, i * 3);
    q.forEach((r, b) => { let t = T.get(b); if (!t) T.set(b, (t = new Float32Array((n + 1) * 4))); const l = last.get(b); if (l && l.dot(r) < 0) r.set(-r.x, -r.y, -r.z, -r.w); last.set(b, r); r.toArray(t, i * 4); });
  }
  const tracks: THREE.KeyframeTrack[] = [new THREE.VectorKeyframeTrack('pelvis.position', times as unknown as number[], P as unknown as number[])];
  T.forEach((v, b) => tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times as unknown as number[], v as unknown as number[])));
  return new THREE.AnimationClip(name, dur, tracks);
}

// ---- standing ---------------------------------------------------------------------------------------------------------
/** where his feet stand: a little apart, toes slightly out, one half a shoe ahead (his left is +x) */
const STAND = { wide: 0.098, out: 9, lead: 0.022 };
/** weight -1 on his right leg .. +1 on his left: the hip over the standing leg, the other knee soft, the back curving over it */
export function stand(rig: Rig, w: number, o: { lean?: number; sway?: number; breath?: number; turn?: number; arms?: number } = {}) {
  const rel: Record<string, THREE.Quaternion> = {}, a = Math.abs(w), T = rig.p('thigh_l'), A = rig.p('foot_l');
  // the pelvis goes over the standing foot; its other side drops, and it turns a touch toward the free leg
  const px = w * 0.040 + (o.sway || 0) * 0.006, list = -w * 3.4, p = V(px, -0.0035 - a * 0.0045, 0.012 + (o.sway || 0) * 0.004);
  rel.pelvis = rot(2.5, -w * 3 + (o.turn || 0) * 0.3, list);
  rel.spine_01 = rot(-3.5 + (o.lean || 0) * 0.3, (o.turn || 0) * 0.25, -list * 0.62); rel.spine_02 = rot(-1.0 + (o.lean || 0) * 0.3, (o.turn || 0) * 0.25, -list * 0.55); rel.spine_03 = rot(1.5 + (o.lean || 0) * 0.4 - (o.breath || 0) * 0.9, (o.turn || 0) * 0.2 + w * 1.2, -list * 0.28);
  rel.neck_01 = rot(3.0 + (o.breath || 0) * 0.5, w * 0.8, list * 0.16); rel.Head = rot(-3.0, w * 0.8, list * 0.16);
  for (const s of sides) {
    const k = s === 'l' ? 1 : -1, free = Math.max(0, -w * k), yaw = STAND.out + free * 6;
    const at = V(k * (STAND.wide * (T.x / 0.0912) ** 0.3 + 0.012 * free), A.y, A.z + (s === 'l' ? STAND.lead : -STAND.lead) * 0.5 + 0.004);
    rig.leg(rel, p, s, at, V(Math.sin((yaw + 2) * RAD) * k, 0, Math.cos((yaw + 2) * RAD)), rot(0, yaw * k, 0));
    const lag = (o.sway || 0) * 1.2, arms = o.arms ?? 1;
    arm(rel, s, -1.5 + lag + 2 * k * (o.turn || 0) * 0.1, 11 + free * 1.5 + arms * 0, 16, 13 + 3 * free + lag, [0, -4, -4]);
  }
  restHand(rel);
  return { rel, p };
}
/** the calm stand: he shifts from leg to leg now and then, breathes, and is never quite still */
export function idleClip(rig: Rig) {
  const key: [number, number][] = [[0, 0.72], [0.20, 0.80], [0.27, -0.55], [0.48, -0.70], [0.55, 0.06], [0.68, 0.0], [0.74, 0.66], [1, 0.72]];
  const at = (t: number) => { let i = 0; while (i < key.length - 2 && t > key[i + 1][0]) i++; const [a, x] = key[i], [b, y] = key[i + 1]; return x + (y - x) * THREE.MathUtils.smootherstep(t, a, b); };
  const D = 30, s = (f: number, ph: number, t: number) => Math.sin(2 * Math.PI * (f * t) + ph);
  return clip('Idle_Calm', rig, D, 240, (t) => stand(rig, at(t), { breath: s(7, 0, t), sway: 0.6 * s(5, 1, t) + 0.5 * s(3, 2.4, t), turn: 3 * s(2, 0.6, t) + 1.6 * s(3, 2, t), lean: 1.2 * s(3, 4, t) }));
}

// ---- walking ----------------------------------------------------------------------------------------------------------
/** a closed curve through points (percent of the stride, value), smooth everywhere */
function curve(pts: [number, number][]) {
  const n = pts.length;
  const at = (i: number): [number, number] => { const k = ((i % n) + n) % n, w = Math.floor(i / n); return [pts[k][0] + 100 * w, pts[k][1]]; };
  const slope = (i: number) => { const [x0, y0] = at(i - 1), [x1, y1] = at(i), [x2, y2] = at(i + 1), a = (y1 - y0) / (x1 - x0), b = (y2 - y1) / (x2 - x1); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  return (u: number) => {
    const x = (((u % 1) + 1) % 1) * 100;
    let i = -1; while (at(i + 1)[0] <= x) i++;
    const [x0, y0] = at(i), [x1, y1] = at(i + 1), h = x1 - x0, t = (x - x0) / h, m0 = slope(i) * h, m1 = slope(i + 1) * h;
    return (2 * t ** 3 - 3 * t * t + 1) * y0 + (t ** 3 - 2 * t * t + t) * m0 + (-2 * t ** 3 + 3 * t * t) * y1 + (t ** 3 - t * t) * m1;
  };
}
// one leg, from the moment its heel lands: how far the thigh is ahead of straight down, the knee's bend, the ankle (toes up
// is positive) and the bend of the toes as the heel peels off the floor
const THIGH = curve([[0, 24], [8, 21.5], [18, 11.5], [30, 0.5], [42, -9], [51, -13.5], [58, -10.5], [66, 2], [75, 16.5], [84, 25], [91, 26.5]]);
const KNEE = curve([[0, 4], [6, 10.5], [13, 16.5], [20, 15], [30, 8], [39, 5], [47, 7.5], [54, 18], [61, 38], [68, 56], [73, 60], [79, 53], [86, 33], [93, 10], [97, 3.5]]);
const ANKLE = curve([[0, 0], [4, -4.5], [8, -5.5], [15, -0.5], [25, 5], [37, 8.5], [45, 9.5], [52, 2], [58, -12], [63, -17], [70, -8], [78, 0], [88, 2.5], [95, 1.5]]);
export function walkPose(rig: Rig, u: number, soles: (rel: Record<string, THREE.Quaternion>) => number, k = 1) {
  const rel: Record<string, THREE.Quaternion> = {}, c = (h: number, ph: number) => Math.cos(2 * Math.PI * (h * u - ph));
  // his left heel lands at 0, the right one half a stride later. The pelvis turns with the leading leg, drops on the side
  // of the swinging one and rides over the standing foot
  const tw = -4.5 * k * c(1, 0), list = -3.2 * k * Math.sin(2 * Math.PI * (u - 0.03)) - 0.8 * Math.sin(2 * Math.PI * (3 * u)), sx = 0.020 * Math.sin(2 * Math.PI * (u - 0.04));
  const nod = 1.1 * c(2, 0.08);
  rel.pelvis = rot(4.5 + nod * 0.5, tw, list);
  rel.spine_01 = rot(-3.0, -tw * 0.55, -list * 0.60); rel.spine_02 = rot(0.2 - nod * 0.3, -tw * 0.60, -list * 0.42); rel.spine_03 = rot(2.2, -tw * 0.55, -list * 0.22);
  // the head stays level and looks straight ahead while everything under it turns
  rel.neck_01 = rot(1.0, tw * 0.35, list * 0.10); rel.Head = rot(-4.0 - nod * 0.2, tw * 0.35, list * 0.10);
  const Dp = rel.pelvis;
  for (const s of sides) {
    const m = s === 'l' ? 1 : -1, f = s === 'l' ? u : u + 0.5, th = THIGH(f) * k, kn = 2 + KNEE(f) * (0.45 + 0.55 * k), an = ANKLE(f) * (0.35 + 0.65 * k);
    // the thigh's own direction in space (not the pelvis'), a little inward so the feet land close to the middle line
    const Dt = rot(0, m * 4, 0).multiply(rot(-th, 0, -m * 2.9)), Dc = Dt.clone().multiply(rot(kn - 6.4, 0, m * 1.2));
    const Df = Dc.clone().multiply(rot(6.4 - an - 0.2, m * 1.5, m * 1.7));
    rel['thigh_' + s] = Dp.clone().invert().multiply(Dt); rel['calf_' + s] = Dt.clone().invert().multiply(Dc); rel['foot_' + s] = Dc.clone().invert().multiply(Df);
    // heel off: the toes stay on the floor while the foot rolls over them
    const p = (((f % 1) + 1) % 1) * 100, pitch = Math.max(0, kn - th - an), on = THREE.MathUtils.smoothstep(p, 36, 44) * (1 - THREE.MathUtils.smoothstep(p, 60, 68));
    rel['ball_' + s] = rot(-Math.min(38, pitch) * on * 0.92 - 4 * THREE.MathUtils.smoothstep(p, 86, 94) * (1 - THREE.MathUtils.smoothstep(p, 97, 100)));
    // each arm goes with the other leg, the elbow opening behind him and bending in front
    const g = f + 0.5, sw = 4 + 17 * k * Math.cos(2 * Math.PI * (g - 0.02)) - 1.5 * Math.cos(4 * Math.PI * g), eb = 21 + 9 * k * Math.cos(2 * Math.PI * (g - 0.09));
    arm(rel, s, sw, 9.5 - 1.5 * Math.cos(2 * Math.PI * g), 18 + 4 * Math.cos(2 * Math.PI * g), eb, [0, -5 - 5 * Math.cos(2 * Math.PI * (g - 0.16)), -4]);
  }
  restHand(rel, 1.12);
  return { rel, p: V(sx, -soles(rel), 0.0) };
}
/** k: how long the steps are (1 = his usual walk; shorter for setting off and slowing down) */
export function walkClip(rig: Rig, soles: (rel: Record<string, THREE.Quaternion>) => number, name = 'Walk_Loop', k = 1) {
  const N = 48, ys: number[] = [];
  for (let i = 0; i < N; i++) ys.push(walkPose(rig, i / N, soles, k).p.y);
  // his weight rides smoothly: the height the legs ask for, without its corners
  const ride = ys.map((_, i) => { let s = 0, w = 0; for (let k = -3; k <= 3; k++) { const g = Math.exp(-k * k / 4.5); s += g * ys[(i + k + N) % N]; w += g; } return s / w; });
  return clip(name, rig, 1.12, N, (t) => { const a = walkPose(rig, t, soles, k); a.p.y = ride[Math.round(t * N) % N]; return a; });
}
/** the lowest point of either sole for a pose, as an offset from the floor (heel, ball and toe of a shoe this long) */
export function soleProbe(rig: Rig) {
  const pts = sides.map((s) => { const B = rig.p('ball_' + s), A = rig.p('foot_' + s); return { s, heel: V(A.x, 0, A.z - 0.062), ball: V(B.x, 0, B.z + 0.004), toe: V(B.x, 0.006, B.z + 0.090) }; });
  return (rel: Record<string, THREE.Quaternion>) => {
    const { D, at } = rig.solve(rel, V());
    let lo = 9;
    for (const q of pts) {
      const fi = rig.at.get('foot_' + q.s)!, bi = rig.at.get('ball_' + q.s)!;
      const on = (v: THREE.Vector3, i: number) => v.clone().sub(rig.P[i]).applyQuaternion(D[i]).add(at[i]).y;
      lo = Math.min(lo, on(q.heel, fi), on(q.ball, fi), on(q.toe, bi));
    }
    return lo;
  };
}

/** flat on his back: everything as modelled, the arms a little away from the sides */
export function lieClip(rig: Rig) {
  const rel: Record<string, THREE.Quaternion> = {};
  for (const s of sides) arm(rel, s, 2, 16, 10, 12);
  restHand(rel);
  return clip('Lie_Back', rig, 4, 2, () => ({ rel, p: V() }));
}

// ---- other moves ------------------------------------------------------------------------------------------------------
/* whole waves over a clip, so it closes */
const wave = (f: number, ph: number, t: number) => Math.sin(2 * Math.PI * (f * t) + ph);
/** leaning back on a sofa: hips deep in the seat, the back against the cushions, feet flat, hands on his thighs */
export function sitBackClip(rig: Rig) {
  return clip('Sit_Back', rig, 12, 72, (t) => {
    const rel: Record<string, THREE.Quaternion> = {}, br = wave(3, 0, t), sw = wave(1, 0.7, t), p = V(0.004 * sw, 0.543 - rig.p('pelvis').y, -0.331 - rig.p('pelvis').z);
    rel.pelvis = rot(-12, 1.2 * sw, 0.5 * sw); rel.spine_01 = rot(-2, 0, 0); rel.spine_02 = rot(2, 0, -0.4 * sw); rel.spine_03 = rot(5 - 1.0 * br, 1.5 * sw, 0);
    rel.neck_01 = rot(5 + 0.5 * br, 0, 0); rel.Head = rot(0, 2 * wave(1, 2, t), 0.8 * sw);
    for (const s of sides) {
      const m = s === 'l' ? 1 : -1, yaw = s === 'l' ? 14 : 10;
      rig.leg(rel, p, s, V(m * (s === 'l' ? 0.19 : 0.15), rig.p('foot_l').y, s === 'l' ? 0.20 : 0.09), V(m * 0.16, 0.6, 1), rot(0, m * yaw, 0));
      rel['clavicle_' + s] = s === 'l' ? rot(0, 2, -5) : mir(rot(0, 2, -5));
      // the hands lie on the thighs, a little in from the knees
      const { at } = rig.solve(rel, p), h = at[rig.at.get('thigh_' + s)!], k = at[rig.at.get('calf_' + s)!], on = h.clone().lerp(k, s === 'l' ? 0.60 : 0.50).add(V(m * 0.035, 0.096 + 0.002 * br, -0.05));
      const slope = Math.atan2(k.y - h.y, k.z - h.z) / RAD;
      rig.reach(rel, p, s, on, V(m * 0.75, -0.45, -0.5), rot(-slope + 6, m * -68, 0).multiply(rot(0, 0, m * -2)));
    }
    restHand(rel, 0.75);
    return { rel, p };
  });
}
/** working at a bench: a slight lean, both hands busy in front of him, eyes on them */
export function benchClip(rig: Rig) {
  return clip('Stand_Work', rig, 8, 96, (t) => {
    const a = stand(rig, 0.25 * wave(1, 0, t), { lean: 9, breath: wave(2, 0, t), turn: 2.5 * wave(1, 1, t) }), { rel, p } = a;
    rel.neck_01 = rot(14 + wave(3, 0, t), 2 * wave(2, 1, t), 0); rel.Head = rot(11 + 1.5 * wave(2, 2, t), 4 * wave(2, 1, t), 0);
    for (const s of sides) {
      const m = s === 'l' ? 1 : -1, ph = s === 'l' ? 0 : 1.9, lift = Math.max(0, wave(3, ph, t)) ** 2;
      const at = V(m * (0.13 + 0.05 * wave(2, ph, t)), 0.985 + 0.05 * lift + 0.006 * wave(11, ph, t), 0.34 + 0.05 * wave(3, ph + 1, t));
      rig.reach(rel, p, s, at, V(m * 0.55, -1, -0.45), rot(8, m * (-62 + 8 * wave(2, ph, t)), 0).multiply(rot(m * 22 + 9 * wave(5, ph, t), 0, 0)));
    }
    restHand(rel, 1.5);
    return a;
  });
}
/** mixing a drink: the right hand rocks the shaker by his shoulder, the left steadies its other end */
export function shakeClip(rig: Rig) {
  return clip('Shake', rig, 2, 60, (t) => {
    const beat = wave(6, 0, t), a = stand(rig, 0.12 * wave(1, 0, t), { lean: 1, turn: -5 + 1.5 * wave(6, 0.6, t), breath: wave(1, 0, t) }), { rel, p } = a;
    rel.neck_01 = rot(2 + 0.5 * wave(6, 1, t), 4, 0); rel.Head = rot(-1, 5, 2);
    const mid = V(-0.10, 1.285 + 0.045 * beat, 0.30 + 0.055 * beat);
    rig.reach(rel, p, 'r', mid.clone().add(V(-0.085, -0.035, -0.045)), V(-0.95, -0.75, -0.3), rot(-14, 58, 0).multiply(rot(62, 0, 0)));
    rig.reach(rel, p, 'l', mid.clone().add(V(0.095, 0.02, -0.045)), V(0.95, -0.75, -0.3), rot(-14, -58, 0).multiply(rot(62, 0, 0)));
    restHand(rel, 2.0, 'l'); restHand(rel, 1.0, 'r');
    return a;
  });
}
/** reaching out with the right hand: a door, a handle, the back of a chair; it takes hold, draws it a little and lets go */
export function reachClip(rig: Rig) {
  return clip('Reach', rig, 2, 60, (t) => {
    const S = THREE.MathUtils.smootherstep, out = S(t, 0.02, 0.32) * (1 - S(t, 0.56, 0.90)), pull = S(t, 0.34, 0.54), a = stand(rig, 0.25 * out, { lean: 7 * out * (1 - 0.7 * pull), turn: 9 * out * (1 - pull) }), { rel, p } = a;
    const { at } = rig.solve(rel, p), w0 = at[rig.at.get('hand_r')!].clone(), hang = rig.solve(rel, p).D[rig.at.get('hand_r')!].clone();
    // the hand swings out in an arc, never straight through the air
    const to = V(-0.17, 1.19, 0.375 - 0.13 * pull), w = w0.lerp(to, out).add(V(-0.05 * Math.sin(Math.PI * out), 0, 0.10 * Math.sin(Math.PI * out)));
    rig.reach(rel, p, 'r', w, V(-0.5, -1, -0.55), hang.slerp(rot(-6, 82, 0).multiply(rot(70, 0, 0)), out));
    rel.neck_01 = rot(4 * out + 2, -3 * out, 0); rel.Head = rot(5 * out - 2, -4 * out, 0);
    restHand(rel); restHand(rel, 1 + 1.3 * S(t, 0.28, 0.36) * (1 - S(t, 0.54, 0.62)), 'r');
    return a;
  });
}
