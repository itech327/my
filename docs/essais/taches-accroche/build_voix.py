"""Essai non publié : page publiée de la tâche 1 + voix. usage: python3 build_voix.py LESSONS_SITE_DIR [1|2|3]"""
import base64, pathlib, re, sys
n = sys.argv[2] if len(sys.argv) > 2 else '1'
here = pathlib.Path(__file__).resolve().parent
s = (pathlib.Path(sys.argv[1]) / f'taches/maths-1ac-angles-t{n}.html').read_text()
s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
uri = 'data:audio/mpeg;base64,' + base64.b64encode((here / f'dialogue-t{n}.mp3').read_bytes()).decode()
css = '#voix{display:block;width:100%;min-height:48px;margin:8px 0 0;border:0;border-radius:12px;background:#1d1733;color:#fff;font-weight:700;font-size:1.1rem;cursor:pointer;animation:vx 1.6s ease-in-out infinite}#voix.on{animation:none;background:#b8328f}@keyframes vx{50%{box-shadow:0 0 0 7px rgba(184,50,143,.3)}}@media(prefers-reduced-motion:reduce){#voix{animation:none}}#rep{margin:8px 0 0;padding:8px 12px;border-radius:12px;background:#fff;color:#1d1733;border-inline-start:5px solid #ffc766;font-weight:700;line-height:1.6}#rep.s{border-color:#b8328f}'
i = s.rindex('</body>')
(here / f'maths-1ac-angles-t{n}-voix.html').write_text(s[:i] + f'<style>{css}</style>\n<script>(()=>{{const VOIX="{uri}", LIGNES={(here / f"dialogue-t{n}.json").read_text()};\n{(here / "voix.js").read_text()}}})();</script>\n' + s[i:])
