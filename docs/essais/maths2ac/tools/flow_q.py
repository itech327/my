# Station « fractions » des trois leçons à 390x844. python3 tools/flow_q.py light|dark
import sys, re, pathlib, functools, threading, http.server, json, subprocess
from fractions import Fraction as F
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEME = sys.argv[1] if len(sys.argv) > 1 else 'light'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8767), functools.partial(Q, directory=str(ROOT / 'site')))
threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:8767/'
LOW = re.search(r"LOW=r'''(.*?)'''", (ROOT / 'tools/flow.py').read_text(), re.S)[1]
exec(re.search(r'(def py\(s\):.*?)\nn = 0\n', (ROOT / 'tools/check_q.py').read_text(), re.S)[1])
def solve(q):
    v = lambda e, x=0: eval(py(e), {**ENV, 'x': F(x)})
    if '=' in q:
        L, R = q.split('='); f = lambda x: v(L, x) - v(R, x); a = f(0); return [-a / (f(1) - a)]
    if 'x' in q:
        c = v(q, 0); return [v(q, 1) - c] + ([c] if q.count('x') and re.search(r'[+−] ?[\d{]', q.replace('}x', 'x')) else [])
    return [v(q)]
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme=SCHEME); errs = []
    g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    for h in ('#/7', '#/eq/7', '#/pw/7'):
        g.goto(base + h); g.wait_for_timeout(500); wrong = True
        for i in range(12):
            if g.locator('#next').is_visible(): break
            ans = solve(g.get_attribute('#expr', 'data-q')); boxes = g.locator('form input')
            ans = ans[:boxes.count()]
            def put(vals):
                for j, a in enumerate(vals): boxes.nth(j).fill(f'{a.numerator}/{a.denominator}')
                g.click('form [type=submit]')
            if wrong: put([a + 1 for a in ans]); assert g.locator('#fb .why.no').count(); wrong = False
            put(ans)
            assert g.locator('#fb .why:not(.no)').count(), (h, g.get_attribute('#expr', 'data-q'), ans)
            g.wait_for_timeout(300); errs.extend(g.evaluate(LOW))
            if g.evaluate('document.documentElement.scrollWidth') > 390: errs.append('overflow ' + h)
            if i == 1: g.screenshot(path=f'/tmp/q{h[2:4]}.png')
            if not g.locator('#next').is_visible(): g.click('#nq')
        assert g.locator('#next').is_visible(), h
    g.goto(base + '#/eq'); g.wait_for_timeout(300); g.screenshot(path='/tmp/qhome.png', full_page=True)
    print('xp', g.inner_text('#pts'), 'errors', errs); b.close()
