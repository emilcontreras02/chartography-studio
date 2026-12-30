# map downloaded blobs to parts by title order given on stdin: "title blobkey"
import sys,glob,json,os
R='/tmp/claude-tool-results/6b6b6462-01dd-5396-920d-3dd9ab21c3da/';P=json.load(open('parts.json'));G={}
for l in sys.stdin:
    if not l.strip(): continue
    t,k=l.split();f=glob.glob(R+f'*-{k}-*')[0];assert os.path.getsize(f)==P['D2_'+t][1],t
    n,p=t.rsplit('.',1);G.setdefault(n,{})[p]=f
for n,q in G.items():
    ks=sorted(q);tot=int(ks[0].split('of')[1]);assert len(ks)==tot,n
    open(f'clips/{n}.mp4','wb').write(b''.join(open(q[k],'rb').read() for k in ks));print('joined',n)
