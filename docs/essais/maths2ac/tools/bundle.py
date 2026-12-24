# One self-contained HTML file for preview on a phone. Run: python3 tools/bundle.py OUT.html
import base64, pathlib, re, sys
S = pathlib.Path(__file__).resolve().parent.parent / 'site'
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((S / p).read_bytes()).decode()
css = (S / 'assets/app.css').read_text()
css = re.sub(r'url\(\.\./(fonts/[^)]+)\)', lambda m: f'url({uri(m[1], "font/woff2")})', css)
voices = lambda s: re.sub(r'voix/([a-z]+)\.mp3\?v=\d+', lambda m: uri(f'voix/{m[1]}.mp3', 'audio/mpeg'), s)
html = (S / 'index.html').read_text()
html = re.sub(r'<link rel="stylesheet" href="assets/app\.css\?v=\d+">', lambda m: f'<style>{css}</style>', html)
def script(m):
    s = (S / f'assets/{m[1]}.js').read_text()
    ids = re.findall(r"voix\('(\w+)',", s)   # voice paths built in a template
    if ids:
        v = f'VOIX_{m[1]}'
        s = s.replace('src="voix/${id}.mp3?v=1"', 'src="${' + v + '[id]}"')
        s = f'const {v}={{' + ','.join(f'"{i}":"{uri("voix/" + i + ".mp3", "audio/mpeg")}"' for i in ids) + '};\n' + s
    return f'<script>{voices(s)}</script>'
html = re.sub(r'<script src="assets/(\w+)\.js\?v=\d+"></script>', script, html)
assert 'src="assets/' not in html and 'href="assets/' not in html and 'voix/' not in html
pathlib.Path(sys.argv[1]).write_text(html)
