"""Reveal cues for the Dec 12 opening-weekends Top 10 (run after templates/remotion-top10/build.py)."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', '..'))
import chartography_engine as ce
words = json.load(open(H + '/words.json')); dur = ce.duration(H + '/vo.mp3')
c = ce.Cues(words, dur)
spec = json.load(open(H + '/top10.json'))
tp = H + '/remotion/src/timing.json'; T = json.load(open(tp))
P = [('rec360', 'three hundred sixty million dollars'), ('three', 'in three days'), ('lt3', 'less than three million'), ('gone', 'could already be gone'),
     ('measure', 'one measure'), ('mojo', 'box office mojo'), ('infl', 'not adjusted for inflation'), ('club200', 'more than two hundred million')]
for it in spec['items']:
    if it['rank'] == 1:
        P += [('prev', 'seventy two million'), ('oday', 'one hundred sixty nine point eight')]
    P.append((f"v{it['rank']}", it['cue']))
    if it['rank'] == 2: P.append(('jump', 'almost ninety seven'))
    if it['rank'] == 1: P.append(('lt1', 'less than one per cent'))
P += [('jaws', 'jaws set'), ('jaws7', 'seven million dollars'), ('tenx', 'about ten times'),
      ('dec18', 'friday december eighteenth'), ('dunes', 'has a name'), ('nrg270', 'two hundred seventy million'), ('nrg180', 'one hundred eighty million'),
      ('opened360', 'it open to three sixty'), ('dl300', 'more than three hundred million'), ('bop', 'three hundred seventy to four hundred'), ('fc', 'all of these are forecasts'),
      ('ytd', 'nine point one billion'), ('amc', 'chief executive'), ('d25', 'nine hundred sixty five'), ('d19', 'one billion dollars was'),
      ('rc', 'quick recap'), ('tog', 'two point five three billion'), ('four', 'about four months old'),
      ('q', 'what will avengers'), ('follow', 'follow the money'), ('subscribe', 'subscribe to'), ('next', 'next tuesday')]
x = {k: round(c.at(p), 3) for k, p in P}
T['x'] = x
json.dump(T, open(tp, 'w'), indent=1)
print(x)
print(ce.sync_report(c, H + '/sync.json'))
