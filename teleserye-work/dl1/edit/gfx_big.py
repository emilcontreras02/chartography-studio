import asyncio
from playwright.async_api import async_playwright
CSS='''*{margin:0;box-sizing:border-box}body{background:transparent;font-family:"Montserrat";color:#DDF4FF}
.p{width:560px;padding:34px 32px;border-radius:26px;background:linear-gradient(160deg,rgba(8,34,66,.80),rgba(6,22,48,.66));border:2.5px solid rgba(120,214,255,.9);box-shadow:0 0 46px rgba(70,180,255,.55),inset 0 0 40px rgba(70,180,255,.18)}
.t{font-weight:800;font-size:46px;line-height:1.08;letter-spacing:.5px;color:#fff;text-shadow:0 0 18px rgba(110,210,255,.9)}
.s{font-weight:600;font-size:27px;margin-top:12px;color:#9FE3FF}.r{display:flex;justify-content:space-between;font-weight:700;font-size:28px;padding:15px 0;border-top:1.5px solid rgba(140,220,255,.35)}
.r b{color:#FFD34E;font-weight:800}'''
P1='''<div class=p><div class=t>SISTEMA<br>NG KUTA</div><div class=s>NA-ACTIVATE NA</div><div style="height:22px"></div><div class=r><span>May-ari</span><b>SABEL</b></div><div class=r><span>Bago ang outbreak</span><b>15 ARAW</b></div><div class=r style="padding-bottom:0"><span>Ligtas na lugar</span><b>WALA PA</b></div></div>'''
hills=''.join(f'<path d="M{20+i*9},{300-i*26} C{120+i*8},{235-i*22} {190+i*4},{330-i*30} {270},{262-i*24} C{340-i*6},{200-i*16} {410-i*7},{300-i*30} {476-i*9},{236-i*20}" stroke="rgba(130,220,255,{.28+i*.07})" stroke-width="2.5" fill="none"/>' for i in range(8))
P2=f'''<div class=p><div class=t style="font-size:40px">NAHANAP NA LUGAR</div><svg width="496" height="350" viewBox="0 0 496 350" style="margin-top:20px;background:rgba(20,70,110,.35);border-radius:16px">{hills}<path d="M30,330 C120,300 170,240 262,196" stroke="#FFD34E" stroke-width="4" stroke-dasharray="11 9" fill="none"/><path d="M268,150 L268,78" stroke="#fff" stroke-width="2.5"/><circle cx="268" cy="190" r="34" fill="rgba(255,211,78,.22)"/><circle cx="268" cy="190" r="13" fill="#FFD34E"/><text x="268" y="62" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" fill="#fff">TANAY, RIZAL</text></svg><div class=r style="border:0;padding-bottom:0;margin-top:8px"><span>Lumang tunnel</span><b>WALANG TAO</b></div></div>'''
P3='''<div class=p style="width:640px;text-align:center;padding:26px"><div class=s style="margin:0;font-size:32px">BAGO ANG DELUBYO</div><div class=t style="font-size:104px;color:#FFD34E">15 ARAW</div></div>'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':900,'height':900},device_scale_factor=1.6)
        for n,h in (('panel',P1),('map',P2),('days',P3)):
            await pg.set_content(f'<style>{CSS}</style><div id=w style="padding:60px;display:inline-block">{h}</div>');await pg.wait_for_timeout(300)
            await (await pg.query_selector('#w')).screenshot(path=f'gfx/{n}_big.png',omit_background=True)
        await b.close()
asyncio.run(main())
