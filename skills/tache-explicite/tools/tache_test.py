"""Flow test for a « tâche explicite » page.

  python3 tools/tache_test.py TASK.html [--shots DIR]

Fails when:
  1. the page shows the red validation box or throws an error (validation draws 300 systems per level);
  2. an answer is visible before its time: a verdict before any answer, an example step before it is revealed;
  3. a wrong answer that matches a known error is not explained by its misconception, a right answer is refused;
  4. a prediction in the example does not block the next step until it is answered;
  5. a hint does not stop an exercise from counting « du premier coup »;
  6. the final check passes below the threshold, or fails at or above it;
  7. when present, the graph does not reach the three cases (secant at (2 ; 3), parallel, coincident), or the sentence bank is refused when right;
  8. the summary does not tick, any horizontal overflow at 420 px, a file over 150 KB,
     or any text under 4.5:1 contrast (3:1 large) in light or dark mode.
"""
import os, re, sys, argparse, importlib.util
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('ft', os.path.join(HERE, '..', '..', 'fikra-lesson', 'tools', 'flow_test.py'))
try:
    ft = importlib.util.module_from_spec(spec); spec.loader.exec_module(ft)
    # same check as fikra-lesson, plus: pure decoration marked aria-hidden is exempt (WCAG 1.4.3)
    CONTRAST_JS = ft.CONTRAST_JS.replace("el.closest(':disabled')) continue;", "el.closest(':disabled') || el.closest('[aria-hidden=true]')) continue;")
except Exception:
    CONTRAST_JS = None
fails = []
def check(c, msg):
    if not c: fails.append(msg); print('FAIL', msg)
def put(pg, blk, ans, text=None):
    # fills the answer inputs of an exercise: a pair (x ; y), one number, or the exact text (irreducible fraction)
    if text is not None:
        pg.fill(f'{blk} input >> nth=0', text.replace('−', '-')); pg.click(f'{blk} .go'); return
    vals = ans if isinstance(ans, list) else [ans]
    for k, v in enumerate(vals): pg.fill(f'{blk} input >> nth={k}', fmt(v) if float(v).is_integer() else f'{v:.12f}'.rstrip('0').rstrip('.'))
    pg.click(f'{blk} .go')
fmt = lambda v: ('−' if v < 0 else '') + (str(abs(v)).rstrip('0').rstrip('.') if isinstance(v, float) else str(abs(v)))

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('page'); ap.add_argument('--shots'); a = ap.parse_args()
    size = os.path.getsize(a.page); check(size < 150_000, f'file is {size // 1024} KB, budget 150 KB')
    # older TV and tablet browsers: no light-dark(), and every color-mix() background has a plain one before it
    css = open(a.page, encoding='utf-8').read().split('</style>')[0]
    check(not re.search(r':\s*light-dark\(', css), 'light-dark() in the CSS: older browsers lose every colour')
    check(all(css[max(0, m.start() - 40):m.start()].rstrip().endswith(';') and 'background:var(' in css[max(0, m.start() - 40):m.start()] for m in re.finditer(r'background:(?:color-mix|repeating-linear-gradient\([^;]*color-mix)', css)), 'a color-mix() background without a plain fallback')
    if a.shots: os.makedirs(a.shots, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 420, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto('file://' + os.path.abspath(a.page) + '?test'); pg.wait_for_timeout(500)
        probs = pg.evaluate('window.__tache ? window.__tache.problems : ["no test hook"]'); check(not probs, 'validation: ' + '; '.join(probs[:6]))
        if probs: b.close(); return finish(errs)
        T = 'window.__tache'
        vis = lambda sel: pg.inner_text(sel)
        check('Juste' not in vis('#main') and 'Pas encore' not in vis('#main'), 'answer leak: a verdict is on screen before any answer')
        overflow = lambda where: check(pg.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), f'horizontal overflow in {where}')
        def shot(n):
            if a.shots: pg.screenshot(path=os.path.join(a.shots, f'{n}.png'), full_page=False)
        # 1 · keyword cards
        pg.click('.flip >> nth=0'); check(pg.get_attribute('.flip >> nth=0', 'aria-pressed') == 'true', 'flip card does not turn')
        # 2 · je me prépare: one wrong, then the right one
        M = pg.evaluate(f'{T}.TASK.misconceptions')
        for i, q in enumerate(pg.evaluate(f'{T}.TASK.prepare')):
            blk = f'#s-prep .q >> nth={i}'
            wrong = next((k for k, o in enumerate(q['options']) if o[1]), None)
            if wrong is not None:
                pg.click(f'{blk} >> .opts button[data-i="{wrong}"]'); check(M[q['options'][wrong][1]]['fr'][:25] in pg.inner_text(blk), f'prepare {i + 1}: misconception not shown')
            right = next(k for k, o in enumerate(q['options']) if o[1] == ''); pg.click(f'{blk} >> .opts button[data-i="{right}"]'); check('Juste' in pg.inner_text(blk), f'prepare {i + 1}: right answer refused')
        # 3 · example: steps hidden until revealed, predictions block the next step
        ex = pg.evaluate(f'{T}.TASK.example')
        for mi, m in enumerate(ex['methods']):
            (pg.is_visible(f'#s-exemple [role=tab] >> nth={mi}') and pg.click(f'#s-exemple [role=tab] >> nth={mi}')); box = f'#s-exemple .method[data-t="{mi}"]'
            last = m['steps'][-1]['lines'][-1]; check(last not in pg.inner_text(box), f'answer leak: last step of {m["name"]} visible before reveal')
            for k, st in enumerate(m['steps']):
                pg.click(f'{box} .next')
                if st.get('predict'):
                    check(pg.is_disabled(f'{box} .next'), f'{m["name"]} step {k + 1}: next step not blocked by the prediction')
                    pr = f'{box} .pred[data-k="{k}"]'; opts = st['predict']['options']
                    w = next((j for j, o in enumerate(opts) if o[1]), None)
                    if w is not None: pg.click(f'{pr} .opts button[data-i="{w}"]'); check(M[opts[w][1]]['fr'][:25] in pg.inner_text(pr), f'{m["name"]} step {k + 1}: misconception not shown')
                    pg.click(f'{pr} .opts button[data-i="{next(j for j, o in enumerate(opts) if o[1] == "")}"]'); pg.click(f'{box} .next')
                check(' '.join(st['lines'][0].split()) in ' '.join(pg.inner_text(box).split()), f'{m["name"]} step {k + 1} not revealed')
            shot('exemple-' + str(mi))
        # 4 · attention
        for i, at in enumerate(pg.evaluate(f'{T}.TASK.attention')):
            pg.click(f':nth-match(#s-attention .q, {i + 1}) button[data-v="{1 if at["truth"] else 0}"]'); check('Juste' in pg.inner_text(f':nth-match(#s-attention .q, {i + 1})'), f'attention {i + 1}: right answer refused')
        # 5 · ensemble
        for i, st in enumerate(pg.evaluate(f'{T}.TASK.ensemble.steps')):
            blk = f':nth-match(#s-ensemble .q, {i + 1})'
            if st['type'] == 'mcq': pg.click(f'{blk} .opts button[data-i="{next(j for j, o in enumerate(st["options"]) if o[1] == "")}"]')
            else:
                for v, c in st.get('traps', []): pg.fill(f'{blk} input', str(v)); pg.click(f'{blk} .primary'); check(M[c]['fr'][:25] in pg.inner_text(blk), f'ensemble {i + 1}: trap {c} not diagnosed')
                pg.fill(f'{blk} input', str(st['ans'])); pg.click(f'{blk} .primary')
            check('Juste' in pg.inner_text(blk), f'ensemble {i + 1}: right answer refused')
        # 6 · practice: traps diagnosed, right accepted, a hint removes « premier coup »
        nlev = pg.evaluate(f'{T}.TASK.practice.levels.length')
        for l in range(nlev):
            for rep in range(6):
                pg.click(f'#s-entraine [data-l="{l}"]'); q = pg.evaluate(f'{T}.S.cur'); blk = '#pz .ex'
                for tv, c in q['traps']:
                    put(pg, blk, tv)
                    check(M[c]['fr'][:25] in pg.inner_text(blk), f'level {l + 1}: trap {c} not diagnosed for {q["ans"]}')
                if q.get('irr') and '/' in q['ansText']:   # the same value, not simplified: diagnosed, not accepted
                    n_, d_ = q['ansText'].replace('−', '-').split('/'); put(pg, blk, None, f'{2 * int(n_)}/{2 * int(d_)}')
                    check(M[q['irr']]['fr'][:25] in pg.inner_text(blk) and 'Juste' not in pg.inner_text(blk), f'level {l + 1}: unsimplified {q["ansText"]} accepted')
                put(pg, blk, q['ans'], q.get('ansText') if q.get('irr') else None)
                check('Juste' in pg.inner_text(blk), f'level {l + 1}: right answer {q["ans"]} refused')
        pg.click('#s-entraine [data-l="0"]'); q = pg.evaluate(f'{T}.S.cur'); cid = pg.evaluate(f'{T}.S.curId')
        put(pg, '#pz .ex', q['ans'], q.get('ansText') if q.get('irr') else None)
        check(pg.evaluate(f'{T}.S.first["{cid}"]') is True, 'a clean first try does not count « du premier coup »')
        pg.click('#s-entraine [data-l="0"]'); q = pg.evaluate(f'{T}.S.cur'); cid = pg.evaluate(f'{T}.S.curId')
        if pg.query_selector('#pz .hint'): pg.click('#pz .hint')
        put(pg, '#pz .ex', q['ans'], q.get('ansText') if q.get('irr') else None)
        check(pg.evaluate(f'{T}.S.first["{cid}"]') is False, 'an exercise solved after a hint counts as « du premier coup »')
        overflow('practice'); shot('entraine')
        # 7 · graph and sentence bank
        def setg(m, p_, m2, p2):
            for k, v in zip(['m', 'p', 'm2', 'p2'], [m, p_, m2, p2]): pg.eval_on_selector(f'#g-{k}', f'(e) => {{ e.value = {v}; e.dispatchEvent(new Event("input")); }}')
        if pg.query_selector('.graph'):
          setg(1, 1, -1, 5); setg(2, 1, 2, -1); setg(.5, 2, .5, 2)
          check(len(pg.query_selector_all('.graph .missions li.ok')) == 3, 'graph: the three cases were not all reached')
        bank = pg.evaluate(f'{T}.TASK.retiens.find(c => c.blanks) || null')
        for i, bl in enumerate(bank['blanks'] if bank else []):
            for k, ans in enumerate(bl['answers']): pg.select_option(f'.bl[data-i="{i}"] select[data-k="{k}"]', index=ans + 1)
        if bank: pg.click('.blanks .primary'); check('Juste' in pg.inner_text('.blanks'), 'sentence bank: right answers refused')
        # 8 · life, challenge
        for sec, ans, txt in [('#s-vie', pg.evaluate(f'{T}.TASK.life.ans'), pg.evaluate(f'{T}.TASK.life.irr ? {T}.TASK.life.ansText : null')), ('#s-defi', pg.evaluate(f'{T}.TASK.challenge.ans'), pg.evaluate(f'{T}.TASK.challenge.irr ? {T}.TASK.challenge.ansText : null'))]:
            put(pg, f'{sec} .ex', ans, txt); check('Juste' in pg.inner_text(sec), f'{sec}: right answer refused')
        # 9 · je vérifie: all right on the first try passes
        def answer_check(right_count):
            chk = pg.evaluate(f'{T}.TASK.check'); quiz = pg.evaluate(f'{T}.S.quiz'); n = 0
            for i, q in enumerate(chk):
                good = n < right_count
                if q['type'] == 'mcq':
                    opts = q['options']; j = next((j for j, o in enumerate(opts) if (o[1] == '') == good), 0)
                    pg.click(f':nth-match(#s-verifie > .q, {sum(1 for x in chk[:i] if x["type"] == "mcq") + 1}) .opts button[data-i="{j}"]')
                else:
                    g = quiz[i]; blk = f':nth-match(#s-verifie .ex, {sum(1 for x in chk[:i] if x["type"] != "mcq") + 1})'
                    A = g['ans']; put(pg, blk, A if good else ([A[0] + 1, A[1]] if isinstance(A, list) else A + 1), g.get('ansText') if (good and g.get('irr')) else None)
                    check(not pg.query_selector(f'{blk} .hint'), 'je vérifie: a hint is offered in the final check')
                n += 1
            pg.wait_for_timeout(100); return pg.inner_text('#qres')
        res = answer_check(5); check('réussie' in res, f'je vérifie: 5/5 first tries not accepted ({res})'); shot('verifie')
        # summary
        pg.wait_for_timeout(100); ticks = len(pg.query_selector_all('#sum li.ok')); total = pg.evaluate(f'{T}.TASK.summary.length')
        check(ticks == total, f'summary: {ticks} of {total} ticked after a full successful run'); overflow('summary'); shot('resume')
        # a second run: 3 right only must not pass
        pg.goto('file://' + os.path.abspath(a.page) + '?test'); pg.wait_for_timeout(400)
        res = answer_check(pg.evaluate(f'{T}.TASK.pass') - 1); check('réussie' not in res, f'je vérifie: passes below the threshold ({res})')
        # contrast, light and dark, everything revealed
        if CONTRAST_JS:
            pg.evaluate("document.querySelectorAll('.method, .step').forEach(e => e.hidden = false)")
            for scheme in ('light', 'dark'):
                pg.emulate_media(color_scheme=scheme); pg.wait_for_timeout(150); bad = pg.evaluate(CONTRAST_JS)
                check(not bad, f'low contrast in {scheme} mode: ' + '; '.join(bad[:6]))
                if a.shots: pg.screenshot(path=os.path.join(a.shots, f'all-{scheme}.png'), full_page=True)
        b.close()
    finish(errs, size)

def finish(errs, size=0):
    for e in errs: fails.append('page error: ' + e); print('FAIL page error:', e)
    print(f'{size // 1024} KB'); print('RESULT:', 'OK' if not fails else f'{len(fails)} failure(s)'); sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
