import re,base64,pathlib
src=pathlib.Path('/home/claude/pc2ac-site/site/plus/reaction')
css=re.findall(r'@font-face\{[^}]*\}',(src/'index.html').read_text())
css=''.join(re.sub(r'url\(([\w.]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode((src/m[1]).read_bytes()).decode()+')',c) for c in css)
p=pathlib.Path(__file__).parent
aud=','.join(f'{f.stem}:"data:audio/mpeg;base64,{base64.b64encode(f.read_bytes()).decode()}"' for f in sorted((p/'voix').glob('*.mp3')))
(p/'index.html').write_text((p/'src.html').read_text().replace('/*FONTS*/',css).replace('/*AUD*/','const AUD={'+aud+'};'))
