import json
CH = {
 'Clarisse': "CLARISSE: Filipina woman, 27, heart-shaped face, long straight black hair in a low ponytail, morena skin, light freckles across her nose, small silver cross necklace, red cardigan over a white top, jeans",
 'Ely': "ELY: tall Filipino man, 31, angular face, deep-set eyes, shoulder-length wavy black hair, full beard, thin scar on his left cheekbone, tan skin, faded olive jacket over a worn gray shirt",
 'Carlo': "CARLO: Filipino man, 29, round face, clean-shaven, gelled undercut hair, fair skin, thin wire glasses, slim navy suit, shiny watch",
 'Trixie': "TRIXIE: Filipina woman, 25, sharp V-shaped face, long platinum-ash hair, very fair skin, red lipstick, big gold hoop earrings, sparkly silver party dress",
 'Cora': "NANAY CORA: Filipina woman, 55, plump round face, short curly hair with gray streaks, big kind eyes, round glasses, flowered duster dress with an apron",
}
SPK = {'Clarisse':'Clarisse','Ely':'Ely','Carlo':'Carlo','Trixie':'Trixie','Cora':'Nanay Cora'}
PLACES = {
 1: "Hotel ballroom in Makati at night during an office Christmas party, 2026: a small stage with a microphone, a tall decorated Christmas tree, gold and red decorations, round tables, office guests in party clothes in the background.",
 2: "A busy Quiapo street in Manila at night in the Christmas season, 2026: colorful Christmas lights strung overhead, parol lantern stalls, wet pavement reflecting the lights, pedestrians and vendors in the background.",
 3: "The front steps of Quiapo Church at night in the Christmas season, 2026: wide stone steps, warm light from the open church doors, parol lanterns and Christmas lights, a few people passing far in the background.",
 4: "Nanay Cora's kitchen in an old wooden house in Iloilo at night, 2026: a lit star-shaped parol in the window, small Christmas lights, a wooden table with bowls and ingredients for Noche Buena.",
}
C=[]
def add(*a): C.append(a)
# id, scene, speaker, line, positions, looking, action, cast, mode, imgs, opener, end
P1="Carlo CENTER on the stage holding a microphone. Trixie LEFT among the guests. Clarisse RIGHT in the foreground holding a hand-knitted red scarf."
CA=['Carlo','Trixie','Clarisse']
add('c01',1,'Carlo',"Ngayong gabi, gusto kong ipakilala ang babaeng tunay kong mahal!",P1,"Carlo looks out at the guests.","Carlo raises the microphone with a big showman smile. The guests turn toward the stage. Clarisse smiles hopefully, holding the scarf.",CA,'start',['a1s_c01'],True,False)
add('c02',1,'Clarisse',"Para sa 'yo 'yan, Carlo. Ako mismo ang gumawa.",P1,"Clarisse looks lovingly at CARLO on the stage.","Clarisse lifts the hand-knitted scarf a little and whispers happily, smiling.",CA,'start',[],False,False)
add('c03',1,'Carlo',"Trixie, halika rito. Ikaw ang gusto kong makasama.",P1,"Carlo looks at TRIXIE, not at Clarisse.","Carlo stretches his free hand out toward Trixie. Clarisse's smile freezes.",CA,'start',[],False,False)
add('c04',1,'Trixie',"Finally, hindi na natin kailangang magtago, babe.",P1.replace('Trixie LEFT among the guests','Trixie LEFT walking up to the stage'),"Trixie looks at CARLO with a smug smile.","Trixie walks confidently from the LEFT up to Carlo and stands at his left side. Guests whisper.",CA,'start',[],False,False)
P1b="Trixie LEFT beside Carlo on the stage. Carlo CENTER on the stage. Clarisse RIGHT in the foreground holding the red scarf."
add('c05',1,None,None,P1b,"Carlo and Trixie look at each other.","Trixie gives Carlo a quick peck on the CHEEK only. Carlo smiles proudly. Clarisse stares, stunned.",CA,'start',[],False,False)
add('c06',1,'Clarisse',"Carlo... ano'ng ibig sabihin nito?",P1b,"Clarisse stares at CARLO.","Clarisse's smile disappears. Her fingers tighten around the scarf. Her voice shakes.",CA,'start',[],False,False)
add('c07',1,'Carlo',"Tapos na tayo, Isay. Huwag ka nang mag-eksena.",P1b,"Carlo looks coldly at CLARISSE.","Carlo waves his free hand dismissively.",CA,'start',[],False,False)
add('c08',1,'Carlo',"Palagi kang nasa feeding program. Hindi ka na bagay sa mundo ko.",P1b,"Carlo looks down at CLARISSE.","Carlo points at Clarisse's simple red cardigan and jeans. Trixie smirks.",CA,'start',[],False,False)
add('c09',1,'Trixie',"Pinsan, hindi lahat nadadaan sa pagiging mabait.",P1b,"Trixie looks at CLARISSE with a mocking smile.","Trixie folds her arms and leans against Carlo.",CA,'start',[],False,False)
P1c="Trixie LEFT. Carlo CENTER, now stepped down from the stage in front of Clarisse. Clarisse RIGHT holding the red scarf."
add('c10',1,'Carlo',"Ayan na naman ang scarf mo. Parang charity work lang.",P1c,"Carlo looks at the scarf in CLARISSE's hands.","Carlo steps down from the stage and pulls the red scarf out of Clarisse's hands.",CA,'start',[],False,False)
add('c11',1,None,None,P1c,"Clarisse looks down at the floor.","Carlo lets the red scarf drop. It falls crumpled on the floor beside Clarisse's shoes. Guests gasp and some laugh.",CA,'start',[],False,False)
add('c12',1,'Trixie',"Ay, Isay. Baka gusto mong pulutin. Gawa mo 'yan, eh.",P1c,"Trixie looks down at the scarf, then at CLARISSE.","Trixie laughs. Carlo smirks. Guests in the background exchange amused looks.",CA,'start',[],False,False)
add('c13',1,None,None,P1c,"Clarisse looks at the laughing guests.","Clarisse's eyes fill with tears. She slowly bends down and picks up the red scarf from the floor.",CA,'start',[],False,False)
add('c14',1,'Clarisse',"Hindi ko deserve 'to...",P1c,"Clarisse looks down, avoiding everyone's eyes.","Clarisse clutches the scarf to her chest, turns and walks away to the RIGHT toward the ballroom doors.",CA,'start',[],False,True)

P2="Clarisse CENTER walking alone toward the camera. Pedestrians and vendors far in the background."
add('c15',2,'Clarisse',"Pitong taon... gano'n lang pala kadaling itapon.",P2,"Clarisse looks down at the wet pavement.","Clarisse walks slowly under the Christmas lights holding the red scarf, crying quietly. She speaks to herself.",['Clarisse'],'start',['a1s_c15'],True,False)
add('c16',2,None,None,P2.replace('walking alone toward the camera','stopped beside a parol stall'),"Clarisse looks at a family buying a parol.","Clarisse stops. A child laughs as her family buys a glowing parol. Clarisse wipes a tear and looks away.",['Clarisse'],'start',[],False,True)

P3="Ely seated LEFT on the church steps. Clarisse seated RIGHT, two steps away from him."
EC=['Ely','Clarisse']
add('c17',3,'Ely',"Mukhang mabigat ang gabi mo.",P3,"Ely looks gently at CLARISSE without staring.","Clarisse sits on the steps crying, the red scarf on her lap. Ely, holding a small wrapped puto bumbong, speaks softly to her.",EC,'start',['a1s_c17'],True,False)
add('c18',3,'Clarisse',"Hindi naman halata, 'no?",P3,"Clarisse glances at ELY.","Clarisse wipes her cheek and tries a weak smile.",EC,'start',[],False,False)
add('c19',3,None,None,P3,"Ely glances at Clarisse, then at his food.","Ely quietly breaks his purple puto bumbong in half and holds one half out toward Clarisse.",EC,'start',[],False,False)
add('c20',3,'Ely',"Hati tayo. Mainit pa.",P3,"Ely looks at CLARISSE.","Ely patiently holds the food out to her without forcing it.",EC,'start',[],False,False)
add('c21',3,'Clarisse',"Sa 'yo na lang. Baka gutom ka rin.",P3,"Clarisse looks at ELY's face.","Clarisse hesitates, then slowly accepts the half puto bumbong.",EC,'start',[],False,False)
add('c22',3,'Ely',"Mas masarap kapag may kasalo.",P3,"Ely looks at CLARISSE, then at the church doors.","Ely smiles faintly and rests his own half on his knee.",EC,'start',[],False,False)
add('c23',3,'Clarisse',"Iniwan ako ng taong akala ko makakasama ko habang-buhay.",P3,"Clarisse looks toward the church doors.","Clarisse holds the puto bumbong but does not eat. Tears in her eyes.",EC,'start',[],False,False)
add('c24',3,'Ely',"Minsan, ang pag-alis nila ang simula ng paglaya mo.",P3,"Ely looks calmly at CLARISSE.","Ely speaks softly, without judgment.",EC,'ingr',['a1r_Ely','a1r_Clarisse'],False,False)
add('c25',3,'Clarisse',"Parang ang dali mong magsalita. Naranasan mo na ba?",P3,"Clarisse studies ELY's face.","Clarisse tilts her head, curious.",EC,'start',[],False,False)
add('c26',3,'Ely',"Oo. Dati, akala ko nasa akin na ang lahat.",P3,"Ely looks down at his hands.","Ely's face darkens for a moment, remembering.",EC,'start',[],False,False)
add('c27',3,'Clarisse',"Tapos, nawala lahat?",P3,"Clarisse looks straight at ELY.","Clarisse leans a little toward him.",EC,'start',[],False,False)
add('c28',3,'Ely',"Hindi lahat ng nawawala, kailangang habulin.",P3,"Ely looks at the Christmas lights.","Ely gives a small restrained smile.",EC,'start',[],False,False)
add('c29',3,'Clarisse',"Ang lalim mo naman magsalita para sa isang estranghero.",P3,"Clarisse looks at ELY with a small real smile.","Clarisse finally takes a bite of the puto bumbong.",EC,'start',[],False,False)
add('c30',3,'Ely',"Estranghero lang ako ngayong gabi. Siguro.",P3,"Ely glances at CLARISSE.","Ely gives a mysterious half-smile.",EC,'start',[],False,False)
add('c31',3,None,None,P3,"Clarisse looks down at her phone.","Clarisse's phone vibrates and lights up with an incoming call. She looks at it, worried, and lifts it to her ear.",EC,'ingr',['a1r_Ely','a1r_Clarisse'],False,False)
P3p="Ely seated LEFT on the church steps. Clarisse seated RIGHT holding her phone to her ear."
add('c33',3,'Clarisse',"Opo, Nay. Kumusta po kayo diyan?",P3p,"Clarisse looks away from Ely, at the street.","Clarisse forces a cheerful voice on the phone.",EC,'start',[],False,False)
add('c35',3,'Clarisse',"Nay, may sasabihin po sana ako...",P3p,"Clarisse looks down at the red scarf on her lap.","Clarisse takes a breath, getting ready to tell the truth.",EC,'start',[],False,False)
add('c37',3,'Clarisse',"Nay... may asawa na po ako.",P3p,"Clarisse stares into the distance.","The words slip out before she can stop herself. Her eyes go wide in shock at what she said. Ely turns his head toward her.",EC,'ingr',['a1r_Ely','a1r_Clarisse'],False,False)
add('c39',3,None,None,P3p,"Clarisse looks at Ely, then at her phone.","Clarisse quickly lowers the phone and ends the call with her thumb, panicking.",EC,'start',[],False,False)
P4="Ely seated LEFT on the church steps, turned toward Clarisse. Clarisse seated RIGHT holding her phone in her lap."
add('c40',3,'Clarisse',"Diyos ko... ano'ng ginawa ko?",P4,"Clarisse looks at the phone in disbelief.","Clarisse covers her face with one hand, embarrassed by her own lie.",EC,'start',[],False,False)
add('c41',3,'Ely',"Pakasalan mo ako.",P4,"Ely looks straight into CLARISSE's eyes.","Ely says it calmly and seriously, not laughing, not looking away.",EC,'ingr',['a1r_Ely','a1r_Clarisse'],False,False)
add('c42',3,'Clarisse',"Ha?! Ikaw? Seryoso ka ba? Hindi kita kilala!",P4,"Clarisse stares at ELY, searching for a joke.","Clarisse laughs nervously through her tears. Ely stays completely serious, holding her gaze. The camera slowly pushes in on Ely's serious face.",EC,'start',[],False,True)

P5="Nanay Cora alone in her kitchen, CENTER, holding a phone to her ear."
add('c32',4,'Cora',"Anak! Excited na kami sa Noche Buena! Darating na si Carlo, 'di ba?",P5,"Nanay Cora looks happily off to the side while talking on the phone.","Nanay Cora talks excitedly on the phone, wiping one hand on her apron.",['Cora'],'start',['a1n'],True,True)
add('c34',4,'Cora',"Sabi ni Trixie, ipakikilala na raw natin siya sa buong angkan!",P5,"Nanay Cora looks proudly at the parol in the window while on the phone.","Nanay Cora beams with pride, talking on the phone.",['Cora'],'start',['a1n'],True,True)
add('c36',4,'Cora',"Ano 'yon, anak? May problema ba?",P5,"Nanay Cora looks down, concerned, while on the phone.","Nanay Cora's smile fades; she presses the phone closer to her ear.",['Cora'],'start',['a1n'],True,True)
add('c38',4,'Cora',"Ha?! Anak, ano'ng sinabi mo? May asawa ka na?!",P5,"Nanay Cora's eyes go wide, looking at nothing.","Nanay Cora nearly drops the phone in shock, her other hand on her chest.",['Cora'],'start',['a1n'],True,True)
assert len(C)==42,len(C)


OV={ # id: (still, positions, cast)
 'c06':('a1v_B3',"Close-up of Clarisse alone, holding the red scarf; the stage is off-screen to the LEFT.",['Clarisse']),
 'c07':('a1v_B4',"Trixie LEFT clinging to Carlo's arm, Carlo RIGHT on the stage holding the microphone.",['Trixie','Carlo']),
 'c08':('a1v_B2',"Close-up of Carlo alone on the stage with the microphone.",['Carlo']),
 'c09':('a1v_B4',"Trixie LEFT clinging to Carlo's arm, Carlo RIGHT on the stage.",['Trixie','Carlo']),
 'c10':('a1v_B5',"Carlo LEFT holding the red scarf, Clarisse RIGHT facing him.",['Carlo','Clarisse']),
 'c11':('a1v_B7',"Low shot of the floor: Carlo's shoes LEFT, Clarisse's sneakers RIGHT, the red scarf between them.",[]),
 'c12':('a1v_B4',"Trixie LEFT, Carlo RIGHT on the stage, both looking down at the scarf.",['Trixie','Carlo']),
 'c13':('a1v_B6',"Close-up of Clarisse alone, crying, holding the crumpled scarf.",['Clarisse']),
 'c14':('a1v_B6',"Close-up of Clarisse alone holding the scarf; she turns away to the RIGHT.",['Clarisse']),
 'c20':('a1v_S2',"Close-up of Ely alone on the steps; Clarisse is off-screen to the RIGHT.",['Ely']),
 'c21':('a1v_S3',"Close-up of Clarisse alone on the steps; Ely is off-screen to the LEFT.",['Clarisse']),
 'c22':('a1v_S2',"Close-up of Ely alone; Clarisse off-screen RIGHT.",['Ely']),
 'c23':('a1v_S3',"Close-up of Clarisse alone; Ely off-screen LEFT.",['Clarisse']),
 'c24':('a1v_S2',"Close-up of Ely alone; Clarisse off-screen RIGHT.",['Ely']),
 'c25':('a1v_S3',"Close-up of Clarisse alone; Ely off-screen LEFT.",['Clarisse']),
 'c26':('a1v_S2',"Close-up of Ely alone; Clarisse off-screen RIGHT.",['Ely']),
 'c27':('a1v_S4',"Ely seated LEFT, Clarisse seated RIGHT.",['Ely','Clarisse']),
 'c28':('a1v_S2',"Close-up of Ely alone; Clarisse off-screen RIGHT.",['Ely']),
 'c29':('a1v_S3',"Close-up of Clarisse alone; Ely off-screen LEFT.",['Clarisse']),
 'c30':('a1v_S2',"Close-up of Ely alone; Clarisse off-screen RIGHT.",['Ely']),
 'c31':('a1v_S4',"Ely seated LEFT, Clarisse seated RIGHT.",['Ely','Clarisse']),
 'c33':('a1v_S5',"Close-up of Clarisse on the phone; Ely soft at the LEFT edge.",['Clarisse']),
 'c35':('a1v_S5',"Close-up of Clarisse on the phone; Ely soft at the LEFT edge.",['Clarisse']),
 'c37':('a1v_S5',"Close-up of Clarisse on the phone; Ely soft at the LEFT edge.",['Clarisse']),
 'c39':('a1v_S5',"Close-up of Clarisse with the phone; Ely soft at the LEFT edge.",['Clarisse']),
 'c40':('a1v_S4',"Ely seated LEFT turned toward Clarisse, Clarisse seated RIGHT.",['Ely','Clarisse']),
 'c41':('a1v_S6',"Close-up of Ely alone, turned toward Clarisse off-screen RIGHT.",['Ely']),
 'c42':('a1v_S4',"Ely seated LEFT, Clarisse seated RIGHT.",['Ely','Clarisse']),
}
C2=[]
for (cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end) in C:
    if cid in OV:
        st,p,cs=OV[cid]
        act=act.replace("Ely turns his head toward her.","")
        C2.append((cid,s,sp,line,p,look,act,cs,'start',[st],True,end))
    else: C2.append((cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end))
C=C2

TAIL=("IMAGE QUALITY: natural soft photographic look like a real film camera, keep the softness of the start frame; NO sharpening, NO outlines, NO HDR, no painted texture.\n"
      "Realistic natural acting, no over-acting, no extra lines. ABSOLUTELY NO captions, subtitles, names, numbers or any text in the picture.")
REFNAME={'a1r_Ely':'ELY (the bearded man)','a1r_Clarisse':'CLARISSE'}
jobs=[];script=[];previd=None;depth=0
for (cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end) in C:
    n=int(cid[1:])
    if opener: previd=None;depth=0
    else: depth+=1
    if sp: head=f"A1C{n:02d}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural Tagalog: {SPK[sp]} says: \"{line}\" Everyone else stays silent with closed mouths. After the line nobody speaks again."
    else: head=f"A1C{n:02d}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound."
    chars=' '.join(CH[c]+'.' for c in cast) or 'No faces in this shot.'
    if mode=='start':
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. Continue exactly from the start frame: same place, same people in the same positions, same outfits and lighting."
        allimgs= imgs if opener else [f'a1s_{cid}']
    else:
        allimgs=[f'a1s_{cid}']+imgs
        desc="Image 1 is the start frame: continue exactly from it, same place, light and positions."
        for k,r in enumerate(imgs): desc+=f" Image {k+2} is {REFNAME[r]}'s reference: same face, hair and outfit."
        cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. "+desc
    prompt="\n".join([head,"POSITIONS: "+pos,"LOOKING: "+look,"ACTION: "+act,"CHARACTERS: "+chars,"PLACE: "+PLACES[s],cam,TAIL])
    jobs.append(dict(id=cid,s=s,line=line or "",sp=SPK[sp] if sp else "",prompt=prompt,mode=mode,imgs=allimgs,opener=opener,end=end,depth=depth,prev=None if opener else previd))
    previd=cid
    script.append(dict(id=cid,scene=s,speaker=SPK[sp] if sp else "SILENT",line=line or ""))
json.dump(jobs,open('jobs.json','w'),ensure_ascii=False)
json.dump(sorted(script,key=lambda x:int(x['id'][1:])),open('script.json','w'),ensure_ascii=False,indent=1)
print(len(jobs),sum(1 for j in jobs if j['sp']),max(len(j['prompt']) for j in jobs),len(json.dumps(jobs,ensure_ascii=False)))
for j in jobs: print(j['id'],j['mode'],'+'.join(j['imgs']),'O' if j['opener'] else '','E' if j['end'] else '',j['depth'],j['prev'])
