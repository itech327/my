/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Parallèles et sécante',
    tache: 3, total: 3,
    title: 'Parallèles et triangles',
    titleAr: 'التوازي والمثلثات',
    objective: 'Combiner angles alternes-internes, correspondants et somme 180° pour calculer des angles.',
    objectiveAr: 'الجمع بين الزوايا المتبادلة داخليًا والمتناظرة والمجموع 180° لحساب زوايا.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    alternes: { fr: 'Avec une parallèle, on reporte un angle grâce aux alternes-internes : il reste égal.', ar: 'مع مستقيم مواز ننقل زاوية بواسطة المتبادلتين داخليًا: تبقى متساوية.' },
    total: { fr: 'La somme des angles d’un triangle vaut 180°.', ar: 'مجموع زوايا المثلث 180°.' },
    plat: { fr: 'Trois angles qui forment un angle plat font 180°.', ar: 'ثلاث زوايا تكوّن زاوية مستقيمة مجموعها 180°.' },
    etapes: { fr: 'Fais une étape à la fois, en justifiant chaque angle.', ar: 'قم بخطوة واحدة في كل مرة مع تبرير كل زاوية.' },
  },
  keywords: [
    { fr: 'Parallèle à un côté', ar: 'مواز لضلع', def: 'Une droite parallèle à (BC) passant par A.', ex: '' },
    { fr: 'Angle plat', ar: 'زاوية مستقيمة', def: '180°.', ex: '' },
    { fr: 'Report d’angle', ar: 'نقل زاوية', def: 'Avec alternes-internes ou correspondants.', ex: '' },
    { fr: 'Somme 180°', ar: 'المجموع 180°', def: 'Dans un triangle.', ex: '' },
    { fr: 'Justification', ar: 'تبرير', def: 'Nommer la propriété utilisée.', ex: '' },
    { fr: 'Trapèze', ar: 'شبه منحرف', def: 'Deux côtés parallèles : angles intérieurs supplémentaires.', ex: '' },
  ],
  prepare: [
    { q: '180 − 50 − 65 = ?', ar: '180 − 50 − 65 = ؟', options: [['65', ''], ['115', 'total']] },
    { q: '(d) // (BC). L’alterne-interne d’un angle de 40° mesure…', ar: '(d) // (BC). المتبادلة داخليًا مع زاوية 40° قياسها…', options: [['40°', ''], ['140°', 'alternes']] },
    { q: 'Trois angles sur une droite : 50°, 70° et…', ar: 'ثلاث زوايا على مستقيم: 50° و 70° و…', options: [['60°', ''], ['240°', 'plat']] },
  ],
  target: {
    task: 'Calculer un angle dans une figure avec parallèles et triangle.',
    ar: 'حساب زاوية في شكل به متوازيان ومثلث.',
    criteria: ['Je repère les parallèles et la sécante utile.', 'Je reporte un angle (alternes-internes, correspondants).', 'Je termine avec 180° (triangle ou angle plat).'],
    method: ['Identifier les parallèles.', 'Reporter un angle.', 'Utiliser 180°.', 'Vérifier.'],
  },
  retiens: [
    { title: 'La preuve des 180°', ar: 'برهان 180°', lines: ['Par A, on trace (d) // (BC).', 'Les angles B et C se reportent en A (alternes-internes).', 'Ils forment avec Â un angle plat : Â + B̂ + Ĉ = 180°.'],
      check: { q: '(d) // (BC) par A. L’angle entre (d) et [AB] vaut…', ar: '(d) // (BC) يمر من A. الزاوية بين (d) و [AB] تساوي…', options: [['B̂', ''], ['180° − B̂', 'alternes']] } },
    { title: 'Le trapèze', ar: 'شبه المنحرف', lines: ['ABCD trapèze, (AB) // (DC).', 'Â + D̂ = 180° et B̂ + Ĉ = 180°.', 'Â = 70° : D̂ = 110°.'],
      check: { q: 'Trapèze (AB) // (DC), B̂ = 115°. Ĉ = ?', ar: 'شبه منحرف (AB) // (DC)، B̂ = 115°. Ĉ = ؟', options: [['65°', ''], ['115°', 'alternes'], ['245°', 'total']] },
      blanks: [
        { text: 'Avec une parallèle, un angle alterne-interne reste {0}.', answers: [0], code: 'alternes' },
        { text: 'Un angle plat mesure {0}.', answers: [2], code: 'plat' },
        { text: 'Dans un trapèze, deux angles sur un même côté oblique sont {0}.', answers: [4], code: 'total' },
      ],
      bank: ['égal', 'double', '180°', '90°', 'supplémentaires', 'égaux'] },
  ],
  example: {
    intro: 'Triangle ABC, (d) // (BC) passe par A. L’angle entre (d) et [AB] vaut 48°, celui entre (d) et [AC] vaut 67°. Calculer :', expr: 'B̂, Ĉ et Â',
    methods: [
      { name: 'Report', ar: 'النقل', steps: [
        { predict: { q: 'B̂ = ?', options: [['48°', ''], ['132°', 'alternes']] }, op: 'alternes-internes', lines: ['B̂ = 48°'], why: '' },
        { op: 'alternes-internes', lines: ['Ĉ = 67°'], why: '' },
        { predict: { q: 'Â = ?', options: [['65°', ''], ['115°', 'plat']] }, op: 'angle plat', lines: ['Â = 180 − 48 − 67 = 65°'], why: '' },
        { lines: ['B̂ = 48°, Ĉ = 67°, Â = 65°'], why: 'Somme 180° ✓', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Trapèze (AB) // (DC), Â = 80° : D̂ = 80°.', ar: 'شبه منحرف (AB) // (DC)، Â = 80°: D̂ = 80°.', truth: false, code: 'total', why: 'D̂ = 100°.' },
    { claim: 'L’angle reporté par alternes-internes garde sa mesure.', ar: 'الزاوية المنقولة بالمتبادلتين داخليًا تحتفظ بقياسها.', truth: true, code: 'alternes', why: '' },
    { claim: 'Trois angles d’un angle plat : 40°, 60°, 90°.', ar: 'ثلاث زوايا لزاوية مستقيمة: 40° و 60° و 90°.', truth: false, code: 'plat', why: '190° ≠ 180°.' },
  ],
  ensemble: {
    intro: 'Trapèze ABCD avec (AB) // (DC), Â = 104° et Ĉ = 59°.', expr: 'Â = 104° · Ĉ = 59°',
    steps: [
      { type: 'num', q: 'A. D̂ = …', ans: 76, traps: [[104, 'alternes'], [256, 'total']], hint: '180 − 104.' },
      { type: 'num', q: 'B. B̂ = …', ans: 121, traps: [[59, 'alternes']], hint: '180 − 59.' },
      { type: 'num', q: 'C. Somme des 4 angles = …', ans: 360, traps: [[180, 'total']], hint: '' },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle demandé, en degrés.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Trapèze', make(R) { const a = R.int(30, 150); if (a === 90) return this.make(R);
        return numQ({ text: `Trapèze ABCD, (AB) // (DC), Â = ${a}°. Calcule D̂.`, label: 'D̂', unit: '°', ans: 180 - a, traps: [[a, 'alternes'], [360 - a, 'total']], hint: `180 − ${a}.` }); } },
      { label: 'Niveau 2 · Parallèle par A', make(R) { const b = R.int(25, 80), c = R.int(25, 80);
        return numQ({ text: `(d) // (BC) passe par A. L’angle entre (d) et [AB] vaut ${b}°, entre (d) et [AC] vaut ${c}°. Calcule Â.`, label: 'Â', unit: '°', ans: 180 - b - c, traps: [[b + c, 'plat'], [360 - b - c, 'total']].filter(t => t[0] !== 180 - b - c), hint: `180 − ${b} − ${c}.` }); } },
      { label: 'Niveau 3 · Deux étapes', make(R) { const b = R.int(30, 75), a = R.int(30, 110 - b + 40); const c = 180 - a - b; if (c <= 10) return this.make(R);
        return numQ({ text: `Dans ABC, Â = ${a}°. (d) // (BC) passe par A et fait ${b}° avec [AB]. Calcule Ĉ.`, label: 'Ĉ', unit: '°', ans: c, traps: [[180 - b, 'alternes'], [b, 'etapes'], [a + b, 'total']].filter(t => t[0] !== c), hint: `B̂ = ${b}°, puis 180 − ${a} − ${b}.` }); } },
    ],
  },
  life: {
    q: 'Un toit en trapèze a ses deux bords horizontaux parallèles. La pente fait 32° avec le bord du bas. Quel angle (intérieur) fait-elle avec le bord du haut ?',
    ar: 'سقف على شكل شبه منحرف حافتاه الأفقيتان متوازيتان. المنحدر يصنع 32° مع الحافة السفلى. ما الزاوية الداخلية التي يصنعها مع الحافة العليا؟',
    label: 'Angle', unit: '°', ans: 148, traps: [[32, 'alternes'], [58, 'plat']],
    hint: '180 − 32.',
  },
  check: [
    { type: 'mcq', q: 'Trapèze (AB) // (DC) : Â + D̂ = ?', ar: 'شبه منحرف (AB) // (DC): Â + D̂ = ؟', options: [['180°', ''], ['360°', 'total'], ['90°', 'plat']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour reporter un angle de B en A, on trace…', ar: 'لنقل زاوية من B إلى A نرسم…', options: [['la parallèle à (BC) par A', ''], ['la perpendiculaire à (BC) par A', 'etapes']] },
  ],
  pass: 4,
  challenge: { text: 'Trapèze (AB) // (DC), Â = 2 × D̂. Calcule Â.', label: 'Â', unit: '°', ans: 120,
    hint: '3 × D̂ = 180.' },
  summary: [
    { text: 'J’utilise les angles d’un trapèze.', from: ['p0', 'ret0'] },
    { text: 'Je reporte des angles avec une parallèle.', from: ['p1', 'c2'] },
    { text: 'J’enchaîne deux étapes.', from: ['p2', 'c3'] },
    { text: 'Je connais l’angle plat.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
