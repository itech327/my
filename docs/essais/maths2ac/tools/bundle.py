# One self-contained HTML file for preview on a phone. Run: python3 tools/bundle.py OUT.html
import base64, pathlib, re, sys
S = pathlib.Path(__file__).resolve().parent.parent / 'site'
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((S / p).read_bytes()).decode()
css = (S / 'assets/app.css').read_text()
css = re.sub(r'url\(\.\./(fonts/[^)]+)\)', lambda m: f'url({uri(m[1], "font/woff2")})', css)
js = re.sub(r'voix/magie\.mp3\?v=\d+', lambda m: uri('voix/magie.mp3', 'audio/mpeg'), (S / 'assets/app.js').read_text())
js = js.replace('voix/machine.mp3?v=1', uri('voix/machine.mp3', 'audio/mpeg'))
html = (S / 'index.html').read_text()
html = html.replace('<link rel="stylesheet" href="assets/app.css?v=3">', f'<style>{css}</style>')
html = html.replace('<script src="assets/gen.js?v=3"></script>', f'<script>{(S / "assets/gen.js").read_text()}</script>')
html = html.replace('<script src="assets/app.js?v=3"></script>', f'<script>{js}</script>')
assert 'assets/' not in html and 'voix/' not in html
pathlib.Path(sys.argv[1]).write_text(html)
