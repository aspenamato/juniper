# Final Rainy Day slice QC shots. python3 v25/qc_final_shots.py
import json, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

U = 'http://127.0.0.1:8821/learn/'
O = Path('/workspace/wt21/v25/qc')
S = O / 'sheets'
S.mkdir(parents=True, exist_ok=True)

FULL = {
    "v": 3, "stars": 77, "met": {"park": 1}, "sp24": {"met": 1, "seen": 1, "plays": 0},
    "stk": {"got": {"c_sam": 1, "rd_umbrella": 1, "rd_lightning": 1, "rd_trapper": 1, "rd_sing": 1, "rd_trophy": 1}},
    "wp": {"nyc": 3}, "voice": False,
    "rd25": {
        "met": 1, "seen": 1,
        "plays": {k: 1 for k in ['rd_words','rd_lluvia','rd_drops','rd_logic','rd_path','rd_calm','rd_fast','rd_trap','rd_gar','rd_osj','rd_yunque','rd_golf','rd_bald','rd_blade','rd_rink']},
        "umbrella": 1, "lightning": 1, "trapper": 1, "sung": 1, "sungWin": 1,
        "places": {"gar": 1, "osj": 1, "yunque": 1, "golf": 1, "bald": 1, "blade": 1, "rink": 1},
        "boss": 1, "trophy": 1, "calm": 1,
        "relics": {"drop": 1, "feather": 1, "drum": 1, "prism": 1, "pearl": 1},
        "gear": {"boots": 1, "coat": 1, "hat": 1, "brolly": 1, "helm": 1}
    }
}
FRESH = {"v": 3, "stars": 77, "met": {"park": 1}, "sp24": {"met": 1, "seen": 1, "plays": 0},
         "stk": {"got": {"c_sam": 1}}, "wp": {"nyc": 3}, "voice": False}
CLR = """(()=>{document.querySelectorAll('#infoov.on,#pgCele.on,.stkrev,#cele.on,#intro.on').forEach(e=>e.classList.remove('on'));
const r=document.getElementById('reveal'); if(r) r.className='reveal';
const h=document.getElementById('fxHost'); if(h) h.innerHTML='';})()"""

def font(size):
    for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
              '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'):
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def label_sheet(paths, out, title, labels, max_w=1800):
    ims = [Image.open(p).convert('RGB') for p in paths]
    H = 420
    scaled = []
    for im in ims:
        sc = H / im.height
        scaled.append(im.resize((int(im.width * sc), H), Image.Resampling.LANCZOS))
    pad, top = 14, 52
    w = sum(i.width for i in scaled) + pad * (len(scaled) + 1)
    h = H + pad * 2 + top
    canvas = Image.new('RGB', (w, h), (252, 248, 244))
    d = ImageDraw.Draw(canvas)
    d.text((pad, 10), title, fill=(30, 50, 90), font=font(22))
    x = pad
    for i, im in enumerate(scaled):
        canvas.paste(im, (x, top))
        d.text((x, top - 18), labels[i], fill=(50, 70, 100), font=font(13))
        x += im.width + pad
    if canvas.width > max_w:
        sc = max_w / canvas.width
        canvas = canvas.resize((max_w, int(canvas.height * sc)), Image.Resampling.LANCZOS)
    canvas.save(out, quality=90, optimize=True)
    print('wrote', out, canvas.size)

def boot(pg, seed):
    J = pg.evaluate
    pg.goto(U + '?nosw=1')
    J("s=>{localStorage.clear(); localStorage.setItem('juniperLearn', s)}", json.dumps(seed))
    pg.reload(); pg.wait_for_timeout(1100)
    if J("!!document.getElementById('playBtn') && document.getElementById('start') && start.classList.contains('on')"):
        pg.click('#playBtn'); pg.wait_for_timeout(500)
    J("JLP.ST.voice=false; JLP.goHome()"); pg.wait_for_timeout(400); J(CLR)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome',
                          args=['--autoplay-policy=no-user-gesture-required'])
    for W, H in ((1180, 820), (390, 844), (820, 1180)):
        ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True)
        pg = ctx.new_page()
        J = pg.evaluate
        boot(pg, FULL)
        J("RD25W.openHub({quiet:1})"); pg.wait_for_timeout(700); J(CLR)
        # scroll case button into view on phones
        J("document.querySelector('#rdBtns [data-k=case]')?.scrollIntoView({block:'center'})")
        pg.wait_for_timeout(200)
        pg.screenshot(path=str(O / f'{W}_final_hub.png'))
        J("RD25W.openCase()"); pg.wait_for_timeout(700); J(CLR)
        pg.screenshot(path=str(O / f'{W}_final_case.png'))
        # passport last page
        J("PP21.open({quiet:1, open:1})"); pg.wait_for_timeout(800)
        J("PP21.goto(PP21.pages().find(p=>p.t==='rain').i)"); pg.wait_for_timeout(800); J(CLR)
        pg.screenshot(path=str(O / f'{W}_final_pass.png'))
        # boss question via real layout (mount + fill, do not reset progress)
        J("""(()=>{
          try { document.getElementById('ppS')&&ppS.classList.remove('on'); } catch(e){}
          try { document.getElementById('rdcase')&&rdcase.classList.remove('on'); } catch(e){}
          const el = (typeof RD25W.openBoss==='function', document.getElementById('rdboss')) || null;
        })()""")
        # walk a lightweight show: reuse openBoss internals by clicking after intro skip is messy.
        # Fill the existing/ensure boss DOM with a sample question so layout is real CSS.
        J("""(()=>{
          document.querySelectorAll('.screen.on').forEach(e=>e.classList.remove('on'));
          if (typeof RD25W.openHub==='function') {}
          // force-create boss screen the same way openBoss does, without starting a fight
          const btn = document.createElement('div');
        })()""")
        # Call the real builder by briefly opening then skipping to the first question if possible
        started = J("""(()=>{
          try {
            const s = RD25W.state();
            // do not clear trophy
            document.body.classList.remove('rd-casing');
            document.querySelectorAll('#rdcase.on,#rdhub.on,#ppS.on,#story.on').forEach(e=>e.classList.remove('on'));
            // Use openBoss only if we can skip intro: click through later in Python
            RD25W.openBoss();
            return true;
          } catch(e) { return String(e); }
        })()""")
        pg.wait_for_timeout(800)
        # if intro story is on, click through
        for _ in range(16):
            on_story = J("!!document.getElementById('story') && story.classList.contains('on')")
            on_boss = J("!!document.getElementById('rdboss') && rdboss.classList.contains('on')")
            if on_boss and not on_story:
                break
            if on_story:
                J("document.getElementById('stNext')&&stNext.click()")
                pg.wait_for_timeout(280)
            else:
                pg.wait_for_timeout(200)
        J(CLR)
        pg.screenshot(path=str(O / f'{W}_final_boss.png'))
        # restore hub after
        J("try{RD25W.openHub({quiet:1})}catch(e){}"); pg.wait_for_timeout(200)
        ctx.close()
        print('captured', W, H)

    # locked case (fresh save) at 1180 only
    ctx = b.new_context(viewport={'width': 1180, 'height': 820}, has_touch=True)
    pg = ctx.new_page()
    boot(pg, FRESH)
    J = pg.evaluate
    J("RD25W.openHub({quiet:1})"); pg.wait_for_timeout(500)
    J("RD25W.openCase()"); pg.wait_for_timeout(600); J(CLR)
    pg.screenshot(path=str(O / '1180_final_case_locked.png'))
    ctx.close()
    b.close()

# sheets
label_sheet(
    [O/'1180_final_hub.png', O/'1180_final_boss.png', O/'1180_final_case.png'],
    S/'final_1180.jpg',
    'Rainy Day final — 1180×820 landscape fill (hub, boss, trophy case)',
    ['Hub', 'Boss question', 'Trophy case'])
label_sheet(
    [O/'1180_final_boss.png', O/'820_final_boss.png', O/'390_final_boss.png'],
    S/'final_boss.jpg',
    'Grumble boss stage at 1180 / 820 / 390',
    ['1180×820 landscape', '820×1180 portrait', '390×844 phone'])
label_sheet(
    [O/'1180_final_case.png', O/'820_final_case.png', O/'390_final_case.png'],
    S/'final_case.jpg',
    'Rainy Day trophy case at three sizes',
    ['1180×820', '820×1180', '390×844'])
label_sheet(
    [O/'1180_final_pass.png', O/'820_final_pass.png', O/'390_final_pass.png'],
    S/'final_pass.jpg',
    'Passport last page — Rainy Day in San Juan',
    ['1180×820', '820×1180', '390×844'])
label_sheet(
    [O/'1180_final_hub.png', O/'820_final_hub.png', O/'390_final_hub.png'],
    S/'final_hub.jpg',
    'Rainy Day hub at three sizes (Trophy Case button)',
    ['1180×820', '820×1180', '390×844'])
# coloring contact already made; also a sheet from full color pages
from PIL import Image as I
c1=I.open('/workspace/wt21/art/pages/rd_isa_rain_color.webp').convert('RGB').resize((640,480))
l1=I.open('/workspace/wt21/art/pages/rd_isa_rain_line.png').convert('RGB').resize((640,480))
c2=I.open('/workspace/wt21/art/pages/rd_rainbow_color.webp').convert('RGB').resize((640,480))
l2=I.open('/workspace/wt21/art/pages/rd_rainbow_line.png').convert('RGB').resize((640,480))
sheet=I.new('RGB',(640*2+24,480*2+70),(252,248,244))
d=ImageDraw.Draw(sheet)
d.text((12,10),'Coloring pages — Isa and Aspen in the Rain, Grumble\'s Rainbow',fill=(30,50,90),font=font(20))
sheet.paste(l1,(8,50)); sheet.paste(c1,(8+640+8,50))
sheet.paste(l2,(8,50+480+8)); sheet.paste(c2,(8+640+8,50+480+8))
sheet.save(S/'final_color.jpg', quality=90, optimize=True)
print('wrote', S/'final_color.jpg')
print('done')
