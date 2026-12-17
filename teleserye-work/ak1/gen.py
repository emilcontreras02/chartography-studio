import json
TAIL=("IMAGE QUALITY: natural soft photographic look like a real film camera, keep the softness of the start frame; NO sharpening, NO outlines, NO HDR, no painted texture.\n"
      "Realistic natural acting, no over-acting, no extra lines. ABSOLUTELY NO captions, subtitles, names, numbers, logos or any text in the picture.")
def build(PFX,RUNPFX,CH,SPK,PLACES,C,REFNAME,out='.'):
    jobs=[];script=[];previd=None;depth=0
    for (cid,s,sp,line,pos,look,act,cast,mode,imgs,opener,end) in C:
        n=int(cid[1:3])
        if opener: previd=None;depth=0
        else: depth+=1
        head=(f"{RUNPFX}C{cid[1:]}. SPOKEN DIALOGUE, word-for-word, the ONLY words spoken in this clip, in natural Tagalog: {SPK[sp]} says: \"{line}\" Everyone else stays silent with closed mouths. After the line nobody speaks again." if sp else f"{RUNPFX}C{cid[1:]}. NO DIALOGUE in this clip. Nobody speaks, only natural ambient sound.")
        chars=' '.join(CH[c]+'.' for c in cast)
        if mode=='start':
            cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. Continue exactly from the start frame: same place, same people in the same positions, same outfits and lighting."
            allimgs= imgs if opener else [f'{PFX}s_{cid}']
        else:
            allimgs=([] if opener else [f'{PFX}s_{cid}'])+imgs
            desc="Image 1 is the start frame: continue exactly from it, same place, light and positions." if not opener else "Image 1 shows the place and the people already there: keep that place, light and positions."
            refs=imgs if not opener else imgs[1:]
            for k,r in enumerate(refs): desc+=f" Image {k+2} is {REFNAME[r]}'s reference: same face, hair and outfit."
            cam="CAMERA: steady eye-level camera, no zoom-in, one continuous shot, no cuts. "+desc
        prompt="\n".join([head,"POSITIONS: "+pos,"LOOKING: "+look,"ACTION: "+act,"CHARACTERS: "+chars,"PLACE: "+PLACES[s],cam,TAIL])
        jobs.append(dict(id=cid,s=s,line=line or "",sp=SPK[sp] if sp else "",prompt=prompt,mode=mode,imgs=allimgs,opener=opener,end=end,depth=depth,prev=None if opener else previd))
        previd=cid
        script.append(dict(id=cid,scene=s,speaker=SPK[sp] if sp else "SILENT",line=line or ""))
    json.dump(jobs,open(out+'/jobs.json','w'),ensure_ascii=False)
    json.dump(script,open(out+'/script.json','w'),ensure_ascii=False,indent=1)
    print(len(jobs),sum(1 for j in jobs if j['sp']),max(len(j['prompt']) for j in jobs))
    return jobs
BASE_CH = {
 'Clarisse': "CLARISSE: Filipina woman, 27, heart-shaped face, long straight black hair in a low ponytail, morena skin, light freckles across her nose, small silver cross necklace, red cardigan over a white top, jeans",
 'Ely': "ELY: tall Filipino man, 31, angular face, deep-set eyes, wavy black hair tied back in a short low ponytail, short neatly trimmed beard, thin scar on his left cheekbone, tan skin, faded olive jacket over a worn gray shirt",
 'ElyS': "ELY: tall Filipino man, 31, angular face, deep-set eyes, wavy black hair tied back in a short low ponytail, short neatly trimmed beard, thin scar on his left cheekbone, tan skin, tailored dark navy suit and white shirt",
 'Carlo': "CARLO: Filipino man, 29, round face, clean-shaven, gelled undercut hair, fair skin, thin wire glasses, slim navy suit, shiny watch",
 'Trixie': "TRIXIE: Filipina woman, 25, sharp V-shaped face, long platinum-ash hair, very fair skin, red lipstick, big gold hoop earrings, red party dress",
 'Cora': "NANAY CORA: Filipina woman, 55, plump round face, short curly hair with gray streaks, big kind eyes, round glasses, her best floral baro dress",
 'Teddy': "MR. TEDDY LIM: tall thin Filipino-Chinese man, 45, completely bald, round black glasses, gray suit, white shirt, dark tie, holding a tablet",
}
BASE_SPK={'Clarisse':'Clarisse','Ely':'Ely','ElyS':'Ely','Carlo':'Carlo','Trixie':'Trixie','Cora':'Nanay Cora','Teddy':'Mr. Teddy Lim'}
