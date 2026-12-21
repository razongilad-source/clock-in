import type { AcctKind, Cat, Data, Expense, HoldKind, Profile } from './store';
export type { Account, AcctKind, Cat, Expense, Freq, HoldKind, Holding, Profile } from './store';
import { monthSummary } from './pay';
import { netEstimate } from './tax';
import { toILS } from './fx';

// The Me page: fixed expenses, money held, investments and a savings goal.
// Everything is typed in by hand and stays on this phone; income comes from the logged shifts.
export const CATS: { key: Cat; icon: string; color: string; en: string; he: string }[] = [
  { key: 'home', icon: '🏠', color: '#4DA3FF', en: 'Home and bills', he: 'דירה וחשבונות' },
  { key: 'food', icon: '🛒', color: '#19D3A2', en: 'Food', he: 'אוכל' },
  { key: 'transport', icon: '🚌', color: '#FF9A1F', en: 'Getting around', he: 'תחבורה' },
  { key: 'phone', icon: '📱', color: '#9B8CFF', en: 'Phone and internet', he: 'טלפון ואינטרנט' },
  { key: 'subs', icon: '🎧', color: '#FF7AC6', en: 'Subscriptions', he: 'מנויים' },
  { key: 'fun', icon: '🎉', color: '#FFC933', en: 'Going out', he: 'בילויים' },
  { key: 'health', icon: '💊', color: '#8BE0C9', en: 'Health', he: 'בריאות' },
  { key: 'study', icon: '🎓', color: '#6FB8FF', en: 'Studies', he: 'לימודים' },
  { key: 'insurance', icon: '🛡️', color: '#C9B8FF', en: 'Insurance', he: 'ביטוחים' },
  { key: 'other', icon: '📦', color: '#FF5C5C', en: 'Other', he: 'אחר' },
];
export const catOf = (k: Cat) => CATS.find(c => c.key === k) ?? CATS[CATS.length - 1];

export const KINDS: { key: HoldKind; color: string; en: string; he: string }[] = [
  { key: 'stock', color: '#4DA3FF', en: 'Stocks', he: 'מניות' },
  { key: 'etf', color: '#19D3A2', en: 'Funds and ETFs', he: 'קרנות ותעודות סל' },
  { key: 'crypto', color: '#FF9A1F', en: 'Crypto', he: 'קריפטו' },
  { key: 'bond', color: '#9B8CFF', en: 'Bonds', he: 'אג"ח' },
  { key: 'other', color: '#FF7AC6', en: 'Other', he: 'אחר' },
];
export const kindOf = (k: HoldKind) => KINDS.find(c => c.key === k) ?? KINDS[KINDS.length - 1];

export const ACCTS: { key: AcctKind; icon: string; en: string; he: string }[] = [
  { key: 'cash', icon: '🏦', en: 'Bank account', he: 'חשבון בנק' },
  { key: 'savings', icon: '🐷', en: 'Savings', he: 'חיסכון' },
  { key: 'pension', icon: '🧓', en: 'Pension', he: 'פנסיה' },
  { key: 'study', icon: '📚', en: 'Study fund', he: 'קרן השתלמות' },
  { key: 'debt', icon: '🧾', en: 'Loan or debt', he: 'הלוואה או חוב' },
];
export const acctOf = (k: AcctKind) => ACCTS.find(c => c.key === k) ?? ACCTS[0];

const ym = (y: number, m: number) => `${y}-${String(m + 1).padStart(2, '0')}`;
export const perMonth = (e: Expense) => { const v = toILS(e.amount, e.cur); return e.freq === 'year' ? v / 12 : v; };

// After-tax pay for one month, the same way the Month tab counts it.
export function monthNet(d: Data, y: number, m: number, now: number) {
  const sum = monthSummary(d, y, m, now);
  const payslip = sum.perJob.filter(p => p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  const cash = sum.perJob.filter(p => !p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  return { pay: sum.pay, net: netEstimate(payslip, cash + sum.tips + sum.deals, d.settings, y, m).net };
}

// Income for the budget: the average of the last three finished months that had pay.
// With none of those yet, this month so far stands in and is marked as partial.
export function incomeBase(d: Data, now: number) {
  const t = new Date(now);
  const months: { y: number; m: number; net: number }[] = [];
  for (let i = 1; i <= 6 && months.length < 3; i++) {
    const x = new Date(t.getFullYear(), t.getMonth() - i, 1);
    const r = monthNet(d, x.getFullYear(), x.getMonth(), now);
    if (r.pay > 0) months.push({ y: x.getFullYear(), m: x.getMonth(), net: r.net });
  }
  if (months.length) return { net: months.reduce((a, x) => a + x.net, 0) / months.length, months, partial: false };
  const cur = monthNet(d, t.getFullYear(), t.getMonth(), now);
  return { net: cur.net, months: cur.pay > 0 ? [{ y: t.getFullYear(), m: t.getMonth(), net: cur.net }] : [], partial: cur.pay > 0 };
}

export function overview(d: Data, p: Profile, now: number) {
  const byCat = CATS.map(c => ({ ...c, total: p.expenses.filter(e => e.cat === c.key).reduce((a, e) => a + perMonth(e), 0) }))
    .filter(c => c.total > 0).sort((a, b) => b.total - a.total);
  const spend = byCat.reduce((a, c) => a + c.total, 0);
  const sum = (k: AcctKind) => p.accounts.filter(a => a.kind === k).reduce((s, a) => s + toILS(a.amount, a.cur), 0);
  const debts = p.accounts.filter(a => a.kind === 'debt');
  const repay = debts.reduce((s, a) => s + toILS(a.monthly, a.cur), 0);
  const cash = sum('cash') + sum('savings');
  const invested = p.holdings.reduce((s, h) => s + toILS(h.value, h.cur), 0);
  const cost = p.holdings.reduce((s, h) => s + toILS(h.cost, h.cur), 0);
  const longTerm = sum('pension') + sum('study');
  const owed = sum('debt');
  const income = incomeBase(d, now);
  const left = income.net - spend - repay;
  // The goal counts the money that is really his: bank, savings and investments, minus what he still owes.
  const reachable = cash + invested - owed;
  const t = new Date(now);
  const [gy, gm] = p.goalBy.split('-').map(Number);
  const monthsLeft = Math.max(1, (gy - t.getFullYear()) * 12 + (gm - 1 - t.getMonth()) + 1);
  const need = Math.max(0, p.goal - reachable) / monthsLeft;
  const outgo = spend + repay;
  return {
    byCat, spend, repay, cash, invested, cost, gain: invested - cost, longTerm, owed, income, left,
    rate: income.net > 0 ? left / income.net : 0,
    worth: cash + invested + longTerm - owed, reachable, monthsLeft, need,
    safety: outgo > 0 ? cash / outgo : 0, outgo,
  };
}

export const thisYm = (now: number) => { const t = new Date(now); return ym(t.getFullYear(), t.getMonth()); };

export function ageOf(birth: string, now: number) {
  if (!birth) return null;
  const [y, m, d] = birth.split('-').map(Number);
  const t = new Date(now);
  let age = t.getFullYear() - y;
  if (t.getMonth() + 1 < m || (t.getMonth() + 1 === m && t.getDate() < d)) age--;
  let next = new Date(t.getFullYear(), m - 1, d);
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  if (next < today) next = new Date(t.getFullYear() + 1, m - 1, d);
  const toBirthday = Math.round((next.getTime() - today.getTime()) / 86400000);
  return { age, toBirthday };
}

export const daysSince = (iso: string, now: number) => (iso ? Math.floor((now - new Date(iso).getTime()) / 86400000) : Infinity);
