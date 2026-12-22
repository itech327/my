"""Pose l'accroche sur la page publiée (branche lessons-site), après tout resync depuis le moteur, puis lancer tools/build.py.
usage: python3 apply.py LESSONS_SITE_DIR"""
import pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent
page = pathlib.Path(sys.argv[1]) / 'taches/maths-1ac-angles-t1.html'
s = re.sub(r'<!--accroche-->.*?<!--/accroche-->\n', '', page.read_text(), flags=re.S)
i = s.rindex('</body>')
page.write_text(s[:i] + '<!--accroche-->\n<style>\n' + (here / 'accroche.css').read_text() + '</style>\n<script>\n' + (here / 'accroche.js').read_text() + '</script>\n<style>\n' + (here / 'pas.css').read_text() + '</style>\n<script>\n' + (here / 'pas.js').read_text() + '</script>\n<!--/accroche-->\n' + s[i:])
