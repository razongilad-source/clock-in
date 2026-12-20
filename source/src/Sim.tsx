import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F, isDark } from './theme';
import { Data, SimSave } from './store';
import { tx, isHe } from './i18n';
import { money } from './time';
import { AvatarOpts, Mood, Pose, drawAvatar } from './sim/avatar';
import {
  BEARDS, GLASSES, HAIRS, HAIR_COLORS, HATS, Look, PANTS, SHOES, SKIN, TOPS, TOP_COLORS, defaultLook, randomLook,
} from './sim/look';
import { K, P, RX, RY, V, WH, toFloor } from './sim/iso';
import { BLOCKS, DRAW, Puff, SPOTS, SceneId, Spot, nightness } from './sim/scenes';
import { Stats, UNLOCKS, levelFor, lines, qualifies, simStats } from './sim/progress';
import { engineOff, engineOn, setSfx, sfx } from './sim/sfx';

export type SimStore = Data & { commitSim: (x: SimSave) => void };
const WEB = Platform.OS === 'web';

/* ------------------------------------------------------------------ a canvas with the avatar */

export function AvatarCanvas({ look, w, h, pose = 'stand', animate = false, bust = false, back = false, mood }: {
  look: Look; w: number; h: number; pose?: Pose; animate?: boolean; bust?: boolean; back?: boolean; mood?: Mood;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const key = JSON.stringify(look);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const c = cv.getContext('2d'); if (!c) return;
    let raf = 0; const t0 = performance.now();
    const draw = () => {
      const t = animate ? (performance.now() - t0) / 1000 : 0.7;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
      if (bust) drawAvatar(c, look, { x: w / 2, y: h * 1.55, s: h / 38, pose: 'stand', t, shadow: false, line: '#24165E' });
      else drawAvatar(c, look, { x: w / 2, y: h - 8, s: (h - 16) / 76, pose, t, back, mood, line: '#24165E' });
      if (animate) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, w, h, pose, animate, bust, back, mood]);
  if (!WEB) return <View style={{ width: w, height: h }} />;
  return <View style={{ width: w, height: h }}><canvas ref={ref} style={{ width: w, height: h, display: 'block' }} /></View>;
}

/* ------------------------------------------------------------------ the card at the top of Me */

export function SimCard({ s, now }: { s: SimStore; now: number }) {
  const [open, setOpen] = useState<null | 'world' | 'create'>(null);
  const look = s.sim.look;
  const st = useMemo(() => simStats(s, now), [s, Math.floor(now / 30000)]); // eslint-disable-line react-hooks/exhaustive-deps
  const unlocked = UNLOCKS.filter(u => s.sim.seen.includes(u.id) || qualifies(u, st)).length;
  return (
    <>
      <Pressable onPress={() => setOpen(look ? 'world' : 'create')} accessibilityRole="button"
        accessibilityLabel={look ? tx('Enter your world', 'כניסה לעולם שלך') : tx('Create your character', 'צור את הדמות שלך')}
        style={({ pressed }) => [{ backgroundColor: C.deep, borderRadius: 28, marginTop: 6, overflow: 'hidden', flexDirection: 'row', alignItems: 'stretch',
          borderWidth: 3, borderColor: C.line, shadowColor: C.line, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 1, shadowRadius: 0 }, pressed && { transform: [{ translateY: 3 }] }]}>
        <View style={{ width: 112, alignItems: 'center', justifyContent: 'flex-end', backgroundColor: C.sun, borderRightWidth: isHe() ? 0 : 3, borderLeftWidth: isHe() ? 3 : 0, borderColor: C.line }}>
          <View style={{ position: 'absolute', bottom: 10, width: 84, height: 22, borderRadius: 50, backgroundColor: 'rgba(43,27,110,0.18)' }} />
          {look ? <View style={{ zIndex: 2 }}><AvatarCanvas look={look} w={100} h={128} pose="wave" animate /></View> : <Text style={{ fontSize: 58, marginBottom: 24 }}>🧑‍🔧</Text>}
        </View>
        <View style={{ flex: 1, padding: 14, justifyContent: 'center' }}>
          <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.onDeep }}>{tx('Your world', 'העולם שלך')}</Text>
          {look ? (
            <>
              <Text style={{ fontFamily: F.black, fontSize: 22, color: C.sun, marginTop: 2 }}>{tx(`Level ${st.level}`, `רמה ${st.level}`)} <Text style={{ color: C.pure, fontSize: 17 }}>{st.title}</Text></Text>
              <View style={{ height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.16)', marginTop: 8, overflow: 'hidden' }}>
                <View style={{ width: `${st.frac * 100}%`, height: '100%', backgroundColor: C.mint, borderRadius: 5 }} />
              </View>
              <Text style={{ fontFamily: F.medium, fontSize: 12, color: C.onDeep, marginTop: 5 }}>
                {tx(`${st.hours.toFixed(1)} of ${st.hi} hours · ${unlocked}/${UNLOCKS.length} upgrades`, `${st.hours.toFixed(1)} מתוך ${st.hi} שעות · ${unlocked}/${UNLOCKS.length} שדרוגים`)}
              </Text>
              <View style={{ flexDirection: 'row', marginTop: 10 }}>
                <View style={{ backgroundColor: C.mint, borderRadius: 999, paddingVertical: 7, paddingHorizontal: 14, borderWidth: 2.5, borderColor: C.line }}>
                  <Text style={{ fontFamily: F.black, fontSize: 14, color: C.onBright }}>{tx('Enter ▶', 'כניסה ◀')}</Text>
                </View>
              </View>
            </>
          ) : (
            <>
              <Text style={{ fontFamily: F.black, fontSize: 21, color: C.pure, marginTop: 2 }}>{tx('Build your character', 'בנה את הדמות שלך')}</Text>
              <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.onDeep, marginTop: 4, lineHeight: 18 }}>{tx('A little world that grows with your real hours, savings and investments.', 'עולם קטן שגדל עם השעות, החיסכון וההשקעות האמיתיים שלך.')}</Text>
            </>
          )}
        </View>
      </Pressable>
      {open === 'create' && (
        <Creator initial={look} name={s.settings.name} onClose={() => setOpen(null)}
          onSave={l => { s.commitSim({ ...s.sim, look: l }); setOpen('world'); }} />
      )}
      {open === 'world' && look && <World s={s} look={look} onClose={() => setOpen(null)} onEdit={() => setOpen('create')} />}
    </>
  );
}

/* ------------------------------------------------------------------ character creator */

type Cat = { key: keyof Look; en: string; he: string; colors?: string[]; styles?: string[]; names?: Record<string, [string, string]> };
const CATS: Cat[] = [
  { key: 'skin', en: 'Skin', he: 'עור', colors: SKIN },
  { key: 'hair', en: 'Hair', he: 'שיער', styles: HAIRS },
  { key: 'hairColor', en: 'Hair color', he: 'צבע שיער', colors: HAIR_COLORS },
  { key: 'beard', en: 'Beard', he: 'זקן', styles: BEARDS },
  { key: 'glasses', en: 'Glasses', he: 'משקפיים', styles: GLASSES },
  { key: 'hat', en: 'Hat', he: 'כובע', styles: HATS },
  { key: 'hatColor', en: 'Hat color', he: 'צבע כובע', colors: TOP_COLORS },
  { key: 'top', en: 'Top', he: 'חולצה', styles: TOPS },
  { key: 'topColor', en: 'Top color', he: 'צבע חולצה', colors: TOP_COLORS },
  { key: 'pants', en: 'Pants', he: 'מכנסיים', colors: PANTS },
  { key: 'shoes', en: 'Shoes', he: 'נעליים', colors: SHOES },
];

function Creator({ initial, name, onSave, onClose }: { initial: Look | null; name: string; onSave: (l: Look) => void; onClose: () => void }) {
  const [look, setLook] = useState<Look>(initial ?? defaultLook);
  const [cat, setCat] = useState<Cat>(CATS[0]);
  const [pose, setPose] = useState<Pose>('wave');
  const [back, setBack] = useState(false);
  const { width, height } = useWindowDimensions();
  const ins = useSafeAreaInsets();
  const pw = Math.min(width, 440);
  const set = (k: keyof Look, val: string | number) => { setLook(l => ({ ...l, [k]: val } as Look)); sfx.tap(); setPose('cheer'); setTimeout(() => setPose('stand'), 900); };
  const cats = CATS.filter(c => c.key !== 'hatColor' || look.hat !== 'none');
  const previewH = Math.min(300, height * 0.36);
  return (
    <Modal transparent={false} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: C.lilac, alignItems: 'center', paddingTop: ins.top, paddingBottom: ins.bottom }}>
        <View style={{ width: pw, flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 14, gap: 10 }}>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx('Close', 'סגור')} style={roundBtn()}>
              <Text style={{ fontFamily: F.black, fontSize: 18, color: C.ink }}>✕</Text>
            </Pressable>
            <Text style={{ flex: 1, fontFamily: F.black, fontSize: 22, color: C.ink, textAlign: 'center' }}>{initial ? tx('Edit your character', 'עריכת הדמות') : tx('Create your character', 'צור את הדמות שלך')}</Text>
            <Pressable onPress={() => { setLook(randomLook()); sfx.pop(); setPose('cheer'); setTimeout(() => setPose('stand'), 900); }} hitSlop={10} accessibilityRole="button"
              accessibilityLabel={tx('Random look', 'מראה אקראי')} style={[roundBtn(), { backgroundColor: C.sun }]}>
              <Text style={{ fontSize: 18 }}>🎲</Text>
            </Pressable>
          </View>
          {/* the preview on a little stage */}
          <Pressable onPress={() => { setBack(b => !b); sfx.tap(); }} accessibilityRole="button" accessibilityLabel={tx('Turn around', 'להסתובב')}
            style={{ alignItems: 'center', justifyContent: 'flex-end', height: previewH + 34 }}>
            <View style={{ position: 'absolute', bottom: 12, width: 190, height: 46, borderRadius: 100, backgroundColor: C.sun, borderWidth: 3, borderColor: C.line }} />
            <View style={{ position: 'absolute', bottom: 22, width: 130, height: 22, borderRadius: 100, backgroundColor: 'rgba(43,27,110,0.18)' }} />
            <View style={{ zIndex: 2, marginBottom: 26 }}><AvatarCanvas look={look} w={Math.round(previewH * 0.72)} h={previewH} pose={pose} animate back={back} mood="happy" /></View>
          </Pressable>
          <Text style={{ fontFamily: F.black, fontSize: 18, color: C.ink, textAlign: 'center', marginTop: 2 }}>{name}</Text>
          <Text style={{ fontFamily: F.bold, fontSize: 12, color: C.soft, textAlign: 'center' }}>{tx('Tap the character to turn around', 'הקש על הדמות כדי שתסתובב')}</Text>
          {/* categories */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginTop: 10 }} contentContainerStyle={{ paddingHorizontal: 14, gap: 8 }}>
            {cats.map(c => {
              const on = c.key === cat.key;
              return (
                <Pressable key={c.key} onPress={() => { setCat(c); sfx.tap(); }} accessibilityRole="tab" accessibilityState={{ selected: on }}
                  style={{ paddingVertical: 9, paddingHorizontal: 15, borderRadius: 999, borderWidth: 2.5, borderColor: C.line, backgroundColor: on ? C.deep : C.white }}>
                  <Text style={{ fontFamily: F.black, fontSize: 14, color: on ? C.sun : C.ink }}>{tx(c.en, c.he)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {cat.colors && cat.colors.map((col, i) => {
              const on = look[cat.key] === i;
              return (
                <Pressable key={col} onPress={() => set(cat.key, i)} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={`${tx(cat.en, cat.he)} ${i + 1}`}
                  style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: col, borderWidth: on ? 5 : 3, borderColor: on ? C.sun : C.line, transform: [{ scale: on ? 1.08 : 1 }] }} />
              );
            })}
            {cat.styles && cat.styles.map(st => {
              const on = look[cat.key] === st;
              const v = { ...look, [cat.key]: st } as Look;
              return (
                <Pressable key={st} onPress={() => set(cat.key, st)} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={st}
                  style={{ width: 82, height: 82, borderRadius: 22, backgroundColor: on ? C.sun : C.white, borderWidth: 3, borderColor: C.line, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
                  <AvatarCanvas look={v} w={76} h={76} bust />
                </Pressable>
              );
            })}
          </ScrollView>
          <View style={{ padding: 16 }}>
            <Pressable onPress={() => { sfx.unlock(); onSave(look); }} accessibilityRole="button"
              style={({ pressed }) => [{ backgroundColor: C.mint, borderRadius: 22, paddingVertical: 16, alignItems: 'center', borderWidth: 3, borderColor: C.line,
                shadowColor: C.line, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0 }, pressed && { transform: [{ translateY: 3 }] }]}>
              <Text style={{ fontFamily: F.black, fontSize: 19, color: C.onBright }}>{tx("That's me! Let's go", 'זה אני! יאללה')}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const roundBtn = () => ({ width: 42, height: 42, borderRadius: 21, borderWidth: 2.5, borderColor: C.line, backgroundColor: C.white, alignItems: 'center' as const, justifyContent: 'center' as const });

/* ------------------------------------------------------------------ the world */

type Av = {
  x: number; y: number; path: [number, number][]; pose: Pose; back: boolean; face: 1 | -1; spot: string | null; until: number;
  speech: { text: string; until: number } | null; jump: number; command: number; mood?: Mood; wake: number; stepAt: number;
};
type Bubble = { x: number; y: number; born: number; kind: 'cash' | 'xp' | 'drink' | 'idea' | 'heart'; popped: number; vx: number };
type Part = { x: number; y: number; vx: number; vy: number; born: number; life: number; col: string; size: number; kind: 'confetti' | 'spark' | 'drop' | 'coin' };

const SCENES: SceneId[] = ['home', 'work', 'bar', 'garage'];
const SPEED = 1.9;

const LABELS: Record<string, [string, string]> = {
  books: ['Economics books 📚', 'ספרי כלכלה 📚'], desk: ['Your desk', 'השולחן שלך'], chair: ['Gaming chair', 'כיסא גיימינג'], laptop: ['Markets are open 📈', 'השווקים פתוחים 📈'],
  monitor: ['Second screen for trading', 'מסך שני למסחר'], bed: ['Bed. Between midnight and 6 you sleep here 😴', 'מיטה. בין חצות ל-6 ישנים כאן 😴'],
  lamp: ['Night lamp', 'מנורת לילה'], floorlamp: ['Floor lamp', 'מנורה עומדת'], sofa: ['Comfy sofa 🛋️', 'ספה נוחה 🛋️'], tv: ['Game time 🎮', 'זמן משחק 🎮'],
  aquarium: ['You fed the fish 🐠', 'האכלת את הדגים 🐠'], plant: ['Watered 💧', 'השקית 💧'], trophy: ['The trophy for ₪50,000 saved 🏆', 'הגביע על ₪50,000 בחיסכון 🏆'],
  bench: ['Test bench', 'עמדת בדיקות'], tester: ['Harness test: PASS ✓', 'בדיקת רתמה: PASS ✓'], bins: ['Connector bins', 'מגירות מחברים'], drum: ['Cable drum', 'תוף כבלים'],
  extinguisher: ['Safety first 🧯', 'בטיחות קודם כל 🧯'], cart: ['Parts cart', 'עגלת חלקים'], lamp2: ['Magnifier lamp 🔍', 'מנורת זכוכית מגדלת 🔍'],
  counter: ['The bar', 'הבר'], backbar: ['Fridges', 'מקררים'], stool: ['Bar stool', 'כיסא בר'], cocktail: ['Cosmopolitan 🍸', 'קוסמופוליטן 🍸'], beer: ['Cold beer 🍺', 'בירה קרה 🍺'],
  toolbox: ['Tool chest 🧰', 'ארגז כלים 🧰'], tires: ['Spare tires', 'צמיגים רזרביים'], boxes: ['Storage', 'מחסן'],
};

function useStats(s: SimStore) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return { stats: useMemo(() => simStats(s, now), [s, Math.floor(now / 5000)]), now }; // eslint-disable-line react-hooks/exhaustive-deps
}

function World({ s, look, onClose, onEdit }: { s: SimStore; look: Look; onClose: () => void; onEdit: () => void }) {
  const { stats } = useStats(s);
  const ins = useSafeAreaInsets();
  const live = stats.live;
  const [scene, setScene] = useState<SceneId>(live ? live.scene : 'home');
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [sheet, setSheet] = useState(false);
  const [zoomed, setZoomed] = useState(true);
  const fresh = UNLOCKS.filter(u => qualifies(u, stats) && !s.sim.seen.includes(u.id));
  const [celebrate, setCelebrate] = useState(fresh.length > 0);
  const hide = s.settings.privacy;
  const M = (n: number) => (hide ? '•••' : money(n));
  const ref = useRef<HTMLCanvasElement | null>(null);
  const seen = useMemo(() => new Set(s.sim.seen), [s.sim.seen]);
  const workJob = s.jobs.find(j => !/\bbar\b|בר/i.test(j.name)) ?? s.jobs[0];

  useEffect(() => { setSfx(s.settings.music); return () => engineOff(); }, [s.settings.music]);

  // Live engine state lives in a ref; the canvas loop reads it every frame.
  const eng = useRef({
    av: { x: 4.2, y: 4.6, path: [], pose: 'stand', back: false, face: 1, spot: null, until: 0, speech: null, jump: 0, command: 0, wake: 0, stepAt: 0 } as Av,
    bubbles: [] as Bubble[], parts: [] as Part[], hits: [] as { id: string; x0: number; y0: number; x1: number; y1: number }[],
    avBox: null as null | { x0: number; y0: number; x1: number; y1: number },
    cam: { f: 0, fx: 4, fy: 4 }, zoom: true,
    carOn: false, puffs: [] as Puff[], tvOn: true, lastBubble: 0, lastPuff: 0, hot: null as string | null,
    v: null as V | null, scene: scene as SceneId, stats, seen, t0: performance.now(),
  });
  eng.current.stats = stats; eng.current.seen = seen; eng.current.scene = scene;

  // Put the avatar in its place whenever the room changes.
  useEffect(() => {
    const e = eng.current, av = e.av, sp = Object.values(SPOTS[scene])[0];
    if (sp) { av.x = sp.x + (scene === 'home' ? 0 : 0); av.y = sp.y; av.path = []; av.spot = Object.keys(SPOTS[scene])[0]; av.pose = sp.pose; av.back = !!sp.back; av.face = sp.face ?? 1; av.until = 0; }
    if (scene === 'home') { av.x = 4.3; av.y = 4.9; av.spot = 'center'; av.pose = 'wave'; av.back = false; av.until = (performance.now() - e.t0) / 1000 + 2.5; }
    if (scene !== 'garage' && e.carOn) { e.carOn = false; engineOff(); }
  }, [scene]);

  const avatarHere = (sc: SceneId) => (live ? live.scene === sc : sc === 'home' || sc === 'garage');

  useEffect(() => {
    if (!WEB) return;
    const cv = ref.current; if (!cv || !size.w) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    cv.width = Math.round(size.w * dpr); cv.height = Math.round(size.h * dpr);
    const c = cv.getContext('2d'); if (!c) return;
    let raf = 0, last = performance.now();
    const W = size.w, H = size.h;
    const u0 = Math.min((W * 0.94) / (16 * K), H / 13.4);
    const frame = () => {
      const e = eng.current, nowMs = performance.now(), t = (nowMs - e.t0) / 1000, dt = Math.min(0.05, (nowMs - last) / 1000); last = nowMs;
      const d = new Date(), hour = d.getHours() + d.getMinutes() / 60;
      const sc = e.scene, here = avatarHere(sc), av = e.av;
      const sleeping = sc === 'home' && here && (hour < 6) && t > av.wake;
      // the camera eases between the whole room and a close view that follows the avatar
      const cam = e.cam, k1 = 1 - Math.exp(-dt * 3.2);
      const want = e.zoom && here ? 1 : 0;
      const [tfx, tfy] = sleeping ? [1.2, 6.4] : here ? [av.x, av.y] : [4, 4];
      cam.f += (want - cam.f) * k1; cam.fx += (tfx - cam.fx) * k1; cam.fy += (tfy - cam.fy) * k1;
      const f = cam.f, u = u0 * (1 + 0.62 * f);
      const Fx = 4 + (cam.fx - 4) * f, Fy = 4 + (cam.fy - 4) * f, Fz = 1.1 * f;
      const Sy = (H / 2 + 1.9 * u0) * (1 - f) + H * 0.6 * f;
      const v: V = { c, u, ox: W / 2 - (Fx - Fy) * K * u, oy: Sy - (Fx + Fy) * 0.5 * u + Fz * u, t, hits: [], line: 'rgba(28,16,74,0.62)', lw: Math.max(1, u * 0.045) };
      e.v = v;

      // move the avatar
      if (here && !sleeping) stepAvatar(e, sc, t, dt, hour);

      // background behind the room
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const night = sc === 'bar' ? 0.7 : sc === 'work' ? 0 : nightness(hour);
      const g = c.createLinearGradient(0, 0, 0, H);
      const dark = isDark();
      const top = night > 0.5 || dark ? (sc === 'bar' ? '#1C1440' : '#1E1650') : sc === 'work' ? '#EEF3FB' : sc === 'bar' ? '#2A2060' : '#F6F2FF';
      const bot = night > 0.5 || dark ? '#0D0929' : sc === 'work' ? '#D2DCEE' : sc === 'bar' ? '#140E33' : '#DCD1FF';
      g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H);

      const s0 = u / 24;
      const drawAv = () => {
        const [sx, sy] = P(v, av.x, av.y, 0);
        const jump = av.jump > t ? Math.sin(((av.jump - t) / 0.6) * Math.PI) * 14 * s0 : 0;
        const opts: AvatarOpts = { x: sx, y: sy - jump, s: s0, pose: av.pose, t, back: av.back, face: av.face, mood: av.mood, line: '#24165E' };
        drawAvatar(c, look, opts);
        e.avBox = { x0: sx - 18 * s0, y0: sy - 80 * s0, x1: sx + 18 * s0, y1: sy + 4 * s0 };
      };
      const drawHead = (x: number, y: number, s: number) => {
        c.save(); c.translate(x, y); c.rotate(-1.05); c.beginPath(); c.arc(0, 0, 19 * s, 0, 7); c.clip();
        drawAvatar(c, look, { x: 0, y: 56 * s, s, mood: 'sleepy', shadow: false, line: '#24165E', t: 0 }); c.restore();
        c.fillStyle = '#FFFFFF'; c.strokeStyle = '#2B1B6E'; c.lineWidth = 3; c.font = `900 ${Math.round(14 * s * 1.6)}px Rubik_900Black, Rubik, sans-serif`;
        for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); c.globalAlpha = 1 - k; const zx = x + 14 * s + k * 26 * s, zy = y - 24 * s - k * 46 * s; c.strokeText('z', zx, zy); c.fillText('z', zx, zy); }
        c.globalAlpha = 1;
        e.avBox = { x0: x - 22 * s, y0: y - 30 * s, x1: x + 22 * s, y1: y + 12 * s };
      };
      (e as { avBox: unknown }).avBox = null;
      DRAW[sc](v, {
        t, hour, has: id => e.seen.has(id), carOn: e.carOn, carT: 0, puffs: e.puffs, history: Object.keys(s.profile.history).sort().map(k => s.profile.history[k]),
        jobName: (live?.job ?? workJob)?.name ?? 'Work', hot: e.hot, tvOn: e.tvOn,
        avatar: here ? { x: av.x, y: av.y, draw: drawAv, sleeping, drawHead } : null,
      }, W, H);
      e.hits = v.hits;

      // exhaust puffs while the engine runs
      if (e.carOn && t - e.lastPuff > 0.22) { e.lastPuff = t; e.puffs.push({ x: 1.5, y: 3.5 + Math.random() * 0.2, z: 0.32, r: 0.1 + Math.random() * 0.06, born: t }); e.puffs = e.puffs.filter(p => t - p.born < 1.7); }

      // bubbles of progress while working, like a game studio's points
      if (here && !sleeping && e.avBox && t - e.lastBubble > (live && live.scene === sc ? 1.35 : 4.5)) {
        const working = live && live.scene === sc;
        const atDesk = sc === 'home' && av.spot === 'desk' && !av.path.length;
        if (working || atDesk) {
          e.lastBubble = t;
          const kinds: Bubble['kind'][] = working ? (sc === 'bar' ? ['cash', 'drink', 'heart'] : ['cash', 'xp', 'xp']) : ['idea', 'xp'];
          e.bubbles.push({ x: (e.avBox.x0 + e.avBox.x1) / 2, y: e.avBox.y0 + 4, born: t, kind: kinds[Math.floor(Math.random() * kinds.length)], popped: 0, vx: (Math.random() - 0.5) * 30 });
        }
      }
      drawBubbles(c, e, t, u);
      drawParts(c, e, t, dt);
      if (here && av.speech && av.speech.until > t && e.avBox) drawSpeech(c, av.speech.text, (e.avBox.x0 + e.avBox.x1) / 2, e.avBox.y0 - 6, W, u, av.speech.until - t);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const vis = () => { if (document.hidden) cancelAnimationFrame(raf); else { last = performance.now(); raf = requestAnimationFrame(frame); } };
    document.addEventListener('visibilitychange', vis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, size.h, look, live?.scene, s.profile.history]);

  const say = (text: string, secs = 3.2) => { const e = eng.current, t = (performance.now() - e.t0) / 1000; e.av.speech = { text, until: t + secs }; };
  const showToast = (text: string) => setToast({ text, key: Date.now() });
  useEffect(() => { if (!toast) return; const k = setTimeout(() => setToast(null), 2600); return () => clearTimeout(k); }, [toast]);

  const burst = (x: number, y: number, kind: Part['kind'], n = 14) => {
    const e = eng.current, t = (performance.now() - e.t0) / 1000;
    const cols = kind === 'drop' ? ['#6EC8FF', '#B7F0FF'] : kind === 'coin' ? ['#FFC933', '#FFE08A'] : ['#FFC933', '#FF5C5C', '#19D3A2', '#4DA3FF', '#FF7AC6'];
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 140; e.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, born: t, life: 0.9 + Math.random() * 0.6, col: cols[i % cols.length], size: 3 + Math.random() * 4, kind }); }
  };

  const walkTo = (x: number, y: number, spot: string | null = null) => {
    const e = eng.current, av = e.av, t = (performance.now() - e.t0) / 1000;
    av.path = route(scene, av.x, av.y, x, y); av.spot = spot; av.command = t + 14; av.until = t + 14;
  };

  const onTap = (ev: { clientX: number; clientY: number }) => {
    const cv = ref.current, e = eng.current; if (!cv || !e.v) return;
    const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, t = (performance.now() - e.t0) / 1000;
    // bubbles first
    for (const b of e.bubbles) {
      if (b.popped) continue;
      const age = t - b.born, bx = b.x + b.vx * age * 0.4 + Math.sin(age * 3 + b.born) * 6, by = b.y - age * 46;
      if (Math.hypot(bx - x, by - y) < 22) { b.popped = t; sfx.pop(); burst(bx, by, 'spark', 10); return; }
    }
    if (e.avBox && x >= e.avBox.x0 && x <= e.avBox.x1 && y >= e.avBox.y0 && y <= e.avBox.y1) {
      const av = e.av;
      if (scene === 'home' && new Date().getHours() < 6 && t > av.wake) { av.wake = t + 90; say(tx('Huh? Just five more minutes… 😴', 'מה? עוד חמש דקות… 😴')); return; }
      const ls = lines(e.stats, s.settings.name, new Date().getHours(), hide, money);
      say(ls[Math.floor(Math.random() * ls.length)]); av.jump = t + 0.6; sfx.hello();
      if (!av.path.length) { const prev = av.pose; av.pose = 'cheer'; setTimeout(() => { if (av.pose === 'cheer') av.pose = prev === 'cheer' ? 'stand' : prev; }, 1200); }
      return;
    }
    for (let i = e.hits.length - 1; i >= 0; i--) {
      const h = e.hits[i];
      if (x >= h.x0 && x <= h.x1 && y >= h.y0 && y <= h.y1) { item(h.id, x, y); return; }
    }
    if (!avatarHere(scene)) return;
    const [fx, fy] = toFloor(e.v, x, y);
    if (fx > 0.35 && fx < RX - 0.3 && fy > 0.35 && fy < RY - 0.3 && !blocked(scene, fx, fy)) { walkTo(fx, fy); sfx.step(); }
  };

  const item = (id: string, x: number, y: number) => {
    const e = eng.current;
    const L = LABELS[id];
    switch (id) {
      case 'car':
        e.carOn = !e.carOn;
        if (e.carOn) { engineOn(); showToast(tx('Vroom! Black Ford Focus Sport, 2012, 1.6 🏁', 'ברררום! פורד פוקוס ספורט שחורה, 2012, 1.6 🏁')); e.av.jump = (performance.now() - e.t0) / 1000 + 0.6; }
        else { engineOff(); showToast(tx('Engine off', 'המנוע כבוי')); }
        return;
      case 'tv': e.tvOn = !e.tvOn; sfx.tap(); if (e.tvOn && e.seen.has('sofa') && avatarHere('home')) walkTo(SPOTS.home.sofa.x, SPOTS.home.sofa.y, 'sofa'); showToast(e.tvOn ? tx(L[0], L[1]) : tx('TV off', 'הטלוויזיה כבויה')); return;
      case 'laptop': case 'desk': case 'chair': case 'monitor': if (avatarHere('home')) walkTo(SPOTS.home.desk.x, SPOTS.home.desk.y, 'desk'); break;
      case 'aquarium': sfx.splash(); burst(x, y, 'drop', 12); break;
      case 'plant': sfx.splash(); burst(x, y, 'drop', 10); break;
      case 'piggy': sfx.coin(); burst(x, y, 'coin', 12); showToast(tx(`Saved so far: ${M(e.stats.saved)} 🐷`, `נחסך עד עכשיו: ${M(e.stats.saved)} 🐷`)); return;
      case 'tipjar': sfx.coin(); burst(x, y, 'coin', 12); showToast(tx('Tips go in the jar 🫙', 'הטיפים נכנסים לצנצנת 🫙')); return;
      case 'tester': sfx.coin(); break;
      case 'bed': if (avatarHere('home')) walkTo(1.9, 4.9, 'bedside'); break;
      default: sfx.tap();
    }
    if (L) showToast(tx(L[0], L[1]));
  };

  const goodNews = () => {
    sfx.unlock();
    const cv = ref.current; if (cv) { const r = cv.getBoundingClientRect(); for (let i = 0; i < 4; i++) burst(r.width * (0.2 + i * 0.2), r.height * 0.35, 'confetti', 22); }
    s.commitSim({ ...s.sim, seen: [...new Set([...s.sim.seen, ...fresh.map(f => f.id)])] });
    setCelebrate(false);
  };

  const tabs: { id: SceneId; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: tx('Home', 'בית') },
    { id: 'work', icon: '🔧', label: workJob?.name?.slice(0, 10) || tx('Work', 'עבודה') },
    { id: 'bar', icon: '🍸', label: tx('Bar', 'בר') },
    { id: 'garage', icon: '🚗', label: tx('Garage', 'מוסך') },
  ];
  const unlockedCount = UNLOCKS.filter(u => seen.has(u.id)).length;
  const absent = !avatarHere(scene);

  return (
    <Modal transparent={false} animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: isDark() ? '#0D0929' : '#EDE7FF', alignItems: 'center', paddingTop: ins.top, paddingBottom: ins.bottom }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480 }}>
          {/* top: level, money, stats */}
          <View style={{ paddingHorizontal: 12, paddingTop: 10, gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Pressable onPress={() => { engineOff(); onClose(); }} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx('Close the world', 'סגור את העולם')} style={roundBtn()}>
                <Text style={{ fontFamily: F.black, fontSize: 18, color: C.ink }}>✕</Text>
              </Pressable>
              <View style={[hudPill(), { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 }]}>
                <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: C.sun, borderWidth: 2.5, borderColor: C.line, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: F.black, fontSize: 15, color: C.onBright }}>{stats.level}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: F.black, fontSize: 14, color: C.ink }} numberOfLines={1}>{stats.title}</Text>
                  <View style={{ height: 7, borderRadius: 4, backgroundColor: C.track, marginTop: 4, overflow: 'hidden' }}>
                    <View style={{ width: `${stats.frac * 100}%`, height: '100%', backgroundColor: C.mint }} />
                  </View>
                </View>
              </View>
              <View style={[hudPill(), { backgroundColor: live ? C.mint : C.white }]}>
                <Text style={{ fontFamily: F.black, fontSize: 15, color: live ? C.onBright : C.ink }}>{live ? `+${M(stats.todayPay)}` : compact(stats.monthPay, hide)}</Text>
                <Text style={{ fontFamily: F.bold, fontSize: 10, color: live ? C.onBright : C.soft }}>{live ? tx('today', 'היום') : tx('this month', 'החודש')}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Chip icon="⏱" big={`${Math.round(stats.monthHours)}${tx('h', ' ש׳')}`} small={tx('this month', 'החודש')} />
              <Chip icon="💰" big={hide ? '•••' : `${stats.goal ? Math.min(100, Math.round((stats.saved / stats.goal) * 100)) : 0}%`} small={tx('of goal', 'מהיעד')} />
              <Chip icon="📈" big={compact(stats.invested, hide)} small={stats.invested ? (stats.gain >= 0 ? tx('in the green', 'בירוק') : tx('in the red', 'באדום')) : tx('invested', 'מושקע')} tint={stats.invested ? (stats.gain >= 0 ? C.mint : C.coral) : undefined} />
              <Chip icon="🔥" big={String(stats.streak)} small={tx('day streak', 'ימים ברצף')} />
            </View>
          </View>

          {/* the room */}
          <View style={{ flex: 1, marginTop: 6 }} onLayout={ev => setSize({ w: Math.round(ev.nativeEvent.layout.width), h: Math.round(ev.nativeEvent.layout.height) })}>
            {WEB && size.w > 0 && (
              <canvas ref={ref} onPointerDown={ev => onTap(ev)} style={{ width: size.w, height: size.h, display: 'block', touchAction: 'manipulation', cursor: 'pointer' }} />
            )}
            <Pressable onPress={() => { sfx.tap(); eng.current.zoom = !eng.current.zoom; setZoomed(eng.current.zoom); }} accessibilityRole="button"
              accessibilityLabel={zoomed ? tx('Show the whole room', 'הצג את כל החדר') : tx('Zoom in', 'זום פנימה')}
              style={[roundBtn(), { position: 'absolute', top: 8, [isHe() ? 'left' : 'right']: 10, backgroundColor: zoomed ? C.white : C.sun }]}>
              <Text style={{ fontSize: 17 }}>{zoomed ? '🏠' : '🔍'}</Text>
            </Pressable>
            {absent && (
              <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 14, alignItems: 'center' }}>
                <View style={[hudPill(), { paddingVertical: 10, paddingHorizontal: 16, maxWidth: 320, alignItems: 'center' }]}>
                  <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink, textAlign: 'center' }}>
                    {live ? tx(`You're at ${live.job.name} right now`, `אתה ב${live.job.name} עכשיו`) : tx("You're not here right now", 'אתה לא כאן עכשיו')}
                  </Text>
                  <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.soft, textAlign: 'center', marginTop: 2 }}>
                    {live ? tx('Tap to go there', 'הקש כדי לעבור לשם') : tx('Clock in and you appear here, earning bubbles.', 'החתם כניסה ותופיע כאן, עם בועות של נקודות.')}
                  </Text>
                  {live && (
                    <Pressable onPress={() => { sfx.tap(); setScene(live.scene); }} accessibilityRole="button" style={{ marginTop: 8, backgroundColor: C.mint, borderRadius: 999, paddingVertical: 7, paddingHorizontal: 16, borderWidth: 2.5, borderColor: C.line }}>
                      <Text style={{ fontFamily: F.black, fontSize: 14, color: C.onBright }}>{tx('Go there', 'עבור לשם')}</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            )}
            {toast && (
              <View key={toast.key} pointerEvents="none" style={{ position: 'absolute', top: 58, left: 0, right: 0, alignItems: 'center' }}>
                <View style={[hudPill(), { backgroundColor: C.deep, paddingVertical: 9, paddingHorizontal: 16 }]}>
                  <Text style={{ fontFamily: F.black, fontSize: 14, color: C.sun, textAlign: 'center' }}>{toast.text}</Text>
                </View>
              </View>
            )}
          </View>

          {/* rooms and actions */}
          <View style={{ paddingHorizontal: 12, paddingBottom: 14, gap: 8 }}>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {tabs.map(tb => {
                const on = tb.id === scene, isLive = live?.scene === tb.id;
                return (
                  <Pressable key={tb.id} onPress={() => { sfx.tap(); setScene(tb.id); }} accessibilityRole="tab" accessibilityState={{ selected: on }}
                    style={{ flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 18, borderWidth: 2.5, borderColor: C.line, backgroundColor: on ? C.sun : C.white }}>
                    <Text style={{ fontSize: 20 }}>{tb.icon}</Text>
                    <Text style={{ fontFamily: F.black, fontSize: 12, color: on ? C.onBright : C.ink }} numberOfLines={1}>{tb.label}</Text>
                    {isLive && <View style={{ position: 'absolute', top: 5, right: 6, width: 10, height: 10, borderRadius: 5, backgroundColor: C.coral, borderWidth: 2, borderColor: C.line }} />}
                  </Pressable>
                );
              })}
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable onPress={() => { sfx.tap(); setSheet(true); }} accessibilityRole="button" style={[bigBtn(), { flex: 1.3, backgroundColor: C.deep }]}>
                <Text style={{ fontFamily: F.black, fontSize: 15, color: C.sun }}>{tx(`Upgrades ${unlockedCount}/${UNLOCKS.length}`, `שדרוגים ${unlockedCount}/${UNLOCKS.length}`)}</Text>
              </Pressable>
              <Pressable onPress={() => { sfx.tap(); engineOff(); onEdit(); }} accessibilityRole="button" style={[bigBtn(), { flex: 1 }]}>
                <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>{tx('Edit character', 'עריכת דמות')}</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {sheet && <Upgrades stats={stats} seen={seen} onClose={() => setSheet(false)} M={M} />}
        {celebrate && fresh.length > 0 && (
          <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(13,9,41,0.55)', alignItems: 'center', justifyContent: 'center', padding: 24 } as object}>
            <View style={{ backgroundColor: C.white, borderRadius: 30, borderWidth: 3, borderColor: C.line, padding: 20, width: '100%', maxWidth: 360, alignItems: 'center',
              shadowColor: C.line, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 1, shadowRadius: 0 }}>
              <Text style={{ fontSize: 44 }}>🎉</Text>
              <Text style={{ fontFamily: F.black, fontSize: 24, color: C.ink, textAlign: 'center', marginTop: 4 }}>{s.sim.seen.length ? tx('New in your world!', 'חדש בעולם שלך!') : tx('Welcome to your world!', 'ברוך הבא לעולם שלך!')}</Text>
              <Text style={{ fontFamily: F.medium, fontSize: 14, color: C.soft, textAlign: 'center', marginTop: 4 }}>{tx('Your real progress unlocked:', 'ההתקדמות האמיתית שלך פתחה:')}</Text>
              <View style={{ marginTop: 12, gap: 8, alignSelf: 'stretch' }}>
                {fresh.map(f => (
                  <View key={f.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: C.lilac, borderRadius: 16, padding: 10 }}>
                    <Text style={{ fontSize: 26 }}>{f.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>{tx(f.en, f.he)}</Text>
                      <Text style={{ fontFamily: F.medium, fontSize: 12, color: C.soft }}>{tx(f.needEn, f.needHe)} ✓</Text>
                    </View>
                  </View>
                ))}
              </View>
              <Pressable onPress={goodNews} accessibilityRole="button" style={[bigBtn(), { alignSelf: 'stretch', marginTop: 16, backgroundColor: C.mint }]}>
                <Text style={{ fontFamily: F.black, fontSize: 17, color: C.onBright }}>{tx('Put it in my room', 'שים את זה בחדר שלי')}</Text>
              </Pressable>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
}

// Short money for tight spots: ₪14K instead of ₪14,000.
function compact(n: number, hide: boolean) {
  if (hide) return '•••';
  const str = money(n), sym = str[0], num = Number(str.slice(1).replace(/,/g, ''));
  if (!Number.isFinite(num) || num < 1000) return str;
  return `${sym}${num >= 10000 ? Math.round(num / 1000) : (num / 1000).toFixed(1)}K`;
}
const hudPill = () => ({ backgroundColor: C.white, borderRadius: 18, borderWidth: 2.5, borderColor: C.line, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' as const });
const bigBtn = () => ({ backgroundColor: C.white, borderRadius: 18, borderWidth: 2.5, borderColor: C.line, paddingVertical: 12, alignItems: 'center' as const,
  shadowColor: C.line, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 1, shadowRadius: 0 });

function Chip({ icon, big, small, tint }: { icon: string; big: string; small: string; tint?: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: C.white, borderRadius: 16, borderWidth: 2.5, borderColor: C.line, paddingVertical: 6, alignItems: 'center' }}>
      <Text style={{ fontFamily: F.black, fontSize: 14, color: C.ink }} numberOfLines={1}>{icon} {big}</Text>
      <Text style={{ fontFamily: F.bold, fontSize: 10, color: tint ?? C.soft }} numberOfLines={1}>{small}</Text>
    </View>
  );
}

function Upgrades({ stats, seen, onClose, M }: { stats: Stats; seen: Set<string>; onClose: () => void; M: (n: number) => string }) {
  return (
    <View style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(13,9,41,0.5)', justifyContent: 'flex-end' } as object}>
      <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel={tx('Close', 'סגור')} />
      <View style={{ backgroundColor: C.lilac, borderTopLeftRadius: 30, borderTopRightRadius: 30, borderTopWidth: 3, borderColor: C.line, maxHeight: '78%', width: '100%', maxWidth: 480, alignSelf: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', padding: 18, paddingBottom: 6 }}>
          <Text style={{ flex: 1, fontFamily: F.black, fontSize: 22, color: C.ink }}>{tx('Room upgrades', 'שדרוגים לחדר')}</Text>
          <Pressable onPress={onClose} style={[bigBtn(), { paddingVertical: 8, paddingHorizontal: 16, backgroundColor: C.sun }]} accessibilityRole="button">
            <Text style={{ fontFamily: F.black, fontSize: 15, color: C.onBright }}>{tx('Done', 'סיום')}</Text>
          </Pressable>
        </View>
        <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.soft, paddingHorizontal: 18 }}>{tx('Each one opens from your real hours, savings and investments.', 'כל שדרוג נפתח מהשעות, החיסכון וההשקעות האמיתיים שלך.')}</Text>
        <ScrollView contentContainerStyle={{ padding: 14, gap: 8 }}>
          {UNLOCKS.map(u => {
            const [a, b] = u.prog(stats), done = seen.has(u.id), ready = a >= b;
            const moneyish = ['piggy', 'sofa', 'trophy', 'neon', 'wallscreen'].includes(u.id);
            return (
              <View key={u.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: done ? C.white : C.field2, borderRadius: 18, borderWidth: 2.5, borderColor: done ? C.line : C.track, padding: 10, opacity: done || ready ? 1 : 0.92 }}>
                <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: done ? C.sun : C.track, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 24, opacity: done ? 1 : 0.5 }}>{done ? u.icon : '🔒'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>{tx(u.en, u.he)} {done ? '✓' : ''}</Text>
                  <Text style={{ fontFamily: F.medium, fontSize: 12, color: C.soft }}>{tx(u.needEn, u.needHe)}</Text>
                  {!done && (
                    <>
                      <View style={{ height: 7, borderRadius: 4, backgroundColor: C.track, marginTop: 5, overflow: 'hidden' }}>
                        <View style={{ width: `${Math.min(100, (a / b) * 100)}%`, height: '100%', backgroundColor: ready ? C.mint : C.sun }} />
                      </View>
                      <Text style={{ fontFamily: F.bold, fontSize: 11, color: C.soft, marginTop: 2 }}>
                        {ready ? tx('Ready: open the world to unlock', 'מוכן: היכנס לעולם כדי לפתוח') : moneyish ? `${M(a)} / ${M(b)}` : `${Math.floor(a * 10) / 10} / ${b}`}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ movement, bubbles and effects */

function blocked(sc: SceneId, x: number, y: number) {
  return BLOCKS[sc].some(([bx, by, bw, bd]) => x > bx - 0.25 && x < bx + bw + 0.25 && y > by - 0.25 && y < by + bd + 0.25);
}
function segBlocked(sc: SceneId, x0: number, y0: number, x1: number, y1: number) {
  for (let i = 1; i < 12; i++) { const k = i / 12; if (blocked(sc, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k)) return true; }
  return false;
}
// A short route that goes around furniture through a few open waypoints.
function route(sc: SceneId, x0: number, y0: number, x1: number, y1: number): [number, number][] {
  if (!segBlocked(sc, x0, y0, x1, y1)) return [[x1, y1]];
  const ways: [number, number][] = [[4.3, 4.6], [4.6, 2.4], [2.2, 4.3], [6.2, 3.6], [3.2, 6.6], [6.8, 6.6], [1.4, 2.4]].filter(([a, b]) => !blocked(sc, a, b)) as [number, number][];
  for (const w of ways) if (!segBlocked(sc, x0, y0, w[0], w[1]) && !segBlocked(sc, w[0], w[1], x1, y1)) return [w, [x1, y1]];
  for (const a of ways) for (const b of ways) if (!segBlocked(sc, x0, y0, a[0], a[1]) && !segBlocked(sc, a[0], a[1], b[0], b[1]) && !segBlocked(sc, b[0], b[1], x1, y1)) return [a, b, [x1, y1]];
  return [[x1, y1]];
}

type Eng = { av: Av; stats: Stats; seen: Set<string> };
function stepAvatar(e: Eng, sc: SceneId, t: number, dt: number, hour: number) {
  const av = e.av;
  if (av.path.length) {
    const [tx0, ty0] = av.path[0], dx = tx0 - av.x, dy = ty0 - av.y, dist = Math.hypot(dx, dy);
    if (dist < 0.05) { av.path.shift(); }
    else {
      const step = Math.min(dist, SPEED * dt); av.x += (dx / dist) * step; av.y += (dy / dist) * step;
      av.pose = 'walk'; av.back = dx + dy < 0; av.face = dx - dy >= 0 ? 1 : -1;
      if (t > av.stepAt) { av.stepAt = t + 0.28; }
    }
    if (!av.path.length) {
      const sp = av.spot ? SPOTS[sc][av.spot] : null;
      if (sp) { av.x = sp.x; av.y = sp.y; av.pose = sp.pose; av.back = !!sp.back; if (sp.face) av.face = sp.face; }
      else { av.pose = 'stand'; av.back = false; }
      if (av.spot === 'center') { av.pose = 'wave'; }
    }
    return;
  }
  if (t < av.until) return;
  const live = e.stats.live;
  // at work, go back to the bench or the bar after wandering off
  if (live && live.scene === sc) {
    const [key, sp] = Object.entries(SPOTS[sc])[0];
    if (av.spot !== key) { av.path = route(sc, av.x, av.y, sp.x, sp.y); av.spot = key; }
    av.until = t + 6; return;
  }
  if (sc === 'garage') { av.until = t + 8; if (av.pose === 'wave') av.pose = 'stand'; return; }
  if (sc !== 'home') return;
  // at home, pick something to do
  const opts = Object.entries(SPOTS.home).filter(([k, sp]) => (!sp.need || e.seen.has(sp.need)) && k !== av.spot);
  const total = opts.reduce((a, [, sp]) => a + (sp.w ?? 1), 0);
  let r = Math.random() * total, pick: [string, Spot] = opts[0];
  for (const o of opts) { r -= o[1].w ?? 1; if (r <= 0) { pick = o; break; } }
  const [key, sp] = pick;
  av.spot = key; av.path = route(sc, av.x, av.y, sp.x, sp.y);
  av.until = t + (key === 'desk' ? 14 + Math.random() * 10 : 6 + Math.random() * 6);
  void hour;
}

const BUBBLE: Record<Bubble['kind'], { col: string; ring: string; txt: string }> = {
  cash: { col: '#FFC933', ring: '#E0A400', txt: '₪' }, xp: { col: '#19D3A2', ring: '#0E9C77', txt: 'XP' }, drink: { col: '#FF7AC6', ring: '#D84E9E', txt: '🍸' },
  idea: { col: '#4DA3FF', ring: '#2D7FD6', txt: '💡' }, heart: { col: '#FF5C5C', ring: '#D43A3A', txt: '♥' },
};
function drawBubbles(c: CanvasRenderingContext2D, e: { bubbles: Bubble[]; parts: Part[] }, t: number, u: number) {
  const R = Math.max(12, u * 0.62);
  e.bubbles = e.bubbles.filter(b => (b.popped ? t - b.popped < 0.25 : t - b.born < 3.2));
  for (const b of e.bubbles) {
    const age = t - b.born;
    const x = b.x + b.vx * age * 0.4 + Math.sin(age * 3 + b.born) * 6, y = b.y - age * 46;
    const st = BUBBLE[b.kind];
    let k = Math.min(1, age / 0.25); if (age > 2.6) k = Math.max(0, 1 - (age - 2.6) / 0.6);
    if (b.popped) { const p = (t - b.popped) / 0.25; c.strokeStyle = st.col; c.lineWidth = 3 * (1 - p); c.beginPath(); c.arc(x, y, R * (1 + p), 0, 7); c.stroke(); continue; }
    const r = R * (0.6 + 0.4 * k) * (1 + Math.sin(age * 8) * 0.03);
    c.save(); c.globalAlpha = Math.min(1, k * 1.2);
    c.fillStyle = 'rgba(20,10,60,0.25)'; c.beginPath(); c.arc(x, y + 3, r, 0, 7); c.fill();
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, st.col); g.addColorStop(1, st.ring);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#2B1B6E'; c.stroke();
    c.fillStyle = '#2B1B6E'; c.font = `900 ${Math.round(r * (st.txt.length > 1 && st.txt !== '🍸' && st.txt !== '💡' ? 0.75 : 1.0))}px Rubik_900Black, Rubik, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(st.txt, x, y + 1); c.restore();
  }
}
function drawParts(c: CanvasRenderingContext2D, e: { parts: Part[] }, t: number, dt: number) {
  e.parts = e.parts.filter(p => t - p.born < p.life);
  for (const p of e.parts) {
    p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.99;
    const a = 1 - (t - p.born) / p.life; c.globalAlpha = a; c.fillStyle = p.col;
    if (p.kind === 'confetti') { c.save(); c.translate(p.x, p.y); c.rotate(t * 8 + p.born * 10); c.fillRect(-p.size, -p.size / 2, p.size * 2, p.size); c.restore(); }
    else if (p.kind === 'coin') { c.beginPath(); c.ellipse(p.x, p.y, p.size, p.size * Math.abs(Math.cos(t * 9 + p.born)), 0, 0, 7); c.fill(); c.strokeStyle = '#B88A00'; c.lineWidth = 1; c.stroke(); }
    else { c.beginPath(); c.arc(p.x, p.y, p.size * 0.7, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1;
}
function drawSpeech(c: CanvasRenderingContext2D, text: string, x: number, y: number, W: number, u: number, left: number) {
  const fs = Math.max(12, Math.min(15, u * 0.62));
  c.font = `700 ${fs}px Rubik_700Bold, Rubik, sans-serif`;
  c.direction = isHe() ? 'rtl' : 'ltr';
  const words = text.split(' '), lns: string[] = []; let cur = '';
  for (const w of words) { const n = cur ? `${cur} ${w}` : w; if (c.measureText(n).width > 190 && cur) { lns.push(cur); cur = w; } else cur = n; }
  if (cur) lns.push(cur);
  const bw = Math.max(...lns.map(l => c.measureText(l).width)) + 24, bh = lns.length * (fs + 4) + 16;
  const bx = Math.max(8, Math.min(W - bw - 8, x - bw / 2)), by = y - bh - 12;
  const a = Math.min(1, left / 0.3);
  c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(20,10,60,0.25)'; rrPath(c, bx, by + 4, bw, bh, 14); c.fill();
  c.fillStyle = '#FFFFFF'; rrPath(c, bx, by, bw, bh, 14); c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#2B1B6E'; c.stroke();
  c.beginPath(); c.moveTo(x - 7, by + bh - 1); c.lineTo(x, by + bh + 10); c.lineTo(x + 7, by + bh - 1); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#FFFFFF'; c.fillRect(x - 6, by + bh - 4, 12, 4);
  c.fillStyle = '#2B1B6E'; c.textAlign = 'center'; c.textBaseline = 'top';
  lns.forEach((l, i) => c.fillText(l, bx + bw / 2, by + 8 + i * (fs + 4)));
  c.restore(); c.direction = 'ltr';
}
function rrPath(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export { levelFor };
void WH; void RY;
