// Show money in shekels or dollars. Everything is stored and typed in shekels; dollars are only a view,
// converted at the latest official rate. The rate is the Bank of Israel representative rate (updated each
// business day), with the ECB and ExchangeRate-API as fallbacks, and the last good rate kept for offline use.
export type Cur = 'ILS' | 'USD';
type Saved = { rate: number; date: string; source: string; at: number };

const KEY = 'fx.v1';
const FRESH = 3 * 3600000;
let cur: Cur = 'ILS';
let saved: Saved | null = null;
const web = typeof localStorage !== 'undefined';
try { if (web) saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { saved = null; }

export const setCurrency = (c: Cur) => { cur = c === 'USD' ? 'USD' : 'ILS'; };
export const currency = () => cur;
export const rateInfo = () => saved;
// Dollars need a rate; until the first one arrives, amounts stay in shekels.
export const inDollars = () => cur === 'USD' && !!saved?.rate;
export const sym = () => (inDollars() ? '$' : '₪');
export const convert = (shekels: number) => (inDollars() ? shekels / saved!.rate : shekels);
// Before the first rate ever arrives, dollars count at a rough rate so totals still add up.
const ROUGH = 3.3;
export const usdRate = () => saved?.rate ?? ROUGH;
// An amount typed in its own currency, in shekels.
export const toILS = (amount: number, c?: Cur) => (c === 'USD' ? amount * usdRate() : amount);
// An amount shown exactly as typed, in its own currency.
export const asTyped = (amount: number, c?: Cur) => `${c === 'USD' ? '$' : '₪'}${(Math.round(amount * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

type Source = { name: string; url: string; read: (j: any) => { rate: number; date: string } | null };
const SOURCES: Source[] = [
  { name: 'Bank of Israel', url: 'https://api.frankfurter.dev/v2/providers/boi/rate/usd/ils', read: j => (j?.rate ? { rate: +j.rate, date: String(j.date) } : null) },
  { name: 'European Central Bank', url: 'https://api.frankfurter.dev/v1/latest?base=USD&symbols=ILS', read: j => (j?.rates?.ILS ? { rate: +j.rates.ILS, date: String(j.date) } : null) },
  { name: 'ExchangeRate-API', url: 'https://open.er-api.com/v6/latest/USD', read: j => (j?.rates?.ILS ? { rate: +j.rates.ILS, date: new Date((j.time_last_update_unix ?? 0) * 1000).toISOString().slice(0, 10) } : null) },
];

let inflight: Promise<boolean> | null = null;
// Fetches a new rate when the saved one is older than 3 hours (or always, when forced). Resolves true if it changed.
export function refreshRate(force = false): Promise<boolean> {
  if (!web || typeof fetch === 'undefined') return Promise.resolve(false);
  if (!force && saved && Date.now() - saved.at < FRESH) return Promise.resolve(false);
  if (inflight) return inflight;
  inflight = (async () => {
    for (const s of SOURCES) {
      try {
        const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const t = setTimeout(() => ctl?.abort(), 6000);
        const res = await fetch(s.url, { signal: ctl?.signal, cache: 'no-store' });
        clearTimeout(t);
        if (!res.ok) continue;
        const r = s.read(await res.json());
        if (!r || !(r.rate > 1 && r.rate < 10)) continue; // a shekel rate outside this range is a bad answer
        saved = { ...r, source: s.name, at: Date.now() };
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* keep it in memory */ }
        return true;
      } catch { /* try the next source */ }
    }
    return false;
  })().finally(() => { inflight = null; });
  return inflight;
}
