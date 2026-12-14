"""Cuts the Musk-companies stretch of the Dec 15 long-form voice (0 credits) and builds src/timing.json."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-15-long-top10-bitcoin-companies')
a, b = 'elon musks two companies own about', 'the difference was when they bought'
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
P = [('musk', 'elon musks two companies'), ('k30', 'thirty thousand'), ('above', 'still above what they paid'),
     ('sx', 'number seven paid about'), ('sxc', 'thirty five thousand three hundred'), ('ts', 'sits just outside'), ('t11', 'at number eleven'),
     ('tbtc', 'eleven thousand five hundred nine'), ('tc', 'it paid about thirty three'), ('p48', 'at forty eight thousand dollars'),
     ('sxup', 'is about thirty six per cent up'), ('tup', 'is about forty three per cent up'), ('meta', 'metaplanet paid about'),
     ('mdown', 'is about forty six per cent down'), ('same', 'same coin same price'), ('diff', 'the difference was'), ('when', 'when they bought')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'thirty', 'thousand', 'bitcoin.', 'up.', 'down.', 'bought.', 'percent', 'paid.', 'forty-three', 'forty-six', 'thirty-six'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues), 'dur', round(dur, 2))
