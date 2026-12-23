#!/bin/bash
# look for limbs that jump between frames, in every chapter at once
cd "$(dirname "$0")/.."; mkdir -p tools/out; python3 tools/mknext.py; rm -f tools/out/jk_*.txt
j(){ timeout 110 node tools/jerk.js "$1" .14 > "tools/out/jk_$2.txt" 2>&1; }
(j "The managers" 02; j "Week 5" 04; j Tank 09; j Outside 17)& (j "The teabag" 06; j "Week 8" 07; j "The thing" 11; j "Week 2" 03; j "Week 6" 05)& (j Four 12; j "The ride" 13; j "The deal" 14; j "The Tom" 10; j Opening 01)& (j "Week 15" 15; j "He took" 16; j "Week 10" 08; j "The case" 18; j Epilogue 19)& wait
python3 - <<'P'
import glob
for f in sorted(glob.glob('tools/out/jk_*.txt')):
    h='';out=[]
    for l in list(open(f))+['## ']:
        l=l.rstrip()
        if l.startswith('##'):
            if out: print(h+'\n  '+' | '.join(out))
            h=l;out=[]
        else: out.append(l.strip())
P
