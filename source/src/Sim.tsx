import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F, isDark } from './theme';
import { Data, SimSave } from './store';
import { tx, isHe } from './i18n';
import { money } from './time';
import {
  BEARDS, BODIES, BOTTOMS, BOTTOM_COLORS, CLOTH, HAIRS, HAIR_COLORS, Look, NAMES, SHOE_COLORS, SKIN, SOLE_COLORS, TOPS, defaultLook, randomLook,
} from './sim/look';
import { SceneId, Stats, UNLOCKS, levelFor, lines, qualifies, simStats } from './sim/progress';
import { setSfx, sfx } from './sim/sfx';
import type { WorldLib } from './w3d/entry';
import type { World3D, WorldEvent, PlaceId } from './w3d/world';
import type { AvatarStage } from './w3d/stage';
import { openBrain, ideaWaiting, brainOpensPage } from './sim/brain';
import type { CanvasTex } from './w3d/core';

export type SimStore = Data & { commitSim: (x: SimSave) => void };
const WEB = Platform.OS === 'web';

/* ------------------------------------------------------------------ the 3D library, loaded on demand */

declare global { interface Window { ClockWorld?: WorldLib } }
const BUILD = '3d21';
// iPhones start in the light mode (no post-processing, no generated environment light); computers start at full quality
const IOS = typeof navigator !== 'undefined' && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
const STEPS: ('full' | 'low' | 'lite' | 'safe')[] = IOS ? ['lite', 'safe'] : ['full', 'low', 'safe'];
const QKEY = IOS ? 'world.qi' : 'world.q';
const WORLD = 'w1'; // the version of the world's own files (w/): raise it only when one of them changes, so an ordinary update does not download them again
const ASSETS = { home: `w/home.glb?v=${WORLD}`, people: `people.glb?v=${BUILD}` };
let libP: Promise<WorldLib> | null = null;
let libTry = 0;
function worldLib(): Promise<WorldLib> {
  if (window.ClockWorld) return Promise.resolve(window.ClockWorld);
  libP ||= new Promise<WorldLib>((res, rej) => {
    let why = '';
    const onErr = (e: ErrorEvent) => { if (/world\.js/.test(e.filename || '')) why = `${e.message} (${e.lineno}:${e.colno})`; };
    window.addEventListener('error', onErr);
    const s = document.createElement('script');
    s.src = `world.js?v=${BUILD}${libTry++ ? `&r=${Date.now()}` : ''}`;
    s.async = true;
    const fail = (m: string) => { window.removeEventListener('error', onErr); libP = null; s.remove(); rej(new Error(m)); };
    s.onload = () => { window.removeEventListener('error', onErr); if (window.ClockWorld) res(window.ClockWorld); else fail('init ' + (why || 'no ClockWorld')); };
    s.onerror = () => fail('download failed');
    document.head.appendChild(s);
  });
  return libP;
}

const PKEY = 'sim.portrait.v4';
const readPortrait = () => { try { return localStorage.getItem(PKEY); } catch { return null; } };
const savePortrait = (u: string) => { try { localStorage.setItem(PKEY, u); } catch { /* storage full or blocked */ } };
// renders the Me card's picture on a short-lived canvas (only when no world is on screen, to spare the phone's memory)
async function makePortrait(look: Look): Promise<string | null> {
  try {
    const lib = await worldLib();
    const people = (await lib.preload(ASSETS.home, ASSETS.people, look))[0];
    const mark = (m: string) => { try { localStorage.setItem('world.stage', m); } catch { /* ignore */ } };
    mark('portrait');
    const st = new lib.AvatarStage(document.createElement('canvas'), people, look);
    try { const u = st.portrait(); savePortrait(u); mark('portrait-ok'); return u; } finally { st.dispose(); }
  } catch { return null; }
}

/* ------------------------------------------------------------------ the card at the top of Me */

export function SimCard({ s, now }: { s: SimStore; now: number }) {
  const [open, setOpen] = useState<null | 'world' | 'create'>(null);
  const [startCat, setStartCat] = useState<CatId>('body');
  const [portrait, setPortrait] = useState<string | null>(() => (WEB ? readPortrait() : null));
  const look = s.sim.look;
  const st = useMemo(() => simStats(s, now), [s, Math.floor(now / 30000)]); // eslint-disable-line react-hooks/exhaustive-deps
  const unlocked = UNLOCKS.filter(u => s.sim.seen.includes(u.id) || qualifies(u, st)).length;
  // warm the 3D library in the background once the card is on screen
  useEffect(() => { if (WEB && look) { const k = setTimeout(() => { worldLib().catch(() => {}); }, 2500); return () => clearTimeout(k); } }, [look]);
  return (
    <>
      <Pressable onPress={() => setOpen(look ? 'world' : 'create')} accessibilityRole="button"
        accessibilityLabel={look ? tx('Enter your world', 'כניסה לעולם שלך') : tx('Create your character', 'צור את הדמות שלך')}
        style={({ pressed }) => [{ backgroundColor: C.deep, borderRadius: 28, marginTop: 6, overflow: 'hidden', flexDirection: 'row', alignItems: 'stretch',
          borderWidth: 3, borderColor: C.line, shadowColor: C.line, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 1, shadowRadius: 0 }, pressed && { transform: [{ translateY: 3 }] }]}>
        <View style={{ width: 112, alignItems: 'center', justifyContent: 'flex-end', backgroundColor: C.sun, borderRightWidth: isHe() ? 0 : 3, borderLeftWidth: isHe() ? 3 : 0, borderColor: C.line, overflow: 'hidden' }}>
          {look && portrait && WEB
            ? <img src={portrait} alt="" style={{ width: 112, height: 134, objectFit: 'cover', display: 'block' }} />
            : <Text style={{ fontSize: 58, marginBottom: 24 }}>🧑‍🔧</Text>}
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
              <Text style={{ fontFamily: F.medium, fontSize: 13, color: C.onDeep, marginTop: 4, lineHeight: 18 }}>{tx('A 3D world that grows with your real hours, savings and investments.', 'עולם תלת-ממדי שגדל עם השעות, החיסכון וההשקעות האמיתיים שלך.')}</Text>
            </>
          )}
        </View>
      </Pressable>
      {open === 'create' && (
        <Creator initial={look} name={s.settings.name} startCat={startCat} onClose={() => setOpen(look ? 'world' : null)}
          onSave={(l, pic) => { s.commitSim({ ...s.sim, look: l }); if (pic) { savePortrait(pic); setPortrait(pic); } setOpen('world'); }} />
      )}
      {open === 'world' && look && <World s={s} look={look} onClose={() => { setOpen(null); const p = readPortrait(); setPortrait(p); if (!p) setTimeout(() => { makePortrait(look).then(u => u && setPortrait(u)); }, 700); }} onEdit={(cat) => { setStartCat(cat); setOpen('create'); }} />}
    </>
  );
}

/* ------------------------------------------------------------------ character creator */

type CatId = 'body' | 'hair' | 'beard' | 'top' | 'bottom' | 'shoes';
const CAT_LIST: { id: CatId; en: string; he: string; icon: string }[] = [
  { id: 'body', en: 'Body & skin', he: 'גוף ועור', icon: '🧍' },
  { id: 'hair', en: 'Hair', he: 'שיער', icon: '💇' },
  { id: 'beard', en: 'Beard', he: 'זקן', icon: '🧔' },
  { id: 'top', en: 'Top', he: 'חולצה', icon: '👕' },
  { id: 'bottom', en: 'Pants', he: 'מכנסיים', icon: '👖' },
  { id: 'shoes', en: 'Sneakers', he: 'סניקרס', icon: '👟' },
];
const nm = (k: string) => { const n = NAMES[k]; return n ? tx(n[0], n[1]) : k; };

function Creator({ initial, name, startCat, onSave, onClose }: { initial: Look | null; name: string; startCat: CatId; onSave: (l: Look, portrait: string | null) => void; onClose: () => void }) {
  const [look, setLook] = useState<Look>(initial ?? defaultLook);
  const [cat, setCat] = useState<CatId>(startCat);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const { width, height } = useWindowDimensions();
  const ins = useSafeAreaInsets();
  const pw = Math.min(width, 460);
  const previewH = Math.round(Math.min(360, height * 0.42));
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const stage = useRef<AvatarStage | null>(null);
  const set = <K extends keyof Look>(k: K, v: Look[K]) => { setLook(l => ({ ...l, [k]: v })); sfx.tap(); };

  useEffect(() => {
    if (!WEB) return;
    let dead = false;
    worldLib().then(async lib => {
      const [people] = await lib.preload(ASSETS.home, ASSETS.people, look);
      if (dead || !canvas.current) return;
      const st = new lib.AvatarStage(canvas.current, people, look);
      st.resize(pw, previewH);
      st.start();
      stage.current = st;
      setState('ready');
    }).catch(() => !dead && setState('error'));
    return () => { dead = true; stage.current?.dispose(); stage.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { stage.current?.resize(pw, previewH); }, [pw, previewH]);
  useEffect(() => { const k = setTimeout(() => stage.current?.setLook(look), 30); return () => clearTimeout(k); }, [look]);

  const swatches = (key: keyof Look, list: string[]) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 10 }}>
      {list.map(col => {
        const on = look[key] === col;
        return (
          <Pressable key={col} onPress={() => set(key, col as never)} accessibilityRole="radio" accessibilityState={{ selected: on }} accessibilityLabel={col}
            style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: col, borderWidth: on ? 5 : 3, borderColor: on ? C.sun : C.line, transform: [{ scale: on ? 1.08 : 1 }] }} />
        );
      })}
    </View>
  );
  const chips = <T extends string>(key: keyof Look, list: readonly T[]) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
      {list.map(v => {
        const on = look[key] === v;
        return (
          <Pressable key={v} onPress={() => set(key, v as never)} accessibilityRole="radio" accessibilityState={{ selected: on }}
            style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 16, borderWidth: 2.5, borderColor: C.line, backgroundColor: on ? C.sun : C.white }}>
            <Text style={{ fontFamily: F.black, fontSize: 14, color: on ? C.onBright : C.ink }}>{nm(v)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
  const label = (en: string, he: string) => <Text style={{ fontFamily: F.black, fontSize: 13, color: C.soft, marginTop: 14, marginBottom: 6, textAlign: 'center' }}>{tx(en, he)}</Text>;

  return (
    <Modal transparent={false} animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: C.lilac, alignItems: 'center', paddingTop: ins.top, paddingBottom: ins.bottom }}>
        <View style={{ width: pw, flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12, gap: 10 }}>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx('Close', 'סגור')} style={roundBtn()}>
              <Text style={{ fontFamily: F.black, fontSize: 18, color: C.ink }}>✕</Text>
            </Pressable>
            <Text style={{ flex: 1, fontFamily: F.black, fontSize: 21, color: C.ink, textAlign: 'center' }}>{initial ? tx('Edit your character', 'עריכת הדמות') : tx('Create your character', 'צור את הדמות שלך')}</Text>
            <Pressable onPress={() => { setLook(randomLook()); sfx.pop(); }} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx('Random look', 'מראה אקראי')} style={[roundBtn(), { backgroundColor: C.sun }]}>
              <Text style={{ fontSize: 18 }}>🎲</Text>
            </Pressable>
          </View>
          <View style={{ height: previewH, marginTop: 4 }}>
            {WEB && <canvas ref={canvas} style={{ width: pw, height: previewH, display: 'block' }} />}
            {state !== 'ready' && (
              <View pointerEvents="none" style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' } as object}>
                <Text style={{ fontFamily: F.black, fontSize: 15, color: C.soft }}>{state === 'error' ? tx('Could not load the 3D character. Check the connection and try again.', 'לא הצלחתי לטעון את הדמות. בדוק את החיבור ונסה שוב.') : tx('Loading your character…', 'טוען את הדמות…')}</Text>
              </View>
            )}
          </View>
          <Text style={{ fontFamily: F.black, fontSize: 17, color: C.ink, textAlign: 'center' }}>{name}</Text>
          <Text style={{ fontFamily: F.bold, fontSize: 12, color: C.soft, textAlign: 'center' }}>{tx('Drag the character to turn it', 'גרור את הדמות כדי לסובב')}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginTop: 10 }} contentContainerStyle={{ paddingHorizontal: 14, gap: 8 }}>
            {CAT_LIST.map(c => {
              const on = c.id === cat;
              return (
                <Pressable key={c.id} onPress={() => { setCat(c.id); sfx.tap(); }} accessibilityRole="tab" accessibilityState={{ selected: on }}
                  style={{ paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, borderWidth: 2.5, borderColor: C.line, backgroundColor: on ? C.deep : C.white, flexDirection: 'row', gap: 6 }}>
                  <Text style={{ fontSize: 15 }}>{c.icon}</Text>
                  <Text style={{ fontFamily: F.black, fontSize: 14, color: on ? C.sun : C.ink }}>{tx(c.en, c.he)}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 14 }}>
            {cat === 'body' && (<>{chips('body', BODIES)}{label('Skin tone', 'גוון עור')}{swatches('skin', SKIN)}</>)}
            {cat === 'hair' && (<>{chips('hair', HAIRS)}{label('Hair colour', 'צבע שיער')}{swatches('hairColor', HAIR_COLORS)}</>)}
            {cat === 'beard' && (<>{chips('beard', BEARDS)}{label('Colour follows the hair', 'הצבע לפי השיער')}{swatches('hairColor', HAIR_COLORS)}</>)}
            {cat === 'top' && (<>{chips('top', TOPS)}{label('Colour', 'צבע')}{swatches('topColor', CLOTH)}</>)}
            {cat === 'bottom' && (<>{chips('bottom', BOTTOMS)}{label('Colour', 'צבע')}{swatches('bottomColor', BOTTOM_COLORS)}</>)}
            {cat === 'shoes' && (<>{label('Sneakers', 'סניקרס')}{swatches('shoes', SHOE_COLORS)}{label('Sole', 'סוליה')}{swatches('sole', SOLE_COLORS)}</>)}
          </ScrollView>
          <View style={{ padding: 16, paddingTop: 6 }}>
            <Pressable onPress={() => { sfx.unlock(); let pic: string | null = null; try { pic = stage.current?.portrait() ?? null; } catch { pic = null; } onSave(look, pic); }} accessibilityRole="button"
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

type Bubble = { x: number; y: number; born: number; kind: 'cash' | 'xp' | 'drink' | 'idea' | 'heart'; popped: number; vx: number };
type Part = { x: number; y: number; vx: number; vy: number; born: number; life: number; col: string; size: number; kind: 'confetti' | 'spark' | 'drop' | 'coin' };

const LABELS: Record<string, [string, string]> = {
  bed: ['Bed. Between midnight and 6 you sleep here 😴', 'מיטה. בין חצות ל-6 ישנים כאן 😴'], lamp: ['Floor lamp', 'מנורה עומדת'],
  couch: ['Sofa time 🛋️', 'זמן ספה 🛋️'], tv: ['Game time 🎮', 'זמן משחק 🎮'], desk: ['Markets are open 📈', 'השווקים פתוחים 📈'],
  fridge: ['Something cold 🥤', 'משהו קר 🥤'], sink: ['Cooking something 🍳', 'מבשל משהו 🍳'], wardrobe: ['Time to change 👕', 'מחליפים בגדים 👕'],
  plant: ['Watered 💧', 'השקית 💧'], aquarium: ['You fed the fish 🐠', 'האכלת את הדגים 🐠'], trophy: ['The trophy for ₪50,000 saved 🏆', 'הגביע על ₪50,000 בחיסכון 🏆'],
  diploma: ['Practical engineer, electronics 🎓', 'הנדסאי אלקטרוניקה 🎓'], monitor: ['Second screen for trading', 'מסך שני למסחר'], wallscreen: ['Your portfolio, live 📊', 'התיק שלך, בזמן אמת 📊'],
  neon: ['Clock in. Level up.', 'מחתימים. עולים רמה.'], sofa: ['Your new armchair 🛋️', 'הכורסה החדשה שלך 🛋️'],
  bench: ['Test bench', 'עמדת בדיקות'], tester: ['Cable test: PASS ✓', 'בדיקת כבל: PASS ✓'], drum: ['Cable drum', 'תוף כבלים'], cart: ['Parts cart', 'עגלת חלקים'], lamp2: ['Magnifier lamp 🔍', 'מנורת זכוכית מגדלת 🔍'],
  counter: ['The bar', 'הבר'], stool: ['Bar stool', 'כיסא בר'],
  lounge: ['Golden hour in the garden 🌅', 'שעת זהב בגינה 🌅'],
};

function useStats(s: SimStore) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return { stats: useMemo(() => simStats(s, now), [s, Math.floor(now / 5000)]), now }; // eslint-disable-line react-hooks/exhaustive-deps
}

function World({ s, look, onClose, onEdit }: { s: SimStore; look: Look; onClose: () => void; onEdit: (cat: CatId) => void }) {
  const { stats } = useStats(s);
  const ins = useSafeAreaInsets();
  const live = stats.live;
  const [scene, setScene] = useState<SceneId>(live ? live.scene : 'home');
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const [sheet, setSheet] = useState(false);
  const [zoomed, setZoomed] = useState(true);
  const [menu, setMenu] = useState(false);
  const [engine, setEngine] = useState<'off' | 'cranking' | 'running'>('off');
  const [load, setLoad] = useState<'loading' | 'ready' | 'error'>('loading');
  const [why, setWhy] = useState('');
  const [gen, setGen] = useState(0); // a new canvas for every attempt
  const fresh = UNLOCKS.filter(u => qualifies(u, stats) && !s.sim.seen.includes(u.id));
  const [celebrate, setCelebrate] = useState(fresh.length > 0);
  const hide = s.settings.privacy;
  const M = (n: number) => (hide ? '•••' : money(n));
  const glRef = useRef<HTMLCanvasElement | null>(null);
  const fxRef = useRef<HTMLCanvasElement | null>(null);
  const world = useRef<World3D | null>(null);
  const seen = useMemo(() => new Set(s.sim.seen), [s.sim.seen]);
  const workJob = s.jobs.find(j => !/\bbar\b|בר/i.test(j.name)) ?? s.jobs[0];
  const barJob = s.jobs.find(j => /\bbar\b|בר|bartend|ברמן/i.test(j.name));
  const fx = useRef({ bubbles: [] as Bubble[], parts: [] as Part[], speech: null as null | { text: string; until: number }, lastBubble: 0, t0: performance.now(), thought: null as null | { x: number; y: number } });
  const nowT = () => (performance.now() - fx.current.t0) / 1000;

  useEffect(() => { setSfx(s.settings.music); world.current?.setMuted(!s.settings.music); }, [s.settings.music]);

  // create the 3D world; if the full-quality world fails, rebuild it on a fresh canvas in a lighter mode
  // quality steps: 0 full, 1 light, 2 safe. A phone that needed a lighter step starts there next time.
  const tierRef = useRef((() => { try { return Math.min(STEPS.length - 1, Number(localStorage.getItem(QKEY) || 0)); } catch { return 0; } })());
  const [stuck, setStuck] = useState<'' | 'gpu' | 'reset'>('');
  const tries = useRef<string[]>([]);
  useEffect(() => {
    if (!WEB || !glRef.current || !size.w) return;
    let dead = false;
    let made: World3D | null = null;
    const tier = tierRef.current;
    setLoad('loading');
    (async () => {
      const lib = await worldLib().catch((e) => { throw new Error('world.js: ' + (e?.message || e)); });
      const step = STEPS[tier];
      const w = await lib.World3D.create(glRef.current!, look, ASSETS, { dark: isDark(), low: step === 'low', safe: step === 'safe', lite: step === 'lite' });
      made = w;
      if (dead) { w.dispose(); return; }
      w.resize(size.w, size.h);
      w.setMuted(!s.settings.music);
      w.setUnlocked(new Set(s.sim.seen));
      w.onEvent = ev => onWorldEvent(ev);
      w.onScreens = (sc, place, t) => drawScreens(sc, place, t);
      world.current = w;
      (window as unknown as { __world?: World3D }).__world = w;
      enter(scene, w);
      w.start();
      setLoad('ready');
    })().catch((e) => {
      if (dead) return;
      const msg = String(e?.message || e);
      try { localStorage.setItem('world.err', msg); } catch { /* ignore */ }
      if (made) made.dispose();
      world.current = null;
      if (/gpu-stuck/.test(msg)) { tries.current = []; let last = ''; try { last = localStorage.getItem('world.stage') || ''; } catch { /* ignore */ } setWhy(`v${BUILD} · ${STEPS[tier]} · last: ${last} · ${msg.slice(0, 90)}`); setStuck('gpu'); setLoad('error'); return; }
      tries.current.push(`${tier}: ${msg.slice(0, 140)}`);
      if (tier < STEPS.length - 1) { tierRef.current = tier + 1; try { localStorage.setItem(QKEY, String(tier + 1)); } catch { /* ignore */ } setGen(g => g + 1); return; }
      setWhy(`v${BUILD} · ${navigator.userAgent.match(/OS [\d_]+/)?.[0] ?? ''}\n${tries.current.join('\n')}`);
      tries.current = [];
      setLoad('error');
    });
    return () => { dead = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w > 0, gen]);
  useEffect(() => () => { world.current?.dispose(); world.current = null; }, []);
  useEffect(() => { if (world.current && size.w) world.current.resize(size.w, size.h); }, [size.w, size.h]);
  useEffect(() => { world.current?.setLook(look); }, [look]);
  useEffect(() => { world.current?.setUnlocked(seen); }, [seen]);
  // at night, and in the bar, the world floats in the dark
  const hourNow = new Date().getHours() + new Date().getMinutes() / 60;
  const nightAround = isDark() || scene === 'bar' || ((scene === 'home' || scene === 'garage') && (hourNow >= 19.3 || hourNow < 6));
  const around = nightAround ? '#120d33' : '#EDE7FF';
  useEffect(() => { world.current?.setDark(nightAround); });
  // pause while the app is in the background
  useEffect(() => {
    const vis = () => { const w = world.current; if (!w) return; if (document.hidden) { w.stop(); w.gas(false); } else w.start(); };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);

  const placeOf = (sc: SceneId): PlaceId => (sc === 'garage' ? 'home' : sc);
  const presentIn = (sc: SceneId) => (live ? live.scene === sc : sc === 'home' || sc === 'garage' || sc === 'garden');
  function enter(sc: SceneId, w = world.current) {
    if (!w) return;
    const p = placeOf(sc);
    const label = p === 'work' ? (live?.scene === 'work' ? live.job.name : workJob?.name) ?? tx('Work', 'עבודה') : p === 'bar' ? (barJob?.name ?? tx('The Bar', 'הבר')) : '';
    w.setPlace(p, label, presentIn(sc));
    w.present = presentIn(sc);
    w.focus(sc === 'garage' && !presentIn('home') ? 16 : null);
    if (sc === 'garage' && presentIn('garage') && w.activity !== 'drive') w.walkTo(15.4, 4.5);
    if (sc === 'home' && presentIn('home') && w.avatar.root.position.x > 11.6 && w.activity !== 'drive') w.walkTo(5.2, 3.4);
    // at night the avatar is in bed
    const h = new Date().getHours();
    if (sc === 'home' && presentIn('home') && h < 6 && w.activity !== 'sleep') w.doAt('sleep', 'sleep');
  }
  useEffect(() => { enter(scene); setMenu(false); }, [scene]); // eslint-disable-line react-hooks/exhaustive-deps

  const say = (text: string, secs = 3.2) => { fx.current.speech = { text, until: nowT() + secs }; world.current?.speak(Math.min(secs, 0.5 + text.length * 0.055)); };
  // the brain: a Claude page that thinks with you. A thought bubble shows when the weekly ideas are likely waiting.
  const [idea, setIdea] = useState(() => (WEB ? ideaWaiting(Date.now()) : false));
  const brainRef = useRef(idea); brainRef.current = idea;
  const askBrain = () => {
    sfx.tap();
    const copied = openBrain(s);
    setIdea(false); setMenu(false);
    showToast(!copied ? tx('Opening the brain…', 'פותח את המוח…') : brainOpensPage() ? tx('Your data is copied. In the brain: Sync data → paste.', 'הנתונים הועתקו. במוח: "סנכרון נתונים" ← הדבק.') : tx('Your numbers are copied. In Claude, in your "Brain" project: paste and send.', 'הנתונים שלך הועתקו. ב-Claude, בפרויקט "המוח": הדבק ושלח.'));
  };
  const showToast = (text: string) => setToast({ text, key: Date.now() });
  useEffect(() => { if (!toast) return; const k = setTimeout(() => setToast(null), 2600); return () => clearTimeout(k); }, [toast]);

  const burst = (x: number, y: number, kind: Part['kind'], n = 14) => {
    const t = nowT();
    const cols = kind === 'drop' ? ['#6EC8FF', '#B7F0FF'] : kind === 'coin' ? ['#FFC933', '#FFE08A'] : ['#FFC933', '#FF5C5C', '#19D3A2', '#4DA3FF', '#FF7AC6'];
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 140; fx.current.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, born: t, life: 0.9 + Math.random() * 0.6, col: cols[i % cols.length], size: 3 + Math.random() * 4, kind }); }
  };

  function onWorldEvent(ev: WorldEvent) {
    const w = world.current; if (!w) return;
    if (ev.type === 'error') { setWhy(`v${BUILD} · ${ev.message.slice(0, 160)}`); setLoad('error'); try { localStorage.setItem('world.err', ev.message); } catch { /* ignore */ } return; }
    if (ev.type === 'lost') {
      // the phone dropped the graphics: next time start one step lighter so it doesn't happen again
      const was = tierRef.current;
      const next = Math.min(STEPS.length - 1, was + 1);
      tierRef.current = next;
      let stage = '';
      try { localStorage.setItem(QKEY, String(next)); stage = localStorage.getItem('world.stage') || ''; } catch { /* ignore */ }
      setWhy(`v${BUILD} · lost in ${STEPS[was]} after ${stage}`); setStuck('reset'); setLoad('error'); return;
    }
    if (ev.type === 'restored') { setLoad('ready'); return; }
    if (ev.type === 'loading') { setLoad(ev.on ? 'loading' : 'ready'); return; }
    if (ev.type === 'engine') { setEngine(ev.state); if (ev.state === 'running') showToast(tx('Vroom! Black Ford Focus Sport, 2012, 1.6 🏁', 'ברררום! פורד פוקוס ספורט שחורה, 2012, 1.6 🏁')); return; }
    if (ev.type === 'floor') { sfx.step(); setMenu(false); return; }
    if (ev.type === 'avatar') {
      if (w.activity === 'sleep') { w.stand(); say(tx('Huh? Just five more minutes… 😴', 'מה? עוד חמש דקות… 😴')); return; }
      const ls = lines(stats, s.settings.name, new Date().getHours(), hide, money);
      say(ls[Math.floor(Math.random() * ls.length)]); sfx.hello();
      if (w.placeId === 'home' && presentIn('home')) setMenu(m => !m);
      return;
    }
    item(ev.id);
  }

  function item(id: string) {
    const w = world.current; if (!w) return;
    const L = LABELS[id];
    const home = w.placeId === 'home' && presentIn('home');
    const head = w.headOnScreen();
    switch (id) {
      case 'car': if (home || w.engine.state !== 'off') { sfx.tap(); w.toggleEngine(); } return;
      case 'couch': case 'tv': if (home) w.doAt('couch', 'tv'); break;
      case 'lounge': if (w.placeId === 'garden' && presentIn('garden')) w.doAt('lounge', 'sit'); break;
      case 'desk': case 'monitor': case 'wallscreen': if (home) w.doAt('desk', 'type'); break;
      case 'bed': if (home) w.doAt('sleep', 'sleep'); break;
      case 'fridge': if (home) w.doAt('fridge', 'fridge'); break;
      case 'sink': case 'stove': if (home) w.doAt('kitchen', 'cook'); break;
      case 'eat': if (home) w.doAt('eat', 'eat'); break;
      case 'wardrobe': if (home) { w.doAt('wardrobe', 'wardrobe'); setTimeout(() => onEdit('top'), 2600); } break;
      case 'aquarium': case 'plant': sfx.splash(); burst(head.x, head.y + 60, 'drop', 12); break;
      case 'piggy': sfx.coin(); burst(head.x, head.y + 40, 'coin', 12); showToast(tx(`Saved so far: ${M(stats.saved)} 🐷`, `נחסך עד עכשיו: ${M(stats.saved)} 🐷`)); return;
      case 'tipjar': sfx.coin(); burst(head.x, head.y + 40, 'coin', 12); showToast(tx('Tips go in the jar 🫙', 'הטיפים נכנסים לצנצנת 🫙')); return;
      case 'tester': sfx.coin(); break;
      default: sfx.tap();
    }
    if (L) showToast(tx(L[0], L[1]));
  }

  // what the screens in the world show
  function drawScreens(sc: CanvasTex[], place: PlaceId, t: number) {
    for (const c of sc) {
      const g = c.ctx, W = c.w, H = c.h;
      if (place === 'work') {
        const n = Math.floor(stats.monthHours * 9) + Math.floor(t / 4) % 9;
        g.fillStyle = '#071a10'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#3ddc97'; g.font = `900 ${Math.round(H * 0.2)}px sans-serif`; g.textAlign = 'center';
        g.fillText('PASS ✓', W / 2, H * 0.42);
        g.font = `700 ${Math.round(H * 0.11)}px sans-serif`; g.fillStyle = '#b2f2bb';
        g.fillText(`${128}/${128} · #${1000 + n}`, W / 2, H * 0.68);
      } else if (c.w === 512 && c.h === 288 && sc.indexOf(c) === 0 && world.current?.activity !== 'tv') {
        // TV: off unless he is watching it (a dark glass with a soft reflection)
        if (c.ctx.canvas.dataset.off === '1') continue;
        const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1d1b26'); gr.addColorStop(0.55, '#121119'); gr.addColorStop(1, '#0b0a10');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        g.fillStyle = 'rgba(255,255,255,0.05)'; g.beginPath(); g.moveTo(W * 0.1, 0); g.lineTo(W * 0.38, 0); g.lineTo(W * 0.16, H); g.lineTo(-W * 0.12, H); g.fill();
        c.ctx.canvas.dataset.off = '1';
      } else if (c.w === 512 && c.h === 288 && sc.indexOf(c) === 0) {
        // TV: a little side-scrolling game
        c.ctx.canvas.dataset.off = '0';
        const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3b2a8f'); gr.addColorStop(1, '#ff7a59');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        g.fillStyle = '#ffd34d'; g.beginPath(); g.arc(W * 0.75, H * 0.35, 34, 0, 7); g.fill();
        g.fillStyle = '#1a1446';
        for (let i = 0; i < 10; i++) { const x = ((i * 70 - t * 60) % (W + 80) + W + 80) % (W + 80) - 40; g.fillRect(x, H - 90 - (i % 3) * 26, 52, 120); }
        g.fillStyle = '#19d3a2'; const jy = Math.abs(Math.sin(t * 2.2)) * 50; g.fillRect(110, H - 125 - jy, 26, 34);
      } else {
        // charts: the real net-worth history when there is one
        const hist = Object.keys(s.profile.history).sort().map(k => s.profile.history[k]).map(h => (typeof h === 'number' ? h : (h as { worth?: number }).worth ?? 0));
        const pts = hist.length > 1 ? hist : Array.from({ length: 24 }, (_, i) => 50 + i * 3 + Math.sin(i * 0.8 + t * 0.3) * 8);
        const lo = Math.min(...pts), hi = Math.max(...pts) || 1;
        g.fillStyle = '#0f1424'; g.fillRect(0, 0, W, H);
        g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 2;
        for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, (H * i) / 4); g.lineTo(W, (H * i) / 4); g.stroke(); }
        g.strokeStyle = stats.gain >= 0 ? '#3ddc97' : '#ff6b6b'; g.lineWidth = 6; g.beginPath();
        pts.forEach((v, i) => { const x = (i / (pts.length - 1)) * (W - 20) + 10, y = H - 20 - ((v - lo) / (hi - lo || 1)) * (H - 50); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
        g.stroke();
        g.fillStyle = '#ffffff'; g.font = `900 ${Math.round(H * 0.12)}px sans-serif`; g.textAlign = 'left';
        g.fillText(hide ? '•••' : compact(stats.invested || stats.saved, false), 16, H * 0.18);
      }
      c.update();
    }
  }

  // bubbles, speech and the tachometer on a 2D layer over the 3D view
  useEffect(() => {
    if (!WEB) return;
    const cv = fxRef.current; if (!cv || !size.w) return;
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    cv.width = Math.round(size.w * dpr); cv.height = Math.round(size.h * dpr);
    const c = cv.getContext('2d'); if (!c) return;
    let raf = 0, last = performance.now();
    const frame = () => {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      const t = nowT(), e = fx.current, w = world.current;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, size.w, size.h);
      if (w && w.present && w.avatar.root.visible) {
        const head = w.headOnScreen();
        const working = live && live.scene === scene;
        const atDesk = w.placeId === 'home' && w.activity === 'type';
        if (t - e.lastBubble > (working ? 1.35 : 4.5) && (working || atDesk)) {
          e.lastBubble = t;
          const kinds: Bubble['kind'][] = working ? (w.placeId === 'bar' ? ['cash', 'drink', 'heart'] : ['cash', 'xp', 'xp']) : ['idea', 'xp'];
          e.bubbles.push({ x: head.x, y: head.y - 10, born: t, kind: kinds[Math.floor(Math.random() * kinds.length)], popped: 0, vx: (Math.random() - 0.5) * 30 });
        }
        if (w.activity === 'sleep') drawZzz(c, head.x, head.y, t);
        if (brainRef.current && w.activity !== 'sleep') { fx.current.thought = { x: head.x + 34, y: head.y - 46 }; drawThought(c, head.x + 34, head.y - 46, t); } else fx.current.thought = null;
        if (e.speech && e.speech.until > t) drawSpeech(c, e.speech.text, head.x, head.y - 8, size.w, 24, e.speech.until - t);
      }
      drawBubbles(c, e, t, 24);
      drawParts(c, e, t, dt);
      if (w && w.engine.state !== 'off') drawTach(c, size.w, size.h, w.engine.rpm, w.engine.state === 'running');
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, size.h, live?.scene, scene]);

  const onTap = (ev: { clientX: number; clientY: number }) => {
    const cv = fxRef.current, w = world.current; if (!cv || !w) return;
    const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, t = nowT();
    for (const b of fx.current.bubbles) {
      if (b.popped) continue;
      const age = t - b.born, bx = b.x + b.vx * age * 0.4 + Math.sin(age * 3 + b.born) * 6, by = b.y - age * 46;
      if (Math.hypot(bx - x, by - y) < 24) { b.popped = t; sfx.pop(); burst(bx, by, 'spark', 10); return; }
    }
    const th = fx.current.thought;
    if (th && Math.hypot(th.x - x, th.y - y) < 34) { askBrain(); return; }
    w.tap(x, y);
  };

  // camera gestures: one finger drags to orbit, two fingers pinch to zoom, a short tap still walks / interacts
  const ptrs = useRef(new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>());
  const gest = useRef({ moved: false, multi: false, pinchD: 0 });
  const twoDist = () => { const v = [...ptrs.current.values()]; return v.length < 2 ? 0 : Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); };
  const onDown = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    try { ev.currentTarget.setPointerCapture(ev.pointerId); } catch { /* ignore */ }
    ptrs.current.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, sx: ev.clientX, sy: ev.clientY, t: performance.now() });
    if (ptrs.current.size === 1) gest.current = { moved: false, multi: false, pinchD: 0 };
    else { gest.current.multi = true; gest.current.pinchD = twoDist(); }
  };
  const onMove = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const p = ptrs.current.get(ev.pointerId); if (!p) return;
    const dx = ev.clientX - p.x, dy = ev.clientY - p.y;
    p.x = ev.clientX; p.y = ev.clientY;
    const w = world.current; if (!w) return;
    if (ptrs.current.size >= 2) {
      const d = twoDist();
      if (gest.current.pinchD > 0 && d > 0) w.pinch(d / gest.current.pinchD);
      gest.current.pinchD = d; gest.current.moved = true;
      return;
    }
    if (gest.current.multi) return; // the finger left over after a pinch doesn't spin the camera
    if (!gest.current.moved && Math.hypot(ev.clientX - p.sx, ev.clientY - p.sy) < 9) return;
    gest.current.moved = true;
    if (zoomed === false) setZoomed(true);
    w.orbit(dx, dy);
  };
  const onUp = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const p = ptrs.current.get(ev.pointerId);
    ptrs.current.delete(ev.pointerId);
    if (!p) return;
    if (ptrs.current.size === 0 && !gest.current.moved && !gest.current.multi && performance.now() - p.t < 600) onTap(ev);
    if (ptrs.current.size < 2) gest.current.pinchD = 0;
  };
  const onWheel = (ev: React.WheelEvent<HTMLCanvasElement>) => { world.current?.pinch(Math.exp(-ev.deltaY * 0.0015)); };

  const act = (fn: (w: World3D) => void) => { const w = world.current; if (w) { sfx.tap(); fn(w); } setMenu(false); };

  const goodNews = () => {
    sfx.unlock();
    for (let i = 0; i < 4; i++) burst(size.w * (0.2 + i * 0.2), size.h * 0.35, 'confetti', 22);
    s.commitSim({ ...s.sim, seen: [...new Set([...s.sim.seen, ...fresh.map(f => f.id)])] });
    setCelebrate(false);
    if (world.current && presentIn(scene) && world.current.placeId === 'home') world.current.dance();
  };

  const tabs: { id: SceneId; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: tx('Home', 'בית') },
    { id: 'garden', icon: '🌳', label: tx('Garden', 'גינה') },
    { id: 'work', icon: '🔧', label: workJob?.name?.slice(0, 10) || tx('Work', 'עבודה') },
    { id: 'bar', icon: '🍸', label: tx('Bar', 'בר') },
    { id: 'garage', icon: '🚗', label: tx('Garage', 'מוסך') },
  ];
  const unlockedCount = UNLOCKS.filter(u => seen.has(u.id)).length;
  const absent = !presentIn(scene);
  const close = () => { world.current?.engine.stop(); onClose(); };

  return (
    <Modal transparent={false} animationType="fade" onRequestClose={close}>
      <View style={{ flex: 1, backgroundColor: around, alignItems: 'center', paddingTop: ins.top, paddingBottom: ins.bottom }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 520 }}>
          {/* top: level, money, stats */}
          <View style={{ paddingHorizontal: 12, paddingTop: 10, gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Pressable onPress={close} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx('Close the world', 'סגור את העולם')} style={roundBtn()}>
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
              <Chip icon="💰" big={hide ? '•••' : `${stats.goal ? Math.max(0, Math.min(100, Math.round((stats.saved / stats.goal) * 100))) : 0}%`} small={tx('of goal', 'מהיעד')} />
              <Chip icon="📈" big={compact(stats.invested, hide)} small={stats.invested ? (stats.gain >= 0 ? tx('in the green', 'בירוק') : tx('in the red', 'באדום')) : tx('invested', 'מושקע')} tint={stats.invested ? (stats.gain >= 0 ? C.mint : C.coral) : undefined} />
              <Chip icon="🔥" big={String(stats.streak)} small={tx('day streak', 'ימים ברצף')} />
            </View>
          </View>

          {/* the 3D view */}
          <View style={{ flex: 1, marginTop: 6 }} onLayout={ev => setSize({ w: Math.round(ev.nativeEvent.layout.width), h: Math.round(ev.nativeEvent.layout.height) })}>
            {WEB && size.w > 0 && (
              <>
                <canvas key={gen} ref={glRef} style={{ position: 'absolute', left: 0, top: 0, width: size.w, height: size.h, display: 'block' }} />
                <canvas ref={fxRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onWheel={onWheel} style={{ position: 'absolute', left: 0, top: 0, width: size.w, height: size.h, display: 'block', touchAction: 'none', cursor: 'grab' }} />
              </>
            )}
            {load !== 'ready' && (
              <View pointerEvents={load === 'error' ? 'auto' : 'none'} style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: load === 'error' ? around : around + 'cc' } as object}>
                <Text style={{ fontSize: 40 }}>{load === 'error' ? '🛠️' : '🏗️'}</Text>
                <Text style={{ fontFamily: F.black, fontSize: 16, color: nightAround ? '#ffffff' : C.ink, textAlign: 'center', marginTop: 8 }}>
                  {load !== 'error' ? tx('Building your world…', 'בונה את העולם שלך…')
                    : stuck === 'gpu' ? tx("The iPhone's 3D graphics are stuck.", 'הגרפיקה התלת-ממדית של האייפון נתקעה.')
                    : stuck === 'reset' ? tx('The phone reset its graphics.', 'הטלפון איפס את הגרפיקה.')
                    : tx("The world didn't open this time.", 'העולם לא נפתח הפעם.')}
                </Text>
                {load === 'error' && stuck !== '' && (
                  <Text style={{ fontFamily: F.medium, fontSize: 14, color: nightAround ? '#ffffff' : C.ink, textAlign: 'center', marginTop: 6, lineHeight: 20, maxWidth: 320 }}>
                    {stuck === 'gpu'
                      ? tx('After a graphics crash, iOS blocks 3D until the phone restarts. Turn your iPhone off and on, then open the world again.', 'אחרי קריסה של הגרפיקה, iOS חוסם תלת-ממד עד שמפעילים את הטלפון מחדש. כבה והדלק את האייפון, ואז פתח שוב את העולם.')
                      : tx('Tap Try again. From now on the world opens in a lighter mode on this phone.', 'לחץ "נסה שוב". מעכשיו העולם ייפתח בטלפון הזה במצב קל יותר.')}
                  </Text>
                )}
                {load === 'error' && (
                  <>
                    <Text selectable style={{ fontFamily: F.medium, fontSize: 11, color: nightAround ? '#c9c2f0' : C.soft, textAlign: 'center', marginTop: 8, maxWidth: 320, wordBreak: 'break-word', overflowWrap: 'anywhere' } as object}>{why}</Text>
                    <Pressable onPress={() => { sfx.tap(); world.current?.dispose(); world.current = null; setWhy(''); setStuck(''); if (stuck !== 'reset') { tierRef.current = 0; try { localStorage.removeItem(QKEY); } catch { /* ignore */ } } setGen(g => g + 1); }} accessibilityRole="button"
                      style={{ marginTop: 12, backgroundColor: C.mint, borderRadius: 999, paddingVertical: 9, paddingHorizontal: 18, borderWidth: 2.5, borderColor: C.line }}>
                      <Text style={{ fontFamily: F.black, fontSize: 15, color: C.onBright }}>{tx('Try again', 'נסה שוב')}</Text>
                    </Pressable>
                  </>
                )}
              </View>
            )}
            <Pressable onPress={() => { sfx.tap(); const z = !zoomed; setZoomed(z); world.current?.viewAll(!z); }} accessibilityRole="button"
              accessibilityLabel={zoomed ? tx('Show the whole place', 'הצג את כל המקום') : tx('Zoom in', 'זום פנימה')}
              style={[roundBtn(), { position: 'absolute', top: 8, [isHe() ? 'left' : 'right']: 10, backgroundColor: zoomed ? C.white : C.sun }]}>
              <Text style={{ fontSize: 17 }}>{zoomed ? '🔭' : '🔍'}</Text>
            </Pressable>
            <Pressable onPress={askBrain} accessibilityRole="button" accessibilityLabel={tx('My brain', 'המוח שלי')}
              style={[roundBtn(), { position: 'absolute', top: 60, [isHe() ? 'left' : 'right']: 10, backgroundColor: idea ? C.sun : C.white }]}>
              <Text style={{ fontSize: 17 }}>🧠</Text>
              {idea && <View style={{ position: 'absolute', top: -4, right: -4, width: 14, height: 14, borderRadius: 7, backgroundColor: C.coral, borderWidth: 2, borderColor: C.line }} />}
            </Pressable>
            {menu && !absent && (
              <View style={{ position: 'absolute', left: 8, right: 8, bottom: 10, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
                {([
                  ['🍔', tx('Eat', 'לאכול'), (w: World3D) => w.doAt('eat', 'eat')],
                  ['🥤', tx('Drink', 'לשתות'), (w: World3D) => w.doAt('fridge', 'fridge')],
                  ['🚬', tx('Smoke', 'לעשן'), (w: World3D) => w.smoke()],
                  ['👕', tx('Change clothes', 'להחליף בגדים'), (w: World3D) => { w.doAt('wardrobe', 'wardrobe'); setTimeout(() => onEdit('top'), 2600); }],
                  ['💃', tx('Dance', 'לרקוד'), (w: World3D) => w.dance()],
                  ['😴', tx('Sleep', 'לישון'), (w: World3D) => w.doAt('sleep', 'sleep')],
                  ['🧠', tx('My brain', 'המוח שלי'), () => askBrain()],
                ] as [string, string, (w: World3D) => void][]).map(([icon, label, fn]) => (
                  <Pressable key={label} onPress={() => act(fn)} accessibilityRole="button"
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, borderRadius: 999, borderWidth: 2.5, borderColor: C.line, paddingVertical: 8, paddingHorizontal: 12 }}>
                    <Text style={{ fontSize: 16 }}>{icon}</Text>
                    <Text style={{ fontFamily: F.black, fontSize: 13, color: C.ink }}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            )}
            {engine !== 'off' && (
              <View style={{ position: 'absolute', bottom: 12, [isHe() ? 'left' : 'right']: 12, alignItems: 'center', gap: 8 }}>
                <Pressable onPressIn={() => world.current?.gas(true)} onPressOut={() => world.current?.gas(false)} accessibilityRole="button" accessibilityLabel={tx('Gas pedal', 'דוושת גז')}
                  style={({ pressed }) => ({ width: 86, height: 118, borderRadius: 18, backgroundColor: pressed ? '#3a3a44' : '#22232b', borderWidth: 3, borderColor: C.line, alignItems: 'center', justifyContent: 'center',
                    transform: [{ perspective: 400 }, { rotateX: pressed ? '18deg' : '0deg' }], shadowColor: C.line, shadowOffset: { width: 0, height: pressed ? 2 : 6 }, shadowOpacity: 1, shadowRadius: 0 })}>
                  {[0, 1, 2, 3, 4].map(i => <View key={i} style={{ width: 54, height: 5, borderRadius: 3, backgroundColor: '#55566a', marginVertical: 4 }} />)}
                  <Text style={{ fontFamily: F.black, fontSize: 13, color: '#ffc933', marginTop: 2 }}>{tx('GAS', 'גז')}</Text>
                </Pressable>
                <Pressable onPress={() => { sfx.tap(); world.current?.toggleEngine(); }} accessibilityRole="button" style={[hudPill(), { backgroundColor: C.coral }]}>
                  <Text style={{ fontFamily: F.black, fontSize: 13, color: C.onBright }}>{tx('Engine off', 'כבה מנוע')}</Text>
                </Pressable>
              </View>
            )}
            {absent && load === 'ready' && (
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

          {/* places and actions */}
          <View style={{ paddingHorizontal: 12, paddingBottom: 14, paddingTop: 8, gap: 8 }}>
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
              <Pressable onPress={() => { sfx.tap(); world.current?.engine.stop(); onEdit('body'); }} accessibilityRole="button" style={[bigBtn(), { flex: 1 }]}>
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

/* ------------------------------------------------------------------ the 2D layer: bubbles, speech, Zzz, tachometer */

const BUBBLE: Record<Bubble['kind'], { col: string; ring: string; txt: string }> = {
  cash: { col: '#FFC933', ring: '#E0A400', txt: '₪' }, xp: { col: '#19D3A2', ring: '#0E9C77', txt: 'XP' }, drink: { col: '#FF7AC6', ring: '#D84E9E', txt: '🍸' },
  idea: { col: '#4DA3FF', ring: '#2D7FD6', txt: '💡' }, heart: { col: '#FF5C5C', ring: '#D43A3A', txt: '♥' },
};
function drawBubbles(c: CanvasRenderingContext2D, e: { bubbles: Bubble[] }, t: number, u: number) {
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
function drawThought(c: CanvasRenderingContext2D, x: number, y: number, t: number) {
  const bob = Math.sin(t * 2.2) * 3;
  c.save();
  c.fillStyle = '#FFFFFF'; c.strokeStyle = '#2B1B6E'; c.lineWidth = 3;
  for (const [dx, dy, r] of [[-22, 30, 4], [-14, 20, 6]] as const) { c.beginPath(); c.arc(x + dx, y + dy + bob * 0.5, r, 0, 7); c.fill(); c.stroke(); }
  c.beginPath();
  for (const [dx, dy, r] of [[-12, 2, 13], [0, -6, 15], [13, 1, 13], [2, 9, 13]] as const) c.moveTo(x + dx + r, y + dy + bob), c.arc(x + dx, y + dy + bob, r, 0, 7);
  c.fill(); c.stroke();
  for (const [dx, dy, r] of [[-12, 2, 11.5], [0, -6, 13.5], [13, 1, 11.5], [2, 9, 11.5]] as const) { c.beginPath(); c.arc(x + dx, y + dy + bob, r, 0, 7); c.fill(); }
  c.font = '20px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('💡', x + 1, y + bob);
  c.restore();
}
function drawZzz(c: CanvasRenderingContext2D, x: number, y: number, t: number) {
  c.fillStyle = '#FFFFFF'; c.strokeStyle = '#2B1B6E'; c.lineWidth = 3; c.font = '900 22px Rubik_900Black, Rubik, sans-serif'; c.textAlign = 'center';
  for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; c.globalAlpha = 1 - k; const zx = x + 10 + k * 26, zy = y - 6 - k * 46; c.strokeText('z', zx, zy); c.fillText('z', zx, zy); }
  c.globalAlpha = 1;
}
function drawTach(c: CanvasRenderingContext2D, W: number, H: number, rpm: number, on: boolean) {
  const r = 58, x = isHe() ? W - r - 18 : r + 18, y = H - r - 18;
  c.save();
  c.fillStyle = 'rgba(18,14,40,0.88)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.lineWidth = 3; c.strokeStyle = '#2B1B6E'; c.stroke();
  const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25, max = 7000;
  for (let k = 0; k <= 7; k++) {
    const a = a0 + ((a1 - a0) * k) / 7;
    c.strokeStyle = k >= 6 ? '#ff5c5c' : '#ffffff'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6)); c.lineTo(x + Math.cos(a) * (r - 15), y + Math.sin(a) * (r - 15)); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '700 10px Rubik, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(String(k), x + Math.cos(a) * (r - 25), y + Math.sin(a) * (r - 25));
  }
  c.strokeStyle = 'rgba(255,92,92,0.9)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r - 9, a0 + ((a1 - a0) * 6) / 7, a1); c.stroke();
  const a = a0 + (a1 - a0) * Math.min(1, rpm / max);
  c.strokeStyle = '#ffc933'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 12), y + Math.sin(a) * (r - 12)); c.stroke();
  c.fillStyle = '#ffc933'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill();
  c.fillStyle = on ? '#19d3a2' : '#ffc933'; c.font = '900 12px Rubik_900Black, Rubik, sans-serif';
  c.fillText(`${Math.round(rpm / 10) * 10}`, x, y + 26);
  c.font = '700 9px Rubik, sans-serif'; c.fillStyle = '#c9c4ff'; c.fillText('RPM ×1000', x, y + 39);
  c.restore();
}
function drawSpeech(c: CanvasRenderingContext2D, text: string, x: number, y: number, W: number, u: number, left: number) {
  const fs = Math.max(12, Math.min(15, u * 0.62));
  c.font = `700 ${fs}px Rubik_700Bold, Rubik, sans-serif`;
  c.direction = isHe() ? 'rtl' : 'ltr';
  const words = text.split(' '), lns: string[] = []; let cur = '';
  for (const w of words) { const n = cur ? `${cur} ${w}` : w; if (c.measureText(n).width > 190 && cur) { lns.push(cur); cur = w; } else cur = n; }
  if (cur) lns.push(cur);
  const bw = Math.max(...lns.map(l => c.measureText(l).width)) + 24, bh = lns.length * (fs + 4) + 16;
  const bx = Math.max(8, Math.min(W - bw - 8, x - bw / 2)), by = Math.max(6, y - bh - 12);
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
