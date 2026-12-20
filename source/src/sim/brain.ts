// The character's brain lives on a Claude page. This builds the snapshot the brain reads: everything the app
// knows that helps it think with you (work, pay, budget, savings, investments, goal), as compact JSON.
// It travels by the clipboard and is pasted into the brain page; nothing is sent anywhere by this app.
import type { Data } from '../store';
import { monthSummary } from '../pay';
import { overview, monthNet, ageOf, catOf, acctOf, kindOf, perMonth } from '../profile';
import { simStats } from './progress';
import { toILS } from '../fx';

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
    person: { name: d.settings.name || null, age: age?.age ?? null, birth: d.settings.birth || null, degreeEndYear: d.settings.degreeEnd || null, language: d.settings.lang },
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
  };
}

export const brainText = (d: Data, now: number) => BRAIN_PREFIX + JSON.stringify(brainSnapshot(d, now));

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

/** Copy the snapshot and open the brain. Call straight from a tap so the phone allows both. */
export function openBrain(d: Data) {
  const now = Date.now();
  const text = brainText(d, now);
  let copied = false;
  try { if (navigator.clipboard?.writeText) { navigator.clipboard.writeText(text).catch(() => {}); copied = true; } } catch { /* ignore */ }
  if (!copied) {
    // older fallback: a hidden text field and the copy command, still inside the tap
    try { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); copied = document.execCommand('copy'); ta.remove(); } catch { /* ignore */ }
  }
  try { localStorage.setItem(LAST, String(now)); } catch { /* ignore */ }
  const win = window.open(BRAIN_URL, '_blank');
  if (!win) location.href = BRAIN_URL;
  return copied;
}
