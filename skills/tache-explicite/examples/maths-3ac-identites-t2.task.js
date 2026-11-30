/* TASK:BEGIN · the only block that changes from one task to another */
const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Identités remarquables',
    tache: 2, total: 3,
    title: 'Développer (a + b)(a − b)',
    titleAr: 'نشر (a + b)(a − b)',
    objective: 'Reconnaître le produit d’une somme par une différence, le développer en a² − b², et calculer de tête.',
    objectiveAr: 'التعرف على جداء مجموع في فرق، ونشره إلى a² − b²، والحساب الذهني به.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: '(a + b)(a − b) = a² − b² : le résultat est une DIFFÉRENCE de carrés. Les deux termes ab et −ab s’annulent.', ar: '(a + b)(a − b) = a² − b²: النتيجة فرق مربعين. الحدّان ab و −ab يلغيان بعضهما.' },
    carre: { fr: 'On élève au carré, coefficient compris : (3x)² = 9x², et 5² = 25, pas 10.', ar: 'نرفع للمربع مع المعامل: (3x)² = 9x² و 5² = 25 وليس 10.' },
    milieu: { fr: 'Il n’y a pas de terme du milieu : + ab − ab = 0. (x + 4)(x − 4) = x² − 16.', ar: 'لا يوجد حد أوسط: + ab − ab = 0. (x + 4)(x − 4) = x² − 16.' },
    forme: { fr: 'L’identité ne marche que si on a les MÊMES a et b, une fois avec +, une fois avec −.', ar: 'المتطابقة تصلح فقط إذا كان a و b نفسهما، مرة مع + ومرة مع −.' },
    oubli: { fr: 'N’oublie pas de soustraire b² : 47 × 53 = 50² − 3² = 2 500 − 9.', ar: 'لا تنس طرح b²: 47 × 53 = 50² − 3² = 2 500 − 9.' },
  },
  keywords: [
    { fr: 'Somme × différence', ar: 'مجموع × فرق', def: '(a + b)(a − b), mêmes a et b.', ex: '(x + 5)(x − 5)' },
    { fr: 'Différence de carrés', ar: 'فرق مربعين', def: 'a² − b².', ex: 'x² − 25' },
    { fr: 'Termes qui s’annulent', ar: 'حدود تلغي بعضها', def: '+ ab et − ab font 0.', ex: '5x − 5x = 0' },
    { fr: 'Développer', ar: 'نشر', def: 'Transformer un produit en somme.', ex: '(x + 1)(x − 1) = x² − 1' },
    { fr: 'Calcul mental', ar: 'حساب ذهني', def: 'Utiliser l’identité pour calculer vite.', ex: '19 × 21 = 400 − 1' },
    { fr: 'Moyenne de deux nombres', ar: 'معدل عددين', def: 'Le nombre au milieu.', ex: '50 pour 47 et 53' },
  ],
  prepare: [
    { q: '(6x)² = ?', ar: '(6x)² = ؟', options: [['36x²', ''], ['6x²', 'carre'], ['12x²', 'carre']] },
    { q: '7x − 7x = ?', ar: '7x − 7x = ؟', options: [['0', ''], ['14x', 'milieu']] },
    { q: 'Quel est le nombre au milieu de 28 et 32 ?', ar: 'ما العدد الذي في الوسط بين 28 و 32؟', options: [['30', ''], ['4', 'oubli']] },
  ],
  target: {
    task: 'Développer (a + b)(a − b) et l’utiliser pour calculer de tête.',
    ar: 'نشر (a + b)(a − b) واستعماله للحساب الذهني.',
    criteria: ['Je vérifie que c’est bien (a + b)(a − b) avec les mêmes a et b.', 'J’écris a² − b², sans terme du milieu.', 'J’élève les coefficients au carré.'],
    method: ['Repérer a et b.', 'Calculer a².', 'Calculer b².', 'Écrire a² − b².'],
  },
  retiens: [
    { title: 'L’identité', ar: 'المتطابقة', lines: ['(a + b)(a − b) = a² − b².', 'Pourquoi : a² − ab + ab − b², les termes en ab s’annulent.', '(2x + 3)(2x − 3) = 4x² − 9.'],
      check: { q: '(x + 9)(x − 9) = ?', ar: '(x + 9)(x − 9) = ؟', options: [['x² − 81', ''], ['x² + 81', 'signe'], ['x² − 18x − 81', 'milieu']] } },
    { title: 'Calcul mental', ar: 'الحساب الذهني', lines: ['48 × 52 = (50 − 2)(50 + 2).', '= 50² − 2² = 2 500 − 4 = 2 496.', 'On prend le nombre au milieu et l’écart.'],
      check: { q: '29 × 31 = ?', ar: '29 × 31 = ؟', options: [['899', ''], ['900', 'oubli'], ['901', 'signe']] },
      blanks: [
        { text: '(x + 8)(x − 8) = x² {0}.', answers: [0], code: 'signe' },
        { text: '(4x − 1)(4x + 1) = {0} − 1.', answers: [2], code: 'carre' },
        { text: '(x + 2)(x − 3) {0} une identité remarquable.', answers: [5], code: 'forme' },
      ],
      bank: ['− 64', '+ 64', '16x²', '4x²', 'est', 'n’est pas'] },
  ],
  example: {
    intro: 'Développer :', expr: '(5x + 2)(5x − 2)',
    methods: [
      { name: 'a² − b²', ar: 'a² − b²', steps: [
        { predict: { q: 'Est-ce bien (a + b)(a − b) ?', options: [['Oui : a = 5x, b = 2', ''], ['Non, il y a un + et un −', 'forme']] }, op: 'a, b', lines: ['(5x + 2)(5x − 2) = (5x)² − 2²'], why: 'Mêmes a et b, une somme et une différence.' },
        { predict: { q: '(5x)² = ?', options: [['25x²', ''], ['10x²', 'carre'], ['5x²', 'carre']] }, op: 'a²', lines: ['= 25x² − 2²'], why: '5 × 5 = 25.' },
        { predict: { q: 'Y a-t-il un terme en x ?', options: [['Non, + 10x − 10x = 0', ''], ['Oui, 10x', 'milieu']] }, op: 'b²', lines: ['= 25x² − 4'], why: 'Les termes en x s’annulent.' },
        { lines: ['(5x + 2)(5x − 2) = 25x² − 4'], why: 'Vérification avec x = 1 : 7 × 3 = 21 et 25 − 4 = 21.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(x + 6)(x − 6) = x² + 36', ar: '(x + 6)(x − 6) = x² + 36', truth: false, code: 'signe', why: 'c’est une différence : x² − 36.' },
    { claim: '(3x + 1)(3x − 1) = 9x² − 1', ar: '(3x + 1)(3x − 1) = 9x² − 1', truth: true, code: 'carre', why: '(3x)² − 1².' },
    { claim: '102 × 98 = 10 000', ar: '102 × 98 = 10 000', truth: false, code: 'oubli', why: '100² − 2² = 10 000 − 4 = 9 996.' },
  ],
  ensemble: {
    intro: 'Calculons de tête :', expr: '63 × 57',
    steps: [
      { type: 'num', q: 'A. Le nombre au milieu de 63 et 57 est…', ans: 60, traps: [[6, 'oubli']], hint: '(63 + 57) ÷ 2.' },
      { type: 'num', q: 'B. L’écart b (63 = 60 + b) est…', ans: 3, traps: [[6, 'forme']], hint: '63 − 60.' },
      { type: 'num', q: 'C. 63 × 57 = 60² − 3² = …', ans: 3591, traps: [[3600, 'oubli'], [3609, 'signe'], [3594, 'carre']], hint: '3 600 − 9.' },
    ],
  },
  practice: {
    prompt: 'Donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · (x + n)(x − n)', make(R) {
        const n = R.int(2, 15), sw = R.int(0, 1);
        return numQ({ expr: `(x ${sw ? '−' : '+'} ${n})(x ${sw ? '+' : '−'} ${n}) = x² − c`, label: 'c', ans: n * n, traps: [[2 * n, 'carre'], [-n * n, 'signe'], [n, 'carre']], hint: `c = ${n}².` });
      } },
      { label: 'Niveau 2 · (ax + n)(ax − n)', make(R) {
        const a = R.int(2, 9), n = R.int(1, 9), ask = R.pick(['a', 'c']);
        return numQ({ expr: `(${a}x + ${n})(${a}x − ${n}) = ${ask === 'a' ? 'a' : a * a}x² − ${ask === 'c' ? 'c' : n * n}`, label: ask, ans: ask === 'a' ? a * a : n * n,
          traps: ask === 'a' ? [[a, 'carre'], [2 * a, 'carre']] : [[2 * n, 'carre'], [-n * n, 'signe']], hint: ask === 'a' ? `(${a}x)² = ${a * a}x².` : `${n}² = ${n * n}.` });
      } },
      { label: 'Niveau 3 · Calcul mental', make(R) {
        const m = R.pick([20, 30, 40, 50, 60, 70, 80, 100]), d = R.int(1, m >= 100 ? 6 : 4);
        return numQ({ expr: `${m + d} × ${m - d}`, label: 'Résultat', ans: m * m - d * d, traps: [[m * m, 'oubli'], [m * m + d * d, 'signe'], [m * m - 2 * d, 'carre']], hint: `(${m} + ${d})(${m} − ${d}) = ${grp(m * m)} − ${d * d}.` });
      } },
    ],
  },
  life: {
    q: 'Une place carrée de côté 40 m est transformée en rectangle : 3 m de plus sur la longueur, 3 m de moins sur la largeur. Quelle est la nouvelle aire, en m² ?',
    ar: 'ساحة مربعة ضلعها 40 m تحولت إلى مستطيل: 3 m زيادة في الطول و 3 m نقصان في العرض. ما المساحة الجديدة بالمتر المربع؟',
    label: 'Aire', unit: 'm²', ans: 1591, traps: [[1600, 'oubli'], [1609, 'signe']],
    hint: '43 × 37 = 40² − 3².',
  },
  check: [
    { type: 'mcq', q: 'Lequel est une identité remarquable du type (a + b)(a − b) ?', ar: 'أيها من نوع (a + b)(a − b)؟', options: [['(2x + 7)(2x − 7)', ''], ['(2x + 7)(x − 7)', 'forme'], ['(2x + 7)(2x + 7)', 'forme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(1 − 4x)(1 + 4x) = ?', ar: '(1 − 4x)(1 + 4x) = ؟', options: [['1 − 16x²', ''], ['16x² − 1', 'signe'], ['1 − 4x²', 'carre']] },
  ],
  pass: 4,
  challenge: { text: 'Calcule de tête, sans poser : 1 005 × 995.', label: 'Résultat', ans: 999975,
    hint: '1 000² − 5² = 1 000 000 − 25.' },
  summary: [
    { text: 'Je développe (x + n)(x − n).', from: ['p0', 'ret0'] },
    { text: 'J’élève les coefficients au carré.', from: ['p1', 'c2'] },
    { text: 'Je calcule de tête avec a² − b².', from: ['p2', 'c3'] },
    { text: 'Je reconnais la forme (a + b)(a − b).', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
