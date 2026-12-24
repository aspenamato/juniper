import sys, os, json
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

U = 'http://127.0.0.1:8821/learn/?nosw=1'
QC = '/workspace/wt21/v28/qc'
os.makedirs(QC, exist_ok=True)

fails = []
def ok(cond, msg):
    print(('PASS ' if cond else 'FAIL ') + msg, flush=True)
    if not cond:
        fails.append(msg)

def make_sheet(paths, labels, out_path, cols=3, tw=520, th=380):
    rows = (len(paths) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * tw, rows * th), (245, 247, 252))
    dr = ImageDraw.Draw(sheet)
    for idx, (p, lbl) in enumerate(zip(paths, labels)):
        r, c = divmod(idx, cols)
        x0, y0 = c * tw, r * th
        dr.rectangle([x0 + 4, y0 + 4, x0 + tw - 4, y0 + th - 4], fill=(255, 255, 255), outline=(180, 190, 205))
        im = Image.open(p).convert('RGB')
        im.thumbnail((tw - 16, th - 36), Image.Resampling.LANCZOS)
        sheet.paste(im, (x0 + (tw - im.width) // 2, y0 + 8 + (th - 36 - im.height) // 2))
        dr.text((x0 + 12, y0 + th - 24), lbl, fill=(20, 30, 50))
    sheet.save(out_path, 'JPEG', quality=88)

def run_viewport(browser, W, H, tag, full_flow=False):
    ctx = browser.new_context(viewport={'width': W, 'height': H}, has_touch=True)
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR: ' + str(e)))
    pg.on('console', lambda m: errs.append('CONERR: ' + m.text) if m.type == 'error' else None)

    pg.goto(U)
    pg.evaluate("""() => {
      localStorage.clear();
      localStorage.setItem('juniperLearn', JSON.stringify({
        v: 3, stars: 42, voice: true,
        sb26: { met: 1, wreath: 1, looks: { velvet: 1 }, jw: { sb_pearls: 1, sb_cane: 1 } },
        sam27: { rounds: 2, speedStars: 9 }
      }));
    }""")
    pg.reload()
    pg.wait_for_timeout(900)
    pg.click('#playBtn')
    pg.wait_for_timeout(700)

    # Check backup key + merge-only persistence
    has_bak = pg.evaluate("!!localStorage.getItem('juniperLearn.pre_gx28')")
    ok(has_bak, f'{tag}: juniperLearn.pre_gx28 backup key created')
    ok(pg.evaluate("JLP.ST.stars === 42 && JLP.ST.sam27.speedStars === 9 && JLP.ST.sb26.wreath === 1"), f'{tag}: existing progress preserved')

    # Check Game Center tile
    ok(pg.locator('#tGustavia').is_visible(), f'{tag}: #tGustavia tile visible on Game Center')
    shots = []
    def snap(name):
        p = f'{QC}/{tag}_{name}.png'
        pg.screenshot(path=p)
        shots.append((p, f'{tag} · {name}'))

    snap('01_home')

    # Check St. Barths bridge
    if full_flow:
        pg.evaluate("SB26W.openHub({quiet:true})")
        pg.wait_for_timeout(350)
        ok(pg.locator('#gxSbBridge').is_visible(), f'{tag}: #gxSbBridge visible inside St. Barths hub')

    # Open Gustavia Hub
    pg.evaluate("GX28.open()")
    pg.wait_for_timeout(450)
    ok(pg.locator('#gxScr.on').is_visible(), f'{tag}: #gxScr opens cleanly')
    hdr_fit = pg.evaluate("(() => { const el = document.getElementById('gxHdr'); return el && el.scrollWidth <= el.clientWidth + 4; })()")
    ok(hdr_fit, f'{tag}: topbar header fits without clipping')
    snap('02_hub')

    # Workshop 1: Tree
    pg.click('#gxBtnTree')
    pg.wait_for_timeout(300)
    pg.click('[data-orn="cottage"]')
    pg.click('[data-orn="hibiscus"]')
    pg.click('#gxTreeSave')
    pg.wait_for_timeout(350)
    pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    snap('03_tree')
    ok(pg.evaluate("JLP.ST.gx28.tree.cottage === 1 && JLP.ST.gx28.tree.hibiscus === 1"), f'{tag}: tree ornaments saved')
    ok(pg.evaluate("!!(JLP.ST.stk && JLP.ST.stk.got && JLP.ST.stk.got['gx_tree'])"), f'{tag}: gx_tree sticker awarded')

    # Workshop 2: Snowman
    pg.evaluate("GX28.openSnowman()")
    pg.wait_for_timeout(300)
    pg.click('[data-cat="hat"][data-val="captain"]')
    pg.click('[data-cat="scarf"][data-val="teal"]')
    pg.click('#gxShades')
    pg.click('#gxSnowSave')
    pg.wait_for_timeout(350)
    pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    snap('04_snowman')
    ok(pg.evaluate("JLP.ST.gx28.snowman.hat === 'captain' && JLP.ST.gx28.snowman.shades === 1"), f'{tag}: snowman state saved')
    ok(pg.evaluate("!!(JLP.ST.stk && JLP.ST.stk.got && JLP.ST.stk.got['gx_snowman'])"), f'{tag}: gx_snowman sticker awarded')

    # Workshop 3: Cookies
    pg.evaluate("GX28.openCookies()")
    pg.wait_for_timeout(300)
    pg.click('[data-sh="starfish"]')
    pg.click('#gxBake')
    pg.wait_for_timeout(200)
    pg.click('[data-sh="boat"]')
    pg.click('#gxBake')
    pg.wait_for_timeout(350)
    pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
    snap('05_cookies')
    ok(pg.evaluate("JLP.ST.gx28.cookies.tray.length === 2"), f'{tag}: 2 cookies saved on tray')
    ok(pg.evaluate("!!(JLP.ST.stk && JLP.ST.stk.got && JLP.ST.stk.got['gx_cookie'])"), f'{tag}: gx_cookie sticker awarded')

    # Game: Word Find
    pg.evaluate("GX28.startWordFind()")
    pg.wait_for_timeout(300)
    pg.click('#gxWfClue')
    pg.wait_for_timeout(200)
    ok(pg.locator('.gx-wfc.clue').count() == 1, f'{tag}: Word Find Clocktower Chime clue highlights starting letter')
    snap('06_wordfind')
    if full_flow:
        # Solve all 3 words in the current puzzle by reading the rendered word buttons & grid
        pg.evaluate("""() => {
          const grid = [...document.querySelectorAll('.gx-wfc')].map(e => e.textContent);
          const puz = GX28.WF_PUZZLES.find(p => p.grid.every((ch, i) => ch === grid[i]));
          puz.words.forEach(wd => wd.cells.forEach(c => document.querySelector('.gx-wfc[data-i="'+c+'"]').click()));
        }""")
        pg.wait_for_timeout(900)
        pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
        ok(pg.evaluate("JLP.ST.gx28.games.wordfind >= 1"), f'{tag}: Word Find completed & counted')

    # Game: Always Fast Math (test anti-spam + voice-only toggle + finish)
    pg.evaluate("GX28.startMath('fast')")
    pg.wait_for_timeout(300)
    ok(pg.locator('.gx-qsay').count() == 0, f'{tag}: voice-only hides spoken prompt when voice=true')
    # Trigger wrong tap for anti-spam visual ten-frame clue
    pg.evaluate("""() => {
      const ans = GX28.run.qs[GX28.run.i].ans;
      const wrong = [...document.querySelectorAll('.gx-ch')].find(b => b.dataset.v !== ans);
      wrong.click();
    }""")
    pg.wait_for_timeout(250)
    ok(pg.locator('.gx-tenframe').count() >= 1, f'{tag}: Fast Math wrong tap shows visual ten-frame clue')
    snap('07_fastmath')

    if full_flow:
        # Check voice=false shows text
        pg.evaluate("JLP.ST.voice = false; GX28.startLogic()")
        pg.wait_for_timeout(300)
        ok(pg.locator('.gx-qsay').count() == 1, f'{tag}: spoken prompt shown when voice=false')
        pg.click('#gxClueBtn')
        pg.wait_for_timeout(200)
        ok(pg.locator('.gx-clue').count() == 1, f'{tag}: Fort Karl Lantern logic clue shown')
        # Solve Logic round
        for _ in range(6):
            pg.evaluate("(() => { const a = GX28.run.qs[GX28.run.i].ans; [...document.querySelectorAll('.gx-ch')].find(b => b.dataset.v === a).click(); })()")
            pg.wait_for_timeout(750)
        pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
        ok(pg.evaluate("JLP.ST.gx28.games.logic >= 1 && !!JLP.ST.gx28.relics.lantern"), f'{tag}: Logic finished & Lantern relic unlocked')

        # Solve Simple Math round
        pg.evaluate("JLP.ST.voice = true; GX28.startMath('simple')")
        pg.wait_for_timeout(250)
        for _ in range(6):
            pg.evaluate("(() => { const a = GX28.run.qs[GX28.run.i].ans; [...document.querySelectorAll('.gx-ch')].find(b => b.dataset.v === a).click(); })()")
            pg.wait_for_timeout(750)
        ok(pg.evaluate("JLP.ST.gx28.games.math >= 1 && !!JLP.ST.gx28.relics.spicejar"), f'{tag}: Simple Math finished & Spice Jar relic unlocked')

        # Solve Fast Math round
        pg.evaluate("GX28.startMath('fast')")
        pg.wait_for_timeout(250)
        for _ in range(8):
            pg.evaluate("(() => { const a = GX28.run.qs[GX28.run.i].ans; [...document.querySelectorAll('.gx-ch')].find(b => b.dataset.v === a).click(); })()")
            pg.wait_for_timeout(750)
        pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
        ok(pg.evaluate("JLP.ST.gx28.games.fast >= 1 && !!(JLP.ST.stk && JLP.ST.stk.got && JLP.ST.stk.got['gx_faststar'])"), f'{tag}: Fast Math finished & gx_faststar awarded')

        # Defeat all 3 Souvenir Bosses
        for bid in ['clocktower', 'snowglobe', 'chest']:
            pg.evaluate(f"GX28.startBoss('{bid}')")
            pg.wait_for_timeout(300)
            for _ in range(6):
                if pg.locator('#gxGoShelf').count() > 0:
                    break
                if pg.locator('#gxWfGrid').count() > 0:
                    pg.evaluate("""() => {
                      const grid = [...document.querySelectorAll('.gx-wfc')].map(e => e.textContent);
                      const puz = GX28.WF_PUZZLES.find(p => p.grid.every((ch, i) => ch === grid[i]));
                      puz.words[0].cells.forEach(c => document.querySelector('.gx-wfc[data-i="'+c+'"]').click());
                    }""")
                    pg.wait_for_timeout(900)
                else:
                    # Try choices until one gets class 'good' (deterministic boss check)
                    pg.evaluate("""() => {
                      for (const b of document.querySelectorAll('.gx-ch')) {
                        b.click();
                        if (b.classList.contains('good')) break;
                      }
                    }""")
                    pg.wait_for_timeout(800)
            pg.evaluate("document.querySelectorAll('.stkrev').forEach(e=>e.remove())")
            ok(pg.evaluate(f"!!JLP.ST.gx28.bosses['{bid}']"), f'{tag}: Boss {bid} defeated')

        ok(pg.evaluate("!!(JLP.ST.stk && JLP.ST.stk.got && JLP.ST.stk.got['gx_bosscrown'])"), f'{tag}: gx_bosscrown gold sticker awarded')
        ok(pg.evaluate("!!JLP.ST.gx28.trophies.snowglobe && !!JLP.ST.gx28.trophies.anchor && !!JLP.ST.gx28.trophies.gingeryacht"), f'{tag}: all 3 trophies unlocked')

        # Reload persistence check
        pg.reload()
        pg.wait_for_timeout(800)
        pg.click('#playBtn')
        pg.wait_for_timeout(600)
        ok(pg.evaluate("JLP.ST.gx28.tree.cottage === 1 && JLP.ST.gx28.snowman.hat === 'captain' && JLP.ST.gx28.cookies.tray.length === 2 && !!JLP.ST.gx28.bosses.chest"), f'{tag}: all workshop & boss progress persisted across reload')

    # Souvenir Shelf & Closet screenshots
    pg.evaluate("GX28.open(); GX28.openShelf()")
    pg.wait_for_timeout(350)
    snap('08_shelf')
    pg.evaluate("GX28.openCloset()")
    pg.wait_for_timeout(350)
    snap('09_closet')

    # Check zero console/page errors
    ok(len(errs) == 0, f'{tag}: 0 console/page errors (got {errs})')
    make_sheet([s[0] for s in shots], [s[1] for s in shots], f'{QC}/sheet_{tag}.jpg', cols=3, tw=520, th=380)

    # Extra Outfit x Jewelry Matrix + Juniper Outfits Sheet on iPad 1180
    if full_flow:
        m_paths, m_lbls = [], []
        combos = [
            ('redroof + clockcharm', {'look': 'gx_redroof', 'neck': 'gx_clockcharm'}, 'cape'),
            ('redroof + shellcrown', {'look': 'gx_redroof', 'head': 'gx_shellcrown'}, 'sailor'),
            ('snowshell + pearls + crown', {'look': 'gx_snowshell', 'neck': 'sb_pearls', 'head': 'gx_shellcrown'}, 'bow'),
            ('baker + clockcharm + cane', {'look': 'gx_baker', 'neck': 'gx_clockcharm', 'hand': 'sb_cane'}, 'cape'),
            ('pink dress + gx jewelry', {'neck': 'gx_clockcharm', 'head': 'gx_shellcrown'}, 'sailor'),
            ('sb velvet + gx jewelry', {'look': 'velvet', 'neck': 'gx_clockcharm', 'head': 'gx_shellcrown'}, 'bow'),
        ]
        for idx, (lbl, asp_on, jun_l) in enumerate(combos):
            pg.evaluate(f"(() => {{ JLP.ST.asp = JLP.ST.asp || {{}}; JLP.ST.asp.on = {json.dumps(asp_on)}; JLP.ST.gx28.junLook = '{jun_l}'; GX28.openCloset(); }})()")
            pg.wait_for_timeout(250)
            p = f'{QC}/combo_{idx}.png'
            pg.locator('.gx-cl-stage').screenshot(path=p)
            m_paths.append(p)
            m_lbls.append(f'{lbl} | Jun:{jun_l}')
        make_sheet(m_paths, m_lbls, f'{QC}/sheet_outfits_souvenirs.jpg', cols=3, tw=460, th=300)

    ctx.close()

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    run_viewport(b, 1180, 820, '1180', full_flow=True)
    run_viewport(b, 390, 844, '390', full_flow=False)
    run_viewport(b, 820, 1180, '820', full_flow=False)
    b.close()

print(f'TOTAL FAILS: {len(fails)}', flush=True)
if fails:
    for f in fails: print(' -', f)
    sys.exit(1)
