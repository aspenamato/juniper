# Large-crop visual QC for Rainbow Garden / parent dashboard
# python3 v23/qc_pg.py
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

U = 'http://127.0.0.1:8873/learn/?nosw=1'
OUT = Path('/workspace/juniper-learn/v23/qc/pg')
OUT.mkdir(parents=True, exist_ok=True)
SIZES = [(1180,820),(390,844),(820,1180)]

SEED = '''() => {
  const ST=JLP.ST; ST.voice=false; ST.sound=false; ST.stars=240;
  const P=PG23.state();
  const glow=['count20','compare','skip','make10','shapes','letters','firstlast','cvc'];
  const grow=['add20','bonds20','sight1','rhyme','ppat','esnum'];
  const visit=['sub20','escolor','sentence'];
  const now=Date.now();
  glow.forEach((id,i)=>{ P.sk[id]={c:88,n:12,ok:11,miss:1,hint:1,ms:4000,last:now-86400000,box:4}; });
  grow.forEach((id,i)=>{ P.sk[id]={c:58,n:7,ok:5,miss:2,hint:2,ms:7000,last:now-86400000*3,box:2}; });
  visit.forEach((id,i)=>{ P.sk[id]={c:38,n:6,ok:3,miss:3,hint:2,ms:9000,last:now-86400000*25,box:1}; });
  P.ch={n:1,last:now-86400000*8,hist:[{t:now-86400000*8,ok:9,n:10}]};
  P.seen=1; P.seeded=1;
  JLP.goHome();
}'''

DISMISS = '''() => {
  document.querySelectorAll('.ic-close,#meetGo,.sk-meet .bigbtn,#serGo').forEach(b=>{try{b.click()}catch(e){}});
  document.querySelectorAll('#cele.on,.infocard,.stkrev,.meet.on,#intro.on').forEach(e=>e.classList.remove('on'));
}'''

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    for W,H in SIZES:
        tag=f'{W}x{H}'
        d=OUT/tag; d.mkdir(exist_ok=True)
        pg=b.new_page(viewport={'width':W,'height':H}, device_scale_factor=2)
        pg.goto(U, wait_until='domcontentloaded'); pg.wait_for_timeout(800)
        if pg.query_selector('#playBtn'):
            pg.click('#playBtn'); pg.wait_for_timeout(500)
        pg.evaluate(SEED); pg.wait_for_timeout(400); pg.evaluate(DISMISS); pg.wait_for_timeout(200)
        pg.screenshot(path=str(d/'01_home.png'), full_page=False)
        # crop the garden tile area + top
        pg.click('#tGarden'); pg.wait_for_timeout(1600); pg.evaluate(DISMISS)
        pg.screenshot(path=str(d/'02_garden.png'), full_page=False)
        # scroll beds
        pg.evaluate("document.querySelector('.pg-wrap') && document.querySelector('.pg-wrap').scrollTo(0, 280)")
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(d/'03_garden_beds.png'), full_page=False)
        pg.evaluate("document.querySelector('.pg-wrap') && document.querySelector('.pg-wrap').scrollTo(0, 2000)")
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(d/'04_garden_trail.png'), full_page=False)
        # dashboard
        pg.evaluate("PG23.openDash()"); pg.wait_for_timeout(400)
        pg.screenshot(path=str(d/'05_dashboard.png'), full_page=False)
        pg.evaluate("document.querySelector('#pgDash .pg-modal') && (document.querySelector('#pgDash .pg-modal').scrollTop=900)")
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(d/'06_dashboard_key.png'), full_page=False)
        # challenge intro
        pg.evaluate("document.getElementById('pgDash').classList.remove('on'); PG23.startChallenge()"); pg.wait_for_timeout(500)
        pg.screenshot(path=str(d/'07_challenge.png'), full_page=False)
        pg.close()
        print('shot', tag)
    b.close()
print('done', OUT)
