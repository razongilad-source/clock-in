// English and Hebrew. The language lives in settings; Root calls setLang before anything renders,
// so every function here reads the current choice. Hebrew lays the app out right to left.
export type Lang = 'en' | 'he';

let cur: Lang = 'en';

export function setLang(l: Lang) {
  cur = l === 'he' ? 'he' : 'en';
  if (typeof document !== 'undefined') {
    const el = document.documentElement;
    const dir = cur === 'he' ? 'rtl' : 'ltr';
    if (el.dir !== dir) el.dir = dir;
    if (el.lang !== cur) el.lang = cur;
  }
}
export const lang = () => cur;
export const isHe = () => cur === 'he';
// The same text in both languages, picked by the current one.
export const tx = (en: string, he: string) => (cur === 'he' ? he : en);

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_HE = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_HE = ['יום ראשון', 'יום שני', 'יום שלישי', 'יום רביעי', 'יום חמישי', 'יום שישי', 'שבת'];
const WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WD_HE = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];
const LETTER_EN = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const LETTER_HE = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

export const monthName = (i: number) => (cur === 'he' ? MONTHS_HE : MONTHS_EN)[i];
export const monthShort = (i: number) => (cur === 'he' ? MONTHS_HE[i] : MONTHS_EN[i].slice(0, 3));
export const dayName = (i: number) => (cur === 'he' ? DAYS_HE : DAYS_EN)[i];
export const dayShort = (i: number) => (cur === 'he' ? WD_HE : WD_EN)[i];
export const dayLetter = (i: number) => (cur === 'he' ? LETTER_HE : LETTER_EN)[i];
// "1 day", "2 days" / "יום אחד", "2 ימים"
export const nDays = (n: number) => (cur === 'he' ? (n === 1 ? 'יום אחד' : `${n} ימים`) : `${n} ${n === 1 ? 'day' : 'days'}`);
