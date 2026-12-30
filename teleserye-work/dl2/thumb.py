import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
from grab import g
D='/usr/share/fonts/truetype/google-fonts/ofl/';AN=D+'anton/Anton-Regular.ttf';MO=D+'montserrat/Montserrat[wght].ttf';Y=(255,214,10)
def fo(p,s,v=None):
    f=ImageFont.truetype(p,s)
    if v:f.set_variation_by_name(v)
    return f
fr=lambda k,t:Image.fromarray(g(k,t)[:,:,::-1])
def cover(im,w,h,cx,cy):
    s=max(w/im.width,h/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);x=int((im.width-w)*cx);y=int((im.height-h)*cy);return im.crop((x,y,x+w,y+h))
def grad(im,st,k):
    a=np.asarray(im).astype(np.float32);h=a.shape[0];q=np.clip((np.arange(h)/h-st)/(1-st),0,1)**1.2*k;return Image.fromarray((a*(1-q)[:,None,None]).astype(np.uint8))
def tc(d,cx,y,t,f,c,s): d.text((cx-d.textlength(t,font=f)/2,y),t,font=f,fill=c,stroke_width=s,stroke_fill=(0,0,0))
def pill(d,x,y,t,f):
    w=d.textlength(t,font=f);h=f.size;d.rounded_rectangle((x,y,x+w+44,y+h+26),radius=(h+26)//2,fill=(225,29,46));d.text((x+22,y+9),t,font=f,fill='white')
H=["KINUHA NIYA ANG","BUONG BAHAY!"];S="Pagbalik nila, lupa na lang ang natira.";N="15 ARAW BAGO ANG DELUBYO"
HT=5.45
L=cover(fr('d2c19',HT),636,720,.5,.34);R=cover(fr('d2c27',2.6),636,720,.5,.06)
yt=Image.new('RGB',(1280,720),'white');yt.paste(L,(0,0));yt.paste(R,(644,0));yt=grad(yt,.45,.92);d=ImageDraw.Draw(yt)
tc(d,640,412,H[0],fo(AN,86),Y,9);tc(d,640,508,H[1],fo(AN,86),Y,9);tc(d,640,616,S,fo(MO,40,'Black'),'white',4);tc(d,640,670,N,fo(MO,24,'Bold'),(235,235,235),2);pill(d,28,26,"EPISODE 2",fo(MO,34,'Black'));yt.save('thumb_yt.jpg',quality=92)
fb=grad(cover(fr('d2c19',HT),1080,1920,.5,0),.5,.95);ins=cover(fr('d2c27',2.6).crop((250,160,1000,910)),330,330,.5,.5)
m=Image.new('L',(330,330),0);ImageDraw.Draw(m).ellipse((0,0,329,329),fill=255);rm=Image.new('L',(346,346),0);ImageDraw.Draw(rm).ellipse((0,0,345,345),fill=255)
fb.paste(Image.new('RGB',(346,346),'white'),(680,980),rm);fb.paste(ins,(688,988),m);d=ImageDraw.Draw(fb)
tc(d,540,1370,H[0],fo(AN,132),Y,11);tc(d,540,1515,H[1],fo(AN,132),Y,11);tc(d,540,1716,S,fo(MO,46,'Black'),'white',5);tc(d,540,1830,N,fo(MO,30,'Bold'),(235,235,235),3);pill(d,60,1240,"EPISODE 2",fo(MO,44,'Black'));fb.save('cover_fb.jpg',quality=92)
o=Image.new('RGB',(1280+405,720));o.paste(yt,(0,0));o.paste(fb.resize((405,720)),(1280,0));o.save('chk/th.jpg')
