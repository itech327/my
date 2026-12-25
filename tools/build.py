#!/usr/bin/env python3
"""Assemble les deux applications autonomes (HTML + JS en ligne)."""
import os, re, sys, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(os.path.join(ROOT, p), encoding='utf8').read()
def wr(p, t): open(os.path.join(ROOT, p), 'w', encoding='utf8').write(t)

LAB = rd('lab/lab.js')
EXTRA = {'maths': rd('lab/extra-maths.js') if os.path.exists(os.path.join(ROOT,'lab/extra-maths.js')) else '',
         'pc': rd('lab/extra-pc.js') if os.path.exists(os.path.join(ROOT,'lab/extra-pc.js')) else ''}

def inject(frag, marker, cfgfile, ns, key):
    i = frag.index(marker)
    j = frag.index('</script>', i) + len('</script>')
    ver = hashlib.sha256(rd('lab/notify-config.js').encode()).hexdigest()[:8]
    block = '\n<script src="lab/notify-config.js?v=' + ver + '"></script>\n<script>\n' + rd(cfgfile) + '\n' + LAB + '\nLab.install(window.' + ns + ');\n</script>\n'
    return frag[:j] + block + frag[j:]

def inject_extra(frag, key):
    """Chapitres supplémentaires : placés avant le dernier script de l'application."""
    if not EXTRA[key]: return frag
    k = frag.rindex('<script>')
    return frag[:k] + '<script>\n' + EXTRA[key] + '\n</script>\n' + frag[k:]

# Couleur propre à chaque matière, la même que sur la page d'accueil
THEME = {
    'maths': ('#e371cb', 'linear-gradient(90deg,#e371cb,#9b92dc)'),
    'pc': ('#9b92dc', 'linear-gradient(90deg,#9b92dc,#6ccdb6)'),
    'svt': ('#6ccdb6', 'linear-gradient(90deg,#6ccdb6,#9b92dc)'),
}
def theme(html, key):
    acc, grad = THEME[key]
    css = '<style>:root{--grad:' + grad + '}a.chap{border-color:' + acc + '}input[type=range]{accent-color:' + acc + '}</style>\n'
    assert html.count('</head>') == 1
    return html.replace('</head>', css + '</head>', 1)

# Maths : le fragment est déjà un document complet
m = rd('source/maths.fragment.html')
m = inject(m, 'M.route=route;', 'lab/lab-maths.js', 'MM', 'maths')
m = inject_extra(m, 'maths')
m = m.rstrip() + '\n'
wr('maths.html', theme(m.lstrip(), 'maths'))

# Physique-chimie : le fragment commence au <title>
p = rd('source/physique-chimie.fragment.html')
p = inject(p, 'PC.route=route;', 'lab/lab-pc.js', 'PC', 'pc')
p = inject_extra(p, 'pc')
k = p.index('</style>') + len('</style>')
head = '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
wr('physique-chimie.html', theme(head + p[:k].lstrip() + '\n</head>\n<body>' + p[k:] + '\n</body>\n</html>\n', 'pc'))

# SVT : même cadre que la physique-chimie (CSS + première balise script), contenu propre
fr = rd('source/physique-chimie.fragment.html')
css_end = fr.index('</style>') + len('</style>')
head_css = fr[:css_end].replace('Physique-Chimie en mouvement', 'SVT en mouvement')
s0 = fr.index('<script>')
s1 = fr.index('</script>', s0) + len('</script>')
framework = fr[s0:s1]
svt_body = '''
<style>h2.lvl{font-size:20px;margin:30px 0 0;padding-bottom:6px;border-bottom:1px solid var(--line)}h2.lvl span{color:var(--teal);font-weight:600;margin-inline-start:.4em}.appro{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:none;color:var(--gold,#e8b84a);border:1px solid currentColor;border-radius:999px;padding:1px 8px}.appro-note{margin-top:26px}</style>
<div class="wrap">
  <div class="view" id="home">
  <header>
    <p class="kicker">Collège · option française</p>
    <h1 class="display">SVT · exercices et défis</h1>
    <p class="lead"><a href="https://svt.taalim.men/">Les leçons animées sont sur svt.taalim.men</a> · <span lang="ar" dir="rtl">الدروس المتحركة في svt.taalim.men</span></p>
    <p class="lead">Cours de sciences de la vie et de la Terre du collège, de la 1<sup>re</sup> à la 3<sup>e</sup> année : milieu et géologie, reproduction et hérédité, nutrition, système nerveux, muscles et santé, avec des figures animées et un résumé en arabe sous chaque leçon.</p>
    <p class="lead ar-lead" dir="rtl" lang="ar">دروس علوم الحياة والأرض للسنوات الأولى والثانية والثالثة إعدادي: الوسط والجيولوجيا، والتوالد والوراثة، والتغذية، والجهازان العصبي والعضلي، والصحة، مع رسوم متحركة وشرح بالعربية تحت كل درس.</p>
  </header>
  <section aria-label="Chapitres">
    <p class="kicker">Chapitres par niveau</p>
    <div id="chapters"></div>
    <p class="lead" style="margin-top:18px"><a class="btn ghost" href="index.html">← Toutes les matières</a></p>
  </section>
  </div>
  <div id="more"></div>
  <footer>SVT en mouvement · collège, option française</footer>
</div>
'''
sv = inject(framework, 'PC.route=route;', 'lab/lab-svt.js', 'PC', 'svt')
sv = sv + '\n<script>\n' + rd('svt/svt.js') + '\n</script>\n'
head = '<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
wr('svt.html', theme(head + head_css.lstrip() + '\n</head>\n<body>' + svt_body + sv + '\n</body>\n</html>\n', 'svt'))
print('ok', len(m), len(p), len(sv))

# ---------------------------------------------------------------------------
# Durcissement : polices locales, CSP (hachages des scripts en ligne), SEO,
# fichiers _headers, robots.txt, sitemap.xml
# ---------------------------------------------------------------------------
import hashlib, base64, datetime, json
SITE = os.environ.get('SITE_URL', 'https://taalim.men/').rstrip('/') + '/'
DESC = {
 'index.html': ('دروس متحركة للسلك الإعدادي | Cours du collège en mouvement',
                'دروس تفاعلية للسلك الإعدادي المغربي: الرياضيات والفيزياء والكيمياء وعلوم الحياة والأرض، برسوم متحركة وشرح بالعربية وتمارين من أربعة مستويات. Cours interactifs du collège marocain : maths, physique-chimie et SVT, figures animées, explications en arabe.',
                'default'),
 'maths.html': ('الرياضيات: تمارين وتحديات | Maths · exercices et défis',
                'دروس الرياضيات للسنوات الأولى والثانية والثالثة إعدادي برسوم متحركة وملخصات بالعربية وتمارين حسب المستوى. Mathématiques du collège (1re, 2e et 3e année) avec figures animées, résumés en arabe et exercices par niveaux.',
                'maths'),
 'physique-chimie.html': ('الفيزياء والكيمياء: تمارين وتحديات | Physique-Chimie · exercices et défis',
                'دروس الفيزياء والكيمياء للسنوات الأولى والثانية والثالثة إعدادي بمحاكاة متحركة وملخصات بالعربية وتمارين حسب المستوى. Physique-chimie du collège (1re, 2e et 3e année) avec simulations animées, résumés en arabe et exercices par niveaux.',
                'pc'),
 'svt.html': ('علوم الحياة والأرض: تمارين وتحديات | SVT · exercices et défis',
                'دروس علوم الحياة والأرض للسنة الثالثة إعدادي: التغذية والصحة، برسوم متحركة وملخصات بالعربية. Sciences de la vie et de la Terre, 3e année du collège : nutrition et santé, figures animées et résumés en arabe.',
                'svt'),
 'taches.html': ('مهام صريحة في الرياضيات | Tâches explicites · maths',
                'مهام موجّهة لكل درس في الرياضيات من السنة الأولى إلى الثالثة إعدادي: أستعد، نجرب معاً، أتمرن، أتحقق. Tâches guidées pour chaque leçon de maths du collège.',
                'maths'),
 'confidentialite.html': ('بياناتك | Confidentialité · Cours en mouvement',
                'ما البيانات التي تُسجَّل وأين تبقى وما الذي لا يُفعل أبداً. Quelles données sont enregistrées, où elles restent et ce qui n’est jamais fait.',
                'default'),
 'a-propos.html': ('من نحن | À propos · Cours en mouvement',
                'من يقف وراء المنصة وما صفتها: مبادرة تربوية مستقلة. Qui est derrière la plateforme : une initiative éducative indépendante.',
                'default'),
 'teacher.html': ('فضاء الأستاذ | Espace enseignant · Cours en mouvement', 'فضاء مخصص للأستاذ. Espace réservé à l’enseignant.', 'default'),
}
OG_ALT = {'default': 'Cours en mouvement · دروس متحركة للسلك الإعدادي', 'maths': 'Maths en mouvement · الرياضيات للسلك الإعدادي',
          'pc': 'Physique-Chimie en mouvement · الفيزياء والكيمياء للسلك الإعدادي', 'svt': 'SVT en mouvement · علوم الحياة والأرض'}
FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='11' fill='%230d0b14'/%3E%3Cpath d='M5 33Q24 -1 43 33' fill='none' stroke='%237066 96' stroke-width='4' stroke-linecap='round'/%3E%3Ccircle cx='11' cy='24' r='5' fill='%23e371cb'/%3E%3Ccircle cx='24' cy='15' r='5' fill='%239b92dc'/%3E%3Ccircle cx='37' cy='24' r='5' fill='%236ccdb6'/%3E%3C/svg%3E"

def notify_origin():
    m = re.search(r'LAB_NOTIFY_URL\s*=\s*"(https://[^"/]+)', rd('lab/notify-config.js'))
    return m.group(1) if m else ''

def inline_hashes(html):
    hs = []
    for m in re.finditer(r'<script>(.*?)</script>', html, re.S):
        hs.append("'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode('utf8')).digest()).decode() + "'")
    return hs

def turnstile_on():
    """Phase 2 : Turnstile n'entre dans la CSP que si une clé de site est déclarée dans lab/notify-config.js."""
    return bool(re.search(r'LAB_TURNSTILE_SITEKEY\s*=\s*"[\w-]{10,}"', rd('lab/notify-config.js')))

TS_ORIGIN = 'https://challenges.cloudflare.com'
CFWA_SCRIPT = 'https://static.cloudflareinsights.com'   # balise de Cloudflare Web Analytics, injectée par Cloudflare (Real User Measurements)
CFWA_CONNECT = 'https://cloudflareinsights.com'

def csp_for(html, header=False, measure=True):
    conn = ["'self'"] + ([notify_origin()] if notify_origin() else [])
    if measure: conn.append(CFWA_CONNECT)
    ts = turnstile_on()
    parts = ["default-src 'none'", "script-src 'self' " + ((CFWA_SCRIPT + ' ') if measure else '') + ((TS_ORIGIN + ' ') if ts else '') + ' '.join(inline_hashes(html)), "style-src 'self' 'unsafe-inline'",
             "img-src 'self' data:", "font-src 'self'", 'connect-src ' + ' '.join(conn), "base-uri 'none'", "form-action 'none'", "object-src 'none'",
             "manifest-src 'self'", 'upgrade-insecure-requests']
    if ts: parts.append('frame-src ' + TS_ORIGIN)
    if header: parts.append("frame-ancestors 'none'")
    return '; '.join(parts)

import html as _h
E = lambda t: _h.escape(t, quote=True)

# Liens indexables vers les leçons pas à pas des sous-domaines (source/lecons.json, produit par tools/sync_lecons.py).
SUBJ = {'maths.html': ('maths', 'الرياضيات', 'Mathématiques'), 'physique-chimie.html': ('pc', 'الفيزياء والكيمياء', 'Physique-Chimie'), 'svt.html': ('svt', 'علوم الحياة والأرض', 'SVT')}
LEVELS = {'1ac': ('السنة الأولى إعدادي', '1re année'), '2ac': ('السنة الثانية إعدادي', '2e année'), '3ac': ('السنة الثالثة إعدادي', '3e année')}

def lecons_block(name):
    if name not in SUBJ or not os.path.exists('source/lecons.json'): return ''
    sub, ar, fr = SUBJ[name]
    items = json.load(open('source/lecons.json', encoding='utf8'))[sub]
    host = 'https://' + sub + '.taalim.men/'
    o = ['<section id="lecons-pas-a-pas" aria-labelledby="lpp-t" style="max-width:980px;margin:48px auto 0;padding:28px 18px 56px;border-top:1px solid var(--line);color:var(--fg)">',
         '<h2 id="lpp-t" style="margin:0 0 6px;font-size:1.35rem">' + E(fr) + ' pas à pas : ' + str(len(items)) + ' leçons animées</h2>',
         '<p dir="rtl" lang="ar" style="margin:0 0 6px;font-size:1.1rem">' + E(ar) + ' خطوة بخطوة: ' + str(len(items)) + ' درسًا متحركًا</p>',
         '<p style="margin:0 0 18px;color:var(--muted)">Une page par leçon : scène animée, exercices guidés et résumé en arabe. Gratuit. <a href="' + host + '" style="color:inherit;font-weight:700">Voir toutes les leçons · كل الدروس</a></p>']
    for lv in ('1ac', '2ac', '3ac'):
        L = [i for i in items if i['niveau'] == lv]
        if not L: continue
        o.append('<h3 style="margin:18px 0 8px;font-size:1.05rem">' + E(LEVELS[lv][1]) + ' · ' + E(LEVELS[lv][0]) + ' (' + lv.upper() + ')</h3>')
        o.append('<ul style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px">')
        for i in L:
            o.append('<li><a href="' + host + i['slug'] + '/" style="display:block;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--fg);text-decoration:none;line-height:1.45">'
                     '<strong style="display:block">' + E(i['fr']) + '</strong><span dir="rtl" lang="ar" style="display:block;color:var(--muted);font-size:.95em">' + E(i['ar']) + '</span></a></li>')
        o.append('</ul>')
    o.append('</section>\n')
    return '\n'.join(o)

CFWA_MAIN = 'db549cb3bc67427fb5d07718f9c3ca52'  # jeton public Web Analytics du site taalim.men (pas un secret : il figure dans chaque page)
def add_beacon(page):
    """Balise Web Analytics écrite dans la page : avec « no-transform », Cloudflare ne l'injecte plus lui-même."""
    page = re.sub(r'<!--cfwa--><script[^>]*></script><!--/cfwa-->\n?', '', page)
    tag = '<!--cfwa--><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token": "' + CFWA_MAIN + '"}\'></script><!--/cfwa-->\n'
    return page.replace('</body>', tag + '</body>', 1) if '</body>' in page else page + tag
def harden(name, html):
    html = re.sub(r'<link href="https://fonts\.googleapis\.com[^>]*>', '<link rel="stylesheet" href="fonts/fonts.css">', html)
    html = re.sub(r'<!--gen:head-->.*?<!--/gen:head-->\n?', '', html, flags=re.S)
    title, desc, ogk = DESC[name]
    html = re.sub(r'<title>.*?</title>', lambda m: '<title>' + E(title) + '</title>', html, count=1, flags=re.S)
    assert html.count('<title>') == 1, name
    img = SITE + 'og/og-' + ogk + '.png'
    url = SITE + ('' if name == 'index.html' else name[:-5])  # Pages redirige /x.html vers /x : l'adresse canonique n'a pas .html
    block = ('<!--gen:head-->\n<meta http-equiv="Content-Security-Policy" content="' + csp_for(html, measure=(name != 'teacher.html')) + '">\n'
             '<meta name="referrer" content="strict-origin-when-cross-origin">\n'
             '<meta name="description" content="' + E(desc) + '">\n<link rel="canonical" href="' + url + '">\n'
             '<meta name="theme-color" content="#0d0b14">\n<link rel="icon" href="' + FAVICON + '">\n'
             '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
             '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">'
             '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Cours">\n'
             '<meta property="og:type" content="website"><meta property="og:locale" content="ar_MA"><meta property="og:locale:alternate" content="fr_MA"><meta property="og:site_name" content="Cours en mouvement · دروس متحركة">\n'
             '<meta property="og:title" content="' + E(title) + '"><meta property="og:description" content="' + E(desc) + '"><meta property="og:url" content="' + url + '">\n'
             '<meta property="og:image" content="' + img + '"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="' + E(OG_ALT[ogk]) + '">\n'
             '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + E(title) + '"><meta name="twitter:description" content="' + E(desc) + '"><meta name="twitter:image" content="' + img + '">\n<!--/gen:head-->\n')
    if name == 'teacher.html':
        block = block.replace('<meta name="twitter:card"', '<meta name="robots" content="noindex,nofollow,noarchive"><meta name="twitter:card"',1)
    html = html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + block, 1)
    assert '<!--gen:head-->' in html, name
    lb = lecons_block(name)
    if lb:
        k = html.rindex('</body>'); html = html[:k] + lb + html[k:]
    return html

# Pages HTML : « no-transform » empêche Cloudflare d'y injecter son script de détection des robots (Bot Fight Mode),
# un script en ligne que notre CSP bloque de toute façon ; le reste reprend le réglage par défaut de Pages pour le HTML.
HTML_CC = '  Cache-Control: public, max-age=0, must-revalidate, no-transform'
hdr = ['# Généré par tools/build.py : ne pas modifier à la main.', '/*',
       '  X-Content-Type-Options: nosniff', '  X-Frame-Options: DENY', '  Referrer-Policy: strict-origin-when-cross-origin',
       '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
       '  Cross-Origin-Opener-Policy: same-origin', '  Strict-Transport-Security: max-age=31536000; includeSubDomains', '',
       '/fonts/*', '  Cache-Control: public, max-age=31536000, immutable', '',
       '/lab/notify-config.js', '  Cache-Control: no-cache', '',
       '/sw.js', '  Cache-Control: no-cache', '  Service-Worker-Allowed: /', '',
       '/manifest.webmanifest', '  Content-Type: application/manifest+json', '  Cache-Control: no-cache', '',
       '/icons/*', '  Cache-Control: public, max-age=604800', '']
today = datetime.date.today().isoformat()
urls = []
# contact : à renseigner. Sans adresse, la section n'est pas affichée (on n'invente pas de contact).
ABOUT_CONTACT = os.environ.get('ABOUT_CONTACT', 'teknoo@hotmail.fr')   # surchargeable ; à remplacer par contact@taalim.men une fois créé
ABOUT_NAME = os.environ.get('ABOUT_NAME', 'Abdou Tech')         # nom du responsable du site
_ap = rd('a-propos.html')
_blk = ''
if ABOUT_CONTACT:
    _blk = ('<div class="box">\n    <p><b>Contact et responsable</b></p>\n    <p>' + (('Responsable du site : ' + ABOUT_NAME + '. ') if ABOUT_NAME else '') +
            'Pour une question, une erreur ou une demande sur les données d’un élève (accès, correction, suppression) : <a href="mailto:' + ABOUT_CONTACT + '">' + ABOUT_CONTACT + '</a>.</p>\n'
            '    <p class="ar" lang="ar" dir="rtl">لأي سؤال أو خطأ أو طلب يخص بيانات تلميذ (الاطلاع أو التصحيح أو الحذف): ' + ABOUT_CONTACT + '</p>\n  </div>')
_ap = re.sub(r'<!--about:contact-->(?:.*?<!--/about:contact-->)?', '<!--about:contact-->' + _blk + '<!--/about:contact-->', _ap, flags=re.S)
wr('a-propos.html', _ap)
for name in ['index.html', 'maths.html', 'physique-chimie.html', 'svt.html', 'taches.html', 'confidentialite.html', 'a-propos.html', 'teacher.html']:
    h = add_beacon(harden(name, rd(name))); wr(name, h)
    c = csp_for(h, True, name != 'teacher.html')
    paths = ['/', '/index.html'] if name == 'index.html' else ['/' + name, '/' + name[:-5]]
    for i, pth in enumerate(paths):
        hdr += [pth, '  Content-Security-Policy: ' + c]
        hdr.append('  Cache-Control: no-store, no-transform' if name == 'teacher.html' else HTML_CC)
        if name == 'teacher.html': hdr.append('  X-Robots-Tag: noindex, nofollow, noarchive')
        if i < len(paths) - 1: hdr.append('')
    hdr.append('')
    if name != 'teacher.html':
        urls.append(SITE if name == 'index.html' else SITE + name[:-5])
# tâches explicites (taches/*.html) : pages autonomes, même politique, avec l'empreinte de leur script en ligne
import html as _html
def meta_csp(page, csp):
    """Place (ou remplace) la CSP de la page dans une balise <meta>, juste après <meta charset>."""
    page = re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?', '', page)
    tag = '<meta http-equiv="Content-Security-Policy" content="' + _html.escape(csp, quote=True) + '">\n'
    m = re.search(r'<meta charset="[^"]*">\n?', page, re.I)
    return page[:m.end()] + tag + page[m.end():] if m else page.replace('<head>', '<head>\n' + tag, 1)
_td = os.path.join(ROOT, 'taches')
_TMETA = {}
if os.path.isfile(os.path.join(_td, 'LECONS.json')):
    for _ch in json.load(open(os.path.join(_td, 'LECONS.json'), encoding='utf-8')):
        for _t in _ch.get('taches', []):
            _TMETA[_t['id']] = {'fr': _t['fr'], 'ar': _t['ar'], 'chfr': _ch['fr'], 'char': _ch['ar'], 'niv': _t['id'].split('-')[1].upper()}
for f in sorted(os.listdir(_td)) if os.path.isdir(_td) else []:
    if not f.endswith('.html'): continue
    _th = rd('taches/' + f); _m = _TMETA.get(f[:-5])
    if _m:
        _sj = {'maths': ('الرياضيات', 'maths', 'Maths'), 'pc': ('الفيزياء والكيمياء', 'physique-chimie', 'Physique-chimie'), 'svt': ('علوم الحياة والأرض', 'SVT', 'SVT')}[f.split('-')[0]]
        _desc = f"مهمة صريحة في {_sj[0]} ({_m['niv']}): {_m['ar']}، من درس «{_m['char']}». Tâche explicite de {_sj[1]} {_m['niv']} : {_m['fr']} ({_m['chfr']}). Gratuit, avec aide pas à pas."
        _tags = (f'<!--seo:tache--><meta name="description" content="{_html.escape(_desc)}">'
                 f'<link rel="canonical" href="{SITE}taches/{f[:-5]}"><!--/seo:tache-->')
        _th = re.sub(r'<!--seo:tache-->.*?<!--/seo:tache-->', '', _th, flags=re.S)
        _th = re.sub(r'<title>[^<]*</title>', '<title>' + _html.escape(f"{_m['fr'][:1].upper()}{_m['fr'][1:]} · {_m['chfr']} · {_sj[2]} {_m['niv']} | {_m['ar']}") + '</title>' + _tags, _th, count=1)
        wr('taches/' + f, _th)
    _th = add_beacon(_th); wr('taches/' + f, meta_csp(_th, csp_for(_th, False) + ("; media-src 'self'" if '<!--voix-->' in _th else '')))
    urls.append(SITE + 'taches/' + f[:-5])
# leçons Pro offertes à l'essai (essai-pro/*.html) : autonomes, avec leur son (media-src) et leurs polices
_ed = os.path.join(ROOT, 'essai-pro')
for f in sorted(os.listdir(_ed)) if os.path.isdir(_ed) else []:
    if not f.endswith('.html'): continue
    _eh = add_beacon(rd('essai-pro/' + f))
    wr('essai-pro/' + f, meta_csp(_eh, csp_for(_eh, False) + "; media-src 'self'"))
    urls.append(SITE + 'essai-pro/' + f[:-5])
# Cloudflare Pages ne lit que les 100 premières règles de _headers : une règle par page de tâche ou d'essai (239 en tout) laissait
# la plupart de ces pages sans CSP. Leur CSP (avec les empreintes de leurs scripts) est donc dans une balise <meta> de la page,
# et une seule règle par dossier ajoute ce qu'une balise <meta> ne peut pas porter (frame-ancestors).
for _dir in ('/taches/*', '/essai-pro/*'):
    hdr += [_dir, "  Content-Security-Policy: frame-ancestors 'none'; base-uri 'none'; object-src 'none'", HTML_CC, '']
hdr += ['/404.html', '  X-Robots-Tag: noindex', '  Cache-Control: no-cache, no-transform', '']
wr('_headers', '\n'.join(hdr))

# 404 réelle : sans fichier 404.html, Cloudflare Pages renvoie l'accueil avec le code 200 (soft 404) pour toute adresse inconnue.
P404 = """<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'; object-src 'none'">
<meta name="robots" content="noindex,nofollow"><title>404 · الصفحة غير موجودة | Page introuvable</title>
<link rel="icon" href="__FAVICON__"><link rel="stylesheet" href="/fonts/fonts.css">
<style>html,body{margin:0;min-height:100%;background:#0d0b14;color:#f2eefc;font-family:'Figtree','Cairo',system-ui,sans-serif}
main{max-width:560px;margin:0 auto;padding:12vh 24px;text-align:center}h1{font-size:64px;margin:0;color:#9b92dc}p{color:#c9c3e0;line-height:1.7}
.ar{font-family:'Cairo',sans-serif;direction:rtl}ul{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:10px}
a{display:block;padding:12px 16px;border:1px solid #3a3454;border-radius:12px;color:#f2eefc;text-decoration:none}a:hover,a:focus{border-color:#9b92dc}</style></head>
<body><main><h1>404</h1><p>Cette page n’existe pas ou a changé d’adresse.</p><p class="ar" lang="ar">هذه الصفحة غير موجودة أو تغيّر عنوانها.</p>
<ul><li><a href="/">Accueil · الرئيسية</a></li><li><a href="/maths">Maths · الرياضيات</a></li><li><a href="/physique-chimie">Physique-Chimie · الفيزياء والكيمياء</a></li><li><a href="/svt">SVT · علوم الحياة والأرض</a></li></ul></main></body></html>
""".replace('__FAVICON__', FAVICON)
wr('404.html', P404)

import json
pages = ['index.html', 'maths.html', 'physique-chimie.html', 'svt.html', 'confidentialite.html', 'a-propos.html']
wr('manifest.webmanifest', json.dumps({
    'name': 'Cours en mouvement', 'short_name': 'Cours', 'description': 'Maths, physique-chimie et SVT du collège',
    'lang': 'fr', 'dir': 'auto', 'start_url': './', 'scope': './', 'id': './', 'display': 'standalone',
    'background_color': '#0d0b14', 'theme_color': '#0d0b14', 'categories': ['education'],
    'icons': [{'src': 'icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any'},
              {'src': 'icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any'},
              {'src': 'icons/icon-maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
    'shortcuts': [{'name': 'Maths', 'url': 'maths.html'}, {'name': 'Physique-Chimie', 'url': 'physique-chimie.html'}, {'name': 'SVT', 'url': 'svt.html'}],
}, ensure_ascii=False, indent=2) + '\n')
fonts_list = sorted('fonts/' + f for f in os.listdir(os.path.join(ROOT, 'fonts')))
core = ['./'] + [n[:-5] for n in pages[1:]] + ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'lab/lab.js', 'lab/notify-config.js'] + fonts_list
ver = hashlib.sha256(''.join(rd(n) for n in pages).encode('utf8') + rd('lab/notify-config.js').encode('utf8') + ''.join(fonts_list).encode('utf8')).hexdigest()[:10]
wr('sw.js', rd('tools/sw.template.js').replace('__VERSION__', ver).replace('__CORE__', json.dumps(core)))
wr('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /teacher\nDisallow: /api/\n\nSitemap: ' + SITE + 'sitemap.xml\n')
wr('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
   ''.join('  <url><loc>%s</loc><lastmod>%s</lastmod></url>\n' % (u, today) for u in urls) + '</urlset>\n')
print('durci', len(urls), 'pages ·', SITE)
