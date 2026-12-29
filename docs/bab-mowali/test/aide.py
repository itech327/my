"""Aide à l’élève faible : arabe isolé (bidi), nombres avec espaces, Entrée, aide graduée.
Usage : python3 test/aide.py maths-1ac-ifrane.html"""
import sys, pathlib
from playwright.sync_api import sync_playwright
page = pathlib.Path(sys.argv[1]).resolve(); fails = []
def need(c, m):
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 360, 'height': 740}); errs = []
    g.on('pageerror', lambda e: errs.append(str(e)))
    g.goto(page.as_uri()); g.evaluate('localStorage.clear()'); g.reload(); g.wait_for_timeout(300)
    need(g.evaluate('__num("50 000")') == 50000 and g.evaluate('__num("2,6 g/cm³")') == 2.6 and g.evaluate('__num("−3")') == -3, 'lecture des nombres')
    C = g.evaluate('JSON.parse(JSON.stringify(window.BAB_CHAPTER,(k,v)=>k==="ill"?undefined:v))'); d = C['doors'][0]
    g.click('.door[data-i="0"]'); g.wait_for_timeout(500)
    # bidi : aucun texte arabe ne garde un chiffre hors <bdi>
    bad = g.evaluate("""(()=>{const w=document.createTreeWalker(document.getElementById('dBody'),NodeFilter.SHOW_TEXT);let n,b=[];while(n=w.nextNode()){if(/[\\u0600-\\u06ff]/.test(n.data)&&/[0-9]/.test(n.data)&&!n.parentNode.closest('svg,bdi'))b.push(n.data)}return b})()""")
    need(not bad, f'chiffres non isolés dans l’arabe : {bad[:2]}')
    g.click('text=Chercher les 3 parties')
    for n, f in enumerate(d['frags']):
        if f['t'] == 'vf':
            it = f['items'][0]; row = g.locator('.vf', has_text=it['s'][:40]).first; wrong = row.locator(f'button[data-v="{"0" if it["v"] else "1"}"]')
            wrong.click(); wrong.click(); need(row.locator('button.tip').count() == 1, 'VF : pas d’aide après deux erreurs')
            for it in f['items']: g.locator('.vf', has_text=it['s'][:40]).first.locator(f'button[data-v="{"1" if it["v"] else "0"}"]').click()
        elif f['t'] == 'num':
            for _ in range(3): g.fill('input.num', '999'); g.press('input.num', 'Enter')
            need('La réponse est' in g.inner_text('.hint.show'), 'NUM : la réponse n’apparaît pas après trois erreurs')
            g.fill('input.num', str(f['ans']).replace('.', ',')); g.press('input.num', 'Enter')
        elif f['t'] == 'qcm':
            w = g.locator(f'.opt[data-t="{f["o"][(f["a"] + 1) % len(f["o"])]}"]'); w.click(); need(w.is_disabled(), 'QCM : mauvaise option encore active')
            g.click(f'.opt[data-t="{f["o"][f["a"]]}"]')
        else:
            break
        need(g.locator('.gain.show').count() == 1, f'partie {n+1} non gagnée'); g.click('text=Partie suivante' if n < 2 else 'text=Assembler les parties')
    need(not errs, f'erreurs JS {errs}'); b.close()
print('OK : aide graduée, nombres, Entrée, arabe isolé' if not fails else 'ÉCHEC :\n' + '\n'.join(fails)); sys.exit(1 if fails else 0)
