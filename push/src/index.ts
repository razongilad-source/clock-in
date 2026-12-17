import { DurableObject } from 'cloudflare:workers';
import { Subscription, Vapid, newVapid, sendPush } from './webpush';

// Clock In notification server.
// The app tells it what to send and when (the minute you'll pass the next thousand, reach your goal,
// or have been clocked in for 12 hours). One Durable Object keeps that list and wakes itself with an alarm.
// It holds only the phone's push address and those few messages, never your hours.

type Env = { PUSH: DurableObjectNamespace<PushBox>; ALLOW_LOCAL_ENDPOINTS?: string };
type Item = { id: string; at: number; title: string; body: string; tag?: string };

const SUBJECT = 'https://razongilad-source.github.io/clock-in/';
const PUSH_HOSTS = [/\.push\.apple\.com$/, /^fcm\.googleapis\.com$/, /\.push\.services\.mozilla\.com$/, /\.notify\.windows\.com$/];
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', ...CORS } });

function randomToken() {
  const b = crypto.getRandomValues(new Uint8Array(24));
  return [...b].map(x => x.toString(16).padStart(2, '0')).join('');
}

function cleanItems(raw: unknown): Item[] | null {
  if (!Array.isArray(raw) || raw.length > 20) return null;
  const now = Date.now();
  const out: Item[] = [];
  for (const r of raw as Record<string, unknown>[]) {
    const at = Number(r?.at);
    if (typeof r?.id !== 'string' || !Number.isFinite(at) || typeof r?.title !== 'string' || typeof r?.body !== 'string') return null;
    if (at > now + 7 * 86400000) continue;
    out.push({ id: r.id.slice(0, 40), at, title: r.title.slice(0, 120), body: r.body.slice(0, 240), tag: typeof r.tag === 'string' ? r.tag.slice(0, 40) : undefined });
  }
  return out.sort((a, b) => a.at - b.at);
}

export class PushBox extends DurableObject<Env> {
  async vapid(): Promise<Vapid> {
    let v = await this.ctx.storage.get<Vapid>('vapid');
    if (!v) { v = await newVapid(); await this.ctx.storage.put('vapid', v); }
    return v;
  }

  async authorized(token: unknown) {
    const owner = await this.ctx.storage.get<string>('token');
    return typeof token === 'string' && !!owner && token === owner;
  }

  okEndpoint(endpoint: unknown) {
    if (typeof endpoint !== 'string') return false;
    try {
      const u = new URL(endpoint);
      if (this.env.ALLOW_LOCAL_ENDPOINTS === '1' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost')) return true;
      return u.protocol === 'https:' && PUSH_HOSTS.some(h => h.test(u.hostname));
    } catch { return false; }
  }

  async send(sub: Subscription, item: Pick<Item, 'title' | 'body' | 'tag'>) {
    const res = await sendPush(sub, { title: item.title, body: item.body, tag: item.tag }, await this.vapid(), SUBJECT);
    if (res.status === 404 || res.status === 410) await this.ctx.storage.delete('sub'); // the phone dropped this address
    return res.status;
  }

  async plan(items: Item[]) {
    await this.ctx.storage.put('items', items);
    const next = items[0]?.at;
    if (next) await this.ctx.storage.setAlarm(Math.max(Date.now() + 1000, next));
    else await this.ctx.storage.deleteAlarm();
    return next ?? null;
  }

  async alarm() {
    const items = (await this.ctx.storage.get<Item[]>('items')) ?? [];
    const sub = await this.ctx.storage.get<Subscription>('sub');
    const now = Date.now();
    const due = items.filter(i => i.at <= now + 15000);
    const rest = items.filter(i => i.at > now + 15000);
    // Drop anything more than 30 minutes late rather than sending stale news.
    if (sub) for (const i of due) if (now - i.at < 30 * 60000) await this.send(sub, i);
    await this.plan(rest);
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const body = request.method === 'POST' ? await request.json<Record<string, unknown>>().catch(() => ({} as Record<string, unknown>)) : {};

    if (url.pathname === '/key') return json({ key: (await this.vapid()).publicKey });

    if (url.pathname === '/subscribe' && request.method === 'POST') {
      const sub = body.subscription as Subscription | undefined;
      if (!sub || !this.okEndpoint(sub.endpoint) || typeof sub.keys?.p256dh !== 'string' || typeof sub.keys?.auth !== 'string') {
        return json({ error: 'That is not a push subscription this server accepts.' }, 400);
      }
      let token = await this.ctx.storage.get<string>('token');
      // The first phone to sign up owns this server. Later sign-ups must show its token.
      if (token && body.token !== token) return json({ error: 'This notification server already belongs to another phone.' }, 403);
      if (!token) { token = randomToken(); await this.ctx.storage.put('token', token); }
      await this.ctx.storage.put('sub', { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } });
      return json({ token });
    }

    if (!(await this.authorized(body.token ?? url.searchParams.get('token')))) return json({ error: 'Not signed up.' }, 401);

    if (url.pathname === '/schedule' && request.method === 'POST') {
      const items = cleanItems(body.items);
      if (!items) return json({ error: 'The schedule is not in the expected format.' }, 400);
      return json({ ok: true, next: await this.plan(items), count: items.length });
    }
    if (url.pathname === '/test' && request.method === 'POST') {
      const sub = await this.ctx.storage.get<Subscription>('sub');
      if (!sub) return json({ error: 'No phone is signed up for notifications.' }, 409);
      const status = await this.send(sub, { title: 'Clock In', body: 'Notifications work. You will hear from me at every thousand and at your goal.', tag: 'test' });
      return json({ ok: status >= 200 && status < 300, status });
    }
    if (url.pathname === '/status') {
      const items = (await this.ctx.storage.get<Item[]>('items')) ?? [];
      return json({ subscribed: !!(await this.ctx.storage.get('sub')), items: items.map(i => ({ id: i.id, at: i.at, title: i.title })) });
    }
    if (url.pathname === '/unsubscribe' && request.method === 'POST') {
      await this.ctx.storage.delete('sub'); await this.plan([]);
      return json({ ok: true });
    }
    return json({ error: 'Not found.' }, 404);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);
    if (url.pathname === '/') return json({ ok: true, app: 'Clock In notifications' });
    return env.PUSH.get(env.PUSH.idFromName('owner')).fetch(request);
  },
} satisfies ExportedHandler<Env>;
