# t114u formal QC: every line the app can say -> clip exists in the live manifest, right voice, canon text checks
import json, re, sys, collections
from playwright.sync_api import sync_playwright
U = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8772/learn/?nosw=1'
man = json.load(open('/workspace/wt-tj/learn/vo/manifest.json'))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(); pg.goto(U); pg.wait_for_timeout(2500)
    L = pg.evaluate("(()=>{ const a=JLP.voLines(8); const x=[]; try{ if(window.PP21) x.push(...PP21.lines()); }catch(e){} try{ if(window.F22) x.push(...F22.lines()); }catch(e){} return a.concat(x); })()")
    V = pg.evaluate("Object.fromEntries(Object.entries(JLP.VO.V||{}).map(([k,v])=>[k,v]))") if pg.evaluate("!!(JLP.VO&&JLP.VO.V)") else {}
    b.close()
print('lines', len(L))
miss = [l for l in L if l[0] not in man]
print('missing clips', len(miss))
byv = collections.Counter(l[1] for l in L); print('by voice', dict(byv))
txt = [l[2] for l in L]
def find(rx, flags=0): return sorted(set(t for t in txt if re.search(rx, t, flags)))
R = {
 'pip_moss_bramble': find(r'\b(Pip|Moss|Bramble)\b'),
 'nicolo_no_grave': find(r'Nicol[oó](?!ò)\b|Nicolo\b'),
 'flying_to_nyc': find(r'(flying|fly|flew)\b.*(New York|NYC)|Today is Travel Day', re.I),
 'puerto_rico': find(r'Puerto Rico|San Juan', re.I),
 'marcus_hint_no_patience': sorted(set(l[2] for l in L if l[1] in ('mar','marcus') and not l[2].startswith('Patience, Aspen'))),
 'earmuff_gigi': find(r'GiGi.*earmuff|earmuff.*GiGi', re.I),
 'aston': find(r'\bAston\b|\bEspen\b'),
}
for k, v in R.items(): print(k, len(v), v[:12])
json.dump({'n': len(L), 'missing': miss[:500], 'checks': R, 'byvoice': byv, 'all': L}, open('/workspace/juniper-learn/v23/qc/lines.json', 'w'), ensure_ascii=False, indent=1)
