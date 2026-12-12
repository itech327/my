import json,sys,os
from playwright.sync_api import sync_playwright
ep=json.load(open('episode.json'))
html=open('scene.html').read().replace('/*EP*/null',json.dumps(ep,ensure_ascii=False))
open('scene_built.html','w').write(html)
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920}); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+os.path.abspath('scene_built.html')); pg.evaluate('window.ready')
    if mode=='stills':
        os.makedirs('stills',exist_ok=True)
        for t in map(float,sys.argv[2:]):
            pg.evaluate(f'render({t})'); pg.screenshot(path=f'stills/{t:05.1f}.jpg',type='jpeg',quality=80)
    else:
        os.makedirs('frames',exist_ok=True); fps=30; n=int(ep['duration']*fps)
        for i in range(n):
            pg.evaluate(f'render({i/fps})'); pg.screenshot(path=f'frames/{i:05d}.jpg',type='jpeg',quality=88)
    print('errors',errs); b.close()
