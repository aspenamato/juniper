# t114u: programmatic answer check over every activity x many seeds
import json, sys
from playwright.sync_api import sync_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 60
JS = r"""(N)=>{ const C=JLP.C; const strip=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); const P=[]; let n=0; const kinds={};
 const ev=e=>{ if(!/^[\d+\-*\/() ×x÷]+$/.test(e)) return null; try{ return Function('return ('+e.replace(/×|x/g,'*').replace(/÷/g,'/')+')')(); }catch(err){ return null; } };
 for(const a of C.A){ for(let sd=1; sd<=N; sd++){ C.setSeed(sd*7919+a.id.length*13); let items; try{ items=C.makeItems(a); }catch(e){ P.push([a.id,sd,'makeItems error '+e]); continue; }
   items.forEach((it,i)=>{ n++; const m=it.meta||{}; kinds[m.kind||it.type]=(kinds[m.kind||it.type]||0)+1; const tag=[a.id,sd,i];
     if(it.hint && !/^Patience, Aspen\./.test(it.hint) && a.who!=='gigi') P.push(tag.concat(['hint lacks Patience, Aspen.', strip(it.hint).slice(0,80)]));
     if(Array.isArray(it.opts)){ const vs=it.opts.map(o=>String(o.v)); if(it.ans!==undefined && !vs.includes(String(it.ans))) P.push(tag.concat(['answer not among options', String(it.ans), vs.join('|'), strip(it.say).slice(0,80)]));
       if(new Set(vs).size!==vs.length) P.push(tag.concat(['duplicate options', vs.join('|'), strip(it.say).slice(0,60)])); }
     if(m.kind==='arith' && m.expr){ const v=ev(m.expr); if(v!==null && String(v)!==String(it.ans)) P.push(tag.concat(['wrong arith answer', m.expr, String(it.ans), strip(it.say).slice(0,80)])); }
     // say-text arithmetic "What is A plus/minus B"
     const s=strip(it.say); let mm=/What is (\d+) (plus|minus|times) (\d+)\?/.exec(s); if(mm){ const A=+mm[1],B=+mm[3], v=mm[2]==='plus'?A+B:mm[2]==='minus'?A-B:A*B; if(String(v)!==String(it.ans)) P.push(tag.concat(['say arithmetic mismatch', s.slice(0,80), String(it.ans)])); }
     { const w1=/first sound in (\w+)\?/.exec(s); if(w1 && String(it.ans)!==w1[1][0]) P.push(tag.concat(['first sound wrong', s.slice(0,60), String(it.ans)]));
       const w2=/last sound in (\w+)\?/.exec(s); if(w2 && String(it.ans)!==w2[1].slice(-1)) P.push(tag.concat(['last sound wrong', s.slice(0,60), String(it.ans)]));
       const w3=/middle sound in (\w+)\./.exec(s); if(w3 && w3[1].length===3 && String(it.ans)!==w3[1][1]) P.push(tag.concat(['middle sound wrong', s.slice(0,60), String(it.ans)]));
       const w4=/rhymes with (\w+)\?/.exec(s); if(w4 && String(it.ans).slice(-2)!==w4[1].slice(-2)) P.push(tag.concat(['rhyme wrong', s.slice(0,60), String(it.ans)]));
       const w5=/Which word is in the (\w+) family\?/.exec(s); if(w5 && !String(it.ans).endsWith(w5[1])) P.push(tag.concat(['family wrong', s.slice(0,60), String(it.ans)]));
       const w6=/What number comes right after (\d+)\?/.exec(s); if(w6 && +it.ans!==+w6[1]+1) P.push(tag.concat(['after wrong', s, String(it.ans)]));
       const w7=/What number comes right before (\d+)\?/.exec(s); if(w7 && +it.ans!==+w7[1]-1) P.push(tag.concat(['before wrong', s, String(it.ans)]));
       const w8=/Which sign goes in the middle\? (\d+) and (\d+)\./.exec(s); if(w8){ const A=+w8[1],B=+w8[2], e=A>B?'>':A<B?'<':'='; if(String(it.ans)!==e) P.push(tag.concat(['compare wrong', s, String(it.ans)])); }
       const w9=/(\d+) more than (\d+)\?/.exec(s); if(w9 && +it.ans!==+w9[1]+ +w9[2]) P.push(tag.concat(['more-than wrong', s, String(it.ans)]));
       const w10=/(\d+) less than (\d+)\?/.exec(s); if(w10 && +it.ans!==+w10[2]- +w10[1]) P.push(tag.concat(['less-than wrong', s, String(it.ans)])); }
     if(it.hint){ const h=strip(it.hint); const hm=/(\d+) plus (\d+) is (\d+)/g; let q; while((q=hm.exec(h))){ if(+q[1]+ +q[2]!==+q[3]) P.push(tag.concat(['hint arithmetic wrong', h.slice(0,120)])); } }
   }); } }
 return {n, kinds, P}; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(); pg.goto('http://localhost:8772/learn/?nosw=1'); pg.wait_for_timeout(2500)
    r = pg.evaluate(JS, N); b.close()
from collections import Counter
print('items', r['n'], 'problems', len(r['P']))
print(Counter(x[3] for x in r['P']))
seen=set()
for x in r['P']:
    k=(x[0],x[3])
    if k in seen: continue
    seen.add(k); print(x)
json.dump(r, open('/workspace/juniper-learn/v23/qc/items.json','w'), ensure_ascii=False)
