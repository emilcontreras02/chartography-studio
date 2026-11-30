"""Synthesized soundtrack (no samples, no recordings): 80s-style analog/FM pads, tape clicks, radio static,
and our own short DX7-style FM piece for the listen scene (an original tune, NOT the Fex song)."""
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

# ---- bed: slow minor pad progression Am - F - C - Em (4 s per chord)
CH = [[57, 60, 64], [53, 57, 60], [48, 55, 60], [52, 55, 59]]
bed = np.zeros(n); at = 0.0; i = 0
while at < TOTAL:
    place(bed, pad([hz(m) for m in CH[i % 4]] + [hz(CH[i % 4][0] - 12)], 4.6, 0.16, 1.0), at)
    at += 4.0; i += 1
bed *= 0.55

# FM arpeggio pulse under the investigation scenes
ARP = [0, 7, 12, 7]
for sid, a in (('viral', .05), ('suspects', .045), ('found', .06)):
    at = starts[sid] + 0.8; end = starts[sid] + DUR[sid] - 1.0; k = 0
    while at < end:
        root = CH[int(at // 4.0) % 4][0]
        place(bed, fm(hz(root + 12 + ARP[k % 4]), 0.2, a, 2.0, 1.5, 10, 9), at)
        at += 0.25; k += 1

# soft drum machine pulse in found + after
for sid, a in (('found', .5), ('after', .7)):
    at = starts[sid] + 1.0; end = starts[sid] + DUR[sid] - 1.5; k = 0
    while at < end:
        if k % 4 == 0: place(bed, kick(0.22 * a), at)
        if k % 4 == 2: place(bed, snare(0.12 * a), at)
        place(bed, hat(0.05 * a), at + 0.25)
        at += 0.5; k += 1

def word_at(sid, w, nth=0):
    hits = [t for x, t in [x for x in T if x['id'] == sid][0]['words'] if x.lower().strip('.,?!').startswith(w)]
    return starts[sid] + (hits[nth] if hits else 1.0)

# tape-deck clicks + hiss in the tape scene; radio static
place(bed, click(0.5), word_at('tape', 'record'))
place(bed, click(0.35), word_at('tape', 'record') + 0.18)
i0, i1 = seg('tape'); m = i1 - i0
bed[i0:i1] += rng.normal(0, 1, m) * 0.006 * fadewin(m, 1.5)
for sid, w in (('tape', 'radio'), ('viral', 'plays')):
    mm = int(SR * 2.2); x = np.arange(mm) / SR
    place(bed, rng.normal(0, 1, mm) * 0.035 * fadewin(mm, 0.4) * (0.6 + 0.4 * np.sin(2 * np.pi * 4 * x)), word_at(sid, w))
# discovery sting
for j, m_ in enumerate((69, 72, 76, 81)):
    place(bed, fm(hz(m_), 1.6, 0.16, 3.5, 3.0, 3, 1.6), word_at('found', 'song', 0) + j * 0.09)

# ---- narration + ducking
vo = np.zeros(n)
for s in T:
    a, sr = sf.read(os.path.join(P, 'audio', s['id'] + '.mp3'), always_2d=False)
    if a.ndim > 1: a = a.mean(1)
    if sr != SR: a = np.interp(np.arange(0, len(a), sr / SR), np.arange(len(a)), a)
    place(vo, a, starts[s['id']] + s['head'])
env = np.convolve(np.abs(vo), np.ones(SR // 5) / (SR // 5), 'same')
bed *= 1 - 0.6 * np.minimum(1, env / 0.05)

# ---- listen piece: original 8-bar tune, 112 bpm, FM bells + FM bass + pad + drum machine
L = [s for s in T if s['id'] == 'listen'][0]
L0 = starts['listen'] + L['head'] + L['voice'] + 0.8
beat = 60 / 112
PROG = [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]] * 2   # Am F C G (x2)
MEL = [  # (beat offset in bar, midi, beats)  -- our own melody
    [(0, 76, 1.5), (1.5, 74, .5), (2, 72, 1), (3, 71, 1)],
    [(0, 72, 1.5), (1.5, 69, .5), (2, 72, 2)],
    [(0, 79, 1), (1, 76, 1), (2, 74, .5), (2.5, 72, .5), (3, 74, 1)],
    [(0, 71, 3), (3, 74, 1)],
    [(0, 76, 1.5), (1.5, 79, .5), (2, 81, 1), (3, 79, 1)],
    [(0, 77, 1.5), (1.5, 76, .5), (2, 72, 2)],
    [(0, 74, 1), (1, 76, 1), (2, 79, 1), (3, 74, 1)],
    [(0, 76, 4)],
]
piece = np.zeros(int(SR * (8 * 4 * beat + 4))); MARKS = []
for b, ch in enumerate(PROG):
    b0 = 0.3 + b * 4 * beat
    place(piece, pad([hz(m) for m in ch[1:]], 4 * beat + 0.4, 0.22, 0.25), b0)
    for e in range(8):   # bass eighths
        place(piece, fm(hz(ch[0] - 12 + (12 if e % 2 else 0)), beat * 0.45, 0.32, 1.0, 3.0, 12, 6), b0 + e * beat / 2)
    for q in range(4):
        if q % 2 == 0: place(piece, kick(0.4), b0 + q * beat)
        else: place(piece, snare(0.24), b0 + q * beat)
        place(piece, hat(0.08), b0 + q * beat + beat / 2)
    for off, m_, d in MEL[b]:
        place(piece, fm(hz(m_), d * beat + 0.6, 0.3, 3.5, 3.5, 3.5, 1.4), b0 + off * beat)
        MARKS.append([round(L0 + b0 + off * beat, 2), round(d * beat, 2), m_])
piece = reverb(piece, 0.45)
place(bed, piece * 1.1, L0)
json.dump({'listen_music_start': L0, 'notes': MARKS, 'listen_scene_start': starts['listen'], 'beat': beat}, open(os.path.join(P, 'music_cue.json'), 'w'))

mix = reverb(bed, 0.2) + vo
fi = int(SR * 0.5); mix[:fi] *= np.linspace(0, 1, fi)
fo = int(SR * 2.5); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-9, np.max(np.abs(mix))) / 0.89
sf.write(os.path.join(P, 'mix.wav'), mix.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(P, 'mix.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11',
                '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', os.path.join(P, 'mix.m4a')], check=True)
print('mix', round(TOTAL, 1), 's, piece len', round(8 * 4 * beat, 1))
