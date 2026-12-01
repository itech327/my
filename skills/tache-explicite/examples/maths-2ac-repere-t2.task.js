/* TASK:BEGIN · the only block that changes from one task to another */
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
const P = (n, x, y) => `${n}(${N(x)} ; ${N(y)})`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Repère dans le plan',
    tache: 2, total: 3,
    title: 'Symétriques d’un point',
    titleAr: 'مماثلات نقطة',
    objective: 'Trouver les coordonnées du symétrique d’un point par rapport à l’origine et aux axes.',
    objectiveAr: 'إيجاد إحداثيات مماثل نقطة بالنسبة للأصل وللمحورين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    origine: { fr: 'Symétrique par rapport à O : on change les DEUX signes : (x ; y) → (−x ; −y).', ar: 'المماثل بالنسبة لـ O: نغير الإشارتين: (x ; y) ← (−x ; −y).' },
    abscisses: { fr: 'Par rapport à l’axe des ABSCISSES (horizontal) : on garde x, on change le signe de y.', ar: 'بالنسبة لمحور الأفاصيل (الأفقي): نحتفظ بـ x ونغير إشارة y.' },
    ordonnees: { fr: 'Par rapport à l’axe des ORDONNÉES (vertical) : on change le signe de x, on garde y.', ar: 'بالنسبة لمحور الأراتيب (العمودي): نغير إشارة x ونحتفظ بـ y.' },
    echange: { fr: 'On n’échange pas x et y.', ar: 'لا نبادل x و y.' },
  },
  keywords: [
    { fr: 'Symétrie centrale de centre O', ar: 'التماثل المركزي مركزه O', def: '(x ; y) → (−x ; −y).', ex: '(2 ; 3) → (−2 ; −3)' },
    { fr: 'Symétrie d’axe (Ox)', ar: 'التماثل المحوري (Ox)', def: '(x ; y) → (x ; −y).', ex: '' },
    { fr: 'Symétrie d’axe (Oy)', ar: 'التماثل المحوري (Oy)', def: '(x ; y) → (−x ; y).', ex: '' },
    { fr: 'Opposé', ar: 'المقابل', def: '−a.', ex: 'opposé de −4 : 4' },
    { fr: 'Milieu', ar: 'المنتصف', def: 'O est le milieu de [AA′] pour la symétrie centrale.', ex: '' },
    { fr: 'Médiatrice', ar: 'واسط', def: 'L’axe est la médiatrice de [AA′].', ex: '' },
  ],
  prepare: [
    { q: 'Opposé de −7 :', ar: 'مقابل −7:', options: [['7', ''], ['−7', 'origine']] },
    { q: '(3 ; −2) symétrique par rapport à O :', ar: '(3 ; −2) مماثلها بالنسبة لـ O:', options: [['(−3 ; 2)', ''], ['(−3 ; −2)', 'origine'], ['(−2 ; 3)', 'echange']] },
    { q: 'L’axe des abscisses est…', ar: 'محور الأفاصيل…', options: [['horizontal', ''], ['vertical', 'abscisses']] },
  ],
  target: {
    task: 'Calculer les coordonnées d’un point symétrique.',
    ar: 'حساب إحداثيات نقطة مماثلة.',
    criteria: ['Je repère le type de symétrie.', 'Je change le signe de la bonne coordonnée.', 'Je n’échange pas x et y.'],
    method: ['Centre O : (−x ; −y).', 'Axe horizontal : (x ; −y).', 'Axe vertical : (−x ; y).', 'Vérifier avec un dessin.'],
  },
  retiens: [
    { title: 'Centre O', ar: 'المركز O', lines: ['A(4 ; −1) → A′(−4 ; 1).', 'O est le milieu de [AA′].', 'Les deux signes changent.'],
      check: { q: 'B(−5 ; −3), symétrique par rapport à O :', ar: 'B(−5 ; −3) مماثلها بالنسبة لـ O:', options: [['(5 ; 3)', ''], ['(5 ; −3)', 'origine']] } },
    { title: 'Les axes', ar: 'المحوران', lines: ['C(2 ; 5) par rapport à l’axe des abscisses : (2 ; −5).', 'Par rapport à l’axe des ordonnées : (−2 ; 5).', 'Un seul signe change.'],
      check: { q: 'D(−1 ; 4) par rapport à l’axe des ordonnées :', ar: 'D(−1 ; 4) بالنسبة لمحور الأراتيب:', options: [['(1 ; 4)', ''], ['(−1 ; −4)', 'ordonnees'], ['(1 ; −4)', 'origine']] },
      blanks: [
        { text: 'Symétrie de centre O : je change {0} signes.', answers: [0], code: 'origine' },
        { text: 'Axe des abscisses : je change le signe de {0}.', answers: [2], code: 'abscisses' },
        { text: 'Axe des ordonnées : je change le signe de {0}.', answers: [3], code: 'ordonnees' },
      ],
      bank: ['les deux', 'un seul', 'y', 'x'] },
  ],
  example: {
    intro: 'E(−3 ; 2). Calculer :', expr: 'les symétriques par rapport à O, (Ox) et (Oy)',
    methods: [
      { name: 'Signes', ar: 'الإشارات', steps: [
        { predict: { q: 'Par rapport à O :', options: [['(3 ; −2)', ''], ['(3 ; 2)', 'origine']] }, op: 'O', lines: ['(3 ; −2)'], why: '' },
        { predict: { q: 'Par rapport à (Ox) :', options: [['(−3 ; −2)', ''], ['(3 ; 2)', 'abscisses']] }, op: '(Ox)', lines: ['(−3 ; −2)'], why: '' },
        { lines: ['Par rapport à (Oy) : (3 ; 2)'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(2 ; 7) par rapport à O → (−7 ; −2).', ar: '(2 ; 7) بالنسبة لـ O ← (−7 ; −2).', truth: false, code: 'echange', why: '(−2 ; −7).' },
    { claim: '(6 ; −1) par rapport à (Ox) → (6 ; 1).', ar: '(6 ; −1) بالنسبة لـ (Ox) ← (6 ; 1).', truth: true, code: 'abscisses', why: '' },
    { claim: '(6 ; −1) par rapport à (Oy) → (6 ; 1).', ar: '(6 ; −1) بالنسبة لـ (Oy) ← (6 ; 1).', truth: false, code: 'ordonnees', why: '(−6 ; −1).' },
  ],
  ensemble: {
    intro: 'F(−4 ; −6).', expr: 'F(−4 ; −6)',
    steps: [
      { type: 'num', q: 'A. Abscisse du symétrique par rapport à O = …', ans: 4, traps: [[-4, 'origine'], [6, 'echange']], hint: '' },
      { type: 'num', q: 'B. Ordonnée du symétrique par rapport à (Ox) = …', ans: 6, traps: [[-6, 'abscisses']], hint: '' },
      { type: 'num', q: 'C. Ordonnée du symétrique par rapport à (Oy) = …', ans: -6, traps: [[6, 'ordonnees']], hint: 'y ne change pas.' },
    ],
  },
  practice: {
    prompt: 'Calcule la coordonnée demandée.', newLabel: 'Nouveau point',
    levels: [
      { label: 'Niveau 1 · Centre O', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        const k = R.int(0, 1), ans = k ? -y : -x;
        return numQ({ text: `${P('A', x, y)}. ${k ? 'Ordonnée' : 'Abscisse'} du symétrique de A par rapport à O ?`, label: k ? 'y′' : 'x′', ans, traps: [[k ? y : x, 'origine'], [k ? -x : -y, 'echange']], hint: 'Les deux signes changent.' }); } },
      { label: 'Niveau 2 · Axe des abscisses', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        const k = R.int(0, 1), ans = k ? -y : x;
        return numQ({ text: `${P('A', x, y)}. ${k ? 'Ordonnée' : 'Abscisse'} du symétrique de A par rapport à l’axe des abscisses ?`, label: k ? 'y′' : 'x′', ans, traps: [[k ? y : -x, 'abscisses'], [k ? x : y, 'echange']], hint: 'On garde x, on change y.' }); } },
      { label: 'Niveau 3 · Axe des ordonnées', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        const k = R.int(0, 1), ans = k ? y : -x;
        return numQ({ text: `${P('A', x, y)}. ${k ? 'Ordonnée' : 'Abscisse'} du symétrique de A par rapport à l’axe des ordonnées ?`, label: k ? 'y′' : 'x′', ans, traps: [[k ? -y : x, 'ordonnees'], [k ? x : y, 'echange']], hint: 'On change x, on garde y.' }); } },
    ],
  },
  life: {
    q: 'Un papillon est dessiné symétrique par rapport à l’axe des ordonnées. Le bout d’une aile est en (5 ; 3). Abscisse du bout de l’autre aile ?',
    ar: 'فراشة مرسومة متماثلة بالنسبة لمحور الأراتيب. طرف جناح في (5 ; 3). أفصول طرف الجناح الآخر؟',
    label: 'x', ans: -5, traps: [[5, 'ordonnees'], [-3, 'echange']],
    hint: 'On change le signe de x.',
  },
  check: [
    { type: 'mcq', q: '(x ; y) symétrique par rapport à O :', ar: '(x ; y) مماثلها بالنسبة لـ O:', options: [['(−x ; −y)', ''], ['(y ; x)', 'echange'], ['(x ; −y)', 'origine']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Par rapport à l’axe des abscisses, on change le signe de…', ar: 'بالنسبة لمحور الأفاصيل نغير إشارة…', options: [['y', ''], ['x', 'abscisses']] },
  ],
  pass: 4,
  challenge: { text: 'A(2 ; −5) a pour symétrique B par rapport à (Ox), puis B a pour symétrique C par rapport à (Oy). Ordonnée de C ?', label: 'y', ans: 5,
    hint: 'B(2 ; 5), puis C(−2 ; 5).' },
  summary: [
    { text: 'Je trouve le symétrique par rapport à O.', from: ['p0', 'ret0'] },
    { text: 'Je trouve le symétrique par rapport à (Ox).', from: ['p1', 'c2'] },
    { text: 'Je trouve le symétrique par rapport à (Oy).', from: ['p2', 'c3'] },
    { text: 'Je change le bon signe.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
