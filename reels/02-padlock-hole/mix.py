"""Sound for Reel #2 (padlock drain), 0-43.5 s: narration + pencil on paper + a nylon-guitar score at 92 bpm.
Foley comes from events.json (the page). One near-silence 22.85 s to "drain" (26.47 s), which lands on a kalimba note.
Run: LIB=/root/lemo-opuscar $LIB/.venv/bin/python mix.py
"""
import json, os, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
LIB = os.environ.get('LIB', '/root/lemo-opuscar')
sys.path.insert(0, LIB)
from core.audio import sampler as S
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, click, whoosh, thump

HERE = os.path.dirname(os.path.abspath(__file__))
FROM = float(sys.argv[1]) if len(sys.argv) > 1 else 0.0
TO = float(sys.argv[2]) if len(sys.argv) > 2 else 43.5
FULL = 43.5
D = json.load(open(os.path.join(HERE, 'events.json')))
DUR = float(D['dur']); EV = D['ev']; N = int(round(DUR * SR))
tt = np.arange(N) / SR
rng = np.random.default_rng(7)
VO = json.load(open(os.path.join(HERE, 'voice', 'cues.json')))


# ---------------- pencil foley ----------------
def activity(kinds):
    a = np.zeros(N); pw = np.zeros(N)
    for e in EV:
        if e['type'] not in kinds: continue
        i0 = int(e['t'] * SR); i1 = min(N, int((e['t'] + max(e['d'], 0.035)) * SR))
        if i1 <= i0: continue
        n = i1 - i0; env = np.ones(n)
        r = min(n // 3, int(0.01 * SR))
        if r > 0: env[:r] = np.linspace(0, 1, r); env[-r:] = np.linspace(1, 0, r)
        a[i0:i1] += env; pw[i0:i1] += env * e.get('pan', 0)
    pan = np.where(a > 1e-6, pw / np.maximum(a, 1e-6), 0)
    level = 1 - np.exp(-a * 1.1)
    k = int(0.015 * SR); ker = np.ones(k) / k
    return np.convolve(level, ker, 'same'), np.convolve(pan, ker, 'same')


def tooth_noise(lo, hi, grain_hz, depth, seed):
    r = np.random.default_rng(seed)
    x = bp(r.standard_normal(N), lo, hi, 2)
    g = lp(np.abs(r.standard_normal(N)), grain_hz, 1); g = g / (np.percentile(g, 95) + 1e-9)
    return x * ((1 - depth) + depth * np.clip(g, 0, 2.5))


def hand(rate, seed, sharp=1.0):
    r = np.random.default_rng(seed)
    ph = np.cumsum(rate * (1 + 2.5 * lp(r.standard_normal(N), 3, 1)) / SR) * 2 * np.pi
    return (0.5 + 0.5 * np.abs(np.sin(ph))) ** sharp


def pan_st(x, pan):
    th = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)], 1)


fol = np.zeros((N, 2))
lv, pn = activity(['pencil']); fol += pan_st(tooth_noise(700, 4200, 380, 0.9, 1) * hand(5, 2) * lv, pn * 0.55) * 0.28
lv, pn = activity(['light']); fol += pan_st(tooth_noise(1400, 5200, 500, 0.9, 3) * hand(7, 4) * lv, pn * 0.55) * 0.11
lv, pn = activity(['write']); fol += pan_st(tooth_noise(900, 4800, 450, 0.92, 5) * hand(10, 6, 1.6) * lv, pn * 0.55) * 0.27
lv, pn = activity(['color']); fol += pan_st(tooth_noise(320, 2600, 220, 0.75, 7) * hand(13, 8, 2.0) * lv, pn * 0.55) * 0.23
for e in EV:
    t, d, p = e['t'], e['d'], e.get('pan', 0)
    if e['type'] == 'tap':
        add(fol, hp(click(pitch=0.7 + rng.random() * 0.25, v=1.0), 1800) * 0.035, t, 1.0, p * 0.5)
    elif e['type'] in ('gesture', 'punch'):
        n = int(d * SR); x = lp(hp(rng.standard_normal(n), 150), 1300, 2)
        u = np.linspace(0, 1, n); env = np.sin(np.pi * u) ** 1.5
        g = np.stack([x * env, np.roll(x, 211) * env], 1) * (0.05 if e['type'] == 'gesture' else 0.07)
        i0 = int(t * SR); i1 = min(N, i0 + n); fol[i0:i1] += g[:i1 - i0]
    elif e['type'] == 'cut':
        add(fol, lp(whoosh(0.22, 1.0), 4000) * 0.07, t - 0.11, 1.0, 0)
    elif e['type'] == 'rain':     # light rain on paper: a hiss and scattered ticks
        n = int(d * SR); u = np.linspace(0, 1, n)
        env = np.minimum(1, u / 0.12) * np.minimum(1, (1 - u) / 0.15)
        x = bp(rng.standard_normal(n), 1500, 7000, 2) * env * 0.022
        add(fol, x, t, 1.0, 0)
        for k in range(90):
            tk = t + rng.uniform(0, d)
            add(fol, hp(click(pitch=1.4 + rng.random() * 0.8, v=1.0), 2500) * 0.02 * rng.uniform(0.3, 1), tk, 1.0, rng.uniform(-0.8, 0.8))
    elif e['type'] == 'channel':  # the slow redraw of the hole in the silence: a long, close pencil line
        n = int(d * SR); u = np.linspace(0, 1, n)
        x = tooth_noise(600, 3600, 300, 0.85, 21)[:n] * np.sin(np.pi * u) ** 0.6
        add(fol, x * 0.13, t, 1.0, 0.1)
# drips out of the drain (page: 16 drops, one every 0.19 s from CUE.drain[0], falling ~0.45 s before they read as a drop)
T8 = VO['start']['v08'] + 0.1
for i in range(16):
    tk = T8 + i * 0.19 + 0.08
    n = int(0.06 * SR); k = np.arange(n) / SR
    f = 1400 + 900 * np.exp(-k / 0.012) + rng.uniform(-150, 150)
    plip = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-k / 0.014)
    add(fol, plip * 0.05 * rng.uniform(0.6, 1), tk, 1.0, rng.uniform(-0.15, 0.15))
room = lp(rng.standard_normal(N), 420, 2) * 0.003
fol += np.stack([room, np.roll(room, 1013)], 1)

# ---------------- score: 92 bpm, G major, minor turn on the rust, silence, kalimba on "drain" ----------------
BEAT = 60 / 92; BAR = 4 * BEAT
CH = {
    'G': ([55, 59, 62, 66], 31, 38), 'Em7': ([52, 55, 59, 62], 40, 47), 'Cmaj7': ([55, 59, 60, 64], 36, 43),
    'D7sus': ([57, 60, 62, 67], 38, 45), 'Am7': ([57, 60, 64, 67], 33, 40), 'Bm7': ([54, 57, 62, 66], 35, 42),
    'Gmaj9': ([57, 59, 62, 66], 31, 38)}
CHART = ['G', 'Em7', 'Cmaj7', 'D7sus', 'G', 'Em7', 'Am7', 'Bm7', 'Am7', 'Am7', 'Cmaj7', 'G', 'Em7', 'Cmaj7', 'D7sus', 'Gmaj9', 'Gmaj9']
T_DRAIN = 26.47; T_BIG = 38.57
QUIET = [(22.85, T_DRAIN)]                      # the silence: room and the pencil only
quiet = lambda t: any(a <= t < b for a, b in QUIET)
ev = []
gpat = [[1, 3, 4, 6], [1, 3, 5, 6]]
for b, name in enumerate(CHART):
    t0 = b * BAR
    if t0 >= T_BIG - 0.05: break
    vo, root, fifth = CH[name]
    sparse = b in (0, 1)
    if b >= 4:
        for beat, p in ((0, root), (2, fifth)):
            t = t0 + beat * BEAT
            if quiet(t) or t >= T_BIG - 0.05: continue
            ev.append((t, 'jazz_bass', p, BEAT * 1.6, 0.62, -0.05, 0.95))
    for k in gpat[b % 2]:
        t = t0 + k / 2 * BEAT
        if t < 0.6 or quiet(t) or t >= T_BIG - 0.05 or (sparse and k not in (1, 4)): continue
        for j, p in enumerate(vo):
            ev.append((t + j * 0.011, 'guitar_nylon', p, 0.32, 0.34 + 0.06 * (k % 2), -0.18 + j * 0.06, 0.62))
for j, p in enumerate(CH['G'][0]):              # first strum under "Flip"
    ev.append((0.62 + j * 0.018, 'guitar_nylon', p, 1.0, 0.42, -0.18 + j * 0.06, 0.62))
for T, chord in [(T_DRAIN, 'Cmaj7'), (T_BIG, 'Gmaj9')]:   # landings: "drain" and "Big job."
    vo, root, _ = CH[chord]
    for j, p in enumerate([vo[0] - 12] + vo + [vo[1] + 12]):
        ev.append((T + 0.05 + j * 0.03, 'guitar_nylon', p, 2.2, 0.5, -0.25 + j * 0.08, 0.7))
    ev.append((T + 0.05, 'jazz_bass', root, 2.0, 0.7, 0, 1.0))
for i in range(int(FULL / (BEAT / 2))):
    t = i * BEAT / 2
    if t < 2 * BAR or quiet(t) or (T_DRAIN <= t < T_DRAIN + BAR) or t > T_BIG: continue
    ev.append((t, 'world_perc', 'egg_shaker_soft', 0.2, 0.2 + 0.1 * (i % 2), 0.3, 0.45))
# kalimba: "drain" is the first sound after the silence; one soft note per new idea
for t, p, v in [(T_DRAIN, 79, 0.55), (T_DRAIN + 0.33, 83, 0.4), (2.44, 74, 0.3), (11.52, 71, 0.3), (16.43, 69, 0.32), (18.85, 76, 0.3),
                (28.62, 74, 0.3), (29.66, 78, 0.3), (30.9, 79, 0.32), (34.17, 81, 0.32), (T_BIG, 79, 0.45), (T_BIG + 0.02, 83, 0.36), (40.4, 86, 0.3)]:
    ev.append((t, 'kalimba', p, 1.4, v, 0.25, 0.55))
S.seed(11)
music = S.render(ev, dur=FULL + 2.5, master=False)
music = S.room(music, size=0.3, mix=0.16)
i0 = int(round(FROM * SR)); music = music[i0:i0 + N]
if len(music) < N: music = np.vstack([music, np.zeros((N - len(music), 2))])
music *= np.clip((FULL - (tt + FROM)) / 2.0, 0, 1)[:, None] ** 1.3

# ---------------- narration ----------------
voice = np.zeros((N, 2)); speak = np.zeros(N)
for vid, st in VO['start'].items():
    x, sr = sf.read(os.path.join(HERE, 'voice', vid + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    x = resample_poly(x, SR, sr)
    x = hp(x, 80)
    x = compress(x / (np.abs(x).max() + 1e-9) * 0.6, thr=0.18, ratio=3.0)
    s = int(round((st - FROM) * SR))
    if s >= N or s + len(x) <= 0: continue
    a, b = max(0, s), min(N, s + len(x))
    voice[a:b] += np.stack([x[a - s:b - s]] * 2, 1)
    speak[max(0, s - int(0.15 * SR)):min(N, s + len(x) + int(0.25 * SR))] = 1
k = int(0.12 * SR); speak = np.convolve(speak, np.ones(k) / k, 'same')
# music gives way while someone speaks: a dip in 300 Hz-4 kHz and a general duck
mid = np.stack([bp(music[:, c], 300, 4000, 2) for c in (0, 1)], 1)
music = music - mid * (0.55 * speak)[:, None]
music *= (1 - 0.45 * speak)[:, None]
rms = lambda x, m: np.sqrt(np.mean(x[m] ** 2) + 1e-12)
on = speak > 0.5
vg = 10 ** (10 / 20) * rms(music.mean(1), on) / rms(voice.mean(1), voice.mean(1) != 0)
voice *= vg
fol_duck = (1 - 0.35 * speak)[:, None]
mix = voice + music + fol * fol_duck * 0.9

mix = np.stack([compress(mix[:, 0], thr=0.35, ratio=2.2), compress(mix[:, 1], thr=0.35, ratio=2.2)], 1)
if TO < FULL:
    f = np.clip((DUR - tt) / 0.35, 0, 1) ** 1.5; mix *= f[:, None]
mix = np.stack([limit(mix[:, 0]), limit(mix[:, 1])], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
print('mix', mix.shape, 'peak', round(float(np.abs(mix).max()), 3), '| voice vs music (speaking) dB', round(db(voice.mean(1)[on]) - db(music.mean(1)[on]), 1))
cr = S.credits(['guitar_nylon', 'jazz_bass', 'world_perc', 'kalimba'])
open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(cr) if isinstance(cr, list) else str(cr))
