import json, sys, tempfile
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8772/learn/'
T = open('/workspace/juniper-learn/v21/tfit.py').read(); ns = {}; exec(T[T.index('UNLOCK='):T.index('SCREENS=[')], ns)
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': 1180, 'height': 820}, args=['--autoplay-policy=no-user-gesture-required'])
    pg = ctx.pages[0]; pg.add_init_script("window.__said=[];window.__vsink=s=>window.__said.push(JSON.parse(s))")
    pg.goto(U); pg.wait_for_timeout(1500)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1000); pg.evaluate(ns['UNLOCK']); pg.evaluate("JLP.ST.voice=true")
    out = {}
    for wk, aid in [('trip', 't_bags'), ('trip', 't_clock'), ('nyc', None), ('vail', None), ('sc', None), ('pr', None), ('skate', None)]:
        if aid is None: aid = pg.evaluate(f"JLP.WORLDS ? JLP.WORLDS['{wk}'].secs[0].nodes[0] : null") if pg.evaluate("!!JLP.WORLDS") else None
        if not aid: aid = pg.evaluate(f"(()=>{{ try{{ return (window.WORLDS||{{}})['{wk}'].secs[0].nodes[0]; }}catch(e){{ return null; }} }})()")
        if not aid: out[wk] = 'no node'; continue
        pg.evaluate("JLP.VO.stats.tts=0; JLP.VO.stats.missing.length=0; window.__said.length=0")
        pg.evaluate(f"()=>{{ JLP.goHome(); JLP.openMap('{wk}'); JLP.startActivity('{aid}','path',{{world:'{wk}'}}); }}"); pg.wait_for_timeout(4500)
        pg.evaluate(ns['DISMISS']); pg.wait_for_timeout(300)
        for sel in ['#introGo', '#intro .bigbtn', '#intro button']:
            b = pg.query_selector(sel)
            if b and b.is_visible(): b.click(force=True); break
        pg.wait_for_timeout(5000); pg.evaluate("JLP.rightNow&&JLP.rightNow()"); pg.wait_for_timeout(5000)
        out[wk + ':' + aid] = {'guide': pg.evaluate("(document.querySelector('#guideFox .chr')||{}).getAttribute ? document.querySelector('#guideFox .chr').getAttribute('class') : ''"),
                              'tts': pg.evaluate("JLP.VO.stats.tts"), 'missing': pg.evaluate("JLP.VO.stats.missing.slice(0,6)"), 'said': pg.evaluate("window.__said.slice(0,6)")}
    print(json.dumps(out, ensure_ascii=False, indent=1)); ctx.close()
