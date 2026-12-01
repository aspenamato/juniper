// ---------- t115u: Rainbow Garden, mastery engine, parent dashboard, Juniper Key ----------
// Merge-only ST.pg. One-time backup juniperLearn.pre_pg23. Never rewrite plays, stars, relics, or other saves.
// Family Cloud (Supabase) is designed but not built in this slice.
(function () {
  const PG_ART = (SART && SART.base ? SART.base : '../art/') + 'pg23/';
  const CHAR = n => (SART && SART.base ? SART.base : '../art/') + 'chars/' + n + '.webp';
  const DAY_MS = 86400000;
  const PGSK = [
    { id: 'count20', sub: 'math', name: 'Count to 20', band: 'K' },
    { id: 'count100', sub: 'math', name: 'Number hops', band: 'K–1' },
    { id: 'compare', sub: 'math', name: 'More or less', band: 'K–1' },
    { id: 'skip', sub: 'math', name: 'Skip-count hops', band: '1' },
    { id: 'make10', sub: 'math', name: 'Make 10', band: 'K–1' },
    { id: 'bonds20', sub: 'math', name: 'Bonds to 20', band: '1' },
    { id: 'add20', sub: 'math', name: 'Add within 20', band: '1' },
    { id: 'add30', sub: 'math', name: 'Add bigger numbers', band: '1–2' },
    { id: 'sub20', sub: 'math', name: 'Take away', band: '1' },
    { id: 'sub30', sub: 'math', name: 'Bigger take-aways', band: '1–2' },
    { id: 'mixed', sub: 'math', name: 'Plus and minus', band: '1–2' },
    { id: 'place', sub: 'math', name: 'Tens and ones', band: '1' },
    { id: 'story', sub: 'math', name: 'Story problems', band: '1–2' },
    { id: 'clock', sub: 'math', name: 'Clock time', band: '1–2' },
    { id: 'shapes', sub: 'math', name: 'Shapes', band: 'K–1' },
    { id: 'groups', sub: 'math', name: 'Equal groups', band: '2' },
    { id: 'coins', sub: 'math', name: 'Coins', band: '1–2' },
    { id: 'letters', sub: 'read', name: 'Letter sounds', band: 'K' },
    { id: 'firstlast', sub: 'read', name: 'First sounds', band: 'K' },
    { id: 'cvc', sub: 'read', name: 'Build a word', band: 'K–1' },
    { id: 'families', sub: 'read', name: 'Word families', band: 'K–1' },
    { id: 'rhyme', sub: 'read', name: 'Rhymes', band: 'K–1' },
    { id: 'digraph', sub: 'read', name: 'sh, ch, th', band: '1' },
    { id: 'magice', sub: 'read', name: 'Magic e', band: '1–2' },
    { id: 'vteam', sub: 'read', name: 'Vowel teams', band: '1–2' },
    { id: 'sight1', sub: 'read', name: 'Sight words', band: 'K–1' },
    { id: 'sight2', sub: 'read', name: 'More sight words', band: '1–2' },
    { id: 'sentence', sub: 'read', name: 'Build a sentence', band: '1–2' },
    { id: 'meaning', sub: 'read', name: 'Story time', band: '1–2' },
    { id: 'ppat', sub: 'logic', name: 'Picture patterns', band: 'K–1' },
    { id: 'npat', sub: 'logic', name: 'Number patterns', band: '1' },
    { id: 'odd', sub: 'logic', name: 'Odd one out', band: 'K–1' },
    { id: 'seq', sub: 'logic', name: 'First, next, last', band: 'K–1' },
    { id: 'deduce', sub: 'logic', name: 'Clue puzzles', band: '1–2' },
    { id: 'sudoku', sub: 'logic', name: 'Sudoku fun', band: '1–2' },
    { id: 'sort', sub: 'logic', name: 'Sort and pack', band: 'K–1' },
    { id: 'esnum', sub: 'spanish', name: 'Números', band: 'K–1' },
    { id: 'escolor', sub: 'spanish', name: 'Colores', band: 'K–1' },
    { id: 'esanim', sub: 'spanish', name: 'Animales', band: 'K–1' },
    { id: 'esphrase', sub: 'spanish', name: 'Frases', band: '1' },
    { id: 'esthing', sub: 'spanish', name: 'Cosas', band: '1' }
  ];
  const SKN = Object.fromEntries(PGSK.map(s => [s.id, s]));
  const PGACT = {
    m_count: 'count20', m_count20: 'count20', m_next: 'count100', m_numline: 'count100', t_runway: 'count100', t_skate: 'count20', k_fairway: 'count20', k_rink: 'count20',
    m_compare: 'compare', m_compare2: 'compare', m_gator: 'compare',
    m_skip: 'skip', m_join: 'count20',
    m_make10: 'make10', m_bonds10: 'make10', m_flash: 'make10',
    m_bonds20: 'bonds20', m_family: 'bonds20',
    m_doubles: 'add20', m_add10: 'add20', m_add20: 'add30', m_add3: 'add30', m_addtens: 'add30',
    m_sub10: 'sub20', m_sub20: 'sub30', m_more: 'sub20',
    m_mixed: 'mixed', m_missing: 'mixed', m_balance: 'mixed',
    m_tens: 'place', m_tenmore: 'place', t_seats: 'place',
    m_wp: 'story', t_bags: 'story', t_golf: 'story',
    m_clock: 'clock', t_clock: 'clock',
    m_shapes: 'shapes', m_groups: 'groups', t_cab: 'coins',
    r_case: 'letters', r_letters: 'letters', k_trace: 'letters', k_hunt: 'letters', k_signs: 'letters',
    r_begin: 'firstlast', r_end: 'firstlast',
    r_vowel: 'cvc', r_blend: 'cvc', r_build: 'cvc', r_train: 'cvc', r_wordpic: 'cvc', t_blend: 'cvc', t_cloud: 'cvc',
    r_family: 'families', r_rhyme: 'rhyme',
    r_digraph: 'digraph', r_silente: 'magice', r_vteam: 'vteam',
    r_hf: 'sight1', r_sw1: 'sight1', t_swpass: 'sight1', t_wfind: 'sight1',
    r_sw2: 'sight2', r_sw3: 'sight2', r_sw4: 'sight2',
    r_sentence: 'sentence', r_fix: 'sentence', t_sent: 'sentence', t_order: 'sentence',
    r_fill: 'meaning', r_check: 'meaning', r_pick: 'meaning', r_stories: 'meaning', t_sense: 'meaning',
    l_ppat: 'ppat', t_pattern: 'ppat', l_npat: 'npat', l_grow: 'npat',
    l_odd: 'odd', l_seq: 'seq',
    l_who3: 'deduce', l_who4: 'deduce', l_seats: 'deduce', l_race: 'deduce', t_map: 'deduce',
    l_psud: 'sudoku', l_nsud: 'sudoku', t_wsud: 'sudoku', l_detective: 'meaning', t_sort: 'sort',
    s_num1: 'esnum', s_num2: 'esnum', s_colors: 'escolor', s_animals: 'esanim', s_phrases: 'esphrase', s_things: 'esthing', s_match: 'esthing', t_es: 'esphrase',
    // skate warm-up / step-up / champion share a skill
    sk_sprint1: 'add20', sk_sprint2: 'add30', sk_sprint3: 'mixed',
    sk_laps1: 'story', sk_laps2: 'story', sk_laps3: 'story',
    sk_score1: 'add20', sk_score2: 'add30', sk_score3: 'add30',
    sk_spins1: 'groups', sk_spins2: 'groups', sk_spins3: 'groups',
    sk_cocoa1: 'coins', sk_cocoa2: 'coins', sk_cocoa3: 'coins',
    sk_bros1: 'add20', sk_bros2: 'mixed', sk_bros3: 'mixed',
    sk_order1: 'compare', sk_order2: 'compare', sk_order3: 'compare',
    sk_clock1: 'clock', sk_clock2: 'clock', sk_clock3: 'clock',
    sk_sight1: 'sight1', sk_sight2: 'sight1', sk_sight3: 'sight2',
    sk_build1: 'sentence', sk_build2: 'sentence', sk_build3: 'sentence',
    sk_fix1: 'sentence', sk_fix2: 'sentence', sk_fix3: 'sentence',
    sk_read1: 'meaning', sk_read2: 'meaning', sk_read3: 'meaning',
    sk_wfind1: 'sight1', sk_wfind2: 'sight1', sk_wfind3: 'sight2',
    sk_vocab1: 'rhyme', sk_vocab2: 'meaning', sk_vocab3: 'meaning',
    sk_combo1: 'ppat', sk_combo2: 'ppat', sk_combo3: 'npat',
    sk_who1: 'deduce', sk_who2: 'deduce', sk_who3: 'deduce',
    sk_line1: 'deduce', sk_line2: 'deduce', sk_line3: 'deduce',
    sk_sud1: 'sudoku', sk_sud2: 'sudoku', sk_sud3: 'sudoku',
    sk_rink1: 'sort', sk_rink2: 'sort', sk_rink3: 'sudoku',
    sk_es1: 'esphrase', sk_es2: 'esphrase', sk_es3: 'esphrase',
    t_mix: 'mixed', k_baldwin: 'mixed', k_finish: 'mixed'
  };

  function pgBackup() {
    try { if (localStorage.getItem('juniperLearn') && !localStorage.getItem('juniperLearn.pre_pg23')) localStorage.setItem('juniperLearn.pre_pg23', localStorage.getItem('juniperLearn')); } catch (e) {}
  }
  function pgState() {
    pgBackup();
    const d = { v: 1, ev: [], sk: {}, days: {}, ch: { n: 0, last: 0, hist: [] }, ws: [], cele: {}, seen: 0, seeded: 0, since: Date.now() };
    const cur = ST.pg && typeof ST.pg === 'object' && !Array.isArray(ST.pg) ? ST.pg : {};
    const T = Object.assign({}, d, cur);
    ['ev', 'ws'].forEach(k => { if (!Array.isArray(T[k])) T[k] = []; });
    ['sk', 'days', 'cele'].forEach(k => { if (!T[k] || typeof T[k] !== 'object') T[k] = {}; });
    if (!T.ch || typeof T.ch !== 'object') T.ch = { n: 0, last: 0, hist: [] };
    if (!Array.isArray(T.ch.hist)) T.ch.hist = [];
    ST.pg = T;
    if (!T.seeded) pgSeed();
    return ST.pg;
  }
  function pgSeed() {
    const P = ST.pg;
    Object.keys(ST.plays || {}).forEach(id => {
      const sk = PGACT[id]; if (!sk) return;
      const n = ST.plays[id] || 0, miss = (ST.miss && ST.miss[id]) || 0;
      const s = P.sk[sk] || (P.sk[sk] = { c: 0, n: 0, ok: 0, miss: 0, hint: 0, ms: 0, last: 0, box: 1 });
      // soft prior only: medals hint she has practiced, they do not crown a flower on their own
      const add = Math.min(12, n * 3 - miss);
      if (add > 0) { s.c = Math.min(55, Math.max(s.c, 20 + add)); s.n += Math.min(n, 3); }
    });
    P.seeded = 1; try { save(); } catch (e) {}
  }
  function pgSkillOf(id) { return PGACT[id] || null; }
  function pgToday() { const d = new Date(); const z = d.getTimezoneOffset() * 60000; return new Date(d - z).toISOString().slice(0, 10); }
  function pgRec(s) {
    if (!s || !s.n) return 'new';
    const stale = s.last && (Date.now() - s.last > 21 * DAY_MS);
    if (s.c >= 80 && s.n >= 6 && !stale) return 'glow';
    if (s.n >= 3 && (s.c < 45 || (stale && s.c >= 60))) return 'visit';
    return 'grow';
  }
  function pgKidTag(st) { return st === 'glow' ? 'Glowing!' : st === 'grow' ? 'Growing!' : st === 'visit' ? 'Come visit!' : 'A new seed'; }
  function pgParentTag(st) { return st === 'glow' ? 'Mastered' : st === 'grow' ? 'Learning' : st === 'visit' ? 'Needs review' : 'Not started'; }

  function pgRecord(ok) {
    if (!RUN || !RUN.id) return;
    const id = (cur && cur() && cur().meta && cur().meta.from) || RUN.id;
    if (id === 'pg_chal' && cur && cur() && cur().meta && cur().meta.skill) { /* challenge item carries skill */ }
    const sk = (cur && cur() && cur().meta && cur().meta.skill) || pgSkillOf(id);
    if (!sk) return;
    const P = pgState();
    const ms = Math.max(0, Math.round(performance.now() - (PG._t0 || performance.now())));
    const hint = !!(RUN.hinted || RUN.itemPow);
    const ev = { t: Date.now(), id, sk, ok: ok ? 1 : 0, hint: hint ? 1 : 0, relic: RUN.relicUsed ? 1 : 0, ms, src: RUN.mode || 'free' };
    P.ev.push(ev); if (P.ev.length > 2000) P.ev = P.ev.slice(-2000);
    const s = P.sk[sk] || (P.sk[sk] = { c: 0, n: 0, ok: 0, miss: 0, hint: 0, ms: 0, last: 0, box: 1 });
    s.n++; s.last = ev.t; if (ok) s.ok++; else s.miss++; if (hint) s.hint++;
    s.ms = s.ms ? Math.round(s.ms * 0.7 + ms * 0.3) : ms;
    let dlt = ok ? (hint ? 4 : 8) : -7;
    if (ok && ms < 8000) dlt += 2;
    if (ok && ms > 20000) dlt -= 1;
    s.c = Math.max(0, Math.min(100, Math.round(s.c + dlt * (ok ? (1 - s.c / 160) : (0.4 + s.c / 160)))));
    if (!ok) s.box = 1; else if (s.c >= 80 && s.n >= 6) s.box = Math.min(5, (s.box || 1) + 1);
    const day = P.days[pgToday()] || (P.days[pgToday()] = { n: 0, ms: 0, ok: 0 });
    day.n++; day.ms += ms; if (ok) day.ok++;
    try { save(); } catch (e) {}
    if (ok && !hint && pgRec(s) === 'glow') pgMaybeCele(sk);
  }

  function pgSummary() {
    const P = pgState();
    const rows = PGSK.map(sk => ({ ...sk, s: P.sk[sk.id] || { c: 0, n: 0 }, st: pgRec(P.sk[sk.id]) }));
    const glow = rows.filter(r => r.st === 'glow').length;
    const grow = rows.filter(r => r.st === 'grow').length;
    const visit = rows.filter(r => r.st === 'visit').length;
    const neu = rows.filter(r => r.st === 'new').length;
    return { rows, glow, grow, visit, neu, stripes: Math.max(0, Math.min(7, glow + (grow >= 2 ? 1 : 0))) };
  }
  function pgRecommend() {
    const { rows } = pgSummary();
    const order = ['visit', 'grow', 'new'];
    for (const st of order) {
      const pick = rows.filter(r => r.st === st).sort((a, b) => (a.s.last || 0) - (b.s.last || 0))[0];
      if (pick) {
        const act = Object.keys(PGACT).find(id => PGACT[id] === pick.id && C.BY && C.BY[id] && id.indexOf('sk_') !== 0) || Object.keys(PGACT).find(id => PGACT[id] === pick.id && C.BY && C.BY[id]);
        const line = st === 'visit' ? `Juniper wants to visit ${pick.name} with you!` : st === 'grow' ? `${pick.name} is growing so well. Let's help it glow!` : `A new adventure: ${pick.name}!`;
        return { skill: pick, act, line, st };
      }
    }
    return { skill: rows[0], act: 'm_count', line: "Let's grow a new flower together!", st: 'new' };
  }
  function pgChallengeDue() {
    const last = (pgState().ch && pgState().ch.last) || 0;
    return !last || (Date.now() - last > 6 * DAY_MS);
  }

  // ----- celebrations (voice-led, positive only) -----
  const PG_LINES = {
    welcome: "Welcome to your Rainbow Garden, Aspen! Every flower is a skill you are growing.",
    next: rec => rec.line,
    tapGlow: sk => `${sk.name} is glowing, Aspen! You grew this flower all by practicing.`,
    tapGrow: sk => `${sk.name} is growing! Let's play and help it bloom.`,
    tapVisit: sk => `${sk.name} missed you! Let's visit this flower together.`,
    tapNew: sk => `This is a new seed for ${sk.name}. Want to help it grow?`,
    uni3: "A unicorn came to visit your garden, Aspen! Your flowers are shining.",
    uni8: "The unicorn is so proud of you, Aspen! Look at all these glowing flowers.",
    uni15: "Aspen, your Rainbow Garden is amazing! The unicorn wants to dance with you.",
    tedStick: "I brought you a sticker, Aspen! It's sparkly, just like your garden.",
    touWell: "Well done, Aspen. A little rainbow, just for you.",
    mareRide: "Climb up, Aspen. Let's ride the rainbow trail!",
    teriChal: "Glow sticks up, Aspen! You did the Juniper Challenge!",
    chalIntro: "Juniper Challenge time! A rainbow of questions, just for you.",
    chalDone: n => n >= 8 ? `You lit up the rainbow, Aspen! ${n} shining answers!` : n >= 1 ? `What a great challenge, Aspen! You got ${n} shining answers. Let's grow some more flowers!` : `What a great start, Aspen! Let's grow some more flowers together!`,
    val: "You grew a new flower, Aspen! I knew you could!",
    nik: "Rainbow power, Aspen! Let's go again!",
    lan: "That was amazing, Aspen! Race you to the next flower!",
    oli: "Your garden is so pretty, Aspen!",
    sof: "Hooray, Aspen! The unicorn is smiling at you!"
  };
  const FRIENDS = [
    { id: 'valentina', file: 'valentina_cheer', line: PG_LINES.val, ch: 'valentina' },
    { id: 'nikko', file: 'nikko_cheer', line: PG_LINES.nik, ch: 'nikko' },
    { id: 'landen', file: 'landen_cheer', line: PG_LINES.lan, ch: 'landen' },
    { id: 'olivia', file: 'olivia_cheer', line: PG_LINES.oli, ch: 'olivia' },
    { id: 'sofia', file: 'sofia_cheer', line: PG_LINES.sof, ch: 'sofia' },
    { id: 'toulouse', file: 'toulouse_cheer', line: PG_LINES.touWell, ch: 'toulouse' },
    { id: 'teddy', file: 'teddy_cheer', line: PG_LINES.tedStick, ch: 'teddy' },
    { id: 'teri', file: 'teri_wave', line: PG_LINES.teriChal, ch: 'teri' }
  ];

  function pgMaybeCele(sk) {
    const P = pgState();
    if (P.cele['sk:' + sk]) return;
    P.cele['sk:' + sk] = Date.now();
    const glow = pgSummary().glow;
    const uni = glow >= 15 ? 'uni15' : glow >= 8 ? 'uni8' : glow >= 3 ? 'uni3' : null;
    if (uni && !P.cele[uni]) { P.cele[uni] = Date.now(); try { save(); } catch (e) {} pgShowCele('uni', PG_LINES[uni], 'juniper'); return; }
    try { save(); } catch (e) {}
    const pal = glow % 2 ? 'teddy' : 'toulouse';
    const line = pal === 'teddy' ? PG_LINES.tedStick : PG_LINES.touWell;
    pgShowCele(pal, line, pal);
  }
  // celebrations wait until the game / question set is over (never mid-question); queued and shown on the next calm screen (home, garden, hubs)
  const PGQ = [];
  const pgBusy = () => !!document.querySelector('#play.on, #intro.on, #start.on, #cele.on, #reveal.on, #story.on, #meet.on, #chest.on, #bossIntro.on, #bossintro.on, #infoov.on, #spStory.on, #spCorner.on, #pgCele.on, .stkrev, .rwcele, .accele, .reveal, #rideov');
  function pgShowCele(kind, line, ch) { PGQ.push([kind, line, ch]); if (PGQ.length > 3) PGQ.splice(0, PGQ.length - 3); setTimeout(pgCeleTick, 50); }
  function pgCeleTick() { if (!PGQ.length || pgBusy()) return; const [kind, line, ch] = PGQ.shift(); pgShowCeleNow(kind, line, ch); }
  setInterval(pgCeleTick, 900);
  function pgShowCeleNow(kind, line, ch) {
    pgScreens();
    const box = $('pgCele'); if (!box) return;
    const art = kind === 'uni' ? `<img src="${PG_ART}unicorn.webp" alt="">`
      : kind === 'teri' ? `<img src="${CHAR('teri_wave')}" alt=""><img src="${PG_ART}unicorn.webp" alt="">`
      : kind === 'teddy' ? `<img src="${CHAR('teddy_cheer')}" alt="">`
      : kind === 'toulouse' ? `<img src="${CHAR('toulouse_cheer')}" alt="">`
      : kind === 'marengo' ? `<img src="${CHAR('ride_aspen')}" alt=""><img src="${CHAR('marengo_cheer')}" alt="">`
      : `<img src="${CHAR('juniper_cheer')}" alt="">`;
    const title = kind === 'uni' ? 'A unicorn visit!' : kind === 'teri' ? 'Glow sticks up!' : kind === 'marengo' ? 'Ride the trail!' : 'Hooray, Aspen!';
    box.innerHTML = `<div class="pg-celebox${ST.voice !== false ? ' vo-on' : ''}"><div class="pg-celeart">${art}</div><h3>${title}</h3><p>${ST.voice === false ? line : ''}</p><button class="pg-go" id="pgCeleGo">Let's go!</button></div>`;
    box.classList.add('on');
    speak(line, { ch: ch || 'juniper' });
    $('pgCeleGo').onclick = () => { SND.tap(); hush(); box.classList.remove('on'); };
  }

  // ----- flower SVG -----
  function pgBloomSvg(st, i) {
    const cols = ['#ffd54a', '#ff8ad4', '#7b6cff', '#4ec6ff', '#5ee07a', '#ff9a2e'];
    const c = cols[i % cols.length];
    if (st === 'new') return `<svg viewBox="0 0 80 80"><ellipse cx="40" cy="70" rx="16" ry="6" fill="#7bb85a" opacity=".7"/><path d="M40 70 C38 50 36 40 40 28" stroke="#2f9e44" stroke-width="4" fill="none"/><ellipse cx="40" cy="24" rx="8" ry="10" fill="#b8e986" stroke="#3b2147" stroke-width="2"/></svg>`;
    if (st === 'grow') return `<svg viewBox="0 0 80 80"><ellipse cx="40" cy="72" rx="18" ry="6" fill="#7bb85a" opacity=".7"/><path d="M40 72 V30" stroke="#2f9e44" stroke-width="5"/><path d="M40 50 Q28 44 24 52" fill="#3cb464" stroke="#3b2147" stroke-width="2"/><circle cx="40" cy="26" r="16" fill="${c}" stroke="#3b2147" stroke-width="3"/><circle cx="40" cy="26" r="6" fill="#fff36b" stroke="#3b2147" stroke-width="2"/></svg>`;
    // glow / visit: full bloom; visit has a little sparkle but still a happy flower
    const spark = st === 'visit' ? `<path d="M66 12 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#fff36b" stroke="#3b2147" stroke-width="1.5"/>` : '';
    return `<svg viewBox="0 0 80 80">${spark}<ellipse cx="40" cy="74" rx="20" ry="6" fill="#7bb85a" opacity=".7"/><path d="M40 74 V38" stroke="#2f9e44" stroke-width="5"/><path d="M40 56 Q26 48 20 58" fill="#3cb464" stroke="#3b2147" stroke-width="2"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="40" cy="24" rx="9" ry="16" transform="rotate(${a} 40 28)" fill="${c}" stroke="#3b2147" stroke-width="2.5"/>`).join('')}<circle cx="40" cy="28" r="8" fill="#fff36b" stroke="#3b2147" stroke-width="2.5"/></svg>`;
  }

  function pgScreens() {
    if ($('pgS')) return;
    const s = h('div', 'screen', `<div class="topbar"><button class="tb" id="pgHome" aria-label="Home">${ICON.home}</button><div class="hdr">Rainbow Garden</div><div class="starcount" id="pgStars"></div></div>
      <div class="pg-wrap">
        <div class="pg-hero" id="pgHero"><img class="pg-bg" alt="" src="${PG_ART}garden.webp"><div class="pg-cast" id="pgCast"></div></div>
        <div class="pg-rainbow" id="pgRainbow" aria-hidden="true"></div>
        <div class="pg-beds" id="pgBeds"></div>
        <div class="pg-trail" id="pgTrail"></div>
        <div class="pg-friends" id="pgFriends"></div>
      </div>`);
    s.id = 'pgS'; document.body.appendChild(s);
    $('pgHome').onclick = () => { SND.tick(); hush(); goHome(); };
    const cele = h('div', '', ''); cele.id = 'pgCele'; document.body.appendChild(cele);
    const gate = h('div', '', ''); gate.id = 'pgGate'; document.body.appendChild(gate);
    const dash = h('div', '', ''); dash.id = 'pgDash'; document.body.appendChild(dash);
    const pr = h('div', '', ''); pr.id = 'pgPrint'; document.body.appendChild(pr);
  }

  function openGarden(opts) {
    pgScreens(); pgState(); setStars(); show('pgS');
    const sum = pgSummary();
    $('pgCast').innerHTML = `<img class="pg-ride" src="${CHAR('ride_aspen')}" alt="">
      <img class="pg-jun" src="${CHAR('juniper_riding')}" alt="">
      <img class="pg-uni" src="${PG_ART}unicorn.webp" alt="">
      <span class="pg-dogs"><img src="${CHAR('toulouse_wave')}" alt=""><img src="${CHAR('teddy_wave')}" alt=""></span>`;
    $('pgRainbow').innerHTML = [0, 1, 2, 3, 4, 5, 6].map(i => `<i class="${i < sum.stripes ? 'on' : ''}"></i>`).join('');
    const beds = { math: 'Math flowers', read: 'Word flowers', logic: 'Puzzle flowers', spanish: 'Spanish flowers' };
    $('pgBeds').innerHTML = Object.entries(beds).map(([sub, title]) => {
      const fl = sum.rows.filter(r => r.sub === sub);
      return `<div class="pg-bed"><h3>${title}</h3><div class="pg-flowers">${fl.map((r, i) => `<button class="pg-fl ${r.st}" data-sk="${r.id}"><span class="pg-bloom">${pgBloomSvg(r.st, i)}</span><b>${r.name}</b><small>${pgKidTag(r.st)}</small></button>`).join('')}</div></div>`;
    }).join('');
    $('pgBeds').querySelectorAll('.pg-fl').forEach(b => {
      b.onclick = e => {
        const sk = SKN[b.dataset.sk]; if (!sk) return;
        SND.tap();
        const st = pgRec(pgState().sk[sk.id]);
        const line = st === 'glow' ? PG_LINES.tapGlow(sk) : st === 'grow' ? PG_LINES.tapGrow(sk) : st === 'visit' ? PG_LINES.tapVisit(sk) : PG_LINES.tapNew(sk);
        speak(line, { ch: 'juniper' });
        sparkAt && sparkAt(e.clientX, e.clientY, 10);
      };
    });
    const rec = pgRecommend();
    const due = pgChallengeDue();
    $('pgTrail').innerHTML = `<div class="pg-next"><b>Next adventure</b><p>${rec.line}</p></div>
      <button class="pg-go" id="pgPlayNext">Let's play!</button>
      ${due ? `<button class="pg-chalbtn" id="pgChal">Juniper Challenge</button>` : ''}`;
    $('pgPlayNext').onclick = () => { SND.tap(); hush(); pgStartAct(rec.act); };
    const cb = $('pgChal'); if (cb) cb.onclick = () => { SND.tap(); hush(); startChallenge(); };
    $('pgFriends').innerHTML = FRIENDS.filter(f => f.id !== 'teri' || (pgState().ch && pgState().ch.n)).map(f => `<button data-id="${f.id}"><img src="${CHAR(f.file)}" alt=""><span>${f.id[0].toUpperCase() + f.id.slice(1)}</span></button>`).join('');
    $('pgFriends').querySelectorAll('button').forEach(b => {
      b.onclick = e => { const f = FRIENDS.find(x => x.id === b.dataset.id); if (!f) return; SND.tap(); speak(f.line, { ch: f.ch }); sparkAt && sparkAt(e.clientX, e.clientY, 8); };
    });
    if (!opts || !opts.quiet) {
      const P = pgState();
      if (!P.seen) { P.seen = 1; try { save(); } catch (e) {} speak(PG_LINES.welcome, { ch: 'juniper' }); }
      else if (due) speak('Your Rainbow Garden is growing, Aspen! The Juniper Challenge is ready when you are.', { ch: 'juniper' });
      else speak(rec.line, { ch: 'juniper' });
    }
  }

  function pgStartAct(id) {
    if (!id || !C.BY || !C.BY[id]) { openShelves && openShelves(); return; }
    PG.back = 'garden';
    startActivity(id, 'free');
  }
  const _gb = goBack;
  goBack = function () { if (PG.back === 'garden') { PG.back = null; openGarden({ quiet: 1 }); return; } return _gb.apply(this, arguments); };

  // ----- Juniper Challenge -----
  function pgChalItems() {
    const recs = pgSummary().rows.slice().sort((a, b) => {
      const w = { visit: 0, grow: 1, glow: 2, new: 3 };
      return (w[a.st] - w[b.st]) || ((a.s.last || 0) - (b.s.last || 0));
    });
    const items = [];
    const used = new Set();
    const take = (sk, want) => {
      const ids = Object.keys(PGACT).filter(id => PGACT[id] === sk.id && C.BY && C.BY[id] && C.BY[id].gen);
      for (const id of ids) {
        if (items.length >= want) return;
        try {
          const its = C.makeItems(C.BY[id]);
          const it = (its || []).find(x => x && x.say);
          if (it) { it.meta = Object.assign({}, it.meta || {}, { from: id, skill: sk.id }); items.push(it); used.add(id); return; }
        } catch (e) {}
      }
    };
    recs.forEach(sk => { if (items.length < 10) take(sk, items.length + 1); });
    // fill
    const all = Object.keys(PGACT);
    for (let i = 0; items.length < 10 && i < all.length; i++) {
      const id = all[Math.floor(Math.random() * all.length)];
      if (used.has(id) || !C.BY[id]) continue;
      try { const its = C.makeItems(C.BY[id]); const it = (its || [])[0]; if (it) { it.meta = Object.assign({}, it.meta || {}, { from: id, skill: PGACT[id] }); items.push(it); used.add(id); } } catch (e) {}
    }
    return items.slice(0, 10);
  }
  function startChallenge() {
    if (!C.BY.pg_chal) {
      const a = { id: 'pg_chal', subj: 'math', title: 'Juniper Challenge', who: 'juniper', line: 'A rainbow of questions, just for you!', icon: 'star', n: 0, gen: pgChalItems };
      C.A.push(a); C.BY[a.id] = a;
    }
    PG.back = 'garden'; PG._chal = 1;
    startActivity('pg_chal', 'pgchal');
    setTimeout(() => { const el = $('introTier'); if (el && RUN && RUN.id === 'pg_chal') el.innerHTML = '<span class="tierpill">Rainbow quiz</span>'; }, 0);
    speak(PG_LINES.chalIntro, { ch: 'juniper' });
  }

  // ----- parent gate + dashboard -----
  function pgBindGate() {
    document.querySelectorAll('.starcount').forEach(el => {
      if (el._pgGate) return; el._pgGate = 1;
      let t = 0;
      const down = ev => { if (ev.button && ev.button !== 0) return; t = setTimeout(() => { t = 0; pgOpenGate(); }, 750); };
      const up = () => { if (t) { clearTimeout(t); t = 0; } };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointerleave', up);
      el.addEventListener('pointercancel', up);
    });
  }
  function pgOpenGate() {
    pgScreens();
    const a = 12 + Math.floor(Math.random() * 18), b = 11 + Math.floor(Math.random() * 18);
    PG._ans = a + b; PG._tries = 0;
    const g = $('pgGate');
    g.innerHTML = `<div class="pg-modal"><button class="pg-close" id="pgGateX" aria-label="Close">×</button>
      <h2>Grown-ups only</h2>
      <p>Solve this, then you can see Aspen's progress.</p>
      <div class="pg-q">${a} + ${b} = ?</div>
      <input id="pgGateIn" type="text" inputmode="numeric" autocomplete="off" aria-label="Answer">
      <div class="pg-row"><button class="pg-go" id="pgGateGo">Open</button></div>
      <p id="pgGateMsg"></p></div>`;
    g.classList.add('on');
    $('pgGateX').onclick = () => { SND.tick(); g.classList.remove('on'); };
    const go = () => {
      const v = parseInt(($('pgGateIn').value || '').trim(), 10);
      if (v === PG._ans) { SND.ding && SND.ding(); g.classList.remove('on'); pgOpenDash(); }
      else { SND.boop && SND.boop(); PG._tries++; $('pgGateMsg').textContent = PG._tries >= 3 ? 'Not this time. Try again later.' : 'Not quite. Try again!'; if (PG._tries >= 3) setTimeout(() => g.classList.remove('on'), 900); }
    };
    $('pgGateGo').onclick = go;
    $('pgGateIn').onkeydown = e => { if (e.key === 'Enter') go(); };
    setTimeout(() => { try { $('pgGateIn').focus(); } catch (e) {} }, 200);
  }
  function pgOpenDash() {
    pgScreens(); const sum = pgSummary(); const P = pgState();
    const days = Object.keys(P.days || {}).sort();
    const week = days.filter(d => d >= pgWeekStart());
    const weekMs = week.reduce((s, d) => s + (P.days[d].ms || 0), 0);
    const weekN = week.reduce((s, d) => s + (P.days[d].n || 0), 0);
    const lastCh = (P.ch.hist || [])[P.ch.hist.length - 1];
    const rec = pgRecommend();
    const by = sub => sum.rows.filter(r => r.sub === sub);
    const chips = rows => rows.map(r => `<span class="pg-chip ${r.st === 'glow' ? 'm' : r.st === 'grow' ? 'l' : r.st === 'visit' ? 'r' : 'n'}">${r.name}</span>`).join('');
    const d = $('pgDash');
    d.innerHTML = `<div class="pg-modal">
      <button class="pg-close" id="pgDashX" aria-label="Close">×</button>
      <h2>Aspen's Progress</h2>
      <p>Hidden parent view · US Eastern Time · her garden stays joyful and grade-free.</p>
      <div class="pg-stats">
        <div class="pg-stat"><div class="n">${week.length}</div><div class="l">Days this week</div></div>
        <div class="pg-stat"><div class="n">${weekMs ? Math.round(weekMs / 60000) + 'm' : '—'}</div><div class="l">Time this week</div></div>
        <div class="pg-stat"><div class="n">${sum.glow}</div><div class="l">Mastered</div></div>
        <div class="pg-stat"><div class="n">${lastCh ? lastCh.ok + '/' + lastCh.n : '—'}</div><div class="l">Last Challenge</div></div>
      </div>
      <div class="pg-legend"><span>Gold = Mastered</span><span>Lavender = Learning</span><span>Coral = Needs review</span><span>Pale = Not started</span></div>
      <div class="pg-subj">Math</div><div class="pg-chips">${chips(by('math'))}</div>
      <div class="pg-subj">English</div><div class="pg-chips">${chips(by('read'))}</div>
      <div class="pg-subj">Logic</div><div class="pg-chips">${chips(by('logic'))}</div>
      <div class="pg-subj">Spanish</div><div class="pg-chips">${chips(by('spanish'))}</div>
      <h2>Recommended focus</h2>
      <p>${rec.line}</p>
      <h2>Worksheet scores</h2>
      <input id="pgWsName" type="text" placeholder="Sheet name (for example, Week 2 Addition)">
      <div class="pg-row">
        <input id="pgWsOk" type="number" min="0" placeholder="Correct">
        <input id="pgWsN" type="number" min="1" placeholder="Total">
        <select id="pgWsSk">${PGSK.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select>
        <button class="pg-go" id="pgWsAdd">Add</button>
      </div>
      <div id="pgWsList"></div>
      <h2>Juniper Key</h2>
      <div class="pg-keybox">
        <p>Save a backup file and load it on her iPad or phone. The two saves are merged, never overwritten. Family Cloud Sync is next, not in this version.</p>
        <div class="pg-row">
          <button class="pg-go" id="pgKeySave">Save Juniper Key</button>
          <button class="pg-go" id="pgKeyLoad">Load Juniper Key</button>
          <input id="pgKeyFile" type="file" accept=".json,.juniper,application/json" style="display:none">
        </div>
      </div>
      <div class="pg-row" style="margin-top:12px">
        <button class="pg-go" id="pgPrintBtn">Print weekly report</button>
      </div>
    </div>`;
    d.classList.add('on');
    $('pgDashX').onclick = () => { SND.tick(); d.classList.remove('on'); };
    pgRenderWs();
    $('pgWsAdd').onclick = () => {
      const name = ($('pgWsName').value || '').trim() || 'Worksheet';
      const ok = Math.max(0, parseInt($('pgWsOk').value, 10) || 0);
      const n = Math.max(ok, parseInt($('pgWsN').value, 10) || 0);
      const sk = $('pgWsSk').value;
      if (!n) return;
      const P = pgState();
      P.ws.push({ t: Date.now(), name, ok, n, sk });
      // count as evidence, marked as paper
      const s = P.sk[sk] || (P.sk[sk] = { c: 0, n: 0, ok: 0, miss: 0, hint: 0, ms: 0, last: 0, box: 1 });
      const acc = ok / n;
      s.n += Math.min(n, 8); s.ok += ok; s.miss += Math.max(0, n - ok); s.last = Date.now();
      s.c = Math.max(0, Math.min(100, Math.round(s.c * 0.7 + acc * 100 * 0.3)));
      try { save(); } catch (e) {}
      $('pgWsName').value = ''; $('pgWsOk').value = ''; $('pgWsN').value = '';
      pgRenderWs(); SND.pop && SND.pop();
    };
    $('pgKeySave').onclick = pgExportKey;
    $('pgKeyLoad').onclick = () => $('pgKeyFile').click();
    $('pgKeyFile').onchange = ev => { const f = ev.target.files && ev.target.files[0]; if (f) pgImportFile(f); ev.target.value = ''; };
    $('pgPrintBtn').onclick = () => { pgFillPrint(); window.print(); };
  }
  function pgRenderWs() {
    const box = $('pgWsList'); if (!box) return;
    const list = (pgState().ws || []).slice(-8).reverse();
    box.innerHTML = list.length ? '<ul>' + list.map(w => `<li>${new Date(w.t).toLocaleDateString('en-US', { timeZone: 'America/New_York' })} · ${w.name}: ${w.ok}/${w.n} · ${(SKN[w.sk] || {}).name || w.sk}</li>`).join('') + '</ul>' : '<p>No worksheet scores yet.</p>';
  }
  function pgWeekStart() {
    const d = new Date();
    const loc = new Date(d.toLocaleString('en-US', { timeZone: 'America/New_York' }));
    const day = loc.getDay(); // 0 Sun
    loc.setDate(loc.getDate() - day);
    const z = loc.getTimezoneOffset() * 60000;
    return new Date(loc - z).toISOString().slice(0, 10);
  }

  // ----- weekly report -----
  function pgFillPrint() {
    const sum = pgSummary(), P = pgState();
    const week = Object.keys(P.days || {}).filter(d => d >= pgWeekStart());
    const weekMs = week.reduce((s, d) => s + (P.days[d].ms || 0), 0);
    const rec = pgRecommend();
    const lastCh = (P.ch.hist || [])[P.ch.hist.length - 1];
    const named = st => sum.rows.filter(r => r.st === st).map(r => r.name);
    $('pgPrint').innerHTML = `<h1>Juniper Learn · Weekly Report</h1>
      <p>Aspen · Week starting ${pgWeekStart()} · US Eastern Time</p>
      <p>Days played: ${week.length} · Time: ${weekMs ? Math.round(weekMs / 60000) + ' minutes' : '—'} · Glowing flowers: ${sum.glow} · Challenge: ${lastCh ? lastCh.ok + '/' + lastCh.n : 'not yet this week'}</p>
      <h2>Glowing (mastered)</h2><p>${named('glow').join(', ') || 'None yet — the garden is just getting started.'}</p>
      <h2>Growing</h2><p>${named('grow').join(', ') || '—'}</p>
      <h2>Ready for a visit</h2><p>${named('visit').join(', ') || '—'}</p>
      <h2>Recommended next focus</h2><p>${rec.line}</p>
      <h2>Worksheets</h2><p>${(P.ws || []).filter(w => new Date(w.t).toISOString().slice(0, 10) >= pgWeekStart()).map(w => `${w.name} ${w.ok}/${w.n}`).join('; ') || 'None entered this week.'}</p>
      <p style="margin-top:24px;font-size:11px;color:#888">Private family report from Juniper Learn. Times in US Eastern Time.</p>`;
  }

  // ----- Juniper Key (file backup + merge-safe import; no cloud yet) -----
  function pgExportKey() {
    try { save(); } catch (e) {}
    const blob = new Blob([JSON.stringify({ v: 1, kind: 'juniper-key', at: Date.now(), st: ST }, null, 0)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'aspen-juniper-key-' + pgToday() + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function pgImportFile(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        const other = data.st || data.ST || data;
        if (!other || typeof other !== 'object') throw new Error('no save');
        pgMerge(other);
        SND.fanfare && SND.fanfare();
        pgOpenDash();
      } catch (e) { SND.boop && SND.boop(); alert('That file does not look like a Juniper Key.'); }
    };
    r.readAsText(file);
  }
  function takeMax(a, b) { return Math.max(+a || 0, +b || 0); }
  function mergeMapMax(dst, src) {
    if (!src || typeof src !== 'object') return dst || {};
    const out = Object.assign({}, dst || {});
    Object.keys(src).forEach(k => {
      const sv = src[k], dv = out[k];
      if (sv && typeof sv === 'object' && !Array.isArray(sv)) out[k] = mergeMapMax(dv && typeof dv === 'object' ? dv : {}, sv);
      else if (typeof sv === 'number' || (dv == null && typeof sv === 'number')) out[k] = takeMax(dv, sv);
      else if (dv == null) out[k] = sv;
    });
    return out;
  }
  function pgMerge(o) {
    pgBackup();
    ST.stars = takeMax(ST.stars, o.stars);
    ST.done = takeMax(ST.done, o.done);
    ST.fixes = takeMax(ST.fixes, o.fixes);
    ST.path = takeMax(ST.path, o.path);
    ST.rides = takeMax(ST.rides, o.rides);
    ST.cleanTotal = takeMax(ST.cleanTotal, o.cleanTotal);
    ST.bestClean = takeMax(ST.bestClean, o.bestClean);
    ST.bestCombo = takeMax(ST.bestCombo, o.bestCombo);
    ['plays', 'miss', 'days', 'pathDays', 'wp', 'trophies', 'outfit', 'relics', 'boss', 'grand', 'seenStory', 'met', 'cleanIds'].forEach(k => { if (o[k]) ST[k] = mergeMapMax(ST[k], o[k]); });
    if (o.stk) ST.stk = mergeMapMax(ST.stk, o.stk);
    if (o.acad) ST.acad = mergeMapMax(ST.acad, o.acad);
    if (o.tj) ST.tj = mergeMapMax(ST.tj, o.tj);
    if (o.sk) ST.sk = mergeMapMax(ST.sk, o.sk);
    if (o.rw) ST.rw = mergeMapMax(ST.rw, o.rw);
    if (o.asp) ST.asp = mergeMapMax(ST.asp, o.asp);
    if (o.equip && (!ST.equip || (ST.relics && (ST.relics[o.equip] || 0) >= (ST.relics[ST.equip] || 0))) ) ST.equip = o.equip;
    // progress log
    const P = pgState(), Q = o.pg;
    if (Q && typeof Q === 'object') {
      const ev = [...(P.ev || []), ...(Q.ev || [])];
      const seen = new Set(); const ev2 = [];
      ev.sort((a, b) => (a.t || 0) - (b.t || 0)).forEach(e => { const k = [e.t, e.id, e.sk, e.ok, e.ms].join('|'); if (!seen.has(k)) { seen.add(k); ev2.push(e); } });
      P.ev = ev2.slice(-2000);
      P.sk = mergeMapMax(P.sk, Q.sk);
      P.days = mergeMapMax(P.days, Q.days);
      P.cele = Object.assign({}, Q.cele || {}, P.cele || {});
      P.ws = [...(P.ws || []), ...(Q.ws || [])];
      const wseen = new Set(); P.ws = P.ws.filter(w => { const k = [w.t, w.name, w.ok, w.n].join('|'); if (wseen.has(k)) return false; wseen.add(k); return true; });
      P.ch.n = takeMax(P.ch.n, Q.ch && Q.ch.n);
      P.ch.last = takeMax(P.ch.last, Q.ch && Q.ch.last);
      const hs = [...(P.ch.hist || []), ...((Q.ch && Q.ch.hist) || [])];
      const hset = new Set(); P.ch.hist = hs.filter(h => { const k = [h.t, h.ok, h.n].join('|'); if (hset.has(k)) return false; hset.add(k); return true; });
      P.seen = takeMax(P.seen, Q.seen);
      P.seeded = 1;
    }
    try { save(); } catch (e) {}
  }

  // ----- hooks -----
  const PG = { back: null, _t0: 0, _chal: 0, _ans: 0, _tries: 0 };
  const _ri = renderItem;
  renderItem = function () { PG._t0 = performance.now(); return _ri.apply(this, arguments); };
  const _ok = correct;
  correct = function () { try { pgRecord(true); } catch (e) {} return _ok.apply(this, arguments); };
  const _no = wrong;
  wrong = function () { try { pgRecord(false); } catch (e) {} return _no.apply(this, arguments); };
  const _fin = finish;
  finish = function () {
    const wasChal = RUN && (RUN.id === 'pg_chal' || PG._chal);
    const n = RUN && RUN.items ? RUN.items.length : 0;
    const got = RUN && RUN.got ? Math.min(n, RUN.got.slice(0, n).filter(Boolean).length) : 0; // t114u QC: never more right answers than questions
    const r = _fin.apply(this, arguments);
    try {
      if (wasChal) {
        const P = pgState();
        P.ch.n = (P.ch.n || 0) + 1; P.ch.last = Date.now();
        P.ch.hist.push({ t: Date.now(), ok: got, n });
        if (P.ch.hist.length > 24) P.ch.hist = P.ch.hist.slice(-24);
        try { save(); } catch (e) {}
        PG._chal = 0;
        setTimeout(() => pgShowCele('teri', PG_LINES.chalDone(got), 'teri'), 900);
      }
    } catch (e) {}
    return r;
  };
  const _gh = goHome;
  goHome = function () { const r = _gh.apply(this, arguments); try { pgTile(); pgBindGate(); } catch (e) {} return r; };
  const _ss = setStars;
  setStars = function () {
    const r = _ss.apply(this, arguments);
    ['pgStars'].forEach(id => { const e = $(id); if (e) e.innerHTML = `${ICON.star}<span class="sv">${ST.stars}</span>`; });
    try { pgBindGate(); } catch (e) {}
    return r;
  };
  function pgTile() {
    const tiles = document.querySelector('#home .tiles'); if (!tiles) return;
    let b = $('tGarden');
    if (!b) {
      b = h('button', 'tile t-garden', `<span class="tic pg-tic"><img src="${PG_ART}tile.webp" alt=""></span><b>Rainbow Garden</b><small id="tGardenSub"></small>`);
      b.id = 'tGarden'; b.setAttribute('aria-label', 'Rainbow Garden');
      const after = $('tSkate') || $('tPass');
      tiles.insertBefore(b, after ? after.nextSibling : tiles.firstChild);
      b.onclick = e => { SND.tap(); hush(); sparkAt && sparkAt(e.clientX, e.clientY, 10); openGarden(); };
    }
    const sum = pgSummary();
    const sub = $('tGardenSub');
    if (sub) sub.textContent = sum.glow ? `${sum.glow} glowing flower${sum.glow === 1 ? '' : 's'}` : 'Grow your rainbow garden!';
  }

  // voice harvest
  const _x = typeof extraVoLines === 'function' ? extraVoLines : function () {};
  extraVoLines = function (add, gen) {
    _x(add, gen);
    const L = PG_LINES;
    add(L.welcome); add(L.uni3); add(L.uni8); add(L.uni15);
    add(L.tedStick, 'teddy'); add(L.touWell, 'toulouse'); add(L.mareRide, 'marengo');
    add(L.teriChal, 'teri'); add(L.chalIntro);
    add('Your Rainbow Garden is growing, Aspen! The Juniper Challenge is ready when you are.');
    add("Let's grow a new flower together!");
    add('A rainbow of questions, just for you!', 'juniper');
    add('Juniper Challenge. A rainbow of questions, just for you!');
    add('What a great start, Aspen! Let\'s grow some more flowers together!', 'teri');
    for (let n = 1; n <= 10; n++) add(n >= 8 ? `You lit up the rainbow, Aspen! ${n} shining answers!` : `What a great challenge, Aspen! You got ${n} shining answers. Let's grow some more flowers!`, 'teri');
    PGSK.forEach(sk => {
      add(L.tapGlow(sk)); add(L.tapGrow(sk)); add(L.tapVisit(sk)); add(L.tapNew(sk));
      add(`Juniper wants to visit ${sk.name} with you!`);
      add(`${sk.name} is growing so well. Let's help it glow!`);
      add(`A new adventure: ${sk.name}!`);
    });
    FRIENDS.forEach(f => add(f.line, f.ch));
    add('Welcome to Bro Math Academy, Aspen! Pick a trick. Watch, practice, then go fast!', 'bro'); // already exists, harmless
  };

  // expose for tests
  window.PG23 = {
    state: pgState, status: pgRec, skillOf: pgSkillOf, record: pgRecord,
    openGarden, openDash: pgOpenDash, openGate: pgOpenGate, exportKey: pgExportKey, importFile: pgImportFile, merge: pgMerge,
    challengeDue: pgChallengeDue, startChallenge, recommend: pgRecommend, summary: pgSummary,
    SK: PGSK, ACT: PGACT, tile: pgTile, backup: pgBackup, bind: pgBindGate,
    weekStart: pgWeekStart, fillPrint: pgFillPrint, celeQ: PGQ
  };
  { const _saQ = startActivity; startActivity = function (...a) { try { const b = $('pgCele'); if (b && b.classList.contains('on')) b.classList.remove('on'); } catch (e) {} return _saQ.apply(this, a); }; }
  // seed screens late if home already shown
  try { pgState(); if ($('home') && $('home').classList.contains('on')) { pgTile(); pgBindGate(); } } catch (e) {}
})();
