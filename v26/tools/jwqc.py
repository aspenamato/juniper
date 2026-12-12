
import json,sys
from PIL import Image, ImageDraw
A='/workspace/wt21/art/'
J=json.load(open('/workspace/wt21/v26/tools/jewel.json'))
looks=[('idle','chars/aspen_idle.webp')]+[(n,'chars/aspen_sb_%s.webp'%n) for n in ['velvet','sundress','captain','gala']]
combos=[[],['pearls'],['locket'],['cane'],['seaglass'],['startiara'],['pearls','cane','startiara'],['locket','seaglass','startiara']]
crop=sys.argv[1] if len(sys.argv)>1 else 'full'
def render(lp, items, scale=1.0):
    c=Image.new('RGBA',(446,600),(236,242,250,255))  # viewBox -150 -10 446 600
    b=Image.open(A+lp).convert('RGBA'); W=b.width; c.alpha_composite(b,(150-(W-246)//2,10))
    for it in items:
        o=J[it]; for_look=o.get('per',{}).get(lp.split('_')[-1].replace('.webp',''),{})
        x=o['x']+for_look.get('dx',0); y=o['y']+for_look.get('dy',0); w=o['w']
        im=Image.open(A+'wear/sb_%s.webp'%it).convert('RGBA').resize((w,w),Image.Resampling.LANCZOS)
        c.alpha_composite(im,(int(150+x-w/2),int(10+y-w/2)))
    return c
rows=[]
for n,lp in looks:
    tiles=[render(lp,cb) for cb in combos]
    if crop=='top': tiles=[t.crop((150,0,446-50,380)) for t in tiles]
    row=Image.new('RGB',(sum(t.width for t in tiles),tiles[0].height),'white'); x=0
    for t in tiles: row.paste(t.convert('RGB'),(x,0)); x+=t.width
    rows.append(row)
out=Image.new('RGB',(rows[0].width,sum(r.height for r in rows)),'white'); y=0
for r in rows: out.paste(r,(0,y)); y+=r.height
s=float(sys.argv[2]) if len(sys.argv)>2 else 0.5
out=out.resize((int(out.width*s),int(out.height*s)),Image.Resampling.LANCZOS); out.save(sys.argv[3] if len(sys.argv)>3 else '/tmp/jw.jpg',quality=88); print(out.size)

