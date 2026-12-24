"""python3 bundle.py → apercu.html : the whole draft in one file (fonts, scripts, audio inlined)."""
import base64, re, pathlib
S = pathlib.Path(__file__).parent / 'site'
uri = lambda f, m: f'data:{m};base64,' + base64.b64encode(f.read_bytes()).decode()
html = (S / 'index.html').read_text()
css = lambda m: '<style>' + re.sub(r'url\(\.\./fonts/([^)]+)\)', lambda g: f"url({uri(S / 'fonts' / g[1], 'font/woff2')})", (S / m[1]).read_text()) + '</style>'
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
audio = 'PC2AC.AUDIO={' + ','.join(f'"{f.stem}":"{uri(f, "audio/mpeg")}"' for f in (S / 'voix').glob('*.mp3')) + '};'
js = lambda m: '<script>' + (S / m[1]).read_text().replace('</script', '<\\/script') + '</script>'
html = re.sub(r'<script src="([^"]+)"></script>', js, html).replace('<script>PC2AC.start();</script>', f'<script>{audio}PC2AC.start();</script>')
(S.parent / 'apercu.html').write_text(html)
