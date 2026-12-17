import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Modal, Platform, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { C, F } from './theme';
import { useReducedMotion } from './Dial';

const NATIVE = Platform.OS !== 'web';

export type Celebration =
  | { kind: 'thousand'; k: number }
  | { kind: 'goal'; pay: number; goal: number; month: string; daysLeft: number };

import { lineFor } from './lines';
import { isHe, nDays, tx } from './i18n';

const money = (n: number) => `₪${Math.round(n).toLocaleString('en-US')}`;

function Confetti({ big }: { big: boolean }) {
  const { width, height } = useWindowDimensions();
  const colors = [C.sun, C.coral, C.mint, '#4DA3FF', '#FF7AC6', C.pure];
  const pieces = useMemo(() => Array.from({ length: big ? 60 : 32 }, (_, i) => ({
    x: Math.random() * width,
    w: 8 + Math.random() * 8,
    h: 10 + Math.random() * 12,
    color: colors[i % colors.length],
    delay: Math.random() * (big ? 900 : 500),
    dur: 1700 + Math.random() * 1500,
    drift: (Math.random() - 0.5) * 140,
    spin: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540),
    round: Math.random() > 0.7,
    v: new Animated.Value(0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [width, big]);

  useEffect(() => {
    const anims = pieces.map(p => Animated.timing(p.v, {
      toValue: 1, duration: p.dur, delay: p.delay, easing: Easing.in(Easing.quad), useNativeDriver: NATIVE,
    }));
    Animated.parallel(anims).start();
    return () => anims.forEach(a => a.stop());
  }, [pieces]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((p, i) => (
        <Animated.View key={i} style={{
          position: 'absolute', left: p.x, top: -30, width: p.w, height: p.round ? p.w : p.h,
          borderRadius: p.round ? p.w : 2, backgroundColor: p.color, borderWidth: 1.5, borderColor: C.line,
          opacity: p.v.interpolate({ inputRange: [0, 0.85, 1], outputRange: [1, 1, 0] }),
          transform: [
            { translateY: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, height + 60] }) },
            { translateX: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, p.drift] }) },
            { rotate: p.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.spin}deg`] }) },
          ],
        }} />
      ))}
    </View>
  );
}

export function Celebrate({ c, hidden, onClose, onRaiseGoal }: { c: Celebration; hidden?: boolean; onClose: () => void; onRaiseGoal: () => void }) {
  const reduced = useReducedMotion();
  const pop = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  const goal = c.kind === 'goal';

  useEffect(() => {
    if (NATIVE) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    if (!reduced) Animated.spring(pop, { toValue: 1, useNativeDriver: NATIVE, friction: 5, tension: 110 }).start();
  }, [pop, reduced]);

  const amount = goal ? money(c.pay) : `₪${c.k},000`;
  const big = hidden ? (goal ? tx('Goal!', 'יעד!') : tx('Nice!', 'יפה!')) : goal ? amount : `₪${c.k}K`;
  const size = big.length <= 4 ? 72 : big.length <= 6 ? 58 : 48; // the web can't shrink text to fit
  const title = goal ? tx('Monthly goal reached!', 'הגעת ליעד החודשי!') : hidden ? tx('A new milestone this month', 'אבן דרך חדשה החודש') : tx(`${amount} this month`, `${amount} החודש`);
  const line = goal
    ? (isHe()
      ? `${hidden ? 'הגעת ליעד שהצבת' : `הצבת ${money(c.goal)}`} ל${c.month}${hidden ? '' : ' ועמדת בזה'}${c.daysLeft > 0 ? `, ונשארו עוד ${nDays(c.daysLeft)}` : ', בדיוק בזמן'}.`
      : `You ${hidden ? 'reached the goal you set' : `set ${money(c.goal)}`} for ${c.month}${hidden ? '' : ' and you made it'}${c.daysLeft > 0 ? `, with ${c.daysLeft} ${c.daysLeft === 1 ? 'day' : 'days'} to spare` : ', right on time'}.`)
    : lineFor(c.k);

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Close" />
      {!reduced && <Confetti big={goal} />}
      <View style={styles.wrap} pointerEvents="box-none">
        <Animated.View accessibilityRole="alert" accessibilityLiveRegion="assertive"
          style={[styles.card, goal ? styles.cardGoal : styles.cardK, {
            opacity: pop, transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }],
          }]}>
          {goal && (
            <View style={styles.badge}>
              <Text style={styles.badgeTxt}>{tx('Woohoo!', 'יש!')}</Text>
            </View>
          )}
          <Text style={[styles.amount, { fontSize: size, lineHeight: size + 8 }, goal ? { color: C.onBright } : { color: C.sun }]} numberOfLines={1}>
            {big}
          </Text>
          <Text style={[styles.title, goal ? { color: C.onBright } : { color: C.pure }]}>{title}</Text>
          <Text style={[styles.line, goal ? { color: C.onBright } : { color: C.onDeep }]}>{line}</Text>
          <Pressable onPress={onClose} style={[styles.btn, goal ? { backgroundColor: C.deep } : { backgroundColor: C.sun }]}
            accessibilityRole="button">
            <Text style={[styles.btnTxt, goal ? { color: C.sun } : { color: C.onBright }]}>{goal ? tx('Amazing', 'מדהים') : tx('Nice', 'יופי')}</Text>
          </Pressable>
          {goal && (
            <Pressable onPress={onRaiseGoal} style={{ padding: 10 }} accessibilityRole="button">
              <Text style={styles.link}>{tx('Set a bigger goal', 'הצב יעד גדול יותר')}</Text>
            </Pressable>
          )}
        </Animated.View>
      </View>
    </Modal>
  );
}

const makeStyles = () => StyleSheet.create({
  scrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(43,27,110,0.55)' },
  wrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', padding: 28 },
  card: {
    width: '100%', maxWidth: 340, borderRadius: 34, paddingVertical: 28, paddingHorizontal: 24, alignItems: 'center',
    borderWidth: 4, borderColor: C.line, shadowColor: C.line, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 1, shadowRadius: 0,
  },
  cardK: { backgroundColor: C.deep, borderColor: C.sun },
  cardGoal: { backgroundColor: C.mint },
  badge: {
    position: 'absolute', top: -18, backgroundColor: C.sun, borderWidth: 3, borderColor: C.line, borderRadius: 999,
    paddingVertical: 4, paddingHorizontal: 16, transform: [{ rotate: '-4deg' }],
  },
  badgeTxt: { fontFamily: F.black, fontSize: 16, color: C.onBright },
  amount: { fontFamily: F.black, marginTop: 4 },
  title: { fontFamily: F.black, fontSize: 24, textAlign: 'center', marginTop: 2 },
  line: { fontFamily: F.medium, fontSize: 16, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  btn: { marginTop: 20, borderRadius: 20, paddingVertical: 14, paddingHorizontal: 44, borderWidth: 3, borderColor: C.line },
  btnTxt: { fontFamily: F.black, fontSize: 18 },
  link: { fontFamily: F.black, fontSize: 15, color: C.onBright, textDecorationLine: 'underline' },
});
let styles = makeStyles();
export const restyleCelebrate = () => { styles = makeStyles(); };
