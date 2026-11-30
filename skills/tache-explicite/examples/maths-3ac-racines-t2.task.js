/* TASK:BEGIN · the only block that changes from one task to another */
const FREE = [2, 3, 5, 6, 7, 10, 11];   // radicands with no square factor
const r6 = x => Math.round(x * 1e6) / 1e6;
const retry = (make, R) => { for (;;) { const q = make(R); if (q.traps.length) return q; } };
// √(k²·m) = a√m : the student gives a
function mkS(k, m, hint) {
  const N = k * k * m, traps = [[k * k, 'facteur'], [N / m / 2, 'moitie']];
  for (let d = 2; d < k; d++) if (k % d === 0) traps.push([d, 'max']);       // a square factor that is not the biggest
  return numQ({ expr: `√${N} = a√${m}`, label: 'a', ans: k, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Les racines carrées',
    tache: 2, total: 3,
    title: 'Produit, quotient et simplification de racines',
    titleAr: 'جداء وخارج واختزال الجذور',
    objective: 'Utiliser √a × √b = √(ab) et √a / √b = √(a/b) pour calculer et écrire une racine sous la forme a√m.',
    objectiveAr: 'استعمال √a × √b = √(ab) و √a / √b = √(a/b) للحساب وكتابة جذر على شكل a√m.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    facteur: { fr: 'Tu as sorti le carré sans prendre sa racine : √(36 × 2) = √36 × √2 = 6√2, pas 36√2.', ar: 'أخرجت المربع دون أخذ جذره: √(36 × 2) = √36 × √2 = 6√2 وليس 36√2.' },
    max: { fr: 'Cherche le PLUS GRAND carré qui divise le nombre. √72 = √(36 × 2) = 6√2. Avec 4 ou 9, il reste encore un carré sous le radical.', ar: 'ابحث عن أكبر مربع يقسم العدد. √72 = √(36 × 2) = 6√2. مع 4 أو 9 يبقى مربع تحت الجذر.' },
    moitie: { fr: 'La racine n’est pas la moitié : √16 = 4, car 4 × 4 = 16.', ar: 'الجذر ليس النصف: √16 = 4 لأن 4 × 4 = 16.' },
    somme: { fr: '√a × √b = √(a × b), pas √(a + b). Et √(a + b) n’est pas √a + √b : √(9 + 16) = 5, alors que √9 + √16 = 7.', ar: '√a × √b = √(a × b) وليس √(a + b). و √(a + b) لا يساوي √a + √b: √(9 + 16) = 5 بينما √9 + √16 = 7.' },
    racine: { fr: 'Tu as oublié de prendre la racine à la fin : √(75/3) = √25 = 5.', ar: 'نسيت أخذ الجذر في الأخير: √(75/3) = √25 = 5.' },
    carre: { fr: 'Revois les carrés parfaits : 4, 9, 16, 25, 36, 49, 64, 81, 100…', ar: 'راجع المربعات الكاملة: 4، 9، 16، 25، 36، 49، 64، 81، 100…' },
  },
  keywords: [
    { fr: 'Produit de racines', ar: 'جداء جذور', def: '√a × √b = √(a × b), pour a, b ≥ 0.', ex: '√2 × √8 = √16 = 4' },
    { fr: 'Quotient de racines', ar: 'خارج جذور', def: '√a / √b = √(a/b), pour a ≥ 0 et b > 0.', ex: '√50 / √2 = √25 = 5' },
    { fr: 'Plus grand carré', ar: 'أكبر مربع', def: 'Le plus grand carré parfait qui divise le nombre.', ex: '36 pour 72' },
    { fr: 'Forme a√m', ar: 'الشكل a√m', def: 'Un entier devant, le plus petit entier possible sous le radical.', ex: '√50 = 5√2' },
    { fr: 'Facteur', ar: 'عامل', def: 'Chaque nombre d’un produit.', ex: '72 = 36 × 2' },
    { fr: 'Simplifier', ar: 'اختزال', def: 'Écrire plus simplement, sans changer la valeur.', ex: '√12 = 2√3' },
  ],
  prepare: [
    { q: 'Quel est le plus grand carré parfait qui divise 48 ?', ar: 'ما أكبر مربع كامل يقسم 48؟', options: [['16', ''], ['4', 'max'], ['24', 'moitie']] },
    { q: 'Combien vaut √49 ?', ar: 'كم يساوي √49؟', options: [['7', ''], ['24,5', 'moitie']] },
    { q: '√9 + √16 = ?', ar: '√9 + √16 = ؟', options: [['7', ''], ['5', 'somme'], ['25', 'carre']] },
  ],
  target: {
    task: 'Calculer un produit ou un quotient de racines, et écrire une racine sous la forme a√m.',
    ar: 'حساب جداء أو خارج جذور، وكتابة جذر على الشكل a√m.',
    criteria: ['Je regroupe sous un seul radical : √a × √b = √(ab).', 'Je cherche le plus grand carré qui divise le nombre.', 'Je n’oublie pas de prendre sa racine.'],
    method: ['Produit ou quotient : tout mettre sous un seul radical.', 'Écrire le nombre comme (plus grand carré) × (reste).', 'Séparer : √(carré) × √(reste).', 'Calculer √(carré) et l’écrire devant.'],
  },
  retiens: [
    { title: 'Produit et quotient', ar: 'الجداء والخارج', lines: ['√a × √b = √(a × b).', '√a / √b = √(a / b).', 'Mais √(a + b) n’est pas √a + √b.'],
      check: { q: '√3 × √12 = ?', ar: '√3 × √12 = ؟', options: [['6', ''], ['√15', 'somme'], ['36', 'racine']] } },
    { title: 'Simplifier une racine', ar: 'اختزال جذر', lines: ['On écrit le nombre comme le plus grand carré fois un reste : 50 = 25 × 2.', '√50 = √25 × √2 = 5√2.', 'Sous le radical, il ne reste plus aucun carré.'],
      check: { q: '√45 = ?', ar: '√45 = ؟', options: [['3√5', ''], ['9√5', 'facteur'], ['5√3', 'carre']] },
      blanks: [
        { text: 'Pour simplifier √98, j’écris 98 = {0}.', answers: [0], code: 'max' },
        { text: 'Donc √98 = {0}.', answers: [2], code: 'facteur' },
        { text: '√20 × √5 = √100 = {0}.', answers: [4], code: 'racine' },
      ],
      bank: ['49 × 2', '4 × 24,5', '7√2', '49√2', '10', '100'] },
  ],
  example: {
    intro: 'Simplifier :', expr: '√72',
    methods: [
      { name: 'Le plus grand carré', ar: 'أكبر مربع', steps: [
        { predict: { q: 'Quel est le plus grand carré qui divise 72 ?', options: [['36', ''], ['9', 'max'], ['4', 'max']] }, op: '72 = 36 × 2', lines: ['√72 = √(36 × 2)'], why: '36 × 2 = 72, et 2 n’a plus de carré.' },
        { op: '√(ab) = √a × √b', lines: ['= √36 × √2'], why: 'On sépare la racine du produit.' },
        { predict: { q: '√36 × √2 = ?', options: [['6√2', ''], ['36√2', 'facteur'], ['18√2', 'moitie']] }, op: '√36 = 6', lines: ['= 6√2'], why: 'On prend la racine de 36.' },
        { lines: ['√72 = 6√2'], why: 'Vérification : (6√2)² = 36 × 2 = 72.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '√50 = 25√2', ar: '√50 = 25√2', truth: false, code: 'facteur', why: '√25 = 5, donc √50 = 5√2.' },
    { claim: '√8 × √2 = 4', ar: '√8 × √2 = 4', truth: true, code: 'somme', why: '√8 × √2 = √16 = 4.' },
    { claim: '√48 = 2√12, c’est simplifié.', ar: '√48 = 2√12، هذا مختزل.', truth: false, code: 'max', why: '12 contient encore 4 : √48 = √(16 × 3) = 4√3.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '√6 × √15',
    steps: [
      { type: 'mcq', q: 'A. On écrit…', options: [['√(6 × 15) = √90', ''], ['√(6 + 15) = √21', 'somme']] },
      { type: 'num', q: 'B. Le plus grand carré qui divise 90 est…', ans: 9, traps: [[3, 'max'], [45, 'moitie']], hint: '90 = ? × 10.' },
      { type: 'num', q: 'C. √90 = a√10. a = …', ans: 3, traps: [[9, 'facteur']], hint: '√9 = 3.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris un nombre entier.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Produits', make(R) {
        return retry(R => { const m = R.pick(FREE), p = R.int(1, 5), q = R.int(1, 5); if (p === q && p === 1) return { traps: [] };
          const a = m * p * p, b = m * q * q, ans = m * p * q;
          return numQ({ expr: `√${a} × √${b}`, ans, traps: [[r6(Math.sqrt(a + b)), 'somme'], [a * b, 'racine'], [a * b / 2, 'moitie']], hint: `√${a} × √${b} = √${a * b}.` }); }, R);
      } },
      { label: 'Niveau 2 · Simplifier', make(R) {
        return mkS(R.pick([2, 3, 4, 5, 6, 8, 9, 10]), R.pick(FREE), 'Cherche le plus grand carré qui divise le nombre.');
      } },
      { label: 'Niveau 3 · Quotients', make(R) {
        const m = R.pick(FREE), k = R.int(2, 9);
        return numQ({ expr: `√${k * k * m} / √${m}`, ans: k, traps: [[k * k, 'racine'], [k * k / 2, 'moitie']], hint: `√${k * k * m} / √${m} = √(${k * k * m}/${m}).` });
      } },
    ],
  },
  life: {
    q: 'Un carreau carré de zellige a une aire de 50 cm². Son côté mesure a√2 cm. Combien vaut a ?',
    ar: 'زليجة مربعة مساحتها 50 cm². طول ضلعها a√2 cm. كم يساوي a؟',
    label: 'a', ans: 5, traps: [[25, 'facteur'], [12.5, 'moitie']],
    hint: 'Le côté est √50, et 50 = 25 × 2.',
  },
  check: [
    { type: 'mcq', q: 'Laquelle est juste ?', ar: 'أيها صحيحة؟', options: [['√5 × √20 = 10', ''], ['√9 + √16 = √25', 'somme'], ['√18 = 9√2', 'facteur']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '√200 = ?', ar: '√200 = ؟', options: [['10√2', ''], ['100√2', 'facteur'], ['2√50', 'max']] },
  ],
  pass: 4,
  challenge: { text: 'Un produit, puis une simplification.', expr: '√14 × √21 = a√6', label: 'a', ans: 7,
    hint: '14 × 21 = 294 = 49 × 6.' },
  summary: [
    { text: 'Je multiplie deux racines sous un seul radical.', from: ['p0', 'ret0'] },
    { text: 'Je simplifie avec le plus grand carré.', from: ['p1', 'c2'] },
    { text: 'Je calcule un quotient de racines.', from: ['p2', 'c3'] },
    { text: 'Je ne confonds pas √(a + b) et √a + √b.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
