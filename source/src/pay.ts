import { DayMap, Deal, Job, OffKind, OffMap, Shift } from './store';
import { RestWindow, holName, holidaysInMonth, restWindows } from './shabbat';
import { dealsIncome } from './deals';
import { tx } from './i18n';
import { dayKeyOf, shiftDay, shiftMs } from './time';

// Pay by the Hours of Work and Rest Law:
// - Regular day: dayHours (8.6 in a 5-day week, one hour less on the short day), net of the break.
// - Overtime that day: first 2 hours at 125%, then 150%.
// - Any time between candle lighting and Havdalah (Shabbat or a holiday): 150%,
//   and overtime inside it 175% for the first 2 hours, then 200%.
// The unpaid break comes off the start of the day. Weekly overtime (over 42h) is not counted.

export type PartKey = 'reg' | 'ot125' | 'ot150' | 'rest' | 'rest175' | 'rest200';
const part = (key: PartKey, en: string, he: string, mult: number) => ({ key, mult, get label() { return tx(en, he); } });
export const PARTS: { key: PartKey; label: string; mult: number }[] = [
  part('reg', 'Regular', 'רגיל', 1),
  part('ot125', 'Overtime', 'שעות נוספות', 1.25),
  part('ot150', 'Overtime', 'שעות נוספות', 1.5),
  part('rest', 'Shabbat', 'שבת', 1.5),
  part('rest175', 'Shabbat overtime', 'נוספות בשבת', 1.75),
  part('rest200', 'Shabbat overtime', 'נוספות בשבת', 2),
];

export type JobDay = {
  job: Job; shifts: Shift[]; grossMs: number; breakMin: number; netMs: number;
  parts: Record<PartKey, number>; wage: number; tips: number; pay: number;
  regMs: number; windows: RestWindow[];
  travel: number;                         // travel pay for the day
  holiday: number;                        // holiday pay for a paid holiday not worked
  holidayName?: string; holidayHours?: number;
  off?: OffKind;                          // a vacation or sick day at this job
  offPay: number;                         // what that day off pays
  offHours?: number;                      // the average day it's paid on
  offFrac?: number;                       // 1 for full pay, 0.5 or 0 on the first sick days
  sickDay?: number;                       // which day of the illness, 1 = first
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

type OffDay = { kind: OffKind; amount: number; hours: number; frac: number; pos?: number };

function jobDay(job: Job, list: Shift[], breakMin: number, tips: number, day: string, now: number, extra?: { holiday: number; name: string; hours: number }, off?: OffDay): JobDay {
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
  const travel = segs.length ? job.travel : 0;
  const holiday = extra?.holiday ?? 0;
  const offPay = off?.amount ?? 0;
  return {
    job, shifts: list, grossMs, breakMin, netMs, parts, wage, tips, travel, holiday,
    holidayName: extra?.name, holidayHours: extra?.hours, pay: wage + tips + travel + holiday + offPay, regMs, windows,
    off: off?.kind, offPay, offHours: off?.hours, offFrac: off?.frac, sickDay: off?.pos,
  };
}

const weekday = (day: string) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d).getDay(); };
const addMonths = (day: string, n: number) => {
  const [y, m, d] = day.split('-').map(Number);
  const t = new Date(y, m - 1 + n, d);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
};

// Average hours per day worked at this job in the 3 months before `day`.
export function averageDayHours(c: Ctx, job: Job, day: string) {
  const from = addMonths(day, -3);
  const perDay = new Map<string, number>();
  for (const s of c.shifts) {
    if (s.jobId !== job.id || !s.end) continue;
    const d = shiftDay(s);
    if (d < from || d >= day) continue;
    perDay.set(d, (perDay.get(d) ?? 0) + shiftMs(s));
  }
  let total = 0;
  for (const [d, ms] of perDay) total += Math.max(0, ms - breakFor(c.breaks, d, job) * 60000);
  return perDay.size ? total / perDay.size / H : 0;
}

export type HolidayCheck = { ok: boolean; reason: string; amount: number; hours: number };

// Holiday pay for a job on a paid holiday: on one of its usual workdays, after 3 months, when not worked.
// (The law also needs the day before and after worked, or off with the employer's OK. The app can't know that.)
export function holidayCheck(c: Ctx, job: Job, day: string): HolidayCheck {
  const no = (reason: string): HolidayCheck => ({ ok: false, reason, amount: 0, hours: 0 });
  if (!job.holidayPay) return no(tx('Holiday pay is off for this job.', 'דמי חגים כבויים בעבודה הזאת.'));
  const wd = weekday(day);
  if (!job.workDays.includes(wd)) return no(wd === 6 ? tx('It falls on Shabbat, so there is no holiday pay.', 'החג נופל בשבת, ולכן אין דמי חגים.') : tx('It falls on a day you don\'t usually work there.', 'החג נופל ביום שבו אתה לא עובד שם בדרך כלל.'));
  if (job.startDate && addMonths(job.startDate, 3) > day) return no(tx('You need 3 months at the job first.', 'צריך קודם 3 חודשי עבודה במקום.'));
  const hours = averageDayHours(c, job, day);
  if (!hours) return no(tx('There are no shifts in the 3 months before it to work out an average day.', 'אין משמרות ב-3 החודשים שלפני החג, אז אי אפשר לחשב יום ממוצע.'));
  return { ok: true, reason: '', amount: hours * job.rate, hours };
}

// Which day of an illness this is: sick days in a row, skipping days the job isn't usually worked.
export function sickPosition(c: Ctx, job: Job, day: string) {
  let pos = 1;
  const [y, m, d] = day.split('-').map(Number);
  for (let i = 1; i < 60; i++) {
    const t = new Date(y, m - 1, d - i);
    const k = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    if (c.off?.[`${k}|${job.id}`] === 'sick') { pos++; continue; }
    const worked = c.shifts.some(s => s.jobId === job.id && shiftDay(s) === k);
    if (!worked && !job.workDays.includes(t.getDay())) continue;
    break;
  }
  return pos;
}

// A vacation day pays the average day of the 3 months before it. A sick day too, by the Sick Pay Law:
// nothing for the first day, half for the second and third, full from the fourth.
export function offDay(c: Ctx, job: Job, day: string, kind: OffKind): OffDay {
  const hours = averageDayHours(c, job, day);
  if (kind === 'vacation') return { kind, hours, frac: 1, amount: hours * job.rate };
  const pos = sickPosition(c, job, day);
  const frac = pos === 1 ? 0 : pos <= 3 ? 0.5 : 1;
  return { kind, hours, frac, pos, amount: hours * job.rate * frac };
}

function paidHoliday(day: string) {
  const [y, m] = day.split('-').map(Number);
  return holidaysInMonth(y, m - 1).find(h => h.date === day && h.paid);
}

export type Ctx = { shifts: Shift[]; jobs: Job[]; breaks: DayMap; tips: DayMap; off?: OffMap; deals?: Deal[] };

// One day's numbers for every job worked that day. A shift belongs to the day it started.
export function dayDetail(c: Ctx, day: string, now = Date.now()) {
  const rows: JobDay[] = [];
  const hol = paidHoliday(day);
  for (const job of c.jobs) {
    const list = c.shifts.filter(s => s.jobId === job.id && shiftDay(s) === day);
    const tips = job.tips ? c.tips[dayKeyOf(day, job.id)] ?? 0 : 0;
    // A paid holiday you didn't work at this job earns holiday pay. If you did work, Shabbat-and-holiday rates apply instead.
    const hc = hol && !list.length ? holidayCheck(c, job, day) : null;
    const extra = hc?.ok ? { holiday: hc.amount, name: holName(hol!), hours: hc.hours } : undefined;
    // A day off counts only when nothing else covers it: no shifts, and no holiday pay.
    const kind = c.off?.[dayKeyOf(day, job.id)];
    const off = kind && !list.length && !extra ? offDay(c, job, day, kind) : undefined;
    if (!list.length && !tips && !extra && !off) continue;
    rows.push(jobDay(job, list, list.length ? breakFor(c.breaks, day, job) : 0, tips, day, now, extra, off));
  }
  return {
    rows,
    netMs: rows.reduce((a, r) => a + r.netMs, 0),
    wage: rows.reduce((a, r) => a + r.wage, 0),
    tips: rows.reduce((a, r) => a + r.tips, 0),
    travel: rows.reduce((a, r) => a + r.travel, 0),
    holiday: rows.reduce((a, r) => a + r.holiday, 0),
    off: rows.reduce((a, r) => a + r.offPay, 0),
    pay: rows.reduce((a, r) => a + r.pay, 0),
  };
}

export type MonthJob = { job: Job; netMs: number; wage: number; tips: number; travel: number; holiday: number; off: number; vacDays: number; sickDays: number; days: number; parts: Record<PartKey, number> };

export function monthSummary(c: Ctx, year: number, month: number, now = Date.now()) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  const days = new Set<string>();
  for (const s of c.shifts) { const k = shiftDay(s); if (k.startsWith(prefix)) days.add(k); }
  for (const k of Object.keys(c.tips)) { const d = k.split('|')[0]; if (d.startsWith(prefix) && c.tips[k]) days.add(d); }
  for (const h of holidaysInMonth(year, month)) if (h.paid) days.add(h.date);
  for (const k of Object.keys(c.off ?? {})) { const d = k.split('|')[0]; if (d.startsWith(prefix)) days.add(d); }
  const perDay: Record<string, ReturnType<typeof dayDetail>> = {};
  const perJob: Record<string, MonthJob> = {};
  for (const j of c.jobs) perJob[j.id] = { job: j, netMs: 0, wage: 0, tips: 0, travel: 0, holiday: 0, off: 0, vacDays: 0, sickDays: 0, days: 0, parts: { reg: 0, ot125: 0, ot150: 0, rest: 0, rest175: 0, rest200: 0 } };
  for (const d of days) {
    const det = dayDetail(c, d, now);
    perDay[d] = det;
    for (const r of det.rows) {
      const pj = perJob[r.job.id];
      pj.netMs += r.netMs; pj.wage += r.wage; pj.tips += r.tips; pj.travel += r.travel; pj.holiday += r.holiday; pj.days += 1;
      pj.off += r.offPay; if (r.off === 'vacation') pj.vacDays++; if (r.off === 'sick') pj.sickDays++;
      for (const p of PARTS) pj.parts[p.key] += r.parts[p.key];
    }
  }
  const list = Object.values(perJob).filter(p => p.days > 0);
  const deals = dealsIncome(c.deals ?? [], prefix); // belongs to the month, not to a job or a workday
  const workDays = Object.values(perDay).filter(d => d.netMs > 0).length;
  return {
    perDay, perJob: list, days: workDays,
    netMs: list.reduce((a, p) => a + p.netMs, 0),
    wage: list.reduce((a, p) => a + p.wage, 0),
    tips: list.reduce((a, p) => a + p.tips, 0),
    travel: list.reduce((a, p) => a + p.travel, 0),
    holiday: list.reduce((a, p) => a + p.holiday, 0),
    off: list.reduce((a, p) => a + p.off, 0),
    deals,
    pay: list.reduce((a, p) => a + p.wage + p.tips + p.travel + p.holiday + p.off, 0) + deals,
  };
}

export { shiftMs };
