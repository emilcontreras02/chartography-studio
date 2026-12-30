import asyncio
from playwright.async_api import async_playwright
CSS='''*{margin:0;box-sizing:border-box}body{background:transparent;font-family:"Montserrat";color:#DDF4FF}
.p{width:560px;padding:34px 32px;border-radius:26px;background:linear-gradient(160deg,rgba(8,34,66,.80),rgba(6,22,48,.66));border:2.5px solid rgba(120,214,255,.9);box-shadow:0 0 46px rgba(70,180,255,.55),inset 0 0 40px rgba(70,180,255,.18)}
.t{font-weight:800;font-size:46px;line-height:1.08;letter-spacing:.5px;color:#fff;text-shadow:0 0 18px rgba(110,210,255,.9)}
.s{font-weight:600;font-size:27px;margin-top:12px;color:#9FE3FF}.r{display:flex;justify-content:space-between;font-weight:700;font-size:28px;padding:15px 0;border-top:1.5px solid rgba(140,220,255,.35)}
.r b{color:#FFD34E;font-weight:800}'''
CSS+='''.b1,.b2{flex:1;padding:20px 0;border-radius:16px;font-weight:800;font-size:38px;border:2.5px solid rgba(120,214,255,.9)}.b1{background:#FFD34E;color:#0A2036;border-color:#FFD34E}.b2{color:#DDF4FF}.red{background:linear-gradient(160deg,rgba(78,10,16,.86),rgba(44,6,12,.76))!important;border-color:rgba(255,120,110,.95)!important;box-shadow:0 0 50px rgba(255,70,60,.6),inset 0 0 40px rgba(255,80,70,.2)!important}.red .t{text-shadow:0 0 18px rgba(255,120,110,.9)}.red .s{color:#FFC2BA}'''
P={'imbak': '<div class=\'p \'><div class=t>IMBAKAN</div><div class=s>PUMASOK NA LAHAT</div><div style=\'height:22px\'></div><div class=r><span>Bigas</span><b>OK</b></div><div class=r><span>Gamot</span><b>OK</b></div><div class=r style="padding-bottom:0"><span>Generator</span><b>OK</b></div></div>', 'bahay': "<div class=p style='text-align:center'><div class=s style='margin:0 0 14px'>SISTEMA NG KUTA</div><div class=t style='font-size:56px'>IMBAKIN<br>ANG BAHAY?</div><div style='display:flex;gap:18px;margin-top:30px'><div class=b1>OO</div><div class=b2>HINDI</div></div></div>", 'kuta': '<div class=\'p \'><div class=t>KUTA: ANTAS 1</div><div class=s>BUKAS NA</div><div style=\'height:22px\'></div><div class=r><span>Kuryente</span><b>GUMAGANA</b></div><div class=r><span>Tubig</span><b>GUMAGANA</b></div><div class=r style="padding-bottom:0"><span>Pagkain</span><b>2 TAON</b></div></div>', 'babala': '<div class=\'p red\'><div class=t>BABALA</div><div class=s>MAS MAAGA ANG OUTBREAK</div><div style=\'height:22px\'></div><div class=r><span>Mas maaga ng</span><b>5 ARAW</b></div><div class=r style="padding-bottom:0"><span>Natitira</span><b>7 ARAW</b></div></div>'}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':900,'height':900},device_scale_factor=1.6)
        for n,h in P.items():
            await pg.set_content(f'<style>{CSS}</style><div id=w style="padding:60px;display:inline-block">{h}</div>');await pg.wait_for_timeout(300)
            await (await pg.query_selector('#w')).screenshot(path=f'gfx/{n}_big.png',omit_background=True)
        await b.close()
asyncio.run(main())
