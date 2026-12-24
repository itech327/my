/* Exercise generators: pure functions, checked in Node by tools/check.js.
   Each exercise: { kind, q, ar, parts (text around the inputs), ans, traps:[[values, fr, ar]] } */
(function (root) {
'use strict';
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const nz = (r, a, b) => { let v = 0; while (!v) v = int(r, a, b); return v; };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const M = '−';
const n = v => v < 0 ? M + (-v) : String(v);
const sg = v => v < 0 ? ` ${M} ${-v}` : ` + ${v}`;
const sx = v => v < 0 ? ` ${M} ${-v === 1 ? '' : -v}x` : ` + ${v === 1 ? '' : v}x`;
const cx = v => v === 1 ? 'x' : v === -1 ? M + 'x' : n(v) + 'x';

const G = {
  signes(r) { // rappel
    const a = -int(r, 2, 9), b = -int(r, 2, 9), c = int(r, 2, 12);
    return { kind: 'Rappel', q: `Calcule : (${n(a)}) × (${n(b)}) ${M} ${c}`, ar: 'تذكير: احسب', parts: ['= ', ''], ans: [a * b - c],
      traps: [[[-a * b - c], 'Le produit de deux nombres négatifs est positif.', 'جداء عددين سالبين موجب.']] };
  },
  reduire(r) {
    const p = int(r, 2, 9), q = nz(r, -9, 9), s = nz(r, -9, 9); let t = nz(r, -9, 9); if (p + t === 0) t = 2; const s2 = q + s ? s : (s === 9 ? 8 : s + 1) || 1;
    return { kind: 'Réduire', q: `Réduis : ${cx(p)}${sg(q)}${sx(t)}${sg(s2)}`, ar: 'اختزل', parts: ['', 'x + ', ''], ans: [p + t, q + s2],
      traps: [[[p + t + q + s2, 0], 'Les termes en x et les nombres seuls ne se mélangent pas.', 'لا نجمع حدود [[x]] مع الأعداد.'],
              [[p - t, q + s2], 'Regarde le signe écrit devant chaque terme en x.', 'انتبه لإشارة كل حد فيه [[x]].']] };
  },
  distribuer(r) {
    let k = nz(r, -6, 7); if (Math.abs(k) === 1) k = 3; const a = nz(r, -7, 7);
    return { kind: 'Développer', q: `Développe : ${n(k)}(x${sg(a)})`, ar: 'انشر', parts: ['', 'x + ', ''], ans: [k, k * a],
      traps: [[[k, a], 'Le facteur doit multiplier les deux termes de la parenthèse.', 'العامل يضرب في الحدين معاً.'],
              [[k, -k * a], 'Vérifie le signe du second produit.', 'تحقق من إشارة الجداء الثاني.']] };
  },
  double(r) {
    const a = nz(r, -7, 7); let b = nz(r, -7, 7); if (a + b === 0) b = a;
    return { kind: 'Double distributivité', q: `Développe et réduis : (x${sg(a)})(x${sg(b)})`, ar: 'انشر واختزل', parts: ['x² + ', 'x + ', ''], ans: [a + b, a * b],
      traps: [[[0, a * b], 'Il manque les deux produits croisés : il y a quatre produits.', 'ينقص الجداءان المتقاطعان: هناك أربعة جداءات.'],
              [[a * b, a + b], 'Le coefficient de x vient de la somme, le nombre seul du produit.', 'معامل [[x]] هو المجموع، والعدد الثابت هو الجداء.'],
              [[a + b, -a * b], 'Vérifie la règle des signes pour le dernier produit.', 'تحقق من قاعدة الإشارات في الجداء الأخير.']] };
  },
  factoriser(r) {
    const k = int(r, 2, 9); let p, q; do { p = int(r, 1, 7); q = nz(r, -9, 9); } while (gcd(p, q) !== 1);
    return { kind: 'Factoriser', q: `Factorise : ${cx(k * p)}${sg(k * q)}`, ar: 'عمّل بأكبر عامل مشترك', parts: ['', '(', 'x + ', ')'], ans: [k, p, q], factor: [k * p, k * q],
      traps: [[[k, p, k * q], 'Divise aussi le second terme par le facteur commun.', 'اقسم الحد الثاني أيضاً على العامل المشترك.']] };
  },
};

/* returns { ok, msg, ar } */
function check(ex, v) {
  if (ex.ans.every((a, i) => a === v[i])) return { ok: true };
  if (ex.factor && v[0] * v[1] === ex.factor[0] && v[0] * v[2] === ex.factor[1])
    return { ok: false, soft: true, msg: 'Égalité juste, mais on peut sortir un facteur plus grand.', ar: 'المساواة صحيحة، لكن يمكن إخراج عامل أكبر.' };
  const t = ex.traps.find(([w]) => w.every((a, i) => a === v[i]));
  if (t) return { ok: false, msg: t[1], ar: t[2] };
  return { ok: false, msg: 'Teste avec x = 3 : les deux écritures doivent donner le même nombre. Une seule valeur suffit pour montrer une erreur, mais pas pour prouver une égalité.', ar: 'جرّب [[x = 3]]: يجب أن تعطي الكتابتان نفس العدد. قيمة واحدة تكفي لإثبات الخطأ، لا لإثبات المساواة.' };
}

const api = { G, check, ORDER: ['signes', 'reduire', 'distribuer', 'reduire', 'double', 'distribuer', 'factoriser', 'double', 'signes', 'factoriser'], n };
if (typeof module !== 'undefined') module.exports = api; else root.GEN = api;
})(this);
