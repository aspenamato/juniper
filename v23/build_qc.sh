# t114u: build shared src WITHOUT other workers' unpushed new files (pg23) -> $1 (default ptjsrv)
OUTD=${1:-/workspace/ptjsrv/learn/}
rm -rf /tmp/qcsrc && cp -r /workspace/juniper-learn/src /tmp/qcsrc && rm -f /tmp/qcsrc/pg23.js /tmp/qcsrc/pg23.css
sed "s#^S='/workspace/juniper-learn/src/'#S='/tmp/qcsrc/'#" /workspace/juniper-learn/build.py > /tmp/build_qc.py
cd /workspace/juniper-learn && LEARN_OUT=$OUTD python3 /tmp/build_qc.py | tail -1
