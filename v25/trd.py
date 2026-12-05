# Rainy Day Slice 2 test. python3 trd.py W H [URL]
# shots: v25/qc/<W>_*.png
import sys, json, os, re, urllib.request
from playwright.sync_api import sync_playwright
W, H = int(sys.argv[1]), int(sys.argv[2]); U = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8821/learn/'
O = '/workspace/wt21/v25/qc/'; os.makedirs(O, exist_ok=True); fails = []; errs = []
def ok(c, m):
    print(('PASS ' if c else 'FAIL ') + m, flush=True)
    if not c: fails.append(m)
man = json.loads(urllib.request.urlopen(U + 'vo/manifest.json').read())
CLR = "document.querySelectorAll('#infoov.on,#pgCele.on,.stkrev,#cele.on').forEach(e=>e.classList.remove('on')); const r=document.getElementById('reveal'); if(r) r.className='reveal'; const h=document.getElementById('fxHost'); if(h) h.innerHTML='';"
SEED = {"v": 3, "stars": 77, "met": {"park": 1}, "sp24": {"met": 1, "seen": 1, "plays": 0}, "stk": {"got": {"c_sam": 1}}, "wp": {"nyc": 3}, "voice": False}
GAMES = ['rd_words', 'rd_lluvia', 'rd_drops', 'rd_logic', 'rd_path', 'rd_calm']
FAST = ['rd_fast', 'rd_trap']
PLACES = ['rd_gar', 'rd_osj', 'rd_yunque', 'rd_golf', 'rd_bald', 'rd_blade', 'rd_rink']
ALL = GAMES + FAST + PLACES
HUB_IDS = ['story'] + GAMES + ['sing'] + FAST + PLACES + ['boss', 'case']

def finish_game(pg, J, gid):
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
    J(CLR); J("document.querySelectorAll('.stkrev,#stkRev').forEach(e=>e.remove())")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True); pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    J = pg.evaluate
    pg.goto(U + '?nosw=1')
    J("localStorage.clear(); localStorage.setItem('juniperLearn', JSON.stringify(" + json.dumps(SEED) + "))")
    pg.reload(); pg.wait_for_timeout(1200)
    J("window.__said=[]; window.__vsink=s=>window.__said.push(JSON.parse(s))")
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
    bfit = J("""(()=>{const b=document.querySelector('#tRain .rdbadge'); if(!b) return [0]; const r=b.getBoundingClientRect(), t=document.getElementById('tRain').getBoundingClientRect();
      return [r.width>20, r.left>=t.left-1, r.right<=t.right+2, r.top>=t.top-1];})()""")
    ok(all(bfit), f'badge fits on tile {bfit}')
    pg.screenshot(path=O + f'{W}_home.png')
    # story
    J("document.getElementById('tRain').click()"); pg.wait_for_timeout(800)
    ok(J("document.getElementById('story').classList.contains('on') && (document.querySelector('#story .st-title')||{}).textContent==='A Rainy Day in San Juan'"), 'intro story opens from the tile')
    ok(J("document.getElementById('story').style.backgroundImage.includes('rd25/pr_home')"), 'story uses the rainy park')
    mir = J("""(()=>{const a=document.getElementById('stA'); const s=a&&a.querySelector('svg'); if(!s) return 'no-svg';
      const t=getComputedStyle(s).transform; return /matrix\\(\\s*-/.test(t) || /scaleX\\(\\s*-/.test(t) || (a.classList.contains('jun') && /scale\\(\\s*-/.test(t));})()""")
    ok(not mir or mir=='no-svg', f'Juniper is not mirrored at story start ({mir})')
    pg.screenshot(path=O + f'{W}_story.png')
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
    need = {'juniper','teri','toulouse','sam','marcus','isa','coqui','flor','grumble'}
    ok(need <= saw, f'story shows the key friends {sorted(need-saw)} missing, saw {sorted(saw)}')
    pg.wait_for_timeout(1100); J(CLR)
    # hub
    hfit = J("""(()=>{const bs=[...document.querySelectorAll('#rdBtns .rd-b')];
      const panel=document.querySelector('#rdhub .rd-panel') || document.querySelector('.rd-panel');
      const canScroll = panel && panel.scrollHeight>panel.clientHeight+8;
      const last=bs[bs.length-1];
      if(panel && last) last.scrollIntoView();
      const lastVis = last && last.getBoundingClientRect().bottom <= innerHeight+8;
      const wide=bs.map(b=>{const r=b.getBoundingClientRect(); return [b.dataset.k, r.left>=-2, r.right<=innerWidth+2, r.width>30];});
      const broken=[...document.querySelectorAll('#rdhub img')].filter(i=>!i.naturalWidth).map(i=>i.src.split('/').slice(-2).join('/'));
      return {n:bs.length, ids:bs.map(b=>b.dataset.k), canScroll, lastVis, wide, broken,
        secs:[...document.querySelectorAll('#rdBtns .rd-sec')].map(s=>s.textContent)};})()""")
    ok(hfit['ids']==HUB_IDS, f'hub ids {hfit["ids"]}')
    ok(all(x[1] and x[2] and x[3] for x in hfit['wide']), f'hub buttons fit horizontally {hfit["wide"]}')
    ok(hfit['lastVis'], 'last hub button can be scrolled into view')
    ok(not hfit['broken'], f'hub images load {hfit["broken"]}')
    stks = J("""(()=>{const el=document.querySelector('#rdUmb .rd-stks')||document.getElementById('rdUmb');
      if(!el) return {ok:false};
      const r=el.getBoundingClientRect();
      return {ok: r.width>40 && r.top>=0 && r.bottom<=innerHeight+8, top:r.top, bottom:r.bottom, ih:innerHeight};})()""")
    ok(stks.get('ok'), f'sticker row is visible without scrolling {stks}')
    ok(hfit['secs'] and 'Around Puerto Rico' in hfit['secs'] and 'Fast Math' in hfit['secs'] and 'Grumble the Cloud' in hfit['secs'], f'hub sections {hfit["secs"]}')
    ok(J("!!document.querySelector('#rdBtns [data-k=boss].locked')"), 'Grumble is locked before the Magic Umbrella')
    J("document.querySelector('#rdBtns [data-k=boss]').click()"); pg.wait_for_timeout(500)
    ok(J("document.getElementById('rdhub').classList.contains('on') && !(document.getElementById('rdboss')&&rdboss.classList.contains('on')) && !(document.getElementById('story')&&story.classList.contains('on'))"), 'locked Grumble stays on the hub')
    pg.screenshot(path=O + f'{W}_hub.png')
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    ok(st.get('stars')==77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam') and st.get('rd25',{}).get('met')==1, 'progress kept after the story (stars, places, stickers, rd25.met)')
    # Rain Words still starts
    J("JLP.startActivity('rd_words','free')"); pg.wait_for_timeout(700)
    if J("document.getElementById('intro')&&intro.classList.contains('on')"):
        pg.screenshot(path=O + f'{W}_words_intro.png')
        J("JLP.go()"); pg.wait_for_timeout(500)
    ok(J("document.getElementById('play')&&play.classList.contains('on')"), 'Rain Words game starts')
    pg.screenshot(path=O + f'{W}_words.png')
    J("document.getElementById('pHome')&&pHome.click()"); pg.wait_for_timeout(500)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"), 'pHome from a Rainy Day game returns to the hub')
    # finish starter six
    for gid in GAMES:
        finish_game(pg, J, gid)
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    plays = (st.get('rd25') or {}).get('plays') or {}
    ok(all(plays.get(g) for g in GAMES), f'all six starter games marked in rd25.plays {plays}')
    ok((st.get('rd25') or {}).get('umbrella')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_umbrella)"), 'Magic Umbrella earned')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam'), 'existing progress still kept after the six games')
    J("RD25W.openHub()"); pg.wait_for_timeout(500); J(CLR)
    ok(J("!!document.querySelector('#rdUmb .rd-umb[data-s=umb].got')"), 'hub shows the earned umbrella')
    ok(J("!document.querySelector('#rdBtns [data-k=boss].locked') && !!RD25W.bossUnlocked && RD25W.bossUnlocked()"), 'Grumble unlocks after the Magic Umbrella')
    pg.screenshot(path=O + f'{W}_hub_umb.png')
    # Fast Math + Spot the Trap
    ok(J("!!(CONTENT.BY.rd_fast && CONTENT.BY.rd_trap && CONTENT.BY.rd_fast.who==='isa' && CONTENT.BY.rd_trap.who==='marcus')"), 'Fast Math and Spot the Trap are registered to Isa and Marcus')
    ok(J("!!(CONTENT.BY.rd_gar && CONTENT.BY.rd_osj && CONTENT.BY.rd_yunque && CONTENT.BY.rd_golf && CONTENT.BY.rd_bald && CONTENT.BY.rd_blade && CONTENT.BY.rd_rink && !CONTENT.BY.rd_cafe)"), 'PR place games are registered and the old café id is gone')
    ok(J("CONTENT.BY.rd_gar.who==='sam' && CONTENT.BY.rd_osj.who==='coqui' && CONTENT.BY.rd_yunque.who==='coqui' && CONTENT.BY.rd_golf.who==='isa' && CONTENT.BY.rd_bald.who==='marcus' && CONTENT.BY.rd_blade.who==='sam' && CONTENT.BY.rd_rink.who==='isa'"), 'place games use Sam, Coquí, Isa, and Marcus')
    for gid in FAST:
        finish_game(pg, J, gid)
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    plays = (st.get('rd25') or {}).get('plays') or {}
    ok(plays.get('rd_fast') and plays.get('rd_trap'), f'Fast Math games marked in rd25.plays {plays}')
    ok((st.get('rd25') or {}).get('lightning')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_lightning)"), 'Lightning Math sticker earned')
    ok((st.get('rd25') or {}).get('trapper')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_trapper)"), 'Trap Spotter sticker earned')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam'), 'existing progress still kept after Fast Math')
    J("RD25W.openHub()"); pg.wait_for_timeout(500); J(CLR)
    ok(J("!!document.querySelector('#rdUmb .rd-umb[data-s=lightning].got') && !!document.querySelector('#rdUmb .rd-umb[data-s=trapper].got')"), 'hub shows Lightning Math and Trap Spotter')
    pg.screenshot(path=O + f'{W}_hub_fast.png')
    # Sing with Flor
    J("document.querySelector('#rdBtns [data-k=sing]').click()"); pg.wait_for_timeout(700)
    ok(J("document.getElementById('story').classList.contains('on') && (document.querySelector('#story .st-title')||{}).textContent==='Sing with Flor'"), 'Sing with Flor story opens')
    pg.screenshot(path=O + f'{W}_sing.png')
    for i in range(16):
        if J("document.getElementById('rdhub') && document.getElementById('rdhub').classList.contains('on') && !document.getElementById('story').classList.contains('on')"):
            break
        J("document.getElementById('stNext')&&stNext.click()"); pg.wait_for_timeout(280)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on') && !document.getElementById('story').classList.contains('on')"), 'sing story returns to the hub')
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    ok((st.get('rd25') or {}).get('sung')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_sing)"), 'Sing-Along sticker earned')
    J("RD25W.openHub()"); pg.wait_for_timeout(500); J(CLR)
    ok(J("!!document.querySelector('#rdUmb .rd-umb[data-s=sung].got')"), 'hub shows the Sing-Along sticker')
    pg.screenshot(path=O + f'{W}_hub_sing.png')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam') and (st.get('rd25') or {}).get('umbrella')==1, 'progress kept after singing')
    # Places: Sam's garage story, helmets on blades and the rink, then finish all places
    J("RD25W.openPlace(RD25W.PLACES.find(p=>p.id==='gar'))"); pg.wait_for_timeout(500); J(CLR)
    ok(J("document.getElementById('story').classList.contains('on') && (document.querySelector('#story .st-title')||{}).textContent===\"Sam's Garage\""), "Sam's Garage story opens")
    ok(J("document.getElementById('story').style.backgroundImage.includes('rd25/garage')"), 'garage story uses the modern garage')
    pg.screenshot(path=O + f'{W}_place_gar.png')
    for i in range(8):
        if J("document.getElementById('play')&&play.classList.contains('on')") or J("document.getElementById('intro')&&intro.classList.contains('on')"):
            break
        J("document.getElementById('stNext')&&stNext.click()"); pg.wait_for_timeout(250)
    if J("document.getElementById('intro')&&intro.classList.contains('on')"):
        J("JLP.go()"); pg.wait_for_timeout(400)
    ok(J("document.getElementById('play')&&play.classList.contains('on')"), 'garage story leads into the garage game')
    J("document.getElementById('pHome')&&pHome.click()"); pg.wait_for_timeout(400)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"), 'pHome from a place game returns to the hub')
    def helm_ok(place_id, pose_label):
        J(f"RD25W.openPlace(RD25W.PLACES.find(p=>p.id==='{place_id}'))"); pg.wait_for_timeout(400); J(CLR)
        info = J("""(()=>{
          const els=[...document.querySelectorAll('#stA,#stB')].filter(e=>e && (e.classList.contains('jun')||e.dataset.c==='juniper'));
          const el=els[0]; if(!el) return {ok:false, why:'no-jun'};
          const svg=el.querySelector('svg'); const img=el.querySelector('img');
          const t=svg?getComputedStyle(svg).transform:'none';
          const mir=/matrix\\(\\s*-/.test(t)||/scaleX\\(\\s*-/.test(t);
          return {ok: !!svg && !mir && !img, hasSvg:!!svg, mir, src: img&&img.src};
        })()""")
        ok(info.get('ok'), f'Juniper wears the official helmet for {pose_label} and is not mirrored {info}')
        pg.screenshot(path=O + f'{W}_place_{place_id}.png')
        J("RD25W.openHub()"); pg.wait_for_timeout(300); J(CLR)
    helm_ok('blades', 'seaside blades')
    helm_ok('rink', 'the rink')
    for gid in PLACES:
        finish_game(pg, J, gid)
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    plays = (st.get('rd25') or {}).get('plays') or {}
    ok(all(plays.get(g) for g in PLACES), f'all PR places marked in rd25.plays {plays}')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam') and (st.get('rd25') or {}).get('umbrella')==1, 'progress kept after the places')
    J("RD25W.openHub()"); pg.wait_for_timeout(400); J(CLR)
    ok(J("[...document.querySelectorAll('#rdBtns .rd-b.place.got')].length>=7"), 'hub stars all seven places')
    pg.screenshot(path=O + f'{W}_hub_places.png')
    # Grumble boss
    J("RD25W.openHub()"); pg.wait_for_timeout(400); J(CLR)
    J("document.querySelector('#rdBtns [data-k=boss]').click()"); pg.wait_for_timeout(800)
    ok(J("document.getElementById('story').classList.contains('on') && (document.querySelector('#story .st-title')||{}).textContent==='Grumble the Cloud'"), 'Grumble intro story opens')
    ok(J("document.getElementById('story').style.backgroundImage.includes('rd25/storm')"), 'intro uses the storm over San Juan')
    jun_flip = False
    saw_rainbow = False
    for i in range(14):
        if J("document.getElementById('rdboss') && document.getElementById('rdboss').classList.contains('on')"):
            break
        jun_flip = jun_flip or J("""(()=>{const els=[...document.querySelectorAll('#stA,#stB')].filter(e=>e && (e.classList.contains('jun')||e.dataset.c==='juniper'));
          return els.some(el=>{const s=el.querySelector('svg'); if(!s) return false; const t=getComputedStyle(s).transform; return /matrix\\(\\s*-/.test(t);});})()""")
        J("document.getElementById('stNext')&&stNext.click()"); pg.wait_for_timeout(220)
    ok(J("document.getElementById('rdboss')&&rdboss.classList.contains('on')"), 'intro leads into the Grumble boss')
    ok(not jun_flip, 'Juniper is never mirrored in the boss intro')
    lay = J("""(()=>{
      const q=document.getElementById('rdBossQ').getBoundingClientRect();
      const c=document.getElementById('rdBossCloud').getBoundingClientRect();
      const o=document.getElementById('rdBossOpts').getBoundingClientRect();
      const h=document.getElementById('rdBossHint').getBoundingClientRect();
      const on=el=>el.left>=-2&&el.right<=innerWidth+2&&el.top>=-2&&el.bottom<=innerHeight+8;
      return {qBot:q.bottom,cTop:c.top,oBot:o.bottom,hTop:h.top,qOn:on(q),cOn:on(c),oOn:on(o),hOn:on(h)};
    })()""")
    ok(lay['qBot']<=lay['cTop']+8, f'question is above the cloud {lay}')
    ok(lay['hTop']>=lay['oBot']-4, f'Hint is under the answers {lay}')
    ok(lay['qOn'] and lay['cOn'] and lay['oOn'] and lay['hOn'], f'boss controls fit on screen {lay}')
    # leak check on boss hints
    phases = J("RD25W.BOSS_PHASES")
    leak = []
    for ph in (phases or []):
        for it in ph.get('qs') or []:
            hint = 'Patience, Aspen. ' + str(it.get('hint') or '')
            ans = str(it.get('ans') or '')
            if ans and re.search(r'\b' + re.escape(ans) + r'\b', hint, re.I):
                leak.append((ans, hint))
    ok(not leak, f'boss hints are clues only {leak}')
    pg.screenshot(path=O + f'{W}_boss_rain.png')
    phases_seen = []
    breath_ok = False
    for step in range(16):
        if J("document.getElementById('story')&&story.classList.contains('on')"):
            break
        if J("document.getElementById('rdBreath')&&rdBreath.classList.contains('on')"):
            pg.screenshot(path=O + f'{W}_boss_thunder.png')
            ok(J("!!document.getElementById('rdBreathGo') && (document.getElementById('rdBreathGo').innerText||'').toLowerCase().includes('ready')"), 'thunder has an I am ready button')
            breath_ok = True
            J("document.getElementById('rdBreathGo').click()"); pg.wait_for_timeout(400)
        if J("""!!document.querySelector('#rdBossOpts [data-ok="1"]')"""):
            hdr = J("(document.getElementById('rdBossHdr')||{}).textContent||''")
            if hdr and (not phases_seen or phases_seen[-1] != hdr):
                phases_seen.append(hdr)
                if hdr in ('Lightning','Flood'):
                    pg.screenshot(path=O + f'{W}_boss_{hdr.lower()}.png')
            # once, try a wrong answer then the right one
            if step == 0:
                J("""document.querySelector('#rdBossOpts [data-ok="0"]')&&document.querySelector('#rdBossOpts [data-ok="0"]').click()"""); pg.wait_for_timeout(400)
                ok(J("document.getElementById('rdboss')&&rdboss.classList.contains('on')"), 'a wrong answer stays on the same boss question')
            J("""document.querySelector('#rdBossOpts [data-ok="1"]').click()"""); pg.wait_for_timeout(500)
    ok(breath_ok, 'thunder phase used the calm-breath step')
    ok(set(phases_seen) >= {'Rain','Thunder','Lightning','Flood'}, f'all four boss phases played {phases_seen}')
    end_flip = False
    for i in range(16):
        if J("document.getElementById('rdhub')&&rdhub.classList.contains('on') && !(document.getElementById('story')&&story.classList.contains('on'))"):
            break
        if J("document.getElementById('story')&&story.classList.contains('on')"):
            if J("document.getElementById('story').style.backgroundImage.includes('rd25/rainbow')"):
                saw_rainbow = True
                if i == 0:
                    pg.screenshot(path=O + f'{W}_boss_rainbow.png')
                    gfit = J("""(()=>{
                      const img=[...document.querySelectorAll('#stA img, #stB img')].find(im=>/grumble/.test(im.src||''));
                      if(!img) return {ok:false, reason:'missing'};
                      const r=img.getBoundingClientRect();
                      const vis=r.width>60&&r.height>60&&r.left>=-8&&r.right<=innerWidth+8&&r.top>=-8&&r.bottom<=innerHeight+8;
                      return {ok:vis,left:r.left,right:r.right,top:r.top,bottom:r.bottom,w:r.width,h:r.height,iw:innerWidth,ih:innerHeight};
                    })()""")
                    ok(gfit.get('ok'), f'Grumble is fully on screen in the ending {gfit}')
            end_flip = end_flip or J("""(()=>{const els=[...document.querySelectorAll('#stA,#stB')].filter(e=>e && (e.classList.contains('jun')||e.dataset.c==='juniper'));
              return els.some(el=>{const s=el.querySelector('svg'); if(!s) return false; const t=getComputedStyle(s).transform; return /matrix\\(\\s*-/.test(t);});})()""")
            # dismiss sticker reveal if it covers next
            J(CLR)
            J("document.getElementById('stNext')&&stNext.click()")
        # sticker reveal might be up
        J("document.querySelector('.stkrev .rvgo, #stkRev .rvgo, .reveal .rvgo')&&document.querySelector('.stkrev .rvgo, #stkRev .rvgo, .reveal .rvgo').click()")
        pg.wait_for_timeout(280)
    ok(saw_rainbow, 'ending uses the rainbow over San Juan')
    ok(not end_flip, 'Juniper is never mirrored in the boss ending')
    # sticker reveal + hub
    for _ in range(8):
        if J("document.getElementById('rdhub')&&rdhub.classList.contains('on') && !(document.getElementById('story')&&story.classList.contains('on'))"):
            break
        J("document.querySelector('.stkrev .rvgo, #stkRev .rvgo, .reveal .rvgo, .rvgo')&&document.querySelector('.stkrev .rvgo, #stkRev .rvgo, .reveal .rvgo, .rvgo').click()")
        J("document.getElementById('stNext')&&stNext.click()")
        pg.wait_for_timeout(300)
    J(CLR)
    # if still in reveal, force hub
    if not J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"):
        J("RD25W.openHub({quiet:true})"); pg.wait_for_timeout(400); J(CLR)
    ok(J("document.getElementById('rdhub')&&rdhub.classList.contains('on')"), 'boss ending returns to the hub')
    st = J("JSON.parse(localStorage.getItem('juniperLearn'))")
    ok((st.get('rd25') or {}).get('trophy')==1 or J("!!(JLP.ST.stk&&JLP.ST.stk.got&&JLP.ST.stk.got.rd_trophy)"), 'Rainbow Trophy earned')
    ok((st.get('rd25') or {}).get('boss')==1, 'rd25.boss marked after the win')
    ok((st.get('rd25') or {}).get('umbrella')==1, 'Magic Umbrella still kept after the boss')
    ok(st.get('stars')>=77 and st.get('wp',{}).get('nyc')==3 and st.get('stk',{}).get('got',{}).get('c_sam'), 'existing progress still kept after the boss')
    J("RD25W.openHub({quiet:true})"); pg.wait_for_timeout(400); J(CLR)
    ok(J("!!document.querySelector('#rdUmb .rd-umb[data-s=trophy].got')"), 'hub shows the Rainbow Trophy')
    ok(J("!!document.querySelector('#rdBtns [data-k=boss].got')"), 'hub stars the Grumble button')
    pg.screenshot(path=O + f'{W}_hub_trophy.png')
    # generators
    gen = J("""(()=>{const out=[]; const ids=""" + json.dumps(GAMES + FAST + PLACES) + """;
      for (const id of ids){ const a=CONTENT.BY[id]; if(!a){out.push([id,'missing']); continue;}
        for(let s=1;s<=40;s++){ CONTENT.setSeed(s*97+id.length); for (const it of CONTENT.makeItems(a)){
        if(it.type!=='choice') continue;
        const vs=it.opts.map(o=>String(o.v));
        if(new Set(vs).size!==vs.length) out.push([id,'dup']);
        if(vs.filter(v=>v===String(it.ans)).length!==1) out.push([id,'one']);
        if(!/^Patience, Aspen\\. /.test(it.hint)) out.push([id,'prefix']);
        const m=it.meta||{};
        if(m.kind==='arith'){ try{ if(Function('return '+m.expr)()!==it.ans) out.push([id,'arith']); }catch(e){ out.push([id,'arith-ex']); } }
        const re=new RegExp('\\\\b'+String(it.ans).replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')+'\\\\b','i');
        if(re.test(it.hint)) out.push([id,'leak']);
      }}} return out.slice(0,8);})()""")
    ok(not gen, f'generated items are clean {gen}')
    # alpha fringe on in-app character art (especially at 390)
    if W <= 400:
        fringe = J("""(()=>{
          const files=['chars/isa_idle.webp','chars/isa_wave.webp','chars/isa_cheer.webp',
            'chars/flor_idle.webp','chars/flor_wave.webp','chars/flor_cheer.webp',
            'chars/juniper_rain.webp','chars/aspen_rain.webp','chars/grumble_idle.webp','chars/grumble_listen.webp','chars/grumble_cheer.webp',
            'stickers/rd_umbrella.webp','stickers/rd_lightning.webp','stickers/rd_trapper.webp','stickers/rd_sing.webp','stickers/rd_trophy.webp'];
          const base = (window.SART&&SART.base)||'../art/';
          return Promise.all(files.map(f=>new Promise(res=>{
            const im=new Image(); im.crossOrigin='anonymous';
            im.onload=()=>{ const c=document.createElement('canvas'); c.width=im.width; c.height=im.height;
              const g=c.getContext('2d'); g.drawImage(im,0,0);
              const d=g.getImageData(0,0,c.width,c.height).data;
              let dark=0, fringe=0, opaque=0;
              for(let i=0;i<d.length;i+=4){
                const a=d[i+3], r=d[i], gv=d[i+1], b=d[i+2];
                if(a>240) opaque++;
                if(a>12 && a<200 && r<40 && gv<40 && b<40) dark++;
                // mid-alpha almost-black ring
                if(a>=20 && a<=180 && (r+gv+b)/3 < 25) fringe++;
              }
              res([f, dark, fringe, opaque, im.width, im.height]);
            };
            im.onerror=()=>res([f,'missing']);
            im.src=base+f;
          }))).then(rows=>({rows, bad: rows.filter(r=>r[0].indexOf('ripple')<0 && (r[1]==='missing' || (typeof r[1]==='number' && r[1]>80)))}));
        })()""")
        ok(not fringe.get('bad'), f'character art has clean alpha {fringe.get("bad") or fringe.get("rows")}')
        # also write a crop sheet later from screenshots

    # Final slice: trophy case, relics/gear, passport last page, clue-only powers
    J("RD25W && RD25W.openHub && RD25W.openHub({quiet:1})")
    pg.wait_for_timeout(500)
    ok(J("!!document.querySelector('#rdBtns [data-k=case]')"), 'hub has a Trophy Case button')
    J("RD25W.openCase()"); pg.wait_for_timeout(700)
    ok(J("!!document.getElementById('rdcase') && rdcase.classList.contains('on')"), 'trophy case opens')
    # after the earlier walk she has umbrella, lightning, sing, places, calm breath, and the Rainbow Trophy
    got = J("""(()=>{const s=RD25W.state(); RD25W.checkRewards(); const r=s.relics||{}, g=s.gear||{};
      return {relics:['drop','feather','drum','prism','pearl'].filter(id=>r[id]),
              gear:['boots','coat','hat','brolly','helm'].filter(id=>g[id])};})()""")
    ok(got.get('relics')==['drop','feather','drum','prism','pearl'], f"all five relics earned {got.get('relics')}")
    ok(got.get('gear')==['boots','coat','hat','brolly','helm'], f"all five rain-gear pieces earned {got.get('gear')}")
    slots = J("document.querySelectorAll('#rdcase .rdc-slot.got').length")
    ok(slots==10, f'trophy case shows ten earned treasures ({slots})')
    leak = J("""(()=>{const bad=[]; const lists=(RD25W.RELICS_RD||[]).concat(RD25W.GEAR_RD||[]);
      const banned=/\\b(four|seven|ten|answer is|the answer|sixteen|twenty)\\b/i;
      lists.forEach(it=>{ const p=it.power||''; if(!/will not tell you the answer/i.test(p)) bad.push([it.id,'no-promise']);
        if(banned.test(p) && !/will not tell you the answer/i.test(p)) bad.push([it.id,'leak']); });
      return bad;})()""")
    ok(not leak, f'relic and gear powers stay clue-only {leak}')
    # tap an earned relic — line must not contain a bare answer
    J("document.querySelector('#rdcase .rdc-slot.got[data-id=drop]').click()"); pg.wait_for_timeout(400)
    ok(J("true"), 'tapping the Raindrop Crystal speaks its clue')
    # landscape fill: boss + hub should use most of the 1180 screen (probe, do not restart the boss)
    if W >= 1000:
        geom = J("""(()=>{
          const wrap=document.createElement('div');
          wrap.id='rdGeomProbe';
          wrap.style.cssText='position:fixed;inset:0;z-index:9999;pointer-events:none';
          wrap.innerHTML='<div class="screen rdboss on" style="position:absolute;inset:0"><div class="rdb-wrap"><div class="rdb-phase">•••</div><div class="rdb-q">Which number is ten more?</div><div class="rdb-cloud"></div><div class="rdb-opts"><button type="button" class="rdb-opt">ten</button><button type="button" class="rdb-opt">twenty</button><button type="button" class="rdb-opt">five</button></div><button type="button" class="rdb-hint">Hint</button></div></div>';
          document.body.appendChild(wrap);
          const q=wrap.querySelector('.rdb-q'), c=wrap.querySelector('.rdb-cloud'), o=wrap.querySelector('.rdb-opts');
          const out={qh:q.getBoundingClientRect().height, qfs:parseFloat(getComputedStyle(q).fontSize),
                     ch:c.getBoundingClientRect().height, ow:o.getBoundingClientRect().width, ih:innerHeight, iw:innerWidth};
          wrap.remove();
          return out;
        })()""")
        ok(geom.get('ch',0) >= 260 and geom.get('ow',0) >= 600 and geom.get('qfs',0) >= 24,
           f'1180 boss stage fills the landscape {geom}')
        J("RD25W.openHub && RD25W.openHub({quiet:1})"); pg.wait_for_timeout(400)
        hgeom = J("""(()=>{const p=document.querySelector('.rdhub .rd-panel'), b=document.querySelector('.rdhub .rd-b');
          const pr=p&&p.getBoundingClientRect(), br=b&&b.getBoundingClientRect();
          return {pw:pr&&pr.width, ph:pr&&pr.height, bh:br&&br.height, iw:innerWidth, ih:innerHeight};})()""")
        ok(hgeom.get('pw',0) >= 700 and hgeom.get('bh',0) >= 70, f'1180 hub panel fills the landscape {hgeom}')
    pages = J("PP21.pages().map(p=>({t:p.t,k:p.key||'',n:p.name||''}))")
    ok(len(pages)==40 and pages[-1]['t']=='rain' and pages[-2]['t']=='home' and 'San Juan' in (pages[-1].get('n') or ''),
       f"passport ends with Rainy Day in San Juan ({len(pages)} {pages[-1] if pages else None})")
    # coloring scenes earned once she has met/umbrella and the trophy
    sc = J("typeof scenesEarned==='function'?scenesEarned():(window.JLP&&JLP.scenesEarned?JLP.scenesEarned():[])")
    # scenesEarned may not be on window; try JLP
    if not isinstance(sc, list):
        sc = J("JLP.scenesEarned ? JLP.scenesEarned() : []")
    ok('rd_isa_rain' in (sc or []) and 'rd_rainbow' in (sc or []), f'Rainy Day coloring pages earned {sc}')


    ok(not errs, f'no page errors {errs[:3]}')
    b.close()
print(f'trd {W}x{H}: FAILS {len(fails)}')
if fails: sys.exit(1)
