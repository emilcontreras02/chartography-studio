import sherpa_onnx as s,numpy as np,subprocess,soundfile as sf,sys,os
k=sys.argv[1];o=f'voc/{k}.wav'
if os.path.exists(o): sys.exit()
c=s.OfflineSourceSeparationConfig(model=s.OfflineSourceSeparationModelConfig(uvr=s.OfflineSourceSeparationUvrModelConfig(model='/home/claude/models/UVR-MDX-NET-Voc_FT.onnx'),num_threads=2,debug=False,provider='cpu'))
S=s.OfflineSourceSeparation(c)
r=subprocess.run(['ffmpeg','-v','quiet','-i',f'clips/{k}.mp4','-ac','2','-ar','44100','-f','f32le','-'],capture_output=True);a=np.frombuffer(r.stdout,np.float32).reshape(-1,2)
V=np.zeros_like(a);W=np.zeros((len(a),1),np.float32);L=5*44100;H=4*44100;p=0
while p<len(a):
    x=a[p:p+L]
    if len(x)<44100: break
    n=len(x);out=S.process(sample_rate=44100,samples=np.ascontiguousarray(x.T.copy()));v=np.array(out.stems[0].data).T[:n]
    w=np.minimum(1,np.minimum(np.arange(n)+1,n-np.arange(n))/22050.)[:,None].astype(np.float32)
    if p==0:w[:n//2]=1
    if p+L>=len(a):w[n//2:]=1
    V[p:p+n]+=v*w;W[p:p+n]+=w;p+=H
V/=np.maximum(W,1e-3);sf.write(o,V,44100);print(k,flush=True)
