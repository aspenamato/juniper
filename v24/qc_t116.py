# t116 visual + behaviour QC: worlds (no Travel Day/PR), SC unlock/persistence, home chip scroll, passport drills, TORD 'We flew', #2 words-only-when-voice-off, Juniper ears
import json, sys, tempfile
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = sys.argv[3] if len(sys.argv) > 3 else 'http://localhost:8772/learn/?nosw=1'
import os
O = os.environ.get('QCOUT', '/workspace/juniper-learn/v24/qc/'); T = open('/workspace/juniper-learn/v21/tfit.py').read(); ns = {}; exec(T[T.index('UNLOCK='):T.index('SCREENS=[')], ns)
R = {}; errs = []
def ok(c, m): print(('PASS ' if c else 'FAIL ') + m, flush=True); R[m] = bool(c)
def fresh(pg, prof=None):
    pg.goto(U); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1200)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(900); pg.evaluate("window.__said=[];window.__vsink=s=>window.__said.push(JSON.parse(s))")
    if prof: pg.evaluate(prof)
    pg.evaluate(ns['DISMISS'])
def go(pg):
    for sel in ['#introGo', '#intro .bigbtn']:
        b = pg.query_selector(sel)
        if b and b.is_visible(): b.click(force=True); return
def ppopen(pg):
    pg.evaluate("PP21.open()"); pg.wait_for_timeout(1100)
    for _ in range(3):
        pg.evaluate(ns['DISMISS']); pg.wait_for_timeout(300)
        c = pg.query_selector('#ppCover')
        if c and c.is_visible(): c.click(force=True); pg.wait_for_timeout(900)
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
    pg = ctx.pages[0]; pg.on('pageerror', lambda e: errs.append(str(e))); J = pg.evaluate
    # --- P1: everything open
    fresh(pg, ns['UNLOCK']); J("JLP.goHome()"); pg.wait_for_timeout(900); J(ns['DISMISS'])
    pg.screenshot(path=O + f'home_{W}.png'); R['worldsub'] = J("document.getElementById('tWorldSub').textContent")
    ok('of 4 new worlds' in R['worldsub'], 'home worlds count excludes past trips: ' + R['worldsub'])
    if W < 700 or H > W:
        J("(()=>{const g=document.querySelector('#home .homegrid'); g.scrollTop=260; g.dispatchEvent(new Event('scroll'));})()"); pg.wait_for_timeout(500)
        pg.screenshot(path=O + f'home_scrolled_{W}.png')
        ok(J("document.getElementById('home').classList.contains('qcscr') && [...document.querySelectorAll('#home .rwmapb,#home .rwchest')].every(e=>getComputedStyle(e).opacity<0.05||e.offsetParent===null)"), 'map chip/chest hidden while tiles scrolled')
        J("(()=>{const g=document.querySelector('#home .homegrid'); g.scrollTop=0; g.dispatchEvent(new Event('scroll'));})()"); pg.wait_for_timeout(400)
    # chip vs passport overlap on home
    ov = J("""(()=>{ const a=document.querySelector('#home .rwmapb'), out=[]; if(!a||getComputedStyle(a).opacity<0.05) return out; const ra=a.getBoundingClientRect();
      for(const t of document.querySelectorAll('#home .tile, #home [id^=t]')){ if(t.contains(a)) continue; const r=t.getBoundingClientRect(); const ix=Math.min(ra.right,r.right)-Math.max(ra.left,r.left), iy=Math.min(ra.bottom,r.bottom)-Math.max(ra.top,r.top);
        const ic=t.querySelector('img,svg'); if(ic){ const q=ic.getBoundingClientRect(); const jx=Math.min(ra.right,q.right)-Math.max(ra.left,q.left), jy=Math.min(ra.bottom,q.bottom)-Math.max(ra.top,q.top); if(jx>2&&jy>2&&q.width>4) out.push((t.id||t.className)+' icon '+Math.round(jx)+'x'+Math.round(jy)); } } return out; })()""")
    ok(not ov, f'treasure-map chip overlaps no tile icon at rest {ov}')
    J("JLP.openWorlds()"); pg.wait_for_timeout(1200); pg.screenshot(path=O + f'worlds_all_{W}.png')
    ks = J("[...document.querySelectorAll('#worlds .pcard')].map(c=>c.dataset.k)"); ok('trip' not in ks and 'pr' not in ks, f'worlds grid: {ks}')
    # passport: PR + Travel Day pages, drill replay
    J("JLP.goHome()"); pg.wait_for_timeout(400); ppopen(pg)
    pages = J("PP21.pages().map((q,i)=>q?{i,t:q.t,w:q.w,name:q.name,dr:(q.drills||[]).length}:null).filter(Boolean)")
    for w in ['trip', 'pr']:
        pl = [q for q in pages if q['w'] == w and q['t'] != 'ch' and q['dr']]
        ok(bool(pl), f'passport has {w} places with drills ({len(pl)})')
        if not pl: continue
        J(f"PP21.goto({pl[0]['i']})"); pg.wait_for_timeout(1300); J(ns['DISMISS']); pg.wait_for_timeout(300); pg.screenshot(path=O + f'pp_{w}_{W}.png')
        b = pg.query_selector('.pp-dr'); vis = [x for x in pg.query_selector_all('.pp-dr') if x.is_visible()]
        if vis:
            vis[0].click(force=True); pg.wait_for_timeout(2500); go(pg); pg.wait_for_timeout(1500)
            ok(J("!!JLP.RUN"), f'{w} drill replays from the passport ({J("JLP.RUN&&JLP.RUN.act&&JLP.RUN.act.id||JLP.RUN&&JLP.RUN.id||\'?\'")})')
            pg.screenshot(path=O + f'pp_{w}_drill_{W}.png')
        else: ok(False, f'{w} passport page shows a drill button')
        J("JLP.goHome()"); pg.wait_for_timeout(400); ppopen(pg)
    # PR + Travel Day maps still open from code paths (passport chapter -> openMap)
    J("JLP.goHome(); JLP.openMap('pr')"); pg.wait_for_timeout(1200); ok(J("document.querySelector('.screen.on')&&document.querySelector('.screen.on').id")=='map', 'PR map opens'); pg.screenshot(path=O + f'map_pr_{W}.png')
    # TORD 'We flew'
    J("JLP.goHome()"); found = False
    for k in range(14):
        J("JLP.startActivity('t_order','tj',{level:1})"); pg.wait_for_timeout(1500); go(pg); pg.wait_for_timeout(900)
        s = J("(JLP.RUN&&JLP.RUN.items||[]).map(it=>(it.tiles||[]).map(t=>t.say).join(' ')).join('|')")
        if 'flew' in s: found = True; pg.screenshot(path=O + f'tord_flew_{W}.png'); break
        J("JLP.goHome()"); pg.wait_for_timeout(300)
    allsay = J("(()=>{try{return JSON.stringify(JLP.RUN.items.map(i=>i.say||i.q||''))}catch(e){return ''}})()")
    ok(found, "TORD drill shows 'We flew to New York.'")
    ok(J("!document.body.innerText.includes('We fly to')"), "no 'We fly to' on screen")
    # #2: voice on vs off — story, passport, garden cele
    for vname, vv in [('on', 'true'), ('off', 'false')]:
        J(f"JLP.ST.voice={vv}; JLP.goHome()"); pg.wait_for_timeout(400); J(ns['DISMISS'])
        J("JLP.playStory('nyc',0)"); pg.wait_for_timeout(2200); pg.screenshot(path=O + f'story_v{vname}_{W}.png')
        words = J("[...document.querySelectorAll('#chatBub,.st-bub,.bubble,.chatbub,.storybub,.st-line')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden'&&+getComputedStyle(b).opacity>0.05&&(b.innerText||'').trim()).map(b=>b.innerText.trim().slice(0,50))")
        ok((not words) if vname == 'on' else bool(words), f'story voice {vname}: words {words[:2]}')
        J("JLP.goHome()"); pg.wait_for_timeout(500); J(ns['DISMISS'])
        # garden cele card
        J("JLP.startActivity('t_order','tj',{level:1})"); pg.wait_for_timeout(1500); go(pg); pg.wait_for_timeout(700)
        J("(()=>{ const P=PG23.state(); P.cele={}; const id=(JLP.RUN.act&&JLP.RUN.act.id)||'t_order'; const sk=PG23.skillOf(id); P.sk[sk]={c:95,n:12,ok:12,miss:0,hint:0,ms:3000,last:Date.now(),box:3}; JLP.RUN.hinted=false; JLP.RUN.itemPow=false; })()")
        try: J("JLP.rightNow()")
        except Exception: pass
        pg.wait_for_timeout(1500)
        cl = J("(()=>{const b=document.querySelector('#pgCele.on'); if(!b) return null; return {p:(b.querySelector('p')||{}).textContent||'', h:(b.querySelector('h3')||{}).textContent||''}})()")
        if cl is not None: pg.screenshot(path=O + f'gardencele_v{vname}_{W}.png')
        ok(cl is not None and ((cl['p'].strip() == '') if vname == 'on' else bool(cl['p'].strip())), f'garden cele voice {vname}: {cl}')
        J("(()=>{const b=document.getElementById('pgCele'); if(b) b.classList.remove('on'); JLP.goHome();})()"); pg.wait_for_timeout(500); J(ns['DISMISS'])
        ppopen(pg)
        pg.screenshot(path=O + f'pp_v{vname}_{W}.png')
        bub = J("[...document.querySelectorAll('#chatBub,.bubble,.chatbub,.pp-say,.hintbub')].filter(b=>b.offsetParent&&+getComputedStyle(b).opacity>0.05&&(b.innerText||'').trim()).map(b=>b.innerText.trim().slice(0,50))")
        if vname == 'on': ok(not bub, f'passport voice on: no speech words {bub[:2]}')
        else: R['pp_off_words'] = bub[:3]
        J("JLP.goHome()"); pg.wait_for_timeout(300)
    # --- P2: persistence: PR done + met SC, NYC not done -> SC stays open
    fresh(pg, "(()=>{const S=JLP.ST; S.voice=false; S.stars=200; S.wp=Object.assign({},S.wp,{pr:99,nyc:1}); S.met=Object.assign({},S.met,{pr:1,sc:1}); })()")
    ok(J("JLP.worldOpen('sc')"), 'already-opened Santa Clara stays open (pr done, met sc, nyc not done)')
    fresh(pg, "(()=>{const S=JLP.ST; S.voice=false; S.stars=320; S.wp=Object.assign({},S.wp,{pr:99,nyc:1}); S.met=Object.assign({},S.met,{pr:1}); })()")
    ok(J("JLP.worldOpen('sc')"), 'Santa Clara stays open when PR was finished (old unlock)')
    # --- P3: new rule: NYC partial -> SC locked with "finish New York City"
    fresh(pg, "(()=>{const S=JLP.ST; S.voice=false; S.stars=400; S.wp=Object.assign({},S.wp,{nyc:2}); S.met=Object.assign({},S.met,{nyc:1}); })()")
    J("JLP.openWorlds()"); pg.wait_for_timeout(1200); pg.screenshot(path=O + f'worlds_sclocked_{W}.png')
    sct = J("(document.querySelector('#worlds .pcard[data-k=sc]')||{}).innerText||''")
    ok(not J("JLP.worldOpen('sc')") and 'New York' in sct, f'SC locked until NYC finished: {sct!r}'[:120])
    J("(()=>{const S=JLP.ST; S.wp.nyc=JLP.WORLDS.nyc.total||99;})()"); ok(J("JLP.worldOpen('sc')"), 'SC opens after NYC finished')
    # --- ears: wave + cheer in app
    J("JLP.ST.outfit={}; JLP.goHome()"); pg.wait_for_timeout(300)
    J("""(()=>{ let d=document.getElementById('earqc'); if(!d){d=document.createElement('div'); d.id='earqc'; document.body.appendChild(d);} d.style.cssText='position:fixed;inset:0;z-index:99999;background:#cfe9ff;display:flex;flex-wrap:wrap;gap:6px;padding:6px;align-content:flex-start';
      const P=['wave','cheer','idle','think','point']; d.innerHTML=P.map(p=>'<div style="width:'+Math.floor((innerWidth-50)/5)+'px;height:'+Math.floor(innerHeight*0.45)+'px">'+JLP.CHARS.svg('juniper',{pose:p})+'</div>').join('')+
        ['j_sunhat','j_tophat','j_unicorn','j_beret','j_starband'].map(a=>'<div style="width:'+Math.floor((innerWidth-50)/5)+'px;height:'+Math.floor(innerHeight*0.45)+'px">'+JLPDRESS.jart({hat:a},'pose-wave')+'</div>').join('');
      d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%';}); })()""")
    pg.wait_for_timeout(1500); pg.screenshot(path=O + f'ears_{W}.png'); J("document.getElementById('earqc').remove()")
    ok(not errs, f'no page errors {errs[:3]}')
    json.dump(R, open(O + f'res_{W}.json', 'w'), indent=1); print('FAILS', sum(1 for v in R.values() if v is False)); ctx.close()
