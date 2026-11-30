# t115u Rainbow Garden / progress tests
# usage: python3 v23/tpg.py W H [url]
import sys, json, re
from playwright.sync_api import sync_playwright

W, H = int(sys.argv[1]), int(sys.argv[2])
U = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8873/learn/?nosw=1'
if '?' not in U: U += ('&' if '?' in U else '?') + 'nosw=1' if 'nosw' not in U else ''
if 'nosw' not in U: U = U + ('&' if '?' in U else '?') + 'nosw=1'

fails, n = [], 0
def ok(c, m):
    global n; n += 1
    if not c: fails.append(m); print('FAIL', m)
    else: print('ok ', m)

BAD = re.compile(r'\b(failed|failure|weak|weakness|grade\s*[k12]|you missed|not good|wrong answers|needs review|mastered)\b', re.I)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': W, 'height': H})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    J = pg.evaluate

    # --- 1. backup + never lose an existing save ---
    pg.goto(U, wait_until='domcontentloaded')
    pg.wait_for_timeout(800)
    if pg.query_selector('#playBtn'):
        pg.click('#playBtn')
        pg.wait_for_timeout(500)
    J("()=>{localStorage.clear(); const s={v:1,stars:77,plays:{m_count:5,r_letters:3},done:8,path:4,days:{'2026-11-20':2},sound:true,voice:false}; localStorage.setItem('juniperLearn', JSON.stringify(s));}")
    pg.reload(); pg.wait_for_timeout(900)
    if pg.query_selector('#playBtn'):
        pg.click('#playBtn'); pg.wait_for_timeout(600)
    bak = J("localStorage.getItem('juniperLearn.pre_pg23')")
    ok(bool(bak), 'pre_pg23 backup key is created')
    bako = json.loads(bak) if bak else {}
    ok(bako.get('stars') == 77 and bako.get('plays', {}).get('m_count') == 5, 'backup holds the original stars and plays')
    now = json.loads(J("localStorage.getItem('juniperLearn')") or '{}')
    ok(now.get('stars') == 77, 'stars were not rewritten on migrate')
    ok(now.get('plays', {}).get('m_count') == 5 and now.get('plays', {}).get('r_letters') == 3, 'plays were not rewritten')
    ok(isinstance(now.get('pg'), dict) and now['pg'].get('seeded') == 1, 'ST.pg is merge-only and seeded')
    ok(J("!!window.PG23 && !!window.JLP"), 'PG23 and JLP are present')
    boot_errs = [e for e in errs if 'PG23' in e or 'pg23' in e or 'is not defined' in e]
    ok(len(boot_errs) == 0, 'no progress boot errors: ' + '; '.join(boot_errs[:3]))

    # --- 2. home tile, no Travel Day tile ---
    J("()=>{JLP.ST.voice=false; JLP.goHome();}")
    pg.wait_for_timeout(400)
    ok(J("!!document.getElementById('tGarden')"), 'home has the Rainbow Garden tile')
    ok(J("!document.getElementById('tTrip') || getComputedStyle(document.getElementById('tTrip')).display=='none'"), 'Travel Day tile stays off the home screen')
    pos = J("""()=>{
      const tiles=[...document.querySelector('#home .tiles').children].filter(e=>getComputedStyle(e).display!='none');
      const ids=tiles.map(e=>e.id);
      const g=document.getElementById('tGarden').getBoundingClientRect();
      return {ids, vis:g.width>40 && g.height>40 && g.bottom<=innerHeight+20, first:ids[0]||''};
    }""")
    ok(pos.get('vis'), 'Rainbow Garden tile is visible on screen')
    ok(pos.get('first') != 'tGarden' or 'tPass' not in pos.get('ids', []), 'passport stays a main choice; garden is not forced first if passport exists')
    sub = J("document.getElementById('tGardenSub') && document.getElementById('tGardenSub').textContent") or ''
    ok('glow' in sub.lower() or 'garden' in sub.lower(), f'tile subtitle is kid-friendly ({sub})')
    ok(not BAD.search(sub or ''), 'tile subtitle has no grade or weakness language')

    # --- 3. open the garden ---
    pg.click('#tGarden')
    pg.wait_for_timeout(700)
    ok(J("document.getElementById('pgS') && document.getElementById('pgS').classList.contains('on')"), 'Rainbow Garden screen opens')
    nflowers = J("document.querySelectorAll('#pgBeds .pg-fl').length")
    ok(nflowers >= 30, f'garden shows skill flowers ({nflowers})')
    txt = J("document.getElementById('pgS').innerText")
    ok(not BAD.search(txt or ''), 'garden text has no grade labels or weakness words')
    ok('Next adventure' in (txt or ''), 'garden offers a next adventure')
    ok(J("!!document.querySelector('#pgCast img.pg-ride') && !!document.querySelector('#pgCast img.pg-uni')"), 'Aspen on Marengo and the unicorn are in the garden')
    ok(J("!!document.querySelector('#pgFriends')"), 'friends row is on the garden')
    # overflow check on garden labels
    ov = J("""()=>{
      const out=[];
      const root=document.getElementById('pgS');
      root.querySelectorAll('.hdr,#pgTrail b,#pgTrail p,.pg-bed h3,.pg-fl b,.pg-fl small,.tile b').forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.width<2||r.height<2) return;
        if(el.scrollWidth>el.clientWidth+2 && getComputedStyle(el).overflow!=='visible' && getComputedStyle(el).whiteSpace==='nowrap')
          out.push({t:el.textContent.trim().slice(0,40), w:el.scrollWidth, c:el.clientWidth});
      });
      return out;
    }""")
    ok(len(ov)==0, 'garden labels fit: ' + json.dumps(ov[:4]))

    # --- 4. engine records answers without changing prior plays ---
    plays_before = J("JLP.ST.plays.m_count")
    J("""()=>{
      const ST=JLP.ST, P=PG23.state();
      // simulate two answers through the public recorder by faking a RUN
      const run = {id:'m_add10', mode:'free', hinted:false, items:[{meta:{from:'m_add10'},say:'1+1'}], i:0, got:[], relicUsed:false};
      window.__pgRunBak = window.RUN;
    }""")
    # use startActivity + rightNow
    J("()=>{PG23.openGarden({quiet:1});}")
    J("()=>{JLP.startActivity('m_add10','free');}")
    pg.wait_for_timeout(400)
    J("()=>{document.getElementById('intro') && document.getElementById('intro').classList.remove('on'); JLP.go && JLP.go();}")
    pg.wait_for_timeout(400)
    ev0 = J(" (PG23.state().ev||[]).length ")
    J("JLP.rightNow()")
    pg.wait_for_timeout(200)
    ev1 = J(" (PG23.state().ev||[]).length ")
    sk = J("PG23.state().sk.add20 || null")
    ok(ev1 > ev0, f'event log grows after a correct answer ({ev0}->{ev1})')
    ok(sk and sk.get('n',0) >= 1 and sk.get('ok',0) >= 1, f'add-within-20 skill gained evidence {sk}')
    ok(J("JLP.ST.plays.m_count") == plays_before, 'recording an answer does not rewrite an older play count')

    # --- 5. parent gate ---
    J("()=>{document.getElementById('cele') && document.getElementById('cele').classList.remove('on'); JLP.goHome();}")
    pg.wait_for_timeout(300)
    J("PG23.openGate()")
    pg.wait_for_timeout(200)
    ok(J("document.getElementById('pgGate') && document.getElementById('pgGate').classList.contains('on')"), 'grown-up gate opens')
    q = J("document.querySelector('#pgGate .pg-q') && document.querySelector('#pgGate .pg-q').textContent") or ''
    ok('+' in q, f'gate asks a math question ({q})')
    J("document.getElementById('pgGateIn').value='-1'")
    pg.click('#pgGateGo'); pg.wait_for_timeout(200)
    ok(J("document.getElementById('pgGate').classList.contains('on')"), 'wrong answer keeps the gate closed')
    # solve
    qtxt = J("document.querySelector('#pgGate .pg-q').textContent") or ''
    import re as _re
    mm = _re.search(r'(\d+)\s*\+\s*(\d+)', qtxt)
    if mm:
        pg.fill('#pgGateIn', str(int(mm.group(1))+int(mm.group(2))))
        pg.click('#pgGateGo')
        pg.wait_for_timeout(300)
    ok(bool(mm) and J("document.getElementById('pgDash') && document.getElementById('pgDash').classList.contains('on')"), 'correct answer opens the parent dashboard')
    dtxt = J("document.getElementById('pgDash').innerText") or ''
    ok('Mastered' in dtxt and 'Needs review' in dtxt, 'dashboard uses parent skill words')
    ok('Juniper Key' in dtxt, 'dashboard offers the Juniper Key')
    ok('Worksheet' in dtxt, 'dashboard allows worksheet entry')

    # --- 6. worksheet + key merge ---
    J("""()=>{
      document.getElementById('pgWsName').value='Week 1 Bonds';
      document.getElementById('pgWsOk').value='8';
      document.getElementById('pgWsN').value='10';
      document.getElementById('pgWsSk').value='bonds20';
      document.getElementById('pgWsAdd').click();
    }""")
    pg.wait_for_timeout(200)
    ok(J("PG23.state().ws.length>=1 && PG23.state().ws.slice(-1)[0].ok===8"), 'worksheet score is stored')
    # merge should never drop stars
    J("""()=>{
      const other={stars:10, plays:{m_count:1, m_skip:4}, pg:{v:1, ev:[], sk:{skip:{c:90,n:10,ok:9,miss:1,hint:0,ms:1000,last:Date.now(),box:4}}, days:{}, ch:{n:0,last:0,hist:[]}, ws:[], cele:{}, seen:1, seeded:1}};
      PG23.merge(other);
    }""")
    ok(J("JLP.ST.stars===77"), 'merge never lowers stars')
    ok(J("JLP.ST.plays.m_count===5 && JLP.ST.plays.m_skip===4"), 'merge keeps the higher play counts and unions new ones')
    ok(J("PG23.state().sk.skip && PG23.state().sk.skip.c>=80"), 'merge keeps incoming skill evidence')

    # --- 7. challenge is launchable ---
    J("()=>{document.getElementById('pgDash').classList.remove('on'); document.getElementById('pgGate').classList.remove('on');}")
    J("PG23.startChallenge()")
    pg.wait_for_timeout(600)
    intro_on = J("document.getElementById('intro') && document.getElementById('intro').classList.contains('on')")
    title = J("document.getElementById('introTitle') && document.getElementById('introTitle').textContent") or ''
    ok(intro_on and 'Challenge' in title, f'Juniper Challenge starts ({title})')

    print('errors', errs[:6])
    print(('PASS' if not fails else 'FAIL') + f' {n-len(fails)}/{n}  {W}x{H}')
    if fails:
        for f in fails: print(' -', f)
        sys.exit(1)
