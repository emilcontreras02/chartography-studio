import json,sys
EP=2; PFX='a2'; RUNPFX='A2'
CH = {
 'Clarisse': "CLARISSE: Filipina woman, 27, heart-shaped face, long straight black hair in a low ponytail, morena skin, light freckles across her nose, small silver cross necklace, red cardigan over a white top, jeans",
 'ElyB': "ELY: tall Filipino man, 31, angular face, deep-set eyes, shoulder-length wavy black hair worn loose, full beard, thin scar on his left cheekbone, tan skin, faded olive jacket over a worn gray shirt",
 'Ely': "ELY: tall Filipino man, 31, angular face, deep-set eyes, wavy black hair tied back in a short low ponytail, short neatly trimmed beard, thin scar on his left cheekbone, tan skin, faded olive jacket over a worn gray shirt",
 'Carlo': "CARLO: Filipino man, 29, round face, clean-shaven, gelled undercut hair, fair skin, thin wire glasses, slim navy suit, shiny watch",
 'Trixie': "TRIXIE: Filipina woman, 25, sharp V-shaped face, long platinum-ash hair, very fair skin, red lipstick, big gold hoop earrings, red party dress",
 'Cora': "NANAY CORA: Filipina woman, 55, plump round face, short curly hair with gray streaks, big kind eyes, round glasses, flowered duster dress with an apron",
 'Linda': "ATE LINDA: Filipina woman in her 50s, short permed hair, pink parish volunteer shirt",
 'Boy': "MANG BOY: Filipino man in his 60s, bald, white polo",
 'Rel': "RELATIVE: middle-aged Filipina aunt in a floral blouse",
}
SPK={'Clarisse':'Clarisse','ElyB':'Ely','Ely':'Ely','Carlo':'Carlo','Trixie':'Trixie','Cora':'Nanay Cora','Linda':'Ate Linda','Boy':'Mang Boy','Rel':'a relative (the aunt in the floral blouse)'}
PLACES={
 1:"The front steps of Quiapo Church at night in the Christmas season, 2026: wide stone steps, warm light from the open church doors, parol lanterns and Christmas lights.",
 2:"The courtyard of Quiapo Church at dawn during Simbang Gabi, 2026: blue early light, warm parol lanterns, churchgoers walking in.",
 3:"A simple civil wedding room at Manila City Hall, 2026: plain office walls, a Philippine flag, a wooden table with a document and a pen.",
 4:"A small old-style neighborhood barbershop in Manila, 2026: a big mirror, a classic barber chair.",
 5:"Inside a provincial bus traveling to Iloilo in the daytime, 2026: small parols hanging by the windows, fields passing outside.",
 6:"The front of the Montemayor family's old two-story wooden house in Iloilo in the early evening, 2026: a big lit parol and Christmas lights on the porch.",
 7:"The Montemayor family living room in Iloilo at night, 2026: Christmas decorations, a lit parol, relatives in the background.",
}
C=[]
def add(*a): C.append(a)
P1="Ely seated LEFT on the church steps. Clarisse seated RIGHT holding her phone and the red scarf."
E1=['ElyB','Clarisse']
add('c01',1,'Clarisse',"Bakit ako? Hindi mo naman ako kilala.",P1,"Clarisse studies ELY's serious face.","Clarisse's nervous laugh fades.",E1,'start',['a2s_c01'],True,False)
add('c02',1,'ElyB',"Kailangan ko rin ng pamilyang makakasama ngayong Pasko.",P1,"Ely looks at CLARISSE.","Ely speaks sincerely, hands relaxed on his knees.",E1,'start',[],False,False)
add('c03',1,'Clarisse',"Pero wala ka bang ibang puwedeng lapitan?",P1,"Clarisse looks at ELY.","Clarisse fidgets with the red scarf on her lap.",E1,'start',[],False,False)
add('c04',1,'ElyB',"Wala akong hihingin sa 'yo. Hindi kita sasaktan.",P1,"Ely looks at CLARISSE.","Ely slowly shakes his head, making a promise.",E1,'start',[],False,False)
add('c05',1,'Clarisse',"Isang kondisyon. Hanggang Noche Buena lang ang kasunduan natin.",P1,"Clarisse looks at ELY.","Clarisse raises one finger.",E1,'ingr',['a1r_Ely','a1r_Clarisse'],False,False)
add('c06',1,'ElyB',"Sang-ayon ako. Ikaw ang masusunod.",P1,"Ely looks at CLARISSE.","Ely nods once.",E1,'start',[],False,False)
add('c07',1,'Clarisse',"Sige. Pero huwag mong pagsisisihan ito.",P1,"Clarisse looks at ELY.","Clarisse slowly holds out her right hand.",E1,'start',[],False,False)
add('c08',1,'ElyB',"Salamat, Isay.",P1,"Ely looks at CLARISSE.","Ely gently shakes her hand. Both stay seated.",E1,'start',[],False,True)
P2="Clarisse LEFT, Ely RIGHT, walking side by side. Churchgoers in the background."
E2=['Clarisse','ElyB']
add('c09',2,'Clarisse',"Hindi ko akalaing dito magsisimula ang lahat.",P2,"Clarisse looks up at the church, then at ELY.","They walk slowly as church bells ring.",E2,'start',['a2s_c09'],True,False)
add('c10',2,'ElyB',"Minsan, ang pinakamagandang simula ay hindi inaasahan.",P2,"Ely looks at CLARISSE.","Ely gives her a quiet reassuring smile.",E2,'start',[],False,False)
add('c11',2,None,None,P2,"They look up at a hanging parol.","They pause under a glowing parol as people walk into the church for Simbang Gabi.",E2,'start',[],False,False)
add('c12',2,'Clarisse',"Handa ka na ba sa susunod nating gagawin?",P2,"Clarisse looks at ELY.","Clarisse straightens her cardigan and takes a deep breath.",E2,'start',[],False,False)
add('c13',2,'ElyB',"Kung kasama kita, handa ako.",P2,"Ely looks at CLARISSE.","Ely offers his arm. Clarisse hesitates, then takes it.",E2,'start',[],False,False)
add('c14',2,None,None,P2,"They look ahead.","They walk away together under the Christmas lanterns.",E2,'start',[],False,True)
P3="Clarisse LEFT beside the table, Ate Linda behind her. Ely RIGHT, Mang Boy behind him."
E3=['Clarisse','ElyB','Linda','Boy']
add('c15',3,'Linda',"Isay, anak, siguraduhin mong ito talaga ang gusto mo.",P3,"Ate Linda looks at CLARISSE.","Ate Linda gently fixes Clarisse's cardigan.",E3,'start',['a2s_c15'],True,False)
add('c16',3,'Clarisse',"Opo, Ate. Paninindigan ko ang desisyon ko.",P3,"Clarisse looks at ATE LINDA.","Clarisse nods firmly, her fingers trembling.",E3,'start',[],False,False)
add('c17',3,'Boy',"Ely, alagaan mo si Isay. Mabuting bata 'yan.",P3,"Mang Boy looks at ELY.","Mang Boy puts a hand on Ely's shoulder.",E3,'start',[],False,False)
add('c18',3,'ElyB',"Pangako po. Hindi ko sasayangin ang tiwala niya.",P3,"Ely looks at MANG BOY.","Ely nods sincerely, standing straight.",E3,'start',[],False,False)
add('c19',3,None,None,P3,"Clarisse looks down at the document.","Clarisse bends and signs the document with the pen while Ate Linda watches proudly.",E3,'start',[],False,False)
add('c20',3,None,None,P3,"Ely looks down at the document.","Ely signs beside her signature. Mang Boy signs as witness.",E3,'start',[],False,False)
add('c21',3,'Clarisse',"So... kasal na talaga tayo?",P3,"Clarisse looks at ELY, unsure.","Clarisse holds out her hand awkwardly.",E3,'start',[],False,False)
add('c22',3,'ElyB',"Oo, misis. Maligayang Pasko.",P3,"Ely looks at CLARISSE.","Ely shakes her hand shyly. Clarisse smiles awkwardly. No kiss.",E3,'start',[],False,True)
P4="Ely CENTER in the barber chair. Mang Boy behind him. Clarisse LEFT. Ate Linda RIGHT."
E4=['ElyB','Boy','Clarisse','Linda']
add('c23',4,'Boy',"Sandali lang, Ely. Tingnan natin ang tunay mong mukha.",P4,"Mang Boy looks at ELY in the mirror.","Mang Boy prepares his scissors and comb.",E4,'start',['a2s_c23'],True,False)
add('c24',4,'ElyB',"Maikli lang po. Huwag lang gagalawin ang peklat.",P4,"Ely looks at MANG BOY.","Ely points at the scar on his left cheekbone.",E4,'start',[],False,False)
E4b=['Ely','Boy','Clarisse','Linda']
add('c25',4,None,None,P4,"Everyone watches Ely.","Mang Boy trims Ely's beard short and neat and ties his wavy hair back in a short low ponytail. By the end Ely looks clean and handsome, scar still visible.",E4,'start',[],False,False)
add('c26',4,'Clarisse',"Sandali... ikaw ba talaga 'yan, Ely?",P4,"Clarisse stares at ELY.","Ely turns the chair to face her, now with hair tied back and a short trimmed beard.",E4b,'ingr',['a2r_Ely2'],False,False)
add('c27',4,'Linda',"Susmaryosep! Ang guwapo mo pala, iho!",P4,"Ate Linda looks at ELY.","Ate Linda gasps and covers her mouth.",E4b,'start',[],False,False)
add('c28',4,'Ely',"Ganito lang talaga ako kapag maayos ang buhok.",P4,"Ely looks at ATE LINDA, then at Clarisse.","Ely smiles modestly and fixes his olive jacket.",E4b,'start',[],False,False)
add('c29',4,'Clarisse',"Hindi ko alam kung saan ako titingin ngayon.",P4,"Clarisse looks away, then back at ELY.","Clarisse holds back a shy smile.",E4b,'start',[],False,False)
add('c30',4,'Boy',"Bagay sa 'yo, iho. Ingatan mo ang bagong ayos.",P4,"Mang Boy looks at ELY.","Mang Boy brushes the last loose hairs off Ely's shoulder.",E4b,'start',[],False,True)
P5="Clarisse LEFT by the bus window. Ely RIGHT beside her."
add('c31',5,'Clarisse',"Hindi ko alam kung paano kita ipakikilala sa pamilya ko.",P5,"Clarisse looks out the window, then at ELY.","Clarisse holds the red scarf, nervous. Ely stays calm.",['Clarisse','Ely'],'start',['a2s_c31'],True,True)
P6="Nanay Cora CENTER at the open door. Clarisse LEFT in front of her. Ely RIGHT holding a travel bag. Relatives in the background."
E6=['Cora','Clarisse','Ely']
add('c32',6,'Cora',"Isay! Anak! Sa wakas, nakauwi ka rin!",P6,"Nanay Cora looks at CLARISSE.","Nanay Cora rushes forward and hugs Clarisse.",E6,'start',['a2s_c32'],True,False)
add('c33',6,'Clarisse',"Nay, may gusto po akong ipakilala sa inyo.",P6,"Clarisse looks at NANAY CORA.","Clarisse steps aside and gestures toward Ely.",E6,'start',[],False,False)
add('c34',6,'Cora',"Sandali... siya ba ang asawa mong sinasabi mo?",P6,"Nanay Cora stares at ELY's worn jacket.","Nanay Cora's smile disappears. She freezes.",E6,'start',[],False,False)
add('c35',6,'Clarisse',"Opo, Nay. Asawa ko po si Ely.",P6,"Clarisse looks at NANAY CORA.","Clarisse takes Ely's hand and holds it tight.",E6,'start',[],False,False)
add('c36',6,'Ely',"Magandang gabi po. Salamat sa pagtanggap sa akin.",P6,"Ely looks at NANAY CORA.","Ely gives a polite small bow.",E6,'start',[],False,False)
add('c37',6,'Cora',"Halika muna. Marami pa tayong kailangang pag-usapan.",P6,"Nanay Cora looks at CLARISSE.","Nanay Cora waves them inside, still uneasy.",E6,'start',[],False,False)
add('c38',6,'Rel',"Siya raw ang napangasawa ni Isay? Pulubi daw 'yan.",P6,"The aunt whispers to another relative, looking at ELY.","In the background an aunt in a floral blouse whispers to another relative; they give Ely judgmental looks.",E6+['Rel'],'start',[],False,True)
P7="Trixie LEFT with arms crossed. Carlo CENTER beside her. Clarisse and Ely together on the RIGHT. Relatives in the background."
E7=['Trixie','Carlo','Clarisse','Ely']
add('c39',7,'Trixie',"Uy, Isay! Ito na ba 'yung napulot mo sa simbahan?",P7,"Trixie looks ELY up and down.","Trixie crosses her arms with a mocking smile.",E7,'start',['a2s_c39'],True,False)
add('c40',7,'Carlo',"Sa Christmas Day, ang CEO mismo ng Saavedra Group ang magpo-promote sa akin!",P7,"Carlo looks at the relatives.","Carlo fixes his navy suit and shows off his watch.",E7,'start',[],False,False)
add('c41',7,'Carlo',"Makikita n'yo kung sino ang may future.",P7,"Carlo looks at ELY.","Carlo pushes up his glasses and laughs. Trixie smiles beside him.",E7,'start',[],False,False)
add('c42',7,None,None,P7,"Ely looks at Carlo.","A tiny knowing smile appears on Ely's face. He quietly fixes his jacket. Nobody notices. The camera slowly pushes in on Ely.",E7,'start',[],False,True)
assert len(C)==42
TAIL=("IMAGE QUALITY: natural soft photographic look like a real film camera, keep the softness of the start frame; NO sharpening, NO outlines, NO HDR, no painted texture.\n"
      "Realistic natural acting, no over-acting, no extra lines. ABSOLUTELY NO captions, subtitles, names, numbers or any text in the picture.")
REFNAME={'a1r_Ely':'ELY (the bearded man)','a1r_Clarisse':'CLARISSE','a2r_Ely2':'ELY after his haircut (hair tied back, short beard)'}
jobs=[];script=[];previd=None;depth=0
for (cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end) in C:
    n=int(cid[1:])
    if opener: previd=None;depth=0
    else: depth+=1
    head=(f"{RUNPFX}C{n:02d}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural Tagalog: {SPK[sp]} says: \"{line}\" Everyone else stays silent with closed mouths. After the line nobody speaks again." if sp else f"{RUNPFX}C{n:02d}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound.")
    chars=' '.join(CH[c]+'.' for c in cast)
    if mode=='start':
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. Continue exactly from the start frame: same place, same people in the same positions, same outfits and lighting."
        allimgs= imgs if opener else [f'{PFX}s_{cid}']
    else:
        allimgs=[f'{PFX}s_{cid}']+imgs
        desc="Image 1 is the start frame: continue exactly from it, same place, light and positions."
        for k,r in enumerate(imgs): desc+=f" Image {k+2} is {REFNAME[r]}'s reference: same face, hair and outfit."
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. "+desc
    prompt="\n".join([head,"POSITIONS: "+pos,"LOOKING: "+look,"ACTION: "+act,"CHARACTERS: "+chars,"PLACE: "+PLACES[s],cam,TAIL])
    jobs.append(dict(id=cid,s=s,line=line or "",sp=SPK[sp] if sp else "",prompt=prompt,mode=mode,imgs=allimgs,opener=opener,end=end,depth=depth,prev=None if opener else previd))
    previd=cid
    script.append(dict(id=cid,scene=s,speaker=SPK[sp] if sp else "SILENT",line=line or ""))
json.dump(jobs,open('jobs.json','w'),ensure_ascii=False)
json.dump(script,open('script.json','w'),ensure_ascii=False,indent=1)
print(len(jobs),sum(1 for j in jobs if j['sp']),max(len(j['prompt']) for j in jobs))
