/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const lcm = (a, b) => a / gcd(a, b) * b;
const F = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fs = f => { const [n, d] = F(f[0], f[1]); return d === 1 ? String(n) : `${n}/${d}`; };
function irr(R, dmin, dmax) { for (;;) { const d = R.int(dmin, dmax), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1 && n % d) return [n, d]; } }
// a ± b with positive fractions (the result stays positive)
function mkS(a, op, b, hint) {
  if (op === '−' && a[0] * b[1] <= b[0] * a[1]) [a, b] = [b, a];
  const s = op === '+' ? 1 : -1, D = lcm(a[1], b[1]), res = F(a[0] * (D / a[1]) + s * b[0] * (D / b[1]), D);
  const traps = [[(a[0] + s * b[0]) / (a[1] + b[1]), 'denom'], [(a[0] + s * b[0]) / D, 'numer']];
  if (a[1] === b[1]) traps.push([(a[0] + s * b[0]) / (2 * a[1]), 'denom']);
  return numQ({ expr: `${fs(a)} ${op} ${fs(b)}`, ans: res[0] / res[1], ansText: fs(res), irr: 'pasfini', traps, hint });
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length && q.ans > 0) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les fractions',
    tache: 2, total: 3,
    title: 'Additionner et soustraire des fractions',
    titleAr: 'جمع وطرح الكسور',
    objective: 'Calculer une somme ou une différence de deux fractions et donner le résultat irréductible.',
    objectiveAr: 'حساب مجموع أو فرق كسرين وإعطاء النتيجة غير قابلة للاختزال.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    denom: { fr: 'On n’additionne pas les dénominateurs : 1/4 + 1/4 = 2/4, pas 2/8. Le dénominateur dit la taille des parts, il ne change pas.', ar: 'لا نجمع المقامات: 1/4 + 1/4 = 2/4 وليس 2/8. المقام يحدد حجم الأجزاء ولا يتغيّر.' },
    numer: { fr: 'En changeant le dénominateur, multiplie aussi le numérateur : 1/3 = 4/12, pas 1/12.', ar: 'عند تغيير المقام اضرب البسط أيضًا: 1/3 = 4/12 وليس 1/12.' },
    pasfini: { fr: 'C’est juste mais pas fini : simplifie le résultat jusqu’à la fraction irréductible.', ar: 'صحيح لكن لم ينته: اختزل النتيجة حتى تصبح غير قابلة للاختزال.' },
    commun: { fr: 'Le dénominateur commun est un multiple des deux dénominateurs : pour 4 et 6, c’est 12.', ar: 'المقام المشترك مضاعف للمقامين: لـ 4 و 6 هو 12.' },
    table: { fr: 'Revois les tables de multiplication.', ar: 'راجع جداول الضرب.' },
  },
  keywords: [
    { fr: 'Somme', ar: 'مجموع', def: 'Le résultat d’une addition.', ex: '1/5 + 2/5 = 3/5' },
    { fr: 'Différence', ar: 'فرق', def: 'Le résultat d’une soustraction.', ex: '4/7 − 1/7 = 3/7' },
    { fr: 'Même dénominateur', ar: 'نفس المقام', def: 'Des parts de même taille, qu’on peut compter ensemble.', ex: 'des cinquièmes' },
    { fr: 'Multiple commun', ar: 'مضاعف مشترك', def: 'Un nombre multiple des deux dénominateurs.', ex: '12 pour 3 et 4' },
    { fr: 'Réduire au même dénominateur', ar: 'توحيد المقامات', def: 'Écrire les deux fractions avec le multiple commun.', ex: '1/3 = 4/12' },
    { fr: 'Irréductible', ar: 'غير قابل للاختزال', def: 'Qu’on ne peut plus simplifier.', ex: '5/6' },
  ],
  prepare: [
    { q: '2/3 = ?/12', ar: '2/3 = ?/12', options: [['8', ''], ['2', 'numer'], ['11', 'numer']] },
    { q: 'Un multiple commun de 4 et 6 ?', ar: 'مضاعف مشترك لـ 4 و 6؟', options: [['12', ''], ['10', 'commun'], ['2', 'commun']] },
    { q: 'Simplifie 6/8.', ar: 'اختزل 6/8.', options: [['3/4', ''], ['3/8', 'pasfini'], ['6/4', 'pasfini']] },
  ],
  target: {
    task: 'Additionner ou soustraire deux fractions, puis simplifier.',
    ar: 'جمع أو طرح كسرين ثم الاختزال.',
    criteria: ['Je mets au même dénominateur avant de calculer.', 'Je calcule les numérateurs et je garde le dénominateur.', 'Je donne la fraction irréductible.'],
    method: ['Même dénominateur ? Sinon chercher un multiple commun.', 'Transformer chaque fraction (haut et bas).', 'Additionner ou soustraire les numérateurs.', 'Simplifier.'],
  },
  retiens: [
    { title: 'Même dénominateur', ar: 'نفس المقام', lines: ['On garde le dénominateur.', 'On additionne ou on soustrait les numérateurs.', '3/10 + 5/10 = 8/10 = 4/5.'],
      check: { q: '2/9 + 4/9 = ?', ar: '2/9 + 4/9 = ؟', options: [['2/3', ''], ['6/18', 'denom']] } },
    { title: 'Dénominateurs différents', ar: 'مقامات مختلفة', lines: ['On cherche un multiple commun : 12 pour 4 et 6.', '3/4 = 9/12 et 1/6 = 2/12.', '3/4 − 1/6 = 7/12.'],
      check: { q: '1/2 + 1/4 = ?', ar: '1/2 + 1/4 = ؟', options: [['3/4', ''], ['2/6', 'denom'], ['2/4', 'numer']] },
      blanks: [
        { text: '2/7 + 3/7 = {0}.', answers: [0], code: 'denom' },
        { text: 'Pour calculer 1/3 + 1/5, je prends le dénominateur {0}.', answers: [2], code: 'commun' },
        { text: '4/6 n’est pas irréductible : c’est {0}.', answers: [4], code: 'pasfini' },
      ],
      bank: ['5/7', '5/14', '15', '8', '2/3', '4/3'] },
  ],
  example: {
    intro: 'Calculer :', expr: '5/6 − 1/4',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { predict: { q: 'Quel dénominateur commun ?', options: [['12', ''], ['10', 'commun'], ['2', 'denom']] }, op: '× 2 · × 3', lines: ['5/6 = 10/12   et   1/4 = 3/12'], why: '12 est un multiple de 6 et de 4.' },
        { predict: { q: '10/12 − 3/12 = ?', options: [['7/12', ''], ['7/0', 'denom']] }, op: '−', lines: ['5/6 − 1/4 = 10/12 − 3/12 = 7/12'], why: 'On garde 12, on calcule 10 − 3.' },
        { lines: ['5/6 − 1/4 = 7/12'], why: '7 et 12 n’ont pas de diviseur commun : c’est irréductible.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '1/3 + 1/3 = 2/6', ar: '1/3 + 1/3 = 2/6', truth: false, code: 'denom', why: 'deux tiers : 1/3 + 1/3 = 2/3.' },
    { claim: '1/2 + 1/3 = 1/6 + 1/6', ar: '1/2 + 1/3 = 1/6 + 1/6', truth: false, code: 'numer', why: '1/2 = 3/6 et 1/3 = 2/6 : la somme fait 5/6.' },
    { claim: '7/8 − 3/8 = 1/2', ar: '7/8 − 3/8 = 1/2', truth: true, code: 'pasfini', why: '4/8 = 1/2.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '2/3 + 1/6',
    steps: [
      { type: 'mcq', q: 'A. Quel dénominateur commun ?', options: [['6', ''], ['9', 'denom'], ['18', 'commun']] },
      { type: 'num', q: 'B. 2/3 = ?/6. Le numérateur est…', ans: 4, traps: [[2, 'numer']], hint: '3 × 2 = 6 : multiplie aussi 2 par 2.' },
      { type: 'num', q: 'C. 4/6 + 1/6 = ? (écris la fraction irréductible)', ans: 5 / 6, traps: [[5 / 12, 'denom']], hint: 'On garde 6, on additionne 4 + 1.' },
    ],
  },
  practice: {
    prompt: 'Calcule et donne la fraction irréductible, par exemple 7/12.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Même dénominateur', make(R) {
        return retry(R => { const d = R.int(3, 12); let a, b; do { a = R.int(1, 2 * d); b = R.int(1, 2 * d); } while (gcd(a, d) !== 1 || gcd(b, d) !== 1 || a === b);
          return mkS([a, d], R.pick(['+', '−']), [b, d], 'On garde le dénominateur, on calcule les numérateurs.'); }, R);
      } },
      { label: 'Niveau 2 · Un dénominateur multiple de l’autre', make(R) {
        return retry(R => { const a = irr(R, 2, 6), k = R.int(2, 4); let n; do n = R.int(1, a[1] * k * 2); while (gcd(n, a[1] * k) !== 1);
          return mkS(a, R.pick(['+', '−']), [n, a[1] * k], `Le dénominateur commun est ${a[1] * k}.`); }, R);
      } },
      { label: 'Niveau 3 · Dénominateurs différents', make(R) {
        return retry(R => { const a = irr(R, 2, 9), b = irr(R, 2, 9); if (a[1] % b[1] === 0 || b[1] % a[1] === 0) return null;
          return mkS(a, R.pick(['+', '−']), b, 'Cherche le plus petit multiple commun des deux dénominateurs.'); }, R);
      } },
    ],
  },
  life: {
    q: 'Pour un couscous, Hajar met 1/4 kg de légumes, puis encore 2/3 kg. Quelle masse de légumes en tout, en kg ?',
    ar: 'لتحضير الكسكس وضعت هاجر 1/4 kg من الخضر ثم 2/3 kg أخرى. ما كتلة الخضر في المجموع بالكيلوغرام؟',
    label: 'Masse', unit: 'kg', ans: 11 / 12, ansText: '11/12', irr: 'pasfini', traps: [[3 / 7, 'denom'], [3 / 12, 'numer']],
    hint: '1/4 = 3/12 et 2/3 = 8/12.',
  },
  check: [
    { type: 'mcq', q: 'Pour calculer 1/4 + 2/5, je commence par…', ar: 'لحساب 1/4 + 2/5 أبدأ بـ…', options: [['écrire 5/20 + 8/20', ''], ['calculer 3/9', 'denom'], ['écrire 1/20 + 2/20', 'numer']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '1 − 3/8 = ?', ar: '1 − 3/8 = ؟', options: [['5/8', ''], ['2/8', 'numer'], ['−2/7', 'denom']] },
  ],
  pass: 4,
  challenge: { text: 'Trois fractions : un dénominateur commun aux trois.', expr: '1/2 + 1/3 + 1/4', ans: 13 / 12, ansText: '13/12', irr: 'pasfini',
    hint: '6/12 + 4/12 + 3/12.' },
  summary: [
    { text: 'J’additionne des fractions de même dénominateur.', from: ['p0', 'ret0'] },
    { text: 'Je réduis au même dénominateur.', from: ['p1', 'c2'] },
    { text: 'Je calcule avec des dénominateurs différents.', from: ['p2', 'c3'] },
    { text: 'Je donne la fraction irréductible.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
