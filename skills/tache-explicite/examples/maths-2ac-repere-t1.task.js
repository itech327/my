/* TASK:BEGIN · the only block that changes from one task to another */
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Repère dans le plan',
    tache: 1, total: 3,
    title: 'Lire et placer des coordonnées',
    titleAr: 'قراءة الإحداثيات وتعيين النقط',
    objective: 'Lire l’abscisse et l’ordonnée d’un point, et reconnaître la position d’un point selon les signes.',
    objectiveAr: 'قراءة أفصول وأرتوب نقطة، والتعرف على موضع نقطة حسب الإشارات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    ordre: { fr: 'On écrit (abscisse ; ordonnée) : d’abord l’axe horizontal, puis le vertical.', ar: 'نكتب (الأفصول ; الأرتوب): أولًا المحور الأفقي ثم العمودي.' },
    signe: { fr: 'À gauche de l’origine, l’abscisse est négative ; en bas, l’ordonnée est négative.', ar: 'على يسار الأصل يكون الأفصول سالبًا؛ وفي الأسفل يكون الأرتوب سالبًا.' },
    axe: { fr: 'Un point sur l’axe des abscisses a une ordonnée nulle (et inversement).', ar: 'نقطة على محور الأفاصيل أرتوبها منعدم (والعكس).' },
    distance: { fr: 'La distance au bord vertical est la valeur de l’abscisse sans signe.', ar: 'المسافة إلى المحور العمودي هي قيمة الأفصول دون إشارة.' },
  },
  keywords: [
    { fr: 'Repère', ar: 'معلم', def: 'Origine O et deux axes gradués.', ex: '' },
    { fr: 'Abscisse', ar: 'أفصول', def: 'Coordonnée horizontale (1re).', ex: 'A(3 ; …)' },
    { fr: 'Ordonnée', ar: 'أرتوب', def: 'Coordonnée verticale (2e).', ex: 'A(… ; −2)' },
    { fr: 'Origine', ar: 'الأصل', def: 'O(0 ; 0).', ex: '' },
    { fr: 'Axe des abscisses', ar: 'محور الأفاصيل', def: 'Horizontal : y = 0.', ex: '' },
    { fr: 'Axe des ordonnées', ar: 'محور الأراتيب', def: 'Vertical : x = 0.', ex: '' },
  ],
  prepare: [
    { q: 'A(4 ; −1). L’abscisse de A est…', ar: 'A(4 ; −1). أفصول A هو…', options: [['4', ''], ['−1', 'ordre']] },
    { q: 'Un point à 3 unités à gauche de l’axe vertical a pour abscisse…', ar: 'نقطة على بعد 3 وحدات يسار المحور العمودي أفصولها…', options: [['−3', ''], ['3', 'signe']] },
    { q: 'Un point sur l’axe des abscisses a pour ordonnée…', ar: 'نقطة على محور الأفاصيل أرتوبها…', options: [['0', ''], ['1', 'axe']] },
  ],
  target: {
    task: 'Lire et utiliser les coordonnées d’un point.',
    ar: 'قراءة واستعمال إحداثيات نقطة.',
    criteria: ['J’écris (abscisse ; ordonnée) dans cet ordre.', 'J’utilise le signe selon la position.', 'Je reconnais les points sur les axes.'],
    method: ['Abscisse : horizontal, droite +, gauche −.', 'Ordonnée : vertical, haut +, bas −.', 'Sur un axe : l’autre coordonnée vaut 0.', 'Écrire (x ; y).'],
  },
  retiens: [
    { title: 'Ordre et signes', ar: 'الترتيب والإشارات', lines: ['B est 2 unités à gauche et 5 en haut : B(−2 ; 5).', 'C est 4 à droite et 3 en bas : C(4 ; −3).', 'D est sur l’axe vertical, 6 en bas : D(0 ; −6).'],
      check: { q: '3 unités à droite et 1 en bas :', ar: '3 وحدات يمينًا ووحدة في الأسفل:', options: [['(3 ; −1)', ''], ['(−1 ; 3)', 'ordre'], ['(3 ; 1)', 'signe']] } },
    { title: 'Les quatre zones', ar: 'المناطق الأربع', lines: ['(+ ; +) : en haut à droite.', '(− ; +) : en haut à gauche.', '(− ; −) : en bas à gauche ; (+ ; −) : en bas à droite.'],
      check: { q: 'E(−5 ; −2) est…', ar: 'E(−5 ; −2) توجد…', options: [['en bas à gauche', ''], ['en haut à droite', 'signe']] },
      blanks: [
        { text: 'On écrit d’abord l’{0}.', answers: [0], code: 'ordre' },
        { text: 'À gauche de l’origine, l’abscisse est {0}.', answers: [2], code: 'signe' },
        { text: 'Sur l’axe des abscisses, l’ordonnée vaut {0}.', answers: [4], code: 'axe' },
      ],
      bank: ['abscisse', 'ordonnée', 'négative', 'positive', '0', '1'] },
  ],
  example: {
    intro: 'Sur un plan de ville, la mairie est l’origine. La poste est 300 m à l’ouest et 200 m au nord (1 unité = 100 m).', expr: 'coordonnées de la poste',
    methods: [
      { name: 'Lecture', ar: 'القراءة', steps: [
        { predict: { q: 'Abscisse :', options: [['−3', ''], ['3', 'signe']] }, op: 'x', lines: ['x = −3 (ouest = gauche)'], why: '' },
        { predict: { q: 'Ordonnée :', options: [['2', ''], ['−2', 'signe']] }, op: 'y', lines: ['y = 2 (nord = haut)'], why: '' },
        { lines: ['Poste (−3 ; 2)'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'F(0 ; 4) est sur l’axe des abscisses.', ar: 'F(0 ; 4) توجد على محور الأفاصيل.', truth: false, code: 'axe', why: 'sur l’axe des ordonnées.' },
    { claim: 'G(−1 ; −7) est en bas à gauche.', ar: 'G(−1 ; −7) في الأسفل يسارًا.', truth: true, code: 'signe', why: '' },
    { claim: 'H(5 ; 2) : l’abscisse est 2.', ar: 'H(5 ; 2): الأفصول هو 2.', truth: false, code: 'ordre', why: '5.' },
  ],
  ensemble: {
    intro: 'K est 6 unités à gauche de l’axe vertical et 4 unités sous l’axe horizontal.', expr: 'K',
    steps: [
      { type: 'num', q: 'A. Abscisse de K = …', ans: -6, traps: [[6, 'signe'], [-4, 'ordre']], hint: 'Gauche : négatif.' },
      { type: 'num', q: 'B. Ordonnée de K = …', ans: -4, traps: [[4, 'signe'], [-6, 'ordre']], hint: 'Bas : négatif.' },
      { type: 'num', q: 'C. Distance de K à l’axe des ordonnées = …', ans: 6, traps: [[-6, 'distance'], [4, 'ordre']], hint: 'Sans le signe.' },
    ],
  },
  practice: {
    prompt: 'Calcule la coordonnée demandée.', newLabel: 'Nouveau point',
    levels: [
      { label: 'Niveau 1 · Abscisse', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        return numQ({ text: `Un point est ${Math.abs(x)} unité${Math.abs(x) > 1 ? 's' : ''} ${x > 0 ? 'à droite' : 'à gauche'} de l’axe vertical et ${Math.abs(y)} ${y > 0 ? 'au-dessus' : 'au-dessous'} de l’axe horizontal. Son abscisse ?`, label: 'x', ans: x, traps: [[-x, 'signe'], [y, 'ordre']], hint: x > 0 ? 'Droite : positif.' : 'Gauche : négatif.' }); } },
      { label: 'Niveau 2 · Ordonnée', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        return numQ({ text: `Un point est ${Math.abs(x)} unité${Math.abs(x) > 1 ? 's' : ''} ${x > 0 ? 'à droite' : 'à gauche'} de l’axe vertical et ${Math.abs(y)} ${y > 0 ? 'au-dessus' : 'au-dessous'} de l’axe horizontal. Son ordonnée ?`, label: 'y', ans: y, traps: [[-y, 'signe'], [x, 'ordre']], hint: y > 0 ? 'Haut : positif.' : 'Bas : négatif.' }); } },
      { label: 'Niveau 3 · Distance à un axe', make(R) { const x = R.int(-9, 9), y = R.int(-9, 9); if (!x || !y || Math.abs(x) === Math.abs(y)) return this.make(R);
        const k = R.int(0, 1), ans = k ? Math.abs(y) : Math.abs(x);
        return numQ({ text: `P(${N(x)} ; ${N(y)}). Distance de P à l’axe des ${k ? 'abscisses' : 'ordonnées'} ?`, label: 'Distance', ans, traps: [[k ? Math.abs(x) : Math.abs(y), 'ordre'], ...((k ? y : x) < 0 ? [[k ? y : x, 'distance']] : [])], hint: 'Valeur sans signe.' }); } },
    ],
  },
  life: {
    q: 'Dans un jeu de bataille navale, un bateau est en (−4 ; 7). De combien de cases est-il au-dessus de l’axe horizontal ?',
    ar: 'في لعبة المعركة البحرية، سفينة في (−4 ; 7). بكم خانة توجد فوق المحور الأفقي؟',
    label: 'Cases', ans: 7, traps: [[4, 'ordre'], [-4, 'distance']],
    hint: 'C’est l’ordonnée.',
  },
  check: [
    { type: 'mcq', q: 'M(−2 ; 6) : l’ordonnée est…', ar: 'M(−2 ; 6): الأرتوب هو…', options: [['6', ''], ['−2', 'ordre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le point (7 ; 0) est…', ar: 'النقطة (7 ; 0)…', options: [['sur l’axe des abscisses', ''], ['sur l’axe des ordonnées', 'axe']] },
  ],
  pass: 4,
  challenge: { text: 'A(−3 ; 2) et B(5 ; 2). Combien d’unités séparent A et B ?', label: 'AB', ans: 8,
    hint: 'Même ordonnée : 5 − (−3).' },
  summary: [
    { text: 'Je lis une abscisse.', from: ['p0', 'ret0'] },
    { text: 'Je lis une ordonnée.', from: ['p1', 'c2'] },
    { text: 'Je trouve la distance à un axe.', from: ['p2', 'c3'] },
    { text: 'J’écris dans le bon ordre.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
