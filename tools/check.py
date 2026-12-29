"""Walk the site in Chromium at phone width: home, then every published lesson through its five sessions.
Fails on page errors, horizontal overflow, a lab whose required missions cannot be met, or a quiz item without exactly one right answer.
usage: python3 tools/check.py [--shots DIR] [--lesson ID]"""
import json, subprocess, sys, time, pathlib, argparse
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--shots'); ap.add_argument('--lesson'); a = ap.parse_args()
SOL = json.loads((ROOT / 'tools/solutions.json').read_text())
shots = pathlib.Path(a.shots) if a.shots else None
if shots: shots.mkdir(parents=True, exist_ok=True)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8790', '-d', str(ROOT / 'site')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
B = 'http://127.0.0.1:8790/'
fails = []
def fail(m): fails.append(m); print('FAIL', m)

def overflow(p): return p.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')

with sync_playwright() as pw:
    br = pw.chromium.launch()
    for theme in ['light', 'dark']:
        ctx = br.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, color_scheme=theme)
        p = ctx.new_page(); errs = []
        p.on('pageerror', lambda e: errs.append(str(e)[:200]))
        p.on('console', lambda m: m.type == 'error' and errs.append('console ' + m.text[:200]))
        p.goto(B + 'index.html'); p.wait_for_timeout(600)
        if overflow(p) > 0: fail(f'{theme} home overflow {overflow(p)}')
        if shots: p.screenshot(path=str(shots / f'home-{theme}.jpg'), quality=70, type='jpeg', full_page=True)
        lessons = p.evaluate('PC2AC.lessons.filter(l => !l.soon).map(l => ({id: l.id, quiz: l.quiz.map(q => ({n: q.options.length, ok: q.ok, why: !!(q.why && q.why.fr)})), labs: l.labs.length}))')
        for L in lessons:
            if a.lesson and L['id'] != a.lesson: continue
            lid = L['id']
            for i, q in enumerate(L['quiz']):
                if not (0 <= q['ok'] < q['n']): fail(f'{lid} quiz {i} right answer index {q["ok"]}')
                if not q['why']: fail(f'{lid} quiz {i} has no explanation')
            def sess(k):
                p.goto(B + f'index.html#/l/{lid}/{k}'); p.wait_for_timeout(400)
                if overflow(p) > 0: fail(f'{theme} {lid} s{k} overflow {overflow(p)}')
            def shot(name):
                if shots: p.screenshot(path=str(shots / f'{lid}-{name}-{theme}.jpg'), quality=70, type='jpeg', full_page=True)
            def next_ok(k): return p.evaluate("!document.querySelector('#nav a').hasAttribute('aria-disabled')")
            sess(1); shot('s1a')
            if not p.evaluate("(async () => { const a = document.querySelector('#vaud'); return !!a && (await fetch(a.src)).ok; })()"): fail(f'{lid} spoken challenge missing')
            sc = p.evaluate("(() => { const s = document.querySelector('#scene .scn'); if (!s) return null; const r = s.getBoundingClientRect(); return {w: r.width, h: r.height, rev: s.classList.contains('rev'), an: s.getAnimations({subtree: true}).length}; })()")
            if not sc or sc['w'] < 200 or sc['h'] < 60: fail(f'{lid} hook scene missing or empty: {sc}')
            elif sc['rev']: fail(f'{lid} hook scene shows the answer before the click')
            elif sc['an'] == 0: fail(f'{lid} hook scene has no motion')
            p.click('.opt >> nth=0'); p.wait_for_timeout(200); shot('s1b')
            if not p.evaluate("!!document.querySelector('#scene .scn.rev') && !!document.querySelector('#scap .ar')"): fail(f'{lid} hook scene does not reveal')
            if not next_ok(1): fail(f'{lid} hook does not open the next session')
            sess(2); shot('s2a')
            for li, steps in enumerate(SOL.get(lid, [])):
                if L['labs'] > 1: p.click(f'[data-t="{li}"]')
                for st in steps:
                    if 'click' in st: p.click(f'[data-lab="{li}"] ' + st['click'])
                    else:
                        p.evaluate("""([li, st]) => { const root = document.querySelector(`[data-lab="${li}"]`);
                          for (const [k, v] of Object.entries(st)) { const el = root.querySelector('#w-' + k) || root.querySelector('#' + k); if (!el) throw new Error('no input ' + k); el.value = v; el.dispatchEvent(new Event('input', {bubbles: true})); } }""", [li, st])
                    p.wait_for_timeout(60)
            if not p.evaluate("[...document.querySelectorAll('.nowm')].some(e => e.textContent.includes('Bravo'))"): fail(f'{lid} lab guidance did not reach the end')
            shot('s2b')
            if not next_ok(2): fail(f'{lid} lab required missions not met by the solution steps')
            sess(3)
            for b in p.query_selector_all('.fc'): b.click(); p.wait_for_timeout(60)
            shot('s3')
            if not next_ok(3): fail(f'{lid} lexicon not completed')
            sess(4)
            for i, q in enumerate(L['quiz']):
                p.click(f'.opt[data-j="{q["ok"]}"]'); p.wait_for_timeout(80)
                if i == 0: shot('s4')
                p.click('#qn'); p.wait_for_timeout(80)
            if not p.query_selector('.score') or p.inner_text('.score') != f'{len(L["quiz"])}/{len(L["quiz"])}': fail(f'{lid} quiz score wrong')
            sess(5); shot('s5'); p.click('#got'); p.wait_for_timeout(300)
            done = p.evaluate(f"JSON.parse(localStorage.getItem('pc2ac.v1')).done['{lid}']")
            if not done or len([d for d in done if d]) != 5: fail(f'{lid} not all five sessions recorded: {done}')

        # atoms are conserved at every stop of the reaction lab (count what is drawn, not the formulas)
        if not a.lesson or a.lesson == 'reaction':
            p.goto(B + 'index.html#/l/reaction/2'); p.wait_for_timeout(400)
            bad = p.evaluate("""() => { const out = []; const inp = document.querySelector('#av');
              for (const b of document.querySelectorAll('.lab .seg [data-v]')) { b.click();
                const step = +inp.step, ref = {};
                for (let v = 0; v <= 100 + 1e-9; v += step) { inp.value = v; inp.dispatchEvent(new Event('input'));
                  const c = {}; document.querySelectorAll('#rx [data-on="1"] [data-e]').forEach(a => c[a.dataset.e] = (c[a.dataset.e] || 0) + 1);
                  const key = o => JSON.stringify(Object.keys(o).sort().map(k => [k, o[k]]));
                  if (v === 0) Object.assign(ref, c); else if (key(c) !== key(ref)) out.push(b.dataset.v + ' ' + v + ' ' + JSON.stringify(c) + ' vs ' + JSON.stringify(ref)); } }
              return out; }""")
            if bad: fail(f'{theme} reaction: atoms not conserved {bad[:3]}')
        # Arabic toggle hides every Arabic line, the theme button switches, a wide screen keeps the layout
        p.goto(B + 'index.html#/l/combustions/2'); p.wait_for_timeout(400); p.click('#arbtn'); p.wait_for_timeout(200)
        vis = p.evaluate("""() => [...document.querySelectorAll('body *')].filter(e => /[\u0600-\u06FF]/.test([...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('')) && e.getClientRects().length && !e.closest('.top') && !e.closest('.fc')).map(e => e.tagName + ' ' + e.textContent.trim().slice(0, 20)).slice(0, 5)""")
        if vis: fail(f'{theme} Arabic still visible with the toggle off: {vis}')
        p.click('#arbtn'); before = p.evaluate('document.documentElement.dataset.theme'); p.click('#theme')
        if p.evaluate('document.documentElement.dataset.theme') == before: fail(f'{theme} theme button does nothing')
        p.click('#theme'); p.set_viewport_size({'width': 1280, 'height': 800}); p.goto(B + 'index.html'); p.wait_for_timeout(300)
        if overflow(p) > 0: fail(f'{theme} desktop overflow')
        if shots: p.screenshot(path=str(shots / f'desktop-{theme}.jpg'), quality=70, type='jpeg')
        p.set_viewport_size({'width': 390, 'height': 844})
        p.goto(B + 'index.html'); p.wait_for_timeout(400)
        if shots: p.screenshot(path=str(shots / f'home-after-{theme}.jpg'), quality=70, type='jpeg')
        if errs: fail(f'{theme} page errors: {errs[:3]}')
        ctx.close()
    br.close()
srv.terminate()
print('RESULT:', 'OK' if not fails else f'{len(fails)} failure(s)')
sys.exit(1 if fails else 0)
