#!/usr/bin/env python3
"""inject.py SUBJECT/ID : puts mvfigs/SUBJECT/ID.js (an object expression) into the lesson as `figs:` between FIGS markers."""
import os, sys, re, pathlib
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
for arg in sys.argv[1:]:
    subj, lid = arg.split('/')
    body = pathlib.Path(os.path.join(HERE, subj, lid + '.js')).read_text().strip()
    p = pathlib.Path(os.path.join(ROOT, 'lessons', subj, lid + '.js')); s = p.read_text()
    s = re.sub(r'\n?[ \t]*/\* FIGS:BEGIN \*/.*?/\* FIGS:END \*/', '', s, flags=re.S)
    i = s.index('MV.lesson({') + len('MV.lesson({')
    s = s[:i] + '\n    /* FIGS:BEGIN */ figs: (function (G, K, P) { return ' + body + '; })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */' + s[i:]
    p.write_text(s); print('ok', arg)
