import sys
from PIL import Image
# usage: sheet.py OUT.jpg COLS TILE_W file...
out, cols, tw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in fs]
ims = [i.resize((tw, int(i.height * tw / i.width))) for i in ims]
rows = [ims[k:k + cols] for k in range(0, len(ims), cols)]
H = sum(max(i.height for i in r) + 8 for r in rows); S = Image.new('RGB', (cols * (tw + 8), H), (40, 40, 48)); y = 0
for r in rows:
    x = 0
    for i in r: S.paste(i, (x, y)); x += tw + 8
    y += max(i.height for i in r) + 8
S.save(out, quality=86); print(out, S.size)
