import sys; sys.path.insert(0,'/home/claude/akgen')
from gen import *
CH=dict(BASE_CH); SPK=dict(BASE_SPK)
PLACES={
 1:"The Montemayor family dining room in Iloilo on Christmas Eve night, 2026: a long table with lechon, queso de bola and spaghetti, a lit parol and Christmas lights, relatives at the far end of the table.",
 3:"The wooden balcony of the Montemayor house late on Christmas Eve night, 2026: a glowing parol hanging above, warm light from the doorway.",
 4:"A narrow provincial street in front of the Montemayor house in Iloilo on a bright Christmas morning, 2026: three shiny black cars parked in a line, neighbors watching from their gates.",
 5:"The open front door of the Montemayor house in Iloilo on a bright Christmas morning, 2026.",
}
C=[]
def add(*a): C.append(a)
P1="Nanay Cora CENTER at the head of the table. Trixie and Carlo seated on the LEFT side of the table. Clarisse and Ely seated on the RIGHT side."
A=['Cora','Trixie','Carlo','Clarisse','Ely']
add('c01',1,'Cora',"Halika na kayo! Handa na ang ating Noche Buena!",P1,"Nanay Cora looks around the table at everyone.","Nanay Cora spreads her arms happily over the festive table.",A,'start',['a3s_c01'],True,False)
add('c02',1,'Trixie',"Tita, tingnan mo naman ang suot kong regalo ni Carlo!",P1,"Trixie looks at NANAY CORA.","Trixie shows off her shiny new bracelet.",A,'start',[],False,False)
add('c03',1,'Carlo',"May espesyal din po akong regalo para sa inyo, Nay Cora.",P1,"Carlo looks at NANAY CORA.","Carlo lifts an elegant gift box from under the table.",A,'start',[],False,False)
add('c04',1,'Carlo',"Para po sa inyo. Sana magustuhan ninyo.",P1,"Carlo looks at NANAY CORA.","Carlo hands her an elegant black leather handbag with no logo.",A,'start',[],False,False)
add('c05',1,'Cora',"Ay, Carlo! Napakaganda naman nito! Maraming salamat, anak!",P1,"Nanay Cora looks at CARLO.","Nanay Cora holds the handbag against her chest, delighted.",A,'start',[],False,False)
add('c06',1,'Trixie',"Tita, bagay na bagay sa inyo! Ang classy talaga!",P1,"Trixie looks at NANAY CORA.","Trixie claps and smiles proudly at Carlo.",A,'start',[],False,False)
add('c07',1,'Carlo',"Deserve n'yo po ang pinakamagandang bagay, Nay Cora.",P1,"Carlo looks at the relatives, then at NANAY CORA.","Carlo straightens his suit, pleased with himself.",A,'start',[],False,False)
add('c08',1,'Clarisse',"Nay, may maliit din kaming regalo para sa inyo.",P1,"Clarisse looks at NANAY CORA, then at Ely.","Clarisse smiles shyly. Ely holds a gift on his lap.",A,'start',[],False,False)
add('c09',1,'Ely',"Ako po ang gumawa nito. Sana magustuhan ninyo.",P1,"Ely looks at NANAY CORA.","Ely stands and offers her a small handmade star-shaped parol of capiz shells and bamboo.",A,'start',[],False,False)
add('c10',1,'Cora',"Ikaw mismo ang gumawa nito, Ely?",P1,"Nanay Cora looks at ELY.","Nanay Cora takes the parol and gently touches the capiz pieces.",A,'start',[],False,False)
add('c11',1,'Ely',"Opo. Naalala ko po ang mga parol noong bata ako.",P1,"Ely looks at NANAY CORA.","Ely speaks softly and modestly.",A,'start',[],False,False)
add('c12',1,'Cora',"Ang ganda... parang may kuwento ang bawat detalye.",P1,"Nanay Cora looks at the parol in her hands.","Nanay Cora turns the parol slowly in the light.",A,'start',[],False,False)
add('c13',1,'Clarisse',"Pinaglaanan niya talaga ng oras para sa inyo, Nay.",P1,"Clarisse looks at NANAY CORA.","Clarisse smiles proudly at Ely.",A,'start',[],False,False)
add('c14',1,'Cora',"Salamat, anak. Matagal nang walang gumawa nito para sa akin.",P1,"Nanay Cora looks at ELY with wet eyes.","Nanay Cora's eyes fill with tears.",A,'start',[],False,False)
add('c15',1,None,None,P1,"Nanay Cora looks at the parol.","Nanay Cora hugs the handmade parol to her chest and wipes a tear.",A,'start',[],False,True)
P2="Nanay Cora CENTER at the head of the table. Trixie and Carlo on the LEFT side. Clarisse and Ely on the RIGHT side."
add('c16',1,'Carlo',"Parol lang? Akala ko ba may espesyal kang regalo?",P2,"Carlo looks at ELY with a smirk.","Carlo waves dismissively at the handmade parol.",A,'ingr',['a3r_Ely2'],False,False)
add('c17',1,'Trixie',"Baka sa pinagpulutan lang niya nakuha ang materyales!",P2,"Trixie looks at CARLO, laughing.","Trixie laughs.",A,'start',[],False,False)
add('c18',1,'Ely',"Hindi po kailangang mahal ang regalo para maging espesyal.",P2,"Ely looks calmly at CARLO.","Ely stays calm and polite.",A,'start',[],False,False)
add('c19',1,'Carlo',"Madaling sabihin 'yan kapag wala kang kayang ibigay.",P2,"Carlo looks at ELY.","Carlo smirks and taps his shiny watch.",A,'start',[],False,False)
add('c20',1,'Clarisse',"Tama na, Carlo. Hindi mo kailangang maliitin ang asawa ko.",P2,"Clarisse looks straight at CARLO.","Clarisse stands up beside Ely.",A,'start',[],False,False)
add('c21',1,'Carlo',"Asawa mo? Isay, seryoso ka ba sa lalaking 'yan?",P2,"Carlo looks at CLARISSE.","Carlo laughs and spreads his arms.",A,'start',[],False,False)
add('c22',1,'Clarisse',"Mas mayaman siya sa puso kaysa sa 'yo.",P2,"Clarisse looks straight at CARLO.","Clarisse stands tall, not backing down.",A,'start',[],False,False)
add('c23',1,None,None,P2,"Ely looks up at Clarisse.","Ely's eyes soften; he looks down for a moment, deeply moved.",A,'ingr',['a3r_Ely2'],False,False)
add('c24',1,'Carlo',"Sige. Pasko naman. Pero huwag mong sabihing hindi kita binalaan.",P2,"Carlo looks at CLARISSE.","Carlo forces a smile and sits back.",A,'start',[],False,False)
add('c25',1,'Trixie',"Isay, huwag kang magpadala sa awa. Hindi pag-ibig 'yan.",P2,"Trixie looks at CLARISSE.","Trixie folds her arms and shakes her head.",A,'start',[],False,False)
add('c26',1,'Clarisse',"Hindi mo alam ang pinagdaanan namin. Huwag kang manghusga.",P2,"Clarisse looks at TRIXIE.","Clarisse takes Ely's hand.",A,'start',[],False,False)
add('c27',1,'Ely',"Salamat, Isay. Hindi ko makakalimutan ang ginawa mo.",P2,"Ely looks at CLARISSE.","Ely gently squeezes her hand.",A,'start',[],False,False)
add('c28',1,'Cora',"Tama na muna. Pasko ngayon. Kumain na tayong lahat.",P2,"Nanay Cora looks at everyone.","Nanay Cora sets the handmade parol in the middle of the table.",A,'start',[],False,False)
add('c29',1,'Clarisse',"Halika, Ely. Dito ka sa tabi ko.",P2,"Clarisse looks at ELY.","Clarisse sits back down and pats the chair beside her.",A,'start',[],False,False)
add('c30',1,'Ely',"Mas masaya pala ang Pasko kapag may tumatanggap sa 'yo.",P2,"Ely looks at CLARISSE.","Ely sits beside her with a faint smile.",A,'start',[],False,True)
P3="Clarisse LEFT leaning on the balcony railing. Ely RIGHT under the parol, facing her."
B=['Clarisse','Ely']
add('c31',3,'Clarisse',"Tahimik na rin. Nakakapagod ang gabing ito.",P3,"Clarisse looks out at the night.","Clarisse rests her arms on the railing.",B,'start',['a3s_c31'],True,False)
add('c32',3,'Ely',"Pasensya na kung napahiya ka dahil sa akin.",P3,"Ely looks at CLARISSE.","Ely stands beside her at a respectful distance.",B,'start',[],False,False)
add('c33',3,'Clarisse',"Hindi ako napahiya. Masaya akong ipinagtanggol kita.",P3,"Clarisse looks at ELY.","Clarisse smiles sincerely.",B,'start',[],False,False)
add('c34',3,'Ely',"Bakit mo ako ipinagtanggol kahit halos hindi mo ako kilala?",P3,"Ely looks at CLARISSE.","Ely turns fully toward her.",B,'start',[],False,False)
add('c35',3,'Clarisse',"Kasi... parang unti-unti na kitang nagugustuhan.",P3,"Clarisse looks down, then at ELY.","Clarisse nervously touches her silver cross necklace.",B,'start',[],False,False)
add('c36',3,'Ely',"Isay, may kailangan kang malaman tungkol sa akin...",P3,"Ely looks at CLARISSE, serious.","Ely takes a breath, about to tell her something big.",B,'start',[],False,False)
P3b="Clarisse LEFT at the railing. Ely RIGHT under the parol. Nanay Cora appears at the doorway behind them on the LEFT."
add('c37',3,'Cora',"Isay! Anak, halika muna rito!",P3b,"Nanay Cora looks at CLARISSE.","Nanay Cora leans out of the doorway and calls her daughter.",B+['Cora'],'start',[],False,False)
add('c38',3,'Clarisse',"Sandali lang, Ely. Balikan natin ang usapan mamaya.",P3,"Clarisse looks at ELY.","Clarisse walks toward the doorway on the LEFT, leaving Ely alone.",B,'start',[],False,False)
add('c39',3,'Ely',"Hindi ko na puwedeng ipagpaliban pa.",P3.replace('Clarisse LEFT leaning on the balcony railing. ',''),"Ely looks down at an old phone.","Ely, now alone, takes an old phone from his pocket and looks at it.",['Ely'],'start',[],False,False)
add('c40',3,None,None,"Ely alone on the balcony under the parol.","Ely looks at the phone screen.","Ely types a short message on the old phone with his thumb and presses send, his face lit by the screen. Do not show the screen text.",['Ely'],'start',[],False,True)
P4="Ely CENTER near the house gate. Mr. Teddy Lim LEFT beside the first black car."
add('c41',4,'Teddy',"Magandang umaga po, Sir Elias.",P4,"Teddy looks at ELY with respect.","Teddy bows deeply to Ely. Neighbors stare in surprise.",['Ely','Teddy'],'start',['a3s_c41'],True,True)
P5="Clarisse LEFT, Nanay Cora CENTER, Trixie RIGHT in the open doorway."
add('c42',5,None,None,P5,"All three women stare toward the street.","The three women stand frozen in shock in the doorway. Clarisse slowly covers her mouth with her hand. The camera slowly pushes in.",['Clarisse','Cora','Trixie'],'start',['a3s_c42'],True,True)
assert len(C)==42
build('a3','A3',CH,SPK,PLACES,C,{'a3r_Ely2':'ELY (hair tied back, short beard, scar on left cheekbone)'})
