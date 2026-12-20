import { Settings } from './store';

// Israel 2026, monthly. Sources: Tax Authority brackets after the 2026 widening (Kol Zchut),
// National Insurance employee rates (btl.gov.il). An estimate, not a payslip.
const BRACKETS: [number, number][] = [
  [7010, 0.10], [10060, 0.14], [19000, 0.20], [25100, 0.31], [46690, 0.35], [60130, 0.47], [Infinity, 0.50],
];
export const POINT = 242;            // one credit point, per month
const NI_LOW_CAP = 7703;             // reduced national insurance bracket
const NI_MAX = 51910;                // income ceiling for national insurance
const NI_LOW = 0.0104 + 0.0323;      // national + health insurance, reduced
const NI_HIGH = 0.07 + 0.0517;       // national + health insurance, full
const PENSION_CREDIT = 0.35;         // tax credit on the employee's pension deposit

export function pointsFor(s: Settings, year: number, month: number) {
  const ym = `${year}-${String(month + 1).padStart(2, '0')}`;
  const soldier = s.soldier && ym >= s.soldierFrom && ym <= s.soldierTo ? 2 : 0;
  // A first degree finished in 2023 or later: one point in each of the three tax years after it ends.
  const degree = s.degreeEnd >= 2023 && year > s.degreeEnd && year <= s.degreeEnd + 3 ? 1 : 0;
  return { base: s.points, soldier, degree, total: s.points + soldier + degree };
}

export function netEstimate(payslipGross: number, cash: number, s: Settings, year: number, month: number) {
  const g = Math.max(0, payslipGross);
  let bracketTax = 0, lo = 0;
  for (const [hi, rate] of BRACKETS) { if (g > lo) bracketTax += (Math.min(g, hi) - lo) * rate; lo = hi; }
  const pension = (g * s.pension) / 100;
  const pts = pointsFor(s, year, month);
  const credits = pts.total * POINT + pension * PENSION_CREDIT;
  const tax = Math.max(0, bracketTax - credits);
  const ni = Math.min(g, NI_LOW_CAP) * NI_LOW + Math.max(0, Math.min(g, NI_MAX) - NI_LOW_CAP) * NI_HIGH;
  return { gross: g, tax, ni, pension, cash, points: pts, net: g - tax - ni - pension + cash };
}
