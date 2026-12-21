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

// Profit as a share of what the item cost him (bought for 600, sold for 1000: 67%). null with no cost, or a free item.
export const pctOf = (d: Pick<Deal, 'cost' | 'price'>) => {
  const p = profitOf(d);
  return p === null || !d.cost ? null : (p / d.cost) * 100;
};
export const pctText = (p: number) => `${p > 0 ? '+' : p < 0 ? '−' : ''}${Math.abs(p) < 10 && Math.round(p) !== p ? Math.abs(p).toFixed(1) : Math.round(Math.abs(p))}%`;

// How much of the price is in his hands: the parts paid so far, or all of it once marked paid in one go.
export const receivedOf = (d: Deal) => (d.got?.length ? agorot(d.got.reduce((a, x) => a + x.amount, 0)) : d.paid ? d.price : 0);

// What a deal adds to a month's income. Paid in one go: its profit, in the month of the sale. Paid in parts: each
// part brings its share of the profit (part / price) into the month it was paid. A loss adds nothing and takes
// nothing away, and so does a deal with no cost written.
export function incomeIn(d: Deal, monthPrefix: string) {
  const p = Math.max(0, profitOf(d) ?? 0);
  if (!p || d.price <= 0) return 0;
  if (d.got?.length) return d.got.reduce((a, x) => a + (x.date.startsWith(monthPrefix) ? p * Math.min(1, x.amount / d.price) : 0), 0);
  return d.paid && d.date.startsWith(monthPrefix) ? p : 0;
}
// All the income a deal has brought so far, whatever the month.
export const incomeOf = (d: Deal) => agorot(Math.max(0, profitOf(d) ?? 0) * (d.price > 0 ? Math.min(1, receivedOf(d) / d.price) : 0));
export const dealsIncome = (list: Deal[], monthPrefix: string) => agorot(list.reduce((a, d) => a + incomeIn(d, monthPrefix), 0));

export function sumDeals(list: Deal[]) {
  const t = { count: list.length, sold: 0, cost: 0, profit: 0, noCost: 0, owed: 0 };
  for (const d of list) {
    const p = profitOf(d);
    t.sold += d.price;
    if (p === null) t.noCost += 1; else { t.cost += d.cost ?? 0; t.profit += p; }
    t.owed += Math.max(0, d.price - receivedOf(d));
  }
  return t;
}
