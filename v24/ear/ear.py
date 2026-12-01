# t116 #4: give juniper_wave / juniper_cheer the same folded crooked ear (viewer's right) as idle/think/point by transplanting idle's ear. No mirroring.
import sys
from PIL import Image, ImageDraw, ImageFilter
SRC = '/workspace/wt-tj/art/chars/'; ORIG = '/workspace/juniper-learn/v24/ear/'
def ear_patch():
    im = Image.open(SRC + 'juniper_idle.webp').convert('RGBA')
    m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
    d.polygon([(186, 60), (198, 50), (222, 50), (240, 58), (250, 80), (251, 118), (244, 128), (230, 126), (214, 112), (200, 96), (192, 80)], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(1.2)); a = im.getchannel('A'); from PIL import ImageChops
    im.putalpha(ImageChops.multiply(a, m)); return im.crop((176, 40, 262, 136))
def do(name, dx, dy, erase, out):
    im = Image.open(ORIG + f'juniper_{name}.webp').convert('RGBA')
    e = Image.new('L', im.size, 0); ImageDraw.Draw(e).polygon(erase, fill=255); e = e.filter(ImageFilter.GaussianBlur(1))
    from PIL import ImageChops
    im.putalpha(ImageChops.multiply(im.getchannel('A'), ImageChops.invert(e)))
    p = ear_patch(); im.alpha_composite(p, (176 + dx, 40 + dy)); im.save(out, quality=95) if out.endswith('.webp') else im.save(out); return im
if __name__ == '__main__':
    name, dx, dy = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); er = eval(sys.argv[4]); out = sys.argv[5]
    im = do(name, dx, dy, er, out)
    c = im.crop((120, 0, im.width, 160)); bg = Image.new('RGBA', c.size, (200, 230, 200, 255)); bg.alpha_composite(c); bg.resize((c.width * 4, c.height * 4)).convert('RGB').save('/tmp/ear_try.png')
