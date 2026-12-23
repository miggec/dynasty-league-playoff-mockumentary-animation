#!/bin/bash
# look for limbs that jump between frames, in every chapter, four at a time
cd "$(dirname "$0")/.."; mkdir -p tools/out; python3 tools/mknext.py; rm -f tools/out/jk_*.txt
python3 - <<'P' | xargs -P 4 -d '\n' -I{} bash -c 'timeout 300 node tools/jerk.js "$1" .14 > "tools/out/jk_$(echo "$1" | tr -c "a-zA-Z0-9\n" _).txt" 2>&1' _ {}
import re
print('\n'.join(m.replace("\\'","'") for m in re.findall(r"'((?:[^'\\]|\\.)*)'", open('2026/order.js').read().split('[',1)[1].split(']',1)[0])))
P
for f in tools/out/jk_*.txt; do echo "== $f"; grep -v '^##' "$f" | cut -c1-200 | head -12; done
