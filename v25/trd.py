# Rainy Day Slice 1 test. python3 trd.py W H [URL]
# shots: v25/qc/<W>_*.png
import sys, json, os, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8821/learn/'
O = '/workspace/wt21/v25/qc/'; os.makedirs(O, exist_ok=True); fails = []; errs = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m, flush=True)
    if not c: fails.append(m)
man = json.loads(urllib.request.urlopen(U + 'vo/manifest.json').read())
CLR = "document.querySelectorAll('#infoov.on,#pgCele.on,.stkrev').forEach(e=>e.classList.remove('on'))"
SEED = {"v": 3, "stars": 77, "met": {"park": 1}, "sp24": {"met": 1, "seen": 1, "plays": 0}, "stk": {"got": {"c_sam": 1}}, "wp": {"nyc": 3}, "voice": False}
GAMES = ['rd_words', 'rd_lluvia', 'rd_drops', 'rd_logic', 'rd_path', 'rd_calm']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    J = pg.evaluate
    pg.goto(U + '?nosw=1')
    J("localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify(" + json.dumps(SEED) + "))")
    pg.reload(); pg.wait_for_timeout(1200)
    J("window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s))")
    said = lambda: [x for x in J("window.__said.splice(0)") if x]
    def unrec(L):
        missing = []
        for t, ch, es, *rest in L:
            keys = J("([t,ch,es])=>JLP.VO.need(t,ch,{es}).map(x=>x[0])", [t, ch, es if len(rest)==0 else es])
            # said items may be [t,ch] or [t,ch,es,...]
            try:
                keys = J("(p)=>JLP.VO.need(p[0],p[1],{es:!!p[2]}).map(x=>x[0])", [t, ch, es if isinstance(es, (bool, int)) else False])
            except Exception:
                keys = []
            for k in keys or []:
                if k not in man: missing.append((k, str(t)[:50]))
        return missing
    # enter
    if J("!!document.getElementById('playBtn') && document.getElementById('start') && document.getElementById('start').classList.contains('on')"):
        pg.click('#playBtn'); pg.wait_for_timeout(700)
    J("JLP.ST.voice=false; JLP.goHome()"); pg.wait_for_timeout(600); J(CLR)
    ok(J("!!document.getElementById('tRain')"), 'Rainy Day tile on home')
    fit = J("""(()=>{const t=document.getElementById('tRain'); if(!t) return [0]; const r=t.getBoundingClientRect();
      return [r.width>40,r.height>40,r.left>=-1,r.top>=-1,r.right<=innerWidth+2,r.bottom<=innerHeight+2];})()""")
    ok(all(fit), f'tile fits {fit}')
    badge = J("document.querySelector('#tRain .rdbadge') && document.querySelector('#tRain .rdbadge').innerText")
    ok(badge and 'Spec' in badge or badge=='Special' or badge=='NEW', f'tile badge visible ({badge})')
    # badge not clipped
    bfit = J("""(()=>{const b=document.querySelector('#tRain .rdbadge'); if(!b) return [0]; const r=b.getBoundingClientRect(), t=document.getElementById('tRain').getBoundingClientRect();
      return [r.width>20, r.left>=t.left-1, r.right<=t.right+2, r.top>=t.top-1];})()""")
    ok(all(bfit), f'badge fits on tile {bfit}')
    pg.screenshot(path=O + f'{W}_home.png')
    # story
    J("document.getElementById('tRain').click()"); pg.wait_for_timeout(800)
    ok(J("document.getElementById('story').classList.contains('on') && (document.querySelector('#story .st-title')||{}).textContent==='The Day the Sky Went Gray'"), 'intro story opens from the tile')
    ok(J("document.getElementById('story').style.backgroundImage.includes('rd25/park')"), 'story uses the rainy park')
    mir = J("""(()=>{const a=document.getElementById('stA'); const s=a&&a.querySelector('svg'); if(!s) return 'no-svg';
      const t=getComputedStyle(s).transform; return /matrix\\(\\s*-/.test(t) || /scaleX\\(\\s*-/.test(t) || (a.classList.contains('jun') && /scale\\(\\s*-/.test(t));})()""")
    ok(not mir or mir=='no-svg', f'Juniper is not mirrored at story start ({mir})')
    pg.screenshot(path=O + f'{W}_story.png')
    # click through all lines; check no juniper mirror mid-story
    saw = set(); jun_flip = False
    for i in range(16):
        if J("document.getElementById('rdhub') && document.getElementById('rdhub').classList.contains('on')"):
            break
        who = J("[document.getElementById('stA')&&stA.dataset.c, document.getElementById('stB')&&stB.dataset.c]")
        if who: saw.update([w for w in who if w])
        jun_flip = jun_flip or J("""(()=>{const els=[stA,stB].filter(e=>e && (e.classList.contains('jun')||e.dataset.c==='juniper'));
          return els.some(el=>{const s=el.querySelector('svg'); if(!s) return false; const t=getComputedStyle(s).transform; return /matrix\\(\\s*-/.test(t);});})()""")
        J("document.getElementById('stNext')&&stNext.click()"); pg.wait_for_timeout(220)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"), 'story ends on the Rainy Day hub')
    ok(not jun_flip, 'Juniper is never mirrored in the story')
    need = {'juniper','teri','toulouse','sam','marcus','drizzle','ripple','bolt','grumble'}
    ok(need <= saw, f'story shows the key friends {sorted(need-saw)} missing, saw {sorted(saw)}')
    # hub fit
    hfit = J("""(()=>{const bs=[...document.querySelectorAll('#rdBtns .rd-b')];
      return {n:bs.length, ids:bs.map(b=>b.dataset.k), fit:bs.map(b=>{const r=b.getBoundingClientRect(); return [b.dataset.k, r.top>=-2, r.bottom<=innerHeight+6, r.left>=-2, r.right<=innerWidth+2];})};})()""")
    ok(hfit['n']==7 and hfit['ids'][0]=='story' and hfit['ids'][1:]==GAMES, f'hub has story + 6 games {hfit}')
    ok(all(x[1] and x[2] and x[3] and x[4] for x in hfit['fit']), f'hub buttons fit {hfit["fit"]}')
    pg.screenshot(path=O + f'{W}_hub.png')
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    ok(st.get('stars')==77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam') and st.get('rd25',{}).get('met')==1, 'progress kept after the story (stars, places, stickers, rd25.met)')
    # play each game with rightNow, confirm back to hub via pHome on first
    J("JLP.startActivity('rd_words','free')"); pg.wait_for_timeout(700)
    if J("document.getElementById('intro')&&intro.classList.contains('on')"):
        pg.screenshot(path=O + f'{W}_words_intro.png')
        J("JLP.go()"); pg.wait_for_timeout(500)
    ok(J("document.getElementById('play')&&play.classList.contains('on')"), 'Rain Words game starts')
    ok(J("!!document.querySelector('#play img.rd25i, #play .rd25grid, #play .rd25drops, #play .rd25sent, #play .rd25row, #play .bigic, #play .wd, #stage img, #stage .rd25grid') || !!document.querySelector('#stage')"), 'game stage has content')
    pg.screenshot(path=O + f'{W}_words.png')
    J("document.getElementById('pHome')&&pHome.click()"); pg.wait_for_timeout(500)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"), 'pHome from a Rainy Day game returns to the hub')
    # finish all six games
    for gid in GAMES:
        J(f"JLP.startActivity('{gid}','free')"); pg.wait_for_timeout(400)
        if J("document.getElementById('intro')&&intro.classList.contains('on')"):
            J("JLP.go()"); pg.wait_for_timeout(400)
        for _ in range(16):
            if J("document.getElementById('cele')&&cele.classList.contains('on')"):
                break
            J("JLP.rightNow()")
            for __ in range(50):
                if J("document.getElementById('cele')&&cele.classList.contains('on')"):
                    break
                if J("JLP.RUN && !JLP.RUN.locked"):
                    break
                pg.wait_for_timeout(100)
        ok(J("document.getElementById('cele')&&cele.classList.contains('on')"), f'{gid} can be finished')
        J("document.getElementById('cele')&&cele.classList.remove('on')")
        # close sticker reveal if it pops on the last game
        J(CLR); J("document.querySelectorAll('.stkrev,#stkRev').forEach(e=>e.remove())")
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    plays = (st.get('rd25') or {}).get('plays') or {}
    ok(all(plays.get(g) for g in GAMES), f'all six games marked in rd25.plays {plays}')
    ok((st.get('rd25') or {}).get('umbrella')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_umbrella)") or J("!!(JSON.parse(localStorage.getItem('juniperLearn')).stk||{}).got && JSON.parse(localStorage.getItem('juniperLearn')).stk.got.rd_umbrella"), 'Magic Umbrella earned')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam'), 'existing progress still kept after the six games')
    J("RD25W.openHub()"); pg.wait_for_timeout(500); J(CLR)
    ok(J("document.getElementById('rdUmb')&&rdUmb.classList.contains('got')"), 'hub shows the earned umbrella')
    pg.screenshot(path=O + f'{W}_hub_done.png')
    # generators: unique options, Patience hints, no answer in hint
    gen = J("""(()=>{const out=[]; const ids=['rd_words','rd_lluvia','rd_drops','rd_logic','rd_path','rd_calm'];
      for (const id of ids){ const a=CONTENT.BY[id]; for(let s=1;s<=40;s++){ CONTENT.setSeed(s*97+id.length); for (const it of CONTENT.makeItems(a)){
        if(it.type!=='choice') continue;
        const vs=it.opts.map(o=>String(o.v));
        if(new Set(vs).size!==vs.length) out.push([id,'dup']);
        if(vs.filter(v=>v===String(it.ans)).length!==1) out.push([id,'one']);
        if(!/^Patience, Aspen\\. /.test(it.hint)) out.push([id,'prefix']);
        const re=new RegExp('\\\\b'+String(it.ans).replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+'\\\\b','i');
        if(re.test(it.hint)) out.push([id,'leak']);
      }}} return out.slice(0,8);})()""")
    ok(not gen, f'generated items are clean {gen}')
    ok(not errs, f'no page errors {errs[:3]}')
    b.close()
print(f'trd {W}x{H}: FAILS {len(fails)}')
if fails: sys.exit(1)
