import { Job } from './store';
import { Ctx } from './pay';
import { shiftDay } from './time';
import { isHe } from './i18n';

// Vacation and sick days left at a job, worked out from the hours in the app.
// Vacation (Annual Leave Law): the yearly days, earned in full with 200 workdays a year,
// so a month earns its share in full at about 16.7 workdays and less below that.
// Sick days (Sick Pay Law): 1.5 a month at a full month, about 21.66 workdays in a 5-day week,
// less in a part month, up to 90. Paid vacation and sick days count as days worked.
// With a payslip balance, the count starts from that payslip's month instead of the start date.

const VAC_FULL = 200 / 12;
const SICK_FULL = 21.66;
const SICK_MAX = 90;

export type Balance = {
  job: Job; vacation: number; sick: number;
  vacUsed: number; sickUsed: number;
  from: 'payslip' | 'start' | 'shifts' | 'none'; since: string; // YYYY-MM the count starts after or from
};

const ym = (day: string) => day.slice(0, 7);
const nextYm = (v: string) => { const [y, m] = v.split('-').map(Number); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; };

export function balanceFor(c: Ctx, job: Job, now = Date.now()): Balance {
  const d = new Date(now);
  const thisMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  const shiftDays = new Map<string, Set<string>>(); // month -> days worked
  let first = '';
  for (const s of c.shifts) {
    if (s.jobId !== job.id) continue;
    const day = shiftDay(s);
    if (!first || day < first) first = day;
    const k = ym(day);
    if (!shiftDays.has(k)) shiftDays.set(k, new Set());
    shiftDays.get(k)!.add(day);
  }
  const offDays: { day: string; kind: string }[] = [];
  for (const [k, kind] of Object.entries(c.off ?? {})) {
    const [day, id] = k.split('|');
    if (id !== job.id) continue;
    if (shiftDays.get(ym(day))?.has(day)) continue; // worked that day after all
    offDays.push({ day, kind });
  }

  let from: Balance['from'] = 'none';
  let startMonth = '';
  let vacation = 0, sick = 0;
  if (job.balanceFrom) {
    from = 'payslip'; startMonth = nextYm(job.balanceFrom);
    vacation = job.vacLeft; sick = job.sickLeft;
  } else if (job.startDate) {
    from = 'start'; startMonth = ym(job.startDate);
  } else if (first) {
    from = 'shifts'; startMonth = ym(first);
  }

  if (from !== 'none') {
    for (let k = startMonth; k <= thisMonth; k = nextYm(k)) {
      const worked = (shiftDays.get(k)?.size ?? 0) + offDays.filter(o => ym(o.day) === k).length;
      vacation += (job.vacationYear / 12) * Math.min(1, worked / VAC_FULL);
      sick = Math.min(SICK_MAX, sick + 1.5 * Math.min(1, worked / SICK_FULL));
    }
  }
  // Days off marked after the payslip, planned ones included.
  const counted = offDays.filter(o => from !== 'payslip' || ym(o.day) > job.balanceFrom);
  const vacUsed = counted.filter(o => o.kind === 'vacation').length;
  const sickUsed = counted.filter(o => o.kind === 'sick').length;
  return {
    job, vacUsed, sickUsed, from, since: from === 'payslip' ? job.balanceFrom : startMonth,
    vacation: vacation - vacUsed, sick: sick - sickUsed,
  };
}

const one = (n: number) => { const v = Math.round(n * 10) / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); };
export const days = (n: number) => (isHe() ? (one(n) === '1' ? 'יום אחד' : `${one(n)} ימים`) : `${one(n)} ${one(n) === '1' ? 'day' : 'days'}`);
// "5.2 vacation days and 7.3 sick days"
export const leftText = (vac: number, sick: number) => (isHe()
  ? `${one(vac)} ימי חופשה ו-${one(sick)} ימי מחלה`
  : `${one(vac)} vacation ${one(vac) === '1' ? 'day' : 'days'} and ${one(sick)} sick ${one(sick) === '1' ? 'day' : 'days'}`);
