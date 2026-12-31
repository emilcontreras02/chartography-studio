"""Cuts the '#2 -> #1 reveal' stretch ('Number two. Powerball, Christmas Eve' -> 'before the final tax bill.') of the Jan 2 long-form voice (0 credits) and builds src/timing.json."""
import sys, os, json, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2027-01-02-long-top10-lottery-jackpots')
dur, w = ce.cut_segment(f'{L}/vo.mp3', f'{L}/words.json', 'number two powerball christmas eve', 'before the final tax bill', f'{HERE}/vo.mp3', f'{HERE}/words.json', tail=0.45)
dur = ce.duration(f'{HERE}/vo.mp3')
if w[0][0] != 'number':  # 'number' is in the audio (silence ends at 206.49 s) but its transcriber time (206.367) fell just before the cut
    w = [['number', 0.05]] + w
    json.dump(w, open(f'{HERE}/words.json', 'w'))
print('dur', round(dur, 2), w[:4], w[-4:])
segs = json.load(open(f'{HERE}/segments.json'))
c = ce.Cues(w, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], w, dur)
P = [('two', 'number two'), ('xmas', 'christmas eve'), ('ark', 'sold in arkansas'), ('b1817', 'one point eight one seven billion'),
     ('cash2', 'cash value eight hundred'), ('one', 'and number one'), ('nov', 'november twenty twenty two'), ('cal', 'the ticket from california'),
     ('b204', 'two point oh four billion'), ('cash1', 'the cash value was nine hundred'), ('m9976', 'ninety seven point six million'),
     ('irs', 'the irs then withholds'), ('pct', 'withholds twenty four'), ('leaves', 'that leaves about'), ('m758', 'about seven hundred'),
     ('before', 'before the final tax bill')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'two', 'point', 'oh', 'four', 'billion', 'billion.', 'one', 'eight', 'seven', 'seven.', 'nine', 'six', 'million.', 'million,', 'twenty-four', 'percent', 'fifty-eight', 'ninety-seven', 'thirty-four', 'hundred'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues))
