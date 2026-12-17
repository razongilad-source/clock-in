import { tx } from './i18n';
import { Alert } from './alerts';

// Talks to the Clock In notification server (a Cloudflare Worker on the free plan).
// Web only: iPhone allows push for web apps opened from the Home Screen (iOS 16.4 and later).
export const PUSH_URL = (process.env.EXPO_PUBLIC_PUSH_URL || '').replace(/\/$/, '');

export function pushSupported() {
  return typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}
export function fromHomeScreen() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}
export function permission(): NotificationPermission | 'unsupported' {
  return pushSupported() ? Notification.permission : 'unsupported';
}

export function registerWorker() {
  if (!pushSupported()) return;
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

function keyBytes(b64: string) {
  const s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(s, c => c.charCodeAt(0));
}

async function call<T>(path: string, body?: object): Promise<T> {
  const res = await fetch(`${PUSH_URL}${path}`, body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : undefined);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || tx(`The notification server answered ${res.status}.`, `שרת ההתראות ענה ${res.status}.`));
  return data as T;
}

// Must start from a tap: iPhone only shows the permission prompt in response to one.
export async function enablePush(token: string | null): Promise<string> {
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new Error(perm === 'denied'
    ? tx('Notifications are blocked. Turn them on in iPhone Settings, Notifications, Clock In.', 'ההתראות חסומות. הפעל אותן בהגדרות האייפון, תחת עדכונים, Clock In.')
    : tx('Notifications were not allowed. Tap the button again and choose Allow.', 'לא אישרת התראות. לחץ שוב על הכפתור ובחר "אפשר".'));
  const reg = await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
  const { key } = await call<{ key: string }>('/key');
  const want = keyBytes(key);
  let sub = await reg.pushManager.getSubscription();
  const have = sub?.options?.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
  if (sub && (!have || have.length !== want.length || have.some((b, i) => b !== want[i]))) { await sub.unsubscribe(); sub = null; }
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: want });
  const { token: t } = await call<{ token: string }>('/subscribe', { subscription: sub.toJSON(), token });
  return t;
}

export const scheduleAlerts = (token: string, items: Alert[]) => call<{ ok: boolean; next: number | null }>('/schedule', { token, items });
export const sendTest = (token: string) => call<{ ok: boolean; status: number }>('/test', { token });

export async function disablePush(token: string) {
  await call('/unsubscribe', { token }).catch(() => {});
  const reg = await navigator.serviceWorker.getRegistration();
  const sub = await reg?.pushManager.getSubscription();
  await sub?.unsubscribe().catch(() => {});
}
