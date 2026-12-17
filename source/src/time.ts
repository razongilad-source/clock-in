import { DayBreaks, Job, Shift } from './store';

export const pad = (n: number) => String(n).padStart(2, '0');
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const hhmm = (iso: string) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const shiftDay = (s: Shift) => dayKey(new Date(s.start));

export function shiftMs(s: Shift, now = Date.now()) {
  const end = s.end ? new Date(s.end).getTime() : now;
  return Math.max(0, end - new Date(s.start).getTime());
}
export function fmtDuration(ms: number) {
  const m = Math.floor(ms / 60000);
  return `${Math.floor(m / 60)}h ${pad(m % 60)}m`;
}
export function fmtClock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
export const money = (n: number) => `₪${Math.round(n).toLocaleString('en-US')}`;

export const breakKey = (day: string, jobId: string) => `${day}|${jobId}`;
export function breakFor(breaks: DayBreaks, day: string, job: Job) {
  const v = breaks[breakKey(day, job.id)];
  return typeof v === 'number' ? v : job.breakMin;
}

export type JobDay = { job: Job; grossMs: number; breakMin: number; netMs: number; pay: number; shifts: Shift[] };

// One day's numbers for every job that has a shift that day.
// The break is taken off once per job per day, and never below zero.
export function dayDetail(shifts: Shift[], jobs: Job[], breaks: DayBreaks, day: string, now = Date.now()) {
  const rows: JobDay[] = [];
  for (const job of jobs) {
    const list = shifts.filter(s => s.jobId === job.id && shiftDay(s) === day);
    if (!list.length) continue;
    const grossMs = list.reduce((a, s) => a + shiftMs(s, now), 0);
    const breakMin = breakFor(breaks, day, job);
    const netMs = Math.max(0, grossMs - breakMin * 60000);
    rows.push({ job, grossMs, breakMin, netMs, pay: (netMs / 3600000) * job.rate, shifts: list });
  }
  const netMs = rows.reduce((a, r) => a + r.netMs, 0);
  const pay = rows.reduce((a, r) => a + r.pay, 0);
  return { rows, netMs, pay };
}

export type MonthJob = { job: Job; netMs: number; pay: number; days: number };

export function monthSummary(shifts: Shift[], jobs: Job[], breaks: DayBreaks, year: number, month: number, now = Date.now()) {
  const prefix = `${year}-${pad(month + 1)}-`;
  const days = new Set<string>();
  for (const s of shifts) { const k = shiftDay(s); if (k.startsWith(prefix)) days.add(k); }
  const perDay: Record<string, ReturnType<typeof dayDetail>> = {};
  const perJob: Record<string, MonthJob> = {};
  for (const j of jobs) perJob[j.id] = { job: j, netMs: 0, pay: 0, days: 0 };
  for (const d of days) {
    const det = dayDetail(shifts, jobs, breaks, d, now);
    perDay[d] = det;
    for (const r of det.rows) {
      const pj = perJob[r.job.id];
      pj.netMs += r.netMs; pj.pay += r.pay; pj.days += 1;
    }
  }
  const list = Object.values(perJob).filter(p => p.days > 0);
  return {
    perDay, perJob: list, days: days.size,
    netMs: list.reduce((a, p) => a + p.netMs, 0),
    pay: list.reduce((a, p) => a + p.pay, 0),
  };
}

// "HH:MM" on the given day (YYYY-MM-DD) -> Date, or null if invalid
export function parseOn(day: string, t: string): Date | null {
  const m = /^(\d{1,2})[:.](\d{2})$/.exec(t.trim());
  if (!m) return null;
  const h = +m[1], mi = +m[2];
  if (h > 23 || mi > 59) return null;
  const [y, mo, d] = day.split('-').map(Number);
  return new Date(y, mo - 1, d, h, mi);
}
