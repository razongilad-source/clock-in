import { DayMap, Job, Shift } from './store';
import { RestWindow, restWindows } from './shabbat';
import { dayKeyOf, shiftDay, shiftMs } from './time';

// Pay by the Hours of Work and Rest Law:
// - Regular day: dayHours (8.6 in a 5-day week, one hour less on the short day), net of the break.
// - Overtime that day: first 2 hours at 125%, then 150%.
// - Any time between candle lighting and Havdalah (Shabbat or a holiday): 150%,
//   and overtime inside it 175% for the first 2 hours, then 200%.
// The unpaid break comes off the start of the day. Weekly overtime (over 42h) is not counted.

export type PartKey = 'reg' | 'ot125' | 'ot150' | 'rest' | 'rest175' | 'rest200';
export const PARTS: { key: PartKey; label: string; mult: number }[] = [
  { key: 'reg', label: 'Regular', mult: 1 },
  { key: 'ot125', label: 'Overtime', mult: 1.25 },
  { key: 'ot150', label: 'Overtime', mult: 1.5 },
  { key: 'rest', label: 'Shabbat', mult: 1.5 },
  { key: 'rest175', label: 'Shabbat overtime', mult: 1.75 },
  { key: 'rest200', label: 'Shabbat overtime', mult: 2 },
];

export type JobDay = {
  job: Job; shifts: Shift[]; grossMs: number; breakMin: number; netMs: number;
  parts: Record<PartKey, number>; wage: number; tips: number; pay: number;
  regMs: number; windows: RestWindow[];
};

export function breakFor(breaks: DayMap, day: string, job: Job) {
  const v = breaks[dayKeyOf(day, job.id)];
  return typeof v === 'number' ? v : job.breakMin;
}

const H = 3600000;

export function regularMs(job: Job, day: string) {
  const [y, m, d] = day.split('-').map(Number);
  const wd = new Date(y, m - 1, d).getDay();
  return Math.max(0, (job.dayHours - (job.shortDay === wd ? 1 : 0)) * H);
}

function jobDay(job: Job, list: Shift[], breakMin: number, tips: number, day: string, now: number): JobDay {
  const segs = list.map(s => [new Date(s.start).getTime(), s.end ? new Date(s.end).getTime() : now] as const)
    .filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
  const grossMs = segs.reduce((a, [s, e]) => a + (e - s), 0);
  const parts: Record<PartKey, number> = { reg: 0, ot125: 0, ot150: 0, rest: 0, rest175: 0, rest200: 0 };
  const windows = segs.length && job.shabbat ? restWindows(segs[0][0], segs[segs.length - 1][1]) : [];
  const regMs = regularMs(job, day);
  const t0 = breakMin * 60000;
  const t1 = job.overtime ? t0 + regMs : Infinity;
  const t2 = t1 + 2 * H;

  let worked = 0;
  for (const [a, b] of segs) {
    // Cut the segment wherever a rest window starts or ends.
    const cuts = [a, b];
    for (const w of windows) { if (w.start > a && w.start < b) cuts.push(w.start); if (w.end > a && w.end < b) cuts.push(w.end); }
    cuts.sort((p, q) => p - q);
    for (let i = 0; i < cuts.length - 1; i++) {
      const pa = cuts[i], pb = cuts[i + 1];
      if (pb <= pa) continue;
      const mid = (pa + pb) / 2;
      const rest = windows.some(w => mid >= w.start && mid < w.end);
      let x = pa;
      while (x < pb) {
        const next = worked < t0 ? t0 : worked < t1 ? t1 : worked < t2 ? t2 : Infinity;
        const take = Math.min(pb - x, next - worked);
        if (worked >= t0) {
          const tier = worked < t1 ? 0 : worked < t2 ? 1 : 2;
          const key: PartKey = rest ? (['rest', 'rest175', 'rest200'] as const)[tier] : (['reg', 'ot125', 'ot150'] as const)[tier];
          parts[key] += take;
        }
        worked += take; x += take;
      }
    }
  }
  const netMs = Math.max(0, grossMs - t0);
  const wage = PARTS.reduce((s, p) => s + (parts[p.key] / H) * p.mult * job.rate, 0);
  return { job, shifts: list, grossMs, breakMin, netMs, parts, wage, tips, pay: wage + tips, regMs, windows };
}

export type Ctx = { shifts: Shift[]; jobs: Job[]; breaks: DayMap; tips: DayMap };

// One day's numbers for every job worked that day. A shift belongs to the day it started.
export function dayDetail(c: Ctx, day: string, now = Date.now()) {
  const rows: JobDay[] = [];
  for (const job of c.jobs) {
    const list = c.shifts.filter(s => s.jobId === job.id && shiftDay(s) === day);
    const tips = job.tips ? c.tips[dayKeyOf(day, job.id)] ?? 0 : 0;
    if (!list.length && !tips) continue;
    rows.push(jobDay(job, list, list.length ? breakFor(c.breaks, day, job) : 0, tips, day, now));
  }
  return {
    rows,
    netMs: rows.reduce((a, r) => a + r.netMs, 0),
    wage: rows.reduce((a, r) => a + r.wage, 0),
    tips: rows.reduce((a, r) => a + r.tips, 0),
    pay: rows.reduce((a, r) => a + r.pay, 0),
  };
}

export type MonthJob = { job: Job; netMs: number; wage: number; tips: number; days: number; parts: Record<PartKey, number> };

export function monthSummary(c: Ctx, year: number, month: number, now = Date.now()) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  const days = new Set<string>();
  for (const s of c.shifts) { const k = shiftDay(s); if (k.startsWith(prefix)) days.add(k); }
  for (const k of Object.keys(c.tips)) { const d = k.split('|')[0]; if (d.startsWith(prefix) && c.tips[k]) days.add(d); }
  const perDay: Record<string, ReturnType<typeof dayDetail>> = {};
  const perJob: Record<string, MonthJob> = {};
  for (const j of c.jobs) perJob[j.id] = { job: j, netMs: 0, wage: 0, tips: 0, days: 0, parts: { reg: 0, ot125: 0, ot150: 0, rest: 0, rest175: 0, rest200: 0 } };
  for (const d of days) {
    const det = dayDetail(c, d, now);
    perDay[d] = det;
    for (const r of det.rows) {
      const pj = perJob[r.job.id];
      pj.netMs += r.netMs; pj.wage += r.wage; pj.tips += r.tips; pj.days += 1;
      for (const p of PARTS) pj.parts[p.key] += r.parts[p.key];
    }
  }
  const list = Object.values(perJob).filter(p => p.days > 0);
  const workDays = Object.values(perDay).filter(d => d.netMs > 0).length;
  return {
    perDay, perJob: list, days: workDays,
    netMs: list.reduce((a, p) => a + p.netMs, 0),
    wage: list.reduce((a, p) => a + p.wage, 0),
    tips: list.reduce((a, p) => a + p.tips, 0),
    pay: list.reduce((a, p) => a + p.wage + p.tips, 0),
  };
}

export { shiftMs };
