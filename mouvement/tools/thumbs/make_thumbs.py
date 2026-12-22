#!/usr/bin/env python3
"""Vignettes des leçons : rejoue la scène d'ouverture de chaque leçon dans un navigateur et l'enregistre
en un petit SVG autonome qui reconstruit la scène étape par étape (une seule fois, à l'arrivée).

  python3 mouvement/tools/thumbs/make_thumbs.py [maths pc svt]      (après tools/build.py)

Sortie : mouvement/thumbs/<matière>/<id>.svg, copiés dans dist par build.py.
"""
import asyncio, functools, http.server, json, pathlib, re, sys, threading
from playwright.async_api import async_playwright

MV = pathlib.Path(__file__).resolve().parents[2]
DIST = MV / 'dist'
SUBJ = sys.argv[1:] or ['maths', 'pc', 'svt']

GRAB = r"""() => {
  const card = document.querySelector('.mv-sec .scn'); if (!card) return null;
  const svg = card.querySelector('.stage svg'), next = card.querySelector('[data-next]'), stopb = card.querySelector('.btn.play');
  if (card.classList.contains('playing') && stopb) stopb.click();
  const fades = [...svg.querySelectorAll('.fade')];
  const dots = card.querySelectorAll('.nav .dots i').length;
  const steps = [];
  // revenir au début : ◀ jusqu'à la première étape
  const prev = card.querySelector('[data-prev]'); for (let i = 0; i < 20 && !prev.disabled; i++) prev.click();
  for (let k = 0; k < dots; k++) {
    steps.push(fades.map(e => e.style.opacity === '1' ? 1 : 0));
    if (k < dots - 1) next.click();
  }
  // styles calculés recopiés en attributs : le SVG doit vivre seul dans une <img>
  const P = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'font-size', 'font-weight', 'font-family', 'text-anchor', 'dominant-baseline', 'fill-opacity', 'stroke-opacity'];
  const clone = svg.cloneNode(true), src = [svg, ...svg.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
  src.forEach((e, i) => {
    const cs = getComputedStyle(e), d = dst[i];
    if (i > 0) P.forEach(p => { const v = cs.getPropertyValue(p); if (v && v !== 'none' || p === 'fill' || p === 'stroke') d.setAttribute(p, v); });
    d.removeAttribute('class'); d.removeAttribute('style'); d.removeAttribute('tabindex'); d.removeAttribute('role');
    if (e.classList && e.classList.contains('fade')) d.setAttribute('data-f', fades.indexOf(e));
    else if (i > 0 && cs.opacity !== '1') d.setAttribute('opacity', cs.opacity);
  });
  const st = getComputedStyle(card.querySelector('.stage'));
  const root = getComputedStyle(document.documentElement);
  return { svg: clone.outerHTML, steps, glow: root.getPropertyValue('--glow').trim(), vb: svg.getAttribute('viewBox') };
}"""


def build_svg(d):
    s, steps = d['svg'], d['steps']
    # la vignette s'arrête sur l'étape la plus fournie (à égalité, la plus tardive)
    if steps:
        best = max(range(len(steps)), key=lambda k: (sum(steps[k]), k))
        steps = steps[:best + 1]
    n = len(steps)
    vb = d['vb'] or '0 0 360 300'
    x, y, w, h = [float(v) for v in vb.split()]
    per = 0.9                                   # secondes par étape
    total = per * n + 0.4
    css = []
    for i in range(len(steps[0]) if steps else 0):
        vis = [st[i] for st in steps]
        if not any(vis):
            continue
        frames = []
        for k, v in enumerate(vis):
            t0 = 100 * (k * per) / total
            frames.append(f'{t0:.1f}%{{opacity:{v}}}')
        frames.append(f'100%{{opacity:{vis[-1]}}}')
        css.append(f'[data-f="{i}"]{{animation:f{i} {total:.1f}s ease-out both}}@keyframes f{i}{{{"".join(frames)}}}')
    # éléments invisibles à la fin et jamais montés : on les retire
    def strip(m):
        i = int(m.group(1)); return m.group(0)
    body = re.sub(r'^<svg[^>]*>', '', s)[:-6]
    body = re.sub(r'\s(opacity|pointer-events)="[^"]*"(?=[^>]*data-f=)', '', body)
    final = ''.join(f'[data-f="{i}"]{{opacity:{steps[-1][i]}}}' for i in range(len(steps[0]))) if steps else ''
    glow = d['glow'] or '#2b2119'
    style = (f'<style>{final}@media (prefers-reduced-motion:no-preference){{{"".join(css)}}}</style>')
    bg = (f'<defs><radialGradient id="g" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="{glow}"/><stop offset=".62" stop-color="#17181a"/></radialGradient></defs>'
          f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#g)"/>')
    out = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{style}{bg}{body}</svg>'
    out = re.sub(r'\s+', ' ', out).replace('> <', '><')
    return out


def main():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(DIST))
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Q, directory=str(DIST))
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8766), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    async def run():
        async with async_playwright() as p:
            b = await p.chromium.launch()
            c = await b.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
            for s in SUBJ:
                outd = MV / 'thumbs' / s; outd.mkdir(parents=True, exist_ok=True)
                ids = sorted(f.stem for f in (MV / 'lessons' / s).glob('*.js'))
                for lid in ids:
                    pg = await c.new_page()
                    await pg.goto(f'http://127.0.0.1:8766/{s}/{lid}/'); await pg.wait_for_selector('.scn .stage svg')
                    d = await pg.evaluate(GRAB)
                    await pg.close()
                    if not d: print('  sans scène', s, lid); continue
                    svg = build_svg(d)
                    (outd / f'{lid}.svg').write_text(svg)
                    print(f'{s}/{lid} {len(svg)//1024} KB')
            await b.close()
    asyncio.run(run())


if __name__ == '__main__':
    main()
