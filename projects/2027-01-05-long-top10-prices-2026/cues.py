"""Reveal cues for the Jan 5, 2027 'prices that jumped the most in 2026' Top 10 (run after templates/remotion-top10/build.py).
Phrases follow the words as HEARD by the transcriber ('per cent', 'rows' for rose, 'over all', 'a a' for AAA)."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
P = [('tags', 'twelve months of price'), ('all', 'three point seven per'), ('normal', 'normal looking year'), ('ten0', 'ten prices ran far'),
     ('one0', 'fifty one point nine per'), ('gas0', 'and it isn\'t gas'),
     ('list', 'these are the ten prices'), ('bls', 'bureau of labor statistics'), ('span', 'november twenty twenty five'), ('left', 'we left out'),
     ('core', 'two point nine per'), ('beat', 'every item on this list')]
extra = {10: [('x3', 'about three times')], 9: [('eighth', 'about an eighth')], 7: [('bus', 'the bus the train'), ('x4', 'more than four times')],
         6: [('fifth', 'almost a fifth')],
         5: [('nov', 'gas fell eleven'), ('xmas', 'by christmas eve'), ('d335', 'thirty five cents'), ('c50', 'fifty cents more'), ('y384', 'three eighty four'), ('rec', 'twelve cents short')],
         4: [('groc', 'only grocery item'), ('fah', 'food at home'), ('lett', 'eleven point seven')], 3: [('x7', 'almost seven times')],
         2: [('x8', 'about eight times'), ('f300', 'three hundred dollars'), ('f390', 'three hundred and ninety'), ('illus', 'that\'s an illustration')],
         1: [('fuel', 'fuel oil the heating'), ('heat', 'heating oil many'), ('x14', 'about fourteen times'), ('elec', 'electricity the other')]}
for it in spec['items']:
    r = it['rank']
    if r == 2:  # twist segment comes first
        P += [('turn', 'before the top two'), ('eggs', 'remember eggs'), ('egg118', 'down eleven point eight'), ('phone', 'phones calculators'),
              ('ins', 'health insurance down'), ('butter', 'butter down'), ('used', 'used cars down'), ('rx', 'prescription drugs down'), ('plenty', 'so plenty of prices')]
    if r == 1: P.append(('and1', 'and number one'))
    P.append((f"v{r}", it['cue']))
    P += extra.get(r, [])
P += [('rc', 'a quick recap'), ('energy', 'energy as a group'), ('shelter', 'shelter three point'), ('rent', 'rent three'), ('avg', 'the average was three'),
      ('q', 'which price hurt you'), ('tell', 'tell us in the'), ('follow', 'follow the money'), ('subscribe', 'subscribe for a new'), ('next', 'next saturday another')]
x = {k: round(c.at(p), 3) for k, p in P}
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
