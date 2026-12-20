import { HAIR_COLORS, Look, PANTS, SHOES, SKIN, TOP_COLORS, shade } from './look';

// The avatar, drawn with canvas paths in a chunky cartoon style that matches the app: flat colors and a
// thick navy outline. Units: about 72 tall, feet at (0, 0). Front and back views; facing flips the drawing.
export type Pose = 'stand' | 'walk' | 'sit' | 'type' | 'cheer' | 'wave' | 'shake' | 'talk' | 'drive';
export type Mood = 'happy' | 'calm' | 'wow' | 'sleepy';
export type AvatarOpts = {
  x: number; y: number; s: number; pose?: Pose; t?: number; face?: 1 | -1; back?: boolean; mood?: Mood; shadow?: boolean; line?: string;
};

type Ctx = CanvasRenderingContext2D;
let LINE = '#2B1B6E';
let LW = 1.6;

function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const k = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + k, y); c.lineTo(x + w - k, y); c.quadraticCurveTo(x + w, y, x + w, y + k);
  c.lineTo(x + w, y + h - k); c.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
  c.lineTo(x + k, y + h); c.quadraticCurveTo(x, y + h, x, y + h - k);
  c.lineTo(x, y + k); c.quadraticCurveTo(x, y, x + k, y); c.closePath();
}
function fs(c: Ctx, fill: string, stroke = true) {
  c.fillStyle = fill; c.fill();
  if (stroke) { c.lineWidth = LW; c.strokeStyle = LINE; c.stroke(); }
}
function circle(c: Ctx, x: number, y: number, r: number) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
function ellipse(c: Ctx, x: number, y: number, rx: number, ry: number) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), 0, 0, Math.PI * 2); }
// A limb: a thick rounded line with an outline, drawn as two strokes.
function limb(c: Ctx, pts: number[][], w: number, color: string) {
  c.lineCap = 'round'; c.lineJoin = 'round';
  const path = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); };
  path(); c.strokeStyle = LINE; c.lineWidth = w + LW * 2; c.stroke();
  path(); c.strokeStyle = color; c.lineWidth = w; c.stroke();
}

export function drawAvatar(c: Ctx, look: Look, o: AvatarOpts) {
  const t = o.t ?? 0, pose = o.pose ?? 'stand', back = !!o.back;
  const skin = SKIN[look.skin], hair = HAIR_COLORS[look.hairColor], top = TOP_COLORS[look.topColor];
  const pants = PANTS[look.pants], shoe = SHOES[look.shoes], hatC = TOP_COLORS[look.hatColor];
  LINE = o.line ?? '#2B1B6E';
  LW = Math.min(4.2, Math.max(1.15, 1.4 * o.s)) / o.s;

  c.save();
  c.translate(o.x, o.y);
  c.scale(o.s * (o.face ?? 1), o.s);

  const walking = pose === 'walk';
  const sitting = pose === 'sit' || pose === 'type' || pose === 'drive';
  const ph = t * 9;
  let oy = 0;
  if (walking) oy = -Math.abs(Math.sin(ph)) * 1.6;
  else if (pose === 'cheer') oy = -Math.abs(Math.sin(t * 6)) * 6;
  else oy = Math.sin(t * 2.2) * 0.55;
  if (sitting) oy += 8;

  if (o.shadow !== false) { c.fillStyle = 'rgba(25,12,70,0.22)'; ellipse(c, 0, 0, sitting ? 15 : 13, 3.6); c.fill(); }

  const hc = -56 + oy; // head center
  const T = hc - 14;    // top of the head

  // Long hair falls behind the body.
  if (look.hair === 'long' && !back) {
    c.beginPath(); rr(c, -16, hc - 8, 32, 33, 10); fs(c, hair);
  }
  // A hoodie's hood sits behind the neck.
  if (look.top === 'hoodie' && !back) { c.beginPath(); ellipse(c, 0, hc + 15, 13, 6); fs(c, shade(top, -0.18)); }

  // Legs and shoes.
  if (!(sitting && back)) {
    if (sitting) {
      c.beginPath(); rr(c, -10, -16 + oy - 8 + 8, 20, 8, 4); fs(c, pants);
      limb(c, [[-5, -9], [-5, -3]], 6, pants); limb(c, [[5, -9], [5, -3]], 6, pants);
      c.beginPath(); rr(c, -10, -4.5, 9.5, 5, 2.4); fs(c, shoe); c.beginPath(); rr(c, 0.5, -4.5, 9.5, 5, 2.4); fs(c, shoe);
    } else {
      const lL = walking ? Math.max(0, Math.cos(ph)) * 2.2 : 0, lR = walking ? Math.max(0, -Math.cos(ph)) * 2.2 : 0;
      const dL = walking ? Math.sin(ph) * 1.4 : 0;
      limb(c, [[-4.6, -21 + oy], [-4.6 + dL, -4 - lL]], 6.4, pants);
      limb(c, [[4.6, -21 + oy], [4.6 - dL, -4 - lR]], 6.4, pants);
      c.beginPath(); rr(c, -10 + dL, -5 - lL, 10, 5.2, 2.5); fs(c, shoe);
      c.beginPath(); rr(c, 0 - dL, -5 - lR, 10, 5.2, 2.5); fs(c, shoe);
      if (shoe === SHOES[0]) { c.strokeStyle = shade(LINE, 0.45); c.lineWidth = LW * 0.7; c.beginPath(); c.moveTo(-9 + dL, -2 - lL); c.lineTo(-1 + dL, -2 - lL); c.moveTo(1 - dL, -2 - lR); c.lineTo(9 - dL, -2 - lR); c.stroke(); }
    }
  }

  // Arms, by pose. Points run shoulder, elbow, hand.
  const sleeveLong = look.top === 'hoodie' || look.top === 'shirt';
  const arm = (pts: number[][], hand = true) => {
    if (sleeveLong) limb(c, pts, 6.6, top);
    else { limb(c, [pts[0], pts[1]], 7.4, top); limb(c, [pts[1], pts[2]], 5.4, skin); limb(c, [pts[0], [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2]], 7.4, top); }
    if (hand) { circle(c, pts[2][0], pts[2][1], 3.1); fs(c, skin); }
  };
  const sh = -37 + oy;
  const armsBehind = () => {
    if (back && (pose === 'type' || pose === 'drive')) {
      const k = Math.sin(t * 14) * 0.8;
      arm([[-11, sh], [-13.5, sh + 7], [-9, sh + 10 + k]], false); arm([[11, sh], [13.5, sh + 7], [9, sh + 10 - k]], false);
      return true;
    }
    return false;
  };
  const armsFront = () => {
    if (pose === 'cheer') { arm([[-11, sh], [-16, sh - 9], [-17, sh - 19]]); arm([[11, sh], [16, sh - 9], [17, sh - 19]]); return; }
    if (pose === 'wave') {
      const w = Math.sin(t * 10) * 3;
      arm([[-11, sh], [-13.5, sh + 7], [-13.5, sh + 15]]); arm([[11, sh], [17, sh - 6], [18 + w, sh - 16]]); return;
    }
    if (pose === 'shake') {
      const k = Math.sin(t * 18) * 2.6;
      // a silver shaker held up by the shoulder
      c.save(); c.translate(9, sh - 10 + k); c.rotate(-0.35);
      c.beginPath(); rr(c, -3.6, -9, 7.2, 15, 2.6); fs(c, '#D7DCE8'); c.beginPath(); rr(c, -2.6, -12, 5.2, 4, 1.6); fs(c, '#B9C0D0');
      c.restore();
      arm([[-11, sh], [-6, sh + 5], [4, sh - 5 + k]]); arm([[11, sh], [15, sh - 2], [11, sh - 12 + k]]); return;
    }
    if (pose === 'type') {
      const k = Math.sin(t * 14) * 0.9;
      arm([[-11, sh], [-12, sh + 8], [-5, sh + 12 + k]]); arm([[11, sh], [12, sh + 8], [5, sh + 12 - k]]); return;
    }
    if (pose === 'talk') {
      const k = Math.sin(t * 5) * 2;
      arm([[-11, sh], [-13.5, sh + 7], [-13.5, sh + 15]]); arm([[11, sh], [15, sh + 6], [10 + k, sh + 3]]); return;
    }
    const sw = walking ? Math.sin(ph) * 2.4 : 0;
    arm([[-11, sh], [-13.2, sh + 7], [-13.6 - sw * 0.3, sh + 15 + (walking ? -Math.abs(sw) * 0.3 : 0)]]);
    arm([[11, sh], [13.2, sh + 7], [13.6 + sw * 0.3, sh + 15]]);
  };

  // Neck, torso and the details of the top.
  c.beginPath(); rr(c, -4, hc + 9, 8, 7, 2); fs(c, shade(skin, -0.12));
  const behind = armsBehind();
  const hem = look.top === 'hoodie' ? -17.5 : -19;
  c.beginPath(); rr(c, -11.8, -41.5 + oy, 23.6, hem + 41.5, 6.5); fs(c, top);
  shadeIn(c, () => rr(c, -11.8, -41.5 + oy, 23.6, hem + 41.5, 6.5), -12, 12, 'rgba(255,255,255,0.16)', 'rgba(20,10,60,0.22)');
  c.fillStyle = 'rgba(20,10,60,0.16)'; ellipse(c, 0, -40.5 + oy, 9, 3.2); c.fill();
  const dark = shade(top, -0.2), light = shade(top, 0.35);
  c.lineWidth = LW * 0.75; c.strokeStyle = dark;
  if (!back) {
    if (look.top === 'tee') { c.beginPath(); c.arc(0, -41.5 + oy, 4.2, 0, Math.PI); c.fillStyle = shade(skin, -0.08); c.fill(); c.strokeStyle = LINE; c.lineWidth = LW * 0.8; c.stroke(); }
    if (look.top === 'hoodie') {
      c.beginPath(); rr(c, -7.5, -28 + oy, 15, 8, 3); c.lineWidth = LW * 0.8; c.strokeStyle = LINE; c.stroke();
      c.strokeStyle = '#F4F1FF'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-2.6, -40 + oy); c.lineTo(-2.8, -33 + oy); c.moveTo(2.6, -40 + oy); c.lineTo(2.8, -34 + oy); c.stroke();
    }
    if (look.top === 'shirt' || look.top === 'polo') {
      const cc = look.top === 'shirt' ? '#FFFFFF' : light;
      c.beginPath(); c.moveTo(-5.5, -41.5 + oy); c.lineTo(0, -37.5 + oy); c.lineTo(-1.5, -35.5 + oy); c.lineTo(-6.5, -39 + oy); c.closePath(); fs(c, cc);
      c.beginPath(); c.moveTo(5.5, -41.5 + oy); c.lineTo(0, -37.5 + oy); c.lineTo(1.5, -35.5 + oy); c.lineTo(6.5, -39 + oy); c.closePath(); fs(c, cc);
      c.strokeStyle = dark; c.lineWidth = LW * 0.7; c.beginPath(); c.moveTo(0, -37 + oy); c.lineTo(0, (look.top === 'shirt' ? hem - 1 : -31) + oy); c.stroke();
      c.fillStyle = LINE; for (const yy of look.top === 'shirt' ? [-33, -28, -23] : [-35, -32]) { circle(c, 0.01, yy + oy, 0.75); c.fill(); }
    }
  } else if (look.top === 'hoodie') {
    c.beginPath(); c.moveTo(-8, -41 + oy); c.quadraticCurveTo(0, -27 + oy, 8, -41 + oy); c.closePath(); fs(c, shade(top, -0.12));
  }
  c.strokeStyle = dark; c.lineWidth = LW * 0.7; c.beginPath(); c.moveTo(-10, hem - 2.2); c.lineTo(10, hem - 2.2); c.stroke();
  if (!behind) armsFront();

  // Head.
  if (!back) { circle(c, -12.8, hc + 1, 3.3); fs(c, skin); circle(c, 12.8, hc + 1, 3.3); fs(c, skin); }
  if (look.hair === 'bun') { circle(c, 0, T - 4.5, 6.2); fs(c, hair); }
  if (look.hair === 'curly' && !back) curls(c, hc, T, hair, back);
  c.beginPath(); rr(c, -13, T, 26, 27.5, 11.5); fs(c, skin);
  shadeIn(c, () => rr(c, -13, T, 26, 27.5, 11.5), -13, 13, 'rgba(255,240,225,0.22)', 'rgba(150,60,60,0.16)');
  if (look.hair === 'curly' && back) curls(c, hc, T, hair, back);
  if (back) { circle(c, -12.8, hc + 1, 3.3); fs(c, skin); circle(c, 12.8, hc + 1, 3.3); fs(c, skin); }

  if (!back) {
    const fx = 2.2;
    // blush
    c.fillStyle = 'rgba(255,92,92,0.22)'; circle(c, fx - 8.5, hc + 5.5, 2.7); c.fill(); circle(c, fx + 8.5, hc + 5.5, 2.7); c.fill();
    beard(c, look.beard, hc, fx, hair);
    // eyes
    const blink = (t % 4.3) < 0.13 || o.mood === 'sleepy';
    c.fillStyle = LINE;
    for (const ex of [fx - 5, fx + 5]) {
      if (blink) { c.lineWidth = 1.3; c.strokeStyle = LINE; c.beginPath(); c.moveTo(ex - 2, hc + 1); c.quadraticCurveTo(ex, hc + 2.2, ex + 2, hc + 1); c.stroke(); }
      else { ellipse(c, ex, hc + 0.8, 1.9, 2.6); c.fill(); c.fillStyle = '#FFFFFF'; circle(c, ex + 0.6, hc - 0.2, 0.65); c.fill(); c.fillStyle = LINE; }
    }
    // brows
    c.strokeStyle = shade(hair, -0.15); c.lineWidth = 1.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(fx - 7, hc - 4.3); c.lineTo(fx - 3.2, hc - 4.8); c.moveTo(fx + 3.2, hc - 4.8); c.lineTo(fx + 7, hc - 4.3); c.stroke();
    // nose
    c.strokeStyle = shade(skin, -0.25); c.lineWidth = 1.1; c.beginPath(); c.moveTo(fx + 1.2, hc + 2.2); c.quadraticCurveTo(fx + 2.4, hc + 4.4, fx + 0.6, hc + 4.6); c.stroke();
    // mouth
    const mouthC = look.beard === 'full' || look.beard === 'short' ? '#FFFFFF' : LINE;
    if (o.mood === 'wow' || pose === 'cheer') { c.fillStyle = '#7A2234'; ellipse(c, fx, hc + 8, 2.6, 2.4); c.fill(); c.strokeStyle = LINE; c.lineWidth = 1; c.stroke(); }
    else if (o.mood === 'happy' || pose === 'talk' || pose === 'wave') {
      c.beginPath(); c.moveTo(fx - 3.4, hc + 6.6); c.quadraticCurveTo(fx, hc + 11.2, fx + 3.4, hc + 6.6); c.closePath(); c.fillStyle = '#7A2234'; c.fill(); c.strokeStyle = LINE; c.lineWidth = 1; c.stroke();
    } else { c.strokeStyle = mouthC; c.lineWidth = 1.3; c.beginPath(); c.moveTo(fx - 2.8, hc + 7.2); c.quadraticCurveTo(fx, hc + 9.2, fx + 2.8, hc + 7.2); c.stroke(); }
    if (look.beard === 'mustache' || look.beard === 'goatee' || look.beard === 'short' || look.beard === 'full') mustache(c, hc, fx, hair);
  }

  hairFront(c, look, hc, T, hair, back);
  if (look.hair !== 'bald' && look.hat === 'none') { c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.arc(-1, T + 9, 10, Math.PI * 1.2, Math.PI * 1.45); c.stroke(); }
  if (!back) glasses(c, look.glasses, hc, 2.2);
  hat(c, look.hat, hc, T, hatC, back);

  c.restore();
}

// A soft left-to-right light across a shape, clipped to it, with the outline drawn again on top.
function shadeIn(c: Ctx, path: () => void, x0: number, x1: number, light: string, dark: string) {
  c.save(); path(); c.clip();
  const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, light); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, dark);
  c.fillStyle = g; c.fillRect(x0 - 2, -120, x1 - x0 + 4, 200); c.restore();
  path(); c.lineWidth = LW; c.strokeStyle = LINE; c.stroke();
}

function curls(c: Ctx, hc: number, T: number, hair: string, back: boolean) {
  const pts: number[][] = [];
  for (let a = 0; a <= 12; a++) {
    const ang = Math.PI * (1.0 + a / 12);
    pts.push([Math.cos(ang) * 14, hc - 3 + Math.sin(ang) * 15]);
  }
  pts.push([-7, T - 3], [0, T - 5], [7, T - 3]);
  if (back) pts.push([-13, hc + 6], [13, hc + 6], [-7, hc + 8], [7, hc + 8], [0, hc + 9]);
  c.fillStyle = LINE; for (const p of pts) { circle(c, p[0], p[1], 5.4 + LW); c.fill(); }
  c.fillStyle = hair; for (const p of pts) { circle(c, p[0], p[1], 5.4); c.fill(); }
}

function hairFront(c: Ctx, look: Look, hc: number, T: number, hair: string, back: boolean) {
  const h = look.hair;
  const strand = shade(hair, -0.3);
  if (h === 'bald') { c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.6; c.beginPath(); c.arc(-3, T + 8, 6, Math.PI * 1.15, Math.PI * 1.55); c.stroke(); return; }
  if (h === 'curly') { if (!back) { c.fillStyle = LINE; for (const x of [-8, -2, 4, 9]) { circle(c, x, T + 3, 4.6 + LW); c.fill(); } c.fillStyle = hair; for (const x of [-8, -2, 4, 9]) { circle(c, x, T + 3, 4.6); c.fill(); } } return; }
  if (back) {
    const bottom = h === 'buzz' ? hc + 4 : h === 'long' ? hc + 22 : hc + 8;
    const wide = h === 'long' ? 16 : 13.6;
    c.beginPath(); c.moveTo(-wide, bottom - 4); c.lineTo(-13.8, T + 8); c.quadraticCurveTo(-14, T - 2.6, 0, T - 2.8); c.quadraticCurveTo(14, T - 2.6, 13.8, T + 8);
    c.lineTo(wide, bottom - 4); c.quadraticCurveTo(0, bottom + 3, -wide, bottom - 4); c.closePath(); fs(c, hair);
    if (h === 'bun') { circle(c, 0, T - 4.5, 6.2); fs(c, hair); }
    if (h === 'spiky') spikes(c, T, hair);
    return;
  }
  if (h === 'buzz') {
    c.beginPath(); c.moveTo(-13.4, hc - 2); c.lineTo(-13.8, T + 6); c.quadraticCurveTo(-13.8, T - 1.6, 0, T - 1.8); c.quadraticCurveTo(13.8, T - 1.6, 13.8, T + 6);
    c.lineTo(13.4, hc - 2); c.quadraticCurveTo(0, hc - 7.5, -13.4, hc - 2); c.closePath(); fs(c, hair);
    c.fillStyle = shade(hair, 0.18); for (let i = 0; i < 14; i++) { circle(c, -10 + (i * 37) % 20, T + 1 + ((i * 13) % 7), 0.45); c.fill(); }
    return;
  }
  // a cap of hair over the top of the head, with a fringe of a few locks
  c.beginPath();
  c.moveTo(-13.8, hc + 2); c.lineTo(-14.2, T + 7); c.quadraticCurveTo(-14.4, T - 3.2, 0, T - 3.4); c.quadraticCurveTo(14.4, T - 3.2, 14.2, T + 7); c.lineTo(13.8, hc + 1);
  if (h === 'side') {
    c.lineTo(12.6, hc - 3); c.quadraticCurveTo(6, hc - 3.6, 2, hc - 6.4); c.quadraticCurveTo(-4, hc - 9.6, -9, hc - 6.2); c.quadraticCurveTo(-12, hc - 3.6, -12.6, hc - 1.5);
  } else if (h === 'long') {
    c.lineTo(12.4, hc - 4); c.quadraticCurveTo(6, hc - 5, 1, T + 3); c.quadraticCurveTo(-6, hc - 5, -12.4, hc - 4);
  } else {
    c.lineTo(12.4, hc - 3.4);
    const xs = [12.4, 7.5, 2.5, -2.5, -7.5, -12.4];
    for (let i = 0; i < xs.length - 1; i++) { const m = (xs[i] + xs[i + 1]) / 2; c.quadraticCurveTo(m, hc - 1.8 - (i % 2) * 1.4, xs[i + 1], hc - 4.6); }
  }
  c.closePath(); fs(c, hair);
  c.strokeStyle = strand; c.lineWidth = 0.9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-6, T + 2); c.quadraticCurveTo(-3, T + 5, -4, T + 9); c.moveTo(4, T + 1); c.quadraticCurveTo(7, T + 4, 6, T + 8); c.stroke();
  if (h === 'quiff') {
    c.beginPath(); c.moveTo(-9, T + 4); c.quadraticCurveTo(-8, T - 9, 3, T - 9.5); c.quadraticCurveTo(12, T - 9, 11, T + 3); c.quadraticCurveTo(2, T - 1, -9, T + 4); c.closePath(); fs(c, hair);
    c.strokeStyle = strand; c.lineWidth = 0.9; c.beginPath(); c.moveTo(-4, T - 4); c.quadraticCurveTo(2, T - 8, 8, T - 4); c.stroke();
  }
  if (h === 'spiky') spikes(c, T, hair);
  if (h === 'bun') { c.strokeStyle = strand; c.lineWidth = 0.9; c.beginPath(); c.moveTo(-9, T + 3); c.quadraticCurveTo(0, T - 4, 9, T + 3); c.stroke(); }
}

function spikes(c: Ctx, T: number, hair: string) {
  c.beginPath(); c.moveTo(-13, T + 5);
  const xs = [-13, -9, -4.5, 0, 4.5, 9, 13];
  for (let i = 0; i < xs.length - 1; i++) { c.lineTo((xs[i] + xs[i + 1]) / 2, T - 7 - (i % 2) * 2.5); c.lineTo(xs[i + 1], T + 2); }
  c.lineTo(13, T + 5); c.closePath(); fs(c, hair);
}

function beard(c: Ctx, b: Look['beard'], hc: number, fx: number, hair: string) {
  if (b === 'none' || b === 'mustache') return;
  if (b === 'goatee') { c.beginPath(); ellipse(c, fx, hc + 11.6, 4.4, 3.3); fs(c, hair); return; }
  const deep = b === 'full' ? 21 : 16;
  c.beginPath();
  c.moveTo(-13, hc - 1); c.lineTo(-13, hc + 5);
  c.quadraticCurveTo(-12, deep * 0.8 + hc, fx, hc + deep); c.quadraticCurveTo(12, deep * 0.8 + hc, 13, hc + 5); c.lineTo(13, hc - 1);
  c.lineTo(10.8, hc - 1); c.quadraticCurveTo(10.5, hc + 7.5, fx + 4.2, hc + 9.6); c.quadraticCurveTo(fx, hc + 11, fx - 4.2, hc + 9.6); c.quadraticCurveTo(-10.5, hc + 7.5, -10.8, hc - 1);
  c.closePath();
  if (b === 'stubble') { c.fillStyle = hair; c.globalAlpha = 0.3; c.fill(); c.globalAlpha = 1; }
  else fs(c, hair);
}
function mustache(c: Ctx, hc: number, fx: number, hair: string) {
  c.beginPath(); c.moveTo(fx - 5, hc + 6.6); c.quadraticCurveTo(fx - 2, hc + 3.6, fx, hc + 5); c.quadraticCurveTo(fx + 2, hc + 3.6, fx + 5, hc + 6.6);
  c.quadraticCurveTo(fx, hc + 6, fx - 5, hc + 6.6); c.closePath(); fs(c, hair);
}

function glasses(c: Ctx, g: Look['glasses'], hc: number, fx: number) {
  if (g === 'none') return;
  c.lineWidth = 1.25; c.strokeStyle = LINE;
  const lens = (x: number) => {
    if (g === 'round') { circle(c, x, hc + 1, 4.3); c.fillStyle = 'rgba(210,235,255,0.32)'; c.fill(); c.stroke(); }
    else { rr(c, x - 4.6, hc - 2.6, 9.2, 7, 2.2); c.fillStyle = g === 'sun' ? '#1E1C2C' : 'rgba(210,235,255,0.32)'; c.fill(); c.stroke(); }
    if (g === 'sun') { c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(x - 2.4, hc - 0.6); c.lineTo(x - 0.4, hc - 1.6); c.stroke(); c.strokeStyle = LINE; c.lineWidth = 1.25; }
  };
  lens(fx - 5); lens(fx + 5);
  c.beginPath(); c.moveTo(fx - 0.6, hc + 0.4); c.quadraticCurveTo(fx, hc - 0.6, fx + 0.6, hc + 0.4); c.moveTo(fx - 9.4, hc); c.lineTo(-12.6, hc - 0.6); c.moveTo(fx + 9.6, hc); c.lineTo(12.8, hc - 0.6); c.stroke();
}

function hat(c: Ctx, h: Look['hat'], hc: number, T: number, col: string, back: boolean) {
  if (h === 'none') return;
  if (h === 'beanie') {
    circle(c, 0, T - 8, 3.6); fs(c, '#F4F1FF');
    c.beginPath(); c.moveTo(-14.6, hc - 2); c.quadraticCurveTo(-15, T - 7, 0, T - 7.4); c.quadraticCurveTo(15, T - 7, 14.6, hc - 2); c.closePath(); fs(c, col);
    c.beginPath(); rr(c, -15.2, hc - 6.5, 30.4, 6.5, 3); fs(c, shade(col, -0.18));
    c.strokeStyle = shade(col, -0.3); c.lineWidth = 0.8; c.beginPath(); for (let x = -12; x <= 12; x += 4) { c.moveTo(x, hc - 6); c.lineTo(x, hc - 0.5); } c.stroke();
    return;
  }
  // a baseball cap; the brim points where he faces, or backwards
  const brimFwd = (h === 'cap') !== back;
  if (!brimFwd) { c.beginPath(); c.moveTo(-4, hc - 3.4); c.quadraticCurveTo(-14, hc - 4, -17.5, hc - 1.6); c.quadraticCurveTo(-12, hc - 0.6, -4, hc - 1.2); c.closePath(); fs(c, shade(col, -0.2)); }
  c.beginPath(); c.moveTo(-14.4, hc - 2.6); c.quadraticCurveTo(-15, T - 6, 0, T - 6.4); c.quadraticCurveTo(15, T - 6, 14.4, hc - 2.6); c.closePath(); fs(c, col);
  c.strokeStyle = shade(col, -0.25); c.lineWidth = 0.9; c.beginPath(); c.moveTo(0, T - 6); c.quadraticCurveTo(-3, hc - 8, -2, hc - 2.8); c.stroke();
  circle(c, 0, T - 6.2, 1.4); fs(c, shade(col, -0.2));
  if (brimFwd) { c.beginPath(); c.moveTo(2, hc - 3.6); c.quadraticCurveTo(16, hc - 4.4, 22, hc - 0.8); c.quadraticCurveTo(14, hc + 0.6, 2, hc - 1); c.closePath(); fs(c, shade(col, -0.2)); }
}
