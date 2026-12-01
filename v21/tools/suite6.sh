#!/bin/bash
# Slice B focused suite (passport, fit, stickers, rewards, exit) against wt21 build (8821). Logs -> v21/suite_samb/
cd /workspace/juniper-learn; U=http://127.0.0.1:8821/learn/?nosw=1; O=/workspace/wt21/v21/suite_samb; mkdir -p $O
{ for sz in "1180 820" "390 844"; do w=${sz%% *}
  for t in /workspace/wt21/v21/tfit.py v21/tpass.py v21/tpassfit.py v16/tstk.py v16/trw.py v17/texit.py v20/tstale.py /workspace/wt21/v21/tskate.py; do
    u=$U; case $t in *tpass.py) u="http://127.0.0.1:8821/learn/ http://localhost:8773/learn/";; esac
    echo "timeout 900 python3 $t $sz $u > $O/$(basename $t .py)_$w.log 2>&1"; done; done
  echo "timeout 900 python3 /workspace/wt21/v21/tfit.py 820 1180 $U > $O/tfit_820.log 2>&1"; } | xargs -P 4 -I{} bash -c "{}"
for f in $O/*.log; do echo "$(basename $f): $(grep -c '^PASS' $f) pass, $(grep -c '^FAIL' $f) fail, $(grep -c 'Traceback' $f) tb; $(tail -1 $f | cut -c1-80)"; done
