# St. Barths Christmas (sb26) focused test: python3 v26/tsb.py W H [URL]
import json, sys, os
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (1180,820)
URL=sys.argv[3] if len(sys.argv)>3 else 'http://127.0.0.1:8821/learn/?nosw=1'
SH=f'/workspace/wt21/v26/qc/shots/{W}'; os.makedirs(SH,exist_ok=True)
F=[]; errs=[]
def ok(c,m):
    if not c: F.append(m); print('FAIL',m,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); ctx=b.new_context(viewport={'width':W,'height':H},has_touch=True); pg=ctx.new_page()
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    J=lambda s: pg.evaluate(s)
    pg.goto(URL); pg.wait_for_timeout(600)
    # 1) persistence: a pre-existing save must survive untouched + get backed up once
    OLD={'stars':123,'plays':{'add10':3},'stickers':['rd_umbrella'],'rd25':{'met':1,'umbrella':1},'asp':{'on':{'head':'a_tiara'}},'voice':False,'boss':{'park:3':1}}
    J("localStorage.clear()"); J(f"localStorage.setItem('juniperLearn', JSON.stringify({json.dumps(OLD)}))"); pg.reload(); pg.wait_for_timeout(1500)
    bk=J("localStorage.getItem('juniperLearn.pre_sb26')"); ok(bk and json.loads(bk).get('stars')==123,'backup key pre_sb26 holds the old save')
    try: J("document.getElementById('playBtn')&&document.getElementById('playBtn').click()")
    except Exception: pass
    pg.wait_for_timeout(500); J("JLP.ST.voice=false")
    ok(J("!!document.getElementById('tXmas')"),'home tile #tXmas')
    pg.screenshot(path=f'{SH}/01_home.png')
    # 2) bank + generated item invariants
    bad=J("""(()=>{const out=[];const C=JLP.C;const sh=JLP.qc23&&JLP.qc23.safeHint;
      C.A.filter(a=>/^sb_/.test(a.id)).forEach(a=>{for(let s=1;s<=60;s++){C.setSeed(s*131+a.id.length);(C.makeItems(a)||[]).forEach(it=>{
        const vs=it.opts.map(o=>String(o.v)); if(new Set(vs).size!==vs.length) out.push(a.id+' dup opts '+vs.join('|'));
        if(!vs.includes(String(it.ans))) out.push(a.id+' ans missing '+it.ans);
        if(vs.length<2) out.push(a.id+' <2 opts');
        if(sh && sh(it,it.hint)!==it.hint) out.push(a.id+' hint leaks answer: '+it.hint);
        if(!/^Patience, Aspen[.]/.test(it.hint)) out.push(a.id+' hint w/o Patience');})}});
      const T=SB26W.TRIAL; T.forEach(ph=>ph.qs.forEach(q=>{if(!q.opts.includes(q.ans)) out.push('trial ans '+q.say); if(new Set(q.opts).size!==q.opts.length) out.push('trial dup');
        const it={ans:q.ans,opts:q.opts.map(v=>({v})),prompt:q.vis}; if(sh && sh(it,q.hint)!==q.hint) out.push('trial hint leaks '+q.hint);}));
      return [...new Set(out)];})()""")
    ok(not bad, 'item invariants: '+json.dumps(bad[:12]))
    # 3) story -> hub
    J("SB26W.story()"); pg.wait_for_timeout(500); pg.screenshot(path=f'{SH}/02_story.png')
    for k in range(14):
        if not J("document.getElementById('story').classList.contains('on')"): break
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(120)
    pg.wait_for_timeout(400)
    ok(J("document.getElementById('sbhub').classList.contains('on')"),'story ends in hub'); ok(J("JLP.ST.sb26.met===1"),'met flag')
    pg.screenshot(path=f'{SH}/03_hub.png')
    ok(J("document.querySelectorAll('#sbBtns .rd-b').length")>=16,'hub buttons')
    ok(J("document.querySelector('#sbBtns [data-k=trial]').classList.contains('locked')"),'trial locked at start')
    # 4) play every sb activity with right answers (one wrong first): the shared answer path
    ids=J("JLP.C.A.filter(a=>/^sb_/.test(a.id)).map(a=>a.id)")
    for aid in ids:
        J(f"JLP.startActivity('{aid}','free')"); pg.wait_for_timeout(150)
        J("document.getElementById('introGo')&&document.getElementById('introGo').click()"); pg.wait_for_timeout(250)
        n=J("JLP.RUN.items.length"); first=True
        for i in range(n):
            it=J("JLP.cur()"); vs=[str(o['v']) for o in it['opts']]; k=vs.index(str(it['ans']))
            if first:
                J(f"document.querySelector('#stage .opt[data-k=\"{(k+1)%len(vs)}\"]').click()"); pg.wait_for_timeout(700)
                ok(J("document.getElementById('hintBox').classList.contains('on')"), f'{aid} wrong tap shows hint'); first=False
                if aid in ('sb_if','sb_code','sb_detect'): pg.screenshot(path=f'{SH}/act_{aid}_hint.png')
            J(f"document.querySelector('#stage .opt[data-k=\"{k}\"]').click()")
            for _ in range(60):
                pg.wait_for_timeout(100)
                st=J("({i:JLP.RUN?JLP.RUN.i:-1,c:document.getElementById('cele').classList.contains('on')})")
                if st['c'] or st['i']!=i: break
        pg.wait_for_timeout(600)
        J("document.querySelectorAll('#cele.on .go, #cele.on button').forEach((x,i)=>{if(i==0)x.click()})"); pg.wait_for_timeout(300)
        ok(J(f"!!JLP.ST.sb26.plays['{aid}']"), f'{aid} recorded as played')
        J("JLP.goHome&&JLP.goHome()")
    J("SB26W.openHub()"); pg.wait_for_timeout(500); pg.screenshot(path=f'{SH}/04_hub_after.png')
    s=J("JSON.stringify(JLP.ST.sb26)"); S=json.loads(s)
    ok(S['wreath']==1 and S['fast']==1 and S['captain']==1,'stickers flags '+s[:200])
    for k in ['velvet','sundress','captain']: ok(S['looks'].get(k)==1,'look '+k)
    for k in ['sb_pearls','sb_locket','sb_cane','sb_seaglass']: ok(S['jw'].get(k)==1,'jewel '+k)
    ok(not J("document.querySelector('#sbBtns [data-k=trial]').classList.contains('locked')"),'trial unlocked after wreath')
    # 5) poem
    J("SB26W.openPoem()"); pg.wait_for_timeout(400); pg.screenshot(path=f'{SH}/05_poem.png')
    for k in range(14):
        if not J("document.getElementById('story').classList.contains('on')"): break
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(120)
    pg.wait_for_timeout(1200); ok(J("JLP.ST.sb26.poem===1 && JLP.ST.sb26.jw.sb_startiara===1 && JLP.ST.sb26.relics.feather===1"),'poem rewards')
    J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    # 6) trial
    J("SB26W.openTrial()"); pg.wait_for_timeout(300)
    for k in range(8):
        if not J("document.getElementById('story').classList.contains('on')"): break
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(120)
    pg.wait_for_timeout(900); ok(J("document.getElementById('sbtrial').classList.contains('on')"),'trial screen on')
    nq=0
    for k in range(10):
        for _ in range(40):
            if J("document.querySelectorAll('#sbTrOpts .rdb-opt').length"): break
            pg.wait_for_timeout(100)
        if nq==0:
            pg.screenshot(path=f'{SH}/06_trial.png')
            J("document.querySelector('#sbTrOpts .rdb-opt[data-ok=\"0\"]').click()"); pg.wait_for_timeout(200)
            ok(J("JLP.ST.sb26.trophy!==1"),'wrong does not win')
        J("document.querySelector('#sbTrOpts .rdb-opt[data-ok=\"1\"]').click()"); nq+=1; pg.wait_for_timeout(700)
        if J("document.getElementById('story').classList.contains('on')"): break
    ok(nq==10,'10 trial questions answered: %d'%nq)
    pg.wait_for_timeout(300); pg.screenshot(path=f'{SH}/07_trial_end.png')
    for k in range(8):
        if not J("document.getElementById('story').classList.contains('on')"): break
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(150)
    pg.wait_for_timeout(800); J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    S=json.loads(J("JSON.stringify(JLP.ST.sb26)"))
    ok(S['trophy']==1 and S['looks'].get('gala')==1 and S['relics'].get('twinpearl')==1,'trial rewards')
    ok(J("['sb_wreath','sb_fast','sb_captain','sb_ifstar','sb_trophy'].every(id=>JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got[id])"),'5 stickers in save')
    # 7) closet: every look x every jewel renders
    J("SB26W.openCloset()"); pg.wait_for_timeout(500); pg.screenshot(path=f'{SH}/08_closet.png')
    for lk in ['', 'velvet','sundress','captain','gala']:
        b_=J(f"document.querySelector('#sbClList [data-look=\"{lk}\"]').click()"); pg.wait_for_timeout(150)
        svg=J("document.getElementById('sbClStage').innerHTML")
        ok(('aspen_sb_'+lk) in svg if lk else 'aspen_idle.webp' in svg, 'look renders '+(lk or 'pink'))
        for jw in ['sb_pearls','sb_cane','sb_startiara','sb_locket','sb_seaglass']:
            J("JLP.ST.asp.on="+json.dumps({'look':lk} if lk else {}))
            J(f"document.querySelector('#sbClList [data-jw=\"{jw}\"]').click()"); pg.wait_for_timeout(80)
            svg=J("document.getElementById('sbClStage').innerHTML")
            ok(f'wear/{jw}.webp' in svg, f'{jw} visible with {lk or "pink"}')
        pg.screenshot(path=f'{SH}/09_closet_{lk or "pink"}.png')
    # dress up aspen integration
    J("JLP.ST.asp.on={head:'sb_startiara',neck:'sb_pearls',hand:'sb_cane',look:'gala'}")
    ok(J("JLP.ST.boss['park:3']===1 && JLP.ST.stars>=123 && JLP.ST.rd25.umbrella===1"),'old progress intact')
    J("SB26W.openCase()"); pg.wait_for_timeout(500); pg.screenshot(path=f'{SH}/10_case.png')
    ok(J("document.querySelectorAll('#sbcase .rdc-slot.got').length")==14,'14 treasures earned')
    # passport
    n=J("JLP.ppBuild?JLP.ppBuild().length:(typeof ppBuild!=='undefined'?ppBuild().length:-1)")
    print('passport pages',n)
    J("SB26W.openHub({quiet:true})"); pg.wait_for_timeout(300); pg.screenshot(path=f'{SH}/11_hub_won.png')
    J("JLP.goHome&&JLP.goHome()"); pg.wait_for_timeout(300); pg.screenshot(path=f'{SH}/12_home_won.png')
    # reload: progress persists
    pg.reload(); pg.wait_for_timeout(1500); S2=json.loads(J("localStorage.getItem('juniperLearn')"))
    ok(S2.get('sb26',{}).get('trophy')==1 and S2.get('stars',0)>=123 and S2.get('boss',{}).get('park:3')==1,'save persists after reload')
    ok(not J("typeof speechSynthesis!=='undefined' && speechSynthesis.speaking"),'no speechSynthesis')
    ok(not [e for e in errs if 'favicon' not in e], 'page errors: '+json.dumps(errs[:5]))
    print('FAILS',len(F)); b.close()
