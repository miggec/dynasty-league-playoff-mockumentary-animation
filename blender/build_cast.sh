#!/bin/bash
# rebuild every character into ../2026/cast (set PY to a Python 3 with the bpy package and the MPFB add-on)
cd "$(dirname "$0")"; mkdir -p work; export PY=${PY:-python3}
run(){ timeout 200 $PY $1 $2 > work/log_$3.txt 2>&1; grep -h "WROTE\|Error\|assert" work/log_$3.txt | cut -c1-130 || tail -3 work/log_$3.txt; }
export -f run
printf '%s\n' "c_nelms.py - nelms" "c_fiely.py - fiely" "c_okeefe.py - okeefe" "c_rosen.py - rosen" "c_crew.py big offb" "c_crew.py slim offs" "c_crew.py ref ref" "c_heads.py jowl offc" "c_heads.py broad offd" "c_heads.py young offe" "c_tommy.py - tommy" "c_miguel.py - miguel" "c_george.py b georgeB" "c_aaron.py - aaron" "c_george.py - george" "c_ben.py - ben" "c_phil.py - phil" "c_player.py back pback" "c_player.py line pline" "c_player.py end pend" | xargs -P4 -I{} bash -c 'run {}'
echo ALLDONE
