"""Essai non publié : page en ligne (avec accroche) + navigation pas à pas. usage: python3 build_pas.py LESSONS_SITE_DIR OUT.html"""
import pathlib, sys
here = pathlib.Path(__file__).resolve().parent
s = (pathlib.Path(sys.argv[1]) / 'taches/maths-1ac-angles-t1.html').read_text()
import re
s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
i = s.rindex('</body>')
pathlib.Path(sys.argv[2]).write_text(s[:i] + '<style>\n' + (here / 'pas.css').read_text() + '</style>\n<script>\n' + (here / 'pas.js').read_text() + '</script>\n' + s[i:])
