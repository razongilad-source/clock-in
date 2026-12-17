import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo, Animated, Easing, Modal, Platform, Pressable, ScrollView, StyleSheet, Switch,
  Text, TextInput, useWindowDimensions, View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import {
  useFonts, Rubik_400Regular, Rubik_500Medium, Rubik_700Bold, Rubik_900Black,
} from '@expo-google-fonts/rubik';
import { C, F } from './src/theme';
import {
  Data, DayBreaks, Job, JOB_COLORS, Settings, Shift, loadAll, saveBreaks, saveJobs, saveSettings, saveShifts,
} from './src/store';
import {
  breakKey, dayDetail, dayKey, fmtClock, fmtDuration, hhmm, money, monthSummary, pad, shiftDay, shiftMs,
} from './src/time';
import { scheduleMorning } from './src/notify';
import { quoteOfDay } from './src/quotes';
import { TimeWheel } from './src/Wheel';
import { FrankRuhlLibre_500Medium } from '@expo-google-fonts/frank-ruhl-libre';

type Tab = 'clock' | 'month' | 'jobs';
const TABS: [Tab, string][] = [['clock', 'Clock'], ['month', 'Month'], ['jobs', 'Jobs']];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const NATIVE = Platform.OS !== 'web';
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const tap = () => { if (NATIVE) Haptics.selectionAsync().catch(() => {}); };
const thump = () => { if (NATIVE) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {}); };
const cheer = () => { if (NATIVE) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); };

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub?.remove?.();
  }, []);
  return reduced;
}

type Store = Data & {
  commitShifts: (s: Shift[]) => void;
  commitJobs: (j: Job[]) => void;
  commitSettings: (s: Settings) => void;
  commitBreaks: (b: DayBreaks) => void;
};

function Root() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>('clock');
  const [data, setData] = useState<Data | null>(null);
  const [now, setNow] = useState(Date.now());
  const [tabW, setTabW] = useState(0);
  const slide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadAll().then(d => { setData(d); scheduleMorning(d.settings).catch(() => {}); });
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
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
  }, [data]);

  if (!store) return <View style={{ flex: 1, backgroundColor: C.sun }} />;

  return (
    <View style={{ flex: 1, backgroundColor: tab === 'clock' ? C.sun : C.lilac }}>
      <StatusBar style="dark" />
      <View style={{ flex: 1, paddingTop: insets.top + 6 }}>
        {tab === 'clock' && <ClockScreen s={store} now={now} />}
        {tab === 'month' && <MonthScreen s={store} now={now} />}
        {tab === 'jobs' && <JobsScreen s={store} />}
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
    </View>
  );
}

/* ---------------- Clock ---------------- */

function greeting(name: string) {
  const h = new Date().getHours();
  const p = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  return `${p}, ${name || 'there'}`;
}

function ClockScreen({ s, now }: { s: Store; now: number }) {
  const { width } = useWindowDimensions();
  const open = s.shifts.find(x => !x.end);
  const active = s.jobs.find(j => j.id === (open?.jobId ?? s.settings.activeJobId)) ?? s.jobs[0];
  const today = dayKey(new Date(now));
  const day = dayDetail(s.shifts, s.jobs, s.breaks, today, now);
  const d = new Date(now);
  const month = monthSummary(s.shifts, s.jobs, s.breaks, d.getFullYear(), d.getMonth(), now);
  const anyRate = s.jobs.some(j => j.rate > 0);
  const breakToday = day.rows.reduce((a, r) => a + r.breakMin, 0);
  const quote = quoteOfDay(d);
  const [areaH, setAreaH] = useState(0);
  const dial = Math.max(170, Math.min(340, width - 40, areaH - 6));
  const [toast, setToast] = useState<string | null>(null);

  const press = () => {
    thump();
    if (open) {
      const end = new Date();
      const next = s.shifts.map(x => (x.id === open.id ? { ...x, end: end.toISOString() } : x));
      s.commitShifts(next);
      const after = dayDetail(next, s.jobs, s.breaks, today, end.getTime());
      const len = fmtDuration(shiftMs({ ...open, end: end.toISOString() }));
      setToast(anyRate ? `Saved ${len}. Today so far ${money(after.pay)}` : `Saved ${len}`);
    } else {
      s.commitShifts([...s.shifts, { id: uid(), start: new Date().toISOString(), jobId: active.id }]);
    }
    cheer();
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 22 }}>
      <Text style={styles.hello} accessibilityRole="header">{greeting(s.settings.name)}</Text>
      <Text style={styles.sub}>
        {open ? `In at ${active.name} since ${hhmm(open.start)}. Tap when you swipe out.` : 'Tap when you swipe your card in.'}
      </Text>

      <View style={styles.quote}>
        <Text style={styles.quoteText}>{quote.text}</Text>
        <Text style={styles.quoteSrc}>{quote.source}</Text>
      </View>

      {s.jobs.length > 1 && (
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
                <Text style={styles.chipText}>{j.name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      )}

      <View style={styles.center} onLayout={e => setAreaH(e.nativeEvent.layout.height)}>
        {areaH > 0 && <Dial size={dial} active={!!open} hours={open ? shiftMs(open, now) / 3600000 : 0} onPress={press}
          label={open ? 'Clock out' : 'Clock in'}
          time={open ? fmtClock(shiftMs(open, now)) : hhmm(new Date(now).toISOString())} />}
      </View>

      <View style={styles.row}>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.white }]}>
          <Text style={styles.pillNum}>{fmtDuration(day.netMs)}</Text>
          {anyRate && <Text style={styles.pillMoney}>{money(day.pay)}</Text>}
          <Text style={styles.pillLbl}>{breakToday > 0 ? `today, after ${breakToday}m break` : 'today'}</Text>
        </View>
        <View style={[styles.pill, styles.lift, { backgroundColor: C.mint }]}>
          <Text style={styles.pillNum}>{anyRate ? money(month.pay) : fmtDuration(month.netMs)}</Text>
          {anyRate && <Text style={styles.pillSmall}>{fmtDuration(month.netMs)}</Text>}
          <Text style={styles.pillLbl}>{MONTHS[d.getMonth()]} so far</Text>
        </View>
      </View>
      {toast && <Toast text={toast} onDone={() => setToast(null)} />}
    </View>
  );
}

// The 3D button sits in a clock dial. Each tick is 15 minutes; lit ticks show the running shift (up to 12h).
function Dial({ size, active, hours, onPress, label, time }: {
  size: number; active: boolean; hours: number; onPress: () => void; label: string; time: string;
}) {
  const reduced = useReducedMotion();
  const press = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const B = size * 0.72;
  const depth = Math.round(B * 0.06);
  const R = size / 2 - 8;
  const lit = active ? Math.min(48, Math.floor(hours * 4) + 1) : 0;
  const face = active ? C.coral : C.ink;
  const side = active ? '#B93434' : '#150B3F';

  useEffect(() => {
    if (!active || reduced) { pulse.setValue(0); return; }
    const loop = Animated.loop(Animated.timing(pulse, {
      toValue: 1, duration: 2000, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE,
    }));
    loop.start();
    return () => loop.stop();
  }, [active, reduced, pulse]);

  const to = (v: number) => Animated.spring(press, {
    toValue: v, useNativeDriver: NATIVE, speed: 40, bounciness: v ? 0 : 12,
  }).start();

  const ticks = useMemo(() => Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 4 === 0;
    const h = major ? 16 : 9;
    const w = major ? 5 : 3;
    return {
      i, w, h,
      left: size / 2 + R * Math.sin(a) - w / 2,
      top: size / 2 - R * Math.cos(a) - h / 2,
      rot: `${(i / 48) * 360}deg`,
    };
  }), [size, R]);

  const top = (size - B) / 2 - depth / 2;
  return (
    <View style={{ width: size, height: size }}>
      {ticks.map(t => (
        <View key={t.i} style={{
          position: 'absolute', left: t.left, top: t.top, width: t.w, height: t.h, borderRadius: t.w,
          backgroundColor: t.i < lit ? C.ink : 'rgba(43,27,110,0.18)', transform: [{ rotate: t.rot }],
        }} />
      ))}
      {active && !reduced && (
        <Animated.View pointerEvents="none" style={{
          position: 'absolute', left: (size - B) / 2, top, width: B, height: B, borderRadius: B / 2,
          borderWidth: 6, borderColor: C.coral,
          opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
          transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.22] }) }],
        }} />
      )}
      <View style={{
        position: 'absolute', left: (size - B) / 2, top: top + depth, width: B, height: B,
        borderRadius: B / 2, backgroundColor: side, borderWidth: 5, borderColor: C.ink,
      }} />
      <Pressable onPress={onPress} onPressIn={() => to(1)} onPressOut={() => to(0)}
        accessibilityRole="button" accessibilityLabel={label}
        style={{ position: 'absolute', left: (size - B) / 2, top, width: B, height: B + depth }}>
        <Animated.View style={{
          width: B, height: B, borderRadius: B / 2, backgroundColor: face, borderWidth: 5, borderColor: C.ink,
          alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
          transform: [{ translateY: press.interpolate({ inputRange: [0, 1], outputRange: [0, depth - 2] }) }],
        }}>
          <View pointerEvents="none" style={{
            position: 'absolute', top: B * 0.06, width: B * 0.64, height: B * 0.28, borderRadius: B,
            backgroundColor: 'rgba(255,255,255,0.14)',
          }} />
          <View pointerEvents="none" style={{
            position: 'absolute', top: 8, left: 8, right: 8, bottom: 8, borderRadius: B,
            borderWidth: 2, borderColor: 'rgba(255,255,255,0.12)',
          }} />
          <Text style={[styles.bigTop, { fontSize: B * 0.16 }]}>{label}</Text>
          <Text style={[styles.bigTime, { fontSize: B * 0.1 }]}>{time}</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  const y = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.spring(y, { toValue: 1, useNativeDriver: NATIVE, bounciness: 10 }),
      Animated.delay(2600),
      Animated.timing(y, { toValue: 0, duration: 220, useNativeDriver: NATIVE }),
    ]).start(onDone);
  }, [y, onDone]);
  return (
    <Animated.View accessibilityLiveRegion="polite" style={[styles.toast, styles.lift, {
      opacity: y, transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: [-30, 0] }) }],
    }]}>
      <Text style={styles.toastText}>{text}</Text>
    </Animated.View>
  );
}

/* ---------------- Month ---------------- */

function MonthScreen({ s, now }: { s: Store; now: number }) {
  const t = new Date(now);
  const [y, setY] = useState(t.getFullYear());
  const [m, setM] = useState(t.getMonth());
  const [sel, setSel] = useState<string | null>(null);
  const sum = monthSummary(s.shifts, s.jobs, s.breaks, y, m, now);
  const anyRate = s.jobs.some(j => j.rate > 0);
  const first = new Date(y, m, 1).getDay();
  const count = new Date(y, m + 1, 0).getDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const go = (dir: number) => { tap(); const d = new Date(y, m + dir, 1); setY(d.getFullYear()); setM(d.getMonth()); };

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 28 }}>
      <View style={styles.monthHead}>
        <Pressable onPress={() => go(-1)} hitSlop={12} accessibilityLabel="Previous month"><Text style={styles.arrow}>‹</Text></Pressable>
        <Text style={styles.monthTitle} accessibilityRole="header">{MONTHS[m]} {y}</Text>
        <Pressable onPress={() => go(1)} hitSlop={12} accessibilityLabel="Next month"><Text style={styles.arrow}>›</Text></Pressable>
      </View>

      <View style={[styles.totalCard, styles.lift]}>
        <Text style={styles.totalBig}>{anyRate ? money(sum.pay) : fmtDuration(sum.netMs)}</Text>
        <Text style={styles.totalSmall}>
          {anyRate ? `${fmtDuration(sum.netMs)} over ${sum.days} ${sum.days === 1 ? 'day' : 'days'}, breaks taken off`
            : `${sum.days} days. Add your hourly rate in Jobs.`}
        </Text>
        {sum.perJob.length > 1 && sum.perJob.map(p => (
          <View key={p.job.id} style={styles.jobLine}>
            <View style={[styles.chipDot, { backgroundColor: p.job.color, borderColor: C.lilac }]} />
            <Text style={styles.jobLineName} numberOfLines={1}>{p.job.name}</Text>
            <Text style={styles.jobLineVal}>{fmtDuration(p.netMs)}</Text>
            <Text style={[styles.jobLineVal, { color: C.sun, minWidth: 64, textAlign: 'right' }]}>{money(p.pay)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.grid}>
        {WEEK.map((w, i) => <Text key={i} style={styles.wk}>{w}</Text>)}
        {cells.map((n, i) => {
          if (!n) return <View key={i} style={styles.cell} />;
          const key = `${y}-${pad(m + 1)}-${pad(n)}`;
          const det = sum.perDay[key];
          const worked = !!det && det.rows.length > 0;
          const lead = worked ? [...det.rows].sort((a, b) => b.netMs - a.netMs)[0].job.color : C.white;
          const isToday = key === dayKey(t);
          return (
            <Pressable key={i} style={styles.cell} onPress={() => { tap(); setSel(key); }}
              accessibilityLabel={`${n} ${MONTHS[m]}${worked ? `, ${fmtDuration(det.netMs)}, ${money(det.pay)}` : ''}`}>
              <View style={[styles.dayBox, { backgroundColor: lead }, worked && styles.dayLift, isToday && styles.today]}>
                <Text style={styles.dayNum}>{n}</Text>
                {worked && <Text style={styles.dayAmt} numberOfLines={1}>
                  {anyRate ? money(det.pay) : (det.netMs / 3600000).toFixed(1)}
                </Text>}
                {worked && det.rows.length > 1 && (
                  <View style={styles.dayDots}>
                    {det.rows.map(r => <View key={r.job.id} style={[styles.miniDot, { backgroundColor: r.job.color }]} />)}
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
      {sel && <DaySheet day={sel} s={s} now={now} close={() => setSel(null)} />}
    </ScrollView>
  );
}

// Start the wheels at this job's most recent shift times, so a regular shift is one tap.
function lastTimes(shifts: Shift[], jobId: string) {
  const last = [...shifts].reverse().find(x => x.jobId === jobId && x.end);
  if (!last) return { ih: 8, im: 0, oh: 16, om: 30 };
  const a = new Date(last.start), b = new Date(last.end as string);
  return { ih: a.getHours(), im: a.getMinutes(), oh: b.getHours(), om: b.getMinutes() };
}

function DaySheet({ day, s, now, close }: { day: string; s: Store; now: number; close: () => void }) {
  const det = dayDetail(s.shifts, s.jobs, s.breaks, day, now);
  const [jobId, setJobId] = useState(s.settings.activeJobId || s.jobs[0].id);
  const [times, setTimes] = useState(() => lastTimes(s.shifts, jobId));
  const [err, setErr] = useState('');
  const pickJob = (id: string) => { tap(); setJobId(id); setTimes(lastTimes(s.shifts, id)); setErr(''); };
  const span = ((times.oh * 60 + times.om) - (times.ih * 60 + times.im) + 1440) % 1440;
  const addJob = s.jobs.find(j => j.id === jobId) ?? s.jobs[0];
  const [yy, mm, dd] = day.split('-').map(Number);
  const date = new Date(yy, mm - 1, dd);
  const anyRate = s.jobs.some(j => j.rate > 0);

  const add = () => {
    if (span === 0) { setErr('In and out are the same time. Move one of the wheels.'); return; }
    const start = new Date(yy, mm - 1, dd, times.ih, times.im);
    const end = new Date(start.getTime() + span * 60000); // an out time before the in time ends the next day
    s.commitShifts([...s.shifts, { id: uid(), start: start.toISOString(), end: end.toISOString(), jobId }]);
    setErr(''); cheer();
  };
  const setBreak = (job: Job, text: string) => {
    const n = parseInt(text.replace(/\D/g, ''), 10);
    const next = { ...s.breaks };
    if (Number.isNaN(n)) delete next[breakKey(day, job.id)]; else next[breakKey(day, job.id)] = Math.min(n, 600);
    s.commitBreaks(next);
  };

  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <Pressable style={styles.scrim} onPress={close} accessibilityLabel="Close" />
      <View style={styles.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingBottom: 34 }}>
          <Text style={styles.sheetTitle}>{DAYS[date.getDay()]}, {dd} {MONTHS[mm - 1]}</Text>
          {anyRate && det.rows.length > 0 && (
            <Text style={styles.sheetTotal}>{money(det.pay)} <Text style={styles.sheetTotalSub}>for {fmtDuration(det.netMs)}</Text></Text>
          )}
          {det.rows.length === 0 && <Text style={styles.sub2}>No hours on this day yet. Add a shift below.</Text>}

          {det.rows.map(r => {
            const custom = typeof s.breaks[breakKey(day, r.job.id)] === 'number';
            return (
              <View key={r.job.id} style={styles.jobBlock}>
                <View style={styles.jobBlockHead}>
                  <View style={[styles.chipDot, { backgroundColor: r.job.color }]} />
                  <Text style={styles.jobBlockName}>{r.job.name}</Text>
                  {r.job.rate > 0 && <Text style={styles.jobBlockPay}>{money(r.pay)}</Text>}
                </View>
                {r.shifts.map(x => (
                  <View key={x.id} style={styles.shiftRow}>
                    <Text style={styles.shiftTxt}>
                      {hhmm(x.start)} to {x.end ? hhmm(x.end) : 'now'}
                      {x.end && shiftDay({ ...x, start: x.end }) !== day ? ' (+1)' : ''}
                    </Text>
                    <Text style={styles.shiftDur}>{fmtDuration(shiftMs(x, now))}</Text>
                    <Pressable onPress={() => s.commitShifts(s.shifts.filter(q => q.id !== x.id))} hitSlop={10}
                      accessibilityLabel={`Delete shift ${hhmm(x.start)}`}>
                      <Text style={styles.del}>Delete</Text>
                    </Pressable>
                  </View>
                ))}
                <View style={styles.breakRow}>
                  <Text style={styles.breakLbl}>Break</Text>
                  <TextInput value={String(r.breakMin)} onChangeText={v => setBreak(r.job, v)} keyboardType="number-pad"
                    style={styles.breakInput} accessibilityLabel={`Break minutes for ${r.job.name}`} selectTextOnFocus />
                  <Text style={styles.breakLbl}>min</Text>
                  <View style={{ flex: 1 }} />
                  {custom
                    ? <Pressable onPress={() => setBreak(r.job, '')} hitSlop={8}><Text style={styles.link}>Use default ({r.job.breakMin}m)</Text></Pressable>
                    : <Text style={styles.breakHint}>default</Text>}
                </View>
                <Text style={styles.netLine}>Worked {fmtDuration(r.netMs)} after the break</Text>
              </View>
            );
          })}

          <Text style={styles.label}>Add a shift</Text>
          {s.jobs.length > 1 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              {s.jobs.map(j => (
                <Pressable key={j.id} onPress={() => pickJob(j.id)}
                  style={[styles.chip, j.id === jobId && { backgroundColor: j.color }]}
                  accessibilityRole="radio" accessibilityState={{ selected: j.id === jobId }}>
                  <View style={[styles.chipDot, { backgroundColor: j.id === jobId ? C.white : j.color }]} />
                  <Text style={styles.chipText}>{j.name}</Text>
                </Pressable>
              ))}
            </View>
          )}
          <View style={styles.addRow}>
            <TimeWheel label="In" h={times.ih} m={times.im} tint={C.sun}
              onChange={(h, m) => { setTimes(t => ({ ...t, ih: h, im: m })); setErr(''); }} />
            <TimeWheel label="Out" h={times.oh} m={times.om} tint={C.lilac}
              onChange={(h, m) => { setTimes(t => ({ ...t, oh: h, om: m })); setErr(''); }} />
          </View>
          {span > 0 && (
            <View style={styles.spanRow}>
              <Text style={styles.spanTxt}>{fmtDuration(span * 60000)} shift</Text>
              {times.oh * 60 + times.om < times.ih * 60 + times.im && <Text style={styles.nextDay}>ends next day</Text>}
              {addJob.rate > 0 && <Text style={styles.spanPay}>
                {money((Math.max(0, span - addJob.breakMin) / 60) * addJob.rate)}{addJob.breakMin ? ` after ${addJob.breakMin}m break` : ''}
              </Text>}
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

/* ---------------- Jobs ---------------- */

function JobsScreen({ s }: { s: Store }) {
  const [name, setName] = useState(s.settings.name);
  const [time, setTime] = useState(`${pad(s.settings.hour)}:${pad(s.settings.minute)}`);
  const update = (j: Job) => s.commitJobs(s.jobs.map(x => (x.id === j.id ? j : x)));
  const remove = (j: Job) => {
    const jobs = s.jobs.filter(x => x.id !== j.id);
    s.commitJobs(jobs);
    s.commitShifts(s.shifts.filter(x => x.jobId !== j.id));
    if (s.settings.activeJobId === j.id) s.commitSettings({ ...s.settings, activeJobId: jobs[0].id });
  };
  const addJob = () => {
    tap();
    const color = JOB_COLORS[s.jobs.length % JOB_COLORS.length];
    s.commitJobs([...s.jobs, { id: uid(), name: `Job ${s.jobs.length + 1}`, rate: 0, breakMin: 0, color }]);
  };
  const saveTime = (v: string) => {
    setTime(v);
    const m = /^(\d{1,2}):(\d{2})$/.exec(v.trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return;
    const next = { ...s.settings, hour: +m[1], minute: +m[2] };
    s.commitSettings(next); scheduleMorning(next).catch(() => {});
  };

  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }} keyboardShouldPersistTaps="handled">
      <Text style={styles.monthTitle} accessibilityRole="header">Your jobs</Text>
      <Text style={styles.sub2}>Each job has its own hourly rate and a break that comes off every day you work it.</Text>
      {s.jobs.map(j => (
        <JobCard key={j.id} job={j} canDelete={s.jobs.length > 1}
          shiftCount={s.shifts.filter(x => x.jobId === j.id).length} onChange={update} onDelete={remove} />
      ))}
      <Pressable onPress={addJob} style={[styles.addJob]}><Text style={styles.addJobTxt}>+ Add a job</Text></Pressable>

      <Text style={styles.label}>Your name</Text>
      <TextInput value={name} onChangeText={v => { setName(v); s.commitSettings({ ...s.settings, name: v.trim() }); }}
        style={styles.field} accessibilityLabel="Your name" />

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

function JobCard({ job, canDelete, shiftCount, onChange, onDelete }: {
  job: Job; canDelete: boolean; shiftCount: number; onChange: (j: Job) => void; onDelete: (j: Job) => void;
}) {
  const [rate, setRate] = useState(job.rate ? String(job.rate) : '');
  const [brk, setBrk] = useState(job.breakMin ? String(job.breakMin) : '');
  const [confirm, setConfirm] = useState(false);
  const cycleColor = () => {
    tap();
    const i = JOB_COLORS.indexOf(job.color);
    onChange({ ...job, color: JOB_COLORS[(i + 1) % JOB_COLORS.length] });
  };
  return (
    <View style={[styles.jobCard, styles.lift]}>
      <View style={styles.jobCardHead}>
        <Pressable onPress={cycleColor} accessibilityLabel="Change job color" hitSlop={8}
          style={[styles.colorBtn, { backgroundColor: job.color }]} />
        <TextInput value={job.name} onChangeText={v => onChange({ ...job, name: v })} style={styles.jobName}
          placeholder="Job name" placeholderTextColor={C.soft} accessibilityLabel="Job name" />
      </View>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLbl}>Hourly rate, ₪</Text>
          <TextInput value={rate} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={C.soft}
            onChangeText={v => { setRate(v); onChange({ ...job, rate: parseFloat(v.replace(',', '.')) || 0 }); }}
            style={styles.fieldSm} accessibilityLabel={`Hourly rate for ${job.name}`} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLbl}>Daily break, min</Text>
          <TextInput value={brk} keyboardType="number-pad" placeholder="0" placeholderTextColor={C.soft}
            onChangeText={v => { setBrk(v); onChange({ ...job, breakMin: Math.min(600, parseInt(v.replace(/\D/g, ''), 10) || 0) }); }}
            style={styles.fieldSm} accessibilityLabel={`Daily break for ${job.name}`} />
        </View>
      </View>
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
  sub: { fontFamily: F.medium, fontSize: 16, color: C.ink, marginTop: 4 },
  sub2: { fontFamily: F.regular, fontSize: 15, color: C.soft, marginTop: 4, marginBottom: 8, lineHeight: 21 },
  quote: {
    marginTop: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.55)', borderLeftWidth: 0, borderRightWidth: 6, borderColor: C.ink,
  },
  quoteText: { fontFamily: 'FrankRuhlLibre_500Medium', fontSize: 20, color: C.ink, textAlign: 'right', writingDirection: 'rtl', lineHeight: 30 },
  quoteSrc: { fontFamily: F.regular, fontSize: 13, color: C.soft, textAlign: 'right', writingDirection: 'rtl', marginTop: 2 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 14,
    borderRadius: 999, borderWidth: 3, borderColor: C.ink, backgroundColor: C.white,
  },
  chipDot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: C.ink },
  chipText: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bigTop: { fontFamily: F.black, color: C.white },
  bigTime: { fontFamily: F.bold, color: C.sun, marginTop: 2 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  pill: { flex: 1, borderRadius: 26, paddingVertical: 14, paddingHorizontal: 16 },
  pillNum: { fontFamily: F.black, fontSize: 26, color: C.ink },
  pillMoney: { fontFamily: F.black, fontSize: 20, color: '#0E9C77', marginTop: 1 },
  pillSmall: { fontFamily: F.bold, fontSize: 15, color: C.ink, marginTop: 2 },
  pillLbl: { fontFamily: F.medium, fontSize: 13, color: C.ink, marginTop: 2 },
  toast: {
    position: 'absolute', top: 4, left: 18, right: 18, backgroundColor: C.white, borderRadius: 20,
    paddingVertical: 14, paddingHorizontal: 16,
  },
  toastText: { fontFamily: F.bold, fontSize: 16, color: C.ink, textAlign: 'center' },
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
  totalSmall: { fontFamily: F.medium, fontSize: 14, color: C.lilac, marginTop: 2 },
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
  miniDot: { width: 6, height: 6, borderRadius: 3, borderWidth: 1, borderColor: C.ink },
  scrim: { flex: 1, backgroundColor: 'rgba(43,27,110,0.5)' },
  sheet: { backgroundColor: C.lilac, borderTopLeftRadius: 34, borderTopRightRadius: 34, maxHeight: '86%', borderTopWidth: 3, borderColor: C.ink },
  sheetTitle: { fontFamily: F.black, fontSize: 26, color: C.ink },
  sheetTotal: { fontFamily: F.black, fontSize: 32, color: '#0E9C77', marginTop: 4, marginBottom: 6 },
  sheetTotalSub: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  jobBlock: { backgroundColor: C.white, borderRadius: 22, padding: 14, marginTop: 12, borderWidth: 3, borderColor: C.ink },
  jobBlockHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  jobBlockName: { flex: 1, fontFamily: F.black, fontSize: 18, color: C.ink },
  jobBlockPay: { fontFamily: F.black, fontSize: 18, color: '#0E9C77' },
  shiftRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderColor: C.lilac },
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
  input: { flex: 1, minWidth: 0, backgroundColor: C.white, borderRadius: 16, padding: 14, fontFamily: F.medium, fontSize: 17, color: C.ink, borderWidth: 2, borderColor: C.ink },
  err: { fontFamily: F.bold, color: C.coral, marginTop: 8 },
  hint: { fontFamily: F.regular, fontSize: 13, color: C.soft, marginTop: 8 },
  btn: { backgroundColor: C.ink, borderRadius: 22, paddingVertical: 16, alignItems: 'center', marginTop: 14 },
  btnTxt: { fontFamily: F.black, fontSize: 18, color: C.sun },
  close: { fontFamily: F.bold, textAlign: 'center', color: C.ink, fontSize: 16 },
  label: { fontFamily: F.black, fontSize: 18, color: C.ink, marginTop: 22, marginBottom: 8 },
  jobCard: { backgroundColor: C.white, borderRadius: 26, padding: 16, marginTop: 14 },
  jobCardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  colorBtn: { width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: C.ink },
  jobName: { flex: 1, minWidth: 0, fontFamily: F.black, fontSize: 24, color: C.ink, paddingVertical: 4 },
  fieldLbl: { fontFamily: F.bold, fontSize: 13, color: C.soft, marginBottom: 4 },
  fieldSm: {
    backgroundColor: C.lilac, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12,
    fontFamily: F.black, fontSize: 22, color: C.ink, minWidth: 0,
  },
  addJob: {
    marginTop: 16, borderRadius: 22, paddingVertical: 16, alignItems: 'center',
    borderWidth: 3, borderColor: C.ink, borderStyle: 'dashed',
  },
  addJobTxt: { fontFamily: F.black, fontSize: 17, color: C.ink },
  field: { backgroundColor: C.white, borderRadius: 18, padding: 14, fontFamily: F.black, fontSize: 22, color: C.ink, borderWidth: 3, borderColor: C.ink },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 },
  switchTxt: { fontFamily: F.bold, fontSize: 16, color: C.ink, flex: 1 },
});
