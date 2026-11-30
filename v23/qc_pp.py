# t114u passport pages only (cover opened): python3 v23/qc_pp.py W H fresh|prog
import sys, json, tempfile
exec(open('/workspace/juniper-learn/v23/qc_crawl.py').read().split('issues = []; pageerr')[0].replace("OUT = f'/workspace/juniper-learn/v23/qc/shots/{W}x{H}_{MODE}/'", "OUT = f'/workspace/juniper-learn/v23/qc/shots/pp_{W}x{H}_{MODE}/'"))
from playwright.sync_api import sync_playwright
iss = []; perr = []
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx.add_init_script(INIT); pg = ctx.pages[0]; pg.on('pageerror', lambda e: perr.append(str(e)[:200])); J = pg.evaluate
    pg.goto(U); pg.wait_for_timeout(1500)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1000); J("JLP.ST.voice=true")
    if MODE == 'prog': J(UNLOCK); J("JLP.ST.voice=true")
    J("PP21.open({})"); pg.wait_for_timeout(900); J(DISMISS); pg.screenshot(path=OUT + 'p_cover.png')
    J("()=>{ const c=document.getElementById('ppCover'); if(c) c.click(); }"); pg.wait_for_timeout(2000); J(DISMISS)
    n = J("PP21.pages().length")
    for i in range(n):
        J(f"PP21.goto({i})"); pg.wait_for_timeout(700); J(DISMISS); pg.wait_for_timeout(200)
        r = J(PROBE, f'p{i:02d}'); f = J(CHK); r['issues'] += [['text fit', x] for x in f[:6]]; iss.append(r)
        pg.screenshot(path=OUT + f'p{i:02d}.png'); print(('ISSUE ' if r['issues'] else 'ok    ') + f'p{i:02d}', json.dumps(r['issues'][:3], ensure_ascii=False)[:250], flush=True)
    tts = J("window.__tts"); ctx.close()
json.dump({'issues': iss, 'pageerrors': perr, 'tts': tts}, open(OUT + '_report.json', 'w'), ensure_ascii=False, indent=1)
print('PP', W, H, MODE, 'pages', len(iss), 'issues', sum(len(r['issues']) for r in iss), 'perr', len(perr), 'tts', len(tts))
