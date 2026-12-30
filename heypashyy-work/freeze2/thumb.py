import subprocess,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
MO='/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
def fo(s,v): f=ImageFont.truetype(MO,s);f.set_variation_by_name(v);return f
def fr(k,t):
    r=subprocess.run(f"ffmpeg -v quiet -ss {t} -i clips/{k}.mp4 -frames:v 1 -vf scale=1920:1080 -f rawvideo -pix_fmt rgb24 -",shell=True,capture_output=True);return np.frombuffer(r.stdout,np.uint8).reshape(1080,1920,3).copy()
a=fr('f2c33',2.6);b=fr('f2c34',5.2)
b=np.clip((b/255.)**.8*255*1.08,0,255).astype(np.uint8);a=np.clip((a/255.)**.78*255*1.05,0,255).astype(np.uint8)
def crop(x,x0,y0,w): h=w*9//16;return cv2.resize(x[y0:y0+h,x0:x0+w],(1280,720),interpolation=cv2.INTER_LANCZOS4)
L=crop(a,430,0,1490);R=crop(b,0,60,1720)
W=700
L2=np.zeros((720,1280,3),np.float32);L2[:,:597]=cv2.resize(a[20:20+905,560:560+750],(597,720),interpolation=cv2.INTER_LANCZOS4)
R2=np.roll(crop(b,0,60,1500),0,1).astype(np.float32)
R3=np.zeros_like(R2);R3[:,560:]=cv2.resize(b[70:70+1010,60:60+1010],(720,720),interpolation=cv2.INTER_LANCZOS4)
xx=np.arange(1280);m=np.clip((xx-575)/40,0,1)[None,:,None]
im=L2*(1-m)+R3*m;im[:,592:597]=235
yy=np.arange(720)/720;q=np.clip((yy-.5)/.5,0,1)[:,None,None]**1.1*.9;im=im*(1-q)
im=Image.fromarray(np.clip(im,0,255).astype(np.uint8));sh=Image.new('RGBA',im.size,(0,0,0,0));d=ImageDraw.Draw(sh);t=[("THEY LAUGHED.",44,492,fo(92,'Black'),(255,255,255)),("THEN IT SNOWED.",44,584,fo(92,'Black'),(140,212,255))]
for s,x,y,f,c in t:d.text((x+3,y+5),s,font=f,fill=(0,0,0,220))
im=im.convert('RGBA');im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(5)));d=ImageDraw.Draw(im)
for s,x,y,f,c in t:d.text((x,y),s,font=f,fill=c)
f=fo(30,'Black');w=d.textlength("EPISODE 2",font=f);d.rounded_rectangle((46,424,46+w+38,474),radius=7,fill=(30,115,210));d.text((65,430),"EPISODE 2",font=f,fill='white')
im.convert('RGB').save('thumb.jpg',quality=93)
