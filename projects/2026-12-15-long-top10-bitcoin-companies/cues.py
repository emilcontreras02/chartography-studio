"""Reveal cues for the Dec 15 bitcoin-companies Top 10 (run after templates/remotion-top10/build.py)."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
P = [('big', 'eight hundred fifty three'), ('x35', 'three and a half times'), ('dec5', 'week end of december'), ('low41', 'forty one thousand dollars'),
     ('jan24', 'since january'), ('ai', 'advances in a i'), ('down45', 'forty five per cent'), ('etf', 'nearly seven billion'),
     ('pay', 'how much did they pay'), ('ten', 'these are the ten'), ('btt', 'held from bit'), ('p48', 'forty eight thousand dollars a')]
for it in spec['items']:
    if it['rank'] == 7: P.append(('rocket', 'is a rocket company'))
    P.append((f"v{it['rank']}", it['cue']))
    if it['rank'] == 7: P.append(('keep', 'keep that name'))
    if it['rank'] == 5: P.append(('billion1', 'first dash'))
    if it['rank'] == 4: pass
    if it['rank'] == 2: P += [('each21', 'two point one billion'), ('gap210', 'only two hundred ten')]
    if it['rank'] == 1: P += [('pct69', 'sixty nine'), ('worth41', 'forty one billion'), ('paid64', 'sixty four point three two'),
                              ('avg75', 'seventy five thousand four hundred'), ('under23', 'twenty three billion dollars under'), ('pct36', 'thirty six per cent below'), ('more500', 'five hundred more')]
P += [('musk', 'elon musks two'), ('above', 'still above what'), ('sx', 'thirty five thousand three'), ('tsla11', 'at number eleven'), ('tc', 'thirty three thousand five'),
      ('sxup', 'thirty six per cent up'), ('tsup', 'forty three per cent'), ('mp', 'eighty eight thousand'), ('mpdn', 'forty six'), ('when', 'the difference was'),
      ('rc', 'a quick recap'), ('tot', 'one point zero nine'), ('most', 'alone holds most'), ('moved', 'it has moved'),
      ('q', 'would you hold'), ('follow', 'follow the money'), ('subscribe', 'subscribe to'), ('next', 'see you saturday')]
x = {k: round(c.at(p), 3) for k, p in P}
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
