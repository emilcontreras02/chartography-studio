"""Cuts three stretches of the Dec 22 long-form voice (0 credits), joins them and builds src/timing.json."""
import sys, os, json, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', '..'))
import chartography_engine as ce
ce.use_canvas('short')
import whatif_kit as k
L = os.path.join(HERE, '..', '2026-12-22-long-top10-gas-states')
CUTS = [('fill up a fifteen gallon tank', 'the gap runs right across the map', 0.30),
        ('the cheap end of the list', 'arkansas and texas at about two ninety four', 0.30),
        ('hawaii pays about two dollars and seventy four', 'for nearly double the price', 0.45)]
words, off, parts = [], 0.0, []
for i, (a, b, tail) in enumerate(CUTS):
    p = f'/tmp/st_{i}.wav'
    d, w = ce.cut_segment(f'{L}/vo.mp3', f'{L}/words.json', a, b, f'/tmp/st_{i}.mp3', None, tail=tail)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'/tmp/st_{i}.mp3', p], check=True)
    d = ce.duration(p)
    print(i, round(d, 2), w[:3], w[-3:])
    if w[0][0] != a.split()[0]: w = [[a.split()[0], 0.0]] + w  # first word sits right at the cut
    words += [[x[0], round(x[1] + off, 3)] for x in w]
    off += d; parts.append(p)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error'] + sum([['-i', p] for p in parts], []) +
               ['-filter_complex', ''.join(f'[{i}:a]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1',
                '-c:a', 'libmp3lame', '-b:a', '192k', f'{HERE}/vo.mp3'], check=True)
json.dump(words, open(f'{HERE}/words.json', 'w'))
print(words)
segs = json.load(open(f'{HERE}/segments.json'))
dur = ce.duration(f'{HERE}/vo.mp3')
c = ce.Cues(words, dur)
cw = k.caption_words([(s[0], s[1]) for s in segs], words, dur)
P = [('hi', 'eighty three dollars'), ('ohio', 'in ohio the same tank'), ('oh', 'costs about forty two'), ('wait', 'weight double for the same tank'), ('dbl', 'nearly double'),
     ('gap', 'and the gap runs'), ('cheap', 'the cheap end'), ('l1', 'ohio at two eighty'), ('l2', 'oklahoma at two'), ('l3', 'georgia at two'),
     ('l4', 'arkansas and texas'), ('pays', 'hawaii pays about'), ('gal', 'two dollars and seventy four'), ('comes', 'that comes to'),
     ('c41', 'forty one dollars more'), ('last', 'for nearly double')]
cues = {kk: round(c.at(p), 3) for kk, p in P}
KEYS = {'eighty-three', 'forty-two.', 'double?', 'double', 'double.', 'forty-one', 'seventy-four', 'eighty.', 'eighty-five.', 'ninety-two.', 'ninety-four.'}
caps = []
for i, x in enumerate(cw):
    nxt = cw[i + 1][1] if i + 1 < len(cw) else dur
    caps.append([x[0], round(x[1], 3), round(min(nxt, x[1] + 1.4), 3), x[2], x[0].lower() in KEYS])
json.dump({'dur': round(dur - 0.45, 3), 'cues': cues, 'caps': caps}, open(f'{HERE}/src/timing.json', 'w'), indent=1)
shutil.copy(f'{HERE}/vo.mp3', f'{HERE}/public/vo.mp3')
print(ce.sync_report(c, f'{HERE}/sync.json'))
print(json.dumps(cues), 'dur', round(dur, 2))
