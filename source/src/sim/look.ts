// What the avatar looks like. Every field is an index or a key, so a saved look stays small and valid.
export type Hair = 'short' | 'buzz' | 'side' | 'quiff' | 'curly' | 'spiky' | 'long' | 'bun' | 'bald';
export type Beard = 'none' | 'stubble' | 'short' | 'full' | 'goatee' | 'mustache';
export type Glasses = 'none' | 'round' | 'square' | 'sun';
export type Hat = 'none' | 'cap' | 'capBack' | 'beanie';
export type Top = 'tee' | 'hoodie' | 'shirt' | 'polo';
export type Look = {
  skin: number; hair: Hair; hairColor: number; beard: Beard; glasses: Glasses;
  hat: Hat; hatColor: number; top: Top; topColor: number; pants: number; shoes: number;
};

export const SKIN = ['#FFE0C7', '#F6C9A2', '#E4AE82', '#C98D60', '#9C6642', '#6E452B'];
export const HAIR_COLORS = ['#1F1A1A', '#3D2619', '#6A3F22', '#A86A31', '#E0B04E', '#B8481F', '#A3A6AE', '#7C5CFF'];
export const TOP_COLORS = ['#19D3A2', '#FF5C5C', '#FFC933', '#4DA3FF', '#2B1B6E', '#FF7AC6', '#F4F1FF', '#26262E', '#FF9A1F', '#7E9A5A'];
export const PANTS = ['#2E4170', '#1E1E26', '#8D7C62', '#5B6372', '#4F77B3'];
export const SHOES = ['#F4F1FF', '#1E1E26', '#FF5C5C', '#8A5A35'];

export const HAIRS: Hair[] = ['short', 'buzz', 'side', 'quiff', 'curly', 'spiky', 'long', 'bun', 'bald'];
export const BEARDS: Beard[] = ['none', 'stubble', 'short', 'full', 'goatee', 'mustache'];
export const GLASSES: Glasses[] = ['none', 'round', 'square', 'sun'];
export const HATS: Hat[] = ['none', 'cap', 'capBack', 'beanie'];
export const TOPS: Top[] = ['tee', 'hoodie', 'shirt', 'polo'];

export const defaultLook: Look = {
  skin: 1, hair: 'short', hairColor: 1, beard: 'stubble', glasses: 'none', hat: 'none', hatColor: 4,
  top: 'hoodie', topColor: 4, pants: 0, shoes: 0,
};

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const idx = (n: number) => Math.floor(Math.random() * n);
export function randomLook(): Look {
  return {
    skin: idx(SKIN.length), hair: pick(HAIRS), hairColor: idx(HAIR_COLORS.length), beard: pick(BEARDS),
    glasses: Math.random() < 0.6 ? 'none' : pick(GLASSES), hat: Math.random() < 0.65 ? 'none' : pick(HATS),
    hatColor: idx(TOP_COLORS.length), top: pick(TOPS), topColor: idx(TOP_COLORS.length), pants: idx(PANTS.length), shoes: idx(SHOES.length),
  };
}

// Keeps a stored look usable even if an older or damaged version was saved.
export function cleanLook(l: Partial<Look> | null | undefined): Look | null {
  if (!l || typeof l !== 'object') return null;
  const n = (v: unknown, max: number, d: number) => (typeof v === 'number' && v >= 0 && v < max ? Math.floor(v) : d);
  const k = <T,>(v: unknown, list: T[], d: T) => (list.includes(v as T) ? (v as T) : d);
  return {
    skin: n(l.skin, SKIN.length, defaultLook.skin), hair: k(l.hair, HAIRS, defaultLook.hair), hairColor: n(l.hairColor, HAIR_COLORS.length, 1),
    beard: k(l.beard, BEARDS, 'none'), glasses: k(l.glasses, GLASSES, 'none'), hat: k(l.hat, HATS, 'none'), hatColor: n(l.hatColor, TOP_COLORS.length, 4),
    top: k(l.top, TOPS, 'tee'), topColor: n(l.topColor, TOP_COLORS.length, 0), pants: n(l.pants, PANTS.length, 0), shoes: n(l.shoes, SHOES.length, 0),
  };
}

// Small color helpers shared by the drawing code.
export function shade(hex: string, amt: number) {
  const h = hex.replace('#', '');
  const v = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  let r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
  if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
}
