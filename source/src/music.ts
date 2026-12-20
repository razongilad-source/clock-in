// Background music on the web app: an original loop, played gaplessly through Web Audio.
// iPhone only lets sound start after a tap, so the first tap anywhere starts it. It pauses while
// the app is in the background and follows the ring/silent switch ("ambient"), so it never
// stops music from another app.
let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
let buf: AudioBuffer | null = null;
let src: AudioBufferSourceNode | null = null;
let loading: Promise<void> | null = null;
let wanted = false;
let hooked = false;
const VOL = 0.32;
const LOOP = (16 * 4 * 60) / 112; // 16 bars at 112 BPM, the exact length of the loop

const web = typeof window !== 'undefined' && typeof document !== 'undefined';

async function load() {
  if (buf || !ctx) return;
  const res = await fetch('music.m4a');
  if (!res.ok) throw new Error('no music file');
  const data = await res.arrayBuffer();
  buf = await new Promise<AudioBuffer>((ok, bad) => ctx!.decodeAudioData(data, ok, bad));
}

async function start() {
  if (!wanted || !web) return;
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = 'ambient';
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC(); gain = ctx.createGain(); gain.gain.value = 0; gain.connect(ctx.destination);
    }
    if (ctx.state !== 'running') await ctx.resume();
    if (!loading) loading = load().catch(() => { loading = null; });
    await loading;
    if (!buf || !wanted || !ctx || !gain) return;
    if (!src) {
      src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.loopEnd = Math.min(buf.duration, LOOP); src.connect(gain); src.start();
    }
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setTargetAtTime(VOL, ctx.currentTime, 0.4);
  } catch { /* no sound is fine */ }
}

function stop() {
  if (!ctx || !gain) return;
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
}

function hook() {
  if (hooked || !web) return;
  hooked = true;
  const kick = () => { if (wanted) start(); };
  document.addEventListener('pointerdown', kick, true);
  document.addEventListener('touchend', kick, true);
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else if (wanted) start();
  });
}

// Called with the saved setting on launch and whenever the button is tapped.
export function setMusic(on: boolean) {
  if (!web) return;
  hook();
  wanted = on;
  if (on) start(); else stop();
}
