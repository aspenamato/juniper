# v27 Sam's Big Cozy Corner + Eased Math automated test & QC shots: python3 v27/tsam27.py W H [URL]
import json, sys, os
from playwright.sync_api import sync_playwright

W, H = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (1180, 820)
URL = sys.argv[3] if len(sys.argv) > 3 else 'http://127.0.0.1:8821/learn/?nosw=1'
SH = f'/workspace/wt21/v27/qc/{W}'
os.makedirs(SH, exist_ok=True)
F = []
errs = []

def ok(c, m):
    if not c:
        F.append(m)
        print('FAIL:', m, flush=True)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True)
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
    J = lambda s: pg.evaluate(s)

    pg.goto(URL)
    pg.wait_for_timeout(600)

    # 1) Merge-only persistence + backup key juniperLearn.pre_sam26
    OLD = {'stars': 77, 'plays': {'m_add10': 2}, 'stickers': ['c_sam'], 'voice': True}
    J("localStorage.clear()")
    J(f"localStorage.setItem('juniperLearn', JSON.stringify({json.dumps(OLD)}))")
    pg.reload()
    pg.wait_for_timeout(1200)
    bk = J("localStorage.getItem('juniperLearn.pre_sam26')")
    ok(bk and json.loads(bk).get('stars') == 77, 'backup key pre_sam26 holds old save')
    ok(J("JLP.ST.stars === 77"), 'old stars preserved')

    try:
        J("document.getElementById('playBtn') && document.getElementById('playBtn').click()")
    except Exception:
        pass
    pg.wait_for_timeout(500)

    # 2) Home Game Center tile #tSam visible & fits cleanly
    ok(J("!!document.getElementById('tSam')"), 'home tile #tSam exists')
    J("document.getElementById('tSam').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(200)
    pg.screenshot(path=f'{SH}/01_home_tile.png')

    # 3) Open Sam's Big Cozy Corner hub
    J("document.getElementById('tSam').click()")
    pg.wait_for_timeout(500)
    ok(J("document.getElementById('samCozy').classList.contains('on')"), '#samCozy screen active')
    ok(J("document.querySelectorAll('#samCozy .sc-mode').length === 6"), '6 mode buttons rendered')
    # Check banner & mode text fit (no horizontal overflow)
    fit_bad = J("""(() => {
      const bad = [];
      const hdr = document.querySelector('#samCozy .topbar .hdr');
      if (hdr && hdr.scrollWidth > hdr.clientWidth + 2) bad.push('hdr overflow');
      document.querySelectorAll('#samCozy .sc-mode').forEach(b => {
        if (b.scrollWidth > b.clientWidth + 3) bad.push('mode overflow: ' + b.textContent);
      });
      return bad;
    })()""")
    ok(not fit_bad, 'hub text fit: ' + str(fit_bad))
    pg.screenshot(path=f'{SH}/02_cozy_hub.png')

    # 4) Voice-only check: ST.voice=true hides .sc-say; ST.voice=false shows .sc-say
    J("JLP.ST.voice = true; SAM27.startRound('fastmix')")
    pg.wait_for_timeout(250)
    ok(J("!document.querySelector('#samCozy .sc-say')"), 'voice=true hides spoken prompt text')
    pg.screenshot(path=f'{SH}/03_cozy_play.png')

    # 5) Anti-cheat / anti-spam-tap check: immediate wrong tap (< 850ms) triggers lock + flashlight clue!
    spam_res = J("""(() => {
      const q = SAM27.run.q;
      const wrongBtn = [...document.querySelectorAll('#scOpts .sc-opt')].find(b => Number(b.dataset.v) !== q.ans);
      wrongBtn.click();
      return {
        locked: document.getElementById('scOpts').classList.contains('locked'),
        lit: document.getElementById('scStage').classList.contains('lit'),
        clueOn: document.getElementById('scClue').classList.contains('on'),
        streak: SAM27.run.streak,
      };
    })()""")
    ok(spam_res['locked'] and spam_res['lit'] and spam_res['clueOn'] and spam_res['streak'] == 0,
       'anti-spam lock + flashlight clue + streak reset: ' + str(spam_res))
    pg.screenshot(path=f'{SH}/04_cozy_clue.png')
    pg.wait_for_timeout(1450)
    ok(J("!document.getElementById('scOpts').classList.contains('locked')"), 'lock releases after 1.3s pause')

    # Second wrong tap (brute-force elimination) adds a replacement question
    qlen_before = J("SAM27.run.qs.length")
    J("""(() => {
      const q = SAM27.run.q;
      const wrongBtn = [...document.querySelectorAll('#scOpts .sc-opt:not(:disabled)')].find(b => Number(b.dataset.v) !== q.ans);
      if (wrongBtn) wrongBtn.click();
    })()""")
    pg.wait_for_timeout(1450)
    qlen_after = J("SAM27.run.qs.length")
    ok(qlen_after == qlen_before + 1, f'brute-force adds replacement Q ({qlen_before} -> {qlen_after})')

    # 6) Complete a clean round to verify Speed Stars + Cozy Star Sam sticker!
    J("JLP.ST.voice = false; SAM27.startRound('make10')")
    pg.wait_for_timeout(200)
    ok(J("!!document.querySelector('#samCozy .sc-say')"), 'voice=false shows spoken prompt text')
    for step in range(8):
        J("""(() => {
          const q = SAM27.run.q;
          const okBtn = [...document.querySelectorAll('#scOpts .sc-opt')].find(b => Number(b.dataset.v) === q.ans);
          if (okBtn) okBtn.click();
        })()""")
        pg.wait_for_timeout(750)
    pg.wait_for_timeout(400)
    # Remove sticker reveal overlay if up so we can screenshot done card
    pg.screenshot(path=f'{SH}/05_cozy_done.png')
    J("document.querySelectorAll('.stkrev').forEach(e => e.remove())")
    ok(J("JLP.ST.sam27.rounds >= 1 && JLP.ST.sam27.speedStars >= 1"), 'rounds & speedStars saved')
    ok(J("JLP.ST.stars === 82"), 'earned +5 Juniper stars (77 -> 82)')
    ok(J("JLP.ST.stk && JLP.ST.stk.got && !!JLP.ST.stk.got.sm_cozy_star"), 'sm_cozy_star sticker awarded')

    # 7) Audit eased math across Juniper Learn!
    math_bad = J("""(() => {
      const bad = [];
      const C = JLP.C;
      // Check SAM27 generators across all 6 modes
      ['fastmix','count','addsub','make10','doubles','skip'].forEach(m => {
        for (let i = 0; i < 40; i++) {
          const q = SAM27.genQ(m);
          if (new Set(q.opts).size !== 3 || !q.opts.includes(q.ans)) bad.push('sam27 bad opts ' + m);
          if (q.kind !== 'skip' && q.ans > 20) bad.push('sam27 ans>20: ' + m + '=' + q.ans);
        }
      });
      // Check main path math caps
      const caps = { m_add10: 10, m_add20: 15, m_sub10: 10, m_sub20: 15, m_doubles: 16, m_missing: 12, m_sprint: 11 };
      Object.entries(caps).forEach(([id, cap]) => {
        const a = C.A.find(x => x.id === id);
        if (!a) { bad.push('missing ' + id); return; }
        for (let s = 1; s <= 25; s++) {
          C.setSeed(s * 73);
          (C.makeItems(a) || []).forEach(it => {
            if (typeof it.ans === 'number' && it.ans > cap) bad.push(id + ' ans=' + it.ans + '>' + cap);
          });
        }
      });
      // Check rd_fast, sb_fast, sb_harbor: no percents & friendly numbers
      ['rd_fast', 'sb_fast', 'sb_harbor'].forEach(id => {
        const a = C.A.find(x => x.id === id);
        for (let s = 1; s <= 30; s++) {
          C.setSeed(s * 97);
          (C.makeItems(a) || []).forEach(it => {
            const txt = (it.say || '') + ' ' + (it.prompt || '');
            if (/%|percent/i.test(txt)) bad.push(id + ' has percent: ' + txt.slice(0, 60));
            if (typeof it.ans === 'number' && it.ans > 60) bad.push(id + ' huge ans=' + it.ans);
          });
        }
      });
      return [...new Set(bad)];
    })()""")
    ok(not math_bad, 'eased math invariants: ' + str(math_bad[:10]))
    ok(not errs, 'console/page errors: ' + str(errs[:6]))

    b.close()

print(f'RESULT {W}x{H}: {"PASS" if not F else "FAIL"} ({len(F)} fails, {len(errs)} errs)')
sys.exit(0 if not F else 1)
