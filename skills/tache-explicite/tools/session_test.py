"""Session test: a task page served by the site joins the class session of lab/lab.js.

usage: python3 tools/session_test.py SITE_ROOT taches/PAGE.html

SITE_ROOT is a checkout of the lessons-site branch (it has lab/lab.js and lab/notify-config.js).
The page is served over http, the relay and Turnstile are intercepted, nothing leaves the machine.
Checks: the session bar appears, a session starts with consent, first tries are logged in the session
under the task's own chapter, and the final check is sent once as a « series » with the right score.
"""
import http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright

root, page = sys.argv[1], sys.argv[2]
fails = []
def check(c, m):
    if not c: fails.append(m); print('FAIL', m)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=root, **k)
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), Quiet); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

sent = []
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 420, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    def relay(r):
        try: sent.append(json.loads(r.request.post_data or '{}'))
        except Exception: pass
        r.fulfill(status=200, body='{}', headers={'content-type': 'application/json', 'access-control-allow-origin': '*'})
    pg.route('https://relay.taalim.men/**', relay)
    pg.route('https://challenges.cloudflare.com/**', lambda r: r.abort())
    pg.goto(f'http://127.0.0.1:{port}/{page}?test'); pg.wait_for_timeout(1500)
    check(pg.evaluate('!!(window.Lab && Lab.Session)'), 'lab/lab.js not loaded by the task page')
    check(pg.query_selector('.lab-bar2') is not None, 'no session bar')
    # pages with a hook scene offer the session only when the student reaches « Je me prépare »
    if pg.query_selector('#lab-go') is None and pg.query_selector('#s-prep') is not None:
        all_steps = pg.get_by_role('button', name='Tout', exact=True)
        if all_steps.count() and all_steps.first.is_visible(): all_steps.first.click()
        pg.evaluate("document.querySelector('#s-prep').scrollIntoView()"); pg.wait_for_timeout(700)
    check(pg.query_selector('#lab-go') is not None, 'the start window did not open')
    code = pg.inner_text('#lab-code') if pg.query_selector('#lab-code') else ''
    check(pg.query_selector('#lab-name') is None, 'the start window still asks for a name')
    over = pg.evaluate("(() => { const c = document.querySelector('.lab-card'); if (!c) return 'no card'; const r = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > r.right + 1).map(e => e.tagName + '.' + e.className).slice(0, 3); })()")
    check(over == [], f'the start window overflows: {over}')
    pg.screenshot(path='/tmp/session-start.png')
    if pg.query_selector('#lab-cls'):
        opts = pg.evaluate("[...document.querySelectorAll('#lab-cls option')].map(o => o.value).filter(Boolean)")
        if opts: pg.select_option('#lab-cls', opts[0])
    if pg.query_selector('#lab-cons'): pg.check('#lab-cons')
    pg.click('#lab-go'); pg.wait_for_timeout(800)
    check(pg.evaluate('!!Lab.Session.cur()'), 'session not started')
    T = 'window.__tache'
    chk = pg.evaluate(f'{T}.TASK.check'); quiz = pg.evaluate(f'{T}.S.quiz')
    for i, q in enumerate(chk):
        if q['type'] == 'mcq':
            j = next(j for j, o in enumerate(q['options']) if o[1] == '')
            pg.click(f':nth-match(#s-verifie > .q, {sum(1 for x in chk[:i] if x["type"] == "mcq") + 1}) .opts button[data-i="{j}"]')
        else:
            g = quiz[i]; blk = f':nth-match(#s-verifie .ex, {sum(1 for x in chk[:i] if x["type"] != "mcq") + 1})'
            A = g['ans']; vals = A if isinstance(A, list) else [A]
            if g.get('irr'): pg.fill(f'{blk} input >> nth=0', g['ansText'].replace('−', '-'))
            else:
                for k, v in enumerate(vals): pg.fill(f'{blk} input >> nth={k}', str(v))
            pg.click(f'{blk} .go')
    pg.wait_for_timeout(2500)
    s = pg.evaluate('Lab.Session.cur()')
    mine = [a for a in s['answers'] if str(a.get('chap', '')).startswith('tache-')]
    check(len(mine) >= 5, f'first tries not logged in the session ({len(mine)})')
    check(all(a['title'].startswith('Tâche · ') for a in mine), 'logged answers have no task title')
    series = [x for x in sent if x.get('type') == 'series']
    check(len(series) == 1, f'expected one series sent, got {len(series)}')
    if series:
        x = series[0]
        check(x.get('good') == 5 and x.get('asked') == 5, f'series score {x.get("good")}/{x.get("asked")}')
        check(str(x.get('chap', '')).startswith('tache-') and x.get('title', '').startswith('Tâche · '), 'series without the task chapter and title')
        check(x.get('name') in (code, None, ''), f'series carries a name other than the random code: {x.get("name")}')
    check('envoyé' in pg.inner_text('#labline'), 'the summary does not say the result was sent')
    check(not errs, f'page errors: {errs[:2]}')
    pg.screenshot(path='/tmp/session-test.png')
    b.close()
srv.shutdown()
print('RESULT:', 'OK' if not fails else f'{len(fails)} failure(s)')
sys.exit(1 if fails else 0)
