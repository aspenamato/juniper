import json, sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':1180,'height':820}); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
    pg.goto('http://127.0.0.1:8821/learn/?nosw=1'); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1500)
    print(pg.evaluate("JSON.stringify({jlp:Object.keys(window.JLP||{}).slice(0,60), sb:!!window.SB26W, c: !!(JLP.C&&JLP.C.BY), acts:(JLP.C.A||[]).filter(a=>/^sb_/.test(a.id)).map(a=>a.id)})"))
    print('errs',errs[:10]); b.close()
