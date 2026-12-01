# Sam extras test: python3 tsam.py W H [URL] -> PASS/FAIL lines, shots in v21/sp24/qc/x_<W>_*.png
import sys, json, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8821/learn/'
O = '/workspace/wt21/v21/sp24/qc/'; fails = []; errs = []
def ok(c, m): print(('PASS ' if c else 'FAIL ') + m, flush=True); (None if c else fails.append(m))
man = json.loads(urllib.request.urlopen(U.split('?')[0] + 'vo/manifest.json').read())
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_context(viewport={'width': W, 'height': H}, has_touch=True).new_page(); pg.on('pageerror', lambda e: errs.append(str(e.stack)[:300])); J = pg.evaluate
    pg.goto(U + '?nosw=1'); J("localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify({v:3,stars:50,met:{park:1},sp24:{met:1,seen:1,bfAuto:1,gd:'x'},stk:{got:{c_sam:1}}}))"); pg.reload(); pg.wait_for_timeout(1200)
    pg.click('#playBtn'); pg.wait_for_timeout(900)
    J("window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s))")
    said = lambda: [x for x in J("window.__said.splice(0)") if x]
    def unrec(L):
        bad = []
        for t, ch, es, scr, w in L:
            ks = J("([t,ch,es])=>JLP.VO.need(t,ch,{es}).map(x=>x[0])", [t, ch, es])
            if any(k not in man for k in ks): bad.append((t[:60], ch))
        return bad
    # generator checks
    r = J("""(()=>{ const out=[]; for (const id of ['s8_count','s8_legs','s8_wfind']) { const a=CONTENT.BY[id]; for (let s=1;s<=300;s++){ CONTENT.setSeed(s*97+id.length); for (const it of CONTENT.makeItems(a)) {
        if (it.type==='choice') { const vs=it.opts.map(o=>String(o.v)); if (new Set(vs).size!==vs.length) out.push([id,'dup',vs]); if (vs.filter(v=>v===String(it.ans)).length!==1) out.push([id,'one',vs,it.ans]);
          if (!/^Patience, Aspen\\. /.test(it.hint)) out.push([id,'prefix']); const m=it.meta; if (m.kind==='arith' && Function('return '+m.expr)()!==it.ans) out.push([id,'arith',m.expr,it.ans]);
          if (m.kind==='skip' && (m.seq[m.blank]!==it.ans || m.seq.some((v,i)=>i&&v-m.seq[i-1]!==8))) out.push([id,'skip']);
          if (new RegExp('\\\\b'+it.ans+'\\\\b').test(it.hint) ) out.push([id,'hint has answer',it.hint]); }
        else if (it.type==='wfind') { if (!it.words.every((w,k)=>it.paths[k].map(i=>it.grid[i]).join('')===w)) out.push([id,'wf path']); } } } } return out.slice(0,10); })()""")
    ok(r == [], f'900x3 generated items valid, one correct answer, hints never contain the answer {r}')
    ok(J("['s8_count','s8_legs','s8_wfind'].every(id=>!!PG23.ACT[id])"), 'garden skill mapping for Sam games')
    # home -> corner
    J("JLP.goHome()"); pg.wait_for_timeout(1500); J("document.querySelectorAll('#pgCele.on,.stkrev').forEach(e=>e.classList?e.classList.remove('on'):0)")
    pg.click('#spHomeB', force=True); pg.wait_for_timeout(1200)
    ok(J("!!document.querySelector('#spCorner.on')"), "tapping Sam opens Sam's Corner"); pg.screenshot(path=O + f'x_{W}_corner.png')
    ov = J("(()=>{const c=document.querySelector('#spCorner .spc-card').getBoundingClientRect(); return [c.left>=0,c.top>=0,c.right<=innerWidth,c.bottom<=innerHeight]})()"); ok(all(ov), f'corner card fits the screen {ov}')
    s = said(); ok(any('corner' in x[0] for x in s) and not unrec(s), f'corner line recorded {unrec(s)}')
    # play each game cleanly
    for gid, st in [('s8_count', 'sm_eight'), ('s8_legs', 'sm_legs'), ('s8_wfind', 'sm_words')]:
        J("JLP.goHome()"); pg.wait_for_timeout(600); J("document.querySelectorAll('.stkrev,.reveal').forEach(e=>e.remove()); document.getElementById('cele').classList.remove('on')")
        print('overlays:', J("[...document.querySelectorAll('.on')].map(e=>e.id||e.className).filter(Boolean).slice(0,12)"))
        J("document.querySelectorAll('#spCorner.on,#pgCele.on,#story.on').forEach(e=>e.classList.remove('on'))"); pg.click('#spHomeB', force=True); pg.wait_for_timeout(500); pg.click(f'#spCorner [data-k="{gid}"]', force=True); pg.wait_for_timeout(900)
        J("JLP.go()"); pg.wait_for_timeout(900); pg.screenshot(path=O + f'x_{W}_{gid}.png')
        if gid == 's8_count':
            pg.click('#spHelp', force=True); pg.wait_for_timeout(1500); pg.screenshot(path=O + f'x_{W}_helper.png')
        n = J("JLP.RUN ? JLP.RUN.items.length : 0")
        for i in range(n + 1):
            if not J("!!document.querySelector('#play.on')") or J("!!document.querySelector('#cele.on')"): break
            J("JLP.rightNow()"); pg.wait_for_timeout(1900)
        pg.wait_for_timeout(1500)
        ok(J(f"!!(JLP.ST.stk.got.{st})"), f'clean {gid} earns {st}')
        s = said(); u = unrec(s); ok(not u, f'{gid}: every spoken line is recorded {u[:4]}')
    ok(J("JLP.ST.sp24.flash===1"), 'all three garage stickers earn the Golden Flashlight')
    # flashlight hint = hints only
    J("document.getElementById('cele').classList.remove('on'); document.querySelectorAll('.reveal').forEach(e=>e.remove())"); J("JLP.goHome()"); pg.wait_for_timeout(2500); said()
    J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    J("JLP.startActivity('m_count','free')"); pg.wait_for_timeout(800); J("JLP.go()"); pg.wait_for_timeout(900)
    ok(J("document.getElementById('spHelp').classList.contains('gold')"), 'helper button glows gold with the flashlight')
    pg.click('#spHelp', force=True); pg.wait_for_timeout(4500); s = said(); pg.screenshot(path=O + f'x_{W}_flash.png')
    ans = J("String(JLP.RUN.items[JLP.RUN.i].ans)")
    ok(any(x[1] == 'marcus' and x[0].startswith('Patience, Aspen.') for x in s), f'flashlight brings a Marcus hint {[x[:2] for x in s]}')
    ok(not any(x[1] in ('sam', 'marcus') and __import__('re').search(r'\b' + __import__('re').escape(ans) + r'\b', x[0]) for x in s), f'flashlight never says the answer ({ans})')
    ok(J("!!document.querySelector('.wfgrid .wfc.got, .opt.right, .opt.hl') === false"), 'no option is lit by the flashlight')
    J("JLP.rightNow()"); pg.wait_for_timeout(300)
    # lost sticker in a corner (played today)
    J("JLP.goHome()"); pg.wait_for_timeout(2600); J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())"); J("JLP.goHome()"); pg.wait_for_timeout(1500)
    ok(J("!!document.querySelector('#home #spFind')"), 'a sparkle shows in a home corner after a game'); pg.screenshot(path=O + f'x_{W}_find.png')
    fr = J("(()=>{const f=document.getElementById('spFind'); if(!f) return null; const r=f.getBoundingClientRect(); const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return [r.right<=innerWidth, r.bottom<=innerHeight, !!(hit&&f.contains(hit))]})()")
    ok(fr and all(fr), f'sparkle is on screen and tappable {fr}')
    tiles = J("(()=>{const f=document.getElementById('spFind'); if(!f) return []; const a=f.getBoundingClientRect(); return [...document.querySelectorAll('#home .tile')].filter(t=>{const r=t.getBoundingClientRect(); return !(r.right<=a.left+6||r.left>=a.right-6||r.bottom<=a.top+6||r.top>=a.bottom-6)}).map(t=>t.id)})()")
    ok(not tiles, f'sparkle does not cover home tiles {tiles}')
    pg.click('#spFind', force=True); pg.wait_for_timeout(5000)
    ok(J("!!JLP.ST.stk.got.sm_found1"), 'tapping the sparkle gives a lost sticker'); s = said(); ok(not unrec(s), f'find lines recorded {unrec(s)[:3]}')
    J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())"); J("JLP.goHome()"); pg.wait_for_timeout(1500)
    ok(not J("!!document.querySelector('#home #spFind')"), 'only one corner find a day')
    # skate: winter Sam + snowy sticker in the hub
    J("JLP.ST.sp24.skday=(()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()})(); JLPSK.openHub()"); pg.wait_for_timeout(2000)
    ok(J("!!document.querySelector('#skhub #spFind')"), 'snowy lost sticker sparkle in the skating hub'); 
    ok(J("(document.querySelector('#skhub #spFind img')||{}).src.includes('wsam_')"), 'Sam wears his winter look in the skate world'); pg.screenshot(path=O + f'x_{W}_skhub.png')
    pg.click('#skhub #spFind', force=True); pg.wait_for_timeout(5000); ok(J("!!JLP.ST.stk.got.sm_snow"), 'snowy sticker found')
    # garden cheer
    J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())"); J("JLP.goHome()"); pg.wait_for_timeout(800); said()
    J("PG23.openGarden()"); pg.wait_for_timeout(1800); J("document.querySelectorAll('#pgCele.on').forEach(e=>e.classList.remove('on'))")
    ok(J("!!document.querySelector('#pgFriends [data-id=sam]')"), 'Sam cheers in the Rainbow Garden'); 
    pg.click('#pgFriends [data-id=sam]', force=True); pg.wait_for_timeout(1500); s = said(); ok(any(x[1] == 'sam' for x in s) and not unrec(s), f'garden cheer voiced and recorded {s[:2]}'); pg.screenshot(path=O + f'x_{W}_garden.png')
    # sticker page
    J("JLPSTK.openStickers && JLPSTK.openStickers()"); pg.wait_for_timeout(1200); J("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    tb = J("[...document.querySelectorAll('.stktab')].map(b=>b.textContent.trim())"); ok(any('Garage' in t for t in tb), f'garage sticker page tab {tb}')
    J("[...document.querySelectorAll('.stktab')].find(b=>b.textContent.includes('Garage')).click()"); pg.wait_for_timeout(1200); pg.screenshot(path=O + f'x_{W}_stk.png')
    tf = J("(()=>{const t=[...document.querySelectorAll('.stktab')]; const r=t.map(b=>b.getBoundingClientRect()); const sc=['auto','scroll'].includes(getComputedStyle(document.getElementById('stkTabs')).overflowX); return sc?0:t.filter((b,i)=>r[i].right>innerWidth+1||r[i].left<-1).length})()"); ok(tf == 0, f'sticker tabs fit or scroll ({tf} off screen)')
    ok(J("JLP.ST.stk && Object.keys(JLP.ST.stk.got).length")>=6, 'progress kept')
    print('errs', errs); print('FAILS', len(fails), fails)
