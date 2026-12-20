// A synthesized 4-cylinder engine (no samples): starter, idle, revs, rev limiter and exhaust pops.
// Runs in an AudioWorklet loaded from a Blob, so it costs nothing and works offline.

const WORKLET = `
class Engine extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'rpm', defaultValue: 0 }, { name: 'load', defaultValue: 0 }, { name: 'crank', defaultValue: 0 }, { name: 'pop', defaultValue: 0 }]; }
  constructor() { super(); this.ph = 0; this.cyl = 0; this.env = 0; this.amp = 1; this.lp = 0; this.lp2 = 0; this.hp = 0; this.noise = 0; this.popEnv = 0; this.lastPop = 0; this.rumble = 0; this.rp = 0; }
  process(_in, out, p) {
    const o = out[0][0]; const sr = sampleRate;
    for (let i = 0; i < o.length; i++) {
      const rpm = p.rpm.length > 1 ? p.rpm[i] : p.rpm[0];
      const load = p.load.length > 1 ? p.load[i] : p.load[0];
      const crank = p.crank[0];
      const pop = p.pop.length > 1 ? p.pop[i] : p.pop[0];
      let s = 0;
      if (rpm > 20) {
        // two firings per revolution on a 4-cylinder 4-stroke
        const fire = (rpm / 60) * 2;
        this.ph += fire / sr;
        if (this.ph >= 1) {
          this.ph -= 1; this.cyl = (this.cyl + 1) % 4;
          // each cylinder a little different, rougher at idle
          const rough = 0.12 + 0.25 * Math.max(0, 1 - rpm / 1600);
          this.amp = (0.75 + 0.25 * load) * (1 + (Math.random() - 0.5) * rough) * (this.cyl === 2 ? 0.92 : 1);
          this.env = 1;
        }
        const decay = Math.exp(-(18 + rpm * 0.012) / sr * 60);
        this.env *= decay;
        // the pulse: a sharp thump plus a body resonance
        const t = this.ph;
        const thump = this.env * this.amp * (Math.sin(t * Math.PI * 2) * 0.6 + Math.sin(t * Math.PI * 6) * 0.25 * load);
        s += thump;
        // harmonic body (odd harmonics give the exhaust 'burble')
        const w = this.ph * Math.PI * 2;
        s += (Math.sin(w) + Math.sin(w * 3) * 0.33 + Math.sin(w * 0.5) * 0.45) * 0.22 * (0.5 + load * 0.5);
        // intake / mechanical noise grows with revs and load
        this.noise = this.noise * 0.86 + (Math.random() * 2 - 1) * 0.14;
        s += this.noise * (0.04 + 0.18 * load) * Math.min(1, rpm / 4000);
      }
      if (crank > 0) {
        // starter motor: fast whine plus compression strokes
        this.rp += 11 / sr;
        if (this.rp >= 1) this.rp -= 1;
        s += Math.sin(this.rp * Math.PI * 2) * 0.35 * crank + Math.sin(this.rp * Math.PI * 2 * 18) * 0.08 * crank;
      }
      if (pop > 0.5 && this.popEnv < 0.05 && Math.random() < 0.0009) this.popEnv = 1;
      if (this.popEnv > 0.001) { s += (Math.random() * 2 - 1) * this.popEnv * 1.4; this.popEnv *= Math.exp(-1 / (sr * 0.018)); }
      // soft clip, then one-pole low passes standing in for the exhaust
      s = Math.tanh(s * 1.6);
      const cut = 0.04 + Math.min(0.5, rpm / 9000) * 0.5 + load * 0.08;
      this.lp += (s - this.lp) * cut;
      this.lp2 += (this.lp - this.lp2) * (cut * 1.6);
      // remove DC
      const y = this.lp2 - this.hp; this.hp += y * 0.002;
      o[i] = y * 0.9;
    }
    for (let c = 1; c < out[0].length; c++) out[0][c].set(o);
    return true;
  }
}
registerProcessor('clockin-engine', Engine);
`;

export type EngineState = 'off' | 'cranking' | 'running';

export class EngineSound {
  ctx: AudioContext | null = null;
  node: AudioWorkletNode | null = null;
  out: GainNode | null = null;
  state: EngineState = 'off';
  rpm = 0;
  throttle = 0; // 0..1 from the gas pedal
  idle = 850;
  redline = 6500;
  private crankT = 0;
  private limiterT = 0;
  private popUntil = 0;
  private lastThrottle = 0;
  muted = false;
  onState?: (s: EngineState) => void;

  private async ensure() {
    if (this.ctx) return true;
    const AC = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext
      || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    const ctx = new AC();
    if (!ctx.audioWorklet) return false;
    const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }));
    try {
      await ctx.audioWorklet.addModule(url);
    } catch {
      return false;
    } finally {
      URL.revokeObjectURL(url);
    }
    const node = new AudioWorkletNode(ctx, 'clockin-engine', { numberOfInputs: 0, outputChannelCount: [2] });
    // exhaust resonance and a little room
    const peak = ctx.createBiquadFilter();
    peak.type = 'peaking';
    peak.frequency.value = 110;
    peak.Q.value = 1.4;
    peak.gain.value = 7;
    const low = ctx.createBiquadFilter();
    low.type = 'lowshelf';
    low.frequency.value = 80;
    low.gain.value = 5;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    const out = ctx.createGain();
    out.gain.value = 0;
    node.connect(peak).connect(low).connect(comp).connect(out).connect(ctx.destination);
    // short garage echo
    const delay = ctx.createDelay(0.2);
    delay.delayTime.value = 0.045;
    const fb = ctx.createGain();
    fb.gain.value = 0.22;
    comp.connect(delay).connect(fb).connect(delay);
    fb.connect(out);
    this.ctx = ctx;
    this.node = node;
    this.out = out;
    return true;
  }

  private set(name: string, v: number) {
    const p = this.node?.parameters.get(name);
    if (p && this.ctx) p.setTargetAtTime(v, this.ctx.currentTime, 0.015);
  }

  async start() {
    if (this.state !== 'off') return;
    if (!(await this.ensure())) return;
    await this.ctx!.resume();
    this.state = 'cranking';
    this.crankT = 0;
    this.out!.gain.setTargetAtTime(this.muted ? 0 : 0.9, this.ctx!.currentTime, 0.05);
    this.onState?.('cranking');
  }

  stop() {
    if (this.state === 'off') return;
    this.state = 'off';
    this.throttle = 0;
    this.onState?.('off');
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.out && this.ctx) this.out.gain.setTargetAtTime(m || this.state === 'off' ? 0 : 0.9, this.ctx.currentTime, 0.05);
  }

  // Advance the simulation; call every frame with seconds since the last call.
  tick(dt: number) {
    if (!this.node) return;
    const now = this.ctx!.currentTime;
    if (this.state === 'cranking') {
      this.crankT += dt;
      this.set('crank', this.crankT < 0.9 ? 1 : 0);
      this.rpm = this.crankT < 0.9 ? 220 + Math.sin(this.crankT * 40) * 60 : 1500;
      if (this.crankT >= 0.9) { this.state = 'running'; this.onState?.('running'); }
    } else if (this.state === 'running') {
      this.set('crank', 0);
      const target = this.idle + this.throttle * (this.redline + 300 - this.idle);
      const up = this.throttle > 0.05;
      const rate = up ? 5200 * (0.4 + this.throttle) : 2600;
      this.rpm += Math.sign(target - this.rpm) * Math.min(Math.abs(target - this.rpm), rate * dt);
      // rev limiter: cut and bounce
      if (this.rpm >= this.redline) { this.rpm = this.redline - 260; this.limiterT = 0.06; }
      if (this.limiterT > 0) this.limiterT -= dt;
      // lifting off at high revs pops the exhaust
      if (this.lastThrottle > 0.6 && this.throttle < 0.1 && this.rpm > 3500) this.popUntil = now + 0.9;
      this.lastThrottle = this.throttle;
    } else {
      this.set('crank', 0);
      this.rpm = Math.max(0, this.rpm - 2400 * dt);
      if (this.rpm < 30 && this.out) this.out.gain.setTargetAtTime(0, now, 0.08);
    }
    this.set('rpm', this.limiterT > 0 ? this.rpm * 0.4 : this.rpm);
    this.set('load', this.state === 'running' ? Math.min(1, this.throttle * 1.1 + (this.limiterT > 0 ? -0.5 : 0)) : 0);
    this.set('pop', now < this.popUntil ? 1 : 0);
  }

  get popping() {
    return !!this.ctx && this.ctx.currentTime < this.popUntil;
  }

  dispose() {
    this.stop();
    this.node?.disconnect();
    this.ctx?.close();
    this.ctx = null;
    this.node = null;
  }
}
