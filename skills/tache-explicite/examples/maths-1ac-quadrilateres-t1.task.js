/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les quadrilatères particuliers',
    tache: 1, total: 3,
    title: 'Les angles du parallélogramme',
    titleAr: 'زوايا متوازي الأضلاع',
    objective: 'Utiliser les propriétés des angles d’un parallélogramme pour calculer les angles manquants.',
    objectiveAr: 'استعمال خاصيات زوايا متوازي الأضلاع لحساب الزوايا الناقصة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    opposes: { fr: 'Les angles OPPOSÉS d’un parallélogramme sont égaux : Â = Ĉ et B̂ = D̂.', ar: 'الزوايا المتقابلة في متوازي الأضلاع متساوية: Â = Ĉ و B̂ = D̂.' },
    consecutifs: { fr: 'Deux angles CONSÉCUTIFS (voisins) sont supplémentaires : Â + B̂ = 180°.', ar: 'زاويتان متتاليتان (متجاورتان) متكاملتان: Â + B̂ = 180°.' },
    total: { fr: 'La somme des quatre angles d’un quadrilatère vaut 360°, pas 180°.', ar: 'مجموع زوايا الرباعي الأربع 360° وليس 180°.' },
    tous: { fr: 'Les quatre angles ne sont égaux que dans un rectangle (90°).', ar: 'الزوايا الأربع لا تكون متساوية إلا في المستطيل (90°).' },
  },
  keywords: [
    { fr: 'Parallélogramme', ar: 'متوازي الأضلاع', def: 'Quadrilatère aux côtés opposés parallèles.', ex: 'ABCD' },
    { fr: 'Angles opposés', ar: 'زوايا متقابلة', def: 'Â et Ĉ, B̂ et D̂ : égaux.', ex: '70° et 70°' },
    { fr: 'Angles consécutifs', ar: 'زوايا متتالية', def: 'Â et B̂ : somme 180°.', ex: '70° et 110°' },
    { fr: 'Somme des angles', ar: 'مجموع الزوايا', def: '360° dans tout quadrilatère.', ex: '70 + 110 + 70 + 110' },
    { fr: 'Rectangle', ar: 'مستطيل', def: 'Parallélogramme aux 4 angles droits.', ex: '90°' },
    { fr: 'Losange', ar: 'معين', def: 'Parallélogramme aux 4 côtés égaux.', ex: '' },
  ],
  prepare: [
    { q: '180 − 65 = ?', ar: '180 − 65 = ؟', options: [['115', ''], ['125', 'consecutifs']] },
    { q: 'La somme des angles d’un quadrilatère vaut…', ar: 'مجموع زوايا رباعي يساوي…', options: [['360°', ''], ['180°', 'total']] },
    { q: 'Dans ABCD, l’angle opposé à Â est…', ar: 'في ABCD الزاوية المقابلة لـ Â هي…', options: [['Ĉ', ''], ['B̂', 'opposes']] },
  ],
  target: {
    task: 'Calculer les angles d’un parallélogramme à partir d’un seul angle.',
    ar: 'حساب زوايا متوازي الأضلاع انطلاقًا من زاوية واحدة.',
    criteria: ['Je repère les angles opposés et consécutifs.', 'Opposés : égaux. Consécutifs : 180°.', 'Je vérifie : total 360°.'],
    method: ['Ĉ = Â (opposés).', 'B̂ = 180° − Â (consécutifs).', 'D̂ = B̂.', 'Vérifier : Â + B̂ + Ĉ + D̂ = 360°.'],
  },
  retiens: [
    { title: 'Opposés et consécutifs', ar: 'المتقابلة والمتتالية', lines: ['ABCD parallélogramme, Â = 65°.', 'Ĉ = 65° ; B̂ = D̂ = 180 − 65 = 115°.', '65 + 115 + 65 + 115 = 360 ✓.'],
      check: { q: 'Parallélogramme, B̂ = 130°. D̂ = ?', ar: 'متوازي أضلاع، B̂ = 130°. D̂ = ؟', options: [['130°', ''], ['50°', 'opposes']] } },
    { title: 'Attention', ar: 'انتباه', lines: ['Â = 80° : B̂ = 100°, pas 80°.', 'Seul le rectangle a 4 angles égaux.', 'Total : 360° pour tout quadrilatère.'],
      check: { q: 'Parallélogramme, Â = 72°. B̂ = ?', ar: 'متوازي أضلاع، Â = 72°. B̂ = ؟', options: [['108°', ''], ['72°', 'tous'], ['288°', 'total']] },
      blanks: [
        { text: 'Les angles opposés d’un parallélogramme sont {0}.', answers: [0], code: 'opposes' },
        { text: 'Deux angles consécutifs ont pour somme {0}.', answers: [2], code: 'consecutifs' },
        { text: 'La somme des 4 angles vaut {0}.', answers: [4], code: 'total' },
      ],
      bank: ['égaux', 'supplémentaires', '180°', '90°', '360°'] },
  ],
  example: {
    intro: 'EFGH est un parallélogramme et Ê = 47°. Calculer :', expr: 'F̂, Ĝ et Ĥ',
    methods: [
      { name: 'Propriétés', ar: 'الخاصيات', steps: [
        { predict: { q: 'Ĝ = ?', options: [['47°', ''], ['133°', 'opposes']] }, op: 'opposé', lines: ['Ĝ = Ê = 47°'], why: 'Angles opposés.' },
        { predict: { q: 'F̂ = ?', options: [['133°', ''], ['47°', 'tous'], ['313°', 'total']] }, op: 'consécutif', lines: ['F̂ = 180 − 47 = 133°'], why: 'Angles consécutifs.' },
        { lines: ['Ĥ = F̂ = 133°. Total : 47 + 133 + 47 + 133 = 360 ✓'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Parallélogramme : Â = 50°, donc Ĉ = 130°.', ar: 'متوازي أضلاع: Â = 50° إذن Ĉ = 130°.', truth: false, code: 'opposes', why: 'Ĉ = Â = 50°.' },
    { claim: 'Parallélogramme : Â = 50°, donc B̂ = 130°.', ar: 'متوازي أضلاع: Â = 50° إذن B̂ = 130°.', truth: true, code: 'consecutifs', why: '180 − 50.' },
    { claim: 'Les angles d’un quadrilatère font 180° en tout.', ar: 'مجموع زوايا الرباعي 180°.', truth: false, code: 'total', why: '360°.' },
  ],
  ensemble: {
    intro: 'Un parallélogramme a un angle de 118°. Calculons :', expr: 'les autres angles',
    steps: [
      { type: 'num', q: 'A. L’angle opposé = …', ans: 118, traps: [[62, 'opposes']], hint: 'Opposés : égaux.' },
      { type: 'num', q: 'B. Un angle consécutif = …', ans: 62, traps: [[118, 'tous'], [242, 'total']], hint: '180 − 118.' },
      { type: 'num', q: 'C. Somme des quatre = …', ans: 360, traps: [[180, 'total']], hint: '118 + 62 + 118 + 62.' },
    ],
  },
  practice: {
    prompt: 'ABCD est un parallélogramme. Calcule l’angle demandé, en degrés.', newLabel: 'Nouveau parallélogramme',
    levels: [
      { label: 'Niveau 1 · Angle opposé', make(R) { const a = R.int(30, 150); if (a === 90) return this.make(R);
        return numQ({ text: `Â = ${a}°. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: a, traps: [[180 - a, 'opposes'], [360 - a, 'total']], hint: 'Ĉ est opposé à Â.' }); } },
      { label: 'Niveau 2 · Angle consécutif', make(R) { const a = R.int(30, 150); if (a === 90) return this.make(R);
        return numQ({ text: `Â = ${a}°. Calcule B̂.`, label: 'B̂', unit: '°', ans: 180 - a, traps: [[a, 'tous'], [360 - a, 'total']], hint: `180 − ${a}.` }); } },
      { label: 'Niveau 3 · Deux angles en relation', make(R) { const k = R.pick([2, 3, 4, 5]), x = 180 / (k + 1);
        return numQ({ text: `B̂ = ${k} × Â. Calcule Â.`, label: 'Â', unit: '°', ans: x, traps: [[360 / (k + 1), 'total'], [180 / k, 'consecutifs']], hint: `Â + ${k}Â = 180°.` }); } },
    ],
  },
  life: {
    q: 'Une étagère pliante forme un parallélogramme. Un angle mesure 72°. Combien mesure l’angle voisin, en degrés ?',
    ar: 'رف قابل للطي يشكل متوازي أضلاع. زاوية منه قياسها 72°. كم قياس الزاوية المجاورة لها بالدرجات؟',
    label: 'Angle', unit: '°', ans: 108, traps: [[72, 'tous'], [288, 'total']],
    hint: '180 − 72.',
  },
  check: [
    { type: 'mcq', q: 'Parallélogramme : Â = 100°. Ĉ = ?', ar: 'متوازي أضلاع: Â = 100°. Ĉ = ؟', options: [['100°', ''], ['80°', 'opposes']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un parallélogramme qui a un angle droit est…', ar: 'متوازي أضلاع له زاوية قائمة هو…', options: [['un rectangle', ''], ['un losange', 'tous']] },
  ],
  pass: 4,
  challenge: { text: 'Dans un parallélogramme, Â − B̂ = 40°. Calcule Â.', label: 'Â', unit: '°', ans: 110,
    hint: 'Â + B̂ = 180°.' },
  summary: [
    { text: 'Je trouve l’angle opposé.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un angle consécutif.', from: ['p1', 'c2'] },
    { text: 'Je résous un problème d’angles.', from: ['p2', 'c3'] },
    { text: 'Je connais la somme 360°.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
