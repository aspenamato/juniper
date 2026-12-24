import sys, os, json
sys.path.insert(0, '/workspace/wt21/v25')
from cut_char import cut_file
import numpy as np
from PIL import Image, ImageDraw

G = '/workspace/wt21/v28/gen/'
A = '/workspace/wt21/art/'
os.makedirs(A + 'gx28', exist_ok=True)
os.makedirs('/workspace/wt21/v28/qc', exist_ok=True)

# 1. Background
im = Image.open(G + 'bg_gustavia.jpg').convert('RGB').resize((1600, 900), Image.Resampling.LANCZOS)
im.save(A + 'gx28/bg_gustavia.webp', 'WEBP', quality=82, method=6)

# 2. Juniper's 3 St. Barths outfits
jun_sz = {}
for n in ['cape', 'sailor', 'bow']:
    jun_sz[n] = list(cut_file(G + 'jun_' + n + '.jpg', A + 'gx28/jun_' + n + '.webp', height=520))

# 3. Trophies & Relics
for n in ['tr_snowglobe', 'tr_anchor', 'tr_gingeryacht', 'rel_lantern', 'rel_chime', 'rel_sandglass', 'rel_spicejar']:
    cut_file(G + n + '.jpg', A + 'gx28/' + n + '.webp', height=240)

# 4. Stickers
for n in ['tree', 'snowman', 'cookie', 'souvenir', 'faststar', 'bosscrown']:
    cut_file(G + 'stk_' + n + '.jpg', A + 'stickers/gx_' + n + '.webp', height=260)

# 5. Jewelry -> square 256 transparent
for n in ['clockcharm', 'shellcrown']:
    tmp = '/tmp/gx_w_' + n + '.webp'
    cut_file(G + 'w_' + n + '.jpg', tmp, height=0, pad=2)
    im = Image.open(tmp).convert('RGBA')
    s = 240 / max(im.size)
    im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.Resampling.LANCZOS)
    c = Image.new('RGBA', (256, 256), (0, 0, 0, 0))
    c.paste(im, ((256 - im.width) // 2, (256 - im.height) // 2), im)
    c.save(A + 'wear/gx_' + n + '.webp', 'WEBP', quality=92, method=6)

# 6. Aspen's 3 dresses aligned to aspen_idle frame (581px tall)
base = np.array(Image.open(A + 'chars/aspen_idle.webp').convert('RGBA'))
ys, xs = np.where(base[..., 3] > 20)
by0, by1 = int(ys.min()), int(ys.max())
looks = {}
for n in ['redroof', 'snowshell', 'baker']:
    tmp = '/tmp/gx_asp_' + n + '.webp'
    cut_file(G + 'aspen_' + n + '.jpg', tmp, height=0, pad=0)
    im = Image.open(tmp).convert('RGBA')
    a = np.array(im)[..., 3]
    ys2, xs2 = np.where(a > 20)
    h = ys2.max() - ys2.min() + 1
    s = (by1 - by0 + 1) / h
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.Resampling.LANCZOS)
    a = np.array(im)[..., 3]
    ys2, xs2 = np.where(a > 20)
    cy0 = ys2.min()
    top = ys2 < cy0 + 0.3 * (ys2.max() - cy0)
    hcx = (xs2[top].min() + xs2[top].max()) / 2
    W = max(246, int(2 * max(hcx - xs2.min(), xs2.max() - hcx)) + 8)
    W += W % 2
    c = Image.new('RGBA', (W, 581), (0, 0, 0, 0))
    ox = int(round(W / 2 - hcx))
    oy = int(by0 - cy0)
    c.paste(im, (ox, oy), im)
    c.save(A + 'chars/aspen_gx_' + n + '.webp', 'WEBP', quality=92, method=6)
    looks[n] = [W, 581]

# 7. Contact sheet of all processed assets on soft checkerboard/pastel bg
items = [
    ('bg_gustavia', A + 'gx28/bg_gustavia.webp'),
    ('aspen_redroof', A + 'chars/aspen_gx_redroof.webp'),
    ('aspen_snowshell', A + 'chars/aspen_gx_snowshell.webp'),
    ('aspen_baker', A + 'chars/aspen_gx_baker.webp'),
    ('jun_cape', A + 'gx28/jun_cape.webp'),
    ('jun_sailor', A + 'gx28/jun_sailor.webp'),
    ('jun_bow', A + 'gx28/jun_bow.webp'),
    ('w_clockcharm', A + 'wear/gx_clockcharm.webp'),
    ('w_shellcrown', A + 'wear/gx_shellcrown.webp'),
    ('tr_snowglobe', A + 'gx28/tr_snowglobe.webp'),
    ('tr_anchor', A + 'gx28/tr_anchor.webp'),
    ('tr_gingeryacht', A + 'gx28/tr_gingeryacht.webp'),
    ('rel_lantern', A + 'gx28/rel_lantern.webp'),
    ('rel_chime', A + 'gx28/rel_chime.webp'),
    ('rel_sandglass', A + 'gx28/rel_sandglass.webp'),
    ('rel_spicejar', A + 'gx28/rel_spicejar.webp'),
    ('stk_tree', A + 'stickers/gx_tree.webp'),
    ('stk_snowman', A + 'stickers/gx_snowman.webp'),
    ('stk_cookie', A + 'stickers/gx_cookie.webp'),
    ('stk_souvenir', A + 'stickers/gx_souvenir.webp'),
    ('stk_faststar', A + 'stickers/gx_faststar.webp'),
    ('stk_bosscrown', A + 'stickers/gx_bosscrown.webp'),
]
cols = 6
rows = (len(items) + cols - 1) // cols
cw, ch = 260, 290
sheet = Image.new('RGB', (cols * cw, rows * ch), (242, 245, 250))
dr = ImageDraw.Draw(sheet)
for idx, (label, path) in enumerate(items):
    r, c = divmod(idx, cols)
    x0, y0 = c * cw, r * ch
    dr.rectangle([x0 + 4, y0 + 4, x0 + cw - 4, y0 + ch - 4], fill=(230, 236, 244), outline=(180, 190, 205))
    im = Image.open(path).convert('RGBA')
    im.thumbnail((cw - 24, ch - 48), Image.Resampling.LANCZOS)
    sheet.paste(im, (x0 + (cw - im.width) // 2, y0 + 12 + (ch - 48 - im.height) // 2), im)
    dr.text((x0 + 12, y0 + ch - 26), label, fill=(25, 35, 55))
sheet.save('/workspace/wt21/v28/qc/raw_assets_sheet.jpg', 'JPEG', quality=90)
print(json.dumps({'jun_sz': jun_sz, 'looks': looks}))
