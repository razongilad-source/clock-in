import AsyncStorage from '@react-native-async-storage/async-storage';
import { Look, cleanLook } from './sim/look';

export type Job = {
  id: string; name: string; rate: number; breakMin: number; color: string;
  overtime: boolean;        // pay overtime by Israeli law
  dayHours: number;         // regular day length, 8.6 in a 5-day week
  shortDay: number | null;  // weekday (0 = Sunday) that is one hour shorter, or none
  shabbat: boolean;         // 150% on Shabbat and holidays
  tips: boolean;            // ask for tips
  payslip: boolean;         // paid on a payslip, so tax comes off
  travel: number;           // travel pay per workday, shekels
  holidayPay: boolean;      // paid for the 9 holidays that fall on a workday
  workDays: number[];       // usual workdays, 0 = Sunday
  startDate: string;        // YYYY-MM-DD, or '' if not set
  vacationYear: number;     // vacation days a year, 12 by law in the first years of a 5-day week
  vacLeft: number;          // vacation days left on the payslip of balanceFrom
  sickLeft: number;         // sick days left on the payslip of balanceFrom
  balanceFrom: string;      // YYYY-MM of that payslip, or '' to count from the start date
};
export type Shift = { id: string; start: string; end?: string; jobId?: string; note?: string };
export type OffKind = 'vacation' | 'sick';
// Days off per job, key `${day}|${jobId}`
export type OffMap = Record<string, OffKind>;
// Numbers copied from a payslip, key `${YYYY-MM}|${jobId}`
export type Payslip = { gross: number; net: number };
export type Payslips = Record<string, Payslip>;
// Something of his own sold to someone he knows. cost is null when he didn't write it.
// got: the payments received so far when the buyer pays in parts (date YYYY-MM-DD, amount in shekels).
// paid is true once all of it is in; a deal paid in one go has no got list.
export type Deal = { id: string; item: string; buyer: string; date: string; cost: number | null; price: number; paid: boolean; got?: { date: string; amount: number }[] };
export type Settings = {
  name: string; activeJobId: string; remind: boolean; hour: number; minute: number;
  goal: number;             // monthly goal in shekels, 0 for none
  points: number;           // base tax credit points
  soldier: boolean;         // discharged soldier points
  soldierFrom: string;      // first eligible month, YYYY-MM
  soldierTo: string;        // last eligible month, YYYY-MM
  pension: number;          // employee pension percent
  lastBackup: string | null;
  pushToken: string | null; // proves this phone to the notification server
  privacy: boolean;         // hide amounts, hours and job names
  lang: 'en' | 'he';        // interface language; Hebrew runs right to left
  boardOpen: boolean;       // the This month board is expanded
  theme: 'auto' | 'light' | 'dark'; // auto follows the iPhone's appearance
  birth: string;            // YYYY-MM-DD, or ''
  music: boolean;
  currency: 'ILS' | 'USD';  // how amounts are shown; they are always stored in shekels           // background music, starts on the first tap
  degreeEnd: number;        // year the first degree ends, 0 if not set: one credit point in each of the 3 tax years after
};
// The Me page (see profile.ts): typed in by hand, kept on this phone.
export type Freq = 'month' | 'year';
export type Cat = 'home' | 'food' | 'transport' | 'phone' | 'subs' | 'fun' | 'health' | 'study' | 'insurance' | 'other';
export type Money = 'ILS' | 'USD';
// cur: the currency the amount was typed in; missing means shekels.
export type Expense = { id: string; name: string; amount: number; freq: Freq; cat: Cat; cur?: Money };
export type HoldKind = 'stock' | 'etf' | 'crypto' | 'bond' | 'other';
export type Holding = { id: string; name: string; kind: HoldKind; value: number; cost: number; updated: string; cur?: Money };
export type AcctKind = 'cash' | 'savings' | 'pension' | 'study' | 'debt';
// For a debt, amount is what is left to pay and monthly is the repayment.
export type Account = { id: string; name: string; kind: AcctKind; amount: number; monthly: number; updated: string; cur?: Money };
export type Profile = {
  expenses: Expense[]; holdings: Holding[]; accounts: Account[];
  goal: number; goalBy: string; goalName: string; // goalBy is YYYY-MM
  safetyMonths: number;                             // emergency fund target, in months of spending
  history: Record<string, number>;                  // net worth seen in each month, YYYY-MM
};

export const defaultProfile: Profile = {
  expenses: [], holdings: [], accounts: [], goal: 100000, goalBy: '2027-12', goalName: 'Project 100K', safetyMonths: 3, history: {},
};

// Per-day values, key `${day}|${jobId}`
export type DayMap = Record<string, number>;
// What has been celebrated in each month, key YYYY-MM: the last thousand passed,
// the goal that was checked, and whether that goal was reached.
export type Milestone = { k: number; goal: number; goalDone: boolean };
export type Milestones = Record<string, Milestone>;
export type Data = { shifts: Shift[]; jobs: Job[]; settings: Settings; breaks: DayMap; tips: DayMap; milestones: Milestones; off: OffMap; payslips: Payslips; deals: Deal[]; profile: Profile; sim: SimSave };
// The world in the Me tab: the avatar's look and which room upgrades were already celebrated.
export type SimSave = { look: Look | null; seen: string[] };

export const KEYS = { shifts: 'shifts.v1', settings: 'settings.v1', jobs: 'jobs.v1', breaks: 'breaks.v1', tips: 'tips.v1', milestones: 'milestones.v1', off: 'off.v1', payslips: 'payslips.v1', deals: 'deals.v1', profile: 'profile.v1', sim: 'sim.v1' };

export const JOB_COLORS = ['#19D3A2', '#FF5C5C', '#4DA3FF', '#FF7AC6', '#FFC933'];

export const defaultSettings: Settings = {
  name: '', activeJobId: '', remind: true, hour: 7, minute: 30,
  goal: 0, points: 2.25, soldier: true, soldierFrom: '2025-07', soldierTo: '2028-06', pension: 0,
  lastBackup: null, pushToken: null, privacy: false, lang: 'en', boardOpen: false, theme: 'auto', birth: '', degreeEnd: 0, music: true, currency: 'ILS',
};

export const jobDefaults = {
  overtime: true, dayHours: 8.6, shortDay: null, shabbat: true, tips: false, payslip: true,
  travel: 0, holidayPay: true, workDays: [0, 1, 2, 3, 4], startDate: '',
  vacationYear: 12, vacLeft: 0, sickLeft: 0, balanceFrom: '',
} satisfies Partial<Job>;

export function newJob(id: string, name: string, color: string): Job {
  return { id, name, rate: 0, breakMin: 0, color, ...jobDefaults, workDays: [...jobDefaults.workDays] };
}

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

export async function loadAll(): Promise<Data> {
  const rawSettings = await read<Record<string, unknown>>(KEYS.settings, {});
  let jobs = await read<Partial<Job>[]>(KEYS.jobs, []) as Job[];
  let shifts = await read<Shift[]>(KEYS.shifts, []);
  const breaks = await read<DayMap>(KEYS.breaks, {});
  const tips = await read<DayMap>(KEYS.tips, {});
  const milestones = await read<Milestones>(KEYS.milestones, {});
  const off = await read<OffMap>(KEYS.off, {});
  const payslips = await read<Payslips>(KEYS.payslips, {});
  const deals = await read<Deal[]>(KEYS.deals, []);
  const profile: Profile = { ...defaultProfile, ...(await read<Partial<Profile>>(KEYS.profile, {})) };
  const rawSim = await read<Partial<SimSave>>(KEYS.sim, {});
  const sim: SimSave = { look: cleanLook(rawSim.look), seen: Array.isArray(rawSim.seen) ? rawSim.seen.filter(x => typeof x === 'string') : [] };

  // v1 kept one hourly rate in settings: it becomes the first job.
  if (!jobs.length) {
    const legacyRate = typeof rawSettings.rate === 'number' ? rawSettings.rate : 0;
    jobs = [{ ...newJob('job-main', 'Main job', JOB_COLORS[0]), rate: legacyRate }];
  }
  // Fill in fields added in later versions.
  jobs = jobs.map(j => ({ ...jobDefaults, ...j }));
  await AsyncStorage.setItem(KEYS.jobs, JSON.stringify(jobs));
  if (shifts.some(s => !s.jobId)) {
    shifts = shifts.map(s => (s.jobId ? s : { ...s, jobId: jobs[0].id }));
    await AsyncStorage.setItem(KEYS.shifts, JSON.stringify(shifts));
  }
  const { rate: _drop, ...rest } = rawSettings;
  const settings: Settings = { ...defaultSettings, ...(rest as Partial<Settings>) };
  if (!jobs.find(j => j.id === settings.activeJobId)) settings.activeJobId = jobs[0].id;
  return { shifts, jobs, settings, breaks, tips, milestones, off, payslips, deals, profile, sim };
}

export const saveShifts = (s: Shift[]) => AsyncStorage.setItem(KEYS.shifts, JSON.stringify(s));
export const saveJobs = (j: Job[]) => AsyncStorage.setItem(KEYS.jobs, JSON.stringify(j));
export const saveSettings = (s: Settings) => AsyncStorage.setItem(KEYS.settings, JSON.stringify(s));
export const saveBreaks = (b: DayMap) => AsyncStorage.setItem(KEYS.breaks, JSON.stringify(b));
export const saveTips = (t: DayMap) => AsyncStorage.setItem(KEYS.tips, JSON.stringify(t));
export const saveOff = (o: OffMap) => AsyncStorage.setItem(KEYS.off, JSON.stringify(o));
export const savePayslips = (p: Payslips) => AsyncStorage.setItem(KEYS.payslips, JSON.stringify(p));
export const saveDeals = (d: Deal[]) => AsyncStorage.setItem(KEYS.deals, JSON.stringify(d));
export const saveMilestones = (m: Milestones) => AsyncStorage.setItem(KEYS.milestones, JSON.stringify(m));
export const saveProfile = (p: Profile) => AsyncStorage.setItem(KEYS.profile, JSON.stringify(p));
export const saveSim = (x: SimSave) => AsyncStorage.setItem(KEYS.sim, JSON.stringify(x));
