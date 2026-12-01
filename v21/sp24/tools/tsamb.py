# Sam Slice B test: python3 tsamb.py W H -> Passport "Our Garage" page, Sam coloring pages, winter Sam in skate. Shots v21/sp24/qcb/<W>_*.png
import sys, json, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = 'http://127.0.0.1:8821/learn/'; R = 'http://127.0.0.1:8821/'
O = '/workspace/wt21/v21/sp24/qcb/'; fails = []; errs = []
def ok(c, m): print(('PASS ' if c else 'FAIL ') + m, flush=True); (None if c else fails.append(m))
man = json.loads(urllib.request.urlopen(U + 'vo/manifest.json').read())
FIT = """(sel)=>{const p=document.querySelector(sel); if(!p) return 'none'; const r=p.getBoundingClientRect(); const bad=[]; p.querySelectorAll('button,img,b,small,span').forEach(e=>{const q=e.getBoundingClientRect(); if(!q.width||!q.height) return; if(q.left<r.left-1||q.right>r.right+1||q.top<r.top-1||q.bottom>r.bottom+1) bad.push((e.className||e.tagName)+':'+Math.round(q.bottom-r.bottom))}); 
  const ov=[...p.querySelectorAll('b')].filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.textContent); return bad.concat(ov.map(t=>'clip:'+t));}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    def run(state, tag):
        ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True); pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e.stack)[:300])); J = pg.evaluate
        pg.goto(U + '?nosw=1'); J(f"localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify({json.dumps(state)}))"); pg.reload(); pg.wait_for_timeout(1200)
        pg.click('#playBtn'); pg.wait_for_timeout(900); J("window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s))")
        pg.wait_for_timeout(2500); info = J("(()=>{const o=document.querySelector('#infoov.on'); const t=o?o.textContent.slice(0,80):''; if(o) o.classList.remove('on'); return t})()"); print('info overlay:', info)
        J("PP21.open()"); pg.wait_for_timeout(900)
        if J("!!document.getElementById('ppCover')"): J("document.getElementById('ppCover').click()"); pg.wait_for_timeout(900)
        P = J("PP21.pages().map(p=>p.t)"); ok(len(P) == 39 and P[-1] == 'home', f'{tag}: 39 pages, Our Garage last')
        J("PP21.goto(38)"); pg.wait_for_timeout(1500)
        ok(J("!!document.querySelector('#ppBook .pp24')"), f'{tag}: Our Garage page shows'); f = J(FIT, '#ppBook .pp24'); ok(f == [], f'{tag}: page content fits {f}')
        J("document.querySelectorAll('#infoov.on').forEach(e=>e.classList.remove('on'))"); pg.wait_for_timeout(400); pg.screenshot(path=O + f'{W}_{tag}_pp.png')
        s = [x for x in J("window.__said.splice(0)") if x]
        def unrec(L): return [t[:50] for t, ch, es, scr, w in L if any(k not in man for k in J("([t,ch,es])=>JLP.VO.need(t,ch,{es}).map(x=>x[0])", [t, ch, es]))]
        ok(len(s) > 0 and not unrec(s), f'{tag}: page arrival line recorded {[x[0][:40] for x in s]} {unrec(s)}')
        J("document.getElementById('pp24Sam').click()"); pg.wait_for_timeout(700); s = [x for x in J("window.__said.splice(0)") if x]; ok(len(s) > 0 and not unrec(s), f'{tag}: Sam tap speaks a recorded line {unrec(s)}')
        return ctx, pg, J
    ctx, pg, J = run({'v': 3, 'stars': 50, 'met': {'park': 1}}, 'new')
    ok(J("document.querySelector('#ppBook .pp24').classList.contains('lock') && document.querySelectorAll('#ppBook .pp24 button:disabled').length>=5"), 'new: locked before meeting Sam (games disabled)')
    ok(J("(()=>{JLP.syncRewards(); return !(JSON.parse(localStorage.getItem('juniperRewards')).scenes||[]).some(i=>i.startsWith('sam_'))})()"), 'new: Sam coloring pages still locked')
    ctx.close()
    ctx, pg, J = run({'v': 3, 'stars': 50, 'met': {'park': 1, 'skate': 1}, 'sp24': {'met': 1, 'seen': 1, 'flash': 1}, 'stk': {'got': {'c_sam': 1, 'sm_eight': 1}}}, 'met')
    ok(J("!document.querySelector('#ppBook .pp24').classList.contains('lock') && document.querySelectorAll('#ppBook .pp24-g.got').length===1"), 'met: unlocked, earned sticker shows in color')
    ok(J("(()=>{JLP.syncRewards(); const sc=JSON.parse(localStorage.getItem('juniperRewards')).scenes; return ['sam_garage','sam_snow'].every(i=>sc.includes(i))})()"), 'met: both Sam coloring pages earned')
    # zoomed crop
    bx = J("(()=>{const r=document.querySelector('#ppBook .pp24').getBoundingClientRect();return {x:Math.max(0,r.left),y:Math.max(0,r.top),width:Math.min(innerWidth,r.right)-Math.max(0,r.left),height:Math.min(innerHeight,r.bottom)-Math.max(0,r.top)}})()")
    J("document.querySelectorAll('#infoov.on').forEach(e=>e.classList.remove('on'))"); pg.wait_for_timeout(400); pg.screenshot(path=O + f'{W}_met_ppcrop.png', clip=bx)
    J("document.querySelectorAll('#infoov.on').forEach(e=>e.classList.remove('on')); window.SCENE_Q&&SCENE_Q.splice(0)"); pg.wait_for_timeout(300); J("document.querySelector('.pp24-g[data-g=\"s8_legs\"]').click()"); pg.wait_for_timeout(1200); pg.screenshot(path=O + f'{W}_met_game.png'); print('on:', J("[...document.querySelectorAll('.on')].map(e=>e.id).filter(Boolean)")); ok(J("!!document.querySelector('#play.on,#start.on,#intro.on')"), 'met: game button starts Leg Math')
    # winter Sam in skate hub
    J("JLP.goHome()"); pg.wait_for_timeout(800)
    try: J("JLPSK.openHub()"); pg.wait_for_timeout(1500)
    except Exception as e: print('hub', e)
    pg.screenshot(path=O + f'{W}_skhub.png')
    ws = J("[...document.querySelectorAll('img')].filter(i=>/sam_/.test(i.src)&&i.offsetParent).map(i=>i.src.split('/').pop())")
    ok(all(x.startswith('wsam_') for x in ws), f'skate world shows winter Sam only {ws}')
    J("JLP.goHome()"); pg.wait_for_timeout(600)
    J("JLPSK.openHub('practice')"); pg.wait_for_timeout(1200); J("document.querySelectorAll('#infoov.on').forEach(e=>e.classList.remove('on'))")
    sid = J("(()=>{const b=document.querySelector('.skpa'); if(!b) return ''; b.click(); return b.dataset.id})()"); pg.wait_for_timeout(1500)
    J("JLP.go&&JLP.go()"); pg.wait_for_timeout(1200); J("document.querySelectorAll('#infoov.on').forEach(e=>e.classList.remove('on'))")
    hs = J("(()=>{const b=document.getElementById('spHelp'); return b? [b.style.display, b.querySelector('img').src.split('/').pop()] : null})()")
    pg.screenshot(path=O + f'{W}_skdrill.png')
    ok(bool(sid) and hs and hs[1].startswith('wsam_'), f'skate drill {sid}: Sam helper wears his winter look {hs}')
    J("JLP.goHome()"); pg.wait_for_timeout(600); J("document.querySelectorAll('#play .tb').length")
    J("startActivity && 0") if False else None
    # coloring app
    rw = J("(()=>{JLP.syncRewards(); return JSON.parse(localStorage.getItem('juniperRewards')).scenes})()")
    cp = ctx.new_page(); cp.on('pageerror', lambda e: errs.append('color: ' + str(e)[:200])); cp.goto(R + '?book=sam'); cp.wait_for_timeout(2500)
    cards = cp.evaluate("[...document.querySelectorAll('#pageGrid .card')].filter(c=>c.dataset.page.startsWith('sam_')).map(c=>[c.dataset.page,c.classList.contains('locked'),c.querySelector('.wtag')&&c.querySelector('.wtag').textContent])")
    ok(len(cards) == 2 and all(not c[1] and c[2] == 'Sam' for c in cards), f'coloring park: 2 Sam pages open with Sam tag {cards} rewards {[r for r in rw if r.startswith("sam")]}')
    cp.evaluate("document.querySelectorAll('#sceneCele.on').forEach(e=>e.classList.remove('on'))"); cp.screenshot(path=O + f'{W}_color_grid.png')
    cp.evaluate("document.querySelector('#pageGrid .card[data-page=\"sam_garage\"]').click()"); cp.wait_for_timeout(2500); cp.screenshot(path=O + f'{W}_color_garage.png')
    ctx.close(); b.close()
ok(not errs, f'no page errors {errs[:3]}')
print(f'tsamb {W}x{H}: FAILS {len(fails)}')
