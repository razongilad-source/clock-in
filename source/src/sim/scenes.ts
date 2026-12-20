import { shade } from './look';
import {
  Ctx, K, P, P3, RX, RY, V, WH, WT, box, cyl, extrude, floorEllipse, hitBox, onPlaneX, onPlaneY, onPlaneZ, onStrip, poly, rr,
} from './iso';

// The four rooms of the world. Each draws its shell, then its furniture and the avatar sorted back to front.
export type SceneId = 'home' | 'work' | 'bar' | 'garage';
export type Puff = { x: number; y: number; z: number; r: number; born: number };
export type SceneState = {
  t: number;              // seconds, for animation
  hour: number;           // real local time, 0 to 24
  has: (id: string) => boolean; // unlocked room items
  avatar: null | { x: number; y: number; draw: () => void; sleeping?: boolean; drawHead?: (x: number, y: number, s: number) => void };
  carOn: boolean; carT: number; puffs: Puff[];
  history: number[];      // net worth by month, for the wall screen
  jobName: string;
  hot: string | null;     // item just tapped, briefly highlighted
  tvOn: boolean;
};

type D = { k: number; d: () => void };
const FONT = (w: number, px: number) => `${w} ${px}px Rubik_900Black, Rubik, system-ui, sans-serif`;
const FONTB = (px: number) => `700 ${px}px Rubik_700Bold, Rubik, system-ui, sans-serif`;

/* ------------------------------------------------------------------ shared pieces */

function softShadow(v: V, x: number, y: number, w: number, d: number, a = 0.28) {
  onPlaneZ(v, 0.001, x, y, c => {
    c.shadowColor = `rgba(22,12,64,${a})`; c.shadowBlur = v.u * 0.45;
    c.fillStyle = `rgba(22,12,64,${a * 0.65})`; rr(c, 4, 4, w * 100 - 8, d * 100 - 8, 18); c.fill();
    c.shadowBlur = 0;
  });
}

type Shell = { floor: string; slab: string; wallL: string; wallR: string; cap: string; base: string; pattern?: (c: Ctx) => void };
function shell(v: V, s: Shell) {
  const c = v.c;
  // the whole diorama floats on a soft shadow
  const [ax, ay] = P(v, RX / 2, RY / 2, -0.45);
  c.save(); c.fillStyle = 'rgba(22,12,64,0.16)'; c.shadowColor = 'rgba(22,12,64,0.3)'; c.shadowBlur = v.u * 0.8; c.beginPath(); c.ellipse(ax, ay + v.u * 0.9, v.u * 7.2, v.u * 3.6, 0, 0, Math.PI * 2); c.fill(); c.restore();
  box(v, -WT, -WT, -0.45, RX + WT, RY + WT, 0.45, s.slab, { top: s.floor });
  // floor pattern, clipped to the floor
  onPlaneZ(v, 0, 0, 0, cc => {
    cc.save(); cc.beginPath(); cc.rect(0, 0, RX * 100, RY * 100); cc.clip();
    s.pattern?.(cc);
    // ambient shade along the walls
    let g = cc.createLinearGradient(0, 0, 0, 140); g.addColorStop(0, 'rgba(22,12,64,0.22)'); g.addColorStop(1, 'rgba(22,12,64,0)');
    cc.fillStyle = g; cc.fillRect(0, 0, RX * 100, 140);
    g = cc.createLinearGradient(0, 0, 140, 0); g.addColorStop(0, 'rgba(22,12,64,0.2)'); g.addColorStop(1, 'rgba(22,12,64,0)');
    cc.fillStyle = g; cc.fillRect(0, 0, 140, RY * 100);
    cc.restore();
  });
  // walls: right first, then left over the corner
  const gr = (zTop: string, zBot: string, x0: number, y0: number, x1: number, y1: number) => {
    const [, sy0] = P(v, x0, y0, WH), [, sy1] = P(v, x1, y1, 0);
    const g = c.createLinearGradient(0, sy0, 0, sy1); g.addColorStop(0, zTop); g.addColorStop(1, zBot); return g;
  };
  poly(v, [[RX, -WT, -0.45], [RX, 0, -0.45], [RX, 0, WH], [RX, -WT, WH]], shade(s.cap, -0.12));
  poly(v, [[-WT, 0, -0.45], [RX, 0, -0.45], [RX, 0, WH], [-WT, 0, WH]], gr(shade(s.wallR, 0.06), shade(s.wallR, -0.06), 0, 0, RX, 0) as unknown as string);
  poly(v, [[-WT, -WT, WH], [RX, -WT, WH], [RX, 0, WH], [-WT, 0, WH]], s.cap);
  poly(v, [[0, 0, -0.45], [0, RY, -0.45], [0, RY, WH], [0, 0, WH]], gr(shade(s.wallL, 0.08), shade(s.wallL, -0.04), 0, RY, 0, 0) as unknown as string);
  poly(v, [[-WT, RY, -0.45], [0, RY, -0.45], [0, RY, WH], [-WT, RY, WH]], shade(s.cap, -0.08));
  poly(v, [[-WT, 0, WH], [0, 0, WH], [0, RY, WH], [-WT, RY, WH]], s.cap);
  // baseboards
  poly(v, [[0, 0.001, 0], [RX, 0.001, 0], [RX, 0.001, 0.16], [0, 0.001, 0.16]], s.base, true, v.lw * 0.7);
  poly(v, [[0.001, 0, 0], [0.001, RY, 0], [0.001, RY, 0.16], [0.001, 0, 0.16]], shade(s.base, -0.06), true, v.lw * 0.7);
  // a soft shade in the corner where the walls meet
  const [kx, ky] = P(v, 0, 0, WH * 0.5);
  const g = c.createLinearGradient(kx - v.u * 0.9, 0, kx + v.u * 0.9, 0);
  g.addColorStop(0, 'rgba(22,12,64,0)'); g.addColorStop(0.5, 'rgba(22,12,64,0.12)'); g.addColorStop(1, 'rgba(22,12,64,0)');
  c.fillStyle = g; c.fillRect(kx - v.u * 0.9, ky - WH * v.u * 0.5, v.u * 1.8, WH * v.u);
}

export function skyColors(h: number) {
  if (h < 5 || h >= 21) return { top: '#0B0826', bot: '#2B1B6E', sun: false, moon: true, stars: 1 };
  if (h < 6.5) return { top: '#3B2B9A', bot: '#FF9A8B', sun: true, moon: false, stars: 0.3 };
  if (h < 8) return { top: '#7EC4FF', bot: '#FFD8A8', sun: true, moon: false, stars: 0 };
  if (h < 16.5) return { top: '#4FA9FF', bot: '#C9E9FF', sun: true, moon: false, stars: 0 };
  if (h < 18.5) return { top: '#FF7AC6', bot: '#FFB44D', sun: true, moon: false, stars: 0 };
  return { top: '#2A1E6E', bot: '#FF6F61', sun: false, moon: true, stars: 0.5 };
}
export function nightness(h: number) {
  if (h >= 7.5 && h < 17.5) return 0;
  if (h >= 17.5 && h < 20.5) return (h - 17.5) / 3;
  if (h >= 5 && h < 7.5) return 1 - (h - 5) / 2.5;
  return 1;
}

// A window in the left wall with the real sky behind it.
function windowL(v: V, st: SceneState, y0: number, y1: number, z0: number, z1: number, curtain = '#FF5C5C') {
  const sky = skyColors(st.hour), w = y1 - y0, h = z1 - z0;
  onPlaneX(v, 0.002, y1, z1, c => {
    const W = w * 100, H = h * 100;
    c.fillStyle = '#FFFFFF'; rr(c, -10, -10, W + 20, H + 20, 10); c.fill(); c.strokeStyle = v.line; c.lineWidth = 2.2; c.stroke();
    c.save(); rr(c, 6, 6, W - 12, H - 12, 6); c.clip();
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky.top); g.addColorStop(1, sky.bot); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (sky.stars) { c.fillStyle = `rgba(255,255,255,${0.85 * sky.stars})`; for (let i = 0; i < 26; i++) { const sx = (i * 73) % W, sy = (i * 41) % (H * 0.7); const tw = 0.6 + 0.4 * Math.sin(st.t * 2 + i); c.globalAlpha = tw * sky.stars; c.fillRect(sx, sy, 2.4, 2.4); } c.globalAlpha = 1; }
    if (sky.moon) { c.fillStyle = '#FFF4C9'; c.beginPath(); c.arc(W * 0.7, H * 0.3, 16, 0, 7); c.fill(); c.fillStyle = sky.top; c.beginPath(); c.arc(W * 0.7 + 7, H * 0.3 - 5, 14, 0, 7); c.fill(); }
    if (sky.sun) { const sh = Math.max(0, Math.min(1, (st.hour - 6) / 12)); const sx = W * (0.15 + 0.7 * sh), sy = H * (0.75 - Math.sin(sh * Math.PI) * 0.55);
      c.fillStyle = 'rgba(255,240,180,0.35)'; c.beginPath(); c.arc(sx, sy, 30, 0, 7); c.fill(); c.fillStyle = '#FFE27A'; c.beginPath(); c.arc(sx, sy, 15, 0, 7); c.fill(); }
    // drifting clouds and a far skyline
    c.fillStyle = sky.stars ? 'rgba(180,170,255,0.25)' : 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 3; i++) { const cx = ((st.t * (6 + i * 3) + i * 90) % (W + 120)) - 60, cy = 30 + i * 28;
      c.beginPath(); c.arc(cx, cy, 13, 0, 7); c.arc(cx + 16, cy - 6, 16, 0, 7); c.arc(cx + 34, cy, 12, 0, 7); c.fill(); }
    c.fillStyle = sky.stars ? '#1A1245' : 'rgba(80,70,160,0.35)';
    const bs = [[0, 40], [22, 62], [48, 34], [70, 78], [96, 50], [120, 66], [150, 40], [176, 86], [200, 55], [226, 70], [250, 45]];
    for (const [bx, bh] of bs) { if (bx > W) break; c.fillRect(bx, H - bh * 0.7, 24, bh); }
    if (sky.stars) { c.fillStyle = '#FFE27A'; for (let i = 0; i < 14; i++) { const bx = (i * 37) % W, by = H - 10 - (i * 13) % 30; if ((i + Math.floor(st.t / 3)) % 4) c.fillRect(bx, by, 3, 3); } }
    c.restore();
    // frame bars and a sill
    c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; c.beginPath(); c.moveTo(W / 2, 6); c.lineTo(W / 2, H - 6); c.moveTo(6, H * 0.45); c.lineTo(W - 6, H * 0.45); c.stroke();
    c.strokeStyle = v.line; c.lineWidth = 1.2; rr(c, 6, 6, W - 12, H - 12, 6); c.stroke();
    // curtains
    c.fillStyle = curtain;
    for (const side of [0, 1]) {
      c.beginPath(); const x0 = side ? W - 6 : -16, dir = side ? -1 : 1;
      c.moveTo(x0, -16); c.lineTo(x0 + dir * 44, -16); c.quadraticCurveTo(x0 + dir * 30, H * 0.5, x0 + dir * 40, H + 14); c.lineTo(x0, H + 14); c.closePath();
      c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.6; c.stroke();
      c.strokeStyle = shade(curtain, -0.2); c.lineWidth = 1.4; c.beginPath(); c.moveTo(x0 + dir * 14, -10); c.quadraticCurveTo(x0 + dir * 10, H * 0.5, x0 + dir * 16, H + 8); c.stroke();
    }
    c.fillStyle = '#2B1B6E'; c.fillRect(-26, -22, W + 52, 7);
  });
  box(v, 0, y0 - 0.12, z0 - 0.14, 0.22, w + 0.24, 0.1, '#FFFFFF');
}
// Sunlight from the left window falls on the floor during the day.
function sunPatch(v: V, st: SceneState, y0: number, y1: number) {
  const n = nightness(st.hour); if (n >= 1) return;
  const a = 0.22 * (1 - n);
  poly(v, [[0.02, y0, 0.002], [0.02, y1, 0.002], [2.9, y1 + 1.3, 0.002], [2.9, y0 + 1.3, 0.002]], `rgba(255,236,170,${a})`, false);
}

// A wall clock with the real time.
function clockOn(v: V, plane: 'x' | 'y', pos: number, zc: number, now: Date, r = 0.36) {
  const draw = (c: Ctx) => {
    const R = r * 100;
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.lineWidth = 7; c.strokeStyle = '#2B1B6E'; c.stroke();
    c.fillStyle = '#2B1B6E'; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.beginPath(); c.arc(Math.sin(a) * R * 0.78, -Math.cos(a) * R * 0.78, i % 3 ? 1.8 : 3.2, 0, 7); c.fill(); }
    const hm = now.getHours() % 12 + now.getMinutes() / 60, mm = now.getMinutes() + now.getSeconds() / 60;
    c.lineCap = 'round';
    c.strokeStyle = '#2B1B6E'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(hm / 12 * 6.283) * R * 0.48, -Math.cos(hm / 12 * 6.283) * R * 0.48); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(mm / 60 * 6.283) * R * 0.7, -Math.cos(mm / 60 * 6.283) * R * 0.7); c.stroke();
    c.strokeStyle = '#FF5C5C'; c.lineWidth = 2; const sa = now.getSeconds() / 60 * 6.283; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(sa) * R * 0.78, -Math.cos(sa) * R * 0.78); c.stroke();
    c.fillStyle = '#FF5C5C'; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill();
  };
  if (plane === 'y') onPlaneY(v, 0.003, pos, zc, draw); else onPlaneX(v, 0.003, pos, zc, draw);
}

function plant(v: V, x: number, y: number, t: number, hit?: string, big = 1) {
  softShadow(v, x - 0.35, y - 0.35, 0.7, 0.7, 0.2);
  cyl(v, x, y, 0, 0.26 * big, 0.42 * big, '#E27648', '#F08A5D', hit);
  const [px, py] = P(v, x, y, 0.42 * big);
  const c = v.c, u = v.u * big;
  const leaves = [[-0.5, -1.15, -0.55], [0.45, -1.2, 0.5], [-0.05, -1.5, 0], [-0.62, -0.7, -0.9], [0.62, -0.75, 0.9], [0.2, -1.05, 0.25], [-0.25, -1.0, -0.3]];
  leaves.forEach(([lx, ly, rot], i) => {
    const sway = Math.sin(t * 1.4 + i) * 0.05;
    c.save(); c.translate(px, py); c.rotate(rot * 0.6 + sway);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(lx * u * 0.9 - u * 0.25, ly * u * 0.6, lx * u * 0.2, ly * u); c.quadraticCurveTo(lx * u * 0.9 + u * 0.25, ly * u * 0.6, 0, 0);
    c.fillStyle = i % 2 ? '#2FBF71' : '#22A35E'; c.fill(); c.lineWidth = v.lw * 0.8; c.strokeStyle = v.line; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(lx * u * 0.5, ly * u * 0.55, lx * u * 0.2, ly * u * 0.95); c.stroke();
    c.restore();
  });
}

function glow(v: V, x: number, y: number, z: number, r: number, col: string, a: number) {
  if (a <= 0) return;
  const [sx, sy] = P(v, x, y, z), c = v.c, R = r * v.u;
  const g = c.createRadialGradient(sx, sy, 0, sx, sy, R);
  g.addColorStop(0, col.replace('A', String(0.36 * a))); g.addColorStop(1, col.replace('A', '0'));
  c.save(); roomClip(v); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.beginPath(); c.arc(sx, sy, R, 0, 7); c.fill(); c.restore();
}

// The outline of the whole diorama, so lighting effects stay on the room.
function roomClip(v: V) {
  const pts: [number, number, number][] = [[-WT, -WT, WH], [RX, -WT, WH], [RX, -WT, -0.45], [RX, RY, -0.45], [-WT, RY, -0.45], [-WT, RY, WH]];
  v.c.beginPath(); pts.forEach((p, i) => { const [x, y] = P(v, p[0], p[1], p[2]); if (i) v.c.lineTo(x, y); else v.c.moveTo(x, y); }); v.c.closePath(); v.c.clip();
}
function nightShade(v: V, amount: number, w: number, h: number) {
  if (amount <= 0) return;
  const c = v.c; c.save(); roomClip(v); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(70,60,150,${0.55 * amount})`; c.fillRect(0, 0, w, h); c.restore();
}

// A trading chart that moves, for screens.
function chart(c: Ctx, w: number, h: number, t: number, seed: number, data?: number[]) {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#16123A'); g.addColorStop(1, '#241B5C'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, (h * i) / 4); c.lineTo(w, (h * i) / 4); c.stroke(); }
  let pts: number[];
  if (data && data.length >= 2) { const mn = Math.min(...data), mx = Math.max(...data); pts = data.map(d => (mx === mn ? 0.5 : (d - mn) / (mx - mn))); }
  else pts = Array.from({ length: 18 }, (_, i) => 0.5 + 0.28 * Math.sin(i * 0.7 + seed + t * 0.6) + 0.012 * i * 8 * 0.1 + i * 0.02);
  const n = pts.length;
  const xy = pts.map((p, i) => [6 + ((w - 12) * i) / (n - 1), h - 8 - Math.max(0, Math.min(1, p)) * (h - 18)]);
  const up = pts[n - 1] >= pts[0];
  const fillG = c.createLinearGradient(0, 0, 0, h); fillG.addColorStop(0, up ? 'rgba(25,211,162,0.45)' : 'rgba(255,92,92,0.45)'); fillG.addColorStop(1, 'rgba(25,211,162,0)');
  c.beginPath(); c.moveTo(xy[0][0], h); xy.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(xy[n - 1][0], h); c.closePath(); c.fillStyle = fillG; c.fill();
  c.beginPath(); xy.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = up ? '#19D3A2' : '#FF5C5C'; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke();
  const [lx, ly] = xy[n - 1]; c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(lx, ly, 3.5 + Math.sin(t * 4), 0, 7); c.fill();
}

function sortDraw(list: D[]) { list.sort((a, b) => a.k - b.k).forEach(d => d.d()); }
function avatarD(st: SceneState, bias = 0): D[] {
  const a = st.avatar; if (!a || a.sleeping) return [];
  return [{ k: a.x + a.y + bias, d: a.draw }];
}

/* ------------------------------------------------------------------ home */

export function drawHome(v: V, st: SceneState, W: number, H: number) {
  const night = nightness(st.hour);
  shell(v, {
    floor: '#E9B57E', slab: '#B97B4B', wallL: '#EEE6FF', wallR: '#E1D6FF', cap: '#FFFFFF', base: '#FFFFFF',
    pattern: c => {
      for (let y = 0; y < RY * 100; y += 50) {
        c.fillStyle = (y / 50) % 2 ? 'rgba(160,90,40,0.06)' : 'rgba(255,255,255,0.05)'; c.fillRect(0, y, RX * 100, 50);
        c.strokeStyle = 'rgba(140,80,35,0.28)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, y); c.lineTo(RX * 100, y); c.stroke();
        for (let x = ((y / 50) % 3) * 90; x < RX * 100; x += 260) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 50); c.stroke(); }
      }
    },
  });
  sunPatch(v, st, 1.35, 3.65);
  windowL(v, st, 1.35, 3.65, 1.35, 3.25);
  clockOn(v, 'y', 7.1, 3.25, new Date());

  // a poster on the left wall
  onPlaneX(v, 0.003, 5.15, 2.75, c => {
    c.fillStyle = '#2B1B6E'; rr(c, 0, 0, 90, 120, 8); c.fill(); c.lineWidth = 3; c.strokeStyle = '#FFFFFF'; c.stroke();
    c.fillStyle = '#FFC933'; c.beginPath(); c.arc(45, 44, 22, 0, 7); c.fill();
    c.fillStyle = '#FF5C5C'; c.beginPath(); c.moveTo(45, 18); c.quadraticCurveTo(60, 40, 52, 66); c.lineTo(38, 66); c.quadraticCurveTo(30, 40, 45, 18); c.fill();
    c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(45, 40, 5, 0, 7); c.fill();
    c.fillStyle = '#FF9A1F'; c.beginPath(); c.moveTo(39, 66); c.lineTo(45, 82 + Math.sin(st.t * 12) * 3); c.lineTo(51, 66); c.fill();
    c.fillStyle = '#FFFFFF'; c.font = FONT(900, 15); c.textAlign = 'center'; c.fillText('TO 100K', 45, 106);
  });
  if (st.has('diploma')) onPlaneX(v, 0.003, 7.05, 2.7, c => {
    c.fillStyle = '#C8963E'; rr(c, -6, -6, 122, 92, 6); c.fill(); c.lineWidth = 2; c.strokeStyle = v.line; c.stroke();
    c.fillStyle = '#FFFBEA'; c.fillRect(4, 4, 102, 72);
    c.fillStyle = '#2B1B6E'; c.font = FONT(900, 11); c.textAlign = 'center'; c.fillText('PRACTICAL', 55, 26); c.fillText('ENGINEER', 55, 40);
    c.fillStyle = 'rgba(43,27,110,0.4)'; c.fillRect(22, 48, 66, 2); c.fillRect(30, 55, 50, 2);
    c.fillStyle = '#FF5C5C'; c.beginPath(); c.arc(88, 64, 8, 0, 7); c.fill();
  });
  if (st.has('neon')) onPlaneY(v, 0.003, 1.0, 3.75, c => {
    c.shadowColor = '#FF7AC6'; c.shadowBlur = 18 + Math.sin(st.t * 3) * 4;
    c.font = FONT(900, 54); c.textAlign = 'left'; c.lineWidth = 5; c.strokeStyle = '#FFB3E0'; c.strokeText('100K', 0, 54);
    c.fillStyle = '#FFFFFF'; c.fillText('100K', 0, 54); c.shadowBlur = 0;
  });
  if (st.has('wallscreen')) {
    box(v, 3.55, 0.0, 2.05, 2.7, 0.08, 1.12, '#1C1640');
    onPlaneY(v, 0.081, 3.62, 3.1, c => {
      chart(c, 256, 98, st.t, 2, st.history.length >= 2 ? st.history : undefined);
      c.fillStyle = '#FFFFFF'; c.font = FONT(900, 12); c.fillText('NET WORTH', 8, 16);
    });
  }

  const L: D[] = [];
  // bookshelf
  L.push({ k: 0.3 + 0.7, d: () => {
    softShadow(v, 0.05, 0.2, 0.6, 1.0);
    box(v, 0.05, 0.2, 0, 0.55, 0.95, 2.25, '#FFFFFF', { hit: 'books' });
    onPlaneX(v, 0.601, 1.15, 2.2, c => {
      const cols = ['#FF5C5C', '#4DA3FF', '#FFC933', '#19D3A2', '#7C5CFF', '#FF9A1F', '#2B1B6E'];
      for (let shelf = 0; shelf < 3; shelf++) {
        let x = 8; const y = shelf * 72;
        c.fillStyle = 'rgba(43,27,110,0.12)'; c.fillRect(4, y + 6, 87, 64);
        for (let b = 0; b < 6 && x < 82; b++) { const bw = 9 + ((b * 7 + shelf * 3) % 6), bh = 40 + ((b * 13 + shelf) % 20); c.fillStyle = cols[(b + shelf * 2) % cols.length]; c.fillRect(x, y + 66 - bh, bw, bh); c.strokeStyle = 'rgba(28,16,74,0.5)'; c.lineWidth = 1.2; c.strokeRect(x, y + 66 - bh, bw, bh); x += bw + 1.5; }
        c.fillStyle = '#E8E1FF'; c.fillRect(2, y + 66, 91, 6);
      }
    });
    if (st.has('trophy')) {
      const [tx, ty] = P(v, 0.33, 0.68, 2.25), c = v.c, s = v.u / 24;
      c.save(); c.translate(tx, ty); c.scale(s, s);
      c.fillStyle = '#2B1B6E'; c.fillRect(-9, -6, 18, 6);
      c.fillStyle = '#FFC933'; c.beginPath(); c.moveTo(-12, -30); c.lineTo(12, -30); c.quadraticCurveTo(10, -12, 0, -10); c.quadraticCurveTo(-10, -12, -12, -30); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.5; c.stroke();
      c.fillRect(-2.5, -11, 5, 6); c.strokeStyle = '#FFC933'; c.lineWidth = 2.5; c.beginPath(); c.arc(-12, -24, 5, Math.PI * 0.5, Math.PI * 1.5); c.stroke(); c.beginPath(); c.arc(12, -24, 5, -Math.PI * 0.5, Math.PI * 0.5); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(-7, -27, 3, 12);
      c.restore();
      v.hits.push({ id: 'trophy', x0: tx - 14 * s, y0: ty - 34 * s, x1: tx + 14 * s, y1: ty });
    }
  } });
  // TV and console on the right wall
  if (st.has('tv')) L.push({ k: 1.0, d: () => {
    softShadow(v, 0.8, 0.05, 2.2, 0.6);
    box(v, 0.8, 0.05, 0, 2.2, 0.55, 0.5, '#FFFFFF', { hit: 'tv' });
    onPlaneY(v, 0.601, 0.85, 0.45, c => { c.strokeStyle = 'rgba(43,27,110,0.35)'; c.lineWidth = 2; for (const x of [70, 140]) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x, 38); c.stroke(); } });
    box(v, 1.25, 0.15, 0.5, 0.5, 0.3, 0.1, '#2B1B6E');
    box(v, 0.95, 0.0, 1.35, 2.0, 0.08, 1.15, '#1C1640', { hit: 'tv' });
    onPlaneY(v, 0.081, 1.0, 2.45, c => {
      const w = 190, h = 105;
      if (!st.tvOn) { c.fillStyle = '#100C26'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,0.08)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 0); c.lineTo(20, h); c.lineTo(0, h); c.fill(); return; }
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6EC8FF'); g.addColorStop(1, '#B7F0FF'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#3FB86B'; c.fillRect(0, h - 22, w, 22);
      for (let i = 0; i < 6; i++) { const bx = ((i * 52 - st.t * 40) % (w + 60) + w + 60) % (w + 60) - 30; c.fillStyle = '#C46A2F'; c.fillRect(bx, h - 46, 24, 24); c.fillStyle = '#FFC933'; c.fillRect(bx + 8, h - 38, 8, 8); }
      const jump = Math.abs(Math.sin(st.t * 3)) * 28; c.fillStyle = '#FF5C5C'; rr(c, 60, h - 40 - jump, 18, 18, 5); c.fill(); c.fillStyle = '#FFFFFF'; c.fillRect(70, h - 35 - jump, 4, 4);
      c.fillStyle = '#FFFFFF'; c.font = FONT(900, 11); c.fillText(`SCORE ${Math.floor(st.t * 37) % 10000}`, 8, 14);
    });
  } });
  // the desk, laptop, second screen and the chair
  L.push({ k: 3.3 + 0.6 + 1.6, d: () => {
    softShadow(v, 3.3, 0.05, 3.2, 1.1);
    for (const [lx, ly] of [[3.35, 0.1], [3.35, 1.0]]) box(v, lx, ly, 0, 0.1, 0.1, 0.92, '#2B1B6E');
    box(v, 5.55, 0.12, 0, 0.9, 1.0, 0.92, '#D9CCFF');
    onPlaneY(v, 1.121, 5.6, 0.85, c => { c.strokeStyle = 'rgba(43,27,110,0.35)'; c.lineWidth = 2; for (const y of [26, 54]) { c.beginPath(); c.moveTo(4, y); c.lineTo(80, y); c.stroke(); } c.fillStyle = '#2B1B6E'; for (const y of [12, 40, 68]) { rr(c, 32, y, 18, 4, 2); c.fill(); } });
    box(v, 3.3, 0.05, 0.92, 3.2, 1.12, 0.1, '#FFFFFF', { hit: 'desk' });
    // laptop
    box(v, 3.85, 0.48, 1.02, 0.92, 0.5, 0.04, '#C9CFE0');
    box(v, 3.85, 0.4, 1.06, 0.92, 0.07, 0.55, '#C9CFE0', { hit: 'laptop' });
    onPlaneY(v, 0.471, 3.9, 1.57, c => { chart(c, 82, 45, st.t, 0); });
    glow(v, 4.3, 0.6, 1.35, 1.6, 'rgba(120,200,255,A)', night);
    // mug with steam
    cyl(v, 3.55, 0.78, 1.02, 0.09, 0.17, '#FF5C5C');
    const [mx, my] = P(v, 3.55, 0.78, 1.25); const c = v.c; c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.4;
    for (let i = 0; i < 2; i++) { c.beginPath(); const o = (st.t * 10 + i * 8) % 14; c.moveTo(mx - 2 + i * 4, my - o); c.quadraticCurveTo(mx + 3 + i * 4, my - o - 5, mx - 2 + i * 4, my - o - 10); c.stroke(); }
    if (st.has('monitor')) {
      cyl(v, 5.65, 0.4, 1.02, 0.12, 0.04, '#2B1B6E'); box(v, 5.62, 0.3, 1.06, 0.06, 0.06, 0.2, '#2B1B6E');
      box(v, 5.0, 0.24, 1.22, 1.3, 0.07, 0.75, '#2B1B6E', { hit: 'monitor' });
      onPlaneY(v, 0.311, 5.05, 1.93, c2 => { chart(c2, 120, 66, st.t, 5); c2.fillStyle = '#FFC933'; c2.font = FONT(900, 10); c2.fillText('TA-35  +0.8%', 6, 13); });
    }
    if (st.has('piggy')) {
      const [px, py] = P(v, 6.15, 0.75, 1.02), s = v.u / 24; c.save(); c.translate(px, py); c.scale(s, s);
      c.fillStyle = '#FF9CCB'; c.beginPath(); c.ellipse(0, -9, 12, 9, 0, 0, 7); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.4; c.stroke();
      c.beginPath(); c.ellipse(11, -10, 4, 3.5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2B1B6E'; c.beginPath(); c.arc(6, -12, 1.4, 0, 7); c.fill();
      c.fillStyle = '#FF9CCB'; c.beginPath(); c.moveTo(1, -17); c.lineTo(4, -22); c.lineTo(6, -16); c.fill(); c.stroke();
      c.fillStyle = '#2B1B6E'; c.fillRect(-3, -18, 6, 1.6);
      c.restore(); v.hits.push({ id: 'piggy', x0: px - 14 * s, y0: py - 22 * s, x1: px + 16 * s, y1: py });
    }
  } });
  L.push({ k: 4.42 + 1.85 + 0.05, d: () => {
    softShadow(v, 4.0, 1.5, 0.85, 0.7, 0.2);
    box(v, 4.32, 1.75, 0, 0.2, 0.2, 0.08, '#2B1B6E'); cyl(v, 4.42, 1.85, 0.08, 0.05, 0.42, '#6F63A8');
    box(v, 4.0, 1.5, 0.48, 0.85, 0.72, 0.12, '#FF5C5C', { hit: 'chair' });
    box(v, 4.0, 2.08, 0.6, 0.85, 0.14, 0.82, '#FF5C5C', { hit: 'chair' });
  } });
  // sofa
  if (st.has('sofa')) L.push({ k: 2.05 + 2.8 + 0.08, d: () => {
    softShadow(v, 0.95, 2.3, 2.25, 0.95);
    box(v, 1.2, 2.3, 0.2, 1.75, 0.66, 0.28, '#4DA3FF', { hit: 'sofa' });
    box(v, 1.25, 2.33, 0.48, 0.82, 0.6, 0.1, '#7DBBFF'); box(v, 2.1, 2.33, 0.48, 0.82, 0.6, 0.1, '#7DBBFF');
    box(v, 0.95, 2.3, 0, 0.25, 0.95, 0.78, '#3C8CE6'); box(v, 2.95, 2.3, 0, 0.25, 0.95, 0.78, '#3C8CE6');
    box(v, 1.2, 2.96, 0.2, 1.75, 0.29, 0.92, '#4DA3FF', { hit: 'sofa' });
    box(v, 1.0, 2.38, 0.78, 0.18, 0.18, 0.06, '#FFC933');
  } });
  // rug
  L.push({ k: -50, d: () => onPlaneZ(v, 0.004, 2.4, 3.6, c => {
    c.fillStyle = '#19D3A2'; rr(c, 0, 0, 380, 270, 60); c.fill(); c.strokeStyle = v.line; c.lineWidth = 2.4; c.stroke();
    c.strokeStyle = '#FFFFFF'; c.lineWidth = 8; rr(c, 22, 22, 336, 226, 44); c.stroke();
    c.strokeStyle = '#FFC933'; c.lineWidth = 6; rr(c, 46, 46, 288, 178, 30); c.stroke();
  }) });
  // bed, blanket, pillow, nightstand and lamp
  L.push({ k: 1.6 + 6.5, d: () => {
    softShadow(v, 0.05, 5.4, 3.0, 2.2);
    box(v, 0.3, 5.45, 0, 2.75, 2.1, 0.42, '#2B1B6E', { hit: 'bed' });
    box(v, 0.35, 5.5, 0.42, 2.65, 2.0, 0.26, '#FFFFFF');
    box(v, 0.05, 5.45, 0, 0.25, 2.1, 1.35, '#FF5C5C', { hit: 'bed' });
    box(v, 0.5, 5.8, 0.68, 0.68, 1.4, 0.2, '#F4F1FF');
    if (st.avatar?.sleeping && st.avatar.drawHead) { const [hx, hy] = P(v, 0.85, 6.5, 0.95); st.avatar.drawHead(hx, hy, v.u / 26); }
    box(v, 1.25, 5.44, 0.6, 1.82, 2.12, 0.2, '#19D3A2', { hit: 'bed' });
    onPlaneZ(v, 0.801, 1.25, 5.44, c => { c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 6; for (let x = 30; x < 180; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 212); c.stroke(); } });
    softShadow(v, 0.1, 4.7, 0.6, 0.6, 0.2);
    box(v, 0.1, 4.72, 0, 0.6, 0.58, 0.62, '#C8885A');
    cyl(v, 0.4, 5.0, 0.62, 0.1, 0.22, '#2B1B6E'); cyl(v, 0.4, 5.0, 0.84, 0.2, 0.22, '#FFC933', '#FFE08A', 'lamp');
    glow(v, 0.4, 5.0, 0.95, 2.4, 'rgba(255,210,120,A)', night);
  } });
  // aquarium
  if (st.has('aquarium')) L.push({ k: 7.3 + 0.4, d: () => {
    softShadow(v, 6.75, 0.05, 1.1, 0.75);
    box(v, 6.75, 0.05, 0, 1.1, 0.72, 0.68, '#2B1B6E');
    box(v, 6.8, 0.1, 0.68, 1.0, 0.62, 0.66, 'rgba(110,200,255,0.55)', { top: 'rgba(170,225,255,0.7)', right: 'rgba(80,170,240,0.55)', hit: 'aquarium' });
    onPlaneY(v, 0.721, 6.82, 1.3, c => {
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, 0, 96, 6);
      c.fillStyle = '#E8C77A'; c.fillRect(0, 50, 96, 10);
      for (let i = 0; i < 3; i++) { c.fillStyle = '#2FBF71'; c.beginPath(); const x = 12 + i * 32; c.moveTo(x, 52); c.quadraticCurveTo(x - 6 + Math.sin(st.t * 2 + i) * 4, 34, x + 2, 18 + i * 6); c.lineTo(x + 5, 52); c.fill(); }
      [[0, '#FF9A1F'], [1, '#FFC933'], [2, '#FF5C5C']].forEach(([i, col]) => {
        const n = Number(i), dir = n % 2 ? -1 : 1, fx = ((st.t * (14 + n * 5) * dir + n * 40) % 110 + 110) % 110 - 8, fy = 16 + n * 11 + Math.sin(st.t * 2 + n) * 3;
        c.save(); c.translate(fx, fy); c.scale(dir, 1); c.fillStyle = String(col);
        c.beginPath(); c.ellipse(0, 0, 7, 4.5, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-6, 0); c.lineTo(-12, -5); c.lineTo(-12, 5); c.fill();
        c.fillStyle = '#2B1B6E'; c.beginPath(); c.arc(3.5, -1, 1.1, 0, 7); c.fill(); c.restore();
      });
      c.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 5; i++) { const by = 52 - ((st.t * 18 + i * 11) % 50); c.beginPath(); c.arc(80 + Math.sin(by / 6) * 2, by, 1.8, 0, 7); c.fill(); }
    });
    glow(v, 7.3, 0.4, 1.0, 1.4, 'rgba(110,200,255,A)', night);
  } });
  if (st.has('plant')) L.push({ k: 7.35 + 1.6, d: () => plant(v, 7.35, 1.6, st.t, 'plant') });
  // floor lamp
  L.push({ k: 7.45 + 3.1, d: () => {
    softShadow(v, 7.2, 2.85, 0.5, 0.5, 0.2);
    cyl(v, 7.45, 3.1, 0, 0.2, 0.05, '#2B1B6E'); cyl(v, 7.45, 3.1, 0.05, 0.035, 1.6, '#2B1B6E');
    cyl(v, 7.45, 3.1, 1.55, 0.3, 0.38, '#FFF4D6', '#FFFFFF', 'floorlamp');
    glow(v, 7.45, 3.1, 1.6, 3.2, 'rgba(255,214,130,A)', night);
  } });
  L.push(...avatarD(st));
  sortDraw(L);
  nightShade(v, night * 0.75, W, H);
  if (night > 0) { glow(v, 0.4, 5.0, 0.95, 2.6, 'rgba(255,210,120,A)', night * 0.9); glow(v, 7.45, 3.1, 1.6, 3.4, 'rgba(255,214,130,A)', night); glow(v, 4.3, 0.6, 1.35, 1.8, 'rgba(120,200,255,A)', night * 0.8); }
}

/* ------------------------------------------------------------------ workshop */

export function drawWork(v: V, st: SceneState, W: number, H: number) {
  shell(v, {
    floor: '#D9DEE8', slab: '#9AA3B5', wallL: '#EEF2F8', wallR: '#E2E8F2', cap: '#FFFFFF', base: '#C5CCDA',
    pattern: c => {
      c.strokeStyle = 'rgba(80,90,120,0.2)'; c.lineWidth = 2;
      for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 100, 0); c.lineTo(i * 100, 800); c.stroke(); c.beginPath(); c.moveTo(0, i * 100); c.lineTo(800, i * 100); c.stroke(); }
      c.save(); c.beginPath(); c.rect(40, 175, 640, 22); c.clip();
      for (let x = 20; x < 720; x += 28) { c.fillStyle = '#FFC933'; c.fillRect(x, 175, 14, 22); c.fillStyle = '#2B1B6E'; c.fillRect(x + 14, 175, 14, 22); }
      c.restore();
      c.fillStyle = 'rgba(77,163,255,0.16)'; rr(c, 120, 230, 460, 150, 12); c.fill();
    },
  });
  clockOn(v, 'x', 6.2, 3.35, new Date());
  // a pegboard with tools and cable reels
  onPlaneY(v, 0.003, 0.7, 3.25, c => {
    c.fillStyle = '#C89A6A'; rr(c, 0, 0, 380, 165, 8); c.fill(); c.strokeStyle = v.line; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(60,30,10,0.35)'; for (let x = 12; x < 380; x += 18) for (let y = 12; y < 165; y += 18) { c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); }
    const reels: [number, number, string][] = [[45, 50, '#FF5C5C'], [105, 50, '#4DA3FF'], [165, 50, '#FFC933'], [225, 50, '#19D3A2'], [285, 50, '#26262E']];
    for (const [x, y, col] of reels) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); c.strokeStyle = v.line; c.lineWidth = 2; c.stroke(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5; for (let r = 8; r < 24; r += 4) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.fillStyle = '#E8E1FF'; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
    // pliers, a screwdriver and a multimeter
    c.fillStyle = '#FF5C5C'; rr(c, 40, 100, 9, 44, 4); c.fill(); rr(c, 54, 100, 9, 44, 4); c.fill(); c.fillStyle = '#9AA3B5'; c.fillRect(44, 86, 14, 16);
    c.fillStyle = '#FFC933'; rr(c, 92, 96, 12, 30, 4); c.fill(); c.fillStyle = '#9AA3B5'; c.fillRect(96, 126, 4, 28);
    c.fillStyle = '#FFC933'; rr(c, 140, 94, 54, 64, 8); c.fill(); c.strokeStyle = v.line; c.stroke(); c.fillStyle = '#26330F'; c.fillRect(148, 102, 38, 18);
    c.fillStyle = '#B8FF7A'; c.font = FONT(900, 12); c.fillText(((Math.sin(st.t) + 1) * 2.4 + 0.1).toFixed(2), 151, 116);
    c.fillStyle = '#2B1B6E'; c.beginPath(); c.arc(167, 138, 11, 0, 7); c.fill();
    c.fillStyle = '#2B1B6E'; rr(c, 230, 104, 130, 46, 8); c.fill(); c.fillStyle = '#FFFFFF'; c.font = FONT(900, 17); c.textAlign = 'center'; c.fillText('QC LAB', 295, 126); c.font = FONTB(11); c.fillStyle = '#19D3A2'; c.fillText(st.jobName.toUpperCase().slice(0, 16), 295, 142);
  });
  onPlaneY(v, 0.003, 5.1, 3.2, c => {
    c.fillStyle = '#FFC933'; c.beginPath(); c.moveTo(45, 0); c.lineTo(90, 78); c.lineTo(0, 78); c.closePath(); c.fill(); c.strokeStyle = '#2B1B6E'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#2B1B6E'; c.font = FONT(900, 15); c.textAlign = 'center'; c.fillText('ESD', 45, 64);
    c.fillStyle = '#2B1B6E'; c.beginPath(); c.moveTo(46, 22); c.lineTo(38, 42); c.lineTo(47, 42); c.lineTo(42, 54); c.lineTo(54, 36); c.lineTo(45, 36); c.closePath(); c.fill();
  });

  const L: D[] = [];
  // shelves with parts bins on the left wall
  L.push({ k: 0.3 + 2.0, d: () => {
    for (const z of [0.85, 1.65, 2.45]) {
      box(v, 0, 0.5, z, 0.62, 3.0, 0.07, '#9AA3B5');
      const cols = ['#FF5C5C', '#4DA3FF', '#FFC933', '#19D3A2', '#7C5CFF'];
      for (let i = 0; i < 5; i++) {
        const yy = 0.58 + i * 0.58, col = cols[(i + Math.round(z * 3)) % 5];
        box(v, 0.05, yy, z + 0.07, 0.52, 0.5, 0.36, col, { hit: 'bins' });
        poly(v, [[0.571, yy + 0.08, z + 0.15], [0.571, yy + 0.42, z + 0.15], [0.571, yy + 0.42, z + 0.25], [0.571, yy + 0.08, z + 0.25]], '#FFFFFF', false);
      }
    }
    for (const y of [0.5, 3.45]) box(v, 0, y, 0, 0.62, 0.05, 2.6, '#6F7A90');
  } });
  // the test bench
  L.push({ k: 3.45 + 0.68, d: () => {
    softShadow(v, 1.0, 0.05, 4.9, 1.25);
    for (const [lx, ly] of [[1.05, 0.1], [1.05, 1.15], [5.75, 0.1], [5.75, 1.15]]) box(v, lx, ly, 0, 0.1, 0.1, 0.95, '#6F7A90');
    box(v, 1.05, 0.12, 0.3, 4.8, 1.12, 0.06, '#9AA3B5');
    box(v, 1.0, 0.05, 0.95, 4.9, 1.25, 0.1, '#C8CEDC', { hit: 'bench' });
    onPlaneZ(v, 1.051, 1.15, 0.15, c => {
      c.fillStyle = '#3C8CE6'; rr(c, 0, 0, 300, 105, 8); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.5; for (let x = 20; x < 300; x += 20) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 105); c.stroke(); }
      // the wire harness: colored wires bundled with ties
      const wires = ['#FF5C5C', '#26262E', '#FFFFFF', '#FFC933', '#19D3A2', '#7C5CFF'];
      wires.forEach((col, i) => {
        c.strokeStyle = 'rgba(20,10,60,0.55)'; c.lineWidth = 7; c.lineCap = 'round';
        const path = () => { c.beginPath(); c.moveTo(24, 30 + i * 3); c.bezierCurveTo(90, 18 + i * 4, 140, 80 - i * 2, 210, 50 + i * 2.5); c.bezierCurveTo(240, 40 + i * 3, 260, 30 + i * 6, 282, 22 + i * 12); };
        path(); c.stroke(); c.strokeStyle = col; c.lineWidth = 4.2; path(); c.stroke();
      });
      c.fillStyle = '#F4F1FF'; for (const [x, y] of [[70, 28], [130, 52], [190, 54]]) { c.save(); c.translate(x, y); c.rotate(0.3); c.fillRect(-3, -12, 6, 24); c.restore(); }
      c.fillStyle = '#E8E1C8'; rr(c, 4, 22, 24, 30, 4); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.5; c.stroke();
      for (let i = 0; i < 5; i++) { c.fillStyle = '#E8E1C8'; rr(c, 276, 12 + i * 15, 18, 12, 3); c.fill(); c.stroke(); }
    });
    // a magnifier lamp
    box(v, 4.0, 0.25, 1.05, 0.22, 0.22, 0.05, '#2B1B6E'); poly(v, [[4.1, 0.35, 1.1], [4.1, 0.35, 1.9], [4.13, 0.38, 1.9], [4.13, 0.38, 1.1]], '#2B1B6E');
    cyl(v, 3.85, 0.55, 1.62, 0.22, 0.1, '#FFFFFF', '#CFF3FF', 'lamp2');
    // the tester with its live screen
    box(v, 4.4, 0.2, 1.05, 1.25, 0.66, 0.72, '#2B1B6E', { hit: 'tester' });
    onPlaneY(v, 0.861, 4.48, 1.7, c => {
      c.fillStyle = '#0E0B24'; rr(c, 0, 0, 108, 52, 4); c.fill();
      const cyc = (st.t % 6) / 6, done = cyc > 0.75;
      c.fillStyle = '#FFFFFF'; c.font = FONT(900, 8); c.fillText(done ? 'RESULT' : 'TESTING', 5, 10);
      for (let i = 0; i < 30; i++) { const on = i / 30 < cyc / 0.75; c.fillStyle = on ? '#19D3A2' : 'rgba(255,255,255,0.15)'; c.fillRect(6 + (i % 10) * 9.6, 15 + Math.floor(i / 10) * 9, 7, 6); }
      if (done) { c.fillStyle = 'rgba(25,211,162,0.92)'; rr(c, 22, 12, 64, 30, 6); c.fill(); c.fillStyle = '#0E0B24'; c.font = FONT(900, 16); c.textAlign = 'center'; c.fillText('PASS ✓', 54, 33); }
    });
    for (let i = 0; i < 3; i++) { const on = Math.floor(st.t * 2 + i) % 3 === 0; const [lx, ly] = P(v, 4.6 + i * 0.25, 0.5, 1.78); v.c.fillStyle = on ? ['#19D3A2', '#FFC933', '#FF5C5C'][i] : '#3B3366'; v.c.beginPath(); v.c.arc(lx, ly, v.u * 0.07, 0, 7); v.c.fill(); }
  } });
  // a big cable drum, a stool and a fire extinguisher
  L.push({ k: 6.9 + 2.4, d: () => {
    softShadow(v, 6.3, 1.8, 1.2, 1.2);
    cyl(v, 6.9, 2.4, 0, 0.55, 0.12, '#C8885A'); cyl(v, 6.9, 2.4, 0.12, 0.38, 0.5, '#FF5C5C', '#FF8A8A'); cyl(v, 6.9, 2.4, 0.62, 0.55, 0.12, '#C8885A', '#D9A57A', 'drum');
  } });
  L.push({ k: 0.35 + 4.6, d: () => { softShadow(v, 0.1, 4.35, 0.5, 0.5, 0.2); cyl(v, 0.35, 4.6, 0, 0.17, 0.75, '#FF3B3B', '#FF6B6B', 'extinguisher'); cyl(v, 0.35, 4.6, 0.75, 0.07, 0.12, '#26262E'); } });
  L.push({ k: 6.6 + 5.4, d: () => {
    softShadow(v, 6.0, 4.9, 1.2, 1.0);
    box(v, 6.05, 4.95, 0.12, 1.1, 0.9, 0.08, '#6F7A90'); box(v, 6.05, 4.95, 0.75, 1.1, 0.9, 0.08, '#6F7A90');
    for (const [a, b] of [[6.05, 4.95], [7.07, 4.95], [6.05, 5.77], [7.07, 5.77]]) box(v, a, b, 0, 0.08, 0.08, 0.83, '#4B5468');
    cyl(v, 6.4, 5.3, 0.83, 0.2, 0.2, '#4DA3FF', undefined, 'cart'); cyl(v, 6.8, 5.5, 0.83, 0.2, 0.2, '#19D3A2'); box(v, 6.2, 5.1, 0.2, 0.7, 0.6, 0.3, '#FFC933');
  } });
  L.push(...avatarD(st));
  sortDraw(L);
}

/* ------------------------------------------------------------------ bar */

export function drawBar(v: V, st: SceneState, W: number, H: number) {
  shell(v, {
    floor: '#3A3160', slab: '#231B45', wallL: '#4A3A8F', wallR: '#3F3182', cap: '#5C4AA8', base: '#2B1B6E',
    pattern: c => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) { c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(x * 100, y * 100, 100, 100); } },
  });
  // neon signs
  onPlaneY(v, 0.003, 1.55, 3.85, c => {
    const f = 0.85 + 0.15 * Math.sin(st.t * 7) * (Math.sin(st.t * 0.7) > 0.95 ? 1 : 0.1);
    c.globalAlpha = f; c.shadowColor = '#FF7AC6'; c.shadowBlur = 20; c.font = FONT(900, 50); c.lineWidth = 4; c.strokeStyle = '#FFB3E0'; c.strokeText('COCKTAILS', 0, 50); c.fillStyle = '#FFFFFF'; c.fillText('COCKTAILS', 0, 50);
    c.shadowColor = '#19D3A2'; c.font = FONT(900, 22); c.fillStyle = '#B9FFEA'; c.fillText('★ HAPPY HOUR ★', 60, 84); c.shadowBlur = 0; c.globalAlpha = 1;
  });
  onPlaneX(v, 0.003, 4.6, 3.4, c => {
    c.shadowColor = '#FFC933'; c.shadowBlur = 16; c.strokeStyle = '#FFE08A'; c.lineWidth = 6; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(60, 70); c.bezierCurveTo(10, 30, 30, -5, 60, 22); c.bezierCurveTo(90, -5, 110, 30, 60, 70); c.stroke();
    c.font = FONT(900, 26); c.fillStyle = '#FFF4C9'; c.fillText('OPEN', 22, 110); c.shadowBlur = 0;
  });
  clockOn(v, 'x', 7.0, 3.3, new Date(), 0.32);
  // string lights along the top of both walls
  const bulbs: [number, number, number][] = [];
  for (let x = 0.4; x < RX; x += 0.55) bulbs.push([x, 0.02, 3.95 - Math.sin((x / RX) * Math.PI * 3) * 0.12]);
  for (let y = 0.4; y < RY; y += 0.55) bulbs.push([0.02, y, 3.95 - Math.sin((y / RY) * Math.PI * 3) * 0.12]);
  const cols = ['#FFC933', '#FF7AC6', '#19D3A2', '#4DA3FF'];
  bulbs.forEach(([x, y, z], i) => { const [bx, by] = P(v, x, y, z); const on = 0.7 + 0.3 * Math.sin(st.t * 3 + i);
    v.c.fillStyle = cols[i % 4]; v.c.globalAlpha = on; v.c.beginPath(); v.c.arc(bx, by, v.u * 0.08, 0, 7); v.c.fill(); v.c.globalAlpha = 1; glow(v, x, y, z, 0.6, 'rgba(255,220,150,A)', 0.5 * on); });

  const L: D[] = [];
  // back cabinet and shelves of bottles
  L.push({ k: 3.7 + 0.4, d: () => {
    box(v, 0.6, 0.05, 0, 6.2, 0.66, 0.95, '#6A4A2E', { hit: 'backbar' });
    onPlaneY(v, 0.711, 0.7, 0.88, c => {
      for (let i = 0; i < 4; i++) { const x = i * 150 + 6; c.fillStyle = 'rgba(160,220,255,0.28)'; rr(c, x, 6, 138, 70, 6); c.fill(); c.strokeStyle = '#2B1B6E'; c.lineWidth = 2; c.stroke();
        for (let b = 0; b < 6; b++) { c.fillStyle = ['#FFC933', '#2FBF71', '#FF9A1F'][b % 3]; rr(c, x + 10 + b * 21, 26, 14, 44, 4); c.fill(); } }
    });
    for (const z of [1.5, 2.25]) {
      box(v, 0.7, 0, z, 6.0, 0.34, 0.06, '#C8885A');
      onPlaneY(v, 0.17, 0.75, z + 0.62, c => {
        const bc = ['#2FBF71', '#FFC933', '#FF5C5C', '#C8885A', '#4DA3FF', '#FF9A1F', '#E0E8FF', '#7C5CFF'];
        for (let i = 0; i < 17; i++) {
          const x = 14 + i * 34, h = 44 + ((i * 7 + z * 10) % 14), col = bc[(i + Math.round(z * 4)) % bc.length];
          c.fillStyle = col; c.globalAlpha = 0.92; rr(c, x, 62 - h, 22, h, 6); c.fill(); c.fillRect(x + 7, 62 - h - 14, 8, 16); c.globalAlpha = 1;
          c.strokeStyle = 'rgba(14,8,40,0.6)'; c.lineWidth = 1.5; rr(c, x, 62 - h, 22, h, 6); c.stroke();
          c.fillStyle = '#FFFBEA'; c.fillRect(x + 3, 62 - h * 0.6, 16, 12);
          c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(x + 4, 62 - h + 6, 3, h * 0.5);
        }
      });
    }
  } });
  // counter, items on it and the stools
  L.push({ k: 3.7 + 2.95 + 0.2, d: () => {
    softShadow(v, 0.7, 2.6, 6.0, 0.9);
    box(v, 0.7, 2.6, 0, 6.0, 0.72, 1.12, '#A0623A', { hit: 'counter' });
    onPlaneY(v, 3.321, 0.7, 1.08, c => { c.strokeStyle = 'rgba(40,20,10,0.35)'; c.lineWidth = 3; for (let x = 30; x < 600; x += 30) { c.beginPath(); c.moveTo(x, 6); c.lineTo(x, 100); c.stroke(); } c.fillStyle = '#FFC933'; c.fillRect(0, 98, 600, 6); });
    box(v, 0.6, 2.52, 1.12, 6.2, 0.88, 0.12, '#2B1B6E', { top: '#3D2C8C', hit: 'counter' });
    onPlaneZ(v, 1.241, 0.6, 2.52, c => { c.strokeStyle = 'rgba(255,255,255,0.12)'; c.lineWidth = 3; for (let x = 0; x < 620; x += 55) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 40, 88); c.stroke(); } });
    const top = 1.24, c = v.c, s = v.u / 24;
    const sprite = (x: number, y: number, fn: () => void, id?: string, w = 14, h = 30) => { const [px, py] = P(v, x, y, top); c.save(); c.translate(px, py); c.scale(s, s); fn(); c.restore(); if (id) v.hits.push({ id, x0: px - w * s, y0: py - h * s, x1: px + w * s, y1: py }); };
    sprite(1.8, 2.95, () => { c.fillStyle = 'rgba(200,235,255,0.75)'; c.beginPath(); c.moveTo(-10, -24); c.lineTo(10, -24); c.lineTo(0, -12); c.closePath(); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.3; c.stroke(); c.fillStyle = '#FF7AC6'; c.beginPath(); c.moveTo(-7, -22); c.lineTo(7, -22); c.lineTo(0, -14); c.fill(); c.strokeStyle = v.line; c.beginPath(); c.moveTo(0, -12); c.lineTo(0, -2); c.moveTo(-5, -1); c.lineTo(5, -1); c.stroke(); c.fillStyle = '#2FBF71'; c.beginPath(); c.arc(4, -24, 2.5, 0, 7); c.fill(); }, 'cocktail');
    sprite(5.5, 2.9, () => { c.fillStyle = '#FFC933'; rr(c, -7, -26, 14, 24, 3); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.3; c.stroke(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(-3, -26, 4.5, 0, 7); c.arc(3, -27, 5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(-4, -22, 2.5, 16); }, 'beer');
    sprite(4.25, 2.95, () => { c.fillStyle = 'rgba(220,240,255,0.55)'; rr(c, -9, -24, 18, 23, 4); c.fill(); c.strokeStyle = v.line; c.lineWidth = 1.3; c.stroke(); c.fillStyle = '#FFC933'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(-5 + (i % 3) * 5, -4 - Math.floor(i / 3) * 4, 3.4, 1.6, 0, 0, 7); c.fill(); } c.fillStyle = '#19D3A2'; c.fillRect(-6, -12, 12, 5); c.fillStyle = '#2B1B6E'; c.font = FONT(900, 6); c.textAlign = 'center'; c.fillText('TIPS', 0, -15); }, 'tipjar');
  } });
  for (const x of [1.5, 3.0, 4.5, 6.0]) L.push({ k: x + 4.0, d: () => {
    floorEllipse(v, x, 4.0, 0.002, 0.38, 'rgba(10,5,30,0.35)');
    cyl(v, x, 4.0, 0, 0.22, 0.04, '#9AA3B5'); cyl(v, x, 4.0, 0.04, 0.05, 0.72, '#9AA3B5');
    cyl(v, x, 4.0, 0.4, 0.17, 0.03, '#9AA3B5'); cyl(v, x, 4.0, 0.76, 0.3, 0.12, '#FF5C5C', '#FF8080', 'stool');
  } });
  L.push(...avatarD(st));
  sortDraw(L);
  nightShade(v, 0.35, W, H);
  glow(v, 3.6, 0.1, 3.3, 3.5, 'rgba(255,122,198,A)', 0.6);
  glow(v, 3.6, 2.9, 1.6, 3.0, 'rgba(255,200,120,A)', 0.45);
}

/* ------------------------------------------------------------------ garage and the car */

// Side profile of a black 5-door sport hatchback (x along the car, z up), in world units.
const BODY: [number, number][] = [[0.05, 0.3], [0.0, 0.66], [0.06, 1.0], [2.92, 1.05], [3.92, 0.9], [4.28, 0.78], [4.37, 0.56], [4.28, 0.3]];
const CABIN: [number, number][] = [[0.1, 1.0], [0.24, 1.52], [0.56, 1.67], [1.98, 1.69], [2.92, 1.04]];
const SPOILER: [number, number][] = [[0.2, 1.6], [0.22, 1.72], [0.74, 1.71], [0.78, 1.64]];
export const CAR = { x: 1.55, y: 3.15, w: 1.86, len: 4.4 };

function drawCar(v: V, st: SceneState) {
  const { x: X, y: Y0, w: Wd } = CAR, Y1 = Y0 + Wd, c = v.c;
  const on = st.carOn, jit = on ? Math.sin(st.t * 70) * 0.008 : 0, Z = jit;
  const paint = '#1B1E27', top = '#2E3342', hood = '#262A36', fascia = '#16181F';
  // shadow and the far wheels peeking out
  onPlaneZ(v, 0.002, X - 0.15, Y0 - 0.1, cc => { cc.shadowColor = 'rgba(10,5,30,0.55)'; cc.shadowBlur = v.u * 0.6; cc.fillStyle = 'rgba(10,5,30,0.45)'; rr(cc, 0, 0, (CAR.len + 0.3) * 100, (Wd + 0.2) * 100, 50); cc.fill(); cc.shadowBlur = 0; });
  for (const wx of [0.95, 3.45]) onPlaneY(v, Y0 + 0.12, X + wx - 0.36, 0.72, cc => { cc.fillStyle = '#0D0D12'; cc.beginPath(); cc.arc(36, 36, 36, 0, 7); cc.fill(); });
  // body
  extrude(v, BODY, X, Y0, Y1, Z, (i, nz) => (i === 3 ? hood : i === 2 ? top : nz > 0.6 ? top : fascia), null);
  // the side panel, drawn flat in the car's side plane
  onPlaneY(v, Y1, X, 1.6, cc => {
    const px = (x: number) => x * 100, pz = (z: number) => (1.6 - z - Z) * 100;
    const path = (pr: [number, number][]) => { cc.beginPath(); pr.forEach(([a, b], i) => (i ? cc.lineTo(px(a), pz(b)) : cc.moveTo(px(a), pz(b)))); cc.closePath(); };
    path(BODY); const g = cc.createLinearGradient(0, pz(1.0), 0, pz(0.3)); g.addColorStop(0, '#2A2F3D'); g.addColorStop(0.5, paint); g.addColorStop(1, '#101218'); cc.fillStyle = g; cc.fill();
    cc.lineWidth = 2.2; cc.strokeStyle = '#07041A'; cc.stroke();
    cc.save(); path(BODY); cc.clip();
    // wheel arches
    for (const wx of [0.95, 3.45]) { cc.fillStyle = '#08080C'; cc.beginPath(); cc.arc(px(wx), pz(0.36), 47, 0, 7); cc.fill(); }
    // a sharp shoulder line and a lower sill
    cc.strokeStyle = 'rgba(255,255,255,0.28)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(px(0.25), pz(0.8)); cc.quadraticCurveTo(px(2.2), pz(0.86), px(4.0), pz(0.78)); cc.stroke();
    cc.fillStyle = '#0C0D12'; cc.fillRect(px(1.4), pz(0.38), px(1.55), 9);
    cc.restore();
    // door seams and handles
    cc.strokeStyle = 'rgba(0,0,0,0.65)'; cc.lineWidth = 1.6;
    cc.beginPath(); cc.moveTo(px(1.48), pz(0.98)); cc.lineTo(px(1.46), pz(0.42)); cc.moveTo(px(2.72), pz(0.99)); cc.quadraticCurveTo(px(2.8), pz(0.7), px(2.74), pz(0.42)); cc.moveTo(px(0.6), pz(0.97)); cc.quadraticCurveTo(px(0.5), pz(0.8), px(0.55), pz(0.84)); cc.stroke();
    cc.fillStyle = '#3A3F50'; for (const hx of [0.72, 1.62]) { rr(cc, px(hx), pz(0.85), 20, 5, 2.5); cc.fill(); }
    // lights at each end
    cc.fillStyle = '#E0303A'; cc.beginPath(); cc.moveTo(px(0.04), pz(0.94)); cc.lineTo(px(0.32), pz(0.96)); cc.lineTo(px(0.26), pz(0.8)); cc.lineTo(px(0.03), pz(0.78)); cc.closePath(); cc.fill();
    cc.fillStyle = on ? '#FFF6C9' : '#C9D3E6'; cc.beginPath(); cc.moveTo(px(3.86), pz(0.9)); cc.lineTo(px(4.24), pz(0.76)); cc.lineTo(px(4.18), pz(0.7)); cc.lineTo(px(3.9), pz(0.8)); cc.closePath(); cc.fill();
    // wheels: tire, five-spoke alloy, red caliper
    for (const wx of [0.95, 3.45]) {
      const cx = px(wx), cz = pz(0.36);
      cc.fillStyle = '#121217'; cc.beginPath(); cc.arc(cx, cz, 36, 0, 7); cc.fill(); cc.lineWidth = 2; cc.strokeStyle = '#07041A'; cc.stroke();
      cc.strokeStyle = '#2A2A33'; cc.lineWidth = 3; cc.beginPath(); cc.arc(cx, cz, 30, 0, 7); cc.stroke();
      const rg = cc.createRadialGradient(cx - 6, cz - 6, 2, cx, cz, 24); rg.addColorStop(0, '#F2F5FA'); rg.addColorStop(1, '#8E97AA'); cc.fillStyle = rg; cc.beginPath(); cc.arc(cx, cz, 24, 0, 7); cc.fill();
      cc.fillStyle = '#E0303A'; cc.beginPath(); cc.arc(cx + 9, cz - 9, 8, Math.PI * 1.1, Math.PI * 1.9); cc.fill();
      const rot = on ? st.t * 0.3 : 0.4;
      cc.fillStyle = '#16181F'; for (let i = 0; i < 5; i++) { const a = rot + (i / 5) * Math.PI * 2; cc.beginPath(); cc.moveTo(cx + Math.cos(a + 0.28) * 7, cz + Math.sin(a + 0.28) * 7); cc.lineTo(cx + Math.cos(a + 0.2) * 21, cz + Math.sin(a + 0.2) * 21); cc.lineTo(cx + Math.cos(a + 0.42) * 21, cz + Math.sin(a + 0.42) * 21); cc.closePath(); cc.fill(); }
      cc.fillStyle = '#2B2F3C'; cc.beginPath(); cc.arc(cx, cz, 6, 0, 7); cc.fill(); cc.fillStyle = '#C9D3E6'; cc.beginPath(); cc.arc(cx, cz, 2.5, 0, 7); cc.fill();
    }
  });
  // front: headlights, grille and a yellow Israeli-style plate
  const fy = (a: number) => Y0 + a;
  const stripQuad = (i: number, u0: number, u1: number, a0: number, a1: number, col: string, stroke = true) => {
    const [x0, z0] = onStrip(BODY, i, u0), [x1, z1] = onStrip(BODY, i, u1);
    poly(v, [[X + x0, fy(a0), Z + z0], [X + x1, fy(a0), Z + z1], [X + x1, fy(a1), Z + z1], [X + x0, fy(a1), Z + z0]], col, stroke);
  };
  stripQuad(4, 0.05, 0.95, 0.08, 0.62, on ? '#FFF6C9' : '#C9D3E6'); stripQuad(4, 0.05, 0.95, Wd - 0.62, Wd - 0.08, on ? '#FFF6C9' : '#C9D3E6');
  stripQuad(4, 0.3, 0.7, 0.15, 0.4, '#5B7BD0', false); stripQuad(4, 0.3, 0.7, Wd - 0.4, Wd - 0.15, '#5B7BD0', false);
  stripQuad(5, 0.1, 0.9, 0.62, Wd - 0.62, '#08080C');
  stripQuad(6, 0.0, 0.85, 0.4, Wd - 0.4, '#08080C');
  stripQuad(6, 0.05, 0.55, Wd / 2 - 0.36, Wd / 2 + 0.36, '#FFD21F');
  stripQuad(6, 0.2, 0.6, 0.12, 0.3, on ? '#FFF6C9' : '#8E97AA'); stripQuad(6, 0.2, 0.6, Wd - 0.3, Wd - 0.12, on ? '#FFF6C9' : '#8E97AA');
  // hood creases
  for (const a of [0.55, Wd - 0.55]) { const [x0, z0] = onStrip(BODY, 3, 0.05), [x1, z1] = onStrip(BODY, 3, 0.95); const [s0x, s0y] = P(v, X + x0, fy(a), Z + z0), [s1x, s1y] = P(v, X + x1, fy(a), Z + z1); c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(s0x, s0y); c.lineTo(s1x, s1y); c.stroke(); }
  // cabin, glass and roof spoiler
  const glass = '#2C3B62';
  extrude(v, CABIN, X, Y0 + 0.14, Y1 - 0.14, Z, i => (i === 3 ? glass : top), null);
  { const [x0, z0] = onStrip(CABIN, 3, 0.15), [x1, z1] = onStrip(CABIN, 3, 0.55); poly(v, [[X + x0, Y0 + 0.5, Z + z0], [X + x1, Y0 + 0.3, Z + z1], [X + x1, Y0 + 0.55, Z + z1], [X + x0, Y0 + 0.75, Z + z0]], 'rgba(255,255,255,0.22)', false); }
  onPlaneY(v, Y1 - 0.14, X, 1.75, cc => {
    const px = (x: number) => x * 100, pz = (z: number) => (1.75 - z - Z) * 100;
    cc.beginPath(); CABIN.forEach(([a, b], i) => (i ? cc.lineTo(px(a), pz(b)) : cc.moveTo(px(a), pz(b)))); cc.closePath(); cc.fillStyle = '#20232D'; cc.fill(); cc.strokeStyle = '#07041A'; cc.lineWidth = 2.2; cc.stroke();
    const win = (pts: [number, number][]) => { cc.beginPath(); pts.forEach(([a, b], i) => (i ? cc.lineTo(px(a), pz(b)) : cc.moveTo(px(a), pz(b)))); cc.closePath();
      const g = cc.createLinearGradient(0, pz(1.45), 0, pz(1.05)); g.addColorStop(0, '#5E78B5'); g.addColorStop(1, '#1E2847'); cc.fillStyle = g; cc.fill(); };
    win([[0.3, 1.1], [0.42, 1.48], [0.62, 1.58], [1.38, 1.59], [1.38, 1.1]]); win([[1.5, 1.1], [1.5, 1.59], [1.96, 1.6], [2.8, 1.1]]);
    cc.fillStyle = '#16181F'; cc.fillRect(px(1.38), pz(1.6), px(0.12), 50);
    cc.fillStyle = 'rgba(255,255,255,0.18)'; cc.beginPath(); cc.moveTo(px(1.72), pz(1.58)); cc.lineTo(px(1.98), pz(1.58)); cc.lineTo(px(1.76), pz(1.1)); cc.lineTo(px(1.52), pz(1.1)); cc.closePath(); cc.fill();
    cc.fillStyle = 'rgba(255,255,255,0.12)'; cc.beginPath(); cc.moveTo(px(0.7), pz(1.58)); cc.lineTo(px(0.86), pz(1.58)); cc.lineTo(px(0.6), pz(1.1)); cc.lineTo(px(0.46), pz(1.1)); cc.closePath(); cc.fill();
  });
  extrude(v, SPOILER, X, Y0 + 0.2, Y1 - 0.2, Z, () => '#121419', '#16181F');
  box(v, X + 2.66, Y1 - 0.02, Z + 1.0, 0.22, 0.2, 0.15, '#16181F');
  hitBox(v, 'car', X, Y0, 0, CAR.len, Wd, 1.75);
}

export function drawGarage(v: V, st: SceneState, W: number, H: number) {
  const night = nightness(st.hour);
  shell(v, {
    floor: '#CFCADB', slab: '#8F8AA3', wallL: '#ECE7F6', wallR: '#DFD8EE', cap: '#FFFFFF', base: '#BDB6D2',
    pattern: c => {
      c.fillStyle = 'rgba(60,50,90,0.08)'; for (let i = 0; i < 160; i++) { c.beginPath(); c.arc((i * 97) % 800, (i * 53) % 800, 2 + (i % 3), 0, 7); c.fill(); }
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 9; c.beginPath(); c.moveTo(110, 270); c.lineTo(110, 560); c.moveTo(110, 270); c.lineTo(650, 270); c.moveTo(110, 560); c.lineTo(650, 560); c.stroke();
      c.fillStyle = 'rgba(30,20,50,0.18)'; c.beginPath(); c.ellipse(420, 410, 90, 50, 0, 0, 7); c.fill();
    },
  });
  // roller door, pegboard and a small window
  onPlaneY(v, 0.003, 3.0, 3.05, c => {
    c.fillStyle = '#B8B2CC'; c.fillRect(-14, -14, 448, 319); c.fillStyle = '#E8E4F2'; c.fillRect(0, 0, 420, 305);
    for (let y = 0; y < 305; y += 25) { c.fillStyle = y % 50 ? '#DCD6EA' : '#EFEBF7'; c.fillRect(0, y, 420, 25); c.strokeStyle = 'rgba(43,27,110,0.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y); c.lineTo(420, y); c.stroke(); }
    c.strokeStyle = v.line; c.lineWidth = 2.5; c.strokeRect(0, 0, 420, 305); c.fillStyle = '#2B1B6E'; rr(c, 180, 270, 60, 12, 6); c.fill();
  });
  onPlaneX(v, 0.003, 4.3, 2.9, c => {
    c.fillStyle = '#C89A6A'; rr(c, 0, 0, 300, 140, 6); c.fill(); c.strokeStyle = v.line; c.lineWidth = 2; c.stroke();
    c.fillStyle = 'rgba(60,30,10,0.35)'; for (let x = 10; x < 300; x += 16) for (let y = 10; y < 140; y += 16) { c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); }
    c.fillStyle = '#9AA3B5'; c.strokeStyle = v.line; c.lineWidth = 1.5;
    rr(c, 26, 20, 10, 80, 4); c.fill(); c.stroke(); c.beginPath(); c.arc(31, 20, 13, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#C89A6A'; c.fillRect(25, 5, 12, 14);
    c.fillStyle = '#FF5C5C'; rr(c, 70, 60, 14, 60, 5); c.fill(); c.stroke(); c.fillStyle = '#9AA3B5'; rr(c, 58, 30, 38, 24, 5); c.fill(); c.stroke();
    c.fillStyle = '#FFC933'; rr(c, 120, 30, 12, 40, 4); c.fill(); c.stroke(); c.fillStyle = '#9AA3B5'; c.fillRect(124, 70, 4, 40);
    c.fillStyle = '#2B1B6E'; rr(c, 160, 26, 120, 50, 8); c.fill(); c.fillStyle = '#FFFFFF'; c.font = FONT(900, 15); c.textAlign = 'center'; c.fillText('1.6 SPORT', 220, 50); c.fillStyle = '#FFC933'; c.font = FONTB(10); c.fillText('2012 · BLACK', 220, 66);
    c.strokeStyle = '#2B1B6E'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(190 + i * 30, 110, 10, 0, 7); c.stroke(); }
  });
  windowL(v, st, 5.6, 7.1, 1.9, 3.1, '#4DA3FF');
  clockOn(v, 'y', 1.6, 3.3, new Date(), 0.32);

  const L: D[] = [];
  // a metal rack with boxes and paint cans
  L.push({ k: 1.5 + 0.35, d: () => {
    softShadow(v, 0.5, 0.05, 2.0, 0.6);
    for (const z of [0.05, 0.75, 1.45]) box(v, 0.55, 0.05, z, 1.9, 0.55, 0.06, '#9AA3B5');
    for (const [a, b] of [[0.55, 0.05], [2.39, 0.05], [0.55, 0.54], [2.39, 0.54]]) box(v, a, b, 0, 0.06, 0.06, 1.9, '#6F7A90');
    box(v, 0.65, 0.1, 0.11, 0.7, 0.42, 0.42, '#D9A57A', { hit: 'boxes' }); box(v, 1.45, 0.12, 0.11, 0.6, 0.38, 0.3, '#C8885A');
    cyl(v, 0.9, 0.3, 0.81, 0.15, 0.28, '#4DA3FF'); cyl(v, 1.3, 0.3, 0.81, 0.15, 0.28, '#FF5C5C'); cyl(v, 1.7, 0.3, 0.81, 0.15, 0.28, '#FFC933');
    box(v, 0.7, 0.1, 1.51, 1.5, 0.42, 0.26, '#E8E1FF');
  } });
  // stacked tires
  L.push({ k: 0.75 + 1.4, d: () => { softShadow(v, 0.3, 1.0, 0.9, 0.9); for (let i = 0; i < 3; i++) cyl(v, 0.75, 1.45, i * 0.26, 0.42, 0.26, '#1E1E26', '#2E2E38', 'tires'); const [tx, ty] = P(v, 0.75, 1.45, 0.78); v.c.fillStyle = '#121217'; v.c.beginPath(); v.c.ellipse(tx, ty, 0.22 * v.u * 1.22, 0.22 * v.u * 0.7, 0, 0, 7); v.c.fill(); } });
  // red tool chest
  L.push({ k: 7.1 + 1.0, d: () => {
    softShadow(v, 6.7, 0.6, 1.0, 0.8);
    box(v, 6.7, 0.6, 0, 0.95, 0.75, 1.05, '#FF3B3B', { hit: 'toolbox' });
    onPlaneY(v, 1.351, 6.72, 1.0, c => { c.strokeStyle = 'rgba(80,0,0,0.5)'; c.lineWidth = 2; for (let y = 18; y < 100; y += 20) { c.beginPath(); c.moveTo(4, y); c.lineTo(90, y); c.stroke(); c.fillStyle = '#E8E1FF'; c.fillRect(34, y - 9, 26, 4); } });
  } });
  L.push({ k: CAR.x + CAR.y + 2.0, d: () => drawCar(v, st) });
  // exhaust puffs and headlight beams when the engine runs
  L.push({ k: 99, d: () => {
    for (const p of st.puffs) { const age = st.t - p.born; if (age > 1.6) continue; const [sx, sy] = P(v, p.x - age * 0.5, p.y, p.z + age * 0.6);
      v.c.fillStyle = `rgba(190,185,210,${0.55 * (1 - age / 1.6)})`; v.c.beginPath(); v.c.arc(sx, sy, v.u * (p.r + age * 0.35), 0, 7); v.c.fill(); }
    if (st.carOn) {
      const c = v.c; c.save(); c.globalCompositeOperation = 'lighter';
      for (const a of [0.35, CAR.w - 0.35]) {
        const [x0, y0] = P(v, CAR.x + 4.36, CAR.y + a, 0.75), [x1, y1] = P(v, CAR.x + 7.2, CAR.y + a - 0.7, 0), [x2, y2] = P(v, CAR.x + 7.2, CAR.y + a + 0.7, 0);
        const g = c.createLinearGradient(x0, y0, (x1 + x2) / 2, (y1 + y2) / 2); g.addColorStop(0, 'rgba(255,246,200,0.55)'); g.addColorStop(1, 'rgba(255,246,200,0)');
        c.fillStyle = g; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x2, y2); c.closePath(); c.fill();
      }
      c.restore();
    }
  } });
  L.push(...avatarD(st));
  sortDraw(L);
  nightShade(v, night * 0.6, W, H);
  // a work light over the car
  glow(v, 3.8, 4.0, 3.0, 4.0, 'rgba(255,236,190,A)', 0.25 + night * 0.4);
}

export const DRAW: Record<SceneId, (v: V, st: SceneState, W: number, H: number) => void> = { home: drawHome, work: drawWork, bar: drawBar, garage: drawGarage };

// Where the avatar can be in each room. Each spot has a pose; back means it faces the wall.
export type Spot = { x: number; y: number; pose: 'stand' | 'sit' | 'type' | 'shake' | 'wave' | 'talk'; back?: boolean; face?: 1 | -1; need?: string; w?: number };
export const SPOTS: Record<SceneId, Record<string, Spot>> = {
  home: {
    desk: { x: 4.42, y: 1.84, pose: 'type', back: true, w: 5 },
    sofa: { x: 2.08, y: 2.62, pose: 'sit', back: true, need: 'sofa', w: 3 },
    window: { x: 0.85, y: 2.5, pose: 'stand', back: true, face: -1, w: 1 },
    fish: { x: 7.25, y: 1.35, pose: 'stand', back: true, need: 'aquarium', w: 1 },
    plant: { x: 6.7, y: 2.2, pose: 'stand', face: 1, need: 'plant', w: 1 },
    center: { x: 4.3, y: 4.9, pose: 'wave', w: 1 },
  },
  work: { bench: { x: 2.95, y: 1.95, pose: 'type', back: true } },
  bar: { counter: { x: 3.6, y: 1.65, pose: 'shake' } },
  garage: { car: { x: 2.35, y: 5.75, pose: 'stand', face: 1 } },
};
// Floor areas the avatar can't walk into, per room.
export const BLOCKS: Record<SceneId, [number, number, number, number][]> = {
  home: [[0, 0, 0.7, 1.2], [3.2, 0, 3.4, 1.25], [0, 5.3, 3.1, 2.7], [0, 4.6, 0.8, 0.8], [6.6, 0, 1.4, 0.85]],
  work: [[0.9, 0, 5.1, 1.35], [0, 0.4, 0.7, 3.2], [6.2, 1.7, 1.4, 1.4], [5.9, 4.8, 1.4, 1.2]],
  bar: [[0.5, 0, 6.4, 0.8], [0.5, 2.45, 6.4, 1.0]],
  garage: [[CAR.x - 0.1, CAR.y - 0.1, CAR.len + 0.2, CAR.w + 0.2], [0.4, 0, 2.2, 0.7], [0.2, 0.9, 1.1, 1.1], [6.6, 0.5, 1.2, 1.0]],
};
export { RX, RY, K };
export type { P3 };
