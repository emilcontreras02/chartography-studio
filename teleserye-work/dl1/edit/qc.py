import json,difflib
s=open('an.py').read();i=s.index("n=lambda");exec(s[:i])
n=lambda s:re.sub(r'[^a-zñ]','',s.lower())
a=wav('final.mp4');T=json.load(open('timeline.json'))
for c in T:
    x=a[int(c['start']*16000):int(c['end']*16000)];g=asr(x) if c['line'] else ''
    r=difflib.SequenceMatcher(None,n(g),n(c['line'])).ratio() if c['line'] else 1
    pk=20*np.log10(np.sqrt((x**2).mean())+1e-9)
    print(f"{c['start']:6.1f} {c['id']} {r:.2f} {pk:.0f}dB | {c['line']} | {g if r<.93 else ''}")
