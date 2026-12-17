import { Data, Job } from './store';
import { holidayCheck, monthSummary } from './pay';
import { Holiday, holName, holidaysInMonth } from './shabbat';
import { dayShort, isHe, monthShort, tx } from './i18n';
import { money } from './time';
import { balanceFor, leftText } from './leave';

// The "This month" board: holidays and what they mean for pay, goal pace, and a few reminders.
export type BoardItem = { key: string; chip: string; tone: 'paid' | 'day' | 'goal' | 'note'; title: string; body: string; lines?: string[]; foot?: string; go?: number };

const toDate = (k: string) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const short = (k: string) => { const d = toDate(k); return `${dayShort(d.getDay())} ${d.getDate()}`; };
const BASE_HE: Record<string, string> = {
  'Rosh Hashana': 'ראש השנה', 'Yom Kippur': 'יום כיפור', Sukkot: 'סוכות', 'Shmini Atzeret': 'שמיני עצרת', Pesach: 'פסח', Shavuot: 'שבועות',
  Chanukah: 'חנוכה', Purim: 'פורים', 'Tu BiShvat': 'ט״ו בשבט', 'Lag BaOmer': 'ל״ג בעומר', "Tish'a B'Av": 'תשעה באב', 'Yom HaShoah': 'יום השואה',
  'Yom HaZikaron': 'יום הזיכרון', "Yom HaAtzma'ut": 'יום העצמאות', 'Yom Yerushalayim': 'יום ירושלים',
};
const baseName = (b: string) => (isHe() ? BASE_HE[b] ?? b : b);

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

const plain = (base: string) => (base === "Tish'a B'Av" ? tx('A fast day, and a regular workday.', 'יום צום, ויום עבודה רגיל.') : tx('A regular workday.', 'יום עבודה רגיל.'));

export function boardItems(d: Data, y: number, m: number, now: number, mask: { on: boolean; job: (j: Job) => string }): BoardItem[] {
  const items: BoardItem[] = [];
  const payJobs = d.jobs.filter(j => j.rate > 0);

  for (const g of groups(holidaysInMonth(y, m))) {
    const first = g[0].date, last = g[g.length - 1].date;
    const chip = first === last ? `${toDate(first).getDate()} ${monthShort(m)}` : `${toDate(first).getDate()}–${toDate(last).getDate()} ${monthShort(m)}`;
    const paid = g.filter(h => h.paid);
    const title = g.length === 1 ? holName(g[0]) : baseName(g[0].base);
    if (!paid.length) {
      items.push({ key: first + title, chip, tone: 'day', title, body: plain(g[0].base) });
      continue;
    }
    const lines: string[] = [];
    let anyPay = false;
    for (const h of paid) {
      const ok = payJobs.map(j => ({ j, c: holidayCheck(d, j, h.date) })).filter(x => x.c.ok);
      const label = g.length > 1 ? `${short(h.date)}, ${holName(h)}` : short(h.date);
      if (ok.length) {
        anyPay = true;
        lines.push(`${label}: ${tx('paid at', 'משולם ב')}${isHe() ? '' : ' '}${ok.map(x => mask.on ? mask.job(x.j) : `${x.j.name}, ${tx('about', 'בערך')} ${money(x.c.amount)}`).join(tx(' and ', ' וב'))}`);
      } else {
        const why = payJobs[0] ? holidayCheck(d, payJobs[0], h.date).reason.replace(/\.$/, '') : '';
        lines.push(`${label}: ${tx('no holiday pay', 'אין דמי חגים')}${why ? ` (${isHe() ? why : why.charAt(0).toLowerCase() + why.slice(1)})` : ''}`);
      }
    }
    if (g.some(h => !h.paid)) lines.push(tx('Days in between: regular workdays', 'הימים שביניהם: ימי עבודה רגילים'));
    items.push({
      key: first + title, chip, tone: anyPay ? 'paid' : 'day', title, body: '', lines,
      foot: anyPay ? tx('Work the day before and after, or be off with your employer\'s OK, to get holiday pay.', 'כדי לקבל דמי חגים, צריך לעבוד ביום שלפני החג וביום שאחריו, או להיעדר בהסכמת המעסיק.') : undefined,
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
      items.push({
        key: 'goal', chip: tx('Goal', 'יעד'), tone: 'goal', title: tx('Goal reached', 'הגעת ליעד'),
        body: mask.on ? tx('You passed your goal for this month. Nice work.', 'עברת את היעד של החודש. כל הכבוד.') : tx(`You passed ${money(goal)} this month. Time for a bigger goal?`, `עברת ${money(goal)} החודש. אולי הגיע הזמן ליעד גדול יותר?`),
      });
    } else if (left > 0) {
      items.push({
        key: 'goal', chip: tx('Goal', 'יעד'), tone: 'goal', title: tx('Goal pace', 'קצב ליעד'),
        body: mask.on ? tx(`${left} workdays left this month.`, `נשארו ${left} ימי עבודה החודש.`)
          : tx(`${money(goal - sum.pay)} to go: about ${money((goal - sum.pay) / left)} a day over the ${left} workdays left.`, `נשארו ${money(goal - sum.pay)}: בערך ${money((goal - sum.pay) / left)} ליום ב-${left} ימי העבודה שנשארו.`),
      });
    }
  }

  if (sum.travel > 0) {
    const n = sum.perJob.reduce((a, p) => a + (p.travel > 0 ? Math.round(p.travel / Math.max(0.01, p.job.travel)) : 0), 0);
    items.push({
      key: 'travel', chip: tx('Travel', 'נסיעות'), tone: 'note', title: tx('Travel pay', 'דמי נסיעות'),
      body: mask.on ? tx(`Counted for ${n} workdays so far.`, `נספרו עד עכשיו ${n} ימי עבודה.`) : tx(`${money(sum.travel)} for ${n} workdays so far. It's taxed like pay.`, `${money(sum.travel)} על ${n} ימי עבודה עד עכשיו. יורד מהם מס כמו משכר.`),
    });
  }

  if (current) {
    const ym = `${y}-${String(m + 1).padStart(2, '0')}`;
    const s = d.settings;
    for (const j of d.jobs) {
      if (!j.startDate || !j.payslip || s.pension > 0) continue;
      const six = toDate(j.startDate); six.setMonth(six.getMonth() + 6);
      if (six <= new Date(y, m + 1, 0)) {
        items.push({
          key: 'pension' + j.id, chip: tx('Pension', 'פנסיה'), tone: 'note', title: tx('Pension may start', 'ייתכן שהפנסיה מתחילה'),
          body: tx(`You've been at ${mask.job(j)} for 6 months. When pension shows on your payslip, set 6% in Settings.`, `עברו 6 חודשים ב${mask.job(j)}. כשהפנסיה תופיע בתלוש, תגדיר 6% בהגדרות.`),
        });
        break;
      }
    }
    // Vacation and sick days left, for jobs on a payslip.
    const bal = d.jobs.filter(j => j.payslip && j.rate > 0).map(j => balanceFor(d, j, now)).filter(b => b.from !== 'none');
    if (bal.length) {
      const one = bal.length === 1;
      items.push({
        key: 'leave', chip: tx('Days off', 'ימי היעדרות'), tone: 'note', title: tx('Vacation and sick days left', 'ימי חופשה ומחלה שנשארו'), body: '',
        lines: bal.map(b => `${one ? '' : `${mask.job(b.job)}: `}${leftText(b.vacation, b.sick)}`),
        foot: bal.every(b => b.from === 'payslip')
          ? tx(`Counted from your ${monthShort(Number(bal[0].since.slice(5)) - 1)} payslip, plus what your hours earned since.`, `לפי התלוש של ${monthShort(Number(bal[0].since.slice(5)) - 1)}, ועוד מה שהשעות שלך צברו מאז.`)
          : tx('An estimate from your hours. Copy the balance from your payslip into Settings to make it exact.', 'הערכה לפי השעות שלך. כדי שיהיה מדויק, העתק את היתרה מהתלוש להגדרות.'),
      });
    }
    // Last month's payslip, once it has usually arrived.
    const prev = new Date(y, m - 1, 1);
    const prevKey = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;
    const prevSum = monthSummary(d, prev.getFullYear(), prev.getMonth(), now);
    const unchecked = prevSum.perJob.filter(p => p.job.payslip && p.job.rate > 0 && !d.payslips[`${prevKey}|${p.job.id}`]);
    if (nowD.getDate() >= 9 && unchecked.length) {
      items.push({
        key: 'payslip', chip: tx('Payslip', 'תלוש'), tone: 'note', title: tx(`Check your ${monthShort(prev.getMonth())} payslip`, `בדוק את התלוש של ${monthShort(prev.getMonth())}`), go: -1,
        body: tx('Tap here, then type the gross and net from the payslip under the calendar. The app shows what doesn\'t match your hours.', 'לחץ כאן, ואז הקלד מתחת ללוח השנה את הברוטו והנטו מהתלוש. האפליקציה תראה מה לא מתאים לשעות שלך.'),
      });
    }
    if (s.soldier && ym <= s.soldierTo) {
      const [ty, tm] = s.soldierTo.split('-').map(Number);
      const monthsLeft = (ty - y) * 12 + (tm - 1 - m);
      if (monthsLeft <= 2) items.push({
        key: 'soldier', chip: tx('Tax', 'מס'), tone: 'note', title: tx('Credit points ending', 'נקודות הזיכוי מסתיימות'),
        body: tx(`Your discharged-soldier credit points end after ${monthShort(tm - 1)} ${ty}.`, `נקודות הזיכוי של חייל משוחרר נגמרות אחרי ${monthShort(tm - 1)} ${ty}.`),
      });
    }
    if (holidaysInMonth(y, m).some(h => h.paid) && d.jobs.some(j => j.holidayPay && j.rate > 0 && !j.startDate)) {
      items.push({
        key: 'start', chip: tx('Setup', 'הגדרה'), tone: 'note', title: tx('Add your start date', 'הוסף תאריך התחלה'),
        body: tx('Set when you started each job in Settings, so holiday pay begins after 3 months.', 'הגדר מתי התחלת בכל עבודה, כדי שדמי החגים יתחילו אחרי 3 חודשים.'),
      });
    }
    const last = s.lastBackup ? new Date(s.lastBackup).getTime() : 0;
    if (last ? now - last > 14 * 86400000 : d.shifts.length >= 10) {
      items.push({
        key: 'backup', chip: tx('Backup', 'גיבוי'), tone: 'note', title: tx('Back up your hours', 'גבה את השעות'),
        body: last ? tx(`The last backup was ${Math.floor((now - last) / 86400000)} days ago.`, `הגיבוי האחרון היה לפני ${Math.floor((now - last) / 86400000)} ימים.`) : tx('Your hours are saved only on this phone.', 'השעות שמורות רק בטלפון הזה.'),
      });
    }
  }
  return items.slice(0, 8);
}
