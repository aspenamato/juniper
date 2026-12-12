
import sys, os, json
sys.path.insert(0,'/workspace/wt21/v25')
from cut_char import cut_file, sess, defringe
import numpy as np
from PIL import Image
from rembg import remove
G='/workspace/wt21/v26/gen/'; A='/workspace/wt21/art/'
os.makedirs(A+'sb26',exist_ok=True)
sz={}
for src,dst in [('celeste_a','celeste_idle'),('celeste_wave','celeste_wave'),('celeste_cheer','celeste_cheer'),('celeste_think','celeste_think')]:
    sz[dst]=list(cut_file(G+src+'.jpg', A+'chars/'+dst+'.webp', height=520))
for n in ['conch','compass','twinpearl','feather','minute']:
    cut_file(G+'sb_'+n+'.jpg', A+'sb26/sb_'+n+'.webp', height=240)
for n in ['wreath','ifstar','fast','captain','trophy']:
    cut_file(G+'sb_'+n+'.jpg', A+'stickers/sb_'+n+'.webp', height=260)
# jewelry -> square 256 transparent
for n in ['pearls','locket','cane','seaglass','startiara']:
    tmp='/tmp/w_'+n+'.webp'; cut_file(G+'w_'+n+'.jpg', tmp, height=0, pad=2)
    im=Image.open(tmp).convert('RGBA'); s=240/max(im.size); im=im.resize((max(1,int(im.width*s)),max(1,int(im.height*s))),Image.Resampling.LANCZOS)
    c=Image.new('RGBA',(256,256),(0,0,0,0)); c.paste(im,((256-im.width)//2,(256-im.height)//2),im); c.save(A+'wear/sb_'+n+'.webp','WEBP',quality=92,method=6)
for n in ['home','shell','stjean','yacht','hotel','cliff','star']:
    im=Image.open(G+'bg_'+n+'.jpg').convert('RGB').resize((1600,900),Image.Resampling.LANCZOS); im.save(A+'sb26/'+n+'.webp','WEBP',quality=82,method=6)
# Aspen outfits aligned to aspen_idle frame
base=np.array(Image.open(A+'chars/aspen_idle.webp').convert('RGBA'))
ys,xs=np.where(base[...,3]>20); by0,by1,bx0,bx1=ys.min(),ys.max(),xs.min(),xs.max(); bcx=(bx0+bx1)/2
print('base bbox',by0,by1,bx0,bx1)
looks={}
for n in ['velvet','sundress','captain','gala']:
    tmp='/tmp/asp_'+n+'.webp'; cut_file(G+'aspen_'+n+'.jpg', tmp, height=0, pad=0)
    im=Image.open(tmp).convert('RGBA'); a=np.array(im)[...,3]; ys2,xs2=np.where(a>20)
    h=ys2.max()-ys2.min()+1; s=(by1-by0+1)/h
    im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.Resampling.LANCZOS)
    a=np.array(im)[...,3]; ys2,xs2=np.where(a>20); cy0=ys2.min(); 
    # center using the head region (top 30%) so the face lines up even when a gown is wide
    top=ys2<cy0+0.3*(ys2.max()-cy0); hcx=(xs2[top].min()+xs2[top].max())/2
    W=max(246, int(2*max(hcx-xs2.min(), xs2.max()-hcx))+8); W+= W%2
    c=Image.new('RGBA',(W,581),(0,0,0,0)); ox=int(round(W/2-hcx)); oy=int(by0-cy0)
    c.paste(im,(ox,oy),im); c.save(A+'chars/aspen_sb_'+n+'.webp','WEBP',quality=92,method=6)
    looks[n]=[W,581]
print(json.dumps({'sz':sz,'looks':looks}))

