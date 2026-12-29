import cv2,sys,subprocess,numpy as np
k=sys.argv[1];ts=[float(x) for x in sys.argv[2:]]
ref=cv2.imread('ref.jpg');T=[cv2.resize(ref[0:760,60:820],(460,460))];cv2.putText(T[0],'ORIGINAL',(8,30),0,.9,(0,255,255),2)
for t in ts:
    b=subprocess.run(f'ffmpeg -v quiet -ss {t} -i {k}_final.mp4 -frames:v 1 -f rawvideo -pix_fmt bgr24 -',shell=True,capture_output=True).stdout
    f=np.frombuffer(b,np.uint8).reshape(1920,1080,3)
    sk=cv2.inRange(cv2.cvtColor(f[60:620],cv2.COLOR_BGR2YCrCb),(70,138,85),(245,178,130));w=sk[:, :].astype(float).sum(0);cx=int((w*np.arange(1080)).sum()/w.sum());cx=min(max(cx,270),810)
    c=cv2.resize(f[20:560,cx-270:cx+270],(460,460),interpolation=cv2.INTER_CUBIC);cv2.putText(c,f'{t}s',(8,30),0,.9,(0,255,255),2);T.append(c)
while len(T)%4:T.append(np.zeros((460,460,3),np.uint8))
cv2.imwrite(f'faceqa_{k}.jpg',np.vstack([np.hstack(T[i:i+4]) for i in range(0,len(T),4)]),[1,90])
