# Browser flow at 390x844. python3 tools/flow.py [http|file] [light|dark] [bundle.html]
import asyncio, http.server, threading, functools
from playwright.sync_api import sync_playwright
import sys,pathlib
MODE=sys.argv[1] if len(sys.argv)>1 else 'http'
SCHEME=sys.argv[2] if len(sys.argv)>2 else 'light'
ROOT=pathlib.Path(__file__).resolve().parent.parent
OUT=pathlib.Path('/tmp/flow'); OUT.mkdir(exist_ok=True)
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT/'site'))
class Q(H.func):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),functools.partial(Q,directory=H.keywords['directory']));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':390,'height':844},color_scheme=SCHEME); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:m.type=='error' and errs.append(m.text))
    base='http://127.0.0.1:8765/' if MODE=='http' else 'file://'+sys.argv[3]
    LOW=r'''()=>{const c=s=>s.match(/[\d.]+/g).map(Number),L=a=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(a[0])+.7152*f(a[1])+.0722*f(a[2])};
      const bg=e=>{for(;e;e=e.parentElement){const b=c(getComputedStyle(e).backgroundColor);if(b.length<4||b[3]>0)return b}return[255,255,255]};const out=[];
      for(const e of document.querySelectorAll('#view *, header *')){if(e.closest('svg,[hidden],:disabled,#toast'))continue;if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
        const a=L(c(getComputedStyle(e).color)),b=L(bg(e)),r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(r<4.5)out.push(e.className+' '+e.textContent.trim().slice(0,20)+' '+r.toFixed(2))}return out}'''
    def shot(n):
        g.wait_for_timeout(1300); g.screenshot(path=str(OUT/f'{n}.png'))
        if '[[' in g.inner_text('body'): errs.append('brackets '+n)
        errs.extend(g.evaluate(LOW))
    def over(): 
        w=g.evaluate('document.documentElement.scrollWidth'); 
        if w>390: errs.append(f'overflow {w} {g.url}')
    g.goto(base); shot('0'); over()
    g.goto(base+'#/1'); shot('1a')
    for i in range(6): g.click('#ok')
    print('first option y', g.locator('[data-o="0"]').bounding_box()['y']); g.click('[data-o="0"]')
    for i in range(3): g.click('#nx')
    shot('1b'); g.click('#nx'); g.click('#nx'); shot('1c'); over()
    g.goto(base+'#/2'); shot('2a'); g.click('#try [type=submit]'); assert g.locator('#lab').is_hidden(); g.locator('#try input').nth(0).fill('0'); g.locator('#try input').nth(1).fill('6'); g.click('#try [type=submit]')
    def st(i,v): g.eval_on_selector(i,f'(e)=>{{e.value={v};e.dispatchEvent(new Event("input"))}}')
    st('#a',3); st('#b',2); shot('2'); over()
    st('#a',4); st('#b',3); st('#a',3); st('#b',3); assert 'donne 106' in g.locator('#mine').inner_text(); g.locator('#mine').scroll_into_view_if_needed(); shot('2b'); print('missions',g.locator('.missions li.ok').count(), g.locator('#next').is_visible())
    g.goto(base+'#/3')
    for i in range(3): g.click('#more')
    for bad in (1,2,1):
        [g.click('[data-d="%d"]' % (n < bad)) for n in range(1, bad + 1)]; 
        if bad==1: shot('3')
        g.click('#nc')
    print('detective done',g.locator('#next').is_visible()); over()
    g.goto(base+'#/4')
    for i,j in enumerate((0,1,0)): g.click(f'[data-r="{i}"][data-o="{j}"]')
    g.click('#exam'); g.wait_for_selector('#res .big'); assert '0 / 3' in g.locator('#res').inner_text() and not g.locator('#next').is_visible(); shot('4a')
    for i,j in enumerate((1,0,2)): g.click(f'[data-r="{i}"][data-o="{j}"]')
    g.click('#exam'); g.wait_for_selector('#res .big'); print('machine done',g.locator('#next').is_visible()); shot('4b'); over()
    g.goto(base+'#/5'); shot('4'); over()
    import re
    n=0
    while not g.locator('#next').is_visible() and n<40:
        n+=1
        # solve from page state: wrong twice then read the answer
        inp=g.locator('.ans input'); c=inp.count()
        for i in range(c): inp.nth(i).fill('99')
        g.click('.ans [type=submit]'); g.click('.ans [type=submit]')
        a=g.locator('#fb bdi[dir=ltr]').last.inner_text().replace('−','-').split(' ; ')
        g.click('#nq'); inp=g.locator('.ans input'); 
        # solve current exercise by brute force
        q=g.locator('#expr').inner_text()
        ans=g.evaluate('''()=>{return null}''')
        t=q.split(': ')[-1].replace('−','-').replace('×','*').replace('²','**2')
        t=re.sub(r'(\d)x',r'\1*x',t); t=re.sub(r'(\d|\))\(',r'\1*(',t); f=lambda x:eval(t,{'x':x})
        c=inp.count()
        if c==1: v=[f(0)]
        elif c==3:
            m=f(1)-f(0); q0=f(0); import math; k=math.gcd(m,q0); v=[k,m//k,q0//k]
        elif g.locator('.ans span').first.inner_text().startswith('x²'):
            v=[(f(1)-f(-1))//2, f(0)]
        else: v=[f(1)-f(0), f(0)]
        for i in range(c): inp.nth(i).fill(str(v[i]))
        g.click('.ans [type=submit]')
        assert 'Juste' in g.locator('#fb').inner_text(), (q,v)
        g.click('#nq')
    print('train done',g.locator('#next').is_visible(),n)
    g.goto(base+'#/6'); st('#p',8); st('#m',2); st('#r',2); shot('5'); print('creer done',g.locator('#next').is_visible()); over()
    g.goto(base); shot('6'); print('xp',g.locator('#pts').inner_text()); print('errors',errs)
srv.shutdown()
