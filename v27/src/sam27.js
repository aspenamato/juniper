// ---------- v27: Sam's Big Cozy Corner — Fast Math & Solid Basics with Anti-Cheat Flashlight Clues ----------
(() => {
  // Merge-only save + one-time backup so Aspen never loses progress
  try {
    if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_sam26')) {
      localStorage.setItem('juniperLearn.pre_sam26', localStorage.getItem('juniperLearn'));
    }
  } catch (e) {}

  const S27 = () => {
    if (!ST.sam27 || typeof ST.sam27 !== 'object') ST.sam27 = {};
    const s = ST.sam27;
    if (typeof s.bestStreak !== 'number') s.bestStreak = 0;
    if (typeof s.speedStars !== 'number') s.speedStars = 0;
    if (typeof s.rounds !== 'number') s.rounds = 0;
    if (!s.modes || typeof s.modes !== 'object') s.modes = {};
    return s;
  };

  // Register Cozy Star Sam sticker on Sam's Garage sticker page
  try {
    if (!STK_PAGES.some(p => p.id === 'garage')) {
      STK_PAGES.splice(STK_PAGES.findIndex(p => p.id === 'friends'), 0, { id: 'garage', name: "Sam's Garage", short: 'Garage', c1: '#eceaf4', c2: '#c9c3de', ic: 'sm_eight' });
    }
    STK_DEF.sm_cozy_star = ['garage', 'gold', 'Cozy Star Sam'];
    if (typeof STK_EARN !== 'undefined') STK_EARN.sm_cozy_star = { t: 'sam', g: 'sam_cozy' };
    if (typeof stkHow === 'function') { const _sh27 = stkHow; stkHow = id => id === 'sm_cozy_star' ? "Finish a fast math round in Sam's Big Cozy Corner to earn this sticker!" : _sh27(id); }
    if (!STK_IDS.includes('sm_cozy_star')) STK_IDS.push('sm_cozy_star');
  } catch (e) {}

  const SAM_IMG = p => SART.base + 'chars/sam_' + p + '.webp';
  const MODES = [
    { id: 'fastmix', name: 'Fast Mix!', sub: 'All the basics', ic: '⚡', cls: 'm-mix' },
    { id: 'count',   name: 'Quick Count', sub: '1 to 10 dots', ic: '✨', cls: '' },
    { id: 'addsub',  name: 'Plus & Minus', sub: 'Easy + and −', ic: '➕', cls: '' },
    { id: 'make10',  name: 'Make 10', sub: 'Pairs to 10', ic: '🔟', cls: '' },
    { id: 'doubles', name: 'Doubles', sub: '2+2, 5+5…', ic: '🧦', cls: '' },
    { id: 'skip',    name: 'Skip Count', sub: '2s, 5s, 10s', ic: '⭐', cls: '' },
  ];

  // All spoken lines (pre-recorded & Whisper-checked via __v16lines)
  const L27 = {
    welcome: "Welcome to my big cozy corner, Aspen! Pick a fast math game!",
    tapSam: "Hi Aspen! My striped socks are warm, and my flashlight is ready!",
    trophyNeed: "Finish a cozy math round to earn my Cozy Star Trophy!",
    trophyGot: "You earned my Cozy Star Trophy, Aspen! Look how bright it shines!",
    spam: "Whoa, slow down, Aspen! Take a peek with my flashlight!",
    missAdd: "Almost! Count the glowing dots with my flashlight.",
    missSub: "Almost! Count the dots that are not crossed out.",
    missTen: "Almost! Count the empty boxes to make ten.",
    missSkip: "Almost! Hop forward one step at a time.",
    missCount: "Almost! Touch and count each glowing dot.",
    cheers: [
      "Fast and right, Aspen!",
      "Zippy math! My socks are dancing!",
      "Spot on, Aspen!",
      "Bright as my flashlight!",
      "You got it, Aspen!",
    ],
    done: "Hooray, Aspen! You lit up my whole cozy corner!",
    doneTrophy: "Hooray, Aspen! You earned my Cozy Star Trophy!",
    qCount: "How many glowing dots do you see?",
    qAdd: "Quick plus! What is the sum?",
    qSub: "Quick take away! What is left?",
    qTen: "Make ten! What number fills the frame?",
    qDbl: "Doubles! Put two the same together.",
    qSkip2: "Count by twos! What comes next?",
    qSkip5: "Count by fives! What comes next?",
    qSkip10: "Count by tens! What comes next?",
  };

  const rInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const rPick = arr => arr[Math.floor(Math.random() * arr.length)];
  const rShuf = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const makeOpts = (ans, step = 1, lo = 0) => {
    const s = new Set([ans]);
    const deltas = step > 1 ? [step, -step, 1, -1, step * 2] : [1, -1, 2, -2, 3];
    for (const d of rShuf(deltas)) {
      if (s.size >= 3) break;
      const v = ans + d;
      if (v >= lo) s.add(v);
    }
    let k = 1;
    while (s.size < 3) { s.add(ans + k++); }
    return rShuf([...s]);
  };

  const dotsHtml = (n, cls = '') => '<div class="sc-dotgrid">' + Array.from({ length: n }, () => '<span class="sc-cball ' + cls + '"></span>').join('') + '</div>';
  const twoDotsHtml = (a, b) => '<div class="sc-dotgrid">' + Array.from({ length: a }, () => '<span class="sc-cball"></span>').join('') + Array.from({ length: b }, () => '<span class="sc-cball b2"></span>').join('') + '</div>';
  const subDotsHtml = (a, b) => '<div class="sc-dotgrid">' + Array.from({ length: a }, (_, i) => '<span class="sc-cball' + (i >= a - b ? ' off' : '') + '"></span>').join('') + '</div>';
  const tfHtml = have => '<div class="sc-tf">' + Array.from({ length: 10 }, (_, i) => '<span class="sc-tfc' + (i < have ? ' on' : '') + '"></span>').join('') + '</div>';

  // Question generators — solid basics & fast math fluency!
  function genQ(mode) {
    const m = mode === 'fastmix' ? rPick(['count', 'addsub', 'addsub', 'make10', 'doubles', 'skip']) : mode;
    if (m === 'count') {
      const n = rInt(2, 10);
      return {
        kind: 'count', say: L27.qCount, ans: n, opts: makeOpts(n, 1, 1),
        vis: dotsHtml(n),
        clueHtml: dotsHtml(n),
        clueTxt: 'Count each glowing dot one by one!',
        missSay: L27.missCount,
      };
    }
    if (m === 'make10') {
      const a = rInt(1, 9), ans = 10 - a;
      const askMissing = Math.random() < 0.7;
      return {
        kind: 'make10', say: L27.qTen, ans, opts: makeOpts(ans, 1, 1),
        vis: '<div class="sc-eq">' + (askMissing ? (a + ' + <span class="sc-qmk">?</span> = 10') : ('10 − ' + a + ' = <span class="sc-qmk">?</span>')) + '</div>' + tfHtml(a),
        clueHtml: tfHtml(a),
        clueTxt: 'Count the empty boxes in the ten-frame!',
        missSay: L27.missTen,
      };
    }
    if (m === 'doubles') {
      const a = rPick([1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8]);
      const ans = a + a;
      return {
        kind: 'doubles', say: L27.qDbl, ans, opts: makeOpts(ans, 1, 2),
        vis: '<div class="sc-eq">' + a + ' + ' + a + ' = <span class="sc-qmk">?</span></div>',
        clueHtml: twoDotsHtml(a, a),
        clueTxt: 'Count both matching groups together!',
        missSay: L27.missAdd,
      };
    }
    if (m === 'skip') {
      const step = rPick([2, 2, 5, 5, 10]);
      const start = step * rInt(1, step === 10 ? 3 : 4);
      const seq = [start, start + step, start + step * 2];
      const ans = start + step * 3;
      const say = step === 2 ? L27.qSkip2 : step === 5 ? L27.qSkip5 : L27.qSkip10;
      return {
        kind: 'skip', say, ans, opts: makeOpts(ans, step, 2),
        vis: '<div class="sc-seq">' + seq.join(', ') + ', <span class="sc-qmk">?</span></div>',
        clueHtml: '<div class="sc-seq" style="font-size:20px">' + seq[2] + ' + ' + step + ' = ?</div>',
        clueTxt: 'Add ' + step + ' to ' + seq[2] + '!',
        missSay: L27.missSkip,
      };
    }
    // addsub: +1/+2/+3, -1/-2/-3, clean single-digit within 10, and easy teens like 10+4, 12-2
    const roll = Math.random();
    if (roll < 0.45) {
      // Easy addition within 10 (focus on +1, +2, +3 and clean single-digit)
      const a = rInt(1, 7), b = rInt(1, Math.min(4, 10 - a)), ans = a + b;
      return {
        kind: 'add', say: L27.qAdd, ans, opts: makeOpts(ans, 1, 1),
        vis: '<div class="sc-eq">' + a + ' + ' + b + ' = <span class="sc-qmk">?</span></div>',
        clueHtml: twoDotsHtml(a, b),
        clueTxt: 'Start at ' + a + ' and count up ' + b + ' more!',
        missSay: L27.missAdd,
      };
    } else if (roll < 0.8) {
      // Easy subtraction within 10 (-1, -2, -3, -4)
      const a = rInt(3, 10), b = rInt(1, Math.min(3, a - 1)), ans = a - b;
      return {
        kind: 'sub', say: L27.qSub, ans, opts: makeOpts(ans, 1, 0),
        vis: '<div class="sc-eq">' + a + ' − ' + b + ' = <span class="sc-qmk">?</span></div>',
        clueHtml: subDotsHtml(a, b),
        clueTxt: 'Count the glowing dots that are left!',
        missSay: L27.missSub,
      };
    } else if (roll < 0.92) {
      // Easy teen addition: 10 + n
      const b = rInt(1, 9), ans = 10 + b;
      return {
        kind: 'add', say: L27.qAdd, ans, opts: makeOpts(ans, 1, 10),
        vis: '<div class="sc-eq">10 + ' + b + ' = <span class="sc-qmk">?</span></div>',
        clueHtml: tfHtml(10) + dotsHtml(b, 'b2'),
        clueTxt: 'One full ten-frame plus ' + b + ' more!',
        missSay: L27.missAdd,
      };
    } else {
      // Easy teen subtraction: (10+b) - b or (10+b) - 1/2
      const b = rInt(2, 6), a = 10 + b, take = Math.random() < 0.5 ? b : rPick([1, 2]), ans = a - take;
      return {
        kind: 'sub', say: L27.qSub, ans, opts: makeOpts(ans, 1, 1),
        vis: '<div class="sc-eq">' + a + ' − ' + take + ' = <span class="sc-qmk">?</span></div>',
        clueHtml: subDotsHtml(a, take),
        clueTxt: 'Count back ' + take + ' from ' + a + '!',
        missSay: L27.missSub,
      };
    }
  }

  let RUN27 = null;
  let lockTimer = 0;

  function ensureScreen() {
    if ($('samCozy')) return;
    const sc = h('div', 'screen',
      '<div class="topbar">' +
        '<button class="tb" id="scBack" aria-label="Back">' + ICON.home + '</button>' +
        '<div class="hdr" id="scHdr">Sam&#39;s Big Cozy Corner</div>' +
        '<button class="tb" id="scSpeak" aria-label="Hear again">' + (ICON.speak || '🔊') + '</button>' +
        '<div class="sc-pill" id="scPill">⚡ 0</div>' +
      '</div>' +
      '<div class="sc-body" id="scBody"></div>'
    );
    sc.id = 'samCozy';
    document.body.appendChild(sc);
    $('scBack').onclick = () => {
      SND.tap(); hush(); clearTimeout(lockTimer);
      if (RUN27 && RUN27.active) { RUN27 = null; renderHub(); }
      else goHome();
    };
    $('scSpeak').onclick = () => {
      SND.tap();
      if (RUN27 && RUN27.active && RUN27.q) speak(RUN27.q.say, { ch: 'sam', who: $('scSam') });
      else speak(L27.welcome, { ch: 'sam', who: $('scSam') });
    };
  }

  function updatePill() {
    const p = $('scPill'), s = S27();
    if (p) p.textContent = '⚡ ' + s.speedStars;
  }

  function renderHub() {
    ensureScreen();
    RUN27 = null;
    updatePill();
    $('scHdr').textContent = "Sam's Big Cozy Corner";
    const s = S27(), gotTrophy = stkHas('sm_cozy_star');
    const body = $('scBody');
    body.innerHTML =
      '<div class="sc-hero">' +
        '<img id="scSam" class="sc-hero-sam" alt="Sam the spider" src="' + SAM_IMG('wave') + '">' +
        '<div class="sc-hero-txt">' +
          '<h2>Sam&#39;s Big Cozy Corner</h2>' +
          '<p>Snug fast math &amp; solid basics with Sam&#39;s flashlight!</p>' +
          '<div class="sc-stats">' +
            '<span class="sc-stat">⚡ Speed Stars: ' + s.speedStars + '</span>' +
            '<span class="sc-stat">✨ Best Streak: ' + s.bestStreak + '</span>' +
            '<span class="sc-stat">🌟 Rounds: ' + s.rounds + '</span>' +
          '</div>' +
        '</div>' +
        '<button class="sc-trophy' + (gotTrophy ? ' got' : '') + '" id="scTrophy" aria-label="Cozy Star Trophy">' +
          '<img alt="" src="' + SART.base + 'stickers/sm_cozy_star.webp">' +
        '</button>' +
      '</div>' +
      '<div class="sc-grid">' +
        MODES.map(m => '<button class="sc-mode ' + m.cls + '" data-m="' + m.id + '"><span class="sc-mi">' + m.ic + '</span><b>' + m.name + '</b><small>' + m.sub + '</small></button>').join('') +
      '</div>';
    $('scSam').onclick = () => { SND.pop(); $('scSam').classList.remove('hop'); void $('scSam').offsetWidth; $('scSam').classList.add('hop'); speak(L27.tapSam, { ch: 'sam', who: $('scSam') }); };
    $('scTrophy').onclick = () => { SND.tap(); speak(gotTrophy ? L27.trophyGot : L27.trophyNeed, { ch: 'sam', who: $('scSam') }); };
    body.querySelectorAll('.sc-mode').forEach(b => b.onclick = () => { SND.tap(); startRound(b.dataset.m); });
  }

  function startRound(modeId) {
    ensureScreen();
    clearTimeout(lockTimer);
    const mObj = MODES.find(x => x.id === modeId) || MODES[0];
    $('scHdr').textContent = mObj.name + ' · Sam';
    const qs = Array.from({ length: 8 }, () => genQ(modeId));
    RUN27 = {
      active: true, mode: modeId, qs, i: 0, totalMiss: 0,
      streak: 0, bestThis: 0, fastCount: 0, results: [],
      extraAdded: 0, q: null, qShownAt: 0, lastWrongAt: 0, qMiss: 0, locked: false,
    };
    renderQuestion();
  }

  function renderQuestion() {
    if (!RUN27 || !RUN27.active) return;
    if (RUN27.i >= RUN27.qs.length) { finishRound(); return; }
    const q = RUN27.q = RUN27.qs[RUN27.i];
    RUN27.qShownAt = Date.now();
    RUN27.lastWrongAt = 0;
    RUN27.qMiss = 0;
    RUN27.locked = false;

    const dots = RUN27.qs.map((_, idx) => {
      const r = RUN27.results[idx];
      const cls = r === 'fast' ? 'fast' : r === 'ok' ? 'ok' : (idx === RUN27.i ? 'cur' : '');
      const sym = r === 'fast' ? '⚡' : r === 'ok' ? '★' : '';
      return '<span class="sc-dot ' + cls + '">' + sym + '</span>';
    }).join('');

    const showText = ST.voice === false;
    $('scBody').innerHTML =
      '<div class="sc-play">' +
        '<div class="sc-bar">' +
          '<div class="sc-dots">' + dots + '</div>' +
          '<div class="sc-streak">✨ Streak: ' + RUN27.streak + '</div>' +
        '</div>' +
        '<div class="sc-stage" id="scStage">' +
          '<div class="sc-samwrap">' +
            '<div class="sc-beam"></div>' +
            '<img id="scSam" class="sc-samimg" alt="Sam" src="' + SAM_IMG('idle') + '">' +
          '</div>' +
          '<div class="sc-qbox">' +
            (showText ? '<div class="sc-say">' + q.say + '</div>' : '') +
            '<div class="sc-vis">' + q.vis + '</div>' +
            '<div class="sc-clue" id="scClue"><div class="sc-clue-t" id="scClueT"></div><div id="scClueV"></div></div>' +
            '<div class="sc-opts" id="scOpts">' +
              q.opts.map((v, k) => '<button class="sc-opt" data-v="' + v + '" data-k="' + k + '">' + v + '</button>').join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    $('scOpts').querySelectorAll('.sc-opt').forEach(btn => {
      btn.onclick = () => onAnswer(btn, Number(btn.dataset.v));
    });
    speak(q.say, { ch: 'sam', who: $('scSam') });
  }

  function showClue(isSpam) {
    const st = $('scStage'), sam = $('scSam'), cl = $('scClue'), ct = $('scClueT'), cv = $('scClueV');
    if (st) st.classList.add('lit');
    if (sam) sam.src = SAM_IMG('point');
    if (cl && RUN27 && RUN27.q) {
      if (ct) ct.textContent = isSpam ? "Take a peek with Sam's flashlight!" : RUN27.q.clueTxt;
      if (cv) cv.innerHTML = RUN27.q.clueHtml;
      cl.classList.add('on');
    }
  }

  function onAnswer(btn, val) {
    if (!RUN27 || !RUN27.active || RUN27.locked || btn.disabled) return;
    const now = Date.now();
    const q = RUN27.q;

    if (val === q.ans) {
      RUN27.locked = true;
      btn.classList.add('ok');
      SND.ok ? SND.ok() : SND.pop();
      const elapsed = now - RUN27.qShownAt;
      const isFast = RUN27.qMiss === 0 && elapsed <= 6000;
      if (RUN27.qMiss === 0) {
        RUN27.streak++;
        if (RUN27.streak > RUN27.bestThis) RUN27.bestThis = RUN27.streak;
      }
      if (isFast) RUN27.fastCount++;
      RUN27.results[RUN27.i] = isFast ? 'fast' : 'ok';
      const sam = $('scSam');
      if (sam) { sam.src = SAM_IMG('cheer'); sam.classList.remove('hop'); void sam.offsetWidth; sam.classList.add('hop'); }
      try { const r = btn.getBoundingClientRect(); sparkAt(r.left + r.width / 2, r.top + r.height / 2, isFast ? 14 : 8); } catch (e) {}
      if (RUN27.streak > 0 && (RUN27.streak % 2 === 1 || RUN27.i === RUN27.qs.length - 1)) {
        speak(L27.cheers[RUN27.i % L27.cheers.length], { ch: 'sam', who: sam });
      }
      lockTimer = setTimeout(() => {
        if (!RUN27 || !RUN27.active) return;
        RUN27.i++;
        renderQuestion();
      }, 650);
      return;
    }

    // Wrong answer — check anti-cheat / anti-spam-tapping!
    const sinceShown = now - RUN27.qShownAt;
    const sinceLast = RUN27.lastWrongAt ? (now - RUN27.lastWrongAt) : 9999;
    const isSpam = sinceShown < 850 || sinceLast < 700;

    RUN27.lastWrongAt = now;
    RUN27.qMiss++;
    RUN27.totalMiss++;
    RUN27.streak = 0;
    const sk = document.querySelector('#samCozy .sc-streak');
    if (sk) sk.textContent = '✨ Streak: 0';

    btn.disabled = true;
    btn.classList.add('no');
    SND.no ? SND.no() : SND.tap();
    showClue(isSpam);

    // If she eliminated 2 wrong choices (brute-force), queue a fresh similar question so guessing can't skip practice
    if (RUN27.qMiss >= 2 && RUN27.extraAdded < 2) {
      RUN27.qs.push(genQ(RUN27.mode));
      RUN27.extraAdded++;
    }

    if (isSpam) {
      RUN27.locked = true;
      const box = $('scOpts');
      if (box) box.classList.add('locked');
      speak(L27.spam, { ch: 'sam', who: $('scSam') });
      lockTimer = setTimeout(() => {
        if (!RUN27) return;
        RUN27.locked = false;
        const b2 = $('scOpts');
        if (b2) b2.classList.remove('locked');
      }, 1300);
    } else {
      speak(q.missSay, { ch: 'sam', who: $('scSam') });
    }
  }

  function finishRound() {
    if (!RUN27) return;
    const R = RUN27;
    R.active = false;
    const s = S27();
    s.rounds = (s.rounds || 0) + 1;
    s.speedStars = (s.speedStars || 0) + R.fastCount;
    if (R.bestThis > s.bestStreak) s.bestStreak = R.bestThis;
    s.modes[R.mode] = (s.modes[R.mode] || 0) + 1;
    ST.stars = (ST.stars || 0) + 5;
    let earnedNew = false;
    if ((R.totalMiss <= 2 || s.rounds >= 2) && !stkHas('sm_cozy_star')) {
      earnedNew = !!stkAward('sm_cozy_star');
      s.trophy = 1;
    }
    save();
    setStars();
    updatePill();

    $('scBody').innerHTML =
      '<div class="sc-done">' +
        '<img id="scSam" class="sc-dsam" alt="Sam cheering" src="' + SAM_IMG('cheer') + '">' +
        '<h2>Cozy Corner Complete!</h2>' +
        '<div class="sc-done-row">' +
          '<span class="sc-stat">⚡ Speed Stars: +' + R.fastCount + '</span>' +
          '<span class="sc-stat">✨ Best Streak: ' + R.bestThis + '</span>' +
          '<span class="sc-stat">⭐ +5 Juniper Stars</span>' +
        '</div>' +
        (earnedNew ? '<div class="sc-stat" style="background:#fff3c4;color:#78350f;font-size:14px">🏆 New Sticker: Cozy Star Sam!</div>' : '') +
        '<div class="sc-done-b">' +
          '<button class="sc-btn pri" id="scAgain">Play Again</button>' +
          '<button class="sc-btn sec" id="scModes">Pick a Mode</button>' +
        '</div>' +
      '</div>';

    $('scAgain').onclick = () => { SND.tap(); startRound(R.mode); };
    $('scModes').onclick = () => { SND.tap(); renderHub(); };
    speak(earnedNew ? L27.doneTrophy : L27.done, { ch: 'sam', who: $('scSam') });
    if (earnedNew) { try { stkReveal(() => {}); } catch (e) {} }
  }

  function openCozy() {
    ensureScreen();
    show('samCozy');
    renderHub();
    speak(L27.welcome, { ch: 'sam', who: $('scSam') });
  }

  // Featured Game Center tile (#tSam)
  function samTile() {
    const tiles = document.querySelector('#home .tiles');
    if (!tiles) return;
    let b = $('tSam');
    if (!b) {
      b = h('button', 'tile t-sam',
        '<span class="sambadge">Cozy</span>' +
        '<span class="tic" id="tSamIc"></span>' +
        '<b>Sam&#39;s Corner</b>' +
        '<small id="tSamSub">Fast Math</small>'
      );
      b.id = 'tSam';
      b.setAttribute('aria-label', "Sam's Big Cozy Corner fast math game");
      const after = $('tXmas') || $('tRain') || $('tGarden') || $('tSkate') || $('tPass');
      tiles.insertBefore(b, after ? after.nextSibling : tiles.firstChild);
      b.onclick = e => { SND.tap(); hush(); try { sparkAt(e.clientX, e.clientY, 10); } catch (x) {} openCozy(); };
    }
    const ic = $('tSamIc');
    if (ic) ic.innerHTML = '<img class="artui sam-ic-a" src="' + SAM_IMG('wave') + '" alt=""><img class="artui sam-ic-b" src="' + SART.base + 'stickers/sm_cozy_star.webp" alt="">';
    const sub = $('tSamSub'), s = S27();
    if (sub) sub.textContent = s.speedStars > 0 ? ('⚡ ' + s.speedStars + ' stars') : 'Fast Math';
  }

  const _gh27 = goHome;
  goHome = function (...a) {
    clearTimeout(lockTimer);
    RUN27 = null;
    const r = _gh27.apply(this, a);
    try { samTile(); } catch (e) {}
    return r;
  };
  try { samTile(); } catch (e) {}

  // Register every spoken line for VO harvesting & Whisper QC
  const _vl27 = window.__v16lines;
  window.__v16lines = (add, gen, N) => {
    if (_vl27) _vl27(add, gen, N);
    [
      L27.welcome, L27.tapSam, L27.trophyNeed, L27.trophyGot, L27.spam,
      L27.missAdd, L27.missSub, L27.missTen, L27.missSkip, L27.missCount,
      L27.done, L27.doneTrophy, "Finish a fast math round in Sam's Big Cozy Corner to earn this sticker!",
      L27.qCount, L27.qAdd, L27.qSub, L27.qTen, L27.qDbl,
      L27.qSkip2, L27.qSkip5, L27.qSkip10,
      ...L27.cheers
    ].forEach(t => add(t, 'sam'));
  };

  window.SAM27 = { open: openCozy, startRound, genQ, state: S27, MODES, L27, get run() { return RUN27; } };
})();
