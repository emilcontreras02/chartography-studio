import sherpa_onnx,subprocess,numpy as np,sys
D='/home/claude/models/sherpa-onnx-ced-mini-audio-tagging-2024-04-19'
c=sherpa_onnx.AudioTaggingConfig(model=sherpa_onnx.AudioTaggingModelConfig(ced=D+'/model.int8.onnx',num_threads=2),labels=D+'/class_labels_indices.csv',top_k=6);T=sherpa_onnx.AudioTagging(c)
for k in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(f'ffmpeg -v quiet -i {k}_final.mp4 -ac 1 -ar 16000 -f s16le -',shell=True,capture_output=True).stdout,np.int16).astype(np.float32)/32768
    s=T.create_stream();s.accept_waveform(16000,a);print(k,[(e.name,round(e.prob,2)) for e in T.compute(s)],[round(20*np.log10(np.sqrt((a[i:i+16000]**2).mean())+1e-6)) for i in range(0,len(a)-8000,16000)])
