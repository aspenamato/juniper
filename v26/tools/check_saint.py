import json, re
o = json.load(open('/workspace/wt21/v26/whisper_saint.json'))
acc = re.compile(r"(saint bart'?s|st\. bart'?s)\b", re.I)
bad = re.compile(r"(s\.\s*t\.|\bs t\b|\bST\b|street|ess tee)", re.I)
ok = 0; badn = 0
for k, v, s, t, g, b in o:
    n = len(acc.findall(t)); exp = len(re.findall('saint barts', s, re.I))
    flag = bool(bad.search(re.sub(r'\bSt\.', 'X', t)))
    ok += n >= exp and not flag; badn += flag
    print(n, exp, 'BAD' if flag else 'ok', v, '|', t)
print('pass', ok, '/', len(o), 'S.T./ST/street', badn)
