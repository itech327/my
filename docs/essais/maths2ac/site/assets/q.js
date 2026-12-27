/* Station « fractions et décimaux » des trois leçons : arithmétique rationnelle exacte, générateurs, écran. */
const QG = (() => {
  const M = '−';
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const Q = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; return [p / g, q / g]; };
  const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const sub = (a, b) => add(a, [-b[0], b[1]]);
  const mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
  const div = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
  const pw = (a, n) => n < 0 ? Q(a[1] ** -n, a[0] ** -n) : Q(a[0] ** n, a[1] ** n);
  const eq = (a, b) => a[0] === b[0] && a[1] === b[1];
  /* "3/4", "-0,75", "2" → rational, sinon null */
  const parse = s => {
    s = String(s).trim().replace(/−/g, '-').replace(/\s/g, '');
    let m = s.match(/^(-?\d{1,7})\/(-?\d{1,7})$/);
    if (m) return +m[2] ? Q(+m[1], +m[2]) : null;
    m = s.match(/^(-?)(\d{1,7})(?:[.,](\d{1,6}))?$/);
    if (!m) return null;
    const d = 10 ** (m[3] || '').length;
    return Q((m[1] ? -1 : 1) * (+m[2] * d + +(m[3] || 0)), d);
  };
  const dec = a => (a[0] < 0 ? M : '') + String(Math.abs(a[0]) / a[1]).replace('.', ',');
  const show = a => a[1] === 1 ? dec(a) : `${a[0] < 0 ? M : ''}{${Math.abs(a[0])}/${a[1]}}`;
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const nz = (r, a, b) => { let v = 0; while (!v) v = int(r, a, b); return v; };
  const pick = (r, l) => l[int(r, 0, l.length - 1)];
  const sg = a => a[0] < 0 ? ` ${M} ${dec([-a[0], a[1]])}` : ` + ${dec(a)}`;
  const coef = a => eq(a, [1, 1]) ? '' : eq(a, [-1, 1]) ? M : dec(a);
  const make = (o) => {
    const seen = [o.ans];
    o.traps = o.traps.filter(([v]) => !seen.some(s => s.every((x, i) => eq(x, v[i]))) && seen.push(v));
    return o;
  };
  const DEC = ['Un nombre décimal suit les mêmes règles qu’un entier.', 'العدد العشري يخضع لنفس قواعد العدد الصحيح.'];
  const solve = (kind, kindAr, q, s, traps, hint) => make({ kind, kindAr, what: 'Résous', whatAr: 'حل المعادلة', q, parts: ['x = ', ''], ans: [s], traps: traps.map(([v, f, a]) => [[v], f, a]), hint });
  const G = {
    eq: [
      r => { const a = Q(pick(r, [2, 5, 15, 25, 4]), 10), s = Q(nz(r, -8, 12)), b = Q(nz(r, -45, 45), 10), c = add(mul(a, s), b);
        return solve('Avec des décimaux', 'بأعداد عشرية', `${dec(a)}x${sg(b)} = ${dec(c)}`, s,
          [[mul(sub(c, b), a), 'x est multiplié par un nombre : on divise par ce nombre, on ne multiplie pas.', 'x مضروب في عدد: نقسم عليه ولا نضرب.'], [div(add(c, b), a), 'Le terme change de membre : vérifie l’opération faite des deux côtés.', 'راجع العملية المنجزة في الطرفين.']], DEC); },
      r => { let a = int(r, 3, 9), k = nz(r, -15, 15); while (k % a === 0) k = nz(r, -15, 15); const b = nz(r, -9, 9), c = k + b;
        return solve('La solution est une fraction', 'الحل كسر', `${a}x${sg([b, 1])} = ${dec([c, 1])}`, Q(k, a),
          [[Q(a, k), 'La division est à l’envers : on divise par le coefficient de x.', 'القسمة معكوسة: نقسم على معامل x.'], [Q(c + b, a), 'Pour enlever un terme, on fait l’opération opposée des deux côtés.', 'لحذف حد ننجز العملية العكسية في الطرفين.']], ['Une solution peut être une fraction : garde-la exacte.', 'قد يكون الحل كسراً: اتركه كما هو.']); },
      r => { const [d, e] = pick(r, [[2, 3], [2, 4], [3, 6], [2, 5], [3, 4], [4, 6]]), L = d * e / gcd(d, e), s = Q(L * nz(r, -3, 4)), c = add(div(s, [d, 1]), div(s, [e, 1]));
        return solve('Deux dénominateurs', 'مقامان', `{x/${d}} + {x/${e}} = ${dec(c)}`, s,
          [[mul(c, [d + e, 1]), 'On n’additionne pas les dénominateurs. Mets d’abord au même dénominateur.', 'لا نجمع المقامين: نوحّد المقام أولاً.']], ['Mets au même dénominateur, ou multiplie les deux membres par un multiple commun.', 'وحّد المقام، أو اضرب الطرفين في مضاعف مشترك.']); },
      r => { const [d, m] = pick(r, [[3, 6], [2, 4], [4, 8], [3, 9], [5, 10]]), a = nz(r, 1, m - 1); let t = nz(r, -m, m); const c = a + t;
        return solve('Une fraction à déplacer', 'كسر ينتقل', `{x/${d}} + {${a}/${m}} = ${show(Q(c, m))}`, Q(d * t, m),
          [[Q(t, m), 'Il reste une division par ' + d + ' : multiplie les deux membres par ' + d + '.', 'بقيت قسمة على ' + d + ': اضرب الطرفين في ' + d + '.'], [Q(d * (c + a), m), 'La fraction ajoutée se retranche des deux côtés.', 'الكسر المضاف يُطرح من الطرفين.']], ['Retranche d’abord la fraction, puis multiplie les deux membres.', 'اطرح الكسر أولاً ثم اضرب الطرفين.']); },
    ],
    calc: [
      r => { const p = Q(int(r, 15, 75), 10), t = Q(-int(r, 1, 14), 10), q = Q(nz(r, -40, 40), 10), s = Q(nz(r, -40, 40), 10);
        return make({ kind: 'Réduire avec des décimaux', kindAr: 'اختزال بأعداد عشرية', what: 'Réduis', whatAr: 'اختزل', q: `${dec(p)}x${sg(q)}${sg(t)}x${sg(s)}`, parts: ['', 'x + ', ''], ans: [add(p, t), add(q, s)],
          traps: [[[sub(p, t), add(q, s)], 'Regarde le signe écrit devant chaque terme en x.', 'انتبه لإشارة كل حد فيه x.']], hint: ['Les termes en x ensemble, les nombres ensemble.', 'حدود x معاً والأعداد معاً.'] }); },
      r => { const [m, n] = pick(r, [[2, 3], [3, 4], [2, 5], [4, 6], [3, 5]]), a = int(r, 1, 3), b = int(r, 1, 3);
        return make({ kind: 'Additionner des fractions', kindAr: 'جمع كسرين', what: 'Réduis', whatAr: 'اختزل', q: `{${a}/${m}}x + {${b}/${n}}x`, parts: ['', 'x'], ans: [add(Q(a, m), Q(b, n))],
          traps: [[[Q(a + b, m + n)], 'On n’additionne pas les dénominateurs : mets au même dénominateur.', 'لا نجمع المقامين: نوحّد المقام.']], hint: ['Même dénominateur, puis on additionne les numérateurs.', 'نوحّد المقام ثم نجمع البسطين.'] }); },
      r => { const [k, d] = pick(r, [[1, 2], [2, 3], [3, 4], [1, 3], [3, 5]]), m = int(r, 1, 3), c = nz(r, -9, 9);
        return make({ kind: 'Développer avec une fraction', kindAr: 'النشر بكسر', what: 'Développe', whatAr: 'انشر', q: `{${k}/${d}}(${d * m === 1 ? '' : d * m}x${sg([c, 1])})`, parts: ['', 'x + ', ''], ans: [Q(k * m), Q(k * c, d)],
          traps: [[[Q(k * m), Q(c)], 'La fraction multiplie les deux termes de la parenthèse.', 'الكسر يضرب في الحدين معاً.']], hint: ['Multiplie chaque terme par la fraction.', 'اضرب كل حد في الكسر.'] }); },
    ],
    pw: [
      r => { const [a, b] = pick(r, [[1, 2], [2, 3], [3, 4], [2, 5], [3, 2], [1, 3]]), s = r() < .4 ? -1 : 1, n = int(r, 2, 3), v = pw([s * a, b], n);
        return make({ kind: 'Puissance d’une fraction', kindAr: 'قوة كسر', what: 'Calcule', whatAr: 'احسب', q: `(${show([s * a, b])})^${n}`, parts: ['= ', ''], ans: [v],
          traps: [[[Q((s * a) ** n, b)], 'L’exposant s’applique au numérateur et au dénominateur.', 'الأس يطبق على البسط والمقام.'], [[Q(s * a * n, b * n)], 'Une puissance est un produit de facteurs égaux, pas une multiplication par l’exposant.', 'القوة جداء عوامل متساوية، وليست ضرباً في الأس.'], [[Q(-v[0], v[1])], 'Vérifie le signe : compte les facteurs négatifs.', 'تحقق من الإشارة: عدّ العوامل السالبة.']], hint: ['Écris les facteurs un par un.', 'اكتب العوامل واحداً واحداً.'] }); },
      r => { const [a, b] = pick(r, [[1, 2], [2, 3], [3, 4], [2, 5], [3, 2], [1, 5], [1, 10]]), n = int(r, 2, a === 1 && b === 10 ? 3 : 2), v = pw([a, b], -n);
        return make({ kind: 'Exposant négatif', kindAr: 'أس سالب', what: 'Calcule', whatAr: 'احسب', q: `({${a}/${b}})^−${n}`, parts: ['= ', ''], ans: [v],
          traps: [[[pw([a, b], n)], 'L’exposant négatif donne l’inverse : retourne la fraction.', 'الأس السالب يعطي المقلوب: اقلب الكسر.'], [[Q(-pw([a, b], n)[0], pw([a, b], n)[1])], 'Un exposant négatif ne rend pas le résultat négatif.', 'الأس السالب لا يجعل النتيجة سالبة.']], hint: ['Retourne la fraction, puis mets l’exposant positif.', 'اقلب الكسر ثم اجعل الأس موجباً.'] }); },
      r => { const a = Q(pick(r, [1, 2, 3, 4, 5]), 10), n = int(r, 2, 3), v = pw(a, n);
        return make({ kind: 'Puissance d’un décimal', kindAr: 'قوة عدد عشري', what: 'Calcule', whatAr: 'احسب', q: `${dec(a)}^${n}`, parts: ['= ', ''], ans: [v],
          traps: [[[Q(v[0] * 10 ** (n - 1), v[1])], 'Compte les chiffres après la virgule : chaque facteur en apporte un.', 'عدّ الأرقام بعد الفاصلة: كل عامل يضيف رقماً.'], [[mul(a, [n, 1])], 'Une puissance est un produit de facteurs égaux, pas une multiplication par l’exposant.', 'القوة جداء عوامل متساوية، وليست ضرباً في الأس.']], hint: ['Écris les facteurs un par un.', 'اكتب العوامل واحداً واحداً.'] }); },
    ],
  };
  const check = (ex, v) => {
    if (ex.ans.every((a, i) => eq(a, v[i]))) return { ok: true };
    const t = ex.traps.find(t => t[0].every((a, i) => eq(a, v[i])));
    return t ? { ok: false, msg: t[1], ar: t[2] } : { ok: false, msg: ex.hint[0], ar: ex.hint[1] };
  };
  return { G, check, parse, show, Q, add, sub, mul, div, eq };
})();
if (typeof module !== 'undefined') module.exports = QG;

if (typeof window !== 'undefined') window.QQ = ({ $, $$, esc, both, toast, finish, pic }) => {
  /* {2/3} → fraction empilée ; ^n → exposant */
  const math = t => esc(t).replace(/\{(\w+)\/(\w+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^(−?\d+)/g, '<sup>$1</sup>');
  const train = (el, key) => {
    const GOAL = 6, list = QG.G[key]; let k = 0, good = 0, ex;
    el.innerHTML = `<h2>Fractions et décimaux</h2><p class="ar">الكسور والأعداد العشرية</p><p>Les mêmes règles, avec des nombres rationnels. Pour répondre, tape par exemple <b>3/4</b> ou <b>0,75</b>.</p><p class="ar">نفس القواعد مع الأعداد الجذرية.</p><div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
    const count = () => { $('#cnt', el).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', el).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', el).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
    const next = () => {
      ex = list[k++ % list.length](Math.random); count();
      $('#q', el).innerHTML = `<h3>${ex.what}</h3><p class="eq" id="expr" data-q="${esc(ex.q)}"><bdi dir="ltr">${math(ex.q)}</bdi></p><p class="ar">${ex.whatAr}</p><form class="ans">${ex.parts.map((p, i) => `<span>${p}</span>${i < ex.ans.length ? `<span class="num q"><input inputmode="decimal" autocomplete="off" aria-label="Case ${i + 1}"><button type="button" data-k="s" aria-label="Changer le signe">±</button><button type="button" data-k="f" aria-label="Barre de fraction">/</button></span>` : ''}`).join('')}<button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
      $$('[data-k]', el).forEach(b => b.onclick = () => { const i = $('input', b.parentElement); i.value = b.dataset.k === 's' ? (/^[-−]/.test(i.value) ? i.value.slice(1) : '-' + i.value) : (i.value.includes('/') ? i.value : i.value + '/'); i.focus(); });
      let tries = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        const v = $$('input', el).map(i => QG.parse(i.value));
        if (v.some(x => !x)) { toast('Écris un nombre : 3/4 ou 0,75'); return; }
        const res = QG.check(ex, v);
        if (res.ok) {
          if (!tries) good++; count();
          $('#fb', el).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
          $$('input, form button', el).forEach(x => x.disabled = true); $('#nq', el).onclick = next;
          if (good >= GOAL) finish(6);
        } else {
          tries++;
          $('#fb', el).innerHTML = `<div class="why no">${both(res.msg, res.ar)}</div>${tries > 1 ? `<p>Réponse : <bdi dir="ltr">${ex.ans.map(a => math(QG.show(a))).join(' ; ')}</bdi></p><div class="row"><button type="button" id="nq">Un autre</button></div>` : ''}`;
          if (tries > 1) $('#nq', el).onclick = next;
        }
      };
    };
    next();
  };
  return {
    sess: ['Fractions et décimaux', 'الكسور والأعداد العشرية', 'Les mêmes règles, avec des nombres rationnels'],
    view: key => el => train(el, key),
    art: pic('Un disque partagé en quatre, trois parts colorées', '<circle cx="160" cy="55" r="46" fill="var(--card)" stroke="var(--line)" stroke-width="3"/><path d="M160 55V9A46 46 0 1 1 114 55Z" fill="var(--x1)"/><path d="M160 9v92M114 55h92" stroke="var(--bg)" stroke-width="3"/><text x="70" y="65">¾</text><text x="254" y="65">0,75</text>'),
  };
};
