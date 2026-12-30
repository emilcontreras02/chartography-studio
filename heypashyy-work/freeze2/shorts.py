import json,subprocess,os,re,sys
T=json.load(open('timeline.json'));E=json.load(open('edl.json'));FD='/usr/share/fonts/truetype/google-fonts/ofl/montserrat'
CX={'c04':.40,'c05':.385,'c06':.50,'c22':.39,'c23':.53,'c24':.65,'c25':.50,'c26':.36,'c27':.44,'c28':.55,'c30':.275,'s31':.60,'c32':.65,'c33':.49,'c34':.22,'c35':.52,'c36':.46}
S=[('s1','c04','c06',"HE THOUGHT I WAS\\NASLEEP",0,0),('s2','c22','c27',"MY FIANCÉ.\\NMY BEST FRIEND.",0,0),('s3','c30','c36',"THEY CALLED ME PARANOID.\\NTHEN DECEMBER 3 CAME.",0,0)]
G="eq=saturation=1.05:contrast=1.02,colorbalance=rm=.018:bm=-.022"
def ts(x):return f"{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}"
def sh(c):
    r=subprocess.run(c,shell=True,capture_output=True,text=True)
    if r.returncode: raise SystemExit(c+r.stderr[-800:])
for n,a,b,hook,_,_ in S:
    ix=[i for i,e in enumerate(E) if e['id']=='f2'+a and e.get('part')!='cold'][0];jx=[i for i,e in enumerate(E) if e['id']=='f2'+b and e.get('part')!='cold' and e.get('part')!='r'][-1]
    seg=list(range(ix,jx+1));st=T[seg[0]]['start'];en=T[seg[-1]]['end'];fs=[];ev=[]
    for i in seg:
        c=E[i];cx=CX[c['id'][2:]];d=T[i]['end']-T[i]['start'];x=int(min(max(cx*1920-304,0),1920-608))//2*2;o=f'render/{n}_{i}.mp4'
        sh(f"ffmpeg -v error -y -ss {T[i]['start']:.4f} -i joined.mp4 -frames:v {round(d*24)} -vf \"crop=608:1080:{x}:0,scale=1080:1920:flags=lanczos,unsharp=5:5:.5,{G}\" -an -r 24 -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p {o}");fs.append(o)
        cp=c.get('cap',[]);t0=sum(round((T[k]['end']-T[k]['start'])*24)/24 for k in seg[:seg.index(i)])
        for j,(x_,p,q) in enumerate(cp):
            p=max(0,p-c['in']-.05);q=q-c['in']+.35
            if j+1<len(cp): q=min(q,cp[j+1][1]-c['in']-.05)
            q=min(max(q,p+.8),d-.02);w=x_.replace('\\N',' ').split(' ');L=[];l=''
            for z in w:
                if len(l+' '+z)>20 and l: L.append(l);l=z
                else: l=(l+' '+z).strip()
            L.append(l);ev.append(f"Dialogue: 0,{ts(t0+p)},{ts(t0+q)},Sub,,0,0,0,,"+'\\N'.join(L))
    tot=sum(round((T[k]['end']-T[k]['start'])*24)/24 for k in seg);END=2.4
    ev.append(f"Dialogue: 1,{ts(0)},{ts(3.4)},Hook,,0,0,0,,{{\\fad(0,300)}}{hook}")
    ev.append(f"Dialogue: 1,{ts(tot+.1)},{ts(tot+END)},End,,0,0,0,,{{\\fad(250,0)}}EPISODE 2\\N{{\\fs58\\c&HFFFFFF&}}Full video on this channel")
    H="[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Sub,Montserrat ExtraBold,70,&H00FFFFFF,&H0,&H00000000,&H90000000,0,0,0,0,100,100,0,0,1,5,2,2,60,60,560,1\nStyle: Hook,Montserrat Black,66,&H00FFD48C,&H0,&H00000000,&H90000000,0,0,0,0,100,100,0,0,1,6,3,2,50,50,830,1\nStyle: End,Montserrat Black,110,&H00FFD48C,&H0,&H0,&H0,0,0,0,0,100,100,0,0,1,0,0,5,40,40,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"
    open(f'{n}.ass','w').write(H+'\n'.join(ev)+'\n')
    sh(f"ffmpeg -v error -y -f lavfi -i color=black:s=1080x1920:r=24:d={END} -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p render/end.mp4");open(f'{n}.txt','w').write(''.join(f"file '{f}'\n" for f in fs+['render/end.mp4']))
    sh(f"ffmpeg -v error -y -f concat -safe 0 -i {n}.txt -ss {st:.4f} -t {tot:.4f} -i mixn.wav -filter_complex \"[0:v]ass={n}.ass:fontsdir={FD}[v];[1:a]afade=t=in:d=0.05,afade=t=out:st={tot-.5:.3f}:d=0.5,apad=pad_dur={END}[a]\" -map [v] -map [a] -c:v libx264 -preset veryfast -crf 19 -maxrate 12M -bufsize 20M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -t {tot+END:.3f} {n}.mp4")
    sh(f"ffmpeg -v error -y -i {n}.mp4 -vf \"fps=8/{tot+END},scale=270:-1,tile=8x1\" -frames:v 1 chk/{n}.jpg");print(n,round(tot+END,1),os.path.getsize(n+'.mp4')//10**6)
sh("convert chk/s1.jpg chk/s2.jpg chk/s3.jpg -append chk/sh.jpg")
