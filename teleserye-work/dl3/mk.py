import json
src=open('/home/claude/dl2/mk.py').read();ns={}
exec(src[:src.index('S=[')],ns);globals().update({k:v for k,v in ns.items() if k.isupper()})
TAIL=src[src.index('TAIL="""')+8:src.index('"""',src.index('TAIL="""')+8)]
SK=SAB+", open black utility jacket over a light-gray t-shirt, black pants, knee pads, roller skates"
SJ=SAB+", open black utility jacket over a light-gray t-shirt"
GU="GUARD: Filipino security guard, 45, round friendly face, short black hair, plain white short-sleeved uniform shirt, dark tie"
CS="CASHIER: Filipina woman, 24, round face, black hair in a low ponytail, plain green apron over a white polo shirt"
KI="GIRL: Filipina girl with a short bob haircut, yellow t-shirt, small blue backpack"
NA="MOTHER: Filipina woman, 35, black shoulder-length hair, plain blue blouse"
MM="A big bright Filipino supermarket aisle with full shelves, white ceiling lights, plain packages without readable text"
MD="A big supermarket at the moment the lights are out, dark aisles, dim red emergency light, full shelves, fallen cans on the floor"
LO="An empty grassy lot in an old Quezon City neighborhood, late afternoon, old gate posts, suitcases on the grass"
LD="An empty grassy lot in an old Quezon City neighborhood at dusk, dim street light, old gate posts, suitcases on the grass"
ED="A wide Manila highway full of stopped, empty cars, late afternoon, gray sky, thin smoke far away"
JE="Inside the driver's cab of an old Filipino jeepney, big steering wheel, a small framed photo of the grandmother on the dashboard, dusk light"
CR="Inside the back seat of a black car at dusk, dark leather seats"
S=[
("c01","K1","Sabel","Dalawang araw na lang. Kulang pa tayo ng gamot at gatas.","Sabel looks at the half empty shelf.","Sabel checks the shelf with a clipboard in her hand and says it, worried.",SJ,TUN),
("c02","K2","Sabel","Isang balik na lang sa Maynila, Lola. Saglit lang ako.","Sabel looks at the framed photo in her hands.","Sabel gently wipes the picture frame with her thumb and smiles a little.",SJ,TUN),
("c03","K3","none","","Sabel looks at her roller skates.","Sabel pulls the laces of her roller skates tight, puts on her knee pads, then stands up and rolls a little.",SK,TUN),
("c04","M1","none","","Sabel looks ahead.","Sabel glides on her roller skates down the bright supermarket aisle toward the camera, fast and smooth. Shoppers with carts turn their heads and stare.",SK,MM),
("c05","M2","Guard","Miss! Bawal po ang skates dito!","The guard looks at someone moving past him, off camera.","The guard raises one hand and turns his head to follow someone.",GU,MM),
("c06","M3","Sabel","Saglit lang po, Kuya. Nagmamadali lang.","Sabel looks over her shoulder at the guard, off camera.","Sabel turns her head back while rolling slowly, with a quick polite smile.",SK,MM),
("c07","M4","none","","Sabel looks at the shelf.","Sabel rolls along the shelf with a shopping cart and sweeps plain white medicine boxes and milk cans into the cart with one arm, again and again, very fast.",SK,MM),
("c08","M5","Cashier","Ma'am, ang dami naman po niyan. May bagyo ba?","The cashier looks at the customer in front of her, off camera.","The cashier looks at a big pile of milk cans and boxes on the counter and laughs a little.",CS,"A supermarket checkout counter, bright white lights"),
("c09","M6","Sabel","Parang ganoon na nga. Umuwi ka na rin nang maaga.","Sabel looks at the cashier, off camera.","Sabel says it kindly but seriously.",SJ,"A supermarket checkout counter, bright white lights"),
("c10","M5","Cashier","Hindi pa po pwede, Ma'am. Kanina pa nga po ako nilalagnat.","The cashier looks at the customer in front of her, off camera.","The cashier rubs the side of her neck and wipes sweat from her forehead, tired.",CS,"A supermarket checkout counter, bright white lights"),
("c11","M7","none","","The cashier looks down at the counter at first.","The cashier stops moving. Her head slowly tilts to one side in a stiff, strange way. Her face becomes very pale. Then she slowly looks up with cloudy gray eyes.",CS,"A supermarket checkout counter, the white lights flicker"),
("c12","M6","Sabel","Hindi... ngayon na?","Sabel looks at the cashier, off camera.","Sabel's face falls. She slowly rolls backward, away from the counter, and whispers it.",SJ,"A supermarket checkout counter, the white lights flicker"),
("c13","M8","none","","The shoppers look up at the ceiling.","The ceiling lights flicker and go out one row after another until only a dim red emergency light is left. The shoppers look around, confused and scared.","SHOPPERS: ordinary Filipino shoppers of different ages",MM),
("c14","M9","none","","The people in the back look straight ahead.","At the far end of the dark aisle a group of people with very pale gray faces, cloudy gray eyes and tilted heads slowly walks closer with slow stiff jerky steps, arms hanging, silent and strange.","STRANGE CROWD: ordinary Filipino people in normal clothes with very pale gray faces",MD),
("c15","M10","Girl","Ate... nasaan po ang mama ko?","The girl looks up at the person in front of her, off camera.","The girl holds the straps of her backpack and asks it in a small voice.",KI,MD),
("c16","M11","Sabel","Hawak ka sa akin. Huwag kang bibitaw.","Sabel looks at the girl in front of her, off camera and lower.","Sabel is down on one knee and holds out her hand, calm and warm.",SK,MD),
("c17","M12","none","","Sabel looks straight ahead.","Sabel skates very fast down the dark aisle and pushes the shopping cart with the girl sitting safely inside it. The girl holds on tight. Behind them pale people slowly turn toward them.",SK+". "+KI,MD),
("c18","M13","Mother","Anak! Salamat, Miss. Ano po bang nangyayari?","The mother looks at the person in front of her, off camera.","The mother hugs the girl tightly and looks up, scared and grateful.",NA+". "+KI,"The sidewalk outside a big supermarket, late afternoon, people hurry past in the background"),
("c19","M14","Sabel","Umuwi na po kayo. I-lock n'yo ang pinto. Huwag kayong lalabas.","Sabel looks at the mother, off camera.","Sabel says it firmly, breathing fast.",SK,"The sidewalk outside a big supermarket, late afternoon"),
("c20","L1","Bianca","Ma, gutom na ako. Nasaan na ba si Ate?","Bianca looks up at her mother, off camera on the left.","Bianca sits on a suitcase, hugs her stomach and complains.",BI,LO),
("c21","L2","Mama","Kung kailan natin siya kailangan, saka siya nawala!","Mama looks at the street, off camera on the right.","Mama fans herself with a folded paper, angry.",MA,LO),
("c22","L3","Papa","Tayo ang nagpalayas sa kanya, Lorna.","Papa looks down at the grass, then at Mama, off camera on the left.","Papa says it quietly, ashamed.",PA,LO),
("c23","L4","none","","The two men look down the street.","Two big men in dark polo shirts stand at the old gate posts with their backs to the camera. Far down the empty street a few people walk closer with slow stiff steps and tilted heads. The two men slowly step back.","TWO MEN: big Filipino men in dark polo shirts",LO),
("c24","L1","Bianca","Pa... bakit ganyan maglakad ang mga taong 'yon?","Bianca looks at the street, off camera on the right.","Bianca slowly stands up from the suitcase, scared, and points at the street.",BI,LO),
("c25","E1","Sabel","Huwag ngayon. Umandar ka, please.","Sabel looks at the dashboard, then at the windshield.","Sabel turns the car key again and again. The engine only clicks. She hits the steering wheel with her palm.",SJ,"Inside a small old car stuck in heavy traffic on a Manila highway, late afternoon"),
("c26","E2","none","","Sabel looks at the cars behind her.","Sabel steps out of her small car and closes the door. Far behind her, pale people walk slowly between the stopped empty cars with stiff steps and tilted heads. She grabs her backpack and hurries toward the camera.",SJ+", backpack",ED),
("c27","E3","Sabel","Lola... marunong po ba akong magmaneho ng jeep?","Sabel looks at the jeepney, then at the photo frame in her hand.","Sabel stands beside an old colorful jeepney with an open door, a small photo frame in her hand, half scared and half smiling.",SJ+", backpack",ED),
("c28","E4","none","","Sabel looks down at the ignition, then ahead.","Sabel turns the key, pulls the long gear stick, the jeepney shakes and the engine starts. The dashboard lights turn on.",SJ,JE),
("c29","E4","Sabel","Ayos! Kapit lang, Lola!","Sabel looks at the road ahead, then at the photo on the dashboard.","Sabel holds the big steering wheel with both hands and says it, excited and relieved.",SJ,JE),
("c30","E5","none","","Nobody looks into the camera.","The old colorful jeepney drives fast through a narrow gap between the stopped cars toward the camera, headlights on, papers fly in the wind. Pale people slowly turn their heads after it.","No people close to the camera",ED),
("c31","P1","Mama","Sabel! Anak! Sunduin mo kami, parang awa mo na!","Mama looks at the street, off camera on the right.","Mama talks into the cellphone at her ear, crying and scared.",MA,LD),
("c32","E6","Sabel","Pasensya na, Ma. Mabigat na po ang sasakyan ko.","Sabel looks at the road ahead.","Sabel drives with one hand and holds the cellphone at her ear with the other, calm and cold.",SJ,JE),
("c33","P1","Mama","Anong mabigat? Sabel? Sabel!","Mama looks at the cellphone in her hand.","Mama lowers the cellphone from her ear, looks at the screen and shouts at it.",MA,LD),
("c34","D1","Bianca","Don Ruben, isama n'yo po ako. Alam ko kung paano siya hanapin.","Bianca looks at the man in front of her, off camera on the right.","Bianca steps closer and says it fast, begging. She looks back once at the street.",BI,LD),
("c35","D2","Don Ruben","Lahat ng pagkaing kinuha niya sa akin... saan niya dinala?","Don Ruben looks at Bianca, off camera on the left.","Don Ruben slowly takes off his tinted glasses and narrows his eyes, suspicious.",DO,"Beside a black car on an old street at dusk, headlights on"),
("c36","D3","Bianca","'Yon! Si Ate 'yon, nasa jeep!","Bianca looks out of the front window.","Bianca leans forward between the seats and points ahead. Don Ruben stays silent with a closed mouth.",BI+". "+DO,CR),
("c37","D3","Don Ruben","Sundan n'yo 'yan.","Don Ruben looks ahead at the driver, off camera.","Don Ruben says it slowly with a thin smile. Bianca stays silent with a closed mouth and looks ahead.",BI+". "+DO,CR),
("c38","D4","none","","Nobody is in the picture.","The jeepney climbs the dark winding mountain road with its headlights on. A few seconds later a black car appears around the curve behind it and follows, its headlights getting closer.","No people in the picture","A dark winding mountain road in Rizal at night, city lights far below"),
]
J=[]
for i,st,sp,ln,lo,ac,ch,pl in S:
    tag="D3"+i.upper();two=". " in ch
    h=f'{tag}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound.' if sp=="none" else f'{tag}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural Tagalog: {sp} says: "{ln}" '+("The other person stays silent with a closed mouth. " if two else "")+"After the line nobody speaks again."
    J.append(dict(id="d3"+i,still=st,sp=sp,line=ln,imgs=["d3s_"+st],mode="start",o="Portrait",prompt=f"{h}\nPOSITIONS: exactly as in the start frame.\nLOOKING: {lo}\nACTION: {ac}\nCHARACTERS: {ch}.\nPLACE: {pl}.\n{TAIL}"))
P="Create one image. Photorealistic still from a Filipino TV drama, vertical 9:16 portrait, natural skin, real camera look, soft film look, eye level, no readable text, no captions, no logos, no brand names, no watermark. Use the attached cast sheet: copy each face, hair and age EXACTLY from it. "
SB="Sabel (LONG straight dark-brown hair with blunt bangs, open black utility jacket over a light-gray t-shirt)"
SR=SB+" with black pants, knee pads and roller skates"
HI="A cozy hideout inside a wide old concrete tunnel, warm string lights, wooden furniture, shelves of plain boxes and rice sacks, plants"
MB="A big bright Filipino supermarket aisle, full shelves with plain packages, white ceiling lights"
G=[
("K1",f"{HI}. Only {SB} stands in front of a half empty shelf with a clipboard in her hand, medium shot, worried. No other person."),
("K2",f"{HI}. Only {SB}, medium close-up, sits on a carved wooden sofa and holds a small wooden picture frame with an old photo of a kind grandmother. No other person."),
("K3",f"{HI}. Only {SR} sits on a low wooden bench and pulls the laces of one roller skate, full body, seen from the front. No other person."),
("M1",f"{MB}. {SR} glides toward the camera in the middle of the aisle, full body, arms out for balance. A few ordinary Filipino shoppers with carts behind her stare at her."),
("M2",f"{MB}. Only a Filipino security guard, 45, round friendly face, short black hair, plain white short-sleeved uniform shirt and dark tie, medium close-up, surprised, looking to the right. No other person."),
("M3",f"{MB}. Only {SB}, medium close-up from behind and slightly to the side, looking back over her shoulder toward the camera with a quick polite smile. No other person."),
("M4",f"{MB}. {SR} beside a shelf full of plain white medicine boxes and plain milk cans, one hand on a shopping cart, the other arm reaching along the shelf, full body side view. No other person."),
("M5","A supermarket checkout counter, bright white lights. Only a Filipina cashier, 24, round face, black hair in a low ponytail, plain green apron over a white polo shirt, behind the counter with a big pile of plain milk cans and plain white boxes in front of her, medium shot, friendly, facing the camera. No other person."),
("M6",f"In front of a supermarket checkout counter, bright white lights, aisles blurred behind. Only {SB}, medium close-up, facing the camera, serious. No other person."),
("M7","A supermarket checkout counter. Close-up of a Filipina cashier, 24, round face, black hair in a low ponytail, plain green apron over a white polo shirt, very pale skin with light sweat, her head bowed and her eyes looking down at the counter. Cold flickering light. No other person."),
("M8","A big Filipino supermarket seen from the front, wide shot, several ordinary Filipino shoppers with carts stand still and look up at the ceiling lights, half of the lights are already off, uneasy mood."),
("M9","A dark supermarket aisle with a dim red emergency light, a few cans on the floor. At the far end a group of ordinary Filipino people in normal clothes stands close together, very pale gray faces, cloudy gray eyes, heads tilted, arms hanging. Wide shot, eerie, not bloody, no wounds."),
("M10","A dark supermarket aisle with a dim red emergency light. Only a little Filipina girl with a short bob haircut, yellow t-shirt and a small blue backpack, medium shot, worried, looking up. No other person."),
("M11",f"A dark supermarket aisle with a dim red emergency light. Only {SR} down on one knee, holding out her open hand toward the camera, calm and warm face, medium shot. No other person."),
("M12",f"A dark supermarket aisle with a dim red emergency light. {SR} pushes a shopping cart toward the camera, a little Filipina girl with a short bob haircut and yellow t-shirt sits safely inside the cart and holds on. Far behind them a few pale people. Full body shot."),
("M13","The sidewalk outside a big supermarket, late afternoon. A Filipina mother, 35, black shoulder-length hair, plain blue blouse, kneels and hugs a little girl with a short bob haircut, yellow t-shirt and small blue backpack, and looks up to the right, scared and grateful. Medium shot, people hurry past blurred behind."),
("M14",f"The sidewalk outside a big supermarket, late afternoon. Only {SB}, medium close-up, serious, a little out of breath, looking to the left and slightly down. Blurred street behind. No other person near her."),
("L1","An empty grassy lot in an old Quezon City neighborhood, late afternoon, old concrete gate posts, NO house. Only Bianca (pink cardigan, white top, blue jeans, pearl hair clip) sits on a suitcase on the grass, tired and annoyed, medium-full shot. No other person."),
("L2","An empty grassy lot in an old Quezon City neighborhood, late afternoon, suitcases on the grass behind. Only Mama (floral blouse), medium close-up, fanning herself with a folded white paper, sweaty and angry, looking to the right. No other person."),
("L3","An empty grassy lot in an old Quezon City neighborhood, late afternoon. Only Papa (bald on top, thick black mustache, white polo shirt, big belly) sits on a suitcase, medium shot, tired and ashamed, looking down. No other person."),
("L4","An old Quezon City street, late afternoon, seen from an empty lot. Two big Filipino men in dark polo shirts stand between two old concrete gate posts with their backs to the camera. Far down the empty street five small figures walk closer in the middle of the road. Uneasy mood."),
("E1",f"Inside a small old car, seen from the front through the windshield side. Only {SB} sits behind the steering wheel, worried, medium close-up, stopped cars blurred behind her. No other person."),
("E2",f"A wide Manila highway full of stopped empty cars, late afternoon, gray sky, thin smoke far away. {SB} with a backpack stands beside the open door of a small old gray car, full body. Far behind her a few pale people stand between the cars. No readable signs."),
("E3",f"A Manila highway with stopped empty cars, late afternoon. {SB} with a backpack stands beside the open driver door of an old colorful Filipino jeepney without readable text and holds a small wooden picture frame, medium shot, half scared and half smiling."),
("E4",f"Inside the driver's cab of an old Filipino jeepney, seen from the passenger side front. Only {SB} sits behind the big steering wheel with both hands on it, a small wooden framed photo of a grandmother on the dashboard, late afternoon light, medium close-up. No other person."),
("E5","A Manila highway full of stopped empty cars, late afternoon. An old colorful Filipino jeepney without readable text drives toward the camera through a narrow gap between the cars, headlights on. A few pale people far away. Wide low shot."),
("E6",f"Inside the driver's cab of an old Filipino jeepney at dusk, seen from the passenger side front. Only {SB} behind the big steering wheel, one hand on the wheel and a cellphone at her ear with the other hand, calm and cold face, medium close-up. No other person."),
("P1","An empty grassy lot in an old Quezon City neighborhood at dusk, dim street light. Only Mama (floral blouse), medium close-up, a cellphone at her ear, crying and scared. No other person."),
("D1","An old Quezon City street at dusk, car headlights shining from the right. Only Bianca (pink cardigan, white top, pearl hair clip), medium close-up, begging, looking to the right. No other person."),
("D2","An old Quezon City street at dusk. Only Don Ruben (black silk shirt, gold tinted glasses, white goatee) stands beside a black car with its headlights on, medium close-up, suspicious, looking to the left. No other person."),
("D3","Inside the back seat of a black car at dusk, seen from the front seats. Bianca (pink cardigan) sits on the LEFT and leans forward, Don Ruben (black silk shirt, gold tinted glasses) sits calmly on the RIGHT, both look ahead. Medium shot, both faces clear."),
("D4","A dark winding mountain road in Rizal at night, city lights far below, forest on both sides. An old colorful Filipino jeepney climbs the road with its headlights on, seen from above and behind. No other car. No people visible."),
]
u={s[1] for s in S};k={g[0] for g in G};assert u==k,(u^k)
json.dump(J,open('jobs.json','w'),ensure_ascii=False);json.dump([[a,P+b] for a,b in G],open('stills.json','w'),ensure_ascii=False)
json.dump([dict(id="d3"+s[0],line=s[3],sp=s[2]) for s in S],open('lines.json','w'),ensure_ascii=False);print(len(J),len(G))
