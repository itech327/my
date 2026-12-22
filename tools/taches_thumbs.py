#!/usr/bin/env python3
"""Vignettes de la liste des tâches : la première figure de la tâche 1 de chaque leçon,
enregistrée en SVG autonome (styles recopiés) qui se dessine pièce par pièce à l'arrivée.

  python3 tools/taches_thumbs.py        puis tools/taches_index.py et tools/build.py
Sortie : taches/thumbs/<id de la leçon>.svg
"""
import asyncio, functools, http.server, json, os, re, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'taches', 'thumbs')

GRAB = r"""() => {
  const svg = [...document.querySelectorAll('svg.fig')].find(s => !s.classList.contains('small')) || document.querySelector('svg.fig');
  if (!svg) return null;
  const P = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'font-size', 'font-weight', 'font-family', 'text-anchor', 'dominant-baseline', 'fill-opacity', 'stroke-opacity', 'opacity'];
  const clone = svg.cloneNode(true), src = [svg, ...svg.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
  src.forEach((e, i) => {
    const cs = getComputedStyle(e), d = dst[i];
    if (i > 0) P.forEach(p => { const v = cs.getPropertyValue(p); if (v && (v !== 'none' || p === 'fill' || p === 'stroke') && !(p === 'opacity' && v === '1')) d.setAttribute(p, v); });
    d.removeAttribute('class'); d.removeAttribute('style');
  });
  const bg = getComputedStyle(svg).backgroundColor;
  return { svg: clone.outerHTML, vb: svg.getAttribute('viewBox'), bg };
}"""


def standalone(d):
    vb = d['vb'] or '0 0 320 190'
    x, y, w, h = [float(v) for v in vb.split()]
    body = re.sub(r'^<svg[^>]*>', '', d['svg'])[:-6]
    # chaque pièce de premier niveau apparaît à son tour (une seule fois)
    n = len(re.findall(r'<(?:g|path|line|rect|circle|ellipse|polygon|polyline|text)\b', body))
    css = ('@media (prefers-reduced-motion:no-preference){svg>*:not(defs):not(style):not(.bg){animation:a .5s ease-out both}'
           + ''.join(f'svg>*:nth-child({k + 3}){{animation-delay:{0.12 * k:.2f}s}}' for k in range(min(n, 40)))
           + '@keyframes a{from{opacity:0}}}')
    bg = d['bg'] if d['bg'] and 'rgba(0, 0, 0, 0)' not in d['bg'] else '#141322'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"><style>{css}</style>'
            f'<rect class="bg" x="{x}" y="{y}" width="{w}" height="{h}" fill="{bg}"/>{body}</svg>')


def main():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8770), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    lecons = json.load(open(os.path.join(ROOT, 'taches', 'LECONS.json'), encoding='utf8'))
    os.makedirs(OUT, exist_ok=True)

    async def run():
        async with async_playwright() as p:
            b = await p.chromium.launch()
            c = await b.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', color_scheme='dark')
            for L in lecons:
                tid = L['taches'][0]['id']; key = re.sub(r'-t\d+$', '', tid)
                pg = await c.new_page()
                await pg.goto(f'http://127.0.0.1:8770/taches/{tid}.html'); await pg.wait_for_timeout(700)
                d = await pg.evaluate(GRAB); await pg.close()
                if not d: print('  sans figure', tid); continue
                s = re.sub(r'\s+', ' ', standalone(d)).replace('> <', '><')
                open(os.path.join(OUT, key + '.svg'), 'w', encoding='utf8').write(s)
                print(key, len(s) // 1024, 'KB')
            await b.close()
    asyncio.run(run())


if __name__ == '__main__':
    main()
