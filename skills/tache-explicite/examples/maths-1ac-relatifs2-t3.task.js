/* TASK:BEGIN · the only block that changes from one task to another */
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const r9 = x => Math.round(x * 1e9) / 1e9;
const big = x => nf(x, 9).replace(/\B(?=(\d{3})+(?!\d))(?![^,]*$)/g, ' ');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Relatifs : soustraire, multiplier',
    tache: 3, total: 3,
    title: 'Les puissances de 10',
    titleAr: 'قوى العدد 10',
    objective: 'Écrire 10ⁿ et 10⁻ⁿ en nombre décimal, et multiplier un décimal par une puissance de 10.',
    objectiveAr: 'كتابة 10ⁿ و 10⁻ⁿ عددًا عشريًا، وضرب عدد عشري في قوة للعدد 10.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    produit: { fr: '10ⁿ n’est pas 10 × n : 10³ = 10 × 10 × 10 = 1 000, pas 30.', ar: '10ⁿ ليس 10 × n: 10³ = 10 × 10 × 10 = 1 000 وليس 30.' },
    zeros: { fr: '10ⁿ s’écrit 1 suivi de n zéros : 10⁴ = 10 000 (4 zéros).', ar: '10ⁿ يُكتب 1 متبوعًا بـ n صفرًا: 10⁴ = 10 000 (4 أصفار).' },
    negatif: { fr: '10⁻ⁿ n’est pas négatif : c’est 1 divisé par 10ⁿ. 10⁻² = 0,01.', ar: '10⁻ⁿ ليس سالبًا: إنه 1 مقسوم على 10ⁿ. 10⁻² = 0,01.' },
    rang: { fr: '10⁻ⁿ a le chiffre 1 au n-ième rang après la virgule : 10⁻³ = 0,001.', ar: '10⁻ⁿ فيه الرقم 1 في المرتبة n بعد الفاصلة: 10⁻³ = 0,001.' },
    sens: { fr: '× 10ⁿ décale la virgule de n rangs vers la droite ; × 10⁻ⁿ vers la gauche.', ar: '× 10ⁿ يزيح الفاصلة n مراتب نحو اليمين، و × 10⁻ⁿ نحو اليسار في الكتابة الفرنسية.' },
  },
  keywords: [
    { fr: 'Puissance de 10', ar: 'قوة العدد 10', def: '10ⁿ = 10 × 10 × … × 10 (n fois).', ex: '10³ = 1 000' },
    { fr: 'Exposant', ar: 'أس', def: 'Le petit nombre en haut.', ex: '3 dans 10³' },
    { fr: 'Exposant négatif', ar: 'أس سالب', def: '10⁻ⁿ = 1 ÷ 10ⁿ.', ex: '10⁻² = 0,01' },
    { fr: '10⁰', ar: '10⁰', def: 'Par convention 10⁰ = 1.', ex: '10⁰ = 1' },
    { fr: 'Décaler la virgule', ar: 'إزاحة الفاصلة', def: 'Multiplier par 10ⁿ : n rangs.', ex: '3,2 × 10² = 320' },
    { fr: 'Rang', ar: 'مرتبة', def: 'La place d’un chiffre.', ex: 'centièmes : 2e rang après la virgule' },
  ],
  prepare: [
    { q: '10 × 10 × 10 = ?', ar: '10 × 10 × 10 = ؟', options: [['1 000', ''], ['30', 'produit'], ['100', 'zeros']] },
    { q: '1 ÷ 100 = ?', ar: '1 ÷ 100 = ؟', options: [['0,01', ''], ['−100', 'negatif'], ['0,1', 'rang']] },
    { q: '4,7 × 100 = ?', ar: '4,7 × 100 = ؟', options: [['470', ''], ['0,047', 'sens'], ['4,700', 'zeros']] },
  ],
  target: {
    task: 'Calculer avec les puissances de 10.',
    ar: 'الحساب بقوى العدد 10.',
    criteria: ['10ⁿ : un 1 suivi de n zéros.', '10⁻ⁿ : un 1 au n-ième rang après la virgule.', '× 10ⁿ : la virgule va de n rangs vers la droite ; × 10⁻ⁿ : vers la gauche.'],
    method: ['Regarder le signe de l’exposant.', 'Compter les rangs : n.', 'Décaler la virgule dans le bon sens.', 'Ajouter des zéros si besoin.'],
  },
  retiens: [
    { title: '10ⁿ et 10⁻ⁿ', ar: '10ⁿ و 10⁻ⁿ', lines: ['10⁵ = 100 000 (5 zéros).', '10⁻⁴ = 0,0001 (le 1 au 4e rang après la virgule).', '10⁰ = 1.'],
      check: { q: '10⁶ = ?', ar: '10⁶ = ؟', options: [['1 000 000', ''], ['60', 'produit'], ['100 000', 'zeros']] } },
    { title: 'Multiplier par 10ⁿ', ar: 'الضرب في 10ⁿ', lines: ['2,35 × 10² = 235.', '2,35 × 10⁻² = 0,0235.', 'n > 0 : vers la droite ; n < 0 : vers la gauche.'],
      check: { q: '56 × 10⁻³ = ?', ar: '56 × 10⁻³ = ؟', options: [['0,056', ''], ['56 000', 'sens'], ['−56 000', 'negatif']] },
      blanks: [
        { text: '10⁻¹ = {0}.', answers: [0], code: 'negatif' },
        { text: '10³ = {0}.', answers: [2], code: 'produit' },
        { text: '7 × 10² = {0}.', answers: [4], code: 'sens' },
      ],
      bank: ['0,1', '−10', '1 000', '30', '700', '0,07'] },
  ],
  example: {
    intro: 'Calculer :', expr: '0,8 × 10⁴',
    methods: [
      { name: 'Décaler la virgule', ar: 'إزاحة الفاصلة', steps: [
        { predict: { q: 'Exposant positif : la virgule va…', options: [['vers la droite', ''], ['vers la gauche', 'sens']] }, op: 'sens', lines: ['× 10⁴ : le nombre devient plus grand'], why: '10⁴ = 10 000.' },
        { predict: { q: 'De combien de rangs ?', options: [['4', ''], ['40', 'produit']] }, op: '4 rangs', lines: ['0,8 → 8 → 80 → 800 → 8 000'], why: 'On ajoute des zéros quand il manque des chiffres.' },
        { lines: ['0,8 × 10⁴ = 8 000'], why: 'Vérification : 0,8 × 10 000 = 8 000.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '10⁵ = 50', ar: '10⁵ = 50', truth: false, code: 'produit', why: '10⁵ = 100 000.' },
    { claim: '10⁻³ = 0,001', ar: '10⁻³ = 0,001', truth: true, code: 'rang', why: '1 au 3e rang après la virgule.' },
    { claim: '10⁻² = −100', ar: '10⁻² = −100', truth: false, code: 'negatif', why: '10⁻² = 1 ÷ 100 = 0,01.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '325 × 10⁻⁵',
    steps: [
      { type: 'mcq', q: 'A. La virgule va…', options: [['vers la gauche', ''], ['vers la droite', 'sens']] },
      { type: 'num', q: 'B. De combien de rangs ?', ans: 5, traps: [[3, 'rang']], hint: 'L’exposant est −5.' },
      { type: 'num', q: 'C. 325 × 10⁻⁵ = …', ans: 0.00325, traps: [[32500000, 'sens'], [0.0325, 'rang'], [-32500000, 'negatif']], hint: '325 → 32,5 → 3,25 → 0,325 → 0,0325 → 0,00325.' },
    ],
  },
  practice: {
    prompt: 'Écris le résultat en nombre décimal.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · 10ⁿ', make(R) {
        const n = R.int(2, 7);
        return numQ({ expr: `10${sup(n)}`, ans: 10 ** n, traps: [[10 * n, 'produit'], [10 ** (n - 1), 'zeros'], [10 ** (n + 1), 'zeros']], hint: `Un 1 suivi de ${n} zéros.` });
      } },
      { label: 'Niveau 2 · 10⁻ⁿ', make(R) {
        const n = R.int(1, 5), v = r9(10 ** -n);
        return numQ({ expr: `10${sup(-n)}`, ans: v, traps: [[-(10 ** n), 'negatif'], [r9(v * 10), 'rang'], [r9(v / 10), 'rang']], hint: `Le 1 est au rang ${n} après la virgule.` });
      } },
      { label: 'Niveau 3 · Un décimal × 10ⁿ', make(R) {
        const a = R.int(1, 999) / R.pick([1, 10, 100]), n = R.pick([-4, -3, -2, -1, 1, 2, 3, 4]), v = r9(a * 10 ** n);
        return numQ({ expr: `${nf(a, 6)} × 10${sup(n)}`, ans: v, traps: [[r9(a * 10 ** -n), 'sens'], [r9(a * 10 * n), 'produit'], [r9(v * 10), 'rang']], hint: n > 0 ? `${n} rangs vers la droite.` : `${-n} rangs vers la gauche.` });
      } },
    ],
  },
  life: {
    q: 'Une bactérie mesure environ 2 × 10⁻³ mm. Écris cette longueur en nombre décimal, en mm.',
    ar: 'طول بكتيريا حوالي 2 × 10⁻³ mm. اكتب هذا الطول عددًا عشريًا بالمليمتر.',
    label: 'Longueur', unit: 'mm', ans: 0.002, traps: [[2000, 'sens'], [-2000, 'negatif'], [0.02, 'rang']],
    hint: '2 ÷ 1 000.',
  },
  check: [
    { type: 'mcq', q: '10⁰ = ?', ar: '10⁰ = ؟', options: [['1', ''], ['0', 'produit'], ['10', 'zeros']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '0,045 = 45 × 10ⁿ. n = ?', ar: '0,045 = 45 × 10ⁿ. n = ؟', options: [['−3', ''], ['3', 'sens'], ['−2', 'rang']] },
  ],
  pass: 4,
  challenge: { text: 'Calcule 10³ × 10⁻⁵ en nombre décimal.', label: 'Résultat', ans: 0.01,
    hint: '1 000 × 0,000 01.' },
  summary: [
    { text: 'J’écris 10ⁿ en nombre décimal.', from: ['p0', 'ret0'] },
    { text: 'J’écris 10⁻ⁿ en nombre décimal.', from: ['p1', 'c2'] },
    { text: 'Je multiplie par une puissance de 10.', from: ['p2', 'c3'] },
    { text: 'Je sais que 10⁰ = 1.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
