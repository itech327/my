# Equations lesson at 390x844. python3 tools/flow_eq.py [light|dark] [bundle.html]   (no bundle: http server)
import sys, re, pathlib, functools, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
SCHEME = sys.argv[1] if len(sys.argv) > 1 else 'light'
OUT = pathlib.Path('/tmp/flow_eq'); OUT.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
if len(sys.argv) > 2: base = 'file://' + sys.argv[2]
else:
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8766), functools.partial(Q, directory=str(ROOT / 'site')))
    threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:8766/'
LOW = re.search(r"LOW=r'''(.*?)'''", (ROOT / 'tools/flow.py').read_text(), re.S)[1]
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme=SCHEME); errs = []
    g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    def shot(n):
        g.wait_for_timeout(900); g.screenshot(path=str(OUT / f'{n}.png'))
        if '[[' in g.inner_text('body') or 'undefined' in g.inner_text('body') or 'NaN' in g.inner_text('body'): errs.append('text ' + n)
        errs.extend(g.evaluate(LOW))
        w = g.evaluate('document.documentElement.scrollWidth')
        if w > 390: errs.append(f'overflow {n} {w}')
    def go(h): g.goto(base + h); g.wait_for_timeout(200)
    nxt = lambda: g.locator('#next').is_visible()
    go('#/eq'); shot('0'); assert g.locator('.road li').count() == 11
    go('#/eq/1'); shot('1a')
    g.click('#try'); assert 'trop léger' in g.inner_text('#fb') and not nxt(); shot('1b')
    g.fill('#g', '3'); g.click('#try'); assert 'Équilibre' in g.inner_text('#fb') and nxt(); shot('1c')
    go('#/eq/2'); shot('2a')
    move = lambda m, s='b': g.click(f'[data-m="{m}"][data-s="{s}"]')
    move('w', 'l'); assert 'penche' in g.inner_text('#fb') and g.locator('[data-m="w"][data-s="b"]').is_disabled(); shot('2b'); g.click('#undo')
    for i in range(4): move('w')
    g.click('#nl'); move('w'); move('w'); move('x'); shot('2c'); g.click('#share'); g.click('#nl')
    move('w'); move('x'); move('x'); shot('2d'); g.click('#share'); assert 'x = 4' in g.inner_text('#fb') and nxt(); shot('2e')
    go('#/eq/3')
    for i, good in enumerate((0, 1, 2, 1)):
        if i == 3: g.click('[data-o="0"]'); assert 'plus court' in g.inner_text('#fb')
        g.click(f'[data-o="{good}"]'); shot(f'3{i}'); g.click('#nc')
    assert nxt(); shot('3end')
    go('#/eq/4')
    for i in range(3): g.click('#more')
    for i, bad in enumerate((1, 2, 1)): [g.click('[data-d="%d"]' % (n < bad)) for n in range(1, bad + 1)]; shot(f'4{i}'); g.click('#nc')
    assert nxt()
    go('#/eq/5'); shot('5a')
    for i, (o, s) in enumerate(((1, 8), (0, 5), (2, 6))):
        g.click(f'[data-o="{o}"]')
        if i == 0: g.click('form [type=submit]'); assert g.locator('#res').inner_text() == ''; g.fill('form input', '3'); g.click('form [type=submit]'); assert 'diffèrent' in g.inner_text('#res')
        g.fill('form input', str(s)); g.click('form [type=submit]'); shot(f'5{i}'); g.click('#nc')
    assert nxt()
    go('#/eq/6'); shot('6a')
    g.click('form [type=submit]')
    def solve():
        q = g.inner_text('#expr').replace('−', '-')
        q = re.sub(r'(\d)(\(|x)', r'\1*\2', q); L, R = q.split('=')
        return next(x for x in range(-60, 61) if eval(L, {'x': x}) == eval(R, {'x': x}))
    g.fill('form input', str(solve() + 1)); g.click('form [type=submit]'); shot('6b'); g.fill('form input', str(solve())); g.click('form [type=submit]'); g.click('#nq')
    for i in range(8):
        g.fill('form input', str(solve())); g.click('form [type=submit]'); g.click('#nq')
    print('train done', nxt()); go('#/eq'); shot('end'); print('xp', g.inner_text('#pts'))
    go('#/'); assert g.locator('.path a.done').count() == 0; shot('calc')
    print('errors', errs); b.close()
