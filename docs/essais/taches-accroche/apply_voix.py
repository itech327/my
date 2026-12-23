"""Pose les dialogues audio sur les pages publiées des tâches angles 1 à 3 (branche lessons-site).
À lancer APRÈS apply.py / build_t23.py --apply, puis lancer tools/build.py.
usage: python3 apply_voix.py LESSONS_SITE_DIR"""
import pathlib, re, shutil, sys
here = pathlib.Path(__file__).resolve().parent
taches = pathlib.Path(sys.argv[1]) / 'taches'
(taches / 'audio').mkdir(exist_ok=True)
css, js = (here / 'voix.css').read_text(), (here / 'voix.js').read_text()
for n in (1, 2, 3):
    shutil.copyfile(here / f'dialogue-t{n}.mp3', taches / f'audio/angles-t{n}.mp3')
    page = taches / f'maths-1ac-angles-t{n}.html'
    s = re.sub(r'<!--voix-->.*?<!--/voix-->\n', '', page.read_text(), flags=re.S)
    lignes = (here / f'dialogue-t{n}.json').read_text().strip()
    bloc = (f'<!--voix-->\n<style>\n{css}</style>\n<script>\n'
            f"addEventListener('DOMContentLoaded', () => {{ const VOIX = 'audio/angles-t{n}.mp3', LIGNES = {lignes};\n{js}}});\n"
            '</script>\n<!--/voix-->\n')
    i = s.rindex('</body>')
    page.write_text(s[:i] + bloc + s[i:])
