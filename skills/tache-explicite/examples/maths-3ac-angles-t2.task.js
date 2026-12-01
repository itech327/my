/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Angles inscrits et angles au centre',
    tache: 2, total: 3,
    title: 'Angles inscrits qui interceptent le même arc',
    titleAr: 'زوايا محيطية تحصر نفس القوس',
    objective: 'Deux angles inscrits qui interceptent le même arc sont égaux.',
    objectiveAr: 'زاويتان محيطيتان تحصران نفس القوس متساويتان.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    egaux: { fr: 'Deux angles inscrits sur le même arc sont ÉGAUX, pas supplémentaires.', ar: 'زاويتان محيطيتان على نفس القوس متساويتان وليستا متكاملتين.' },
    arc: { fr: 'Vérifie que les deux angles interceptent bien le même arc (mêmes extrémités).', ar: 'تحقق أن الزاويتين تحصران نفس القوس (نفس الطرفين).' },
    centre: { fr: 'L’angle au centre vaut le double, les angles inscrits sont égaux entre eux.', ar: 'الزاوية المركزية ضعف، والزوايا المحيطية متساوية فيما بينها.' },
    total: { fr: 'Dans un triangle, la somme des angles vaut 180°.', ar: 'في المثلث مجموع الزوايا 180°.' },
  },
  keywords: [
    { fr: 'Même arc', ar: 'نفس القوس', def: 'Les côtés passent par les mêmes points A et B.', ex: '' },
    { fr: 'Angles inscrits égaux', ar: 'زوايا محيطية متساوية', def: 'AMB = ANB.', ex: '' },
    { fr: 'Angle au centre', ar: 'زاوية مركزية', def: 'Le double.', ex: '' },
    { fr: 'Corde', ar: 'وتر', def: '[AB].', ex: '' },
    { fr: 'Triangle inscrit', ar: 'مثلث محاط', def: 'Ses sommets sont sur le cercle.', ex: '' },
    { fr: 'Somme 180°', ar: 'المجموع 180°', def: 'Dans tout triangle.', ex: '' },
  ],
  prepare: [
    { q: '180 − 70 − 45 = ?', ar: '180 − 70 − 45 = ؟', options: [['65', ''], ['115', 'total']] },
    { q: 'AMB = 40°. ANB (même arc) = ?', ar: 'AMB = 40°. ANB (نفس القوس) = ؟', options: [['40°', ''], ['140°', 'egaux'], ['80°', 'centre']] },
    { q: 'AMB = 40°. AOB (même arc) = ?', ar: 'AMB = 40°. AOB (نفس القوس) = ؟', options: [['80°', ''], ['40°', 'centre']] },
  ],
  target: {
    task: 'Utiliser l’égalité de deux angles inscrits qui interceptent le même arc.',
    ar: 'استعمال تساوي زاويتين محيطيتين تحصران نفس القوس.',
    criteria: ['Je repère l’arc intercepté par chaque angle.', 'Même arc → angles inscrits égaux.', 'Je complète avec la somme 180° si besoin.'],
    method: ['Repérer A, B et les sommets M, N.', 'AMB = ANB.', 'Utiliser l’angle au centre si utile : AOB = 2 × AMB.', 'Somme 180° dans un triangle.'],
  },
  retiens: [
    { title: 'La propriété', ar: 'الخاصية', lines: ['M et N sur le cercle, du même côté de [AB].', 'AMB = ANB.', 'AMB = 52° : ANB = 52°.'],
      check: { q: 'AMB = 67° (même arc que ANB). ANB = ?', ar: 'AMB = 67° (نفس قوس ANB). ANB = ؟', options: [['67°', ''], ['113°', 'egaux'], ['134°', 'centre']] } },
    { title: 'Avec un triangle', ar: 'مع مثلث', lines: ['ABCD sur un cercle, ACB = 30° et ADB = ?', 'Même arc AB : ADB = 30°.', 'Dans ABD : DAB = 180 − 30 − DBA.'],
      check: { q: 'Dans le triangle ABM, AMB = 50° et MAB = 70°. MBA = ?', ar: 'في المثلث ABM، AMB = 50° و MAB = 70°. MBA = ؟', options: [['60°', ''], ['120°', 'total']] },
      blanks: [
        { text: 'Deux angles inscrits sur le même arc sont {0}.', answers: [0], code: 'egaux' },
        { text: 'L’angle au centre vaut le {0} d’un angle inscrit.', answers: [2], code: 'centre' },
        { text: 'Dans un triangle, la somme des angles vaut {0}.', answers: [4], code: 'total' },
      ],
      bank: ['égaux', 'supplémentaires', 'double', 'triple', '180°', '360°'] },
  ],
  example: {
    intro: 'A, B, C, D sont sur un cercle. ACB = 35° et CAD = 50°. Calculer :', expr: 'ADB et CBD',
    methods: [
      { name: 'Même arc', ar: 'نفس القوس', steps: [
        { predict: { q: 'ADB (arc AB) = ?', options: [['35°', ''], ['145°', 'egaux'], ['70°', 'centre']] }, op: 'arc AB', lines: ['ADB = ACB = 35°'], why: 'Même arc AB.' },
        { predict: { q: 'CBD (arc CD) = ?', options: [['50°', ''], ['130°', 'egaux']] }, op: 'arc CD', lines: ['CBD = CAD = 50°'], why: 'Même arc CD.' },
        { lines: ['ADB = 35° et CBD = 50°'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AMB = 30° et ANB sur le même arc : ANB = 150°.', ar: 'AMB = 30° و ANB على نفس القوس: ANB = 150°.', truth: false, code: 'egaux', why: 'ANB = 30°.' },
    { claim: 'AMB = 30° : AOB = 60°.', ar: 'AMB = 30°: AOB = 60°.', truth: true, code: 'centre', why: 'double.' },
    { claim: 'AMB = ANB même si M voit [AB] et N voit [AC].', ar: 'AMB = ANB حتى لو كان M يرى [AB] و N يرى [AC].', truth: false, code: 'arc', why: 'il faut le même arc.' },
  ],
  ensemble: {
    intro: 'ABCD inscrit dans un cercle. ABD = 28°, ACD = ?, et dans ACD : CAD = 64°.', expr: 'ABD = 28° · CAD = 64°',
    steps: [
      { type: 'num', q: 'A. ACD (même arc AD que ABD) = …', ans: 28, traps: [[152, 'egaux'], [56, 'centre']], hint: '' },
      { type: 'num', q: 'B. ADC = …', ans: 88, traps: [[268, 'total'], [116, 'total']], hint: '180 − 28 − 64.' },
      { type: 'num', q: 'C. AOD (centre, arc AD) = …', ans: 56, traps: [[14, 'centre']], hint: '2 × 28.' },
    ],
  },
  practice: {
    prompt: 'Points sur un cercle de centre O. Calcule l’angle demandé, en degrés.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Même arc', make(R) { const a = R.int(15, 85);
        return numQ({ text: `AMB = ${a}° et ANB intercepte le même arc AB. Calcule ANB.`, label: 'ANB', unit: '°', ans: a, traps: [[180 - a, 'egaux'], [2 * a, 'centre']], hint: 'Même arc.' }); } },
      { label: 'Niveau 2 · Même arc puis triangle', make(R) { const a = R.int(20, 70), b = R.int(20, 160 - a);
        return numQ({ text: `ACB = ${a}°, ADB intercepte le même arc AB, et DAB = ${b}°. Calcule DBA.`, label: 'DBA', unit: '°', ans: 180 - a - b, traps: [[180 - b, 'egaux'], [180 - 2 * a - b, 'centre'], [360 - a - b, 'total']].filter(t => t[0] !== 180 - a - b && t[0] > 0), hint: `ADB = ${a}°.` }); } },
      { label: 'Niveau 3 · Depuis l’angle au centre', make(R) { const c = R.int(20, 85) * 2;
        return numQ({ text: `AOB = ${c}°. M et N sont sur le cercle (même arc AB). Calcule AMB + ANB.`, label: 'Somme', unit: '°', ans: c, traps: [[c / 2, 'egaux'], [2 * c, 'centre'], [180, 'egaux']].filter(t => t[0] !== c), hint: `Chacun vaut ${c / 2}°.` }); } },
    ],
  },
  life: {
    q: 'Deux photographes, sur le bord d’un bassin circulaire, voient la même statue (de A à B) sous un angle. Le premier mesure 18°. Quel angle mesure le second, placé du même côté ?',
    ar: 'مصوران على حافة حوض دائري يريان نفس التمثال (من A إلى B) تحت زاوية. الأول يقيس 18°. ما الزاوية التي يقيسها الثاني الموجود في نفس الجهة؟',
    label: 'Angle', unit: '°', ans: 18, traps: [[162, 'egaux'], [36, 'centre']],
    hint: 'Même arc.',
  },
  check: [
    { type: 'mcq', q: 'AMB = 72° et ANB (même arc). ANB = ?', ar: 'AMB = 72° و ANB (نفس القوس). ANB = ؟', options: [['72°', ''], ['108°', 'egaux'], ['36°', 'centre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour que AMB = ANB, il faut que…', ar: 'لكي تكون AMB = ANB يجب أن…', options: [['ils interceptent le même arc', ''], ['M et N soient diamétralement opposés', 'arc']] },
  ],
  pass: 4,
  challenge: { text: 'A, B, M, N sur un cercle, AMB = ANB (même arc) et AMB + ANB + AOB = 200°. Calcule AMB.', label: 'AMB', unit: '°', ans: 50,
    hint: 'x + x + 2x = 200.' },
  summary: [
    { text: 'J’utilise l’égalité des angles inscrits.', from: ['p0', 'ret0'] },
    { text: 'J’enchaîne avec un triangle.', from: ['p1', 'c2'] },
    { text: 'Je pars de l’angle au centre.', from: ['p2', 'c3'] },
    { text: 'Je vérifie l’arc intercepté.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
