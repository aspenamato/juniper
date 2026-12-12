s=open('/workspace/juniper-learn/src/sb26.js').read()
i=s.index("  let renderLook = '';"); j=s.index('  const lookOpen = id =>')
new = r'''  // Dress Up Aspen: the St. Barths dress swaps her base art (all copies, incl. the fit17 chin layer; every dress is
  // aligned to aspen_idle's 246x581 frame) and the jewelry is drawn in front, after any shared fit17/fit18 layers.
  try {
    const _aa26 = aspenArt;
    aspenArt = function (on, cls) {
      const o = (on === undefined ? aspState().on : on) || {};
      const lk = LOOK_W[o.look] ? o.look : '';
      const rest = {}, mine = [];
      Object.keys(o).forEach(k => { if (k === 'look') return; if (JOF[o[k]]) mine.push(JOF[o[k]]); else rest[k] = o[k]; });
      let s = _aa26.call(this, rest, cls === undefined ? '' : cls);
      try {
        if (lk) { const w = LOOK_W[lk]; s = s.replace(/<image href="([^"]*)chars\/aspen_idle\.webp" width="246" height="581"/g, '<image href="$1chars/aspen_sb_' + lk + '.webp" x="' + (-(w - 246) / 2) + '" width="' + w + '" height="581"'); }
        if (mine.length) {
          const ord = { neck: 0, hand: 1, head: 2 };
          const front = mine.sort((a, b) => ord[a.slot] - ord[b.slot]).map(j => { const dx = j.slot === 'hand' && !lk ? -10 : 0, dy = j.slot === 'hand' && !lk ? -8 : 0;
            return '<image class="sbjw" data-jw="' + j.id + '" href="' + WEARP(j.id) + '" x="' + (j.x + dx - j.w / 2) + '" y="' + (j.y + dy - j.w / 2) + '" width="' + j.w + '" height="' + j.w + '" pointer-events="none"/>'; }).join('');
          s = s.replace(/<\/g><\/svg>$/, front + '</g></svg>');
        }
      } catch (e) {}
      return s;
    };
    try { JLPDRESS.aspenArt = aspenArt; } catch (e) {}
  } catch (e) {}
'''
s=s[:i]+new+s[j:]
s=s.replace("const base = AI.filter(o => o.kind !== 'sb'); ","const base = AI; ")
open('/workspace/juniper-learn/src/sb26.js','w').write(s); print('ok')
