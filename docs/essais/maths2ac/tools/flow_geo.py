# Les quatre leçons sur les rationnels à 390x844. python3 tools/flow_nb.py light|dark
import sys, pathlib, functools, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
SCHEME = sys.argv[1] if len(sys.argv) > 1 else 'light'
OUT = pathlib.Path('/tmp/flow_geo_' + SCHEME); OUT.mkdir(exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8770), functools.partial(Q, directory=str(ROOT / 'site')))
threading.Thread(target=srv.serve_forever, daemon=True).start(); base = 'http://127.0.0.1:8770/'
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
    go('#/'); shot('home'); assert g.locator('.path.all li a').count() == 18
    good = {'sym': 2, 'mid': 1, 'drt': 1, 'cer': 2, 'cos': 1, 'tra': 1, 'prop': 1, 'ord': 1, 'stat': 1, 'cone': 1}
    for L, gi in good.items():
        go('#/' + L); shot(L + '-0'); assert g.locator('.path li a, .road li a').count() == (9 if L in ('mid', 'sym', 'drt', 'cer', 'cos', 'tra', 'ord', 'prop', 'stat', 'cone') else 5)
        go(f'#/{L}/1'); g.click(f'[data-o="{(gi + 1) % 3}"]'); assert not nxt(); g.click(f'[data-o="{gi}"]'); shot(L + '-1'); assert nxt()
        go(f'#/{L}/2'); shot(L + '-2a')
        if L == 'sym': assert g.input_value('#x') == '1' and g.input_value('#y') == '-2'
        if L == 'sym':
            def place(x, y): setv('x', x); setv('y', y); g.click('#ck')
            for x, y, w in ((-3, 2, 'resté'), (-3, -2, 'perpendiculaire'), (5, 2, 'distance')):
                place(x, y); assert w in g.inner_text('#fb'), w
            shot('sym-2w'); place(3, 2); shot('sym-2v'); assert not nxt(); g.click('#nc')
            place(2, -3); shot('sym-2h'); g.click('#nc')
            place(1, 3); assert 'distance' in g.inner_text('#fb') or 'perpendiculaire' in g.inner_text('#fb'); place(3, -1); shot('sym-2o')
        elif L == 'drt':
            fam = lambda k: g.click(f'[data-f="{k}"]')
            for k in ('med', 'bis', 'mdn', 'hau'):
                fam(k)
                for x in (0, 8):
                    for y in (3, 6): setv('x', x); setv('y', y); check(f'drt {k} {x} {y}')
            fam('med'); setv('x', 4); setv('y', 3); shot('drt-2o'); setv('y', 4); shot('drt-2r')
            for k in ('bis', 'mdn', 'hau'): fam(k); shot('drt-2' + k)
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'cer':
            for t in (10, 90, 170):
                for r in (2, 8): setv('t', t); setv('r', r); check(f'cer {t} {r}')
            shot('cer-2a')
            for t in (40, 41, 42): setv('t', t); setv('r', 5)
            assert g.locator('.missions li.ok').count() == 2, 'trois positions trop proches'
            for t in (90, 140): setv('t', t)
            assert g.locator('.missions li.ok').count() == 3
            shot('cer-2c')
        elif L == 'cos':
            for t in (10, 80):
                for l in (4, 12): setv('g', t); setv('l', l); check(f'cos {t} {l}')
            shot('cos-2a')
            for l in (6, 8, 12): setv('g', 45); setv('l', l)
            setv('g', 60); shot('cos-2b'); setv('g', 20)
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'tra':
            for x, y in ((-1, -1), (8, 5), (6, 3), (3, 4), (0, 0)):
                setv('x', x); setv('y', y); check(f'tra {x} {y}')
            shot('tra-2a')
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'prop':
            for t, d in ((0.5, 20), (4, 320), (1, 80), (2, 160), (3, 240), (4, 100)):
                setv('t', t); setv('d', d); check(f'prop {t} {d}')
            shot('prop-2a')
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'ord':
            for kk, c in ((-3, 0), (0, 0), (1, -9)):
                setv('k', kk); setv('c', c); check(f'ord {kk} {c}')
            shot('ord-2a')
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'stat':
            for row in ((0, 0, 4, 0, 4), (1, 0, 4, 0, 4), (0, 4, 0, 3, 1), (0, 5, 5, 0, 0)):
                for n, x in zip((6, 8, 10, 12, 14), row): setv(f'n{n}', x)
                check(f'stat {row}')
            shot('stat-2a')
            assert g.locator('.missions li.ok').count() == 3
        elif L == 'cone':
            for c, h in ((4, 9), (6, 4), (2, 6), (4, 6), (8, 12)):
                setv('c', c); setv('h', h); check(f'cone {c} {h}')
            shot('cone-2a')
            assert g.locator('.missions li.ok').count() == 3
        else:
            for m in (1, 9):
                for x in (1, 7):
                    for y in (3, 6): setv('m', m); setv('n', 10 - m); setv('x', x); setv('y', y); check(f'mid ext {m} {x} {y}')
            setv('m', 5); setv('n', 5); setv('x', 1); setv('y', 3); setv('x', 6); assert '4 cm' in g.inner_text('#e'); shot('mid-2b')
            setv('n', 8); shot('mid-2c'); setv('m', 8); shot('mid-2d')
        assert nxt(), L + ' lab'
        go(f'#/{L}/3')
        for k, j in enumerate({'sym': (2, 2, 2), 'mid': (2, 2, 2), 'drt': (2, 2, 2), 'cer': (2, 2, 2), 'cos': (2, 2, 2), 'tra': (2, 2, 2), 'prop': (2, 1, 2), 'ord': (2, 2, 2), 'stat': (1, 2, 2), 'cone': (1, 1, 2)}[L]): [g.click('[data-d="%d"]' % (n < j)) for n in range(1, j + 1)]; shot(f'{L}-3{k}'); g.click('#nc')
        assert nxt() and '3 / 3' in g.inner_text('#body')
        go(f'#/{L}/4')
        for k, v in enumerate({'sym': '11010', 'mid': '10011', 'drt': '10110', 'cer': '10101', 'cos': '10011', 'tra': '10101', 'prop': '10110', 'ord': '11010', 'stat': '10110', 'cone': '11001'}[L]): g.click(f'[data-v="{v}"]'); shot(f'{L}-4{k}'); g.click('#nc')
        assert nxt() and '5 / 5' in g.inner_text('#body'), L + ' vf'
        go(f'#/{L}/5'); g.fill('form input', '999'); g.click('form [type=submit]'); shot(L + '-5a')
        g.click('form [type=submit]'); assert '/' not in g.inner_text('#fb p:last-of-type') if g.locator('#fb p').count() else True
        for _ in range(12):
            if ',' in g.inner_text('#fb') or int(g.get_attribute('#expr', 'data-sol').split('/')[1]) > 1: break
            g.click('#nq'); g.fill('form input', '999'); g.click('form [type=submit]'); g.click('form [type=submit]')
        t = g.locator('#fb .math').last.inner_text(); assert '/' not in t and '\n' not in t, t; shot(L + '-5r'); g.click('#nq')
        for i in range(9):
            sol = g.get_attribute('#expr', 'data-sol'); a, d = map(int, sol.split('/'))
            g.fill('form input', str(a / d).replace('.0', '') if d > 1 else str(a)); g.click('form [type=submit]'); shot(L + '-5b'); g.click('#nq')
        assert nxt(); go('#/' + L); shot(L + '-end')
    print('xp', g.inner_text('#pts')); print('errors', errs); b.close()
