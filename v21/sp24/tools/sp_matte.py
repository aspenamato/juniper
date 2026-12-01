# t116u Socks cutouts: rembg (isnet) alpha, drop sparkles/stray bits, decontaminate white fringe, trim, resize -> webp
import sys, glob, os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
from rembg import new_session, remove
SES = new_session('isnet-general-use')
def cut(src, out, S=520):
    im = Image.open(src).convert('RGB'); a = np.array(remove(im, session=SES))[..., 3].astype(np.float32)
    m = a > 128; l, n = ndi.label(m)
    if n > 1:
        sz = ndi.sum(m, l, range(1, n + 1)); keep = 1 + np.where(sz >= sz.max() * 0.03)[0]; km = np.isin(l, keep)
        a = np.where(ndi.binary_dilation(km, iterations=3), a, 0)
    rgb = np.array(im).astype(np.float32); al = (a / 255.0)[..., None]
    # pull white fringe out of semi-transparent edge pixels
    col = np.where(al > 0.05, (rgb - (1 - al) * 255) / np.maximum(al, 0.05), rgb).clip(0, 255)
    col = np.where(al > 0.6, rgb, col)
    a = np.where(a > 8, a, 0); I = Image.fromarray(np.dstack([col, a]).astype(np.uint8)); I = I.crop(I.getbbox())
    s = S / max(I.size); I = I.resize((round(I.width * s), round(I.height * s)), Image.LANCZOS); I.save(out, 'WEBP', quality=90, method=6); print(out, I.size)
if __name__ == '__main__':
    for f in sorted(glob.glob('/workspace/wt21/v21/sp24/gen/*.jpg')):
        n = os.path.basename(f)[:-4]
        if len(sys.argv) > 1 and n not in sys.argv[1:]: continue
        cut(f, f'/workspace/wt21/v21/sp24/cut/{n}.webp')
