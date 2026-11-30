# t114u: GiGi's finance bro - only in GiGi math (trip + skate), beside the question (not over answers), auto-dismisses; voice recorded
import json, sys, tempfile
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8772/learn/'
W, H = (int(sys.argv[2]), int(sys.argv[3])) if len(sys.argv) > 3 else (1180, 820)
T = open('/workspace/juniper-learn/v21/tfit.py').read(); ns = {}; exec(T[T.index('UNLOCK='):T.index('SCREENS=[')], ns)
res = []
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
    pg = ctx.pages[0]; pg.add_init_script("window.__said=[];window.__vsink=s=>window.__said.push(JSON.parse(s))")
    pg.goto(U); pg.wait_for_timeout(1500)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1000); pg.evaluate(ns['UNLOCK']); pg.evaluate("JLP.ST.voice=true")
    for wk, aid in [('trip', 't_bags'), ('trip', 't_cab'), ('trip', 't_golf'), ('skate', 'sk_sprint1'), ('trip', 't_es'), ('park', 'm_add20')]:
        pg.evaluate("JLP.VO.stats.tts=0; JLP.VO.stats.missing.length=0; window.__said.length=0")
        pg.evaluate(f"()=>{{ JLP.goHome(); JLP.openMap('{wk}'); JLP.startActivity('{aid}','path',{{world:'{wk}'}}); }}"); pg.wait_for_timeout(1200)
        pg.evaluate(ns['DISMISS']); pg.wait_for_timeout(300)
        pg.evaluate("()=>{ const b=document.querySelector('#introGo'); if(b) b.click(); }"); pg.wait_for_timeout(2500)
        r = {'act': wk + ':' + aid}
        for k in range(6):
            r['gigi_btn'] = pg.evaluate("!!document.querySelector('#play .thbtn.gigi')"); r['teri_btn'] = pg.evaluate("!!document.querySelector('#play .thbtn.teri')")
            if r['gigi_btn']: break
            pg.evaluate("JLP.rightNow&&JLP.rightNow()"); pg.wait_for_timeout(2200)
        if r['gigi_btn']:
            pg.evaluate("document.querySelector('#play .thbtn.gigi').click()")
            t0 = None
            for i in range(40):
                pg.wait_for_timeout(250)
                if pg.evaluate("!!document.querySelector('#guideFox.brohere')"): t0 = i; break
            r['bro_shown'] = t0 is not None
            if t0 is not None:
                pg.wait_for_timeout(600)
                r['overlap'] = pg.evaluate("(()=>{ const g=document.getElementById('guideFox').getBoundingClientRect(); return [...document.querySelectorAll('#play .opt')].some(o=>{const q=o.getBoundingClientRect(); return q.width>0 && !(q.right<g.left||q.left>g.right||q.bottom<g.top||q.top>g.bottom);}); })()")
                pg.screenshot(path=f'/workspace/juniper-learn/v23/qc/shots/bro_{W}x{H}_{aid}.png')
                gone = None
                for i in range(48):
                    pg.wait_for_timeout(250)
                    if not pg.evaluate("!!document.querySelector('#guideFox.brohere')"): gone = round((i + 1) * 0.25 + 0.6, 1); break
                r['auto_dismiss_s'] = gone
        r['tts'] = pg.evaluate("JLP.VO.stats.tts"); r['missing'] = pg.evaluate("JLP.VO.stats.missing.slice(0,5)")
        r['said'] = [x[:2] for x in pg.evaluate("window.__said") if x[1] in ('gigi', 'bro')][:4]
        res.append(r); print(json.dumps(r, ensure_ascii=False), flush=True)
    ctx.close()
json.dump(res, open(f'/workspace/juniper-learn/v23/qc/bro_{W}x{H}.json', 'w'), ensure_ascii=False, indent=1)
