"""Check the opening of a lesson at phone width: the scene exists, moves, keeps its secret until the bet, then reveals.
usage: python3 check_accroche.py PAGE_OR_URL [--scene CSS] [--option CSS] [--caption CSS] [--shots DIR]"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser(); ap.add_argument('page'); ap.add_argument('--scene', default='.scn'); ap.add_argument('--option', default='.opt')
ap.add_argument('--caption', default='figcaption'); ap.add_argument('--shots'); a = ap.parse_args()
url = a.page if '://' in a.page else pathlib.Path(a.page).resolve().as_uri()
shots = pathlib.Path(a.shots) if a.shots else None
if shots: shots.mkdir(parents=True, exist_ok=True)
STATE = """([sc, cap]) => { const s = document.querySelector(sc); if (!s) return null; const r = s.getBoundingClientRect();
  return {w: r.width, h: r.height, top: r.top, an: s.getAnimations({subtree: true}).filter(x => x.playState === 'running').length,
    rev: s.classList.contains('rev'), shown: [...s.querySelectorAll('.scn-rev')].filter(e => +getComputedStyle(e).opacity > 0.05).length,
    hidden: s.querySelectorAll('.scn-rev').length, cap: (document.querySelector(cap)?.textContent || '').trim(),
    over: document.documentElement.scrollWidth - document.documentElement.clientWidth}; }"""
fails = []
with sync_playwright() as pw:
    br = pw.chromium.launch()
    for theme, motion in [('light', 'no-preference'), ('dark', 'no-preference'), ('light', 'reduce')]:
        tag = f'{theme}/{motion}'
        p = br.new_page(viewport={'width': 390, 'height': 844}, color_scheme=theme, reduced_motion=motion)
        errs = []; p.on('pageerror', lambda e: errs.append(str(e)[:200]))
        p.goto(url); p.wait_for_timeout(800)
        s = p.evaluate(STATE, [a.scene, a.caption])
        if not s or s['w'] < 200 or s['h'] < 60: fails.append(f'{tag}: scene missing or too small'); p.close(); continue
        if s['top'] > 500: fails.append(f'{tag}: scene starts below the first screen ({s["top"]:.0f}px)')
        if motion == 'reduce' and s['an']: fails.append(f'{tag}: animates despite reduced motion')
        if motion != 'reduce' and not s['an']: fails.append(f'{tag}: nothing moves')
        if s['rev'] or s['shown'] or s['cap']: fails.append(f'{tag}: the answer is visible before the bet')
        if not s['hidden'] and motion != 'reduce': print(f'{tag}: note, no .scn-rev part; check the reveal by eye')
        if s['over'] > 0: fails.append(f'{tag}: horizontal overflow {s["over"]}px')
        if shots and motion != 'reduce': p.screenshot(path=str(shots / f'avant-{theme}.png'), full_page=True)
        p.click(f'{a.option} >> nth=0'); p.wait_for_timeout(900)
        t = p.evaluate(STATE, [a.scene, a.caption])
        if not t['rev'] or (t['hidden'] and not t['shown']) or not t['cap']: fails.append(f'{tag}: no reveal after the bet')
        if t['over'] > 0: fails.append(f'{tag}: horizontal overflow after the bet {t["over"]}px')
        if shots and motion != 'reduce': p.screenshot(path=str(shots / f'apres-{theme}.png'), full_page=True)
        fails += [f'{tag}: {e}' for e in errs]; p.close()
    br.close()
print('\n'.join(fails) or 'RESULT OK'); sys.exit(1 if fails else 0)
