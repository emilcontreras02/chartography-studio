# real-looking storm + power cut composited on the clean street clip -> clips/f2s31.mp4
import subprocess,numpy as np,cv2,sys
W,H,F=1920,1080,24;src=sys.argv[1];IN=float(sys.argv[2]);N=int(float(sys.argv[3])*F);CUT=float(sys.argv[4]) # seconds of cut
rng=np.random.default_rng(4)
AL=np.load('alpha.npy');EDGE=cv2.dilate(cv2.Canny((AL*255).astype(np.uint8),30,90),np.ones((3,3),np.uint8));ALs=cv2.GaussianBlur(AL,(0,0),.4)[...,None]
def fix(fr):
    r=fr[800:1000,1640:1840].astype(np.float32);f=np.clip((r-255*ALs)/(1-ALs),0,255).astype(np.uint8);fr[800:1000,1640:1840]=cv2.inpaint(f,EDGE,3,cv2.INPAINT_TELEA);return fr
layers=[]  # n,size,blur,speedx,speedy,alpha
for n,s,b,vx,vy,a in [(2600,1.0,.7,620,210,.55),(1100,1.6,1.0,900,300,.6),(260,2.6,1.8,1350,430,.5),(34,7,6,2100,650,.35)]:
    layers.append(dict(x=rng.uniform(0,W+400,n),y=rng.uniform(0,H+200,n),s=s*rng.uniform(.7,1.35,n),v=rng.uniform(.8,1.2,n),ph=rng.uniform(0,6.28,n),b=b,vx=vx,vy=vy,a=a))
fogn=cv2.GaussianBlur(rng.normal(0,1,(H//4,W//2)).astype(np.float32),(0,0),38);fogn=(fogn-fogn.min())/(np.ptp(fogn));fogn=cv2.resize(fogn,(W*2,H))
dec=subprocess.Popen(f"ffmpeg -v quiet -ss {IN} -i {src} -frames:v {N} -vf fps=24 -f rawvideo -pix_fmt rgb24 -",shell=True,stdout=subprocess.PIPE)
enc=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r 24 -i - -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -c:v libx264 -preset medium -crf 12 -pix_fmt yuv420p -c:a aac clips/f2s31.mp4",shell=True,stdin=subprocess.PIPE)
def pw(t): # 1 = power on
    d=t-CUT
    if d<0: return 1.
    for a,b,v in [(0,.09,.25),(.09,.30,1),(.30,.38,.12),(.38,.85,.92),(.85,.93,.2),(.93,1.02,.7)]:
        if a<=d<b:return v
    return 0.
for k in range(N):
    b=dec.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    t=k/F;im=fix(np.frombuffer(b,np.uint8).reshape(H,W,3).copy()).astype(np.float32)/255
    r,g,bl=im[...,0],im[...,1],im[...,2]
    warm=np.clip((r-bl*1.02)*5,0,1);warm=cv2.GaussianBlur(warm,(0,0),5)
    lum=(.3*r+.59*g+.11*bl)[...,None]
    tint=np.array([.46,.64,1.0],np.float32);wide=np.clip(cv2.GaussianBlur(warm,(0,0),40)*1.6,0,1)[...,None];w1=np.maximum(warm[...,None],wide)
    lc=np.minimum(lum,.17+lum*.10);cool=im*np.array([.42,.52,.66],np.float32);off=cool*(1-w1)+lc*tint*.72*w1
    p=pw(t);im=im*p+off*(1-p)
    ramp=min(1,max(0,t-.2)/2.6)
    # haze
    sx=int((t*170)%W);fg=fogn[:,W-sx:2*W-sx];im=im*(1-.34*ramp*fg[...,None])+np.array([.30,.38,.52],np.float32)*(.42+.58*p)*(.34*ramp*fg[...,None])
    sn=np.zeros((H,W),np.float32)
    for L in layers:
        m=np.zeros((H,W),np.float32);n=int(len(L['x'])*ramp);gust=1+.25*np.sin(t*1.3)
        x=(L['x'][:n]-L['vx']*L['v'][:n]*t*gust)%(W+400)-200;y=(L['y'][:n]+L['vy']*L['v'][:n]*t+9*np.sin(t*3+L['ph'][:n]))%(H+200)-100
        dx=L['vx']/F*.45;dy=L['vy']/F*.45
        for X,Y,S,V in zip(x,y,L['s'][:n],L['v'][:n]): cv2.line(m,(int(X*8),int(Y*8)),(int((X+dx*V)*8),int((Y-dy*V)*8)),.95,max(1,int(round(S))),cv2.LINE_AA,3)
        sn=np.maximum(sn,cv2.GaussianBlur(m,(0,0),L['b'])*L['a'])
    # window frame stays in front of the snow
    fr=np.ones((H,W),np.float32);fr[:,1745:]=0;fr=cv2.GaussianBlur(fr,(0,0),2)
    light=(.55+.45*cv2.GaussianBlur(im.mean(2),(0,0),40)*2.2)*(.50+.50*p);q=(sn*fr*light)[...,None]
    im=im*(1-q)+np.array([.86,.92,1.],np.float32)*q
    enc.stdin.write((np.clip(im,0,1)*255).astype(np.uint8).tobytes())
enc.stdin.close();enc.wait()
