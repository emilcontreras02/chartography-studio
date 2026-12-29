import cv2,numpy as np,subprocess,sys,json
k,t0,t1=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
AL=np.load('/home/claude/ak4e/alpha.npy');ED=cv2.dilate(cv2.Canny((AL*255).astype(np.uint8),30,90),np.ones((3,3),np.uint8));A=cv2.GaussianBlur(AL,(0,0),.4)[...,None]
W,H=1080,1920
d=subprocess.Popen(f'ffmpeg -v quiet -ss {t0} -to {t1} -i {k}.mp4 -f rawvideo -pix_fmt rgb24 -',shell=True,stdout=subprocess.PIPE)
n=t1-t0
m=subprocess.run(f'ffmpeg -hide_banner -ss {t0} -to {t1} -i {k}.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null -',shell=True,capture_output=True,text=True).stderr;m=json.loads(m[m.rfind('{'):m.rfind('}')+1])
af=f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:linear=true,afade=t=in:d=0.05,afade=t=out:st={n-.35}:d=0.35"
e=subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r 24 -i - -ss {t0} -to {t1} -i {k}.mp4 -map 0:v -map 1:a -af "{af}" -ar 48000 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart {k}_final.mp4',shell=True,stdin=subprocess.PIPE)
while 1:
    b=d.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3).copy();r=f[1640:1840,800:1000].astype(np.float32);q=np.clip((r-255*A)/(1-A),0,255).astype(np.uint8);f[1640:1840,800:1000]=cv2.inpaint(q,ED,3,cv2.INPAINT_TELEA);e.stdin.write(f.tobytes())
e.stdin.close();e.wait();print('src loudness',m['input_i'])
