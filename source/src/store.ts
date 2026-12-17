import AsyncStorage from '@react-native-async-storage/async-storage';

export type Job = { id: string; name: string; rate: number; breakMin: number; color: string };
export type Shift = { id: string; start: string; end?: string; jobId?: string };
export type Settings = {
  name: string; activeJobId: string; remind: boolean; hour: number; minute: number;
};
// Per-day break override, key `${day}|${jobId}` -> minutes
export type DayBreaks = Record<string, number>;

export type Data = { shifts: Shift[]; jobs: Job[]; settings: Settings; breaks: DayBreaks };

const K_SHIFTS = 'shifts.v1';
const K_SETTINGS = 'settings.v1';
const K_JOBS = 'jobs.v1';
const K_BREAKS = 'breaks.v1';

export const JOB_COLORS = ['#19D3A2', '#FF5C5C', '#4DA3FF', '#FF7AC6', '#FFC933'];

export const defaultSettings: Settings = {
  name: 'Gilad', activeJobId: '', remind: true, hour: 7, minute: 30,
};

async function read<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

export async function loadAll(): Promise<Data> {
  const rawSettings = await read<Record<string, unknown>>(K_SETTINGS, {});
  let jobs = await read<Job[]>(K_JOBS, []);
  let shifts = await read<Shift[]>(K_SHIFTS, []);
  const breaks = await read<DayBreaks>(K_BREAKS, {});

  // Migrate from v1: a single hourly rate in settings becomes the first job.
  if (!jobs.length) {
    const legacyRate = typeof rawSettings.rate === 'number' ? rawSettings.rate : 0;
    jobs = [{ id: 'job-main', name: 'Main job', rate: legacyRate, breakMin: 0, color: JOB_COLORS[0] }];
    await AsyncStorage.setItem(K_JOBS, JSON.stringify(jobs));
  }
  if (shifts.some(s => !s.jobId)) {
    shifts = shifts.map(s => (s.jobId ? s : { ...s, jobId: jobs[0].id }));
    await AsyncStorage.setItem(K_SHIFTS, JSON.stringify(shifts));
  }
  const { rate: _drop, ...rest } = rawSettings;
  const settings: Settings = { ...defaultSettings, ...(rest as Partial<Settings>) };
  if (!jobs.find(j => j.id === settings.activeJobId)) settings.activeJobId = jobs[0].id;
  return { shifts, jobs, settings, breaks };
}

export const saveShifts = (s: Shift[]) => AsyncStorage.setItem(K_SHIFTS, JSON.stringify(s));
export const saveJobs = (j: Job[]) => AsyncStorage.setItem(K_JOBS, JSON.stringify(j));
export const saveSettings = (s: Settings) => AsyncStorage.setItem(K_SETTINGS, JSON.stringify(s));
export const saveBreaks = (b: DayBreaks) => AsyncStorage.setItem(K_BREAKS, JSON.stringify(b));
