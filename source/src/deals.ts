import { Deal } from './store';
import { tx } from './i18n';
import { convert, sym } from './fx';

// One-off sales of his own things to people he knows. Once he marks the money as received, the profit joins
// the month's income and goal, the way tips do. No tax comes off it, and the PDF report stays work only.

// Shekels, with agorot only when there are any.
const agorot = (n: number) => Math.round(n * 100) / 100;
export const cash = (n: number) => {
  const v = agorot(convert(n));
  return `${sym()}${v.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;
};

// Reads a typed amount: "1,200" is a thousand, "12,5" is twelve and a half. null when nothing usable was typed.
export function amount(text: string): number | null {
  const t = text.trim();
  const n = parseFloat(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t) ? t.replace(/,/g, '') : t.replace(',', '.'));
  return Number.isFinite(n) && n >= 0 ? agorot(n) : null;
}

// null when he didn't write what the item cost, so there is no profit to show.
export const profitOf = (d: Pick<Deal, 'cost' | 'price'>) => (d.cost === null ? null : agorot(d.price - d.cost));

export const profitText = (p: number) =>
  (p > 0 ? tx(`${cash(p)} profit`, `רווח ${cash(p)}`) : p < 0 ? tx(`${cash(-p)} loss`, `הפסד ${cash(-p)}`) : tx('Broke even', 'יצאת בלי רווח ובלי הפסד'));

export const nDeals = (n: number) => tx(`${n} ${n === 1 ? 'deal' : 'deals'}`, n === 1 ? 'עסקה אחת' : `${n} עסקאות`);

// What a deal adds to the month's income: its profit, and only while the money is marked as received.
// A sale at a loss adds nothing and takes nothing away, and so does one with no cost written.
export const incomeOf = (d: Deal) => (d.paid ? Math.max(0, profitOf(d) ?? 0) : 0);
export const dealsIncome = (list: Deal[], monthPrefix: string) =>
  agorot(list.reduce((a, d) => a + (d.date.startsWith(monthPrefix) ? incomeOf(d) : 0), 0));

export function sumDeals(list: Deal[]) {
  const t = { count: list.length, sold: 0, cost: 0, profit: 0, noCost: 0, owed: 0 };
  for (const d of list) {
    const p = profitOf(d);
    t.sold += d.price;
    if (p === null) t.noCost += 1; else { t.cost += d.cost ?? 0; t.profit += p; }
    if (!d.paid) t.owed += d.price;
  }
  return t;
}
