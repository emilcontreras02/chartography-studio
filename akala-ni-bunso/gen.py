import math,random,asyncio,sys
from playwright.async_api import async_playwright
random.seed(4)
SK={'bunso':'#C68A58','nanay':'#B97B4B','tatay':'#9C6239','ate':'#CF9665','kuya':'#AD7044'}
def head(k,x,y,s,hair,mood='worry',look=(0,0),extra=''):
    c=SK[k]; lx,ly=look
    ears=f'<ellipse cx="-118" cy="14" rx="27" ry="34" fill="{c}"/><ellipse cx="118" cy="14" rx="27" ry="34" fill="{c}"/><ellipse cx="-120" cy="16" rx="13" ry="19" fill="#0002"/><ellipse cx="120" cy="16" rx="13" ry="19" fill="#0002"/>'
    face=f'<path d="M-112,-40 C-112,-128 112,-128 112,-40 L116,40 C116,112 60,122 0,122 C-60,122 -116,112 -116,40 Z" fill="{c}"/>'
    blush='<ellipse cx="-70" cy="52" rx="26" ry="15" fill="#E0633F" opacity=".32"/><ellipse cx="70" cy="52" rx="26" ry="15" fill="#E0633F" opacity=".32"/>'
    def eye(cx):
        return f'<ellipse cx="{cx}" cy="8" rx="25" ry="29" fill="#FFF8EA"/><circle cx="{cx+lx}" cy="{10+ly}" r="14" fill="#2B1A12"/><circle cx="{cx+lx+5}" cy="{4+ly}" r="4.6" fill="#fff"/>'
    eyes=eye(-46)+eye(46)
    if mood=='closed': eyes='<path d="M-68,12 q22,16 44,0 M24,12 q22,16 44,0" stroke="#2B1A12" stroke-width="7" fill="none" stroke-linecap="round"/>'
    brows={'worry':'<path d="M-76,-34 L-28,-48 M76,-34 L28,-48"','stern':'<path d="M-76,-50 L-26,-32 M76,-50 L26,-32"','happy':'<path d="M-72,-42 q22,-14 44,0 M28,-42 q22,-14 44,0"','closed':'<path d="M-74,-34 L-28,-44 M74,-34 L28,-44"'}[mood]+' stroke="#2B1A12" stroke-width="10" stroke-linecap="round" fill="none"/>'
    mouth={'worry':'<ellipse cx="0" cy="78" rx="15" ry="18" fill="#5A1F17"/><rect x="-9" y="62" width="8" height="8" rx="2" fill="#FFF8EA"/>','stern':'<path d="M-26,82 q26,-14 52,0" stroke="#5A1F17" stroke-width="8" fill="none" stroke-linecap="round"/>','happy':'<path d="M-36,66 q36,48 72,0 Z" fill="#5A1F17"/><rect x="-22" y="66" width="18" height="11" fill="#FFF8EA"/><rect x="8" y="66" width="16" height="11" fill="#FFF8EA"/>','closed':'<path d="M-22,80 q22,10 44,0" stroke="#5A1F17" stroke-width="8" fill="none" stroke-linecap="round"/>'}[mood]
    nose='<path d="M-9,38 q9,9 18,0" stroke="#0004" stroke-width="7" fill="none" stroke-linecap="round"/>'
    return f'<g transform="translate({x},{y}) scale({s})">{ears}{face}{blush}{eyes}{brows}{nose}{mouth}{hair}{extra}</g>'
H={
'bunso':'<path d="M-124,-14 C-138,-150 138,-150 124,-14 L104,-26 L84,-22 L60,-30 L34,-24 L6,-31 L-24,-24 L-52,-30 L-80,-22 L-104,-27 Z" transform="translate(0,-32)" fill="#241712"/>',
'nanay':'<path d="M-122,10 C-150,-150 150,-150 122,10 C112,-50 60,-86 4,-88 C-60,-86 -112,-50 -122,10 Z" fill="#33211A"/><path d="M-20,-124 C-30,-176 60,-180 52,-122 Z" fill="#33211A"/><path d="M-60,-98 q30,-16 60,-15" stroke="#A89A8C" stroke-width="6" fill="none"/>',
'tatay':'<path d="M-118,-20 C-122,-134 122,-134 118,-20 C100,-66 60,-74 0,-74 C-60,-74 -100,-66 -118,-20 Z" fill="#2A1C16"/><path d="M-46,62 q46,-24 92,0 q-20,10 -46,2 q-26,8 -46,-2Z" fill="#2A1C16"/>',
'ate':'<path d="M-124,30 C-150,-150 150,-150 124,30 C118,-30 90,-62 20,-76 C-40,-50 -100,-40 -124,30 Z" fill="#3A221A"/><path d="M118,-40 C196,-30 178,90 150,120 C156,60 140,20 112,10Z" fill="#3A221A"/><circle cx="124" cy="-30" r="14" fill="#F2B632"/>',
'kuya':'<path d="M-120,-12 C-134,-140 60,-170 122,-60 L118,-12 C100,-60 40,-60 -10,-84 C-50,-60 -100,-60 -120,-12 Z" fill="#1E1410"/>'}
def body(k,x,y,s,shirt,short,pose='stand',deco=''):
    c=SK[k]
    if pose=='crouch':
        return f'<g transform="translate({x},{y}) scale({s})"><path d="M-64,150 q-60,30 -40,86 l70,0 M60,150 q66,30 44,86 l-70,0" stroke="{c}" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-98,130 L98,130 L118,214 L-118,214Z" fill="{short}"/><path d="M-78,0 C-104,60 -110,120 -106,164 L106,164 C110,120 104,60 78,0 Z" fill="{shirt}"/>{deco}<path d="M-80,34 q-60,70 -4,122" stroke="{shirt}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-84,154 l34,26" stroke="{c}" stroke-width="27" stroke-linecap="round"/><path d="M82,34 q50,70 88,118" stroke="{shirt}" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M170,152 l34,40" stroke="{c}" stroke-width="27" stroke-linecap="round"/><circle cx="210" cy="200" r="19" fill="{c}"/></g>'
    return f'<g transform="translate({x},{y}) scale({s})"><path d="M-36,250 L-38,390 M36,250 L38,390" stroke="{c}" stroke-width="32" stroke-linecap="round"/><path d="M-78,190 L78,190 L84,292 L8,292 L0,250 L-8,292 L-84,292Z" fill="{short}"/><path d="M-66,0 C-90,70 -92,150 -90,214 L90,214 C92,150 90,70 66,0 Z" fill="{shirt}"/>{deco}<path d="M-72,34 q-46,60 -42,130" stroke="{shirt}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M72,34 q46,60 42,130" stroke="{shirt}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-114,176 l0,40 M114,176 l0,40" stroke="{c}" stroke-width="27" stroke-linecap="round"/></g>'
def P(inner,f='paper'): return f'<g filter="url(#{f})">{inner}</g>'
DEFS='''<defs>
<filter id="paper" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
<feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="#FFF4DE"/><feComposite in2="d" operator="in" result="edge"/>
<feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .4 0 0 -.33" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="grain"/>
<feGaussianBlur in="d" stdDeviation="11" result="b"/><feOffset in="b" dx="9" dy="17" result="o"/><feFlood flood-color="#0B0716" flood-opacity=".6"/><feComposite in2="o" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge></filter>
<filter id="cut" x="-10%" y="-10%" width="120%" height="125%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="3" seed="8" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .5 .4 0 0 -.32" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="grain"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feOffset in="b" dx="5" dy="11" result="o"/><feFlood flood-color="#0B0716" flood-opacity=".5"/><feComposite in2="o" operator="in" result="sh"/>
<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge></filter>
<radialGradient id="moon" cx=".72" cy=".62" r=".62"><stop offset="0" stop-color="#FFD98A" stop-opacity=".62"/><stop offset=".45" stop-color="#FFB65A" stop-opacity=".16"/><stop offset="1" stop-color="#140E2E" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx=".56" cy=".6" r=".72"><stop offset=".45" stop-color="#0A0720" stop-opacity="0"/><stop offset="1" stop-color="#0A0720" stop-opacity=".78"/></radialGradient>
<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A0" stop-opacity=".85"/><stop offset="1" stop-color="#FFC765" stop-opacity="0"/></linearGradient></defs>'''
def tsin(x,y,s,r):
    return f'<g transform="translate({x},{y}) rotate({r}) scale({s})"><path d="M-40,-92 C-54,-40 -38,10 -40,70 C-38,112 38,112 40,70 C40,10 56,-40 40,-92 C28,-126 -28,-126 -40,-92Z" fill="#2F7FB8"/><path d="M-30,-86 C-42,-40 -28,10 -30,66 C-28,96 28,96 30,66 C30,10 44,-40 30,-86 C20,-112 -20,-112 -30,-86Z" fill="#F4EBD4"/><path d="M-40,8 Q-26,-54 0,-72 Q26,-54 40,8" stroke="#2F7FB8" stroke-width="15" fill="none"/><path d="M-22,60 q14,12 30,4 M4,30 q14,10 22,0" stroke="#7A5230" stroke-width="10" stroke-linecap="round" opacity=".8"/></g>'
def frame():
    W,Hh=1080,1920
    planks=''.join(f'<rect x="{i*108}" y="0" width="106" height="1370" fill="{["#3B4F6B","#40566F","#374A66","#435A75"][i%4]}"/>' for i in range(10))
    floor=''.join(f'<path d="M{-300+i*190},1920 L{180+i*82},1370 L{180+(i+1)*82},1370 L{-300+(i+1)*190},1920Z" fill="{["#7A4A34","#6D402D"][i%2]}"/>' for i in range(-1,11))
    door=f'<rect x="560" y="360" width="430" height="1020" fill="#8C3B2E"/><rect x="592" y="392" width="366" height="976" fill="#B4553C"/><rect x="630" y="440" width="290" height="330" fill="#9A4433"/><rect x="630" y="830" width="290" height="440" fill="#9A4433"/><circle cx="634" cy="800" r="19" fill="#F2B632"/>'
    glow='<rect x="592" y="1356" width="366" height="16" fill="#FFE9B0"/><path d="M592,1372 L958,1372 L1090,1800 L380,1800Z" fill="url(#ray)" opacity=".75"/>'
    cal='<g transform="translate(0,-250)">'+'<rect x="96" y="470" width="250" height="330" fill="#F6EBD2"/><rect x="96" y="470" width="250" height="78" fill="#C8402F"/><text x="221" y="526" font-family="&quot;Montserrat&quot;" font-weight="800" font-size="46" fill="#FFF4DE" text-anchor="middle">ENERO</text>'+''.join(f'<rect x="{118+(i%6)*36}" y="{574+(i//6)*42}" width="22" height="24" fill="#B9A98A"/>' for i in range(28))+'</g>'
    pic='<g transform="translate(0,-240)">'+'<rect x="110" y="880" width="222" height="180" fill="#D9A441"/><rect x="128" y="898" width="186" height="144" fill="#E9DDC2"/>'+''.join(f'<circle cx="{156+i*32}" cy="{960+(i%2)*8}" r="15" fill="{c}"/><rect x="{142+i*32}" y="{974+(i%2)*8}" width="28" height="60" rx="9" fill="{d}"/>' for i,(c,d) in enumerate([('#9C6239','#4C6B57'),('#B97B4B','#C45A6B'),('#CF9665','#E5A83B'),('#C68A58','#4A7FA5')]))+'<path d="M282,898 L314,898 L314,1042 L276,1042 L288,1000 L272,960Z" fill="#40566F"/></g>'
    mat='<path d="M560,1470 L1000,1470 L1050,1650 L510,1650Z" fill="#3E7D5A"/><path d="M582,1488 L978,1488 L1018,1632 L544,1632Z" fill="none" stroke="#E9C65B" stroke-width="9" stroke-dasharray="26 15"/>'
    stripes=''.join(f'<path d="M-98,{40+i*42} L98,{40+i*42}" stroke="#FFF4DE" stroke-width="13" opacity=".85"/>' for i in range(3))
    b=body('bunso',318,1330,1.12,'#E0A02E','#3D5A8C','crouch',stripes)+head('bunso',322,1200,1.42,H['bunso'],'worry',(9,8))
    tex='<text x="540" y="1772" text-anchor="middle" font-family="&quot;Montserrat&quot;" font-weight="800" font-size="84" stroke="#1A0F0A" stroke-width="22" paint-order="stroke" stroke-linejoin="round" fill="#FFF4DE">Bawal <tspan fill="#FFC93C">hawakan.</tspan></text>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{Hh}" viewBox="0 0 {W} {Hh}">{DEFS}<rect width="{W}" height="{Hh}" fill="#22304A"/>{P(planks,"cut")}{P(cal,"cut")}{P(pic,"cut")}<g>{P(floor,"cut")}</g><rect x="0" y="1340" width="560" height="34" fill="#2A3A54"/>{P(door,"cut")}{P(mat,"cut")}{glow}{P(tsin(716,1540,.86,-13)+tsin(836,1536,.86,9))}{P(b)}<rect width="{W}" height="{Hh}" fill="url(#moon)"/><rect width="{W}" height="{Hh}" fill="url(#vig)"/>{tex}</svg>'
def cast():
    W,Hh=1600,1100
    S=[('tatay',230,.98,'#4C6B57','#5A4632','stern','Tatay'),('nanay',520,.92,'#C45A6B','#6B3F5C','worry','Nanay'),('kuya',810,.96,'#7B8794','#33415C','closed','Kuya'),('ate',1095,.84,'#E57F4E','#39506B','happy','Ate'),('bunso',1370,.66,'#E0A02E','#3D5A8C','happy','Bunso')]
    o=''
    for k,x,s,sh,st,m,n in S:
        base=930; y=base-405*s
        o+=P(body(k,x,y,s,sh,st,'stand',''.join(f'<path d="M-86,{40+i*52} L86,{40+i*52}" stroke="#FFF4DE" stroke-width="13" opacity=".85"/>' for i in range(3)) if k=='bunso' else '')+head(k,x,y-105*s,s*(1.0 if k!='bunso' else 1.18),H[k],m))
        o+=f'<text x="{x}" y="1030" text-anchor="middle" font-family="&quot;Montserrat&quot;" font-weight="800" font-size="54" fill="#3A221A">{n}</text>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{Hh}" viewBox="0 0 {W} {Hh}">{DEFS}<rect width="{W}" height="{Hh}" fill="#F0C987"/><g filter="url(#cut)"><path d="M0,880 L1600,850 L1600,1100 L0,1100Z" fill="#E3AE62"/></g><text x="800" y="120" text-anchor="middle" font-family="&quot;Montserrat&quot;" font-weight="800" font-size="96" fill="#B4402F">AKALA NI BUNSO</text>{o}</svg>'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for n,svg,w,h in (('style_frame',frame(),1080,1920),('cast',cast(),1600,1100)):
            pg=await b.new_page(viewport={'width':w,'height':h}); await pg.set_content(f'<body style="margin:0">{svg}</body>'); await pg.wait_for_timeout(600); await pg.screenshot(path=n+'.png'); await pg.close()
        await b.close()
asyncio.run(main())
