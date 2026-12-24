// ---------- v28: Gustavia, St. Barths Special Edition Christmas Event (gx28) ----------
// Merge-only state ST.gx28 with one-time backup key juniperLearn.pre_gx28.
// Workshops: Gustavia Christmas Tree, Gustavia Snowman, Gustavia Christmas Cookies.
// Games: Gustavia Logic, Simple Math, St. Barths Word Find, Always Fast Math, and 3 St. Barths Souvenir Bosses.
// Unique St. Barths rewards for BOTH Aspen and Juniper: dresses, jewelry, Juniper outfits, stickers, trophies, magic items & relics.
(() => {
  try {
    if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_gx28')) {
      localStorage.setItem('juniperLearn.pre_gx28', localStorage.getItem('juniperLearn'));
    }
  } catch (e) {}

  const S28 = () => {
    const d = {
      seen: 0,
      tree: { star: 1, lights: 1, garland: 0, shell: 1, cottage: 0, cane: 0, hibiscus: 0, anchor: 0 },
      snowman: { hat: 'santa', scarf: 'red', nose: 'carrot', buttons: 'shells', prop: 'lantern', shades: 0 },
      cookies: { shape: 'tree', icing: '#e11d48', sprinkles: 'gold', topper: 'star', tray: [] },
      junLook: '',
      games: { logic: 0, math: 0, wordfind: 0, fast: 0 },
      fastStars: 0,
      fastStreak: 0,
      bosses: { clocktower: 0, snowglobe: 0, chest: 0 },
      looks: {},
      jw: {},
      junOutfits: {},
      trophies: {},
      relics: {},
    };
    ST.gx28 = Object.assign(d, ST.gx28 && typeof ST.gx28 === 'object' && !Array.isArray(ST.gx28) ? ST.gx28 : {});
    if (!ST.gx28.tree || typeof ST.gx28.tree !== 'object') ST.gx28.tree = d.tree;
    if (!ST.gx28.snowman || typeof ST.gx28.snowman !== 'object') ST.gx28.snowman = d.snowman;
    if (!ST.gx28.cookies || typeof ST.gx28.cookies !== 'object') ST.gx28.cookies = d.cookies;
    if (!Array.isArray(ST.gx28.cookies.tray)) ST.gx28.cookies.tray = [];
    ['games', 'bosses', 'looks', 'jw', 'junOutfits', 'trophies', 'relics'].forEach(k => {
      if (!ST.gx28[k] || typeof ST.gx28[k] !== 'object' || Array.isArray(ST.gx28[k])) ST.gx28[k] = {};
    });
    return ST.gx28;
  };

  // ---- Register 6 unique St. Barths stickers (on xmas page, skill-based earn rules) ----
  const HOW28 = {
    gx_tree: 'Decorate the Gustavia Christmas tree with four ornaments to earn this sticker!',
    gx_snowman: 'Build and save your Gustavia snowman to earn this sticker!',
    gx_cookie: 'Decorate two St. Barths Christmas cookies on your tray to earn this sticker!',
    gx_souvenir: 'Finish a Gustavia Logic or Word Find game to earn this sticker!',
    gx_faststar: 'Finish a Gustavia Fast Math round to earn this sticker!',
    gx_bosscrown: 'Defeat the Grand Souvenir Chest Boss in Gustavia to earn this gold sticker!',
  };
  try {
    if (!STK_PAGES.some(p => p.id === 'xmas')) {
      const at = STK_PAGES.findIndex(p => p.id === 'friends');
      STK_PAGES.splice(at < 0 ? STK_PAGES.length : at, 0, { id: 'xmas', name: 'St. Barths', short: 'Noël', c1: '#fff4e0', c2: '#f3a3a3', ic: 'sb_wreath' });
    }
    STK_DEF.gx_tree = ['xmas', 'holo', "Aspen's Gustavia Tree"];
    STK_DEF.gx_snowman = ['xmas', 'holo', "Juniper's Gustavia Snowman"];
    STK_DEF.gx_cookie = ['xmas', 'puffy', 'Gustavia Cookie Chef'];
    STK_DEF.gx_souvenir = ['xmas', 'holo', 'Red-Roof Harbor Souvenir'];
    STK_DEF.gx_faststar = ['xmas', 'holo', 'Fast Math Harbor Star'];
    STK_DEF.gx_bosscrown = ['xmas', 'gold', 'Gustavia Boss Crown'];
    Object.keys(HOW28).forEach(id => {
      if (!STK_IDS.includes(id)) STK_IDS.push(id);
      STK_EARN[id] = { t: 'xmas' };
    });
  } catch (e) {}
  try {
    const _sh28 = stkHow;
    stkHow = function (id) { return HOW28[id] || _sh28(id); };
  } catch (e) {}

  // ---- Unique St. Barths Clothes, Jewelry, Juniper Outfits, Trophies & Magic Relics ----
  const LOOKS28 = [
    { id: 'gx_redroof', short: 'redroof', name: 'Gustavia Red-Roof Dress', w: 256, how: 'Decorate the Gustavia Christmas tree or finish a Logic game to unlock the Gustavia Red-Roof Dress.' },
    { id: 'gx_snowshell', short: 'snowshell', name: 'Harbor Snow-Shell Dress', w: 264, how: 'Build a Gustavia snowman or defeat the Harbor Snowglobe Boss to unlock the Harbor Snow-Shell Dress.' },
    { id: 'gx_baker', short: 'baker', name: 'Gustavia Cookie-Baker Dress', w: 246, how: 'Decorate two Gustavia Christmas cookies or finish a Word Find to unlock the Cookie-Baker Dress.' },
  ];
  const LOOK_MAP28 = Object.fromEntries(LOOKS28.map(l => [l.id, l]));

  const JEWELS28 = [
    { id: 'gx_clockcharm', short: 'clockcharm', name: 'Clocktower Charm Necklace', slot: 'neck', x: 123, y: 254, w: 96, how: 'Defeat the Gustavia Clocktower Boss or finish a Logic game to earn the Clocktower Charm Necklace.' },
    { id: 'gx_shellcrown', short: 'shellcrown', name: 'Harbor Shell-Star Crown', slot: 'head', x: 123, y: 28, w: 132, how: 'Defeat the Grand Souvenir Chest Boss or earn six Fast Math Speed Stars to earn the Harbor Shell-Star Crown.' },
  ];
  const JOF28 = Object.fromEntries(JEWELS28.map(j => [j.id, j]));
  const WEARP28 = id => SART.base + 'wear/' + id + '.webp';

  const JUN_OUTFITS = [
    { id: 'cape', name: "Juniper's Red-Roof Cape", src: 'gx28/jun_cape.webp', how: "Decorate the Gustavia tree or defeat the Clocktower Boss to unlock Juniper's Red-Roof Cape." },
    { id: 'sailor', name: "Juniper's Sailor Santa Hat", src: 'gx28/jun_sailor.webp', how: "Build a Gustavia snowman or defeat the Snowglobe Boss to unlock Juniper's Sailor Santa Hat." },
    { id: 'bow', name: "Juniper's Shell-Star Bow", src: 'gx28/jun_bow.webp', how: "Decorate cookies or defeat the Grand Souvenir Chest Boss to unlock Juniper's Shell-Star Bow." },
  ];
  const JUN_IMG = (look) => {
    const s = S28();
    const id = look !== undefined ? look : s.junLook;
    const f = JUN_OUTFITS.find(x => x.id === id);
    return SART.base + (f ? f.src : 'chars/juniper_wave.webp');
  };

  const TROPHIES28 = [
    { id: 'snowglobe', name: 'Gustavia Snowglobe Trophy', src: 'gx28/tr_snowglobe.webp', how: 'Defeat the Gustavia Clocktower Boss to win the Gustavia Snowglobe Trophy.', say: 'The Gustavia Red-Roof Snowglobe Trophy sparkles with golden Christmas snow from St. Barths!' },
    { id: 'anchor', name: 'Harbor Anchor Trophy', src: 'gx28/tr_anchor.webp', how: 'Defeat the Harbor Snowglobe Boss to win the Harbor Anchor Trophy.', say: 'The Harbor Golden Anchor Trophy celebrates your smooth sailing in Gustavia!' },
    { id: 'gingeryacht', name: 'Gingerbread Yacht Trophy', src: 'gx28/tr_gingeryacht.webp', how: 'Defeat the Grand Souvenir Chest Boss to win the Gingerbread Yacht Trophy.', say: 'The Gingerbread Yacht Trophy is the grand Christmas souvenir of Gustavia harbor!' },
  ];

  const RELICS28 = [
    { id: 'lantern', name: 'Fort Karl Harbor Lantern', src: 'gx28/rel_lantern.webp', how: 'Finish a Gustavia Logic game to earn the Fort Karl Harbor Lantern.', power: 'The Fort Karl Harbor Lantern shines a calm light on your clues. It only shares a clue, never the answer.' },
    { id: 'chime', name: 'Swedish Clocktower Chime', src: 'gx28/rel_chime.webp', how: 'Finish a St. Barths Word Find or defeat the Clocktower Boss to earn the Swedish Clocktower Chime.', power: 'The Swedish Clocktower Chime rings softly to glow a starting letter clue. It never gives the whole answer.' },
    { id: 'sandglass', name: 'Shell-Beach Magic Sandglass', src: 'gx28/rel_sandglass.webp', how: 'Finish a Gustavia Fast Math round to earn the Shell-Beach Magic Sandglass.', power: 'The Shell-Beach Magic Sandglass shows helpful counting dots to guide you. It never tells you the answer.' },
    { id: 'spicejar', name: 'Gustavia Vanilla-Spice Jar', src: 'gx28/rel_spicejar.webp', how: 'Finish a Simple Math round or defeat the Grand Souvenir Chest Boss to earn the Gustavia Vanilla-Spice Jar.', power: 'The Gustavia Vanilla-Spice Jar brings warm holiday cheer and a calm reminder to check your work.' },
  ];

  // ---- Dress Up Aspen integration (outer wrapper for gx28 dresses & jewelry) ----
  const lookOpen28 = id => !!S28().looks[id];
  const jwOpen28 = id => !!S28().jw[id];
  const junOpen28 = id => !!S28().junOutfits[id];

  try {
    const _aa28 = aspenArt;
    aspenArt = function (on, cls) {
      const o = (on === undefined ? aspState().on : on) || {};
      const lk = LOOK_MAP28[o.look] || null;
      const rest = {}, mine = [];
      Object.keys(o).forEach(k => {
        if (k === 'look' && lk) return;
        if (JOF28[o[k]]) mine.push(JOF28[o[k]]);
        else rest[k] = o[k];
      });
      let s = _aa28.call(this, rest, cls === undefined ? '' : cls);
      try {
        if (lk) {
          const w = lk.w;
          s = s.replace(
            /<image href="([^"]*)chars\/aspen_idle\.webp" width="246" height="581"/g,
            '<image href="$1chars/aspen_gx_' + lk.short + '.webp" x="' + (-(w - 246) / 2) + '" width="' + w + '" height="581"'
          );
        }
        if (mine.length) {
          const ord = { neck: 0, hand: 1, head: 2 };
          const front = mine.sort((a, b) => ord[a.slot] - ord[b.slot]).map(j =>
            '<image class="gxjw" data-jw="' + j.id + '" href="' + WEARP28(j.id) + '" x="' + (j.x - j.w / 2) + '" y="' + (j.y - j.w / 2) + '" width="' + j.w + '" height="' + j.w + '" pointer-events="none"/>'
          ).join('');
          s = s.replace(/<\/g><\/svg>$/, front + '</g></svg>');
        }
      } catch (e) {}
      return s;
    };
    try { JLPDRESS.aspenArt = aspenArt; } catch (e) {}
  } catch (e) {}

  function wearHtml28(prefix) {
    const A = aspState(), on = A.on || {};
    const lk = LOOKS28.map(l => {
      const open = lookOpen28(l.id);
      return '<button class="aspit gxit' + (open ? '' : ' locked') + (on.look === l.id ? ' on' : '') + '" data-gxlook="' + l.id + '"><img src="' + SART.base + 'chars/aspen_gx_' + l.short + '.webp" alt="">' + (open ? '<span>' + l.name + '</span>' : '<small>?</small>') + '</button>';
    }).join('');
    const jw = JEWELS28.map(j => {
      const open = jwOpen28(j.id);
      return '<button class="aspit gxit' + (open ? '' : ' locked') + (on[j.slot] === j.id ? ' on' : '') + '" data-gxjw="' + j.id + '"><img src="' + WEARP28(j.id) + '" alt="">' + (open ? '<span>' + j.name + '</span>' : '<small>?</small>') + '</button>';
    }).join('');
    return '<div class="asprow gxrow"><div class="asprow-h">' + prefix + 'Gustavia Dresses</div><div class="asprow-i">' + lk + '</div></div>' +
           '<div class="asprow gxrow"><div class="asprow-h">' + prefix + 'Gustavia Jewelry</div><div class="asprow-i">' + jw + '</div></div>';
  }

  function bindWear28(root, rerender) {
    root.querySelectorAll('.gxit').forEach(b => b.onclick = () => {
      const A = aspState(); if (!A.on) A.on = {};
      if (b.dataset.gxlook) {
        const l = LOOK_MAP28[b.dataset.gxlook];
        if (!l) return;
        if (!lookOpen28(l.id)) { SND.boop(); wiggle(b); speak(l.how, { ch: 'celeste' }); return; }
        if (A.on.look === l.id) delete A.on.look; else A.on.look = l.id;
        save(); SND.pop(); rerender();
        if (A.on.look === l.id) speak(l.name + '! Looking festive in Gustavia, Aspen!', { ch: 'juniper' });
        return;
      }
      if (b.dataset.gxjw) {
        const j = JOF28[b.dataset.gxjw];
        if (!j) return;
        if (!jwOpen28(j.id)) { SND.boop(); wiggle(b); speak(j.how, { ch: 'celeste' }); return; }
        if (A.on[j.slot] === j.id) delete A.on[j.slot]; else A.on[j.slot] = j.id;
        save(); SND.pop(); rerender();
        if (A.on[j.slot] === j.id) speak(j.name + '! Looking festive in Gustavia, Aspen!', { ch: 'juniper' });
      }
    });
  }

  try {
    const _ra28 = renderAspen;
    renderAspen = function (...a) {
      const r = _ra28.apply(this, a);
      try {
        checkRewards28();
        const cl = $('aspCl');
        if (cl) {
          const d = h('div', 'gxwrap28', wearHtml28('St. Barths '));
          cl.appendChild(d);
          bindWear28(d, () => renderAspen());
        }
        const cnt = $('aspCnt');
        if (cnt) {
          const m = cnt.textContent.match(/(\d+)\s+of\s+(\d+)/);
          if (m) {
            const addOpen = LOOKS28.filter(l => lookOpen28(l.id)).length + JEWELS28.filter(j => jwOpen28(j.id)).length;
            cnt.textContent = (parseInt(m[1], 10) + addOpen) + ' of ' + (parseInt(m[2], 10) + LOOKS28.length + JEWELS28.length);
          }
        }
      } catch (e) {}
      return r;
    };
  } catch (e) {}

  // ---- Spoken lines (ALL pre-recorded & Whisper-checked; St. Barths -> Saint Barts via vo.js) ----
  const L28 = {
    welcome: 'Welcome to the Gustavia Christmas Event in St. Barths, Aspen! Decorate the tree, build a snowman, bake holiday cookies, play games, and beat the souvenir bosses!',
    hubTap: 'Happy Christmas in Gustavia, Aspen! Pick a workshop, a game, or a souvenir boss!',
    treeHi: 'Welcome to the Gustavia harbor Christmas tree, Aspen! Tap ornaments to decorate our tree!',
    treeSave: 'What a sparkling Gustavia Christmas tree, Aspen! Every yacht in the harbor can see it glow!',
    treeNeed: 'Add at least four ornaments to light up your Gustavia tree, Aspen!',
    snowHi: 'Let us build a magical snowman right on the Gustavia dock, Aspen! Pick a hat, scarf, nose, and buttons!',
    snowSave: 'Your Gustavia snowman looks amazing, Aspen! Juniper loves it!',
    cookieHi: 'Welcome to the Gustavia holiday bakery, Aspen! Pick a cookie shape, frosting, sprinkles, and a topper!',
    cookieBake: 'Yum! Your St. Barths Christmas cookie is on the tray, Aspen!',
    cookieFull: 'Your cookie tray is full, Aspen! Tap Clear Tray if you want to bake a fresh batch.',
    shelfHi: 'Welcome to your Gustavia Souvenir Shelf, Aspen! Tap any trophy or magic relic to hear its St. Barths story.',
    closetHi: 'Welcome to the Gustavia Holiday Closet, Aspen! Dress up Aspen and Juniper in your St. Barths souvenirs!',
    locked: 'Keep playing in Gustavia to unlock this St. Barths souvenir, Aspen!',
    junClassic: 'Juniper is in her classic look! Ready for Gustavia!',
    junDress: 'Juniper looks so festive in her St. Barths souvenir!',
    fastHi: 'Welcome to Gustavia Fast Math, Aspen! Solve eight quick basics to win harbor Speed Stars!',
    fastSpam: 'Whoa, slow down, Aspen! Let us check the glowing counting dots together!',
    fastMiss: 'Close try, Aspen! Look at the counting clue and try again.',
    logicHi: 'Welcome to Gustavia Logic, Aspen! Look closely at the harbor clues!',
    mathHi: 'Welcome to Gustavia Simple Math, Aspen! Solid basics, nice and clear!',
    wordHi: 'Welcome to the St. Barths Word Find, Aspen! Tap a word to hear it, then tap its letters in a row or column!',
    wordClue: 'Listen to the Swedish Clocktower Chime! Look for the glowing first letter to start your word.',
    wordWrong: 'Not quite that word, Aspen! Check the letters and try again.',
    wordDone: 'You found every single St. Barths word, Aspen! Wonderful reading!',
    lanternClue: 'Patience, Aspen. The Fort Karl Harbor Lantern says: check each piece of the clue one at a time.',
    sandglassClue: 'Patience, Aspen. The Shell-Beach Magic Sandglass shows the dots so you can count calmly.',
    spiceClue: 'The Gustavia Vanilla-Spice Jar sparkles! Take a calm breath and look closely, Aspen.',
    bossWin: 'You defeated the St. Barths Souvenir Boss, Aspen! You won a brand new Gustavia treasure!',
    gameDone: 'Round complete, Aspen! You earned five Juniper stars in Gustavia!',
    qCount: 'Count the Gustavia holiday items!',
    qAdd: 'Add the two numbers together!',
    qSub: 'Subtract to see how many are left!',
    qTen: 'What number makes ten?',
    qDbl: 'Double the number!',
    qCompare: 'Which number is bigger?',
    cheers: [
      'Sparkling job, Aspen!',
      'Super fast, Aspen!',
      'Harbor star!',
      'You nailed it, Aspen!',
      'Joyeux Noël, Aspen!'
    ],
  };

  // ---- Reward sync ----
  function checkRewards28() {
    const s = S28();
    const treeCount = Object.values(s.tree).filter(Boolean).length;
    if (treeCount >= 4 || (s.games.logic || 0) >= 1) s.looks.gx_redroof = 1;
    if (s.snowmanSaved || s.bosses.snowglobe) s.looks.gx_snowshell = 1;
    if (s.cookies.tray.length >= 2 || (s.games.wordfind || 0) >= 1) s.looks.gx_baker = 1;
    if (s.bosses.clocktower || (s.games.logic || 0) >= 1) s.jw.gx_clockcharm = 1;
    if (s.bosses.chest || (s.fastStars || 0) >= 6) s.jw.gx_shellcrown = 1;
    if (treeCount >= 4 || s.bosses.clocktower) s.junOutfits.cape = 1;
    if (s.snowmanSaved || s.bosses.snowglobe) s.junOutfits.sailor = 1;
    if (s.cookies.tray.length >= 2 || s.bosses.chest) s.junOutfits.bow = 1;
    if ((s.games.logic || 0) >= 1) s.relics.lantern = 1;
    if ((s.games.wordfind || 0) >= 1 || s.bosses.clocktower) s.relics.chime = 1;
    if ((s.games.fast || 0) >= 1 || s.bosses.snowglobe) s.relics.sandglass = 1;
    if ((s.games.math || 0) >= 1 || s.bosses.chest) s.relics.spicejar = 1;
    if (s.bosses.clocktower) s.trophies.snowglobe = 1;
    if (s.bosses.snowglobe) s.trophies.anchor = 1;
    if (s.bosses.chest) s.trophies.gingeryacht = 1;
    save();
  }

  // ---- Screen scaffold ----
  let VIEW28 = 'hub';
  let RUN28 = null;
  let lockTimer28 = null;

  function ensureScreen28() {
    let sc = $('gxScr');
    if (sc) return sc;
    sc = h('div', 'screen',
      '<div class="topbar">' +
        '<button class="tb" id="gxBack" aria-label="Back">' + ICON.back + '</button>' +
        '<div class="hdr" id="gxHdr">Gustavia Christmas</div>' +
        '<div class="gx-topbtns">' +
          '<button class="gx-tbtn" id="gxShelfBtn">🏆 Shelf</button>' +
          '<button class="gx-tbtn" id="gxClosetBtn">👗 Closet</button>' +
        '</div>' +
      '</div>' +
      '<div class="gx-body" id="gxBody"></div>'
    );
    sc.id = 'gxScr';
    document.body.appendChild(sc);
    $('gxBack').onclick = () => {
      SND.tap(); hush(); clearTimeout(lockTimer28); RUN28 = null;
      if (VIEW28 !== 'hub') { renderHub28(); speak(L28.hubTap, { ch: 'juniper' }); }
      else { goHome(); }
    };
    $('gxShelfBtn').onclick = () => { SND.tap(); hush(); openShelf28(); };
    $('gxClosetBtn').onclick = () => { SND.tap(); hush(); openCloset28(); };
    return sc;
  }

  // ---- 1. GUSTAVIA HUB ----
  function renderHub28() {
    ensureScreen28();
    checkRewards28();
    VIEW28 = 'hub';
    RUN28 = null;
    $('gxHdr').textContent = 'Gustavia Noël';
    const s = S28();
    const bossCount = Object.values(s.bosses).filter(Boolean).length;
    const souvCount = Object.values(s.trophies).filter(Boolean).length + Object.values(s.relics).filter(Boolean).length +
      Object.values(s.looks).filter(Boolean).length + Object.values(s.jw).filter(Boolean).length + Object.values(s.junOutfits).filter(Boolean).length;

    const body = $('gxBody');
    body.innerHTML =
      '<div class="gx-hero">' +
        '<div class="gx-cast" id="gxCast">' +
          '<div class="gx-cast-asp">' + aspenArt(aspState().on, 'aspart') + '</div>' +
          '<img class="gx-cast-jun" src="' + JUN_IMG() + '" alt="Juniper the red fox">' +
        '</div>' +
        '<div class="gx-hero-txt">' +
          '<h2>Gustavia Special Edition Christmas</h2>' +
          '<p>Decorate, play, and collect St. Barths souvenirs for Aspen &amp; Juniper!</p>' +
          '<div class="gx-pills">' +
            '<span class="gx-pill">⚡ Speed Stars: ' + (s.fastStars || 0) + '</span>' +
            '<span class="gx-pill">🏆 Bosses: ' + bossCount + '/3</span>' +
            '<span class="gx-pill">🎁 Souvenirs: ' + souvCount + '/15</span>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="gx-sec">' +
        '<div class="gx-sec-h"><h3>🎄 Gustavia Holiday Workshops</h3><small>Saved automatically!</small></div>' +
        '<div class="gx-grid3">' +
          '<button class="gx-card ws-tree" id="gxBtnTree"><span class="gx-em">🎄</span><b>Decorate Tree</b><small>' + Object.values(s.tree).filter(Boolean).length + '/8 ornaments</small></button>' +
          '<button class="gx-card ws-snow" id="gxBtnSnow"><span class="gx-em">⛄</span><b>Build Snowman</b><small>' + (s.snowmanSaved ? 'Saved on dock!' : 'Mix &amp; match!') + '</small></button>' +
          '<button class="gx-card ws-cook" id="gxBtnCook"><span class="gx-em">🍪</span><b>Xmas Cookies</b><small>' + s.cookies.tray.length + '/6 on tray</small></button>' +
        '</div>' +
      '</div>' +

      '<div class="gx-sec">' +
        '<div class="gx-sec-h"><h3>⭐ Gustavia Holiday Games</h3><small>Basics, logic &amp; always fast math</small></div>' +
        '<div class="gx-grid4">' +
          '<button class="gx-card gm-fast" id="gxBtnFast"><span class="gx-em">⚡</span><b>Fast Math</b><small>Always quick basics</small></button>' +
          '<button class="gx-card gm-logic" id="gxBtnLogic"><span class="gx-em">🧩</span><b>Logic Games</b><small>Harbor clues</small></button>' +
          '<button class="gx-card gm-math" id="gxBtnMath"><span class="gx-em">➕</span><b>Simple Math</b><small>Fun within 15</small></button>' +
          '<button class="gx-card gm-word" id="gxBtnWord"><span class="gx-em">🔤</span><b>Word Find</b><small>St. Barths words</small></button>' +
        '</div>' +
      '</div>' +

      '<div class="gx-sec">' +
        '<div class="gx-sec-h"><h3>👑 St. Barths Souvenir Bosses</h3><small>Win trophies, relics &amp; outfits!</small></div>' +
        '<div class="gx-grid3">' +
          '<button class="gx-card boss-c' + (s.bosses.clocktower ? ' won' : '') + '" data-boss="clocktower"><img class="gx-th" src="' + SART.base + 'gx28/tr_snowglobe.webp" alt=""><b>Clocktower Boss</b>' + (s.bosses.clocktower ? '<span class="gx-done-tag">✓ Won</span>' : '<small>Snowglobe + Cape</small>') + '</button>' +
          '<button class="gx-card boss-c' + (s.bosses.snowglobe ? ' won' : '') + '" data-boss="snowglobe"><img class="gx-th" src="' + SART.base + 'gx28/tr_anchor.webp" alt=""><b>Snowglobe Boss</b>' + (s.bosses.snowglobe ? '<span class="gx-done-tag">✓ Won</span>' : '<small>Anchor + Dress</small>') + '</button>' +
          '<button class="gx-card boss-c' + (s.bosses.chest ? ' won' : '') + '" data-boss="chest"><img class="gx-th" src="' + SART.base + 'gx28/tr_gingeryacht.webp" alt=""><b>Grand Chest Boss</b>' + (s.bosses.chest ? '<span class="gx-done-tag">✓ Won</span>' : '<small>Yacht + Crown</small>') + '</button>' +
        '</div>' +
      '</div>';

    $('gxCast').onclick = () => { SND.pop(); speak(L28.hubTap, { ch: 'juniper' }); };
    $('gxBtnTree').onclick = () => { SND.tap(); openTree28(); };
    $('gxBtnSnow').onclick = () => { SND.tap(); openSnowman28(); };
    $('gxBtnCook').onclick = () => { SND.tap(); openCookies28(); };
    $('gxBtnFast').onclick = () => { SND.tap(); startMathGame28('fast'); };
    $('gxBtnLogic').onclick = () => { SND.tap(); startLogic28(); };
    $('gxBtnMath').onclick = () => { SND.tap(); startMathGame28('simple'); };
    $('gxBtnWord').onclick = () => { SND.tap(); startWordFind28(); };
    body.querySelectorAll('[data-boss]').forEach(b => b.onclick = () => { SND.tap(); startBoss28(b.dataset.boss); });
  }

  // ---- 2. WORKSHOP A: DECORATE THE GUSTAVIA CHRISTMAS TREE ----
  const TREE_ORNS = [
    { id: 'star', ic: '⭐', name: 'Harbor Star Topper' },
    { id: 'lights', ic: '✨', name: 'Fairy Lights' },
    { id: 'garland', ic: '🎀', name: 'Gold & Coral Garland' },
    { id: 'shell', ic: '🐚', name: 'Pink Shell Ornaments' },
    { id: 'cottage', ic: '🏠', name: 'Red-Roof Cottages' },
    { id: 'cane', ic: '🍬', name: 'Candy Canes' },
    { id: 'hibiscus', ic: '🌺', name: 'Hibiscus Ribbons' },
    { id: 'anchor', ic: '⚓', name: 'Harbor Anchors' },
  ];

  function treeSvg(t) {
    return '<svg viewBox="0 0 260 310" aria-label="Gustavia Christmas Tree">' +
      '<ellipse cx="130" cy="292" rx="76" ry="12" fill="rgba(15,23,42,.35)"/>' +
      '<rect x="114" y="254" width="32" height="38" rx="6" fill="#7c2d12"/>' +
      '<polygon points="130,36 62,130 198,130" fill="#15803d" stroke="#14532d" stroke-width="3"/>' +
      '<polygon points="130,86 44,196 216,196" fill="#16a34a" stroke="#14532d" stroke-width="3"/>' +
      '<polygon points="130,144 30,262 230,262" fill="#22c55e" stroke="#14532d" stroke-width="3"/>' +
      (t.garland ? '<path d="M84 114 Q130 138 176 114 M64 176 Q130 206 196 176 M48 238 Q130 268 212 238" fill="none" stroke="#fbbf24" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 6"/>' : '') +
      (t.lights ? '<g fill="#fef08a"><circle cx="104" cy="100" r="5"/><circle cx="152" cy="105" r="5"/><circle cx="88" cy="158" r="5"/><circle cx="130" cy="146" r="5"/><circle cx="174" cy="162" r="5"/><circle cx="70" cy="224" r="5"/><circle cx="118" cy="212" r="5"/><circle cx="164" cy="224" r="5"/><circle cx="196" cy="242" r="5"/></g>' : '') +
      (t.shell ? '<g font-size="22" text-anchor="middle"><text x="112" y="132">🐚</text><text x="158" y="188">🐚</text><text x="90" y="242">🐚</text></g>' : '') +
      (t.cottage ? '<g font-size="22" text-anchor="middle"><text x="148" y="132">🏠</text><text x="102" y="192">🏠</text><text x="172" y="246">🏠</text></g>' : '') +
      (t.cane ? '<g font-size="22" text-anchor="middle"><text x="86" y="180">🍬</text><text x="132" y="176">🍬</text><text x="136" y="246">🍬</text></g>' : '') +
      (t.hibiscus ? '<g font-size="22" text-anchor="middle"><text x="130" y="114">🌺</text><text x="180" y="206">🌺</text><text x="66" y="250">🌺</text></g>' : '') +
      (t.anchor ? '<g font-size="20" text-anchor="middle"><text x="128" y="214">⚓</text><text x="196" y="254">⚓</text></g>' : '') +
      (t.star ? '<text x="130" y="44" font-size="40" text-anchor="middle">⭐</text>' : '') +
    '</svg>';
  }

  function openTree28() {
    ensureScreen28(); VIEW28 = 'tree';
    $('gxHdr').textContent = 'Decorate Gustavia Tree';
    const render = () => {
      const s = S28(), t = s.tree;
      const cnt = Object.values(t).filter(Boolean).length;
      $('gxBody').innerHTML =
        '<div class="gx-ws">' +
          '<div class="gx-stage">' + treeSvg(t) + '</div>' +
          '<div class="gx-panel">' +
            '<h3>🎄 Tap St. Barths Ornaments (' + cnt + '/8)</h3>' +
            '<div class="gx-optgrid">' +
              TREE_ORNS.map(o => '<button class="gx-opt' + (t[o.id] ? ' on' : '') + '" data-orn="' + o.id + '"><span class="gx-oe">' + o.ic + '</span><span>' + o.name + '</span></button>').join('') +
            '</div>' +
            '<div class="gx-actions">' +
              '<button class="gx-btn pri" id="gxTreeSave">✨ Light Up &amp; Save!</button>' +
              '<button class="gx-btn sec" id="gxTreeReset">Reset</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      $('gxBody').querySelectorAll('[data-orn]').forEach(b => b.onclick = () => {
        SND.pop(); t[b.dataset.orn] = t[b.dataset.orn] ? 0 : 1; save(); render();
      });
      $('gxTreeReset').onclick = () => {
        SND.tap(); TREE_ORNS.forEach(o => t[o.id] = 0); t.star = 1; save(); render();
      };
      $('gxTreeSave').onclick = () => {
        const c = Object.values(t).filter(Boolean).length;
        if (c < 4) { SND.boop(); speak(L28.treeNeed, { ch: 'juniper' }); return; }
        SND.fanfare();
        let gotNew = false;
        if (!stkHas('gx_tree')) { gotNew = !!stkAward('gx_tree'); }
        checkRewards28(); save();
        speak(L28.treeSave, { ch: 'juniper' });
        if (gotNew) { try { stkReveal(() => {}); } catch (e) {} }
      };
    };
    render();
    speak(L28.treeHi, { ch: 'juniper' });
  }

  // ---- 3. WORKSHOP B: BUILD A SNOWMAN IN GUSTAVIA ----
  const SNOW_OPTS = {
    hat: [['santa', '🎅 Santa'], ['captain', '⚓ Captain'], ['sun', '👒 Sun Hat'], ['crown', '👑 Crown']],
    scarf: [['red', '❤️ Red-Roof'], ['teal', '🩵 Sea-Glass'], ['gold', '💛 Gold Star'], ['pink', '🩷 Hibiscus']],
    nose: [['carrot', '🥕 Carrot'], ['coral', '🪸 Pink Coral'], ['star', '⭐ Starfish']],
    buttons: [['shells', '🐚 Shells'], ['gems', '💎 Sea-Glass'], ['mints', '🍬 Mints']],
    prop: [['lantern', '🏮 Lantern'], ['wand', '🪄 Star Wand'], ['boat', '⛵ Sailboat']],
  };
  const SCARF_COL = { red: '#dc2626', teal: '#0d9488', gold: '#eab308', pink: '#ec4899' };

  function snowmanSvg(sn) {
    const sc = SCARF_COL[sn.scarf] || '#dc2626';
    const hatSvg = sn.hat === 'santa' ? '<path d="M96 86 Q130 34 168 86 Z" fill="#dc2626"/><rect x="92" y="80" width="76" height="14" rx="7" fill="#fff"/><circle cx="168" cy="64" r="9" fill="#fff"/>' :
      sn.hat === 'captain' ? '<rect x="94" y="68" width="72" height="20" rx="6" fill="#fff" stroke="#1e3a8a" stroke-width="3"/><rect x="92" y="82" width="76" height="10" rx="4" fill="#1e3a8a"/><text x="130" y="82" font-size="14" text-anchor="middle">⚓</text>' :
      sn.hat === 'sun' ? '<ellipse cx="130" cy="86" rx="54" ry="11" fill="#fde68a" stroke="#d97706" stroke-width="2"/><path d="M98 84 Q130 48 162 84 Z" fill="#fcd34d"/><path d="M100 80 L160 80" stroke="#e11d48" stroke-width="5"/>' :
      '<polygon points="98,86 104,58 118,74 130,52 142,74 156,58 162,86" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>';
    const btnIcon = sn.buttons === 'shells' ? '🐚' : sn.buttons === 'gems' ? '💎' : '🍬';
    const noseSvg = sn.nose === 'carrot' ? '<polygon points="130,114 162,120 130,126" fill="#f97316"/>' :
      sn.nose === 'coral' ? '<text x="134" y="124" font-size="18" text-anchor="middle">🪸</text>' :
      '<text x="132" y="125" font-size="18" text-anchor="middle">⭐</text>';
    const propIcon = sn.prop === 'lantern' ? '🏮' : sn.prop === 'wand' ? '🪄' : '⛵';
    return '<svg viewBox="0 0 260 310" aria-label="Gustavia Snowman">' +
      '<ellipse cx="130" cy="288" rx="74" ry="12" fill="rgba(15,23,42,.32)"/>' +
      '<circle cx="130" cy="236" r="56" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>' +
      '<circle cx="130" cy="166" r="42" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>' +
      '<circle cx="130" cy="112" r="30" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>' +
      '<line x1="90" y1="164" x2="48" y2="142" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="170" y1="164" x2="212" y2="142" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>' +
      '<text x="216" y="148" font-size="28" text-anchor="middle">' + propIcon + '</text>' +
      '<rect x="98" y="132" width="64" height="14" rx="7" fill="' + sc + '"/>' +
      '<rect x="142" y="140" width="14" height="34" rx="6" fill="' + sc + '"/>' +
      '<circle cx="118" cy="105" r="4" fill="#0f172a"/><circle cx="142" cy="105" r="4" fill="#0f172a"/>' +
      (sn.shades ? '<rect x="106" y="97" width="21" height="14" rx="4" fill="#0284c7" stroke="#fff" stroke-width="2"/><rect x="133" y="97" width="21" height="14" rx="4" fill="#0284c7" stroke="#fff" stroke-width="2"/><line x1="127" y1="103" x2="133" y2="103" stroke="#fff" stroke-width="2.5"/>' : '') +
      noseSvg +
      '<path d="M118 124 Q130 133 142 124" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>' +
      '<g font-size="16" text-anchor="middle"><text x="130" y="168">' + btnIcon + '</text><text x="130" y="192">' + btnIcon + '</text><text x="130" y="230">' + btnIcon + '</text></g>' +
      hatSvg +
    '</svg>';
  }

  function openSnowman28() {
    ensureScreen28(); VIEW28 = 'snowman';
    $('gxHdr').textContent = 'Build a Gustavia Snowman';
    const render = () => {
      const s = S28(), sn = s.snowman;
      $('gxBody').innerHTML =
        '<div class="gx-ws">' +
          '<div class="gx-stage">' + snowmanSvg(sn) + '</div>' +
          '<div class="gx-panel">' +
            '<h3>⛄ Style Your Gustavia Snowman</h3>' +
            Object.entries(SNOW_OPTS).map(([cat, list]) =>
              '<div class="gx-catrow"><label>' + cat + '</label><div class="gx-chips">' +
              list.map(([id, lbl]) => '<button class="gx-chip' + (sn[cat] === id ? ' on' : '') + '" data-cat="' + cat + '" data-val="' + id + '">' + lbl + '</button>').join('') +
              '</div></div>'
            ).join('') +
            '<div class="gx-catrow"><label>Sunny St. Barths Shades</label><div class="gx-chips">' +
              '<button class="gx-chip' + (sn.shades ? ' on' : '') + '" id="gxShades">🕶️ ' + (sn.shades ? 'Shades On!' : 'Add Sunglasses') + '</button>' +
            '</div></div>' +
            '<div class="gx-actions">' +
              '<button class="gx-btn pri" id="gxSnowSave">❄️ Save My Snowman!</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      $('gxBody').querySelectorAll('[data-cat]').forEach(b => b.onclick = () => {
        SND.pop(); sn[b.dataset.cat] = b.dataset.val; save(); render();
      });
      $('gxShades').onclick = () => { SND.pop(); sn.shades = sn.shades ? 0 : 1; save(); render(); };
      $('gxSnowSave').onclick = () => {
        SND.fanfare(); s.snowmanSaved = 1;
        let gotNew = false;
        if (!stkHas('gx_snowman')) { gotNew = !!stkAward('gx_snowman'); }
        checkRewards28(); save();
        speak(L28.snowSave, { ch: 'juniper' });
        if (gotNew) { try { stkReveal(() => {}); } catch (e) {} }
      };
    };
    render();
    speak(L28.snowHi, { ch: 'juniper' });
  }

  // ---- 4. WORKSHOP C: DECORATE CHRISTMAS COOKIES IN GUSTAVIA ----
  const CK_SHAPES = [['tree', '🎄 Tree'], ['snowman', '⛄ Snowman'], ['starfish', '⭐ Starfish'], ['boat', '⛵ Sailboat'], ['bell', '🔔 Bell']];
  const CK_ICINGS = ['#e11d48', '#ffffff', '#06b6d4', '#f59e0b', '#ec4899', '#3b82f6'];
  const CK_SPRINKLES = [['none', 'None'], ['gold', '✨ Gold'], ['rainbow', '🌈 Rainbow'], ['snow', '❄️ Snow'], ['pearls', '🦪 Pearls']];
  const CK_TOPPERS = [['none', 'None'], ['star', '⭐ Star'], ['hibiscus', '🌺 Hibiscus'], ['candy', '🍬 Candy'], ['shell', '🐚 Shell']];

  function cookieSvg(c) {
    const base = c.shape === 'tree' ? '<polygon points="100,18 32,162 168,162" fill="#d97706" stroke="#92400e" stroke-width="6" stroke-linejoin="round"/><polygon points="100,32 46,150 154,150" fill="' + c.icing + '" opacity=".92"/>' :
      c.shape === 'snowman' ? '<circle cx="100" cy="64" r="34" fill="#d97706" stroke="#92400e" stroke-width="5"/><circle cx="100" cy="134" r="46" fill="#d97706" stroke="#92400e" stroke-width="5"/><circle cx="100" cy="64" r="27" fill="' + c.icing + '"/><circle cx="100" cy="134" r="38" fill="' + c.icing + '"/>' :
      c.shape === 'starfish' ? '<polygon points="100,16 122,72 182,76 134,114 150,174 100,138 50,174 66,114 18,76 78,72" fill="#d97706" stroke="#92400e" stroke-width="6" stroke-linejoin="round"/><polygon points="100,30 118,76 168,80 128,112 140,160 100,130 60,160 72,112 32,80 82,76" fill="' + c.icing + '"/>' :
      c.shape === 'boat' ? '<path d="M26 132 L174 132 L152 170 L48 170 Z" fill="#d97706" stroke="#92400e" stroke-width="5"/><polygon points="98,26 98,124 156,124" fill="' + c.icing + '" stroke="#92400e" stroke-width="4"/><polygon points="92,42 92,124 44,124" fill="' + c.icing + '" opacity=".8" stroke="#92400e" stroke-width="4"/>' :
      '<path d="M100,24 C62,24 44,74 40,138 L24,158 L176,158 L160,138 C156,74 138,24 100,24 Z" fill="#d97706" stroke="#92400e" stroke-width="5"/><path d="M100,34 C70,34 54,78 50,134 L150,134 C146,78 130,34 100,34 Z" fill="' + c.icing + '"/><circle cx="100" cy="166" r="14" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>';
    const spr = c.sprinkles === 'gold' ? '<g fill="#fde047"><circle cx="80" cy="96" r="5"/><circle cx="120" cy="100" r="5"/><circle cx="96" cy="126" r="5"/><circle cx="116" cy="138" r="5"/><circle cx="82" cy="136" r="5"/></g>' :
      c.sprinkles === 'rainbow' ? '<g><circle cx="78" cy="96" r="5" fill="#ef4444"/><circle cx="118" cy="98" r="5" fill="#22c55e"/><circle cx="96" cy="124" r="5" fill="#3b82f6"/><circle cx="118" cy="138" r="5" fill="#eab308"/><circle cx="80" cy="138" r="5" fill="#a855f7"/></g>' :
      c.sprinkles === 'snow' ? '<g font-size="16" text-anchor="middle"><text x="80" y="102">❄️</text><text x="122" y="108">❄️</text><text x="100" y="138">❄️</text></g>' :
      c.sprinkles === 'pearls' ? '<g fill="#fff1f2" stroke="#f472b6" stroke-width="1.5"><circle cx="76" cy="96" r="5"/><circle cx="124" cy="98" r="5"/><circle cx="100" cy="124" r="5"/><circle cx="82" cy="140" r="5"/><circle cx="118" cy="140" r="5"/></g>' : '';
    const top = c.topper === 'star' ? '⭐' : c.topper === 'hibiscus' ? '🌺' : c.topper === 'candy' ? '🍬' : c.topper === 'shell' ? '🐚' : '';
    return '<svg viewBox="0 0 200 190" aria-label="Gustavia Cookie">' + base + spr + (top ? '<text x="100" y="96" font-size="34" text-anchor="middle">' + top + '</text>' : '') + '</svg>';
  }

  function openCookies28() {
    ensureScreen28(); VIEW28 = 'cookies';
    $('gxHdr').textContent = 'Gustavia Christmas Cookies';
    const render = () => {
      const s = S28(), ck = s.cookies;
      $('gxBody').innerHTML =
        '<div class="gx-ws">' +
          '<div class="gx-stage">' +
            cookieSvg(ck) +
            '<div class="gx-tray">' +
              Array.from({ length: 6 }, (_, i) => '<div class="gx-tray-slot">' + (ck.tray[i] ? cookieSvg(ck.tray[i]) : '<span style="color:#cbd5e1;font-size:18px">🍪</span>') + '</div>').join('') +
            '</div>' +
          '</div>' +
          '<div class="gx-panel">' +
            '<h3>🍪 Decorate St. Barths Cookies</h3>' +
            '<div class="gx-catrow"><label>Shape</label><div class="gx-chips">' +
              CK_SHAPES.map(([id, lbl]) => '<button class="gx-chip' + (ck.shape === id ? ' on' : '') + '" data-sh="' + id + '">' + lbl + '</button>').join('') +
            '</div></div>' +
            '<div class="gx-catrow"><label>Frosting Color</label><div class="gx-swatches">' +
              CK_ICINGS.map(col => '<button class="gx-sw' + (ck.icing === col ? ' on' : '') + '" data-ic="' + col + '" style="background:' + col + '" aria-label="Icing"></button>').join('') +
            '</div></div>' +
            '<div class="gx-catrow"><label>Sprinkles</label><div class="gx-chips">' +
              CK_SPRINKLES.map(([id, lbl]) => '<button class="gx-chip' + (ck.sprinkles === id ? ' on' : '') + '" data-sp="' + id + '">' + lbl + '</button>').join('') +
            '</div></div>' +
            '<div class="gx-catrow"><label>Festive Topper</label><div class="gx-chips">' +
              CK_TOPPERS.map(([id, lbl]) => '<button class="gx-chip' + (ck.topper === id ? ' on' : '') + '" data-tp="' + id + '">' + lbl + '</button>').join('') +
            '</div></div>' +
            '<div class="gx-actions">' +
              '<button class="gx-btn pri" id="gxBake">🍪 Add to Cookie Tray (' + ck.tray.length + '/6)</button>' +
              '<button class="gx-btn sec" id="gxClearTray">Clear Tray</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      $('gxBody').querySelectorAll('[data-sh]').forEach(b => b.onclick = () => { SND.pop(); ck.shape = b.dataset.sh; save(); render(); });
      $('gxBody').querySelectorAll('[data-ic]').forEach(b => b.onclick = () => { SND.pop(); ck.icing = b.dataset.ic; save(); render(); });
      $('gxBody').querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { SND.pop(); ck.sprinkles = b.dataset.sp; save(); render(); });
      $('gxBody').querySelectorAll('[data-tp]').forEach(b => b.onclick = () => { SND.pop(); ck.topper = b.dataset.tp; save(); render(); });
      $('gxClearTray').onclick = () => { SND.tap(); ck.tray = []; save(); render(); };
      $('gxBake').onclick = () => {
        if (ck.tray.length >= 6) { SND.boop(); speak(L28.cookieFull, { ch: 'juniper' }); return; }
        SND.fanfare();
        ck.tray.push({ shape: ck.shape, icing: ck.icing, sprinkles: ck.sprinkles, topper: ck.topper });
        let gotNew = false;
        if (ck.tray.length >= 2 && !stkHas('gx_cookie')) { gotNew = !!stkAward('gx_cookie'); }
        checkRewards28(); save(); render();
        speak(L28.cookieBake, { ch: 'juniper' });
        if (gotNew) { try { stkReveal(() => {}); } catch (e) {} }
      };
    };
    render();
    speak(L28.cookieHi, { ch: 'juniper' });
  }

  // ---- 5. SIMPLE MATH & ALWAYS FAST MATH (basics within 10-20 + anti-spam visual ten-frame clue) ----
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuf = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function makeOpts(ans, maxV) {
    const s = new Set([ans]);
    const deltas = shuf([-3, -2, -1, 1, 2, 3]);
    for (const d of deltas) {
      if (s.size >= 3) break;
      const v = ans + d;
      if (v >= 0 && v <= maxV) s.add(v);
    }
    while (s.size < 3) s.add(s.size);
    return shuf([...s]).map(String);
  }

  function genMathQ(kind) {
    const t = kind === 'fast' ? pick(['add', 'sub', 'ten', 'dbl', 'count']) : pick(['count', 'add', 'sub', 'ten', 'dbl', 'cmp']);
    if (t === 'count') {
      const n = 3 + Math.floor(Math.random() * 8); // 3..10
      const ic = pick(['🎄', '🐚', '⭐', '🍪', '⛵']);
      return { say: L28.qCount, vis: Array(n).fill(ic).join(' '), ans: String(n), opts: makeOpts(n, 12), clueA: n, clueB: 0, clueTxt: 'Count each harbor icon one by one.' };
    }
    if (t === 'add') {
      const a = 2 + Math.floor(Math.random() * 7), b = 1 + Math.floor(Math.random() * 6); // sum <= 14
      const ans = a + b;
      return { say: L28.qAdd, vis: a + ' + ' + b + ' = ?', ans: String(ans), opts: makeOpts(ans, 18), clueA: a, clueB: b, clueTxt: 'Start at ' + a + ' and count up ' + b + ' more.' };
    }
    if (t === 'sub') {
      const a = 5 + Math.floor(Math.random() * 8), b = 1 + Math.floor(Math.random() * Math.min(5, a - 1));
      const ans = a - b;
      return { say: L28.qSub, vis: a + ' − ' + b + ' = ?', ans: String(ans), opts: makeOpts(ans, 14), clueA: ans, clueB: 0, clueTxt: 'Start at ' + a + ' and hop back ' + b + '.' };
    }
    if (t === 'ten') {
      const a = 1 + Math.floor(Math.random() * 9), ans = 10 - a;
      return { say: L28.qTen, vis: a + ' + ? = 10', ans: String(ans), opts: makeOpts(ans, 10), clueA: a, clueB: ans, clueTxt: 'Fill the rest of the ten-frame to make 10.' };
    }
    if (t === 'dbl') {
      const a = 2 + Math.floor(Math.random() * 6), ans = a * 2;
      return { say: L28.qDbl, vis: a + ' + ' + a + ' = ?', ans: String(ans), opts: makeOpts(ans, 16), clueA: a, clueB: a, clueTxt: 'Two equal groups of ' + a + '!' };
    }
    const a = 3 + Math.floor(Math.random() * 12);
    let b = 3 + Math.floor(Math.random() * 12);
    while (b === a) b = (b % 14) + 2;
    const ans = Math.max(a, b);
    const c = Math.min(a, b) > 1 ? Math.min(a, b) - 1 : ans + 1;
    const opts = shuf([a, b, c === ans ? Math.min(a, b) - 1 : c]).map(String);
    return { say: L28.qCompare, vis: a + '  or  ' + b + ' ?', ans: String(ans), opts: [...new Set(opts)].length === 3 ? opts : makeOpts(ans, 16), clueA: Math.min(a, 10), clueB: 0, clueTxt: 'Which number comes later when you count?' };
  }

  function tenFrameHtml(a, b) {
    const total = Math.min(10, a + b);
    const cells = Array.from({ length: 10 }, (_, i) => {
      if (i < a) return '<span class="gx-tfc a">⭐</span>';
      if (i < total) return '<span class="gx-tfc b">🐚</span>';
      return '<span class="gx-tfc"></span>';
    }).join('');
    return '<div class="gx-tenframe">' + cells + '</div>';
  }

  // ---- 6. GUSTAVIA LOGIC PUZZLES ----
  const LOGIC_BANK = [
    { say: 'Look at the Gustavia harbor lights pattern! What comes next?', vis: '⭐ 🐚 ⭐ 🐚 ⭐ ?', opts: ['🐚', '⭐', '🎄'], ans: '🐚', clue: 'The pattern goes Star, Shell, Star, Shell.' },
    { say: 'Which holiday item does NOT belong in the red-roof Christmas box?', vis: '🎄  🎅  🎁  🦈', opts: ['🦈', '🎄', '🎁'], ans: '🦈', clue: 'Three are Christmas decorations, and one swims in the sea.' },
    { say: 'Toulouse put three Gustavia gifts in size order: small, medium, and what comes last?', vis: '🔹  🔷  ?', opts: ['Big', 'Tiny', 'None'], ans: 'Big', clue: 'They grow from smallest to biggest.' },
    { say: 'Look at the Gustavia cookie pattern! What cookie goes in the blank?', vis: '🍪 🍪 ⭐ 🍪 🍪 ?', opts: ['⭐', '🍪', '⛄'], ans: '⭐', clue: 'Count two cookies, then one star.' },
    { say: 'Three boats are in Gustavia harbor: red, blue, and gold. The gold boat is last, and the red boat is first. Which boat is in the middle?', vis: '🔴  ?  🟡', opts: ['Blue', 'Red', 'Gold'], ans: 'Blue', clue: 'Red is first and gold is last, so look at the one left.' },
    { say: 'Which St. Barths souvenir belongs on a Christmas tree?', vis: '⭐  ⚓  🐚  👟', opts: ['⭐', '👟', '⚓'], ans: '⭐', clue: 'Look for the bright topper that shines at the very top!' },
    { say: 'Look at the snowman hats pattern! What comes next?', vis: '🎅 👑 🎅 👑 🎅 ?', opts: ['👑', '🎅', '👒'], ans: '👑', clue: 'Santa, Crown, Santa, Crown!' },
    { say: 'Which picture is the odd one out on Shell Beach?', vis: '🐚  ⭐  🏖️  ⛄', opts: ['⛄', '🐚', '🏖️'], ans: '⛄', clue: 'Three belong on a warm sandy beach, and one is made of snow!' },
  ];

  function startMathGame28(mode) {
    ensureScreen28(); VIEW28 = mode === 'fast' ? 'fast' : 'simple';
    const isFast = mode === 'fast';
    $('gxHdr').textContent = isFast ? 'Gustavia Fast Math ⚡' : 'Gustavia Simple Math';
    const count = isFast ? 8 : 6;
    const qs = Array.from({ length: count }, () => genMathQ(mode));
    RUN28 = { mode, qs, i: 0, results: [], fastCount: 0, streak: 0, bestStreak: 0, qMiss: 0, extraAdded: 0, qShownAt: 0, lastWrongAt: 0, locked: false, clueOn: false };
    speak(isFast ? L28.fastHi : L28.mathHi, { ch: 'juniper' });
    renderMathQ28();
  }

  function startLogic28() {
    ensureScreen28(); VIEW28 = 'logic';
    $('gxHdr').textContent = 'Gustavia Logic Games';
    const qs = shuf(LOGIC_BANK).slice(0, 6);
    RUN28 = { mode: 'logic', qs, i: 0, results: [], fastCount: 0, streak: 0, bestStreak: 0, qMiss: 0, extraAdded: 0, qShownAt: 0, lastWrongAt: 0, locked: false, clueOn: false };
    speak(L28.logicHi, { ch: 'celeste' });
    renderMathQ28();
  }

  function renderMathQ28() {
    if (!RUN28) return;
    const R = RUN28;
    if (R.i >= R.qs.length) { finishGame28(); return; }
    const q = R.qs[R.i];
    R.qShownAt = Date.now();
    R.qMiss = 0; R.locked = false; R.clueOn = false;
    const showText = ST.voice === false;
    const dots = R.qs.map((_, idx) => {
      const st = R.results[idx];
      return '<span class="gx-dot ' + (st === 'fast' ? 'fast' : st === 'ok' ? 'ok' : idx === R.i ? 'cur' : '') + '">' + (st === 'fast' ? '⚡' : st === 'ok' ? '★' : '') + '</span>';
    }).join('');

    $('gxBody').innerHTML =
      '<div class="gx-play">' +
        '<div class="gx-pbar">' +
          '<div class="gx-dots">' + dots + '</div>' +
          '<div class="gx-pills">' +
            (R.mode === 'fast' ? '<span class="gx-pill">⚡ Fast: ' + R.fastCount + '</span>' : '') +
            '<span class="gx-pill">✨ Streak: ' + R.streak + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="gx-qstage">' +
          '<img class="gx-qwho" src="' + JUN_IMG() + '" alt="Juniper">' +
          '<div class="gx-qbox">' +
            (showText ? '<div class="gx-qsay">' + q.say + '</div>' : '') +
            '<div class="gx-qvis">' + q.vis + '</div>' +
            '<div id="gxClueBox"></div>' +
          '</div>' +
        '</div>' +
        '<div class="gx-choices" id="gxChoices">' +
          q.opts.map(o => '<button class="gx-ch" data-v="' + o + '">' + o + '</button>').join('') +
        '</div>' +
        '<div class="gx-relicbar">' +
          '<button class="gx-rbtn" id="gxClueBtn"><img src="' + SART.base + 'gx28/' + (R.mode === 'logic' ? 'rel_lantern.webp' : 'rel_sandglass.webp') + '" alt="">' + (R.mode === 'logic' ? 'Fort Karl Lantern Clue' : 'Magic Sandglass Clue') + '</button>' +
        '</div>' +
      '</div>';

    if (R.i > 0) speak(q.say, { ch: R.mode === 'logic' ? 'celeste' : 'juniper' });
    const showClue = () => {
      const box = $('gxClueBox');
      if (!box) return;
      R.clueOn = true;
      if (R.mode === 'logic') {
        box.innerHTML = '<div class="gx-clue">🏮 ' + q.clue + '</div>';
      } else {
        box.innerHTML = '<div class="gx-clue">' + tenFrameHtml(q.clueA || 0, q.clueB || 0) + '<span>' + (q.clueTxt || '') + '</span></div>';
      }
    };
    $('gxClueBtn').onclick = () => {
      SND.tap(); showClue();
      speak(R.mode === 'logic' ? L28.lanternClue : L28.sandglassClue, { ch: 'marcus' });
    };
    $('gxChoices').querySelectorAll('.gx-ch').forEach(b => b.onclick = () => {
      if (!RUN28 || R.locked) return;
      const val = b.dataset.v;
      if (val === q.ans) {
        R.locked = true;
        b.classList.add('good');
        SND.ding();
        const elapsed = Date.now() - R.qShownAt;
        const isFastHit = R.mode === 'fast' && R.qMiss === 0 && elapsed < 6000;
        R.results[R.i] = isFastHit ? 'fast' : 'ok';
        if (isFastHit) R.fastCount++;
        R.streak++;
        if (R.streak > R.bestStreak) R.bestStreak = R.streak;
        speak(pick(L28.cheers), { ch: 'juniper' });
        setTimeout(() => { if (!RUN28) return; R.i++; renderMathQ28(); }, 650);
      } else {
        const now = Date.now();
        const isSpam = R.mode === 'fast' && (R.qMiss >= 1 || (now - R.qShownAt) < 900 || (R.lastWrongAt && (now - R.lastWrongAt) < 1100));
        R.lastWrongAt = now;
        R.qMiss++;
        R.streak = 0;
        b.classList.add('bad');
        SND.boop();
        showClue();
        if (R.mode === 'fast' && R.qMiss >= 2 && R.extraAdded < 2) {
          R.qs.push(genMathQ('fast'));
          R.extraAdded++;
        }
        if (isSpam) {
          R.locked = true;
          $('gxChoices').classList.add('locked');
          speak(L28.fastSpam, { ch: 'juniper' });
          lockTimer28 = setTimeout(() => {
            if (!RUN28) return;
            R.locked = false;
            const chEl = $('gxChoices'); if (chEl) chEl.classList.remove('locked');
          }, 1200);
        } else {
          speak(R.mode === 'logic' ? L28.lanternClue : L28.fastMiss, { ch: R.mode === 'logic' ? 'marcus' : 'juniper' });
        }
      }
    });
  }

  function finishGame28() {
    if (!RUN28) return;
    const R = RUN28; RUN28 = null;
    const s = S28();
    s.games[R.mode === 'simple' ? 'math' : R.mode] = (s.games[R.mode === 'simple' ? 'math' : R.mode] || 0) + 1;
    if (R.mode === 'fast') {
      s.fastStars = (s.fastStars || 0) + R.fastCount;
      if (R.bestStreak > (s.fastStreak || 0)) s.fastStreak = R.bestStreak;
    }
    ST.stars = (ST.stars || 0) + 5;
    let gotNew = false;
    if (R.mode === 'fast' && !stkHas('gx_faststar')) gotNew = !!stkAward('gx_faststar');
    if ((R.mode === 'logic' || R.mode === 'wordfind') && !stkHas('gx_souvenir')) gotNew = !!stkAward('gx_souvenir');
    checkRewards28(); save(); setStars();

    $('gxBody').innerHTML =
      '<div class="gx-play gx-done">' +
        '<img src="' + JUN_IMG() + '" alt="Juniper">' +
        '<h2>Gustavia Round Complete!</h2>' +
        '<div class="gx-pills">' +
          '<span class="gx-pill">⭐ +5 Juniper Stars</span>' +
          (R.mode === 'fast' ? '<span class="gx-pill">⚡ Speed Stars: +' + R.fastCount + '</span>' : '') +
          '<span class="gx-pill">✨ Best Streak: ' + R.bestStreak + '</span>' +
        '</div>' +
        '<div class="gx-actions">' +
          '<button class="gx-btn pri" id="gxAgain">Play Again</button>' +
          '<button class="gx-btn teal" id="gxBackHub">Gustavia Hub</button>' +
        '</div>' +
      '</div>';
    $('gxAgain').onclick = () => {
      SND.tap();
      if (R.mode === 'logic') startLogic28();
      else if (R.mode === 'wordfind') startWordFind28();
      else startMathGame28(R.mode);
    };
    $('gxBackHub').onclick = () => { SND.tap(); renderHub28(); };
    speak(L28.gameDone, { ch: 'juniper' });
    if (gotNew) { try { stkReveal(() => {}); } catch (e) {} }
  }

  // ---- 7. ST. BARTHS & CHRISTMAS WORD FIND (5x5 kid-friendly tap-to-highlight) ----
  const WF_PUZZLES = [
    {
      grid: [
        'S','T','A','R','G',
        'A','R','E','B','I',
        'N','E','L','O','F',
        'D','E','F','A','T',
        'S','N','O','W','T'
      ],
      words: [
        { w: 'STAR', ic: '⭐', cells: [0,1,2,3], say: 'Find the word STAR in the Gustavia puzzle!', win: 'You found STAR! Great job, Aspen!' },
        { w: 'SNOW', ic: '❄️', cells: [20,21,22,23], say: 'Find the word SNOW in the Gustavia puzzle!', win: 'You found SNOW! Great job, Aspen!' },
        { w: 'TREE', ic: '🎄', cells: [1,6,11,16], say: 'Find the word TREE in the Gustavia puzzle!', win: 'You found TREE! Great job, Aspen!' },
      ]
    },
    {
      grid: [
        'B','E','L','L','S',
        'O','P','A','L','M',
        'A','S','U','N','E',
        'T','G','O','L','D',
        'C','A','K','E','A'
      ],
      words: [
        { w: 'BELL', ic: '🔔', cells: [0,1,2,3], say: 'Find the word BELL in the Gustavia puzzle!', win: 'You found BELL! Great job, Aspen!' },
        { w: 'BOAT', ic: '⛵', cells: [0,5,10,15], say: 'Find the word BOAT in the Gustavia puzzle!', win: 'You found BOAT! Great job, Aspen!' },
        { w: 'GOLD', ic: '✨', cells: [16,17,18,19], say: 'Find the word GOLD in the Gustavia puzzle!', win: 'You found GOLD! Great job, Aspen!' },
      ]
    },
    {
      grid: [
        'G','I','F','T','S',
        'C','A','K','E','E',
        'S','A','N','D','A',
        'P','A','L','M','S',
        'S','U','N','E','L'
      ],
      words: [
        { w: 'GIFT', ic: '🎁', cells: [0,1,2,3], say: 'Find the word GIFT in the Gustavia puzzle!', win: 'You found GIFT! Great job, Aspen!' },
        { w: 'CAKE', ic: '🎂', cells: [5,6,7,8], say: 'Find the word CAKE in the Gustavia puzzle!', win: 'You found CAKE! Great job, Aspen!' },
        { w: 'SAND', ic: '🏖️', cells: [10,11,12,13], say: 'Find the word SAND in the Gustavia puzzle!', win: 'You found SAND! Great job, Aspen!' },
      ]
    }
  ];

  function startWordFind28(onBossComplete) {
    ensureScreen28();
    if (!onBossComplete) { VIEW28 = 'wordfind'; $('gxHdr').textContent = 'St. Barths Word Find 🔤'; }
    const puz = pick(WF_PUZZLES);
    const words = onBossComplete ? [puz.words[0]] : puz.words;
    const found = new Set();
    let sel = [];
    let clueCell = -1;

    const render = () => {
      const showText = ST.voice === false;
      $('gxBody').innerHTML =
        '<div class="gx-play">' +
          (onBossComplete ? '<div class="gx-boss-hd"><div><b>👑 Souvenir Boss Word Round!</b><small>Find the St. Barths holiday word!</small></div></div>' : '') +
          (showText ? '<div class="gx-qsay">' + L28.wordHi + '</div>' : '') +
          '<div class="gx-wfwrap">' +
            '<div class="gx-wfgrid" id="gxWfGrid">' +
              puz.grid.map((ch, idx) => {
                const isF = [...found].some(wi => words[wi].cells.includes(idx));
                const isS = sel.includes(idx);
                const isC = clueCell === idx;
                return '<button class="gx-wfc' + (isF ? ' found' : '') + (isS ? ' sel' : '') + (isC ? ' clue' : '') + '" data-i="' + idx + '">' + ch + '</button>';
              }).join('') +
            '</div>' +
            '<div class="gx-wflist">' +
              words.map((wd, wi) => '<button class="gx-wfw' + (found.has(wi) ? ' found' : '') + '" data-wi="' + wi + '"><span class="gx-we">' + wd.ic + '</span><span>' + wd.w + '</span></button>').join('') +
              '<button class="gx-rbtn" id="gxWfClue"><img src="' + SART.base + 'gx28/rel_chime.webp" alt="">Clocktower Chime Clue</button>' +
              '<button class="gx-btn sec" id="gxWfClear">Clear Letters</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      $('gxBody').querySelectorAll('[data-wi]').forEach(b => b.onclick = () => {
        SND.tap(); speak(words[+b.dataset.wi].say, { ch: 'juniper' });
      });
      $('gxWfClear').onclick = () => { SND.tap(); sel = []; render(); };
      $('gxWfClue').onclick = () => {
        SND.tap();
        const nextIdx = words.findIndex((_, wi) => !found.has(wi));
        if (nextIdx >= 0) { clueCell = words[nextIdx].cells[0]; render(); speak(L28.wordClue, { ch: 'celeste' }); }
      };
      $('gxWfGrid').querySelectorAll('.gx-wfc').forEach(b => b.onclick = () => {
        const idx = +b.dataset.i;
        SND.tick();
        if (sel.includes(idx)) { sel = sel.filter(x => x !== idx); render(); return; }
        sel.push(idx);
        const matchIdx = words.findIndex((wd, wi) => !found.has(wi) && wd.cells.length === sel.length && wd.cells.every((c, k) => c === sel[k]));
        if (matchIdx >= 0) {
          found.add(matchIdx); sel = []; clueCell = -1;
          SND.ding(); render();
          speak(words[matchIdx].win, { ch: 'juniper' });
          if (found.size >= words.length) {
            setTimeout(() => {
              if (onBossComplete) { onBossComplete(); }
              else {
                RUN28 = { mode: 'wordfind', bestStreak: words.length, fastCount: 0 };
                speak(L28.wordDone, { ch: 'juniper' });
                finishGame28();
              }
            }, 700);
          }
          return;
        }
        // If selection matches no prefix of any unfound word, gently reset
        const validPrefix = words.some((wd, wi) => !found.has(wi) && sel.every((c, k) => wd.cells[k] === c));
        if (!validPrefix) {
          sel = [idx];
        }
        render();
      });
    };
    render();
    speak(onBossComplete ? words[0].say : L28.wordHi, { ch: 'juniper' });
  }

  // ---- 8. ST. BARTHS SOUVENIR BOSSES ----
  const BOSSES28 = {
    clocktower: {
      id: 'clocktower',
      name: 'Gustavia Clocktower Boss',
      sub: 'Win the Snowglobe Trophy, Clocktower Charm & Juniper Cape!',
      img: 'gx28/tr_snowglobe.webp',
      intro: 'Bong! Bong! Welcome to the Gustavia Clocktower Boss, Aspen! Beat four festive rounds to win your St. Barths souvenirs!',
      rounds: ['logic', 'simple', 'word', 'fast'],
    },
    snowglobe: {
      id: 'snowglobe',
      name: 'Harbor Snowglobe Boss',
      sub: 'Win the Anchor Trophy, Snow-Shell Dress & Sailor Hat!',
      img: 'gx28/tr_anchor.webp',
      intro: 'Swirl the snowy St. Barths harbor! Beat four festive rounds to defeat the Harbor Snowglobe Boss!',
      rounds: ['simple', 'logic', 'word', 'fast'],
    },
    chest: {
      id: 'chest',
      name: 'Grand Souvenir Chest Boss',
      sub: 'Win the Gingerbread Yacht, Shell-Star Crown & Gold Sticker!',
      img: 'gx28/tr_gingeryacht.webp',
      intro: 'The Grand Souvenir Chest of Gustavia awaits, Aspen! Beat five holiday rounds to claim the grand crown!',
      rounds: ['logic', 'simple', 'word', 'fast', 'fast'],
    }
  };

  function startBoss28(bossId) {
    const boss = BOSSES28[bossId];
    if (!boss) return;
    ensureScreen28(); VIEW28 = 'boss';
    $('gxHdr').textContent = boss.name;
    let step = 0;
    speak(boss.intro, { ch: 'celeste' });

    const nextStep = () => {
      if (step >= boss.rounds.length) {
        const s = S28();
        s.bosses[boss.id] = 1;
        ST.stars = (ST.stars || 0) + 10;
        let gotNew = false;
        if (boss.id === 'chest' && !stkHas('gx_bosscrown')) gotNew = !!stkAward('gx_bosscrown');
        else if (!stkHas('gx_souvenir')) gotNew = !!stkAward('gx_souvenir');
        checkRewards28(); save(); setStars();
        $('gxBody').innerHTML =
          '<div class="gx-play gx-done">' +
            '<img src="' + SART.base + boss.img + '" alt="">' +
            '<h2>👑 ' + boss.name + ' Defeated!</h2>' +
            '<div class="gx-pills"><span class="gx-pill">⭐ +10 Juniper Stars</span><span class="gx-pill">🎁 New St. Barths Souvenirs Unlocked!</span></div>' +
            '<div class="gx-actions">' +
              '<button class="gx-btn pri" id="gxGoShelf">🏆 Open Souvenir Shelf</button>' +
              '<button class="gx-btn teal" id="gxGoHub">Gustavia Hub</button>' +
            '</div>' +
          '</div>';
        $('gxGoShelf').onclick = () => { SND.tap(); openShelf28(); };
        $('gxGoHub').onclick = () => { SND.tap(); renderHub28(); };
        speak(L28.bossWin, { ch: 'celeste' });
        if (gotNew) { try { stkReveal(() => {}); } catch (e) {} }
        return;
      }

      const kind = boss.rounds[step];
      if (kind === 'word') {
        startWordFind28(() => { step++; nextStep(); });
        return;
      }
      const q = kind === 'logic' ? pick(LOGIC_BANK) : genMathQ(kind);
      const showText = ST.voice === false;
      $('gxBody').innerHTML =
        '<div class="gx-play">' +
          '<div class="gx-boss-hd">' +
            '<img src="' + SART.base + boss.img + '" alt="">' +
            '<div><b>' + boss.name + ' · Round ' + (step + 1) + '/' + boss.rounds.length + '</b><small>' + boss.sub + '</small></div>' +
          '</div>' +
          '<div class="gx-qstage">' +
            '<img class="gx-qwho" src="' + JUN_IMG() + '" alt="Juniper">' +
            '<div class="gx-qbox">' +
              (showText ? '<div class="gx-qsay">' + q.say + '</div>' : '') +
              '<div class="gx-qvis">' + q.vis + '</div>' +
              '<div id="gxClueBox"></div>' +
            '</div>' +
          '</div>' +
          '<div class="gx-choices" id="gxChoices">' +
            q.opts.map(o => '<button class="gx-ch" data-v="' + o + '">' + o + '</button>').join('') +
          '</div>' +
          '<div class="gx-relicbar">' +
            '<button class="gx-rbtn" id="gxBossClue"><img src="' + SART.base + 'gx28/rel_spicejar.webp" alt="">Magic Relic Clue</button>' +
          '</div>' +
        '</div>';
      if (step > 0) speak(q.say, { ch: kind === 'logic' ? 'celeste' : 'juniper' });
      const showClue = () => {
        const box = $('gxClueBox'); if (!box) return;
        box.innerHTML = kind === 'logic'
          ? '<div class="gx-clue">🏮 ' + q.clue + '</div>'
          : '<div class="gx-clue">' + tenFrameHtml(q.clueA || 0, q.clueB || 0) + '<span>' + (q.clueTxt || '') + '</span></div>';
      };
      $('gxBossClue').onclick = () => {
        SND.tap(); showClue();
        speak(kind === 'logic' ? L28.lanternClue : L28.sandglassClue, { ch: 'marcus' });
      };
      let solved = false;
      $('gxChoices').querySelectorAll('.gx-ch').forEach(b => b.onclick = () => {
        if (solved) return;
        if (b.dataset.v === q.ans) {
          solved = true; b.classList.add('good'); SND.ding();
          speak(pick(L28.cheers), { ch: 'juniper' });
          setTimeout(() => { step++; nextStep(); }, 650);
        } else {
          b.classList.add('bad'); SND.boop(); showClue();
          speak(L28.fastMiss, { ch: 'juniper' });
        }
      });
    };
    nextStep();
  }

  // ---- 9. GUSTAVIA SOUVENIR SHELF (Trophies, Magic Relics, Stickers) ----
  function openShelf28() {
    ensureScreen28(); checkRewards28(); VIEW28 = 'shelf';
    $('gxHdr').textContent = 'Gustavia Souvenir Shelf';
    const s = S28();
    const mk = (src, name, got, dataAttr) =>
      '<button class="gx-item' + (got ? ' got' : ' locked') + '" ' + dataAttr + '><img src="' + src + '" alt=""><b>' + (got ? name : '?') + '</b><small>' + (got ? 'Earned!' : 'Locked') + '</small></button>';

    $('gxBody').innerHTML =
      '<div class="gx-sec"><div class="gx-sec-h"><h3>🏆 St. Barths Souvenir Trophies</h3><small>Beat Gustavia bosses</small></div><div class="gx-shelf-grid">' +
        TROPHIES28.map(t => mk(SART.base + t.src, t.name, !!s.trophies[t.id], 'data-tr="' + t.id + '"')).join('') +
      '</div></div>' +
      '<div class="gx-sec"><div class="gx-sec-h"><h3>✨ St. Barths Magic Items &amp; Relics</h3><small>Clues only, never answers!</small></div><div class="gx-shelf-grid">' +
        RELICS28.map(r => mk(SART.base + r.src, r.name, !!s.relics[r.id], 'data-rel="' + r.id + '"')).join('') +
      '</div></div>' +
      '<div class="gx-sec"><div class="gx-sec-h"><h3>🌟 Gustavia Stickers (Aspen &amp; Juniper)</h3><small>Also in your Sticker Book!</small></div><div class="gx-shelf-grid">' +
        Object.keys(HOW28).map(id => mk(SART.base + 'stickers/' + id + '.webp', STK_DEF[id][2], stkHas(id), 'data-stk="' + id + '"')).join('') +
      '</div></div>';

    $('gxBody').querySelectorAll('[data-tr]').forEach(b => b.onclick = () => {
      SND.tap(); const t = TROPHIES28.find(x => x.id === b.dataset.tr);
      speak(s.trophies[t.id] ? t.say : t.how, { ch: 'celeste' });
    });
    $('gxBody').querySelectorAll('[data-rel]').forEach(b => b.onclick = () => {
      SND.tap(); const r = RELICS28.find(x => x.id === b.dataset.rel);
      speak(s.relics[r.id] ? r.power : r.how, { ch: 'celeste' });
    });
    $('gxBody').querySelectorAll('[data-stk]').forEach(b => b.onclick = () => {
      SND.tap(); const id = b.dataset.stk;
      speak(stkHas(id) ? STK_DEF[id][2] + '! Looking festive in Gustavia, Aspen!' : HOW28[id], { ch: 'juniper' });
    });
    speak(L28.shelfHi, { ch: 'celeste' });
  }

  // ---- 10. GUSTAVIA CLOSET (Aspen & Juniper St. Barths Outfits!) ----
  function openCloset28() {
    ensureScreen28(); checkRewards28(); VIEW28 = 'closet';
    $('gxHdr').textContent = 'Aspen & Juniper Closet';
    const render = () => {
      const s = S28(), A = aspState(), on = A.on || {};
      $('gxBody').innerHTML =
        '<div class="gx-cl-stage">' +
          '<div class="gx-cl-asp" id="gxClAsp">' + aspenArt(on, 'aspart') + '</div>' +
          '<img class="gx-cl-jun" id="gxClJun" src="' + JUN_IMG() + '" alt="Juniper the red fox">' +
        '</div>' +
        '<div class="gx-sec"><div class="gx-sec-h"><h3>🦊 Juniper&#39;s St. Barths Souvenir Outfits</h3><small>Tap to dress Juniper!</small></div><div class="gx-shelf-grid">' +
          '<button class="gx-item got' + (!s.junLook ? ' on' : '') + '" data-jun=""><img src="' + SART.base + 'chars/juniper_wave.webp" alt=""><b>Classic Juniper</b><small>Ready!</small></button>' +
          JUN_OUTFITS.map(o => {
            const open = junOpen28(o.id);
            return '<button class="gx-item' + (open ? ' got' : ' locked') + (s.junLook === o.id ? ' on' : '') + '" data-jun="' + o.id + '"><img src="' + SART.base + o.src + '" alt=""><b>' + (open ? o.name : '?') + '</b><small>' + (open ? 'Tap to wear' : 'Locked') + '</small></button>';
          }).join('') +
        '</div></div>' +
        '<div class="gx-sec"><div class="gx-sec-h"><h3>👗 Aspen&#39;s Gustavia Dresses &amp; Jewelry</h3><small>Also in Dress Up Aspen!</small></div>' +
          '<div id="gxAspWear">' + wearHtml28('') + '</div>' +
        '</div>';

      $('gxBody').querySelectorAll('[data-jun]').forEach(b => b.onclick = () => {
        const id = b.dataset.jun;
        if (id && !junOpen28(id)) {
          SND.boop(); wiggle(b);
          const o = JUN_OUTFITS.find(x => x.id === id);
          speak(o ? o.how : L28.locked, { ch: 'celeste' });
          return;
        }
        s.junLook = id; save(); SND.pop(); render();
        speak(id ? L28.junDress : L28.junClassic, { ch: 'juniper' });
      });
      bindWear28($('gxAspWear'), render);
    };
    render();
    speak(L28.closetHi, { ch: 'juniper' });
  }

  function openGustavia28() {
    ensureScreen28();
    show('gxScr');
    S28().seen = 1; save();
    renderHub28();
    speak(L28.welcome, { ch: 'juniper' });
  }

  // ---- Featured Game Center Tile (#tGustavia) + St. Barths Hub Bridge ----
  function gxTile() {
    const tiles = document.querySelector('#home .tiles');
    if (!tiles) return;
    let b = $('tGustavia');
    if (!b) {
      b = h('button', 'tile t-gx',
        '<span class="gxbadge">Event</span>' +
        '<span class="tic" id="tGxIc"></span>' +
        '<b>Gustavia Noël</b>' +
        '<small id="tGxSub">Tree · Snow · Math</small>'
      );
      b.id = 'tGustavia';
      b.setAttribute('aria-label', 'Gustavia Special Edition Christmas Event in St. Barths');
      const after = $('tXmas') || $('tSam') || tiles.firstChild;
      tiles.insertBefore(b, after ? after.nextSibling : tiles.firstChild);
      b.onclick = e => { SND.tap(); hush(); try { sparkAt(e.clientX, e.clientY, 12); } catch (x) {} openGustavia28(); };
    }
    const ic = $('tGxIc');
    if (ic) ic.innerHTML = '<img class="artui gx-ic-a" src="' + SART.base + 'stickers/gx_tree.webp" alt=""><img class="artui gx-ic-b" src="' + SART.base + 'stickers/gx_snowman.webp" alt="">';
  }

  function injectSb26Bridge() {
    const sb = $('sbhub');
    if (!sb || $('gxSbBridge')) return;
    const target = sb.querySelector('.rd-body') || sb.querySelector('.sb-body') || sb.querySelector('.sbh-body') || sb;
    const btn = h('button', 'gx-sb-link',
      '<img src="' + SART.base + 'stickers/gx_tree.webp" alt="">' +
      '<span>🎄 Gustavia Christmas Event: Tree, Snowman, Cookies &amp; Bosses!</span>'
    );
    btn.id = 'gxSbBridge';
    btn.onclick = () => { SND.tap(); hush(); openGustavia28(); };
    if (target.children.length > 1) target.insertBefore(btn, target.children[1]);
    else target.appendChild(btn);
  }

  const _gh28 = goHome;
  goHome = function (...a) {
    clearTimeout(lockTimer28); RUN28 = null;
    const r = _gh28.apply(this, a);
    try { gxTile(); } catch (e) {}
    return r;
  };
  try { gxTile(); } catch (e) {}
  try {
    if (window.SB26W && typeof SB26W.openHub === 'function') {
      const _oh26 = SB26W.openHub;
      SB26W.openHub = function (...a) {
        const r = _oh26.apply(this, a);
        try { setTimeout(injectSb26Bridge, 30); } catch (e) {}
        return r;
      };
    }
  } catch (e) {}

  // ---- Register EVERY spoken line for pre-recorded VO harvesting & Whisper QC ----
  const _vl28 = window.__v16lines;
  window.__v16lines = (add, gen, N) => {
    if (_vl28) _vl28(add, gen, N);
    const jLines = [
      L28.welcome, L28.hubTap, L28.treeHi, L28.treeSave, L28.treeNeed,
      L28.snowHi, L28.snowSave, L28.cookieHi, L28.cookieBake, L28.cookieFull,
      L28.closetHi, L28.junClassic, L28.junDress, L28.fastHi, L28.fastSpam, L28.fastMiss,
      L28.mathHi, L28.wordHi, L28.wordWrong, L28.wordDone, L28.gameDone,
      L28.qCount, L28.qAdd, L28.qSub, L28.qTen, L28.qDbl, L28.qCompare,
      ...L28.cheers,
      ...Object.values(HOW28),
      ...Object.keys(HOW28).map(id => STK_DEF[id][2] + '! Looking festive in Gustavia, Aspen!'),
      ...LOOKS28.map(l => l.name + '! Looking festive in Gustavia, Aspen!'),
      ...JEWELS28.map(j => j.name + '! Looking festive in Gustavia, Aspen!'),
    ];
    jLines.forEach(t => add(t, 'juniper'));

    const cLines = [
      L28.shelfHi, L28.locked, L28.logicHi, L28.wordClue, L28.bossWin, L28.spiceClue,
      ...LOOKS28.map(l => l.how),
      ...JEWELS28.map(j => j.how),
      ...JUN_OUTFITS.map(o => o.how),
      ...TROPHIES28.map(t => t.how),
      ...TROPHIES28.map(t => t.say),
      ...RELICS28.map(r => r.how),
      ...RELICS28.map(r => r.power),
      ...LOGIC_BANK.map(q => q.say),
      ...Object.values(BOSSES28).map(b => b.intro),
    ];
    cLines.forEach(t => add(t, 'celeste'));

    [L28.lanternClue, L28.sandglassClue].forEach(t => add(t, 'marcus'));
    WF_PUZZLES.forEach(p => p.words.forEach(w => { add(w.say, 'juniper'); add(w.win, 'juniper'); }));
  };

  window.GX28 = {
    open: openGustavia28, renderHub: renderHub28, openTree: openTree28, openSnowman: openSnowman28,
    openCookies: openCookies28, startMath: startMathGame28, startLogic: startLogic28,
    startWordFind: startWordFind28, startBoss: startBoss28, openShelf: openShelf28,
    openCloset: openCloset28, state: S28, checkRewards: checkRewards28,
    LOOKS28, JEWELS28, JUN_OUTFITS, TROPHIES28, RELICS28, WF_PUZZLES, LOGIC_BANK, HOW28, L28,
    get run() { return RUN28; }
  };
})();
