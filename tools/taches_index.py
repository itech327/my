#!/usr/bin/env python3
"""Fiche « Tâches explicites » : taches.html, construite depuis taches/*.html et la liste des leçons ci-dessous.

Usage : python3 tools/taches_index.py   (puis python3 tools/build.py)
Pour ajouter une leçon : une ligne dans LECONS (fichier, titre FR, titre AR) et ses trois tâches dans taches/.
Les titres des tâches sont lus dans taches/LECONS.json, tenu à jour par ce script.
"""
import hashlib, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'taches', 'LECONS.json')
LIBRES = os.path.join(ROOT, 'taches', 'LECONS_LIBRES.json')   # tâche → leçon gratuite (maths.taalim.men)
YEARS = {'1ac': ('1re année', 'السنة الأولى إعدادي'), '2ac': ('2e année', 'السنة الثانية إعدادي'), '3ac': ('3e année', 'السنة الثالثة إعدادي')}
SUBJ = {'maths': ('Maths', 'الرياضيات'), 'pc': ('Physique-chimie', 'الفيزياء والكيمياء'), 'svt': ('SVT', 'علوم الحياة والأرض')}
HOST = {'maths': 'maths', 'pc': 'pc', 'svt': 'svt'}
TAG = {'maths': '', 'pc': 'PC ', 'svt': 'SVT '}


def from_home(path):
    """Première migration : lit les blocs .taches de l'accueil et renvoie la liste des leçons."""
    s = open(path, encoding='utf8').read()
    out = []
    for block in re.findall(r'<div class="taches">(.*?)</div>', s, flags=re.S):
        cur = None
        for m in re.finditer(r'<p class="lecon">(.*?)</p>\s*<p class="lecon ar"[^>]*>(.*?)</p>|<a href="taches/([^"]+)\.html"><b[^>]*>\d</b><span>(.*?)<i[^>]*>(.*?)</i></span></a>', block, flags=re.S):
            if m.group(1) is not None:
                cur = {'fr': html.unescape(m.group(1)), 'ar': html.unescape(m.group(2)), 'taches': []}
                out.append(cur)
            else:
                cur['taches'].append({'id': m.group(3), 'fr': html.unescape(m.group(4)), 'ar': html.unescape(m.group(5))})
    return out


def E(t):
    return html.escape(t, quote=False)


def page(lecons, head_css):
    groups = {}
    for L in lecons:
        subj, year = L['taches'][0]['id'].split('-')[:2]
        groups.setdefault((subj, year), []).append(L)
    n_all = sum(len(L['taches']) for L in lecons)
    libres = json.load(open(LIBRES, encoding='utf8')) if os.path.exists(LIBRES) else {}
    tiles, secs = [], []
    for (subj, year), ls in sorted(groups.items(), key=lambda kv: (list(SUBJ).index(kv[0][0]), kv[0][1])):
        fr, ar = YEARS[year]
        n = sum(len(L['taches']) for L in ls)
        sid = f'{subj}-{year}'
        tiles.append(f'<a class="ytile" href="#{sid}"><b>{TAG[subj]}{year.upper()}</b><span>{n} tâches</span><i lang="ar" dir="rtl">{n} مهمة</i></a>')
        items = []
        for L in ls:
            links = ''.join(f'<a href="taches/{t["id"]}.html"><b aria-hidden="true">{i}</b><span>{E(t["fr"])}<i lang="ar" dir="rtl">{E(t["ar"])}</i></span></a>'
                            for i, t in enumerate(L['taches'], 1))
            key = re.sub(r'-t\d+$', '', L['taches'][0]['id'])
            th = os.path.join(ROOT, 'taches', 'thumbs', key + '.svg')
            img = (f'<img src="taches/thumbs/{key}.svg?v={hashlib.sha1(open(th, "rb").read()).hexdigest()[:8]}" alt="" width="84" height="56" loading="lazy" decoding="async">'
                   if os.path.exists(th) else '')
            lecon = (f'<a class="lecon-libre" href="https://{HOST[subj]}.taalim.men/{libres[key]}/"><span>Revoir la leçon animée<i lang="ar" dir="rtl">راجع الدرس المتحرك</i></span></a>'
                     if key in libres else '')
            items.append(f'<details class="lec"><summary>{img}<span>{E(L["fr"])}<i lang="ar" dir="rtl">{E(L["ar"])}</i></span></summary><div class="taches">{links}{lecon}</div></details>')
        secs.append(f'<section class="year" id="{sid}"><div class="yhead"><h2>{SUBJ[subj][0]} · {fr}</h2><p lang="ar" dir="rtl">{SUBJ[subj][1]} · {ar}</p></div>\n' + '\n'.join(items) + '\n</section>')
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>Tâches explicites | مهام صريحة</title>
<link rel="stylesheet" href="fonts/fonts.css">
<style>
{head_css}
.back{{display:inline-block;margin:0 0 14px;color:var(--muted);text-decoration:none;font-size:14px}}
.back:hover{{color:var(--fg)}}
.lead-ar{{font-family:var(--f-ar);text-align:right;color:var(--muted);margin:0}}
.ytiles{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 8px}}
.ytile{{display:flex;flex-direction:column;gap:2px;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);border-top:3px solid var(--pink);color:var(--fg);text-decoration:none}}
.ytile b{{font-size:20px}}.ytile span{{font-size:13px;color:var(--muted)}}.ytile i{{font-style:normal;font-family:var(--f-ar);font-size:13px;color:var(--muted);text-align:right}}
.ytile:focus-visible,.lec summary:focus-visible{{outline:2px solid var(--lav);outline-offset:2px}}
.year{{margin:26px 0 0;scroll-margin-top:12px}}
.yhead{{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 8px}}
.yhead h2{{margin:0;font-size:18px}}.yhead p{{margin:0;font-family:var(--f-ar);font-weight:700;color:var(--muted)}}
.lec{{border:1px solid var(--line);border-radius:14px;background:var(--surface);margin:8px 0}}
.lec summary{{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 14px}}
.lec summary img{{flex:none;width:84px;height:56px;border-radius:9px;border:1px solid var(--line);object-fit:cover;background:#141322}}
.lec summary::-webkit-details-marker{{display:none}}
.lec summary span{{flex:1;display:flex;flex-direction:column;font-weight:700;font-size:15px;line-height:1.35}}
.lec summary span i{{font-style:normal;font-weight:500;font-family:var(--f-ar);font-size:14px;color:var(--muted);text-align:right}}
.lec summary::after{{content:"+";flex:none;font-size:22px;color:var(--lav);width:22px;text-align:center}}
.lec[open] summary::after{{content:"−"}}
.lec .taches{{margin:0;padding:0 10px 10px}}
.lec .taches a .st{{flex:none;align-self:center;font-style:normal;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;margin-left:auto}}
.lec .taches a .st.done{{background:var(--mint,#7fe0c0);color:#141322}}
.lec .taches a .st.started{{border:1px solid var(--line);color:var(--muted)}}
.lec.touched summary{{box-shadow:inset 3px 0 0 var(--pink)}}
.lecon-libre{{display:block;margin:6px 4px 2px;padding:9px 12px;border-radius:10px;border:1px dashed var(--line);color:var(--fg);text-decoration:none;font-size:14px}}
.lecon-libre span{{display:flex;justify-content:space-between;gap:10px}}.lecon-libre i{{font-style:normal;font-family:var(--f-ar);color:var(--muted)}}
.lecon-libre:hover,.lecon-libre:focus-visible{{border-color:var(--lav)}}
#suite{{margin:14px 0 4px}}
.suite{{display:flex;flex-direction:column;gap:2px;padding:14px 16px;border-radius:14px;background:var(--surface-2);border:1px solid var(--pink);color:var(--fg);text-decoration:none}}
.suite .k{{font-size:13px;color:var(--pink)}}.suite b{{font-size:17px}}.suite .l,.suite .n{{font-size:13px;color:var(--muted)}}
.suite:focus-visible{{outline:2px solid var(--lav);outline-offset:2px}}
</style>
</head>
<body>
<main class="wrap">
  <a class="back" href="./">‹ Cours en mouvement · الرئيسية</a>
  <h1 class="tt">Tâches explicites</h1>
  <p class="lead-ar" lang="ar" dir="rtl">مهام صريحة</p>
  <p class="kicker">Une leçon, trois tâches guidées : je me prépare, on essaie ensemble, je m’entraîne, je vérifie. {n_all} tâches.</p>
  <p class="lead-ar" lang="ar" dir="rtl">درس واحد وثلاث مهام موجّهة: أستعد، نجرب معاً، أتمرن، أتحقق. {n_all} مهمة.</p>
  <div id="suite" hidden></div>
  <nav class="ytiles" aria-label="Années">{''.join(tiles)}</nav>
{chr(10).join(secs)}
  <footer class="foot"><p><a href="confidentialite.html">Confidentialité</a> · <a href="a-propos.html">À propos</a></p><p lang="ar" dir="rtl"><a href="confidentialite.html">الخصوصية</a> · <a href="a-propos.html">من نحن</a></p></footer>
</main>
<script src="taches/liste.js" defer></script>
</body>
</html>
'''


if __name__ == '__main__':
    if os.path.exists(DATA):
        lecons = json.load(open(DATA, encoding='utf8'))
    else:
        lecons = from_home(os.path.join(ROOT, 'index.html'))
        json.dump(lecons, open(DATA, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    missing = [t['id'] for L in lecons for t in L['taches'] if not os.path.exists(os.path.join(ROOT, 'taches', t['id'] + '.html'))]
    assert not missing, missing
    home = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
    css = re.search(r'<style>\n(.*?)</style>', home, flags=re.S).group(1)
    open(os.path.join(ROOT, 'taches.html'), 'w', encoding='utf8').write(page(lecons, css))
    print('taches.html :', len(lecons), 'leçons,', sum(len(L['taches']) for L in lecons), 'tâches')
