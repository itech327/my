/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Parallèles et sécante',
    tache: 2, total: 3,
    title: 'Les droites sont-elles parallèles ?',
    titleAr: 'هل المستقيمان متوازيان؟',
    objective: 'Utiliser les angles pour prouver que deux droites sont parallèles, ou ne le sont pas.',
    objectiveAr: 'استعمال الزوايا لإثبات توازي مستقيمين أو عدم توازيهما.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    reciproque: { fr: 'Si deux angles alternes-internes (ou correspondants) sont ÉGAUX, alors les droites sont parallèles.', ar: 'إذا كانت زاويتان متبادلتان داخليًا (أو متناظرتان) متساويتين فالمستقيمان متوازيان.' },
    different: { fr: 'S’ils sont différents, les droites ne sont PAS parallèles.', ar: 'إذا كانتا مختلفتين فالمستقيمان غير متوازيين.' },
    interieurs: { fr: 'Deux angles intérieurs du même côté de la sécante : supplémentaires (180°) si parallèles, pas égaux.', ar: 'زاويتان داخليتان في نفس جهة القاطع: متكاملتان (180°) إذا توازى المستقيمان، وليستا متساويتين.' },
    calcul: { fr: 'Vérifie ta soustraction : 180 − 73 = 107.', ar: 'تحقق من الطرح: 180 − 73 = 107.' },
  },
  keywords: [
    { fr: 'Réciproque', ar: 'العكس', def: 'Angles égaux ⇒ droites parallèles.', ex: '' },
    { fr: 'Contraposée', ar: 'المضاد للعكس', def: 'Angles différents ⇒ pas parallèles.', ex: '' },
    { fr: 'Angles intérieurs', ar: 'زاويتان داخليتان', def: 'Entre les droites, même côté : 180° si parallèles.', ex: '' },
    { fr: 'Alternes-internes', ar: 'متبادلتان داخليًا', def: '', ex: '' },
    { fr: 'Correspondants', ar: 'متناظرتان', def: '', ex: '' },
    { fr: 'Preuve', ar: 'برهان', def: 'Propriété + calcul + conclusion.', ex: '' },
  ],
  prepare: [
    { q: '180 − 73 = ?', ar: '180 − 73 = ؟', options: [['107', ''], ['117', 'calcul']] },
    { q: 'Deux angles alternes-internes de 48° et 48° :', ar: 'زاويتان متبادلتان داخليًا 48° و 48°:', options: [['droites parallèles', ''], ['on ne sait pas', 'reciproque']] },
    { q: 'Correspondants de 60° et 62° :', ar: 'متناظرتان 60° و 62°:', options: [['pas parallèles', ''], ['parallèles', 'different']] },
  ],
  target: {
    task: 'Décider si deux droites sont parallèles grâce aux angles.',
    ar: 'تحديد توازي مستقيمين بواسطة الزوايا.',
    criteria: ['Je nomme le couple d’angles.', 'Je compare (égaux, ou somme 180° pour les intérieurs).', 'Je conclus avec la bonne propriété.'],
    method: ['Alternes-internes ou correspondants : égaux ?', 'Intérieurs du même côté : somme 180° ?', 'Oui → parallèles.', 'Non → pas parallèles.'],
  },
  retiens: [
    { title: 'La réciproque', ar: 'العكس', lines: ['Alternes-internes 72° et 72°.', 'Ils sont égaux, donc (d) // (d′).', '72° et 75° : pas parallèles.'],
      check: { q: 'Correspondants 81° et 81°. Donc…', ar: 'متناظرتان 81° و 81°. إذن…', options: [['(d) // (d′)', ''], ['(d) ⊥ (d′)', 'reciproque']] } },
    { title: 'Angles intérieurs', ar: 'الزاويتان الداخليتان', lines: ['Même côté, entre les droites : 115° et 65°.', '115 + 65 = 180 : parallèles.', '115° et 70° : 185°, pas parallèles.'],
      check: { q: 'Intérieurs du même côté : 98° et 82°. Les droites…', ar: 'داخليتان في نفس الجهة: 98° و 82°. المستقيمان…', options: [['sont parallèles', ''], ['ne sont pas parallèles', 'interieurs']] },
      blanks: [
        { text: 'Alternes-internes égaux ⇒ droites {0}.', answers: [0], code: 'reciproque' },
        { text: 'Intérieurs du même côté : somme {0} si parallèles.', answers: [2], code: 'interieurs' },
        { text: 'Angles correspondants différents ⇒ droites {0} parallèles.', answers: [4], code: 'different' },
      ],
      bank: ['parallèles', 'perpendiculaires', '180°', '90°', 'non', 'toujours'] },
  ],
  example: {
    intro: '(Δ) coupe (d) et (d′). Un angle intérieur mesure 134°, l’angle intérieur du même côté mesure 46°.', expr: '134° et 46°',
    methods: [
      { name: 'Intérieurs', ar: 'الداخليتان', steps: [
        { predict: { q: 'Somme = ?', options: [['180°', ''], ['170°', 'calcul']] }, op: '+', lines: ['134 + 46 = 180'], why: '' },
        { predict: { q: 'Conclusion :', options: [['(d) // (d′)', ''], ['pas parallèles', 'interieurs']] }, op: 'conclure', lines: ['(d) // (d′)'], why: 'Intérieurs supplémentaires.' },
        { lines: ['Les droites sont parallèles.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Intérieurs du même côté 70° et 70° : parallèles.', ar: 'داخليتان في نفس الجهة 70° و 70°: متوازيان.', truth: false, code: 'interieurs', why: '140° ≠ 180°.' },
    { claim: 'Alternes-internes 55° et 55° : parallèles.', ar: 'متبادلتان داخليًا 55° و 55°: متوازيان.', truth: true, code: 'reciproque', why: '' },
    { claim: 'Correspondants 40° et 41° : parallèles (presque égaux).', ar: 'متناظرتان 40° و 41°: متوازيان (متقاربتان).', truth: false, code: 'different', why: 'il faut l’égalité.' },
  ],
  ensemble: {
    intro: 'Alternes-internes : 3x° et 87°. Pour quelle valeur de x les droites sont-elles parallèles ?', expr: '3x = 87',
    steps: [
      { type: 'num', q: 'A. x = …', ans: 29, traps: [[84, 'calcul'], [31, 'interieurs']], hint: '87 ÷ 3.' },
      { type: 'num', q: 'B. L’angle intérieur du même côté que 87° = …', ans: 93, traps: [[87, 'interieurs'], [103, 'calcul']], hint: '180 − 87.' },
      { type: 'mcq', q: 'C. Si x = 30, les droites…', options: [['ne sont pas parallèles', ''], ['sont parallèles', 'different']] },
    ],
  },
  practice: {
    prompt: 'Calcule l’angle qui rend (d) et (d′) parallèles.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Alternes-internes', make(R) { const a = R.int(20, 160); if (a === 90) return this.make(R);
        return numQ({ text: `Un angle mesure ${a}°. Que doit mesurer son alterne-interne pour que (d) // (d′) ?`, label: 'Angle', unit: '°', ans: a, traps: [[180 - a, 'interieurs']], hint: 'Égaux.' }); } },
      { label: 'Niveau 2 · Intérieurs du même côté', make(R) { const a = R.int(20, 160); if (a === 90) return this.make(R);
        return numQ({ text: `Un angle intérieur mesure ${a}°. Que doit mesurer l’angle intérieur du même côté pour que (d) // (d′) ?`, label: 'Angle', unit: '°', ans: 180 - a, traps: [[a, 'interieurs'], [180 - a + 10, 'calcul']], hint: `180 − ${a}.` }); } },
      { label: 'Niveau 3 · Avec une inconnue', make(R) { const k = R.pick([2, 3, 4, 5]), x = R.int(8, Math.floor(170 / k)), b = R.int(-20, 20), v = k * x + b; if (v <= 10 || v >= 170 || v === 90) return this.make(R);
        return numQ({ text: `Deux angles correspondants mesurent (${k}x ${b < 0 ? '−' : '+'} ${Math.abs(b)})° et ${v}°. Trouve x pour que (d) // (d′).`, label: 'x', ans: x, traps: [[(180 - v - b) / k, 'interieurs'], [(v + b) / k, 'calcul']].filter(t => t[0] !== x && Number.isFinite(t[0])), hint: `${k}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${v}.` }); } },
    ],
  },
  life: {
    q: 'Un menuisier veut deux étagères parallèles. Un montant oblique fait 68° avec l’étagère du bas (angle intérieur). Quel angle intérieur, du même côté, doit-il faire avec l’étagère du haut ?',
    ar: 'نجار يريد رفين متوازيين. عمود مائل يصنع 68° مع الرف السفلي (زاوية داخلية). ما الزاوية الداخلية في نفس الجهة التي يجب أن يصنعها مع الرف العلوي؟',
    label: 'Angle', unit: '°', ans: 112, traps: [[68, 'interieurs'], [122, 'calcul']],
    hint: '180 − 68.',
  },
  check: [
    { type: 'mcq', q: 'Alternes-internes 63° et 63°. Les droites…', ar: 'متبادلتان داخليًا 63° و 63°. المستقيمان…', options: [['sont parallèles', ''], ['on ne peut rien dire', 'reciproque']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Intérieurs du même côté 100° et 90°. Les droites…', ar: 'داخليتان في نفس الجهة 100° و 90°. المستقيمان…', options: [['ne sont pas parallèles', ''], ['sont parallèles', 'interieurs']] },
  ],
  pass: 4,
  challenge: { text: 'Intérieurs du même côté : (2x + 10)° et (3x − 30)°. Pour quelle valeur de x les droites sont-elles parallèles ?', label: 'x', ans: 40,
    hint: '5x − 20 = 180.' },
  summary: [
    { text: 'J’utilise la réciproque (angles égaux).', from: ['p0', 'ret0'] },
    { text: 'J’utilise les intérieurs supplémentaires.', from: ['p1', 'c2'] },
    { text: 'Je résous une équation d’angles.', from: ['p2', 'c3'] },
    { text: 'Je conclus : parallèles ou non.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
