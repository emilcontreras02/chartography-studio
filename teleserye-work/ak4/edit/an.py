import json,subprocess,glob,os,re,numpy as np,sherpa_onnx,difflib
M='/home/claude/models/sherpa-onnx-whisper-small'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}/small-encoder.int8.onnx',decoder=f'{M}/small-decoder.int8.onnx',tokens=f'{M}/small-tokens.txt',language='tl',task='transcribe',num_threads=2)
S={x['id']:x for x in json.load(open('/home/claude/chartography-studio/teleserye-work/ak4/script.json'))}
if os.path.exists('lines_override.json'):
    for k,v in json.load(open('lines_override.json')).items(): S[k]['line']=v
def wav(p):
    r=subprocess.run(['ffmpeg','-v','quiet','-i',p,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True); return np.frombuffer(r.stdout,np.int16).astype(np.float32)/32768
def vad(a):
    c=sherpa_onnx.VadModelConfig();c.silero_vad.model='/home/claude/models/silero_vad.onnx';c.silero_vad.threshold=0.45;c.silero_vad.min_silence_duration=0.25;c.silero_vad.min_speech_duration=0.15;c.sample_rate=16000
    v=sherpa_onnx.VoiceActivityDetector(c,buffer_size_in_seconds=30);w=c.silero_vad.window_size;out=[]
    a=np.concatenate([a,np.zeros(16000,np.float32)])
    for i in range(0,len(a)-w,w): v.accept_waveform(a[i:i+w])
    v.flush()
    while not v.empty(): s=v.front; out.append([round(s.start/16000,2),round((s.start+len(s.samples))/16000,2)]); v.pop()
    return out
def asr(a):
    if len(a)<1600: return ''
    st=rec.create_stream();st.accept_waveform(16000,a);rec.decode_stream(st);return st.result.text.strip()
n=lambda s:re.sub(r'[^a-zñ ]','',s.lower().replace("'",''))
res=json.load(open('analysis.json')) if os.path.exists('analysis.json') else {}
for p in sorted(glob.glob('clips/*.mp4')):
    k=os.path.basename(p)[:-4];cid='c'+re.match(r'e4c(\d\d)',k).group(1)
    if cid in res and res[cid]['key']==k: continue
    a=wav(p);sp=vad(a);segs=[(x,asr(a[int(max(0,x[0]-.15)*16000):int((x[1]+.15)*16000)])) for x in sp]
    full=asr(a) if sp else ''
    want=S[cid]['line'];sc=difflib.SequenceMatcher(None,n(full).replace(' ',''),n(want).replace(' ','')).ratio()
    res[cid]=dict(key=k,dur=round(len(a)/16000,2),spans=sp,segs=[s[1] for s in segs],asr=full,want=want,score=round(sc,2))
    print(cid,k,round(sc,2),'\n   want:',want,'\n   got :',full,'\n   segs:',segs,flush=True)
json.dump(res,open('analysis.json','w'),ensure_ascii=False,indent=1)
