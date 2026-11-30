# t114u: PWA install + refresh + offline + progress persistence (persistent profile, like an installed app)
import sys, json, tempfile
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8772/learn/'
R = {}
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', args=['--headless=new', '--autoplay-policy=no-user-gesture-required'], viewport={'width': 412, 'height': 915}, is_mobile=True, has_touch=True,
        user_agent='Mozilla/5.0 (Linux; Android 14; SM-S921U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36')
    pg = ctx.pages[0]; errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
    pg.goto(U); pg.wait_for_timeout(4000); cdp = ctx.new_cdp_session(pg)
    R['installability_errors'] = cdp.send('Page.getInstallabilityErrors').get('installabilityErrors')
    R['sw'] = pg.evaluate("navigator.serviceWorker.getRegistrations().then(r=>r.map(x=>[x.scope, !!x.active]))")
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1200)
    # earn real progress through the app's own save path: play a short activity to the end
    pg.evaluate("()=>{ JLP.startActivity('m_count'); }"); pg.wait_for_timeout(800)
    pg.evaluate("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(1200)
    for i in range(14):
        pg.evaluate("JLP.rightNow&&JLP.rightNow()"); pg.wait_for_timeout(1500)
        if not pg.evaluate("document.getElementById('play').classList.contains('on')"): break
    pg.wait_for_timeout(1500)
    snap = "JSON.stringify({stars:JLP.ST.stars, plays:JLP.ST.plays&&JLP.ST.plays.m_count||0})"
    R['after_play'] = pg.evaluate(snap); R['ls_bytes'] = pg.evaluate("(localStorage.getItem('juniperLearn')||'').length")
    pg.reload(); pg.wait_for_timeout(3000); R['after_reload'] = pg.evaluate(snap)
    # offline: kill network, reload
    ctx.set_offline(True); pg.reload(); pg.wait_for_timeout(4000)
    R['offline_boot'] = pg.evaluate("!!window.JLP && !!document.querySelector('.screen.on')")
    R['offline_state'] = pg.evaluate(snap) if R['offline_boot'] else None
    try:
        if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True, timeout=3000)
        pg.wait_for_timeout(1000); R['offline_home'] = pg.evaluate("(document.querySelector('.screen.on')||{}).id")
    except Exception as e: R['offline_home'] = 'err ' + str(e)[:80]
    pg.screenshot(path='/workspace/juniper-learn/v23/qc/shots/offline_home.png')
    ctx.set_offline(False); pg.reload(); pg.wait_for_timeout(3000); R['back_online'] = pg.evaluate(snap)
    R['pageerrors'] = errs; ctx.close()
print(json.dumps(R, indent=1))
