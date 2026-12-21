import sys, asyncio, http.server, threading, functools
from playwright.async_api import async_playwright
ROOT, SUBJ, LID, OUT = sys.argv[1:5]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
H = functools.partial(Q, directory=f'{ROOT}/{SUBJ}')
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
async def m():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 420, 'height': 900}, color_scheme=(sys.argv[5] if len(sys.argv) > 5 else 'dark'))
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/{LID}/'); await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{document.querySelectorAll('.mv-sec').forEach(s=>s.classList.add('on'))}")
        n = await pg.evaluate("()=>document.querySelectorAll('svg.fig').length")
        await pg.evaluate("()=>{const g=document.createElement('div');g.id='g';g.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:1300px;padding:6px;background:#141517';document.querySelectorAll('.figbox').forEach(f=>{const c=f.cloneNode(true);g.appendChild(c)});document.body.innerHTML='';document.body.appendChild(g)}")
        await pg.set_viewport_size({'width': 1320, 'height': 900}); await pg.locator('#g').screenshot(path=OUT)
        print(LID, n, 'figs', errs[:3]); await b.close()
asyncio.run(m())
