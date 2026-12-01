from PIL import Image, ImageDraw, ImageFont
Q='/workspace/juniper-learn/v24/qc/'; B=Q+'before/'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',30); f2=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24)
def L(p,h): im=Image.open(p).convert('RGB'); return im.resize((int(im.width*h/im.height),h))
def crop(p,box,h): im=Image.open(p).convert('RGB').crop(box); return im.resize((int(im.width*h/im.height),h))
rows=[('#4 Juniper wave + cheer: crooked left ear (viewer right) now clearly folded',crop(B+'ears_1180.png',(0,0,455,330),520),crop(Q+'ears_1180.png',(0,0,455,330),520)),
 ('#1 Juniper\'s Worlds: Travel Day + Puerto Rico removed (now Passport only)',L(B+'worlds_all_1180.png',560),L(Q+'worlds_all_1180.png',560)),
 ('#5 Phone home scrolled: treasure-map chip no longer covers tiles',L(B+'home_scrolled_390.png',760),L(Q+'home_scrolled_390.png',760)),
 ('#1 Santa Clara now unlocks after New York City (was Puerto Rico)',L(B+'worlds_sclocked_390.png',760),L(Q+'worlds_sclocked_390.png',760))]
extra=[('#1 Travel Day drill still replays from Passport',L(Q+'pp_trip_drill_1180.png',560)),('#1 Puerto Rico drill still replays from Passport',L(Q+'pp_pr_drill_1180.png',560)),
 ('#2 Voice ON: no words',L(Q+'gardencele_von_1180.png',480)),('#2 Voice OFF: words shown',L(Q+'gardencele_voff_1180.png',480)),
 ('#2 Story voice ON',L(Q+'story_von_1180.png',480)),('#2 Story voice OFF',L(Q+'story_voff_1180.png',480))]
W=2200; H=80+sum(max(a.height,b.height)+80 for _,a,b in rows)+3*(80+560); S=Image.new('RGB',(W,H),'white'); d=ImageDraw.Draw(S); y=20
d.text((20,y),'t116 fixes: BEFORE (live 47dd36a8, left)  vs  AFTER (right)',font=F,fill='black'); y+=60
for t,a,b in rows:
    d.text((20,y),t,font=F,fill='#5b2a86'); y+=45; S.paste(a,(20,y)); S.paste(b,(W//2+20,y)); d.text((20,y+5),'BEFORE',font=f2,fill='red'); d.text((W//2+20,y+5),'AFTER',font=f2,fill='green'); y+=max(a.height,b.height)+35
for i in range(0,6,2):
    for j in range(2):
        t,im=extra[i+j]; x=20+j*(W//2); d.text((x,y),t,font=f2,fill='#5b2a86'); S.paste(im,(x,y+35))
    y+=600
S=S.crop((0,0,W,y)); S.save(Q+'before_after_t116.jpg',quality=85); print(S.size)
