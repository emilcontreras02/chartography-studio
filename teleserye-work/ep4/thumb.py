import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
ANTON = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
MONT = '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
YEL = (255, 214, 10)

def font(path, size, var=None):
    f = ImageFont.truetype(path, size)
    if var:
        try: f.set_variation_by_name(var)
        except Exception: pass
    return f

def frame(name):
    return Image.open(f'chk/{name}.png').convert('RGB')

def cover(im, w, h, cx=0.5, cy=0.45):
    s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s + .5), int(im.height * s + .5)), Image.LANCZOS)
    x = int((im.width - w) * cx); y = int((im.height - h) * cy)
    return im.crop((x, y, x + w, y + h))

def grad(im, start=0.45, strength=0.92):
    a = np.asarray(im).astype(np.float32)
    h = a.shape[0]; g = np.clip((np.arange(h) / h - start) / (1 - start), 0, 1) ** 1.2 * strength
    a *= (1 - g)[:, None, None]
    return Image.fromarray(a.astype(np.uint8))

def text_c(d, xy_center, txt, f, fill, stroke=0, sc=(0, 0, 0)):
    w = d.textlength(txt, font=f)
    d.text((xy_center[0] - w / 2, xy_center[1]), txt, font=f, fill=fill, stroke_width=stroke, stroke_fill=sc)

def pill(d, x, y, txt, f):
    w = d.textlength(txt, font=f); h = f.size
    d.rounded_rectangle((x, y, x + w + 44, y + h + 26), radius=(h + 26) // 2, fill=(225, 29, 46))
    d.text((x + 22, y + 9), txt, font=f, fill='white')

HOOK = ["SIYA PALA ANG", "SUMIRA NG KARITON!"]
SUB = "Pero hindi siya isinumbong ni Dante…"
SERIES = "MULING NABUHAY SA KATAWAN NG MASAMANG BATUGAN"

# YouTube 1280x720
L = cover(frame('f_ep4_c26_t2_4.5'), 636, 720, cx=0.75, cy=0.25)
R = cover(frame('f_ep4_c42_3.5'), 636, 720, cx=0.5, cy=0.3)
yt = Image.new('RGB', (1280, 720), 'white'); yt.paste(L, (0, 0)); yt.paste(R, (644, 0))
yt = grad(yt, 0.42)
d = ImageDraw.Draw(yt)
fa = font(ANTON, 96)
text_c(d, (640, 365), HOOK[0], fa, YEL, 9)
text_c(d, (640, 470), HOOK[1], fa, YEL, 9)
text_c(d, (640, 600), SUB, font(MONT, 40, 'Black'), 'white', 4)
text_c(d, (640, 670), SERIES, font(MONT, 22, 'Bold'), (235, 235, 235), 2)
pill(d, 28, 26, "EPISODE 4 · FINALE", font(MONT, 34, 'Black'))
yt.save('thumb_yt.jpg', quality=92)

# Facebook cover 1080x1920
fb = cover(frame('f_ep4_c26_t2_4.5'), 1080, 1920, cx=0.7, cy=0.3)
fb = grad(fb, 0.40, 0.95)
ins = cover(frame('f_ep4_c42_3.5'), 330, 330, cx=0.35, cy=0.18)
m = Image.new('L', (330, 330), 0); ImageDraw.Draw(m).ellipse((0, 0, 329, 329), fill=255)
ring = Image.new('RGB', (346, 346), 'white'); rm = Image.new('L', (346, 346), 0); ImageDraw.Draw(rm).ellipse((0, 0, 345, 345), fill=255)
fb.paste(ring, (700, 980), rm); fb.paste(ins, (708, 988), m)
d = ImageDraw.Draw(fb)
fa = font(ANTON, 128)
text_c(d, (540, 1380), HOOK[0], fa, YEL, 11)
text_c(d, (540, 1520), HOOK[1], fa, YEL, 11)
text_c(d, (540, 1700), SUB, font(MONT, 50, 'Black'), 'white', 5)
text_c(d, (540, 1800), SERIES, font(MONT, 30, 'Bold'), (235, 235, 235), 3)
pill(d, 60, 1240, "EPISODE 4 · FINALE", font(MONT, 44, 'Black'))
fb.save('cover_fb.jpg', quality=92)
print('ok')
