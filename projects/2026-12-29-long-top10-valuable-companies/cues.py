"""Reveal cues for the Dec 29 'most valuable companies' Top 10 (run after templates/remotion-top10/build.py).
Phrases follow the words as HEARD by the transcriber (e.g. 'per cent', 'a part')."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
spk = json.load(open(H + '/speakers.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
x = {}
def A(k, p, seg=None):
    x[k] = round(c.at(p, after=(spk[seg][1] - 0.3) if seg is not None else None), 3)
A('bell', 'closing bell rings', 0); A('tot', 'twenty seven trillion'); A('may', 'two of them did not')
A('list', 'these are the ten', 2); A('one', 'one measure for all'); A('priv', 'private companies are not'); A('round', 'rounding error')
extra = {10: [('nonus', 'that is not american')],
         9: [('ipo', 'eighty three dollars a share'), ('largest', 'largest i p o'), ('rec', 'its record close was'), ('p87', 'eighty seven per cent'),
             ('p137', 'down to one hundred and thirty'), ('p66', 'sixty six per cent'), ('b59', 'fifty nine billion')],
         8: [('apart', 'anthropic are about one'), ('tiny', 'at this size that'), ('swap', 'busy afternoon')],
         7: [],
         6: [('noprice', 'had no stock price'), ('jun', 'public on june'), ('musk', 'elon musk'), ('nov', 'anthropic followed in'), ('both', 'were private this spring'), ('spot', 'next spot up')],
         5: [('more', 'almost a trillion dollars more')],
         4: [('fell', 'four point six per cent'), ('rules', 'tighter proposed rules'), ('down', 'a downgrade from'), ('nas', 'fell about one per cent'),
             ('house', 'the house had passed'), ('vote', 'thirty one votes to'), ('sign', 'still needs the')],
         3: [('behind', 'billion dollars behind')],
         2: [],
         1: [('put', 'put number seven'), ('sum', 'three point seven one'), ('alone', 'apple alone is')]}
for it in spec['items']:
    A(f"v{it['rank']}", it['cue'], it['seg'])
    for k, p in extra[it['rank']]: A(k, p)
A('sum27', 'twenty seven point four', 18); A('full', 'the full list has'); A('pct', 'nineteen per cent'); A('nine', 'nine of the ten')
A('out', 'just outside the top'); A('tesla', 'one point five three six'); A('move', 'numbers move every'); A('room0', 'in may this list')
A('q', 'which company will be', 19); A('follow', 'follow the money'); A('subscribe', 'subscribe for a new'); A('next', 'first money story of'); A('nia', 'not investment advice')
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
