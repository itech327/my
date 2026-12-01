/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les angles du triangle',
    tache: 3, total: 3,
    title: 'Angles complémentaires, supplémentaires, opposés',
    titleAr: 'الزوايا المتتامة والمتكاملة والمتقابلة بالرأس',
    objective: 'Reconnaître ces couples d’angles et calculer un angle manquant.',
    objectiveAr: 'التعرف على هذه الأزواج من الزوايا وحساب زاوية ناقصة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    melange: { fr: 'Complémentaires → 90°. Supplémentaires → 180°. Ne les confonds pas.', ar: 'متتامتان ← 90°. متكاملتان ← 180°. لا تخلط بينهما.' },
    oppose: { fr: 'Deux angles opposés par le sommet sont ÉGAUX, ils ne font pas 180°.', ar: 'زاويتان متقابلتان بالرأس متساويتان، ومجموعهما ليس بالضرورة 180°.' },
    adjacent: { fr: 'Deux angles côte à côte sur une droite sont supplémentaires (180°).', ar: 'زاويتان متجاورتان على مستقيم متكاملتان (180°).' },
    calcul: { fr: 'Vérifie ta soustraction : 180 − 47 = 133.', ar: 'تحقق من الطرح: 180 − 47 = 133.' },
  },
  keywords: [
    { fr: 'Complémentaires', ar: 'متتامتان', def: 'Somme = 90°.', ex: '35° et 55°' },
    { fr: 'Supplémentaires', ar: 'متكاملتان', def: 'Somme = 180°.', ex: '110° et 70°' },
    { fr: 'Adjacents', ar: 'متجاورتان', def: 'Même sommet, un côté commun.', ex: '' },
    { fr: 'Opposés par le sommet', ar: 'متقابلتان بالرأس', def: 'Formés par deux droites sécantes : égaux.', ex: '40° et 40°' },
    { fr: 'Angle plat', ar: 'زاوية مستقيمة', def: '180°.', ex: 'une droite' },
    { fr: 'Angle droit', ar: 'زاوية قائمة', def: '90°.', ex: 'coin d’une feuille' },
  ],
  prepare: [
    { q: '90 − 37 = ?', ar: '90 − 37 = ؟', options: [['53', ''], ['143', 'melange']] },
    { q: '180 − 47 = ?', ar: '180 − 47 = ؟', options: [['133', ''], ['143', 'calcul']] },
    { q: 'Un angle plat mesure…', ar: 'الزاوية المستقيمة قياسها…', options: [['180°', ''], ['90°', 'melange']] },
  ],
  target: {
    task: 'Calculer un angle grâce à un angle complémentaire, supplémentaire ou opposé.',
    ar: 'حساب زاوية بواسطة زاوية متتامة أو متكاملة أو متقابلة بالرأس.',
    criteria: ['Je reconnais la relation entre les deux angles.', 'J’utilise 90°, 180° ou l’égalité.', 'Je vérifie mon calcul.'],
    method: ['Complémentaire : 90 − angle.', 'Supplémentaire : 180 − angle.', 'Opposé par le sommet : même mesure.', 'Vérifier la somme.'],
  },
  retiens: [
    { title: 'Complémentaires et supplémentaires', ar: 'المتتامتان والمتكاملتان', lines: ['Complémentaire de 25° : 90 − 25 = 65°.', 'Supplémentaire de 25° : 180 − 25 = 155°.', 'Deux angles adjacents sur une droite : supplémentaires.'],
      check: { q: 'Supplémentaire de 64° ?', ar: 'المكمل لـ 64°؟', options: [['116°', ''], ['26°', 'melange']] } },
    { title: 'Opposés par le sommet', ar: 'المتقابلتان بالرأس', lines: ['Deux droites se coupent en O.', 'Les angles opposés sont égaux : 50° et 50°.', 'Les angles voisins sont supplémentaires : 50° et 130°.'],
      check: { q: 'Deux droites sécantes : un angle mesure 72°. L’angle opposé mesure…', ar: 'مستقيمان متقاطعان: زاوية قياسها 72°. الزاوية المقابلة بالرأس…', options: [['72°', ''], ['108°', 'oppose'], ['18°', 'melange']] },
      blanks: [
        { text: 'Deux angles complémentaires font {0}.', answers: [0], code: 'melange' },
        { text: 'Deux angles supplémentaires font {0}.', answers: [1], code: 'melange' },
        { text: 'Deux angles opposés par le sommet sont {0}.', answers: [2], code: 'oppose' },
      ],
      bank: ['90°', '180°', 'égaux', '360°', 'différents'] },
  ],
  example: {
    intro: 'Deux droites se coupent en O. Un des angles mesure 58°. Calculer :', expr: 'les trois autres angles',
    methods: [
      { name: 'Relations', ar: 'العلاقات', steps: [
        { predict: { q: 'L’angle opposé mesure…', options: [['58°', ''], ['122°', 'oppose']] }, op: 'opposé', lines: ['Opposé : 58°'], why: 'Opposés par le sommet : égaux.' },
        { predict: { q: 'Un angle voisin mesure…', options: [['122°', ''], ['32°', 'melange']] }, op: 'voisin', lines: ['Voisin : 180 − 58 = 122°'], why: 'Adjacents sur une droite.' },
        { lines: ['58°, 122°, 58°, 122° (total 360°)'], why: 'Le 4e est opposé au voisin.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '40° et 50° sont complémentaires.', ar: '40° و 50° متتامتان.', truth: true, code: 'melange', why: '40 + 50 = 90.' },
    { claim: '40° et 50° sont supplémentaires.', ar: '40° و 50° متكاملتان.', truth: false, code: 'melange', why: 'il faudrait 180°.' },
    { claim: 'Deux angles opposés par le sommet font toujours 180°.', ar: 'زاويتان متقابلتان بالرأس مجموعهما دائمًا 180°.', truth: false, code: 'oppose', why: 'ils sont égaux.' },
  ],
  ensemble: {
    intro: 'Sur une droite, deux angles adjacents : l’un mesure 3 fois l’autre. Calculons :', expr: 'x + 3x = 180',
    steps: [
      { type: 'num', q: 'A. 4x = 180, x = …', ans: 45, traps: [[22.5, 'melange']], hint: '180 ÷ 4.' },
      { type: 'num', q: 'B. Le grand angle = …', ans: 135, traps: [[67.5, 'melange']], hint: '3 × 45.' },
      { type: 'mcq', q: 'C. Vérification : 45 + 135 = …', options: [['180 ✓', ''], ['90', 'melange']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouvel angle',
    levels: [
      { label: 'Niveau 1 · Complémentaire', make(R) {
        const a = r1(R.int(50, 850) / 10); if (a === 45) return this.make(R);
        return numQ({ text: `Calcule le complémentaire de ${N(a)}°.`, label: 'Angle', unit: '°', ans: r1(90 - a), traps: [[r1(180 - a), 'melange'], [a, 'oppose']], hint: `90 − ${N(a)}.` });
      } },
      { label: 'Niveau 2 · Supplémentaire', make(R) {
        const a = r1(R.int(50, 1750) / 10); if (a === 90) return this.make(R);
        return numQ({ text: `Calcule le supplémentaire de ${N(a)}°.`, label: 'Angle', unit: '°', ans: r1(180 - a), traps: a < 90 ? [[r1(90 - a), 'melange'], [a, 'oppose']] : [[a, 'oppose'], [r1(360 - a), 'melange']], hint: `180 − ${N(a)}.` });
      } },
      { label: 'Niveau 3 · Droites sécantes', make(R) {
        const a = R.int(15, 165); if (a === 90) return this.make(R);
        if (R.int(0, 1)) return numQ({ text: `Deux droites se coupent en O. Un angle mesure ${a}°. Calcule l’angle qui lui est opposé par le sommet.`, label: 'Opposé', unit: '°', ans: a, traps: [[180 - a, 'oppose'], [360 - a, 'oppose']], hint: 'Opposés : égaux.' });
        return numQ({ text: `Deux droites se coupent en O. Un angle mesure ${a}°. Calcule un angle qui lui est adjacent.`, label: 'Adjacent', unit: '°', ans: 180 - a, traps: [[a, 'adjacent'], [Math.abs(90 - a), 'melange']].filter(t => t[0] !== 180 - a), hint: `180 − ${a}.` });
      } },
    ],
  },
  life: {
    q: 'Une échelle posée au sol fait un angle de 68° avec le sol. Quel angle fait-elle avec le sol de l’autre côté ? (angles adjacents sur une droite)',
    ar: 'سلم موضوع على الأرض يصنع زاوية 68° معها. ما الزاوية التي يصنعها مع الأرض من الجهة الأخرى؟ (زاويتان متجاورتان على مستقيم)',
    label: 'Angle', unit: '°', ans: 112, traps: [[22, 'melange'], [68, 'adjacent']],
    hint: '180 − 68.',
  },
  check: [
    { type: 'mcq', q: '75° et 105° sont…', ar: '75° و 105°…', options: [['supplémentaires', ''], ['complémentaires', 'melange']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Deux droites sécantes forment des angles de 35° et… pour le voisin', ar: 'مستقيمان متقاطعان يكوّنان زاوية 35° و… للمجاورة', options: [['145°', ''], ['35°', 'adjacent'], ['55°', 'melange']] },
  ],
  pass: 4,
  challenge: { text: 'Le complémentaire d’un angle vaut 22°. Calcule son supplémentaire.', label: 'Supplémentaire', unit: '°', ans: 112,
    hint: 'L’angle vaut 68°.' },
  summary: [
    { text: 'Je calcule un complémentaire.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un supplémentaire.', from: ['p1', 'c2'] },
    { text: 'J’utilise les angles de deux droites sécantes.', from: ['p2', 'c3'] },
    { text: 'Je distingue 90° et 180°.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
