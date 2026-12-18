/* taalim.men Pro · accès réservé au pilote.
   Toute page exige un laissez-passer signé, obtenu avec le code d'accès PRO_CODE
   (secret Cloudflare Pages, jamais dans le dépôt). Sans PRO_CODE valide, le site reste fermé.
   Changer PRO_CODE invalide tous les laissez-passer en cours. */

const COOKIE = 'pro_pass';
const DAYS = 30;
const enc = new TextEncoder();
const HTML_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin'
};

const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function sign(key, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode('taalim-pro|' + key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}

async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map(v => crypto.subtle.digest('SHA-256', enc.encode(String(v)))));
  return crypto.subtle.timingSafeEqual(x, y);
}

async function validPass(request, code) {
  const m = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)pro_pass=(\d{13})\.([\w-]{40,50})/);
  if (!m || Number(m[1]) < Date.now()) return false;
  return same(m[2], await sign(code, 'v1|' + m[1]));
}

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (url.pathname === '/robots.txt' || url.pathname === '/confidentialite' || url.pathname === '/confidentialite.html' || url.pathname.startsWith('/fonts/')) return next();

  const code = env.PRO_CODE;
  if (!code || code.length < 8) return new Response(page('closed'), { status: 503, headers: HTML_HEADERS });

  if (url.pathname === '/__login') {
    if (request.method !== 'POST') return Response.redirect(url.origin + '/', 303);
    const form = await request.formData().catch(() => null);
    const given = String((form && form.get('code')) || '').trim();
    if (!given || given.length > 128 || !(await same(given, code))) {
      // a wrong code waits 2 s before the answer: guessing the code one try after another becomes very slow
      await new Promise(r => setTimeout(r, 2000));
      return new Response(page('wrong'), { status: 401, headers: HTML_HEADERS });
    }
    const exp = Date.now() + DAYS * 864e5;
    return new Response(null, { status: 303, headers: {
      Location: '/',
      'Cache-Control': 'no-store',
      'Set-Cookie': `${COOKIE}=${exp}.${await sign(code, 'v1|' + exp)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`
    } });
  }

  if (url.pathname === '/__logout') {
    return new Response(null, { status: 303, headers: { Location: '/', 'Set-Cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  }

  if (await validPass(request, code)) {
    const res = await next();
    let out = new Response(res.body, res);
    // Leçons : bouton « Retour à la porte » du jeu (jeu/retour.js), seulement si la page est du HTML.
    if (url.pathname.startsWith('/lecons/') && (out.headers.get('Content-Type') || '').includes('text/html') && typeof HTMLRewriter !== 'undefined') {
      try { out = new HTMLRewriter().on('body', { element(e) { e.append('<script src="/jeu/retour.js" defer></script>', { html: true }); } }).transform(out); } catch (e) {}
    }
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    out.headers.set('Cache-Control', 'private, no-store');
    return out;
  }
  return new Response(page(''), { status: 401, headers: HTML_HEADERS });
}

function page(state) {
  const msg = {
    wrong: ['Ce code ne correspond pas. Vérifie-le auprès de ton professeur, majuscules comprises.', 'هذا الرمز غير صحيح. تحقّق منه عند أستاذك.'],
    closed: ["L'espace pilote n'est pas encore ouvert.", 'فضاء التجربة لم يُفتح بعد.']
  }[state];
  const form = state === 'closed' ? '' : `
      <form method="post" action="/__login" autocomplete="off">
        <label for="code">Code d'accès <span lang="ar" dir="rtl">رمز الدخول</span></label>
        <div class="field"><input id="code" name="code" type="password" required maxlength="128" autocapitalize="off" spellcheck="false" ${state === 'wrong' ? 'aria-invalid="true" aria-describedby="err"' : ''} autofocus><button type="submit">Entrer</button></div>
      </form>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Espace pilote · taalim.men Pro</title>
<link href="/fonts/fonts.css" rel="stylesheet">
<style>
:root{--bg:#0d0b14;--panel:#161320;--panel2:#1e1a2b;--line:#2f2942;--ink:#f2eff9;--mute:#aaa3bf;--pink:#e371cb;--lav:#9b92dc;--teal:#6ccdb6;--bad:#ff8a7a;color-scheme:dark}
*{box-sizing:border-box}html,body{margin:0;min-height:100%}
body{font:16px/1.55 Figtree,system-ui,sans-serif;color:var(--ink);background:var(--bg);display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px}
main{width:100%;max-width:440px;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:30px 26px;position:relative;overflow:hidden}
main::before{content:"";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,var(--pink),var(--lav) 50%,var(--teal))}
.mark{font:700 15px/1 Figtree,sans-serif;display:flex;align-items:center;gap:10px;margin:0 0 28px;color:var(--ink);text-decoration:none}
.mark svg{flex:none}
h1{font:700 34px/1.05 Figtree,sans-serif;margin:0 0 4px}
.ar{font:700 19px/1.4 Cairo,sans-serif;color:var(--mute);margin:0 0 18px;text-align:right}
p{margin:0 0 22px;color:var(--mute)}
label{display:flex;justify-content:space-between;font-weight:700;font-size:14px;margin-bottom:8px}label span{font-family:Cairo,sans-serif;font-weight:600;color:var(--mute)}
.field{display:flex;border:1.5px solid var(--line);border-radius:12px;overflow:hidden;background:var(--panel2)}
input{flex:1;min-width:0;border:0;padding:14px;font:500 18px/1 Figtree,monospace;letter-spacing:.08em;color:var(--ink);background:transparent}
input:focus{outline:none}.field:focus-within{border-color:var(--lav);box-shadow:0 0 0 3px rgba(155,146,220,.25)}
input[aria-invalid=true]{color:var(--bad)}
button{border:0;background:var(--lav);color:#0d0b14;font:700 16px/1 Figtree,sans-serif;padding:0 20px;cursor:pointer}
button:hover{background:var(--pink)}button:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}
.msg{margin:16px 0 0;padding:12px 14px;border-left:3px solid var(--bad);background:#2a1620;color:var(--bad);font-size:14px;border-radius:0 10px 10px 0}
.msg span{display:block;font-family:Cairo,sans-serif;text-align:right;margin-top:4px}

.school{margin:22px 0 0;padding:12px 14px;border:1px solid var(--line);border-radius:12px;font-size:14px}.school a{color:var(--ink)}.school span{display:block;font-family:Cairo,sans-serif;text-align:right;margin-top:2px}
footer{margin-top:22px;font-size:13px;color:var(--mute)}footer a{color:var(--ink)}
@media(max-width:420px){main{padding:26px 20px}h1{font-size:30px}}
</style></head><body><main>
  <a class="mark" href="https://taalim.men/"><svg width="30" height="20" viewBox="0 0 48 32" aria-hidden="true"><path d="M4 26Q24 -6 44 26" fill="none" stroke="#9b92dc" stroke-width="2.6" stroke-linecap="round"/><circle cx="10" cy="17.8" r="3.6" fill="#e371cb"/><circle cx="24" cy="10" r="3.6" fill="#9b92dc"/><circle cx="38" cy="17.8" r="3.6" fill="#6ccdb6"/></svg>taalim.men Pro</a>
  <h1>Espace pilote</h1>
  <p class="ar" lang="ar" dir="rtl">فضاء التجربة</p>
  <p>Les leçons « Le concept en main » de la classe pilote. Entre le code donné par ton professeur.</p>${form}
  ${msg ? `<div class="msg" id="err" role="alert">${msg[0]}<span lang="ar" dir="rtl">${msg[1]}</span></div>` : ''}
  <p class="school">Établissement intéressé par le pilote ? <a href="mailto:teknoo@hotmail.fr?subject=taalim.men%20Pro">Écrire au responsable</a><span lang="ar" dir="rtl">مؤسسة مهتمة بالتجربة؟ راسل المسؤول.</span></p>
  <footer>Aucun nom n'est demandé. Le code reste valable 30 jours sur cet appareil. <a href="/confidentialite">Confidentialité · الخصوصية</a></footer>
</main></body></html>`;
}
