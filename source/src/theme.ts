// Colors by role, for light and dark. The iPhone's appearance setting picks one;
// applyScheme swaps the values in place and each screen rebuilds its styles.
const LIGHT = {
  ink: '#2B1B6E',      // text and icons on page, card and field colors
  line: '#2B1B6E',     // outlines and the solid offset shadows
  deep: '#2B1B6E',     // dark surfaces: the month card, tab bar, main buttons
  onBright: '#2B1B6E', // text on sun, mint, coral and job colors, in both modes
  onDeep: '#EDE7FF',   // soft text on deep surfaces
  pure: '#FFFFFF',     // white text and marks, in both modes
  sun: '#FFC933',
  coral: '#FF5C5C',
  mint: '#19D3A2',
  orange: '#FF9A1F',
  lilac: '#EDE7FF',    // page, sheet and field background
  white: '#FFFFFF',    // cards
  soft: '#6F63A8',     // secondary text
  clockBg: '#FFC933',  // the clock screen
  glass: 'rgba(255,255,255,0.55)',
  field2: '#F7F4FF',
  confirmBg: '#FFF1F1',
  green: '#0E9C77',    // money text on cards
  dialFace: '#2B1B6E',
  dialSide: '#150B3F',
  tick: '#2B1B6E',
  tickOff: 'rgba(43,27,110,0.18)',
  track: '#CFC8EC',
  inBand: '#FFC933',
};
const DARK: typeof LIGHT = {
  ink: '#F3EEFF',
  line: '#07041A',
  deep: '#0D0929',
  onBright: '#2B1B6E',
  onDeep: '#E4DCFF',
  pure: '#FFFFFF',
  sun: '#FFC933',
  coral: '#FF6B6B',
  mint: '#19D3A2',
  orange: '#FF9A1F',
  lilac: '#17113F',
  white: '#271D66',
  soft: '#ACA1DE',
  clockBg: '#17113F',
  glass: 'rgba(255,255,255,0.07)',
  field2: '#1E1652',
  confirmBg: '#3B1634',
  green: '#3BE3B4',
  dialFace: '#3B2B9A',
  dialSide: '#1A1060',
  tick: '#FFC933',
  tickOff: 'rgba(255,255,255,0.14)',
  track: '#4A3F86',
  inBand: 'rgba(255,201,51,0.3)',
};

export const C = { ...LIGHT };
let dark = false;
export const isDark = () => dark;
export function applyScheme(d: boolean) {
  dark = d;
  Object.assign(C, d ? DARK : LIGHT);
}

export const F = {
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
  black: 'Rubik_900Black',
};
