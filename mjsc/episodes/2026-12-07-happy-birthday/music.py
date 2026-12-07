"""Synthesized soundtrack (no samples, no recordings): playful major e-piano/music-box bed, thud/ding sfx,
and our own synth recreation of the public-domain 1893 Hill sisters melody (Good Morning to All / Happy Birthday) for the listen scene."""
import json, os, subprocess
import numpy as np, soundfile as sf

P = os.path.dirname(os.path.abspath(__file__))
SR = 44100
T = json.load(open(os.path.join(P, 'timing.json')))
starts, t = {}, 0.0
for s in T:
    starts[s['id']] = t; t += s['dur']
TOTAL = t
DUR = {s['id']: s['dur'] for s in T}
rng = np.random.default_rng(7)
n = int(SR * TOTAL); tt = np.arange(n) / SR

def place(track, sig, at):
    i = int(at * SR); j = min(len(track), i + len(sig))
    if 0 <= i < len(track): track[i:j] += sig[:j - i]

def reverb(x, wet=0.3):
    out = x.copy()
    for d, g in ((0.029, .5), (0.043, .44), (0.061, .38), (0.089, .32), (0.131, .26), (0.197, .19), (0.293, .13), (0.41, .08), (0.57, .05)):
        k = int(SR * d); out[k:] += g * wet * x[:-k] * 2
    return out

def seg(sid): return int(starts[sid] * SR), int((starts[sid] + DUR[sid]) * SR)
def fadewin(m, f=1.5):
    k = np.arange(m); return np.minimum(1, np.minimum(k, m - k) / (SR * f))
def hz(m): return 440 * 2 ** ((m - 69) / 12)

def fm(freq, dur, amp=0.4, ratio=1.0, index=2.0, idecay=4.0, adecay=1.5, att=0.004):
    """two-operator FM voice (DX7-style): modulator index decays -> bright attack, mellow tail"""
    m = int(SR * dur); x = np.arange(m) / SR
    I = index * np.exp(-x * idecay)
    mod = np.sin(2 * np.pi * freq * ratio * x)
    sig = np.sin(2 * np.pi * freq * x + I * mod)
    env = np.minimum(1, x / att) * np.exp(-x * adecay) * np.minimum(1, (dur - x) / 0.05).clip(0, 1)
    return sig * env * amp

def pad(freqs, dur, amp=0.1, att=1.2):
    m = int(SR * dur); x = np.arange(m) / SR; sig = np.zeros(m)
    for f in freqs:
        for det in (-0.006, 0, 0.006):
            ph = 2 * np.pi * f * (1 + det) * x
            sig += (2 * ((ph / (2 * np.pi)) % 1) - 1) * 0.3   # saw
    # crude low-pass
    k = 18; sig = np.convolve(sig, np.ones(k) / k, 'same')
    env = np.minimum(1, x / att) * np.minimum(1, (dur - x) / att).clip(0, 1)
    return sig * env * amp / len(freqs)

def kick(amp=0.5):
    m = int(SR * 0.4); x = np.arange(m) / SR
    f = 50 + 110 * np.exp(-x * 35)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 9) * amp
def snare(amp=0.3):
    m = int(SR * 0.35); x = np.arange(m) / SR
    nz = rng.normal(0, 1, m) * np.exp(-x * 14)
    tone = np.sin(2 * np.pi * 190 * x) * np.exp(-x * 25)
    return (nz * 0.6 + tone * 0.5) * amp
def hat(amp=0.08):
    m = int(SR * 0.06); x = np.arange(m) / SR
    nz = rng.normal(0, 1, m); nz = nz - np.convolve(nz, np.ones(4) / 4, 'same')
    return nz * np.exp(-x * 70) * amp
def click(amp=0.4):
    m = int(SR * 0.05); x = np.arange(m) / SR
    return (rng.normal(0, 1, m) * np.exp(-x * 120) + np.sin(2 * np.pi * 900 * x) * np.exp(-x * 80)) * amp


def bass(freq, dur, amp=0.3):
    m = int(SR * dur); x = np.arange(m) / SR
    sig = np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(4 * np.pi * freq * x)
    env = np.minimum(1, x / 0.01) * np.exp(-x * 2.5) * np.minimum(1, (dur - x) / 0.05).clip(0, 1)
    return sig * env * amp
def epiano(freqs, dur, amp=0.12):
    out = np.zeros(int(SR * dur))
    for f in freqs:
        out += fm(f, dur, amp / len(freqs) * 2.2, ratio=1.0, index=1.6, idecay=5, adecay=0.9)
    return out
def ding(amp=0.3):
    return fm(hz(88), 0.9, amp, ratio=3.5, index=3, idecay=6, adecay=4) + fm(hz(93), 0.9, amp * 0.6, ratio=3.5, index=2, idecay=6, adecay=4)
def thud(amp=0.5):
    m = int(SR * 0.25); x = np.arange(m) / SR
    return (np.sin(2 * np.pi * (70 + 60 * np.exp(-x * 30)) * x) * np.exp(-x * 18) + rng.normal(0, 1, m) * np.exp(-x * 60) * 0.4) * amp
def word_at(sid, w, nth=0):
    hits = [t for x, t in [x for x in T if x['id'] == sid][0]['words'] if x.lower().strip(".,?!'").startswith(w)]
    return starts[sid] + (hits[nth] if hits else 1.0)

# ---- bed: light, playful major e-piano, C - Am - F - G (2.4 s per chord), soft pulse
CH = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]
BS = [36, 33, 29, 31]
bed = np.zeros(n); at = 0.0; i = 0
while at < TOTAL:
    c = i % 4
    place(bed, epiano([hz(m) for m in CH[c]], 2.5, 0.09), at)
    place(bed, epiano([hz(m + 12) for m in CH[c][1:3]], 0.8, 0.035), at + 1.2)
    place(bed, bass(hz(BS[c]), 1.1, 0.22), at); place(bed, bass(hz(BS[c] + 7), 0.6, 0.12), at + 1.2)
    place(bed, kick(0.09), at); place(bed, kick(0.06), at + 1.2)
    for q in range(4): place(bed, hat(0.025 if q % 2 else 0.04), at + q * 0.6 + 0.3)
    at += 2.4; i += 1
bed *= 0.6
# sfx
place(bed, ding(0.22), word_at('hook', 'million') + 0.3)
place(bed, thud(0.55), word_at('hook', 'fought') + 0.3)
place(bed, ding(0.2), word_at('copyright', 'registered') + 0.4)
place(bed, ding(0.25), word_at('copyright', 'twenty') + 0.5)
place(bed, ding(0.22), word_at('money', 'million') + 0.3)
place(bed, thud(0.55), word_at('lawsuit', 'sued') + 0.3)
for j in range(2): place(bed, thud(0.7), word_at('ruling', 'conclusion') + 0.8 + j * 0.25)
place(bed, ding(0.25), word_at('settle', 'fourteen') + 0.4)
place(bed, ding(0.28), word_at('settle', 'public') + 0.5)

# ---- narration + ducking
vo = np.zeros(n)
for s in T:
    a, sr = sf.read(os.path.join(P, 'audio', s['id'] + '.mp3'), always_2d=False)
    if a.ndim > 1: a = a.mean(1)
    if sr != SR: a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    place(vo, a, starts[s['id']] + s['head'])
env = np.convolve(np.abs(vo), np.ones(SR // 5) / (SR // 5), 'same')
bed *= 1 - 0.6 * np.minimum(1, env / 0.05)

# ---- listen piece: our synth recreation of Mildred Hill's 1893 melody (public domain), F major, 3/4, music box + e-piano waltz
L = [s for s in T if s['id'] == 'listen'][0]
L0 = starts['listen'] + L['head'] + L['voice'] + 0.6
beat = 0.56
# (beat offset, midi, beats) - pickup + 8 bars
MEL = [(0, 60, .75), (.75, 60, .25), (1, 62, 1), (2, 60, 1), (3, 65, 1), (4, 64, 2),
       (6, 60, .75), (6.75, 60, .25), (7, 62, 1), (8, 60, 1), (9, 67, 1), (10, 65, 2),
       (12, 60, .75), (12.75, 60, .25), (13, 72, 1), (14, 69, 1), (15, 65, 1), (16, 64, 1), (17, 62, 1.6),
       (18.6, 70, .6), (19.2, 70, .3), (19.5, 69, 1), (20.5, 65, 1), (21.5, 67, 1), (22.5, 65, 3)]
# chords per bar start (beat, root-position triad midi, bass)
CHD = [(1, [53, 57, 60], 41), (4, [48, 52, 55, 58], 36), (7, [48, 52, 55, 58], 36), (10, [53, 57, 60], 41),
       (13, [58, 62, 65], 46), (16, [53, 57, 60], 41), (19.5, [48, 52, 55, 58], 36), (22.5, [53, 57, 60, 65], 41)]
plen = 26.5 * beat
piece = np.zeros(int(SR * (plen + 4))); MARKS = []
for ci, (b0, ch, bs) in enumerate(CHD):
    nb = (CHD[ci + 1][0] if ci + 1 < len(CHD) else b0 + 3) - b0
    place(piece, bass(hz(bs), beat * 1.2, 0.3), 0.2 + b0 * beat)
    q = 1
    while q < nb - 0.01:   # oom-pah-pah
        place(piece, epiano([hz(m) for m in ch], beat * 0.9, 0.09), 0.2 + (b0 + q) * beat); q += 1
    if ci == len(CHD) - 1: place(piece, epiano([hz(m) for m in ch], beat * 3.5, 0.14), 0.2 + b0 * beat)
for off, m_, d in MEL:
    dur = d * beat * 0.95 + 0.15
    place(piece, fm(hz(m_ + 12), dur, 0.10, ratio=3.5, index=1.8, idecay=5, adecay=1.6), 0.2 + off * beat)   # music box
    place(piece, fm(hz(m_), dur, 0.09, ratio=1.0, index=1.2, idecay=4, adecay=1.0), 0.2 + off * beat)        # e-piano double
    MARKS.append([round(L0 + 0.2 + off * beat, 2), round(d * beat, 2), m_])
piece = reverb(piece, 0.35)
place(bed, piece * 1.15, L0)
json.dump({'listen_music_start': L0, 'notes': MARKS, 'listen_scene_start': starts['listen'], 'beat': beat}, open(os.path.join(P, 'music_cue.json'), 'w'))

mix = reverb(bed, 0.2) + vo
fi = int(SR * 0.5); mix[:fi] *= np.linspace(0, 1, fi)
fo = int(SR * 2.5); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-9, np.max(np.abs(mix))) / 0.89
sf.write(os.path.join(P, 'mix.wav'), mix.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(P, 'mix.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', os.path.join(P, 'mix.m4a')], check=True)
print('mix', round(TOTAL, 1), 's, piece len', round(plen, 1))
