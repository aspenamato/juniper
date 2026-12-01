# P4 rewards tests: chests, gems, exotic relics, map, hunt, grand relic, hint-only
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]); U=sys.argv[3] if len(sys.argv)>3 else 'http://localhost:8771/learn/'
fails=[]; errs=[]
def ok(c,m): print(('PASS ' if c else 'FAIL ')+m, flush=True); (None if c else fails.append(m))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_context(viewport={'width':W,'height':H},has_touch=True).new_page(); pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(800); pg.click('#playBtn'); pg.wait_for_timeout(800); J=pg.evaluate
    J("JLP.ST.voice=false; window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s)); JLP.goHome()"); pg.wait_for_timeout(700)
    said=lambda: [x for x in J("window.__said.splice(0)") if x]
    ok(J("Object.keys(JLP.RELICS||{}).length")>=0, 'boot')
    ok(J("!!document.querySelector('#hMap')"), 'home has treasure map button')
    ok(J("getComputedStyle(document.querySelector('#hChest')).display")=='none', 'no chest yet')
    # earn a chest by 12 first-try answers
    J("JLP.startActivity('m_count','free',{})"); pg.wait_for_timeout(200); J("JLP.go()"); pg.wait_for_timeout(600)
    for i in range(12):
        J("JLP.rightNow()"); pg.wait_for_timeout(1700)
        if not J("!!document.querySelector('#play.on, #play:not([hidden])')"): pass
    c=J("JLP.ST.rw.chests+JLP.ST.rw.opened"); ok(c>=1, f'12 first-try answers earned a chest ({c}, cnt {J("JLP.ST.rw.cnt")})')
    pg.wait_for_timeout(3000); J("JLP.goHome()"); pg.wait_for_timeout(1500); J("document.querySelectorAll('.reveal,.fx,.stkrev').forEach(e=>e.remove()); document.querySelector('#cele').classList.remove('on')")
    J("JLP.ST.rw.chests=Math.max(1,JLP.ST.rw.chests); JLP.goHome()"); pg.wait_for_timeout(500)
    ok(J("getComputedStyle(document.querySelector('#hChest')).display")!='none', 'chest shows on home')
    pg.screenshot(path=f'v16/shots/T_rw_home_{W}.png')
    # box overlap: chest/map buttons must not cover tiles
    ov=J("(()=>{const bs=['#hChest','#hMap'].map(s=>document.querySelector(s).getBoundingClientRect());return [...document.querySelectorAll('#home .tile')].filter(t=>{const r=t.getBoundingClientRect();return bs.some(a=>!(r.right<=a.left+4||r.left>=a.right-4||r.bottom<=a.top+4||r.top>=a.bottom-4))}).map(t=>t.id||t.className)})()")
    ok(not ov, f'chest/map buttons do not cover tiles {ov}')
    g0=J("JLP.ST.rw.gems"); s0=J("JLP.ST.stars"); said()
    pg.wait_for_timeout(2500); J("document.querySelectorAll('.stkrev,.reveal').forEach(e=>e.remove())"); J("document.querySelectorAll('#pgCele.on').forEach(e=>e.classList.remove('on'))"); pg.click('#hChest',force=True); pg.wait_for_timeout(2300); s=said()
    ok(J("JLP.ST.rw.gems")>g0 and J("JLP.ST.stars")>s0, 'chest gives gems and bonus stars')
    ok(J("!!document.querySelector('.rwcele.open')"), 'theatrical chest opening'); ok(any('treasure chest' in x[0] for x in s), 'chest opening voiced')
    pg.screenshot(path=f'v16/shots/T_rw_chest_{W}.png'); pg.click('.rwcele .rvgo'); pg.wait_for_timeout(400)
    # third chest gives an exotic relic + map piece
    J("JLP.ST.rw.chests=2; JLP.goHome()"); pg.wait_for_timeout(300); pg.wait_for_timeout(2500); J("document.querySelectorAll('.stkrev,.reveal').forEach(e=>e.remove())"); J("document.querySelectorAll('#pgCele.on').forEach(e=>e.classList.remove('on'))"); pg.click('#hChest',force=True); pg.wait_for_timeout(1800); pg.click('.rwcele .rvgo'); pg.wait_for_timeout(500)
    pg.wait_for_timeout(2000); ok(J("!!document.querySelector('.rwcele .rwexo')"), '3rd chest reveals a treasure relic + map piece'); pg.screenshot(path=f'v16/shots/T_rw_exo_{W}.png')
    ok(J("JLPRW.exoCount()")==1, 'one exotic relic owned'); pg.click('.rwcele .rvgo'); pg.wait_for_timeout(400)
    # map
    J("JLPRW.openTMap()"); pg.wait_for_timeout(900)
    ok(J("document.querySelectorAll('#tmMap .mpc').length")==8 and J("document.querySelectorAll('#tmMap .mpc.got').length")==1, 'map shows 8 pieces, 1 found')
    pg.screenshot(path=f'v16/shots/T_rw_map1_{W}.png')
    J("JLP.ST.rw.gems=40; JLPRW.renderTMap()"); pg.click('.tmbuy'); pg.wait_for_timeout(500); ok(J("JLPRW.exoCount()")==2 and J("JLP.ST.rw.gems")==10, 'trade 30 gems for next relic')
    J("JLPRW.EXO.forEach(e=>JLP.ST.relics[e.id]=JLP.ST.relics[e.id]||1); JLPRW.renderTMap()"); pg.wait_for_timeout(1200)
    ok(J("!!document.querySelector('#tmMap.whole .tmtrail')") and J("document.querySelectorAll('#tmMap .tmdig').length")==5, 'whole map animates trail with 5 dig spots')
    vis=J("(()=>{const m=document.querySelector('#tmMap').getBoundingClientRect();return [...document.querySelectorAll('.tmdig,.tmx')].every(e=>{const r=e.getBoundingClientRect();return r.left>=m.left-2&&r.right<=m.right+2&&r.top>=m.top-2&&r.bottom<=m.bottom+2&&r.top>=0&&r.bottom<=innerHeight})})()")
    ok(vis, 'dig spots on the map and on screen'); pg.screenshot(path=f'v16/shots/T_rw_map8_{W}.png')
    pg.click('.tmx',force=True); pg.wait_for_timeout(300); ok(not J("JLP.ST.rw.grand"), 'X locked until all spots dug')
    for i in range(5):
        pg.locator('.tmdig').nth(i).click(force=True); pg.wait_for_timeout(300)
        opts=pg.locator('.huntq .tropt'); n=opts.count()
        ok(n==3 and J("(()=>{const r=[...document.querySelectorAll('.huntq .tropt')].map(e=>e.getBoundingClientRect());return r.every(x=>x.left>=0&&x.right<=innerWidth&&x.bottom<=innerHeight)})()"), f'hunt q{i}: 3 choices on screen')
        if i==0: pg.screenshot(path=f'v16/shots/T_rw_hunt_{W}.png')
        txt=J("document.querySelector('.hqt').textContent")
        if '?' in txt: a=[int(x) for x in txt.replace('?','').split(',') if x.strip()]; ans=a[-1]+(a[1]-a[0])
        elif '+' in txt: x,y=txt.split('+'); ans=int(x)+int(y)
        else: x,y=txt.split('−'); ans=int(x)-int(y)
        vals=[int(opts.nth(k).inner_text()) for k in range(n)]
        if i==0:
            wr=[k for k in range(n) if vals[k]!=ans][0]; said(); opts.nth(wr).click(); pg.wait_for_timeout(200); s=said(); ok(any(x[0].startswith('Patience, Aspen') for x in s), 'wrong dig -> Patience, Aspen')
        opts.nth(vals.index(ans)).click(); pg.wait_for_timeout(900)
    ok(len(J("JLP.ST.rw.hunt"))==5, 'all 5 spots dug')
    pg.click('.tmx',force=True); pg.wait_for_timeout(2400); ok(J("JLP.ST.rw.grand")==1 and J("JLP.ST.relics.rheart")==4, 'grand relic awarded')
    pg.screenshot(path=f'v16/shots/T_rw_grand_{W}.png'); pg.click('.rwcele .rvgo'); pg.wait_for_timeout(400)
    # vault row
    J("JLP.openVault()"); pg.wait_for_timeout(900); ok(J("document.querySelectorAll('.vrow.exo .vcard').length")==9, 'vault shows 9 treasure relics'); pg.screenshot(path=f'v16/shots/T_rw_vault_{W}.png')
    # hint-only with each exotic relic
    for rid in ['tkey','spyglass','coins','hourglass','feather','conch','locket','astro','rheart']:
        k=J(f"JLP.relicFit('{rid}').kind"); ok(bool(k), f'{rid}: hint kind {k}')
    ok(not errs, f'no page errors {errs[:3]}')
    print('FAILS',len(fails)); b.close()
