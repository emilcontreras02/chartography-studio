import json
A=json.load(open('analysis.json'));E=[]
def c(i,a,b,cap=None,**k):
    sp=A[i]['spans'] if i in A else [];cc=[]
    for t,(p,q) in (cap or []): cc.append([t,sp[p][0],sp[q][1]])
    E.append(dict(id=i,**{'in':a},out=b,cap=cc+k.pop('xcap',[]),**k))
S=lambda i,n:A[i]['spans'][n]
# ---- 1. first life
c('d1c01',.85,5.0,[("Ma, huwag!",(0,0)),("Anak n'yo rin ako!",(1,1))],sp='Sabel')
c('d1c02',1.0,6.1,[("Masyado tayong mabigat.",(0,0)),("May kailangang bumaba... at hindi si Bianca.",(1,1))],sp='Mama')
v=A['d1c03']['spans'];a0=v[0][0]-.15;L=v[-1][1]-a0
at=.3;f=lambda x:9.6+at+(x-a0)
k=len(v)-1
xc=[["Ate, ikaw na lang, ha?",f(v[0][0]),f(v[max(k-1,0)][1])]]+([["Kaya mo naman 'yan, 'di ba?",f(v[k][0]),f(v[k][1])]] if k else [])
c('d1c01',9.6,9.6+at+L+.45,silent=1,bg=0,part='b',vo=dict(k='d1c03',a=a0,b=v[-1][1]+.12,at=at),xcap=xc,sp='Bianca (off screen)')
c('d1c04',.95,6.7,[("Sabel, ikaw na.",(0,1)),("Sanay ka namang mag-isa.",(2,2))],sp='Papa')
c('d1c05',1.3,7.1,[("Pa... tingnan n'yo naman ako.",(0,0)),("Kahit ngayon lang.",(1,1))],sp='Sabel')
c('d1c06',2.1,6.3,silent=1,lev=-30,part='a',sp='SILENT')
c('d1c30',2.05,6.1,silent=1,lev=-28,part='a',wm=2,sp='SILENT')
c('d1c08',.2,2.4,silent=1,lev=-31,part='a',sp='SILENT')
w=A['d1v08']['spans'];a0=w[0][0]-.12;at=.4;f=lambda x:7.75+at+(x-a0)
c('d1c30',7.75,13.95,silent=1,lev=-33,part='b',wm=2,fw=.55,vo=dict(k='d1v08',a=a0,b=w[-1][1]+.12,at=at),xcap=[["Sa una kong buhay,",f(w[0][0]),f(w[0][1])],["sariling pamilya ko\\Nang nagtulak sa akin.",f(w[1][0]),f(w[-1][1])]],sp='Sabel (voice-over)')
# ---- 2. second chance
c('d1c09',.95,6.9,[("Ha?",(0,0)),("Kwarto ko 'to...",(1,1)),("sa bahay ni Lola.",(2,2))],wi=.6,sp='Sabel')
c('d1c10',1.8,5.95,[("Anong petsa na?",(0,0)),("Hindi... hindi pwede 'to.",(1,1))],sp='Sabel')
c('d1c11',1.05,7.3,[("Labinlimang araw.",(0,0)),("Labinlimang araw bago ang delubyo.",(1,1))],ov=[['days',540,225,1.0,3.0]],sp='Sabel')
c('d1c12',1.0,3.9,silent=1,lev=-40,part='a',ov=[['panel',790,470,.8,1.1]],sp='SILENT')
c('d1c12',3.9,6.9,silent=1,lev=-40,part='b',bl=1,ov=[['panel_big',540,760,.92,-.6]],sp='SILENT')
c('d1c13',.65,6.5,[("Sistema ng Kuta?",(0,0)),("Tutulungan mo ba ako?",(1,1))],wm=1,sp='Sabel')
# ---- 3. breakfast
s=A['d1c14']['spans']
c('d1c14',.45,s[-1][1]+.9,[("Bianca, sa 'yo na 'tong huling tocino.",(0,0 if len(s)<3 else len(s)-2)),("Si Sabel, busog na 'yan.",(len(s)-1,len(s)-1))] if len(s)>1 else [("Bianca, sa 'yo na 'tong huling tocino.",(0,0))],sp='Mama')
c('d1c15',.95,6.2,[("Ate,\\Nkanin na lang sa 'yo, ha?",(0,0)),("Hindi ka naman maarte, 'di ba?",(1,1))],z=1.08,cy=0,sp='Bianca')
c('d1c18',6.3,8.5,silent=1,lev=-42,part='r',sp='SILENT')
c('d1c16',.7,5.9,[("Sabel, ano ba 'yang mukha mo?",(0,0)),("Umagang-umaga,\\Nang bigat mong tingnan.",(1,1))],z=1.08,cy=0,sp='Papa')
c('d1c17',1.5,7.4,[("Ibigay mo na kay Bianca 'tong bahay ni Lola.",(0,0)),("Ikaw naman,\\Nkaya mo nang mag-isa.",(1,1))],sp='Mama')
c('d1c18',.55,4.5,[("Sige po.",(0,0)),("Ibibigay ko.",(1,1))],part='a',sp='Sabel')
c('d1c19',1.2,5.4,[("O, ayan!",(0,0)),("Marunong ka rin palang maging anak.",(1,1))],z=1.08,cy=0,sp='Papa')
c('d1c20',2.6,8.4,[("Sa ikatlong araw, pipirma ako.",(0,0)),("Pero may isa lang akong hihilingin.",(1,1))],sp='Sabel')
c('d1c21',.8,7.6,[("Isang gabi.",(0,0)),("Ako lang mag-isa rito.",(1,1)),("Magpapaalam lang ako kay Lola.",(2,2))],z=1.15,cy=.05,cx=.5,sp='Sabel')
c('d1c22',.8,7.5,[("Isang gabi lang pala, Ate!",(0,0)),("Basta pagbalik namin, akin na ang kwarto mo.",(1,1))],z=1.08,cy=0,sp='Bianca')
# ---- 4. the place
s=A['d1c23']['spans']
c('d1c23',s[0][0]-.5,s[-1][1]+.5,z2=[2.3333,1.2,.1,.5],cap=[("Kailangan ko ng lugar na walang makakahanap sa akin.",(0,len(s)-1))],sp='Sabel')
c('d1c24',.8,3.6,silent=1,lev=-40,part='a',ov=[['map',790,470,.8,1.1]],wm=1,sp='SILENT')
c('d1c24',3.6,6.3,silent=1,lev=-40,part='b',bl=1,ov=[['map_big',540,760,.92,-.6]],sp='SILENT')
c('d1c25',1.0,8.3,[("Tanay...",(0,0)),("Isang lumang tunnel.",(1,1)),("Dito ako magsisimula.",(2,2))],z=1.17,cy=0,cx=.45,sp='Sabel')
# ---- 5. behind the door
c('d1c26',.8,6.6,[("Pagkapirma niya, palayasin na natin siya.",(0,1)),("Hindi na natin siya kailangan.",(2,2))],sp='Mama')
c('d1c27',.75,3.0,[("Eh kung umiyak siya, Ma?",(0,0))],z=1.72,cx=1,cy=.35,sp='Bianca')
c('d1c28',.95,5.1,[("Hayaan mo siyang umiyak.",(0,0)),("Sanay naman 'yan.",(1,1))],z=1.55,cx=0,cy=.35,sp='Mama')
s=A['d1c29']['spans']
c('d1c29',2.3,s[-1][1]+1.9,[("Hindi na ako ang maiiwan sa kalsada ngayon.",(0,len(s)-1))],fo=.5,sp='Sabel')
json.dump(E,open('edl.json','w'),ensure_ascii=False,indent=1);print(len(E),round(sum(x['out']-x['in'] for x in E),1))
