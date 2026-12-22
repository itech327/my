"""Construit le prototype : tâche normale (moteur intact), puis accroche.css et accroche.js ajoutés.
usage: python3 build.py SKILLS_DIR (dossier skills/tache-explicite de la branche skills)"""
import pathlib, subprocess, sys
here = pathlib.Path(__file__).resolve().parent; sk = pathlib.Path(sys.argv[1]).resolve()
out = here / 'maths-1ac-angles-t1.html'
subprocess.run([sys.executable, 'tools/build_tache.py', 'new', str(sk / 'examples/maths-1ac-angles-t1.task.js'), str(out)], cwd=sk, check=True)
s = out.read_text()
i = s.rindex('</body>')
s = s[:i] + '<style>\n' + (here / 'accroche.css').read_text() + '</style>\n<script>\n' + (here / 'accroche.js').read_text() + '</script>\n' + s[i:]
out.write_text(s)
