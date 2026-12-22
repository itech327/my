"""Essais non publiés : accroche et pas à pas pour les tâches 2 et 3 des angles. usage: python3 build_t23.py LESSONS_SITE_DIR
Reprend accroche.js (tâche 1, publié) et ne remplace que la scène, les phrases, les choix et l'explication."""
import pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent
site = pathlib.Path(sys.argv[1]); apply = '--apply' in sys.argv   # --apply : pose sur les pages du site, puis lancer tools/build.py
base = (here / 'accroche.js').read_text()

T2 = dict(
 aria="Un toit : les deux poutres sont égales, l'angle au sommet vaut 100 degrés, les angles en bas sont inconnus",
 svg='''<path class="l" d="M75 170V214M285 170V214M40 214H320"/>
<path class="c3" d="M180 69 L157 88.3 A30 30 0 0 0 203 88.3 Z"/>
<path class="ladder" d="M60 170L180 69L300 170"/><path class="l" d="M60 170H300"/>
<path class="l thin" d="M116 112l9 11M235 123l9 -11"/>
<g class="swing" style="transform-origin:180px 170px"><path class="l thin" d="M180 170V190"/><path class="pot" d="M171 190h18l-3 16h-12z"/></g>
<text x="180" y="50" text-anchor="middle">100°</text><text class="q" x="100" y="162">?</text><text class="q" x="246" y="162">?</text>
<g class="scn-rev"><path class="c1 m1" d="M60 170 H94 A34 34 0 0 0 86 148.1 Z"/><path class="c2 m2" d="M300 170 H266 A34 34 0 0 1 274 148.1 Z"/>
<text x="100" y="162">40°</text><text x="232" y="162">40°</text><text class="m3" x="180" y="24" text-anchor="middle">100° + 40° + 40° = 180°</text></g>''',
 tease="Les deux poutres du toit ont la même longueur. Alors un seul angle suffit pour connaître les trois.",
 teaseAr="لعارضتي السقف الطول نفسه. إذن تكفي زاوية واحدة لمعرفة الزوايا الثلاث.",
 q="chaque angle en bas du toit mesure…", opts=['80°', '40°', '100°'],
 rev="Deux côtés égaux, donc deux angles égaux à la base : (180° − 100°) ÷ 2 = 40°.",
 revAr="ضلعان متساويان، إذن زاويتا القاعدة متساويتان.")

T3 = dict(
 aria="Des ciseaux à lames droites ouverts de 40 degrés ; l'angle du côté des anneaux est inconnu",
 svg='''<path class="ladder" d="M90.7 142.5L302 65.5M90.7 77.5L302 154.5"/>
<g class="rings"><circle cx="75.7" cy="72" r="16"/><circle cx="75.7" cy="148" r="16"/></g><circle class="pot" cx="180" cy="110" r="6"/>
<path class="run" d="M346 110H262"/>
<path class="l thin" d="M219.5 95.6 A42 42 0 0 1 219.5 124.4"/><text x="232" y="115">40°</text>
<path class="l thin" d="M140.5 95.6 A42 42 0 0 0 140.5 124.4"/><text class="q" x="112" y="119">?</text>
<g class="scn-rev"><path class="c1 m1" d="M180 110 L219.5 95.6 A42 42 0 0 1 219.5 124.4 Z"/><path class="c1 m2" d="M180 110 L140.5 95.6 A42 42 0 0 0 140.5 124.4 Z"/>
<text x="104" y="115">40°</text><text x="232" y="115">40°</text><text class="m3" x="180" y="60" text-anchor="middle">180° − 40° = 140°</text>
<text class="m3" x="180" y="205" text-anchor="middle">180° − 140° = 40°</text></g>''',
 tease="Tu n’as pas besoin de mesurer l’angle du côté des anneaux : les lames te l’ont déjà donné.",
 teaseAr="لا تحتاج إلى قياس الزاوية من جهة المقبضين: الشفرتان أعطتاك إياها.",
 q="du côté des anneaux, l’angle mesure…", opts=['140°', '40°', '50°'],
 rev="Deux droites qui se coupent : les angles opposés par le sommet sont égaux, car chacun complète 140° pour faire 180°.",
 revAr="المستقيمان المتقاطعان يعطيان زاويتين متقابلتين بالرأس متساويتين.")

def sub(s, pat, new):
    s, n = re.subn(pat, lambda m: new, s, count=1, flags=re.S)
    assert n == 1, pat
    return s

for num, d in (('2', T2), ('3', T3)):
    js = sub(base, r'const SVG = `.*?</svg>`;', f'const SVG = `<svg class="scn" viewBox="0 0 360 230" role="img" aria-label="{d["aria"]}">\n{d["svg"]}\n</svg>`;')
    js = sub(js, r'<p class="tease">.*?</p>\n<p class="tease ar"[^>]*>.*?</p>', f'<p class="tease">{d["tease"]}</p>\n<p class="tease ar" dir="rtl" lang="ar">{d["teaseAr"]}</p>')
    js = sub(js, r'l’angle en haut mesure…', d['q'])
    js = sub(js, r'<div class="opts">.*?</div>', '<div class="opts">' + ''.join(f'<button type="button" class="opt">{o}</button>' for o in d['opts']) + '</div>')
    js = sub(js, r'Les trois angles du triangle, posés.*?</span>`', f'{d["rev"]}<span class="ar" dir="rtl" lang="ar">{d["revAr"]}</span>`')
    page = site / f'taches/maths-1ac-angles-t{num}.html'
    s = re.sub(r'<!--accroche-->.*?<!--/accroche-->\n', '', page.read_text(), flags=re.S)
    if not apply: s = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', s)
    css = (here / 'accroche.css').read_text() + '#hk .rings circle{fill:none;stroke:#8a5a33;stroke-width:7}#hk .run{stroke:#9b92dc;stroke-width:3;stroke-dasharray:8 7;fill:none;animation:hk-run 1s linear infinite}@keyframes hk-run{to{stroke-dashoffset:-30}}\n' + (here / 'pas.css').read_text()
    i = s.rindex('</body>')
    out = page if apply else here / f'maths-1ac-angles-t{num}-pas.html'
    out.write_text(s[:i] + f'<!--accroche-->\n<style>\n{css}</style>\n<script>\n{js}</script>\n<script>\n{(here / "pas.js").read_text()}</script>\n<!--/accroche-->\n' + s[i:])
    print(out.name, len(out.read_text()))
