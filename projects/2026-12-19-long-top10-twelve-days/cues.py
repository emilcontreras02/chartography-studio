"""Reveal cues for the Dec 19 '12 Days of Christmas' Top 10 (run after templates/remotion-top10/build.py)."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
P = [('y43', 'forty third year'), ('c17', 'seventeen thousand dollars'), ('p8', 'is eight people'),
     ('far', 'far more than the birds'), ('idx', 'every year the bank'), ('tot', 'fifty two thousand nine hundred'), ('p27', 'two point seven'),
     ('ten', 'ten most expensive'), ('hens', 'three french hens'), ('later', 'save for later')]
for it in spec['items']:
    P.append((f"v{it['rank']}", it['cue']))
    r = it['rank']
    if r == 10: P += [('partr', 'only about twenty'), ('tree', 'four hundred ten'), ('nochg', 'did not change'), ('tree25', 'two and a half')]
    if r == 6: P += [('r325', 'thirty two and a half'), ('nomove', 'did not move')]
    if r == 4: P += [('big', 'biggest increase'), ('perdrum', 'seventy dollars a drummer'), ('perf', 'performers went up'), ('goods', 'physical goods')]
    if r == 2: P += [('perswan', 'nineteen hundred dollars a swan'), ('core', 'core index'), ('c395', 'thirty nine thousand')]
    if r == 1: P += [('perlord', 'seventeen hundred dollars a lord'), ('p32', 'thirty two per cent'), ('p57', 'fifty seven per cent')]
P += [('other', 'other end of the list'), ('maids', 'eight maids'), ('m156', 'one hundred fifty six'), ('onemaid', 'one milkmaid comes'),
      ('less', 'less than the partridge'), ('usda', 'wage growth'), ('y2009', 'since two thousand nine'),
      ('love', 'true love bought'), ('g364', 'three hundred sixty four'), ('c223', 'two hundred twenty three thousand'), ('rep', 'the gifts repeat'),
      ('p12', 'arrives twelve times'), ('l3', 'arrive three times'), ('p21', 'two point one'), ('cash', 'take the cash'),
      ('rc', 'a quick recap'), ('four5', 'four of the five'), ('cpi', 'three point seven'), ('song27', 'the song rose'), ('still', 'birds held still'), ('band', 'the band got'),
      ('q', 'which gift would'), ('follow', 'follow the money'), ('subscribe', 'subscribe for a new'), ('next', 'next tuesday')]
x = {k: round(c.at(p), 3) for k, p in P}
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
