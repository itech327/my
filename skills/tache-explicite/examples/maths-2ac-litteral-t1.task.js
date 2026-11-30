/* TASK:BEGIN · the only block that changes from one task to another */
// polynomial text: terms [[coef or letter, 'x²' | 'x' | '']], first term without '+'
function poly(terms) {
  return terms.map(([c, v], i) => {
    if (typeof c === 'string') return (i ? ' + ' : '') + c + v;
    const s = c < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : ''), a = Math.abs(c);
    return s + (a === 1 && v ? '' : a) + v;
  }).join('');
}
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const lin = (a, b) => poly([[a, 'x'], [b, '']]);

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Calcul littéral',
    tache: 1, total: 3,
    title: 'Développer un produit',
    titleAr: 'نشر جداء',
    objective: 'Développer k(ax + b) et (x + a)(x + b) avec les signes, sans oublier de terme.',
    objectiveAr: 'نشر k(ax + b) و (x + a)(x + b) مع الإشارات، دون نسيان أي حد.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    distrib: { fr: 'Le facteur multiplie CHAQUE terme de la parenthèse : 3(x + 4) = 3x + 12, pas 3x + 4.', ar: 'العامل يضرب كل حد داخل القوس: 3(x + 4) = 3x + 12 وليس 3x + 4.' },
    signe: { fr: 'Attention au signe du facteur : −2(x − 5) = −2x + 10, car (−2) × (−5) = +10.', ar: 'انتبه لإشارة العامل: −2(x − 5) = −2x + 10 لأن (−2) × (−5) = +10.' },
    somme: { fr: 'On multiplie, on n’additionne pas : 3(x + 4) donne 3 × 4 = 12, pas 3 + 4.', ar: 'نضرب ولا نجمع: 3(x + 4) يعطي 3 × 4 = 12 وليس 3 + 4.' },
    double: { fr: '(x + a)(x + b) : chaque terme de la première parenthèse multiplie chaque terme de la seconde. 4 produits : x², bx, ax, ab.', ar: '(x + a)(x + b): كل حد في القوس الأول يضرب كل حد في الثاني. 4 جداءات: x² و bx و ax و ab.' },
    produit: { fr: 'Le terme en x est (a + b)x et le terme constant est a × b. Ne les échange pas.', ar: 'الحد بـ x هو (a + b)x والحد الثابت هو a × b. لا تخلط بينهما.' },
  },
  keywords: [
    { fr: 'Développer', ar: 'نشر', def: 'Transformer un produit en somme.', ex: '2(x + 3) = 2x + 6' },
    { fr: 'Distributivité', ar: 'خاصية التوزيع', def: 'k(a + b) = ka + kb.', ex: '5(2 + x) = 10 + 5x' },
    { fr: 'Double distributivité', ar: 'التوزيع المزدوج', def: '(a + b)(c + d) = ac + ad + bc + bd.', ex: '(x + 1)(x + 2)' },
    { fr: 'Terme', ar: 'حد', def: 'Chaque partie d’une somme.', ex: '3x et 6 dans 3x + 6' },
    { fr: 'Coefficient', ar: 'معامل', def: 'Le nombre devant la lettre.', ex: '3 dans 3x' },
    { fr: 'Terme constant', ar: 'الحد الثابت', def: 'Le terme sans lettre.', ex: '6 dans 3x + 6' },
  ],
  prepare: [
    { q: '(−3) × (−4) = ?', ar: '(−3) × (−4) = ؟', options: [['12', ''], ['−12', 'signe'], ['−7', 'somme']] },
    { q: '5 × 2x = ?', ar: '5 × 2x = ؟', options: [['10x', ''], ['7x', 'somme'], ['52x', 'somme']] },
    { q: 'x × x = ?', ar: 'x × x = ؟', options: [['x²', ''], ['2x', 'somme']] },
  ],
  target: {
    task: 'Développer un produit k(ax + b) ou (x + a)(x + b).',
    ar: 'نشر جداء k(ax + b) أو (x + a)(x + b).',
    criteria: ['Je multiplie chaque terme par le facteur.', 'J’applique la règle des signes.', 'Je réduis les termes semblables à la fin.'],
    method: ['Tracer des flèches du facteur vers chaque terme.', 'Calculer chaque produit, avec son signe.', 'Écrire la somme des produits.', 'Réduire les termes en x.'],
  },
  retiens: [
    { title: 'Distributivité simple', ar: 'التوزيع البسيط', lines: ['k(a + b) = ka + kb et k(a − b) = ka − kb.', '4(2x + 3) = 8x + 12.', '−3(x − 5) = −3x + 15.'],
      check: { q: '6(x − 2) = ?', ar: '6(x − 2) = ؟', options: [['6x − 12', ''], ['6x − 2', 'distrib'], ['6x + 12', 'signe']] } },
    { title: 'Double distributivité', ar: 'التوزيع المزدوج', lines: ['(a + b)(c + d) = ac + ad + bc + bd.', '(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.', 'On réduit les deux termes en x.'],
      check: { q: '(x + 3)(x + 4) = ?', ar: '(x + 3)(x + 4) = ؟', options: [['x² + 7x + 12', ''], ['x² + 12', 'double'], ['x² + 12x + 7', 'produit']] },
      blanks: [
        { text: '2(x + 7) = 2x + {0}.', answers: [0], code: 'distrib' },
        { text: '−(x − 4) = −x {0}.', answers: [2], code: 'signe' },
        { text: '(x + 1)(x + 6) = x² + {0} + 6.', answers: [4], code: 'produit' },
      ],
      bank: ['14', '7', '+ 4', '− 4', '7x', '6x'] },
  ],
  example: {
    intro: 'Développer et réduire :', expr: '(x − 3)(x + 5)',
    methods: [
      { name: 'Quatre flèches', ar: 'أربعة أسهم', steps: [
        { predict: { q: 'Combien de produits ?', options: [['4', ''], ['2', 'double']] }, op: '4 produits', lines: ['= x × x + x × 5 − 3 × x − 3 × 5'], why: 'Chaque terme de la première par chaque terme de la seconde.' },
        { predict: { q: '−3 × 5 = ?', options: [['−15', ''], ['15', 'signe'], ['2', 'somme']] }, op: '×', lines: ['= x² + 5x − 3x − 15'], why: 'Les signes avec chaque produit.' },
        { op: 'réduire', lines: ['= x² + 2x − 15'], why: '5x − 3x = 2x.' },
        { lines: ['(x − 3)(x + 5) = x² + 2x − 15'], why: 'Vérification avec x = 1 : (−2) × 6 = −12 et 1 + 2 − 15 = −12.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '5(x + 2) = 5x + 2', ar: '5(x + 2) = 5x + 2', truth: false, code: 'distrib', why: '5 multiplie aussi 2 : 5x + 10.' },
    { claim: '−4(x − 3) = −4x + 12', ar: '−4(x − 3) = −4x + 12', truth: true, code: 'signe', why: '(−4) × (−3) = +12.' },
    { claim: '(x + 2)(x + 3) = x² + 6', ar: '(x + 2)(x + 3) = x² + 6', truth: false, code: 'double', why: 'il manque 3x + 2x = 5x.' },
  ],
  ensemble: {
    intro: 'Développons ensemble :', expr: '−2(3x − 7)',
    steps: [
      { type: 'num', q: 'A. −2 × 3x = ?x', ans: -6, traps: [[6, 'signe'], [1, 'somme']], hint: '(−2) × 3.' },
      { type: 'num', q: 'B. −2 × (−7) = …', ans: 14, traps: [[-14, 'signe'], [-7, 'distrib']], hint: 'Deux signes −.' },
      { type: 'mcq', q: 'C. −2(3x − 7) = ?', options: [['−6x + 14', ''], ['−6x − 7', 'distrib'], ['−6x − 14', 'signe']] },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · k(ax + b)', make(R) {
        const k = R.int(2, 9), a = R.int(1, 9), b = nz(R, -9, 9);
        return numQ({ expr: `${k}(${lin(a, b)}) = ${k * a}x + c`, label: 'c', ans: k * b, traps: [[b, 'distrib'], [k + b, 'somme'], [-k * b, 'signe']], hint: `c = ${k} × ${b < 0 ? '(' + '−' + -b + ')' : b}.` });
      } },
      { label: 'Niveau 2 · Facteur négatif', make(R) {
        const k = -R.int(2, 9), a = nz(R, -9, 9), b = nz(R, -9, 9), ask = R.pick(['a', 'c']);
        const rhs = ask === 'a' ? `ax ${k * b < 0 ? '−' : '+'} ${Math.abs(k * b)}` : `${poly([[k * a, 'x']])} + c`;
        return numQ({ expr: `−${-k}(${lin(a, b)}) = ${rhs}`, label: ask, ans: ask === 'a' ? k * a : k * b,
          traps: ask === 'a' ? [[-k * a, 'signe'], [k + a, 'somme']] : [[-k * b, 'signe'], [b, 'distrib'], [-b, 'distrib']], hint: 'Règle des signes pour chaque produit.' });
      } },
      { label: 'Niveau 3 · (x + a)(x + b)', make(R) {
        let a, b; do { a = nz(R, -9, 9); b = nz(R, -9, 9); } while (a + b === 0 || a + b === a * b);
        const ask = R.pick(['p', 'q']);
        return numQ({ expr: `(${lin(1, a)})(${lin(1, b)}) = x² + px + q`, label: ask, ans: ask === 'p' ? a + b : a * b,
          traps: ask === 'p' ? [[a * b, 'produit'], [0, 'double']] : [[a + b, 'produit'], [-a * b, 'signe']], hint: ask === 'p' ? 'p = a + b : ax + bx.' : 'q = a × b, avec les signes.' });
      } },
    ],
  },
  life: {
    q: 'Un jardin rectangulaire mesure (x + 4) m sur 3 m. Son aire s’écrit 3x + c. Combien vaut c ?',
    ar: 'حديقة مستطيلة بُعداها (x + 4) m و 3 m. مساحتها تُكتب 3x + c. كم يساوي c؟',
    label: 'c', ans: 12, traps: [[4, 'distrib'], [7, 'somme']],
    hint: '3(x + 4).',
  },
  check: [
    { type: 'mcq', q: '7(2x + 1) = ?', ar: '7(2x + 1) = ؟', options: [['14x + 7', ''], ['14x + 1', 'distrib'], ['9x + 8', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(x − 1)(x − 2) = ?', ar: '(x − 1)(x − 2) = ؟', options: [['x² − 3x + 2', ''], ['x² + 2', 'double'], ['x² − 3x − 2', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Développe et réduis A = 3(x + 2) − 2(x − 5). A = x + c. Combien vaut c ?', label: 'c', ans: 16,
    hint: '3x + 6 − 2x + 10.' },
  summary: [
    { text: 'Je développe k(ax + b).', from: ['p0', 'ret0'] },
    { text: 'J’applique la règle des signes.', from: ['p1', 'c2'] },
    { text: 'J’utilise la double distributivité.', from: ['p2', 'c3'] },
    { text: 'Je n’oublie aucun terme.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
