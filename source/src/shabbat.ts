import { HebrewCalendar, Location, flags } from '@hebcal/core/dist/esm/index';

// Shabbat and holiday times for Tel Aviv, worked out on the phone with Hebcal's own engine
// (the same calculation as hebcal.com): candle lighting 18 minutes before sunset,
// Havdalah when the sun is 8.5 degrees below the horizon.
export const PLACE = 'Tel Aviv';
const location = Location.lookup('Tel Aviv') as Location;

export type RestWindow = { start: number; end: number; title: string };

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
      out.push({ start: open, end: time.getTime(), title: isShabbat ? (name ? `Shabbat and ${name}` : 'Shabbat') : (name || 'Holiday') });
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
