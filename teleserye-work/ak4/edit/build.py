import json,subprocess,os,sys,re,numpy as np,cv2
W,H,FPS,SR=1080,1920,24,48000
A=json.load(open('analysis.json'));AL=np.load('alpha.npy');EDGE=cv2.dilate(cv2.Canny((AL*255).astype(np.uint8),30,90),np.ones((3,3),np.uint8));ALs=cv2.GaussianBlur(AL,(0,0),.4)[...,None]
FD='/usr/share/fonts/truetype/google-fonts/ofl'
# id, in, out, zoom, cy, captions [(text,start,end)], opts
E=json.load(open('edl.json'))
def sh(c):
    r=subprocess.run(c,shell=True,capture_output=True,text=True)
    if r.returncode: print(r.stderr[-1500:]);raise SystemExit(c)
    return r.stdout
def fix(fr):
    r=fr[1640:1840,800:1000].astype(np.float32);f=np.clip((r-255*ALs)/(1-ALs),0,255).astype(np.uint8)
    fr[1640:1840,800:1000]=cv2.inpaint(f,EDGE,3,cv2.INPAINT_TELEA);return fr
from barong import barong
def key(c): return c.get('src') or A[c['id']]['key']
def vid(i,c):
    sig=re.sub(r'\W','_',f"{i:02d}_{key(c)}_{c['in']}_{c['out']}_{c.get('z',1)}_{c.get('cy',0)}_{c.get('cx',.5)}_{c.get('fo',0)}_{c.get('fi',0)}{c.get('fx','')}");out=f'render/{sig}.mp4'
    n=int(round((c['out']-c['in'])*FPS));c['n']=n
    if os.path.exists(out): return out
    dec=subprocess.Popen(f"ffmpeg -v quiet -ss {c['in']} -i clips/{key(c)}.mp4 -frames:v {n} -vf fps={FPS} -f rawvideo -pix_fmt rgb24 -",shell=True,stdout=subprocess.PIPE)
    enc=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p {out}.tmp.mp4",shell=True,stdin=subprocess.PIPE)
    z=c.get('z',1.0);fo=int(c.get('fo',0)*FPS);fi=int(c.get('fi',0)*FPS);k=0;last=None
    for k in range(n):
        b=dec.stdout.read(W*H*3)
        if len(b)==W*H*3:
            fr=fix(np.frombuffer(b,np.uint8).reshape(H,W,3).copy())
            if c.get('fx')=='barong': fr=barong(fr)
            if z!=1:
                cw,ch=int(W/z)//2*2,int(H/z)//2*2;x=int((W-cw)*c.get('cx',.5));y=int((H-ch)*c.get('cy',.2));fr=cv2.resize(fr[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_LANCZOS4)
            last=fr
        elif last is None: raise SystemExit('no frames '+c['id'])
        else: print('SHORT',c['id'],k,n);fr=last
        g=1.0
        if fo and k>=n-fo: g=(n-1-k)/fo
        if fi and k<fi: g=min(g,k/fi)
        enc.stdin.write((fr if g>=1 else cv2.convertScaleAbs(fr,alpha=max(g,0))).tobytes())
    enc.stdin.close();enc.wait();dec.kill();os.replace(out+'.tmp.mp4',out);return out
def raw(k):
    r=subprocess.run(f"ffmpeg -v quiet -i clips/{k}.mp4 -vn -ac 2 -ar {SR} -f f32le -",shell=True,capture_output=True);return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
def voice(k):
    p=f'voc/{k}.wav'
    if not os.path.exists(p): print('NO VOC',k);return raw(k)
    r=subprocess.run(f"ffmpeg -v quiet -i {p} -ac 2 -ar {SR} -f f32le -",shell=True,capture_output=True);return np.frombuffer(r.stdout,np.float32).reshape(-1,2).copy()
rms=lambda x:np.sqrt((x**2).mean()+1e-12)
def bed(parts,total,db):
    segs=[]
    for k,a,b in parts:
        s=raw(k)[int(a*SR):int(b*SR)];s=s*(10**(db/20)/rms(s));segs.append(np.clip(s,-10**((db+14)/20),10**((db+14)/20)))
    xf=int(.4*SR);out=np.zeros((int(total*SR)+SR*20,2),np.float32);p=0;i=0
    while p<total*SR:
        s=segs[i%len(segs)].copy();f=np.linspace(0,1,xf)[:,None]**.5;s[:xf]*=f;s[-xf:]*=f[::-1];out[p:p+len(s)]+=s;p+=len(s)-xf;i+=1
    return out[:int(total*SR)]
files=[];st=[];t=0
for i,c in enumerate(E): files.append(vid(i,c));st.append(t);t+=c['n']/FPS
body=t;CARD=3.5;total=t+CARD
sh(f"ffmpeg -v error -y -f lavfi -i color=black:s={W}x{H}:r={FPS}:d={CARD} -vf \"drawtext=fontfile={FD}/anton/Anton-Regular.ttf:text='WAKAS':fontcolor=0xFFD34E:fontsize=150:x=(w-tw)/2:y=(h-th)/2:alpha='min(1,t/0.6)'\" -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p render/card.mp4")
open('concat.txt','w').write(''.join(f"file '{f}'\n" for f in files+['render/card.mp4']))
sh('ffmpeg -v error -y -f concat -safe 0 -i concat.txt -c copy joined.mp4')
# ---- audio
N=int(total*SR);mix=np.zeros((N,2),np.float32)
for c,s0 in zip(E,st):
    a=raw(key(c)) if c.get('silent') else voice(key(c));n=c['n']*SR//FPS;sp=[] if c.get('silent') else (c.get('spans') or A[c['id']]['spans'])
    g=np.full(len(a),c.get('bg',0.0),np.float32)
    for x,y in sp:g[int(max(0,x-.12)*SR):int((y+.12)*SR)]=1
    w=int(.12*SR);k=np.hanning(w);k/=k.sum();g=np.convolve(g,k,'same')
    if sp:
        v=np.concatenate([a[int(x*SR):int(y*SR)] for x,y in sp]);a*=min(4,10**(-22/20)/rms(v))
    elif 'lev' in c: a*=10**(c['lev']/20)/rms(a[int(c['in']*SR):int(c['out']*SR)])
    a=(a*g[:,None])[int(c['in']*SR):int(c['in']*SR)+n];
    if c['id']=='c05': src=raw(key(c))[int(6.2*SR):int(6.2*SR)+n];a=src*(10**(c['lev']/20)/rms(src))*np.interp(np.arange(len(src))/SR,[0,1.6,3],[.12,.6,1.15])[:,None].astype(np.float32)
    if len(a)<n:a=np.vstack([a,np.zeros((n-len(a),2),np.float32)])
    f=int(.03*SR);a[:f]*=np.linspace(0,1,f)[:,None];a[-f:]*=np.linspace(1,0,f)[:,None]
    if c.get('fo'): q=int(c['fo']*SR);a[-q:]*=np.linspace(1,0,q)[:,None]
    p=int(s0*SR);mix[p:p+n]+=a
# applause carries on under Teddy's line, then fades
i5=[k for k,c in enumerate(E) if c['id']=='c05'][0];a5=raw(key(E[i5]));c5=E[i5];G5=10**(c5['lev']/20)/rms(a5[int(c5['in']*SR):int(c5['out']*SR)])
q=int(2.8*SR);seg=a5[int(8.6*SR):int(8.6*SR)+q];seg=seg*(10**(c5['lev']/20)*1.15/rms(seg));env=np.interp(np.arange(q)/SR,[0,.03,.5,1.7,2.8],[0,.85,.26,.22,0]);p=int(st[i5+1]*SR);mix[p:p+q]+=(seg*env[:,None]).astype(np.float32)
idx=lambda i:[k for k,c in enumerate(E) if c['id']==i][0]
b1,b2=st[idx('c25')],st[idx('c36')]
amb=[(0,b1,[('e4c09',4.95,8.0),('e4c22',6.9,8.45),('../old/e4c08',5.4,7.45),('e4c09',0.1,2.9)],-45),(b1,b2,[('e4c29',0.1,4.2),('e4c29',7.3,13.8)],-43),(b2,body,[(A['c40']['key'],7.4,12.0),(A['c40']['key'],1.95,3.2)],-46)]
for x,y,parts,db in amb:
    b=bed(parts,y-x,db);q=int(.25*SR);b[:q]*=np.linspace(0,1,q)[:,None];b[-q:]*=np.linspace(1,0,q)[:,None];p=int(x*SR);mix[p:p+len(b)]+=b[:N-p]
rng=np.random.default_rng(7);fx=np.zeros(N,np.float32)
def put(t,s,g=1):
    i=int(max(0,t)*SR);e=min(N,i+len(s));fx[i:e]+=s[:e-i]*g
def whoosh(d=.7):
    m=int(d*SR);x=rng.standard_normal(m);k=np.linspace(0,1,m);y=np.zeros(m);a=0
    for i in range(m):a+=(0.02+.25*k[i])*(x[i]-a);y[i]=a
    return (y/np.abs(y).max()*np.sin(np.pi*k)**2*.5).astype(np.float32)
def hit(d=1.6,f0=55):
    m=int(d*SR);tt=np.arange(m)/SR;return ((np.sin(2*np.pi*(f0*tt+2*(1-np.exp(-tt*9))))*np.exp(-tt*2.4)+np.convolve(rng.standard_normal(m),np.hanning(60)/np.sqrt((np.hanning(60)**2).sum()),'same')*np.exp(-tt*38)*.22)*np.minimum(1,tt/.01)*.8).astype(np.float32)
def beat(d,f=48):  # heartbeat pulse for tension, not musical
    m=int(d*SR);tt=np.arange(m)/SR;y=np.zeros(m)
    for o in (0,.22):
        q=(tt-o)%.95;y+=np.sin(2*np.pi*f*q)*np.minimum(1,q/.012)*np.exp(-q*13)*np.minimum(1,(.95-q)/.02)*(tt>=o)
    return (y*np.minimum(1,tt/1.2)*np.minimum(1,(d-tt)/.5)*.30).astype(np.float32)
WW=whoosh()
for i in ('c05','c25','c36'): put(st[idx(i)]-.35,WW,.30)
sp0=lambda i:st[idx(i)]+A[i]['spans'][0][0]-E[idx(i)]['in']
put(st[idx('c05')]+.9,hit(),.30)
put(st[idx('c07')]+A['c07']['spans'][1][0]-E[idx('c07')]['in']-.25,hit(),.26)
put(sp0('c15')-.2,hit(),.36);put(sp0('c24')-.2,hit(),.24)
put(body-.25,WW,.30);put(body+.15,hit(2.6,50),.34)
i0,i1=idx('c13'),idx('c15');put(st[i0],beat(st[i1]-st[i0]),.45)
i0,i1=idx('c16'),idx('c17');put(st[i0],beat(st[i1]-st[i0]),.40)
np.concatenate([mix+fx[:,None]]).astype(np.float32).tofile('mix.raw')
I=f"-f f32le -ar {SR} -ac 2 -i mix.raw";LN="highpass=f=60,acompressor=threshold=-22dB:ratio=2.2:attack=12:release=180:makeup=2"
r=subprocess.run(f"ffmpeg -hide_banner {I} -af {LN},loudnorm=I=-14:TP=-2:LRA=9:print_format=json -f null -",shell=True,capture_output=True,text=True).stderr;m=json.loads(r[r.rfind('{'):r.rfind('}')+1])
sh(f"ffmpeg -v error -y {I} -af \"{LN},loudnorm=I=-14:TP=-2:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.78:level=false\" -ar {SR} -c:a pcm_s16le mixn.wav")
# ---- captions
def ts(x):return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
def wrap(s,n=27):
    if len(s)<=n:return s
    b=min((abs(len(s[:i])-len(s[i+1:])),i) for i,ch in enumerate(s) if ch==' ')[1];return s[:b]+r'\N'+s[b+1:]
sty=("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
"Style: Sub,Montserrat Medium,60,&H004ED3FF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,4.5,1,2,60,60,470,1\nStyle: Title,Montserrat ExtraBold,80,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,6,2,8,60,60,70,1\nStyle: Tag,Montserrat ExtraBold,52,&H00000000,&H000000FF,&H004ED3FF,&H004ED3FF,0,0,0,0,100,100,2,0,3,10,0,8,60,60,900,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
ev=[f"Dialogue: 1,{ts(.2)},{ts(4.6)},Title,,0,0,0,,{{\\fad(300,400)}}ASAWA KONG\\NPULUBI",f"Dialogue: 1,{ts(.4)},{ts(4.6)},Tag,,0,0,0,,{{\\fad(300,400)}} EPISODE 4 "];tl=[]
for c,s0 in zip(E,st):
    cp=c.get('cap',[]);d=c['n']/FPS
    for j,(x,a,b) in enumerate(cp):
        a=max(0,a-c['in']-.05);b=b-c['in']+.35
        if j+1<len(cp): b=min(b,cp[j+1][1]-c['in']-.05)
        b=min(max(b,a+1.1),d-.02)
        if j+1<len(cp): b=min(b,cp[j+1][1]-c['in']-.05)
        ev.append(f"Dialogue: 0,{ts(s0+a)},{ts(s0+b)},Sub,,0,0,0,,{wrap(x)}")
    tl.append(dict(id=c['id'],start=round(s0,2),end=round(s0+d,2),line=' '.join(x[0] for x in cp),speaker=c.get('sp','')))
open('subs.ass','w').write(sty+'\n'.join(ev)+'\n');json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=1)
sh(f"ffmpeg -v error -y -i joined.mp4 -i mixn.wav -map 0:v -map 1:a -vf \"ass=subs.ass:fontsdir={FD}/montserrat\" -c:v libx264 -preset medium -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart final.mp4")
print('final',round(total,1),'s',os.path.getsize('final.mp4')//10**6,'MB')
