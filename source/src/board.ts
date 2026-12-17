import { Data, Job } from './store';
import { holidayCheck, monthSummary } from './pay';
import { Holiday, holidaysInMonth } from './shabbat';
import { money } from './time';
import { balanceFor, leftText } from './leave';

// The "This month" board: holidays and what they mean for pay, goal pace, and a few reminders.
export type BoardItem = { key: string; chip: string; tone: 'paid' | 'day' | 'goal' | 'note'; title: string; body: string; lines?: string[]; foot?: string; go?: number };

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const toDate = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const short = (k: string) => { const d = toDate(k); return `${WD[d.getDay()]} ${d.getDate()}`; };

function groups(list: Holiday[]) {
  const out: Holiday[][] = [];
  for (const h of list) {
    const g = out[out.length - 1];
    const prev = g?.[g.length - 1];
    if (g && prev.base === h.base && (toDate(h.date).getTime() - toDate(prev.date).getTime()) <= 86400000) g.push(h);
    else out.push([h]);
  }
  return out;
}

const PLAIN: Record<string, string> = {
  "Tish'a B'Av": 'A fast day, and a regular workday.',
  'Yom HaZikaron': 'A regular workday.',
  'Yom HaShoah': 'A regular workday.',
};

export function boardItems(d: Data, y: number, m: number, now: number, mask: { on: boolean; job: (j: Job) => string }): BoardItem[] {
  const items: BoardItem[] = [];
  const payJobs = d.jobs.filter(j => j.rate > 0);

  for (const g of groups(holidaysInMonth(y, m))) {
    const first = g[0].date, last = g[g.length - 1].date;
    const chip = first === last ? `${toDate(first).getDate()} ${MON[m]}` : `${toDate(first).getDate()}–${toDate(last).getDate()} ${MON[m]}`;
    const paid = g.filter(h => h.paid);
    const title = g.length === 1 ? g[0].name : g[0].base;
    if (!paid.length) {
      items.push({ key: first + title, chip, tone: 'day', title, body: PLAIN[g[0].base] ?? 'A regular workday.' });
      continue;
    }
    const lines: string[] = [];
    let anyPay = false;
    for (const h of paid) {
      const ok = payJobs.map(j => ({ j, c: holidayCheck(d, j, h.date) })).filter(x => x.c.ok);
      const label = g.length > 1 ? `${short(h.date)}, ${h.name}` : short(h.date);
      if (ok.length) {
        anyPay = true;
        lines.push(`${label}: paid at ${ok.map(x => mask.on ? mask.job(x.j) : `${x.j.name}, about ${money(x.c.amount)}`).join(' and ')}`);
      } else {
        const why = payJobs[0] ? holidayCheck(d, payJobs[0], h.date).reason.replace(/\.$/, '') : '';
        lines.push(`${label}: no holiday pay${why ? ` (${why.charAt(0).toLowerCase()}${why.slice(1)})` : ''}`);
      }
    }
    if (g.some(h => !h.paid)) lines.push('Days in between: regular workdays');
    items.push({
      key: first + title, chip, tone: anyPay ? 'paid' : 'day', title, body: '', lines,
      foot: anyPay ? 'Work the day before and after, or be off with your employer\'s OK, to get holiday pay.' : undefined,
    });
  }

  const nowD = new Date(now);
  const current = nowD.getFullYear() === y && nowD.getMonth() === m;
  const sum = monthSummary(d, y, m, now);
  const goal = d.settings.goal;
  if (current && goal > 0) {
    const main = d.jobs.find(j => j.id === d.settings.activeJobId) ?? d.jobs[0];
    const paidDays = new Set(holidaysInMonth(y, m).filter(h => h.paid).map(h => h.date));
    let left = 0;
    const end = new Date(y, m + 1, 0).getDate();
    for (let day = nowD.getDate() + 1; day <= end; day++) {
      const t = new Date(y, m, day);
      const k = `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (main.workDays.includes(t.getDay()) && !paidDays.has(k) && !d.off[`${k}|${main.id}`]) left++;
    }
    if (sum.pay >= goal) {
      items.push({ key: 'goal', chip: 'Goal', tone: 'goal', title: 'Goal reached', body: mask.on ? 'You passed your goal for this month. Nice work.' : `You passed ${money(goal)} this month. Time for a bigger goal?` });
    } else if (left > 0) {
      items.push({
        key: 'goal', chip: 'Goal', tone: 'goal', title: 'Goal pace',
        body: mask.on ? `${left} workdays left this month.` : `${money(goal - sum.pay)} to go: about ${money((goal - sum.pay) / left)} a day over the ${left} workdays left.`,
      });
    }
  }

  if (sum.travel > 0) {
    const n = sum.perJob.reduce((a, p) => a + (p.travel > 0 ? Math.round(p.travel / Math.max(0.01, p.job.travel)) : 0), 0);
    items.push({ key: 'travel', chip: 'Travel', tone: 'note', title: 'Travel pay', body: mask.on ? `Counted for ${n} workdays so far.` : `${money(sum.travel)} for ${n} workdays so far. It's taxed like pay.` });
  }

  if (current) {
    const ym = `${y}-${String(m + 1).padStart(2, '0')}`;
    const s = d.settings;
    for (const j of d.jobs) {
      if (!j.startDate || !j.payslip || s.pension > 0) continue;
      const six = toDate(j.startDate); six.setMonth(six.getMonth() + 6);
      if (six <= new Date(y, m + 1, 0)) {
        items.push({ key: 'pension' + j.id, chip: 'Pension', tone: 'note', title: 'Pension may start', body: `You've been at ${mask.job(j)} for 6 months. When pension shows on your payslip, set 6% in Settings.` });
        break;
      }
    }
    // Vacation and sick days left, for jobs on a payslip.
    const bal = d.jobs.filter(j => j.payslip && j.rate > 0).map(j => balanceFor(d, j, now)).filter(b => b.from !== 'none');
    if (bal.length) {
      const one = bal.length === 1;
      items.push({
        key: 'leave', chip: 'Days off', tone: 'note', title: 'Vacation and sick days left', body: '',
        lines: bal.map(b => `${one ? '' : `${mask.job(b.job)}: `}${leftText(b.vacation, b.sick)}`),
        foot: bal.every(b => b.from === 'payslip')
          ? `Counted from your ${MON[Number(bal[0].since.slice(5)) - 1]} payslip, plus what your hours earned since.`
          : 'An estimate from your hours. Copy the balance from your payslip into Settings to make it exact.',
      });
    }
    // Last month's payslip, once it has usually arrived.
    const prev = new Date(y, m - 1, 1);
    const prevKey = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
    const prevSum = monthSummary(d, prev.getFullYear(), prev.getMonth(), now);
    const unchecked = prevSum.perJob.filter(p => p.job.payslip && p.job.rate > 0 && !d.payslips[`${prevKey}|${p.job.id}`]);
    if (nowD.getDate() >= 9 && unchecked.length) {
      items.push({
        key: 'payslip', chip: 'Payslip', tone: 'note', title: `Check your ${MON[prev.getMonth()]} payslip`, go: -1,
        body: `Tap here, then type the gross and net from the payslip under the calendar. The app shows what doesn't match your hours.`,
      });
    }
    if (s.soldier && ym <= s.soldierTo) {
      const [ty, tm] = s.soldierTo.split('-').map(Number);
      const monthsLeft = (ty - y) * 12 + (tm - 1 - m);
      if (monthsLeft <= 2) items.push({ key: 'soldier', chip: 'Tax', tone: 'note', title: 'Credit points ending', body: `Your discharged-soldier credit points end after ${MON[tm - 1]} ${ty}.` });
    }
    if (holidaysInMonth(y, m).some(h => h.paid) && d.jobs.some(j => j.holidayPay && j.rate > 0 && !j.startDate)) {
      items.push({ key: 'start', chip: 'Setup', tone: 'note', title: 'Add your start date', body: 'Set when you started each job in Settings, so holiday pay begins after 3 months.' });
    }
    const last = s.lastBackup ? new Date(s.lastBackup).getTime() : 0;
    if (last ? now - last > 14 * 86400000 : d.shifts.length >= 10) {
      items.push({ key: 'backup', chip: 'Backup', tone: 'note', title: 'Back up your hours', body: last ? `The last backup was ${Math.floor((now - last) / 86400000)} days ago.` : 'Your hours are saved only on this phone.' });
    }
  }
  return items.slice(0, 8);
}
