"""Builds src/timing.json (cues + word captions) for the CUT Short, and copies vo.mp3 into public/."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
segs = json.load(open(f'{HERE}/segments.json'))
words = json.load(open(f'{HERE}/words.json'))
dur = ce.duration(f'{HERE}/vo.mp3')
c = ce.Cues(words, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], words, dur)
P = [('gym', 'remember jimbery'), ('p76', 'seventy six million'), ('crazy', 'the crazy eight brand'), ('nov22', 'on november twenty second'),
     ('plus', 'plus the children\'s place'), ('sugar', 'sugar and jade'), ('pj', 'p j place'), ('web', 'with the web sites'),
     ('base', 'the base price'), ('p31', 'thirty one million dollars'), ('half', 'less than half'), ('buyer', 'the buyer is'),
     ('lender', 'and its lender'), ('control', 'control cost it'), ('every', 'every brand name'), ('third', 'a third of that'),
     ('final', 'it is not final'), ('court', 'the court must'), ('bid', 'any one can bid'), ('due', 'bids are dew december')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'gymboree?', 'dollars', 'thirty-one', 'half', 'lender.', 'third', 'final.', 'higher.'}
caps = []
for i, w in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([w[0], round(w[1], 3), round(min(nxt, w[1] + 1.4), 3), w[2], w[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues), 'dur', round(dur, 2))
