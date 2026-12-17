"""Build Muling Nabuhay Ep 4 from clips/ + edl.json + analysis.json -> final.mp4
edl.json entries: id, key, cut, s0 (optional), line, speaker, scene, opener, end, crop (zoom factor, optional),
                  blur (list of [x,y,w,h] boxes to soften, optional), drop (list of [t0,t1] caption-free ranges, optional)
"""
import json, subprocess, os, re, math, numpy as np, cv2, sys
W, H, FPS, SR = 1080, 1920, 24, 48000
os.makedirs('render', exist_ok=True)
edl = json.load(open('edl.json'))
ana = json.load(open('analysis.json'))
ALPHA = np.load('wm_alpha.npy') if os.path.exists('wm_alpha.npy') else None   # float32 (h,w) at WM_XY
WM_XY = (840, 1680)
WMASK = cv2.dilate((ALPHA > 0.03).astype(np.uint8) * 255, np.ones((7, 7), np.uint8)) if ALPHA is not None else None
ONLY = sys.argv[1:]
HITS = {'c01', 'c08', 'c21', 'c25', 'c28', 'c35', 'c42'}
TENSE = {'c22', 'c23', 'c24'}

def sh(cmd):
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-2000:]); raise SystemExit(cmd)
    return r.stdout

def unblend(fr):
    if ALPHA is None: return fr
    x, y = WM_XY; h, w = ALPHA.shape
    roi = fr[y:y + h, x:x + w].astype(np.float32)
    a = ALPHA[..., None]
    fixed = (roi - 255 * a) / np.maximum(1 - a, 0.05)
    fixed = np.clip(fixed, 0, 255)
    # soften the rim where the estimate is least exact
    rim = cv2.GaussianBlur((ALPHA > 0.02).astype(np.float32), (0, 0), 1.5)
    rim = np.clip(rim * (1 - rim) * 4, 0, 1)[..., None]
    blur = cv2.GaussianBlur(fixed, (0, 0), 3)
    fixed = fixed * (1 - rim) + blur * rim
    fr[y:y + h, x:x + w] = fixed.astype(np.uint8)
    return fr

def render_clip(c, idx):
    out = f"render/{idx:02d}_{c['id']}.mp4"
    if ONLY and c['id'] not in ONLY and os.path.exists(out): return out
    src = f"clips/{c['key']}.mp4"
    s0 = c.get('s0', 0 if c['opener'] else 2 / FPS)
    t1 = c['cut']
    nfr = int(round((t1 - s0) * FPS))
    z = c.get('crop', 1.0)
    vf = f"fps={FPS},scale={W}:{H}"
    if z != 1.0:
        cw, ch = int(W / z) // 2 * 2, int(H / z) // 2 * 2
        cx = int((W - cw) * c.get('cx', 0.5))
        cy = int((H - ch) * c.get('cy', 0.0))
        vf += f",crop={cw}:{ch}:{cx}:{cy},scale={W}:{H}"
    dec = subprocess.Popen(f"ffmpeg -v error -ss {s0} -i {src} -frames:v {nfr} -vf {vf} -f rawvideo -pix_fmt bgr24 -",
                           shell=True, stdout=subprocess.PIPE)
    fade_in = c.get('fade_in', False); fade_out = c['end']
    enc = subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - "
                           f"-c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p tmp_v.mp4", shell=True, stdin=subprocess.PIPE)
    fl = int(0.33 * FPS)
    for i in range(nfr):
        b = dec.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        fr = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
        if z == 1.0 and ALPHA is not None:
            x, y = WM_XY; h, w = ALPHA.shape
            roi = np.ascontiguousarray(fr[y:y + h, x:x + w])
            fx = cv2.inpaint(roi, WMASK, 5, cv2.INPAINT_TELEA)
            if c.get('wmclone'):
                dx = c['wmclone']
                srcp = fr[y:y + h, x + dx:x + dx + w].astype(np.float32)
                big = cv2.dilate((WMASK > 0).astype(np.uint8), np.ones((25, 25), np.uint8)).astype(np.float32)
                mm = cv2.GaussianBlur(big, (0, 0), 5)[..., None]
                fx = (roi * (1 - mm) + srcp * mm).astype(np.uint8)
            fr[y:y + h, x:x + w] = fx
        if False:
            x, y = WM_XY; h, w = ALPHA.shape
            roi = fr[y:y + h, x:x + w]
            m = cv2.GaussianBlur(cv2.dilate((ALPHA > 0.02).astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32), (0, 0), 4)[..., None]
            bl = cv2.GaussianBlur(roi, (0, 0), 7)
            fr[y:y + h, x:x + w] = (roi * (1 - m) + bl * m).astype(np.uint8)
        for (bx, by, bw, bh) in c.get('blur', []):
            reg = fr[by:by + bh, bx:bx + bw]
            m = np.zeros(reg.shape[:2], np.float32); cv2.rectangle(m, (8, 8), (bw - 8, bh - 8), 1, -1)
            m = cv2.GaussianBlur(m, (0, 0), 6)[..., None]
            fr[by:by + bh, bx:bx + bw] = (reg * (1 - m) + cv2.GaussianBlur(reg, (0, 0), 9) * m).astype(np.uint8)
        g = 1.0
        if fade_out and i >= nfr - fl: g = (nfr - 1 - i) / fl
        if fade_in and i < fl: g = min(g, i / fl)
        if g < 1: fr = (fr * max(g, 0)).astype(np.uint8)
        enc.stdin.write(fr.tobytes())
    enc.stdin.close(); enc.wait(); dec.wait()
    # audio, padded/trimmed to exactly nfr frames
    nsamp = nfr * SR // FPS
    sh(f"ffmpeg -v error -y -ss {s0} -i {src} -t {t1 - s0} -vn -ac 2 -ar {SR} -f f32le tmp_a.raw")
    a = np.fromfile('tmp_a.raw', np.float32).reshape(-1, 2)
    a = a[:nsamp] if len(a) >= nsamp else np.vstack([a, np.zeros((nsamp - len(a), 2), np.float32)])
    if c.get('mute'): a[:] = 0
    fs = int(0.03 * SR); a[:fs] *= np.linspace(0, 1, fs)[:, None]; a[-fs:] *= np.linspace(1, 0, fs)[:, None]
    if fade_out:
        fsl = int(0.33 * SR); a[-fsl:] *= np.linspace(1, 0, fsl)[:, None]
    a.astype(np.float32).tofile('tmp_a.raw')
    sh(f"ffmpeg -v error -y -i tmp_v.mp4 -f f32le -ar {SR} -ac 2 -i tmp_a.raw -c:v copy -c:a pcm_s16le -shortest {out.replace('.mp4', '.mov')}")
    os.replace(out.replace('.mp4', '.mov'), out)
    return out

def end_card(text, secs=4):
    out = 'render/99_end.mp4'
    sh(f"ffmpeg -v error -y -f lavfi -i color=black:s={W}x{H}:r={FPS}:d={secs} -f lavfi -i anullsrc=r={SR}:cl=stereo -t {secs} "
       f"-vf \"drawtext=fontfile='/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf':text='{text}':"
       f"fontcolor=0xFFD34E:fontsize=110:x=(w-tw)/2:y=(h-th)/2:alpha='min(1,t/0.8)'\" -c:v libx264 -crf 17 -pix_fmt yuv420p -c:a pcm_s16le -f mov {out}.mov")
    os.replace(out + '.mov', out)
    return out

def wrap(s, n=26):
    words = s.split(); lines = ['']
    for w in words:
        if len(lines[-1]) + len(w) + 1 > n and lines[-1]: lines.append(w)
        else: lines[-1] = (lines[-1] + ' ' + w).strip()
    if len(lines) > 2:  # rebalance into 2 lines
        half = len(s) // 2; cut = s.rfind(' ', 0, half + 6)
        lines = [s[:cut], s[cut + 1:]]
    return r'\N'.join(lines)

def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"

# ---- render clips
files = []; starts = []; t = 0.0
for i, c in enumerate(edl):
    f = render_clip(c, i); files.append(f)
    d = float(sh(f"ffprobe -v error -show_entries format=duration -of csv=p=0 {f}"))
    starts.append(t); c['_dur'] = d; t += d
files.append(end_card('WAKAS')); total = t + 4
open('concat.txt', 'w').write(''.join(f"file '{f}'\n" for f in files))
sh("ffmpeg -v error -y -f concat -safe 0 -i concat.txt -c:v copy -c:a pcm_s16le joined.mov")

# ---- captions
sty = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\n"
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
       "Style: Sub,Montserrat Medium,64,&H004ED3FF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,4.5,1,2,60,60,470,1\n"
       "Style: Title,Montserrat ExtraBold,80,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,6,2,8,60,60,70,1\n"
       "Style: Tag,Montserrat ExtraBold,52,&H00000000,&H000000FF,&H004ED3FF,&H004ED3FF,0,0,0,0,100,100,2,0,3,10,0,8,60,60,385,1\n\n"
       "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
ev = []
ev.append(f"Dialogue: 1,{ts(0.3)},{ts(6.5)},Title,,0,0,0,,{{\\fad(400,500)}}MULING NABUHAY\\NSA KATAWAN NG\\NMASAMANG BATUGAN")
ev.append(f"Dialogue: 1,{ts(0.6)},{ts(6.5)},Tag,,0,0,0,,{{\\fad(400,500)}} EPISODE 4 ")
for c, st in zip(edl, starts):
    if not c['line']: continue
    s0 = c.get('s0', 0 if c['opener'] else 2 / FPS)
    sp = [x for x in ana[c['id']]['spans'] if x[1] > s0 + 0.05 and x[0] < c['cut'] - 0.05]
    sp = [[max(a, s0), min(b, c['cut'])] for a, b in sp]
    for d0, d1 in c.get('drop', []):
        sp = [[a, b] for a, b in sp if not (a >= d0 and b <= d1)]
    if c.get('span'): sp = [c['span']]
    if not sp: print('NO SPEECH', c['id']); continue
    a0, a1 = sp[0][0], sp[-1][1]
    sents = [x.strip() for x in re.split(r'(?<=[.!?…])\s+', c['line']) if x.strip()]
    if c.get('sents'):
        for k, (x, (q0, q1)) in enumerate(zip(sents, c['sents'])):
            b0 = st + max(q0, s0) - s0; b1 = min(st + q1 - s0 + 0.3, st + c['_dur'] - 0.05)
            if k + 1 < len(c['sents']): b1 = min(b1, st + c['sents'][k + 1][0] - s0)
            ev.append(f"Dialogue: 0,{ts(b0)},{ts(b1)},Sub,,0,0,0,,{wrap(x)}")
        continue
    if len(sents) > 1 and len(sp) >= len(sents):
        gaps = sorted(range(len(sp) - 1), key=lambda i: sp[i + 1][0] - sp[i][1], reverse=True)[:len(sents) - 1]
        cuts_ = sorted(gaps); bounds = []; prev = 0
        for g in cuts_ + [len(sp) - 1]:
            bounds.append((sp[prev][0], sp[g][1])); prev = g + 1
        for k, (x, (q0, q1)) in enumerate(zip(sents, bounds)):
            b0 = st + q0 - s0
            b1 = (st + bounds[k + 1][0] - s0) if k + 1 < len(bounds) else min(st + q1 - s0 + 0.35, st + c['_dur'] - 0.05)
            ev.append(f"Dialogue: 0,{ts(b0)},{ts(b1)},Sub,,0,0,0,,{wrap(x)}")
        continue
    L = sum(len(x) for x in sents); tt = a0
    for x in sents:
        dd = (a1 - a0) * len(x) / L
        b0 = st + tt - s0; b1 = st + tt - s0 + dd + (0.35 if x == sents[-1] else 0.05)
        b1 = min(b1, st + c['_dur'] - 0.05)
        ev.append(f"Dialogue: 0,{ts(b0)},{ts(b1)},Sub,,0,0,0,,{wrap(x)}")
        tt += dd
open('subs.ass', 'w').write(sty + '\n'.join(ev) + '\n')

# ---- drama sound design (no music bed): whooshes on scene changes, low hits on key beats
n = int(total * SR); pad = np.zeros(n, np.float32); rng = np.random.default_rng(7)
def put(t, sig):
    i0 = int(t * SR); i1 = min(n, i0 + len(sig))
    if 0 <= i0 < n: pad[i0:i1] += sig[:i1 - i0]
def whoosh(d=0.7):
    m = int(d * SR); x = rng.standard_normal(m).astype(np.float32)
    k = np.linspace(0, 1, m); env = np.sin(np.pi * k) ** 2
    y = np.zeros(m, np.float32); a = 0.0
    for i in range(m):  # one-pole low-pass sweeping up
        c = 0.02 + 0.25 * k[i]; a += c * (x[i] - a); y[i] = a
    return (y / (np.abs(y).max() + 1e-9) * env * 0.55).astype(np.float32)
def hit(d=1.6, f0=55):
    m = int(d * SR); tt = np.arange(m) / SR
    body = np.sin(2 * np.pi * (f0 * tt + 18 * (1 - np.exp(-tt * 9)) / 9)) * np.exp(-tt * 2.2)
    cl = rng.standard_normal(m) * np.exp(-tt * 45) * 0.5
    return ((body + cl) * 0.9).astype(np.float32)
def tense(d, f=46):
    m = int(d * SR); tt = np.arange(m) / SR
    pulse = (np.sin(2 * np.pi * f * tt) * np.exp(-(tt % 0.75) * 7)) * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 0.6)
    return (pulse * 0.35).astype(np.float32)
W8 = whoosh()
for c, stt in zip(edl, starts):
    if c['opener'] and stt > 1: put(max(0, stt - 0.35), W8)
for c, stt in zip(edl, starts):
    if c['id'] in HITS:
        s0 = c.get('s0', 0 if c['opener'] else 2 / FPS); sp = ana[c['id']]['spans']
        t0 = (sp[0][0] - s0) if sp else 0.2
        put(stt + max(0, t0 - 0.15), hit())
    if c['id'] in TENSE:
        put(stt, tense(c['_dur']))
pad[-int(2 * SR):] *= np.linspace(1, 0, int(2 * SR))
pad *= 0.32
np.stack([pad, pad], 1).astype(np.float32).tofile('pad.raw')
sh(f"ffmpeg -v error -y -i joined.mov -f f32le -ar {SR} -ac 2 -i pad.raw -filter_complex "
   f"\"[1:a]lowpass=f=1800[p];[0:a]asplit=2[d][sc];[p][sc]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=400[pd];"
   f"[d][pd]amix=inputs=2:duration=first:normalize=0[mix]\" -map \"[mix]\" -c:a pcm_s16le mix.wav")
j = sh("ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 || true")
r = subprocess.run("ffmpeg -hide_banner -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -", shell=True, capture_output=True, text=True).stderr
m = json.loads(r[r.rfind('{'):r.rfind('}') + 1])
sh(f"ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-2.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
   f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.75 "
   f"-ar {SR} -c:a pcm_s16le mixn.wav")
sh("ffmpeg -v error -y -i joined.mov -i mixn.wav -map 0:v -map 1:a -vf \"ass=subs.ass:fontsdir=/usr/share/fonts/truetype/google-fonts/ofl/montserrat\" "
   "-c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart final_pre.mp4")
sh("ffmpeg -v error -y -i final_pre.mp4 -i mixn.wav -map 0:v -map 1:a -c:v copy -af volume=-0.4dB,alimiter=limit=0.70:level=false:asc=1 -ar 48000 -c:a aac -b:a 192k -movflags +faststart final.mp4")
print('final.mp4', round(total, 1), 's')
