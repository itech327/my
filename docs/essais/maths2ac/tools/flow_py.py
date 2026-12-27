# Leçon Pythagore à 390x844. python3 tools/flow_py.py light|dark
import sys, re, pathlib, functools, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEME = sys.argv[1] if len(sys.argv) > 1 else 'light'
OUT = pathlib.Path('/tmp/flow_py'); OUT.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8768), functools.partial(Q, directory=str(ROOT / 'site')))
threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:8768/'
LOW = re.search(r"LOW=r'''(.*?)'''", (ROOT / 'tools/flow.py').read_text(), re.S)[1]
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme=SCHEME); errs = []
    g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    def shot(n):
        g.wait_for_timeout(1100); g.screenshot(path=str(OUT / f'{n}.png'))
        t = g.inner_text('body')
        if '[[' in t or 'undefined' in t or 'NaN' in t: errs.append('text ' + n)
        errs.extend(g.evaluate(LOW))
        if g.evaluate('document.documentElement.scrollWidth') > 390: errs.append('overflow ' + n)
    def go(h): g.goto(base + h); g.wait_for_timeout(300)
    nxt = lambda: g.locator('#next').is_visible()
    go('#/py'); shot('0'); assert g.locator('ol.path a').count() == 6
    go('#/py/1'); g.click('#try'); assert 'trop bas' in g.inner_text('#fb') and not nxt(); shot('1a'); g.fill('#g', '6'); g.click('#try'); shot('1c'); g.fill('#g', '5'); g.click('#try'); assert nxt(); shot('1b')
    go('#/py/2'); shot('2a'); g.fill('#t', '120'); shot('2b'); g.fill('#t', '90'); assert nxt() and '9 + 16 = 25' in g.inner_text('#e'); shot('2c')
    go('#/py/3'); shot('3a'); g.click('#mv'); shot('3b'); assert nxt()
    go('#/py/4')
    for i, bad in enumerate((3, 1, 1)): [g.click('[data-d="%d"]' % (n < bad)) for n in range(1, bad + 1)]; shot(f'4{i}'); g.click('#nc')
    assert nxt()
    go('#/py/5')
    for i, o in enumerate('10101'): g.click(f'[data-o="{o}"]'); shot(f'5{i}'); g.click('#nc')
    assert nxt() and '5 / 5' in g.inner_text('#q')
    go('#/py/6'); g.fill('form input', '999'); g.click('form [type=submit]'); shot('6a')
    for i in range(9):
        g.fill('form input', g.get_attribute('#expr', 'data-sol').replace('.', ',')); g.click('form [type=submit]'); shot('6b'); g.click('#nq')
    assert nxt(); go('#/py'); shot('end'); print('xp', g.inner_text('#pts'))
    go('#/'); assert g.locator('a[href="#/py"]').count() == 1
    print('errors', errs); b.close()
