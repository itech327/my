import base64,re
s=open('src.html').read(); b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
F='';
for fam,d,sub,uni in [('Noto Naskh Arabic','noto-naskh-arabic','arabic','U+0600-06FF,U+200C-200F,U+2010-2011,U+204F,U+FB50-FDFF,U+FE80-FEFC'),('Changa','changa','arabic','U+0600-06FF,U+200C-200F,U+FB50-FDFF,U+FE80-FEFC'),('Changa','changa','latin','U+0000-00FF,U+0152-0153,U+2000-206F,U+2190-2193')]:
    for w in (400,700):
        F+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;unicode-range:{uni};src:url(data:font/woff2;base64,{b(f'node_modules/@fontsource/{d}/files/{d}-{sub}-{w}-normal.woff2')}) format('woff2')}}"
A='['+','.join(f'"data:audio/mpeg;base64,{b(f"{i}.mp3")}"' for i in range(1,5))+']'
s=s.replace('/*FONTS*/',F).replace('/*AUDIO*/[]',A)
open('index.html','w').write(s)
