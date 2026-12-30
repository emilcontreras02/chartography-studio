import subprocess,numpy as np,cv2,json,sys
A=json.load(open('analysis.json'));AL=np.load('alpha.npy');ED=cv2.dilate(cv2.Canny((AL*255).astype(np.uint8),30,90),np.ones((3,3),np.uint8));ALs=cv2.GaussianBlur(AL,(0,0),.4)[...,None]
def g(k,t):
    r=subprocess.run(['ffmpeg','-v','quiet','-ss',str(t),'-i',f"clips/{A[k]['key']}.mp4",'-frames:v','1','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    f=np.frombuffer(r,np.uint8).reshape(1920,1080,3).copy();q=f[1640:1840,800:1000].astype(np.float32);f[1640:1840,800:1000]=cv2.inpaint(np.clip((q-255*ALs)/(1-ALs),0,255).astype(np.uint8),ED,3,cv2.INPAINT_TELEA);return f
if __name__=='__main__':
    L=[('c12',4.8),('c15',2.6),('c17',2.4),('c17',5),('c19',4),('c16',2.8),('c18',3.2),('c18',5.2),('c13',.9),('c16',6),('c23',2.2),('c24',2.6)]
    cv2.imwrite('chk/cand.jpg',np.vstack([np.hstack([cv2.resize(g(k,t),(270,480)) for k,t in L[i:i+6]]) for i in (0,6)]))
