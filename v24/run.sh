cd /workspace/juniper-learn
U='http://localhost:8772/learn/?nosw=1'; L=v24/tests
run(){ n=$1; shift; timeout 1500 python3 "$@" > $L/$n.log 2>&1; echo "$n exit=$? $(tail -1 $L/$n.log)" >> $L/summary.txt; }
: > $L/summary.txt
for s in "1180 820" "390 844" "820 1180"; do set -- $s; W=$1; H=$2
  run tfit_$W v21/tfit.py $W $H "$U" &
  run tpass_$W v21/tpass.py $W $H "http://localhost:8772/learn/" &
  wait
done
for s in "1180 820" "390 844"; do set -- $s; W=$1; H=$2
  run tpg_$W v23/tpg.py $W $H "$U" &
  run tdress_$W v16/tdress.py $W $H "$U" &
  wait
  run tspin_$W v19/tspin.py $W $H "$U" &
  run tlabel_$W v18/tlabel.py $W $H "$U" &
  wait
  STRICT=1 run tstale_$W v20/tstale.py $W $H "$U" &
  run texit_$W v17/texit.py $W $H "$U" &
  wait
done
echo ALLDONE >> $L/summary.txt
