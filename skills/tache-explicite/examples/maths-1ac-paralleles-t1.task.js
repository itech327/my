/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Parallèles et sécante',
    tache: 1, total: 3,
    title: 'Reconnaître les couples d’angles',
    titleAr: 'التعرف على أزواج الزوايا',
    objective: 'Reconnaître les angles alternes-internes et correspondants formés par deux droites et une sécante.',
    objectiveAr: 'التعرف على الزوايا المتبادلة داخليًا والمتناظرة التي يكونها مستقيمان وقاطع.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    alternes: { fr: 'Alternes-internes : de part et d’autre de la sécante, ENTRE les deux droites.', ar: 'المتبادلتان داخليًا: من جهتي القاطع وبين المستقيمين.' },
    correspondants: { fr: 'Correspondants : du même côté de la sécante, à la même « place » (l’un dedans, l’autre dehors).', ar: 'المتناظرتان: في نفس جهة القاطع وفي نفس «الموضع» (إحداهما داخل والأخرى خارج).' },
    opposes: { fr: 'Opposés par le sommet : même sommet, côtés dans le prolongement.', ar: 'المتقابلتان بالرأس: نفس الرأس والأضلاع في امتداد بعضها.' },
    parallele: { fr: 'Les angles alternes-internes ou correspondants ne sont égaux que si les droites sont parallèles.', ar: 'الزوايا المتبادلة داخليًا أو المتناظرة لا تتساوى إلا إذا كان المستقيمان متوازيين.' },
  },
  keywords: [
    { fr: 'Sécante', ar: 'القاطع', def: 'Droite qui coupe les deux autres.', ex: '' },
    { fr: 'Alternes-internes', ar: 'متبادلتان داخليًا', def: 'Côtés opposés de la sécante, entre les droites.', ex: '' },
    { fr: 'Correspondants', ar: 'متناظرتان', def: 'Même côté, même position.', ex: '' },
    { fr: 'Alternes-externes', ar: 'متبادلتان خارجيًا', def: 'Côtés opposés, à l’extérieur.', ex: '' },
    { fr: 'Opposés par le sommet', ar: 'متقابلتان بالرأس', def: 'Toujours égaux.', ex: '' },
    { fr: 'Supplémentaires', ar: 'متكاملتان', def: 'Somme 180°.', ex: '' },
  ],
  prepare: [
    { q: 'Deux angles opposés par le sommet sont…', ar: 'زاويتان متقابلتان بالرأس…', options: [['égaux', ''], ['supplémentaires', 'opposes']] },
    { q: '180 − 65 = ?', ar: '180 − 65 = ؟', options: [['115', ''], ['125', 'opposes']] },
    { q: 'Alternes-internes : les deux angles sont…', ar: 'المتبادلتان داخليًا: الزاويتان…', options: [['de part et d’autre de la sécante', ''], ['du même côté', 'alternes']] },
  ],
  target: {
    task: 'Nommer un couple d’angles et dire s’ils sont égaux.',
    ar: 'تسمية زوج من الزوايا وتحديد هل هما متساويتان.',
    criteria: ['Je repère la sécante et les deux droites.', 'Je regarde côté de la sécante et intérieur / extérieur.', 'Égaux si les droites sont parallèles.'],
    method: ['Même sommet, prolongés : opposés par le sommet.', 'Côtés opposés, entre les droites : alternes-internes.', 'Même côté, même position : correspondants.', 'Égaux si (d) // (d′).'],
  },
  retiens: [
    { title: 'Les noms', ar: 'الأسماء', lines: ['(d) et (d′) coupées par la sécante (Δ).', 'Alternes-internes : entre (d) et (d′), de part et d’autre de (Δ).', 'Correspondants : même côté de (Δ), même position.'],
      check: { q: 'Deux angles du même côté de la sécante, l’un au-dessus de (d), l’autre au-dessus de (d′) :', ar: 'زاويتان في نفس جهة القاطع، إحداهما فوق (d) والأخرى فوق (d′):', options: [['correspondants', ''], ['alternes-internes', 'alternes']] } },
    { title: 'Égaux si parallèles', ar: 'متساوية إذا توازت', lines: ['Si (d) // (d′) : alternes-internes égaux.', 'Si (d) // (d′) : correspondants égaux.', 'Sinon, pas forcément.'],
      check: { q: '(d) // (d′). Un angle mesure 70°, son correspondant mesure…', ar: '(d) // (d′). زاوية قياسها 70°، الزاوية المناظرة لها…', options: [['70°', ''], ['110°', 'correspondants']] },
      blanks: [
        { text: 'Alternes-internes : de part et d’autre de la sécante, {0} les droites.', answers: [0], code: 'alternes' },
        { text: 'Correspondants : du {0} côté de la sécante.', answers: [2], code: 'correspondants' },
        { text: 'Ils sont égaux si les droites sont {0}.', answers: [4], code: 'parallele' },
      ],
      bank: ['entre', 'hors de', 'même', 'autre', 'parallèles', 'sécantes'] },
  ],
  example: {
    intro: '(d) // (d′), coupées par (Δ). L’angle en A (au-dessus de (d), à droite de (Δ)) mesure 55°. Calculer :', expr: 'l’angle correspondant en B et l’angle alterne-interne',
    methods: [
      { name: 'Propriétés', ar: 'الخاصيات', steps: [
        { predict: { q: 'Correspondant en B (au-dessus de (d′), à droite) :', options: [['55°', ''], ['125°', 'correspondants']] }, op: 'correspondants', lines: ['55°'], why: 'Droites parallèles.' },
        { predict: { q: 'L’angle sous (d) à droite en A mesure…', options: [['125°', ''], ['55°', 'opposes']] }, op: 'supplémentaire', lines: ['180 − 55 = 125°'], why: 'Angles adjacents sur (d).' },
        { lines: ['Son alterne-interne en B (au-dessus de (d′), à gauche) : 125°'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Deux angles alternes-internes sont toujours égaux.', ar: 'زاويتان متبادلتان داخليًا متساويتان دائمًا.', truth: false, code: 'parallele', why: 'seulement si les droites sont parallèles.' },
    { claim: 'Opposés par le sommet : toujours égaux.', ar: 'متقابلتان بالرأس: متساويتان دائمًا.', truth: true, code: 'opposes', why: '' },
    { claim: 'Correspondants : de part et d’autre de la sécante.', ar: 'المتناظرتان: من جهتي القاطع.', truth: false, code: 'correspondants', why: 'du même côté.' },
  ],
  ensemble: {
    intro: '(d) // (d′). En A sur (d), un angle mesure 128°.', expr: 'angle = 128°',
    steps: [
      { type: 'num', q: 'A. Son opposé par le sommet = …', ans: 128, traps: [[52, 'opposes']], hint: '' },
      { type: 'num', q: 'B. Son voisin sur (d) = …', ans: 52, traps: [[128, 'opposes']], hint: '180 − 128.' },
      { type: 'num', q: 'C. Son correspondant en B = …', ans: 128, traps: [[52, 'correspondants']], hint: 'Parallèles.' },
    ],
  },
  practice: {
    prompt: '(d) // (d′) sont coupées par une sécante. Calcule l’angle demandé, en degrés.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Correspondant', make(R) { const a = R.int(20, 160); if (a === 90) return this.make(R);
        return numQ({ text: `Un angle mesure ${a}°. Son correspondant mesure ?`, label: 'Angle', unit: '°', ans: a, traps: [[180 - a, 'correspondants'], [90 - a > 0 ? 90 - a : 360 - a, 'parallele']], hint: 'Parallèles : égaux.' }); } },
      { label: 'Niveau 2 · Alterne-interne', make(R) { const a = R.int(20, 160); if (a === 90) return this.make(R);
        return numQ({ text: `Un angle intérieur mesure ${a}°. Son alterne-interne mesure ?`, label: 'Angle', unit: '°', ans: a, traps: [[180 - a, 'alternes'], [360 - a, 'parallele']], hint: 'Parallèles : égaux.' }); } },
      { label: 'Niveau 3 · Angle voisin', make(R) { const a = R.int(20, 160); if (a === 90) return this.make(R);
        return numQ({ text: `Un angle mesure ${a}°. L’angle adjacent sur la même droite (supplémentaire) mesure ?`, label: 'Angle', unit: '°', ans: 180 - a, traps: [[a, 'opposes'], [Math.abs(90 - a), 'opposes']].filter(t => t[0] !== 180 - a), hint: `180 − ${a}.` }); } },
    ],
  },
  life: {
    q: 'Les rails d’un passage à niveau sont parallèles. La route coupe le premier rail sous un angle de 63°. Sous quel angle coupe-t-elle le second rail (angle correspondant) ?',
    ar: 'سكتا قطار متوازيتان. الطريق يقطع السكة الأولى تحت زاوية 63°. تحت أي زاوية يقطع السكة الثانية (الزاوية المناظرة)؟',
    label: 'Angle', unit: '°', ans: 63, traps: [[117, 'correspondants'], [27, 'parallele']],
    hint: 'Parallèles.',
  },
  check: [
    { type: 'mcq', q: 'Deux angles alternes-internes sont…', ar: 'الزاويتان المتبادلتان داخليًا…', options: [['de part et d’autre de la sécante, entre les droites', ''], ['du même côté de la sécante', 'alternes']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si les droites ne sont pas parallèles, deux angles correspondants…', ar: 'إذا لم يكن المستقيمان متوازيين، فالزاويتان المتناظرتان…', options: [['ne sont pas forcément égaux', ''], ['sont égaux', 'parallele']] },
  ],
  pass: 4,
  challenge: { text: '(d) // (d′). Deux angles alternes-internes mesurent (3x + 10)° et (5x − 30)°. Calcule x.', label: 'x', ans: 20,
    hint: '3x + 10 = 5x − 30.' },
  summary: [
    { text: 'J’utilise les angles correspondants.', from: ['p0', 'ret0'] },
    { text: 'J’utilise les angles alternes-internes.', from: ['p1', 'c2'] },
    { text: 'J’utilise les angles supplémentaires.', from: ['p2', 'c3'] },
    { text: 'Je sais quand ils sont égaux.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
