import json, sys, time
from playwright.sync_api import sync_playwright
W,H = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv)>2 else (1180,820)
ONLY = sys.argv[3].split(',') if len(sys.argv)>3 else None
TAG=f'{W}x{H}'
import os
URL=os.environ.get('CURL','http://localhost:8765/learn/')
errs=[]; log=[]; shots_types=set()
def P(*a): print(*a, flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx=b.new_context(viewport={'width':W,'height':H},has_touch=True)
    pg=ctx.new_page()
    pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const st=document.createElement('style');st.textContent='#pgCele.on{display:none!important}';document.head.appendChild(st);})")  # test-only: Rainbow Garden glow celebration can pop over a question (pre-existing pg23 behaviour)
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    pg.goto(URL); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.click('#playBtn'); pg.wait_for_timeout(300)
    pg.evaluate(("" if os.environ.get("VOICE") else "JLP.ST.voice=false;")+"window.__ev=[];['pointerdown','pointerup','click'].forEach(t=>document.addEventListener(t,e=>{const x=e.target;__ev.push((JLP.RUN?('L'+(+JLP.RUN.locked)+'i'+JLP.RUN.i+(x.closest&&x.closest('.opt')?(x.closest('.opt').className.includes('dim')?'D':'')+'k'+x.closest('.opt').dataset.k:'')):'noRUN')+' '+t+':'+(x.tagName||'')+'.'+(x.className&&x.className.baseVal===undefined?x.className:'svg')+'@'+Math.round(e.clientX)+','+Math.round(e.clientY));if(__ev.length>12)__ev.shift()},true))")  # speed: speech off for bulk play (onend simulated)
    J=lambda s: pg.evaluate(s)
    def center(sel_or_el):
        bb=(pg.locator(sel_or_el).first if isinstance(sel_or_el,str) else sel_or_el).bounding_box(); return bb['x']+bb['width']/2, bb['y']+bb['height']/2
    LASTXY=[0]
    def tap(sel):
        try: pg.locator(sel).first.evaluate("e=>{const p=e.closest('.nline');if(p){const r=e.getBoundingClientRect(),q=p.getBoundingClientRect();if(r.left<q.left||r.right>q.right)e.scrollIntoView({inline:'center',block:'nearest'})}}")
        except Exception: pass
        x,y=center(sel); LASTXY[0]=(sel,round(x),round(y)); pg.mouse.click(x,y)
    def drag(src,dst):
        x1,y1=center(src); x2,y2=center(dst); pg.mouse.move(x1,y1); pg.mouse.down(); 
        for k in range(1,9): pg.mouse.move(x1+(x2-x1)*k/8, y1+(y2-y1)*k/8)
        pg.mouse.up()
    def hint_on(): return J("document.getElementById('hintBox').classList.contains('on')")
    def wait_adv(i0, timeout=20):
        for _k in range(timeout*10):  # count polls, not wall time: a host pause must not fake a freeze
            st=J("(()=>{const R=JLP.RUN;return {i:R?R.i:-9,cele:document.getElementById('cele').classList.contains('on')}})()")
            if st['cele'] or st['i']!=i0: return st
            pg.wait_for_timeout(100)
        pg.screenshot(path=f'shots/FAIL_{TAG}.png'); P('AUDDIAG', J("JSON.stringify({log:JAUD.AUD.log.slice(-12),st:JAUD.ctx&&JAUD.ctx.state,now:Math.round(performance.now())})")); P('DIAG', J("JSON.stringify({ans:JLP.cur().ans,locked:JLP.RUN.locked,opts:[...document.querySelectorAll('#stage .opt')].map(o=>o.className+':'+o.innerText)})")); P(J("JSON.stringify(JLP.cur()).slice(0,300)"), J("JSON.stringify(JLP.RUN.traceScore||null)"), J("JSON.stringify(JLP.RUN.tracePts?JLP.RUN.tracePts().length:0)")); P(J("document.getElementById('stage').innerText.slice(0,300)")); P('STY', J("JSON.stringify([...document.querySelectorAll('#stage .opt')].slice(0,1).map(o=>{const c=getComputedStyle(o),r=o.getBoundingClientRect();let a=[];for(let e=o;e;e=e.parentElement){const k=getComputedStyle(e);a.push(e.id+'.'+e.className+':'+k.opacity+'/'+k.visibility+'/'+k.display+'/'+k.transform)}return {r:[r.x,r.y,r.width,r.height],anim:c.animationName,chain:a}}))")); P('EV', J("JSON.stringify(__ev)")); P('TOP', J("(()=>{const o=document.querySelectorAll('#stage .opt, #stage .diebtn, #stage .bcell');return [...o].slice(0,4).map(e=>{const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e.className+'->'+(t&&(t.id||t.className))}).join(' | ')})()")); P('LASTCLICK', LASTXY); print('ERRS', errs); raise Exception('no advance')
    def expect_wrong(label):
        pg.wait_for_timeout(800)
        ok=hint_on() and J("!JLP.RUN.locked")
        if not ok:
            pg.screenshot(path=f'shots/FAILW_{TAG}.png'); P('WDIAG', J("JSON.stringify({hint:document.getElementById('hintBox').className,locked:JLP.RUN.locked,top:(()=>{const e=document.querySelector('#stage .dt .slot');if(!e)return null;const r=e.getBoundingClientRect();const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return t&&(t.id+'.'+(t.className.baseVal??t.className))})(),ov:[...document.querySelectorAll('.on')].map(e=>e.id+'.'+e.className).slice(0,12)})")); P('EV', J("JSON.stringify(__ev)"))
            raise Exception('wrong not handled: '+label)
    acts=J("JLP.C.A.map(a=>a.id)")
    if ONLY: acts=[a for a in acts if a in ONLY]
    acts=acts*int(os.environ.get('REP','1'))
    for aid in acts:
        J(f"JLP.startActivity('{aid}','free')"); pg.wait_for_timeout(100); tap('#introGo'); pg.wait_for_timeout(250)
        stars0=J("JLP.ST.stars"); n=J("JLP.RUN.items.length"); tried_wrong=False
        for i in range(n):
            it=J("JLP.cur()"); ty=it['type']
            if ty not in shots_types:
                shots_types.add(ty); pg.wait_for_timeout(250); pg.screenshot(path=f'shots/{TAG}_{ty}.png')
            if ty=='choice':
                k=[str(o['v']) for o in it['opts']].index(str(it['ans']))
                if not tried_wrong and len(it['opts'])>1:
                    w=(k+1)%len(it['opts']); tap(f'#stage .opt[data-k="{w}"]'); expect_wrong(aid); tried_wrong=True
                    if J(f"document.querySelector('#stage .opt[data-k=\"{w}\"]').classList.contains('dim')")!=True: raise Exception('wrong not dimmed')
                if it.get('count'):
                    c=pg.locator('#stage .icrow.cnt .ic')
                    if c.count(): c.first.click()
                tap(f'#stage .opt[data-k="{k}"]')
            elif ty=='read':
                tap('#stage .passage p'); tap('#stage .bigbtn.go')
            elif ty=='tenframe':
                drag('#stage .ball >> nth=0', '#stage .tf[data-drop] >> nth=0')
                while pg.locator('#stage .ball').count(): tap('#stage .ball >> nth=0')
                pg.wait_for_timeout(700)
                wv=it['ans']+1; tap(f'#stage .opt[data-v="{wv}"]'); expect_wrong(aid)
                tap(f'#stage .opt[data-v="{it["ans"]}"]')
            elif ty=='bond':
                wv=[o['v'] for o in it['opts'] if o['v']!=it['ans']][0]
                drag(f'#stage .piece[data-v="{wv}"]','#stage .bc.miss'); expect_wrong(aid)
                drag(f'#stage .piece[data-v="{it["ans"]}"]','#stage .bc.miss')
            elif ty=='build':
                word=it['word']; bad=[c for c in it['tiles'] if c!=word[0]]
                if bad: tap(f'#stage .tray .piece[data-ch="{bad[0]}"]'); expect_wrong(aid)
                for j,ch in enumerate(word):
                    if j==0: drag(f'#stage .tray .piece[data-ch="{ch}"]', '#stage .slot[data-drop="0"]')
                    else: tap(f'#stage .tray .piece[data-ch="{ch}"]')
                    pg.wait_for_timeout(60)
            elif ty=='order':
                ans=it['ans']; tap(f'#stage .tray .piece[data-v="{ans[-1]}"]'); expect_wrong(aid)
                for j,v in enumerate(ans):
                    if j==0: drag(f'#stage .tray .piece[data-v="{v}"]','#stage .slot[data-drop="0"]')
                    else: tap(f'#stage .tray .piece[data-v="{v}"]')
            elif ty=='match':
                np_=len(it['pairs'])
                tap('#stage .mi[data-side="0"][data-k="0"]'); tap('#stage .mi[data-side="1"][data-k="1"]'); expect_wrong(aid)
                for k in range(np_):
                    if k==0: drag(f'#stage .mi[data-side="0"][data-k="{k}"]', f'#stage .mi[data-side="1"][data-k="{k}"]')
                    else: tap(f'#stage .mi[data-side="0"][data-k="{k}"]'); tap(f'#stage .mi[data-side="1"][data-k="{k}"]')
            elif ty=='trace':
                pg.wait_for_timeout(200)
                # scribble off the letter first -> should give a hint
                bb=pg.locator('#stage .tracewrap canvas').bounding_box()
                pg.mouse.move(bb['x']+8,bb['y']+8); pg.mouse.down()
                for k in range(30): pg.mouse.move(bb['x']+8+(k%2)*bb['width']*0.15, bb['y']+8+k*bb['height']/32)
                pg.mouse.up(); pg.wait_for_timeout(200)
                if not hint_on(): raise Exception('trace scribble no hint')
                pg.wait_for_timeout(1000)
                runs=J("JLP.RUN.tracePts()")
                for (x1,x2,y) in runs:
                    if J("JLP.RUN.locked"): break
                    pg.mouse.move(x1,y); pg.mouse.down(); pg.mouse.move((x1+x2)/2,y); pg.mouse.move(x2,y); pg.mouse.up()
            elif ty=='sudoku':
                g=it['grid']; s=it['sol']; first=True
                for r in range(4):
                    for c in range(4):
                        if g[r][c]: continue
                        tap(f'#stage .sc[data-rc="{r*4+c}"]')
                        if first:
                            wv=(s[r][c]%4)+1; tap(f'#stage .sudpal .opt[data-v="{wv}"]'); expect_wrong(aid); first=False
                        tap(f'#stage .sudpal .opt[data-v="{s[r][c]}"]')
            elif ty=='deduce':
                sol=it['sol']; n_=len(sol); seats=it['mode']=='seats'
                for _s in range(30):
                    a_=J("JSON.stringify([...document.querySelectorAll('#stage .dt .slot, #stage .tray .piece')].map(e=>{const r=e.getBoundingClientRect();return [r.x|0,r.y|0]}))"); pg.wait_for_timeout(120)
                    if a_==J("JSON.stringify([...document.querySelectorAll('#stage .dt .slot, #stage .tray .piece')].map(e=>{const r=e.getBoundingClientRect();return [r.x|0,r.y|0]}))"): break
                tgt=lambda p_: sol[p_] if seats else sol.index(p_)
                wt=(tgt(0)+1)%n_; drag('#stage .tray .piece[data-p="0"]', f'#stage .dt .slot[data-drop="{wt}"]'); expect_wrong(aid)
                if J("document.querySelectorAll('.dclue.lit').length")<1: log.append(f'{aid}: deduce hint without clue highlight')
                for p_ in range(n_):
                    if p_%2==0: drag(f'#stage .tray .piece[data-p="{p_}"]', f'#stage .dt .slot[data-drop="{tgt(p_)}"]')
                    else: tap(f'#stage .tray .piece[data-p="{p_}"]'); tap(f'#stage .dt .slot[data-drop="{tgt(p_)}"]')
            elif ty=='board':
                for ti,tn in enumerate(it['turns']):
                    tap('#stage .diebtn'); pg.wait_for_timeout(800)
                    land=tn['start']+tn['roll']
                    if ti==0:
                        wl=land+1 if land+1<=it['cells'] else land-1
                        tap(f'#stage .bcell[data-i="{wl}"]'); expect_wrong(aid)
                    tap(f'#stage .bcell[data-i="{land}"]')
                    t0=time.time()
                    while J("JLP.RUN && JLP.RUN.boardState && JLP.RUN.boardState().busy") and time.time()-t0<10: pg.wait_for_timeout(100)
                    if J("JLP.RUN.locked"): break
            elif ty=='wfind':
                for pth in it['paths']:
                    for ci in pth: tap(f'#stage .wfc[data-i="{ci}"]'); pg.wait_for_timeout(40)
            elif ty=='numline':
                wv=it['ans']+1 if it['ans']<20 else it['ans']-1
                tap(f'#stage .tk[data-v="{wv}"]'); expect_wrong(aid)
                tap(f'#stage .tk[data-v="{it["ans"]}"]')
            st=wait_adv(i)
        # celebration
        pg.wait_for_timeout(200)
        if not J("document.getElementById('cele').classList.contains('on')"): raise Exception('no celebration '+aid)
        if 'cele' not in shots_types: shots_types.add('cele'); pg.wait_for_timeout(900); pg.screenshot(path=f'shots/{TAG}_cele.png')
        if J("JLP.ST.stars")!=stars0+3: raise Exception('stars not +3 '+aid)
        J("document.getElementById('cele').classList.remove('on')")
        log.append(f'{aid} ok ({n} items)')
        P(aid,'ok',n, 'errs' if errs else '')
    if os.environ.get('VOICE'): P('VOSTATS', json.dumps(J("(()=>{const s=JLP.VO.stats;return {lines:s.lines,heard:s.heard,heardTts:s.heardTts,cut:s.cut,held:s.held,replayed:s.replayed,stall:s.stall,tts:s.tts,clip:s.clip,missing:s.missing.slice(0,20),miss2:s.miss2||[]}})()"))); P('AUDLOG', J("JAUD.AUD.log.slice(-15)"))
    P('ERRORS', errs)
    P('\n'.join(l for l in log if 'deduce hint' in l))
    json.dump({'done':len(acts),'errs':errs,'state':J("JLP.ST"),'rewards':J("localStorage.getItem('juniperRewards')")}, open(f'qa_{TAG}.json','w'))
    b.close()
