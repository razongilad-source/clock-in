import AsyncStorage from '@react-native-async-storage/async-storage';
import { KEYS } from './store';
import { tx } from './i18n';

// Backup is one JSON file holding every saved key. Web only: the app runs from the Home Screen.
export const canBackup = typeof document !== 'undefined';

type BackupFile = { app: 'clock-in'; version: 3; savedAt: string; data: Record<string, string | null> };

async function snapshot(): Promise<BackupFile> {
  const data: Record<string, string | null> = {};
  for (const k of Object.values(KEYS)) data[k] = await AsyncStorage.getItem(k);
  return { app: 'clock-in', version: 3, savedAt: new Date().toISOString(), data };
}

// Opens the share sheet (Save to Files, WhatsApp, Mail...) or falls back to a download.
// Returns how the file left the app, or null if the person cancelled.
export async function shareFile(blob: Blob, name: string): Promise<'shared' | 'downloaded' | null> {
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  try {
    const f = new File([blob], name, { type: blob.type });
    if (nav.share && nav.canShare?.({ files: [f] })) {
      await nav.share({ files: [f], title: name });
      return 'shared';
    }
  } catch (e) {
    if ((e as Error)?.name === 'AbortError') return null;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}

export async function saveBackup(): Promise<'shared' | 'downloaded' | null> {
  const file = await snapshot();
  const d = new Date();
  const name = `Clock In backup ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  return shareFile(new Blob([JSON.stringify(file, null, 1)], { type: 'application/json' }), name);
}

// Lets the person pick a backup file. Resolves with its text, or null if nothing was picked.
export function pickBackup(): Promise<string | null> {
  return new Promise(resolve => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = () => {
      const f = input.files?.[0];
      if (!f) { resolve(null); return; }
      f.text().then(resolve, () => resolve(null));
    };
    input.click();
  });
}

export function readBackup(text: string): { ok: true; file: BackupFile; shifts: number } | { ok: false; error: string } {
  try {
    const file = JSON.parse(text) as BackupFile;
    if (file?.app !== 'clock-in' || typeof file.data !== 'object') return { ok: false, error: tx("That file isn't a Clock In backup.", 'הקובץ הזה הוא לא גיבוי של Clock In.') };
    const shifts = JSON.parse(file.data[KEYS.shifts] ?? '[]');
    return { ok: true, file, shifts: Array.isArray(shifts) ? shifts.length : 0 };
  } catch {
    return { ok: false, error: tx("That file couldn't be read. Pick the .json file the app saved.", 'אי אפשר לקרוא את הקובץ. בחר את קובץ ה-JSON שהאפליקציה שמרה.') };
  }
}

export async function restoreBackup(file: BackupFile) {
  for (const k of Object.values(KEYS)) {
    // A backup from before deals existed says nothing about them, so the ones on the phone stay.
    if (k === KEYS.deals && !(k in file.data)) continue;
    const v = file.data[k];
    if (typeof v === 'string') await AsyncStorage.setItem(k, v); else await AsyncStorage.removeItem(k);
  }
}
