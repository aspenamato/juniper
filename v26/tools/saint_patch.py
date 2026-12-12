for p in ['/workspace/sk21/src/vo.js', '/workspace/juniper-learn/src/vo.js']:
    s = open(p).read(); a = ".replace(/\\bDr\\. /g, 'Doctor ')"
    assert s.count(a) == 1, (p, s.count(a))
    if 'Saint Barts' not in s:
        s = s.replace(a, a + ".replace(/\\bSt\\.\\s+Barths\\b/g, 'Saint Barts')")
    open(p, 'w').write(s)
print('patched')
