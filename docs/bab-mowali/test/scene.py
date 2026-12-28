"""Vérifie les scènes vivantes et le pari (lecon-accroche) d'une carte : la scène bouge, l'état révélé est caché avant la fin
de la porte et visible après, le pari est noté sans verdict, rien ne bouge avec « réduire les animations ».
Usage : python3 test/scene.py svt-1ac-oued.html [--shots DIR]"""
import sys, pathlib
from playwright.sync_api import sync_playwright
page = pathlib.Path(sys.argv[1]).resolve(); shots = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None
fails = []
def need(c, m):
    if not c: fails.append(m)
def state(pg, done):
    pg.evaluate("""d=>{const C=window.BAB_CHAPTER;const s={frags:[[0,0,0],[0,0,0],[0,0,0]],done:[0,0,0],pass:[1,1,1,1],start:[0,0,0],log:[],shift:0,_seenHook:{}};
      if(d){s.frags[0]=[1,1,1];s.done[0]=1;s._seenHook[0]=1;s.bet={0:1}} localStorage.setItem(C.storageKey,JSON.stringify(s))}""", done)
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ['dark', 'light']:
        for reduce in [False, True]:
            ctx = b.new_context(viewport={'width': 390, 'height': 900}, color_scheme=scheme, reduced_motion='reduce' if reduce else 'no-preference')
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.route('**/fonts.*/**', lambda r: r.abort())
            pg.goto(page.as_uri()); state(pg, False); pg.reload(); pg.evaluate("document.getElementById('modal')&&document.getElementById('modal').classList.remove('show')")
            pg.click('.door[data-i="0"]'); pg.wait_for_timeout(500)
            tag = f'{scheme}{"-reduit" if reduce else ""}'
            anims = pg.evaluate("document.querySelector('#dBody .illu').getAnimations({subtree:true}).filter(a=>a.playState==='running').length")
            need((anims == 0) if reduce else (anims > 0), f'{tag} : animations {anims}')
            op = pg.evaluate("[...document.querySelectorAll('#dBody .card .illu .scn-rev')].map(g=>getComputedStyle(g).opacity)")
            need(op and all(o == '0' for o in op), f'{tag} : état révélé visible avant la fin {op}')
            need(pg.locator('.bet .opts button').count() >= 2, f'{tag} : pari absent')
            pg.locator('.bet .opts button').nth(1).click(); txt = pg.inner_text('.bet')
            need('Pari noté' in txt and 'juste' not in txt.lower() and 'faux' not in txt.lower(), f'{tag} : pari avec verdict')
            if shots and not reduce: pg.screenshot(path=f'{shots}/hook-{scheme}.png', full_page=True)
            w = pg.evaluate('document.documentElement.scrollWidth'); need(w <= 390, f'{tag} : débordement {w}px')
            pg.goto(page.as_uri()); state(pg, True); pg.reload(); pg.evaluate("document.getElementById('modal')&&document.getElementById('modal').classList.remove('show')")
            pg.click('.door[data-i="0"]'); pg.wait_for_timeout(1200)
            op = pg.evaluate("[...document.querySelectorAll('#dBody .reveal .illu.rev .scn-rev')].map(g=>getComputedStyle(g).opacity)")
            need(op and all(o == '1' for o in op), f'{tag} : état révélé absent après la fin {op}')
            pre = pg.evaluate("[...document.querySelectorAll('#dBody .reveal .illu.rev .scn-pre')].map(g=>getComputedStyle(g).opacity)")
            need(all(o == '0' for o in pre), f'{tag} : état « avant » encore visible dans la révélation {pre}')
            need('Ton pari' in pg.inner_text('.reveal'), f'{tag} : rappel du pari absent')
            if shots and not reduce: pg.screenshot(path=f'{shots}/reveal-{scheme}.png', full_page=True)
            need(not errs, f'{tag} : erreurs {errs}'); ctx.close()
    b.close()
print('OK : scènes vivantes et pari' if not fails else 'ÉCHEC :\n' + '\n'.join(fails)); sys.exit(1 if fails else 0)
