"""Veille des sites publics taalim.men : lecture seule, sans secret. Code de sortie 1 s'il y a une panne.
usage: python3 tools/veille.py"""
import re, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlsplit

# adresse -> code attendu (pro est protégé par un code d'accès : 401 veut dire « en marche »)
SITES = {'https://taalim.men/': 200, 'https://pc2ac.taalim.men/': 200, 'https://pro.taalim.men/': 401,
         'https://maths.taalim.men/': 200, 'https://pc.taalim.men/': 200, 'https://svt.taalim.men/': 200,
         'https://tech.taalim.men/': 200, 'https://technologie.taalim.men/': 200}
SITEMAP = 'https://taalim.men/sitemap.xml'

def get(url, want=200, tries=3):
    """(erreur ou None, texte). Trois essais pour ne pas alerter sur un incident passager."""
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'veille-taalim/1'})
            try:
                with urllib.request.urlopen(req, timeout=20) as r: code, body = r.status, r.read()
            except urllib.error.HTTPError as e: code, body = e.code, e.read()
            if code == want and body: return None, body.decode('utf-8', 'replace')
            err = f'code {code} (attendu {want})' if code != want else 'réponse vide'
        except Exception as e: err = f'{type(e).__name__}: {e}'
        if n < tries - 1: time.sleep(5 * (n + 1))
    return err, ''

def main():
    bad, todo = [], {}
    for url, want in SITES.items():
        err, html = get(url, want)
        if err: bad.append((url, err)); continue
        if '</html>' not in html.lower(): bad.append((url, 'page tronquée'))
        if want != 200: continue
        # fichiers du même site appelés par la page d'accueil (scripts, styles, images)
        for ref in re.findall(r'<(?:script|img|link)\b[^>]*?\s(?:src|href)="([^"#]+)"', html):
            full = urljoin(url, ref)
            if urlsplit(full).netloc == urlsplit(url).netloc: todo[full] = url
    err, xml = get(SITEMAP)
    pages = re.findall(r'<loc>\s*([^<\s]+)\s*</loc>', xml)
    if err or not pages: bad.append((SITEMAP, err or 'aucune page listée'))
    for p in pages: todo[p] = SITEMAP
    with ThreadPoolExecutor(8) as ex:
        for url, (err, _) in zip(todo, ex.map(get, todo)):
            if err: bad.append((url, f'{err} — appelé par {todo[url]}'))
    print(f'{len(SITES)} sites et {len(todo)} pages ou fichiers vérifiés, {len(bad)} panne(s).')
    for url, err in bad: print(f'- {url} : {err}')
    return 1 if bad else 0

if __name__ == '__main__': sys.exit(main())
