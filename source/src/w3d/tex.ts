// Procedural canvas textures for floors, walls and window views.
import * as THREE from 'three';

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (!g) throw new Error(`canvas ${w}x${h} unavailable (memory)`);
  return [c, g] as const;
}

function toTex(c: HTMLCanvasElement, repeatX = 1, repeatY = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

const hsl = (h: number, s: number, l: number, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;

// Warm oak planks; texture covers 2 x 2 m, planks run along V.
export function woodFloor(seed = 7, hue = 30, sat = 42, light = 56) {
  const S = 1024;
  const [c, g] = canvas(S, S);
  const r = rng(seed);
  const cols = 11; // ~0.18 m planks
  const pw = S / cols;
  for (let i = 0; i < cols; i++) {
    let y = -r() * S;
    while (y < S) {
      const len = S * (0.38 + r() * 0.45);
      const L = light + (r() - 0.5) * 9;
      const H = hue + (r() - 0.5) * 6;
      const x0 = i * pw;
      const grad = g.createLinearGradient(x0, 0, x0 + pw, 0);
      grad.addColorStop(0, hsl(H, sat, L - 2));
      grad.addColorStop(0.5, hsl(H, sat, L + 1.5));
      grad.addColorStop(1, hsl(H, sat, L - 3));
      g.fillStyle = grad;
      g.fillRect(x0, y, pw, len);
      // grain
      for (let k = 0; k < 26; k++) {
        const gx = x0 + 3 + r() * (pw - 6);
        g.strokeStyle = hsl(H - 4, sat + 6, L - 12 - r() * 10, 0.08 + r() * 0.12);
        g.lineWidth = 0.6 + r() * 1.4;
        g.beginPath();
        const amp = 1 + r() * 3;
        const f = 0.004 + r() * 0.01;
        const ph = r() * 6;
        for (let yy = y; yy <= y + len; yy += 12) {
          const xx = gx + Math.sin(yy * f + ph) * amp;
          if (yy === y) g.moveTo(xx, yy);
          else g.lineTo(xx, yy);
        }
        g.stroke();
      }
      // a knot now and then
      if (r() < 0.25) {
        const kx = x0 + pw * (0.3 + r() * 0.4);
        const ky = y + len * (0.2 + r() * 0.6);
        g.fillStyle = hsl(H - 6, sat + 8, L - 22, 0.35);
        g.beginPath();
        g.ellipse(kx, ky, 3 + r() * 3, 7 + r() * 6, 0, 0, Math.PI * 2);
        g.fill();
      }
      // end joint
      g.fillStyle = hsl(H, sat, L - 28, 0.55);
      g.fillRect(x0, y + len - 1.5, pw, 2);
      y += len;
    }
    g.fillStyle = hsl(hue, sat, light - 30, 0.6);
    g.fillRect(i * pw - 1, 0, 2, S);
  }
  return toTex(c);
}

// Soft plaster: a flat colour with very faint mottling so large walls don't look CG-flat.
export function plaster(base: string, seed = 3) {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) {
    const x = r() * S, y = r() * S, rad = 6 + r() * 40;
    const d = r() < 0.5 ? 0 : 255;
    const grd = g.createRadialGradient(x, y, 0, x, y, rad);
    grd.addColorStop(0, `rgba(${d},${d},${d},${0.012 + r() * 0.015})`);
    grd.addColorStop(1, `rgba(${d},${d},${d},0)`);
    g.fillStyle = grd;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  return toTex(c);
}

// Sealed garage concrete with expansion joints, tyre marks and an oil stain.
export function concrete(seed = 11) {
  const S = 1024;
  const [c, g] = canvas(S, S);
  const r = rng(seed);
  g.fillStyle = '#a9aab0';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    const x = r() * S, y = r() * S, rad = 2 + r() * 26;
    const v = 120 + r() * 90;
    g.fillStyle = `rgba(${v},${v},${v + 6},${0.04 + r() * 0.05})`;
    g.beginPath();
    g.arc(x, y, rad, 0, Math.PI * 2);
    g.fill();
  }
  for (let i = 0; i < 9000; i++) {
    const v = r() < 0.5 ? 70 : 230;
    g.fillStyle = `rgba(${v},${v},${v},${0.18 * r()})`;
    g.fillRect(r() * S, r() * S, 1.2, 1.2);
  }
  g.strokeStyle = 'rgba(80,80,88,0.55)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, S / 2); g.lineTo(S, S / 2);
  g.moveTo(S / 2, 0); g.lineTo(S / 2, S);
  g.stroke();
  return toTex(c);
}

export function oilStain() {
  const S = 256;
  const [c, g] = canvas(S, S);
  const grd = g.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(30,30,36,0.55)');
  grd.addColorStop(0.6, 'rgba(30,30,36,0.25)');
  grd.addColorStop(1, 'rgba(30,30,36,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.ellipse(S / 2, S / 2, S / 2, S / 2.6, 0.3, 0, Math.PI * 2);
  g.fill();
  const t = toTex(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// Painted wainscot panelling (vertical boards) for the lower part of a wall.
export function panelling(base: string, seed = 5) {
  const S = 512;
  const [c, g] = canvas(S, S / 2);
  const r = rng(seed);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S / 2);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const x = (i * S) / n;
    g.fillStyle = 'rgba(0,0,0,0.10)';
    g.fillRect(x, 0, 2, S / 2);
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.fillRect(x + 2, 0, 2, S / 2);
    g.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.03})`;
    g.fillRect(x + 4, 0, S / n - 6, S / 2);
  }
  return toTex(c);
}

// The view out of a window: sky, sun haze and a Tel Aviv-ish skyline.
export function windowView(mode: 'day' | 'dusk' | 'night', seed = 21) {
  const W = 512, H = 512;
  const [c, g] = canvas(W, H);
  const r = rng(seed);
  const sky = g.createLinearGradient(0, 0, 0, H);
  if (mode === 'day') {
    sky.addColorStop(0, '#6fb2f2'); sky.addColorStop(0.55, '#a9d6fb'); sky.addColorStop(1, '#e9f5ff');
  } else if (mode === 'dusk') {
    sky.addColorStop(0, '#4d5fb8'); sky.addColorStop(0.5, '#d98aa0'); sky.addColorStop(1, '#ffc58a');
  } else {
    sky.addColorStop(0, '#0d1236'); sky.addColorStop(0.6, '#1d2a63'); sky.addColorStop(1, '#3b3f7a');
  }
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  if (mode === 'night') {
    for (let i = 0; i < 70; i++) {
      g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`;
      g.fillRect(r() * W, r() * H * 0.5, 1.5, 1.5);
    }
    g.fillStyle = '#fff6d8';
    g.beginPath(); g.arc(W * 0.78, H * 0.2, 16, 0, Math.PI * 2); g.fill();
  } else {
    const sun = g.createRadialGradient(W * 0.25, H * 0.3, 0, W * 0.25, H * 0.3, 160);
    sun.addColorStop(0, mode === 'day' ? 'rgba(255,255,240,0.9)' : 'rgba(255,230,170,0.95)');
    sun.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = sun;
    g.fillRect(0, 0, W, H);
    // clouds
    for (let i = 0; i < 6; i++) {
      const cx = r() * W, cy = H * (0.12 + r() * 0.3);
      g.fillStyle = mode === 'day' ? 'rgba(255,255,255,0.75)' : 'rgba(255,214,200,0.6)';
      for (let k = 0; k < 5; k++) {
        g.beginPath();
        g.ellipse(cx + k * 18 - 36, cy + Math.sin(k) * 4, 22 + r() * 14, 9 + r() * 6, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  }
  // two layers of skyline
  const layers = mode === 'night' ? ['#141a3a', '#0b0f26'] : mode === 'dusk' ? ['#8c6f9e', '#5a4a78'] : ['#b8cfe6', '#8fa9c8'];
  layers.forEach((col, li) => {
    let x = -10;
    while (x < W) {
      const bw = 26 + r() * 50;
      const bh = H * (li === 0 ? 0.2 + r() * 0.25 : 0.12 + r() * 0.22);
      g.fillStyle = col;
      g.fillRect(x, H - bh, bw, bh);
      if (r() < 0.25 && li === 0) g.fillRect(x + bw / 2 - 2, H - bh - 18, 4, 18);
      if (mode !== 'day') {
        for (let wy = H - bh + 8; wy < H - 6; wy += 11)
          for (let wx = x + 5; wx < x + bw - 6; wx += 9)
            if (r() < (mode === 'night' ? 0.35 : 0.12)) {
              g.fillStyle = mode === 'night' ? 'rgba(255,214,140,0.9)' : 'rgba(255,230,190,0.55)';
              g.fillRect(wx, wy, 4, 5);
            }
      } else {
        for (let wy = H - bh + 8; wy < H - 6; wy += 11)
          for (let wx = x + 5; wx < x + bw - 6; wx += 9) {
            g.fillStyle = 'rgba(255,255,255,0.18)';
            g.fillRect(wx, wy, 4, 5);
          }
      }
      x += bw + 2 + r() * 6;
    }
  });
  const t = toTex(c);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// Soft round contact shadow used under furniture and the avatar.
let blobTex: THREE.Texture | null = null;
export function blob() {
  if (blobTex) return blobTex;
  const S = 128;
  const [c, g] = canvas(S, S);
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(0,0,0,0.5)');
  grd.addColorStop(0.55, 'rgba(0,0,0,0.22)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, S, S);
  blobTex = new THREE.CanvasTexture(c);
  return blobTex;
}
