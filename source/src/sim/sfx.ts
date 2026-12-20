// Small synthesized sound effects for the world. They follow the music switch and the silent switch.
let ctx: AudioContext | null = null;
let on = true;
let engine: { osc: OscillatorNode; osc2: OscillatorNode; g: GainNode } | null = null;

export const setSfx = (v: boolean) => { on = v; if (!v) engineOff(); };
function ac() {
  if (!on || typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession) nav.audioSession.type = 'ambient';
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return ctx;
  } catch { return null; }
}
function tone(f0: number, f1: number, dur: number, type: OscillatorType = 'sine', vol = 0.12, delay = 0) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  pop: () => tone(520 + Math.random() * 200, 1100, 0.09, 'sine', 0.1),
  tap: () => tone(880, 660, 0.05, 'triangle', 0.06),
  step: () => tone(140, 90, 0.04, 'triangle', 0.03),
  coin: () => { tone(988, 988, 0.07, 'square', 0.04); tone(1319, 1319, 0.18, 'square', 0.04, 0.07); },
  unlock: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.22, 'triangle', 0.09, i * 0.09)),
  hello: () => { tone(600, 760, 0.1, 'sine', 0.08); tone(760, 900, 0.12, 'sine', 0.08, 0.1); },
  splash: () => tone(900, 300, 0.25, 'sine', 0.06),
  meow: () => { tone(560, 900, 0.16, 'triangle', 0.07); tone(900, 520, 0.3, 'triangle', 0.07, 0.15); },
};

// A low engine rumble that keeps going until engineOff.
export function engineOn() {
  const c = ac(); if (!c || engine) return;
  const t = c.currentTime;
  const osc = c.createOscillator(), osc2 = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
  osc.type = 'sawtooth'; osc2.type = 'square'; lp.type = 'lowpass'; lp.frequency.value = 380;
  osc.frequency.setValueAtTime(30, t); osc.frequency.exponentialRampToValueAtTime(95, t + 0.35); osc.frequency.exponentialRampToValueAtTime(42, t + 1.0);
  osc2.frequency.setValueAtTime(21, t); osc2.frequency.exponentialRampToValueAtTime(48, t + 0.35); osc2.frequency.exponentialRampToValueAtTime(28, t + 1.0);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.08); g.gain.exponentialRampToValueAtTime(0.07, t + 1.2);
  osc.connect(lp); osc2.connect(lp); lp.connect(g); g.connect(c.destination); osc.start(); osc2.start();
  engine = { osc, osc2, g };
}
export function engineOff() {
  if (!engine || !ctx) { engine = null; return; }
  const { osc, osc2, g } = engine, t = ctx.currentTime;
  g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
  osc.stop(t + 0.45); osc2.stop(t + 0.45); engine = null;
}
