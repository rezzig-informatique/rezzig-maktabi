#!/usr/bin/env bash
# Runs every Puppeteer test against dist/maktabi.html. Prints only lines that look like errors.
set -u
cd "$(dirname "$0")"
cp ../dist/maktabi.html ./maktabi.html
mkdir -p fx && [ -f fx/fx.json ] || { echo "fixtures missing"; exit 1; }
for t in wt wt2 wt3 wt4 xt xt2 xt3 pv pv2 pt pt2 pt3 pt4 pt5 ft ft2 ft3 ft4 ft5 ft6 dk dk2 ck tt ab lb ic bug1 bug2 bug3 bug4 og1 og2 og3; do
  [ -f $t.mjs ] || continue; echo "== $t"; timeout 90 node $t.mjs 2>&1 | grep -iE "pageerr|c:|error|fail|NaN" | head -3
done
rm -f maktabi.html
