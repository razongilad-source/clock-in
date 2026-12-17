import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { C, F } from './theme';

const NATIVE = Platform.OS !== 'web';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced).catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub?.remove?.();
  }, []);
  return reduced;
}

// The 3D button sits in a clock dial. Each tick is 15 minutes; lit ticks show the running shift (up to 12h).
export function Dial({ size, active, armed, hours, onPress, label, time }: {
  // armed: waiting for a second tap, 'in' to clock in (mint) or 'out' to clock out (orange)
  size: number; active: boolean; armed?: 'in' | 'out' | false; hours: number; onPress: () => void; label: string; time: string;
}) {
  const reduced = useReducedMotion();
  const press = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const B = size * 0.72;
  const depth = Math.round(B * 0.06);
  const R = size / 2 - 8;
  const lit = active ? Math.min(48, Math.floor(hours * 4) + 1) : 0;
  // Mint while asking to confirm a clock in, orange for a clock out.
  const face = armed === 'in' ? C.mint : armed === 'out' ? C.orange : active ? C.coral : C.dialFace;
  const side = armed === 'in' ? '#0B8463' : armed === 'out' ? '#B8640A' : active ? '#B93434' : C.dialSide;
  const ring = armed === 'in' ? C.mint : armed === 'out' ? C.orange : C.coral;

  useEffect(() => {
    if (!(active || armed) || reduced) { pulse.setValue(0); return; }
    const loop = Animated.loop(Animated.timing(pulse, {
      toValue: 1, duration: 2000, easing: Easing.out(Easing.quad), useNativeDriver: NATIVE,
    }));
    loop.start();
    return () => loop.stop();
  }, [active, armed, reduced, pulse]);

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
          backgroundColor: t.i < lit ? C.tick : C.tickOff, transform: [{ rotate: t.rot }],
        }} />
      ))}
      {(active || !!armed) && !reduced && (
        <Animated.View pointerEvents="none" style={{
          position: 'absolute', left: (size - B) / 2, top, width: B, height: B, borderRadius: B / 2,
          borderWidth: 6, borderColor: ring,
          opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
          transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.22] }) }],
        }} />
      )}
      <View style={{
        position: 'absolute', left: (size - B) / 2, top: top + depth, width: B, height: B,
        borderRadius: B / 2, backgroundColor: side, borderWidth: 5, borderColor: C.line,
      }} />
      <Pressable onPress={onPress} onPressIn={() => to(1)} onPressOut={() => to(0)}
        accessibilityRole="button" accessibilityLabel={label}
        style={{ position: 'absolute', left: (size - B) / 2, top, width: B, height: B + depth }}>
        <Animated.View style={{
          width: B, height: B, borderRadius: B / 2, backgroundColor: face, borderWidth: 5, borderColor: C.line,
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
          <Text style={[styles.bigTop, { fontSize: B * (armed ? 0.14 : 0.16) }, armed && { color: C.onBright }]}>{label}</Text>
          <Text style={[styles.bigTime, { fontSize: B * (armed ? 0.075 : 0.1) }, armed && { color: C.onBright }]}>{time}</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
}

export function Toast({ text, onDone }: { text: string; onDone: () => void }) {
  const y = useRef(new Animated.Value(0)).current;
  // The screens redraw every second with a new onDone. Keeping it in a ref lets one animation play to its end.
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const anim = Animated.sequence([
      Animated.spring(y, { toValue: 1, useNativeDriver: NATIVE, bounciness: 10 }),
      Animated.delay(2600),
      Animated.timing(y, { toValue: 0, duration: 220, useNativeDriver: NATIVE }),
    ]);
    anim.start(({ finished }) => { if (finished) done.current(); });
    return () => anim.stop();
  }, [y, text]);
  return (
    <Animated.View accessibilityLiveRegion="polite" style={[styles.toast, styles.lift, {
      opacity: y, transform: [{ translateY: y.interpolate({ inputRange: [0, 1], outputRange: [-30, 0] }) }],
    }]}>
      <Text style={styles.toastText}>{text}</Text>
    </Animated.View>
  );
}

const makeStyles = () => StyleSheet.create({
  lift: {
    borderWidth: 3, borderColor: C.line,
    shadowColor: C.line, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0,
  },
  bigTop: { fontFamily: F.black, color: C.pure },
  bigTime: { fontFamily: F.bold, color: C.sun, marginTop: 2 },
  toast: {
    position: 'absolute', top: 4, left: 18, right: 18, backgroundColor: C.white, borderRadius: 20,
    paddingVertical: 14, paddingHorizontal: 16, zIndex: 10,
  },
  toastText: { fontFamily: F.bold, fontSize: 16, color: C.ink, textAlign: 'center' },
});
let styles = makeStyles();
export const restyleDial = () => { styles = makeStyles(); };
