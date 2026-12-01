/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Angles inscrits et angles au centre',
    tache: 1, total: 3,
    title: 'Angle inscrit et angle au centre',
    titleAr: 'الزاوية المحيطية والزاوية المركزية',
    objective: 'Un angle inscrit mesure la moitié de l’angle au centre qui intercepte le même arc.',
    objectiveAr: 'قياس الزاوية المحيطية يساوي نصف قياس الزاوية المركزية التي تحصر نفس القوس.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    moitie: { fr: 'Angle inscrit = angle au centre ÷ 2 (pas l’inverse).', ar: 'الزاوية المحيطية = الزاوية المركزية ÷ 2 (وليس العكس).' },
    double: { fr: 'Angle au centre = 2 × angle inscrit.', ar: 'الزاوية المركزية = 2 × الزاوية المحيطية.' },
    sommet: { fr: 'Angle au centre : sommet O. Angle inscrit : sommet sur le cercle.', ar: 'الزاوية المركزية: رأسها O. الزاوية المحيطية: رأسها على الدائرة.' },
    arc: { fr: 'Les deux angles doivent intercepter le MÊME arc.', ar: 'يجب أن تحصر الزاويتان نفس القوس.' },
  },
  keywords: [
    { fr: 'Angle au centre', ar: 'زاوية مركزية', def: 'Sommet au centre O.', ex: 'AOB' },
    { fr: 'Angle inscrit', ar: 'زاوية محيطية', def: 'Sommet sur le cercle, côtés qui coupent le cercle.', ex: 'AMB' },
    { fr: 'Arc intercepté', ar: 'القوس المحصور', def: 'L’arc AB entre les côtés.', ex: '' },
    { fr: 'Propriété', ar: 'الخاصية', def: 'AMB = AOB ÷ 2.', ex: '80° → 40°' },
    { fr: 'Cercle', ar: 'دائرة', def: 'Centre O.', ex: '' },
    { fr: 'Demi-cercle', ar: 'نصف دائرة', def: 'AOB = 180° : AMB = 90°.', ex: '' },
  ],
  prepare: [
    { q: '124 ÷ 2 = ?', ar: '124 ÷ 2 = ؟', options: [['62', ''], ['248', 'moitie']] },
    { q: '2 × 37 = ?', ar: '2 × 37 = ؟', options: [['74', ''], ['18,5', 'double']] },
    { q: 'L’angle au centre a son sommet…', ar: 'الزاوية المركزية رأسها…', options: [['au centre O', ''], ['sur le cercle', 'sommet']] },
  ],
  target: {
    task: 'Calculer un angle inscrit ou un angle au centre.',
    ar: 'حساب زاوية محيطية أو زاوية مركزية.',
    criteria: ['Je repère le sommet de chaque angle.', 'Je vérifie qu’ils interceptent le même arc.', 'Inscrit = centre ÷ 2 ; centre = 2 × inscrit.'],
    method: ['Angle au centre : AOB.', 'Angle inscrit : AMB (même arc AB).', 'AMB = AOB ÷ 2.', 'AOB = 2 × AMB.'],
  },
  retiens: [
    { title: 'La propriété', ar: 'الخاصية', lines: ['AOB = 110°, M sur le cercle.', 'AMB = 110 ÷ 2 = 55°.', 'Si AMB = 35°, alors AOB = 70°.'],
      check: { q: 'AOB = 96°. AMB = ?', ar: 'AOB = 96°. AMB = ؟', options: [['48°', ''], ['192°', 'moitie']] } },
    { title: 'Cas du diamètre', ar: 'حالة القطر', lines: ['[AB] diamètre : AOB = 180°.', 'AMB = 90°.', 'On retrouve le triangle rectangle.'],
      check: { q: 'AMB = 42°. AOB = ?', ar: 'AMB = 42°. AOB = ؟', options: [['84°', ''], ['21°', 'double']] },
      blanks: [
        { text: 'L’angle inscrit vaut la {0} de l’angle au centre.', answers: [0], code: 'moitie' },
        { text: 'L’angle au centre a son sommet en {0}.', answers: [2], code: 'sommet' },
        { text: 'Les deux angles interceptent le même {0}.', answers: [4], code: 'arc' },
      ],
      bank: ['moitié', 'double', 'O', 'M', 'arc', 'rayon'] },
  ],
  example: {
    intro: 'A, B, M sont sur un cercle de centre O. AOB = 136°. Calculer :', expr: 'AMB',
    methods: [
      { name: 'Propriété', ar: 'الخاصية', steps: [
        { predict: { q: 'AMB et AOB interceptent…', options: [['le même arc AB', ''], ['des arcs différents', 'arc']] }, op: 'arc', lines: ['Même arc AB'], why: '' },
        { predict: { q: 'AMB = ?', options: [['68°', ''], ['272°', 'moitie']] }, op: '÷ 2', lines: ['AMB = 136 ÷ 2 = 68°'], why: '' },
        { lines: ['AMB = 68°'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AOB = 70° : AMB = 140°.', ar: 'AOB = 70°: AMB = 140°.', truth: false, code: 'moitie', why: 'AMB = 35°.' },
    { claim: 'AMB = 25° : AOB = 50°.', ar: 'AMB = 25°: AOB = 50°.', truth: true, code: 'double', why: '2 × 25.' },
    { claim: 'L’angle inscrit a son sommet en O.', ar: 'الزاوية المحيطية رأسها O.', truth: false, code: 'sommet', why: 'sur le cercle.' },
  ],
  ensemble: {
    intro: 'C, D, E sur un cercle de centre O. CED = 38,5°.', expr: 'CED = 38,5°',
    steps: [
      { type: 'mcq', q: 'A. L’angle au centre qui intercepte le même arc est…', options: [['COD', ''], ['CDE', 'sommet']] },
      { type: 'num', q: 'B. COD = …', ans: 77, traps: [[19.25, 'double']], hint: '2 × 38,5.' },
      { type: 'num', q: 'C. Un autre angle inscrit CFD (même arc) = …', ans: 38.5, traps: [[77, 'moitie']], hint: '' },
    ],
  },
  practice: {
    prompt: 'A, B, M sont sur un cercle de centre O ; AMB et AOB interceptent le même arc. Calcule.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Angle inscrit', make(R) { const ang = R.int(20, 170);
        return numQ({ text: `AOB = ${ang}°. Calcule AMB.`, label: 'AMB', unit: '°', ans: ang / 2, traps: [[2 * ang, 'moitie'], [ang, 'arc']], hint: `${ang} ÷ 2.` }); } },
      { label: 'Niveau 2 · Angle au centre', make(R) { const i = R.pick([R.int(10, 85), r1(R.int(100, 850) / 10)]);
        return numQ({ text: `AMB = ${N(i)}°. Calcule AOB.`, label: 'AOB', unit: '°', ans: r1(2 * i), traps: [[i / 2, 'double'], [i, 'arc']], hint: `2 × ${N(i)}.` }); } },
      { label: 'Niveau 3 · Deux étapes', make(R) { const i = R.int(15, 80);
        return numQ({ text: `AMB = ${i}° et AOB = 2 × AMB. Le triangle AOB est isocèle en O. Calcule OAB.`, label: 'OAB', unit: '°', ans: (180 - 2 * i) / 2, traps: [[180 - 2 * i, 'moitie'], [(180 - i) / 2, 'double'], [i, 'arc']].filter(t => t[0] !== (180 - 2 * i) / 2), hint: `AOB = ${2 * i}°.` }); } },
    ],
  },
  life: {
    q: 'Au stade, un spectateur sur la piste circulaire voit les deux poteaux du but sous un angle de 24°. Depuis le centre du cercle, sous quel angle les voit-on ?',
    ar: 'في الملعب، يرى متفرج على المضمار الدائري عمودي المرمى تحت زاوية 24°. تحت أي زاوية يُريان من مركز الدائرة؟',
    label: 'Angle', unit: '°', ans: 48, traps: [[12, 'double'], [24, 'arc']],
    hint: '2 × 24.',
  },
  check: [
    { type: 'mcq', q: 'AOB = 150°. AMB (même arc) = ?', ar: 'AOB = 150°. AMB (نفس القوس) = ؟', options: [['75°', ''], ['300°', 'moitie']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un angle inscrit qui intercepte un demi-cercle mesure…', ar: 'زاوية محيطية تحصر نصف دائرة قياسها…', options: [['90°', ''], ['180°', 'moitie']] },
  ],
  pass: 4,
  challenge: { text: 'AOB = 3 × AMB − 20° (même arc). Calcule AMB.', label: 'AMB', unit: '°', ans: 20,
    hint: '2x = 3x − 20.' },
  summary: [
    { text: 'Je calcule un angle inscrit.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un angle au centre.', from: ['p1', 'c2'] },
    { text: 'J’enchaîne avec un triangle isocèle.', from: ['p2', 'c3'] },
    { text: 'Je repère les sommets.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
