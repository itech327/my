# Powers lesson at 390x844. python3 tools/flow_pw.py [light|dark] [bundle.html]
import pathlib
src = (pathlib.Path(__file__).parent / 'flow_eq.py').read_text()
head = src.split("    go('#/eq'); shot('0')")[0].replace('/tmp/flow_eq', '/tmp/flow_pw').replace('8766', '8767')
body = '''    go('#/pw'); shot('0')
    go('#/pw/1'); shot('1a'); assert g.locator('#lab').is_hidden(); g.click('[data-o="0"]'); g.fill('#p', '20'); shot('1b'); assert not nxt(); g.fill('#p', '42'); assert '439' in g.inner_text('#v') and 'Lune' in g.inner_text('#fb') and nxt(); shot('1c')
    def quiz(goods, tag):
        for i, k in enumerate(goods):
            g.click(f'#ask [data-o="{k}"]'); shot(f'{tag}{i}'); g.click('#nc')
    go('#/pw/2'); shot('2a'); quiz((1, 0, 2), 'q2'); assert nxt()
    go('#/pw/3')
    for i in range(6): g.click('#down')
    shot('3a'); quiz((2, 0, 1), 'q3'); assert nxt()
    go('#/pw/4'); shot('4a')
    for bad in (1, 1, 2): [g.click('[data-d="%d"]' % (n < bad)) for n in range(1, bad + 1)]; g.click('#nc')
    assert nxt()
    go('#/pw/5'); g.fill('#z', '0'); g.fill('#z', '6'); shot('5a'); quiz((1, 0), 'q5'); assert nxt()
    go('#/pw/6'); shot('6a'); g.click('form [type=submit]')
    sol = lambda: int(g.get_attribute('#expr', 'data-sol'))
    g.fill('form input', str(sol() + 1)); g.click('form [type=submit]'); shot('6b'); g.fill('form input', str(sol())); g.click('form [type=submit]'); g.click('#nq')
    for i in range(8):
        g.fill('form input', str(sol())); g.click('form [type=submit]'); g.click('#nq')
    print('train done', nxt()); go('#/pw'); shot('end'); print('xp', g.inner_text('#pts'))
    print('errors', errs); b.close()
'''
exec(compile(head + body, __file__, 'exec'))
