"""ASR + speech spans for every clip in edl.json -> analysis.json
edl.json: list of {id, key, cut, line, speaker, scene, opener, end}
"""
import json, subprocess, sys, os, numpy as np
import sherpa_onnx

M = '/home/claude/ep4/sherpa-onnx-whisper-small'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=f'{M}/small-encoder.int8.onnx', decoder=f'{M}/small-decoder.int8.onnx',
    tokens=f'{M}/small-tokens.txt', language='tl', task='transcribe', num_threads=2)

def wav(path, t0, t1):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t0), '-to', str(t1), '-i', path, '-ac', '1', '-ar', '16000',
                        '-f', 's16le', '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.int16).astype(np.float32) / 32768

def spans(a, sr=16000, win=0.05, thr=None):
    n = int(sr * win)
    e = np.array([np.sqrt(np.mean(a[i:i + n] ** 2) + 1e-12) for i in range(0, len(a) - n, n)])
    if thr is None:
        thr = max(0.02, np.percentile(e, 30) * 3)
    on = e > thr
    out = []; s = None
    for i, v in enumerate(on):
        t = i * win
        if v and s is None: s = t
        if not v and s is not None:
            if t - s > 0.25: out.append([round(s, 2), round(t, 2)])
            s = None
    if s is not None: out.append([round(s, 2), round(len(on) * win, 2)])
    # merge gaps < 0.35
    m = []
    for x in out:
        if m and x[0] - m[-1][1] < 0.35: m[-1][1] = x[1]
        else: m.append(x)
    return m

edl = json.load(open('edl.json'))
res = {}
for c in edl:
    p = f"clips/{c['key']}.mp4"
    a = wav(p, 0, 14)
    st = rec.create_stream(); st.accept_waveform(16000, a); rec.decode_stream(st)
    sp = spans(a)
    res[c['id']] = dict(asr=st.result.text.strip(), spans=sp)
    print(c['id'], c['key'], c['cut'], sp, '|', st.result.text.strip(), '|| want:', c['line'], flush=True)
json.dump(res, open('analysis.json', 'w'), ensure_ascii=False, indent=1)
