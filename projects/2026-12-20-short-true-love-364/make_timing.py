"""Cuts the '364 gifts' stretch of the Dec 19 long-form voice (0 credits) and builds src/timing.json."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-19-long-top10-twelve-days')
a, b = 'if your true love bought', 'most of us would just take the cash'
d, w = ce.cut_segment(f'{L}/vo.mp3', f'{L}/words.json', a, b, f'{HERE}/vo.mp3', None, tail=0.45)
print(round(d, 2), w[0], w[-1])
if w[0][0] != a.split()[0]: w = [[a.split()[0], 0.0]] + w
while w[-1][0] != b.split()[-1]: w.pop()
print('->', w[0], w[-1])
json.dump(w, open(f'{HERE}/words.json', 'w'))
segs = json.load(open(f'{HERE}/segments.json'))
dur = ce.duration(f'{HERE}/vo.mp3')
c = ce.Cues(w, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], w, dur)
P = [('love', 'true love bought'), ('every', 'every single gift'), ('g364', 'three hundred sixty four'), ('bill', 'the bill this year'),
     ('c223', 'two hundred twenty three thousand'), ('cents', 'seventy six cents'), ('rep', 'the gifts repeat'),
     ('p12', 'partridge arrives twelve times'), ('l3', 'lords arrive three times'), ('up', 'that bill is up'),
     ('p21', 'two point one'), ('last', 'from last year'), ('most', 'most of us would'), ('cash', 'take the cash')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'three', 'hundred', 'sixty-four', 'sixty', 'four', 'twenty-three', 'thousand,', 'twelve', 'cash.', 'percent', 'two', 'point', 'one'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues), 'dur', round(dur, 2))
