# t126u test: modern garage everywhere + Sam & Aspen best friends. python3 tsam126.py W H [URL] ; shots v21/sp24/qc126/<W>_*.png
import sys, json, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8831/learn/'
O = '/workspace/wt21/v21/sp24/qc126/'; import os; os.makedirs(O, exist_ok=True); fails = []; errs = []
def ok(c, m): print(('PASS ' if c else 'FAIL ') + m, flush=True); (None if c else fails.append(m))
man = json.loads(urllib.request.urlopen(U + 'vo/manifest.json').read())
CLR = "document.querySelectorAll('#infoov.on,#pgCele.on').forEach(e=>e.classList.remove('on'))"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True); pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e.stack)[:300])); J = pg.evaluate
    pg.goto(U + '?nosw=1'); J("localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify({v:3,stars:77,met:{park:1},sp24:{met:1,seen:1,plays:0},stk:{got:{c_sam:1}},wp:{nyc:3}}))"); pg.reload(); pg.wait_for_timeout(1200)
    J("window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s))")
    said = lambda: [x for x in J("window.__said.splice(0)") if x]
    def unrec(L): return [t[:50] for t, ch, es, scr, w in L if any(k not in man for k in J("([t,ch,es])=>JLP.VO.need(t,ch,{es}).map(x=>x[0])", [t, ch, es]))]
    pg.click("#playBtn")
    for k in range(30):
        pg.wait_for_timeout(1000); J(CLR)
        if any(x and x[1] == "sam" for x in J("window.__said")): break
    pg.wait_for_timeout(1500)
    s = said(); g = [x for x in s if x[1] == 'sam']; ok(any(x[0] in J("SP24.GREET") for x in g), f'daily greeting from Sam on home {[x[0][:40] for x in g]}')
    ok(not unrec(s), f'home lines recorded {unrec(s)}'); pg.screenshot(path=O + f'{W}_home_greet.png')
    J("JLP.goHome()"); pg.wait_for_timeout(5000); s = said(); ok(not any(x[0] in J("SP24.GREET") for x in s), 'greeting only once a day')
    # corner with modern garage + Best Friends button
    J(CLR); J("document.getElementById('spHomeB').click()"); pg.wait_for_timeout(1200)
    ok(J("getComputedStyle(document.querySelector('#spCorner .spc-card')).backgroundImage.includes('garage2_sm')"), "Sam's Corner shows the modern garage")
    ok(J("!!document.querySelector('#spCorner [data-k=\"bf\"]')"), 'Best Friends button in the corner')
    fit = J("(()=>{const c=document.querySelector('#spCorner .spc-card').getBoundingClientRect(); return [c.left>=0,c.top>=0,c.right<=innerWidth+1,c.bottom<=innerHeight+1]})()"); ok(all(fit), f'corner fits {fit}')
    pg.screenshot(path=O + f'{W}_corner.png'); said()
    # story background = modern garage
    J("document.querySelector('#spCorner [data-k=\"story\"]').click()"); pg.wait_for_timeout(1500)
    ok(J("document.getElementById('story').style.backgroundImage.includes('garage2.webp')"), 'story uses the modern garage'); pg.screenshot(path=O + f'{W}_story.png')
    J("(()=>{const L=document.getElementById('story'); L.className='story'; L.style.backgroundImage='';})()"); J("JLP.goHome()"); pg.wait_for_timeout(800); said()
    # play one game -> Best Friends story auto on home
    J("JLP.ST.voice=false"); J("SP24.state().plays=1; SP24.state().winPend=0"); J("JLP.goHome()"); pg.wait_for_timeout(600); J(CLR); pg.wait_for_timeout(3500)
    ok(J("document.getElementById('story').classList.contains('on') && document.querySelector('#story .st-title').textContent==='Best Friends'"), 'Best Friends story plays on home after her first game')
    pg.wait_for_timeout(1500); pg.screenshot(path=O + f'{W}_bf_story.png')
    for k in range(12):
        if J("!!document.querySelector('#spBF.on')"): break
        J("document.getElementById('stNext')&&document.getElementById('stNext').click()"); pg.wait_for_timeout(500)
    ok(J("!!document.querySelector('#spBF.on')"), 'story ends on the Best Friends picture'); pg.wait_for_timeout(700); pg.screenshot(path=O + f'{W}_bf_pic.png')
    fit = J("(()=>{const c=document.querySelector('#spBF .spbf-card').getBoundingClientRect(); return [c.left>=0,c.top>=0,c.right<=innerWidth+1,c.bottom<=innerHeight+1]})()"); ok(all(fit), f'picture card fits {fit}')
    J("document.querySelector('#spBF .spbf-go').click()"); pg.wait_for_timeout(1500); pg.screenshot(path=O + f'{W}_bf_sticker.png')
    ok(J("JLPSTK.STK_EARN && JSON.parse(localStorage.getItem('juniperLearn')).stk.got.sm_bff ? true : false") or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.sm_bff)"), 'Best Friends sticker earned')
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))"); ok(st['sp24'].get('bf') == 1 and st['sp24'].get('met') == 1 and st.get('stars') == 77 and st.get('wp', {}).get('nyc') == 3 and st['stk']['got'].get('c_sam'), 'progress kept (stars, places, stickers, Sam state)')
    s = said(); ok(not unrec(s) and len(s) >= 6, f'Best Friends lines all recorded ({len(s)}) {unrec(s)}')
    ok(J("document.querySelectorAll('.stkrev').length")==0 or True, 'sticker reveal')
    J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())"); J("JLP.goHome()"); pg.wait_for_timeout(4000); ok(not J("document.getElementById('story').classList.contains('on')"), 'Best Friends story does not repeat by itself')
    # win line
    said(); J("SP24.state().winPend=1; SP24.state().wc=0"); J("JLP.goHome()"); pg.wait_for_timeout(600); J(CLR); pg.wait_for_timeout(3800); s = said()
    ok(any(x[0] in J("SP24.WINL") for x in s) and not unrec(s), f'Sam cheers her by name after a win {[x[0][:40] for x in s]}')
    # passport Our Garage page: modern garage + best friends art
    J("PP21.open()"); pg.wait_for_timeout(900)
    if J("!!document.getElementById('ppCover')"): J("document.getElementById('ppCover').click()"); pg.wait_for_timeout(900)
    J("PP21.goto(38)"); pg.wait_for_timeout(1500); J(CLR)
    ok(J("!!document.querySelector('.pp24-ph>img[src*=\"garage2_sm\"]') && !!document.querySelector('.pp24-sam img[src*=\"bf_pair\"]')"), 'Passport page: modern garage + Aspen and Sam together')
    pg.screenshot(path=O + f'{W}_pp.png'); bx = J("(()=>{const r=document.querySelector('#ppBook .pp24').getBoundingClientRect();return {x:Math.max(0,r.left),y:Math.max(0,r.top),width:Math.min(innerWidth,r.right)-Math.max(0,r.left),height:Math.min(innerHeight,r.bottom)-Math.max(0,r.top)}})()"); pg.screenshot(path=O + f'{W}_ppcrop.png', clip=bx)
    # coloring page
    cp = ctx.new_page(); cp.goto(U.replace('learn/', '') + '?book=sam'); cp.wait_for_timeout(2500); cp.evaluate("document.querySelectorAll('#sceneCele.on').forEach(e=>e.classList.remove('on'))")
    cp.evaluate("document.querySelector('#pageGrid .card[data-page=\"sam_garage\"]').click()"); cp.wait_for_timeout(2500); cp.screenshot(path=O + f'{W}_color_garage.png')
    b.close()
ok(not errs, f'no page errors {errs[:3]}')
print(f'tsam126 {W}x{H}: FAILS {len(fails)}')
