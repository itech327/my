import re,base64,pathlib
src=pathlib.Path('/home/claude/pc2ac-site/site/plus/reaction')
css=re.findall(r'@font-face\{[^}]*\}',(src/'index.html').read_text())
css=''.join(re.sub(r'url\(([\w.]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode((src/m[1]).read_bytes()).decode()+')',c) for c in css)
p=pathlib.Path(__file__).parent
(p/'index.html').write_text((p/'src.html').read_text().replace('/*FONTS*/',css))
