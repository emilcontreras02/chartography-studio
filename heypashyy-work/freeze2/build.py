import json,subprocess,os,sys,re,numpy as np,cv2
W,H,FPS,SR=1920,1080,24,48000
A=json.load(open('analysis.json'));AL=np.load('alpha.npy');EDGE=cv2.dilate(cv2.Canny((AL*255).astype(np.uint8),30,90),np.ones((3,3),np.uint8));ALs=cv2.GaussianBlur(AL,(0,0),.4)[...,None]
FD='/usr/share/fonts/truetype/google-fonts/ofl'
# id, in, out, zoom, cy, captions [(text,start,end)], opts
E=json.load(open('edl.json'))
def sh(c):
    r=subprocess.run(c,shell=True,capture_output=True,text=True)
    if r.returncode: print(r.stderr[-1500:]);raise SystemExit(c)
    return r.stdout
def fix(fr):
    r=fr[800:1000,1640:1840].astype(np.float32);f=np.clip((r-255*ALs)/(1-ALs),0,255).astype(np.uint8)
    fr[800:1000,1640:1840]=cv2.inpaint(f,EDGE,3,cv2.INPAINT_TELEA);return fr
WM=cv2.dilate((AL>.02).astype(np.uint8)*255,np.ones((9,9),np.uint8))
ys,xs=np.where(WM>0);X0,X1,Y0,Y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;print('star box',X0+800,X1+800,Y0+1640,Y1+1640)
def wmc(fr,dx=118):
    m=cv2.GaussianBlur(cv2.dilate(WM,np.ones((9,9),np.uint8)),(0,0),4)[...,None]/255.;y0,y1,x0,x1=Y0-14,Y1+14,X0-14,X1+14;m=m[max(y0,0):y1,max(x0,0):x1];y0=max(y0,0)+800;x0=max(x0,0)+1640;h,w=m.shape[:2];d=min(dx,W-w-x0);s=fr[y0:y0+h,x0+d:x0+d+w].astype(np.float32);t=fr[y0:y0+h,x0:x0+w].astype(np.float32);fr[y0:y0+h,x0:x0+w]=np.clip(t*(1-m)+s*m,0,255).astype(np.uint8);return fr
def wmx(fr):
    r=fr[800:1000,1640:1840];q=cv2.inpaint(r.copy(),WM,7,cv2.INPAINT_TELEA);a=cv2.GaussianBlur(WM,(0,0),2)[...,None]/255.;nz=np.random.default_rng(0).normal(0,1.6,q.shape);fr[800:1000,1640:1840]=np.clip(r*(1-a)+(q+nz)*a,0,255).astype(np.uint8);return fr
def key(c): return c.get('src') or A[c['id']]['key']
GF={}
def over(fr,o,k,n):
    # o=[name,x,y,scale,t0]; fades and grows in like a hologram
    g=GF[o[0]];t=k/FPS-o[4]
    if t<=0: return fr
    a=min(1,t/.45)*(1 if t>1 else (.75+.25*np.sin(t*40)));e=min(1,(n-1-k)/FPS/.25) if len(o)>5 and o[5] else 1
    sc=o[3]*(.92+.08*min(1,t/.45));q=cv2.resize(g,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA).astype(np.float32);h,w=q.shape[:2]
    x=int(o[1]-w/2);y=int(o[2]-h/2+6*np.sin(t*1.7));x0,y0=max(0,x),max(0,y);x1,y1=min(W,x+w),min(H,y+h);q=q[y0-y:y1-y,x0-x:x1-x]
    al=q[...,3:]/255*a*max(e,0);r=fr[y0:y1,x0:x1].astype(np.float32);fr[y0:y1,x0:x1]=np.clip(r*(1-al)+q[...,2::-1]*al,0,255).astype(np.uint8);return fr
def vid(i,c):
    sig=re.sub(r'\W','_',f"{i:02d}_{key(c)}_{c['in']}_{c['out']}_{c.get('z',1)}_{c.get('cy',0)}_{c.get('cx',.5)}_{c.get('fo',0)}_{c.get('fi',0)}{c.get('fw',0)}_{c.get('ov','')}{c.get('wi',0)}{'b2' if c.get('bl') else ''}{c.get('z2','')}{c.get('wm','')}{c.get('dim','')}");out=f'render/{sig}.mp4'
    n=int(round((c['out']-c['in'])*FPS));c['n']=n
    if os.path.exists(out): return out
    dec=subprocess.Popen(f"ffmpeg -v quiet -ss {c['in']} -i clips/{key(c)}.mp4 -frames:v {n} -vf fps={FPS} -f rawvideo -pix_fmt rgb24 -",shell=True,stdout=subprocess.PIPE)
    enc=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p {out}.tmp.mp4",shell=True,stdin=subprocess.PIPE)
    z=c.get('z',1.0);fo=int(c.get('fo',0)*FPS);fi=int(c.get('fi',0)*FPS);k=0;last=None
    for k in range(n):
        b=dec.stdout.read(W*H*3)
        if len(b)==W*H*3:
            fr=np.frombuffer(b,np.uint8).reshape(H,W,3).copy();fr=fr if c.get('nostar') else fix(fr);fr=(wmc if c['wm']==2 else wmx)(fr) if c.get('wm') else fr
            if c.get('z2') and k/FPS>=c['z2'][0]-c['in']-1e-6: zz=c['z2'][1:]
            else: zz=None
            if zz: 
                cw,ch=int(W/zz[0])//2*2,int(H/zz[0])//2*2;x=int((W-cw)*zz[2]);y=int((H-ch)*zz[1]);fr=cv2.resize(fr[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_LANCZOS4)
            elif z!=1:
                cw,ch=int(W/z)//2*2,int(H/z)//2*2;x=int((W-cw)*c.get('cx',.5));y=int((H-ch)*c.get('cy',.2));fr=cv2.resize(fr[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_LANCZOS4)
            if c.get('bl'): fr=(cv2.GaussianBlur(fr,(0,0),22).astype(np.float32)*.42).astype(np.uint8)
            if c.get('dim'): fr=cv2.convertScaleAbs(fr,alpha=c['dim'])
            last=fr
        elif last is None: raise SystemExit('no frames '+c['id'])
        else: print('SHORT',c['id'],k,n);fr=last
        fr=fr.copy() if k>=n-1 else fr
        if c.get('fw') and k>=n-int(c['fw']*FPS): q=(k-(n-int(c['fw']*FPS)))/(c['fw']*FPS);fr=np.clip(fr.astype(np.float32)*(1-q)+255*q,0,255).astype(np.uint8)
        if c.get('wi') and k<int(c['wi']*FPS): q=1-k/(c['wi']*FPS);fr=np.clip(fr.astype(np.float32)*(1-q)+255*q,0,255).astype(np.uint8)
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
def radio(x):
    from scipy.signal import butter,sosfilt
    y=sosfilt(butter(4,[380,3000],'band',fs=SR,output='sos'),x,axis=0).astype(np.float32);y=np.tanh(y*2.5/max(np.abs(y).max(),1e-4))*.5;return (y+np.random.default_rng(3).normal(0,.006,y.shape)).astype(np.float32)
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
body=t;CARD=3.2;total=t+CARD
open('card.ass','w').write("[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: C,Montserrat Light,62,&H00FFFFFF,&H0,&H0,&H0,0,0,0,0,100,100,15,0,1,0,0,5,0,0,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\nDialogue: 0,0:00:00.20,0:00:03.10,C,,0,0,0,,{\\fad(500,400)}TO BE CONTINUED...\n")
sh(f"ffmpeg -v error -y -f lavfi -i color=black:s={W}x{H}:r={FPS}:d={CARD} -vf \"ass=card.ass:fontsdir={FD}/montserrat\" -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p render/card.mp4")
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
    if len(a)<n:a=np.vstack([a,np.zeros((n-len(a),2),np.float32)])
    f=int(.03*SR);a[:f]*=np.linspace(0,1,f)[:,None];a[-f:]*=np.linspace(1,0,f)[:,None]
    if c.get('fo'): q=int(c['fo']*SR);a[-q:]*=np.linspace(1,0,q)[:,None]
    p=int(s0*SR);mix[p:p+n]+=a
    if c.get('vo'):
        o=c['vo'];q=voice(key(dict(id=o['k'])))[int(o['a']*SR):int(o['b']*SR)];q=radio(q) if o.get('radio') else q;act=q[np.abs(q).max(1)>.02*np.abs(q).max()];q=q*min(4,10**(-22/20)/rms(act));e=int(.06*SR);q[:e]*=np.linspace(0,1,e)[:,None];q[-e:]*=np.linspace(1,0,e)[:,None];p=int((s0+o['at'])*SR);mix[p:p+len(q)]+=q
idx=lambda i,p=None:[k for k,c in enumerate(E) if c['id']==i and (p is None or c.get('part')==p)][0]
K=lambda i:A[i]['key']
T=lambda i,p=None:st[idx(i,p)]
CF=json.load(open('cfg.json'));ev_=lambda x:body if x=='end' else (0 if x==0 else T(*x) if isinstance(x,list) else T(x))
amb=[(ev_(a),ev_(e),[(K(k),p,q) for k,p,q in parts],db) for a,e,parts,db in CF['amb']]
for x,y,parts,db in amb:
    x=max(0,x-.25)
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
sp0=lambda i,j=0,p=None:st[idx(i,p)]+A[i]['spans'][j][0]-E[idx(i,p)]['in']
for kind,at,off,g in CF['fx']:
    t=(sp0(at[1],at[2],at[3] if len(at)>3 else None) if isinstance(at,list) and at[0]=='sp' else ev_(at))+off
    put(t,dict(w=WW,h=hit(),H=hit(2.4,46),s=whoosh(.5),l=hit(1.2,70),W=whoosh(2.2))[kind],g)
for a,e,g in CF['beat']: put(ev_(a),beat(ev_(e)-ev_(a)),g)
mix.astype(np.float32).tofile('mix.raw')
I=f"-f f32le -ar {SR} -ac 2 -i mix.raw";LN="highpass=f=60,acompressor=threshold=-22dB:ratio=2.2:attack=12:release=180:makeup=2"
r=subprocess.run(f"ffmpeg -hide_banner {I} -af {LN},loudnorm=I=-14:TP=-2:LRA=9:print_format=json -f null -",shell=True,capture_output=True,text=True).stderr;m=json.loads(r[r.rfind('{'):r.rfind('}')+1])
sh(f"ffmpeg -v error -y {I} -af \"{LN},loudnorm=I=-14:TP=-2:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.78:level=false\" -ar {SR} -c:a pcm_s16le mixn.wav")
import soundfile as sf
vx,_=sf.read('mixn.wav',dtype='float32');n_=min(len(vx),len(fx));pk=10**(-15/20);f2=fx[:n_]*1.6;env=np.maximum.reduceat(np.abs(f2),np.arange(0,n_,SR//20)).repeat(SR//20)[:n_];kk=np.hanning(SR//10);env=np.maximum(env,np.convolve(env,kk/kk.sum(),'same'));f2=f2*np.minimum(1,pk/np.maximum(env,1e-6));vx[:n_]+=f2[:,None].astype(np.float32);sf.write('mixn.wav',np.clip(vx,-.82,.82),SR,subtype='PCM_16')
# ---- captions
def ts(x):return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
def wrap(s,n=46):
    if len(s)<=n or r'\N' in s:return s
    b=min((abs(len(s[:i])-len(s[i+1:])),i) for i,ch in enumerate(s) if ch==' ')[1];return s[:b]+r'\N'+s[b+1:]
sty=("[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
"Style: Sub,Montserrat SemiBold,62,&H004ED3FF,&H000000FF,&H40000000,&H78000000,0,0,0,0,100,100,0,0,1,1.6,2,2,120,120,84,1\nStyle: Title,Montserrat Light,92,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,19,0,1,0,2,5,0,0,0,1\nStyle: Ep,Montserrat Medium,34,&H004ED3FF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,12,0,1,0,1,5,0,0,0,1\nStyle: Tag,Montserrat Medium,40,&H00FFFFFF,&H000000FF,&H50000000,&H64000000,0,0,0,0,100,100,6,0,1,1.4,2,7,96,60,84,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
ti=[s0 for c,s0 in zip(E,st) if c.get('title')][0];te=ti+4.05
ev=[f"Dialogue: 1,{ts(ti+.45)},{ts(te)},Title,,0,0,0,,{{\\fad(600,450)\\pos(960,500)}}THIRTY DAYS",f"Dialogue: 1,{ts(ti+.7)},{ts(te)},Ep,,0,0,0,,{{\\fad(600,450)\\pos(960,566)\\p1}}m 0 0 l 260 0 l 260 2 l 0 2{{\\p0}}",f"Dialogue: 1,{ts(ti+.9)},{ts(te)},Ep,,0,0,0,,{{\\fad(600,450)\\pos(960,618)}}EPISODE 02"];tl=[]
for c,s0 in zip(E,st):
    if c.get('tag'): ev.append(f"Dialogue: 1,{ts(s0+.3)},{ts(s0+min(3.6,c['n']/FPS-.2))},Tag,,0,0,0,,{{\\fad(500,500)\\blur0.8}}{c['tag']}")
    cp=c.get('cap',[]);d=c['n']/FPS
    for j,(x,a,b) in enumerate(cp):
        a=max(0,a-c['in']-.05);b=b-c['in']+.35
        if j+1<len(cp): b=min(b,cp[j+1][1]-c['in']-.05)
        b=min(max(b,a+1.1),d-.02)
        if j+1<len(cp): b=min(b,cp[j+1][1]-c['in']-.05)
        ev.append(f"Dialogue: 0,{ts(s0+a)},{ts(s0+b)},Sub,,0,0,0,,{{\\blur1}}{wrap(x,46)}")
    tl.append(dict(id=c['id'],start=round(s0,2),end=round(s0+d,2),line=' '.join(x[0].replace(r'\N',' ') for x in cp),speaker=c.get('sp','')))
open('subs.ass','w').write(sty+'\n'.join(ev)+'\n');json.dump(tl,open('timeline.json','w'),ensure_ascii=False,indent=1)
G="eq=saturation=1.05:contrast=1.02,colorbalance=rm=.018:bm=-.022,vignette=PI/8"
sh(f"ffmpeg -v error -y -i joined.mp4 -i mixn.wav -map 0:v -map 1:a -vf \"{G},ass=subs.ass:fontsdir={FD}/montserrat\" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart final.mp4")
print('final',round(total,1),'s',os.path.getsize('final.mp4')//10**6,'MB')
