#!/bin/bash
cd /workspace/wt21
cp learn/vo/manifest.json v26/vo_manifest_pre_sb26.json
python3 v21/tools/harvest_sk.py 200 > v26/vo_harvest.log 2>&1
python3 v21/tools/render_sk.py 10 > v26/vo_render.log 2>&1
python3 v21/tools/whisper_new.py v26/vo_manifest_pre_sb26.json > v26/vo_whisper.log 2>&1
cp v21/vo/whisper_2b.json v26/whisper_sb26.json
echo DONE >> v26/vo_whisper.log
