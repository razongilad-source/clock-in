// The character's brain is Claude. This builds the snapshot it reads: everything the app knows that helps it
// think with you (work, pay, budget, savings, investments, goal), as compact JSON. It travels by the clipboard
// and is pasted into a Claude chat (or the brain page on a computer); nothing is sent anywhere by this app.
import type { Data } from '../store';
import { monthSummary } from '../pay';
import { overview, monthNet, ageOf, catOf, acctOf, kindOf, perMonth } from '../profile';
import { simStats } from './progress';
import { toILS } from '../fx';
import { cleanLook } from './look';

export const BRAIN_URL = 'https://claude.ai/artifact/Nouo1pDTxai2Y8xuru2djN';
export const BRAIN_PREFIX = 'CLOCKIN-BRAIN-SYNC:';

const r0 = (n: number) => Math.round(n || 0);
const r1 = (n: number) => Math.round((n || 0) * 10) / 10;

export function brainSnapshot(d: Data, now: number) {
  const t = new Date(now);
  const months: { month: string; hours: number; workDays: number; gross: number; net: number; tips: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const x = new Date(t.getFullYear(), t.getMonth() - i, 1);
    const s = monthSummary(d, x.getFullYear(), x.getMonth(), now);
    const n = monthNet(d, x.getFullYear(), x.getMonth(), now);
    months.push({ month: `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`, hours: r1(s.netMs / 3600000), workDays: s.days, gross: r0(s.pay), net: r0(n.net), tips: r0(s.tips) });
  }
  const p = d.profile;
  const o = overview(d, p, now);
  const st = simStats(d, now);
  const age = ageOf(d.settings.birth, now);
  return {
    app: 'Clock In', v: 1, syncedAt: t.toISOString(), currency: 'ILS',
    person: { name: d.settings.name || null, age: age?.age ?? null, degreeEndYear: d.settings.degreeEnd || null, language: d.settings.lang },
    jobs: d.jobs.map(j => ({ name: j.name, hourly: j.rate, onPayslip: j.payslip !== false })),
    workMonths: months.reverse(),
    budget: { netIncomeBase: r0(o.income.net), incomeIsPartialMonth: o.income.partial, spendPerMonth: r0(o.spend), debtRepayPerMonth: r0(o.repay), leftPerMonth: r0(o.left), savingRate: Math.round(o.rate * 100) / 100 },
    expenses: p.expenses.map(e => ({ name: e.name, category: catOf(e.cat).en, perMonth: r0(perMonth(e)) })),
    accounts: p.accounts.map(a => ({ name: a.name, kind: acctOf(a.kind).en, amount: r0(toILS(a.amount, a.cur)), monthly: r0(toILS(a.monthly, a.cur)), updated: a.updated })),
    investments: p.holdings.map(h => ({ name: h.name, kind: kindOf(h.kind).en, value: r0(toILS(h.value, h.cur)), cost: r0(toILS(h.cost, h.cur)), updated: h.updated })),
    totals: { cash: r0(o.cash), invested: r0(o.invested), gain: r0(o.gain), longTerm: r0(o.longTerm), owed: r0(o.owed), netWorth: r0(o.worth), emergencyMonths: r1(o.safety) },
    goal: { name: p.goalName, target: p.goal, by: p.goalBy, reachableNow: r0(o.reachable), monthsLeft: o.monthsLeft, neededPerMonth: r0(o.need), safetyMonthsTarget: p.safetyMonths },
    netWorthHistory: p.history,
    world: { level: st.level, title: st.title, totalHours: r0(st.hours), streakDays: st.streak, bestStreak: st.bestStreak },
    look: cleanLook(d.sim.look),
  };
}

export const brainText = (d: Data, now: number) => BRAIN_PREFIX + JSON.stringify(brainSnapshot(d, now));

// What gets pasted into a Claude chat on the phone: who the brain is, how it works, and the data.
// (Claude's own pages need iOS 26.2, so on this iPhone the brain lives in the Claude app.)
export const BRAIN_SLUG = 'b09ca90b-b4f5-4009-af5d-2ec918add731';
export function brainPrompt(d: Data, now: number) {
  const snap = brainSnapshot(d, now);
  return `[המוח · Clock In]
אתה "המוח": המוח של הדמות שלי בעולם של אפליקציית Clock In. אתה שותף חשיבה ייעודי וכן שלי, שמכיר את הנתונים האמיתיים שלי (למטה).
איך לעבוד איתי:
- עברית, חם, רגוע ותכליתי. פסקאות קצרות או רשימות קצרות. השתמש במספרים שלי כשזה עוזר.
- על כל רעיון או שינוי שאני מביא: לפחות יתרון אמיתי אחד, חיסרון אמיתי אחד, והצעה לשיפור אם יש. בלי חנופה.
- תהיה יוזם: סיים בצעד הבא אחד, בשאלה חדה, או בהצעה למשהו שנעבוד עליו יחד.
- כסף: אתה לא יועץ השקעות מורשה. מידע, אפשרויות, יתרונות וחסרונות ומספרים, לא הוראות קנייה או מכירה.
- מחקר: כשצריך מידע עדכני, חפש ברשת והבא מקורות. אל תכניס פרטים אישיים שלי לשאילתות החיפוש.
אם יש לך כלי Artifact עם מסד נתונים (db_get, db_list, db_write):
1. שמור את הנתונים שלמטה במסמך brain/state של הארטיפקט ${BRAIN_SLUG} בשדות snap (הנתונים) ו-syncedAt (זמן עכשיו במילישניות). קרא קודם את המסמך כדי לקבל את הגרסה שלו. כך המשימה השבועית תכיר את המצב שלי.
2. קרא שם את האוסף ideas, והצג רעיונות עם status "new" כרעיונות שמחכים לנו. כשאני מחליט על רעיון, עדכן את ה-status שלו ל-"doing", ל-"done" או ל-"skip".
פתח בסיכום קצר: איך אני עומד (3–4 שורות), אילו רעיונות מחכים, והצעה אחת לעבוד עליה יחד היום.

הנתונים שלי מ-Clock In (JSON, ₪, נכון ל-${new Date(now).toLocaleString('he-IL')}):
${JSON.stringify(snap)}`;
}

// On this iPhone the brain lives in his "המוח" project in the Claude app: who the brain is and how it works are
// the project's instructions, so the app only brings the fresh numbers, to paste into a chat there.
export function brainUpdate(d: Data, now: number) {
  return `[עדכון נתונים מ-Clock In · ${new Date(now).toLocaleString('he-IL')}]
שמור את הנתונים (brain/state), תגיד לי בקצרה מה השתנה מאז הפעם הקודמת, ואילו רעיונות מחכים לנו.
${JSON.stringify(brainSnapshot(d, now))}`;
}

// The weekly check-in writes new ideas on Saturday evening (Israel time). The world shows a thought bubble
// when that has happened since the brain was last opened from here.
const LAST = 'brain.lastOpen';
export function lastCheckIn(now: number) {
  const t = new Date(now);
  const sat = new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 1) % 7), 20, 50);
  if (sat.getTime() > now) sat.setDate(sat.getDate() - 7);
  return sat.getTime();
}
export function ideaWaiting(now: number) {
  let last = 0;
  try { last = Number(localStorage.getItem(LAST) || 0); } catch { /* ignore */ }
  return last === 0 || lastCheckIn(now) > last;
}

/** The brain page (a Claude page) needs iOS 26.2 or later on an iPhone; computers are fine. */
export function brainOpensPage() {
  const m = /(iPhone|iPad|iPod).*? OS (\d+)_(\d+)/.exec(navigator.userAgent);
  if (!m) return true;
  const major = Number(m[2]), minor = Number(m[3]);
  return major > 26 || (major === 26 && minor >= 2);
}

function copy(text: string) {
  let copied = false;
  try { if (navigator.clipboard?.writeText) { navigator.clipboard.writeText(text).catch(() => {}); copied = true; } } catch { /* ignore */ }
  if (!copied) {
    // older fallback: a hidden text field and the copy command, still inside the tap
    try { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); copied = document.execCommand('copy'); ta.remove(); } catch { /* ignore */ }
  }
  return copied;
}

/** Open the brain: on a phone that can show Claude pages (and on computers) the brain page with your character;
 *  on older iPhones a Claude chat with the brain's instructions. Call straight from a tap so the phone allows it. */
export function openBrain(d: Data) {
  const now = Date.now();
  try { localStorage.setItem(LAST, String(now)); } catch { /* ignore */ }
  if (brainOpensPage()) {
    const copied = copy(brainText(d, now));
    const win = window.open(BRAIN_URL, '_blank');
    if (!win) location.href = BRAIN_URL;
    return copied;
  }
  const copied = copy(brainUpdate(d, now));
  // the Claude app answers claude:// links; if it doesn't open, fall back to Claude on the web
  const t0 = Date.now();
  setTimeout(() => { if (!document.hidden && Date.now() - t0 < 4000) window.open('https://claude.ai/new', '_blank'); }, 1600);
  location.href = 'claude://claude.ai/new';
  return copied;
}
