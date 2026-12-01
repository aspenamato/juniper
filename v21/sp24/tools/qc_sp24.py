# Socks v1 QC: home peek, every story frame, sticker reveal, drill helper peek. python3 qc_sp24.py W H -> v21/sp24/qc/<W>_*.png
import sys, json
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); O = '/workspace/wt21/v21/sp24/qc/'; errs = []; bad = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_context(viewport={'width': W, 'height': H}, has_touch=True).new_page(); pg.on('pageerror', lambda e: errs.append(str(e))); J = pg.evaluate
    pg.goto('http://127.0.0.1:8821/learn/?nosw=1'); J("localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify({v:3,stars:50,boss:{},relics:{},outfit:{},met:{park:1}}))"); pg.reload(); pg.wait_for_timeout(1200)
    pg.click('#playBtn'); pg.wait_for_timeout(900)
    J("JLP.goHome()"); pg.wait_for_timeout(1800); J("document.querySelectorAll('#infoov.on,#pgCele.on').forEach(e=>e.classList.remove('on'))")
    pg.screenshot(path=O + f'{W}_00_home.png')
    r = J("(()=>{const b=document.getElementById('spHomeB'); if(!b) return null; const r=b.getBoundingClientRect(); const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return [r.x,r.y,r.width,r.height, !!(hit&&b.contains(hit))]})()")
    print('home peek', r)
    if not r or not r[4]: bad.append(('home peek not tappable', r))
    pg.click('#spHomeB', force=True); pg.wait_for_timeout(300)
    n = J("document.querySelectorAll('#story .st-dots i').length"); print('frames', n)
    for k in range(n):
        pg.wait_for_timeout(1100)
        if not J("document.getElementById('story').classList.contains('on')"): bad.append((k, 'story closed')); break
        pg.screenshot(path=O + f'{W}_s_{k:02d}.png')
        info = J("(()=>{const vis=e=>e&&getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0; const a=document.querySelector('#story .st-b:not(.dim), #story .st-a:not(.dim)'); return [vis(document.getElementById('stBub')), a? a.querySelector('svg')?.getAttribute('class'):null]})()")
        if info[0]: bad.append((k, 'text bubble visible'))
        print(k, info[1], flush=True)
        J("document.getElementById('stNext').click()")
    pg.wait_for_timeout(1500); pg.screenshot(path=O + f'{W}_s_reveal.png')
    st = J("[JLP.ST.sp24, !!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.c_sam)]"); print('state', st)
    if not st[1]: bad.append('sticker not awarded')
    for i in range(6):
        J("document.querySelectorAll('#stkReveal.on, .stkrev.on, .stk-reveal.on').forEach(e=>e.click())"); pg.mouse.click(W/2, H*0.85); pg.wait_for_timeout(500)
    J("JLP.goHome()"); pg.wait_for_timeout(1500); pg.screenshot(path=O + f'{W}_01_home_met.png')
    J("JLP.startActivity('m_count','free')"); pg.wait_for_timeout(900); J("document.getElementById('introGo').click()"); pg.wait_for_timeout(1500)
    vis = J("(()=>{const b=document.getElementById('spHelp'); return b && getComputedStyle(b).display!=='none'})()")
    if not vis: bad.append('help btn hidden')
    pg.click('#spHelp', force=True); pg.wait_for_timeout(1400); pg.screenshot(path=O + f'{W}_02_helper.png')
    print('bad', bad); print('errs', errs)
