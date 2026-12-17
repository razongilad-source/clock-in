import React, { useMemo, useState } from 'react';
import {
  Animated, Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, useWindowDimensions, View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import {
  useFonts, Rubik_400Regular, Rubik_500Medium, Rubik_700Bold, Rubik_900Black,
} from '@expo-google-fonts/rubik';
import { FrankRuhlLibre_500Medium } from '@expo-google-fonts/frank-ruhl-libre';
import { C, F } from './src/theme';
import {
  Data, DayMap, Job, JOB_COLORS, Milestone, OffKind, OffMap, Payslips, Settings, Shift, loadAll, newJob, saveBreaks, saveJobs,
  saveMilestones, saveOff, savePayslips, saveSettings, saveShifts, saveTips,
} from './src/store';
import { Celebrate, Celebration } from './src/Celebrate';
import { upcomingAlerts } from './src/alerts';
import {
  PUSH_URL, disablePush, enablePush, fromHomeScreen, permission, pushSupported, registerWorker, scheduleAlerts, sendTest,
} from './src/push';
import {
  WEEKDAYS, dayKey, dayKeyOf, dayLabel, fmtClock, fmtDuration, hhmm, money, pad, shiftDay, shiftMs,
} from './src/time';
import { JobDay, MonthJob, PARTS, dayDetail, holidayCheck, monthSummary } from './src/pay';
import { BoardItem, boardItems } from './src/board';
import { netEstimate } from './src/tax';
import { PLACE, holidaysInMonth, nextRest } from './src/shabbat';
import { canBackup, pickBackup, readBackup, restoreBackup, saveBackup, shareFile } from './src/backup';
import { makeMonthReport } from './src/report';
import { scheduleMorning } from './src/notify';
import { quoteOfDay } from './src/quotes';
import { TimeWheel } from './src/Wheel';
import { Dial, Toast } from './src/Dial';

type Tab = 'clock' | 'month' | 'settings';
const TABS: [Tab, string][] = [['clock', 'Clock'], ['month', 'Month'], ['settings', 'Settings']];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const NATIVE = Platform.OS !== 'web';
const FORGOT_AFTER = 12 * 3600000;
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const tap = () => { if (NATIVE) Haptics.selectionAsync().catch(() => {}); };
const thump = () => { if (NATIVE) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); };
const cheer = () => { if (NATIVE) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); };
const num = (v: string) => parseFloat(v.replace(',', '.'));
const monthName = (ym: string) => { const [y, m] = ym.split('-').map(Number); return `${MONTHS[m - 1].slice(0, 3)} ${y}`; };

type Store = Data & {
  commitShifts: (s: Shift[]) => void;
  commitJobs: (j: Job[]) => void;
  commitSettings: (s: Settings) => void;
  commitBreaks: (b: DayMap) => void;
  commitTips: (t: DayMap) => void;
  commitOff: (o: OffMap) => void;
  commitPayslips: (p: Payslips) => void;
  reload: () => Promise<void>;
};

function Root() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('clock');
  const [data, setData] = useState<Data | null>(null);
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
          kind: 'goal', pay, goal, month: MONTHS[d.getMonth()],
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
  React.useEffect(() => {
    Animated.spring(slide, {
      toValue: TABS.findIndex(t => t[0] === tab), useNativeDriver: NATIVE, friction: 8, tension: 90,
    }).start();
  }, [tab, slide]);

  const store: Store | null = useMemo(() => data && {
    ...data,
    commitShifts: s => { setData(d => d && { ...d, shifts: s }); saveShifts(s); },
    commitJobs: j => { setData(d => d && { ...d, jobs: j }); saveJobs(j); },
    commitSettings: s => { setData(d => d && { ...d, settings: s }); saveSettings(s); },
    commitBreaks: b => { setData(d => d && { ...d, breaks: b }); saveBreaks(b); },
    commitTips: t => { setData(d => d && { ...d, tips: t }); saveTips(t); },
    commitOff: o => { setData(d => d && { ...d, off: o }); saveOff(o); },
    commitPayslips: p => { setData(d => d && { ...d, payslips: p }); savePayslips(p); },
    reload: async () => { setData(await loadAll()); },
  }, [data]);

  if (!store) return <View style={{ flex: 1, backgroundColor: C.sun }} />;

  return (
    <View style={{ flex: 1, backgroundColor: tab === 'clock' ? C.sun : C.lilac }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1, paddingTop: insets.top + 6 }}>
        {tab === 'clock' && <ClockScreen s={store} now={now} goSettings={() => setTab('settings')} />}
        {tab === 'month' && <MonthScreen key={goalFocus} s={store} now={now} editGoal={goalFocus > 0} />}
        {tab === 'settings' && <SettingsScreen s={store} now={now} />}
      </View>
      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 10 }]}>
        <View style={styles.tabTrack} onLayout={e => setTabW(e.nativeEvent.layout.width / TABS.length)}>
          {tabW > 0 && (
            <Animated.View style={[styles.tabBlob, {
              width: tabW, transform: [{ translateX: Animated.multiply(slide, tabW) }],
            }]} />
          )}
          {TABS.map(([k, label]) => (
            <Pressable key={k} onPress={() => { tap(); setTab(k); }} style={styles.tab}
              accessibilityRole="tab" accessibilityState={{ selected: tab === k }}>
              <Text style={[styles.tabText, tab === k && { color: C.ink }]}>{label}</Text>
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
    job: j => (on ? `Work ${Math.max(0, s.jobs.findIndex(x => x.id === j.id)) + 1}` : j.name),
  };
}

function HideBtn({ s, style }: { s: Store; style?: object }) {
  const on = s.settings.privacy;
  return (
    <Pressable onPress={() => { tap(); s.commitSettings({ ...s.settings, privacy: !on }); }} hitSlop={8}
      accessibilityRole="switch" accessibilityState={{ checked: on }} accessibilityLabel="Hide amounts, hours and job names"
      style={[styles.hideBtn, on && { backgroundColor: C.ink }, style]}>
      <View style={[styles.hideEye, on && { borderColor: C.sun }]}>
        <View style={[styles.hidePupil, on && { backgroundColor: C.sun }]} />
        {on && <View style={styles.hideSlash} />}
      </View>
      <Text style={[styles.hideTxt, on && { color: C.sun }]}>{on ? 'Show' : 'Hide'}</Text>
    </Pressable>
  );
}

function QuoteCard({ q }: { q: { text: string; source: string; meaning: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.quote}>
      <Text style={styles.quoteText}>{q.text}</Text>
      <View style={styles.quoteFoot}>
        <Pressable onPress={() => { tap(); setOpen(!open); }} hitSlop={8} accessibilityRole="button" accessibilityState={{ expanded: open }}>
          <Text style={styles.quoteMore}>{open ? 'הסתר' : 'מה זה אומר?'}</Text>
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
      accessibilityState={{ expanded: open }} style={[styles.infoBtn, open && { backgroundColor: C.white }]}>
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
    <View style={[styles.bar, dark && { backgroundColor: 'rgba(255,255,255,0.18)', borderColor: C.lilac }]}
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
      {r.breakMin > 0 && r.shifts.length > 0 && <Line left="Break, unpaid" mid={mk.on ? '' : `${r.breakMin}m`} right={mk.on ? '' : '₪0'} />}
      {r.tips > 0 && <Line left="Tips" right={mk.money(r.tips, '')} />}
      {r.travel > 0 && <Line left="Travel" right={mk.money(r.travel, '')} />}
      {r.holiday > 0 && <Line left="Holiday pay" mid={mk.on ? '' : `${fmtDuration((r.holidayHours ?? 0) * 3600000)} × 100%`} right={mk.money(r.holiday, '')} />}
      {!!r.off && <Line left={r.off === 'vacation' ? 'Vacation day' : `Sick day ${r.sickDay}`} mid={mk.on ? '' : `${fmtDuration((r.offHours ?? 0) * 3600000)} × ${Math.round((r.offFrac ?? 0) * 100)}%`} right={mk.money(r.offPay, '')} />}
      <Line left="Total" right={mk.money(r.pay, '')} strong />
      {!!r.off && (
        <Text style={styles.note}>
          {r.off === 'vacation'
            ? 'A vacation day pays your average day in the 3 months before it, without travel.'
            : 'By the Sick Pay Law: nothing for the first day of an illness, half for the 2nd and 3rd, and your full average day from the 4th. No travel on sick days.'}
        </Text>
      )}
      {r.holiday > 0 && (
        <Text style={styles.note}>
          Holiday pay is your average day in the 3 months before the holiday, without travel. To get it, work the day before and the day after, or be off with your employer's OK.
        </Text>
      )}
      {r.shifts.length > 0 && (
        <Text style={styles.note}>
          {r.job.overtime
            ? `Regular day ${fmtDuration(r.regMs)}${r.job.shortDay !== null ? ` (${WEEKDAYS[r.job.shortDay]} is the short day)` : ''}. Past that, 125% for 2 hours and 150% after.`
            : 'Overtime by law is off for this job.'}
          {r.breakMin > 0 ? ' The break comes off the start of the day.' : ''}
        </Text>
      )}
      {r.windows.map(w => (
        <Text key={w.start} style={styles.note}>
          {w.title} in {PLACE}: {dayLabel(w.start)} to {dayLabel(w.end)}. Hours in it are paid at 150%.
        </Text>
      ))}
      {!r.windows.length && r.job.shabbat && weekend && r.shifts.length > 0 && (
        <Text style={styles.note}>None of these hours fell on Shabbat.</Text>
      )}
    </View>
  );
}

/* ---------------- Clock ---------------- */

function greeting(name: string) {
  const h = new Date().getHours();
  const p = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return `${p}, ${name || 'there'}`;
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
  const dial = Math.max(170, Math.min(340, width - 40, areaH - 6 - (open ? 54 : 0)));
  const [toast, setToast] = useState<string | null>(null);
  const [tipsAsk, setTipsAsk] = useState<{ day: string; job: Job } | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  const [fixing, setFixing] = useState<{ h: number; m: number } | null>(null);
  const [armed, setArmed] = useState(false);
  const mk = maskFor(s);
  // A first tap on Clock out asks to confirm; it stands down after 10 seconds or when the shift ends.
  React.useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 10000); return () => clearTimeout(t); }, [armed]);
  React.useEffect(() => { if (!open) setArmed(false); }, [open]);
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
    setToast(mk.on ? 'Shift saved.' : anyRate ? `Saved ${len}. ${sd === today ? 'Today' : 'That day'} so far ${money(after.pay)}` : `Saved ${len}`);
    if (job.tips) setTipsAsk({ day: sd, job });
  };

  const press = () => {
    if (open && !armed) { tap(); setArmed(true); return; }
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
        <Text style={styles.alertTitle}>Still at {mk.job(job)}?</Text>
        <Text style={styles.alertTxt}>
          You clocked in {dayLabel(new Date(forgot.start).getTime())}, {mk.dur(now - new Date(forgot.start).getTime(), 'over 12 hours')} ago.
          If you forgot to clock out, set the time you left.
        </Text>
        {!fixing && (
          <View style={styles.btnRow}>
            <Pressable onPress={startFix} style={[styles.smallBtn, { backgroundColor: C.ink }]}>
              <Text style={[styles.smallBtnTxt, { color: C.sun }]}>Set out time</Text>
            </Pressable>
            <Pressable onPress={() => setDismissed(forgot.id)} style={styles.smallBtn}>
              <Text style={styles.smallBtnTxt}>I'm still here</Text>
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
          {lastBackup ? `Last backup was ${Math.floor((now - lastBackup) / 86400000)} days ago.` : 'Your hours live only on this phone.'} Back them up in Settings.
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
        <HideBtn s={s} style={{ marginTop: 10 }} />
      </View>
      <Text style={styles.sub}>
        {open
          ? <>In at {mk.job(active)} since {hhmm(open.start)}. <Text style={styles.subBold}>Tap when you swipe out.</Text></>
          : 'Tap when you swipe your card in.'}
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
                <View style={[styles.chipDot, { backgroundColor: on ? C.white : j.color }]} />
                <Text style={styles.chipText}>{mk.job(j)}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      <View style={styles.center} onLayout={e => setAreaH(e.nativeEvent.layout.height)}>
        {fixing ? (
          <View style={{ width: '100%', maxWidth: 260 }}>
            <View style={{ flexDirection: 'row' }}>
              <TimeWheel label="Out" h={fixing.h} m={fixing.m} tint={C.lilac} onChange={(h, m) => setFixing({ h, m })} />
            </View>
            <Pressable onPress={saveFix} style={[styles.btn, styles.lift]}><Text style={styles.btnTxt}>Save out time</Text></Pressable>
            <Pressable onPress={() => setFixing(null)} style={{ padding: 10 }}><Text style={styles.close}>Cancel</Text></Pressable>
          </View>
        ) : areaH > 0 && (
          <>
            <Dial size={dial} active={!!open} armed={armed} hours={open ? shiftMs(open, now) / 3600000 : 0} onPress={press}
              label={armed ? 'Clock out?' : open ? 'Clock out' : 'Clock in'}
              time={armed ? 'Tap again to confirm' : open ? (mk.on ? 'Shift running' : fmtClock(shiftMs(open, now))) : hhmm(now)} />
            {open && (armed ? (
              <Pressable onPress={() => { tap(); setArmed(false); }} style={[styles.cancelBtn, styles.lift]} accessibilityRole="button">
                <Text style={styles.cancelTxt}>Cancel, stay clocked in</Text>
              </Pressable>
            ) : <View style={{ height: 48 }} />)}
          </>
        )}
      </View>

      <View style={styles.row}>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.white }]}>
          <Text style={[styles.pillNum, mk.on && styles.pillMasked]}>{mk.dur(day.netMs, 'Hours today')}</Text>
          {anyRate && <Text style={[styles.pillMoney, mk.on && styles.pillMaskedMoney]}>{mk.money(day.pay, 'Pay today')}</Text>}
          <Text style={styles.pillLbl}>{breakToday > 0 ? (mk.on ? 'after the break' : `today, after ${breakToday}m break`) : mk.on ? 'so far' : 'today'}</Text>
        </View>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.mint }]}>
          <Text style={[styles.pillNum, mk.on && styles.pillMasked]}>{anyRate ? mk.money(month.pay, 'Month pay') : mk.dur(month.netMs, 'Month hours')}</Text>
          {s.settings.goal > 0 ? (
            <>
              <Bar value={month.pay} goal={s.settings.goal} />
              <Text style={styles.pillLbl}>{mk.on ? 'Progress to your goal' : `${Math.round((month.pay / s.settings.goal) * 100)}% of ${money(s.settings.goal)}`}</Text>
            </>
          ) : (
            <>
              <Text style={styles.pillSmall}>{mk.dur(month.netMs, 'Hours this month')}</Text>
              <Text style={styles.pillLbl}>{MONTHS[d.getMonth()]} so far</Text>
            </>
          )}
        </View>
      </View>
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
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
      <Text style={styles.alertTitle}>Tips at {name}?</Text>
      <View style={styles.btnRow}>
        <Text style={styles.shekel}>₪</Text>
        <TextInput value={v} onChangeText={setV} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={C.soft}
          style={[styles.tipsInput, { flex: 1 }]} accessibilityLabel={`Tips at ${name}`} onSubmitEditing={save} />
        <Pressable onPress={save} style={[styles.smallBtn, { backgroundColor: C.ink }]}>
          <Text style={[styles.smallBtnTxt, { color: C.sun }]}>Save</Text>
        </Pressable>
        <Pressable onPress={done} style={styles.smallBtn}><Text style={styles.smallBtnTxt}>Skip</Text></Pressable>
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
  const bigText = anyRate ? mk.money(sum.pay, 'Month pay') : mk.dur(sum.netMs, 'Month hours');
  const bigSize = bigText.length <= 6 ? 46 : bigText.length === 7 ? 40 : 34; // the web can't shrink text to fit
  const board = boardItems(s, y, m, now, mk);
  const net = netEstimate(payslip, cash + sum.tips, s.settings, y, m);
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
        <Pressable onPress={() => go(-1)} hitSlop={12} accessibilityLabel="Previous month"><Text style={styles.arrow}>‹</Text></Pressable>
        <Text style={styles.monthTitle} accessibilityRole="header">{MONTHS[m]} {y}</Text>
        <Pressable onPress={() => go(1)} hitSlop={12} accessibilityLabel="Next month"><Text style={styles.arrow}>›</Text></Pressable>
      </View>

      <View style={[styles.totalCard, styles.lift]}>
        <View style={styles.totalHead}>
          <Text style={[styles.totalBig, { flex: 1, fontSize: bigSize }, mk.on && styles.totalMasked]}>{bigText}</Text>
          <HideBtn s={s} style={styles.hideOnCard} />
        </View>
        <Text style={styles.totalSmall}>
          {mk.on ? 'Hours and workdays are hidden' : anyRate ? `${fmtDuration(sum.netMs)} over ${sum.days} ${sum.days === 1 ? 'day' : 'days'}, before tax`
            : `${sum.days} days. Add your hourly rate in Settings.`}
        </Text>
        {sum.perJob.length > 1 && sum.perJob.map(p => (
          <View key={p.job.id} style={styles.jobLine}>
            <View style={[styles.chipDot, { backgroundColor: p.job.color, borderColor: C.lilac }]} />
            <Text style={styles.jobLineName} numberOfLines={1}>{mk.job(p.job)}</Text>
            <Text style={styles.jobLineVal}>{mk.dur(p.netMs, 'Hours')}</Text>
            <Text style={[styles.jobLineVal, { color: C.sun, minWidth: 64, textAlign: 'right' }]}>{mk.money(p.wage + p.tips + p.travel + p.holiday + p.off, 'Pay')}</Text>
          </View>
        ))}

        <View style={styles.cardRule} />
        {goalEdit !== null ? (
          <View style={[styles.btnRow, { marginTop: 0 }]}>
            <Text style={[styles.shekel, { color: C.lilac }]}>₪</Text>
            <TextInput value={goalEdit} onChangeText={setGoalEdit} keyboardType="number-pad" autoFocus onSubmitEditing={saveGoal}
              style={[styles.tipsInput, { flex: 1 }]} placeholder="Monthly goal" placeholderTextColor={C.soft} accessibilityLabel="Monthly goal" />
            <Pressable onPress={saveGoal} style={[styles.smallBtn, { backgroundColor: C.sun }]}><Text style={styles.smallBtnTxt}>Save</Text></Pressable>
          </View>
        ) : s.settings.goal > 0 ? (
          <Pressable onPress={() => setGoalEdit(String(s.settings.goal))} accessibilityRole="button" accessibilityLabel="Edit monthly goal">
            <View style={styles.goalHead}>
              <Text style={styles.goalTxt}>{mk.on ? 'Progress to your goal' : `${money(sum.pay)} of ${money(s.settings.goal)} goal`}</Text>
              <Text style={styles.goalEdit}>Edit</Text>
            </View>
            <Bar value={sum.pay} goal={s.settings.goal} dark />
            <Text style={styles.goalSub}>
              {sum.pay >= s.settings.goal ? 'Goal reached. Nice work.' : mk.on ? 'Keep going' : `${money(s.settings.goal - sum.pay)} to go`}
            </Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => setGoalEdit('')} accessibilityRole="button"><Text style={styles.goalEdit}>Set a monthly goal</Text></Pressable>
        )}

        {anyRate && sum.pay > 0 && (
          <>
            <View style={styles.cardRule} />
            <View style={styles.goalHead}>
              <Text style={styles.netTxt}>{mk.on ? 'After-tax estimate' : `About ${money(net.net)} after tax`}</Text>
              <InfoBtn open={netOpen} onPress={() => setNetOpen(!netOpen)} label="How the after-tax estimate works" />
            </View>
            {netOpen && (
              <View style={styles.breakdown}>
                <Line left="On payslips, gross" right={mk.money(net.gross, '')} />
                <Line left="Income tax" mid={`after ${net.points.total} credit points`} right={mk.on ? '' : `−${money(net.tax)}`} />
                <Line left="National + health insurance" right={mk.on ? '' : `−${money(net.ni)}`} />
                {net.pension > 0 && <Line left={`Pension ${s.settings.pension}%`} right={mk.on ? '' : `−${money(net.pension)}`} />}
                {cash > 0 && <Line left="Not on a payslip" right={mk.on ? '' : `+${money(cash)}`} />}
                {sum.tips > 0 && <Line left="Tips" right={mk.on ? '' : `+${money(sum.tips)}`} />}
                <Line left="Estimated net" right={mk.money(net.net, '')} strong />
                <Text style={styles.note}>
                  2026 rates. Credit points: {s.settings.points} as a resident
                  {net.points.soldier ? `, plus 2 as a discharged soldier until ${monthName(s.settings.soldierTo)}` : ''}.
                  Weekly overtime past 42 hours isn't counted. Your payslip has the final numbers.
                </Text>
              </View>
            )}
          </>
        )}
      </View>

      <Board items={board} onGo={go} />

      <View style={styles.grid}>
        {WEEK.map((w, i) => <Text key={i} style={styles.wk}>{w}</Text>)}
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
              accessibilityLabel={`${n} ${MONTHS[m]}${offOnly ? (offMark === '🤒' ? ', sick day' : ', vacation') : worked ? (mk.on ? ', worked' : `, ${fmtDuration(det.netMs)}, ${money(det.pay)}`) : ''}`}>
              <View style={[styles.dayBox, { backgroundColor: lead }, holiday && !worked && styles.holidayBox, worked && styles.dayLift, isToday && styles.today]}>
                <Text style={styles.dayNum}>{n}</Text>
                {offOnly ? <Text style={styles.dayEmoji}>{offMark}</Text> : worked && <Text style={styles.dayAmt} numberOfLines={1}>
                  {mk.on ? 'Pay' : anyRate ? money(det.pay) : (det.netMs / 3600000).toFixed(1)}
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
          <Text style={styles.legendTxt}>Shabbat or holiday hours, paid at 150%</Text>
        </View>
        <View style={styles.legend}>
          <View style={[styles.legendBox, { backgroundColor: C.sun }]} />
          <Text style={styles.legendTxt}>Paid holiday</Text>
          <View style={[styles.legendBox, styles.holidayBox, { marginLeft: 12 }]} />
          <Text style={styles.legendTxt}>Holiday or special day</Text>
        </View>
        <View style={styles.legend}>
          <Text style={styles.legendEmoji}>🌴</Text>
          <Text style={styles.legendTxt}>Vacation</Text>
          <Text style={[styles.legendEmoji, { marginLeft: 12 }]}>🤒</Text>
          <Text style={styles.legendTxt}>Sick day</Text>
        </View>
      </View>
      <PayslipCheck s={s} y={y} m={m} now={now} perJob={sum.perJob} />
      {canBackup && <ReportBtn key={`${y}-${m}`} s={s} y={y} m={m} />}
      {sel && <DaySheet day={sel} s={s} now={now} close={() => setSel(null)} />}
    </ScrollView>
  );
}

const TONE: Record<BoardItem['tone'], string> = { paid: C.sun, day: C.lilac, goal: C.mint, note: C.white };

function Board({ items, onGo }: { items: BoardItem[]; onGo: (dir: number) => void }) {
  return (
    <View style={[styles.board, styles.lift]}>
      <Text style={styles.boardTitle}>This month</Text>
      {items.length === 0
        ? <Text style={styles.boardBody}>A regular month: no holidays and nothing to remember.</Text>
        : items.map((it, i) => (
          <Pressable key={it.key} disabled={!it.go} onPress={() => it.go && onGo(it.go)} accessibilityRole={it.go ? 'button' : undefined}
            style={[styles.boardRow, i > 0 && styles.boardRule]}>
            <View style={[styles.boardChip, { backgroundColor: TONE[it.tone] }]}>
              <Text style={styles.boardChipTxt} numberOfLines={1}>{it.chip}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.boardItemTitle}>{it.title}</Text>
              {!!it.body && <Text style={styles.boardBody}>{it.body}</Text>}
              {it.lines?.map(l => (
                <View key={l} style={styles.boardLine}>
                  <View style={styles.boardTick} />
                  <Text style={[styles.boardBody, { flex: 1, marginTop: 0 }]}>{l}</Text>
                </View>
              ))}
              {!!it.foot && <Text style={styles.boardFoot}>{it.foot}</Text>}
            </View>
            {!!it.go && <Text style={styles.boardArrow}>{it.go < 0 ? '‹' : '›'}</Text>}
          </Pressable>
        ))}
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
      <Text style={styles.boardTitle}>Payslip check</Text>
      {mk.on
        ? <Text style={styles.boardBody}>Hidden while Hide is on.</Text>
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
      <Text style={styles.boardBody}>Your hours here add up to {money(app)} before tax, tips not included.</Text>
      <View style={styles.slipRow}>
        <Text style={styles.slipLbl}>Gross on the payslip</Text>
        <Text style={styles.breakLbl}>₪</Text>
        <TextInput value={gross} onChangeText={v => { setGross(v); commit(v, net); }} keyboardType="decimal-pad" placeholder="0"
          placeholderTextColor={C.soft} style={[styles.breakInput, { width: 104 }]} accessibilityLabel="Gross on the payslip" />
      </View>
      <View style={styles.slipRow}>
        <Text style={styles.slipLbl}>Net to your bank</Text>
        <Text style={styles.breakLbl}>₪</Text>
        <TextInput value={net} onChangeText={v => { setNet(v); commit(gross, v); }} keyboardType="decimal-pad" placeholder="0"
          placeholderTextColor={C.soft} style={[styles.breakInput, { width: 104 }]} accessibilityLabel="Net to your bank" />
      </View>
      {g > 0 && (
        <View style={[styles.slipVerdict, { backgroundColor: close ? C.mint : diff < 0 ? C.coral : C.sun }]}>
          <Text style={[styles.slipVerdictTxt, !close && diff < 0 && { color: C.white }]}>
            {close ? `Matches your hours, within ${money(Math.abs(diff))}.`
              : diff < 0 ? `${money(-diff)} less than your hours. Compare the lines below with the payslip: overtime, Shabbat hours, travel and holiday pay are the usual gaps.`
                : `${money(diff)} more than your hours. It may be a bonus, convalescence pay, or hours missing from the app.`}
          </Text>
        </View>
      )}
      {g > 0 && n > 0 && (
        <Text style={[styles.boardBody, { marginTop: 8 }]}>
          Deductions on the payslip: {money(g - n)}. The app expects about {money(expected)} for {est.pension > 0 ? 'tax, national insurance and pension' : 'tax and national insurance'}.
          {Math.abs(g - n - expected) > 150 ? ' A bigger gap is often pension, meals or another deduction listed on the payslip.' : ''}
        </Text>
      )}
      <Pressable onPress={() => { tap(); setOpen(!open); }} style={[styles.goalHead, { marginTop: 10 }]} accessibilityRole="button" accessibilityState={{ expanded: showParts }}>
        <Text style={styles.link}>{showParts ? 'What the app counted' : 'Show what the app counted'}</Text>
      </Pressable>
      {showParts && (
        <View style={styles.breakdown}>
          {PARTS.filter(x => p.parts[x.key] > 0).map(x => (
            <Line key={x.key} left={`${x.label} ${Math.round(x.mult * 100)}%`} mid={fmtDuration(p.parts[x.key])} right={money((p.parts[x.key] / H) * x.mult * p.job.rate)} />
          ))}
          {p.travel > 0 && <Line left="Travel" right={money(p.travel)} />}
          {p.holiday > 0 && <Line left="Holiday pay" right={money(p.holiday)} />}
          {p.vacDays + p.sickDays > 0 && <Line left="Vacation and sick days" mid={`${p.vacDays + p.sickDays} ${p.vacDays + p.sickDays === 1 ? 'day' : 'days'}`} right={money(p.off)} />}
          <Line left="Gross by your hours" right={money(app)} strong />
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
    try { setState(await makeMonthReport(s, y, m)); cheer(); }
    catch { setState('idle'); setMsg("The PDF couldn't be made. Try again."); }
  };
  const share = async () => {
    if (typeof state !== 'object') return;
    const how = await shareFile(state.blob, state.name);
    if (how === 'downloaded') setMsg('PDF downloaded.');
  };
  const ready = typeof state === 'object';
  return (
    <View style={{ marginTop: 18 }}>
      <Pressable onPress={ready ? share : make} disabled={state === 'making'}
        style={[styles.btn, styles.lift, { marginTop: 0 }, ready && { backgroundColor: C.mint }, state === 'making' && { opacity: 0.6 }]} accessibilityRole="button">
        <Text style={[styles.btnTxt, ready && { color: C.ink }]}>
          {ready ? 'Share the PDF' : state === 'making' ? 'Making the PDF...' : `Make a PDF of ${MONTHS[m]}`}
        </Text>
      </Pressable>
      <Text style={[styles.note, { textAlign: 'center' }]}>
        {msg || (ready ? `${state.name} is ready. Save it to Files or send it.` : 'Every day, shift, note and total of the month, with real numbers even when Hide is on.')}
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
    if (span === 0) { setErr('In and out are the same time. Move one of the wheels.'); return; }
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
      <Pressable style={styles.scrim} onPress={close} accessibilityLabel="Close" />
      <View style={styles.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingBottom: 34 }}>
          <Text style={styles.sheetTitle}>{DAYS[date.getDay()]}, {dd} {MONTHS[mm - 1]}</Text>
          {anyRate && det.rows.length > 0 && (
            <Text style={[styles.sheetTotal, mk.on && { fontSize: 22 }]}>{mk.on ? 'Pay for the day' : money(det.pay)} {!mk.on && det.netMs > 0 && <Text style={styles.sheetTotalSub}>for {fmtDuration(det.netMs)}</Text>}</Text>
          )}
          {dayHols.length > 0 && (
            <View style={styles.holRow}>
              {dayHols.map(h => (
                <View key={h.name} style={[styles.holChip, h.paid && { backgroundColor: C.sun }]}>
                  <Text style={styles.holChipTxt}>{h.name}{h.paid ? ', paid holiday' : ''}</Text>
                </View>
              ))}
            </View>
          )}
          {paidHol && s.jobs.filter(j => j.rate > 0 && j.holidayPay && !det.rows.some(r => r.job.id === j.id && r.holiday > 0) && !det.rows.some(r => r.job.id === j.id && r.shifts.length)).map(j => (
            <Text key={j.id} style={styles.note}>{mk.job(j)}: no holiday pay. {holidayCheck(s, j, day).reason}</Text>
          ))}
          {det.rows.length === 0 && <Text style={styles.sub2}>No hours on this day yet. Add a shift below.</Text>}

          {det.rows.map(r => {
            const custom = typeof s.breaks[dayKeyOf(day, r.job.id)] === 'number';
            const open = !!info[r.job.id];
            return (
              <View key={r.job.id} style={styles.jobBlock}>
                <View style={styles.jobBlockHead}>
                  <View style={[styles.chipDot, { backgroundColor: r.job.color }]} />
                  <Text style={styles.jobBlockName}>{mk.job(r.job)}</Text>
                  {r.job.rate > 0 && <Text style={styles.jobBlockPay}>{mk.money(r.pay, 'Pay')}</Text>}
                  <InfoBtn open={open} onPress={() => setInfo({ ...info, [r.job.id]: !open })} label={`Pay details for ${mk.job(r.job)}`} />
                </View>
                {r.shifts.map(x => (
                  <View key={x.id} style={styles.shiftWrap}>
                    <View style={styles.shiftRow}>
                      <Text style={styles.shiftTxt}>
                        {hhmm(x.start)} to {x.end ? hhmm(x.end) : 'now'}
                        {x.end && dayKey(new Date(x.end)) !== day ? ' (+1)' : ''}
                      </Text>
                      <Text style={styles.shiftDur}>{mk.dur(shiftMs(x, now), 'Length')}</Text>
                      <Pressable onPress={() => s.commitShifts(s.shifts.filter(q => q.id !== x.id))} hitSlop={10}
                        accessibilityLabel={`Delete shift ${hhmm(x.start)}`}>
                        <Text style={styles.del}>Delete</Text>
                      </Pressable>
                    </View>
                    <NoteField key={x.id} initial={x.note ?? ''} onChange={v => saveNote(x.id, v)} />
                  </View>
                ))}
                {!!r.off && (
                  <Text style={styles.offLine}>
                    {r.off === 'vacation'
                      ? `🌴 Vacation day${mk.on ? '' : r.offHours ? `: your average day, ${fmtDuration(r.offHours * 3600000)}, at ${money(r.job.rate)} an hour` : ''}`
                      : `🤒 Sick day ${r.sickDay}: ${r.offFrac === 0 ? 'the first day of an illness is unpaid by law' : r.offFrac === 0.5 ? 'half pay by law' : 'full pay'}`}
                  </Text>
                )}
                {!!r.off && !r.offHours && (
                  <Text style={styles.note}>There are no shifts in the 3 months before this day to work out an average day, so it shows ₪0.</Text>
                )}
                {r.shifts.length > 0 && (
                  <View style={styles.breakRow}>
                    <Text style={styles.breakLbl}>Break</Text>
                    <TextInput value={String(r.breakMin)} onChangeText={v => setBreak(r.job, v)} keyboardType="number-pad"
                      style={styles.breakInput} accessibilityLabel={`Break minutes for ${mk.job(r.job)}`} selectTextOnFocus />
                    <Text style={styles.breakLbl}>min</Text>
                    <View style={{ flex: 1 }} />
                    {custom
                      ? <Pressable onPress={() => setBreak(r.job, '')} hitSlop={8}><Text style={styles.link}>Use default ({r.job.breakMin}m)</Text></Pressable>
                      : <Text style={styles.breakHint}>default</Text>}
                  </View>
                )}
                {r.job.tips && <TipsField key={`${day}${r.job.id}`} initial={r.tips} onChange={v => setTips(r.job, v)} name={mk.job(r.job)} />}
                {r.shifts.length > 0 && <Text style={styles.netLine}>{mk.on ? 'Time worked after the break is hidden' : `Worked ${fmtDuration(r.netMs)} after the break`}</Text>}
                {r.travel > 0 && <Text style={styles.netLine}>{mk.on ? 'Travel pay included' : `Travel pay ${money(r.travel)} included`}</Text>}
                {r.holiday > 0 && (
                  <Text style={styles.netLine}>
                    {mk.on ? `Holiday pay for ${r.holidayName}` : `Holiday pay for ${r.holidayName}: your average day, ${fmtDuration((r.holidayHours ?? 0) * 3600000)}, at ${money(r.job.rate)} an hour`}
                  </Text>
                )}
                {open && <PayBreakdown r={r} day={day} mk={mk} />}
              </View>
            );
          })}

          {offJobs.length > 0 && (
            <>
              <Text style={styles.label}>Day off</Text>
              {offJobs.map(j => {
                const cur = s.off[dayKeyOf(day, j.id)];
                return (
                  <View key={j.id} style={styles.offRow}>
                    {s.jobs.length > 1 && <Text style={styles.offJob} numberOfLines={1}>{mk.job(j)}</Text>}
                    {(['vacation', 'sick'] as const).map(kind => {
                      const on = cur === kind;
                      return (
                        <Pressable key={kind} onPress={() => setOff(j, on ? null : kind)} accessibilityRole="radio" accessibilityState={{ selected: on }}
                          accessibilityLabel={`${kind === 'vacation' ? 'Vacation' : 'Sick day'}${s.jobs.length > 1 ? ` at ${mk.job(j)}` : ''}`}
                          style={[styles.offChip, on && { backgroundColor: kind === 'vacation' ? C.mint : C.coral }]}>
                          <Text style={[styles.offChipTxt, on && kind === 'sick' && { color: C.white }]}>{kind === 'vacation' ? '🌴 Vacation' : '🤒 Sick'}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                );
              })}
              <Text style={styles.note}>Paid at your average day in the 3 months before. Sick days: nothing for the first day, half for the 2nd and 3rd, full from the 4th.</Text>
            </>
          )}

          <Text style={styles.label}>Add a shift</Text>
          {s.jobs.length > 1 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
              {s.jobs.map(j => (
                <Pressable key={j.id} onPress={() => pickJob(j.id)}
                  style={[styles.chip, j.id === jobId && { backgroundColor: j.color }]}
                  accessibilityRole="radio" accessibilityState={{ selected: j.id === jobId }}>
                  <View style={[styles.chipDot, { backgroundColor: j.id === jobId ? C.white : j.color }]} />
                  <Text style={styles.chipText}>{mk.job(j)}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <View style={styles.addRow}>
            <TimeWheel label="In" h={times.ih} m={times.im} tint={C.sun}
              onChange={(h, mi) => { setTimes(t => ({ ...t, ih: h, im: mi })); setErr(''); }} />
            <TimeWheel label="Out" h={times.oh} m={times.om} tint={C.lilac}
              onChange={(h, mi) => { setTimes(t => ({ ...t, oh: h, om: mi })); setErr(''); }} />
          </View>
          {span > 0 && (
            <View style={styles.spanRow}>
              <Text style={styles.spanTxt}>{mk.on ? 'Shift' : `${fmtDuration(span * 60000)} shift`}</Text>
              {times.oh * 60 + times.om < times.ih * 60 + times.im && <Text style={styles.nextDay}>ends next day</Text>}
              {preview > 0 && !mk.on && <Text style={styles.spanPay}>+{money(preview)}</Text>}
            </View>
          )}
          {!!err && <Text style={styles.err}>{err}</Text>}
          <Pressable onPress={add} style={[styles.btn, styles.lift]}><Text style={styles.btnTxt}>Add shift</Text></Pressable>
          <Pressable onPress={close} style={{ padding: 14 }}><Text style={styles.close}>Done</Text></Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
}

function NoteField({ initial, onChange }: { initial: string; onChange: (v: string) => void }) {
  const [v, setV] = useState(initial);
  return (
    <TextInput value={v} onChangeText={t => { setV(t); onChange(t); }} placeholder="Add a note" placeholderTextColor={C.soft}
      style={styles.noteInput} accessibilityLabel="Note for this shift" maxLength={140} />
  );
}

function TipsField({ initial, onChange, name }: { initial: number; onChange: (v: string) => void; name: string }) {
  const [v, setV] = useState(initial ? String(initial) : '');
  return (
    <View style={styles.breakRow}>
      <Text style={styles.breakLbl}>Tips</Text>
      <View style={{ flex: 1 }} />
      <Text style={styles.breakLbl}>₪</Text>
      <TextInput value={v} onChangeText={t => { setV(t); onChange(t); }} keyboardType="decimal-pad" placeholder="0"
        placeholderTextColor={C.soft} style={[styles.breakInput, { width: 84 }]} accessibilityLabel={`Tips at ${name}`} />
    </View>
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
      <Switch value={value} onValueChange={v => { tap(); onValue(v); }} trackColor={{ true: C.mint, false: '#CFC8EC' }}
        thumbColor={C.white} accessibilityLabel={label} />
    </View>
  );
}

function SettingsScreen({ s, now }: { s: Store; now: number }) {
  const [time, setTime] = useState(`${pad(s.settings.hour)}:${pad(s.settings.minute)}`);
  const [restore, setRestore] = useState<{ text: string; shifts: number } | null>(null);
  const [msg, setMsg] = useState('');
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
    s.commitJobs([...s.jobs, newJob(uid(), `Job ${s.jobs.length + 1}`, JOB_COLORS[s.jobs.length % JOB_COLORS.length])]);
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
    setMsg(how === 'shared' ? 'Backup saved. Keep the file in Files or send it to yourself.' : 'Backup file downloaded.');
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
    setRestore(null); setMsg(`Restored ${r.shifts} shifts.`); cheer();
  };
  const rest = nextRest(now);
  const lastBackup = s.settings.lastBackup;

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.monthTitle} accessibilityRole="header">Your jobs</Text>
      {s.jobs.map(j => (
        <JobCard key={j.id} job={j} canDelete={s.jobs.length > 1}
          shiftCount={s.shifts.filter(x => x.jobId === j.id).length} onChange={update} onDelete={remove} />
      ))}
      <Pressable onPress={addJob} style={styles.addJob}><Text style={styles.addJobTxt}>+ Add a job</Text></Pressable>

      <Section title="Monthly goal">
        <NumField key={`goal${s.settings.goal}`} label="Goal for the month" value={s.settings.goal} suffix="₪" width={110}
          onValue={n => set({ goal: Math.max(0, Math.round(n)) })} />
        <Text style={styles.toggleHint}>Counts pay and tips before tax. Leave it at 0 to hide the goal.</Text>
      </Section>

      <Section title="After-tax estimate">
        <NumField label="Credit points" value={s.settings.points} decimal onValue={n => set({ points: n })} />
        <Toggle label="Discharged soldier: 2 more points" value={s.settings.soldier} onValue={v => set({ soldier: v })}
          hint={`${monthName(s.settings.soldierFrom)} to ${monthName(s.settings.soldierTo)}: the 36 months after a full mandatory service. They stop counting after ${monthName(s.settings.soldierTo)}.`} />
        <NumField label="Pension from your pay" value={s.settings.pension} suffix="%" decimal onValue={n => set({ pension: Math.min(10, Math.max(0, n)) })} />
        <Text style={styles.toggleHint}>Pension usually starts after 6 months at a job. When it shows on your payslip, set it to 6%.</Text>
      </Section>

      <Section title="Shabbat and holidays">
        <Text style={styles.toggleHint}>
          {PLACE}: candle lighting 18 minutes before sunset, Havdalah at nightfall. The phone works the times out with Hebcal,
          the same calculation hebcal.com uses, so they work offline and never need refreshing.
        </Text>
        {rest && (
          <Text style={styles.restNext}>
            {rest.start <= now ? `${rest.title} now, until ${dayLabel(rest.end)}` : `Next: ${rest.title}, ${dayLabel(rest.start)} to ${dayLabel(rest.end)}`}
          </Text>
        )}
      </Section>

      {canBackup && (
        <Section title="Backup">
          <Text style={styles.toggleHint}>
            Your hours are saved only on this phone. {lastBackup ? `Last backup: ${new Date(lastBackup).toLocaleDateString('en-GB')}.` : 'No backup yet.'}
          </Text>
          <View style={styles.btnRow}>
            <Pressable onPress={doBackup} style={[styles.smallBtn, { backgroundColor: C.ink, flex: 1 }]}>
              <Text style={[styles.smallBtnTxt, { color: C.sun }]}>Save backup</Text>
            </Pressable>
            <Pressable onPress={pick} style={[styles.smallBtn, { flex: 1 }]}><Text style={styles.smallBtnTxt}>Restore</Text></Pressable>
          </View>
          {restore && (
            <View style={[styles.alert, { backgroundColor: C.lilac }]}>
              <Text style={styles.alertTxt}>This replaces everything in the app with the backup ({restore.shifts} shifts).</Text>
              <View style={styles.btnRow}>
                <Pressable onPress={doRestore} style={[styles.smallBtn, { backgroundColor: C.coral }]}>
                  <Text style={[styles.smallBtnTxt, { color: C.white }]}>Replace my data</Text>
                </Pressable>
                <Pressable onPress={() => setRestore(null)} style={styles.smallBtn}><Text style={styles.smallBtnTxt}>Cancel</Text></Pressable>
              </View>
            </View>
          )}
          {!!msg && <Text style={styles.okMsg}>{msg}</Text>}
        </Section>
      )}

      {!NATIVE && <NotifySection s={s} now={now} />}

      <Text style={styles.label}>Your name</Text>
      <TextInput value={s.settings.name} onChangeText={v => set({ name: v })} style={styles.field} accessibilityLabel="Your name" />

      {NATIVE && (
        <>
          <View style={styles.switchRow}>
            <Text style={styles.switchTxt}>Morning message (Sun to Thu)</Text>
            <Switch value={s.settings.remind} trackColor={{ true: C.mint }}
              onValueChange={v => { const next = { ...s.settings, remind: v }; s.commitSettings(next); scheduleMorning(next).catch(() => {}); }} />
          </View>
          <Text style={styles.label}>Message time (24-hour)</Text>
          <TextInput value={time} onChangeText={saveTime} style={styles.field} keyboardType="numbers-and-punctuation" />
        </>
      )}
    </ScrollView>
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
      setMsg({ ok: true, text: 'Notifications are on. A test message is on its way.' }); cheer();
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
    setBusy(false);
  };
  const test = async () => {
    if (!token) return;
    setBusy(true); setMsg(null);
    try {
      const r = await sendTest(token);
      setMsg(r.ok ? { ok: true, text: 'Test sent. It should arrive in a few seconds.' } : { ok: false, text: 'Apple turned the test down. Turn notifications off and on again.' });
    } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
    setBusy(false);
  };
  const turnOff = async () => {
    if (!token) return;
    setBusy(true); await disablePush(token);
    s.commitSettings({ ...s.settings, pushToken: null });
    setMsg({ ok: true, text: 'Notifications are off.' }); setBusy(false);
  };

  let body: React.ReactNode;
  if (!PUSH_URL) {
    body = <Text style={styles.toggleHint}>Almost ready: the notification server isn't connected yet.</Text>;
  } else if (!pushSupported() || !fromHomeScreen()) {
    body = <Text style={styles.toggleHint}>Open Clock In from its Home Screen icon to turn on notifications.</Text>;
  } else if (token) {
    body = (
      <>
        <Text style={styles.toggleHint}>
          On. Your iPhone gets a notification at every thousand this month, when you reach your goal, and if you're still clocked in after 12 hours, even when the app is closed.
        </Text>
        {next && <Text style={styles.restNext}>Next: {next.id === 'goal' ? 'your goal' : next.id === 'forgot' ? 'the 12-hour check' : s.settings.privacy ? 'a new milestone' : `₪${next.id.slice(1)},000`}, {dayLabel(next.at)}</Text>}
        <View style={styles.btnRow}>
          <Pressable onPress={test} disabled={busy} style={[styles.smallBtn, { backgroundColor: C.ink, flex: 1 }]}>
            <Text style={[styles.smallBtnTxt, { color: C.sun }]}>Send a test</Text>
          </Pressable>
          <Pressable onPress={turnOff} disabled={busy} style={[styles.smallBtn, { flex: 1 }]}><Text style={styles.smallBtnTxt}>Turn off</Text></Pressable>
        </View>
      </>
    );
  } else {
    body = (
      <>
        <Text style={styles.toggleHint}>
          {perm === 'denied'
            ? 'Notifications are blocked. Turn them on in iPhone Settings, Notifications, Clock In, then tap below.'
            : 'Get a notification at every thousand this month, when you reach your goal, and if you forget to clock out, even when the app is closed.'}
        </Text>
        <Pressable onPress={turnOn} disabled={busy} style={[styles.btn, styles.lift, busy && { opacity: 0.6 }]}>
          <Text style={styles.btnTxt}>{busy ? 'Turning on...' : 'Turn on notifications'}</Text>
        </Pressable>
      </>
    );
  }
  return (
    <Section title="Notifications">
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
        <Text style={styles.toggleTxt}>Started on</Text>
        <TextInput value={v} onChangeText={save} placeholder="DD/MM/YYYY" placeholderTextColor={C.soft}
          keyboardType="numbers-and-punctuation" style={[styles.fieldSm, { width: 150, textAlign: 'center' }]} accessibilityLabel={`Start date at ${job.name}`} />
      </View>
      <Text style={[styles.toggleHint, bad && { color: C.coral }]}>
        {bad ? 'Write the date like 15/07/2026.' : 'Counts the 3 months before holiday pay starts.'}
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
      <Text style={[styles.fieldLbl, { marginTop: 10 }]}>From your latest payslip</Text>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleTxt}>Payslip month</Text>
        <TextInput value={v} onChangeText={save} placeholder="MM/YYYY" placeholderTextColor={C.soft}
          keyboardType="numbers-and-punctuation" style={[styles.fieldSm, { width: 130, textAlign: 'center' }]} accessibilityLabel="Payslip month" />
      </View>
      {!!job.balanceFrom && (
        <>
          <NumField label="Vacation days left" value={job.vacLeft} suffix="days" decimal onValue={n => onChange({ ...job, vacLeft: n })} />
          <NumField label="Sick days left" value={job.sickLeft} suffix="days" decimal onValue={n => onChange({ ...job, sickLeft: Math.max(0, n) })} />
        </>
      )}
      <Text style={[styles.toggleHint, bad && { color: C.coral }]}>
        {bad ? 'Write the month like 11/2026.'
          : job.balanceFrom ? 'The app adds what your hours earn after this payslip and takes off the days you mark.'
            : 'Copy the vacation and sick balance from a payslip. Until then, the app estimates them from your start date.'}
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
  const rules = [job.overtime && 'overtime', job.shabbat && 'Shabbat 150%', job.travel > 0 && `travel ₪${job.travel}`, job.holidayPay && 'holiday pay', job.tips && 'tips', !job.payslip && 'no payslip']
    .filter(Boolean).join(', ');
  return (
    <View style={[styles.jobCard, styles.lift]}>
      <View style={styles.jobCardHead}>
        <Pressable onPress={cycleColor} accessibilityLabel="Change job color" hitSlop={8}
          style={[styles.colorBtn, { backgroundColor: job.color }]} />
        <TextInput value={job.name} onChangeText={v => onChange({ ...job, name: v })} style={styles.jobName}
          placeholder="Job name" placeholderTextColor={C.soft} accessibilityLabel="Job name" />
      </View>
      <NumField label="Hourly rate" value={job.rate} suffix="₪" decimal onValue={n => onChange({ ...job, rate: Math.max(0, n) })} />
      <NumField label="Daily break" value={job.breakMin} suffix="min" onValue={n => onChange({ ...job, breakMin: Math.min(600, Math.max(0, Math.round(n))) })} />

      <Pressable onPress={() => { tap(); setMore(!more); }} style={styles.moreRow} accessibilityRole="button" accessibilityState={{ expanded: more }}>
        <Text style={styles.moreTxt}>{more ? 'Hide pay rules' : 'Pay rules'}</Text>
        {!more && <Text style={styles.moreSub} numberOfLines={1}>{rules || 'none'}</Text>}
      </Pressable>
      {more && (
        <>
          <Toggle label="Overtime by law" value={job.overtime} onValue={v => onChange({ ...job, overtime: v })}
            hint="125% for the first 2 hours past a regular day, 150% after that." />
          {job.overtime && (
            <>
              <NumField label="Regular day" value={job.dayHours} suffix="h" decimal
                onValue={n => onChange({ ...job, dayHours: n > 0 ? Math.min(12, n) : 8.6 })} />
              <Text style={styles.fieldLbl}>Short day (one hour less)</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
                {[null, 0, 1, 2, 3, 4, 5].map(d => {
                  const on = job.shortDay === d;
                  return (
                    <Pressable key={String(d)} onPress={() => { tap(); onChange({ ...job, shortDay: d }); }}
                      style={[styles.dayChip, on && { backgroundColor: C.ink }]} accessibilityRole="radio" accessibilityState={{ selected: on }}>
                      <Text style={[styles.dayChipTxt, on && { color: C.sun }]}>{d === null ? 'None' : WEEKDAYS[d]}</Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.toggleHint}>In a 5-day week a regular day is 8.6 hours, and one day a week is 7.6.</Text>
            </>
          )}
          <Toggle label="Shabbat and holidays at 150%" value={job.shabbat} onValue={v => onChange({ ...job, shabbat: v })}
            hint={`From candle lighting to Havdalah in ${PLACE}. Overtime then is 175%, then 200%.`} />
          <NumField label="Travel per workday" value={job.travel} suffix="₪" decimal onValue={n => onChange({ ...job, travel: Math.max(0, Math.min(200, n)) })} />
          <Text style={styles.toggleHint}>Up to ₪22.60 a day in 2026, by public transport fare. It's taxed like pay.</Text>
          <Toggle label="Holiday pay" value={job.holidayPay} onValue={v => onChange({ ...job, holidayPay: v })}
            hint="For the 9 holidays, when one falls on a usual workday, after 3 months at the job. Paid at your average day." />
          <Text style={styles.fieldLbl}>Usual workdays</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 }}>
            {[0, 1, 2, 3, 4, 5, 6].map(d => {
              const on = job.workDays.includes(d);
              return (
                <Pressable key={d} onPress={() => { tap(); onChange({ ...job, workDays: on ? job.workDays.filter(x => x !== d) : [...job.workDays, d].sort() }); }}
                  style={[styles.dayChip, on && { backgroundColor: C.ink }]} accessibilityRole="checkbox" accessibilityState={{ checked: on }}>
                  <Text style={[styles.dayChipTxt, on && { color: C.sun }]}>{WEEKDAYS[d]}</Text>
                </Pressable>
              );
            })}
          </View>
          <StartField job={job} onChange={onChange} />
          {job.payslip && (
            <>
              <NumField label="Vacation days a year" value={job.vacationYear} suffix="days" decimal
                onValue={n => onChange({ ...job, vacationYear: n > 0 ? Math.min(40, n) : 12 })} />
              <Text style={styles.toggleHint}>12 by law in the first 5 years of a 5-day week. Use your contract's number if it gives more.</Text>
              <BalanceFields job={job} onChange={onChange} />
            </>
          )}
          <Toggle label="Tips" value={job.tips} onValue={v => onChange({ ...job, tips: v })} hint="Asks for tips when you clock out." />
          <Toggle label="On a payslip" value={job.payslip} onValue={v => onChange({ ...job, payslip: v })}
            hint="Turn off for cash pay. Then no tax comes off it in the after-tax estimate." />
        </>
      )}
      {canDelete && (
        <Pressable onPress={() => (confirm ? onDelete(job) : setConfirm(true))} hitSlop={8} style={{ marginTop: 12 }}>
          <Text style={styles.del}>
            {confirm ? `Tap again to delete this job${shiftCount ? ` and its ${shiftCount} shifts` : ''}` : 'Delete job'}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

export default function App() {
  const [loaded] = useFonts({ Rubik_400Regular, Rubik_500Medium, Rubik_700Bold, Rubik_900Black, FrankRuhlLibre_500Medium });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: C.sun }} />;
  return <SafeAreaProvider><Root /></SafeAreaProvider>;
}

const lift = {
  borderWidth: 3, borderColor: C.ink,
  shadowColor: C.ink, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0,
};

const styles = StyleSheet.create({
  lift,
  hello: { fontFamily: F.black, fontSize: 34, color: C.ink, lineHeight: 38, marginTop: 6 },
  helloRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  subBold: { fontFamily: F.black },
  hideBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999,
    borderWidth: 2.5, borderColor: C.ink, backgroundColor: C.white,
  },
  hideTxt: { fontFamily: F.black, fontSize: 14, color: C.ink },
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
    backgroundColor: 'rgba(255,255,255,0.55)', borderLeftWidth: 0, borderRightWidth: 6, borderColor: C.ink,
  },
  quoteText: { fontFamily: 'FrankRuhlLibre_500Medium', fontSize: 20, color: C.ink, textAlign: 'right', writingDirection: 'rtl', lineHeight: 30 },
  quoteSrc: { fontFamily: F.regular, fontSize: 13, color: C.soft, textAlign: 'right', writingDirection: 'rtl' },
  alert: { marginTop: 12, backgroundColor: C.white, borderRadius: 22, padding: 14 },
  alertTitle: { fontFamily: F.black, fontSize: 18, color: C.ink },
  alertTxt: { fontFamily: F.medium, fontSize: 14, color: C.ink, marginTop: 4, lineHeight: 20 },
  btnRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  smallBtn: {
    paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, borderWidth: 2, borderColor: C.ink,
    backgroundColor: C.white, alignItems: 'center',
  },
  smallBtnTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  shekel: { fontFamily: F.black, fontSize: 22, color: C.ink },
  tipsInput: {
    minWidth: 0, backgroundColor: C.lilac, borderRadius: 14, paddingVertical: 9, paddingHorizontal: 12,
    fontFamily: F.black, fontSize: 20, color: C.ink,
  },
  nudge: { marginTop: 12, backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 18, padding: 12, borderWidth: 2, borderColor: C.ink, borderStyle: 'dashed' },
  nudgeTxt: { fontFamily: F.bold, fontSize: 14, color: C.ink, lineHeight: 20 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 14,
    borderRadius: 999, borderWidth: 3, borderColor: C.ink, backgroundColor: C.white,
  },
  chipDot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: C.ink },
  chipText: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  pill: { flex: 1, borderRadius: 26, paddingVertical: 14, paddingHorizontal: 16 },
  pillNum: { fontFamily: F.black, fontSize: 26, color: C.ink },
  pillMoney: { fontFamily: F.black, fontSize: 20, color: '#0E9C77', marginTop: 1 },
  pillSmall: { fontFamily: F.bold, fontSize: 15, color: C.ink, marginTop: 2 },
  pillLbl: { fontFamily: F.medium, fontSize: 13, color: C.ink, marginTop: 2 },
  bar: {
    height: 12, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.6)', borderWidth: 2, borderColor: C.ink,
    overflow: 'hidden', marginTop: 6,
  },
  barFill: { height: '100%', borderRadius: 4 },
  tabBar: { paddingHorizontal: 14, paddingTop: 10, backgroundColor: C.ink },
  tabTrack: { flexDirection: 'row' },
  tabBlob: { position: 'absolute', top: 0, bottom: 0, left: 0, borderRadius: 22, backgroundColor: C.sun },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabText: { fontFamily: F.bold, fontSize: 16, color: C.lilac },
  monthHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 6 },
  monthTitle: { fontFamily: F.black, fontSize: 30, color: C.ink, marginTop: 4 },
  arrow: { fontFamily: F.black, fontSize: 40, color: C.ink, paddingHorizontal: 10 },
  totalCard: { backgroundColor: C.ink, borderRadius: 28, padding: 20, marginTop: 8, marginBottom: 18 },
  totalBig: { fontFamily: F.black, fontSize: 46, color: C.sun },
  totalMasked: { fontSize: 32, marginTop: 6 },
  hideOnCard: { borderColor: C.sun, marginTop: 8 },
  totalHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  boardLine: { flexDirection: 'row', gap: 8, marginTop: 4, alignItems: 'flex-start' },
  boardTick: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.ink, marginTop: 7 },
  boardFoot: { fontFamily: F.regular, fontSize: 12.5, color: C.soft, lineHeight: 17, marginTop: 6 },
  totalSmall: { fontFamily: F.medium, fontSize: 14, color: C.lilac, marginTop: 2 },
  cardRule: { height: 2, backgroundColor: 'rgba(237,231,255,0.2)', marginVertical: 14, borderRadius: 1 },
  goalHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  goalTxt: { fontFamily: F.bold, fontSize: 15, color: C.white, flex: 1 },
  goalEdit: { fontFamily: F.black, fontSize: 14, color: C.sun, textDecorationLine: 'underline' },
  goalSub: { fontFamily: F.medium, fontSize: 13, color: C.lilac, marginTop: 6 },
  netTxt: { fontFamily: F.black, fontSize: 18, color: C.mint, flex: 1 },
  infoBtn: {
    width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: C.ink, backgroundColor: C.sun,
    alignItems: 'center', justifyContent: 'center',
  },
  infoTxt: { fontFamily: F.black, fontSize: 15, color: C.ink, marginTop: -1 },
  breakdown: { marginTop: 10, backgroundColor: C.lilac, borderRadius: 16, padding: 12, gap: 4 },
  line: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  lineL: { fontFamily: F.bold, fontSize: 14, color: C.ink, flexShrink: 1 },
  lineM: { fontFamily: F.medium, fontSize: 13, color: C.soft, flex: 1, fontVariant: ['tabular-nums'] },
  lineR: { fontFamily: F.black, fontSize: 14, color: C.ink, marginLeft: 'auto', fontVariant: ['tabular-nums'] },
  lineStrong: { fontSize: 16 },
  note: { fontFamily: F.regular, fontSize: 12.5, color: C.soft, lineHeight: 18, marginTop: 4 },
  jobLine: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  jobLineName: { flex: 1, fontFamily: F.bold, fontSize: 15, color: C.white },
  jobLineVal: { fontFamily: F.bold, fontSize: 15, color: C.lilac },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  wk: { width: `${100 / 7}%`, textAlign: 'center', fontFamily: F.bold, color: C.soft, marginBottom: 6 },
  cell: { width: `${100 / 7}%`, aspectRatio: 0.9, padding: 3 },
  dayBox: { flex: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'transparent' },
  dayLift: { borderColor: C.ink, shadowColor: C.ink, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 1, shadowRadius: 0 },
  today: { borderWidth: 3, borderColor: C.ink },
  dayNum: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  dayAmt: { fontFamily: F.bold, fontSize: 10, color: C.ink, marginTop: 1 },
  dayDots: { flexDirection: 'row', gap: 2, marginTop: 2 },
  miniDot: { width: 7, height: 7, borderRadius: 4, borderWidth: 1, borderColor: C.ink },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  legendWrap: { gap: 8, marginTop: 12 },
  legendBox: { width: 14, height: 14, borderRadius: 4, borderWidth: 1.5, borderColor: C.ink },
  holidayBox: { borderWidth: 2, borderColor: C.ink, borderStyle: 'dashed' },
  board: { backgroundColor: C.white, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 18 },
  boardTitle: { fontFamily: F.black, fontSize: 18, color: C.ink, marginBottom: 4 },
  boardRow: { flexDirection: 'row', gap: 12, paddingVertical: 10, alignItems: 'flex-start' },
  boardRule: { borderTopWidth: 2, borderColor: C.lilac },
  boardChip: { width: 76, paddingVertical: 5, borderRadius: 10, borderWidth: 2, borderColor: C.ink, alignItems: 'center' },
  boardChipTxt: { fontFamily: F.black, fontSize: 12, color: C.ink },
  boardItemTitle: { fontFamily: F.black, fontSize: 15, color: C.ink },
  boardBody: { fontFamily: F.regular, fontSize: 13.5, color: C.ink, lineHeight: 19, marginTop: 2 },
  holRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8, marginBottom: 4 },
  holChip: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, borderWidth: 2, borderColor: C.ink, backgroundColor: C.white },
  holChipTxt: { fontFamily: F.bold, fontSize: 13, color: C.ink },
  legendTxt: { fontFamily: F.medium, fontSize: 13, color: C.soft },
  scrim: { flex: 1, backgroundColor: 'rgba(43,27,110,0.5)' },
  sheet: { backgroundColor: C.lilac, borderTopLeftRadius: 34, borderTopRightRadius: 34, maxHeight: '88%', borderTopWidth: 3, borderColor: C.ink },
  sheetTitle: { fontFamily: F.black, fontSize: 26, color: C.ink },
  sheetTotal: { fontFamily: F.black, fontSize: 32, color: '#0E9C77', marginTop: 4, marginBottom: 6 },
  sheetTotalSub: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  jobBlock: { backgroundColor: C.white, borderRadius: 22, padding: 14, marginTop: 12, borderWidth: 3, borderColor: C.ink },
  jobBlockHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  jobBlockName: { flex: 1, fontFamily: F.black, fontSize: 18, color: C.ink },
  jobBlockPay: { fontFamily: F.black, fontSize: 18, color: '#0E9C77' },
  shiftWrap: { paddingVertical: 6, borderBottomWidth: 1, borderColor: C.lilac },
  shiftRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 2 },
  noteInput: {
    marginTop: 4, backgroundColor: '#F7F4FF', borderRadius: 10, paddingVertical: 6, paddingHorizontal: 10,
    fontFamily: F.regular, fontSize: 14, color: C.ink,
  },
  offLine: { fontFamily: F.bold, fontSize: 14, color: C.ink, marginTop: 4, lineHeight: 20 },
  offRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  offJob: { fontFamily: F.bold, fontSize: 15, color: C.ink, flex: 1 },
  offChip: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 999, borderWidth: 3, borderColor: C.ink, backgroundColor: C.white },
  offChipTxt: { fontFamily: F.black, fontSize: 15, color: C.ink },
  dayEmoji: { fontSize: 15, marginTop: 1 },
  legendEmoji: { fontSize: 13 },
  boardArrow: { fontFamily: F.black, fontSize: 28, color: C.ink, alignSelf: 'center' },
  slipRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  slipLbl: { flex: 1, fontFamily: F.bold, fontSize: 15, color: C.ink },
  slipVerdict: { marginTop: 12, borderRadius: 14, borderWidth: 2, borderColor: C.ink, padding: 10 },
  slipVerdictTxt: { fontFamily: F.bold, fontSize: 14, color: C.ink, lineHeight: 20 },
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
  spanPay: { fontFamily: F.black, fontSize: 17, color: '#0E9C77' },
  nextDay: {
    fontFamily: F.bold, fontSize: 13, color: C.ink, backgroundColor: C.sun, borderRadius: 999,
    paddingVertical: 3, paddingHorizontal: 10, overflow: 'hidden',
  },
  err: { fontFamily: F.bold, color: C.coral, marginTop: 8 },
  okMsg: { fontFamily: F.bold, color: '#0E9C77', marginTop: 10, fontSize: 14 },
  btn: { backgroundColor: C.ink, borderRadius: 22, paddingVertical: 16, alignItems: 'center', marginTop: 14 },
  btnTxt: { fontFamily: F.black, fontSize: 18, color: C.sun },
  close: { fontFamily: F.bold, textAlign: 'center', color: C.ink, fontSize: 16 },
  label: { fontFamily: F.black, fontSize: 18, color: C.ink, marginTop: 22, marginBottom: 8 },
  sectionTitle: { fontFamily: F.black, fontSize: 20, color: C.ink, marginBottom: 6 },
  jobCard: { backgroundColor: C.white, borderRadius: 26, padding: 16, marginTop: 14 },
  jobCardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  colorBtn: { width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: C.ink },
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
  dayChip: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, borderWidth: 2, borderColor: C.ink, backgroundColor: C.white },
  dayChipTxt: { fontFamily: F.bold, fontSize: 13, color: C.ink },
  restNext: { fontFamily: F.black, fontSize: 15, color: C.ink, marginTop: 10 },
  addJob: {
    marginTop: 16, borderRadius: 22, paddingVertical: 16, alignItems: 'center',
    borderWidth: 3, borderColor: C.ink, borderStyle: 'dashed',
  },
  addJobTxt: { fontFamily: F.black, fontSize: 17, color: C.ink },
  field: { backgroundColor: C.white, borderRadius: 18, padding: 14, fontFamily: F.black, fontSize: 22, color: C.ink, borderWidth: 3, borderColor: C.ink },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 },
  switchTxt: { fontFamily: F.bold, fontSize: 16, color: C.ink, flex: 1 },
});
