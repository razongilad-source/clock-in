import { HebrewCalendar, Location, flags } from '@hebcal/core/dist/esm/index';
import { isHe, tx } from './i18n';

// Shabbat and holiday times for Tel Aviv, worked out on the phone with Hebcal's own engine
// (the same calculation as hebcal.com): candle lighting 18 minutes before sunset,
// Havdalah when the sun is 8.5 degrees below the horizon.
export const place = () => tx('Tel Aviv', 'תל אביב');
const location = Location.lookup('Tel Aviv') as Location;

export type RestWindow = { start: number; end: number; title: string; titleHe: string };
export const restTitle = (w: RestWindow) => (isHe() ? w.titleHe : w.title);

const cache = new Map<string, RestWindow[]>();

function monthKey(t: number) { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth()}`; }

// All rest windows that touch the given month, with a week of margin on each side.
function windowsForMonth(t: number): RestWindow[] {
  const key = monthKey(t);
  const hit = cache.get(key);
  if (hit) return hit;
  const d = new Date(t);
  const start = new Date(d.getFullYear(), d.getMonth(), 1 - 8);
  const end = new Date(d.getFullYear(), d.getMonth() + 1, 8);
  const events = HebrewCalendar.calendar({
    start, end, location, candlelighting: true, il: true,
    noMinorFast: true, noModern: true, noRoshChodesh: true, noSpecialShabbat: true, sedrot: false,
  });
  const out: RestWindow[] = [];
  let open: number | null = null;
  for (const ev of events) {
    const time = (ev as unknown as { eventTime?: Date }).eventTime;
    if (!time) continue;
    const desc = ev.getDesc();
    if (desc === 'Candle lighting' && open === null) open = time.getTime();
    else if (desc === 'Havdalah' && open !== null) {
      const endDay = time.toDateString();
      const chag = events.find(e => (e.getFlags() & flags.CHAG) && e.getDate().greg().toDateString() === endDay);
      const isShabbat = time.getDay() === 6;
      const name = chag ? chag.render('en') : '';
      const nameHe = chag ? chag.render('he-x-NoNikud') : '';
      out.push({
        start: open, end: time.getTime(),
        title: isShabbat ? (name ? `Shabbat and ${name}` : 'Shabbat') : (name || 'Holiday'),
        titleHe: isShabbat ? (nameHe ? `שבת ו${nameHe}` : 'שבת') : (nameHe || 'חג'),
      });
      open = null;
    }
  }
  cache.set(key, out);
  return out;
}

export function restWindows(from: number, to: number): RestWindow[] {
  const seen = new Map<number, RestWindow>();
  const d = new Date(from);
  for (let m = new Date(d.getFullYear(), d.getMonth(), 1).getTime(); m <= to; ) {
    for (const w of windowsForMonth(m)) if (w.end > from && w.start < to) seen.set(w.start, w);
    const n = new Date(m); m = new Date(n.getFullYear(), n.getMonth() + 1, 1).getTime();
  }
  return [...seen.values()].sort((a, b) => a.start - b.start);
}

// The next rest window that hasn't ended yet.
export function nextRest(now = Date.now()): RestWindow | null {
  return restWindows(now, now + 40 * 86400000)[0] ?? null;
}

// ---------- Holidays ----------
// Paid holidays for hourly workers (Jewish workers, Israel): Rosh Hashana (2 days), Yom Kippur, Sukkot I,
// Shmini Atzeret, Pesach I, Pesach VII, Shavuot and Yom HaAtzma'ut. Hebcal marks all but the last as CHAG.

export type Holiday = { date: string; name: string; he: string; base: string; paid: boolean };
export const holName = (h: { name: string; he: string }) => (isHe() ? h.he : h.name);

const SHOW = new Set([
  'Rosh Hashana', 'Yom Kippur', 'Sukkot', 'Shmini Atzeret', 'Pesach', 'Shavuot', 'Chanukah', 'Purim', 'Tu BiShvat',
  'Lag BaOmer', "Tish'a B'Av", 'Yom HaShoah', 'Yom HaZikaron', "Yom HaAtzma'ut", 'Yom Yerushalayim',
]);
const pad2 = (n: number) => String(n).padStart(2, '0');
const key = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const holCache = new Map<string, Holiday[]>();

export function holidaysInMonth(y: number, m: number): Holiday[] {
  const k = `${y}-${m}`;
  const hit = holCache.get(k);
  if (hit) return hit;
  const events = HebrewCalendar.calendar({
    start: new Date(y, m, 1), end: new Date(y, m + 1, 0), il: true,
    noMinorFast: true, noRoshChodesh: true, noSpecialShabbat: true, sedrot: false,
  });
  const out: Holiday[] = [];
  for (const ev of events) {
    const f = ev.getFlags();
    if (f & flags.EREV) continue;
    const name = ev.render('en').replace(/[’‘]/g, "'");
    const base = name.replace(/:.*$/, '').replace(/\s+(?:[IVX]+|\d{4})(?:\s*\(.*\))?$/, '').trim();
    if (!SHOW.has(base)) continue;
    const date = key(ev.getDate().greg());
    if (out.some(h => h.date === date && h.base === base)) continue;
    out.push({ date, name, he: ev.render('he-x-NoNikud'), base, paid: !!(f & flags.CHAG) || base === "Yom HaAtzma'ut" });
  }
  holCache.set(k, out);
  return out;
}

export function holidayOn(day: string): Holiday | undefined {
  const [y, m] = day.split('-').map(Number);
  return holidaysInMonth(y, m - 1).find(h => h.date === day);
}
