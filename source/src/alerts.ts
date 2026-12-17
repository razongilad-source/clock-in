import { Data } from './store';
import { dayDetail, monthSummary } from './pay';
import { hhmm, money, pad, shiftDay } from './time';
import { LINES } from './lines';

// What the notification server should send while a shift is open, and when.
// Pay only grows while you work, so the minute you pass each thousand (or your goal) can be found ahead of time.
export type Alert = { id: string; at: number; title: string; body: string; tag: string };

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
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
  const jobName = hide ? `Work ${Math.max(0, d.jobs.findIndex(j => j.id === open.jobId)) + 1}` : job?.name ?? 'work';

  const forgotAt = start + FORGOT_AFTER;
  if (forgotAt > now) {
    out.push({
      id: 'forgot', at: forgotAt, tag: 'forgot', title: `Still at ${jobName}?`,
      body: `You clocked in at ${hhmm(start)}, 12 hours ago. Open Clock In to set the time you left.`,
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
        id: 'goal', at: goalAt, tag: 'goal', title: 'Monthly goal reached! 🏆',
        body: hide ? `You just reached your goal for ${MONTHS[m]}. Amazing.` : `You just passed your ${money(goal)} goal for ${MONTHS[m]}. Amazing.`,
      });
    }
    for (let k = Math.max(Math.floor(payNow / 1000), rec?.k ?? 0) + 1; k * 1000 <= payEnd && out.length < 12; k++) {
      const at = firstAt(k * 1000);
      if (goalAt !== null && Math.abs(at - goalAt) < 60000) continue; // the goal message covers it
      out.push(hide
        ? { id: `k${k}`, at, tag: `k${k}`, title: 'New milestone this month 🎉', body: 'Open Clock In to see it.' }
        : { id: `k${k}`, at, tag: `k${k}`, title: `₪${k},000 this month 🎉`, body: LINES[k - 1] ?? 'Another thousand earned.' });
    }
  }
  return out.filter(a => a.at > now).sort((a, b) => a.at - b.at);
}
