import re,base64,json,pathlib
p=pathlib.Path(__file__).parent
b64=lambda f:base64.b64encode(f.read_bytes()).decode()
src=pathlib.Path('/home/claude/pc2ac-site/site/plus/reaction')
css=re.findall(r'@font-face\{[^}]*\}',(src/'index.html').read_text())
css=''.join(re.sub(r'url\(([\w.]+)\)',lambda m:'url(data:font/woff2;base64,'+b64(src/m[1])+')',c) for c in css)
aud='const AUD={'+','.join(f'{f.stem}:"data:audio/mpeg;base64,{b64(f)}"' for f in sorted((p/'voix').glob('*.mp3')))+'};'
page=(p/'src.html').read_text()
(p/'index.html').write_text(page.replace('/*FONTS*/',css).replace('/*AUD*/',aud))
# المظهر الثاني: holo.html من المصدر نفسه
rng={'arabic':'U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC','latin':'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+2000-206F,U+2190-2193'}
cairo=''.join(f'@font-face{{font-family:"Cairo";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(p/"holo"/f"cairo-{s}-{n}-normal.woff2")}) format("woff2");unicode-range:{rng[s]}}}' for s in rng for w,n in (('400 600','500'),('700 900','800')))
lines=dict(l.split('\t',1) for l in (p/'voix'/'lines.tsv').read_text().splitlines())
data=f'const PHONE="data:image/jpeg;base64,{b64(p/"holo"/"phone.jpg")}",LINES={json.dumps(lines,ensure_ascii=False)};\n'
h=page.replace('/*FONTS*/',css+cairo).replace('/*AUD*/',aud).replace('</style>',(p/'holo'/'skin.css').read_text()+'</style>',1)
i=h.rindex('start();')
(p/'holo.html').write_text(h[:i]+data+(p/'holo'/'skin.js').read_text()+h[i:])
