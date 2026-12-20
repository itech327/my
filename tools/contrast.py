"""Contrast audit: every visible text element against its effective background, light and dark (WCAG: 4.5, or 3 for large text)."""
import subprocess, sys, time, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8791', '-d', str(ROOT / 'site')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
JS = r"""() => {
 const lum = c => { const k = c.startsWith('color(') ? 1 : 255; const v = c.match(/[\d.]+/g).slice(0, 3).map(x => { x = x / k; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
 const alpha = c => { if (c.startsWith('color(')) { const m = c.match(/\/\s*([\d.]+)/); return m ? +m[1] : 1; } const m = c.match(/[\d.]+/g); return m.length > 3 ? +m[3] : 1; };
 const bg = el => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== 'none' && e !== document.body) return null; if (alpha(s.backgroundColor) > .9) return s.backgroundColor; } return getComputedStyle(document.documentElement).getPropertyValue('--bg') ? 'rgb(' + (document.documentElement.dataset.theme === 'dark' ? '14,26,56' : '244,247,251') + ')' : 'rgb(255,255,255)'; };
 const out = [];
 document.querySelectorAll('body *').forEach(el => {
   if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) return;
   const r = el.getBoundingClientRect(), s = getComputedStyle(el); if (!r.width || s.visibility === 'hidden' || +s.opacity < .5 || el.closest('svg') || el.closest('.soon') || el.closest('[hidden]')) return;
   if (el.closest('.toast')) return;
   const b = bg(el); if (!b) return;
   const L1 = lum(s.color), L2 = lum(b), cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
   const large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
   if (cr < (large ? 3 : 4.5)) out.push(el.tagName + '.' + el.className + ' "' + el.textContent.trim().slice(0, 30) + '" ' + cr.toFixed(2));
 });
 return out.slice(0, 12);
}"""
bad = 0
with sync_playwright() as pw:
    br = pw.chromium.launch()
    for theme in ['light', 'dark']:
        p = br.new_page(viewport={'width': 390, 'height': 844}, color_scheme=theme)
        for h in ['', '#/l/molecules', '#/l/molecules/1', '#/l/lois/2', '#/l/air/3', '#/l/matieres/4', '#/l/pollution/5', '#/l/combustions/2']:
            p.goto('http://127.0.0.1:8791/index.html' + h); p.wait_for_timeout(500)
            if h.endswith('/1'): p.click('.opt >> nth=0'); p.wait_for_timeout(200)
            if h.endswith('/4'): p.click('.opt >> nth=0'); p.wait_for_timeout(200)
            r = p.evaluate(JS)
            if r: bad += len(r); print(theme, h or 'home', r)
    br.close()
srv.terminate()
print('RESULT:', 'OK' if not bad else f'{bad} low-contrast texts')
