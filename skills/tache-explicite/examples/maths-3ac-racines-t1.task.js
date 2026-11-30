/* TASK:BEGIN · the only block that changes from one task to another */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const r6 = x => Math.round(x * 1e6) / 1e6;
const fs = (n, d) => d === 1 ? String(n) : `${n}/${d}`;
const retry = (make, R) => { for (;;) { const q = make(R); if (q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Les racines carrées',
    tache: 1, total: 3,
    title: 'Calculer la racine carrée d’un nombre positif',
    titleAr: 'حساب الجذر المربع لعدد موجب',
    objective: 'Trouver √a quand a est un carré : un entier, une fraction ou un décimal, sans calculatrice.',
    objectiveAr: 'إيجاد √a عندما يكون a مربعًا: عددًا صحيحًا أو كسرًا أو عددًا عشريًا، دون آلة حاسبة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    moitie: { fr: 'La racine carrée n’est pas la moitié : √36 = 6, car 6 × 6 = 36. Ce n’est pas 36 ÷ 2.', ar: 'الجذر المربع ليس النصف: √36 = 6 لأن 6 × 6 = 36، وليس 36 ÷ 2.' },
    carre: { fr: 'Tu as calculé le carré, pas la racine. √a est le nombre positif dont le carré vaut a.', ar: 'حسبت المربع لا الجذر. √a هو العدد الموجب الذي مربعه a.' },
    signe: { fr: 'Une racine carrée est toujours positive ou nulle : √((−7)²) = √49 = 7.', ar: 'الجذر المربع دائمًا موجب أو منعدم: √((−7)²) = √49 = 7.' },
    fraction: { fr: 'Pour une fraction, on prend la racine du numérateur ET du dénominateur : √(9/16) = 3/4.', ar: 'في الكسر نأخذ جذر البسط وجذر المقام معًا: √(9/16) = 3/4.' },
    decimal: { fr: 'Attention à la virgule : 0,3 × 0,3 = 0,09, donc √0,09 = 0,3 et non 0,03.', ar: 'انتبه للفاصلة: 0,3 × 0,3 = 0,09، إذن √0,09 = 0,3 وليس 0,03.' },
    negatif: { fr: 'Un carré n’est jamais négatif. √(−9) n’existe pas dans les nombres réels.', ar: 'المربع لا يكون سالبًا أبدًا. √(−9) غير موجود في الأعداد الحقيقية.' },
  },
  keywords: [
    { fr: 'Carré d’un nombre', ar: 'مربع عدد', def: 'Le nombre multiplié par lui-même.', ex: '7² = 49' },
    { fr: 'Racine carrée', ar: 'جذر مربع', def: 'Pour a ≥ 0, √a est le nombre positif dont le carré est a.', ex: '√49 = 7' },
    { fr: 'Radical', ar: 'علامة الجذر', def: 'Le symbole √.', ex: '√25' },
    { fr: 'Carré parfait', ar: 'مربع كامل', def: 'Un entier qui est le carré d’un entier.', ex: '1, 4, 9, 16, 25…' },
    { fr: 'Positif ou nul', ar: 'موجب أو منعدم', def: 'Une racine carrée ne peut pas être négative.', ex: '√0 = 0' },
    { fr: 'Nombre réel', ar: 'عدد حقيقي', def: 'Tous les nombres de la droite graduée.', ex: '√2 est réel' },
  ],
  prepare: [
    { q: 'Calcule 12².', ar: 'احسب 12².', options: [['144', ''], ['24', 'moitie'], ['122', 'carre']] },
    { q: 'Calcule (−5)².', ar: 'احسب (−5)².', options: [['25', ''], ['−25', 'signe'], ['−10', 'moitie']] },
    { q: 'Calcule 0,4².', ar: 'احسب 0,4².', options: [['0,16', ''], ['1,6', 'decimal'], ['0,8', 'moitie']] },
  ],
  target: {
    task: 'Calculer la racine carrée d’un carré : entier, fraction, décimal.',
    ar: 'حساب الجذر المربع لمربع: عدد صحيح أو كسر أو عدد عشري.',
    criteria: ['Je cherche le nombre positif dont le carré est sous le radical.', 'Pour une fraction, je prends la racine en haut et en bas.', 'Je vérifie en élevant ma réponse au carré.'],
    method: ['Lire le nombre sous le radical (le calculer s’il le faut).', 'Chercher le nombre positif qui, multiplié par lui-même, le donne.', 'Fraction : racine du numérateur, racine du dénominateur.', 'Vérifier : réponse² = nombre de départ.'],
  },
  retiens: [
    { title: 'Définition', ar: 'تعريف', lines: ['Pour a ≥ 0, √a est le nombre positif dont le carré est a.', '(√a)² = a et √(a²) = a si a ≥ 0.', '√ d’un nombre négatif n’existe pas.'],
      check: { q: 'Combien vaut √81 ?', ar: 'كم يساوي √81؟', options: [['9', ''], ['40,5', 'moitie'], ['−9', 'signe']] } },
    { title: 'Fractions et décimaux', ar: 'الكسور والأعداد العشرية', lines: ['√(a/b) = √a / √b : √(25/49) = 5/7.', 'Un décimal : on pense en fraction. 0,36 = 36/100, donc √0,36 = 6/10 = 0,6.', 'On vérifie toujours : 0,6² = 0,36.'],
      check: { q: 'Combien vaut √(4/25) ?', ar: 'كم يساوي √(4/25)؟', options: [['2/5', ''], ['4/5', 'fraction'], ['2/25', 'fraction']] },
      blanks: [
        { text: '√64 = 8, car {0}.', answers: [0], code: 'moitie' },
        { text: '√0,01 = {0}.', answers: [2], code: 'decimal' },
        { text: '√((−3)²) = {0}.', answers: [4], code: 'signe' },
      ],
      bank: ['8 × 8 = 64', '64 ÷ 2 = 32', '0,1', '0,001', '3', '−3'] },
  ],
  example: {
    intro: 'Calculer :', expr: '√0,49',
    methods: [
      { name: 'En fraction', ar: 'بالكسر', steps: [
        { predict: { q: 'Écris 0,49 en fraction.', options: [['49/100', ''], ['49/10', 'decimal']] }, op: 'fraction', lines: ['√0,49 = √(49/100)'], why: 'Deux chiffres après la virgule : des centièmes.' },
        { predict: { q: '√(49/100) = ?', options: [['7/10', ''], ['49/10', 'fraction'], ['7/100', 'fraction']] }, op: '√ haut · √ bas', lines: ['= √49 / √100 = 7/10'], why: '7² = 49 et 10² = 100.' },
        { lines: ['√0,49 = 0,7'], why: 'Vérification : 0,7 × 0,7 = 0,49.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '√100 = 50', ar: '√100 = 50', truth: false, code: 'moitie', why: '10 × 10 = 100, donc √100 = 10.' },
    { claim: '√((−6)²) = 6', ar: '√((−6)²) = 6', truth: true, code: 'signe', why: '(−6)² = 36 et √36 = 6 : une racine est positive.' },
    { claim: '√0,04 = 0,02', ar: '√0,04 = 0,02', truth: false, code: 'decimal', why: '0,2 × 0,2 = 0,04, donc √0,04 = 0,2.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '√(144/9)',
    steps: [
      { type: 'mcq', q: 'A. On peut écrire…', options: [['√144 / √9', ''], ['144 / √9', 'fraction'], ['√144 / 9', 'fraction']] },
      { type: 'num', q: 'B. √144 = …', ans: 12, traps: [[72, 'moitie']], hint: 'Quel nombre multiplié par lui-même donne 144 ?' },
      { type: 'num', q: 'C. √(144/9) = 12/3 = …', ans: 4, traps: [[16, 'carre'], [12 / 9, 'fraction']], hint: '√9 = 3, puis 12 ÷ 3.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris un entier, une fraction (3/4) ou un décimal (0,7).', newLabel: 'Nouvelle racine',
    levels: [
      { label: 'Niveau 1 · Carrés parfaits', make(R) {
        const n = R.int(2, 20);
        return numQ({ expr: `√${n * n}`, ans: n, traps: [[n * n / 2, 'moitie'], [n ** 4, 'carre'], [-n, 'signe']], hint: `Quel nombre multiplié par lui-même donne ${n * n} ?` });
      } },
      { label: 'Niveau 2 · Fractions', make(R) {
        return retry(R => { let a, b; do { a = R.int(1, 12); b = R.int(2, 12); } while (gcd(a, b) !== 1);
          return numQ({ expr: `√(${a * a}/${b * b})`, ans: a / b, ansText: fs(a, b), traps: [[a * a / b, 'fraction'], [a / (b * b), 'fraction'], [a * a / (2 * b * b), 'moitie']], hint: 'La racine du numérateur, puis celle du dénominateur.' }); }, R);
      } },
      { label: 'Niveau 3 · Décimaux et signes', make(R) {
        if (R.int(0, 2) === 0) { const n = R.int(2, 15); return numQ({ expr: `√((−${n})²)`, ans: n, traps: [[-n, 'signe'], [n * n, 'carre']], hint: 'Calcule d’abord le carré : il est positif.' }); }
        const k = R.pick([1, 2]); let n; do n = k === 1 ? R.int(1, 19) : R.int(11, 30); while (n % 10 === 0); const x = n / 10 ** k;
        return numQ({ expr: `√${nf(r6(x * x), 6)}`, ans: r6(x), traps: [[r6(x / 10), 'decimal'], [r6(x * x / 2), 'moitie'], [r6(x * 10), 'decimal']], hint: 'Écris le décimal en fraction : centièmes, ou dix-millièmes.' });
      } },
    ],
  },
  life: {
    q: 'Un jardin carré à Ifrane a une aire de 196 m². Quelle est la longueur de son côté ?',
    ar: 'حديقة مربعة في إفران مساحتها 196 m². ما طول ضلعها؟',
    label: 'Côté', unit: 'm', ans: 14, traps: [[98, 'moitie'], [49, 'moitie']],
    hint: 'Côté × côté = 196.',
  },
  check: [
    { type: 'mcq', q: 'Lequel n’existe pas ?', ar: 'أيها غير موجود؟', options: [['√(−16)', ''], ['√0', 'negatif'], ['√((−4)²)', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(√13)² = ?', ar: '(√13)² = ؟', options: [['13', ''], ['169', 'carre'], ['6,5', 'moitie']] },
  ],
  pass: 4,
  challenge: { text: 'Deux racines à calculer, puis une somme.', expr: '√2,25 + √0,0025', ans: 1.55,
    hint: '1,5² = 2,25 et 0,05² = 0,0025.' },
  summary: [
    { text: 'Je calcule la racine d’un carré parfait.', from: ['p0', 'ret0'] },
    { text: 'Je prends la racine en haut et en bas d’une fraction.', from: ['p1', 'c2'] },
    { text: 'Je calcule la racine d’un décimal.', from: ['p2', 'c3'] },
    { text: 'Je sais qu’une racine est positive ou nulle.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
