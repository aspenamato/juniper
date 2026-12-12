p='/workspace/juniper-learn/src/sb26.css'; s=open(p).read()
if 'sbhop' not in s:
    s+='''
/* QC fixes (t136u pass 2) */
.t-xmas b{color:#8a1c2c!important;text-shadow:0 1px 0 rgba(255,255,255,.7)!important}
.t-xmas small{color:#6b2a2a!important;text-shadow:none!important}
.sbtrial .sbtr-vis{display:inline-block;background:rgba(28,18,58,.82);color:#fff;padding:4px 18px;border-radius:18px;text-shadow:none;box-shadow:0 2px 8px rgba(0,0,0,.3)}
.sbclstage,.sbclstage svg,#aspStage svg{opacity:1!important}
.sbclstage.hop{animation:sbhop .45s ease!important}
@keyframes sbhop{0%{transform:scale(1)}45%{transform:scale(1.04) translateY(-6px)}100%{transform:scale(1)}}
'''
    open(p,'w').write(s)
p='/workspace/juniper-learn/src/rd25c.js'; s=open(p).read()
rep=[("valOpts([ans, d*10, n*5]), ans,","valOpts([ans, ans+5, ans>15?ans-10:ans+10]), ans,"),
 ("return choice('A tiny singer is sitting on the path in El Yunque. What is a kind first step?', 'step around him',","return choice('A tiny singer is sitting on the path in El Yunque. What is a kind first step?', RD25.img('coqui','idle'),"),
 ("return choice('A little garage friend looks shy. What is a kind first step?', 'ask if he is okay',","return choice('A little garage friend looks shy. What is a kind first step?', RD25.img('sam','idle'),"),
 ("return choice('Before Aspen steps on the ice, what must be on, with the strap under her chin?', 'her helmet',","return choice('Before Aspen steps on the ice, what must be on, with the strap under her chin?', RD25.img('isa','wave'),"),
 ("return choice('The pattern on the ice is glide, stop, glide, stop. What comes next?', 'glide',","return choice('The pattern on the ice is glide, stop, glide, stop. What comes next?', RD25.img('isa','idle'),"),
 ("return choice('After the storm we roller-blade on the seaside path. What must stay on the whole time?', 'her helmet',","return choice('After the storm we roller-blade on the seaside path. What must stay on the whole time?', RD25.img('sam','wave'),"),
 ("return choice('The path is still a little wet. If the next square is a puddle, what should we do?', 'go around it',","return choice('The path is still a little wet. If the next square is a puddle, what should we do?', RD25.img('sam','idle'),")]
n=0
for a,b in rep:
    if a in s: s=s.replace(a,b); n+=1
open(p,'w').write(s); print('rd25c fixes',n)
