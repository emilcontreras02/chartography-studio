import json

CH = {
 'Dante': "DANTE: Filipino man, 38, clearly overweight, about 200 lb, round face, double chin, big belly, curly messy black hair, faded mustard polo, dark trousers",
 'Liza': "LIZA: Filipina, 34, light-blue blouse, maroon skirt, black hair in a low ponytail",
 'Cora': "ALING CORA: 56, curly gray hair, floral house dress",
 'Nestor': "MANG NESTOR: Filipino man, 51, glasses, gray mustache, beige polo",
 'Temyong': "TEMYONG: Filipino man, 42, short hair, scar through one eyebrow, red-white striped sleeveless shirt, white towel around his neck",
 'Boyet': "BOYET: slim Filipino man, 31, wavy hair, blue checkered shirt over a white undershirt, towel on his shoulder",
 'Nardo': "NARDO: Filipino man, 46, navy cap, light-green polo, mole above his right eyebrow",
 'JunJun': "JUN-JUN: thin Filipino teenage boy, 16, very short buzz-cut black hair, big ears, narrow face, one crooked front tooth, old faded red-white striped sleeveless shirt with a torn sleeve, dark shorts, rubber slippers; clearly younger and much thinner than every other man",
}
SPK = {'Dante':'Dante','Liza':'Liza','Cora':'Aling Cora','Nestor':'Mang Nestor','Temyong':'Temyong','Boyet':'Boyet','Nardo':'Nardo','JunJun':'Jun-Jun'}

PLACES = {
 1: "Reyes backyard, the grey overcast morning after the fire, Philippines 1996. The burned black kariton stands in the LEFT foreground with thin smoke rising.",
 2: "Reyes kitchen, early evening, Philippines 1996: wooden walls, a small table, warm dim light.",
 3: "Boyet's sari-sari store, morning, Philippines 1996.",
 4: "Roadside in front of the public school gate, afternoon, Philippines 1996: Temyong's small wooden merienda stall with a faded tarp roof and trays of banana-cue and turon.",
 5: "Reyes backyard, later the same overcast day, Philippines 1996, bamboo fence and wooden gate.",
 6: "Roadside by the public school gate, bright morning, Philippines 1996.",
 7: "Reyes backyard at night under one dim yellow bulb, Philippines 1996.",
}

# id, scene, speaker(None=silent), line, positions, looking, action, cast(in frame), mode, imgs, opener, end
C = []
def add(*a): C.append(a)

P1 = "Mang Nestor LEFT behind the burned kariton, Aling Cora behind Mang Nestor, Dante CENTER, Temyong RIGHT at the open wooden gate."
add('c01',1,'Temyong',"Nasa bahay ako. Maraming lalaki rito ang may ganyang damit.",P1,"Temyong looks straight at DANTE.","Temyong raises both hands a little, denying it. Dante holds the torn red-white cloth and stares at him.",['Dante','Temyong','Nestor','Cora'],'start',['e4s_c01'],True,False)
add('c02',1,'Cora',"Pero kapareho talaga ng suot mo 'yang punit na tela, Temyong.",P1,"Aling Cora looks at the cloth in Dante's hand, then straight at TEMYONG.","Aling Cora points at the cloth. Temyong shifts uneasily at the gate.",['Dante','Temyong','Nestor','Cora'],'start',[],False,False)
add('c03',1,'Nestor',"Huwag muna tayong magturuan. Aalamin natin ang totoong nangyari.",P1,"Mang Nestor looks at Aling Cora, then at TEMYONG.","Mang Nestor raises one hand to calm everyone. Nobody moves from their place.",['Dante','Temyong','Nestor','Cora'],'start',[],False,False)
add('c04',1,'Dante',"Hindi ako gaganti. Pero hindi rin ako mananahimik.",P1,"Dante looks straight at TEMYONG.","Dante folds the torn cloth slowly and keeps it in his fist. Calm, serious, not aggressive.",['Dante','Temyong','Nestor','Cora'],'start',[],False,False)
P1b = "Mang Nestor LEFT behind the burned kariton, Aling Cora behind him, Dante CENTER, Liza RIGHT beside Dante, Temyong far RIGHT at the gate."
add('c05',1,'Liza',"Ang mahalaga, malaman natin kung sino talaga ang gumawa nito.",P1b,"Liza looks at MANG NESTOR.","Liza (light-blue blouse, maroon skirt) steps in from the RIGHT and stands beside Dante, touching his arm.",['Dante','Liza','Temyong','Nestor','Cora'],'ingr',['fat_ref_Liza'],False,False)
add('c06',1,'Temyong',"Wala akong kinalaman diyan. Hindi ko sisirain ang hanapbuhay mo.",P1b,"Temyong looks at DANTE.","Temyong lowers his hands, turns and walks out through the gate on the RIGHT.",['Dante','Liza','Temyong','Nestor','Cora'],'start',[],False,False)
add('c07',1,'Cora',"Ewan ko, Dante. Ilang taon mo kaming binigo.",P1b.replace(', Temyong far RIGHT at the gate',''),"Aling Cora looks at DANTE.","Aling Cora shakes her head. Dante lowers his eyes but does not argue.",['Dante','Liza','Nestor','Cora'],'start',[],False,False)
add('c08',1,'Dante',"Aayusin ko ulit 'to. Hindi dito matatapos ang lahat.",P1b.replace(', Temyong far RIGHT at the gate',''),"Dante looks at the burned kariton, then at LIZA.","Dante picks up a half-burned plank from the ground and holds it firmly. Liza nods.",['Dante','Liza','Nestor','Cora'],'start',[],False,True)

P2 = "Dante LEFT by the small table. Liza RIGHT."
add('c09',2,None,None,P2,"Dante watches Liza. Liza looks at the bag.","Liza picks up the old packed travel bag from the floor beside her and sets it on the table between them. Dante sees it and freezes. The floor is clean: no bottles anywhere.",['Dante','Liza'],'start',['e4s_c09'],True,False)
add('c10',2,'Liza',"Ito 'yung bag na inihanda ko noong gusto na kitang iwan.",P2,"Liza looks at DANTE.","Liza rests her hand on the packed bag.",['Dante','Liza'],'start',[],False,False)
add('c11',2,'Dante',"Handa kong isuko ang kariton, basta maging payapa lang tayo.",P2,"Dante looks straight at LIZA.","Dante speaks quietly and sincerely, his hands open.",['Dante','Liza'],'start',[],False,False)
add('c12',2,'Liza',"Hindi mo kailangang isuko ang pangarap mo, Dante.",P2,"Liza looks at DANTE with a softer face.","Liza unzips the bag.",['Dante','Liza'],'start',[],False,False)
add('c13',2,'Dante',"Akala ko, aalis ka na talaga.",P2,"Dante looks at LIZA's hands.","Liza takes a folded blouse out of the bag. Dante watches, surprised.",['Dante','Liza'],'start',[],False,False)
add('c14',2,'Liza',"Hindi na. Dito lang ako. Sabay nating itatayo ulit.",P2,"Liza looks at DANTE and gives a small real smile.","Liza holds the folded blouse to her chest, then puts the empty bag down on the floor.",['Dante','Liza'],'start',[],False,True)

P3 = "Boyet LEFT behind the store counter. Dante CENTER in front of the counter. Nardo RIGHT, standing still and facing Dante. Nobody else is in the shot."
add('c15',3,'Nardo',"Dante! May nakita ako noong gabing nasunog ang kariton mo.",P3,"Nardo looks at DANTE.","Nardo (navy cap, light-green polo), a little out of breath, stands at the RIGHT facing Dante and speaks to him; Dante turns to Nardo. All three stay fully in frame, head to toe.",['Dante','Boyet','Nardo'],'ingr',['e4s_c15','fat_ref_Dante','e2r_Nardo'],True,False)
P3b = "Boyet LEFT behind the store counter. Dante CENTER. Nardo RIGHT."
add('c16',3,'Dante',"Ano'ng nakita mo, Nardo? Sabihin mo.",P3b,"Dante turns and looks at NARDO.","Dante steps closer to Nardo. Boyet stops arranging the jars.",['Dante','Boyet','Nardo'],'start',[],False,False)
add('c17',3,'Nardo',"May binatilyong tumakbo palabas ng likod-bahay ninyo.",P3b,"Nardo looks at DANTE.","Nardo points back toward the street. Boyet leans forward to listen.",['Dante','Boyet','Nardo'],'start',[],False,False)
add('c18',3,'Boyet',"Binatilyo? Payat ba? Parang si Jun-Jun, 'yung pamangkin ni Temyong.",P3b,"Boyet looks at NARDO.","Boyet leans over the counter, frowning.",['Dante','Boyet','Nardo'],'start',[],False,False)
add('c19',3,'Nardo',"Hindi ko nakita ang mukha. Pero punit ang manggas ng damit niya.",P3b,"Nardo looks at BOYET, then at Dante.","Nardo touches his own sleeve. Dante looks down at the torn striped cloth in his hand.",['Dante','Boyet','Nardo'],'start',[],False,False)
add('c20',3,'Dante',"Kakausapin ko siya. Nang mahinahon, walang gulo.",P3b,"Dante looks at BOYET and NARDO.","Dante puts the cloth in his pocket. Boyet nods, relieved that Dante is calm.",['Dante','Boyet','Nardo'],'start',[],False,True)

P4 = "Dante LEFT in front of the stall. Temyong CENTER behind his stall. Jun-Jun RIGHT beside the stall holding a tray."
add('c21',4,'Dante',"Jun-Jun, sandali lang. May itatanong lang ako sa 'yo.",P4,"Dante looks at JUN-JUN. Jun-Jun looks nervously at Temyong.","Dante walks in from the LEFT and stops in front of the stall. A thin teenage boy, Jun-Jun, stands at the RIGHT holding a tray of turon.",['Dante','Temyong','JunJun'],'ingr',['e4s_c21','fat_ref_Dante'],True,False)
add('c22',4,'Dante',"Bakit punit ang manggas ng damit mo?",P4,"Dante looks at JUN-JUN's torn sleeve.","Dante points gently at the boy's torn sleeve. Jun-Jun grips the tray tighter.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c23',4,'JunJun',"Wala po 'to, Kuya Dante. Sumabit lang po.",P4,"Jun-Jun looks down at the ground, not at Dante.","Jun-Jun's hands shake. Temyong looks at his nephew.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c24',4,'Temyong',"Jun-Jun, tingnan mo ako. Bakit ka nanginginig?",P4,"Temyong looks at JUN-JUN.","Temyong comes around the stall and stands beside the boy.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c25',4,'JunJun',"Ako po ang nagtanggal ng piyesa. Gusto ko lang pong makatulong kay Tito.",P4,"Jun-Jun looks at DANTE, then lowers his head.","Jun-Jun breaks down and starts to cry. Temyong freezes.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c26',4,'JunJun',"Natumba po ang gasera ko sa dilim. Tumakbo po ako sa takot.",P4,"Jun-Jun looks down, crying.","Jun-Jun wipes his tears with his torn sleeve.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c27',4,'Temyong',"Hindi ko alam na ginawa mo 'yan. Bakit hindi mo sinabi sa akin?",P4,"Temyong looks at JUN-JUN.","Temyong is shocked and ashamed; he puts a hand on the boy's shoulder.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c28',4,'Dante',"Bata pa siya. Ayokong masira ang buhay niya dahil lang sa kariton.",P4,"Dante looks at TEMYONG.","Dante raises one hand gently to stop Temyong from scolding the boy.",['Dante','Temyong','JunJun'],'start',[],False,False)
add('c29',4,'Temyong',"Dante, patawarin mo kami. Hindi ko akalaing aabot sa ganito.",P4,"Temyong looks at DANTE.","Temyong bows his head. Dante nods quietly. Jun-Jun wipes his eyes.",['Dante','Temyong','JunJun'],'start',[],False,True)

P5 = "Dante LEFT beside the burned kariton. Liza RIGHT. Boyet comes in through the gate at the RIGHT."
add('c30',5,'Boyet',"O, simulan na natin. Hindi natin hahayaang matapos dito.",P5,"Boyet looks at DANTE.","Boyet (blue checkered shirt, towel on shoulder) walks in carrying a small wooden toolbox and sets it down beside the burned kariton. Dante rolls up his sleeves.",['Dante','Liza','Boyet'],'ingr',['e4s_c30','fat_ref_Boyet'],True,False)
P5b = "Mang Nestor and Aling Cora LEFT behind the burned kariton. Dante CENTER. Liza and Boyet RIGHT. Temyong and Jun-Jun come in through the gate at the far RIGHT."
add('c31',5,'JunJun',"Kuya Dante, dala po namin ang dalawang gulong ni Tito.",P5b,"Jun-Jun looks at DANTE.","Temyong and Jun-Jun walk in carrying two old wooden cart wheels and set them down beside the kariton.",['Dante','Liza','Boyet','Temyong','JunJun','Nestor','Cora'],'ingr',['e4r_JunJun','e2r_Temyong'],False,False)
P5c = "Mang Nestor and Aling Cora LEFT behind the kariton. Dante CENTER. Liza and Boyet RIGHT. Temyong and Jun-Jun far RIGHT."
add('c32',5,'Temyong',"Gamitin mo na muna. Mas kailangan mo ang mga 'yan.",P5c,"Temyong looks at DANTE.","Temyong rolls one wheel to Dante. Dante takes it and nods with gratitude.",['Dante','Liza','Boyet','Temyong','JunJun','Nestor','Cora'],'start',[],False,False)
add('c33',5,'Boyet',"Dahan-dahan lang. Siguraduhin nating matibay ang pagkakakabit.",P5c,"Boyet looks at the wheel.","Dante and Boyet lift the kariton frame while Temyong and Jun-Jun fit the new wheel onto the axle.",['Dante','Liza','Boyet','Temyong','JunJun','Nestor','Cora'],'start',[],False,False)
P5d = P5c
add('c34',5,'Cora',"Magpahinga muna kayo. Ako na ang bahala sa merienda ninyo.",P5d,"Aling Cora looks at DANTE.","Aling Cora steps forward from the LEFT and pats Dante's shoulder. Everyone stops working for a moment and turns to her.",['Dante','Liza','Boyet','Temyong','JunJun','Cora','Nestor'],'start',[],False,False)
add('c35',5,'Cora',"Nagkamali ako sa paghusga sa 'yo, Dante. Pasensya ka na.",P5d,"Aling Cora looks straight at DANTE.","Aling Cora speaks sincerely to Dante. Dante smiles and nods; the others smile too.",['Dante','Liza','Boyet','Temyong','JunJun','Cora','Nestor'],'start',[],False,True)

P6 = "Mang Nestor LEFT in front of the kariton. Dante CENTER behind the repaired kariton. Liza RIGHT beside Dante. Boyet far RIGHT. A long line of schoolchildren in front."
add('c36',6,'Boyet',"Dante, ang haba na naman ng pila natin!",P6,"Boyet looks at the long line, then at DANTE.","Liza (light-blue blouse, maroon skirt) steps in beside Dante behind the repaired kariton and starts wrapping sandwiches with him for the first time. Schoolchildren line up.",['Dante','Liza','Boyet','Nestor'],'ingr',['e4s_c36','fat_ref_Liza'],True,False)
add('c37',6,'Liza',"Dito na po ang susunod. Salamat sa paghihintay ninyo.",P6,"Liza looks at the schoolchild in front of her.","Liza hands a wrapped sandwich to a schoolchild. Dante looks at her with a proud smile.",['Dante','Liza','Boyet','Nestor'],'start',[],False,False)
P6t = "Temyong CENTER behind his own merienda stall. Jun-Jun RIGHT beside him arranging trays."
add('c38',6,'Temyong',"Dante! Bukas, sabay na tayong magbukas, ha?",P6t,"Temyong looks across the road toward the camera-LEFT (where Dante's kariton is).","Temyong waves across the road with a friendly grin. Jun-Jun arranges the turon trays and smiles.",['Temyong','JunJun'],'ingr',['e4s_c38','e4r_JunJun'],True,True)
add('c39',6,'Dante',"Mas masarap pala kapag magkakasama tayo.",P6,"Dante looks across the road, then at LIZA.","Dante waves back across the road, then smiles at Liza. Boyet serves the next child.",['Dante','Liza','Boyet','Nestor'],'start',[],False,True)

P7 = "Dante LEFT beside the rebuilt kariton. Liza RIGHT near the back door."
add('c40',7,None,None,P7,"Liza looks at Dante. Dante looks at the rebuilt kariton.","Quiet night. Dante wipes the rebuilt kariton with a cloth. Liza walks over from the back door and stands beside him.",['Dante','Liza'],'start',['e4s_c40'],True,False)
add('c41',7,'Liza',"Parang ibang tao ka na talaga ngayon, Dante.",P7.replace('near the back door','beside him'),"Liza looks at DANTE with a warm, relaxed face.","Liza leans on the kariton beside him.",['Dante','Liza'],'start',[],False,False)
add('c42',7,'Dante',"Iba na nga ako, Liza. Ito ang buhay na pipiliin ko araw-araw.",P7.replace('near the back door','beside him'),"Dante looks at LIZA, then ahead with a peaceful smile.","Dante puts his hand over Liza's hand. Liza rests her head on his shoulder. They stay still together under the yellow bulb; the camera slowly pulls back.",['Dante','Liza'],'start',[],False,True)

assert len(C)==42, len(C)

TAIL = ("IMAGE QUALITY: natural soft photographic look like a real film camera, keep the softness of the start frame; NO sharpening, NO outlines, NO HDR, no painted texture.\n"
        "Realistic natural acting, no over-acting, no extra lines. ABSOLUTELY NO captions, subtitles, names, numbers or any text in the picture.")

REFNAME = {'fat_ref_Liza':'LIZA','fat_ref_Dante':'DANTE','fat_ref_Boyet':'BOYET','fat_ref_Cora':'ALING CORA','e2r_Nardo':'NARDO','e2r_Temyong':'TEMYONG','e4r_JunJun':'JUN-JUN (the thin teenage boy)'}

jobs=[]; script=[]
prev=None; depth=0; lastscene=None
for (cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end) in C:
    n=int(cid[1:])
    if opener:
        previd=None; depth=0
    else:
        depth+=1
    if sp:
        head=f"E4C{n:02d}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural Tagalog: {SPK[sp]} says: \"{line}\" Everyone else stays silent with closed mouths. After the line nobody speaks again."
    else:
        head=f"E4C{n:02d}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound."
    chars=' '.join(CH[c]+'.' for c in cast)
    if mode=='start':
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. Continue exactly from the start frame: same place, same people in the same positions, same outfits and lighting."
        allimgs = imgs if opener else [f'e4s_{cid}']
    else:
        if opener:
            allimgs = imgs
            desc = "Image 1 shows the place and the people already there: keep that place, light and positions."
            refs = imgs[1:]
        else:
            allimgs = [f'e4s_{cid}'] + imgs
            desc = "Image 1 is the start frame: continue exactly from it, same place, light and positions."
            refs = imgs
        for k,r in enumerate(refs):
            desc += f" Image {k+2} is {REFNAME[r]}'s reference: same face, hair and outfit."
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. "+desc
    prompt="\n".join([head, "POSITIONS: "+pos, "LOOKING: "+look, "ACTION: "+act, "CHARACTERS: "+chars, "PLACE: "+PLACES[s], cam, TAIL])
    if cid=='c15':
        prompt=prompt.replace("Image 1 shows the place and the people already there: keep that place, light and positions.","Image 1 shows the store: use its counter, shelves, Boyet behind the counter and the light. Aling Cora is NOT in this clip.")
    if cid=='c30':
        prompt=prompt.replace("PLACE: "+PLACES[5], "PLACE: "+PLACES[5]+" THE KARITON IS STILL BURNED: its wood is black and charred, the awning is gone, one wheel is broken.")
    if sp and 'Dante' in cast and sp!='Dante':
        pass
    j=dict(id=cid,s=s,line=line or "",sp=SPK[sp] if sp else "",prompt=prompt,mode=mode,imgs=allimgs,opener=opener,end=end,depth=depth,prev=None if opener else previd)
    jobs.append(j); previd=cid
    script.append(dict(id=cid,scene=s,speaker=SPK[sp] if sp else "SILENT",line=line or ""))

# c39 chains from c37 (c38 is its own opener)
for j in jobs:
    if j['id']=='c39': j['prev']='c37'; j['depth']=2
json.dump(jobs,open('jobs_all.json','w'),ensure_ascii=False)
HOLD={'c31','c32','c33','c34','c35','c38'}
json.dump([j for j in jobs if j['id'] not in HOLD],open('jobs.json','w'),ensure_ascii=False)
json.dump(script,open('script.json','w'),ensure_ascii=False,indent=1)
print(len(jobs), sum(1 for j in jobs if j['sp']), max(len(j['prompt']) for j in jobs), len(json.dumps(jobs,ensure_ascii=False)))
for j in jobs: print(j['id'],j['s'],j['mode'],'+'.join(j['imgs']),'O' if j['opener'] else '','E' if j['end'] else '',j['depth'],j['prev'], len(j['line'].split()))
