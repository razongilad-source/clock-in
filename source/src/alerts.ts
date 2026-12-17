import { Data } from './store';
import { dayDetail, monthSummary } from './pay';
import { hhmm, money, pad, shiftDay } from './time';
import { lineFor } from './lines';
import { monthName, tx } from './i18n';

// What the notification server should send while a shift is open, and when.
// Pay only grows while you work, so the minute you pass each thousand (or your goal) can be found ahead of time.
export type Alert = { id: string; at: number; title: string; body: string; tag: string };

const H = 3600000;
export const FORGOT_AFTER = 12 * H;
const LOOK_AHEAD = 16 * H; // stop predicting 16 hours after clocking in

export function upcomingAlerts(d: Data, now: number): Alert[] {
  const open = d.shifts.find(s => !s.end);
  if (!open) return [];
  const job = d.jobs.find(j => j.id === open.jobId);
  const start = new Date(open.start).getTime();
  const out: Alert[] = [];
  const hide = d.settings.privacy; // lock screen text without amounts or job names
  const jobName = hide ? `${tx('Work', 'עבודה')} ${Math.max(0, d.jobs.findIndex(j => j.id === open.jobId)) + 1}` : job?.name ?? tx('work', 'העבודה');

  const forgotAt = start + FORGOT_AFTER;
  if (forgotAt > now) {
    out.push({
      id: 'forgot', at: forgotAt, tag: 'forgot', title: tx(`Still at ${jobName}?`, `עדיין ב${jobName}?`),
      body: tx(`You clocked in at ${hhmm(start)}, 12 hours ago. Open Clock In to set the time you left.`, `נכנסת ב-${hhmm(start)}, לפני 12 שעות. פתח את Clock In כדי לרשום מתי יצאת.`),
    });
  }

  const sd = new Date(start), nd = new Date(now);
  const horizon = start + LOOK_AHEAD;
  if (job && job.rate > 0 && horizon > now && sd.getFullYear() === nd.getFullYear() && sd.getMonth() === nd.getMonth()) {
    const y = sd.getFullYear(), m = sd.getMonth();
    const day = shiftDay(open);
    const others = { ...d, shifts: d.shifts.filter(s => s.id !== open.id) };
    const base = monthSummary(others, y, m, now).pay - dayDetail(others, day, now).pay;
    const payAt = (t: number) =>
      base + dayDetail({ ...d, shifts: [...others.shifts, { ...open, end: new Date(t).toISOString() }] }, day, t).pay;
    // First second at which pay reaches the target.
    const firstAt = (target: number) => {
      let lo = now, hi = horizon;
      while (hi - lo > 1000) { const mid = Math.floor((lo + hi) / 2); if (payAt(mid) >= target) hi = mid; else lo = mid; }
      return hi;
    };
    const payNow = payAt(now), payEnd = payAt(horizon);
    const rec = d.milestones[`${y}-${pad(m + 1)}`];
    const goal = d.settings.goal;
    const goalDone = !!rec && rec.goal === goal && rec.goalDone;
    let goalAt: number | null = null;
    if (goal > 0 && !goalDone && payNow < goal && payEnd >= goal) {
      goalAt = firstAt(goal);
      out.push({
        id: 'goal', at: goalAt, tag: 'goal', title: tx('Monthly goal reached! 🏆', 'הגעת ליעד החודשי! 🏆'),
        body: hide ? tx(`You just reached your goal for ${monthName(m)}. Amazing.`, `הרגע הגעת ליעד של ${monthName(m)}. מדהים.`)
          : tx(`You just passed your ${money(goal)} goal for ${monthName(m)}. Amazing.`, `הרגע עברת את היעד של ${money(goal)} ל${monthName(m)}. מדהים.`),
      });
    }
    for (let k = Math.max(Math.floor(payNow / 1000), rec?.k ?? 0) + 1; k * 1000 <= payEnd && out.length < 12; k++) {
      const at = firstAt(k * 1000);
      if (goalAt !== null && Math.abs(at - goalAt) < 60000) continue; // the goal message covers it
      out.push(hide
        ? { id: `k${k}`, at, tag: `k${k}`, title: tx('New milestone this month 🎉', 'אבן דרך חדשה החודש 🎉'), body: tx('Open Clock In to see it.', 'פתח את Clock In כדי לראות.') }
        : { id: `k${k}`, at, tag: `k${k}`, title: tx(`₪${k},000 this month 🎉`, `₪${k},000 החודש 🎉`), body: lineFor(k) });
    }
  }
  return out.filter(a => a.at > now).sort((a, b) => a.at - b.at);
}

export type Target = { goal: boolean; amount: number; at: number | null; left: number };

// The next thousand or the goal, whichever comes first, for the running shift: when it arrives if he stays,
// or how much is left when this shift won't get there. Nothing once he clocks out.
export function nextTarget(d: Data, now: number): Target | null {
  const open = d.shifts.find(s => !s.end);
  const job = open && d.jobs.find(j => j.id === open.jobId);
  if (!open || !job || job.rate <= 0) return null;
  const end = new Date(open.start).getTime() + FORGOT_AFTER;
  if (now >= end) return null; // most likely a forgotten clock-out
  const t = new Date(now);
  const pay = monthSummary(d, t.getFullYear(), t.getMonth(), now).pay;
  const thousand = (Math.floor(pay / 1000) + 1) * 1000;
  const goal = d.settings.goal > pay && d.settings.goal <= thousand;
  const amount = goal ? d.settings.goal : thousand;
  const hit = upcomingAlerts(d, now).find(a => a.id === (goal ? 'goal' : `k${amount / 1000}`) && a.at <= end);
  return { goal, amount, at: hit?.at ?? null, left: amount - pay };
}
