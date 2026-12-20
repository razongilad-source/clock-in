# An original, playful jungle loop for Clock In: marimba, bass, whistle, hand percussion and a few birds.
import numpy as np, wave
SR = 44100; BPM = 112; B = 60 / BPM; BARS = 16
N = int(BARS * 4 * B * SR); TAIL = int(2.5 * SR)
L = np.zeros(N + TAIL); R = np.zeros(N + TAIL)
rng = np.random.default_rng(7)
f = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(sig, t, pan=0.0, g=1.0):
    i = int(t * SR); j = min(i + len(sig), len(L)); s = sig[:j - i] * g
    L[i:j] += s * (1 - pan) ** 0.5 / 1.2; R[i:j] += s * (1 + pan) ** 0.5 / 1.2
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def marimba(m, dur=0.6):
    n = int(dur * SR); t = np.arange(n) / SR; fr = f(m)
    return (np.sin(2*np.pi*fr*t) * env(n, .002, .32) + .35*np.sin(2*np.pi*fr*4*t) * env(n, .001, .05) + .12*np.sin(2*np.pi*fr*10*t) * env(n, .0005, .012))
def bass(m, dur):
    n = int((dur + .2) * SR); t = np.arange(n) / SR; fr = f(m)
    s = np.sin(2*np.pi*fr*t) + .3*np.sin(2*np.pi*2*fr*t) + .1*np.sin(2*np.pi*3*fr*t)
    return s * env(n, .004, .25 + dur * .25)
def whistle(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR; vib = 1 + .006*np.sin(2*np.pi*5.5*t) * np.minimum(1, t / .25)
    ph = 2*np.pi*np.cumsum(f(m) * vib) / SR
    e = np.minimum(1, t / .06) * np.minimum(1, (dur - t) / .12).clip(0) 
    return (np.sin(ph) + .08*np.sin(2*ph)) * e
def noise(dur, d, hp=True):
    n = int(dur * SR); s = rng.standard_normal(n)
    if hp: s = np.diff(np.concatenate([[0], s]))
    return s * env(n, .001, d)
def drum(f0, f1, dur, d):
    n = int(dur * SR); t = np.arange(n) / SR; fr = f1 + (f0 - f1) * np.exp(-t / .03)
    return np.sin(2*np.pi*np.cumsum(fr) / SR) * env(n, .001, d)
def chirp(t0):
    for k in range(2):
        n = int(.09 * SR); t = np.arange(n) / SR
        fr = 2600 + 1500 * (t / .09) ** .7
        put(np.sin(2*np.pi*np.cumsum(fr) / SR) * np.sin(np.pi * t / .09) ** 2, t0 + k * .13, .6, .18)

C, Am, F, G, Em = [48, 52, 55], [45, 48, 52], [41, 45, 48], [43, 47, 50], [40, 43, 47]
chords = [C, Am, F, G, C, Am, (F, G), C, F, G, Em, Am, F, G, C, G]
melA = [
  [(0,76,.5),(.5,79,.5),(1.5,81,.5),(2,79,1),(3,76,.5),(3.5,74,.5)],
  [(0,72,.5),(.5,76,.5),(1.5,81,.5),(2,79,.5),(2.5,76,.5),(3,72,1)],
  [(0,81,.5),(.5,84,.5),(1.5,81,.5),(2,79,.5),(2.5,77,.5),(3,81,1)],
  [(0,79,.5),(.5,74,.5),(1,79,.5),(1.5,71,.5),(2,74,1),(3.5,79,.5)],
  [(0,76,.5),(.5,79,.5),(1.5,84,.5),(2,81,1),(3,79,.5),(3.5,76,.5)],
  [(0,72,.5),(.5,76,.5),(1.5,81,.5),(2,79,.5),(2.5,76,.5),(3,72,1)],
  [(0,81,.5),(.5,77,.5),(1,81,.5),(1.5,84,.5),(2,83,.5),(2.5,79,.5),(3,86,1)],
  [(0,84,1.5),(2,79,.5),(2.5,76,.5),(3,72,1)],
]
leadB = [[(0,81,2),(2,84,2)],[(0,83,2),(2,86,1),(3,83,1)],[(0,79,3),(3,76,1)],[(0,81,4)],
         [(0,84,2),(2,81,2)],[(0,86,2),(2,83,2)],[(0,84,3),(3,79,1)],[(0,86,2),(2,83,1),(3,79,1)]]
for bar in range(BARS):
    t0 = bar * 4 * B
    ch = chords[bar]
    halves = [(0, ch[0]), (2, ch[1])] if isinstance(ch, tuple) else [(0, ch)]
    for hb, c in halves:
        span = 4 if len(halves) == 1 else 2
        root = c[0] - 12
        for b, m, d in [(0, root, .9), (1.5, root, .4), (2, root + 7, .9), (3.5, root + 12, .4)]:
            if b < span: put(bass(m, d * B), t0 + (hb + b) * B, 0, .55)
        # soft marimba chord pattern under everything
        for k in range(span * 2):
            if k % 2 == 1 or bar >= 8:
                put(marimba(c[k % 3] + 24, .4), t0 + (hb + k * .5) * B, -.35 if k % 2 else .35, .16 if bar < 8 else .2)
    if bar < 8:
        for b, m, d in melA[bar]: put(marimba(m, max(.5, d * B + .3)), t0 + b * B, .15, .5)
    else:
        for b, m, d in leadB[bar - 8]: put(whistle(m, d * B * .95), t0 + b * B, -.1, .2)
        if bar % 2: 
            for b, m, d in melA[bar - 8][:3]: put(marimba(m, .5), t0 + (b + 2) * B, .4, .22)
    # hand percussion
    for k in range(8):
        put(noise(.08, .025 if k % 2 == 0 else .04), t0 + k * .5 * B + (.012 if k % 2 else 0), .5, .05 if k % 2 == 0 else .09)
    for b in (0, 2.5):
        put(drum(140, 60, .35, .12), t0 + b * B, 0, .5)
    for b, hi in [(1, 1), (1.75, 0), (3, 1), (3.5, 0), (3.75, 0)]:
        put(drum(420 if hi else 300, 330 if hi else 220, .2, .06), t0 + b * B, -.4 if hi else -.2, .22)
    if bar % 4 == 3:
        n = int(.05 * SR); t = np.arange(n) / SR
        put(np.sin(2*np.pi*1250*t) * env(n, .0005, .015), t0 + 3.5 * B, .5, .25)
    if bar in (0, 5, 8, 13): chirp(t0 + 2.2 * B)

# make it loop: wrap the tail back onto the start
L[:TAIL] += L[N:]; R[:TAIL] += R[N:]; L, R = L[:N], R[:N]
# a little room
ir_n = int(.7 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR / .22); ir /= np.abs(ir).sum() / 6
def rev(x):
    m = 1 << int(np.ceil(np.log2(len(x) + ir_n))); y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x) + ir_n]
    y[:ir_n] += y[len(x):]; return y[:len(x)]
L = L + .12 * rev(R); R = R + .12 * rev(L)
st = np.stack([L, R], 1); st = np.tanh(st / np.abs(st).max() * 1.4) * .85
with wave.open('loop.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print(N / SR, 'seconds')
