import React, { useMemo, useState } from 'react';
import {
  Animated, Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, useColorScheme, useWindowDimensions, View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import {
  useFonts, Rubik_400Regular, Rubik_500Medium, Rubik_700Bold, Rubik_900Black,
} from '@expo-google-fonts/rubik';
import { FrankRuhlLibre_500Medium } from '@expo-google-fonts/frank-ruhl-libre';
import { C, F, applyScheme, isDark } from './src/theme';
import {
  Account, Data, DayMap, Deal, Expense, Holding, Job, JOB_COLORS, Milestone, OffKind, OffMap, Payslips, Profile, Settings, SimSave, Shift, loadAll, newJob, saveBreaks, saveDeals, saveJobs,
  saveMilestones, saveOff, savePayslips, saveProfile, saveSettings, saveSim, saveShifts, saveTips,
} from './src/store';
import { ACCTS, CATS, KINDS, acctOf, ageOf, daysSince, kindOf, overview, thisYm } from './src/profile';
import { Celebrate, Celebration, restyleCelebrate } from './src/Celebrate';
import { nextTarget, upcomingAlerts } from './src/alerts';
import {
  PUSH_URL, disablePush, enablePush, fromHomeScreen, permission, pushSupported, registerWorker, scheduleAlerts, sendTest,
} from './src/push';
import {
  dayKey, dayKeyOf, dayLabel, fmtClock, fmtDuration, hhmm, money, pad, shiftDay, shiftMs,
} from './src/time';
import { JobDay, MonthJob, PARTS, dayDetail, holidayCheck, monthSummary } from './src/pay';
import { BoardItem, boardItems } from './src/board';
import { netEstimate } from './src/tax';
import { amount, cash, dealsIncome, incomeOf, nDeals, profitOf, profitText, sumDeals } from './src/deals';
import { holName, holidaysInMonth, nextRest, place, restTitle } from './src/shabbat';
import {
  Lang, dayLetter, dayName, dayShort, isHe, monthName as mName, monthShort, nDays, setLang, tx,
} from './src/i18n';
import { canBackup, pickBackup, readBackup, restoreBackup, saveBackup, shareFile } from './src/backup';
import { makeMonthReport } from './src/report';
import { scheduleMorning } from './src/notify';
import { quoteOfDay } from './src/quotes';
import { TimeWheel, restyleWheel } from './src/Wheel';
import { Dial, Toast, restyleDial } from './src/Dial';
import { setMusic } from './src/music';
import { SimCard } from './src/Sim';
import { Cur, asTyped, currency, inDollars, rateInfo, refreshRate, setCurrency, toILS } from './src/fx';

type Tab = 'clock' | 'month' | 'me' | 'settings';
const TABS: Tab[] = ['clock', 'month', 'me', 'settings'];
const tabLabel = (t: Tab) => (t === 'clock' ? tx('Clock', 'שעון') : t === 'month' ? tx('Month', 'חודש') : t === 'me' ? tx('Me', 'אני') : tx('Settings', 'הגדרות'));
const NATIVE = Platform.OS !== 'web';
const FORGOT_AFTER = 12 * 3600000;
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const tap = () => { if (NATIVE) Haptics.selectionAsync().catch(() => {}); };
const thump = () => { if (NATIVE) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); };
const cheer = () => { if (NATIVE) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); };
const num = (v: string) => parseFloat(v.replace(',', '.'));
const monthName = (ym: string) => { const [y, m] = ym.split('-').map(Number); return `${monthShort(m - 1)} ${y}`; };

type Store = Data & {
  commitShifts: (s: Shift[]) => void;
  commitJobs: (j: Job[]) => void;
  commitSettings: (s: Settings) => void;
  commitBreaks: (b: DayMap) => void;
  commitTips: (t: DayMap) => void;
  commitOff: (o: OffMap) => void;
  commitPayslips: (p: Payslips) => void;
  commitDeals: (d: Deal[]) => void;
  commitProfile: (p: Profile) => void;
  commitSim: (x: SimSave) => void;
  reload: () => Promise<void>;
};

function Root() {
  const insets = useSafeAreaInsets();
  // Follow the iPhone's light or dark appearance. Swapping the palette rebuilds every style sheet,
  // and the key on the root view below redraws the screen with them.
  const system = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [data, setData] = useState<Data | null>(null);
  const pref = data?.settings.theme ?? 'auto';
  const scheme = pref === 'auto' ? system : pref;
  if (isDark() !== (scheme === 'dark')) { applyScheme(scheme === 'dark'); restyleAll(); }
  const [tab, setTab] = useState<Tab>('clock');
  const [now, setNow] = useState(Date.now());
  const [tabW, setTabW] = useState(0);
  const [party, setParty] = useState<Celebration | null>(null);
  const [goalFocus, setGoalFocus] = useState(0);
  const slide = React.useRef(new Animated.Value(0)).current;
  const tick = Math.floor(now / 5000);
  const minute = Math.floor(now / 60000);
  const sentSig = React.useRef('');

  React.useEffect(() => { if (!NATIVE) registerWorker(); }, []);

  // Keep the notification server's list in step with the open shift: set at clock-in, cleared at clock-out.
  React.useEffect(() => {
    const token = data?.settings.pushToken;
    if (!data || !token || !PUSH_URL) return;
    const items = upcomingAlerts(data, Date.now());
    const sig = JSON.stringify(items.map(i => [i.id, Math.round(i.at / 1000), i.title, i.body]));
    if (sig === sentSig.current) return;
    sentSig.current = sig;
    scheduleAlerts(token, items).catch(() => { sentSig.current = ''; });
  }, [data, minute]);

  // Celebrate each thousand passed this month, and the monthly goal.
  // The first look at a month, changes made in Settings, and goal edits are recorded without a pop-up.
  React.useEffect(() => {
    if (!data) return;
    const d = new Date(now);
    const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    const pay = monthSummary(data, d.getFullYear(), d.getMonth(), now).pay;
    const k = Math.floor(pay / 1000);
    const goal = data.settings.goal;
    const rec = data.milestones[key];
    const next: Milestone = rec ? { ...rec } : { k, goal, goalDone: goal > 0 && pay >= goal };
    let show: Celebration | null = null;
    if (rec) {
      const silent = tab === 'settings';
      if (goal !== rec.goal) { next.goal = goal; next.goalDone = goal > 0 && pay >= goal; }
      else if (goal > 0 && !rec.goalDone && pay >= goal) {
        next.goalDone = true;
        if (!silent) show = {
          kind: 'goal', pay, goal, month: mName(d.getMonth()),
          daysLeft: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - d.getDate(),
        };
      }
      if (k > rec.k) { next.k = k; if (!silent && !show) show = { kind: 'thousand', k }; }
    }
    if (!rec || next.k !== rec.k || next.goal !== rec.goal || next.goalDone !== rec.goalDone) {
      const milestones = { ...data.milestones, [key]: next };
      setData({ ...data, milestones }); saveMilestones(milestones);
    }
    if (show) setParty(p => p ?? show);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, tick, tab]);

  React.useEffect(() => {
    loadAll().then(d => { setData(d); scheduleMorning(d.settings).catch(() => {}); });
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const he = data?.settings.lang === 'he';
  // The tab blob slides from the left edge; in Hebrew the tabs run right to left.
  const tabPos = (t: Tab) => { const i = TABS.indexOf(t); return he ? TABS.length - 1 - i : i; };
  React.useEffect(() => {
    Animated.spring(slide, { toValue: tabPos(tab), useNativeDriver: NATIVE, friction: 8, tension: 90 }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, slide, he]);

  const store: Store | null = useMemo(() => data && {
    ...data,
    commitShifts: s => { setData(d => d && { ...d, shifts: s }); saveShifts(s); },
    commitJobs: j => { setData(d => d && { ...d, jobs: j }); saveJobs(j); },
    commitSettings: s => { setData(d => d && { ...d, settings: s }); saveSettings(s); },
    commitBreaks: b => { setData(d => d && { ...d, breaks: b }); saveBreaks(b); },
    commitTips: t => { setData(d => d && { ...d, tips: t }); saveTips(t); },
    commitOff: o => { setData(d => d && { ...d, off: o }); saveOff(o); },
    commitPayslips: p => { setData(d => d && { ...d, payslips: p }); savePayslips(p); },
    commitDeals: l => { setData(d => d && { ...d, deals: l }); saveDeals(l); },
    commitProfile: p => { setData(d => d && { ...d, profile: p }); saveProfile(p); },
    commitSim: x => { setData(d => d && { ...d, sim: x }); saveSim(x); },
    reload: async () => { setData(await loadAll()); },
  }, [data]);

  // Keep the dollar rate fresh: on launch and whenever the app comes back to the front.
  const [, setFxTick] = useState(0);
  React.useEffect(() => {
    if (NATIVE) return;
    const go = () => { refreshRate().then(ch => { if (ch) setFxTick(n => n + 1); }); };
    go();
    const vis = () => { if (!document.hidden) go(); };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, []);

  const musicOn = !!store?.settings.music;
  React.useEffect(() => { if (!NATIVE && store) setMusic(musicOn); }, [musicOn, !!store]);

  // Tell the loading clock on the web page that the first screen has drawn, so it can fade out.
  const ready = !!store;
  React.useEffect(() => {
    if (!ready || NATIVE) return;
    const w = window as unknown as { __clockReady?: () => void };
    requestAnimationFrame(() => requestAnimationFrame(() => w.__clockReady?.()));
  }, [ready]);

  if (!store) return <View style={{ flex: 1, backgroundColor: C.clockBg }} />;
  setLang(store.settings.lang);
  setCurrency(store.settings.currency);

  return (
    <View key={store.settings.lang + scheme} {...({ dir: he ? 'rtl' : 'ltr', lang: store.settings.lang } as object)}
      style={{ flex: 1, backgroundColor: tab === 'clock' ? C.clockBg : C.lilac }}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <View style={{ flex: 1, paddingTop: insets.top + 6 }}>
        {tab === 'clock' && <ClockScreen s={store} now={now} goSettings={() => setTab('settings')} />}
        {tab === 'month' && <MonthScreen key={goalFocus} s={store} now={now} editGoal={goalFocus > 0} />}
        {tab === 'me' && <MeScreen s={store} now={now} />}
        {tab === 'settings' && <SettingsScreen s={store} now={now} />}
      </View>
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <View style={styles.tabTrack} onLayout={e => setTabW(e.nativeEvent.layout.width / TABS.length)}>
          {tabW > 0 && (
            <Animated.View style={[styles.tabBlob, {
              width: tabW, transform: [{ translateX: Animated.multiply(slide, tabW) }],
            }]} />
          )}
          {TABS.map(k => (
            <Pressable key={k} onPress={() => { tap(); setTab(k); }} style={styles.tab}
              accessibilityRole="tab" accessibilityState={{ selected: tab === k }}>
              <Text style={[styles.tabText, tab === k && { color: C.onBright }]}>{tabLabel(k)}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {party && (
        <Celebrate c={party} hidden={!!data?.settings.privacy} onClose={() => setParty(null)}
          onRaiseGoal={() => { setParty(null); setGoalFocus(g => g + 1); setTab('month'); }} />
      )}
    </View>
  );
}

/* ---------------- Small pieces ---------------- */

// Hide mode: amounts and hours become words, job names become Work 1, Work 2.
type Mask = { on: boolean; money: (n: number, label: string) => string; dur: (ms: number, label: string) => string; job: (j: Job) => string };
function maskFor(s: Data): Mask {
  const on = s.settings.privacy;
  return {
    on,
    money: (n, label) => (on ? label : money(n)),
    dur: (ms, label) => (on ? label : fmtDuration(ms)),
    job: j => (on ? `${tx('Work', 'עבודה')} ${Math.max(0, s.jobs.findIndex(x => x.id === j.id)) + 1}` : j.name),
  };
}

function HideBtn({ s, style }: { s: Store; style?: object }) {
  const on = s.settings.privacy;
  return (
    <Pressable onPress={() => { tap(); s.commitSettings({ ...s.settings, privacy: !on }); }} hitSlop={8}
      accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel={tx('Hide amounts, hours and job names', 'הסתר סכומים, שעות ושמות עבודות')}
      style={[styles.hideBtn, on && { backgroundColor: C.deep }, style]}>
      <View style={[styles.hideEye, on && { borderColor: C.sun }]}>
        <View style={[styles.hidePupil, on && { backgroundColor: C.sun }]} />
        {on && <View style={styles.hideSlash} />}
      </View>
      <Text style={[styles.hideTxt, on && { color: C.sun }]}>{on ? tx('Show', 'הצג') : tx('Hide', 'הסתר')}</Text>
    </Pressable>
  );
}

// The ₪ button: switch every amount between shekels and dollars, at today's official rate.
function CurrencyBtn({ s }: { s: Store }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [, bump] = useState(0);
  const usd = s.settings.currency === 'USD';
  const info = rateInfo();
  const pick = (c: Cur) => {
    tap(); s.commitSettings({ ...s.settings, currency: c });
    if (c === 'USD' && !info) { setBusy(true); refreshRate(true).finally(() => { setBusy(false); bump(n => n + 1); }); }
  };
  const update = () => { tap(); setBusy(true); refreshRate(true).then(ok => { if (ok) cheer(); }).finally(() => { setBusy(false); bump(n => n + 1); }); };
  const day = info ? info.date.split('-').reverse().slice(0, 2).map(Number).join('.') : '';
  const src = info?.source === 'Bank of Israel' ? tx('Bank of Israel representative rate', 'השער היציג של בנק ישראל') : info?.source === 'European Central Bank' ? tx('European Central Bank rate', 'שער הבנק המרכזי האירופי') : info?.source ?? '';
  return (
    <>
      <Pressable onPress={() => { tap(); setOpen(true); refreshRate().then(ch => ch && bump(n => n + 1)); }} hitSlop={8} accessibilityRole="button"
        accessibilityLabel={tx('Currency: shekels or dollars', 'מטבע: שקלים או דולרים')} style={[styles.musicBtn, usd && { backgroundColor: C.sun }]}>
        <Text style={[styles.musicNote, { fontSize: 17, marginTop: 0 }, usd && { color: C.onBright }]}>{usd && info ? '$' : '₪'}</Text>
      </Pressable>
      {open && (
        <Modal transparent animationType="slide" onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.scrim} onPress={() => setOpen(false)} accessibilityLabel={tx('Close', 'סגור')} />
          <View style={[styles.sheet, { padding: 22, paddingBottom: 38 }]}>
            <View style={styles.sheetHead}>
              <Text style={[styles.sheetTitle, { flex: 1 }]}>{tx('Show amounts in', 'להציג סכומים ב')}</Text>
              <Pressable onPress={() => { tap(); setOpen(false); }} style={[styles.doneTop, styles.lift]} hitSlop={8} accessibilityRole="button">
                <Text style={styles.doneTopTxt}>{tx('Done', 'סיום')}</Text>
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
              {([['ILS', '₪', tx('Shekels', 'שקלים')], ['USD', '$', tx('Dollars', 'דולרים')]] as [Cur, string, string][]).map(([c, sy, name]) => {
                const on = (s.settings.currency ?? 'ILS') === c;
                return (
                  <Pressable key={c} onPress={() => pick(c)} accessibilityRole="radio" accessibilityState={{ selected: on }}
                    style={[styles.curOpt, styles.lift, on && { backgroundColor: C.sun }]}>
                    <Text style={[styles.curSym, on && { color: C.onBright }]}>{sy}</Text>
                    <Text style={[styles.curName, on && { color: C.onBright }]}>{name}</Text>
                  </Pressable>
                );
              })}
            </View>
            <View style={[styles.jobCard, { marginTop: 16 }]}>
              {info ? (
                <>
                  <Text style={styles.curRate}>1 $ = ₪{info.rate.toFixed(3)}</Text>
                  <Text style={styles.toggleHint}>{tx(`${src}, ${day}. It updates on every business day, and the app checks for a new one every few hours.`, `${src}, ${day}. הוא מתעדכן בכל יום עסקים, והאפליקציה בודקת אם יש חדש כל כמה שעות.`)}</Text>
                </>
              ) : (
                <Text style={styles.toggleTxt}>{busy ? tx("Getting today's rate…", 'מביא את השער של היום…') : tx('No rate yet. Connect to the internet and tap Update.', 'עוד אין שער. התחבר לאינטרנט ולחץ על עדכון.')}</Text>
              )}
              <Pressable onPress={update} disabled={busy} accessibilityRole="button" style={[styles.smallBtn, { marginTop: 10, alignSelf: 'flex-start' }, busy && { opacity: 0.5 }]}>
                <Text style={styles.smallBtnTxt}>{busy ? tx('Updating…', 'מעדכן…') : tx('Update the rate', 'עדכן את השער')}</Text>
              </Pressable>
            </View>
            <Text style={[styles.toggleHint, { marginTop: 12 }]}>{tx('In the Me tab, every amount can be typed in ₪ or $: tap the sign next to the field. Dollar amounts convert at the rate above. Pay is in shekels, and the PDF report stays in shekels like your payslip.', 'בלשונית אני אפשר להקליד כל סכום ב-₪ או ב-$: הקש על הסימן ליד השדה. סכומים בדולר מומרים לפי השער שלמעלה. השכר בשקלים, ודוח ה-PDF נשאר בשקלים כמו התלוש.')}</Text>
          </View>
        </Modal>
      )}
    </>
  );
}

// Background music on or off. Saved, so it stays the way you left it.
function MusicBtn({ s }: { s: Store }) {
  const on = s.settings.music;
  return (
    <Pressable onPress={() => { tap(); s.commitSettings({ ...s.settings, music: !on }); }} hitSlop={8}
      accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel={tx('Background music', 'מוזיקת רקע')}
      style={[styles.musicBtn, on && { backgroundColor: C.mint }]}>
      <Text style={[styles.musicNote, !on && { opacity: 0.45 }]}>♪</Text>
      {!on && <View style={styles.musicSlash} />}
    </Pressable>
  );
}

// English or Hebrew, on the home screen. Each side is written in its own language.
function LangBtn({ s }: { s: Store }) {
  const cur = s.settings.lang;
  const pick = (l: Lang) => { if (l === cur) return; tap(); s.commitSettings({ ...s.settings, lang: l }); };
  return (
    <View style={[styles.langBtn, { direction: 'ltr' }]} accessibilityRole="radiogroup" accessibilityLabel={tx('Language', 'שפה')}>
      {(['en', 'he'] as const).map(l => (
        <Pressable key={l} onPress={() => pick(l)} hitSlop={6} accessibilityRole="radio" accessibilityState={{ selected: cur === l }}
          accessibilityLabel={l === 'en' ? 'English' : 'עברית'} style={[styles.langOpt, cur === l && { backgroundColor: C.deep }]}>
          <Text style={[styles.langTxt, cur === l && { color: C.sun }]}>{l === 'en' ? 'EN' : 'עב'}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function QuoteCard({ q }: { q: { text: string; source: string; meaning: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.quote}>
      <Text style={styles.quoteText}>{q.text}</Text>
      <View style={styles.quoteFoot}>
        <Pressable onPress={() => { tap(); setOpen(!open); }} hitSlop={8} accessibilityRole="button" accessibilityState={{ expanded: open }}>
          <Text style={styles.quoteMore}>{open ? tx('Hide', 'הסתר') : tx('What does it mean?', 'מה זה אומר?')}</Text>
        </Pressable>
        <Text style={styles.quoteSrc}>{q.source}</Text>
      </View>
      {open && <Text style={styles.quoteMeaning}>{q.meaning}</Text>}
    </View>
  );
}

function InfoBtn({ open, onPress, label }: { open: boolean; onPress: () => void; label: string }) {
  return (
    <Pressable onPress={() => { tap(); onPress(); }} hitSlop={10} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ expanded: open }} style={[styles.infoBtn, open && { backgroundColor: C.mint }]}>
      <Text style={styles.infoTxt}>i</Text>
    </Pressable>
  );
}

function Line({ left, mid, right, strong }: { left: string; mid?: string; right?: string; strong?: boolean }) {
  return (
    <View style={styles.line}>
      <Text style={[styles.lineL, strong && styles.lineStrong]}>{left}</Text>
      {!!mid && <Text style={styles.lineM}>{mid}</Text>}
      {!!right && <Text style={[styles.lineR, strong && styles.lineStrong]}>{right}</Text>}
    </View>
  );
}

function Bar({ value, goal, dark }: { value: number; goal: number; dark?: boolean }) {
  const pct = Math.max(0, Math.min(1, goal ? value / goal : 0));
  return (
    <View style={[styles.bar, dark && { backgroundColor: 'rgba(255,255,255,0.18)', borderColor: C.onDeep }]}
      accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(pct * 100) }}>
      <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: pct >= 1 ? C.mint : C.sun }]} />
    </View>
  );
}

// Minute-by-minute pay for one job on one day.
function PayBreakdown({ r, day, mk }: { r: JobDay; day: string; mk: Mask }) {
  const H = 3600000;
  const [y, m, d] = day.split('-').map(Number);
  const weekend = new Date(y, m - 1, d).getDay() >= 5;
  return (
    <View style={styles.breakdown}>
      {PARTS.filter(p => r.parts[p.key] > 0).map(p => (
        <Line key={p.key} left={p.label} mid={mk.on ? `${Math.round(p.mult * 100)}%` : `${fmtDuration(r.parts[p.key])} × ${Math.round(p.mult * 100)}%`}
          right={mk.money((r.parts[p.key] / H) * p.mult * r.job.rate, '')} />
      ))}
      {r.breakMin > 0 && r.shifts.length > 0 && <Line left={tx('Break, unpaid', 'הפסקה, לא בתשלום')} mid={mk.on ? '' : tx(`${r.breakMin}m`, `${r.breakMin} ד׳`)} right={mk.on ? '' : '₪0'} />}
      {r.tips > 0 && <Line left={tx('Tips', 'טיפים')} right={mk.money(r.tips, '')} />}
      {r.travel > 0 && <Line left={tx('Travel', 'נסיעות')} right={mk.money(r.travel, '')} />}
      {r.holiday > 0 && <Line left={tx('Holiday pay', 'דמי חג')} mid={mk.on ? '' : `${fmtDuration((r.holidayHours ?? 0) * 3600000)} × 100%`} right={mk.money(r.holiday, '')} />}
      {!!r.off && <Line left={r.off === 'vacation' ? tx('Vacation day', 'יום חופשה') : `${tx('Sick day', 'יום מחלה')} ${r.sickDay}`} mid={mk.on ? '' : `${fmtDuration((r.offHours ?? 0) * 3600000)} × ${Math.round((r.offFrac ?? 0) * 100)}%`} right={mk.money(r.offPay, '')} />}
      <Line left={tx('Total', 'סה״כ')} right={mk.money(r.pay, '')} strong />
      {!!r.off && (
        <Text style={styles.note}>
          {r.off === 'vacation'
            ? tx('A vacation day pays your average day in the 3 months before it, without travel.', 'יום חופשה משולם לפי יום העבודה הממוצע שלך ב-3 החודשים שלפניו, בלי נסיעות.')
            : tx('By the Sick Pay Law: nothing for the first day of an illness, half for the 2nd and 3rd, and your full average day from the 4th. No travel on sick days.', 'לפי חוק דמי מחלה: היום הראשון של המחלה לא משולם, השני והשלישי בחצי, ומהרביעי יום ממוצע מלא. בימי מחלה אין נסיעות.')}
        </Text>
      )}
      {r.holiday > 0 && (
        <Text style={styles.note}>
          {tx('Holiday pay is your average day in the 3 months before the holiday, without travel. To get it, work the day before and the day after, or be off with your employer\'s OK.', 'דמי חג הם יום העבודה הממוצע שלך ב-3 החודשים שלפני החג, בלי נסיעות. כדי לקבל אותם, צריך לעבוד ביום שלפני החג וביום שאחריו, או להיעדר בהסכמת המעסיק.')}
        </Text>
      )}
      {r.shifts.length > 0 && (
        <Text style={styles.note}>
          {r.job.overtime
            ? tx(`Regular day ${fmtDuration(r.regMs)}${r.job.shortDay !== null ? ` (${dayShort(r.job.shortDay)} is the short day)` : ''}. Past that, 125% for 2 hours and 150% after.`,
              `יום רגיל ${fmtDuration(r.regMs)}${r.job.shortDay !== null ? ` (יום ${dayShort(r.job.shortDay)} הוא היום הקצר)` : ''}. אחרי זה 125% לשעתיים ו-150% מעבר להן.`)
            : tx('Overtime by law is off for this job.', 'שעות נוספות לפי החוק כבויות בעבודה הזאת.')}
          {r.breakMin > 0 ? tx(' The break comes off the start of the day.', ' ההפסקה יורדת מתחילת היום.') : ''}
        </Text>
      )}
      {r.windows.map(w => (
        <Text key={w.start} style={styles.note}>
          {tx(`${restTitle(w)} in ${place()}: ${dayLabel(w.start)} to ${dayLabel(w.end)}. Hours in it are paid at 150%.`, `${restTitle(w)} ב${place()}: מ${dayLabel(w.start)} עד ${dayLabel(w.end)}. השעות בזמן הזה משולמות ב-150%.`)}
        </Text>
      ))}
      {!r.windows.length && r.job.shabbat && weekend && r.shifts.length > 0 && (
        <Text style={styles.note}>{tx('None of these hours fell on Shabbat.', 'אף אחת מהשעות האלה לא הייתה בשבת.')}</Text>
      )}
    </View>
  );
}

/* ---------------- Clock ---------------- */

function greeting(name: string) {
  const h = new Date().getHours();
  const p = h < 12 ? tx('Good morning', 'בוקר טוב') : h < 18 ? tx('Good afternoon', 'צהריים טובים') : tx('Good evening', 'ערב טוב');
  return name ? `${p}, ${name}` : p;
}

function lastTimes(shifts: Shift[], jobId: string) {
  const last = [...shifts].reverse().find(x => x.jobId === jobId && x.end);
  if (!last) return { ih: 8, im: 0, oh: 16, om: 30 };
  const a = new Date(last.start), b = new Date(last.end as string);
  return { ih: a.getHours(), im: a.getMinutes(), oh: b.getHours(), om: b.getMinutes() };
}

function ClockScreen({ s, now, goSettings }: { s: Store; now: number; goSettings: () => void }) {
  const { width } = useWindowDimensions();
  const open = s.shifts.find(x => !x.end);
  const active = s.jobs.find(j => j.id === (open?.jobId ?? s.settings.activeJobId)) ?? s.jobs[0];
  const today = dayKey(new Date(now));
  const day = dayDetail(s, today, now);
  const d = new Date(now);
  const month = monthSummary(s, d.getFullYear(), d.getMonth(), now);
  const anyRate = s.jobs.some(j => j.rate > 0);
  const breakToday = day.rows.reduce((a, r) => a + (r.shifts.length ? r.breakMin : 0), 0);
  const quote = quoteOfDay(d);
  const [areaH, setAreaH] = useState(0);
  // Room under the button is kept for the cancel button, so the button never jumps in size.
  const dial = Math.max(170, Math.min(340, width - 40, areaH - 60));
  const [toast, setToast] = useState<string | null>(null);
  const [tipsAsk, setTipsAsk] = useState<{ day: string; job: Job } | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [fixing, setFixing] = useState<{ h: number; m: number } | null>(null);
  const [armed, setArmed] = useState(false);
  const mk = maskFor(s);
  // A first tap on Clock in or Clock out asks to confirm; it stands down after 10 seconds,
  // and whenever a shift starts or ends.
  React.useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 10000); return () => clearTimeout(t); }, [armed]);
  React.useEffect(() => { setArmed(false); }, [open?.id]);
  const forgot = open && now - new Date(open.start).getTime() > FORGOT_AFTER && dismissed !== open.id ? open : null;
  const lastBackup = s.settings.lastBackup ? new Date(s.settings.lastBackup).getTime() : 0;
  const needBackup = canBackup && (lastBackup ? now - lastBackup > 14 * 86400000 : s.shifts.length >= 10);

  const closeShift = (shift: Shift, end: Date) => {
    const next = s.shifts.map(x => (x.id === shift.id ? { ...x, end: end.toISOString() } : x));
    s.commitShifts(next);
    const job = s.jobs.find(j => j.id === shift.jobId) ?? active;
    const sd = shiftDay(shift);
    const after = dayDetail({ ...s, shifts: next }, sd, end.getTime());
    const len = fmtDuration(shiftMs({ ...shift, end: end.toISOString() }));
    setToast(mk.on ? tx('Shift saved.', 'המשמרת נשמרה.') : anyRate
      ? tx(`Saved ${len}. ${sd === today ? 'Today' : 'That day'} so far ${money(after.pay)}`, `נשמרו ${len}. ${sd === today ? 'היום' : 'באותו יום'} עד עכשיו ${money(after.pay)}`)
      : tx(`Saved ${len}`, `נשמרו ${len}`));
    if (job.tips) setTipsAsk({ day: sd, job });
  };

  const press = () => {
    if (!armed) { tap(); setArmed(true); return; }
    thump();
    if (open) { setArmed(false); closeShift(open, new Date()); }
    else {
      setTipsAsk(null);
      s.commitShifts([...s.shifts, { id: uid(), start: new Date().toISOString(), jobId: active.id }]);
    }
    cheer();
  };

  const startFix = () => {
    if (!forgot) return;
    const job = s.jobs.find(j => j.id === forgot.jobId) ?? active;
    const guess = new Date(new Date(forgot.start).getTime() + (job.dayHours * 60 + job.breakMin) * 60000);
    setFixing({ h: guess.getHours(), m: (Math.round(guess.getMinutes() / 5) * 5) % 60 });
  };
  const saveFix = () => {
    if (!forgot || !fixing) return;
    const st = new Date(forgot.start);
    let end = new Date(st.getFullYear(), st.getMonth(), st.getDate(), fixing.h, fixing.m);
    if (end <= st) end = new Date(end.getTime() + 86400000);
    closeShift(forgot, end); setFixing(null); cheer();
  };

  let card: React.ReactNode;
  if (forgot) {
    const job = s.jobs.find(j => j.id === forgot.jobId) ?? active;
    card = (
      <View style={[styles.alert, styles.lift]} accessibilityRole="alert">
        <Text style={styles.alertTitle}>{tx(`Still at ${mk.job(job)}?`, `עדיין ב${mk.job(job)}?`)}</Text>
        <Text style={styles.alertTxt}>
          {tx(`You clocked in ${dayLabel(new Date(forgot.start).getTime())}, ${mk.dur(now - new Date(forgot.start).getTime(), 'over 12 hours')} ago. If you forgot to clock out, set the time you left.`,
            `נכנסת ב${dayLabel(new Date(forgot.start).getTime())}, לפני ${mk.dur(now - new Date(forgot.start).getTime(), 'יותר מ-12 שעות')}. אם שכחת לצאת, רשום מתי יצאת.`)}
        </Text>
        {!fixing && (
          <View style={styles.btnRow}>
            <Pressable onPress={startFix} style={[styles.smallBtn, { backgroundColor: C.deep }]}>
              <Text style={[styles.smallBtnTxt, { color: C.sun }]}>{tx('Set out time', 'רשום שעת יציאה')}</Text>
            </Pressable>
            <Pressable onPress={() => setDismissed(forgot.id)} style={styles.smallBtn}>
              <Text style={styles.smallBtnTxt}>{tx('I\'m still here', 'אני עדיין כאן')}</Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  } else if (tipsAsk) {
    card = <TipsPrompt key={tipsAsk.day + tipsAsk.job.id} s={s} day={tipsAsk.day} job={tipsAsk.job} name={mk.job(tipsAsk.job)} done={() => setTipsAsk(null)} />;
  } else if (needBackup) {
    card = (
      <Pressable onPress={goSettings} style={styles.nudge} accessibilityRole="button">
        <Text style={styles.nudgeTxt}>
          {lastBackup ? tx(`Last backup was ${Math.floor((now - lastBackup) / 86400000)} days ago.`, `הגיבוי האחרון היה לפני ${Math.floor((now - lastBackup) / 86400000)} ימים.`) : tx('Your hours live only on this phone.', 'השעות שמורות רק בטלפון הזה.')}
          {tx(' Back them up in Settings.', ' אפשר לגבות אותן בהגדרות.')}
        </Text>
      </Pressable>
    );
  } else {
    card = <QuoteCard key={quote.text} q={quote} />;
  }

  return (
    <View style={{ flex: 1, paddingHorizontal: 22 }}>
      <View style={styles.helloRow}>
        <Text style={[styles.hello, { flex: 1 }]} accessibilityRole="header">{greeting(s.settings.name)}</Text>
        <View style={styles.topBtns}>
          <View style={styles.btnPair}>
            <MusicBtn s={s} />
            <CurrencyBtn s={s} />
            <HideBtn s={s} />
          </View>
          <LangBtn s={s} />
        </View>
      </View>
      <Text style={styles.sub}>
        {open
          ? <>{tx(`In at ${mk.job(active)} since ${hhmm(open.start)}. `, `ב${mk.job(active)} מ-${hhmm(open.start)}. `)}<Text style={styles.subBold}>{tx('Tap when you swipe out.', 'לחץ כשאתה מעביר כרטיס ביציאה.')}</Text></>
          : tx('Tap when you swipe your card in.', 'לחץ כשאתה מעביר כרטיס בכניסה.')}
      </Text>
      {card}

      {s.jobs.length > 1 && !fixing && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginTop: 12 }}
          contentContainerStyle={{ gap: 8 }}>
          {s.jobs.map(j => {
            const on = j.id === active.id;
            return (
              <Pressable key={j.id} disabled={!!open}
                onPress={() => { tap(); s.commitSettings({ ...s.settings, activeJobId: j.id }); }}
                style={[styles.chip, on && { backgroundColor: j.color }, !!open && !on && { opacity: 0.4 }]}
                accessibilityRole="radio" accessibilityState={{ selected: on, disabled: !!open }}>
                <View style={[styles.chipDot, { backgroundColor: on ? C.pure : j.color }]} />
                <Text style={[styles.chipText, on && { color: C.onBright }]}>{mk.job(j)}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      <View style={styles.center} onLayout={e => setAreaH(e.nativeEvent.layout.height)}>
        {fixing ? (
          <View style={{ width: '100%', maxWidth: 260 }}>
            <View style={{ flexDirection: 'row' }}>
              <TimeWheel label={tx('Out', 'יציאה')} h={fixing.h} m={fixing.m} tint={C.lilac} onChange={(h, m) => setFixing({ h, m })} />
            </View>
            <Pressable onPress={saveFix} style={[styles.btn, styles.lift]}><Text style={styles.btnTxt}>{tx('Save out time', 'שמור שעת יציאה')}</Text></Pressable>
            <Pressable onPress={() => setFixing(null)} style={{ padding: 10 }}><Text style={styles.close}>{tx('Cancel', 'ביטול')}</Text></Pressable>
          </View>
        ) : areaH > 0 && (
          <>
            <Dial size={dial} active={!!open} armed={armed ? (open ? 'out' : 'in') : false} hours={open ? shiftMs(open, now) / 3600000 : 0} onPress={press}
              label={armed ? (open ? tx('Clock out?', 'לצאת?') : tx('Clock in?', 'להיכנס?')) : open ? tx('Clock out', 'יציאה') : tx('Clock in', 'כניסה')}
              time={armed ? tx('Tap again to confirm', 'לחץ שוב לאישור') : open ? (mk.on ? tx('Shift running', 'משמרת פעילה') : fmtClock(shiftMs(open, now))) : hhmm(now)} />
            {armed ? (
              <Pressable onPress={() => { tap(); setArmed(false); }} style={[styles.cancelBtn, styles.lift]} accessibilityRole="button">
                <Text style={styles.cancelTxt}>{open ? tx('Cancel, stay clocked in', 'ביטול, להישאר במשמרת') : tx('Cancel, don\'t clock in', 'ביטול, לא להיכנס')}</Text>
              </Pressable>
            ) : <TargetLine s={s} now={now} />}
          </>
        )}
      </View>

      <View style={styles.row}>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.white }]}>
          <Text style={[styles.pillNum, mk.on && styles.pillMasked]}>{mk.dur(day.netMs, tx('Hours today', 'שעות היום'))}</Text>
          {anyRate && <Text style={[styles.pillMoney, mk.on && styles.pillMaskedMoney]}>{mk.money(day.pay, tx('Pay today', 'שכר היום'))}</Text>}
          <Text style={styles.pillLbl}>{breakToday > 0 ? (mk.on ? tx('after the break', 'אחרי ההפסקה') : tx(`today, after ${breakToday}m break`, `היום, אחרי ${breakToday} ד׳ הפסקה`)) : mk.on ? tx('so far', 'עד עכשיו') : tx('today', 'היום')}</Text>
        </View>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.mint }]}>
          <Text style={[styles.pillNum, mk.on && styles.pillMasked, { color: C.onBright }]}>{anyRate ? mk.money(month.pay, tx('Month pay', 'שכר החודש')) : mk.dur(month.netMs, tx('Month hours', 'שעות החודש'))}</Text>
          {s.settings.goal > 0 ? (
            <>
              <Bar value={month.pay} goal={s.settings.goal} />
              <Text style={[styles.pillLbl, { color: C.onBright }]}>{mk.on ? tx('Progress to your goal', 'התקדמות ליעד') : tx(`${Math.round((month.pay / s.settings.goal) * 100)}% of ${money(s.settings.goal)}`, `${Math.round((month.pay / s.settings.goal) * 100)}% מתוך ${money(s.settings.goal)}`)}</Text>
            </>
          ) : (
            <>
              <Text style={[styles.pillSmall, { color: C.onBright }]}>{mk.dur(month.netMs, tx('Hours this month', 'שעות החודש'))}</Text>
              <Text style={[styles.pillLbl, { color: C.onBright }]}>{tx(`${mName(d.getMonth())} so far`, `${mName(d.getMonth())} עד עכשיו`)}</Text>
            </>
          )}
        </View>
      </View>
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </View>
  );
}

// Under the button while a shift runs: when the next thousand or the goal arrives. Takes the cancel button's space, so nothing moves.
function TargetLine({ s, now }: { s: Store; now: number }) {
  const minute = Math.floor(now / 60000);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = React.useMemo(() => nextTarget(s, now), [minute, s.shifts, s.jobs, s.settings, s.breaks, s.tips, s.off, s.deals]);
  const hide = s.settings.privacy;
  if (!t || (hide && t.at === null)) return <View style={styles.target} />;
  const what = hide ? (t.goal ? tx('Your goal', 'היעד שלך') : tx('The next milestone', 'אבן הדרך הבאה'))
    : t.goal ? tx(`Your ${money(t.amount)} goal`, `היעד, ${money(t.amount)}`) : tx(`${money(t.amount)} this month`, `${money(t.amount)} החודש`);
  return (
    <View style={styles.target}>
      <Text style={styles.targetTxt}>{t.at !== null ? tx(`${what}: around ${hhmm(t.at)}`, `${what}: בערך ב-${hhmm(t.at)}`) : tx(`${money(Math.ceil(t.left))} to ${t.goal ? 'your goal' : money(t.amount)}`, `עוד ${money(Math.ceil(t.left))} ${t.goal ? 'ליעד' : `עד ${money(t.amount)}`}`)}</Text>
      <Text style={styles.targetSub}>{t.at !== null ? tx('if you stay on this shift', 'אם תישאר במשמרת') : tx('not on this shift', 'לא במשמרת הזאת')}</Text>
    </View>
  );
}

function TipsPrompt({ s, day, job, name, done }: { s: Store; day: string; job: Job; name: string; done: () => void }) {
  const key = dayKeyOf(day, job.id);
  const [v, setV] = useState(s.tips[key] ? String(s.tips[key]) : '');
  const save = () => {
    const n = num(v);
    const next = { ...s.tips };
    if (Number.isFinite(n) && n > 0) next[key] = n; else delete next[key];
    s.commitTips(next); cheer(); done();
  };
  return (
    <View style={[styles.alert, styles.lift]}>
      <Text style={styles.alertTitle}>{tx(`Tips at ${name}?`, `טיפים ב${name}?`)}</Text>
      <View style={styles.btnRow}>
        <Text style={styles.shekel}>₪</Text>
        <TextInput value={v} onChangeText={setV} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={C.soft}
          style={[styles.tipsInput, { flex: 1 }]} accessibilityLabel={tx(`Tips at ${name}`, `טיפים ב${name}`)} onSubmitEditing={save} />
        <Pressable onPress={save} style={[styles.smallBtn, { backgroundColor: C.deep }]}>
          <Text style={[styles.smallBtnTxt, { color: C.sun }]}>{tx('Save', 'שמור')}</Text>
        </Pressable>
        <Pressable onPress={done} style={styles.smallBtn}><Text style={styles.smallBtnTxt}>{tx('Skip', 'דלג')}</Text></Pressable>
      </View>
    </View>
  );
}

/* ---------------- Month ---------------- */

function MonthScreen({ s, now, editGoal }: { s: Store; now: number; editGoal?: boolean }) {
  const t = new Date(now);
  const [y, setY] = useState(t.getFullYear());
  const [m, setM] = useState(t.getMonth());
  const [sel, setSel] = useState<string | null>(null);
  const [netOpen, setNetOpen] = useState(false);
  const [goalEdit, setGoalEdit] = useState<string | null>(editGoal ? String(s.settings.goal || '') : null);
  const sum = monthSummary(s, y, m, now);
  const mk = maskFor(s);
  const anyRate = s.jobs.some(j => j.rate > 0);
  const payslip = sum.perJob.filter(p => p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  const cash = sum.perJob.filter(p => !p.job.payslip).reduce((a, p) => a + p.wage + p.travel + p.holiday + p.off, 0);
  const hols = holidaysInMonth(y, m);
  const bigText = anyRate ? mk.money(sum.pay, tx('Month pay', 'שכר החודש')) : mk.dur(sum.netMs, tx('Month hours', 'שעות החודש'));
  const bigSize = bigText.length <= 6 ? 46 : bigText.length === 7 ? 40 : 34; // the web can't shrink text to fit
  const board = boardItems(s, y, m, now, mk);
  const net = netEstimate(payslip, cash + sum.tips + sum.deals, s.settings, y, m);
  const first = new Date(y, m, 1).getDay();
  const count = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const go = (dir: number) => { tap(); const d = new Date(y, m + dir, 1); setY(d.getFullYear()); setM(d.getMonth()); };
  const saveGoal = () => {
    if (goalEdit === null) return;
    const n = num(goalEdit);
    s.commitSettings({ ...s.settings, goal: Number.isFinite(n) && n > 0 ? Math.round(n) : 0 });
    setGoalEdit(null); cheer();
  };

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 28 }} keyboardShouldPersistTaps="handled">
      <View style={styles.monthHead}>
        <Pressable onPress={() => go(-1)} hitSlop={12} accessibilityLabel={tx('Previous month', 'החודש הקודם')}><Text style={styles.arrow}>{isHe() ? '›' : '‹'}</Text></Pressable>
        <Text style={styles.monthTitle} accessibilityRole="header">{mName(m)} {y}</Text>
        <Pressable onPress={() => go(1)} hitSlop={12} accessibilityLabel={tx('Next month', 'החודש הבא')}><Text style={styles.arrow}>{isHe() ? '‹' : '›'}</Text></Pressable>
      </View>

      <View style={[styles.totalCard, styles.lift]}>
        <View style={styles.totalHead}>
          <Text style={[styles.totalBig, { flex: 1, fontSize: bigSize }, mk.on && styles.totalMasked]}>{bigText}</Text>
          <View style={[styles.btnPair, { marginTop: 8 }]}><CurrencyBtn s={s} /><HideBtn s={s} style={[styles.hideOnCard, { marginTop: 0 }]} /></View>
        </View>
        <Text style={styles.totalSmall}>
          {mk.on ? tx('Hours and workdays are hidden', 'השעות וימי העבודה מוסתרים') : anyRate ? tx(`${fmtDuration(sum.netMs)} over ${nDays(sum.days)}, before tax`, `${fmtDuration(sum.netMs)} ב-${nDays(sum.days)}, לפני מס`)
            : tx(`${nDays(sum.days)}. Add your hourly rate in Settings.`, `${nDays(sum.days)}. הוסף את השכר לשעה בהגדרות.`)}
        </Text>
        {sum.perJob.length > 1 && sum.perJob.map(p => (
          <View key={p.job.id} style={styles.jobLine}>
            <View style={[styles.chipDot, { backgroundColor: p.job.color, borderColor: C.lilac }]} />
            <Text style={styles.jobLineName} numberOfLines={1}>{mk.job(p.job)}</Text>
            <Text style={styles.jobLineVal}>{mk.dur(p.netMs, tx('Hours', 'שעות'))}</Text>
            <Text style={[styles.jobLineVal, { color: C.sun, minWidth: 64, textAlign: isHe() ? 'left' : 'right' }]}>{mk.money(p.wage + p.tips + p.travel + p.holiday + p.off, tx('Pay', 'שכר'))}</Text>
          </View>
        ))}
        {sum.deals > 0 && (
          <View style={styles.jobLine}>
            <View style={[styles.chipDot, { backgroundColor: C.sun, borderColor: C.lilac }]} />
            <Text style={styles.jobLineName} numberOfLines={1}>{tx('Deals', 'עסקאות')}</Text>
            <Text style={[styles.jobLineVal, { color: C.sun, minWidth: 64, textAlign: isHe() ? 'left' : 'right' }]}>{mk.money(sum.deals, tx('Profit', 'רווח'))}</Text>
          </View>
        )}

        <View style={styles.cardRule} />
        {goalEdit !== null ? (
          <View style={[styles.btnRow, { marginTop: 0 }]}>
            <Text style={[styles.shekel, { color: C.onDeep }]}>₪</Text>
            <TextInput value={goalEdit} onChangeText={setGoalEdit} keyboardType="number-pad" autoFocus onSubmitEditing={saveGoal}
              style={[styles.tipsInput, { flex: 1 }]} placeholder={tx('Monthly goal', 'יעד חודשי')} placeholderTextColor={C.soft} accessibilityLabel={tx('Monthly goal', 'יעד חודשי')} />
            <Pressable onPress={saveGoal} style={[styles.smallBtn, { backgroundColor: C.sun }]}><Text style={[styles.smallBtnTxt, { color: C.onBright }]}>{tx('Save', 'שמור')}</Text></Pressable>
          </View>
        ) : s.settings.goal > 0 ? (
          <Pressable onPress={() => setGoalEdit(String(s.settings.goal))} accessibilityRole="button" accessibilityLabel={tx('Edit monthly goal', 'ערוך את היעד החודשי')}>
            <View style={styles.goalHead}>
              <Text style={styles.goalTxt}>{mk.on ? tx('Progress to your goal', 'התקדמות ליעד') : tx(`${money(sum.pay)} of ${money(s.settings.goal)} goal`, `${money(sum.pay)} מתוך יעד של ${money(s.settings.goal)}`)}</Text>
              <Text style={styles.goalEdit}>{tx('Edit', 'עריכה')}</Text>
            </View>
            <Bar value={sum.pay} goal={s.settings.goal} dark />
            <Text style={styles.goalSub}>
              {sum.pay >= s.settings.goal ? tx('Goal reached. Nice work.', 'הגעת ליעד. כל הכבוד.') : mk.on ? tx('Keep going', 'ממשיכים') : tx(`${money(s.settings.goal - sum.pay)} to go`, `נשארו ${money(s.settings.goal - sum.pay)}`)}
            </Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => setGoalEdit('')} accessibilityRole="button"><Text style={styles.goalEdit}>{tx('Set a monthly goal', 'הצב יעד חודשי')}</Text></Pressable>
        )}

        {anyRate && sum.pay > 0 && (
          <>
            <View style={styles.cardRule} />
            <View style={styles.goalHead}>
              <Text style={styles.netTxt}>{mk.on ? tx('After-tax estimate', 'הערכה אחרי מס') : tx(`About ${money(net.net)} after tax`, `בערך ${money(net.net)} אחרי מס`)}</Text>
              <InfoBtn open={netOpen} onPress={() => setNetOpen(!netOpen)} label={tx('How the after-tax estimate works', 'איך מחושבת ההערכה אחרי מס')} />
            </View>
            {netOpen && (
              <View style={styles.breakdown}>
                <Line left={tx('On payslips, gross', 'ברוטו בתלושים')} right={mk.money(net.gross, '')} />
                <Line left={tx('Income tax', 'מס הכנסה')} mid={tx(`after ${net.points.total} credit points`, `אחרי ${net.points.total} נקודות זיכוי`)} right={mk.on ? '' : `−${money(net.tax)}`} />
                <Line left={tx('National + health insurance', 'ביטוח לאומי ובריאות')} right={mk.on ? '' : `−${money(net.ni)}`} />
                {net.pension > 0 && <Line left={tx(`Pension ${s.settings.pension}%`, `פנסיה ${s.settings.pension}%`)} right={mk.on ? '' : `−${money(net.pension)}`} />}
                {cash > 0 && <Line left={tx('Not on a payslip', 'לא בתלוש')} right={mk.on ? '' : `+${money(cash)}`} />}
                {sum.tips > 0 && <Line left={tx('Tips', 'טיפים')} right={mk.on ? '' : `+${money(sum.tips)}`} />}
                {sum.deals > 0 && <Line left={tx('Deals', 'עסקאות')} right={mk.on ? '' : `+${money(sum.deals)}`} />}
                <Line left={tx('Estimated net', 'נטו משוער')} strong right={mk.money(net.net, '')} />
                <Text style={styles.note}>
                  {tx(`2026 rates. Credit points: ${s.settings.points} as a resident${net.points.soldier ? `, plus 2 as a discharged soldier until ${monthName(s.settings.soldierTo)}` : ''}${net.points.degree ? ', plus 1 for your degree' : ''}. Weekly overtime past 42 hours isn't counted. Your payslip has the final numbers.`,
                    `לפי שיעורי 2026. נקודות זיכוי: ${s.settings.points} כתושב${net.points.soldier ? `, ועוד 2 כחייל משוחרר עד ${monthName(s.settings.soldierTo)}` : ''}${net.points.degree ? ', ועוד 1 על התואר' : ''}. שעות נוספות שבועיות מעל 42 לא נספרות. המספרים הסופיים בתלוש.`)}
                </Text>
              </View>
            )}
          </>
        )}
      </View>

      <DealsCard s={s} y={y} m={m} now={now} showMonth={(yy, mm) => { setY(yy); setM(mm); }} />

      <Board items={board} onGo={go} open={s.settings.boardOpen} setOpen={v => s.commitSettings({ ...s.settings, boardOpen: v })} />

      <View style={styles.grid}>
        {[0, 1, 2, 3, 4, 5, 6].map(i => <Text key={i} style={styles.wk}>{dayLetter(i)}</Text>)}
        {cells.map((n, i) => {
          if (!n) return <View key={i} style={styles.cell} />;
          const key = `${y}-${pad(m + 1)}-${pad(n)}`;
          const det = sum.perDay[key];
          const worked = !!det && det.rows.length > 0;
          const holidayOnly = worked && det.rows.every(r => r.netMs === 0 && r.holiday > 0);
          const offOnly = worked && det.rows.every(r => !!r.off);
          const offMark = offOnly ? (det.rows.some(r => r.off === 'sick') ? '🤒' : '🌴') : '';
          const lead = holidayOnly ? C.sun : offOnly ? C.white : worked ? [...det.rows].sort((a, b) => b.netMs - a.netMs)[0].job.color : C.white;
          const holiday = hols.some(h => h.date === key);
          const rest = worked && det.rows.some(r => r.parts.rest + r.parts.rest175 + r.parts.rest200 > 0);
          const isToday = key === dayKey(t);
          return (
            <Pressable key={i} style={styles.cell} onPress={() => { tap(); setSel(key); }}
              accessibilityLabel={`${n} ${mName(m)}${offOnly ? (offMark === '🤒' ? tx(', sick day', ', יום מחלה') : tx(', vacation', ', חופשה')) : worked ? (mk.on ? tx(', worked', ', עבדת') : `, ${fmtDuration(det.netMs)}, ${money(det.pay)}`) : ''}`}>
              <View style={[styles.dayBox, { backgroundColor: lead }, holiday && !worked && styles.holidayBox, worked && styles.dayLift, isToday && styles.today]}>
                <Text style={[styles.dayNum, lead !== C.white && { color: C.onBright }]}>{n}</Text>
                {offOnly ? <Text style={styles.dayEmoji}>{offMark}</Text> : worked && <Text style={[styles.dayAmt, lead !== C.white && { color: C.onBright }]} numberOfLines={1}>
                  {mk.on ? tx('Pay', 'שכר') : anyRate ? money(det.pay) : (det.netMs / 3600000).toFixed(1)}
                </Text>}
                {worked && (det.rows.length > 1 || rest) && (
                  <View style={styles.dayDots}>
                    {det.rows.length > 1 && det.rows.map(r => <View key={r.job.id} style={[styles.miniDot, { backgroundColor: r.job.color }]} />)}
                    {rest && <View style={[styles.miniDot, { backgroundColor: C.sun }]} />}
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legendWrap}>
        <View style={styles.legend}>
          <View style={[styles.miniDot, { backgroundColor: C.sun }]} />
          <Text style={styles.legendTxt}>{tx('Shabbat or holiday hours, paid at 150%', 'שעות בשבת או בחג, ב-150%')}</Text>
        </View>
        <View style={styles.legend}>
          <View style={[styles.legendBox, { backgroundColor: C.sun }]} />
          <Text style={styles.legendTxt}>{tx('Paid holiday', 'חג בתשלום')}</Text>
          <View style={[styles.legendBox, styles.holidayBox, { marginStart: 12 }]} />
          <Text style={styles.legendTxt}>{tx('Holiday or special day', 'חג או יום מיוחד')}</Text>
        </View>
        <View style={styles.legend}>
          <Text style={styles.legendEmoji}>🌴</Text>
          <Text style={styles.legendTxt}>{tx('Vacation', 'חופשה')}</Text>
          <Text style={[styles.legendEmoji, { marginStart: 12 }]}>🤒</Text>
          <Text style={styles.legendTxt}>{tx('Sick day', 'יום מחלה')}</Text>
        </View>
      </View>
      <PayslipCheck s={s} y={y} m={m} now={now} perJob={sum.perJob} />
      {canBackup && <ReportBtn key={`${y}-${m}`} s={s} y={y} m={m} />}
      {sel && <DaySheet day={sel} s={s} now={now} close={() => setSel(null)} />}
    </ScrollView>
  );
}

const tone = (t: BoardItem['tone']) => ({ paid: C.sun, day: C.lilac, goal: C.mint, note: C.white })[t];
const toneText = (t: BoardItem['tone']) => (t === 'paid' || t === 'goal' ? C.onBright : C.ink);

// The "This month" board opens and closes. Closed, it keeps the first item's headline in view.
function Board({ items, onGo, open, setOpen }: { items: BoardItem[]; onGo: (dir: number) => void; open: boolean; setOpen: (v: boolean) => void }) {
  const shown = open ? items : items.slice(0, 1);
  const more = items.length - shown.length;
  return (
    <View style={[styles.board, styles.lift]}>
      <Pressable onPress={() => { tap(); setOpen(!open); }} style={styles.boardHead} accessibilityRole="button" accessibilityState={{ expanded: open }}
        accessibilityLabel={tx(open ? 'This month, tap to close' : 'This month, tap to open', open ? 'החודש, לחץ כדי לסגור' : 'החודש, לחץ כדי לפתוח')}>
        <Text style={[styles.boardTitle, { flex: 1, marginBottom: 0 }]}>{tx('This month', 'החודש')}</Text>
        {items.length > 1 && <Text style={styles.boardCount}>{open ? tx('Show less', 'פחות') : tx(`${items.length} notes`, `${items.length} עדכונים`)}</Text>}
        <View style={[styles.boardToggle, open && { backgroundColor: C.deep }]}>
          <Text style={[styles.boardToggleTxt, open && { color: C.sun }]}>{open ? '−' : '+'}</Text>
        </View>
      </Pressable>
      {items.length === 0
        ? <Text style={styles.boardBody}>{tx('A regular month: no holidays and nothing to remember.', 'חודש רגיל: אין חגים ואין מה לזכור.')}</Text>
        : shown.map((it, i) => (
          <Pressable key={it.key} disabled={!it.go && open} onPress={() => (it.go ? onGo(it.go) : !open && setOpen(true))}
            accessibilityRole={it.go || !open ? 'button' : undefined}
            style={[styles.boardRow, i > 0 && styles.boardRule]}>
            <View style={[styles.boardChip, { backgroundColor: tone(it.tone) }]}>
              <Text style={[styles.boardChipTxt, { color: toneText(it.tone) }]} numberOfLines={1}>{it.chip}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.boardItemTitle}>{it.title}</Text>
              {open && !!it.body && <Text style={styles.boardBody}>{it.body}</Text>}
              {open && it.lines?.map(l => (
                <View key={l} style={styles.boardLine}>
                  <View style={styles.boardTick} />
                  <Text style={[styles.boardBody, { flex: 1, marginTop: 0 }]}>{l}</Text>
                </View>
              ))}
              {open && !!it.foot && <Text style={styles.boardFoot}>{it.foot}</Text>}
            </View>
            {!!it.go && <Text style={styles.boardArrow}>{(it.go < 0) !== isHe() ? '‹' : '›'}</Text>}
          </Pressable>
        ))}
      {more > 0 && (
        <Pressable onPress={() => { tap(); setOpen(true); }} style={styles.boardMore} accessibilityRole="button">
          <Text style={styles.link}>{tx(`${more} more: holidays, goal, reminders`, `עוד ${more}: חגים, יעד ותזכורות`)}</Text>
        </Pressable>
      )}
    </View>
  );
}

// Compare the month with the payslip: the gross against the hours, the deductions against the estimate.
function PayslipCheck({ s, y, m, now, perJob }: { s: Store; y: number; m: number; now: number; perJob: MonthJob[] }) {
  const ym = `${y}-${pad(m + 1)}`;
  const t = new Date(now);
  const past = y < t.getFullYear() || (y === t.getFullYear() && m < t.getMonth());
  const jobs = perJob.filter(p => p.job.payslip && p.job.rate > 0);
  const any = jobs.some(p => s.payslips[`${ym}|${p.job.id}`]);
  if (!jobs.length || (!past && !any)) return null;
  const mk = maskFor(s);
  return (
    <View style={[styles.board, styles.lift, { marginTop: 18, marginBottom: 0 }]}>
      <Text style={styles.boardTitle}>{tx('Payslip check', 'בדיקת תלוש')}</Text>
      {mk.on
        ? <Text style={styles.boardBody}>{tx('Hidden while Hide is on.', 'מוסתר כשההסתרה פעילה.')}</Text>
        : jobs.map(p => <SlipJob key={p.job.id + ym} s={s} p={p} ym={ym} y={y} m={m} named={jobs.length > 1} />)}
    </View>
  );
}

function SlipJob({ s, p, ym, y, m, named }: { s: Store; p: MonthJob; ym: string; y: number; m: number; named: boolean }) {
  const key = `${ym}|${p.job.id}`;
  const saved = s.payslips[key];
  const [gross, setGross] = useState(saved?.gross ? String(saved.gross) : '');
  const [net, setNet] = useState(saved?.net ? String(saved.net) : '');
  const [open, setOpen] = useState(false);
  const H = 3600000;
  const commit = (g: string, n: string) => {
    const gv = num(g), nv = num(n);
    const next = { ...s.payslips };
    const rec = { gross: Number.isFinite(gv) && gv > 0 ? gv : 0, net: Number.isFinite(nv) && nv > 0 ? nv : 0 };
    if (rec.gross || rec.net) next[key] = rec; else delete next[key];
    s.commitPayslips(next);
  };
  const app = p.wage + p.travel + p.holiday + p.off;
  const g = saved?.gross ?? 0, n = saved?.net ?? 0;
  const diff = g - app;
  const close = Math.abs(diff) < Math.max(30, app * 0.01);
  const est = netEstimate(g, 0, s.settings, y, m);
  const expected = est.tax + est.ni + est.pension;
  const showParts = open || (g > 0 && !close && diff < 0);
  return (
    <View style={{ marginTop: 6 }}>
      {named && <Text style={styles.boardItemTitle}>{p.job.name}</Text>}
      <Text style={styles.boardBody}>{tx(`Your hours here add up to ${money(app)} before tax, tips not included.`, `השעות שלך כאן מסתכמות ב-${money(app)} לפני מס, בלי טיפים.`)}</Text>
      <View style={styles.slipRow}>
        <Text style={styles.slipLbl}>{tx('Gross on the payslip', 'ברוטו בתלוש')}</Text>
        <Text style={styles.breakLbl}>₪</Text>
        <TextInput value={gross} onChangeText={v => { setGross(v); commit(v, net); }} keyboardType="decimal-pad" placeholder="0"
          placeholderTextColor={C.soft} style={[styles.breakInput, { width: 104 }]} accessibilityLabel={tx('Gross on the payslip', 'ברוטו בתלוש')} />
      </View>
      <View style={styles.slipRow}>
        <Text style={styles.slipLbl}>{tx('Net to your bank', 'נטו לבנק')}</Text>
        <Text style={styles.breakLbl}>₪</Text>
        <TextInput value={net} onChangeText={v => { setNet(v); commit(gross, v); }} keyboardType="decimal-pad" placeholder="0"
          placeholderTextColor={C.soft} style={[styles.breakInput, { width: 104 }]} accessibilityLabel={tx('Net to your bank', 'נטו לבנק')} />
      </View>
      {g > 0 && (
        <View style={[styles.slipVerdict, { backgroundColor: close ? C.mint : diff < 0 ? C.coral : C.sun }]}>
          <Text style={[styles.slipVerdictTxt, !close && diff < 0 && { color: C.pure }]}>
            {close ? tx(`Matches your hours, within ${money(Math.abs(diff))}.`, `תואם לשעות שלך, בהפרש של עד ${money(Math.abs(diff))}.`)
              : diff < 0 ? tx(`${money(-diff)} less than your hours. Compare the lines below with the payslip: overtime, Shabbat hours, travel and holiday pay are the usual gaps.`,
                `${money(-diff)} פחות מהשעות שלך. השווה את השורות למטה לתלוש: שעות נוספות, שעות שבת, נסיעות ודמי חגים הם הפערים הנפוצים.`)
                : tx(`${money(diff)} more than your hours. It may be a bonus, convalescence pay, or hours missing from the app.`,
                  `${money(diff)} יותר מהשעות שלך. אולי בונוס, דמי הבראה, או שעות שחסרות באפליקציה.`)}
          </Text>
        </View>
      )}
      {g > 0 && n > 0 && (
        <Text style={[styles.boardBody, { marginTop: 8 }]}>
          {tx(`Deductions on the payslip: ${money(g - n)}. The app expects about ${money(expected)} for ${est.pension > 0 ? 'tax, national insurance and pension' : 'tax and national insurance'}.`,
            `הניכויים בתלוש: ${money(g - n)}. האפליקציה מצפה לבערך ${money(expected)} של ${est.pension > 0 ? 'מס, ביטוח לאומי ופנסיה' : 'מס וביטוח לאומי'}.`)}
          {Math.abs(g - n - expected) > 150 ? tx(' A bigger gap is often pension, meals or another deduction listed on the payslip.', ' פער גדול יותר הוא בדרך כלל פנסיה, ארוחות או ניכוי אחר שמופיע בתלוש.') : ''}
        </Text>
      )}
      <Pressable onPress={() => { tap(); setOpen(!open); }} style={[styles.goalHead, { marginTop: 10 }]} accessibilityRole="button" accessibilityState={{ expanded: showParts }}>
        <Text style={styles.link}>{showParts ? tx('What the app counted', 'מה האפליקציה ספרה') : tx('Show what the app counted', 'הצג מה האפליקציה ספרה')}</Text>
      </Pressable>
      {showParts && (
        <View style={styles.breakdown}>
          {PARTS.filter(x => p.parts[x.key] > 0).map(x => (
            <Line key={x.key} left={`${x.label} ${Math.round(x.mult * 100)}%`} mid={fmtDuration(p.parts[x.key])} right={money((p.parts[x.key] / H) * x.mult * p.job.rate)} />
          ))}
          {p.travel > 0 && <Line left={tx('Travel', 'נסיעות')} right={money(p.travel)} />}
          {p.holiday > 0 && <Line left={tx('Holiday pay', 'דמי חגים')} right={money(p.holiday)} />}
          {p.vacDays + p.sickDays > 0 && <Line left={tx('Vacation and sick days', 'ימי חופשה ומחלה')} mid={nDays(p.vacDays + p.sickDays)} right={money(p.off)} />}
          <Line left={tx('Gross by your hours', 'ברוטו לפי השעות')} right={money(app)} strong />
        </View>
      )}
    </View>
  );
}

// Makes the month's PDF, then shares it from a second tap (the iPhone opens the share sheet only right after a tap).
function ReportBtn({ s, y, m }: { s: Store; y: number; m: number }) {
  const [state, setState] = useState<'idle' | 'making' | { blob: Blob; name: string }>('idle');
  const [msg, setMsg] = useState('');
  const make = async () => {
    tap(); setMsg(''); setState('making');
    // The report is a record next to the payslip, so it is always in shekels.
    const was = currency(); setCurrency('ILS');
    try { setState(await makeMonthReport(s, y, m)); cheer(); }
    catch { setState('idle'); setMsg(tx("The PDF couldn't be made. Try again.", 'לא הצלחתי ליצור את ה-PDF. נסה שוב.')); }
    finally { setCurrency(was); }
  };
  const share = async () => {
    if (typeof state !== 'object') return;
    const how = await shareFile(state.blob, state.name);
    if (how === 'downloaded') setMsg(tx('PDF downloaded.', 'ה-PDF ירד.'));
  };
  const ready = typeof state === 'object';
  return (
    <View style={{ marginTop: 18 }}>
      <Pressable onPress={ready ? share : make} disabled={state === 'making'}
        style={[styles.btn, styles.lift, { marginTop: 0 }, ready && { backgroundColor: C.mint }, state === 'making' && { opacity: 0.6 }]} accessibilityRole="button">
        <Text style={[styles.btnTxt, ready && { color: C.onBright }]}>
          {ready ? tx('Share the PDF', 'שתף את ה-PDF') : state === 'making' ? tx('Making the PDF...', 'יוצר PDF...') : tx(`Make a PDF of ${mName(m)}`, `צור PDF של ${mName(m)}`)}
        </Text>
      </Pressable>
      <Text style={[styles.note, { textAlign: 'center' }]}>
        {msg || (ready ? tx(`${state.name} is ready. Save it to Files or send it.`, `הקובץ ${state.name} מוכן. שמור אותו בקבצים או שלח אותו.`)
          : tx('Every day, shift, note and total of the month, with real numbers even when Hide is on.', 'כל יום, משמרת, הערה וסכום של החודש, עם המספרים האמיתיים גם כשההסתרה פעילה.'))}
      </Text>
    </View>
  );
}

function DaySheet({ day, s, now, close }: { day: string; s: Store; now: number; close: () => void }) {
  const det = dayDetail(s, day, now);
  const mk = maskFor(s);
  const dayHols = holidaysInMonth(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1).filter(h => h.date === day);
  const paidHol = dayHols.find(h => h.paid);
  const [jobId, setJobId] = useState(s.settings.activeJobId || s.jobs[0].id);
  const [times, setTimes] = useState(() => lastTimes(s.shifts, jobId));
  const [err, setErr] = useState('');
  const [info, setInfo] = useState<Record<string, boolean>>({});
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [yy, mm, dd] = day.split('-').map(Number);
  const date = new Date(yy, mm - 1, dd);
  const anyRate = s.jobs.some(j => j.rate > 0);
  const span = ((times.oh * 60 + times.om) - (times.ih * 60 + times.im) + 1440) % 1440;
  const addJob = s.jobs.find(j => j.id === jobId) ?? s.jobs[0];

  // What this shift would add, with overtime and Shabbat worked out.
  const draft = (): Shift => {
    const start = new Date(yy, mm - 1, dd, times.ih, times.im);
    return { id: 'draft', jobId, start: start.toISOString(), end: new Date(start.getTime() + span * 60000).toISOString() };
  };
  const preview = span > 0 && addJob.rate > 0
    ? dayDetail({ ...s, shifts: [...s.shifts, draft()] }, day, now).wage - det.wage : 0;

  const pickJob = (id: string) => { tap(); setJobId(id); setTimes(lastTimes(s.shifts, id)); setErr(''); };
  const add = () => {
    if (span === 0) { setErr(tx('In and out are the same time. Move one of the wheels.', 'שעת הכניסה והיציאה זהות. הזז אחד הגלגלים.')); return; }
    s.commitShifts([...s.shifts, { ...draft(), id: uid() }]);
    // Worked after all: the day is no longer off at this job.
    if (s.off[dayKeyOf(day, jobId)]) { const next = { ...s.off }; delete next[dayKeyOf(day, jobId)]; s.commitOff(next); }
    setErr(''); cheer();
  };
  const setOff = (job: Job, kind: OffKind | null) => {
    tap();
    const next = { ...s.off };
    if (kind) next[dayKeyOf(day, job.id)] = kind; else delete next[dayKeyOf(day, job.id)];
    s.commitOff(next);
  };
  const saveNote = (id: string, note: string) =>
    s.commitShifts(s.shifts.map(q => (q.id === id ? { ...q, note: note.trim() ? note : undefined } : q)));
  // Jobs that could take this day off: paid, no shifts, and no holiday pay already covering it.
  // Only jobs usually worked on this weekday, unless the day is already marked.
  const offJobs = s.jobs.filter(j => j.rate > 0 && (j.workDays.includes(date.getDay()) || !!s.off[dayKeyOf(day, j.id)])
    && !det.rows.some(r => r.job.id === j.id && (r.shifts.length > 0 || r.holiday > 0)));
  const setBreak = (job: Job, text: string) => {
    const n = parseInt(text.replace(/\D/g, ''), 10);
    const next = { ...s.breaks };
    if (Number.isNaN(n)) delete next[dayKeyOf(day, job.id)]; else next[dayKeyOf(day, job.id)] = Math.min(n, 600);
    s.commitBreaks(next);
  };
  const setTips = (job: Job, text: string) => {
    const n = num(text);
    const next = { ...s.tips };
    if (Number.isFinite(n) && n > 0) next[dayKeyOf(day, job.id)] = n; else delete next[dayKeyOf(day, job.id)];
    s.commitTips(next);
  };

  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={close} accessibilityLabel={tx('Close', 'סגור')} />
      <View style={styles.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingBottom: 34 }}>
          <View style={styles.sheetHead}>
            <Text style={[styles.sheetTitle, { flex: 1 }]}>{isHe() ? `${dayName(date.getDay())}, ${dd} ב${mName(mm - 1)}` : `${dayName(date.getDay())}, ${dd} ${mName(mm - 1)}`}</Text>
            <Pressable onPress={close} style={[styles.doneTop, styles.lift]} hitSlop={8} accessibilityRole="button"
              accessibilityLabel={tx('Done, close the day', 'סיום, סגור את היום')}>
              <Text style={styles.doneTopTxt}>{tx('Done', 'סיום')}</Text>
            </Pressable>
          </View>
          {anyRate && det.rows.length > 0 && (
            <Text style={[styles.sheetTotal, mk.on && { fontSize: 22 }]}>{mk.on ? tx('Pay for the day', 'שכר היום') : money(det.pay)} {!mk.on && det.netMs > 0 && <Text style={styles.sheetTotalSub}>{tx(`for ${fmtDuration(det.netMs)}`, `על ${fmtDuration(det.netMs)}`)}</Text>}</Text>
          )}
          {dayHols.length > 0 && (
            <View style={styles.holRow}>
              {dayHols.map(h => (
                <View key={h.name} style={[styles.holChip, h.paid && { backgroundColor: C.sun }]}>
                  <Text style={[styles.holChipTxt, h.paid && { color: C.onBright }]}>{holName(h)}{h.paid ? tx(', paid holiday', ', חג בתשלום') : ''}</Text>
                </View>
              ))}
            </View>
          )}
          {paidHol && s.jobs.filter(j => j.rate > 0 && j.holidayPay && !det.rows.some(r => r.job.id === j.id && r.holiday > 0) && !det.rows.some(r => r.job.id === j.id && r.shifts.length)).map(j => (
            <Text key={j.id} style={styles.note}>{mk.job(j)}: {tx('no holiday pay.', 'אין דמי חג.')} {holidayCheck(s, j, day).reason}</Text>
          ))}
          {det.rows.length === 0 && <Text style={styles.sub2}>{tx('No hours on this day yet. Add a shift below.', 'אין עדיין שעות ביום הזה. אפשר להוסיף משמרת למטה.')}</Text>}

          {det.rows.map(r => {
            const custom = typeof s.breaks[dayKeyOf(day, r.job.id)] === 'number';
            const open = !!info[r.job.id];
            return (
              <View key={r.job.id} style={styles.jobBlock}>
                <View style={styles.jobBlockHead}>
                  <View style={[styles.chipDot, { backgroundColor: r.job.color }]} />
                  <Text style={styles.jobBlockName}>{mk.job(r.job)}</Text>
                  {r.job.rate > 0 && <Text style={styles.jobBlockPay}>{mk.money(r.pay, tx('Pay', 'שכר'))}</Text>}
                  <InfoBtn open={open} onPress={() => setInfo({ ...info, [r.job.id]: !open })} label={tx(`Pay details for ${mk.job(r.job)}`, `פירוט השכר ב${mk.job(r.job)}`)} />
                </View>
                {r.shifts.map(x => (
                  <View key={x.id} style={styles.shiftWrap}>
                    <View style={styles.shiftRow}>
                      <Text style={styles.shiftTxt}>
                        {tx(`${hhmm(x.start)} to ${x.end ? hhmm(x.end) : 'now'}`, `${hhmm(x.start)} עד ${x.end ? hhmm(x.end) : 'עכשיו'}`)}
                        {x.end && dayKey(new Date(x.end)) !== day ? ' (+1)' : ''}
                      </Text>
                      <Text style={styles.shiftDur}>{mk.dur(shiftMs(x, now), tx('Length', 'משך'))}</Text>
                      {confirmDel !== x.id && (
                        <Pressable onPress={() => { tap(); setConfirmDel(x.id); }} hitSlop={10}
                          accessibilityLabel={tx(`Delete shift ${hhmm(x.start)}`, `מחק משמרת ${hhmm(x.start)}`)}>
                          <Text style={styles.del}>{tx('Delete', 'מחק')}</Text>
                        </Pressable>
                      )}
                    </View>
                    {confirmDel === x.id && (
                      <ConfirmDelete what={tx(`Delete the ${hhmm(x.start)} shift?`, `למחוק את המשמרת של ${hhmm(x.start)}?`)}
                        onYes={() => { s.commitShifts(s.shifts.filter(q => q.id !== x.id)); setConfirmDel(null); }}
                        onNo={() => setConfirmDel(null)} />
                    )}
                    <NoteField key={x.id} initial={x.note ?? ''} onChange={v => saveNote(x.id, v)} />
                  </View>
                ))}
                {!!r.off && (
                  <Text style={styles.offLine}>
                    {r.off === 'vacation'
                      ? `🌴 ${tx('Vacation day', 'יום חופשה')}${mk.on ? '' : r.offHours ? tx(`: your average day, ${fmtDuration(r.offHours * 3600000)}, at ${money(r.job.rate)} an hour`, `: היום הממוצע שלך, ${fmtDuration(r.offHours * 3600000)}, לפי ${money(r.job.rate)} לשעה`) : ''}`
                      : `🤒 ${tx('Sick day', 'יום מחלה')} ${r.sickDay}: ${r.offFrac === 0 ? tx('the first day of an illness is unpaid by law', 'לפי החוק היום הראשון של מחלה לא משולם') : r.offFrac === 0.5 ? tx('half pay by law', 'חצי תשלום לפי החוק') : tx('full pay', 'תשלום מלא')}`}
                  </Text>
                )}
                {!!r.off && !r.offHours && (
                  <Text style={styles.note}>{tx('There are no shifts in the 3 months before this day to work out an average day, so it shows ₪0.', 'אין משמרות ב-3 החודשים שלפני היום הזה כדי לחשב יום ממוצע, ולכן מוצג ₪0.')}</Text>
                )}
                {r.shifts.length > 0 && (
                  <View style={styles.breakRow}>
                    <Text style={styles.breakLbl}>{tx('Break', 'הפסקה')}</Text>
                    <TextInput value={String(r.breakMin)} onChangeText={v => setBreak(r.job, v)} keyboardType="number-pad"
                      style={styles.breakInput} accessibilityLabel={tx(`Break minutes for ${mk.job(r.job)}`, `דקות הפסקה ב${mk.job(r.job)}`)} selectTextOnFocus />
                    <Text style={styles.breakLbl}>{tx('min', 'דק׳')}</Text>
                    <View style={{ flex: 1 }} />
                    {custom
                      ? <Pressable onPress={() => setBreak(r.job, '')} hitSlop={8}><Text style={styles.link}>{tx(`Use default (${r.job.breakMin}m)`, `ברירת מחדל (${r.job.breakMin} ד׳)`)}</Text></Pressable>
                      : <Text style={styles.breakHint}>{tx('default', 'ברירת מחדל')}</Text>}
                  </View>
                )}
                {r.job.tips && <TipsField key={`${day}${r.job.id}`} initial={r.tips} onChange={v => setTips(r.job, v)} name={mk.job(r.job)} />}
                {r.shifts.length > 0 && <Text style={styles.netLine}>{mk.on ? tx('Time worked after the break is hidden', 'זמן העבודה אחרי ההפסקה מוסתר') : tx(`Worked ${fmtDuration(r.netMs)} after the break`, `עבדת ${fmtDuration(r.netMs)} אחרי ההפסקה`)}</Text>}
                {r.travel > 0 && <Text style={styles.netLine}>{mk.on ? tx('Travel pay included', 'כולל דמי נסיעות') : tx(`Travel pay ${money(r.travel)} included`, `כולל דמי נסיעות ${money(r.travel)}`)}</Text>}
                {r.holiday > 0 && (
                  <Text style={styles.netLine}>
                    {mk.on ? tx(`Holiday pay for ${r.holidayName}`, `דמי חג על ${r.holidayName}`) : tx(`Holiday pay for ${r.holidayName}: your average day, ${fmtDuration((r.holidayHours ?? 0) * 3600000)}, at ${money(r.job.rate)} an hour`, `דמי חג על ${r.holidayName}: היום הממוצע שלך, ${fmtDuration((r.holidayHours ?? 0) * 3600000)}, לפי ${money(r.job.rate)} לשעה`)}
                  </Text>
                )}
                {open && <PayBreakdown r={r} day={day} mk={mk} />}
              </View>
            );
          })}

          {offJobs.length > 0 && (
            <>
              <Text style={styles.label}>{tx('Day off', 'יום היעדרות')}</Text>
              {offJobs.map(j => {
                const cur = s.off[dayKeyOf(day, j.id)];
                return (
                  <View key={j.id} style={styles.offRow}>
                    {s.jobs.length > 1 && <Text style={styles.offJob} numberOfLines={1}>{mk.job(j)}</Text>}
                    {(['vacation', 'sick'] as const).map(kind => {
                      const on = cur === kind;
                      return (
                        <Pressable key={kind} onPress={() => setOff(j, on ? null : kind)} accessibilityRole="radio" accessibilityState={{ selected: on }}
                          accessibilityLabel={`${kind === 'vacation' ? tx('Vacation', 'חופשה') : tx('Sick day', 'יום מחלה')}${s.jobs.length > 1 ? tx(` at ${mk.job(j)}`, ` ב${mk.job(j)}`) : ''}`}
                          style={[styles.offChip, on && { backgroundColor: kind === 'vacation' ? C.mint : C.coral }]}>
                          <Text style={[styles.offChipTxt, on && { color: kind === 'sick' ? C.pure : C.onBright }]}>{kind === 'vacation' ? `🌴 ${tx('Vacation', 'חופשה')}` : `🤒 ${tx('Sick', 'מחלה')}`}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                );
              })}
              <Text style={styles.note}>{tx('Paid at your average day in the 3 months before. Sick days: nothing for the first day, half for the 2nd and 3rd, full from the 4th.', 'משולם לפי היום הממוצע שלך ב-3 החודשים שלפני. ימי מחלה: היום הראשון לא משולם, השני והשלישי בחצי, ומהרביעי מלא.')}</Text>
            </>
          )}

          <Text style={styles.label}>{tx('Add a shift', 'הוספת משמרת')}</Text>
          {s.jobs.length > 1 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              {s.jobs.map(j => (
                <Pressable key={j.id} onPress={() => pickJob(j.id)}
                  style={[styles.chip, j.id === jobId && { backgroundColor: j.color }]}
                  accessibilityRole="radio" accessibilityState={{ selected: j.id === jobId }}>
                  <View style={[styles.chipDot, { backgroundColor: j.id === jobId ? C.pure : j.color }]} />
                  <Text style={[styles.chipText, j.id === jobId && { color: C.onBright }]}>{mk.job(j)}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <View style={styles.addRow}>
            <TimeWheel label={tx('In', 'כניסה')} h={times.ih} m={times.im} tint={C.inBand}
              onChange={(h, mi) => { setTimes(t => ({ ...t, ih: h, im: mi })); setErr(''); }} />
            <TimeWheel label={tx('Out', 'יציאה')} h={times.oh} m={times.om} tint={C.lilac}
              onChange={(h, mi) => { setTimes(t => ({ ...t, oh: h, om: mi })); setErr(''); }} />
          </View>
          {span > 0 && (
            <View style={styles.spanRow}>
              <Text style={styles.spanTxt}>{mk.on ? tx('Shift', 'משמרת') : tx(`${fmtDuration(span * 60000)} shift`, `משמרת של ${fmtDuration(span * 60000)}`)}</Text>
              {times.oh * 60 + times.om < times.ih * 60 + times.im && <Text style={styles.nextDay}>{tx('ends next day', 'נגמרת למחרת')}</Text>}
              {preview > 0 && !mk.on && <Text style={styles.spanPay}>+{money(preview)}</Text>}
            </View>
          )}
          {!!err && <Text style={styles.err}>{err}</Text>}
          <Pressable onPress={add} style={[styles.btn, styles.lift]}><Text style={styles.btnTxt}>{tx('Add shift', 'הוסף משמרת')}</Text></Pressable>
          <Pressable onPress={close} style={{ padding: 14 }}><Text style={styles.close}>{tx('Done', 'סיום')}</Text></Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
}

// Asks before anything is deleted: "Yes, I'm sure" deletes, "No, go back" keeps it.
function ConfirmDelete({ what, onYes, onNo }: { what: string; onYes: () => void; onNo: () => void }) {
  return (
    <View style={styles.confirm} accessibilityRole="alert">
      <Text style={styles.confirmTxt}>{what}</Text>
      <View style={styles.btnRow}>
        <Pressable onPress={() => { thump(); onYes(); }} style={[styles.smallBtn, { backgroundColor: C.coral, flex: 1 }]} accessibilityRole="button">
          <Text style={[styles.smallBtnTxt, { color: C.pure }]}>{tx("Yes, I'm sure", 'כן, אני בטוח')}</Text>
        </Pressable>
        <Pressable onPress={() => { tap(); onNo(); }} style={[styles.smallBtn, { flex: 1 }]} accessibilityRole="button">
          <Text style={styles.smallBtnTxt}>{tx('No, go back', 'לא, חזור')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function NoteField({ initial, onChange }: { initial: string; onChange: (v: string) => void }) {
  const [v, setV] = useState(initial);
  return (
    <TextInput value={v} onChangeText={t => { setV(t); onChange(t); }} placeholder={tx('Add a note', 'הוסף הערה')} placeholderTextColor={C.soft}
      style={styles.noteInput} accessibilityLabel={tx('Note for this shift', 'הערה למשמרת')} maxLength={140} />
  );
}

function TipsField({ initial, onChange, name }: { initial: number; onChange: (v: string) => void; name: string }) {
  const [v, setV] = useState(initial ? String(initial) : '');
  return (
    <View style={styles.breakRow}>
      <Text style={styles.breakLbl}>{tx('Tips', 'טיפים')}</Text>
      <View style={{ flex: 1 }} />
      <Text style={styles.breakLbl}>₪</Text>
      <TextInput value={v} onChangeText={t => { setV(t); onChange(t); }} keyboardType="decimal-pad" placeholder="0"
        placeholderTextColor={C.soft} style={[styles.breakInput, { width: 84 }]} accessibilityLabel={tx(`Tips at ${name}`, `טיפים ב${name}`)} />
    </View>
  );
}

/* ---------------- Deals ---------------- */

const dealMonth = (d: Deal): [number, number] => [Number(d.date.slice(0, 4)), Number(d.date.slice(5, 7)) - 1];

// The month's deals, under the pay card. Closed it keeps the total in view; + opens the full list.
function DealsCard({ s, y, m, now, showMonth }: { s: Store; y: number; m: number; now: number; showMonth: (y: number, m: number) => void }) {
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Deal | 'new' | null>(null);
  const hide = s.settings.privacy;
  // Newest first; deals of the same day keep the last one added on top.
  const list = [...s.deals].reverse().filter(d => d.date.startsWith(`${y}-${pad(m + 1)}`)).sort((a, b) => b.date.localeCompare(a.date));
  const sum = sumDeals(list);
  const all = sumDeals(s.deals);
  const known = sum.count - sum.noCost;
  const side = { textAlign: isHe() ? 'right' : 'left' } as const; // a Hebrew name in the English app stays in its column
  const income = dealsIncome(s.deals, `${y}-${pad(m + 1)}-`);
  const setPaid = (d: Deal, paid: boolean) => { if (paid) cheer(); else tap(); s.commitDeals(s.deals.map(x => (x.id === d.id ? { ...x, paid } : x))); };
  const owed = sum.owed > 0 && <Text style={styles.dealOwed}>{tx(`You're still owed ${cash(sum.owed)}`, `עוד מגיע לך ${cash(sum.owed)}`)}</Text>;
  return (
    <View style={[styles.board, styles.lift]}>
      <Pressable onPress={() => { tap(); setOpen(!open); }} style={styles.boardHead} accessibilityRole="button" accessibilityState={{ expanded: open }}>
        <Text style={[styles.boardTitle, { flex: 1, marginBottom: 0 }]}>{tx('Deals', 'עסקאות')}</Text>
        <Text style={styles.boardCount}>{open ? tx('Close', 'סגור') : tx('See the deals you made', 'גלה את העסקאות שבוצעו')}</Text>
        <View style={[styles.boardToggle, open && { backgroundColor: C.deep }]}>
          <Text style={[styles.boardToggleTxt, open && { color: C.sun }]}>{open ? '−' : '+'}</Text>
        </View>
      </Pressable>

      {hide ? <Text style={styles.boardBody}>{tx('Hidden while Hide is on.', 'מוסתר כשההסתרה פעילה.')}</Text>
        : sum.count === 0 ? <Text style={styles.boardBody}>{tx(`No deals in ${mName(m)}.`, `אין עסקאות ב${mName(m)}.`)}</Text>
          : !open && (
            <Text style={styles.dealsBrief}>
              {nDeals(sum.count)}{known > 0 && <>, <Text style={{ color: sum.profit < 0 ? C.coral : C.green }}>{profitText(sum.profit)}</Text></>}
            </Text>
          )}
      {!open && !hide && owed}

      {open && !hide && (
        <>
          {sum.count > 0 && (
            <View style={styles.dealStats}>
              <DealStat label={tx('Sold for', 'מכרתי ב')} value={cash(sum.sold)} />
              <DealStat label={tx('Cost me', 'עלה לי')} value={known > 0 ? cash(sum.cost) : '?'} />
              <DealStat label={sum.profit < 0 ? tx('Loss', 'הפסד') : tx('Profit', 'רווח')} value={known > 0 ? cash(Math.abs(sum.profit)) : '?'}
                bg={known === 0 ? undefined : sum.profit < 0 ? C.coral : C.mint} />
            </View>
          )}
          {sum.noCost > 0 && (
            <Text style={styles.note}>{sum.noCost === 1 ? tx('One deal has no cost written, so it isn\'t in the profit.', 'בעסקה אחת לא רשמת כמה עלה לך, ולכן היא לא נספרת ברווח.')
              : tx(`${sum.noCost} deals have no cost written, so they aren't in the profit.`, `ב-${sum.noCost} עסקאות לא רשמת כמה עלה לך, ולכן הן לא נספרות ברווח.`)}</Text>
          )}
          {sum.count > 0 && (
            <Text style={styles.note}>{income > 0 ? tx(`${cash(income)} of profit went into this month's income.`, `רווח של ${cash(income)} נכנס להכנסה החודשית.`)
              : tx('Profit joins the month\'s income once you mark that you got the money.', 'הרווח נכנס להכנסה החודשית אחרי שתסמן שקיבלת את הכסף.')}</Text>
          )}
          {owed}

          {list.map(d => {
            const p = profitOf(d);
            const [, mm, dd] = d.date.split('-').map(Number);
            const wd = dayShort(new Date(y, mm - 1, dd).getDay());
            return (
              <View key={d.id} style={styles.dealTag}>
                <Pressable onPress={() => { tap(); setEdit(d); }} style={styles.dealRow} accessibilityRole="button" accessibilityLabel={tx(`Edit ${d.item}`, `ערוך את ${d.item}`)}>
                  <View style={styles.dealHole} />
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.dealItem, side]}>{d.item}</Text>
                    <Text style={[styles.dealSub, side]}>{d.buyer ? `${d.buyer}, ` : ''}{wd} {dd}.{mm}</Text>
                    <Text style={[styles.dealSub, side]}>{d.cost === null ? tx(`Sold for ${cash(d.price)}`, `נמכר ב-${cash(d.price)}`) : tx(`Cost ${cash(d.cost)}, sold for ${cash(d.price)}`, `עלה ${cash(d.cost)}, נמכר ב-${cash(d.price)}`)}</Text>
                  </View>
                  <View style={styles.dealEnd}>
                    {p !== null && (
                      <View style={[styles.dealProfit, { backgroundColor: p < 0 ? C.coral : p > 0 ? C.mint : C.white }]}>
                        <Text style={[styles.dealProfitLbl, p < 0 ? { color: C.pure } : p > 0 && { color: C.onBright }]}>{p < 0 ? tx('Loss', 'הפסד') : tx('Profit', 'רווח')}</Text>
                        <Text style={[styles.dealProfitTxt, p < 0 ? { color: C.pure } : p > 0 && { color: C.onBright }]}>{cash(Math.abs(p))}</Text>
                      </View>
                    )}
                    <Text style={styles.link}>{tx('Edit', 'עריכה')}</Text>
                  </View>
                </Pressable>
                {d.paid ? (
                  <View style={[styles.dealStrip, { backgroundColor: C.lilac }]}>
                    <Text style={[styles.dealStripTxt, { color: C.ink }]}>{incomeOf(d) > 0 ? tx(`Money received, +${cash(incomeOf(d))} income`, `הכסף התקבל, ${cash(incomeOf(d))} להכנסה`) : tx('Money received', 'הכסף התקבל')}</Text>
                    <Pressable onPress={() => setPaid(d, false)} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx(`Undo the payment for ${d.item}`, `בטל את סימון התשלום על ${d.item}`)}>
                      <Text style={[styles.link, { fontSize: 14 }]}>{tx('Undo', 'בטל')}</Text>
                    </Pressable>
                  </View>
                ) : (
                  <View style={styles.dealStrip}>
                    <Text style={styles.dealStripTxt}>{tx('Not paid yet', 'עוד לא שולם')}</Text>
                    <Pressable onPress={() => setPaid(d, true)} hitSlop={10} accessibilityRole="button" accessibilityLabel={tx(`Mark ${d.item} as paid`, `סמן שהתשלום על ${d.item} התקבל`)}>
                      <Text style={[styles.link, { color: C.onBright, fontSize: 14 }]}>{tx('I got the money', 'קיבלתי את הכסף')}</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            );
          })}

          <Pressable onPress={() => { tap(); setEdit('new'); }} style={styles.dealAdd} accessibilityRole="button">
            <Text style={styles.dealAddTxt}>{tx('+ Add a deal', '+ הוסף עסקה')}</Text>
          </Pressable>
          {all.count > sum.count && (
            <Text style={[styles.note, { textAlign: 'center', marginTop: 10 }]}>
              {tx('All months together: ', 'כל החודשים יחד: ')}{nDeals(all.count)}{all.count > all.noCost ? `, ${profitText(all.profit)}` : ''}{all.owed > sum.owed ? tx(`, ${cash(all.owed)} still owed to you`, `, עוד מגיע לך ${cash(all.owed)}`) : ''}
            </Text>
          )}
        </>
      )}
      {edit && <DealSheet s={s} deal={edit === 'new' ? null : edit} now={now} close={() => setEdit(null)} onSaved={d => showMonth(...dealMonth(d))} />}
    </View>
  );
}

function DealStat({ label, value, bg }: { label: string; value: string; bg?: string }) {
  const color = bg === C.coral ? C.pure : bg ? C.onBright : C.ink;
  return (
    <View style={[styles.dealStat, !!bg && { backgroundColor: bg }]}>
      <Text style={[styles.dealStatLbl, { color }]}>{label}</Text>
      <Text style={[styles.dealStatNum, { color }, value.length > 6 && { fontSize: value.length > 8 ? 14 : 16 }]}>{value}</Text>
    </View>
  );
}

// Adds a deal, or edits one. The profit is worked out while he types.
function DealSheet({ s, deal, now, close, onSaved }: { s: Store; deal: Deal | null; now: number; close: () => void; onSaved?: (d: Deal) => void }) {
  const today = dayKey(new Date(now));
  const [item, setItem] = useState(deal?.item ?? '');
  const [buyer, setBuyer] = useState(deal?.buyer ?? '');
  const [date, setDate] = useState(deal?.date ?? today);
  const [cost, setCost] = useState(deal && deal.cost !== null ? String(deal.cost) : '');
  const [price, setPrice] = useState(deal ? String(deal.price) : '');
  const [paid, setPaid] = useState(deal?.paid ?? false);
  const [err, setErr] = useState('');
  const [confirmDel, setConfirmDel] = useState(false);
  const c = amount(cost), p = amount(price);
  const profit = p ? profitOf({ cost: c, price: p }) : null;
  // Something was typed: a stray tap outside the sheet shouldn't throw it away.
  const typed = item !== (deal?.item ?? '') || buyer !== (deal?.buyer ?? '') || cost !== (deal && deal.cost !== null ? String(deal.cost) : '') || price !== (deal ? String(deal.price) : '');
  const side = { textAlign: isHe() ? 'right' : 'left' } as const; // keeps the placeholder on the side he types from

  const save = () => {
    if (!item.trim()) { setErr(tx('Write what you sold.', 'כתוב מה מכרת.')); return; }
    if (!p) { setErr(tx('Write how much you sold it for.', 'כתוב בכמה מכרת.')); return; }
    const next: Deal = { id: deal?.id ?? uid(), item: item.trim(), buyer: buyer.trim(), date, cost: c, price: p, paid };
    s.commitDeals(deal ? s.deals.map(x => (x.id === deal.id ? next : x)) : [...s.deals, next]);
    cheer(); onSaved?.(next); close();
  };

  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={() => { if (!typed) close(); }} accessibilityLabel={tx('Close', 'סגור')} />
      <View style={styles.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingBottom: 34 }}>
          <View style={styles.sheetHead}>
            <Text style={[styles.sheetTitle, { flex: 1 }]}>{deal ? tx('Edit the deal', 'עריכת עסקה') : tx('New deal', 'עסקה חדשה')}</Text>
            <Pressable onPress={close} style={[styles.doneTop, styles.lift, { backgroundColor: C.white }]} hitSlop={8} accessibilityRole="button">
              <Text style={[styles.doneTopTxt, { color: C.ink }]}>{tx('Cancel', 'ביטול')}</Text>
            </Pressable>
          </View>

          <Text style={styles.dealLbl}>{tx('What did you sell?', 'מה מכרת?')}</Text>
          <TextInput value={item} onChangeText={v => { setItem(v); setErr(''); }} placeholder={tx('Item name', 'שם הפריט')} placeholderTextColor={C.soft}
            style={[styles.dealField, side]} maxLength={60} accessibilityLabel={tx('Item name', 'שם הפריט')} />

          <Text style={styles.dealLbl}>{tx('Who bought it?', 'מי קנה?')}</Text>
          <TextInput value={buyer} onChangeText={setBuyer} placeholder={tx('Buyer\'s name', 'שם הקונה')} placeholderTextColor={C.soft}
            style={[styles.dealField, side]} maxLength={40} accessibilityLabel={tx('Buyer\'s name', 'שם הקונה')} />

          <Text style={styles.dealLbl}>{tx('When?', 'מתי?')}</Text>
          <DateField value={date} today={today} onChange={setDate} />

          <View style={{ flexDirection: 'row', gap: 10 }}>
            <MoneyField label={tx('It cost me', 'כמה עלה לי?')} value={cost} onChange={setCost} />
            <MoneyField label={tx('I sold it for', 'בכמה מכרתי?')} value={price} onChange={v => { setPrice(v); setErr(''); }} />
          </View>

          <View style={[styles.dealResult, profit !== null && { borderStyle: 'solid', borderColor: C.line, backgroundColor: profit < 0 ? C.coral : profit > 0 ? C.mint : C.white }]} accessibilityLiveRegion="polite">
            {profit !== null
              ? <Text style={[styles.dealResultBig, { color: profit < 0 ? C.pure : profit > 0 ? C.onBright : C.ink }, profit === 0 && { fontSize: 18 }]}>{profitText(profit)}</Text>
              : <Text style={styles.dealResultHint}>{p ? tx('Write what it cost you to see the profit. If it was free, write 0.', 'כתוב כמה עלה לך כדי לראות את הרווח. אם קיבלת אותו בחינם, כתוב 0.') : tx('The profit shows up here.', 'הרווח יופיע כאן.')}</Text>}
          </View>

          <Toggle label={tx('I got the money', 'קיבלתי את הכסף')} hint={tx('Only then does the profit join your monthly income. You can also mark it later.', 'רק אז הרווח נכנס להכנסה החודשית. אפשר לסמן גם אחר כך.')}
            value={paid} onValue={setPaid} />

          {!!err && <Text style={styles.err} accessibilityRole="alert">{err}</Text>}
          <Pressable onPress={save} style={[styles.btn, styles.lift]} accessibilityRole="button"><Text style={styles.btnTxt}>{deal ? tx('Save changes', 'שמור שינויים') : tx('Save deal', 'שמור עסקה')}</Text></Pressable>
          {deal && (confirmDel ? (
            <View style={{ marginTop: 10 }}>
              <ConfirmDelete what={tx(`Delete ${deal.item}?`, `למחוק את ${deal.item}?`)}
                onYes={() => { s.commitDeals(s.deals.filter(x => x.id !== deal.id)); close(); }} onNo={() => setConfirmDel(false)} />
            </View>
          ) : (
            <Pressable onPress={() => { tap(); setConfirmDel(true); }} hitSlop={8} style={{ padding: 14 }} accessibilityRole="button">
              <Text style={[styles.del, { textAlign: 'center' }]}>{tx('Delete deal', 'מחק עסקה')}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

function MoneyField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ flex: 1, minWidth: 0 }}>
      <Text style={styles.dealLbl}>{label}</Text>
      <View style={[styles.dealMoney, focus && { borderColor: C.mint }]}>
        <Text style={styles.shekel}>₪</Text>
        <TextInput value={value} onChangeText={v => onChange(v.replace(/[^\d.,]/g, ''))} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={C.soft}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} maxLength={10} accessibilityLabel={label}
          style={[styles.dealMoneyInput, { textAlign: isHe() ? 'right' : 'left' }, { outlineStyle: 'none' } as object]} />
      </View>
    </View>
  );
}

// Shows the date in words. On the web an invisible date input sits on top, so a tap opens the iPhone's own calendar.
function DateField({ value, today, onChange }: { value: string; today: string; onChange: (v: string) => void }) {
  const [text, setText] = useState(value.split('-').reverse().join('/'));
  if (NATIVE) {
    return (
      <TextInput value={text} keyboardType="numbers-and-punctuation" style={styles.dealField} accessibilityLabel={tx('Date of the deal', 'תאריך העסקה')}
        onChangeText={t => {
          setText(t);
          const r = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t.trim());
          if (r && dayKey(new Date(+r[3], +r[2] - 1, +r[1])) === `${r[3]}-${pad(+r[2])}-${pad(+r[1])}`) onChange(`${r[3]}-${pad(+r[2])}-${pad(+r[1])}`);
        }} />
    );
  }
  const [yy, mm, dd] = value.split('-').map(Number);
  const d = new Date(yy, mm - 1, dd);
  const day = value === today ? tx('Today', 'היום') : dayName(d.getDay());
  return (
    <View style={[styles.dealField, styles.dealDate]}>
      <Text style={styles.dealDateTxt}>{tx(`${day}, ${dd} ${mName(mm - 1)} ${yy}`, `${day}, ${dd} ב${mName(mm - 1)} ${yy}`)}</Text>
      <Text style={styles.link}>{tx('Change', 'שנה')}</Text>
      <input type="date" value={value} aria-label={tx('Date of the deal', 'תאריך העסקה')}
        onChange={e => { if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) onChange(e.target.value); }}
        // With a mouse only the small calendar icon opens the picker; a tap on a phone opens it anyway.
        onClick={e => { if (window.matchMedia('(pointer: fine)').matches) { try { e.currentTarget.showPicker(); } catch { /* typing still works */ } } }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, margin: 0, padding: 0, border: 0, fontSize: 16, cursor: 'pointer' }} />
    </View>
  );
}

/* ---------------- Me ---------------- */

// Typed money: keeps the text while typing, reports a number.
function AmountInput({ value, onValue, label, width = 110, placeholder = '0', cur, onCur }: {
  value: number; onValue: (n: number) => void; label: string; width?: number; placeholder?: string; cur?: Cur; onCur?: (c: Cur) => void;
}) {
  const [v, setV] = useState(value ? String(value) : '');
  const usd = cur === 'USD';
  return (
    <View style={styles.amountWrap}>
      {onCur ? (
        <Pressable onPress={() => { tap(); onCur(usd ? 'ILS' : 'USD'); }} hitSlop={6} accessibilityRole="button"
          accessibilityLabel={tx(`In ${usd ? 'dollars' : 'shekels'}. Tap to switch to ${usd ? 'shekels' : 'dollars'}`, `ב${usd ? 'דולרים' : 'שקלים'}. הקש כדי לעבור ל${usd ? 'שקלים' : 'דולרים'}`)}
          style={[styles.curChip, usd && { backgroundColor: C.sun }]}>
          <Text style={[styles.amountCur, usd && { color: C.onBright }]}>{usd ? '$' : '₪'}</Text>
        </Pressable>
      ) : <Text style={styles.amountCur}>₪</Text>}
      <TextInput value={v} keyboardType="decimal-pad" placeholder={placeholder} placeholderTextColor={C.soft} accessibilityLabel={label}
        onChangeText={t => { setV(t); const n = num(t.replace(/,/g, '')); onValue(Number.isFinite(n) ? Math.max(0, n) : 0); }}
        style={[styles.fieldSm, { width, textAlign: 'center' }]} />
    </View>
  );
}

function Pick<T extends string>({ items, value, onPick }: { items: { key: T; label: string; color?: string }[]; value: T; onPick: (k: T) => void }) {
  return (
    <View style={styles.pickRow}>
      {items.map(it => {
        const on = it.key === value;
        return (
          <Pressable key={it.key} onPress={() => { tap(); onPick(it.key); }} accessibilityRole="radio" accessibilityState={{ selected: on }}
            style={[styles.dayChip, on && { backgroundColor: it.color ?? C.sun }]}>
            <Text style={[styles.dayChipTxt, on && { color: C.onBright }]}>{it.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

// One editing card for an expense, an investment or an account.
function EditCard({ title, children, canSave, onSave, onCancel, onDelete, what }: {
  title: string; children: React.ReactNode; canSave: boolean; onSave: () => void; onCancel: () => void; onDelete?: () => void; what: string;
}) {
  const [ask, setAsk] = useState(false);
  return (
    <View style={styles.editCard}>
      <Text style={styles.editTitle}>{title}</Text>
      {children}
      <View style={styles.btnRow}>
        <Pressable onPress={() => { if (!canSave) return; cheer(); onSave(); }} accessibilityRole="button" accessibilityState={{ disabled: !canSave }}
          style={[styles.smallBtn, { flex: 1, backgroundColor: C.mint }, !canSave && { opacity: 0.45 }]}>
          <Text style={[styles.smallBtnTxt, { color: C.onBright }]}>{tx('Save', 'שמור')}</Text>
        </Pressable>
        <Pressable onPress={() => { tap(); onCancel(); }} accessibilityRole="button" style={[styles.smallBtn, { flex: 1 }]}>
          <Text style={styles.smallBtnTxt}>{tx('Cancel', 'ביטול')}</Text>
        </Pressable>
      </View>
      {onDelete && !ask && (
        <Pressable onPress={() => { tap(); setAsk(true); }} accessibilityRole="button" style={{ alignSelf: 'center', marginTop: 10 }}>
          <Text style={styles.deleteLink}>{tx('Delete', 'מחק')}</Text>
        </Pressable>
      )}
      {onDelete && ask && <ConfirmDelete what={what} onYes={onDelete} onNo={() => setAsk(false)} />}
    </View>
  );
}

function ExpenseForm({ e, onSave, onCancel, onDelete }: { e: Expense; onSave: (e: Expense) => void; onCancel: () => void; onDelete?: () => void }) {
  const [x, setX] = useState(e);
  return (
    <EditCard title={onDelete ? tx('Edit expense', 'עריכת הוצאה') : tx('New expense', 'הוצאה חדשה')} canSave={!!x.name.trim() && x.amount > 0}
      onSave={() => onSave({ ...x, name: x.name.trim() })} onCancel={onCancel} onDelete={onDelete}
      what={tx(`Delete ${e.name}?`, `למחוק את ${e.name}?`)}>
      <TextInput value={x.name} onChangeText={t => setX({ ...x, name: t })} placeholder={tx('What is it? Rent, gym, Spotify', 'מה זה? שכירות, חדר כושר, ספוטיפיי')}
        placeholderTextColor={C.soft} style={[styles.fieldSm, styles.nameField]} maxLength={40} accessibilityLabel={tx('Expense name', 'שם ההוצאה')} />
      <View style={styles.toggleRow}>
        <AmountInput value={x.amount} onValue={n => setX(v => ({ ...v, amount: n }))} label={tx('Amount', 'סכום')} cur={x.cur} onCur={c => setX(v => ({ ...v, cur: c }))} />
        <Pick items={[{ key: 'month', label: tx('a month', 'בחודש') }, { key: 'year', label: tx('a year', 'בשנה') }]} value={x.freq} onPick={f => setX({ ...x, freq: f })} />
      </View>
      <Pick items={CATS.map(c => ({ key: c.key, label: `${c.icon} ${tx(c.en, c.he)}`, color: c.color }))} value={x.cat} onPick={c => setX({ ...x, cat: c })} />
    </EditCard>
  );
}

function HoldingForm({ h, onSave, onCancel, onDelete }: { h: Holding; onSave: (h: Holding) => void; onCancel: () => void; onDelete?: () => void }) {
  const [x, setX] = useState(h);
  return (
    <EditCard title={onDelete ? tx('Update investment', 'עדכון השקעה') : tx('New investment', 'השקעה חדשה')} canSave={!!x.name.trim() && x.value > 0}
      onSave={() => onSave({ ...x, name: x.name.trim(), updated: x.value !== h.value || x.cost !== h.cost || !h.updated ? new Date().toISOString() : h.updated })}
      onCancel={onCancel} onDelete={onDelete} what={tx(`Delete ${h.name}?`, `למחוק את ${h.name}?`)}>
      <TextInput value={x.name} onChangeText={t => setX({ ...x, name: t })} placeholder={tx('Name or ticker: S&P 500, NVDA, TEVA', 'שם או סימול: S&P 500, NVDA, טבע')}
        placeholderTextColor={C.soft} style={[styles.fieldSm, styles.nameField]} maxLength={40} accessibilityLabel={tx('Investment name', 'שם ההשקעה')} />
      <Pick items={KINDS.map(k => ({ key: k.key, label: tx(k.en, k.he), color: k.color }))} value={x.kind} onPick={k => setX({ ...x, kind: k })} />
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{tx('Worth now', 'שווה עכשיו')}</Text>
        <AmountInput value={x.value} onValue={n => setX(v => ({ ...v, value: n }))} label={tx('Worth now', 'שווה עכשיו')} width={120} cur={x.cur} onCur={c => setX(v => ({ ...v, cur: c }))} />
      </View>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{tx('You put in', 'השקעת')}</Text>
        <AmountInput value={x.cost} onValue={n => setX(v => ({ ...v, cost: n }))} label={tx('Amount put in', 'הסכום שהשקעת')} width={120} cur={x.cur} onCur={c => setX(v => ({ ...v, cur: c }))} />
      </View>
      <Text style={styles.toggleHint}>{tx("From your broker app, in ₪ or $: tap the sign to switch. What you put in shows your gain or loss. Dollar amounts convert at today's rate.", 'מאפליקציית הברוקר, ב-₪ או ב-$: הקש על הסימן כדי להחליף. הסכום שהשקעת מראה כמה הרווחת או הפסדת. סכומים בדולר מומרים לפי השער של היום.')}</Text>
    </EditCard>
  );
}

function AccountForm({ a, onSave, onCancel, onDelete }: { a: Account; onSave: (a: Account) => void; onCancel: () => void; onDelete?: () => void }) {
  const [x, setX] = useState(a);
  const debt = x.kind === 'debt';
  return (
    <EditCard title={onDelete ? tx('Update', 'עדכון') : tx('Add money you hold or owe', 'הוסף כסף שיש לך או שאתה חייב')} canSave={x.amount > 0}
      onSave={() => onSave({ ...x, name: x.name.trim() || tx(acctOf(x.kind).en, acctOf(x.kind).he), monthly: debt ? x.monthly : 0, updated: new Date().toISOString() })}
      onCancel={onCancel} onDelete={onDelete} what={tx(`Delete ${a.name}?`, `למחוק את ${a.name}?`)}>
      <Pick items={ACCTS.map(k => ({ key: k.key, label: `${k.icon} ${tx(k.en, k.he)}` }))} value={x.kind} onPick={k => setX({ ...x, kind: k })} />
      <TextInput value={x.name} onChangeText={t => setX({ ...x, name: t })} placeholder={tx('Name, like Leumi or Meitav (optional)', 'שם, כמו לאומי או מיטב (לא חובה)')}
        placeholderTextColor={C.soft} style={[styles.fieldSm, styles.nameField]} maxLength={40} accessibilityLabel={tx('Name', 'שם')} />
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{debt ? tx('Left to pay', 'נשאר לשלם') : tx('Balance', 'יתרה')}</Text>
        <AmountInput value={x.amount} onValue={n => setX(v => ({ ...v, amount: n }))} label={debt ? tx('Left to pay', 'נשאר לשלם') : tx('Balance', 'יתרה')} width={120} cur={x.cur} onCur={c => setX(v => ({ ...v, cur: c }))} />
      </View>
      {debt && (
        <View style={styles.toggleRow}>
          <Text style={styles.toggleTxt}>{tx('Monthly payment', 'תשלום חודשי')}</Text>
          <AmountInput value={x.monthly} onValue={n => setX(v => ({ ...v, monthly: n }))} label={tx('Monthly payment', 'תשלום חודשי')} width={120} cur={x.cur} onCur={c => setX(v => ({ ...v, cur: c }))} />
        </View>
      )}
      {(x.kind === 'pension' || x.kind === 'study') && (
        <Text style={styles.toggleHint}>{tx('Long-term money: it counts in your net worth, not in the savings goal.', 'כסף לטווח ארוך: נספר בשווי הנקי, לא ביעד החיסכון.')}</Text>
      )}
    </EditCard>
  );
}

// Income split into where it goes: each expense category, loan payments, and what is left.
function FlowBar({ income, parts, left }: { income: number; parts: { color: string; v: number }[]; left: number }) {
  const total = Math.max(income, parts.reduce((a, p) => a + p.v, 0), 1);
  return (
    <View style={styles.flowBar} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {parts.map((p, i) => p.v > 0 && <View key={i} style={{ flex: p.v / total, backgroundColor: p.color }} />)}
      {left > 0 && <View style={{ flex: left / total, backgroundColor: C.mint }} />}
    </View>
  );
}

// Net worth at the end of each month, as small columns.
function Spark({ history, now }: { history: Record<string, number>; now: number }) {
  const keys = Object.keys(history).sort().slice(-12);
  if (keys.length < 2) return null;
  const vals = keys.map(k => history[k]);
  const max = Math.max(...vals.map(Math.abs), 1);
  const cur = thisYm(now);
  return (
    <View style={styles.spark} accessibilityLabel={tx('Net worth by month', 'שווי נקי לפי חודש')}>
      {keys.map((k, i) => (
        <View key={k} style={styles.sparkCol}>
          <View style={[styles.sparkBar, { height: 6 + 44 * Math.abs(vals[i]) / max, backgroundColor: vals[i] < 0 ? C.coral : k === cur ? C.sun : C.mint }]} />
          <Text style={styles.sparkLbl}>{monthShort(+k.slice(5) - 1).slice(0, 3)}</Text>
        </View>
      ))}
    </View>
  );
}

function BirthField({ value, onValue }: { value: string; onValue: (iso: string) => void }) {
  const [v, setV] = useState(value ? value.split('-').reverse().join('/') : '');
  const [bad, setBad] = useState(false);
  const save = (t: string) => {
    setV(t);
    if (!t.trim()) { setBad(false); onValue(''); return; }
    const m = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t.trim());
    const d = m && new Date(+m[3], +m[2] - 1, +m[1]);
    const ok = !!d && d.getDate() === +m![1] && d.getMonth() === +m![2] - 1 && +m![3] > 1920 && d.getTime() < Date.now();
    setBad(!ok);
    if (ok) onValue(`${m![3]}-${pad(+m![2])}-${pad(+m![1])}`);
  };
  return (
    <>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{tx('Birthday', 'תאריך לידה')}</Text>
        <TextInput value={v} onChangeText={save} placeholder={tx('DD/MM/YYYY', 'יי/חח/שששש')} placeholderTextColor={C.soft}
          keyboardType="numbers-and-punctuation" style={[styles.fieldSm, { width: 150, textAlign: 'center' }]} accessibilityLabel={tx('Birthday', 'תאריך לידה')} />
      </View>
      {bad && <Text style={[styles.toggleHint, { color: C.coral }]}>{tx('Write the date like 03/05/2002.', 'כתוב את התאריך כך: 03/05/2002.')}</Text>}
    </>
  );
}

function MeScreen({ s, now }: { s: Store; now: number }) {
  const p = s.profile;
  const mk = maskFor(s);
  const M = (n: number, label = '•••') => mk.money(n, label);
  // Show what was typed too when it is in the other currency from the one on screen.
  const typedOther = (c?: Cur) => (c ?? 'ILS') !== (inDollars() ? 'USD' : 'ILS');
  const o = overview(s, p, now);
  const [edit, setEdit] = useState<{ kind: 'exp' | 'hold' | 'acct'; id: string } | null>(null);
  const [aboutOpen, setAboutOpen] = useState(!s.settings.birth);
  const [goalOpen, setGoalOpen] = useState(false);
  const [goalBy, setGoalBy] = useState(() => { const [y, m] = p.goalBy.split('-'); return `${m}/${y}`; });
  const commit = (patch: Partial<Profile>) => s.commitProfile({ ...p, ...patch });
  const set = (patch: Partial<Settings>) => s.commitSettings({ ...s.settings, ...patch });
  const age = ageOf(s.settings.birth, now);
  const year = new Date(now).getFullYear();
  const ym = thisYm(now);
  const worth = Math.round(o.worth);
  const hasMoney = p.accounts.length > 0 || p.holdings.length > 0;

  // Remember this month's net worth, for the history columns.
  React.useEffect(() => {
    if (!hasMoney || p.history[ym] === worth) return;
    commit({ history: { ...p.history, [ym]: worth } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worth, ym, hasMoney]);

  const upsert = <T extends { id: string }>(list: T[], item: T) => (list.some(x => x.id === item.id) ? list.map(x => (x.id === item.id ? item : x)) : [...list, item]);
  const close = () => setEdit(null);
  const open = (kind: 'exp' | 'hold' | 'acct', id: string) => { tap(); setEdit({ kind, id }); };
  const isOpen = (kind: string, id: string) => edit?.kind === kind && edit.id === id;

  const months = o.income.months.map(x => monthShort(x.m)).reverse();
  const basis = !o.income.months.length ? '' : o.income.partial ? tx(`So far in ${mName(o.income.months[0].m)}, only part of a month`, `עד עכשיו ב${mName(o.income.months[0].m)}, רק חלק מהחודש`)
    : months.length === 1 ? tx(`From ${months[0]}`, `לפי ${months[0]}`) : tx(`Average of ${months.join(', ')}`, `ממוצע ${months.join(', ')}`);
  const onTrack = o.left >= o.need;
  const goalPct = p.goal ? Math.min(100, Math.round((o.reachable / p.goal) * 100)) : 0;
  const stale = p.holdings.filter(h => daysSince(h.updated, now) > 35).length;
  const gainPct = o.cost > 0 ? (o.gain / o.cost) * 100 : 0;
  const pct = (n: number) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(1)}%`;
  const soldierOn = s.settings.soldier && ym <= s.settings.soldierTo;
  const deg = s.settings.degreeEnd;
  const cushion = Math.floor(o.safety * 10) / 10;
  const goalText = mk.on ? `${goalPct}%` : `${money(o.reachable)} / ${money(p.goal)}`;
  const saveGoalBy = (t: string) => {
    setGoalBy(t);
    const m = /^(\d{1,2})[/.](\d{4})$/.exec(t.trim());
    if (m && +m[1] >= 1 && +m[1] <= 12) commit({ goalBy: `${m[2]}-${pad(+m[1])}` });
  };

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
      <View style={styles.monthHead}>
        <Text style={styles.monthTitle} accessibilityRole="header">{s.settings.name || tx('Me', 'אני')}</Text>
        <View style={styles.btnPair}><CurrencyBtn s={s} /><HideBtn s={s} /></View>
      </View>

      {/* The world: an avatar and a room that grow with real progress */}
      <SimCard s={s} now={now} />

      {/* Who you are: feeds the age line and the tax credit points */}
      <View style={[styles.jobCard, styles.lift, { marginTop: 4 }]}>
        <Pressable onPress={() => { tap(); setAboutOpen(!aboutOpen); }} style={styles.goalHead} accessibilityRole="button" accessibilityState={{ expanded: aboutOpen }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.meAge}>{age ? tx(`${age.age} years old`, `בן ${age.age}`) : tx('Add your birthday', 'הוסף תאריך לידה')}</Text>
            {!!age && age.toBirthday <= 30 && <Text style={styles.toggleHint}>{age.toBirthday === 0 ? tx('Happy birthday! 🎂', 'יום הולדת שמח! 🎂') : tx(`Birthday in ${nDays(age.toBirthday)} 🎂`, `יום הולדת בעוד ${nDays(age.toBirthday)} 🎂`)}</Text>}
          </View>
          <Text style={styles.moreTxt}>{aboutOpen ? tx('Done', 'סיום') : tx('Edit', 'עריכה')}</Text>
        </Pressable>
        <View style={styles.pickRow}>
          <View style={[styles.tagChip, { backgroundColor: C.lilac }]}><Text style={styles.tagTxt}>{tx(`${s.settings.points} credit points`, `${s.settings.points} נקודות זיכוי`)}</Text></View>
          {soldierOn && <View style={[styles.tagChip, { backgroundColor: C.mint }]}><Text style={[styles.tagTxt, { color: C.onBright }]}>{tx(`+2 soldier points to ${monthName(s.settings.soldierTo)}`, `+2 חייל משוחרר עד ${monthName(s.settings.soldierTo)}`)}</Text></View>}
          {deg >= 2023 && year <= deg + 3 && <View style={[styles.tagChip, { backgroundColor: C.sun }]}><Text style={[styles.tagTxt, { color: C.onBright }]}>{tx(`+1 degree point ${deg + 1}–${deg + 3}`, `+1 על התואר ${deg + 1}–${deg + 3}`)}</Text></View>}
        </View>
        {aboutOpen && (
          <View style={{ marginTop: 6 }}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleTxt}>{tx('Name', 'שם')}</Text>
              <TextInput defaultValue={s.settings.name} onChangeText={t => set({ name: t.trim() })} style={[styles.fieldSm, { width: 150, textAlign: 'center' }]}
                maxLength={24} accessibilityLabel={tx('Name', 'שם')} />
            </View>
            <BirthField value={s.settings.birth} onValue={iso => set({ birth: iso })} />
            <NumField key={`deg${deg}`} label={tx('First degree ends in', 'התואר הראשון מסתיים בשנת')} value={deg} width={90} onValue={n => set({ degreeEnd: n >= 2000 && n <= 2100 ? Math.round(n) : 0 })} />
            <Text style={styles.toggleHint}>{tx('A first degree finished in 2023 or later gives 1 credit point in each of the 3 tax years after it, about ₪242 a month. It goes into the after-tax estimate by itself. To get it, hand form 119 to your employer.',
              'תואר ראשון שהסתיים ב-2023 ואילך נותן נקודת זיכוי אחת בכל אחת מ-3 שנות המס שאחריו, כ-242 ₪ בחודש. היא נכנסת לבד להערכה אחרי מס. כדי לקבל אותה, מגישים למעסיק טופס 119.')}</Text>
          </View>
        )}
      </View>

      {/* The month: pay after tax, where it goes, what is left */}
      <View style={[styles.totalCard, styles.lift, { marginTop: 14 }]}>
        <Text style={styles.meKicker}>{tx('Each month', 'בכל חודש')}</Text>
        {o.income.net > 0 ? (
          <>
            <Text style={[styles.totalBig, { fontSize: 38, color: o.left >= 0 ? C.mint : C.coral }, mk.on && styles.totalMasked]}>
              {mk.on ? tx('Left to save', 'נשאר לחסוך') : o.left >= 0 ? tx(`${money(o.left)} left`, `נשאר ${money(o.left)}`) : tx(`${money(-o.left)} short`, `חסר ${money(-o.left)}`)}
            </Text>
            <Text style={styles.totalSmall}>{mk.on ? basis : tx(`Out of about ${money(o.income.net)} pay after tax. ${basis}.`, `מתוך כ-${money(o.income.net)} שכר אחרי מס. ${basis}.`)}</Text>
            <FlowBar income={o.income.net} parts={[...o.byCat.map(c => ({ color: c.color, v: c.total })), { color: C.coral, v: o.repay }]} left={o.left} />
            <View style={{ marginTop: 10, gap: 6 }}>
              {o.byCat.map(c => (
                <View key={c.key} style={styles.flowRow}>
                  <View style={[styles.chipDot, { backgroundColor: c.color, borderColor: C.onDeep }]} />
                  <Text style={styles.flowName}>{c.icon} {tx(c.en, c.he)}</Text>
                  <Text style={styles.flowVal}>{M(c.total)}</Text>
                </View>
              ))}
              {o.repay > 0 && (
                <View style={styles.flowRow}>
                  <View style={[styles.chipDot, { backgroundColor: C.coral, borderColor: C.onDeep }]} />
                  <Text style={styles.flowName}>🧾 {tx('Loan payments', 'החזרי הלוואות')}</Text>
                  <Text style={styles.flowVal}>{M(o.repay)}</Text>
                </View>
              )}
              {o.left > 0 && (
                <View style={styles.flowRow}>
                  <View style={[styles.chipDot, { backgroundColor: C.mint, borderColor: C.onDeep }]} />
                  <Text style={[styles.flowName, { fontFamily: F.black }]}>{tx('You keep', 'נשאר אצלך')}</Text>
                  <Text style={[styles.flowVal, { color: C.mint }]}>{mk.on ? '•••' : `${Math.round(o.rate * 100)}%`}</Text>
                </View>
              )}
            </View>
            {!p.expenses.length && <Text style={[styles.totalSmall, { marginTop: 10 }]}>{tx('Add your fixed expenses below, and this shows what is left to save.', 'הוסף למטה את ההוצאות הקבועות, וכאן יופיע כמה נשאר לחסוך.')}</Text>}
          </>
        ) : (
          <Text style={[styles.totalSmall, { fontSize: 16, marginTop: 6 }]}>{tx('Once you have a month of shifts with an hourly rate, your pay after tax shows here next to your expenses.', 'אחרי חודש של משמרות עם שכר לשעה, השכר אחרי מס יופיע כאן מול ההוצאות.')}</Text>
        )}
      </View>

      {/* Savings goal */}
      <View style={[styles.goalCard, styles.lift]}>
        <View style={styles.goalHead}>
          <Text style={styles.goalName} numberOfLines={1}>{p.goalName || tx('Savings goal', 'יעד חיסכון')}</Text>
          <Pressable onPress={() => { tap(); setGoalOpen(!goalOpen); }} hitSlop={8} accessibilityRole="button" accessibilityState={{ expanded: goalOpen }}>
            <Text style={styles.moreTxt}>{goalOpen ? tx('Done', 'סיום') : tx('Edit', 'עריכה')}</Text>
          </Pressable>
        </View>
        <Text style={[styles.goalNum, goalText.length > 17 && { fontSize: 22 }]} numberOfLines={1}>{goalText}</Text>
        <Bar value={o.reachable} goal={p.goal} />
        {p.goal > 0 && o.reachable >= p.goal ? (
          <Text style={styles.goalLine}>{tx('Goal reached! 🎉', 'הגעת ליעד! 🎉')}</Text>
        ) : (
          <>
            <Text style={styles.goalLine}>{mk.on ? tx(`${o.monthsLeft} months to ${monthName(p.goalBy)}`, `${o.monthsLeft} חודשים עד ${monthName(p.goalBy)}`)
              : tx(`${money(o.need)} a month for ${o.monthsLeft} months, until ${monthName(p.goalBy)}`, `${money(o.need)} בחודש במשך ${o.monthsLeft} חודשים, עד ${monthName(p.goalBy)}`)}</Text>
            {o.income.net > 0 && p.expenses.length > 0 && (
              <View style={[styles.tagChip, { backgroundColor: onTrack ? C.mint : C.coral, alignSelf: 'flex-start', marginTop: 8 }]}>
                <Text style={[styles.tagTxt, { color: onTrack ? C.onBright : C.pure }]}>
                  {onTrack ? tx('On track', 'בדרך ליעד') : mk.on ? tx('Behind', 'מאחור') : tx(`${money(o.need - Math.max(0, o.left))} a month short`, `חסרים ${money(o.need - Math.max(0, o.left))} בחודש`)}
                </Text>
              </View>
            )}
          </>
        )}
        <Text style={[styles.toggleHint, { color: C.onBright }]}>{tx('Counts bank, savings and investments.', 'נספרים בנק, חיסכון והשקעות.')}</Text>
        {goalOpen && (
          <View style={{ marginTop: 6 }}>
            <View style={styles.toggleRow}>
              <Text style={[styles.toggleTxt, { color: C.onBright }]}>{tx('Name', 'שם')}</Text>
              <TextInput defaultValue={p.goalName} onChangeText={t => commit({ goalName: t })} maxLength={30}
                style={[styles.fieldSm, { width: 170, textAlign: 'center', backgroundColor: C.pure, color: C.onBright }]} accessibilityLabel={tx('Goal name', 'שם היעד')} />
            </View>
            <View style={styles.toggleRow}>
              <Text style={[styles.toggleTxt, { color: C.onBright }]}>{tx('Amount', 'סכום')}</Text>
              <AmountInput value={p.goal} onValue={n => commit({ goal: Math.round(n) })} label={tx('Goal amount', 'סכום היעד')} width={130} />
            </View>
            <View style={styles.toggleRow}>
              <Text style={[styles.toggleTxt, { color: C.onBright }]}>{tx('By', 'עד')}</Text>
              <TextInput value={goalBy} onChangeText={saveGoalBy} placeholder={tx('MM/YYYY', 'חח/שששש')} placeholderTextColor={C.soft} keyboardType="numbers-and-punctuation"
                style={[styles.fieldSm, { width: 130, textAlign: 'center', backgroundColor: C.pure, color: C.onBright }]} accessibilityLabel={tx('Goal month', 'חודש היעד')} />
            </View>
          </View>
        )}
      </View>

      {/* Net worth */}
      <View style={[styles.jobCard, styles.lift]}>
        <Text style={styles.sectionTitle}>{tx('Net worth', 'שווי נקי')}</Text>
        <Text style={[styles.worthBig, o.worth < 0 && { color: C.coral }]}>{hasMoney ? M(o.worth, tx('Hidden', 'מוסתר')) : '—'}</Text>
        <Spark history={p.history} now={now} />
        <View style={[styles.breakdown, { marginTop: 10 }]}>
          <Line left={tx('Bank and savings', 'בנק וחיסכון')} right={M(o.cash)} />
          <Line left={tx('Investments', 'השקעות')} right={M(o.invested)} />
          <Line left={tx('Pension and study fund', 'פנסיה וקרן השתלמות')} right={M(o.longTerm)} />
          {o.owed > 0 && <Line left={tx('Loans and debts', 'הלוואות וחובות')} right={mk.on ? '•••' : `−${money(o.owed)}`} />}
        </View>
        {o.outgo > 0 && (
          <>
            <Text style={[styles.toggleTxt, { marginTop: 12 }]}>
              {tx(`Safety cushion: ${cushion.toFixed(1)} months`, `כרית ביטחון: ${cushion.toFixed(1)} חודשים`)}
            </Text>
            <Bar value={o.safety} goal={p.safetyMonths} />
            <Text style={styles.toggleHint}>{cushion >= p.safetyMonths
              ? tx(`Bank and savings cover your fixed expenses for ${p.safetyMonths}+ months. 💪`, `הבנק והחיסכון מכסים את ההוצאות הקבועות ל-${p.safetyMonths} חודשים ויותר. 💪`)
              : tx(`How long bank and savings cover your fixed expenses. A common aim is ${p.safetyMonths} months${mk.on ? '' : `, ${money(o.outgo * p.safetyMonths)}`}.`, `כמה זמן הבנק והחיסכון מכסים את ההוצאות הקבועות. יעד מקובל הוא ${p.safetyMonths} חודשים${mk.on ? '' : `, ${money(o.outgo * p.safetyMonths)}`}.`)}</Text>
          </>
        )}
      </View>

      {/* Fixed expenses */}
      <Text style={styles.meSection} accessibilityRole="header">{tx('Fixed expenses', 'הוצאות קבועות')}</Text>
      <Text style={styles.meSub}>{p.expenses.length ? tx(`${M(o.spend)} a month, yearly ones spread over 12`, `${M(o.spend)} בחודש, הוצאות שנתיות מחולקות ל-12`) : tx('What goes out every month or every year. You type each one once.', 'מה שיוצא כל חודש או כל שנה. כל הוצאה מוקלדת פעם אחת.')}</Text>
      <View style={[styles.listCard, styles.lift]}>
        {CATS.filter(c => p.expenses.some(e => e.cat === c.key)).map(c => p.expenses.filter(e => e.cat === c.key).map(e => (
          isOpen('exp', e.id) ? (
            <ExpenseForm key={e.id} e={e} onCancel={close} onSave={x => { commit({ expenses: upsert(p.expenses, x) }); close(); }}
              onDelete={() => { commit({ expenses: p.expenses.filter(x => x.id !== e.id) }); close(); }} />
          ) : (
            <Pressable key={e.id} onPress={() => open('exp', e.id)} style={styles.itemRow} accessibilityRole="button">
              <View style={[styles.itemIcon, { backgroundColor: c.color }]}><Text style={{ fontSize: 18 }}>{c.icon}</Text></View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.itemName} numberOfLines={1}>{e.name}</Text>
                <Text style={styles.itemSub}>{tx(c.en, c.he)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.itemVal}>{M(toILS(e.amount, e.cur))}</Text>
                <Text style={styles.itemSub}>{!mk.on && typedOther(e.cur) ? `${asTyped(e.amount, e.cur)} ` : ''}{e.freq === 'year' ? tx('a year', 'בשנה') : tx('a month', 'בחודש')}</Text>
              </View>
            </Pressable>
          )
        )))}
        {isOpen('exp', 'new') ? (
          <ExpenseForm e={{ id: uid(), name: '', amount: 0, freq: 'month', cat: 'home', cur: s.settings.currency }} onCancel={close} onSave={x => { commit({ expenses: [...p.expenses, x] }); close(); }} />
        ) : (
          <Pressable onPress={() => open('exp', 'new')} style={styles.meAdd} accessibilityRole="button"><Text style={styles.addJobTxt}>{tx('+ Add an expense', '+ הוסף הוצאה')}</Text></Pressable>
        )}
      </View>

      {/* Investments */}
      <Text style={styles.meSection} accessibilityRole="header">{tx('Investments', 'תיק השקעות')}</Text>
      {p.holdings.length > 0 ? (
        <Text style={styles.meSub}>{mk.on ? tx('Amounts are hidden', 'הסכומים מוסתרים') : `${money(o.invested)} · `}
          {!mk.on && o.cost > 0 && <Text style={{ color: o.gain >= 0 ? C.green : C.coral, fontFamily: F.black }}>{`${o.gain >= 0 ? '+' : '−'}${money(Math.abs(o.gain))} (${pct(gainPct)})`}</Text>}
        </Text>
      ) : (
        <Text style={styles.meSub}>{tx('Type what each one is worth from your broker app, and update it once a month.', 'הקלד כמה שווה כל השקעה לפי אפליקציית הברוקר, ועדכן פעם בחודש.')}</Text>
      )}
      {stale > 0 && (
        <View style={styles.nudge}><Text style={styles.nudgeTxt}>{tx(`${stale === 1 ? '1 value is' : `${stale} values are`} over a month old. Tap to update from your broker app.`, `${stale === 1 ? 'ערך אחד' : `${stale} ערכים`} בני יותר מחודש. הקש כדי לעדכן מאפליקציית הברוקר.`)}</Text></View>
      )}
      <View style={[styles.listCard, styles.lift]}>
        {o.invested > 0 && (
          <>
            <View style={[styles.flowBar, { marginTop: 4, borderColor: C.line }]}>
              {KINDS.map(k => { const v = p.holdings.filter(h => h.kind === k.key).reduce((a, h) => a + toILS(h.value, h.cur), 0); return v > 0 ? <View key={k.key} style={{ flex: v / o.invested, backgroundColor: k.color }} /> : null; })}
            </View>
            <View style={[styles.pickRow, { marginBottom: 6 }]}>
              {KINDS.map(k => { const v = p.holdings.filter(h => h.kind === k.key).reduce((a, h) => a + toILS(h.value, h.cur), 0); return v > 0 ? (
                <View key={k.key} style={styles.legendItem}><View style={[styles.chipDot, { backgroundColor: k.color }]} /><Text style={styles.itemSub}>{tx(k.en, k.he)} {Math.round((v / o.invested) * 100)}%</Text></View>
              ) : null; })}
            </View>
          </>
        )}
        {[...p.holdings].sort((a, b) => toILS(b.value, b.cur) - toILS(a.value, a.cur)).map(h => {
          const g = h.cost > 0 ? ((h.value - h.cost) / h.cost) * 100 : null;
          const old = daysSince(h.updated, now) > 35;
          return isOpen('hold', h.id) ? (
            <HoldingForm key={h.id} h={h} onCancel={close} onSave={x => { commit({ holdings: upsert(p.holdings, x) }); close(); }}
              onDelete={() => { commit({ holdings: p.holdings.filter(x => x.id !== h.id) }); close(); }} />
          ) : (
            <Pressable key={h.id} onPress={() => open('hold', h.id)} style={styles.itemRow} accessibilityRole="button">
              <View style={[styles.itemIcon, { backgroundColor: kindOf(h.kind).color }]}><Text style={styles.itemIconTxt}>{h.name.slice(0, 2).toUpperCase()}</Text></View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.itemName} numberOfLines={1}>{h.name}</Text>
                <Text style={[styles.itemSub, old && { color: C.coral }]}>{old ? tx('Update the value', 'עדכן את הערך') : tx(`Updated ${daysSince(h.updated, now) === 0 ? 'today' : `${nDays(daysSince(h.updated, now))} ago`}`, `עודכן ${daysSince(h.updated, now) === 0 ? 'היום' : `לפני ${nDays(daysSince(h.updated, now))}`}`)}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.itemVal}>{M(toILS(h.value, h.cur))}</Text>
                {!mk.on && typedOther(h.cur) && <Text style={styles.itemSub}>{asTyped(h.value, h.cur)}</Text>}
                {g !== null && !mk.on && <Text style={[styles.itemSub, { color: g >= 0 ? C.green : C.coral, fontFamily: F.black }]}>{pct(g)}</Text>}
              </View>
            </Pressable>
          );
        })}
        {isOpen('hold', 'new') ? (
          <HoldingForm h={{ id: uid(), name: '', kind: 'stock', value: 0, cost: 0, updated: '', cur: s.settings.currency }} onCancel={close} onSave={x => { commit({ holdings: [...p.holdings, x] }); close(); }} />
        ) : (
          <Pressable onPress={() => open('hold', 'new')} style={styles.meAdd} accessibilityRole="button"><Text style={styles.addJobTxt}>{tx('+ Add an investment', '+ הוסף השקעה')}</Text></Pressable>
        )}
      </View>

      {/* Accounts and debts */}
      <Text style={styles.meSection} accessibilityRole="header">{tx('Accounts and loans', 'חשבונות והלוואות')}</Text>
      <Text style={styles.meSub}>{tx('Bank, savings, pension, study fund, and anything you owe.', 'בנק, חיסכון, פנסיה, קרן השתלמות, וכל מה שאתה חייב.')}</Text>
      <View style={[styles.listCard, styles.lift]}>
        {ACCTS.flatMap(k => p.accounts.filter(a => a.kind === k.key)).map(a => (
          isOpen('acct', a.id) ? (
            <AccountForm key={a.id} a={a} onCancel={close} onSave={x => { commit({ accounts: upsert(p.accounts, x) }); close(); }}
              onDelete={() => { commit({ accounts: p.accounts.filter(x => x.id !== a.id) }); close(); }} />
          ) : (
            <Pressable key={a.id} onPress={() => open('acct', a.id)} style={styles.itemRow} accessibilityRole="button">
              <View style={[styles.itemIcon, { backgroundColor: a.kind === 'debt' ? C.coral : C.lilac }]}><Text style={{ fontSize: 18 }}>{acctOf(a.kind).icon}</Text></View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.itemName} numberOfLines={1}>{a.name}</Text>
                <Text style={styles.itemSub}>{a.kind === 'debt' && a.monthly > 0 ? tx(`${M(toILS(a.monthly, a.cur))} a month`, `${M(toILS(a.monthly, a.cur))} בחודש`) : tx(acctOf(a.kind).en, acctOf(a.kind).he)}{!mk.on && typedOther(a.cur) ? ` · ${asTyped(a.amount, a.cur)}` : ''}</Text>
              </View>
              <Text style={[styles.itemVal, a.kind === 'debt' && { color: C.coral }]}>{a.kind === 'debt' && !mk.on ? `−${money(toILS(a.amount, a.cur))}` : M(toILS(a.amount, a.cur))}</Text>
            </Pressable>
          )
        ))}
        {isOpen('acct', 'new') ? (
          <AccountForm a={{ id: uid(), name: '', kind: 'cash', amount: 0, monthly: 0, updated: '', cur: s.settings.currency }} onCancel={close} onSave={x => { commit({ accounts: [...p.accounts, x] }); close(); }} />
        ) : (
          <Pressable onPress={() => open('acct', 'new')} style={styles.meAdd} accessibilityRole="button"><Text style={styles.addJobTxt}>{tx('+ Add an account or loan', '+ הוסף חשבון או הלוואה')}</Text></Pressable>
        )}
      </View>
      <Text style={[styles.toggleHint, { textAlign: 'center', marginTop: 14 }]}>{tx('All of this stays on this iPhone. Backups in Settings include it, so keep the backup file somewhere private.', 'כל זה נשאר באייפון הזה. הגיבוי בהגדרות כולל את זה, אז שמור את קובץ הגיבוי במקום פרטי.')}</Text>
    </ScrollView>
  );
}

/* ---------------- Settings ---------------- */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={[styles.jobCard, styles.lift]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function NumField({ label, value, onValue, suffix, width = 90, decimal }: {
  label: string; value: number; onValue: (n: number) => void; suffix?: string; width?: number; decimal?: boolean;
}) {
  const [v, setV] = useState(value ? String(value) : '');
  return (
    <View style={styles.toggleRow}>
      <Text style={styles.toggleTxt}>{label}</Text>
      <TextInput value={v} keyboardType={decimal ? 'decimal-pad' : 'number-pad'} placeholder="0" placeholderTextColor={C.soft}
        onChangeText={t => { setV(t); const n = num(t); onValue(Number.isFinite(n) ? n : 0); }}
        style={[styles.fieldSm, { width, textAlign: 'center' }]} accessibilityLabel={label} />
      {!!suffix && <Text style={styles.suffix}>{suffix}</Text>}
    </View>
  );
}

function Toggle({ label, hint, value, onValue }: { label: string; hint?: string; value: boolean; onValue: (v: boolean) => void }) {
  return (
    <View style={styles.toggleRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.toggleTxt}>{label}</Text>
        {!!hint && <Text style={styles.toggleHint}>{hint}</Text>}
      </View>
      <Switch value={value} onValueChange={v => { tap(); onValue(v); }} trackColor={{ true: C.mint, false: C.track }}
        thumbColor={C.pure} accessibilityLabel={label} />
    </View>
  );
}

function SettingsScreen({ s, now }: { s: Store; now: number }) {
  const [time, setTime] = useState(`${pad(s.settings.hour)}:${pad(s.settings.minute)}`);
  const [restore, setRestore] = useState<{ text: string; shifts: number } | null>(null);
  const [msg, setMsg] = useState('');
  const [selling, setSelling] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const set = (patch: Partial<Settings>) => s.commitSettings({ ...s.settings, ...patch });
  const update = (j: Job) => s.commitJobs(s.jobs.map(x => (x.id === j.id ? j : x)));
  const remove = (j: Job) => {
    const jobs = s.jobs.filter(x => x.id !== j.id);
    s.commitJobs(jobs);
    s.commitShifts(s.shifts.filter(x => x.jobId !== j.id));
    if (s.settings.activeJobId === j.id) set({ activeJobId: jobs[0].id });
  };
  const addJob = () => {
    tap();
    s.commitJobs([...s.jobs, newJob(uid(), tx(`Job ${s.jobs.length + 1}`, `עבודה ${s.jobs.length + 1}`), JOB_COLORS[s.jobs.length % JOB_COLORS.length])]);
  };
  const saveTime = (v: string) => {
    setTime(v);
    const m = /^(\d{1,2}):(\d{2})$/.exec(v.trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return;
    const next = { ...s.settings, hour: +m[1], minute: +m[2] };
    s.commitSettings(next); scheduleMorning(next).catch(() => {});
  };
  const doBackup = async () => {
    setMsg('');
    const how = await saveBackup();
    if (!how) return;
    set({ lastBackup: new Date().toISOString() });
    setMsg(how === 'shared' ? tx('Backup saved. Keep the file in Files or send it to yourself.', 'הגיבוי נשמר. שמור את הקובץ בקבצים או שלח אותו לעצמך.') : tx('Backup file downloaded.', 'קובץ הגיבוי ירד.'));
  };
  const pick = async () => {
    setMsg('');
    const text = await pickBackup();
    if (!text) return;
    const r = readBackup(text);
    if (!r.ok) { setMsg(r.error); return; }
    setRestore({ text, shifts: r.shifts });
  };
  const doRestore = async () => {
    if (!restore) return;
    const r = readBackup(restore.text);
    if (!r.ok) return;
    await restoreBackup(r.file); await s.reload();
    setRestore(null); setMsg(tx(`Restored ${r.shifts} shifts.`, `שוחזרו ${r.shifts} משמרות.`)); cheer();
  };
  const rest = nextRest(now);
  const lastBackup = s.settings.lastBackup;

  return (
    <View style={{ flex: 1 }}>
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.monthTitle} accessibilityRole="header">{tx('Your jobs', 'העבודות שלך')}</Text>
      {s.jobs.map(j => (
        <JobCard key={j.id} job={j} canDelete={s.jobs.length > 1}
          shiftCount={s.shifts.filter(x => x.jobId === j.id).length} onChange={update} onDelete={remove} />
      ))}
      <Pressable onPress={addJob} style={styles.addJob}><Text style={styles.addJobTxt}>{tx('+ Add a job', '+ הוסף עבודה')}</Text></Pressable>
      <Pressable onPress={() => { tap(); setSelling(true); }} style={styles.addJob} accessibilityRole="button">
        <Text style={styles.addJobTxt}>{tx('+ Add a deal', '+ הוסף עסקה')}</Text>
        <Text style={styles.addDealHint}>{tx('Something of yours you sold to a friend', 'משהו שלך שמכרת לחבר')}</Text>
      </Pressable>

      <Section title={tx('Monthly goal', 'יעד חודשי')}>
        <NumField key={`goal${s.settings.goal}`} label={tx('Goal for the month', 'היעד לחודש')} value={s.settings.goal} suffix="₪" width={110}
          onValue={n => set({ goal: Math.max(0, Math.round(n)) })} />
        <Text style={styles.toggleHint}>{tx('Counts pay and tips before tax, plus the profit from deals you got paid for. Leave it at 0 to hide the goal.', 'נספרים שכר וטיפים לפני מס, ורווח מעסקאות שקיבלת עליהן את הכסף. השאר 0 כדי להסתיר את היעד.')}</Text>
      </Section>

      <Section title={tx('After-tax estimate', 'הערכה אחרי מס')}>
        <NumField label={tx('Credit points', 'נקודות זיכוי')} value={s.settings.points} decimal onValue={n => set({ points: n })} />
        <Toggle label={tx('Discharged soldier: 2 more points', 'חייל משוחרר: עוד 2 נקודות')} value={s.settings.soldier} onValue={v => set({ soldier: v })}
          hint={tx(`${monthName(s.settings.soldierFrom)} to ${monthName(s.settings.soldierTo)}: the 36 months after a full mandatory service. They stop counting after ${monthName(s.settings.soldierTo)}.`,
            `${monthName(s.settings.soldierFrom)} עד ${monthName(s.settings.soldierTo)}: 36 החודשים שאחרי שירות חובה מלא. הן מפסיקות להיספר אחרי ${monthName(s.settings.soldierTo)}.`)} />
        <NumField label={tx('Pension from your pay', 'פנסיה מהשכר')} value={s.settings.pension} suffix="%" decimal onValue={n => set({ pension: Math.min(10, Math.max(0, n)) })} />
        <Text style={styles.toggleHint}>{tx('Pension usually starts after 6 months at a job. When it shows on your payslip, set it to 6%.', 'פנסיה מתחילה בדרך כלל אחרי 6 חודשים בעבודה. כשהיא תופיע בתלוש, הגדר 6%.')}</Text>
      </Section>

      <Section title={tx('Shabbat and holidays', 'שבתות וחגים')}>
        <Text style={styles.toggleHint}>
          {tx(`${place()}: candle lighting 18 minutes before sunset, Havdalah at nightfall. The phone works the times out with Hebcal, the same calculation hebcal.com uses, so they work offline and never need refreshing.`,
            `${place()}: הדלקת נרות 18 דקות לפני השקיעה, הבדלה בצאת הכוכבים. הטלפון מחשב את הזמנים עם Hebcal, אותו חישוב של hebcal.com, ולכן הם עובדים גם בלי אינטרנט ולא צריך לרענן אותם.`)}
        </Text>
        {rest && (
          <Text style={styles.restNext}>
            {rest.start <= now ? tx(`${restTitle(rest)} now, until ${dayLabel(rest.end)}`, `${restTitle(rest)} עכשיו, עד ${dayLabel(rest.end)}`)
              : tx(`Next: ${restTitle(rest)}, ${dayLabel(rest.start)} to ${dayLabel(rest.end)}`, `הבא: ${restTitle(rest)}, מ${dayLabel(rest.start)} עד ${dayLabel(rest.end)}`)}
          </Text>
        )}
      </Section>

      {canBackup && (
        <Section title={tx('Backup', 'גיבוי')}>
          <Text style={styles.toggleHint}>
            {tx('Your hours are saved only on this phone. ', 'השעות שמורות רק בטלפון הזה. ')}{lastBackup ? tx(`Last backup: ${new Date(lastBackup).toLocaleDateString('en-GB')}.`, `גיבוי אחרון: ${new Date(lastBackup).toLocaleDateString('en-GB')}.`) : tx('No backup yet.', 'עוד אין גיבוי.')}
          </Text>
          <View style={styles.btnRow}>
            <Pressable onPress={doBackup} style={[styles.smallBtn, { backgroundColor: C.deep, flex: 1 }]}>
              <Text style={[styles.smallBtnTxt, { color: C.sun }]}>{tx('Save backup', 'שמור גיבוי')}</Text>
            </Pressable>
            <Pressable onPress={pick} style={[styles.smallBtn, { flex: 1 }]}><Text style={styles.smallBtnTxt}>{tx('Restore', 'שחזר')}</Text></Pressable>
          </View>
          {restore && (
            <View style={[styles.alert, { backgroundColor: C.lilac }]}>
              <Text style={styles.alertTxt}>{tx(`This replaces everything in the app with the backup (${restore.shifts} shifts).`, `הפעולה מחליפה את כל מה שבאפליקציה בגיבוי (${restore.shifts} משמרות).`)}</Text>
              <View style={styles.btnRow}>
                <Pressable onPress={doRestore} style={[styles.smallBtn, { backgroundColor: C.coral }]}>
                  <Text style={[styles.smallBtnTxt, { color: C.pure }]}>{tx('Replace my data', 'החלף את הנתונים')}</Text>
                </Pressable>
                <Pressable onPress={() => setRestore(null)} style={styles.smallBtn}><Text style={styles.smallBtnTxt}>{tx('Cancel', 'ביטול')}</Text></Pressable>
              </View>
            </View>
          )}
          {!!msg && <Text style={styles.okMsg}>{msg}</Text>}
        </Section>
      )}

      {!NATIVE && <NotifySection s={s} now={now} />}

      <Section title={tx('Appearance', 'מראה')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {(['auto', 'light', 'dark'] as const).map(t => {
            const on = s.settings.theme === t;
            return (
              <Pressable key={t} onPress={() => { tap(); set({ theme: t }); }} accessibilityRole="radio" accessibilityState={{ selected: on }}
                style={[styles.dayChip, styles.themeChip, on && { backgroundColor: C.deep }]}>
                <Text style={[styles.dayChipTxt, styles.themeChipTxt, on && { color: C.sun }]}>
                  {t === 'auto' ? tx('Auto', 'אוטומטי') : t === 'light' ? tx('Light', 'בהיר') : tx('Dark', 'כהה')}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.toggleHint, { marginTop: 8 }]}>{tx('Auto follows your iPhone: light by day, dark when the iPhone switches to dark.', 'אוטומטי עובד לפי האייפון: בהיר כשהאייפון בהיר, וכהה כשהוא עובר לכהה.')}</Text>
      </Section>

      <Text style={styles.label}>{tx('Your name', 'השם שלך')}</Text>
      <TextInput value={s.settings.name} onChangeText={v => set({ name: v })} style={styles.field} accessibilityLabel={tx('Your name', 'השם שלך')} />

      {NATIVE && (
        <>
          <View style={styles.switchRow}>
            <Text style={styles.switchTxt}>{tx('Morning message (Sun to Thu)', 'הודעת בוקר (א׳ עד ה׳)')}</Text>
            <Switch value={s.settings.remind} trackColor={{ true: C.mint }}
              onValueChange={v => { const next = { ...s.settings, remind: v }; s.commitSettings(next); scheduleMorning(next).catch(() => {}); }} />
          </View>
          <Text style={styles.label}>{tx('Message time (24-hour)', 'שעת ההודעה (24 שעות)')}</Text>
          <TextInput value={time} onChangeText={saveTime} style={styles.field} keyboardType="numbers-and-punctuation" />
        </>
      )}
    </ScrollView>
    {selling && (
      <DealSheet s={s} deal={null} now={now} close={() => setSelling(false)}
        onSaved={d => setToast(tx(`Saved. It's in the Month tab, under ${mName(dealMonth(d)[1])}.`, `נשמר. העסקה מחכה במסך חודש, תחת ${mName(dealMonth(d)[1])}.`))} />
    )}
    {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </View>
  );
}

function NotifySection({ s, now }: { s: Store; now: number }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const token = s.settings.pushToken;
  const perm = permission();
  const next = token ? upcomingAlerts(s, now)[0] : undefined;

  const turnOn = async () => {
    setBusy(true); setMsg(null);
    try {
      const t = await enablePush(token);
      s.commitSettings({ ...s.settings, pushToken: t });
      await sendTest(t);
      setMsg({ ok: true, text: tx('Notifications are on. A test message is on its way.', 'ההתראות פעילות. הודעת בדיקה בדרך.') }); cheer();
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
    setBusy(false);
  };
  const test = async () => {
    if (!token) return;
    setBusy(true); setMsg(null);
    try {
      const r = await sendTest(token);
      setMsg(r.ok ? { ok: true, text: tx('Test sent. It should arrive in a few seconds.', 'הבדיקה נשלחה. היא אמורה להגיע בעוד כמה שניות.') } : { ok: false, text: tx('Apple turned the test down. Turn notifications off and on again.', 'אפל דחתה את הבדיקה. כבה את ההתראות והפעל אותן שוב.') });
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
    setBusy(false);
  };
  const turnOff = async () => {
    if (!token) return;
    setBusy(true); await disablePush(token);
    s.commitSettings({ ...s.settings, pushToken: null });
    setMsg({ ok: true, text: tx('Notifications are off.', 'ההתראות כבויות.') }); setBusy(false);
  };

  let body: React.ReactNode;
  if (!PUSH_URL) return null; // no notification server connected, so there is nothing to turn on
  if (!pushSupported() || !fromHomeScreen()) {
    body = <Text style={styles.toggleHint}>{tx('Open Clock In from its Home Screen icon to turn on notifications.', 'כדי להפעיל התראות, פתח את Clock In מהסמל שלו במסך הבית.')}</Text>;
  } else if (token) {
    body = (
      <>
        <Text style={styles.toggleHint}>
          {tx('On. Your iPhone gets a notification at every thousand this month, when you reach your goal, and if you\'re still clocked in after 12 hours, even when the app is closed.', 'פעיל. האייפון יקבל התראה בכל אלף החודש, כשתגיע ליעד, ואם תהיה עדיין במשמרת אחרי 12 שעות, גם כשהאפליקציה סגורה.')}
        </Text>
        {next && <Text style={styles.restNext}>{tx('Next: ', 'הבאה: ')}{next.id === 'goal' ? tx('your goal', 'היעד שלך') : next.id === 'forgot' ? tx('the 12-hour check', 'בדיקת 12 השעות') : s.settings.privacy ? tx('a new milestone', 'אבן דרך חדשה') : `₪${next.id.slice(1)},000`}, {dayLabel(next.at)}</Text>}
        <View style={styles.btnRow}>
          <Pressable onPress={test} disabled={busy} style={[styles.smallBtn, { backgroundColor: C.deep, flex: 1 }]}>
            <Text style={[styles.smallBtnTxt, { color: C.sun }]}>{tx('Send a test', 'שלח בדיקה')}</Text>
          </Pressable>
          <Pressable onPress={turnOff} disabled={busy} style={[styles.smallBtn, { flex: 1 }]}><Text style={styles.smallBtnTxt}>{tx('Turn off', 'כבה')}</Text></Pressable>
        </View>
      </>
    );
  } else {
    body = (
      <>
        <Text style={styles.toggleHint}>
          {perm === 'denied'
            ? tx('Notifications are blocked. Turn them on in iPhone Settings, Notifications, Clock In, then tap below.', 'ההתראות חסומות. הפעל אותן בהגדרות האייפון, תחת עדכונים, Clock In, ואז לחץ למטה.')
            : tx('Get a notification at every thousand this month, when you reach your goal, and if you forget to clock out, even when the app is closed.', 'קבל התראה בכל אלף החודש, כשתגיע ליעד, ואם תשכח לצאת מהמשמרת, גם כשהאפליקציה סגורה.')}
        </Text>
        <Pressable onPress={turnOn} disabled={busy} style={[styles.btn, styles.lift, busy && { opacity: 0.6 }]}>
          <Text style={styles.btnTxt}>{busy ? tx('Turning on...', 'מפעיל...') : tx('Turn on notifications', 'הפעל התראות')}</Text>
        </Pressable>
      </>
    );
  }
  return (
    <Section title={tx('Notifications', 'התראות')}>
      {body}
      {msg && <Text style={[styles.okMsg, !msg.ok && { color: C.coral }]}>{msg.text}</Text>}
    </Section>
  );
}

function StartField({ job, onChange }: { job: Job; onChange: (j: Job) => void }) {
  const show = (iso: string) => (iso ? iso.split('-').reverse().join('/') : '');
  const [v, setV] = useState(show(job.startDate));
  const [bad, setBad] = useState(false);
  const save = (t: string) => {
    setV(t);
    if (!t.trim()) { setBad(false); onChange({ ...job, startDate: '' }); return; }
    const m = /^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/.exec(t.trim());
    const d = m && new Date(+m[3], +m[2] - 1, +m[1]);
    const ok = !!d && d.getDate() === +m![1] && d.getMonth() === +m![2] - 1;
    setBad(!ok);
    if (ok) onChange({ ...job, startDate: `${m![3]}-${pad(+m![2])}-${pad(+m![1])}` });
  };
  return (
    <>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{tx('Started on', 'תאריך התחלה')}</Text>
        <TextInput value={v} onChangeText={save} placeholder={tx('DD/MM/YYYY', 'יי/חח/שששש')} placeholderTextColor={C.soft}
          keyboardType="numbers-and-punctuation" style={[styles.fieldSm, { width: 150, textAlign: 'center' }]} accessibilityLabel={tx(`Start date at ${job.name}`, `תאריך התחלה ב${job.name}`)} />
      </View>
      <Text style={[styles.toggleHint, bad && { color: C.coral }]}>
        {bad ? tx('Write the date like 15/07/2026.', 'כתוב את התאריך כך: 15/07/2026.') : tx('Counts the 3 months before holiday pay starts.', 'ממנו נספרים 3 החודשים עד שמתחילים דמי חגים.')}
      </Text>
    </>
  );
}

// The vacation and sick balance printed on a payslip, so the count starts from real numbers.
function BalanceFields({ job, onChange }: { job: Job; onChange: (j: Job) => void }) {
  const show = (v: string) => (v ? `${v.slice(5)}/${v.slice(0, 4)}` : '');
  const [v, setV] = useState(show(job.balanceFrom));
  const [bad, setBad] = useState(false);
  const save = (t: string) => {
    setV(t);
    if (!t.trim()) { setBad(false); onChange({ ...job, balanceFrom: '' }); return; }
    const m = /^(\d{1,2})[/.](\d{4})$/.exec(t.trim());
    const ok = !!m && +m[1] >= 1 && +m[1] <= 12;
    setBad(!ok);
    if (ok) onChange({ ...job, balanceFrom: `${m![2]}-${pad(+m![1])}` });
  };
  return (
    <>
      <Text style={[styles.fieldLbl, { marginTop: 10 }]}>{tx('From your latest payslip', 'מהתלוש האחרון שלך')}</Text>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>{tx('Payslip month', 'חודש התלוש')}</Text>
        <TextInput value={v} onChangeText={save} placeholder={tx('MM/YYYY', 'חח/שששש')} placeholderTextColor={C.soft}
          keyboardType="numbers-and-punctuation" style={[styles.fieldSm, { width: 130, textAlign: 'center' }]} accessibilityLabel={tx('Payslip month', 'חודש התלוש')} />
      </View>
      {!!job.balanceFrom && (
        <>
          <NumField label={tx('Vacation days left', 'ימי חופשה שנשארו')} value={job.vacLeft} suffix={tx('days', 'ימים')} decimal onValue={n => onChange({ ...job, vacLeft: n })} />
          <NumField label={tx('Sick days left', 'ימי מחלה שנשארו')} value={job.sickLeft} suffix={tx('days', 'ימים')} decimal onValue={n => onChange({ ...job, sickLeft: Math.max(0, n) })} />
        </>
      )}
      <Text style={[styles.toggleHint, bad && { color: C.coral }]}>
        {bad ? tx('Write the month like 11/2026.', 'כתוב את החודש כך: 11/2026.')
          : job.balanceFrom ? tx('The app adds what your hours earn after this payslip and takes off the days you mark.', 'האפליקציה מוסיפה את מה שהשעות שלך צוברות אחרי התלוש הזה, ומורידה את הימים שאתה מסמן.')
            : tx('Copy the vacation and sick balance from a payslip. Until then, the app estimates them from your start date.', 'העתק את יתרת החופשה והמחלה מהתלוש. עד אז האפליקציה מעריכה אותן לפי תאריך ההתחלה.')}
      </Text>
    </>
  );
}

function JobCard({ job, canDelete, shiftCount, onChange, onDelete }: {
  job: Job; canDelete: boolean; shiftCount: number; onChange: (j: Job) => void; onDelete: (j: Job) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const [more, setMore] = useState(false);
  const cycleColor = () => {
    tap();
    const i = JOB_COLORS.indexOf(job.color);
    onChange({ ...job, color: JOB_COLORS[(i + 1) % JOB_COLORS.length] });
  };
  const rules = [job.overtime && tx('overtime', 'שעות נוספות'), job.shabbat && tx('Shabbat 150%', 'שבת 150%'), job.travel > 0 && tx(`travel ₪${job.travel}`, `נסיעות ₪${job.travel}`),
    job.holidayPay && tx('holiday pay', 'דמי חגים'), job.tips && tx('tips', 'טיפים'), !job.payslip && tx('no payslip', 'בלי תלוש')]
    .filter(Boolean).join(', ');
  return (
    <View style={[styles.jobCard, styles.lift]}>
      <View style={styles.jobCardHead}>
        <Pressable onPress={cycleColor} accessibilityLabel={tx('Change job color', 'שנה צבע עבודה')} hitSlop={8}
          style={[styles.colorBtn, { backgroundColor: job.color }]} />
        <TextInput value={job.name} onChangeText={v => onChange({ ...job, name: v })} style={styles.jobName}
          placeholder={tx('Job name', 'שם העבודה')} placeholderTextColor={C.soft} accessibilityLabel={tx('Job name', 'שם העבודה')} />
      </View>
      <NumField label={tx('Hourly rate', 'שכר לשעה')} value={job.rate} suffix="₪" decimal onValue={n => onChange({ ...job, rate: Math.max(0, n) })} />
      <NumField label={tx('Daily break', 'הפסקה יומית')} value={job.breakMin} suffix={tx('min', 'דק׳')} onValue={n => onChange({ ...job, breakMin: Math.min(600, Math.max(0, Math.round(n))) })} />

      <Pressable onPress={() => { tap(); setMore(!more); }} style={styles.moreRow} accessibilityRole="button" accessibilityState={{ expanded: more }}>
        <Text style={styles.moreTxt}>{more ? tx('Hide pay rules', 'הסתר כללי שכר') : tx('Pay rules', 'כללי שכר')}</Text>
        {!more && <Text style={styles.moreSub} numberOfLines={1}>{rules || tx('none', 'אין')}</Text>}
      </Pressable>
      {more && (
        <>
          <Toggle label={tx('Overtime by law', 'שעות נוספות לפי החוק')} value={job.overtime} onValue={v => onChange({ ...job, overtime: v })}
            hint={tx('125% for the first 2 hours past a regular day, 150% after that.', '125% לשעתיים הראשונות אחרי יום רגיל, ו-150% אחרי זה.')} />
          {job.overtime && (
            <>
              <NumField label={tx('Regular day', 'יום רגיל')} value={job.dayHours} suffix={tx('h', 'שעות')} decimal
                onValue={n => onChange({ ...job, dayHours: n > 0 ? Math.min(12, n) : 8.6 })} />
              <Text style={styles.fieldLbl}>{tx('Short day (one hour less)', 'יום קצר (שעה פחות)')}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
                {[null, 0, 1, 2, 3, 4, 5].map(d => {
                  const on = job.shortDay === d;
                  return (
                    <Pressable key={String(d)} onPress={() => { tap(); onChange({ ...job, shortDay: d }); }}
                      style={[styles.dayChip, on && { backgroundColor: C.deep }]} accessibilityRole="radio" accessibilityState={{ selected: on }}>
                      <Text style={[styles.dayChipTxt, on && { color: C.sun }]}>{d === null ? tx('None', 'אין') : dayShort(d)}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.toggleHint}>{tx('In a 5-day week a regular day is 8.6 hours, and one day a week is 7.6.', 'בשבוע של 5 ימים יום רגיל הוא 8.6 שעות, ויום אחד בשבוע 7.6.')}</Text>
            </>
          )}
          <Toggle label={tx('Shabbat and holidays at 150%', 'שבתות וחגים ב-150%')} value={job.shabbat} onValue={v => onChange({ ...job, shabbat: v })}
            hint={tx(`From candle lighting to Havdalah in ${place()}. Overtime then is 175%, then 200%.`, `מהדלקת נרות עד הבדלה ב${place()}. שעות נוספות בזמן הזה ב-175%, ואחר כך 200%.`)} />
          <NumField label={tx('Travel per workday', 'נסיעות ליום עבודה')} value={job.travel} suffix="₪" decimal onValue={n => onChange({ ...job, travel: Math.max(0, Math.min(200, n)) })} />
          <Text style={styles.toggleHint}>{tx('Up to ₪22.60 a day in 2026, by public transport fare. It\'s taxed like pay.', 'עד ₪22.60 ליום ב-2026, לפי מחיר תחבורה ציבורית. יורד מזה מס כמו משכר.')}</Text>
          <Toggle label={tx('Holiday pay', 'דמי חגים')} value={job.holidayPay} onValue={v => onChange({ ...job, holidayPay: v })}
            hint={tx('For the 9 holidays, when one falls on a usual workday, after 3 months at the job. Paid at your average day.', 'על 9 ימי החג, כשחג נופל ביום עבודה רגיל, אחרי 3 חודשים בעבודה. משולם לפי היום הממוצע שלך.')} />
          <Text style={styles.fieldLbl}>{tx('Usual workdays', 'ימי עבודה קבועים')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
            {[0, 1, 2, 3, 4, 5, 6].map(d => {
              const on = job.workDays.includes(d);
              return (
                <Pressable key={d} onPress={() => { tap(); onChange({ ...job, workDays: on ? job.workDays.filter(x => x !== d) : [...job.workDays, d].sort() }); }}
                  style={[styles.dayChip, on && { backgroundColor: C.deep }]} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
                  <Text style={[styles.dayChipTxt, on && { color: C.sun }]}>{dayShort(d)}</Text>
                </Pressable>
              );
            })}
          </View>
          <StartField job={job} onChange={onChange} />
          {job.payslip && (
            <>
              <NumField label={tx('Vacation days a year', 'ימי חופשה בשנה')} value={job.vacationYear} suffix={tx('days', 'ימים')} decimal
                onValue={n => onChange({ ...job, vacationYear: n > 0 ? Math.min(40, n) : 12 })} />
              <Text style={styles.toggleHint}>{tx('12 by law in the first 5 years of a 5-day week. Use your contract\'s number if it gives more.', '12 לפי החוק ב-5 השנים הראשונות בשבוע של 5 ימים. אם החוזה שלך נותן יותר, הזן את המספר מהחוזה.')}</Text>
              <BalanceFields job={job} onChange={onChange} />
            </>
          )}
          <Toggle label={tx('Tips', 'טיפים')} value={job.tips} onValue={v => onChange({ ...job, tips: v })} hint={tx('Asks for tips when you clock out.', 'שואל על טיפים כשאתה יוצא מהמשמרת.')} />
          <Toggle label={tx('On a payslip', 'בתלוש')} value={job.payslip} onValue={v => onChange({ ...job, payslip: v })}
            hint={tx('Turn off for cash pay. Then no tax comes off it in the after-tax estimate.', 'כבה לתשלום במזומן. אז לא יורד ממנו מס בהערכה אחרי מס.')} />
        </>
      )}
      {canDelete && (confirm ? (
        <ConfirmDelete
          what={tx(`Delete ${job.name || 'this job'}${shiftCount ? ` and its ${shiftCount} shifts` : ''}?`, `למחוק את ${job.name || 'העבודה הזאת'}${shiftCount ? ` ואת ${shiftCount} המשמרות שלה` : ''}?`)}
          onYes={() => onDelete(job)} onNo={() => setConfirm(false)} />
      ) : (
        <Pressable onPress={() => { tap(); setConfirm(true); }} hitSlop={8} style={{ marginTop: 12 }} accessibilityRole="button">
          <Text style={styles.del}>{tx('Delete job', 'מחק עבודה')}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold, Rubik_900Black, FrankRuhlLibre_500Medium });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: C.clockBg }} />;
  return <SafeAreaProvider><Root /></SafeAreaProvider>;
}

// Styles read the current colors, so they are rebuilt when the iPhone switches between light and dark.
function makeStyles() {
  const lift = {
    borderWidth: 3, borderColor: C.line,
    shadowColor: C.line, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0,
  };
  return StyleSheet.create({
  lift,
  topBtns: { alignItems: 'flex-end', gap: 8, marginTop: 8 },
  langBtn: { flexDirection: 'row', borderRadius: 999, borderWidth: 2.5, borderColor: C.line, backgroundColor: C.white, padding: 2 },
  langOpt: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  langTxt: { fontFamily: F.black, fontSize: 13, color: C.ink },
  sheetHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  doneTop: { backgroundColor: C.sun, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 16, borderWidth: 2.5, shadowOffset: { width: 0, height: 3 } },
  doneTopTxt: { fontFamily: F.black, fontSize: 16, color: C.onBright },
  confirm: { marginTop: 8, backgroundColor: C.confirmBg, borderRadius: 14, borderWidth: 2, borderColor: C.coral, padding: 10 },
  confirmTxt: { fontFamily: F.bold, fontSize: 14, color: C.ink },
  boardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 2 },
  boardCount: { fontFamily: F.bold, fontSize: 13, color: C.soft },
  boardToggle: { width: 30, height: 30, borderRadius: 15, borderWidth: 2.5, borderColor: C.line, alignItems: 'center', justifyContent: 'center', backgroundColor: C.sun },
  boardToggleTxt: { fontFamily: F.black, fontSize: 18, color: C.onBright, marginTop: -2 },
  boardMore: { paddingTop: 6 },
  hello: { fontFamily: F.black, fontSize: 34, color: C.ink, lineHeight: 38, marginTop: 6 },
  helloRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  subBold: { fontFamily: F.black },
  hideBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999,
    borderWidth: 2.5, borderColor: C.line, backgroundColor: C.white,
  },
  hideTxt: { fontFamily: F.black, fontSize: 14, color: C.ink },
  btnPair: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  curOpt: { flex: 1, backgroundColor: C.white, borderRadius: 22, borderWidth: 3, borderColor: C.line, paddingVertical: 16, alignItems: 'center' },
  curSym: { fontFamily: F.black, fontSize: 40, color: C.ink },
  curName: { fontFamily: F.bold, fontSize: 16, color: C.ink, marginTop: 2 },
  curRate: { fontFamily: F.black, fontSize: 26, color: C.ink, fontVariant: ['tabular-nums'] },
  musicBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 2.5, borderColor: C.line, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  musicNote: { fontFamily: F.black, fontSize: 19, color: C.ink, marginTop: -2 },
  musicSlash: { position: 'absolute', width: 26, height: 2.5, borderRadius: 2, backgroundColor: C.coral, transform: [{ rotate: '-40deg' }] },
  hideEye: { width: 18, height: 12, borderRadius: 9, borderWidth: 2, borderColor: C.ink, alignItems: 'center', justifyContent: 'center' },
  hidePupil: { width: 5, height: 5, borderRadius: 3, backgroundColor: C.ink },
  hideSlash: { position: 'absolute', width: 22, height: 2, backgroundColor: C.sun, transform: [{ rotate: '-35deg' }] },
  pillMasked: { fontSize: 19, lineHeight: 26 },
  pillMaskedMoney: { fontSize: 16 },
  cancelBtn: {
    marginTop: 10, height: 38, paddingHorizontal: 18, borderRadius: 999, backgroundColor: C.white,
    alignItems: 'center', justifyContent: 'center',
  },
  cancelTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  quoteFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  quoteMore: { fontFamily: F.bold, fontSize: 13, color: C.ink, textDecorationLine: 'underline' },
  quoteMeaning: { fontFamily: F.medium, fontSize: 15, color: C.ink, textAlign: 'right', writingDirection: 'rtl', lineHeight: 22, marginTop: 8 },
  sub: { fontFamily: F.medium, fontSize: 16, color: C.ink, marginTop: 4 },
  sub2: { fontFamily: F.regular, fontSize: 15, color: C.soft, marginTop: 4, marginBottom: 8, lineHeight: 21 },
  quote: {
    marginTop: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18,
    backgroundColor: C.glass, borderLeftWidth: 0, borderRightWidth: 6, borderColor: C.ink,
  },
  quoteText: { fontFamily: 'FrankRuhlLibre_500Medium', fontSize: 20, color: C.ink, textAlign: 'right', writingDirection: 'rtl', lineHeight: 30 },
  quoteSrc: { fontFamily: F.regular, fontSize: 13, color: C.soft, textAlign: 'right', writingDirection: 'rtl' },
  alert: { marginTop: 12, backgroundColor: C.white, borderRadius: 22, padding: 14 },
  alertTitle: { fontFamily: F.black, fontSize: 18, color: C.ink },
  alertTxt: { fontFamily: F.medium, fontSize: 14, color: C.ink, marginTop: 4, lineHeight: 20 },
  btnRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  smallBtn: {
    paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 2, borderColor: C.line,
    backgroundColor: C.white, alignItems: 'center',
  },
  smallBtnTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  shekel: { fontFamily: F.black, fontSize: 22, color: C.ink },
  tipsInput: {
    minWidth: 0, backgroundColor: C.lilac, borderRadius: 14, paddingVertical: 9, paddingHorizontal: 12,
    fontFamily: F.black, fontSize: 20, color: C.ink,
  },
  nudge: { marginTop: 12, backgroundColor: C.glass, borderRadius: 18, padding: 12, borderWidth: 2, borderColor: C.ink, borderStyle: 'dashed' },
  nudgeTxt: { fontFamily: F.bold, fontSize: 14, color: C.ink, lineHeight: 20 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 14,
    borderRadius: 999, borderWidth: 3, borderColor: C.line, backgroundColor: C.white,
  },
  chipDot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: C.line },
  chipText: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  pill: { flex: 1, borderRadius: 26, paddingVertical: 14, paddingHorizontal: 16 },
  pillNum: { fontFamily: F.black, fontSize: 26, color: C.ink },
  pillMoney: { fontFamily: F.black, fontSize: 20, color: C.green, marginTop: 1 },
  target: { height: 48, justifyContent: 'center', alignItems: 'center' },
  targetTxt: { fontFamily: F.black, fontSize: 16, color: C.ink, textAlign: 'center' },
  targetSub: { fontFamily: F.medium, fontSize: 13, color: C.soft, textAlign: 'center' },
  pillSmall: { fontFamily: F.bold, fontSize: 15, color: C.ink, marginTop: 2 },
  pillLbl: { fontFamily: F.medium, fontSize: 13, color: C.ink, marginTop: 2 },
  bar: {
    height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.6)', borderWidth: 2, borderColor: C.line,
    overflow: 'hidden', marginTop: 6,
  },
  barFill: { height: '100%', borderRadius: 4 },
  tabBar: { paddingHorizontal: 14, paddingTop: 10, backgroundColor: C.deep },
  tabTrack: { flexDirection: 'row' },
  tabBlob: { position: 'absolute', top: 0, bottom: 0, left: 0, borderRadius: 22, backgroundColor: C.sun },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontFamily: F.bold, fontSize: 16, color: C.onDeep },
  monthHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 6 },
  monthTitle: { fontFamily: F.black, fontSize: 30, color: C.ink, marginTop: 4 },
  arrow: { fontFamily: F.black, fontSize: 40, color: C.ink, paddingHorizontal: 10 },
  totalCard: { backgroundColor: C.deep, borderRadius: 28, padding: 20, marginTop: 8, marginBottom: 18 },
  totalBig: { fontFamily: F.black, fontSize: 46, color: C.sun },
  totalMasked: { fontSize: 32, marginTop: 6 },
  hideOnCard: { borderColor: C.sun, marginTop: 8 },
  totalHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  boardLine: { flexDirection: 'row', gap: 8, marginTop: 4, alignItems: 'flex-start' },
  boardTick: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.ink, marginTop: 7 },
  boardFoot: { fontFamily: F.regular, fontSize: 12.5, color: C.soft, lineHeight: 17, marginTop: 6 },
  totalSmall: { fontFamily: F.medium, fontSize: 14, color: C.onDeep, marginTop: 2 },
  cardRule: { height: 2, backgroundColor: 'rgba(237,231,255,0.2)', marginVertical: 14, borderRadius: 1 },
  goalHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  goalTxt: { fontFamily: F.bold, fontSize: 15, color: C.pure, flex: 1 },
  goalEdit: { fontFamily: F.black, fontSize: 14, color: C.sun, textDecorationLine: 'underline' },
  goalSub: { fontFamily: F.medium, fontSize: 13, color: C.onDeep, marginTop: 6 },
  netTxt: { fontFamily: F.black, fontSize: 18, color: C.mint, flex: 1 },
  infoBtn: {
    width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: C.line, backgroundColor: C.sun,
    alignItems: 'center', justifyContent: 'center',
  },
  infoTxt: { fontFamily: F.black, fontSize: 15, color: C.onBright, marginTop: -1 },
  breakdown: { marginTop: 10, backgroundColor: C.lilac, borderRadius: 16, padding: 12, gap: 4 },
  line: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  lineL: { fontFamily: F.bold, fontSize: 14, color: C.ink, flexShrink: 1 },
  lineM: { fontFamily: F.medium, fontSize: 13, color: C.soft, flex: 1, fontVariant: ['tabular-nums'] },
  lineR: { fontFamily: F.black, fontSize: 14, color: C.ink, marginStart: 'auto', fontVariant: ['tabular-nums'] },
  lineStrong: { fontSize: 16 },
  note: { fontFamily: F.regular, fontSize: 12.5, color: C.soft, lineHeight: 18, marginTop: 4 },
  jobLine: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  jobLineName: { flex: 1, fontFamily: F.bold, fontSize: 15, color: C.pure },
  jobLineVal: { fontFamily: F.bold, fontSize: 15, color: C.onDeep },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  wk: { width: `${100 / 7}%`, textAlign: 'center', fontFamily: F.bold, color: C.soft, marginBottom: 6 },
  cell: { width: `${100 / 7}%`, aspectRatio: 0.9, padding: 3 },
  dayBox: { flex: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  dayLift: { borderColor: C.line, shadowColor: C.line, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 1, shadowRadius: 0 },
  today: { borderWidth: 3, borderColor: C.ink },
  dayNum: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  dayAmt: { fontFamily: F.bold, fontSize: 10, color: C.ink, marginTop: 1 },
  dayDots: { flexDirection: 'row', gap: 2, marginTop: 2 },
  miniDot: { width: 7, height: 7, borderRadius: 4, borderWidth: 1, borderColor: C.line },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  legendWrap: { gap: 8, marginTop: 12 },
  legendBox: { width: 14, height: 14, borderRadius: 4, borderWidth: 1.5, borderColor: C.line },
  holidayBox: { borderWidth: 2, borderColor: C.ink, borderStyle: 'dashed' },
  board: { backgroundColor: C.white, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 18 },
  boardTitle: { fontFamily: F.black, fontSize: 18, color: C.ink, marginBottom: 4 },
  boardRow: { flexDirection: 'row', gap: 12, paddingVertical: 10, alignItems: 'flex-start' },
  boardRule: { borderTopWidth: 2, borderColor: C.lilac },
  boardChip: { width: 76, paddingVertical: 5, borderRadius: 10, borderWidth: 2, borderColor: C.line, alignItems: 'center' },
  boardChipTxt: { fontFamily: F.black, fontSize: 12, color: C.ink },
  boardItemTitle: { fontFamily: F.black, fontSize: 15, color: C.ink },
  boardBody: { fontFamily: F.regular, fontSize: 13.5, color: C.ink, lineHeight: 19, marginTop: 2 },
  holRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 4 },
  holChip: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, borderWidth: 2, borderColor: C.line, backgroundColor: C.white },
  holChipTxt: { fontFamily: F.bold, fontSize: 13, color: C.ink },
  legendTxt: { fontFamily: F.medium, fontSize: 13, color: C.soft },
  scrim: { flex: 1, backgroundColor: 'rgba(43,27,110,0.5)' },
  sheet: { backgroundColor: C.lilac, borderTopLeftRadius: 34, borderTopRightRadius: 34, maxHeight: '88%', borderTopWidth: 3, borderColor: C.line },
  sheetTitle: { fontFamily: F.black, fontSize: 26, color: C.ink },
  sheetTotal: { fontFamily: F.black, fontSize: 32, color: C.green, marginTop: 4, marginBottom: 6 },
  sheetTotalSub: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  jobBlock: { backgroundColor: C.white, borderRadius: 22, padding: 14, marginTop: 12, borderWidth: 3, borderColor: C.line },
  jobBlockHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  jobBlockName: { flex: 1, fontFamily: F.black, fontSize: 18, color: C.ink },
  jobBlockPay: { fontFamily: F.black, fontSize: 18, color: C.green },
  shiftWrap: { paddingVertical: 6, borderBottomWidth: 1, borderColor: C.lilac },
  shiftRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 2 },
  noteInput: {
    marginTop: 4, backgroundColor: C.field2, borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10,
    fontFamily: F.regular, fontSize: 14, color: C.ink,
  },
  offLine: { fontFamily: F.bold, fontSize: 14, color: C.ink, marginTop: 4, lineHeight: 20 },
  offRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  offJob: { fontFamily: F.bold, fontSize: 15, color: C.ink, flex: 1 },
  offChip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, borderWidth: 3, borderColor: C.line, backgroundColor: C.white },
  offChipTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  dayEmoji: { fontSize: 15, marginTop: 1 },
  legendEmoji: { fontSize: 13 },
  boardArrow: { fontFamily: F.black, fontSize: 28, color: C.ink, alignSelf: 'center' },
  slipRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  slipLbl: { flex: 1, fontFamily: F.bold, fontSize: 15, color: C.ink },
  slipVerdict: { marginTop: 12, borderRadius: 14, borderWidth: 2, borderColor: C.line, padding: 10 },
  slipVerdictTxt: { fontFamily: F.bold, fontSize: 14, color: C.onBright, lineHeight: 20 },
  shiftTxt: { flex: 1, fontFamily: F.bold, fontSize: 16, color: C.ink },
  shiftDur: { fontFamily: F.medium, color: C.soft },
  del: { fontFamily: F.bold, color: C.coral },
  breakRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  breakLbl: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  breakInput: {
    width: 64, backgroundColor: C.lilac, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 10,
    fontFamily: F.black, fontSize: 17, color: C.ink, textAlign: 'center',
  },
  breakHint: { fontFamily: F.regular, fontSize: 13, color: C.soft },
  link: { fontFamily: F.bold, fontSize: 13, color: C.ink, textDecorationLine: 'underline' },
  netLine: { fontFamily: F.medium, fontSize: 13, color: C.soft, marginTop: 8 },
  addRow: { flexDirection: 'row', gap: 10 },
  spanRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 12 },
  spanTxt: { fontFamily: F.black, fontSize: 17, color: C.ink },
  spanPay: { fontFamily: F.black, fontSize: 17, color: C.green },
  nextDay: {
    fontFamily: F.bold, fontSize: 13, color: C.onBright, backgroundColor: C.sun, borderRadius: 999,
    paddingVertical: 3, paddingHorizontal: 10, overflow: 'hidden',
  },
  err: { fontFamily: F.bold, color: C.coral, marginTop: 8 },
  okMsg: { fontFamily: F.bold, color: C.green, marginTop: 10, fontSize: 14 },
  btn: { backgroundColor: C.deep, borderRadius: 22, paddingVertical: 16, alignItems: 'center', marginTop: 14 },
  btnTxt: { fontFamily: F.black, fontSize: 18, color: C.sun },
  close: { fontFamily: F.bold, textAlign: 'center', color: C.ink, fontSize: 16 },
  label: { fontFamily: F.black, fontSize: 18, color: C.ink, marginTop: 22, marginBottom: 8 },
  sectionTitle: { fontFamily: F.black, fontSize: 20, color: C.ink, marginBottom: 6 },
  jobCard: { backgroundColor: C.white, borderRadius: 26, padding: 16, marginTop: 14 },
  jobCardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  colorBtn: { width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: C.line },
  jobName: { flex: 1, minWidth: 0, fontFamily: F.black, fontSize: 24, color: C.ink, paddingVertical: 4 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  toggleTxt: { fontFamily: F.bold, fontSize: 15, color: C.ink, flex: 1 },
  toggleHint: { fontFamily: F.regular, fontSize: 13, color: C.soft, lineHeight: 18, marginTop: 2 },
  suffix: { fontFamily: F.bold, fontSize: 14, color: C.soft, width: 40 },
  fieldLbl: { fontFamily: F.bold, fontSize: 13, color: C.soft, marginBottom: 6, marginTop: 4 },
  fieldSm: {
    backgroundColor: C.lilac, borderRadius: 14, paddingVertical: 9, paddingHorizontal: 10,
    fontFamily: F.black, fontSize: 19, color: C.ink, minWidth: 0,
  },
  moreRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, marginTop: 2, borderTopWidth: 2, borderColor: C.lilac },
  moreTxt: { fontFamily: F.black, fontSize: 15, color: C.ink, textDecorationLine: 'underline' },
  moreSub: { fontFamily: F.medium, fontSize: 13, color: C.soft, flex: 1 },
  dayChip: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, borderWidth: 2, borderColor: C.line, backgroundColor: C.white },
  dayChipTxt: { fontFamily: F.bold, fontSize: 13, color: C.ink },
  themeChip: { paddingVertical: 9, paddingHorizontal: 16 },
  themeChipTxt: { fontSize: 15 },
  restNext: { fontFamily: F.black, fontSize: 15, color: C.ink, marginTop: 10 },
  addJob: {
    marginTop: 16, borderRadius: 22, paddingVertical: 16, alignItems: 'center',
    borderWidth: 3, borderColor: C.ink, borderStyle: 'dashed',
  },
  addJobTxt: { fontFamily: F.black, fontSize: 17, color: C.ink },
  amountWrap: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  amountCur: { fontFamily: F.black, fontSize: 18, color: C.ink },
  curChip: { minWidth: 34, height: 34, borderRadius: 12, borderWidth: 2.5, borderColor: C.line, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  pickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  editCard: { backgroundColor: C.field2, borderRadius: 20, padding: 12, marginVertical: 6, borderWidth: 3, borderColor: C.line },
  editTitle: { fontFamily: F.black, fontSize: 17, color: C.ink, marginBottom: 8 },
  nameField: { fontSize: 17, paddingVertical: 11, paddingHorizontal: 12 },
  deleteLink: { fontFamily: F.black, fontSize: 15, color: C.coral, textDecorationLine: 'underline' },
  meAge: { fontFamily: F.black, fontSize: 26, color: C.ink },
  meKicker: { fontFamily: F.bold, fontSize: 15, color: C.onDeep },
  tagChip: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 999, borderWidth: 2, borderColor: C.line },
  tagTxt: { fontFamily: F.bold, fontSize: 13, color: C.ink },
  flowBar: { flexDirection: 'row', height: 22, borderRadius: 11, overflow: 'hidden', borderWidth: 2, borderColor: C.onDeep, marginTop: 12, backgroundColor: 'rgba(255,255,255,0.12)' },
  flowRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  flowName: { fontFamily: F.bold, fontSize: 14, color: C.onDeep, flex: 1 },
  flowVal: { fontFamily: F.black, fontSize: 14, color: C.pure, fontVariant: ['tabular-nums'] },
  goalCard: { backgroundColor: C.sun, borderRadius: 26, padding: 16, borderWidth: 3, borderColor: C.line },
  goalName: { fontFamily: F.black, fontSize: 20, color: C.onBright, flex: 1 },
  goalNum: { fontFamily: F.black, fontSize: 28, color: C.onBright, marginTop: 4, fontVariant: ['tabular-nums'] },
  goalLine: { fontFamily: F.bold, fontSize: 15, color: C.onBright, marginTop: 8 },
  worthBig: { fontFamily: F.black, fontSize: 34, color: C.green, fontVariant: ['tabular-nums'] },
  spark: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 70, marginTop: 8 },
  sparkCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  sparkBar: { width: '70%', borderRadius: 5, borderWidth: 2, borderColor: C.line },
  sparkLbl: { fontFamily: F.medium, fontSize: 10, color: C.soft, marginTop: 3 },
  meSection: { fontFamily: F.black, fontSize: 24, color: C.ink, marginTop: 24 },
  meSub: { fontFamily: F.medium, fontSize: 14, color: C.soft, marginTop: 2, lineHeight: 20 },
  listCard: { backgroundColor: C.white, borderRadius: 26, padding: 10, marginTop: 10 },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 6, borderBottomWidth: 2, borderColor: C.lilac },
  itemIcon: { width: 40, height: 40, borderRadius: 14, borderWidth: 2, borderColor: C.line, alignItems: 'center', justifyContent: 'center' },
  itemIconTxt: { fontFamily: F.black, fontSize: 13, color: C.onBright },
  itemName: { fontFamily: F.black, fontSize: 16, color: C.ink },
  itemSub: { fontFamily: F.medium, fontSize: 12, color: C.soft },
  itemVal: { fontFamily: F.black, fontSize: 16, color: C.ink, fontVariant: ['tabular-nums'] },
  meAdd: { marginTop: 8, borderRadius: 18, paddingVertical: 13, alignItems: 'center', borderWidth: 3, borderColor: C.ink, borderStyle: 'dashed' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  addDealHint: { fontFamily: F.medium, fontSize: 13, color: C.soft, marginTop: 2 },
  dealsBrief: { fontFamily: F.black, fontSize: 17, color: C.ink, marginTop: 4 },
  dealStats: { flexDirection: 'row', gap: 8, marginTop: 10 },
  dealStat: { flex: 1, minWidth: 0, borderRadius: 14, borderWidth: 2, borderColor: C.line, backgroundColor: C.lilac, paddingVertical: 8, alignItems: 'center' },
  dealStatLbl: { fontFamily: F.bold, fontSize: 12.5 },
  dealStatNum: { fontFamily: F.black, fontSize: 20, fontVariant: ['tabular-nums'] },
  dealOwed: {
    fontFamily: F.black, fontSize: 14, color: C.onBright, backgroundColor: C.sun, borderRadius: 999, borderWidth: 2, borderColor: C.line,
    paddingVertical: 4, paddingHorizontal: 12, alignSelf: 'flex-start', marginTop: 10, overflow: 'hidden',
  },
  // Each deal looks like a price tag, with the hole for the string.
  dealTag: { marginTop: 10, borderRadius: 18, borderWidth: 2.5, borderColor: C.line, backgroundColor: C.field2, overflow: 'hidden' },
  dealRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 12 },
  dealHole: { width: 16, height: 16, borderRadius: 8, borderWidth: 2.5, borderColor: C.ink, backgroundColor: C.white },
  dealItem: { fontFamily: F.black, fontSize: 16, color: C.ink },
  dealSub: { fontFamily: F.medium, fontSize: 13, color: C.soft, marginTop: 2 },
  dealEnd: { alignItems: 'center', gap: 5 },
  dealProfit: { borderRadius: 12, borderWidth: 2, borderColor: C.line, paddingVertical: 3, paddingHorizontal: 10, alignItems: 'center', minWidth: 62 },
  dealProfitLbl: { fontFamily: F.bold, fontSize: 11, color: C.ink },
  dealProfitTxt: { fontFamily: F.black, fontSize: 16, color: C.ink, fontVariant: ['tabular-nums'] },
  dealStrip: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, backgroundColor: C.sun,
    borderTopWidth: 2, borderColor: C.line, paddingVertical: 7, paddingHorizontal: 12,
  },
  dealStripTxt: { flexShrink: 1, fontFamily: F.black, fontSize: 14, color: C.onBright },
  dealAdd: { marginTop: 12, borderRadius: 18, paddingVertical: 12, alignItems: 'center', borderWidth: 2.5, borderColor: C.ink, borderStyle: 'dashed' },
  dealAddTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  dealLbl: { fontFamily: F.black, fontSize: 15, color: C.ink, marginTop: 14, marginBottom: 6 },
  dealField: { backgroundColor: C.white, borderRadius: 16, paddingVertical: 11, paddingHorizontal: 14, fontFamily: F.bold, fontSize: 18, color: C.ink, borderWidth: 3, borderColor: C.line },
  dealDate: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dealDateTxt: { flex: 1, fontFamily: F.bold, fontSize: 18, color: C.ink },
  dealMoney: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.white, borderRadius: 16, paddingHorizontal: 12, borderWidth: 3, borderColor: C.line },
  dealMoneyInput: { flex: 1, minWidth: 0, paddingVertical: 10, fontFamily: F.black, fontSize: 22, color: C.ink },
  dealResult: { marginTop: 14, marginBottom: 6, minHeight: 62, borderRadius: 18, borderWidth: 3, borderColor: C.soft, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, paddingHorizontal: 14 },
  dealResultBig: { fontFamily: F.black, fontSize: 26, textAlign: 'center' },
  dealResultHint: { fontFamily: F.medium, fontSize: 14, color: C.soft, textAlign: 'center', lineHeight: 20 },
  field: { backgroundColor: C.white, borderRadius: 18, padding: 14, fontFamily: F.black, fontSize: 22, color: C.ink, borderWidth: 3, borderColor: C.line },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 },
  switchTxt: { fontFamily: F.bold, fontSize: 16, color: C.ink, flex: 1 },
});
}
let styles = makeStyles();
function restyleAll() { styles = makeStyles(); restyleDial(); restyleCelebrate(); restyleWheel(); }
