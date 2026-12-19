"""Reveal cues for the Dec 22 'states paying the most for gas' Top 10 (run after templates/remotion-top10/build.py)."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
P = [('h83', 'about eighty three dollars'), ('o42', 'costs about forty two'),
     ('aaa', 'tracts the average price'), ('nat', 'three dollars and forty'), ('m43', 'forty three cents less'), ('y49', 'forty nine cents more'),
     ('ten', 'ten states paying'), ('own', 'your own station')]
for it in spec['items']:
    P.append((f"v{it['rank']}", it['cue']))
    r = it['rank']
    if r == 10: P += [('mid', 'only midwest state'), ('il19', 'nineteen cents above')]
    if r == 7: P += [('ne', 'that makes three'), ('ten_c', 'within about ten cents')]
    if r == 6: P += [('dc', 'one footnote here'), ('nots', 'is not a state')]
    if r == 4: P += [('first4', 'first state on the list')]
    if r == 2: P += [('jump', 'biggest jump anywhere'), ('cad', 'seven dollars and four')]
    if r == 1: P += [('hid', 'about seven eighteen'), ('hi214', 'two dollars and fourteen'), ('west', 'first six states')]
P += [('tank', 'one ordinary fifteen'), ('t83', 'costs about eighty three'), ('t78', 'about seventy eight'), ('t51', 'about fifty one'), ('t42', 'about forty two dollars'),
      ('g274', 'seventy four cents more'), ('f41', 'forty one dollars more'), ('dbl', 'nearly double the price'),
      ('cheap', 'cheap end of the list'), ('ok', 'oklahoma at two'), ('ga', 'georgia at two'), ('ar', 'texas at about'),
      ('fall', 'prices are falling'), ('rec', 'was a record year'), ('aso', 'august september and october'), ('nov', 'most expensive november'),
      ('drop', 'forty three cent drop'), ('last', 'more than last christmas'),
      ('rc', 'a quick recap'), ('four4', 'four states are above'), ('top6', 'top six are all'), ('two', 'two in ohio'),
      ('q', 'what did you pay'), ('follow', 'follow the money'), ('subscribe', 'subscribe for a new'), ('next', 'next saturday one more')]
x = {k: round(c.at(p), 3) for k, p in P}
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
