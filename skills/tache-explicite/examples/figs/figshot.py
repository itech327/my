import sys,asyncio
from playwright.async_api import async_playwright
JS = r'''() => { const T = TASK, out = [], f = (x, ...a) => { try { return typeof x === 'function' ? x(...a) : x } catch (e) { return '<b>ERR ' + e.message + '</b>' } };
 const add = (n, s) => { if (s) out.push([n, s]) };
 T.keywords.forEach((k, i) => add('kw' + i, f(k.fig))); add('target', f(T.target.fig));
 T.retiens.forEach((r, i) => { add('ret' + i, f(r.fig)); if (r.explore) { const v = {}; r.explore.inputs.forEach(z => v[z.id] = z.value ?? z.min); add('explore' + i, f(w => r.explore.draw(w), v) + '<small>' + (r.explore.say ? r.explore.say(v) : '') + '</small>'); } });
 const ns = T.example.methods[0].steps.length; for (let k = 0; k <= ns; k++) add('ex' + k, f(T.example.fig, k));
 (T.attention || []).forEach((a, i) => add('att' + i, f(a.fig))); add('ens', f(T.ensemble.fig));
 T.practice.levels.forEach((l, i) => { for (let j = 0; j < 2; j++) { const q = l.make.call(l, R); add('lv' + i + ' ' + (q.text || q.expr || '').slice(0, 40), f(q.fig)); } });
 (T.prepare || []).forEach((q, i) => add('prep' + i, f(q.fig))); add('life', f(T.life.fig)); (T.check || []).forEach((q, i) => add('chk' + i, f(q.fig))); add('defi', f(T.challenge.fig));
 const d = document.createElement('div'); d.id = 'gal'; d.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px;background:var(--bg);width:1200px';
 d.innerHTML = out.map(([n, s]) => `<div style="border:1px solid #ccc;padding:2px;font:11px sans-serif;color:var(--ink)">${n}${s}</div>`).join('');
 document.body.innerHTML = ''; document.body.appendChild(d); return out.length; }'''
async def main(page, out, scheme='light'):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1220, 'height': 900}, color_scheme=scheme)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + page); await pg.wait_for_timeout(400)
        n = await pg.evaluate(JS); await pg.wait_for_timeout(300)
        await pg.locator('#gal').screenshot(path=out); print(page.split('/')[-1], n, 'figs', errs[:3]); await b.close()
asyncio.run(main(*sys.argv[1:]))
