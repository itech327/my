import base64,re,sys,os,shutil
SITE=sys.argv[1] if len(sys.argv)>1 else None  # dossier du site, fichiers séparés (CSP)
s=open('src.html').read(); b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
F='';
for fam,d,sub,uni in [('Noto Naskh Arabic','noto-naskh-arabic','arabic','U+0600-06FF,U+200C-200F,U+2010-2011,U+204F,U+FB50-FDFF,U+FE80-FEFC'),('Changa','changa','arabic','U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE80-FEFC'),('Changa','changa','latin','U+0000-00FF,U+0152-0153,U+2000-206F,U+2190-2193')]:
    for w in (400,700):
        F+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;unicode-range:{uni};src:url(data:font/woff2;base64,{b(f'node_modules/@fontsource/{d}/files/{d}-{sub}-{w}-normal.woff2')}) format('woff2')}}"
A='['+','.join(f'"data:audio/mpeg;base64,{b(f"{i}.mp3")}"' for i in range(1,5))+']'
if SITE:
    os.makedirs(SITE,exist_ok=True)
    def ext(m):
        h=base64.b64decode(m.group(1)); n=f'f{abs(sum(h[::97]))%10**8}.woff2'; open(f'{SITE}/{n}','wb').write(h); return f'url({n})'
    F=re.sub(r'url\(data:font/woff2;base64,([^)]*)\)',ext,F)
    for i in range(1,5): shutil.copy(f'{i}.mp3',f'{SITE}/{i}.mp3')
    A='["1.mp3?v=2","2.mp3?v=1","3.mp3?v=1","4.mp3?v=1"]'
    s=s.replace('<main id="app"></main>','<main id="app"></main><a href="../../#/l/reaction" style="display:block;text-align:center;padding:14px;margin:8px 16px 20px;min-height:44px;box-sizing:border-box;color:inherit;font-family:Changa,sans-serif;font-size:16px;text-decoration:none">← رجع للدرس · Retour à la leçon</a>')
s=s.replace('/*FONTS*/',F).replace('/*AUDIO*/[]',A)
open(f'{SITE}/index.html' if SITE else 'index.html','w').write(s)
