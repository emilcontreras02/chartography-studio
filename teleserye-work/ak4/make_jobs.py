import sys; sys.path.insert(0,'/home/claude/akgen')
from gen import *
CH=dict(BASE_CH); SPK=dict(BASE_SPK)
CH['Trixie']=CH['Trixie'].replace('red party dress','sparkly silver dress')
CH['Host']="HOST: Filipina emcee in her 30s, gold dress, holding a microphone at the side of the stage"
CH['Priest']="PRIEST: elderly Filipino Catholic priest in white vestments"
CH['ClarisseW']="CLARISSE: Filipina woman, 27, heart-shaped face, black hair in a low bun, morena skin, light freckles, small silver cross necklace, white Filipiniana-style wedding dress with butterfly sleeves"
CH['ElyW']="ELY: tall Filipino man, 31, angular face, deep-set eyes, wavy black hair tied back in a short low ponytail, short trimmed beard, thin scar on his left cheekbone, white barong with navy embroidery"
CH['CoraW']="NANAY CORA: Filipina woman, 55, plump round face, short curly hair with gray streaks, round glasses, her best lavender dress"
SPK.update({'Host':'the host (the emcee in the gold dress)','Priest':'the priest','ClarisseW':'Clarisse','ElyW':'Ely','CoraW':'Nanay Cora'})
PLACES={
 1:"A luxury hotel ballroom in Iloilo on Christmas Day, daytime, 2026: a company Christmas event, a big stage with a lectern and microphone, a Christmas tree, an audience in rows of chairs.",
 2:"The church plaza in Iloilo at night, 2026: an old stone church behind, many glowing parols and string lights, a stone bench.",
 3:"Inside an old stone church in Iloilo on a bright day, 2026: a simple wedding at the altar, flowers, relatives in the pews.",
}
C=[]
def add(*a): C.append(a)
P1="Carlo CENTER on the stage. Trixie LEFT in the front row. Clarisse RIGHT in the audience."
A=['Carlo','Trixie','Clarisse']
add('c01',1,'Carlo',"Ngayong araw, magsisimula na ang pinakamagandang yugto ng career ko!",P1,"Carlo looks out at the audience.","Carlo fixes his glasses and straightens his suit with an arrogant smile.",A,'start',['a4s_c01'],True,False)
add('c02',1,'Trixie',"Babe, bagay na bagay sa 'yo ang bagong posisyon!",P1,"Trixie looks up at CARLO.","Trixie claps excitedly from the front row.",A,'start',[],False,False)
add('c03',1,'Carlo',"Hintayin n'yo lang. Ako na ang susunod na lider dito.",P1,"Carlo looks at TRIXIE, then the audience.","Carlo raises one hand, expecting applause.",A,'start',[],False,False)
P1h="Host LEFT at the side of the stage. Carlo CENTER on the stage. Trixie in the front row, Clarisse RIGHT in the audience."
add('c04',1,'Host',"Ladies and gentlemen, salubungin natin ang CEO ng Saavedra Group!",P1h,"The host looks toward the ballroom doors.","The host gestures toward the entrance; the audience turns around.",A+['Host'],'start',[],False,False)
P1e="The big ballroom doors at the back. Ely walks in CENTER; Mr. Teddy Lim half a step behind him on the LEFT. The audience on both sides turns to look."
add('c05',1,None,None,P1e,"Ely looks straight ahead toward the stage.","The doors open. Ely walks in confidently in a dark navy suit, Teddy following with a tablet. People stand up.",['ElyS','Teddy'],'ingr',['a4s_c01','a4r_ElyS','a3r_Teddy'],True,False)
add('c06',1,'Teddy',"Sir Elias, handa na po ang lahat.",P1e,"Teddy looks at ELY.","Teddy walks half a step behind Ely.",['ElyS','Teddy'],'start',[],False,True)
add('c07',1,'Carlo',"Sandali... siya ba ang CEO?",P1,"Carlo stares toward the doors.","Carlo's smile vanishes as he recognizes the man.",A,'start',['a4s_c01'],True,False)
add('c08',1,'Trixie',"Carlo, bakit parang kilala mo siya?",P1,"Trixie looks at CARLO.","Trixie stops clapping and leans forward.",A,'start',[],False,True)
P1s="Ely CENTER on the stage at the lectern. Carlo LEFT on the stage. Mr. Teddy Lim RIGHT behind Ely."
S=['ElyS','Carlo','Teddy']
add('c09',1,'ElyS',"Magandang araw sa inyong lahat.",P1s,"Ely looks at the audience, not at Carlo.","Ely steps up to the lectern calmly.",S,'ingr',['a4s_c01','a4r_ElyS','a3r_Teddy'],True,False)
add('c10',1,'Teddy',"Mga panauhin, ipakikilala ko po si Mr. Elias Saavedra.",P1s,"Teddy looks at the audience.","Teddy gestures formally toward Ely.",S,'start',[],False,False)
add('c11',1,'Carlo',"Sir Elias... magandang araw po!",P1s,"Carlo looks at ELY.","Carlo hurries over with an exaggerated respectful smile.",S,'start',[],False,False)
add('c12',1,'ElyS',"Mr. Dizon. Matagal na rin tayong hindi nagkikita.",P1s,"Ely looks at CARLO.","Ely gives Carlo a cool, professional nod.",S,'start',[],False,False)
add('c13',1,'Carlo',"Sir, excited na po akong simulan ang bagong responsibilidad.",P1s,"Carlo looks at ELY.","Carlo straightens his suit, waiting for approval.",S,'start',[],False,False)
add('c14',1,'ElyS',"May desisyon akong kailangang ipaalam sa lahat ngayong araw.",P1s,"Ely looks at the audience.","Ely takes the microphone.",S,'start',[],False,False)
add('c15',1,'ElyS',"Hindi matutuloy ang promotion ni Mr. Dizon.",P1s,"Ely looks at the audience.","Ely says it calmly, without raising his voice. The audience murmurs.",S,'start',[],False,False)
add('c16',1,'Carlo',"Sir, may nagawa po ba akong mali?",P1s,"Carlo looks at ELY.","Carlo's shoulders drop; his hands tremble.",S,'start',[],False,False)
add('c17',1,'ElyS',"Ang lider, marunong rumespeto, hindi manghiya ng kapwa.",P1s,"Ely looks straight at CARLO.","Ely speaks firmly.",S,'ingr',['a4r_ElyS'],False,False)
add('c18',1,'Carlo',"Sir, isang pagkakamali lang po iyon. Puwede pa bang ayusin?",P1s,"Carlo looks at ELY.","Carlo takes a small step forward, shaken.",S,'start',[],False,False)
add('c19',1,'ElyS',"Ang paggalang ay hindi lang para sa mga taong may posisyon.",P1s,"Ely looks at CARLO.","Ely pauses to let it sink in.",S,'start',[],False,True)
P1t="Trixie LEFT at the edge of the stage. Ely CENTER. Mr. Teddy Lim RIGHT."
T=['Trixie','ElyS','Teddy']
add('c20',1,'Trixie',"Sir Elias, congratulations po! Ang galing ninyo talaga!",P1t,"Trixie looks up at ELY with a sweet smile.","Trixie walks up to the stage with an exaggerated welcoming smile.",T,'ingr',['a4s_c01','a4r_ElyS','a1r_Trixie'],True,False)
add('c21',1,'Trixie',"Sana po, magkaroon tayo ng pagkakataong magkakilala.",P1t,"Trixie looks at ELY.","Trixie holds out her hand.",T,'start',[],False,False)
add('c22',1,'ElyS',"Salamat, Miss Montemayor. Excuse me, may aasikasuhin pa ako.",P1t,"Ely looks briefly at TRIXIE, then turns to Teddy.","Ely gives a small polite nod without taking her hand.",T,'start',[],False,False)
add('c23',1,'Trixie',"Carlo... parang hindi niya ako kilala.",P1t,"Trixie looks at her empty hand.","Trixie lowers her hand slowly, forcing a smile.",T,'start',[],False,True)
P1c="Carlo CENTER on the stage. Trixie LEFT in the front row. Clarisse RIGHT in the audience, standing up."
add('c24',1,'Clarisse',"Bakit hindi mo sinabi sa akin ang totoo, Ely?",P1c,"Clarisse looks toward the stage, hurt.","Clarisse whispers it with tears in her eyes, then turns and walks toward the exit.",['Carlo','Trixie','Clarisse'],'start',['a4s_c01'],True,True)
P2="Clarisse CENTER beside the stone bench. Ely RIGHT, a few steps away."
B=['Clarisse','ElyS']
add('c25',2,'ElyS',"Isay, sandali! Pakinggan mo naman ako.",P2,"Ely looks at CLARISSE.","Ely approaches under the parols, keeping a respectful distance.",B,'start',['a4s_c25'],True,False)
add('c26',2,'Clarisse',"Bakit mo itinago sa akin ang pagkatao mo?",P2,"Clarisse looks at ELY.","Clarisse turns to him, holding back tears.",B,'start',[],False,False)
add('c27',2,'ElyS',"Gusto ko lang makita kung may magmamahal sa akin kahit wala ako. Ikaw lang.",P2,"Ely looks into CLARISSE's eyes.","Ely speaks honestly, his eyes glistening.",B,'start',[],False,False)
add('c28',2,'Clarisse',"Kaya pala... gusto mong mahalin kita bilang ikaw lang.",P2,"Clarisse looks at ELY.","Tears fall down Clarisse's cheeks.",B,'start',[],False,False)
add('c29',2,'ElyS',"Hindi ko alam kung paano sasabihin nang hindi ka mawawala.",P2,"Ely looks down, then at CLARISSE.","Ely lowers his head for a moment.",B,'ingr',['a4r_ElyS','a1r_Clarisse'],False,False)
add('c30',2,'Clarisse',"Nasaktan ako. Pero mahal kita, Ely.",P2,"Clarisse looks at ELY.","Clarisse wipes her tears and reaches for his hand.",B,'start',[],False,False)
add('c31',2,'ElyS',"Patawarin mo ako. Maaari ba kitang ligawan ulit?",P2,"Ely looks at CLARISSE.","Ely holds her hand gently.",B,'start',[],False,False)
add('c32',2,'Clarisse',"Hindi mo na kailangang magsimula sa ligaw. Nandito na ako.",P2,"Clarisse looks at ELY with a small smile.","Clarisse steps closer to him.",B,'start',[],False,False)
add('c33',2,'ElyS',"Isay, pakasalan mo ako ulit. Ngayon, sa simbahan naman.",P2,"Ely looks up at CLARISSE.","Ely kneels on one knee and opens a small box with a simple ring.",B,'start',[],False,False)
add('c34',2,'Clarisse',"Oo, Ely. Sa pagkakataong ito, buong puso kong oo.",P2,"Clarisse looks down at ELY, crying happily.","Clarisse holds out her left hand; Ely slides the ring on her finger.",B,'start',[],False,False)
add('c35',2,'ElyS',"Salamat, misis. Panghabambuhay na kitang pipiliin.",P2,"Ely looks at CLARISSE.","Ely stands and hugs her gently, then a short kiss on her forehead.",B,'start',[],False,True)
P3="Clarisse LEFT, Ely RIGHT, holding hands before the altar. Nanay Cora in the front pew behind them. The priest at the altar."
W=['ClarisseW','ElyW','CoraW']
add('c36',3,'ClarisseW',"Ngayon, wala nang sikreto sa pagitan nating dalawa.",P3,"Clarisse looks at ELY.","They hold hands before the altar.",W,'start',['a4s_c36'],True,False)
add('c37',3,'ElyW',"Ikaw ang pinakamagandang nangyari sa buhay ko, Isay.",P3,"Ely looks at CLARISSE.","Ely gently holds both her hands.",W,'start',[],False,False)
add('c38',3,'CoraW',"Salamat, Diyos ko. Napakasaya ko para sa anak ko.",P3,"Nanay Cora looks at the couple.","In the front pew Nanay Cora wipes happy tears behind her glasses.",W,'start',[],False,False)
add('c39',3,'ElyW',"Isay, tatanggapin mo ba akong makasama habang-buhay?",P3,"Ely looks at CLARISSE.","Ely gently lifts her hand.",W,'start',[],False,False)
add('c40',3,'ClarisseW',"Oo. Sa hirap, ginhawa, at bawat Paskong darating.",P3,"Clarisse looks at ELY.","Clarisse smiles through happy tears as they exchange rings.",W,'start',[],False,False)
add('c41',3,'Priest',"Maaari na ninyong simulan ang inyong bagong buhay bilang mag-asawa.",P3,"The priest looks at the couple.","The relatives applaud. Nanay Cora cries happily.",W+['Priest'],'start',[],False,False)
add('c42',3,None,None,P3,"Clarisse and Ely look at each other.","They hold hands and share a warm, genuine smile as relatives clap. The camera slowly pulls back.",W,'start',[],False,True)
assert len(C)==42
build('a4','A4',CH,SPK,PLACES,C,{'a4r_ElyS':'ELY in his navy suit','a3r_Teddy':'MR. TEDDY LIM','a1r_Trixie':'TRIXIE','a1r_Clarisse':'CLARISSE'})
