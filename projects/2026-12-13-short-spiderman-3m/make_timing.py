"""Cuts three stretches of the Dec 12 long-form voice (0 credits), joins them, and builds src/timing.json."""
import sys, os, json, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-12-long-top10-opening-weekends')
CUTS = [('spiderman brand new day has made', 'it won by less than three million dollars', 0.35),
        ('it started on thursday night', "after seven years that's a photo finish", 0.30),
        ('and next week end the record', 'could already be gone', 0.45)]
words, t, parts = [], 0.0, []
for i, (a, b, tail) in enumerate(CUTS):
    p = f'/tmp/cut{i}.wav.mp3'
    d, w = ce.cut_segment(f'{L}/vo.mp3', f'{L}/words.json', a, b, p, None, tail=tail)
    print(i, round(d, 2), w[0], w[-1])
    # cut points sit in silent gaps; the transcriber stamps edge words a little early, so fix the first/last word
    if w[0][0] != a.split()[0]: w = [[a.split()[0], 0.0]] + w
    while w[-1][0] != b.split()[-1]: w.pop()
    print('  ->', w[0], w[-1])
    words += [[x, round(s + t, 3)] for x, s in w]
    t += d; parts.append(p)
n = len(parts)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *sum([['-i', p] for p in parts], []), '-filter_complex',
                ''.join(f'[{i}:a]' for i in range(n)) + f'concat=n={n}:v=0:a=1[a]', '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '192k', f'{HERE}/vo.mp3'], check=True)
json.dump(words, open(f'{HERE}/words.json', 'w'))
segs = json.load(open(f'{HERE}/segments.json'))
dur = ce.duration(f'{HERE}/vo.mp3')
c = ce.Cues(words, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], words, dur)
P = [('m360', 'three hundred sixty million'), ('days', 'in three days'), ('big', 'that is the biggest'), ('won', 'it won by'), ('m3', 'three million dollars'),
     ('thu', 'it started on thursday'), ('m72', 'seventy two million'), ('rec1', 'a record'), ('open', 'opening day'), ('m169', 'one hundred sixty nine'), ('rec2', 'another record'),
     ('sun', 'by sunday'), ('m360b', 'three hundred sixty million'), ('beat', 'it beat'), ('gap', 'three million'), ('pct', 'less than one per cent'), ('chip', 'less than one per cent'),
     ('seven', 'after seven years'), ('photo', 'photo finish'), ('next', 'and next week end'), ('gone', 'already be gone')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'sixty', 'million', 'three', 'record', 'record.', 'less', 'percent.', 'percent?', 'one', 'photo', 'finish.', 'gone.', 'biggest'}
caps = []
for i, w in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([w[0], round(w[1], 3), round(min(nxt, w[1] + 1.4), 3), w[2], w[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues), 'dur', round(dur, 2))
