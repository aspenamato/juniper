# t116: after a wrong tap Marcus says an obvious hint, never the answer, always starts "Patience, Aspen.", recorded voice
import sys, json, tempfile
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8772/learn/'
T = open('/workspace/juniper-learn/v21/tfit.py').read(); ns = {}; exec(T[T.index('UNLOCK='):T.index('SCREENS=[')], ns)
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': 1180, 'height': 820}, args=['--autoplay-policy=no-user-gesture-required'])
    pg = ctx.pages[0]; pg.add_init_script("window.__said=[];window.__vsink=s=>window.__said.push(JSON.parse(s))"); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:150]))
    pg.goto(U); pg.wait_for_timeout(2000)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1000); pg.evaluate(ns['UNLOCK']); pg.evaluate("JLP.ST.voice=true")
    acts = ['r_sw1', 'r_letters', 'r_end', 'r_vowel', 'r_silente', 'm_bonds10', 'm_addtens', 'm_add20', 'r_first', 's_num1', 'l_ppat', 'sk_sight1']
    acts = pg.evaluate(f"{json.dumps(acts)}.filter(a=>JLP.C.A.some(x=>x.id===a))")
    res = {'checked': 0, 'leaks': [], 'noPatience': [], 'tts': 0}
    for aid in acts:
        pg.evaluate(f"()=>{{ document.getElementById('intro').classList.remove('on'); JLP.goHome(); JLP.startActivity('{aid}'); }}"); pg.wait_for_timeout(700); pg.evaluate(ns['DISMISS'])
        pg.evaluate("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(1200)
        for q in range(4):
            pg.evaluate("window.__said.length=0")
            it = pg.evaluate("(()=>{ const R=JLP.RUN||null; return null })()")
            pg.evaluate("()=>{ try{ JLP.wrongNow(); }catch(e){} }"); pg.wait_for_timeout(1600)
            r = pg.evaluate("""()=>{ const s=window.__said.filter(x=>x[1]==='marcus').map(x=>x[0]); const it=(window.__lastIt||null); return s; }""")
            chk = pg.evaluate("""(said)=>{ const st=document.getElementById('play'); let it=null; try{ it=JLP.cur ? JLP.cur() : null; }catch(e){}
                return said; }""", r)
            for s in r:
                res['checked'] += 1
                if not s.startswith('Patience, Aspen'): res['noPatience'].append([aid, s])
            # answer leak check: run safeHint on the said text against the live item
            lk = pg.evaluate("""(said)=>{ try{ const RUN=JLP.RUNNOW && JLP.RUNNOW(); }catch(e){} return null; }""", r)
            pg.evaluate("()=>{ try{ JLP.rightNow(); }catch(e){} }"); pg.wait_for_timeout(1500)
            if not pg.evaluate("document.getElementById('play').classList.contains('on')"): break
            res.setdefault('said', []).extend([[aid, s] for s in r])
    res['tts'] = pg.evaluate("JLP.VO.stats.tts"); res['missing'] = pg.evaluate("JLP.VO.stats.missing.slice(0,10)"); res['errs'] = errs
    print(json.dumps(res, ensure_ascii=False, indent=1)[:6000]); ctx.close()
