"""Reveal cues for the Jan 2, 2027 'biggest lottery jackpots' Top 10 (run after templates/remotion-top10/build.py).
Phrases follow the words as HEARD by the transcriber ('power ball', 'two point o four', 'per cent', 'bill board')."""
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
A('date', 'november seventh', 0); A('tech', 'technical problems'); A('ticket', 'one ticket sold'); A('adv0', 'two point o four')
A('half0', 'less than half of'); A('tax0', 'before taxes')
A('list', 'these are the ten', 2); A('one', 'one measure for all'); A('bb', 'number on the billboard'); A('src', 'record lists on')
A('again', 'rank them again'); A('exist', 'actually existed')
cash = {10: 'six hundred twenty one', 9: 'seven hundred eighty point', 8: 'seven hundred and twenty four', 7: 'eight hundred and seventy seven',
        6: 'nine hundred and eighty three', 5: 'seven hundred ninety four', 4: 'seven hundred and seventy four', 3: 'four hundred ten point',
        2: 'eight hundred and thirty four', 1: 'nine hundred ninety seven'}
extra = {10: [('half10', 'less than half')], 9: [], 8: [], 7: [('keep', 'keep that number')],
         6: [('first', 'first american jackpot'), ('three', 'three tickets shared'), ('each6', 'three hundred and twenty seven'),
             ('pile', 'not a pile of'), ('pay30', 'thirty yearly payments'), ('y29', 'twenty nine years'), ('p5', 'five per cent bigger'),
             ('annu', 'buys an annuity'), ('rates', 'interest rates are higher'), ('p61', 'sixty one per cent')],
         5: [], 4: [('x228', 'two point two eight'), ('gap', 'biggest gap')], 3: [('two', 'two tickets one')], 2: [('xmas', 'christmas eve')],
         1: [('irs', 'withholds twenty four'), ('net', 'seven hundred fifty eight'), ('final', 'final tax bill')]}
for it in spec['items']:
    r = it['rank']
    if r == 6:
        A('v6', it['cue'], it['seg'])
        for k, p in extra[6]: A(k, p)
        A('c6', cash[6]); A('almost', 'almost as much')
        continue
    if r == 3:
        A('v3', it['cue'], it['seg']); A('two', 'two tickets one', it['seg']) if False else None
        x['two'] = round(c.at('two tickets one', after=spk[it['seg']][1] - 0.3), 3)
        x['v3'] = round(c.at(it['cue'], after=x['two']), 3); A('c3', cash[3]); continue
    if r == 2:
        A('xmas', 'christmas eve', it['seg']); A('v2', it['cue']); A('c2', cash[2]); continue
    A(f"v{r}", it['cue'], it['seg']); A(f"c{r}", cash[r])
    for k, p in extra[r]: A(k, p)
A('sum', 'add up all ten', 18); A('s16', 'sixteen point one'); A('s82', 'eight point two billion'); A('rough', 'roughly half')
A('rerank', 'rank them by cash'); A('jump', 'three way split jumps'); A('sc', 'south carolina climbs'); A('fall', 'falls to number eight')
A('y26', 'biggest jackpot of'); A('n15', 'number fifteen of'); A('dec30', 'on december thirtieth'); A('m146', 'forty six million')
A('m613', 'sixty one point three'); A('fed', 'fed raised interest'); A('up', 'when rates go up')
A('promise', 'is a promise', 19); A('prize', 'the cash is the prize'); A('q', 'lump sum or'); A('tell', 'tell us in')
A('follow', 'follow the money', 20); A('subscribe', 'subscribe for a new', 21); A('next', 'next tuesday the'); A('nia', 'not advice'); A('odds', 'odds are terrible')
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
