# t114u activities + hints + bosses (intro closed), voice ON: python3 v23/qc_acts.py W H
import sys, json, tempfile
sys.argv = sys.argv[:3] + ['prog'] + sys.argv[3:]
exec(open('/workspace/juniper-learn/v23/qc_crawl.py').read().split('issues = []; pageerr')[0].replace("OUT = f'/workspace/juniper-learn/v23/qc/shots/{W}x{H}_{MODE}/'", "OUT = f'/workspace/juniper-learn/v23/qc/shots/acts_{W}x{H}/'"))
from playwright.sync_api import sync_playwright
iss = []; perr = []
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx.add_init_script(INIT); pg = ctx.pages[0]; pg.on('pageerror', lambda e: perr.append(str(e)[:200])); J = pg.evaluate
    pg.on('console', lambda m: m.type == 'error' and perr.append('console: ' + m.text[:200]))
    pg.goto(U); pg.wait_for_timeout(1500)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1000); J(UNLOCK); J("JLP.ST.voice=true")
    def shot(nm, settle=600):
        pg.wait_for_timeout(settle); r = J(PROBE, nm); f = J(CHK); r['issues'] += [['text fit', x] for x in f[:6]]; iss.append(r)
        pg.screenshot(path=OUT + nm + '.png'); print(('ISSUE ' if r['issues'] else 'ok    ') + nm, json.dumps(r['issues'][:3], ensure_ascii=False)[:250], flush=True)
    acts = J("""(()=>{ const C=JLP.C, seen=new Set(), out=[]; C.A.forEach(a=>{ const k=a.subj+'|'+a.id.split('_')[0]+'|'+(a.kind||a.type||''); if(!seen.has(k)){ seen.add(k); out.push(a.id); } }); return out; })()""")
    for aid in acts[:70]:
        try:
            J("()=>{ document.getElementById('intro').classList.remove('on'); JLP.goHome(); }"); pg.wait_for_timeout(150)
            J(f"()=>{{ JLP.startActivity('{aid}'); }}"); pg.wait_for_timeout(700); J(DISMISS)
            J("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(1400); J(DISMISS)
            shot('60_act_' + aid, 300)
            J("JLP.wrongNow&&JLP.wrongNow()"); pg.wait_for_timeout(1500); J("JLP.wrongNow&&JLP.wrongNow()"); pg.wait_for_timeout(1500)
            shot('61_hint_' + aid, 200)
        except Exception as e: iss.append({'name': 'act ' + aid, 'issues': [['error', str(e)[:150]]]}); print('ERR', aid, str(e)[:150])
    for bid in J("JLP.BOSSES.filter((b,i)=>i%4===0).map(b=>b.id)")[:9]:
        try:
            J("()=>{ document.getElementById('intro').classList.remove('on'); JLP.goHome(); }")
            J(f"()=>{{ JLP.startBoss(JLP.BOSSES.find(b=>b.id==='{bid}')); }}"); pg.wait_for_timeout(1500); J(DISMISS)
            J("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(2500); J(DISMISS); shot('80_boss_' + bid.replace(':', '_'), 600)
        except Exception as e: iss.append({'name': 'boss ' + bid, 'issues': [['error', str(e)[:150]]]})
    tts = J("window.__tts"); vs = J("({tts:JLP.VO.stats.tts, missing:JLP.VO.stats.missing.slice(0,40), miss2:(JLP.VO.stats.miss2||[]).slice(0,40)})"); ctx.close()
json.dump({'issues': iss, 'pageerrors': perr, 'tts': tts, 'vo': vs}, open(OUT + '_report.json', 'w'), ensure_ascii=False, indent=1)
print('ACTS', W, H, 'screens', len(iss), 'issues', sum(len(r['issues']) for r in iss), 'perr', len(perr), 'tts', len(tts))
