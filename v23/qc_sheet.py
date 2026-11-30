# contact sheet: python3 v23/qc_sheet.py OUT.jpg cols cellW file1 file2 ...
import sys
from PIL import Image, ImageDraw, ImageFont
out, cols, cw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in fs]
ch = max(int(im.height * cw / im.width) for im in ims) + 26
S = Image.new('RGB', (cols * cw, ((len(ims) + cols - 1) // cols) * ch), (40, 40, 48)); d = ImageDraw.Draw(S)
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
except Exception: F = None
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * cw, (i // cols) * ch; im = im.resize((cw - 6, int(im.height * (cw - 6) / im.width))); S.paste(im, (x + 3, y + 24)); d.text((x + 6, y + 4), f.split('/')[-2][:12] + ' ' + f.split('/')[-1][:-4], fill=(255, 255, 210), font=F)
S.save(out, quality=88); print(out, S.size)
