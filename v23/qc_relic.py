import json, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page()
    pg.goto('http://localhost:8772/learn/'); pg.wait_for_timeout(2500)
    r = pg.evaluate("""() => { const out={g: !!(JLP.qc23&&JLP.qc23.safeHint), n:0, leak:0, ex:[]}; if (!JLP.qc23||!JLP.qc23.safeHint) return out;
      for (let s=1;s<=15;s++){ JLP.C.setSeed&&JLP.C.setSeed(s*7919); for (const a of JLP.C.A){ let its=[]; try{its=JLP.C.makeItems(a.id)||[]}catch(e){}
        for (const it of its){ if(!it||!it.hint) continue; out.n++; const h=String(it.hint), s2=JLP.qc23.safeHint(it,h); if (s2!==h){ out.leak++; if(out.ex.length<25) out.ex.push([a.id, String(it.ans), h, s2]); } } } }
      return out; }""")
    print(json.dumps(r, ensure_ascii=False, indent=1)); b.close()
