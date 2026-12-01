/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les angles du triangle',
    tache: 1, total: 3,
    title: 'La somme des angles d’un triangle',
    titleAr: 'مجموع قياسات زوايا مثلث',
    objective: 'Utiliser la somme 180° pour calculer le troisième angle d’un triangle.',
    objectiveAr: 'استعمال المجموع 180° لحساب الزاوية الثالثة في مثلث.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    total: { fr: 'La somme des trois angles d’un triangle vaut 180°, pas 360° (ça, c’est un quadrilatère).', ar: 'مجموع زوايا المثلث 180° وليس 360° (هذا للرباعي).' },
    deux: { fr: 'On enlève LES DEUX angles connus de 180°.', ar: 'نطرح الزاويتين المعلومتين معًا من 180°.' },
    calcul: { fr: 'Additionne d’abord les deux angles, puis soustrais de 180 : 180 − (50 + 70) = 60.', ar: 'اجمع أولًا الزاويتين ثم اطرح من 180: 180 − (50 + 70) = 60.' },
    existe: { fr: 'Si les deux angles font déjà 180° ou plus, le triangle n’existe pas.', ar: 'إذا كان مجموع الزاويتين 180° أو أكثر فالمثلث غير موجود.' },
    degre: { fr: 'Les angles se mesurent en degrés ; la somme ne dépend pas de la taille du triangle.', ar: 'تقاس الزوايا بالدرجات؛ المجموع لا يتعلق بحجم المثلث.' },
  },
  keywords: [
    { fr: 'Angle', ar: 'زاوية', def: 'Mesuré en degrés (°).', ex: '45°' },
    { fr: 'Somme des angles', ar: 'مجموع الزوايا', def: 'Dans tout triangle : 180°.', ex: '50° + 60° + 70°' },
    { fr: 'Troisième angle', ar: 'الزاوية الثالثة', def: '180° − (Â + B̂).', ex: '180 − 110 = 70' },
    { fr: 'Angle aigu', ar: 'زاوية حادة', def: 'Moins de 90°.', ex: '35°' },
    { fr: 'Angle obtus', ar: 'زاوية منفرجة', def: 'Entre 90° et 180°.', ex: '120°' },
    { fr: 'Triangle', ar: 'مثلث', def: 'Trois côtés, trois angles.', ex: 'ABC' },
  ],
  prepare: [
    { q: '180 − 75 = ?', ar: '180 − 75 = ؟', options: [['105', ''], ['115', 'calcul']] },
    { q: '180 − (40 + 65) = ?', ar: '180 − (40 + 65) = ؟', options: [['75', ''], ['205', 'calcul'], ['140', 'deux']] },
    { q: 'La somme des angles d’un triangle vaut…', ar: 'مجموع زوايا مثلث يساوي…', options: [['180°', ''], ['360°', 'total']] },
  ],
  target: {
    task: 'Calculer un angle d’un triangle à partir des deux autres.',
    ar: 'حساب زاوية في مثلث انطلاقًا من الزاويتين الأخريين.',
    criteria: ['Je sais que la somme vaut 180°.', 'J’additionne les deux angles connus.', 'Je soustrais de 180° et je vérifie.'],
    method: ['Â + B̂ + Ĉ = 180°.', 'Ajouter les deux angles connus.', 'Ĉ = 180° − (Â + B̂).', 'Vérifier : la somme fait 180°.'],
  },
  retiens: [
    { title: 'La règle', ar: 'القاعدة', lines: ['Dans tout triangle ABC : Â + B̂ + Ĉ = 180°.', 'Â = 45°, B̂ = 65° : Ĉ = 180 − 110 = 70°.', 'Vérification : 45 + 65 + 70 = 180 ✓.'],
      check: { q: 'Â = 30°, B̂ = 100°. Ĉ = ?', ar: 'Â = 30° و B̂ = 100°. Ĉ = ؟', options: [['50°', ''], ['230°', 'total'], ['80°', 'deux']] } },
    { title: 'Le triangle existe-t-il ?', ar: 'هل المثلث موجود؟', lines: ['Â = 95° et B̂ = 90° : 185° > 180°.', 'Impossible : ce triangle n’existe pas.', 'Les deux angles connus doivent faire moins de 180°.'],
      check: { q: 'Â = 120° et B̂ = 70°. Le triangle…', ar: 'Â = 120° و B̂ = 70°. المثلث…', options: [['n’existe pas', ''], ['a Ĉ = 10°', 'existe']] },
      blanks: [
        { text: 'La somme des angles d’un triangle vaut {0}.', answers: [0], code: 'total' },
        { text: 'Ĉ = 180° − ({0}).', answers: [2], code: 'deux' },
        { text: 'Un grand triangle a une somme de {0}.', answers: [4], code: 'degre' },
      ],
      bank: ['180°', '360°', 'Â + B̂', 'Â', '180° aussi', 'plus de 180°'] },
  ],
  example: {
    intro: 'Dans le triangle RST, R̂ = 38° et Ŝ = 77°. Calculer :', expr: 'T̂',
    methods: [
      { name: 'Somme', ar: 'المجموع', steps: [
        { predict: { q: 'R̂ + Ŝ = ?', options: [['115°', ''], ['105°', 'calcul']] }, op: '+', lines: ['R̂ + Ŝ = 38 + 77 = 115°'], why: '' },
        { predict: { q: 'T̂ = ?', options: [['65°', ''], ['245°', 'total'], ['142°', 'deux']] }, op: '180 −', lines: ['T̂ = 180 − 115 = 65°'], why: 'La somme vaut 180°.' },
        { lines: ['Vérification : 38 + 77 + 65 = 180 ✓'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Â = 60° et B̂ = 60°, donc Ĉ = 240°.', ar: 'Â = 60° و B̂ = 60° إذن Ĉ = 240°.', truth: false, code: 'total', why: 'Ĉ = 180 − 120 = 60°.' },
    { claim: 'Un triangle peut avoir deux angles obtus.', ar: 'يمكن لمثلث أن يحتوي زاويتين منفرجتين.', truth: false, code: 'existe', why: 'deux angles de plus de 90° dépassent déjà 180°.' },
    { claim: 'Â = 25°, B̂ = 35° donnent Ĉ = 120°.', ar: 'Â = 25° و B̂ = 35° يعطيان Ĉ = 120°.', truth: true, code: 'deux', why: '180 − 60.' },
  ],
  ensemble: {
    intro: 'Triangle ABC : Â = 47,5° et B̂ = 82°. Calculons :', expr: 'Ĉ',
    steps: [
      { type: 'num', q: 'A. Â + B̂ = …', ans: 129.5, traps: [[34.5, 'calcul']], hint: '47,5 + 82.' },
      { type: 'num', q: 'B. Ĉ = …', ans: 50.5, traps: [[230.5, 'total'], [132.5, 'deux']], hint: '180 − 129,5.' },
      { type: 'mcq', q: 'C. Ĉ est un angle…', options: [['aigu', ''], ['obtus', 'degre']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · Angles entiers', make(R) {
        const a = R.int(20, 100), b = R.int(15, 150 - a), c = 180 - a - b; if (a === b) return this.make(R);
        return numQ({ text: `Triangle ABC : Â = ${a}° et B̂ = ${b}°. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: c, traps: [[360 - a - b, 'total'], [180 - a, 'deux'], [180 - b, 'deux']], hint: `180 − (${a} + ${b}).` });
      } },
      { label: 'Niveau 2 · Angles décimaux', make(R) {
        const a = r1(R.int(200, 900) / 10), b = r1(R.int(150, 1500 - a * 10) / 10), c = r1(180 - a - b);
        if (c <= 0 || a === b) return this.make(R);
        return numQ({ text: `Triangle DEF : D̂ = ${String(a).replace('.', ',')}° et Ê = ${String(b).replace('.', ',')}°. Calcule F̂.`, label: 'F̂', unit: '°', ans: c, traps: [[r1(360 - a - b), 'total'], [r1(180 - a), 'deux']], hint: 'Additionne, puis enlève de 180.' });
      } },
      { label: 'Niveau 3 · Un angle double', make(R) {
        const a = R.int(15, 50), b = 2 * a; if (a + b >= 170) return this.make(R);
        return numQ({ text: `Triangle ABC : Â = ${a}° et B̂ est le double de Â. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: 180 - 3 * a, traps: [[180 - 2 * a, 'deux'], [360 - 3 * a, 'total']], hint: `B̂ = ${b}°.` });
      } },
    ],
  },
  life: {
    q: 'Une rampe d’accès forme un triangle avec le sol et le mur. L’angle avec le sol mesure 8°, l’angle au mur mesure 90°. Quel est le troisième angle, en degrés ?',
    ar: 'منحدر يشكل مثلثًا مع الأرض والحائط. الزاوية مع الأرض 8° والزاوية عند الحائط 90°. ما قياس الزاوية الثالثة بالدرجات؟',
    label: 'Angle', unit: '°', ans: 82, traps: [[262, 'total'], [172, 'deux']],
    hint: '180 − 98.',
  },
  check: [
    { type: 'mcq', q: 'Â = 50°, B̂ = 50°. Ĉ = ?', ar: 'Â = 50° و B̂ = 50°. Ĉ = ؟', options: [['80°', ''], ['260°', 'total'], ['130°', 'deux']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Â = 100° et B̂ = 85°. Le triangle…', ar: 'Â = 100° و B̂ = 85°. المثلث…', options: [['n’existe pas', ''], ['a Ĉ = −5°', 'existe']] },
  ],
  pass: 4,
  challenge: { text: 'Dans un triangle, les trois angles sont x, 2x et 3x. Calcule le plus grand angle.', label: 'Plus grand', unit: '°', ans: 90,
    hint: '6x = 180.' },
  summary: [
    { text: 'Je calcule le 3e angle.', from: ['p0', 'ret0'] },
    { text: 'Je calcule avec des décimaux.', from: ['p1', 'c2'] },
    { text: 'Je résous un petit problème d’angles.', from: ['p2', 'c3'] },
    { text: 'Je sais si un triangle existe.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
