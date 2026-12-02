"""Synthesized soundtrack (no samples, no recordings): soft drone bed, frame-drum hits, and our own short
Renaissance-style pipe-and-drum dance for the listen scene (an original tune, not a historic melody or recording)."""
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

# ---- bed: low D/A drone with slow soft pad (D dorian colours), 4 s per chord
def pipe(freq, dur, amp=0.25, vib=5.5, att=0.03):
    """wooden fife/recorder: fundamental + odd-ish harmonics, vibrato, breath noise"""
    m = int(SR * dur); x = np.arange(m) / SR
    f = freq * (1 + 0.006 * np.sin(2 * np.pi * vib * x) * np.minimum(1, x / 0.25))
    ph = 2 * np.pi * np.cumsum(f) / SR
    sig = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.22 * np.sin(3 * ph) + 0.06 * np.sin(5 * ph)
    br = rng.normal(0, 1, m); br = np.convolve(br, np.ones(6) / 6, 'same') * 0.05
    env = np.minimum(1, x / att) * np.minimum(1, (dur - x) / 0.06).clip(0, 1) * (0.85 + 0.15 * np.exp(-x * 6))
    return (sig + br) * env * amp
def tabor(amp=0.4, pitch=110):
    m = int(SR * 0.5); x = np.arange(m) / SR
    f = pitch + 60 * np.exp(-x * 30)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 8)
    snr = rng.normal(0, 1, m) * np.exp(-x * 18) * 0.35
    return (body + snr) * amp
def drone(freqs, dur, amp=0.1):
    m = int(SR * dur); x = np.arange(m) / SR; sig = np.zeros(m)
    for f in freqs:
        ph = 2 * np.pi * f * x
        sig += np.sin(ph) + 0.4 * np.sin(2 * ph + 0.3) + 0.2 * np.sin(3 * ph)
    env = np.minimum(1, x / 1.0) * np.minimum(1, (dur - x) / 1.0).clip(0, 1) * (1 + 0.08 * np.sin(2 * np.pi * 0.2 * x))
    return sig * env * amp / len(freqs)

CH = [[50, 57, 62], [48, 55, 60], [50, 57, 62], [45, 52, 57]]   # Dm5 - C5 - Dm5 - Am5 (open fifths)
bed = np.zeros(n); at = 0.0; i = 0
while at < TOTAL:
    place(bed, pad([hz(m) for m in CH[i % 4]], 4.6, 0.12, 1.0), at)
    place(bed, drone([hz(38), hz(45)], 4.6, 0.10), at)
    at += 4.0; i += 1
bed *= 0.55

def word_at(sid, w, nth=0):
    hits = [t for x, t in [x for x in T if x['id'] == sid][0]['words'] if x.lower().strip('.,?!').startswith(w)]
    return starts[sid] + (hits[nth] if hits else 1.0)

# soft tabor pulse under the "dancing" scenes (spread, plan stage section, backfire crowd)
for sid, a in (('spread', .45), ('backfire', .5)):
    at = starts[sid] + 1.0; end = starts[sid] + min(DUR[sid] - 1.5, 14); k = 0
    while at < end:
        place(bed, tabor(0.16 * a if k % 2 else 0.24 * a, 120 if k % 2 else 95), at)
        at += 0.5; k += 1
at = word_at('plan', 'pay'); end = word_at('plan', 'think'); k = 0
while at < end:
    place(bed, tabor(0.13 if k % 2 else 0.2, 120 if k % 2 else 95), at); at += 0.5; k += 1
# stings: band hit in the hook, backfire thud, ban stop
for j in range(3): place(bed, tabor(0.5, 90), word_at('hook', 'hire') + 0.4 + j * 0.18)
place(bed, kick(0.6), word_at('backfire', 'backfires'))
place(bed, tabor(0.6, 80), word_at('backfire', 'banned'))
for j, m_ in enumerate((74, 78, 81)):
    place(bed, pipe(hz(m_), 1.2, 0.08), word_at('shrine', 'red') + j * 0.12)

# ---- narration + ducking
vo = np.zeros(n)
for s in T:
    a, sr = sf.read(os.path.join(P, 'audio', s['id'] + '.mp3'), always_2d=False)
    if a.ndim > 1: a = a.mean(1)
    if sr != SR: a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    place(vo, a, starts[s['id']] + s['head'])
env = np.convolve(np.abs(vo), np.ones(SR // 5) / (SR // 5), 'same')
bed *= 1 - 0.6 * np.minimum(1, env / 0.05)

# ---- listen piece: our own 9-bar pipe-and-drum dance, 120 bpm, D dorian, with drone
L = [s for s in T if s['id'] == 'listen'][0]
L0 = starts['listen'] + L['head'] + L['voice'] + 0.8
beat = 0.5
MEL = [  # (beat offset in bar, midi, beats) -- original melody
    [(0, 74, 1), (1, 76, .5), (1.5, 77, .5), (2, 79, 1), (3, 77, .5), (3.5, 76, .5)],
    [(0, 74, 1), (1, 72, 1), (2, 69, 2)],
    [(0, 74, 1), (1, 76, .5), (1.5, 77, .5), (2, 79, .5), (2.5, 81, .5), (3, 79, 1)],
    [(0, 77, 1), (1, 76, 1), (2, 74, 2)],
    [(0, 81, 1), (1, 79, .5), (1.5, 77, .5), (2, 79, 1), (3, 76, 1)],
    [(0, 77, .5), (0.5, 76, .5), (1, 74, 1), (2, 72, 1), (3, 76, 1)],
    [(0, 74, 1), (1, 76, .5), (1.5, 77, .5), (2, 79, .5), (2.5, 77, .5), (3, 76, 1)],
    [(0, 72, 1), (1, 76, 1), (2, 74, 2)],
    [(0, 74, 3)],
]
piece = np.zeros(int(SR * (len(MEL) * 4 * beat + 4))); MARKS = []
place(piece, drone([hz(50), hz(57)], len(MEL) * 4 * beat + 1.0, 0.16), 0.3)
for b, bar in enumerate(MEL):
    b0 = 0.3 + b * 4 * beat
    if b < len(MEL) - 1:
        for q, (off, acc) in enumerate(((0, 1), (1, .6), (1.5, .45), (2, .85), (3, .6), (3.5, .45))):
            place(piece, tabor(0.34 * acc, 95 if off in (0, 2) else 125), b0 + off * beat)
    else:
        place(piece, tabor(0.45, 90), b0)
    for off, m_, d in bar:
        place(piece, pipe(hz(m_), d * beat * 0.92 + 0.05, 0.26), b0 + off * beat)
        MARKS.append([round(L0 + b0 + off * beat, 2), round(d * beat, 2), m_])
piece = reverb(piece, 0.35)
place(bed, piece * 1.1, L0)
json.dump({'listen_music_start': L0, 'notes': MARKS, 'listen_scene_start': starts['listen'], 'beat': beat}, open(os.path.join(P, 'music_cue.json'), 'w'))

mix = reverb(bed, 0.2) + vo
fi = int(SR * 0.5); mix[:fi] *= np.linspace(0, 1, fi)
fo = int(SR * 2.5); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-9, np.max(np.abs(mix))) / 0.89
sf.write(os.path.join(P, 'mix.wav'), mix.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(P, 'mix.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', os.path.join(P, 'mix.m4a')], check=True)
print('mix', round(TOTAL, 1), 's, piece len', round(len(MEL) * 4 * beat, 1))
