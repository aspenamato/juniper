// ---------- v24 (t116u): Sam's Garage Games. Count by 8s, eight-legs math, and a spider word find. Injected at //@@TRAVEL in content.js. ----------
IC.I.spider = `<ellipse cx="50" cy="60" rx="26" ry="22" fill="#9a9aa6" stroke="#5c5c6a" stroke-width="4"/><ellipse cx="50" cy="40" rx="22" ry="19" fill="#b4b4c0" stroke="#5c5c6a" stroke-width="4"/>${[[-1, 0], [1, 0]].map(([s]) => [0, 1, 2, 3].map(k => `<path d="M${50 + s * 22} ${52 + k * 7} q${s * 14} -10 ${s * 22} ${4 + k * 6}" fill="none" stroke="#6a6a78" stroke-width="5" stroke-linecap="round"/><circle cx="${50 + s * 44}" cy="${58 + k * 13}" r="4.5" fill="${['#ff9ec7', '#8fd7ff', '#b9f2a0', '#ffd36b'][k]}" stroke="none"/>`).join('')).join('')}<circle cx="42" cy="38" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="58" cy="38" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="43" cy="39" r="3.6" fill="#222" stroke="none"/><circle cx="59" cy="39" r="3.6" fill="#222" stroke="none"/><path d="M44 49 q6 5 12 0" fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>`;
const SAM24 = {
  img: (p = 'idle') => `<img class="sam24i" alt="" src="../art/chars/sam_${p}.webp">`,
  sock: off => `<svg class="sam24s${off ? ' off' : ''}" viewBox="0 0 40 60"><path d="M12 4 H28 V34 Q28 40 34 42 Q40 46 36 54 Q32 58 22 56 L10 52 Q4 48 6 40 L12 34 Z" fill="#fff" stroke="#8a7fb0" stroke-width="3"/><path d="M12 12 H28 M12 20 H28 M12 28 H28" stroke="#ff9ec7" stroke-width="4"/></svg>`,
  WORDS: ['legs', 'sam', 'shy', 'kind', 'cup', 'bug', 'home', 'eight', 'socks', 'brave', 'hide', 'light', 'look', 'help'] };
// count by 8s: what comes next, or what is missing
SAM24.seqs = () => { const out = []; for (let s = 1; s <= 7; s++) { const seq = [0, 1, 2, 3].map(i => 8 * (s + i)); for (let b = 1; b <= 3; b++) out.push([seq, b]); } return out; };
SAM24.say8 = (seq, b) => b === 3 ? `Count by eights with Sam. What comes next?` : `Count by eights with Sam. What number is missing?`;
SAM24.count = () => { const [seq, b] = pick(SAM24.seqs()); const ans = seq[b]; const shown = seq.map((v, i) => i === b ? Q : v);
  return choice(SAM24.say8(seq, b), `<div class="sam24row">${SAM24.img('point')}</div>` + big(shown.join(', ')), valOpts([ans, ans + 8, ans - 8 > 0 ? ans - 8 : ans + 1, ans + 1].slice(0, 3)), ans,
    'Eight legs at a time. Add eight to the number before it.', { kind: 'skip', step: 8, seq, blank: b }); };
// eight-legs math
SAM24.LEG = [['Aspen', 2, 'aspen'], ['Toulouse the dog', 4, 'toulouse'], ['Teddy the dog', 4, 'teddy'], ['Marengo the pony', 4, 'marengo'], ['Pearl the pigeon', 2, 'pearl']];
SAM24.legsQs = () => { const out = [];
  for (let k = 1; k <= 4; k++) out.push({ say: k === 1 ? 'How many legs does one spider have?' : `How many legs do ${['', '', 'two', 'three', 'four'][k]} spiders have?`, pic: Array(k).fill('idle'), ans: 8 * k, expr: `8*${k}`, h: 'Every spider has eight legs. Count by eights, one spider at a time.' });
  for (let off = 1; off <= 6; off++) out.push({ say: `Sam has eight socks. ${['', 'One sock is', 'Two socks are', 'Three socks are', 'Four socks are', 'Five socks are', 'Six socks are'][off]} in the wash. How many socks are still on his feet?`, socks: off, ans: 8 - off, expr: `8-${off}`, h: 'Count the socks that are not faded.' });
  SAM24.LEG.forEach(([n, l, f]) => out.push({ say: `Sam and ${n} stand together. How many legs in all?`, pic: ['wave'], who: n, wf: f, ans: 8 + l, expr: `8+${l}`, h: `Sam has eight legs. Count on for ${n.split(' ')[0]}.` }));
  return out; };
SAM24.legs = () => { const q = pick(SAM24.legsQs()); let disp;
  if (q.socks) disp = `<div class="sam24socks">${Array.from({ length: 8 }, (_, i) => SAM24.sock(i < q.socks)).join('')}</div>`;
  else disp = `<div class="sam24row">${q.pic.map(p => SAM24.img(p)).join('')}${q.who ? `<span class="sam24plus">+</span><img class="sam24i who" alt="" src="../art/chars/${q.wf}_idle.webp">` : ''}</div>`;
  const a = q.ans; return choice(q.say, disp, valOpts([a, a + (a > 8 ? 8 : 1), a > 2 ? a - 2 : a + 2]), a, q.h, { kind: 'arith', expr: q.expr, legs: 1 }); };
// spider word find
SAM24.wfind = () => { const N = 6, K = 3; for (let tries = 0; tries < 80; tries++) { const words = sample(SAM24.WORDS.filter(w => w.length <= N), K); const g = Array.from({ length: N }, () => Array(N).fill('')); const paths = []; let ok = true;
    for (const w of words) { let placed = false; for (let k = 0; k < 80 && !placed; k++) { const dir = rnd() < 0.5 ? [0, 1] : [1, 0]; const r0 = int(0, N - 1 - dir[0] * (w.length - 1)), c0 = int(0, N - 1 - dir[1] * (w.length - 1)); const cells = [...w].map((ch, i) => [r0 + dir[0] * i, c0 + dir[1] * i]);
        if (cells.every(([r, c], i) => !g[r][c] || g[r][c] === w[i])) { cells.forEach(([r, c], i) => g[r][c] = w[i]); paths.push(cells.map(([r, c]) => r * N + c)); placed = true; } } if (!placed) { ok = false; break; } }
    if (!ok) continue; const fill = 'abcdefgijklmnoprtuvwy'; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!g[r][c]) g[r][c] = pick(fill.split(''));
    return { type: 'wfind', n: N, grid: g.flat(), words, paths, say: 'Spider word find with Sam! Find the words in the letter box. Tap each letter, from the first letter to the last.', hint: hint('Find the first letter of the word. Then look right, or look down.'), meta: { kind: 'wfind', words } }; } };
add('s8_count', 'math', 'Count by 8s with Sam', 'sam', 'Eight legs, eight socks! Hop by eights.', 'spider', SAM24.count);
add('s8_legs', 'math', "Sam's Leg Math", 'sam', 'How many legs? How many socks? Let us count!', 'spider', SAM24.legs);
add('s8_wfind', 'read', 'Spider Word Find', 'sam', 'Find the garage words, letter by letter.', 'spider', SAM24.wfind, 3);
SAM24.hint = hint; SAM24.HINTS = HINTS; SAM24.HS = ['Eight legs at a time. Add eight to the number before it.', 'Find the first letter of the word. Then look right, or look down.']; SAM24.spider = IC.I.spider; globalThis.SAM24 = SAM24;
