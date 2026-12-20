import { convert, inDollars, sym } from './fx';
import { Shift } from './store';
import { dayShort, isHe } from './i18n';

export const pad = (n: number) => String(n).padStart(2, '0');
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const hhmm = (iso: string | number) => { const d = new Date(iso); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
export const shiftDay = (s: Shift) => dayKey(new Date(s.start));
export const dayKeyOf = (day: string, jobId: string) => `${day}|${jobId}`;

export function shiftMs(s: Shift, now = Date.now()) {
  const end = s.end ? new Date(s.end).getTime() : now;
  return Math.max(0, end - new Date(s.start).getTime());
}
export function fmtDuration(ms: number) {
  const m = Math.round(ms / 60000);
  return isHe() ? `${Math.floor(m / 60)} ש׳ ${pad(m % 60)} ד׳` : `${Math.floor(m / 60)}h ${pad(m % 60)}m`;
}
export function fmtClock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
// Shekels, or dollars when the dollar view is on. Small dollar amounts keep their cents.
export const money = (n: number) => {
  const v = convert(n);
  const small = inDollars() && Math.abs(v) < 100 && Math.round(v) !== v;
  return `${sym()}${(small ? Math.round(v * 100) / 100 : Math.round(v)).toLocaleString('en-US', small ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : undefined)}`;
};
export const dayLabel = (t: number) => { const d = new Date(t); return `${dayShort(d.getDay())} ${hhmm(t)}`; };
