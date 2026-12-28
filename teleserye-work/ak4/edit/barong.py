import cv2,numpy as np
Y0=980
def barong(fr):
    r=fr[Y0:].astype(np.float32);h,w=r.shape[:2]
    d=cv2.GaussianBlur(r[...,2]-r[...,0],(0,0),1.0);L=cv2.cvtColor(fr[Y0:],cv2.COLOR_RGB2GRAY).astype(np.float32)
    m=np.clip((d+26)/22,0,1)                       # cream has R>>B, navy/grey thread has B>=R
    ds=np.clip((150-L)/40,0,1)*np.clip((d+58)/18,0,1);m=np.maximum(m,ds);m[:140,320:830]=0;m[:140,950:]=0;m[:140,:110]=0   # dark neutral stitches, not beard/neck
    m=cv2.GaussianBlur(cv2.dilate(m,np.ones((5,5),np.uint8)),(0,0),1.5)
    m*=np.clip(np.arange(h)/40,0,1)[:,None].astype(np.float32)
    q=(w//4,h//4);ok=(1-m)*(L>150)*(d<-28);s=cv2.resize(r*ok[...,None],q,interpolation=cv2.INTER_AREA);k=cv2.resize(ok,q,interpolation=cv2.INTER_AREA)
    s=cv2.GaussianBlur(s,(0,0),14);k=cv2.GaussianBlur(k,(0,0),14);base=cv2.resize(s/np.maximum(k,.02)[...,None],(w,h))
    det=(L-cv2.GaussianBlur(L,(0,0),14))*.16+4
    new=np.clip(base+det[...,None],0,255);out=r*(1-m[...,None])+new*m[...,None]
    fr[Y0:]=out.astype(np.uint8);return fr
if __name__=='__main__':
    import subprocess,time
    I=[]
    for k,t in (('e4c37',2),('e4c37',6.5),('e4c39',4.5)):
        b=subprocess.run(f'ffmpeg -v quiet -ss {t} -i clips/{k}.mp4 -frames:v 1 -f rawvideo -pix_fmt rgb24 -',shell=True,capture_output=True).stdout
        f=np.frombuffer(b,np.uint8).reshape(1920,1080,3).copy();a=time.time();f=barong(f);print(time.time()-a);I.append(cv2.resize(f,(720,1280),interpolation=cv2.INTER_AREA)[...,::-1])
    # c01 crop test
    prev=None
    for t in (2.4,3.46,3.5,3.542,3.583,5.5):
        b=subprocess.run(f'ffmpeg -v quiet -ss {t} -i clips/e4c01.mp4 -frames:v 1 -f rawvideo -pix_fmt rgb24 -',shell=True,capture_output=True).stdout
        f=np.frombuffer(b,np.uint8).reshape(1920,1080,3)[0:1150,230:876]
        if prev is not None: print(t,'crop diff',np.abs(f.astype(int)-prev).mean())
        prev=f.astype(int);I.append(cv2.resize(f,(360,640))[...,::-1])
    cv2.imwrite('chk.jpg',np.hstack(I[:3]));cv2.imwrite('chkb.jpg',np.hstack(I[3:]))
