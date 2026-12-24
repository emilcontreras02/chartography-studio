"""Cuts the 'GTA 5: 869 days vs GTA 6: about 21' stretch of the Dec 26 long-form voice (0 credits) and builds src/timing.json."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-26-long-top10-best-selling-games')
# start = 2nd 'grand theft auto five needed eight hundred' (~3:07); end = 'this one took three weeks' (~3:55)
c0 = ce.Cues(json.load(open(f'{L}/words.json')), ce.duration(f'{L}/vo.mp3'))
c0.at('which brings us back to the newcomer')  # move past the first (cold-open) mention
words_all = json.load(open(f'{L}/words.json'))
i0 = [i for i, w in enumerate(words_all) if w[0] == 'newcomer'][-1]
sub = [[w, t] for w, t in words_all[i0 + 1:]]
json.dump(sub, open('/tmp/gta_sub_words.json', 'w'))
dur, w = ce.cut_segment(f'{L}/vo.mp3', '/tmp/gta_sub_words.json', 'grand theft auto five needed eight hundred', 'this one took three weeks', f'{HERE}/vo.mp3', f'{HERE}/words.json', tail=0.45)
dur = ce.duration(f'{HERE}/vo.mp3')
print('dur', round(dur, 2), w[:4], w[-4:])
segs = json.load(open(f'{HERE}/segments.json'))
c = ce.Cues(w, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], w, dur)
P = [('d869', 'eight hundred and sixty nine'), ('sixty', 'to sell sixty million copies'), ('six', 'grandft otto six did it'), ('d21', 'in about twenty one'),
     ('est', 'that figure is an estimate'), ('bought', 'copies people actually bought'), ('dec14', 'by december fourteenth'), ('m614', 'sixty one point four million'),
     ('b54', 'about five point four billion'), ('take', 'take two has only confirmed'), ('m325', 'thirty two point five million'), ('wiki', 'so on wickepaedia\'s list'),
     ('n29', 'number twenty nine'), ('onest', 'on the estimate it is'), ('m36', 'three point six million copies'), ('n10', 'short of number ten'),
     ('ps5', 'only out on play station'), ('pc', 'no p c date'), ('bro', 'its big brother took'), ('yrs', 'more than two years'), ('weeks', 'this one took three weeks')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'eight', 'hundred', 'sixty-nine', 'twenty-one.', 'sixty-one', 'five', 'billion', 'thirty-two', 'twenty-nine.', 'three', 'ten.', 'weeks.', 'years'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues))
