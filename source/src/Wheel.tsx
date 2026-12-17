import { tx } from './i18n';
import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { C, F } from './theme';

// An iOS-style picker wheel: snaps to rows, loops, and curves away like a drum.
export const ROW = 40;
const VISIBLE = 5;
const LOOPS = 7;
const STEP = 19; // degrees of drum rotation per row
const RADIUS = ROW / ((STEP * Math.PI) / 180);
const WEB = Platform.OS === 'web';

type Props = { count: number; value: number; onChange: (v: number) => void; width: number; label: string };

export function Wheel({ count, value, onChange, width, label }: Props) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const scroll = useRef<any>(null);
  const node = useRef<HTMLElement | null>(null);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const painted = useRef(new Set<number>());
  const settled = useRef(value);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const changed = useRef(onChange);
  changed.current = onChange; // the scroll listener is set up once, so read the latest callback
  const y = useRef(new Animated.Value(0)).current;
  const total = count * LOOPS;
  const mid = Math.floor(LOOPS / 2) * count;
  const labels = useMemo(() => Array.from({ length: total }, (_, i) => String(i % count).padStart(2, '0')), [count, total]);

  const paint = (top: number) => {
    const c = top / ROW;
    const lo = Math.floor(c) - 4, hi = Math.ceil(c) + 4;
    for (const i of painted.current) {
      if (i < lo || i > hi) { const el = rows.current[i]; if (el) el.style.opacity = '0'; painted.current.delete(i); }
    }
    for (let i = Math.max(0, lo); i <= Math.min(total - 1, hi); i++) {
      const el = rows.current[i];
      if (!el) continue;
      const d = i - c;
      const a = Math.max(-85, Math.min(85, d * STEP));
      const shift = RADIUS * Math.sin((a * Math.PI) / 180) - d * ROW;
      el.style.transform = `perspective(520px) translateY(${shift.toFixed(2)}px) rotateX(${(-a).toFixed(2)}deg)`;
      el.style.opacity = Math.abs(d) > 2.55 ? '0' : String(1 - Math.abs(d) * 0.3);
      painted.current.add(i);
    }
  };

  const jump = (index: number, smooth = false) => {
    if (WEB && node.current) {
      // The web layer replaces the element's own scrollTo with React Native's version, so call the browser's.
      if (smooth) (Element.prototype.scrollTo as (this: Element, o: ScrollToOptions) => void).call(node.current, { top: index * ROW, behavior: 'smooth' });
      else { node.current.scrollTop = index * ROW; paint(index * ROW); }
    } else {
      scroll.current?.scrollTo({ y: index * ROW, animated: smooth });
    }
  };

  const settle = (top: number) => {
    const idx = Math.round(top / ROW);
    const v = ((idx % count) + count) % count;
    if (idx < mid || idx >= mid + count) jump(mid + v); // keep the loop endless
    if (v !== settled.current) {
      settled.current = v;
      if (!WEB) Haptics.selectionAsync().catch(() => {});
      changed.current(v);
    }
  };

  // Web: wire up snapping and the drum effect straight on the page elements.
  useEffect(() => {
    if (!WEB) { jump(mid + value); return; }
    const s = scroll.current as unknown as { getScrollableNode?: () => HTMLElement } | null;
    const el = s?.getScrollableNode?.() ?? (s as unknown as HTMLElement | null);
    if (!el) return;
    node.current = el;
    Object.assign(el.style, { scrollSnapType: 'y mandatory', overscrollBehavior: 'contain', scrollbarWidth: 'none' });
    rows.current.forEach(r => { if (r) { r.style.scrollSnapAlign = 'center'; r.style.opacity = '0'; } });
    el.scrollTop = (mid + value) * ROW;
    paint(el.scrollTop);
    let frame = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(el.scrollTop); });
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => settle(el.scrollTop), 140);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame); if (timer.current) clearTimeout(timer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow changes made from outside, such as picking another job.
  useEffect(() => {
    if (value !== settled.current) { settled.current = value; jump(mid + value); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const pad = ((VISIBLE - 1) / 2) * ROW;
  const nativeRow = (i: number) => {
    const r = [(i - 3) * ROW, i * ROW, (i + 3) * ROW];
    return {
      opacity: y.interpolate({ inputRange: r, outputRange: [0.1, 1, 0.1], extrapolate: 'clamp' }),
      transform: [{ perspective: 520 }, {
        rotateX: y.interpolate({ inputRange: r, outputRange: [`${-3 * STEP}deg`, '0deg', `${3 * STEP}deg`], extrapolate: 'clamp' }),
      }],
    };
  };

  const items = labels.map((t, i) => (
    <Pressable key={i} onPress={() => jump(i, true)} style={{ height: ROW }} accessible={false}>
      <Animated.View ref={(r: unknown) => { rows.current[i] = r as HTMLElement | null; }}
        style={[styles.row, !WEB && nativeRow(i)]}>
        <Text style={styles.num}>{t}</Text>
      </Animated.View>
    </Pressable>
  ));

  const a11y = {
    accessible: true, accessibilityRole: 'adjustable' as const, accessibilityLabel: label,
    accessibilityValue: { text: String(value).padStart(2, '0') },
    onAccessibilityAction: (e: { nativeEvent: { actionName: string } }) => {
      const v = (value + (e.nativeEvent.actionName === 'increment' ? 1 : count - 1)) % count;
      settled.current = v; jump(mid + v, true); onChange(v);
    },
    accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }],
  };

  return (
    <View style={{ width, height: ROW * VISIBLE }} {...a11y}>
      {WEB ? (
        <ScrollView ref={scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: pad }}>
          {items}
        </ScrollView>
      ) : (
        <Animated.ScrollView ref={scroll} showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: pad }} snapToInterval={ROW} decelerationRate="fast"
          scrollEventThrottle={16}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y } } }], { useNativeDriver: true })}
          onMomentumScrollEnd={e => settle(e.nativeEvent.contentOffset.y)}>
          {items}
        </Animated.ScrollView>
      )}
    </View>
  );
}

// Two wheels for hours and minutes, sitting on a highlighted band.
export function TimeWheel({ label, h, m, onChange, tint }: {
  label: string; h: number; m: number; onChange: (h: number, m: number) => void; tint: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>{label}</Text>
      <View style={styles.wheels}>
        <View pointerEvents="none" style={[styles.band, { backgroundColor: tint }]} />
        <Wheel count={24} value={h} width={58} label={tx(`${label} hour`, `${label}, שעה`)} onChange={v => onChange(v, m)} />
        <Text style={styles.colon}>:</Text>
        <Wheel count={60} value={m} width={58} label={tx(`${label} minute`, `${label}, דקה`)} onChange={v => onChange(h, v)} />
      </View>
    </View>
  );
}

const makeStyles = () => StyleSheet.create({
  row: { height: ROW, alignItems: 'center', justifyContent: 'center', backfaceVisibility: 'hidden' },
  num: { fontFamily: F.black, fontSize: 25, color: C.ink, fontVariant: ['tabular-nums'] },
  card: {
    flex: 1, minWidth: 0, backgroundColor: C.white, borderRadius: 24, paddingTop: 10, paddingBottom: 6,
    borderWidth: 3, borderColor: C.line, alignItems: 'center',
    shadowColor: C.line, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0,
  },
  cardLabel: { fontFamily: F.black, fontSize: 15, color: C.ink },
  // Hours stay on the left of the minutes in Hebrew too.
  wheels: { flexDirection: 'row', alignItems: 'center', overflow: 'hidden', direction: 'ltr' },
  band: {
    position: 'absolute', left: 4, right: 4, top: ROW * 2, height: ROW, borderRadius: 14,
    borderWidth: 2, borderColor: C.ink,
  },
  colon: { fontFamily: F.black, fontSize: 25, color: C.ink, marginTop: -4, width: 12, textAlign: 'center' },
});
let styles = makeStyles();
export const restyleWheel = () => { styles = makeStyles(); };
