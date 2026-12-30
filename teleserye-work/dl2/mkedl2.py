n=lambda i:len(A['d2'+i]['spans'])-1
def two(i,a,b,**k):
    # first sentence = first span(s), second = last span; falls back to one caption
    m=n(i)
    if m<=0: say(i,[(a+' '+b,0,0)],**k)
    else: say(i,[(a,0,m-1),(b,m,m)],**k)
m=n('c12')
say('c12',[("Opo, Pa.",0,0),("Pagbalik n'yo bukas...",1,m-1),("wala na kayong madadatnan dito.",m,m)] if m>=2 else [("Opo, Pa. Pagbalik n'yo bukas...",0,0),("wala na kayong madadatnan dito.",m,m)],post=1.2,z=1.45,cx=.45,cy=.13,sp='Sabel')
two('c13',"Mabuti naman,","marunong ka nang sumunod.",post=.9,z=1.22,cx=.62,cy=.06,sp='Mama')
two('c14',"Lola, pasensya na po.","Huling gabi na natin dito.",pre=1.2,post=1.0,sp='Sabel')
two('c15',"Pero hindi ko po kayo iiwan.","Isasama ko kayo.",post=1.0,sp='Sabel')
c('c16',.8,4.6,silent=1,lev=-52,part='a',ov=[['bahay_big',790,420,.44,1.3]],sp=S)
c('c16',4.6,7.4,silent=1,lev=-52,part='b',bl=1,ov=[['bahay_big',540,760,.92,-.6]],sp=S)
two('c17',"Kunin mo na.","Lahat.",post=1.6,sp='Sabel')
c('c18',1.2,7.0,silent=1,lev=-30,sp=S)
c('c19',.8,10.4,silent=1,lev=-28,sp=S)  # house pops back at 10.48
two('c20',"Isang gabi lang pala","ang kailangan ko.",pre=1.6,post=1.6,sp='Sabel')
two('c21',"Dito po tayo, Lola.","Walang makakahanap sa atin dito.",pre=1.2,post=.9,tag='TANAY, RIZAL - MADALING ARAW',sp='Sabel')
c('c22',.8,5.1,silent=1,lev=-30,sp=S)
c('c23',.8,6.2,silent=1,lev=-36,part='a',sp=S)
c('c23',6.2,9.0,silent=1,lev=-60,part='b',bl=1,ov=[['kuta_big',540,760,.92,.05]],sp=S)
two('c24',"May ilaw, may tubig, may pagkain.","Ligtas na tayo, Lola.",post=1.2,sp='Sabel')
two('c25',"Ma...","nasaan ang bahay?",pre=1.4,post=1.0,tag='KINABUKASAN',sp='Bianca')
two('c26',"Kagabi, nandito pa 'yan!","Paano mawawala ang buong bahay?",sp='Papa')
two('c27',"Si Sabel!","Tawagan n'yo si Sabel!",sp='Mama')
two('c28',"Ate! Nasaan ang bahay?","Saan na kami titira?",sp='Bianca')
two('c29',"Bianca...","kaya n'yo naman 'yan, 'di ba?",pre=.9,post=2.2,sp='Sabel')
two('c30',"Magandang umaga.","Umalis na kayo sa lupa ko.",sp='Don Ruben')
two('c31',"Lupa mo? Sa amin 'to!","May pirma kami!",sp='Mama')
say('c32',[("Pirma lang ang nasa inyo.",0,0),("Nasa akin ang titulo.",1,n('c32'))],post=.9,sp='Don Ruben')
two('c33',"Sabel...","ano'ng ginawa mo?",pre=.8,post=1.3,sp='Papa')
v=A['d2v34']['spans'];v0,v1=v[0],v[-1];vm=v1[0]+(v1[1]-v1[0])*.62
c('c34',1.0,3.7,silent=1,lev=-85,part='a',sp=S)
c('v34',v0[0]-.5,vm,silent=1,bg=0,lev=-50,vo=dict(k='d2v34',a=v0[0]-.1,b=v1[1]+.12,at=.4,radio=1),xcap=[["Magandang umaga.",v0[0],v0[1]],["Dumarami ang may\\Nkakaibang lagnat",v1[0],vm]],sp='Radio')
c('c34',6.0,6.0+(v1[1]-vm)+2.4,silent=1,lev=-85,part='b',z=1.7,cx=.36,cy=.06,xcap=[["dito sa Maynila.",6.02,6.0+(v1[1]-vm)]],sp='Radio')
two('c35',"Hindi pwede...","masyado pang maaga!",pre=1.0,post=.6,part='a',sp='Sabel')
s=A['d2c35']['spans'];c('c35',min(s[-1][1]+.8,10.6),min(s[-1][1]+.8,10.6)+3.2,silent=1,lev=-42,part='b',bl=1,ov=[['babala_big',540,760,.92,.05]],sp=S)
c('c36',1.5,11.8,silent=1,lev=-30,fo=.4,z2=[8.6,1.8,.05,.44],sp=S)
d=lambda i:'d2'+i
CF=dict(
 amb=[[0,[d('c07'),'a'],[[d('c01'),8.9,13.8]],-49],[[d('c07'),'a'],d('c08'),[[d('c07'),8.2,13.8]],-46],[d('c08'),d('c14'),[[d('c11'),7.2,13.8]],-47],
      [d('c14'),d('c21'),[[d('c12'),7.4,12.0]],-49],[d('c21'),d('c22'),[[d('c21'),8,13.8]],-42],[d('c22'),d('c25'),[[d('c24'),10.7,13.8]],-49],[d('c25'),d('c29'),[[d('c27'),5.2,9.6]],-45],
      [d('c29'),d('c30'),[[d('c24'),10.7,13.8]],-49],[d('c30'),d('c34'),[[d('c30'),10.4,13.8]],-45],[d('c34'),d('c36'),[[d('c24'),10.7,13.8]],-49],[d('c36'),'end',[[d('c36'),3,12]],-34]],
 fx=[['w',d('c08'),-.35,.28],['w',d('c14'),-.35,.28],['w',d('c21'),-.35,.28],['w',d('c25'),-.35,.28],['w',d('c34'),-.35,.28],
     ['h',['sp',d('c06'),0],-.2,.2],['s',[d('c07'),'b'],-.1,.25],['l',[d('c07'),'b'],.1,.14],['s',[d('c16'),'a'],1.15,.2],['l',[d('c16'),'a'],1.3,.12],
     ['h',['sp',d('c17'),0],-.2,.2],['W',d('c18'),.4,0.45],['W',d('c19'),1.6,0.52],['W',d('c19'),5.5,0.52],['H',d('c20'),-.1,.25],['W',d('c22'),1.0,0.42],['s',[d('c23'),'b'],-.1,.22],['l',[d('c23'),'b'],.1,.12],
     ['h',['sp',d('c29'),0],-.2,.2],['h',['sp',d('c32'),0],-.2,.2],['s',[d('c35'),'b'],-.1,.3],['H',[d('c35'),'b'],.05,.3],['H',d('c36'),5.5,.3],['w','end',-.25,.3],['H','end',.15,.2]],
 beat=[[d('c16'),d('c18'),.2],[[d('c35'),'a'],'end',.24]])
