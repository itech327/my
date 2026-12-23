"""Accroche + pas à pas + dialogue pour les trois tâches d'une leçon. Essais autonomes (sans CSP, son en data URI).
usage: python3 build_lecon.py LESSONS_SITE_DIR 2ac/rationnels.py [--apply]
--apply : pose sur les pages du site (son dans taches/audio/), puis lancer tools/build.py."""
import base64, pathlib, re, runpy, sys
here = pathlib.Path(__file__).resolve().parent
site = pathlib.Path(sys.argv[1]); spec = here / sys.argv[2]; d0 = runpy.run_path(str(spec)); out = spec.parent
apply = '--apply' in sys.argv
base = (here / 'accroche.js').read_text()
def sub(s, old, new, rx=True):
    if not rx:
        assert old in s, old
        return s.replace(old, new)
    s, n = re.subn(old, lambda m: new, s, count=1, flags=re.S)
    assert n == 1, old
    return s
for n, d in d0['T'].items():
    js = sub(base, r'const SVG = `.*?</svg>`;', f'const SVG = `<svg class="scn" viewBox="0 0 360 230" role="img" aria-label="{d["aria"]}">\n{d["svg"]}\n</svg>`;')
    js = sub(js, r'<p class="tease">.*?</p>\n<p class="tease ar"[^>]*>.*?</p>', f'<p class="tease">{d["tease"]}</p>\n<p class="tease ar" dir="rtl" lang="ar">{d["teaseAr"]}</p>')
    js = sub(js, r'l’angle en haut mesure…', f'<bdi dir="ltr">{d["q"]}</bdi>')
    js = sub(js, r'<div class="opts">.*?</div>', '<div class="opts">' + ''.join(f'<button type="button" class="opt">{o}</button>' for o in d['opts']) + '</div>')
    js = sub(js, r'Les trois angles du triangle, posés.*?</span>`', f'{d["rev"]}<span class="ar" dir="rtl" lang="ar">{d["revAr"]}</span>`')
    # la barre compte des réponses, pas des degrés
    js = sub(js, '`${deg}° / 180°`', '`${Math.min(GOAL, good())} / ${GOAL}`', False)
    js = sub(js, "`${row} d’affilée · ${Math.min(180, Math.round(good() * 180 / GOAL))}°`", "`${row} d’affilée · ${Math.min(GOAL, good())} / ${GOAL}`", False)
    page = site / f'taches/{d0["LECON"]}-t{n}.html'
    s = re.sub(r'<!--(accroche|voix)-->.*?<!--/\1-->\n', '', page.read_text(), flags=re.S)
    if not apply: s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
    css = (here / 'accroche.css').read_text() + (here / 'pas.css').read_text() + (here / 'voix.css').read_text()
    bloc = f'<!--accroche-->\n<style>\n{css}</style>\n<script>\n{js}</script>\n<script>\n{(here / "pas.js").read_text()}</script>\n<!--/accroche-->\n'
    mp3 = out / f'dialogue-{d0["LECON"]}-t{n}.mp3'
    if mp3.exists():
        lignes, js_voix = mp3.with_suffix('.json').read_text(), (here / 'voix.js').read_text()
        if apply:
            (site / 'taches/audio').mkdir(exist_ok=True)
            (site / f'taches/audio/{d0["LECON"]}-t{n}.mp3').write_bytes(mp3.read_bytes())
            bloc += f"<!--voix-->\n<script>\naddEventListener('DOMContentLoaded', () => {{ const VOIX = 'audio/{d0['LECON']}-t{n}.mp3', LIGNES = {lignes};\n{js_voix}}});\n</script>\n<!--/voix-->\n"
        else:
            uri = 'data:audio/mpeg;base64,' + base64.b64encode(mp3.read_bytes()).decode()
            bloc += f'<script>(()=>{{const VOIX="{uri}", LIGNES={lignes};\n{js_voix}}})();</script>\n'
    i = s.rindex('</body>')
    (page if apply else out / f'{d0["LECON"]}-t{n}-essai.html').write_text(s[:i] + bloc + s[i:])
    print(n, 'voix' if mp3.exists() else 'sans voix')
