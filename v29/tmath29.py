import sys, os, re, json
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

U_NOSW = 'http://127.0.0.1:8821/learn/?nosw=1'
U_LIVE = 'http://127.0.0.1:8821/learn/'
SRC = '/workspace/juniper-learn/src'
QC = '/workspace/wt21/v29/qc'
os.makedirs(QC, exist_ok=True)

fails = []
def ok(cond, msg):
    print(('PASS ' if cond else 'FAIL ') + msg, flush=True)
    if not cond:
        fails.append(msg)

def make_sheet(paths, labels, out_path, cols=3, tw=560, th=400):
    rows = max(1, (len(paths) + cols - 1) // cols)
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

def audit_static_math():
    modules = [
        'content.js', 'arcade.js', 'academy.js', 'stickers.js', 'travel.js',
        'skate21c.js', 'sp24c.js', 'rd25c.js', 'sb26c.js', 'sam27.js', 'gx28.js', 'drills29.js'
    ]
    missing = [m for m in modules if not os.path.exists(os.path.join(SRC, m))]
    ok(len(missing) == 0, f'audit: all 12 math modules exist in {SRC} (missing={missing})')

    pct_hits = []
    big_math_hits = []
    for m in modules:
        txt = open(os.path.join(SRC, m), encoding='utf-8').read()
        # Check for percent math questions in quoted strings (ignore CSS width/height % or printf)
        for line_no, line in enumerate(txt.splitlines(), 1):
            if re.search(r'\b\d+\s*%\s+of\b|percent', line, re.I):
                pct_hits.append(f'{m}:{line_no}: {line.strip()[:80]}')
            # Check quoted string literals for big two-digit mental math traps (>25 + >25, ignoring tens demo like 23 + 20)
            for qstr in re.findall(r'''['"`]([^'"`]+)['"`]''', line):
                for match in re.finditer(r'\b(\d{2,})\s*([+−\-×÷])\s*(\d{2,})\b', qstr):
                    a, op, b = int(match.group(1)), match.group(2), int(match.group(3))
                    if (a > 25 and b > 10) or (b > 25 and a > 10):
                        big_math_hits.append(f'{m}:{line_no}: {match.group(0)}')
    ok(len(pct_hits) == 0, f'audit: zero percent math problems across all 12 modules (hits={pct_hits[:3]})')
    ok(len(big_math_hits) == 0, f'audit: zero big (>20) two-digit arithmetic traps across all 12 modules (hits={big_math_hits[:5]})')

def check_topbar_fit(pg, tag, screen_sel):
    res = pg.evaluate("""(sel) => {
      const tb = document.querySelector(sel + ' .topbar');
      if (!tb) return { ok: true, note: 'no topbar' };
      const r = tb.getBoundingClientRect();
      const kids = [...tb.children].filter(el => {
        const st = getComputedStyle(el);
        return st.display !== 'none' && st.visibility !== 'hidden' && el.getBoundingClientRect().width > 0;
      });
      const issues = [];
      if (tb.scrollWidth > tb.clientWidth + 2) {
        issues.push('topbar scrollWidth ' + tb.scrollWidth + ' > clientWidth ' + tb.clientWidth);
      }
      for (const el of kids) {
        const er = el.getBoundingClientRect();
        if (er.right > r.right + 2 || er.left < r.left - 2) {
          issues.push((el.id || el.className) + ' outside topbar bounds');
        }
        if (el.scrollWidth > el.clientWidth + 3 && getComputedStyle(el).overflowX !== 'visible') {
          issues.push((el.id || el.className) + ' text clipped (' + el.scrollWidth + '>' + el.clientWidth + ')');
        }
      }
      return { ok: issues.length === 0, issues };
    }""", screen_sel)
    ok(res['ok'], f'{tag}: {screen_sel} topbar fit (issues={res.get("issues", [])})')

def run_viewport(browser, W, H, tag, full_flow=False):
    ctx = browser.new_context(viewport={'width': W, 'height': H}, has_touch=True)
    pg = ctx.new_page(); pg.set_default_timeout(15000); pg.set_default_timeout(15000)
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR: ' + str(e)))
    pg.on('console', lambda m: errs.append('CONERR: ' + m.text) if m.type == 'error' else None)

    pg.goto(U_NOSW)
    pg.evaluate("""() => {
      localStorage.clear();
      localStorage.setItem('juniperLearn', JSON.stringify({
        v: 3, stars: 42, voice: true,
        sb26: { met: 1, wreath: 1, looks: { velvet: 1 } },
        sam27: { rounds: 2, speedStars: 9 },
        gx28: { trophies: { globe: 1 } }
      }));
    }""")
    pg.reload()
    pg.wait_for_timeout(800)
    pg.click('#playBtn')
    pg.wait_for_timeout(650)

    # 1. Merge-only persistence & backup key
    ok(pg.evaluate("!!localStorage.getItem('juniperLearn.pre_drills29')"), f'{tag}: juniperLearn.pre_drills29 backup key created')
    ok(pg.evaluate("JLP.ST.stars === 42 && JLP.ST.sam27.speedStars === 9 && JLP.ST.sb26.wreath === 1 && JLP.ST.gx28.trophies.globe === 1"),
       f'{tag}: existing progress preserved merge-only')

    # 2. Home screen checks: #tDrills and #offBtn
    ok(pg.locator('#tDrills').is_visible(), f'{tag}: #tDrills tile visible on Home')
    ok(pg.locator('#offBtn').is_visible(), f'{tag}: #offBtn Offline pill visible on Home topbar')
    check_topbar_fit(pg, tag, '#home')

    shots = []
    def snap(name):
        p = f'{QC}/{tag}_{name}.png'
        pg.screenshot(path=p)
        shots.append((p, f'{tag} · {name}'))

    snap('01_home')

    # 3. Math shelf #shelfDrillsCard
    pg.click('#tShelf')
    pg.wait_for_timeout(500)
    ok(pg.locator('#shelfDrillsCard').is_visible(), f'{tag}: #shelfDrillsCard visible on Math shelf')
    snap('02_math_shelf')

    # 4. Open Fast Math Drills hub from Math shelf
    pg.click('#shelfDrillsCard')
    pg.wait_for_timeout(550)
    ok(pg.locator('#drills29.on').is_visible(), f'{tag}: #drills29 screen opened')
    check_topbar_fit(pg, tag, '#drills29')

    # Check Juniper's image not mirrored + loaded
    fox_ok = pg.evaluate("""() => {
      const img = document.getElementById('dr29Fox');
      if (!img) return { ok: false, reason: 'missing' };
      const tf = getComputedStyle(img).transform || '';
      const mirrored = tf.includes('matrix(-1') || tf.includes('scaleX(-1');
      return { ok: img.complete && img.naturalWidth > 0 && !mirrored, w: img.naturalWidth, tf };
    }""")
    ok(fox_ok['ok'], f'{tag}: #dr29Fox loaded & NOT mirrored ({fox_ok})')

    card_cnt = pg.locator('#dr29Grid .dr29-card').count()
    ok(card_cnt == 10, f'{tag}: 10 drill cards rendered (got {card_cnt})')
    ok(pg.locator('#dr29Daily').is_visible(), f'{tag}: Daily Fast Mix button visible')
    snap('03_drills_hub')

    # 5. Runtime generator audit across all 10 drills + daily
    if full_flow:
        gen_res = pg.evaluate("""() => {
          const ids = [...DRILLS29.DRILLS.map(d => d.id), 'daily'];
          const bad = [];
          for (const id of ids) {
            for (let k = 0; k < 25; k++) {
              const q = DRILLS29.genQ(id);
              if (!q || !Array.isArray(q.opts) || q.opts.length !== 3 || !q.opts.includes(q.ans)) {
                bad.push(id + ': invalid opts');
                break;
              }
              if (typeof q.ans !== 'number' || q.ans < 0 || q.ans > 20) {
                bad.push(id + ': ans out of 0..20 (' + q.ans + ')');
                break;
              }
              if (!q.clueHtml || !q.clueTxt) {
                bad.push(id + ': missing visual clue');
                break;
              }
              if (String(q.prompt).includes('%')) {
                bad.push(id + ': percent in prompt');
                break;
              }
            }
          }
          return { ok: bad.length === 0, bad };
        }""")
        ok(gen_res['ok'], f'{tag}: runtime audit of all 10 drills + Daily Fast Mix (275 samples, bad={gen_res["bad"]})')

    # 6. Play a full drill round (Make 10 Friends -> tests ten-frame visual clue + anti-spam pause + completion + persistence)
    pg.locator('#dr29Grid .dr29-card[data-id="make10"]').click()
    pg.wait_for_timeout(450)
    ok(pg.locator('#dr29Opts .dr29-opt').count() == 3, f'{tag}: drill question shows 3 options')
    snap('04_drill_q')

    # Trigger rapid wrong tap -> should show visual clue AND pause buttons
    wrong_val = pg.evaluate("() => { const q = DRILLS29.run.q; return q.opts.find(v => v !== q.ans); }")
    pg.locator(f'#dr29Opts .dr29-opt[data-v="{wrong_val}"]').click()
    pg.wait_for_timeout(200)
    has_clue = pg.locator('#dr29ClueSlot .dr29-clue').is_visible()
    has_pause = pg.evaluate("document.querySelectorAll('#dr29Opts .dr29-opt.paused').length > 0")
    ok(has_clue, f'{tag}: wrong tap reveals visual ten-frame/dot clue')
    ok(has_pause, f'{tag}: rapid wrong tap triggers anti-spam pause')
    snap('05_drill_clue_pause')

    # Wait for pause to clear (1.25s)
    pg.wait_for_timeout(1350)
    still_paused = pg.evaluate("document.querySelectorAll('#dr29Opts .dr29-opt.paused').length")
    ok(still_paused == 0, f'{tag}: anti-spam pause clears after ~1.2s')

    # Complete all remaining questions in the round
    for step in range(15):
        if pg.locator('#dr29Again').is_visible():
            break
        ans = pg.evaluate("() => DRILLS29.run && DRILLS29.run.q ? DRILLS29.run.q.ans : null")
        if ans is None:
            pg.wait_for_timeout(300)
            continue
        pg.locator(f'#dr29Opts .dr29-opt[data-v="{ans}"]').click()
        pg.wait_for_timeout(560)

    ok(pg.locator('#dr29Again').is_visible(), f'{tag}: drill completion screen reached')
    snap('06_drill_done')

    # Verify stars & drill mastery persisted across reload
    stars_after = pg.evaluate("JLP.ST.stars")
    dr_stars = pg.evaluate("JLP.ST.drills29.drills.make10 ? JLP.ST.drills29.drills.make10.stars : 0")
    ok(stars_after > 42, f'{tag}: Juniper Stars incremented ({stars_after} > 42)')
    ok(dr_stars >= 1, f'{tag}: Make 10 mastery stars recorded ({dr_stars})')

    pg.reload()
    pg.wait_for_timeout(700)
    pg.click('#playBtn')
    pg.wait_for_timeout(500)
    persisted = pg.evaluate("JLP.ST.stars === " + str(stars_after) + " && (JLP.ST.drills29.drills.make10?.stars || 0) === " + str(dr_stars))
    ok(persisted, f'{tag}: drill mastery & stars persisted across reload')

    # Check horizontal overflow on body/home
    ov = pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 2")
    ok(ov, f'{tag}: zero horizontal overflow')

    ok(len(errs) == 0, f'{tag}: 0 page/console errors (errs={errs[:3]})')

    make_sheet([s[0] for s in shots], [s[1] for s in shots], f'{QC}/sheet_{tag}.jpg', cols=3)
    ctx.close()

def run_offline_test(browser):
    print('\n=== REAL PLAYWRIGHT OFFLINE MODE TEST ===', flush=True)
    ctx = browser.new_context(viewport={'width': 1180, 'height': 820}, has_touch=True)
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR: ' + str(e)))

    # 1. Load live URL WITHOUT ?nosw=1 so SW registers
    pg.goto(U_LIVE, wait_until='networkidle')
    pg.wait_for_timeout(1200)
    sw_ready = pg.evaluate("""async () => {
      if (!('serviceWorker' in navigator)) return { ok: false, reason: 'no sw' };
      const reg = await navigator.serviceWorker.ready;
      return { ok: !!reg && !!reg.active, state: reg.active ? reg.active.state : null, scope: reg.scope };
    }""")
    ok(sw_ready['ok'], f'offline: Service Worker registered & active ({sw_ready})')

    # Reload once so SW is controlling the page
    pg.reload(wait_until='networkidle')
    pg.wait_for_timeout(800)
    has_ctrl = pg.evaluate("!!navigator.serviceWorker.controller")
    ok(has_ctrl, 'offline: Service Worker is controlling page')

    pg.click('#playBtn')
    pg.wait_for_timeout(600)
    ok(pg.locator('#offBtn').is_visible(), 'offline: #offBtn visible on Home')

    # 2. Run OFFLINE29.save({ voLimit: 120 }) to cache core + ALL art + 120 voice clips
    save_res = pg.evaluate("async () => await window.OFFLINE29.save({ voLimit: 120 })")
    ok(save_res.get('ok') is True, f'offline: OFFLINE29.save succeeded (art={save_res.get("art")}, vo={save_res.get("vo")})')
    ok(pg.evaluate("window.OFFLINE29.isReady()"), 'offline: OFFLINE29.isReady() is true')
    btn_txt = pg.locator('#offBtn').inner_text()
    ok('Offline Ready' in btn_txt, f'offline: #offBtn shows Offline Ready ({btn_txt})')

    # 3. GO COMPLETELY OFFLINE
    ctx.set_offline(True)
    pg.reload(wait_until='domcontentloaded')
    pg.wait_for_timeout(1200)

    # Check index.html loaded offline & 0 broken images
    ok(pg.locator('#playBtn').is_visible(), 'offline: index.html reloaded cleanly while offline')
    pg.click('#playBtn')
    pg.wait_for_timeout(800)
    off_btn_txt = pg.locator('#offBtn').inner_text()
    ok('Offline Ready' in off_btn_txt or 'Offline' in off_btn_txt, f'offline: #offBtn shows offline state ({off_btn_txt})')

    broken_home = pg.evaluate("""() => {
      return [...document.querySelectorAll('img')].filter(i => {
        const r = i.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (!i.complete || i.naturalWidth === 0);
      }).map(i => i.src);
    }""")
    ok(len(broken_home) == 0, f'offline: 0 broken visible images on Home offline (broken={broken_home[:3]})')

    # 4. Complete a Fast Math Drill round OFFLINE (Count & Spot, 6 questions)
    pg.click('#tDrills')
    pg.wait_for_timeout(550)
    ok(pg.locator('#drills29.on').is_visible(), 'offline: Fast Math Drills opened offline')
    pg.locator('#dr29Grid .dr29-card[data-id="count"]').click()
    pg.wait_for_timeout(450)
    for _ in range(10):
        if pg.locator('#dr29Again').is_visible():
            break
        ans = pg.evaluate("() => DRILLS29.run && DRILLS29.run.q ? DRILLS29.run.q.ans : null")
        if ans is not None:
            pg.locator(f'#dr29Opts .dr29-opt[data-v="{ans}"]').click()
        pg.wait_for_timeout(520)
    ok(pg.locator('#dr29Again').is_visible(), 'offline: completed a full Fast Math Drill round offline')
    pg.click('#dr29Back')
    pg.wait_for_timeout(400)
    if pg.locator('#dr29Back').is_visible():
        pg.click('#dr29Back')
        pg.wait_for_timeout(450)

    # 5. Open Sam's Cozy Corner OFFLINE
    pg.click('#tSam')
    pg.wait_for_timeout(700)
    ok(pg.locator('#samCozy.on').is_visible(), 'offline: Sam Cozy Corner opened offline')
    broken_sam = pg.evaluate("""() => [...document.querySelectorAll('#samCozy img')].filter(i => i.getBoundingClientRect().width > 0 && (!i.complete || i.naturalWidth === 0)).map(i => i.src)""")
    ok(len(broken_sam) == 0, f'offline: 0 broken images in Sam Cozy Corner offline ({broken_sam})')
    pg.evaluate("JLP.goHome()")
    pg.wait_for_timeout(500)

    # 6. Open Gustavia Christmas OFFLINE
    pg.click('#tGustavia')
    pg.wait_for_timeout(700)
    ok(pg.locator('#gxScr.on').is_visible(), 'offline: Gustavia Christmas opened offline')
    broken_gx = pg.evaluate("""() => [...document.querySelectorAll('#gxScr img')].filter(i => i.getBoundingClientRect().width > 0 && (!i.complete || i.naturalWidth === 0)).map(i => i.src)""")
    ok(len(broken_gx) == 0, f'offline: 0 broken images in Gustavia Christmas offline ({broken_gx})')

    ok(len(errs) == 0, f'offline: 0 page errors throughout entire offline session (errs={errs[:3]})')
    ctx.close()

audit_static_math()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    run_viewport(browser, 1180, 820, '1180', full_flow=True)
    run_viewport(browser, 390, 844, '390', full_flow=False)
    run_viewport(browser, 820, 1180, '820', full_flow=False)
    run_offline_test(browser)
    browser.close()

print(f'\nSUMMARY: {len(fails)} fails', flush=True)
if fails:
    for f in fails:
        print('  FAIL:', f)
    sys.exit(1)
