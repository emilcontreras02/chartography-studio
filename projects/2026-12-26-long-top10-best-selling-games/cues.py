"""Reveal cues for the Dec 26 'best-selling video games' Top 10 (run after templates/remotion-top10/build.py)."""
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
A('est60', 'estimated sixty million', 0); A('d869', 'eight hundred and sixty nine days')
A('club', 'very small club', 2); A('wiki', 'our ranking is'); A('one', 'one measure for all'); A('how', 'depends on how you count')
extra = {10: [], 9: [('epics', 'two fantasy epics')], 8: [('same', 'the same year as')], 7: [],
         6: [('wiiu', 'that counts the'), ('sw72', 'switch alone sold')], 5: [('catch', 'there is a catch'), ('bund', 'those bundles as')],
         4: [('rem', 'remember the studio')], 3: [('y13', 'came out in twenty thirteen'), ('top4', 'two of the top four')],
         2: [], 1: [('all', 'only if you add up')]}
for it in spec['items']:
    A(f"v{it['rank']}", it['cue'], it['seg'])
    for k, p in extra[it['rank']]: A(k, p)
A('dis', 'where people disagree', 18); A('brit', 'britannica forbes'); A('each', 'count each game'); A('big', 'biggest game ever sold')
A('side', 'not pick aside'); A('both', 'both games at number'); A('miss', 'famous game is missing'); A('snake', 'four hundred million devices'); A('free', 'came free with the phone')
A('g5', 'needed eight hundred and', 20); A('g6', 'did it in about twenty'); A('alin', 'an estimate from the'); A('bought', 'people actually bought')
A('e614', 'sixty one point four'); A('b54', 'five point four billion'); A('off', 'thirty two point five'); A('n29', 'number twenty nine')
A('gap', 'three point six million'); A('ps5', 'play station five'); A('pc', 'p c date'); A('yrs', 'more than two years'); A('wk3', 'took three weeks')
A('rc', 'a quick recap', 21); A('range', 'at number ten to'); A('two', 'holds two spots'); A('out', 'fifty eight million each'); A('sway', 'started the same way'); A('hands', 'one pair of hands')
A('q', 'which game on this list', 22); A('follow', 'follow the money'); A('subscribe', 'subscribe for a new'); A('next', 'next tuesday the most')
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
