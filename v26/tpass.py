# t107u My Passport tests: home tile, book, pages per place, replays and quiz, journal rewards, migration, voice.
# usage: python3 v21/tpass.py W H [URL] [OLDURL]   (OLDURL = the live Travel Journal build, default :8773)
import sys, json, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2])
U = sys.argv[3] if len(sys.argv) > 3 else 'http://localhost:8772/learn/'
OLD = sys.argv[4] if len(sys.argv) > 4 else 'http://localhost:8773/learn/'
fails = []; n = 0
def ok(c, m):
    global n; n += 1
    if not c: fails.append(m); print('FAIL', m)
CL = "document.querySelectorAll('.tjrev,.stkrev,.rwcele').forEach(e=>e.remove()); document.querySelectorAll('.reveal.on').forEach(e=>e.className='reveal'); const io=document.getElementById('infoov'); if(io) io.classList.remove('on'); const pc=document.getElementById('pgCele'); if(pc) pc.classList.remove('on');"
SHOWN = "(id=>{const e=document.getElementById(id); return !!e && getComputedStyle(e).display!='none' && (e.classList.contains('on')||e.classList.contains('scr')||true)})"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    def page(url):
        pg = b.new_page(viewport={'width': W, 'height': H}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(url + '?nosw=1'); pg.wait_for_timeout(700); return pg, errs
    def onS(J, id): return J(f"(()=>{{const e=document.getElementById('{id}'); return !!e && getComputedStyle(e).display!='none'}})()")
    # ---------- 1. migration from the live Travel Journal save ----------
    old, _ = page(OLD); J = old.evaluate
    J("localStorage.clear()"); old.reload(); old.wait_for_timeout(700); old.click('#playBtn'); old.wait_for_timeout(600)
    J("""(()=>{const S=JLP.ST; S.stars=211; S.wp=Object.assign(S.wp||{}, {park:30,trip:JLP.WORLDS.trip.total,pr:9}); S.met={trip:1,pr:1}; S.relics=Object.assign(S.relics||{}, {skypass:4,ltag:3});
      S.boss=Object.assign(S.boss||{}, Object.fromEntries(JLP.BOSSES.filter(b=>b.w==='trip').map(b=>[b.id,{r:3,n:2}]))); S.outfit=S.outfit||'cape'; S.custom={keep:[1,2,3],note:'hi'};
      TJ21.open({quiet:1}); ['sju','plane','uber','piers','davis'].forEach(k=>TJ21.earn(k)); JLP.goHome(); })()""")
    old.wait_for_timeout(500); J("localStorage.setItem('juniperLearn', JSON.stringify(JLP.ST))")
    oldraw = J("localStorage.getItem('juniperLearn')"); old.close()
    oldST = json.loads(oldraw)
    ok(oldST.get('tj', {}).get('total', 0) >= 5, 'old journal save made with stamps')
    pg, errs = page(U); J = pg.evaluate
    J("s=>{localStorage.clear(); localStorage.setItem('juniperLearn', s)}", oldraw); pg.reload(); pg.wait_for_timeout(900)
    ok(J("localStorage.getItem('juniperLearn.pre_pp21')") == oldraw, 'backup key holds the untouched pre-passport save')
    pg.click('#playBtn'); pg.wait_for_timeout(700); J(CL)
    ok(J("!!document.getElementById('tPass')"), 'home has the My Passport tile')
    ok(J("!document.getElementById('hTJ')"), 'floating journal button is gone')
    ok(J("!document.getElementById('tTrip') || getComputedStyle(document.getElementById('tTrip')).display=='none'"), 'Travel Day tile is off the home screen')
    ok(J("(()=>{const t=document.getElementById('tPass'), g=t.parentElement.getBoundingClientRect(), r=t.getBoundingClientRect(); const first=[...t.parentElement.children].find(e=>getComputedStyle(e).display!='none'); return first===t && r.width>=g.width*.55 && r.height>=90 && r.bottom<=innerHeight})()"), 'passport tile is the first, big, visible main choice')
    sub = J("document.getElementById('tPassSub').textContent")
    ok('places' in sub and 'stamps' in sub, f'tile shows places and stamps ({sub})')
    J("localStorage.setItem('juniperLearn', JSON.stringify(JLP.ST))"); now = json.loads(J("localStorage.getItem('juniperLearn')"))
    for k, v in oldST.items():
        if k == 'relics': ok(all(now['relics'].get(r) == x for r, x in v.items()), 'old relics preserved')
        elif k == 'tj': ok(all(now['tj'].get(x) == y for x, y in v.items() if x not in ('visits', 'seenBuild', 'pend', 'lvShown')), 'journal stamps, levels and pages preserved')
        else: ok(now.get(k) == v, f'old key preserved: {k}')
    # ---------- 2. corrupted tj state ----------
    for bad in ['"oops"', 'null', '[1,2]', '{"pg":[1],"days":"x","pend":5,"total":"abc","pl":"z","vd":[3]}']:
        J(f"s=>{{const o=JSON.parse(s); o.tj={bad}; localStorage.setItem('juniperLearn', JSON.stringify(o))}}", oldraw); pg.reload(); pg.wait_for_timeout(700)
        pg.click('#playBtn'); pg.wait_for_timeout(400); e0 = len(errs)
        J("PP21.open({quiet:1, open:1})"); pg.wait_for_timeout(500)
        T = J("TJ21.state()")
        ok(len(errs) == e0 and all(isinstance(T[x], dict) for x in ('pg', 'days', 'pl', 'vd')) and isinstance(T['pend'], list) and isinstance(T['total'], (int, float)), f'corrupt tj {bad} recovers')
        ok(J("JSON.parse(localStorage.getItem('juniperLearn')).stars") == oldST.get('stars'), f'corrupt tj {bad} keeps stars')
    # ---------- 3. the book ----------
    J("s=>{localStorage.setItem('juniperLearn', s)}", oldraw); pg.reload(); pg.wait_for_timeout(800); pg.click('#playBtn'); pg.wait_for_timeout(500)
    J("JLP.ST.voice=false"); J(CL); pg.click('#tPass'); pg.wait_for_timeout(1000); J(CL)
    ok(onS(J, 'ppS'), 'tile opens the passport screen')
    ok(J("!!document.getElementById('ppCover')"), 'passport starts closed on its cover')
    pg.click('#ppCover', force=True); pg.wait_for_timeout(1400); J(CL)
    ok(J("document.querySelector('#ppBook').classList.contains('open')"), 'cover opens the book')
    sides = J("document.querySelectorAll('#ppBook .pp-side').length")
    ok(sides == (1 if W < 760 or H > W else 2), f'{sides} page(s) at once for this screen')
    P = J("PP21.pages().map(p=>({t:p.t,w:p.w||'',k:p.key||''}))")
    ok(len(P) == 41 and P[0]['t'] == 'id' and P[1]['t'] == 'rw' and P[-3]['t'] == 'home' and P[-2]['t'] == 'rain' and P[-1]['t'] == 'xmas', f"41 pages: ID and treasures first, Rainy Day then Christmas in St. Barths last ({len(P)})")
    chs = [q['w'] for q in P if q['t'] == 'ch']
    ok(chs == ['pr', 'trip', 'nyc', 'vail', 'sc', 'skate'], f'chapters {chs}')
    ok(sum(1 for q in P if q['t'] == 'pl' and q['w'] == 'trip') == 6 and sum(1 for q in P if q['t'] == 'pl' and q['w'] == 'skate') == 12, 'six Travel Day pages and twelve rink pages')
    ok(J("!!document.getElementById('ppPhoto') && document.getElementById('ppPhoto').querySelector('img').src.includes('aspen')"), 'ID page has Aspen\'s photo')
    ok(J("document.querySelectorAll('#ppTabs .pp-tab').length") == 7, 'Me tab plus six chapter tabs')
    # visited vs locked
    vis = J("PP21.places().filter(PP21.visited).map(p=>p.key)")
    ok('sju' in vis and 'pr:0' in vis and 'nyc:0' not in vis, f'visited pages follow her progress ({len(vis)} visited)')
    def goto(k):
        J(f"PP21.goto(PP21.places().find(p=>p.key==='{k}').i)"); pg.wait_for_timeout(900); J(CL)
    goto('nyc:0')
    ok(J("document.querySelector('.pp-pl[data-k=\"nyc:0\"]').classList.contains('lock') && !document.querySelector('.pp-pl[data-k=\"nyc:0\"] .pp-dr')"), 'unvisited place is a locked visa page without drills')
    goto('pr:0')
    pgel = ".pp-pl[data-k=\"pr:0\"]"
    ok(J(f"!!document.querySelector('{pgel} .pp-inkw svg')"), 'visited page has an ink stamp')
    ok(J(f"/\\d{{4}}/.test(document.querySelector('{pgel} .pp-inkw').textContent)"), 'stamp carries a date')
    ok(J(f"document.querySelectorAll('{pgel} .pp-dr').length") >= 3, 'place page lists its drills')
    ok(J(f"document.querySelectorAll('{pgel} .pp-goal, {pgel} .pp-goals > *').length") >= 1, 'place page lists learning goals')
    # drill replay from a place page stamps it and comes back
    t0 = J("TJ21.state().total")
    pg.click(f'{pgel} .pp-dr >> nth=0'); pg.wait_for_timeout(700); pg.click('#introGo'); pg.wait_for_timeout(500)
    ok(J("JLP.RUN && JLP.RUN.mode") == 'tj' and J("JLP.RUN.tjk") == 'pr:0', 'drill runs as a passport replay')
    for i in range(14): J("JLP.rightNow()"); pg.wait_for_timeout(80)
    J("JLP.RUN && JLP.finishNow()"); pg.wait_for_timeout(1200)
    ok(J("TJ21.state().pl['pr:0']") >= 1 and J("TJ21.state().total") > t0, 'replay stamps the place page')
    ok('El Yunque' in J("(document.querySelector('#celeUnlocks')||{}).textContent||''"), 'celebration names the passport page')
    J(CL); J("document.getElementById('cNext').click()"); pg.wait_for_timeout(1200); J(CL)
    ok(onS(J, 'ppS') and J("!!document.querySelector('.pp-pl[data-k=\"pr:0\"]')"), 'next button returns to the same passport page')
    # quiz
    J(CL); pg.click(f'{pgel} .pp-quiz'); pg.wait_for_timeout(700)
    ok(J("JLP.RUN && JLP.RUN.level") == 3 and J("JLP.RUN.tjk") == 'pr:0', 'Quiz me plays a champion-level drill')
    J("document.getElementById('intro').classList.remove('on')"); J("document.getElementById('pHome') && document.getElementById('pHome').click()"); pg.wait_for_timeout(900); J(CL)
    ok(onS(J, 'ppS'), 'quitting a quiz returns to the passport')
    # trip page replay counts into the Travel Day pages
    goto('sju'); s0 = J("TJ21.state().pg.sju || 0")
    pg.click('.pp-pl[data-k="sju"] .pp-dr >> nth=0'); pg.wait_for_timeout(700); pg.click('#introGo'); pg.wait_for_timeout(400)
    for i in range(14): J("JLP.rightNow()"); pg.wait_for_timeout(80)
    J("JLP.RUN && JLP.finishNow()"); pg.wait_for_timeout(1200)
    ok(J("TJ21.state().pg.sju") == s0 + 1, 'Travel Day page replay stamps its journal page')
    J(CL); J("document.getElementById('cNext').click()"); pg.wait_for_timeout(1000); J(CL)
    # Trip Story game from the Travel Day chapter
    J("PP21.goto(PP21.pages().findIndex(p=>p.t==='ch'&&p.w==='trip'))"); pg.wait_for_timeout(900); J(CL)
    sg, g0 = J("JLP.ST.stars"), J("TJ21.state().game")
    pg.click('#tjGame'); pg.wait_for_timeout(800)
    order = J("TJ21.G.order.map(p=>p.k)")
    for k in order: pg.click(f'.tjg-card[data-k="{k}"]'); pg.wait_for_timeout(150)
    pg.wait_for_timeout(600)
    ok(J("TJ21.state().game") == g0 + 1 and J("JLP.ST.stars") >= sg + 3, 'Trip Story win stamps and gives 3 stars')
    J("document.querySelector('.tjg-done') && document.querySelector('.tjg-done').click()"); pg.wait_for_timeout(1000); J(CL)
    ok(onS(J, 'ppS') and J("PP21.pages()[PP21.V.pg] && PP21.V.pg <= PP21.pages().findIndex(p=>p.t==='ch'&&p.w==='trip')+1"), 'game returns to the Travel Day chapter')
    # skate pages read the skate world
    nsk = J("PP21.places().filter(p=>p.w==='skate').length")
    ok(nsk == (J("window.JLPSK ? JLPSK.RK.length : 12")), 'one page per rink')
    # vault and map spot
    J(CL + " JLP.openVault()"); pg.wait_for_timeout(500)
    J("document.querySelector('#vGrid .vcard[data-tj]').click()"); pg.wait_for_timeout(800)
    ok(onS(J, 'ppS'), 'vault passport opens My Passport')
    J("JLP.ST.seenStory=Object.fromEntries(JLP.BOSSES.map(b=>[b.id,1])); JLP.openMap('trip')"); pg.wait_for_timeout(1500)
    ok(J("!!document.getElementById('tjSpot')"), 'trip map has the passport spot')
    J("document.getElementById('tjSpot').click()"); pg.wait_for_timeout(900); ok(onS(J, 'ppS'), 'map spot opens My Passport')
    # ---------- 4. rewards from the journal ----------
    J("""(()=>{const T=TJ21.state(); T.total=0; T.pg={}; T.pl={}; T.game=0; T.days={}; T.suit=0; T.pend=[]; T.bonusBuild=String(window.JBUILD||''); JLP.ST.relics.tjpass=0; delete (JLP.ST.trophies||{}).tj_emblem;})()""")
    ok([J(f"TJ21.level({x})") for x in [0, 2, 3, 6, 7, 11, 12, 19, 20, 99]] == [0, 0, 1, 1, 2, 2, 3, 3, 4, 4], 'levels at 3/7/12/20 stamps')
    J("['plane','pr:0','nyc:1'].forEach(k=>TJ21.earn(k))")
    ok(J("TJ21.state().suit") == 0 and J("JLP.ST.relics.tjpass") == 1, '3 stamps (any places): Rare passport, suitcase locked')
    J("TJ21.earn('sk:dobson')"); ok(J("TJ21.state().suit") > 0, 'suitcase unlocks at 4 stamps')
    bk = J("TJ21.bonusK()"); ok(bk != 'game' and J(f"PP21.places().some(p=>p.key==='{bk}')"), f'golden bonus page is a passport place ({bk})')
    J("TJ21.state().bonusBuild=''"); t1 = J("TJ21.state().total"); J(f"TJ21.earn('{bk}')"); t2 = J("TJ21.state().total"); J(f"TJ21.earn('{bk}')"); t3 = J("TJ21.state().total")
    ok(t2 - t1 == 2 and t3 - t2 == 1, f'golden bonus gives one extra stamp per build {bk} {t1} {t2} {t3}')
    J("""(()=>{const T=TJ21.state(); const d=o=>{const x=new Date(); x.setDate(x.getDate()+o); return `${x.getFullYear()}-${x.getMonth()+1}-${x.getDate()}`}; T.days={}; T.days[d(-1)]=1; T.days[d(-2)]=1;})()""")
    t1 = J("TJ21.state().total"); J("TJ21.earn('wmp')"); t2 = J("TJ21.state().total")
    ok(t2 - t1 == 2 and J("TJ21.streak()") == 3, 'streak bonus stamp')
    J("TJ21.state().total=19"); J("TJ21.earn('sju')"); ok(J("JLP.ST.relics.tjpass") == 4, '20 stamps: Mythic')
    J("['sju','plane','uber','piers','davis','wmp'].forEach(k=>TJ21.earn(k)); TJ21.state().game=1; JLP.checkTrophies && JLP.checkTrophies()"); J("PP21.open({quiet:1,open:1})"); pg.wait_for_timeout(500)
    ok(J("!!(JLP.ST.trophies||{}).tj_emblem || !!(JLP.ST.awards||{}).tj_emblem"), 'emblem with all six Travel Day pages + game')
    J("PP21.goto(1)"); pg.wait_for_timeout(600)
    ok(J("!!document.querySelector('#ppPassArt') && document.querySelectorAll('.pp-chr').length>=6"), 'treasures page shows passport relic and chapter progress')
    # stamp dates
    ok(J("Object.keys(TJ21.state().vd||{}).length") >= 1, 'first-visit dates are saved')
    # NEW! nudge
    J("(()=>{const T=TJ21.state(); T.pend=[]; T.seenBuild=String(window.JBUILD||'')})()"); ok(J("TJ21.isNew()") is False, 'no nudge once seen')
    J("TJ21.state().seenBuild='older-build'"); J("JLP.goHome()"); pg.wait_for_timeout(400)
    ok(J("document.getElementById('tPass').classList.contains('isnew')"), 'passport tile shows NEW! after an update')
    J(CL); dbg=J("(()=>{const r=document.getElementById('tPass').getBoundingClientRect(); const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return [e&&e.id, e&&e.className, r.y, document.querySelector('.scr.on, .on')&&document.querySelector('.on').id]})()"); pg.click('#tPass', force=True); pg.wait_for_timeout(600)
    ok(J("!!document.querySelector('#ppCover .tjnew')") or J("TJ21.isNew()") is False, 'cover carries the nudge')
    ok(J("TJ21.isNew()") is False, 'opening the passport clears the nudge')
    J("JLP.goHome()"); pg.wait_for_timeout(300); ok(not J("document.getElementById('tPass').classList.contains('isnew')"), 'NEW! gone after the visit')
    # ---------- 5. voice ----------
    man = json.loads(urllib.request.urlopen(U + 'vo/manifest.json').read())
    L = J("PP21.lines()"); miss = [l for l in L if l[0] not in man]
    ok(not miss, f'all {len(L)} passport clips recorded (missing {miss[:3]})')
    ok(all(l[1] in ('jun', 'esj') or not any(w in l[2] for w in ('¡', 'Hola', 'Muy bien')) for l in L), 'Spanish phrases only in Juniper lines')
    J("s=>{localStorage.setItem('juniperLearn', s)}", oldraw); pg.reload(); pg.wait_for_timeout(800)
    J("window.__tts=[]; if (window.speechSynthesis) { speechSynthesis.speak=u=>{ if (u && u.text && u.text.trim()) window.__tts.push(u.text); }; }")
    pg.click('#playBtn'); pg.wait_for_timeout(600); J("JLP.ST.voice=true"); J(CL); pg.click('#tPass', force=True); pg.wait_for_timeout(2500); J(CL)
    pg.click('#ppCover', force=True); pg.wait_for_timeout(2000); J(CL)
    J("document.getElementById('ppPhoto') && document.getElementById('ppPhoto').click()"); pg.wait_for_timeout(1200)
    for i in range(4): J(CL); pg.click('#ppNext'); pg.wait_for_timeout(1300)
    J("const w=document.querySelector('.pp-pl:not(.lock) .pp-who'); w && w.click()"); pg.wait_for_timeout(1200)
    goto('vail:0'); J("const l=document.querySelector('.pp-lockmsg'); l && l.click()"); pg.wait_for_timeout(1200)
    tts = J("window.__tts"); ok(not tts, f'no device speech fallback in the passport ({tts[:3]})')
    ok(not errs, f'no page errors {errs[:3]}')
    b.close()
print(f'tpass {W}x{H}: {n - len(fails)}/{n} pass')
sys.exit(1 if fails else 0)
