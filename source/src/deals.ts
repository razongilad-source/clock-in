import { Deal } from './store';
import { tx } from './i18n';

// One-off sales of his own things to people he knows. They stand apart from work:
// deals never count toward pay, tax, the monthly goal or the PDF report.

// Shekels, with agorot only when there are any.
const agorot = (n: number) => Math.round(n * 100) / 100;
export const cash = (n: number) => {
  const v = agorot(n);
  return `₪${v.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;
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
