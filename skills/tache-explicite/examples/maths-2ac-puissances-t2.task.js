/* TASK:BEGIN · the only block that changes from one task to another */
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Les puissances',
    tache: 2, total: 3,
    title: 'Les règles de calcul sur les puissances',
    titleAr: 'قواعد الحساب على القوى',
    objective: 'Écrire un produit, un quotient ou une puissance de puissance sous la forme aᵏ, avec des exposants entiers relatifs.',
    objectiveAr: 'كتابة جداء أو خارج أو قوة قوة على الشكل aᵏ، بأسس صحيحة نسبية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    produit: { fr: 'Pour un produit de même base, on ADDITIONNE les exposants : a³ × a⁴ = a⁷. On ne les multiplie pas.', ar: 'في جداء قوتين لهما نفس الأساس نجمع الأسس: a³ × a⁴ = a⁷. لا نضربها.' },
    puissance: { fr: 'Pour une puissance de puissance, on MULTIPLIE les exposants : (a³)⁴ = a¹².', ar: 'في قوة قوة نضرب الأسس: (a³)⁴ = a¹².' },
    quotient: { fr: 'Pour un quotient de même base, on SOUSTRAIT : a⁷ ÷ a³ = a⁴. On ne divise pas les exposants.', ar: 'في خارج قوتين لهما نفس الأساس نطرح الأسس: a⁷ ÷ a³ = a⁴. لا نقسمها.' },
    ordre: { fr: 'Dans un quotient, c’est l’exposant du haut moins celui du bas : a² ÷ a⁵ = a⁻³.', ar: 'في الخارج نطرح أس المقام من أس البسط: a² ÷ a⁵ = a⁻³.' },
    signe: { fr: 'Attention aux exposants négatifs : 3 − (−2) = 5, et −2 + 5 = 3.', ar: 'انتبه للأسس السالبة: 3 − (−2) = 5 و −2 + 5 = 3.' },
    negatif: { fr: 'a⁻ⁿ = 1/aⁿ : c’est l’inverse, pas un nombre négatif. 2⁻³ = 1/8.', ar: 'a⁻ⁿ = 1/aⁿ: إنه المقلوب وليس عددًا سالبًا. 2⁻³ = 1/8.' },
  },
  keywords: [
    { fr: 'Même base', ar: 'نفس الأساس', def: 'Les règles ne marchent qu’avec la même base.', ex: '5² × 5⁶' },
    { fr: 'Produit', ar: 'جداء', def: 'aᵐ × aⁿ = aᵐ⁺ⁿ.', ex: '2³ × 2⁴ = 2⁷' },
    { fr: 'Quotient', ar: 'خارج', def: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ.', ex: '7⁵ ÷ 7² = 7³' },
    { fr: 'Puissance de puissance', ar: 'قوة قوة', def: '(aᵐ)ⁿ = aᵐˣⁿ.', ex: '(3²)⁴ = 3⁸' },
    { fr: 'Exposant négatif', ar: 'أس سالب', def: 'a⁻ⁿ = 1/aⁿ.', ex: '10⁻² = 1/100' },
    { fr: 'Inverse', ar: 'مقلوب', def: 'Le nombre qui multiplié par a donne 1.', ex: 'l’inverse de 4 est 1/4' },
  ],
  prepare: [
    { q: '−3 + 7 = ?', ar: '−3 + 7 = ؟', options: [['4', ''], ['−10', 'signe'], ['10', 'signe']] },
    { q: '2 − (−5) = ?', ar: '2 − (−5) = ؟', options: [['7', ''], ['−3', 'signe']] },
    { q: '10⁻¹ = ?', ar: '10⁻¹ = ؟', options: [['0,1', ''], ['−10', 'negatif'], ['−0,1', 'negatif']] },
  ],
  target: {
    task: 'Réduire un produit, un quotient ou une puissance de puissance à une seule puissance aᵏ.',
    ar: 'اختزال جداء أو خارج أو قوة قوة في قوة واحدة aᵏ.',
    criteria: ['Je vérifie que la base est la même.', 'Produit : j’additionne ; quotient : je soustrais (haut − bas) ; puissance : je multiplie.', 'Je calcule les exposants avec leurs signes.'],
    method: ['Repérer l’opération : ×, ÷ ou ( )ⁿ.', 'Choisir la règle.', 'Calculer l’exposant avec les règles des relatifs.', 'Écrire aᵏ.'],
  },
  retiens: [
    { title: 'Produit et quotient', ar: 'الجداء والخارج', lines: ['aᵐ × aⁿ = aᵐ⁺ⁿ : 3² × 3⁵ = 3⁷.', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ : 3² ÷ 3⁵ = 3⁻³.', 'Pourquoi ? On compte les facteurs : 3² × 3⁵, c’est 2 + 5 facteurs 3.'],
      check: { q: '5⁴ × 5⁻⁶ = 5ᵏ. k = ?', ar: '5⁴ × 5⁻⁶ = 5ᵏ. k = ؟', options: [['−2', ''], ['−24', 'produit'], ['10', 'signe']] } },
    { title: 'Puissance de puissance', ar: 'قوة قوة', lines: ['(aᵐ)ⁿ = aᵐˣⁿ : (2³)² = 2⁶.', 'Pourquoi ? (2³)² = 2³ × 2³.', 'Et (ab)ⁿ = aⁿbⁿ.'],
      check: { q: '(7²)⁵ = 7ᵏ. k = ?', ar: '(7²)⁵ = 7ᵏ. k = ؟', options: [['10', ''], ['7', 'puissance'], ['32', 'puissance']] },
      blanks: [
        { text: 'a⁸ × a³ = a{0}.', answers: [0], code: 'produit' },
        { text: 'a⁸ ÷ a³ = a{0}.', answers: [2], code: 'quotient' },
        { text: '(a⁸)³ = a{0}.', answers: [1], code: 'puissance' },
      ],
      bank: ['¹¹', '²⁴', '⁵', '⁸'] },
  ],
  example: {
    intro: 'Écrire sous la forme 2ᵏ :', expr: '(2³)⁴ × 2⁻⁵ ÷ 2²',
    methods: [
      { name: 'Une règle à la fois', ar: 'قاعدة واحدة في كل مرة', steps: [
        { predict: { q: '(2³)⁴ = 2ᵏ. k = ?', options: [['12', ''], ['7', 'puissance']] }, op: '( )ⁿ', lines: ['= 2¹² × 2⁻⁵ ÷ 2²'], why: 'Puissance de puissance : 3 × 4 = 12.' },
        { predict: { q: '2¹² × 2⁻⁵ = 2ᵏ. k = ?', options: [['7', ''], ['17', 'signe'], ['−60', 'produit']] }, op: '×', lines: ['= 2⁷ ÷ 2²'], why: 'Produit : 12 + (−5) = 7.' },
        { op: '÷', lines: ['= 2⁵'], why: 'Quotient : 7 − 2 = 5.' },
        { lines: ['(2³)⁴ × 2⁻⁵ ÷ 2² = 2⁵ = 32'], why: 'Une seule puissance à la fin.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '4² × 4³ = 4⁶', ar: '4² × 4³ = 4⁶', truth: false, code: 'produit', why: '2 + 3 = 5 : 4⁵.' },
    { claim: '6⁹ ÷ 6³ = 6⁶', ar: '6⁹ ÷ 6³ = 6⁶', truth: true, code: 'quotient', why: '9 − 3 = 6.' },
    { claim: '(10²)³ = 10⁵', ar: '(10²)³ = 10⁵', truth: false, code: 'puissance', why: '2 × 3 = 6 : 10⁶.' },
  ],
  ensemble: {
    intro: 'Écrivons ensemble sous la forme 3ᵏ :', expr: '3⁴ × 3⁻⁷ ÷ (3²)³',
    steps: [
      { type: 'num', q: 'A. 3⁴ × 3⁻⁷ = 3ᵏ. k = …', ans: -3, traps: [[-28, 'produit'], [11, 'signe']], hint: '4 + (−7).' },
      { type: 'num', q: 'B. (3²)³ = 3ᵏ. k = …', ans: 6, traps: [[5, 'puissance'], [9, 'puissance']], hint: '2 × 3.' },
      { type: 'num', q: 'C. 3⁻³ ÷ 3⁶ = 3ᵏ. k = …', ans: -9, traps: [[3, 'signe'], [9, 'ordre'], [-0.5, 'quotient']], hint: '−3 − 6.' },
    ],
  },
  practice: {
    prompt: 'Donne l’exposant k.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Produits', make(R) {
        return retry(R => { const a = R.int(2, 9), m = nz(R, -6, 9), n = nz(R, -6, 9); if (m * n === m + n) return null;
          const traps = [[m * n, 'produit']]; if (m < 0 || n < 0) traps.push([Math.abs(m) + Math.abs(n), 'signe']);
          return numQ({ expr: `${a}${sup(m)} × ${a}${sup(n)} = ${a}ᵏ`, label: 'k', ans: m + n, traps, hint: 'Même base, produit : on additionne les exposants.' }); }, R);
      } },
      { label: 'Niveau 2 · Quotients', make(R) {
        return retry(R => { const a = R.int(2, 9), m = nz(R, -5, 9), n = nz(R, -5, 9); if (m === n) return null;
          const traps = [[n - m, 'ordre'], [m + n, 'quotient']]; if (n !== 0 && Number.isInteger(m / n) && m / n !== m - n) traps.push([m / n, 'quotient']);
          return numQ({ expr: `${a}${sup(m)} ÷ ${a}${sup(n)} = ${a}ᵏ`, label: 'k', ans: m - n, traps, hint: 'Exposant du haut moins exposant du bas.' }); }, R);
      } },
      { label: 'Niveau 3 · Puissances de puissances', make(R) {
        return retry(R => { const a = R.int(2, 9), m = nz(R, -4, 5), n = R.int(2, 4), p = nz(R, -6, 6); if (m * n === m + n) return null;
          return numQ({ expr: `(${a}${sup(m)})${sup(n)} × ${a}${sup(p)} = ${a}ᵏ`, label: 'k', ans: m * n + p, traps: [[m + n + p, 'puissance'], [m * n * p, 'produit']], hint: 'D’abord (aᵐ)ⁿ = aᵐˣⁿ, puis le produit.' }); }, R);
      } },
    ],
  },
  life: {
    q: 'Une mémoire contient 2¹⁰ dossiers, chacun avec 2⁶ fichiers. Le nombre de fichiers s’écrit 2ᵏ. Combien vaut k ?',
    ar: 'ذاكرة فيها 2¹⁰ مجلدًا، في كل منها 2⁶ ملفًا. عدد الملفات يُكتب 2ᵏ. كم يساوي k؟',
    label: 'k', ans: 16, traps: [[60, 'produit'], [4, 'quotient']],
    hint: '2¹⁰ × 2⁶ : même base, on additionne.',
  },
  check: [
    { type: 'mcq', q: 'Quelle égalité est juste ?', ar: 'أي مساواة صحيحة؟', options: [['a² × a³ = a⁵', ''], ['a² × a³ = a⁶', 'produit'], ['(a²)³ = a⁵', 'puissance']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '10⁻³ = ?', ar: '10⁻³ = ؟', options: [['0,001', ''], ['−1 000', 'negatif'], ['−30', 'produit']] },
  ],
  pass: 4,
  challenge: { text: 'Écris sous la forme 5ᵏ (25 = 5²).', expr: '25³ × 5⁻⁴ ÷ (5⁻²)⁻¹ = 5ᵏ', label: 'k', ans: 0,
    hint: '25³ = 5⁶ ; (5⁻²)⁻¹ = 5² ; 6 − 4 − 2.' },
  summary: [
    { text: 'J’additionne les exposants dans un produit.', from: ['p0', 'ret0'] },
    { text: 'Je soustrais dans un quotient (haut − bas).', from: ['p1', 'c2'] },
    { text: 'Je multiplie pour une puissance de puissance.', from: ['p2', 'c3'] },
    { text: 'Je sais que a⁻ⁿ = 1/aⁿ.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
