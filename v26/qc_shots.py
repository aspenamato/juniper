# St. Barths visual QC shots: python3 v26/qc_shots.py W H
import json, sys, os
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]); D=f'/workspace/wt21/v26/qc/shots/q{W}'; os.makedirs(D,exist_ok=True)
URL='http://127.0.0.1:8821/learn/?nosw=1'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':W,'height':H}); J=lambda s: pg.evaluate(s); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(URL); J("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1500)
    J("document.getElementById('playBtn')&&document.getElementById('playBtn').click()"); pg.wait_for_timeout(600)
    J("JLP.ST.voice=false; JLP.ST.voice=false")
    # all earned
    J("""(()=>{const s=SB26W.state(); SB26W.GAMES.concat(SB26W.FAST).forEach(g=>s.plays[g[0]]=1); SB26W.PLACES.forEach(p=>{s.plays[p.act]=1;s.places[p.id]=1}); s.met=1;s.poem=1;s.trophy=1;s.trial=1;s.wreath=1;s.fast=1;s.captain=1; SB26W.checkRewards(); s.fresh=[]; })()""")
    J("JLP.goHome&&JLP.goHome()"); pg.wait_for_timeout(500)
    t=pg.locator('#tXmas'); t.scroll_into_view_if_needed(); pg.wait_for_timeout(300); bb=t.bounding_box()
    pg.screenshot(path=f'{D}/tile.png', clip={'x':max(0,bb['x']-10),'y':max(0,bb['y']-10),'width':min(W-max(0,bb['x']-10),bb['width']+20),'height':bb['height']+20})
    J("SB26W.openHub({quiet:true})"); pg.wait_for_timeout(700); pg.screenshot(path=f'{D}/hub.png', full_page=False)
    J("document.querySelector('#sbhub .rd-panel')&&document.querySelector('#sbhub .rd-panel').scrollTo(0,9999); document.querySelector('#sbhub .rd-wrap').scrollTo(0,9999)"); pg.wait_for_timeout(300); pg.screenshot(path=f'{D}/hub_bottom.png')
    # place stories first frames
    for i,pl in enumerate(J("SB26W.PLACES.map(p=>p.id)")):
        J(f"SB26W.openPlace(SB26W.PLACES[{i}])"); pg.wait_for_timeout(700); pg.screenshot(path=f'{D}/place_{pl}.png')
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(400); pg.screenshot(path=f'{D}/place_{pl}_2.png')
        J("SB26W.openHub({quiet:true})"); pg.wait_for_timeout(300)
    J("SB26W.openPoem()"); pg.wait_for_timeout(700); J("document.getElementById('stNext').click()"); pg.wait_for_timeout(500); pg.screenshot(path=f'{D}/poem.png')
    J("SB26W.openHub({quiet:true})"); pg.wait_for_timeout(300)
    J("SB26W.openTrial()"); pg.wait_for_timeout(400)
    for k in range(6):
        if not J("document.getElementById('story').classList.contains('on')"): break
        J("document.getElementById('stNext').click()"); pg.wait_for_timeout(150)
    for _ in range(40):
        if J("document.querySelectorAll('#sbTrOpts .rdb-opt').length"): break
        pg.wait_for_timeout(100)
    pg.wait_for_timeout(400); pg.screenshot(path=f'{D}/trial.png')
    # closet with gala + 3 jewels
    J("JLP.ST.asp.on={look:'gala',neck:'sb_pearls',hand:'sb_cane',head:'sb_startiara'}")
    J("SB26W.openCloset()"); pg.wait_for_timeout(1500); pg.screenshot(path=f'{D}/closet.png')
    # Dress Up Aspen (shared screen) with St. Barths rows
    J("(typeof JLPDRESS!=='undefined')&&JLPDRESS.openAspen()"); pg.wait_for_timeout(1500); pg.screenshot(path=f'{D}/dressup.png')
    J("document.getElementById('aspCl').scrollTo(0,99999)"); pg.wait_for_timeout(400); pg.screenshot(path=f'{D}/dressup_rows.png')
    # matrix of real renders
    if W==1180:
        html=J("""(()=>{const L=['',...SB26W.LOOKS.map(l=>l.id)];const C=[[],['sb_pearls'],['sb_locket'],['sb_cane'],['sb_seaglass'],['sb_startiara'],['sb_pearls','sb_cane','sb_startiara'],['sb_locket','sb_seaglass','sb_startiara'],['a_scarf','sb_cane'],['a_visor','sb_pearls'],['a_driver','sb_locket']];
          const slot={sb_pearls:'neck',sb_locket:'neck',sb_cane:'hand',sb_seaglass:'hand',sb_startiara:'head',a_scarf:'neck',a_visor:'head',a_driver:'hand'};
          return L.map(lk=>'<div style="display:flex">'+C.map(c=>{const on={};if(lk)on.look=lk;c.forEach(i=>on[slot[i]]=i);return '<div style="width:150px;height:200px;background:#eef3fa;margin:2px">'+JLPDRESS.aspenArt(on).replace('<svg ','<svg style="width:150px;height:200px" ')+'</div>'}).join('')+'</div>').join('')})()""")
        pg.set_viewport_size({'width':1720,'height':1100})
        J(f"document.body.innerHTML={json.dumps('<div id=mx style=\"background:#fff\">')}+{json.dumps(html)}+'</div>'"); pg.wait_for_timeout(2500)
        pg.screenshot(path=f'{D}/matrix.png', full_page=True)
    print('errs',errs[:5]); b.close()
