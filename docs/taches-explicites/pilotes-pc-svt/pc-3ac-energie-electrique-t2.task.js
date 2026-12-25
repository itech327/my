/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Physique-chimie · 3e année collège · L’énergie électrique',
    tache: 2, total: 3, app: 'pc',
    title: 'Puissance, tension et intensité',
    titleAr: 'القدرة والتوتر والشدة',
    objective: 'Utiliser P = U × I pour trouver une puissance ou une intensité, et choisir un fusible.',
    objectiveAr: 'استعمال P = U × I لإيجاد قدرة أو شدة، واختيار منصهر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Relation P = U × I valable pour les appareils de chauffage et d’éclairage.'
  },
  misconceptions: {
    addUI: { fr: 'La puissance est un PRODUIT : P = U × I, pas U + I.', ar: 'القدرة جداء: P = U × I، وليست U + I.' },
    divInv: { fr: 'I = P ÷ U : on divise la puissance par la tension, pas l’inverse.', ar: 'I = P ÷ U: نقسم القدرة على التوتر، وليس العكس.' },
    somme: { fr: 'Les appareils branchés ensemble additionnent leurs puissances, donc leurs intensités.', ar: 'الأجهزة المشغلة معا تُجمع قدراتها، وبالتالي شداتها.' },
    fusible: { fr: 'Le fusible doit supporter l’intensité totale : on choisit le calibre juste au-dessus.', ar: 'يجب أن يتحمل المنصهر الشدة الكلية: نختار العيار الأعلى مباشرة.' },
    puissance: { fr: 'L’indication en watts est la puissance nominale, pas l’énergie consommée.', ar: 'الإشارة بالواط هي القدرة الاسمية، وليست الطاقة المستهلكة.' },
  },
  keywords: [
    { fr: 'Tension', ar: 'التوتر', def: 'En volts (V). Au Maroc, le secteur fournit 220 V.', ex: 'U = 220 V' },
    { fr: 'Intensité', ar: 'الشدة', def: 'Le courant qui traverse l’appareil, en ampères (A).', ex: 'I = 10 A' },
    { fr: 'Puissance nominale', ar: 'القدرة الاسمية', def: 'Écrite sur l’appareil, en watts (W).', ex: '220 V – 2 200 W' },
    { fr: 'P = U × I', ar: 'P = U × I', def: 'Pour un appareil de chauffage ou une lampe.', ex: '220 × 10 = 2 200 W' },
    { fr: 'Multiprise', ar: 'مقبس متعدد', def: 'Les puissances branchées s’additionnent.', ex: '' },
    { fr: 'Fusible', ar: 'المنصهر', def: 'Il coupe le courant si l’intensité dépasse son calibre.', ex: '16 A' },
  ],
  prepare: [
    { q: '220 × 5 = ?', ar: '220 × 5 = ؟', options: [['1 100', ''], ['225', 'addUI']] },
    { q: '1 320 ÷ 220 = ?', ar: '1 320 ÷ 220 = ؟', options: [['6', ''], ['0,17', 'divInv']] },
    { q: 'Sur une lampe : « 220 V – 60 W ». 60 W est…', ar: 'على مصباح: « 220 V – 60 W ». 60 W هي…', options: [['sa puissance', ''], ['son énergie consommée', 'puissance']] },
  ],
  target: {
    task: 'Calculer une puissance ou une intensité, et vérifier qu’une prise n’est pas surchargée.',
    ar: 'حساب قدرة أو شدة، والتحقق من أن المقبس غير مثقل.',
    criteria: ['P = U × I.', 'I = P ÷ U.', 'Les puissances branchées ensemble s’additionnent.'],
    method: ['Lire U et P sur la plaque.', 'Choisir la bonne relation.', 'Additionner les puissances branchées ensemble.', 'Comparer l’intensité au calibre du fusible.'],
  },
  retiens: [
    { title: 'P = U × I', ar: 'P = U × I', lines: ['P en watts, U en volts, I en ampères.', 'U = 220 V et I = 5 A : P = 220 × 5 = 1 100 W.', 'I = P ÷ U : 2 200 W sous 220 V donnent I = 10 A.'],
      check: { q: '220 V – 1 540 W. I = ?', ar: '220 V – 1 540 W. I = ؟', options: [['7 A', ''], ['0,14 A', 'divInv']] } },
    { title: 'Plusieurs appareils', ar: 'عدة أجهزة', lines: ['Four 1 100 W + micro-ondes 1 100 W : 2 200 W.', 'I = 2 200 ÷ 220 = 10 A.', 'Fusibles courants : 10 A, 16 A, 20 A, 32 A : on prend juste au-dessus.'],
      check: { q: 'I totale = 13 A. Fusible ?', ar: 'الشدة الكلية 13 A. المنصهر؟', options: [['16 A', ''], ['10 A', 'fusible']] },
      blanks: [
        { text: 'La puissance vaut U {0} I.', answers: [0], code: 'addUI' },
        { text: 'Pour trouver I, on divise P par {0}.', answers: [2], code: 'divInv' },
        { text: 'Les puissances branchées ensemble {0}.', answers: [4], code: 'somme' },
      ],
      bank: ['×', '+', 'U', 'I', 's’additionnent', 'se divisent'] },
  ],
  example: {
    intro: 'Sur une bouilloire on lit : 220 V – 2 200 W. Calculer :', expr: 'l’intensité du courant qui la traverse',
    methods: [
      { name: 'I = P ÷ U', ar: 'I = P ÷ U', steps: [
        { predict: { q: 'P = U × I, donc I = ?', options: [['P ÷ U', ''], ['U ÷ P', 'divInv']] }, op: 'I = P ÷ U', lines: ['I = 2 200 ÷ 220'], why: 'On cherche le nombre qui, multiplié par 220, donne 2 200.' },
        { predict: { q: 'I = ?', options: [['10 A', ''], ['0,1 A', 'divInv']] }, op: '÷ 220', lines: ['I = 10 A'], why: '' },
        { lines: ['Vérification : 220 × 10 = 2 200 W.'], why: 'On remonte à la plaque.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Un appareil 220 V – 1 100 W est traversé par 1 320 A.', ar: 'جهاز 220 V – 1 100 W يمر فيه 1 320 A.', truth: false, code: 'addUI', why: 'I = 1 100 ÷ 220 = 5 A.' },
    { claim: 'Deux radiateurs de 1 100 W sur la même prise demandent 10 A.', ar: 'مدفأتان من 1 100 W على نفس المقبس تحتاجان 10 A.', truth: true, code: 'somme', why: '2 200 ÷ 220 = 10 A.' },
    { claim: 'Pour 12 A, un fusible de 10 A suffit.', ar: 'لشدة 12 A يكفي منصهر 10 A.', truth: false, code: 'fusible', why: 'il fondrait : il faut 16 A.' },
  ],
  ensemble: {
    intro: 'Sur une multiprise en 220 V : un radiateur de 1 650 W et un fer à repasser de 1 100 W.', expr: 'U = 220 V',
    steps: [
      { type: 'num', q: 'A. I du radiateur = … A', ans: 7.5, traps: [[0.13, 'divInv'], [1870, 'addUI']], hint: '1 650 ÷ 220.' },
      { type: 'num', q: 'B. Puissance totale = … W', ans: 2750, traps: [[1650, 'somme']], hint: '1 650 + 1 100.' },
      { type: 'num', q: 'C. Intensité totale = … A', ans: 12.5, traps: [[7.5, 'somme'], [0.08, 'divInv']], hint: '2 750 ÷ 220.' },
      { type: 'mcq', q: 'D. Le fusible qui convient :', options: [['16 A', ''], ['10 A', 'fusible']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvel appareil',
    levels: [
      { label: 'Niveau 1 · Puissance', make(R) { const U = R.pick([220, 220, 12, 6]), I = R.pick([0.5, 1, 2, 3, 5, 8, 10]);
        return numQ({ text: `Un appareil fonctionne sous ${U} V et il est traversé par ${N(I)} A. Calcule sa puissance.`, label: 'P', unit: 'W', ans: r2(U * I), traps: [[r2(U + I), 'addUI'], [r2(U / I), 'divInv']], hint: `${U} × ${N(I)}.` }); } },
      { label: 'Niveau 2 · Intensité', make(R) { const P = R.pick([440, 660, 880, 1100, 1320, 1540, 2200, 3300]);
        return numQ({ text: `Un appareil porte l’indication 220 V – ${SP(P)} W. Calcule l’intensité qui le traverse.`, label: 'I', unit: 'A', ans: P / 220, traps: [[r2(220 / P), 'divInv'], [P - 220, 'addUI']], hint: `${SP(P)} ÷ 220.` }); } },
      { label: 'Niveau 3 · Deux appareils', make(R) { const [a, b] = R.pick([[1100, 1100], [1320, 880], [2000, 200], [1500, 700], [660, 1540], [2200, 1100], [1800, 840]]);
        return numQ({ text: `Sur la même prise en 220 V : un appareil de ${SP(a)} W et un autre de ${SP(b)} W. Calcule l’intensité totale.`, label: 'I', unit: 'A', ans: r2((a + b) / 220), traps: [[r2(a / 220), 'somme'], [r2(220 / (a + b)), 'divInv']], hint: `(${SP(a)} + ${SP(b)}) ÷ 220.` }); } },
    ],
  },
  life: {
    q: 'Dans la cuisine, en 220 V, on branche ensemble un four de 2 200 W et un micro-ondes de 1 100 W. Quelle est l’intensité totale, en A ?',
    ar: 'في المطبخ، تحت 220 V، نشغل معا فرنا من 2 200 W وميكروويف من 1 100 W. ما الشدة الكلية بالأمبير؟',
    label: 'I', unit: 'A', ans: 15, traps: [[10, 'somme'], [5, 'somme']],
    hint: '(2 200 + 1 100) ÷ 220. Le fusible de 16 A tient de justesse.',
  },
  check: [
    { type: 'mcq', q: 'Un appareil de 220 V traversé par 5 A a une puissance de…', ar: 'جهاز 220 V يمر فيه 5 A قدرته…', options: [['1 100 W', ''], ['225 W', 'addUI']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’intensité totale d’une prise vaut 18 A. Quel fusible ?', ar: 'الشدة الكلية لمقبس 18 A. أي منصهر؟', options: [['20 A', ''], ['16 A', 'fusible']] },
  ],
  pass: 4,
  challenge: { text: 'Une ligne en 220 V est protégée par un fusible de 10 A. Combien de lampes de 100 W peut-on allumer au plus en même temps ?', label: 'Lampes', unit: 'lampes', ans: 22,
    hint: 'P max = 220 × 10, puis ÷ 100.' },
  summary: [
    { text: 'Je calcule une puissance avec P = U × I.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je calcule une intensité avec I = P ÷ U.', from: ['p1', 'c2'] },
    { text: 'J’additionne les appareils branchés ensemble.', from: ['p2', 'c3'] },
    { text: 'Je choisis le bon fusible.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
