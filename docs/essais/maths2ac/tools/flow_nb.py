# Les quatre leçons sur les rationnels à 390x844. python3 tools/flow_nb.py light|dark
import sys, pathlib, functools, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEME = sys.argv[1] if len(sys.argv) > 1 else 'light'
OUT = pathlib.Path('/tmp/flow_nb_' + SCHEME); OUT.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8769), functools.partial(Q, directory=str(ROOT / 'site')))
threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:8769/'
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme=SCHEME); errs = []
    g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    def check(n):
        t = g.inner_text('body')
        if any(x in t for x in ('[[', 'undefined', 'NaN', '{', '&lt;', '&amp;', '&gt;')): errs.append('text ' + n)
        if g.evaluate('document.documentElement.scrollWidth') > 390: errs.append('overflow ' + n)
    def shot(n): g.wait_for_timeout(350); check(n); g.screenshot(path=str(OUT / f'{n}.png'))
    def go(h): g.goto(base + h); g.wait_for_timeout(200)
    nxt = lambda: g.locator('#next').is_visible()
    def setv(i, v): g.fill('#' + i, str(v))
    go('#/'); shot('home'); assert g.locator('.path.all li').count() == 18
    good = {'rat': 2, 'add': 1, 'mult': 1, 'qop': 1}
    for L, gi in good.items():
        go('#/' + L); shot(L + '-0'); assert g.locator('.path li a, .road li a').count() == (9 if L in ('rat', 'add', 'mult') else 5)
        go(f'#/{L}/1'); g.click(f'[data-o="{(gi + 1) % 3}"]'); shot(L + '-1a'); assert not nxt(); g.click(f'[data-o="{gi}"]'); shot(L + '-1b'); assert nxt()
        go(f'#/{L}/2'); shot(L + '-2a')
        for w in g.eval_on_selector_all('input[type=range]', 'a => a.map(x => x.getBoundingClientRect().width)'): assert w >= 100, f'{L} curseur {w}px'
        if L == 'rat':
            for a in (-8, 8):
                for k in (0, 3, 4, 7): setv('a', a); setv('b', k); check(f'rat ext {a} {k}')
            setv('a', -3); setv('b', 5); setv('a', -4); setv('b', 2); setv('a', 0); shot(L + '-2b')
        elif L in ('add', 'mult'):
            for v in ((0, 2, 0, 2), (6, 6, 6, 6), (2, 2, 2, 2), (5, 5, 6, 6)):
                for i, x in zip('bdac', (v[1], v[3], v[0], v[2])): setv(i, x)
                check(f'{L} ext {v}')
            seq = [(1, 2, 1, 3), (1, 2, 2, 4), (2, 3, 1, 2), (1, 2, 4, 6)] if L == 'add' else [(2, 3, 3, 4), (1, 2, 1, 2), (0, 2, 1, 2)]
            for a, bb, c, d in seq:
                setv('b', bb); setv('d', d); setv('a', a); setv('c', c)
            shot(L + '-2b')
        else:
            g.click('[data-i="0"]'); shot(L + '-2w'); assert 'Pas encore' in g.inner_text('#fb')
            for seq in (['1', '0'], ['0', '0'], ['1', '0', '0']):
                for i in seq: g.click(f'[data-i="{i}"]')
                shot(L + '-2b'); g.click('#nc')
        assert nxt(), L + ' lab'
        go(f'#/{L}/3')
        for k, j in enumerate({'rat': (1, 2, 2), 'add': (1, 2, 1), 'mult': (1, 2, 1), 'qop': (1, 1, 2)}[L]): [g.click('[data-d="%d"]' % (n < j)) for n in range(1, j + 1)]; shot(f'{L}-3{k}'); g.click('#nc')
        assert nxt() and '3 / 3' in g.inner_text('#body')
        go(f'#/{L}/4')
        truth = {'rat': '10110', 'add': '01110', 'mult': '11001', 'qop': '11001'}[L]
        for k, v in enumerate(truth): g.click(f'[data-v="{v}"]'); shot(f'{L}-4{k}'); g.click('#nc')
        assert nxt() and '5 / 5' in g.inner_text('#body'), L + ' vf'
        go(f'#/{L}/5'); g.fill('form input', '999'); g.click('form [type=submit]'); shot(L + '-5a')
        for i in range(9):
            g.fill('form input', g.get_attribute('#expr', 'data-sol')); g.click('form [type=submit]'); shot(L + '-5b'); g.click('#nq')
        assert nxt(); go('#/' + L); shot(L + '-end')
    go('#/mult/2'); setv('b', 4); setv('d', 3); setv('a', 3); setv('c', 2); shot('mult-overlay')
    go('#/rat/5'); g.fill('form input', g.get_attribute('#expr', 'data-sol')); g.click('form [type=submit]'); g.click('#nq')
    a, d = map(int, g.get_attribute('#expr', 'data-sol').split('/')); g.fill('form input', f'{a*2}/{d*2}'); g.click('form [type=submit]'); assert 'irréductible' in g.inner_text('#fb'); shot('irr')
    print('xp', g.inner_text('#pts'))
    go('#/'); shot('home-end'); go('#/3'); assert g.locator('#body .lines').count() == 1; go('#/eq'); assert 'Équations' in g.inner_text('h1')
    print('errors', errs); b.close()
