import sys
p=sys.argv[1]; s=open(p).read()
if 'sb26' in s: print('already', p); sys.exit()
a="if os.path.exists(S+'rd25.js'): app=app.replace('\\nbuildTitle(); bootWait();','\\n'+open(S+'rd25.js').read()+'\\nbuildTitle(); bootWait();',1)\n"
assert a in s, 'hook anchor'
s=s.replace(a, a+"# t136u Christmas in St. Barths (sb26): after rd25. Keep this hook.\nif os.path.exists(S+'sb26.js'): app=app.replace('\\nbuildTitle(); bootWait();','\\n'+open(S+'sb26.js').read()+'\\nbuildTitle(); bootWait();',1)\n")
c="css+=(open(S+'rd25.css').read() if os.path.exists(S+'rd25.css') else '')  # t127u Rainy Day\n"
assert c in s, 'css anchor'
s=s.replace(c, c+"css+=(open(S+'sb26.css').read() if os.path.exists(S+'sb26.css') else '')  # t136u Christmas in St. Barths\n")
t="(open(S+'rd25c.js').read() if os.path.exists(S+'rd25c.js') else '')"
assert t in s, 'content anchor'
s=s.replace(t, t+"+(open(S+'sb26c.js').read() if os.path.exists(S+'sb26c.js') else '')")
open(p,'w').write(s); print('patched',p)
