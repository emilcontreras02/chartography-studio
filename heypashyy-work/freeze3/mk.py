import json,re
src=open('/home/claude/fz2/mk.py').read();exec(src[:src.index("S=[")]);exec(src[src.index('TAIL="""'):src.index("J=[]")]);exec(src[src.index('P="Create'):src.index("G=[")])
CK=CL+", cream knit sweater"
RS="RYAN: man, 30, blond hair wet with snow, square jaw, cleft chin, light stubble, navy quarter-zip sweater under a thin gray coat covered with snow, silver watch"
TS="TASHA: Black woman, 26, short platinum blonde pixie curls, gold nose stud, big gold hoop earrings, hot-pink puffer jacket covered with snow, a scarf over her head"
NO=NO.replace("compass tattoo on his right forearm","compass tattoo on his right forearm")
LN=LI+", dark night, orange glow of the stove, two lanterns, frost on the window"
AP="A dark cold small apartment at night, frost on the inside of the window, no lights, one candle, empty food boxes on the floor"
DI="Inside the front hallway of an old American house at night, a white front door with one tall glass pane, warm lantern light inside, blizzard and darkness outside the glass"
DO="Seen from inside through the tall glass pane of a front door, frost on the edges of the glass, night blizzard outside, warm light from inside on their faces"
PO="The snowy front porch of an old white American house at night, blizzard, warm light from the door window"
MO="The front porch of an old white American house on a bright sunny winter morning, deep clean snow, blue sky"
W="Claire looks through the glass at Ryan, off camera on the right."
S=[
("c01","X1","none","","Nobody is in the picture.","Wind blows snow across the buried street. One house glows warm. Smoke rises from its chimney.","No people in the picture","A dark American suburban street at night buried in very deep snow, cars completely covered, one old white house with warm windows"),
("c02","A1","Noah","Day seven. The radio says tonight will be the coldest one yet.","Noah looks at the small radio, then at Claire.","Noah turns off a small battery radio on the table and says it.",CP+". "+NO,LN),
("c03","A1","Claire","How long will the generator last?","Claire looks at Noah.","Claire puts a log into the stove, closes the little door and asks it.",CP+". "+NO,LN),
("c04","A2","Noah","Long enough. You packed this place like you had a list.","Noah looks at Claire, off camera on the left.","Noah smiles a little and looks around the warm room.",NO,LN),
("c05","A3","Claire","I did have a list.","Claire looks at Noah, off camera on the right.","Claire smiles for a second, then looks at the fire and the smile fades.",CP,LN),
("c06","A4","none","","Claire looks at the pot of soup.","Claire stirs a pot of soup on top of the wood stove, tastes it, then fills two bowls. Steam rises.",CP,LN),
("c07","B1","Tasha","There's no food left, Ryan. There's nothing left.","Tasha looks at Ryan.","Tasha shakes an empty cracker box and drops it on the floor. Ryan sits still with his mouth closed.",RY+". "+TA,AP),
("c08","B2","Ryan","Claire has food. She has heat. She has everything.","Ryan looks at the frosted window.","Ryan rubs a small clear circle on the frosted window and looks out.",RY,AP),
("c09","B1","Tasha","She threw us out. She won't open that door.","Tasha looks at Ryan.","Tasha pulls a blanket tighter around herself and says it. Ryan listens with his mouth closed.",RY+". "+TA,AP),
("c10","B2","Ryan","She loved me for five years. She'll open it.","Ryan looks to the side, sure of himself.","Ryan puts on a thin gray coat and says it with a small proud smile.",RY,AP),
("c11","X2","none","","Ryan and Tasha look toward the glowing house.","Two people walk slowly away from the camera through deep snow, bent against the wind, toward the only house with light.",RS+". "+TS,"A dark American suburban street at night in a blizzard, one old white house with warm windows far ahead"),
("c12","A5","Noah","Stay here. I'll see who it is.","Noah looks toward the front door on the right.","Loud knocking is heard. Both turn their heads. Noah stands up. Claire stays calm with her mouth closed.",CP+". "+NO,LN),
("c13","A3","Claire","No. I know who it is.","Claire looks toward the front door, off camera on the right.","Claire puts her bowl down slowly and says it without fear.",CP,LN),
("c14","D1","none","","Claire looks at the front door.","Claire walks down the hallway toward the front door with a lantern in her hand. A dark shape moves behind the glass.",CP,DI),
("c15","D2","Ryan","Claire! Please... open the door!","Ryan looks through the glass, straight at the camera side.","Ryan knocks on the glass with his flat hand, shaking from the cold. Tasha hugs herself behind him with her mouth closed.",RS+". "+TS,DO),
("c16","D3","none","",W,"Claire lifts the lantern and looks at them through the glass. She does not touch the lock. Her eyes get wet, but her face stays calm.",CP,DI),
("c17","D2","Tasha","Our pipes burst. We have nowhere else to go!","Tasha looks through the glass.","Tasha steps up next to Ryan and says it, shivering. Ryan stays silent with his mouth closed.",RS+". "+TS,DO),
("c18","D3","Claire","I know how that feels. I once stood right where you're standing.",W,"Claire says it quietly, very still.",CP,DI),
("c19","D4","Ryan","What are you talking about? You've never been locked out.","Ryan looks through the glass.","Ryan wipes the snow from his eyes, confused.",RS,DO),
("c20","D5","Claire","You looked at me through this glass, Ryan. And you said... there's only enough for two.","Claire looks straight through the glass, close to the camera.","Claire says it slowly, every word clear, her eyes wet and strong.",CP,DI),
("c21","D4","Ryan","I never said that! I would never say that to you!","Ryan looks through the glass.","Ryan shakes his head and puts both hands on the glass.",RS,DO),
("c22","D6","Tasha","You said it to me! You said by winter, she'd be the one outside!","Tasha looks at Ryan, on the left.","Tasha turns to Ryan, angry, and says it. Then she covers her mouth with her glove.",TS,DO),
("c23","D4","Ryan","Tasha... stop talking.","Ryan looks at Tasha, off camera on the right, then back through the glass.","Ryan freezes, then says it through his teeth. His face falls.",RS,DO),
("c24","D3","Claire","Thank you, Tasha. That's all I needed to hear.","Claire looks through the glass at Tasha, off camera on the right.","Claire nods slowly, relieved, and breathes out.",CP,DI),
("c25","D7","Ryan","Who is that? You replaced me with the neighbor?","Ryan looks past the glass at someone inside.","Ryan stares over at the man inside, jealous and cold.",RS,DO),
("c26","D8","Claire","No. He showed up. You never did.","Claire looks through the glass. Noah stands behind her and looks at the door.","Claire says it calmly. Noah stands quietly behind her shoulder with his mouth closed.",CP+". "+NO,DI),
("c27","D2","Ryan","I was wrong, okay? I'll do anything! Please, Claire!","Ryan looks through the glass.","Ryan leans his forehead on the glass and begs. Tasha looks down with her mouth closed.",RS+". "+TS,DO),
("c28","D5","Claire","I already called the rescue team. They'll take you to the shelter.","Claire looks through the glass, close to the camera.","Claire says it evenly.",CP,DI),
("c29","D5","Claire","You left me out there. I won't do that to you. But this door stays locked.","Claire looks through the glass, close to the camera.","Claire says it slowly, then turns the lock with a firm hand below the picture.",CP,DI),
("c30","E1","Tasha","This is all your fault!","Tasha looks at Ryan.","Tasha pushes Ryan's shoulder and says it. Ryan stares at the closed door with his mouth closed.",RS+". "+TS,PO),
("c31","E2","none","","Ryan and Tasha look at the bright lights.","A big orange snow rescue vehicle with bright lights stops in the snow. A rescuer in an orange suit helps Tasha and Ryan toward it.",RS+". "+TS,"The snowy street in front of an old white American house at night, blizzard, strong yellow vehicle lights"),
("c32","A6","Noah","You okay?","Noah looks at Claire.","Noah puts a blanket around Claire's shoulders and asks it softly. Claire looks at the fire.",CP+". "+NO,LN),
("c33","A3","Claire","For the first time in a long time... yes.","Claire looks at the fire, then up.","Claire breathes out, a tear falls, and she smiles.",CP,LN),
("c34","M1","none","","Claire looks at the lamp, then at the window.","Morning. A table lamp switches on by itself. Claire, asleep on the couch under a blanket, opens her eyes, sees the light and sits up smiling.",CK,LI+", bright winter morning sun through the window"),
("c35","M2","Noah","Storm's over. So... can I take you to dinner? Somewhere warm.","Noah looks at Claire.","Noah leans on a snow shovel and asks it with a shy grin. Claire holds a mug and smiles with her mouth closed.",CK+", olive green parka. "+NO,MO),
("c36","M3","Claire","Only if you bring the firewood.","Claire looks at Noah, off camera on the right.","Claire laughs softly and says it.",CK+", olive green parka",MO),
("c37","M4","Claire","We made it, Grandma.","Claire looks down at the pearl necklace in her hand, then at the sky.","Claire holds the white pearl necklace in her open palm, closes her hand around it and whispers it.",CK+", olive green parka",MO),
]
G=[
("X1","Wide night shot of an American suburban street buried in very deep snow, parked cars completely covered, every house black except one old white house in the middle with warm windows and smoke from its chimney. No people."),
("X2","Wide night shot from behind: Ryan (navy sweater, thin gray coat) on the LEFT and Tasha (hot-pink puffer jacket) on the RIGHT walk through knee-deep snow in a blizzard, backs to the camera, toward one old white house with warm windows far ahead. Everything else is dark."),
("A1",f"{LN}. Claire (olive green parka over a charcoal hoodie) sits on the LEFT on the couch beside the stove. Noah (red-and-black flannel) sits on the RIGHT in an armchair with a small battery radio on a table beside him. Medium-wide shot, both faces clear."),
("A2",f"{LN}. Only Noah (red-and-black flannel) in an armchair, chest-up close shot, looking to the left, warm fire light. No other person."),
("A3",f"{LN}. Only Claire (olive green parka over a charcoal hoodie) on the couch, chest-up close shot, a bowl in her hands, looking to the right, warm fire light. No other person."),
("A4",f"{LN}. Only Claire (olive green parka over a charcoal hoodie) stands beside the black wood stove and stirs a steaming pot on top of it, medium shot, three-quarter face. No other person."),
("A5",f"{LN}. Claire (olive green parka) sits on the couch on the LEFT with a bowl, Noah (red-and-black flannel) on the RIGHT half standing up from an armchair, both looking toward the right side. Medium-wide shot, both faces clear."),
("A6",f"{LN}. Claire (olive green parka) sits on the couch on the LEFT looking at the fire. Noah (red-and-black flannel) sits close beside her on the RIGHT with a folded gray blanket in his hands, looking at her. Medium shot, both faces clear."),
("B1",f"{AP}. Tasha (hot-pink puffer jacket, gray blanket on her shoulders) sits on the floor on the LEFT with an empty cracker box. Ryan (navy quarter-zip) sits on a chair on the RIGHT. Cold blue light and one candle. Medium-wide shot, both faces clear."),
("B2",f"{AP}. Only Ryan (navy quarter-zip, light stubble, tired) stands beside a frosted window, chest-up medium close shot, cold blue light. No other person."),
("D1",f"{DI}. Only Claire (olive green parka) seen from behind and slightly from the side, walking down the hallway toward the front door with a lantern in her hand. Two dark shapes stand outside behind the glass. Wide shot."),
("D2",f"{DO}. Ryan (blond hair full of snow, thin gray coat over the navy quarter-zip) stands on the LEFT close to the glass with one hand on it. Tasha (hot-pink puffer jacket covered with snow, scarf over her head) stands on the RIGHT just behind him. Both look into the house. Medium shot, both faces clear."),
("D3",f"{DI}. Only Claire (olive green parka over a charcoal hoodie) stands inside at the glass door, seen from inside at a three-quarter angle, a lantern in her hand, looking through the glass to the right. Waist-up medium shot. No other person."),
("D4",f"{DO}. Only Ryan (blond hair full of snow, thin gray coat over the navy quarter-zip), tight close-up behind the frosted glass, shivering, looking in. No other person."),
("D5","Night, blizzard. Tight close-up of only Claire (olive green parka over a charcoal hoodie) behind a glass door pane, seen from OUTSIDE through the glass, frost on the edges of the glass, warm golden light behind her, looking straight at the camera, eyes wet but strong. No other person."),
("D6",f"{DO}. Only Tasha (hot-pink puffer jacket covered with snow, scarf over her platinum curls), tight close-up behind the frosted glass, looking to the left, angry and cold. No other person."),
("D7",f"{DO}. Only Ryan (blond hair full of snow, thin gray coat), close-up behind the frosted glass, looking to the right past the camera into the house, jealous. No other person."),
("D8",f"{DI}. Claire (olive green parka) stands at the glass door on the LEFT looking out to the right. Noah (red-and-black flannel) stands behind her on the RIGHT, serious, a lantern in his hand. Medium shot, both faces clear."),
("E1",f"{PO}. Ryan (thin gray coat, snow in his hair) stands on the LEFT facing the closed door. Tasha (hot-pink puffer jacket, scarf) stands on the RIGHT facing him, angry. Medium-wide shot, both faces clear."),
("E2","Night, blizzard. A big orange tracked snow rescue vehicle with bright yellow lights stands in deep snow in front of an old white American house. Ryan (thin gray coat) and Tasha (hot-pink puffer jacket) stand small in front of the lights. No words on the vehicle. Wide shot."),
("M1",f"{LI}, bright winter morning sun, snow outside the window. Only Claire (cream knit sweater) sleeps on the couch under a gray blanket, a switched-off table lamp beside her. Medium shot, her face clear. No other person."),
("M2",f"{MO}. Claire (olive green parka over a cream knit sweater) stands on the LEFT on the porch with a steaming mug. Noah (red-and-black flannel, work gloves) stands on the RIGHT leaning on a snow shovel. Medium shot, both faces clear, golden sun."),
("M3",f"{MO}. Only Claire (olive green parka over a cream knit sweater) with a steaming mug, chest-up close shot, golden sun on her face, looking to the right. No other person."),
("M4",f"{MO}. Only Claire (olive green parka over a cream knit sweater) stands at the porch rail with a white pearl necklace lying in her open palm, waist-up medium shot, golden sun, peaceful. No other person."),
]
J=[]
for i,st,sp,ln,lo,ac,ch,pl in S:
    tag="F3"+i.upper();two=". " in ch and "No people" not in ch
    h=f'{tag}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound.' if sp=="none" else f'{tag}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural American English: {sp} says: "{ln}" '+("The other person stays silent with a closed mouth. " if two else "")+"After the line nobody speaks again."
    J.append(dict(id="f3"+i,still="f3_"+st,sp=sp,line=ln,imgs=["f3s_"+st],mode="start",o="Landscape",prompt=f"{h}\nPOSITIONS: exactly as in the start frame. Nobody else comes into the picture.\nLOOKING: {lo}\nACTION: {ac}\nCHARACTERS: {ch}.\nPLACE: {pl}.\n{TAIL}"))
a={s[1] for s in S};b={g[0] for g in G};assert a==b,(a^b)
json.dump(J,open('jobs.json','w'));json.dump([[k,P+v] for k,v in G],open('stills.json','w'));json.dump([dict(id="f3"+s[0],line=s[3],sp=s[2]) for s in S],open('lines.json','w'))
print(len(J),len(G),max(len(j['prompt']) for j in J),sum(len(s[3].split()) for s in S))
