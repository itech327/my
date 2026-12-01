/* TASK:BEGIN · the only block that changes from one task to another */
const N = v => (v < 0 ? '−' : '') + Math.abs(v);
const mv = (x, y) => `${Math.abs(x)} case${Math.abs(x) > 1 ? 's' : ''} ${x >= 0 ? 'à droite' : 'à gauche'} et ${Math.abs(y)} case${Math.abs(y) > 1 ? 's' : ''} ${y >= 0 ? 'vers le haut' : 'vers le bas'}`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Vecteurs et translation',
    tache: 3, total: 3,
    title: 'Somme de vecteurs : la relation de Chasles',
    titleAr: 'مجموع متجهتين: علاقة شال',
    objective: 'AB + BC = AC : enchaîner deux translations sur un quadrillage revient à une seule.',
    objectiveAr: 'AB + BC = AC: تتابع إزاحتين على مرصوفة يعادل إزاحة واحدة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    chasles: { fr: 'Chasles : AB + BC = AC (la lettre du milieu « disparaît »), pas AB + BC = BA.', ar: 'شال: AB + BC = AC (الحرف الأوسط «يختفي») وليس BA.' },
    sens: { fr: 'Gauche et bas comptent en négatif : 3 à droite puis 5 à gauche = 2 à gauche.', ar: 'اليسار والأسفل سالبان: 3 يمينًا ثم 5 يسارًا = 2 يسارًا.' },
    melange: { fr: 'On additionne les déplacements horizontaux entre eux, et les verticaux entre eux.', ar: 'نجمع الانتقالات الأفقية معًا والعمودية معًا.' },
    longueur: { fr: 'La longueur de AC n’est pas AB + BC en général.', ar: 'طول AC ليس AB + BC بصفة عامة.' },
  },
  keywords: [
    { fr: 'Somme de vecteurs', ar: 'مجموع متجهتين', def: 'Enchaîner deux translations.', ex: '' },
    { fr: 'Chasles', ar: 'علاقة شال', def: 'AB + BC = AC.', ex: '' },
    { fr: 'Quadrillage', ar: 'مرصوفة', def: 'On compte les cases.', ex: '' },
    { fr: 'Horizontal', ar: 'أفقي', def: 'Droite (+), gauche (−).', ex: '' },
    { fr: 'Vertical', ar: 'عمودي', def: 'Haut (+), bas (−).', ex: '' },
    { fr: 'Vecteur nul', ar: 'المتجهة المنعدمة', def: 'AB + BA = AA = 0.', ex: '' },
  ],
  prepare: [
    { q: '3 + (−5) = ?', ar: '3 + (−5) = ؟', options: [['−2', ''], ['8', 'sens']] },
    { q: 'AB + BC = ?', ar: 'AB + BC = ؟', options: [['AC', ''], ['BA', 'chasles'], ['CA', 'chasles']] },
    { q: 'AB + BA = ?', ar: 'AB + BA = ؟', options: [['0 (vecteur nul)', ''], ['2AB', 'sens']] },
  ],
  target: {
    task: 'Calculer la somme de deux vecteurs sur un quadrillage et utiliser Chasles.',
    ar: 'حساب مجموع متجهتين على مرصوفة واستعمال علاقة شال.',
    criteria: ['J’écris chaque déplacement (horizontal ; vertical) avec son signe.', 'J’additionne séparément.', 'Je nomme le vecteur somme avec Chasles.'],
    method: ['Vecteur 1 : (a ; b).', 'Vecteur 2 : (c ; d).', 'Somme : (a + c ; b + d).', 'AB + BC = AC.'],
  },
  retiens: [
    { title: 'Sur le quadrillage', ar: 'على المرصوفة', lines: ['AB : 4 à droite, 1 vers le haut → (4 ; 1).', 'BC : 2 à gauche, 3 vers le haut → (−2 ; 3).', 'AC = (2 ; 4).'],
      check: { q: '(5 ; −2) + (−1 ; 6) = ?', ar: '(5 ; −2) + (−1 ; 6) = ؟', options: [['(4 ; 4)', ''], ['(6 ; 8)', 'sens'], ['(3 ; 5)', 'melange']] } },
    { title: 'Chasles', ar: 'شال', lines: ['AB + BC = AC.', 'MN + NP + PQ = MQ.', 'AB + BA = AA = vecteur nul.'],
      check: { q: 'EF + FG + GH = ?', ar: 'EF + FG + GH = ؟', options: [['EH', ''], ['HE', 'chasles'], ['FG', 'chasles']] },
      blanks: [
        { text: 'AB + BC = {0}.', answers: [0], code: 'chasles' },
        { text: 'Vers la gauche, le déplacement est {0}.', answers: [2], code: 'sens' },
        { text: 'J’additionne l’horizontal avec l’{0}.', answers: [4], code: 'melange' },
      ],
      bank: ['AC', 'CA', 'négatif', 'positif', 'horizontal', 'vertical'] },
  ],
  example: {
    intro: 'Sur un quadrillage, AB = 3 cases à droite et 2 vers le bas ; BC = 1 case à gauche et 5 vers le haut.', expr: 'AB (3 ; −2) · BC (−1 ; 5)',
    methods: [
      { name: 'Addition', ar: 'الجمع', steps: [
        { predict: { q: 'Horizontal de AC :', options: [['2', ''], ['4', 'sens']] }, op: '3 + (−1)', lines: ['2'], why: '' },
        { predict: { q: 'Vertical de AC :', options: [['3', ''], ['7', 'sens']] }, op: '−2 + 5', lines: ['3'], why: '' },
        { lines: ['AC = (2 ; 3) : 2 à droite, 3 vers le haut'], why: 'Chasles : AB + BC = AC.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AB + BC = BA.', ar: 'AB + BC = BA.', truth: false, code: 'chasles', why: 'AC.' },
    { claim: '(2 ; −3) + (−2 ; 3) = vecteur nul.', ar: '(2 ; −3) + (−2 ; 3) = المتجهة المنعدمة.', truth: true, code: 'sens', why: '(0 ; 0).' },
    { claim: 'AB = 3 cm, BC = 4 cm : AC = 7 cm toujours.', ar: 'AB = 3 cm و BC = 4 cm: AC = 7 cm دائمًا.', truth: false, code: 'longueur', why: 'seulement si A, B, C alignés dans cet ordre.' },
  ],
  ensemble: {
    intro: 'Un robot fait (6 ; −4) puis (−9 ; 1).', expr: '(6 ; −4) + (−9 ; 1)',
    steps: [
      { type: 'num', q: 'A. Horizontal total = …', ans: -3, traps: [[15, 'sens'], [3, 'sens']], hint: '6 − 9.' },
      { type: 'num', q: 'B. Vertical total = …', ans: -3, traps: [[-5, 'sens'], [5, 'sens']], hint: '−4 + 1.' },
      { type: 'mcq', q: 'C. Le robot finit…', options: [['3 à gauche et 3 vers le bas', ''], ['3 à droite et 3 vers le haut', 'sens']] },
    ],
  },
  practice: {
    prompt: 'Sur un quadrillage, AB puis BC. Calcule le déplacement de AC.', newLabel: 'Nouveaux vecteurs',
    levels: [
      { label: 'Niveau 1 · Horizontal', make(R) { const a = R.int(-8, 8), b = R.int(-6, 6), c = R.int(-8, 8), d = R.int(-6, 6); if (!a || !c || !b || !d || a + c === a - c) return this.make(R);
        return numQ({ text: `AB : ${mv(a, b)}. BC : ${mv(c, d)}. Déplacement horizontal de AC (droite +, gauche −) ?`, label: 'Horizontal', ans: a + c, traps: [[Math.abs(a) + Math.abs(c), 'sens'], [b + d, 'melange'], [a - c, 'sens']].filter(t => t[0] !== a + c), hint: `${N(a)} + ${N(c)}.` }); } },
      { label: 'Niveau 2 · Vertical', make(R) { const a = R.int(-8, 8), b = R.int(-6, 6), c = R.int(-8, 8), d = R.int(-6, 6); if (!a || !c || !b || !d || b + d === b - d) return this.make(R);
        return numQ({ text: `AB : ${mv(a, b)}. BC : ${mv(c, d)}. Déplacement vertical de AC (haut +, bas −) ?`, label: 'Vertical', ans: b + d, traps: [[Math.abs(b) + Math.abs(d), 'sens'], [a + c, 'melange'], [b - d, 'sens']].filter(t => t[0] !== b + d), hint: `${N(b)} + ${N(d)}.` }); } },
      { label: 'Niveau 3 · Trois vecteurs', make(R) { const v = [R.int(-6, 6), R.int(-6, 6), R.int(-6, 6)]; if (v.includes(0)) return this.make(R); const s = v[0] + v[1] + v[2];
        return numQ({ text: `Déplacements horizontaux : AB ${N(v[0])}, BC ${N(v[1])}, CD ${N(v[2])}. Horizontal de AD ?`, label: 'Horizontal', ans: s, traps: [[Math.abs(v[0]) + Math.abs(v[1]) + Math.abs(v[2]), 'sens'], [v[0] + v[1], 'chasles']].filter(t => t[0] !== s), hint: 'AB + BC + CD = AD.' }); } },
    ],
  },
  life: {
    q: 'Dans un jeu, un pion fait (5 ; 2), puis (−3 ; −6). De combien de cases est-il descendu au total ? (donne le déplacement vertical)',
    ar: 'في لعبة، بيدق يقوم بـ (5 ; 2) ثم (−3 ; −6). ما الانتقال العمودي الكلي؟',
    label: 'Vertical', ans: -4, traps: [[8, 'sens'], [2, 'melange'], [4, 'sens']],
    hint: '2 + (−6).',
  },
  check: [
    { type: 'mcq', q: 'MN + NP = ?', ar: 'MN + NP = ؟', options: [['MP', ''], ['PM', 'chasles'], ['NM', 'chasles']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(4 ; 1) + (−4 ; −1) = ?', ar: '(4 ; 1) + (−4 ; −1) = ؟', options: [['vecteur nul', ''], ['(8 ; 2)', 'sens']] },
  ],
  pass: 4,
  challenge: { text: 'AB = (3 ; −2) et AC = (7 ; 5). Quel est le déplacement vertical de BC ?', label: 'Vertical', ans: 7,
    hint: 'BC = AC − AB : 5 − (−2).' },
  summary: [
    { text: 'J’additionne les déplacements horizontaux.', from: ['p0', 'ret0'] },
    { text: 'J’additionne les déplacements verticaux.', from: ['p1', 'c2'] },
    { text: 'J’enchaîne trois vecteurs.', from: ['p2', 'c3'] },
    { text: 'J’applique Chasles.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
