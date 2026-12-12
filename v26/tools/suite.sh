#!/bin/bash
cd /workspace/wt21; U='http://127.0.0.1:8821/learn/?nosw=1'; L=v26/suite; mkdir -p $L
for sz in "1180 820" "390 844" "820 1180"; do w=${sz%% *}
 (python3 v26/tsb.py $sz $U > $L/tsb_$w.log 2>&1;
  python3 /workspace/juniper-learn/v21/tpass.py $sz $U https://aspenamato.github.io/juniper/learn/ > $L/tpass_$w.log 2>&1;
  python3 v21/tfit.py $sz $U > $L/tfit_$w.log 2>&1;
  python3 v21/tools/tstk.py $sz $U > $L/tstk_$w.log 2>&1;
  python3 /workspace/juniper-learn/v21/st/trw.py $sz $U > $L/trw_$w.log 2>&1) &
done; wait; echo SUITEDONE > $L/done
