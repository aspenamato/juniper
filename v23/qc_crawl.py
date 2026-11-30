# t114u FORMAL QC crawler: every screen at W x H, fresh or progressed profile, voice ON (instrumented), large screenshots + automatic checks
# python3 v23/qc_crawl.py W H fresh|prog [URL]
import sys, os, json, time, tempfile
from playwright.sync_api import sync_playwright
W, H, MODE = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
U = sys.argv[4] if len(sys.argv) > 4 else 'http://localhost:8772/learn/'
OUT = f'/workspace/juniper-learn/v23/qc/shots/{W}x{H}_{MODE}/'; os.makedirs(OUT, exist_ok=True)
T = open('/workspace/juniper-learn/v21/tfit.py').read()
ns = {}; exec(T[T.index('UNLOCK='):T.index('SCREENS=[')], ns); UNLOCK, DISMISS, CHK = ns['UNLOCK'], ns['DISMISS'], ns['CHK']
INIT = r"""(()=>{ window.__tts=[]; window.__said=[]; window.__vsink=s=>{ try{ window.__said.push(JSON.parse(s)); }catch(e){} };
  try{ const sp=speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak=u=>{ const t=(u&&u.text||'').trim(); if(t) window.__tts.push(t); return sp(u); }; }catch(e){} })()"""
PROBE = r"""(name)=>{ const R={name, issues:[]}; const I=(k,d)=>R.issues.push([k,d]);
  const vis=e=>{ const r=e.getBoundingClientRect(); if(r.width<2||r.height<2) return false; const cs=getComputedStyle(e); return cs.visibility!=='hidden' && cs.display!=='none' && +cs.opacity>0.05 && r.bottom>0 && r.right>0 && r.top<innerHeight && r.left<innerWidth; };
  // broken images
  document.querySelectorAll('img').forEach(im=>{ if(vis(im) && im.complete && im.naturalWidth===0 && im.getAttribute('src')) I('broken img', im.getAttribute('src').slice(-60)); });
  // juniper mirror check (svg image + html ancestors)
  const flipHTML=e=>{ let f=false; for(let x=e; x && x!==document.documentElement; x=x.parentElement){ if(x instanceof SVGElement && !(x instanceof SVGSVGElement)) continue; const t=getComputedStyle(x).transform; if(t && t!=='none'){ const m=new DOMMatrixReadOnly(t); if(m.a<0) f=!f; } } return f; };
  const jun=[...document.querySelectorAll('image, img')].filter(e=>/(^|\/)(w?juniper_|ride_juniper)/.test(e.getAttribute('href')||e.getAttribute('src')||'') && vis(e));
  jun.forEach(e=>{ let f=flipHTML(e); if(e instanceof SVGGraphicsElement){ try{ const m=e.getCTM(); if(m && m.a<0) f=!f; }catch(err){} } if(f) I('JUNIPER MIRRORED', (e.getAttribute('href')||e.getAttribute('src')).slice(-40)+' in '+(e.closest('[id]')||{}).id); });
  R.jun=jun.length;
  // characters on screen (art file names)
  R.chars=[...new Set([...document.querySelectorAll('image, img')].filter(vis).map(e=>(e.getAttribute('href')||e.getAttribute('src')||'').split('/').pop().split('?')[0]).filter(s=>/teri|gigi|aspen|juniper|bro\d|marcus/i.test(s)))];
  // text bubbles visible while voice is on
  if(window.JLP && JLP.ST.voice!==false){ document.querySelectorAll('#chatBub,.st-bub,.bubble,.chatbub,.hintbub').forEach(b=>{ if(vis(b) && (b.innerText||'').trim()) I('text bubble with voice on', (b.id||b.className)+': '+b.innerText.trim().slice(0,60)); }); }
  R.screen=([...document.querySelectorAll('.screen.on')].pop()||{}).id||'';
  return R; }"""
issues = []; pageerr = []; bad = []; ttsAll = []
def run():
    with sync_playwright() as p:
        ctx = p.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path='/usr/bin/google-chrome', viewport={'width': W, 'height': H}, has_touch=True, args=['--autoplay-policy=no-user-gesture-required'])
        ctx.add_init_script(INIT)
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        pg.on('pageerror', lambda e: pageerr.append(str(e)[:200]))
        pg.on('console', lambda m: m.type == 'error' and pageerr.append('console: ' + m.text[:200]))
        pg.on('response', lambda r: r.status >= 400 and bad.append(f'{r.status} {r.url[-80:]}'))
        J = pg.evaluate
        pg.goto(U); pg.wait_for_timeout(1500)
        def shot(name, settle=900, full=False):
            pg.wait_for_timeout(settle)
            try: r = J(PROBE, name)
            except Exception as e: r = {'name': name, 'issues': [['probe error', str(e)[:120]]]}
            try: f = J(CHK); r['issues'] += [['text fit', x] for x in f[:6]]
            except Exception: pass
            pg.screenshot(path=OUT + name + '.png'); issues.append(r)
            print(('ISSUE ' if r['issues'] else 'ok    ') + name, json.dumps(r['issues'][:4], ensure_ascii=False)[:300], flush=True)
        shot('00_splash', 600)
        if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
        pg.wait_for_timeout(1500)
        J("JLP.ST.voice=true")
        if MODE == 'prog':
            J(UNLOCK); J("JLP.ST.voice=true; JLP.ST.stars=480; JLP.ST.boss=Object.fromEntries(JLP.BOSSES.map(b=>[b.id,{r:2,n:1}])); JLP.ST.relics=Object.fromEntries(JLP.BOSSES.map(b=>[b.relic,2])); try{JLP.syncRewards&&JLP.syncRewards()}catch(e){}")
            J("localStorage.setItem('juniperLearn', JSON.stringify(JLP.ST))"); pg.evaluate("()=>{ try{ JLP.goHome(); }catch(e){} }")
            pg.wait_for_timeout(500); before = J("JSON.stringify({s:JLP.ST.stars,b:Object.keys(JLP.ST.boss||{}).length,wp:JLP.ST.wp})")
            pg.reload(); pg.wait_for_timeout(1500)
            if pg.query_selector('#playBtn'): pg.click('#playBtn', force=True)
            pg.wait_for_timeout(1200); after = J("JSON.stringify({s:JLP.ST.stars,b:Object.keys(JLP.ST.boss||{}).length,wp:JLP.ST.wp})")
            issues.append({'name': 'persist_reload', 'issues': [] if before == after else [['progress lost on reload', before + ' -> ' + after]]}); print('persist', before == after, flush=True)
        J("JLP.ST.voice=true")
        J(DISMISS); shot('01_home')
        SCR = [('arcade', 'JLPARC.openArcade()'), ('stickers', 'JLPSTK.openStickers()'), ('trials', 'JLPSTK.openTrials()'), ('academy', 'JLPACAD.openAcademy()'),
               ('dress', 'JLP.openDress()'), ('aspen_dress', 'JLPDRESS.openAspen()'), ('vault', 'JLP.openVault()'), ('treasure_map', 'JLPRW.openTMap()'), ('trophies', 'JLP.openTrophies()'),
               ('worlds', 'JLP.openWorlds()'), ('passport', 'PP21.open({})'), ('skate_hub', 'JLPSK.openHub()'), ('skate_games', 'JLPSK.openHub("games")'), ('skate_practice', 'JLPSK.openHub("practice")'), ('shelves', 'JLP.openShelves()')]
        for nm, fn in SCR:
            try: J("()=>{ try{ JLP.goHome(); }catch(e){} }"); pg.wait_for_timeout(200); J(f"()=>{{ {fn}; }}"); pg.wait_for_timeout(700); J(DISMISS); shot('10_' + nm)
            except Exception as e: issues.append({'name': nm, 'issues': [['open error', str(e)[:150]]]}); print('ERR', nm, str(e)[:150])
        # passport pages
        try:
            J("PP21.open({})"); pg.wait_for_timeout(800); J("()=>{ const c=document.getElementById('ppCover'); if(c) c.click(); }"); pg.wait_for_timeout(1800); J(DISMISS); n = J("PP21.pages().length")
            for i in range(n):
                J(f"PP21.goto({i})"); pg.wait_for_timeout(250); shot(f'20_passport_p{i:02d}', 500)
        except Exception as e: issues.append({'name': 'passport pages', 'issues': [['error', str(e)[:150]]]})
        # spin
        for who in ['j', 'a']:
            try: J("()=>{ JLP.goHome(); }"); J(f"SPIN.open('{who}')"); shot(f'30_spin_{who}', 1500); J("SPIN.close()")
            except Exception as e: issues.append({'name': 'spin ' + who, 'issues': [['error', str(e)[:150]]]})
        # maps
        for wk in ['park', 'trip', 'pr', 'nyc', 'vail', 'sc', 'skate']:
            J(f"()=>{{ JLP.goHome(); JLP.openMap('{wk}'); }}"); pg.wait_for_timeout(600); J(DISMISS); shot('40_map_' + wk)
        # stories: first frame + a later frame, voice ON
        if MODE == 'prog':
            for wk in ['park', 'trip', 'pr', 'nyc', 'vail', 'sc', 'skate']:
                for si in range(0, 12):
                    J("()=>{ document.querySelectorAll('.skemrev,.stkrev').forEach(e=>{ const b=e.querySelector('.bigbtn'); if(b) b.click(); e.remove(); }); }")
                    J(f"()=>{{ JLP.goHome(); JLP.playStory('{wk}', {si}); }}"); pg.wait_for_timeout(300)
                    if not J("document.getElementById('story').classList.contains('on')"): continue
                    shot(f'50_story_{wk}_{si:02d}a', 1200)
                    for _ in range(2): J("()=>{ const b=document.getElementById('stNext'); if(b) b.click(); }"); pg.wait_for_timeout(500)
                    if J("document.getElementById('story').classList.contains('on')"): shot(f'50_story_{wk}_{si:02d}b', 900)
                    J("()=>{ document.getElementById('story').className='story'; }")
        # activities: one per subject per world path + all trip/skate GiGi math helpers
        acts = J("""(()=>{ const C=JLP.C, seen=new Set(), out=[]; C.A.forEach(a=>{ const k=a.subj+'|'+a.id.split('_')[0]; if(!seen.has(k)){ seen.add(k); out.push(a.id); } }); return out; })()""")
        for aid in acts[: (60 if MODE == 'prog' else 25)]:
            try:
                J(f"()=>{{ JLP.goHome(); JLP.startActivity('{aid}'); }}"); pg.wait_for_timeout(900); J(DISMISS); shot('60_act_' + aid, 600)
                J("JLP.wrongNow&&JLP.wrongNow()"); pg.wait_for_timeout(1400); J("JLP.wrongNow&&JLP.wrongNow()"); pg.wait_for_timeout(1600)
                shot('61_hint_' + aid, 300)
            except Exception as e: issues.append({'name': 'act ' + aid, 'issues': [['error', str(e)[:150]]]})
        # finance bro (GiGi math on a trip path)
        if MODE == 'prog':
            tm = ['m_add20', 'm_sub20', 'm_wp']
            for aid in tm[:3]:
                J(f"()=>{{ JLP.goHome(); JLP.startActivity('{aid}','path',{{world:'trip'}}); }}"); pg.wait_for_timeout(1000); J(DISMISS)
                if not J("!!document.querySelector('.thbtn.gigi')"): issues.append({'name': 'bro ' + aid, 'issues': [['no GiGi bro button', aid]]}); continue
                J("document.querySelector('.thbtn.gigi').click()"); 
                ok = False
                for _ in range(30):
                    pg.wait_for_timeout(300)
                    if J("!!document.querySelector('#guideFox.brohere')"): ok = True; break
                if ok:
                    ov = J("(()=>{ const g=document.getElementById('guideFox').getBoundingClientRect(); return [...document.querySelectorAll('#play .opt')].some(o=>{const r=o.getBoundingClientRect(); return !(r.right<g.left||r.left>g.right||r.bottom<g.top||r.top>g.bottom);}); })()")
                    shot('70_bro_' + aid, 200)
                    gone = False
                    for _ in range(40):
                        pg.wait_for_timeout(300)
                        if not J("!!document.querySelector('#guideFox.brohere')"): gone = True; break
                    issues.append({'name': 'bro_behavior ' + aid, 'issues': ([['bro overlaps answers', aid]] if ov else []) + ([] if gone else [['bro did not auto-dismiss in 12s', aid]])})
                    print('bro', aid, 'overlap', ov, 'gone', gone, flush=True)
                else: issues.append({'name': 'bro ' + aid, 'issues': [['bro never appeared', aid]]})
        # boss
        for bid in J("JLP.BOSSES.filter((b,i)=>i%5===0).map(b=>b.id)")[: (6 if MODE == 'prog' else 2)]:
            try: J(f"()=>{{ JLP.goHome(); JLP.startBoss(JLP.BOSSES.find(b=>b.id==='{bid}')); }}"); pg.wait_for_timeout(1500); J(DISMISS); shot('80_boss_' + bid.replace(':', '_'), 800)
            except Exception as e: issues.append({'name': 'boss ' + bid, 'issues': [['error', str(e)[:150]]]})
        # relic use: equip a relic and use it in a boss, check the relic line never states the answer
        tts = J("window.__tts"); said = J("window.__said"); vos = J("({tts:JLP.VO.stats.tts, clip:JLP.VO.stats.clip, missing:JLP.VO.stats.missing, miss2:JLP.VO.stats.miss2||[]})"); json.dump(vos, open(OUT + '_vostats.json', 'w'), ensure_ascii=False)
        ttsAll.extend(tts)
        # Coloring Park
        cu = U.replace('/learn/', '/')
        pg.goto(cu); pg.wait_for_timeout(1800); shot('90_coloring_home', 300)
        try:
            pg.locator('.scene, .tile, .card, button').first.click(timeout=2000); pg.wait_for_timeout(1500); shot('91_coloring_page', 300)
        except Exception as e: pass
        ttsAll.extend(J("window.__tts||[]"))
        json.dump({'said': said[-4000:]}, open(OUT + '_said.json', 'w'), ensure_ascii=False)
        ctx.close()
run()
json.dump({'issues': issues, 'pageerrors': pageerr, 'badresponses': sorted(set(bad)), 'tts_fallback': ttsAll}, open(OUT + '_report.json', 'w'), ensure_ascii=False, indent=1)
n = sum(len(r['issues']) for r in issues)
print(f'CRAWL {W}x{H} {MODE}: screens {len(issues)} issues {n} pageerrors {len(pageerr)} bad {len(set(bad))} tts {len(ttsAll)}')
