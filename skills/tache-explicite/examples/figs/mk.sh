#!/bin/bash
# usage: mk.sh LESSON  -> builds 3 pages from src + figs/LESSON.js, tests, gallery
L=$1; cd /home/claude/tx; mkdir -p out gal
for f in src/$L-t*.task.js; do b=$(basename $f .task.js)
python3 - "$f" "figs/$L.js" "out/$b.task.js" <<'PY'
import sys; s=open(sys.argv[1]).read(); fg=open(sys.argv[2]).read()
open(sys.argv[3],'w').write(s.replace('/* TASK:END */', fg+'\n/* TASK:END */'))
PY
(cd /tmp/skills/skills/tache-explicite && python3 tools/build_tache.py new /home/claude/tx/out/$b.task.js /home/claude/tx/out/$b.html >/dev/null && echo "$b $(timeout 600 python3 tools/tache_test.py /home/claude/tx/out/$b.html 2>&1 | grep -E 'FAIL|RESULT|KB' | tr '\n' ' ')")
python3 figshot.py /home/claude/tx/out/$b.html /home/claude/tx/gal/$b.png ${2:-light}
done
