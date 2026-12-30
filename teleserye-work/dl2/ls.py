import json,sys,glob,os
f=sys.argv[1] if len(sys.argv)>1 else max(glob.glob('/tmp/claude-tool-results/6b6b6462-01dd-5396-920d-3dd9ab21c3da/toolu_*.txt'),key=os.path.getmtime)
d=json.load(open(f));P=json.load(open('/home/claude/dl2e/parts.json')) if os.path.exists('/home/claude/dl2e/parts.json') else {}
new=[]
for x in d['files']:
    t=x['title']
    if t.startswith('D2_d2') and t not in P: P[t]=[x['id'],int(x['fileSize'])];new.append((t,x['id'],x['fileSize']))
json.dump(P,open('/home/claude/dl2e/parts.json','w'))
for n in sorted(new): print(*n)
