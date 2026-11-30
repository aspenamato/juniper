# t114u QC of the t115u screens: Rainbow Garden, friends cheers, Juniper Challenge, grown-up gate, parent dashboard, Juniper Key
# python3 v23/qc_pg.py W H fresh|prog [URL]
import sys, json, tempfile
exec(open('/workspace/juniper-learn/v23/qc_crawl.py').read().split('issues = []; pageerr')[0].replace("OUT = f'/workspace/juniper-learn/v23/qc/shots/{W}x{H}_{MODE}/'", "OUT = f'/workspace/juniper-learn/v23/qc/shots/pg_{W}x{H}_{MODE}/'"))
from playwright.sync_api import sync_playwright
iss = []; perr = []; bad = []
with sync_playwright() as p:
    ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
    ctx.add_init_script(INIT); pg = ctx.pages[0]; J = pg.evaluate
    pg.on('pageerror', lambda e: perr.append(str(e)[:200])); pg.on('console', lambda m: m.type == 'error' and perr.append('console: ' + m.text[:200]))
    pg.on('response', lambda r: r.status >= 400 and bad.append(f'{r.status} {r.url[-80:]}'))
    pg.goto(U); pg.wait_for_timeout(2000)
    if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
    pg.wait_for_timeout(1200); J("JLP.ST.voice=true")
    if MODE == 'prog':
        J(UNLOCK); J("JLP.ST.voice=true")
        # real answers through the app so ST.pg gets a history
        for aid in ['m_add20', 'r_sw1', 'm_count']:
            J(f"()=>{{ JLP.goHome(); JLP.startActivity('{aid}'); }}"); pg.wait_for_timeout(700); J(DISMISS)
            J("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(1200)
            for i in range(8):
                J("i=>{ try{ if(i%3===1 && JLP.wrongNow) JLP.wrongNow(); else JLP.rightNow&&JLP.rightNow(); }catch(e){} }", i); pg.wait_for_timeout(1300)
                if not J("document.getElementById('play').classList.contains('on')"): break
            pg.wait_for_timeout(1200); J(DISMISS)
    def shot(nm, settle=900):
        pg.wait_for_timeout(settle)
        try: r = J(PROBE, nm); f = J(CHK); r['issues'] += [['text fit', x] for x in f[:6]]
        except Exception as e: r = {'name': nm, 'issues': [['probe error', str(e)[:120]]]}
        iss.append(r); pg.screenshot(path=OUT + nm + '.png'); print(('ISSUE ' if r['issues'] else 'ok    ') + nm, r.get('screen'), r.get('chars'), json.dumps(r['issues'][:3], ensure_ascii=False)[:250], flush=True)
    J("()=>{ JLP.goHome(); }"); pg.wait_for_timeout(600); J(DISMISS); shot('01_home')
    J("()=>{ const t=document.getElementById('tGarden'); if(t) t.scrollIntoView({block:'center'}); }"); shot('02_home_tile', 400)
    J("PG23.openGarden()"); pg.wait_for_timeout(1500); J(DISMISS); shot('10_garden', 1500)
    J("()=>{ const s=[...document.querySelectorAll('.screen.on')].pop(); if(s) s.scrollTo(0, 9999); }"); shot('11_garden_bottom', 600)
    # tap every friend / flower cheer
    n = J("(()=>{ const s=[...document.querySelectorAll('.screen.on')].pop(); return s? [...s.querySelectorAll('button,[data-ch],.pg-friend,.pg-fl')].length:0; })()")
    taps = J("(()=>{ const s=[...document.querySelectorAll('.screen.on')].pop(); return [...s.querySelectorAll('[class*=friend],[class*=pal],[data-ch]')].map(e=>e.className+'|'+(e.dataset.ch||'')).slice(0,20); })()")
    print('tap targets', taps)
    for i in range(len(taps)):
        J(f"(()=>{{ const s=[...document.querySelectorAll('.screen.on')].pop(); const e=[...s.querySelectorAll('[class*=friend],[class*=pal],[data-ch]')][{i}]; if(e) e.click(); }})()"); pg.wait_for_timeout(2600)
    shot('12_garden_after_taps', 300)
    # Juniper Challenge
    try:
        J("()=>{ PG23.startChallenge(); }"); pg.wait_for_timeout(1500); J(DISMISS); shot('20_challenge_start', 800)
        J("()=>{ const b=document.getElementById('introGo'); if(b) b.click(); }"); pg.wait_for_timeout(1500); shot('21_challenge_q1', 600)
        for i in range(12):
            J("()=>{ try{ JLP.rightNow&&JLP.rightNow(); }catch(e){} }"); pg.wait_for_timeout(1700)
            if i == 4: shot('22_challenge_q6', 200)
            if not J("document.getElementById('play').classList.contains('on')"): break
        pg.wait_for_timeout(2500); shot('23_challenge_end', 600); J(DISMISS)
    except Exception as e: iss.append({'name': 'challenge', 'issues': [['error', str(e)[:150]]]})
    # grown-up gate + dashboard
    try:
        J("()=>{ JLP.goHome(); PG23.openGate(); }"); pg.wait_for_timeout(1000); shot('30_gate', 400)
        J("()=>{ JLP.goHome(); PG23.openDash(); }"); pg.wait_for_timeout(1500); shot('31_dash_top', 600)
        for k in range(1, 5):
            J(f"()=>{{ const s=[...document.querySelectorAll('.screen.on,.pgdash,.pg-dash,[id*=Dash]')].filter(e=>e.scrollHeight>e.clientHeight+20).pop(); if(s) s.scrollTop={k}*s.clientHeight*0.9; }}"); shot(f'32_dash_{k}', 500)
    except Exception as e: iss.append({'name': 'dash', 'issues': [['error', str(e)[:150]]]})
    # persistence of ST.pg across reload
    b0 = J("JSON.stringify((JLP.ST.pg||{}).log ? (JLP.ST.pg.log.length) : Object.keys(JLP.ST.pg||{}))"); stars0 = J("JLP.ST.stars")
    pg.reload(); pg.wait_for_timeout(2500)
    b1 = J("JSON.stringify((JLP.ST.pg||{}).log ? (JLP.ST.pg.log.length) : Object.keys(JLP.ST.pg||{}))"); stars1 = J("JLP.ST.stars")
    iss.append({'name': 'pg_persist', 'issues': [] if (b0 == b1 and stars0 == stars1) else [['pg lost on reload', f'{b0}/{stars0} -> {b1}/{stars1}']]}); print('persist', b0, b1, stars0, stars1)
    vos = J("({tts:JLP.VO.stats.tts, missing:JLP.VO.stats.missing.slice(0,40), miss2:(JLP.VO.stats.miss2||[]).slice(0,40)})"); tts = J("window.__tts")
    said = J("window.__said"); ctx.close()
json.dump({'issues': iss, 'pageerrors': perr, 'bad': sorted(set(bad)), 'tts': tts, 'vo': vos, 'said': said[-400:]}, open(OUT + '_report.json', 'w'), ensure_ascii=False, indent=1)
print('PG', W, H, MODE, 'screens', len(iss), 'issues', sum(len(r['issues']) for r in iss), 'perr', len(perr), 'bad', len(set(bad)), 'tts', len(tts), vos['missing'][:8])
