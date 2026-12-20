// What the 3D avatar looks like. Stored as plain keys and hex colours; older saved looks are migrated.
import type { HumanLook, Top, Bottom, Body } from '../w3d/human';

export type Look = HumanLook & { v: 3 };

export const HAIRS = ['SimpleParted', 'SlickBack', 'Buzzed', 'Mohawk', 'Dreads', 'Ponytail', 'Balding', 'none'] as const;
export const BEARDS = ['none', 'Beard', 'Moustache', 'MuttonChops'] as const;
export const TOPS: Top[] = ['tee', 'polo', 'longsleeve', 'hoodie', 'tank'];
export const BOTTOMS: Bottom[] = ['jeans', 'chinos', 'joggers', 'shorts'];
export const BODIES: Body[] = ['m', 'f'];

export const SKIN = ['#f6d7c1', '#eebf9d', '#e0a982', '#d7a27c', '#c68e6a', '#a8714d', '#8d5a3b', '#5f3a26'];
export const HAIR_COLORS = ['#111111', '#2b1e16', '#4a2f1f', '#6e4428', '#a0522d', '#c9944f', '#e3c27a', '#9aa0a8', '#f0ede6', '#6a4dff', '#ff5c9a', '#19b88c'];
export const CLOTH = ['#f2efe8', '#111827', '#2d3142', '#e86a92', '#19d3a2', '#ff5c5c', '#ffc933', '#4da3ff', '#2b1b6e', '#f2b134', '#6e8f4e', '#8c6bff', '#c8b69a', '#b23a48'];
export const BOTTOM_COLORS = ['#324a7d', '#90a4c8', '#1e1e26', '#3a3a44', '#5b6372', '#c8b69a', '#8d7c62', '#6e8f4e'];
export const SHOE_COLORS = ['#f4f4f6', '#2f3240', '#111111', '#c0392b', '#4da3ff', '#ffc933', '#8a5a35', '#19d3a2'];
export const SOLE_COLORS = ['#f4f4f6', '#111111', '#c94f3d', '#e86a92', '#ffc933'];

export const NAMES: Record<string, [string, string]> = {
  SimpleParted: ['Side part', 'פסוקת'], SlickBack: ['Slicked back', 'משוך לאחור'], Buzzed: ['Buzz cut', 'קצוץ'], Mohawk: ['Mohawk', 'מוהוק'],
  Dreads: ['Dreads', 'ראסטות'], Ponytail: ['Ponytail', 'קוקו'], Balding: ['Balding', 'קרחת'], none: ['None', 'בלי'],
  Beard: ['Full beard', 'זקן מלא'], Moustache: ['Moustache', 'שפם'], MuttonChops: ['Mutton chops', 'פאות'],
  tee: ['T-shirt', 'טי שירט'], polo: ['Polo', 'פולו'], longsleeve: ['Long sleeve', 'שרוול ארוך'], hoodie: ['Sweatshirt', 'סווטשירט'], tank: ['Tank top', 'גופייה'],
  jeans: ['Jeans', 'ג׳ינס'], chinos: ['Chinos', 'צ׳ינו'], joggers: ['Joggers', 'טרנינג'], shorts: ['Shorts', 'מכנסיים קצרים'],
  m: ['Man', 'גבר'], f: ['Woman', 'אישה'],
};

export const defaultLook: Look = {
  v: 3, body: 'm', skin: '#d7a27c', hair: 'SimpleParted', hairColor: '#2b1e16', beard: 'none',
  top: 'tee', topColor: '#f2efe8', bottom: 'jeans', bottomColor: '#324a7d', shoes: '#2f3240', sole: '#f4f4f6', head: 1.25,
};

const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
export function randomLook(): Look {
  const body = Math.random() < 0.5 ? 'm' : 'f';
  return {
    v: 3, body, skin: pick(SKIN), hair: pick(HAIRS.filter((h) => h !== 'none')), hairColor: pick(HAIR_COLORS.slice(0, 8)),
    beard: body === 'm' && Math.random() < 0.4 ? pick(BEARDS.slice(1)) : 'none',
    top: pick(TOPS), topColor: pick(CLOTH), bottom: pick(BOTTOMS), bottomColor: pick(BOTTOM_COLORS), shoes: pick(SHOE_COLORS), sole: pick(SOLE_COLORS), head: 1.25,
  };
}

const hex = (v: unknown, d: string) => (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d);
const oneOf = <T,>(v: unknown, list: readonly T[], d: T) => (list.includes(v as T) ? (v as T) : d);

// The 2D world's looks (index palettes, then hex) map onto the nearest 3D choices.
const V1_SKIN = ['#FFE0C7', '#F6C9A2', '#E4AE82', '#C98D60', '#9C6642', '#6E452B'];
const V1_HAIR = ['#1F1A1A', '#3D2619', '#6A3F22', '#A86A31', '#E0B04E', '#B8481F', '#A3A6AE', '#7C5CFF'];
const V1_TOP = ['#19D3A2', '#FF5C5C', '#FFC933', '#4DA3FF', '#2B1B6E', '#FF7AC6', '#F4F1FF', '#26262E', '#FF9A1F', '#7E9A5A'];
const V1_PANTS = ['#2E4170', '#1E1E26', '#8D7C62', '#5B6372', '#4F77B3'];
const V1_SHOES = ['#F4F1FF', '#1E1E26', '#FF5C5C', '#8A5A35'];
const HAIR_MAP: Record<string, string> = {
  short: 'SimpleParted', side: 'SimpleParted', buzz: 'Buzzed', quiff: 'SlickBack', pomp: 'SlickBack', curly: 'Dreads', afro: 'Dreads',
  spiky: 'Mohawk', mohawk: 'Mohawk', long: 'Ponytail', bun: 'Ponytail', ponytail: 'Ponytail', bald: 'Balding',
};
const BEARD_MAP: Record<string, string> = { none: 'none', stubble: 'none', short: 'Beard', full: 'Beard', goatee: 'MuttonChops', chinstrap: 'MuttonChops', mustache: 'Moustache' };
const TOP_MAP: Record<string, Top> = { tee: 'tee', hoodie: 'hoodie', shirt: 'longsleeve', polo: 'polo', jacket: 'longsleeve', tank: 'tank' };

// Keeps a stored look usable whatever version or state it was saved in.
export function cleanLook(raw: unknown): Look | null {
  if (!raw || typeof raw !== 'object') return null;
  const l = raw as Record<string, unknown>;
  const at = (list: string[], v: unknown, d: string) => (typeof v === 'number' && list[v] ? list[v].toLowerCase() : hex(v, d));
  if (l.v !== 3) {
    return {
      ...defaultLook,
      skin: at(V1_SKIN, l.skin, defaultLook.skin),
      hair: HAIR_MAP[String(l.hair)] ?? defaultLook.hair,
      hairColor: at(V1_HAIR, l.hairColor, defaultLook.hairColor),
      beard: BEARD_MAP[String(l.beard)] ?? 'none',
      top: TOP_MAP[String(l.top)] ?? 'tee',
      topColor: at(V1_TOP, l.topColor, defaultLook.topColor),
      bottom: l.pants === 'shorts' ? 'shorts' : l.pants === 'joggers' ? 'joggers' : 'jeans',
      bottomColor: typeof l.pants === 'number' ? at(V1_PANTS, l.pants, defaultLook.bottomColor) : hex(l.pantsColor, defaultLook.bottomColor),
      shoes: typeof l.shoes === 'number' ? at(V1_SHOES, l.shoes, defaultLook.shoes) : hex(l.shoeColor, defaultLook.shoes),
    };
  }
  return {
    v: 3,
    body: oneOf(l.body, BODIES, 'm'),
    skin: hex(l.skin, defaultLook.skin),
    hair: oneOf(l.hair, HAIRS, 'SimpleParted'),
    hairColor: hex(l.hairColor, defaultLook.hairColor),
    beard: oneOf(l.beard, BEARDS, 'none'),
    top: oneOf(l.top, TOPS, 'tee'),
    topColor: hex(l.topColor, defaultLook.topColor),
    bottom: oneOf(l.bottom, BOTTOMS, 'jeans'),
    bottomColor: hex(l.bottomColor, defaultLook.bottomColor),
    shoes: hex(l.shoes, defaultLook.shoes),
    sole: hex(l.sole, defaultLook.sole),
    head: typeof l.head === 'number' && l.head >= 1 && l.head <= 1.5 ? l.head : 1.25,
  };
}
