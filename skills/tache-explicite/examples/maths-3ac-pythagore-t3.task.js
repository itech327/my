/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
const RAD = Math.PI / 180;
const TRI = [[3, 4, 5], [6, 8, 10], [7, 24, 25], [15, 20, 25], [12, 16, 20], [9, 12, 15]];

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Pythagore et trigonométrie',
    tache: 3, total: 3,
    title: 'Cosinus, sinus et tangente',
    titleAr: 'جيب التمام والجيب والظل',
    objective: 'Dans un triangle rectangle, calculer un rapport trigonométrique et une longueur.',
    objectiveAr: 'في مثلث قائم الزاوية، حساب نسبة مثلثية وطول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    cotes: { fr: 'Pour l’angle B : le côté adjacent touche B (sans être l’hypoténuse), le côté opposé est en face de B.', ar: 'بالنسبة للزاوية B: الضلع المجاور يمس B (وليس الوتر)، والضلع المقابل يقابل B.' },
    rapport: { fr: 'cos = adjacent ÷ hypoténuse, sin = opposé ÷ hypoténuse, tan = opposé ÷ adjacent.', ar: 'cos = المجاور ÷ الوتر، sin = المقابل ÷ الوتر، tan = المقابل ÷ المجاور.' },
    inverse: { fr: 'Le rapport est à l’envers : cos et sin sont toujours plus petits que 1.', ar: 'النسبة مقلوبة: cos و sin دائمًا أصغر من 1.' },
    longueur: { fr: 'Pour une longueur : AB = BC × cos B (on multiplie), pas BC ÷ cos B.', ar: 'لحساب طول: AB = BC × cos B (نضرب) وليس BC ÷ cos B.' },
    arrondi: { fr: 'Arrondis seulement à la fin, au dixième : 3,46 → 3,5.', ar: 'قرّب في الأخير فقط إلى الجزء من عشرة: 3,46 ← 3,5.' },
  },
  keywords: [
    { fr: 'Hypoténuse', ar: 'الوتر', def: 'En face de l’angle droit.', ex: '[BC] si rectangle en A' },
    { fr: 'Côté adjacent à B', ar: 'الضلع المجاور لـ B', def: 'Touche B, n’est pas l’hypoténuse.', ex: '[AB]' },
    { fr: 'Côté opposé à B', ar: 'الضلع المقابل لـ B', def: 'En face de B.', ex: '[AC]' },
    { fr: 'cos B', ar: 'cos B', def: 'adjacent ÷ hypoténuse.', ex: 'AB ÷ BC' },
    { fr: 'sin B', ar: 'sin B', def: 'opposé ÷ hypoténuse.', ex: 'AC ÷ BC' },
    { fr: 'tan B', ar: 'tan B', def: 'opposé ÷ adjacent.', ex: 'AC ÷ AB' },
  ],
  prepare: [
    { q: 'ABC rectangle en A. Le côté opposé à B est…', ar: 'ABC قائم في A. الضلع المقابل لـ B هو…', options: [['[AC]', ''], ['[AB]', 'cotes'], ['[BC]', 'cotes']] },
    { q: '6 ÷ 10 = ?', ar: '6 ÷ 10 = ؟', options: [['0,6', ''], ['1,67', 'inverse']] },
    { q: '3,46 arrondi au dixième :', ar: '3,46 مقربًا إلى الجزء من عشرة:', options: [['3,5', ''], ['3,4', 'arrondi']] },
  ],
  target: {
    task: 'Calculer cos, sin ou tan d’un angle aigu, puis une longueur à partir d’un angle.',
    ar: 'حساب cos أو sin أو tan لزاوية حادة، ثم طول انطلاقًا من زاوية.',
    criteria: ['Je nomme hypoténuse, adjacent et opposé pour l’angle choisi.', 'Je choisis le bon rapport.', 'Je calcule et j’arrondis à la fin.'],
    method: ['Repérer l’angle et les trois côtés.', 'Écrire le rapport (cos, sin ou tan).', 'Remplacer et calculer.', 'Pour une longueur : multiplier, puis arrondir.'],
  },
  retiens: [
    { title: 'Les trois rapports', ar: 'النسب الثلاث', lines: ['ABC rectangle en A, AB = 8, AC = 6, BC = 10.', 'cos B = AB ÷ BC = 0,8 ; sin B = AC ÷ BC = 0,6.', 'tan B = AC ÷ AB = 0,75.'],
      check: { q: 'AB = 12, AC = 5, BC = 13. tan B = ?', ar: 'AB = 12 و AC = 5 و BC = 13. tan B = ؟', options: [['5/12', ''], ['12/5', 'inverse'], ['5/13', 'rapport']] } },
    { title: 'Une longueur', ar: 'طول', lines: ['ABC rectangle en A, BC = 8 cm, angle B = 30°.', 'AB = BC × cos 30° = 8 × 0,866… ≈ 6,9 cm.', 'AC = BC × sin 30° = 8 × 0,5 = 4 cm.'],
      check: { q: 'BC = 10, angle B = 60°. AB = BC × cos 60° = ?', ar: 'BC = 10 والزاوية B = 60°. AB = BC × cos 60° = ؟', options: [['5', ''], ['20', 'longueur']] },
      blanks: [
        { text: 'cos B = {0} ÷ hypoténuse.', answers: [0], code: 'rapport' },
        { text: 'sin B = opposé ÷ {0}.', answers: [3], code: 'rapport' },
        { text: 'Pour la longueur adjacente : BC {0} cos B.', answers: [4], code: 'longueur' },
      ],
      bank: ['adjacent', 'opposé', 'sinus', 'hypoténuse', '×', '÷'] },
  ],
  example: {
    intro: 'ABC rectangle en A, AB = 15 cm, BC = 25 cm. Calculer :', expr: 'cos B, puis AC',
    methods: [
      { name: 'Rapport', ar: 'النسبة', steps: [
        { predict: { q: 'Pour l’angle B, [AB] est…', options: [['adjacent', ''], ['opposé', 'cotes']] }, op: 'repérer', lines: ['[AB] adjacent, [BC] hypoténuse'], why: '[AB] touche B.' },
        { predict: { q: 'cos B = ?', options: [['15 ÷ 25 = 0,6', ''], ['25 ÷ 15', 'inverse']] }, op: 'cos', lines: ['cos B = 15 ÷ 25 = 0,6'], why: 'adjacent ÷ hypoténuse.' },
        { op: 'Pythagore', lines: ['AC² = 625 − 225 = 400, AC = 20 cm'], why: 'Pour comparer : sin B = 20 ÷ 25 = 0,8.' },
        { lines: ['cos B = 0,6 et AC = 20 cm'], why: 'cos B < 1 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'cos B = BC ÷ AB si ABC est rectangle en A.', ar: 'cos B = BC ÷ AB إذا كان ABC قائمًا في A.', truth: false, code: 'inverse', why: 'cos B = AB ÷ BC.' },
    { claim: 'tan B = AC ÷ AB.', ar: 'tan B = AC ÷ AB.', truth: true, code: 'rapport', why: 'opposé ÷ adjacent.' },
    { claim: 'BC = 12 et B = 40° : AB = 12 ÷ cos 40°.', ar: 'BC = 12 و B = 40°: AB = 12 ÷ cos 40°.', truth: false, code: 'longueur', why: 'AB = 12 × cos 40° ≈ 9,2.' },
  ],
  ensemble: {
    intro: 'ABC rectangle en A, BC = 9 cm, angle B = 35°. Calculons AC au dixième.', expr: 'sin 35° ≈ 0,5736',
    steps: [
      { type: 'mcq', q: 'A. [AC] est, pour B, le côté…', options: [['opposé → sin', ''], ['adjacent → cos', 'cotes']] },
      { type: 'num', q: 'B. AC = 9 × 0,5736 = … (au centième)', ans: 5.16, traps: [[15.69, 'longueur']], hint: '9 × 0,5736 = 5,1624.' },
      { type: 'num', q: 'C. AC arrondi au dixième = …', ans: 5.2, traps: [[5.1, 'arrondi']], hint: '5,16 → 5,2.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Donne la valeur exacte ou l’arrondi demandé.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · cos B ou sin B', make(R) {
        const [a, b, c] = R.pick(TRI), s = R.int(0, 1);
        const ans = r2((s ? b : a) / c);
        return numQ({ text: `ABC rectangle en A : AB = ${a}, AC = ${b}, BC = ${c}. Calcule ${s ? 'sin' : 'cos'} B.`, label: s ? 'sin B' : 'cos B', ans, traps: [[r2(c / (s ? b : a)), 'inverse'], [r2((s ? a : b) / c), 'cotes'], [r2(b / a), 'rapport']], hint: s ? 'AC ÷ BC.' : 'AB ÷ BC.' });
      } },
      { label: 'Niveau 2 · tan B', make(R) {
        const [a, b, c] = R.pick(TRI);
        return numQ({ text: `ABC rectangle en A : AB = ${a}, AC = ${b}, BC = ${c}. Calcule tan B (au centième).`, label: 'tan B', ans: r2(b / a), traps: [[r2(a / b), 'inverse'], [r2(b / c), 'rapport'], [r2(a / c), 'cotes']], hint: 'AC ÷ AB.' });
      } },
      { label: 'Niveau 3 · Une longueur au dixième', make(R) {
        const h = R.int(4, 20), d = R.pick([25, 35, 40, 50, 55, 65, 70]), s = R.int(0, 1);
        const f = s ? Math.sin(d * RAD) : Math.cos(d * RAD), g = s ? Math.cos(d * RAD) : Math.sin(d * RAD);
        const ans = r1(h * f);
        if (Math.abs(h * f * 10 - Math.round(h * f * 10)) > 0.45) return this.make(R);
        return numQ({ text: `ABC rectangle en A : BC = ${h} cm, angle B = ${d}°. Calcule ${s ? 'AC' : 'AB'} au dixième.`, label: s ? 'AC' : 'AB', unit: 'cm', ans, traps: [[r1(h / f), 'longueur'], [r1(h * g), 'cotes'], [Math.floor(h * f * 10) / 10 === ans ? r1(ans + 0.1) : Math.floor(h * f * 10) / 10, 'arrondi']], hint: `${s ? 'AC = BC × sin B' : 'AB = BC × cos B'}.` });
      } },
    ],
  },
  life: {
    q: 'Une rampe de 6 m fait un angle de 10° avec le sol. De combien monte-t-elle ? (hauteur = 6 × sin 10°, au centième, en m)',
    ar: 'منحدر طوله 6 m يصنع زاوية 10° مع الأرض. بكم يرتفع؟ (الارتفاع = 6 × sin 10°، إلى الجزء من مئة، بالمتر)',
    label: 'Hauteur', unit: 'm', ans: 1.04, traps: [[5.91, 'cotes'], [34.55, 'longueur']],
    hint: 'sin 10° ≈ 0,1736.',
  },
  check: [
    { type: 'mcq', q: 'ABC rectangle en A. sin C = ?', ar: 'ABC قائم في A. sin C = ؟', options: [['AB ÷ BC', ''], ['AC ÷ BC', 'cotes'], ['BC ÷ AB', 'inverse']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un élève trouve cos B = 1,25. Que penser ?', ar: 'وجد تلميذ cos B = 1,25. ماذا نستنتج؟', options: [['C’est faux, cos < 1', ''], ['C’est possible', 'inverse']] },
  ],
  pass: 4,
  challenge: { text: 'ABC rectangle en A, AB = 8 et tan B = 0,75. Calcule BC.', label: 'BC', ans: 10,
    hint: 'AC = 8 × 0,75 = 6, puis Pythagore.' },
  summary: [
    { text: 'Je calcule cos et sin.', from: ['p0', 'ret0'] },
    { text: 'Je calcule tan.', from: ['p1', 'c2'] },
    { text: 'Je calcule une longueur et j’arrondis.', from: ['p2', 'c3'] },
    { text: 'Je repère adjacent et opposé.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
