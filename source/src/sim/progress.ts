import { Data, Job } from '../store';
import { dayKey, shiftDay, shiftMs } from '../time';
import { dayDetail, monthSummary } from '../pay';
import { overview } from '../profile';
import { tx } from '../i18n';
export type SceneId = 'home' | 'work' | 'bar' | 'garage' | 'garden';

// Everything in the world comes from real data: hours give levels, money unlocks the room.
const LEVELS = [0, 8, 20, 40, 70, 110, 160, 220, 300, 400, 520, 660, 820, 1000, 1200, 1450, 1750, 2100, 2500, 3000];
const TITLES: [string, string][] = [
  ['Rookie', 'טירון'], ['Trainee', 'מתלמד'], ['Apprentice', 'חניך'], ['Technician', 'טכנאי'], ['Skilled tech', 'טכנאי מיומן'],
  ['Senior tech', 'טכנאי בכיר'], ['Specialist', 'מומחה'], ['Expert', 'מומחה בכיר'], ['Master', 'מאסטר'], ['Grandmaster', 'גראנד מאסטר'],
  ['Legend', 'אגדה'],
];
export function levelFor(hours: number) {
  let l = 0;
  while (l + 1 < LEVELS.length && hours >= LEVELS[l + 1]) l++;
  let lo = LEVELS[l], hi = LEVELS[l + 1] ?? lo + 600;
  if (l === LEVELS.length - 1) { const extra = Math.floor((hours - lo) / 600); l += extra; lo += extra * 600; hi = lo + 600; }
  const t = TITLES[Math.min(l, TITLES.length - 1)];
  return { level: l + 1, lo, hi, frac: Math.max(0, Math.min(1, (hours - lo) / (hi - lo))), title: tx(t[0], t[1]) };
}

export const isBarJob = (j: Job) => /\bbar\b|בר|bartend|ברמן/i.test(j.name) || (j.tips && !j.payslip);
export const sceneForJob = (j: Job): SceneId => (isBarJob(j) ? 'bar' : 'work');

// Workdays in a row with a shift. Days off, holidays and days that aren't usual workdays don't break it.
function streaks(d: Data, now: number) {
  const worked = new Set(d.shifts.map(shiftDay));
  const off = new Set(Object.keys(d.off ?? {}).map(k => k.split('|')[0]));
  // the job with the most shifts sets which days are expected; other jobs only add days
  const count = (id: string) => d.shifts.filter(x => x.jobId === id).length;
  const main = [...d.jobs].sort((a, b) => count(b.id) - count(a.id))[0];
  const workDays = new Set(main?.workDays ?? [0, 1, 2, 3, 4]);
  if (!d.shifts.length) return { current: 0, best: 0 };
  const first = new Date(Math.min(...d.shifts.map(s => new Date(s.start).getTime())));
  const today = new Date(now);
  let run = 0, best = 0, current = 0;
  for (let x = new Date(first.getFullYear(), first.getMonth(), first.getDate()); x <= today; x = new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1)) {
    const k = dayKey(x), isToday = k === dayKey(today);
    if (worked.has(k)) run++;
    else if (workDays.has(x.getDay()) && !off.has(k) && !isToday) run = 0;
    best = Math.max(best, run);
  }
  current = run;
  return { current, best };
}

export type Stats = ReturnType<typeof simStats>;
export function simStats(d: Data, now: number) {
  const hours = d.shifts.reduce((a, s) => a + shiftMs(s, now), 0) / 3600000;
  const lv = levelFor(hours);
  const t = new Date(now);
  const month = monthSummary(d, t.getFullYear(), t.getMonth(), now);
  const o = overview(d, d.profile, now);
  const st = streaks(d, now);
  const open = d.shifts.find(s => !s.end) ?? null;
  const job = open ? d.jobs.find(j => j.id === open.jobId) ?? d.jobs[0] : null;
  const today = dayDetail(d, dayKey(t), now);
  return {
    hours, ...lv, monthHours: month.netMs / 3600000, monthPay: month.pay, todayPay: today.pay,
    saved: o.reachable, goal: d.profile.goal, invested: o.invested, gain: o.gain, worth: o.worth, holdings: d.profile.holdings.length,
    streak: st.current, bestStreak: st.best,
    live: open && job ? { since: open.start, job, scene: sceneForJob(job) } : null,
  };
}

export type Unlock = { id: string; icon: string; en: string; he: string; needEn: string; needHe: string; prog: (s: Stats) => [number, number] };
export const UNLOCKS: Unlock[] = [
  { id: 'plant', icon: '🪴', en: 'A plant', he: 'עציץ', needEn: 'Work 10 hours', needHe: 'לעבוד 10 שעות', prog: s => [s.hours, 10] },
  { id: 'piggy', icon: '🐷', en: 'Piggy bank', he: 'קופת חיסכון', needEn: 'Save ₪1,000', needHe: 'לחסוך ₪1,000', prog: s => [s.saved, 1000] },
  { id: 'monitor', icon: '🖥️', en: 'Second screen', he: 'מסך שני', needEn: 'Add an investment in Me', needHe: 'להוסיף השקעה בלשונית אני', prog: s => [s.holdings, 1] },
  { id: 'diploma', icon: '🎓', en: 'Diploma on the wall', he: 'תעודה על הקיר', needEn: 'Reach level 3', needHe: 'להגיע לרמה 3', prog: s => [s.level, 3] },
  { id: 'sofa', icon: '🛋️', en: 'Sofa', he: 'ספה', needEn: 'Save ₪10,000', needHe: 'לחסוך ₪10,000', prog: s => [s.saved, 10000] },
  { id: 'tv', icon: '📺', en: 'TV and console', he: 'טלוויזיה וקונסולה', needEn: 'Reach level 5', needHe: 'להגיע לרמה 5', prog: s => [s.level, 5] },
  { id: 'aquarium', icon: '🐠', en: 'Aquarium', he: 'אקווריום', needEn: '10 workdays in a row', needHe: '10 ימי עבודה ברצף', prog: s => [s.bestStreak, 10] },
  { id: 'wallscreen', icon: '📈', en: 'Net worth screen', he: 'מסך שווי נקי', needEn: 'Invest ₪10,000', needHe: 'להשקיע ₪10,000', prog: s => [s.invested, 10000] },
  { id: 'trophy', icon: '🏆', en: 'Trophy', he: 'גביע', needEn: 'Save ₪50,000', needHe: 'לחסוך ₪50,000', prog: s => [s.saved, 50000] },
  { id: 'neon', icon: '✨', en: '100K neon sign', he: 'שלט ניאון 100K', needEn: 'Reach your savings goal', needHe: 'להגיע ליעד החיסכון', prog: s => [s.saved, Math.max(1, s.goal)] },
];
export const qualifies = (u: Unlock, s: Stats) => { const [a, b] = u.prog(s); return a >= b; };

// What the avatar says when tapped, from the real numbers.
export function lines(s: Stats, name: string, hour: number, hide: boolean, money: (n: number) => string): string[] {
  const hi = hour < 5 ? tx('Up late', 'ער מאוחר') : hour < 12 ? tx('Good morning', 'בוקר טוב') : hour < 17 ? tx('Hey', 'היי') : hour < 21 ? tx('Good evening', 'ערב טוב') : tx('Good night', 'לילה טוב');
  const out = [`${hi}, ${name}! 👋`];
  const toNext = Math.max(0, s.hi - s.hours);
  out.push(tx(`Level ${s.level}. ${toNext.toFixed(1)} hours to the next one.`, `רמה ${s.level}. עוד ${toNext.toFixed(1)} שעות לרמה הבאה.`));
  if (s.live) out.push(tx(`Working hard at ${s.live.job.name}! 💪`, `עובד קשה ב${s.live.job.name}! 💪`));
  if (!hide && s.live && s.todayPay > 0) out.push(tx(`${money(s.todayPay)} earned today so far.`, `${money(s.todayPay)} הרווחתי היום עד עכשיו.`));
  if (s.streak >= 2) out.push(tx(`${s.streak} workdays in a row 🔥`, `${s.streak} ימי עבודה ברצף 🔥`));
  if (!hide && s.goal > 0 && s.saved < s.goal) out.push(tx(`${Math.round((s.saved / s.goal) * 100)}% of the way to the goal.`, `${Math.round((s.saved / s.goal) * 100)}% מהדרך ליעד.`));
  if (!hide && s.invested > 0) out.push(s.gain >= 0 ? tx('The portfolio is green 📈', 'התיק בירוק 📈') : tx('The market will come back 📉', 'השוק עוד יחזור 📉'));
  out.push(tx('Tap the floor and I walk there.', 'הקש על הרצפה ואני אלך לשם.'));
  return out;
}
