import json
A=json.load(open('analysis.json'));E=[]
def c(i,a,b,cap=None,**k):
    i='d2'+i;sp=A[i]['spans'] if i in A else [];cc=[]
    for t,(p,q) in (cap or []): cc.append([t,sp[p][0],sp[min(q,len(sp)-1)][1]])
    E.append(dict(id=i,**{'in':round(max(0,a),3)},out=round(min(b,13.95),3),cap=cc+k.pop('xcap',[]),**k))
def say(i,caps,pre=.55,post=.7,**k):
    # caps: list of (text, first span, last span); shot runs from pre before the first word to post after the last
    s=A['d2'+i]['spans'];n=max(q for _,_,q in caps);n=min(n,len(s)-1)
    c(i,s[caps[0][1]][0]-pre,s[n][1]+post,[(t,(p,q)) for t,p,q in caps],**k)
S='SILENT'
say('c01',[("Don Ruben,",0,0),("ito po ang titulo ng bahay ni Lola.",1,1)],pre=.75,sp='Sabel')
say('c02',[("Alam ba 'to ng pamilya mo?",0,0)],pre=1.0,sp='Don Ruben')
say('c03',[("Malalaman din nila.",0,0),("Sa tamang oras.",1,1)],sp='Sabel')
say('c04',[("Lahat ng nasa listahan mo.",0,0),("Bigas, gamot, generator.",1,1)],sp='Don Ruben')
say('c05',[("Pero iha...",0,0),("para saan ang ganito karami?",1,1)],sp='Don Ruben')
say('c06',[("Para sa araw na wala nang tindahang bukas.",0,0)],post=1.1,sp='Sabel')
c('c07',1.0,8.6,silent=1,lev=-31,part='a',sp=S)
c('c07',8.9,11.4,silent=1,lev=-40,part='b',bl=1,ov=[['imbak_big',540,760,.92,.05]],sp=S)
say('c08',[("Pirmahan mo na, Sabel.",0,0),("Huwag na nating patagalin.",1,1)],pre=.9,tag='IKATLONG ARAW',sp='Mama')
c('c09',2.0,6.4,silent=1,lev=-40,part='a',sp=S)
c('c09',10.6,13.4,silent=1,lev=-42,part='b',z=1.35,cy=.12,cx=.5,sp=S)
say('c10',[("Akin na talaga ang bahay ni Lola!",0,0),("Thank you, Ate, ha?",1,1)],post=1.5,sp='Bianca')
say('c11',[("Isang gabi ka na lang dito.",0,0),("Pagbalik namin bukas,\\Nwala ka na dapat.",1,2)],sp='Papa')
exec(open('mkedl2.py').read())
json.dump(E,open('edl.json','w'),ensure_ascii=False,indent=1);json.dump(CF,open('cfg.json','w'),ensure_ascii=False)
print(len(E),round(sum(x['out']-x['in'] for x in E),1))
