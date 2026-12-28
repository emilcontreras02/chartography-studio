"""Cuts the 'two newcomers' stretch (SpaceX #6 -> 'about one billion dollars from the next spot up') of the Dec 29 long-form voice (0 credits) and builds src/timing.json."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-29-long-top10-valuable-companies')
dur, w = ce.cut_segment(f'{L}/vo.mp3', f'{L}/words.json', 'number six spacex two point zero', 'from the next spot up', f'{HERE}/vo.mp3', f'{HERE}/words.json', tail=0.45)
dur = ce.duration(f'{HERE}/vo.mp3')
print('dur', round(dur, 2), w[:4], w[-4:])
segs = json.load(open(f'{HERE}/segments.json'))
c = ce.Cues(w, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], w, dur)
P = [('t2008', 'two point zero zero eight'), ('may', 'in may spacex had'), ('noprice', 'no stock price at all'), ('public', 'it went public on'),
     ('june', 'june twelfth'), ('musk', 'that listing made elon musk'), ('first', 'the first person ever worth'), ('t1', 'more than one trillion dollars'),
     ('anth', 'anthropic followed in november'), ('nov', 'in november'), ('private', 'two companies that were private'), ('top10', 'now sit in the world\'s top ten'),
     ('oneof', 'and one of them'), ('b1', 'about one billion dollars'), ('up', 'from the next spot up')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'two', 'point', 'zero', 'eight', 'trillion', 'june', '12th.', 'twelfth.', 'one', 'billion', 'top', 'ten.', 'may,', 'november.'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues))
