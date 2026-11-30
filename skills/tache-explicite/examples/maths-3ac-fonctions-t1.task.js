/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const sg = (x, nf) => x < 0 ? `(${nf(x, 2)})` : nf(x, 2);

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Fonctions linéaires et affines',
    tache: 1, total: 3,
    title: 'La fonction linéaire',
    titleAr: 'الدالة الخطية',
    objective: 'Calculer une image, un antécédent et le coefficient d’une fonction linéaire f(x) = ax.',
    objectiveAr: 'حساب صورة وسابق ومعامل دالة خطية f(x) = ax.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    image: { fr: 'L’image de x, c’est f(x) : on MULTIPLIE x par a.', ar: 'صورة x هي f(x): نضرب x في a.' },
    antecedent: { fr: 'L’antécédent de y : on cherche x tel que ax = y, donc x = y ÷ a.', ar: 'سابق y: نبحث عن x بحيث ax = y إذن x = y ÷ a.' },
    confond: { fr: 'Image ≠ antécédent : f(2) = 6 veut dire « 6 est l’image de 2 » et « 2 est un antécédent de 6 ».', ar: 'الصورة ≠ السابق: f(2) = 6 تعني «6 صورة 2» و«2 سابق 6».' },
    coef: { fr: 'Le coefficient a = f(x) ÷ x, pas x ÷ f(x).', ar: 'المعامل a = f(x) ÷ x وليس x ÷ f(x).' },
    signe: { fr: 'Attention aux signes : (−3) × 4 = −12.', ar: 'انتبه للإشارات: (−3) × 4 = −12.' },
  },
  keywords: [
    { fr: 'Fonction linéaire', ar: 'دالة خطية', def: 'f(x) = ax, a fixe.', ex: 'f(x) = 3x' },
    { fr: 'Coefficient a', ar: 'المعامل a', def: 'Le nombre qui multiplie x.', ex: 'a = 3' },
    { fr: 'Image', ar: 'صورة', def: 'f(x), le résultat.', ex: 'f(2) = 6' },
    { fr: 'Antécédent', ar: 'سابق', def: 'Le x de départ.', ex: '2 est un antécédent de 6' },
    { fr: 'Proportionnalité', ar: 'تناسبية', def: 'f(x) est proportionnel à x.', ex: 'coefficient a' },
    { fr: 'Droite par l’origine', ar: 'مستقيم يمر من الأصل', def: 'Sa représentation graphique.', ex: 'passe par O(0 ; 0)' },
  ],
  prepare: [
    { q: '(−4) × 2,5 = ?', ar: '(−4) × 2,5 = ؟', options: [['−10', ''], ['10', 'signe'], ['−1,5', 'image']] },
    { q: '3x = 18, donc x = …', ar: '3x = 18 إذن x = …', options: [['6', ''], ['54', 'antecedent']] },
    { q: 'f(x) = 5x. f(2) = ?', ar: 'f(x) = 5x. f(2) = ؟', options: [['10', ''], ['7', 'image'], ['0,4', 'antecedent']] },
  ],
  target: {
    task: 'Utiliser une fonction linéaire : images, antécédents, coefficient.',
    ar: 'استعمال دالة خطية: الصور والسوابق والمعامل.',
    criteria: ['Pour une image, je multiplie par a.', 'Pour un antécédent, je divise par a.', 'Pour le coefficient, je divise f(x) par x.'],
    method: ['Lire : image ou antécédent ?', 'Image : f(x) = a × x.', 'Antécédent : x = y ÷ a.', 'Coefficient : a = f(x) ÷ x.'],
  },
  retiens: [
    { title: 'Image et antécédent', ar: 'الصورة والسابق', lines: ['f(x) = −2x.', 'Image de 7 : f(7) = −14.', 'Antécédent de 10 : −2x = 10, x = −5.'],
      check: { q: 'f(x) = 4x. Antécédent de 28 ?', ar: 'f(x) = 4x. سابق 28؟', options: [['7', ''], ['112', 'confond'], ['24', 'antecedent']] } },
    { title: 'Le coefficient', ar: 'المعامل', lines: ['f est linéaire et f(5) = 15.', 'a = 15 ÷ 5 = 3.', 'Donc f(x) = 3x.'],
      check: { q: 'f linéaire, f(4) = −6. a = ?', ar: 'f خطية و f(4) = −6. a = ؟', options: [['−1,5', ''], ['−0,67', 'coef'], ['1,5', 'signe']] },
      blanks: [
        { text: 'Pour l’image, je {0} x par a.', answers: [0], code: 'image' },
        { text: 'Pour l’antécédent, je {0} par a.', answers: [3], code: 'antecedent' },
        { text: 'a = f(x) ÷ {0}.', answers: [4], code: 'coef' },
      ],
      bank: ['multiplie', 'additionne', 'f(x)', 'divise', 'x'] },
  ],
  example: {
    intro: 'f est linéaire et f(−2) = 7. Calculer :', expr: 'a, puis f(6), puis l’antécédent de −21',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة بخطوة', steps: [
        { predict: { q: 'a = ?', options: [['7 ÷ (−2) = −3,5', ''], ['(−2) ÷ 7', 'coef'], ['3,5', 'signe']] }, op: 'a', lines: ['a = −3,5, f(x) = −3,5x'], why: 'a = f(x) ÷ x.' },
        { predict: { q: 'f(6) = ?', options: [['−21', ''], ['2,5', 'image']] }, op: 'image', lines: ['f(6) = −3,5 × 6 = −21'], why: 'On multiplie.' },
        { op: 'antécédent', lines: ['−3,5x = −21, x = 6'], why: 'On divise : −21 ÷ (−3,5) = 6.' },
        { lines: ['a = −3,5 ; f(6) = −21 ; l’antécédent de −21 est 6.'], why: 'Image et antécédent vont ensemble.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'f(x) = 3x : l’image de 12 est 4.', ar: 'f(x) = 3x: صورة 12 هي 4.', truth: false, code: 'confond', why: 'f(12) = 36 ; 4 est l’antécédent de 12.' },
    { claim: 'f(x) = −5x : f(−2) = 10.', ar: 'f(x) = −5x: f(−2) = 10.', truth: true, code: 'signe', why: '(−5) × (−2) = 10.' },
    { claim: 'f linéaire avec f(3) = 12 : a = 0,25.', ar: 'f خطية مع f(3) = 12: a = 0,25.', truth: false, code: 'coef', why: 'a = 12 ÷ 3 = 4.' },
  ],
  ensemble: {
    intro: 'f(x) = 1,2x (prix en DH de x crayons). Calculons :', expr: 'f(x) = 1,2x',
    steps: [
      { type: 'num', q: 'A. f(15) = …', ans: 18, traps: [[12.5, 'antecedent'], [16.2, 'image']], hint: '1,2 × 15.' },
      { type: 'num', q: 'B. Antécédent de 30 = …', ans: 25, traps: [[36, 'confond']], hint: '30 ÷ 1,2.' },
      { type: 'mcq', q: 'C. 25 crayons coûtent…', options: [['30 DH', ''], ['36 DH', 'confond']] },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouvelle fonction',
    levels: [
      { label: 'Niveau 1 · Image', make(R) {
        const a = R.pick([-5, -4, -3, -2, -1.5, 0.5, 1.5, 2, 2.5, 3, 4, 6]), x = R.int(-9, 9); if (!x || x === 1) return this.make(R);
        return numQ({ text: `f(x) = ${R.nf(a, 2)}x. Calcule f(${R.nf(x, 2)}).`, label: `f(${R.nf(x, 2)})`, ans: r2(a * x), traps: [[r2(a + x), 'image'], [r2(-a * x), 'signe'], [r2(x / a), 'confond']], hint: `${R.nf(a, 2)} × ${sg(x, R.nf)}.` });
      } },
      { label: 'Niveau 2 · Antécédent', make(R) {
        const a = R.pick([-5, -4, -3, -2, 2, 2.5, 3, 4, 5, 6]), x = R.int(-12, 12); if (!x || x === 1 || a * x === x) return this.make(R);
        const y = a * x;
        return numQ({ text: `f(x) = ${R.nf(a, 2)}x. Trouve l’antécédent de ${R.nf(y, 2)}.`, label: 'x', ans: x, traps: [[r2(a * y), 'confond'], [r2(y - a), 'antecedent'], [-x, 'signe']], hint: `x = ${R.nf(y, 2)} ÷ ${sg(a, R.nf)}.` });
      } },
      { label: 'Niveau 3 · Coefficient', make(R) {
        const a = R.pick([-4, -2.5, -2, -1.5, 0.5, 1.5, 2, 3, 4, 7]), x = R.int(-8, 10); if (!x || x === 1 || x === -1 || Math.abs(a) === 1) return this.make(R);
        return numQ({ text: `f est linéaire et f(${R.nf(x, 2)}) = ${R.nf(a * x, 2)}. Calcule a.`, label: 'a', ans: a, traps: [[r2(x / (a * x)), 'coef'], [-a, 'signe'], [r2(a * x * x), 'image']], hint: `a = ${R.nf(a * x, 2)} ÷ ${sg(x, R.nf)}.` });
      } },
    ],
  },
  life: {
    q: 'Un taxi compte 4 DH par km, sans prise en charge : f(x) = 4x. Une course a coûté 38 DH. Combien de km ?',
    ar: 'سيارة أجرة تحسب 4 دراهم لكل كيلومتر بدون ثمن الركوب: f(x) = 4x. كلفت رحلة 38 درهمًا. كم كيلومترًا؟',
    label: 'Distance', unit: 'km', ans: 9.5, traps: [[152, 'confond'], [34, 'antecedent']],
    hint: '38 ÷ 4.',
  },
  check: [
    { type: 'mcq', q: 'Laquelle est une fonction linéaire ?', ar: 'أيها دالة خطية؟', options: [['f(x) = −0,7x', ''], ['f(x) = 2x + 1', 'image'], ['f(x) = x²', 'image']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'f(5) = −20 veut dire…', ar: 'f(5) = −20 تعني…', options: [['−20 est l’image de 5', ''], ['5 est l’image de −20', 'confond']] },
  ],
  pass: 4,
  challenge: { text: 'f est linéaire, f(3) = 7,5. Calcule f(8) sans calculer a d’abord (proportionnalité !).', label: 'f(8)', ans: 20,
    hint: 'f(8) = 7,5 × 8 ÷ 3.' },
  summary: [
    { text: 'Je calcule une image.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un antécédent.', from: ['p1', 'c2'] },
    { text: 'Je trouve le coefficient.', from: ['p2', 'c3'] },
    { text: 'Je distingue image et antécédent.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
