const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux et l’air', tache: 1, total: 3, app: 'pc',
    title: 'La rouille du fer', titleAr: 'صدأ الحديد',
    objective: 'Expliquer la formation de la rouille et calculer la masse de dioxygène fixée.', objectiveAr: 'تفسير تكون الصدأ وحساب كتلة ثنائي الأكسجين المثبتة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Simplification du collège : on attribue le gain de masse au dioxygène fixé (la rouille contient aussi un peu d’eau).' },
  misconceptions: {
    conditions: { fr: 'La rouille se forme avec le dioxygène ET l’eau (l’humidité) ; le sel l’accélère.', ar: 'يتكون الصدأ بوجود ثنائي الأكسجين والماء معا؛ والملح يسرّعه.' },
    masse: { fr: 'Le fer rouillé est plus LOURD : il a fixé du dioxygène de l’air.', ar: 'الحديد الصدئ أثقل: لقد ثبّت ثنائي الأكسجين من الهواء.' },
    diff: { fr: 'Masse de dioxygène fixée = masse après − masse avant.', ar: 'كتلة ثنائي الأكسجين المثبتة = الكتلة بعد − الكتلة قبل.' },
    poreuse: { fr: 'La rouille est poreuse : elle ne protège pas, le fer continue à rouiller.', ar: 'الصدأ مسامي: لا يحمي، والحديد يستمر في الصدأ.' },
    alu: { fr: 'L’aluminium se couvre d’une fine couche d’alumine qui le protège.', ar: 'يتغطى الألومنيوم بطبقة رقيقة من الألومين تحميه.' },
  },
  keywords: [
    { fr: 'Corrosion', ar: 'التآكل', def: 'Un métal réagit avec l’air et s’abîme.', ex: '' },
    { fr: 'Rouille', ar: 'الصدأ', def: 'Oxyde de fer formé avec le dioxygène et l’eau.', ex: '' },
    { fr: 'Poreuse', ar: 'مسامي', def: 'Pleine de trous : l’air et l’eau passent.', ex: '' },
    { fr: 'Alumine', ar: 'الألومين', def: 'Oxyde d’aluminium, couche fine et protectrice.', ex: '' },
    { fr: 'Protéger', ar: 'الحماية', def: 'Peinture, huile, galvanisation (zinc).', ex: '' },
    { fr: 'Masse fixée', ar: 'الكتلة المثبتة', def: 'Ce que le métal a gagné en se combinant au dioxygène.', ex: '' },
  ],
  prepare: [
    { q: '12,9 − 12 = ?', ar: '12,9 − 12 = ؟', options: [['0,9', ''], ['24,9', 'diff']] },
    { q: 'Un clou dans l’air sec rouille-t-il vite ?', ar: 'هل يصدأ مسمار في هواء جاف بسرعة؟', options: [['non, il faut aussi de l’eau', ''], ['oui, l’air suffit', 'conditions']] },
    { q: 'Après avoir rouillé, le clou est…', ar: 'بعد أن يصدأ، المسمار…', options: [['plus lourd', ''], ['plus léger', 'masse']] },
  ],
  target: { task: 'Expliquer la rouille et calculer la masse de dioxygène fixée par le fer.', ar: 'تفسير الصدأ وحساب كتلة ثنائي الأكسجين التي ثبّتها الحديد.',
    criteria: ['Rouille = fer + dioxygène + eau.', 'Le fer rouillé pèse plus.', 'm(O₂) = m après − m avant.'],
    method: ['Lire les deux masses.', 'Faire la différence.', 'Conclure : gain = dioxygène fixé.', 'Proposer une protection.'] },
  retiens: [
    { title: 'Les conditions', ar: 'الشروط', lines: ['Trois clous : air sec, eau bouillie sans air, eau et air.', 'Seul le clou dans l’eau ET l’air rouille.', 'Près de la mer, le sel accélère la rouille.'],
      check: { q: 'Où un balcon en fer rouille-t-il le plus vite ?', ar: 'أين تصدأ شرفة حديدية أسرع؟', options: [['au bord de la mer', ''], ['dans un désert sec', 'conditions']] } },
    { title: 'La masse augmente', ar: 'الكتلة تزداد', lines: ['Laine de fer : 5,0 g ; rouillée : 6,2 g.', 'Dioxygène fixé : 6,2 − 5,0 = 1,2 g.', 'La rouille poreuse laisse le fer rouiller en profondeur.'],
      check: { q: 'Avant 8 g, après 9,5 g. O₂ fixé ?', ar: 'قبل 8 g، بعد 9,5 g. ثنائي الأكسجين المثبت؟', options: [['1,5 g', ''], ['17,5 g', 'diff']] },
      blanks: [
        { text: 'La rouille demande du dioxygène et de l’{0}.', answers: [0], code: 'conditions' },
        { text: 'm(O₂) = masse après {0} masse avant.', answers: [3], code: 'diff' },
        { text: 'L’aluminium est protégé par une couche d’{0}.', answers: [4], code: 'alu' },
      ],
      bank: ['eau', 'azote', '+', '−', 'alumine', 'rouille'] },
  ],
  example: { intro: 'Une grille en fer de 2 kg reste dehors à Essaouira. Après un an, sa masse est 2,15 kg. Calculer :', expr: 'la masse de dioxygène fixée',
    methods: [ { name: 'Différence', ar: 'الفرق', steps: [
      { predict: { q: 'La masse a…', options: [['augmenté', ''], ['diminué', 'masse']] }, op: 'comparer', lines: ['2,15 kg > 2 kg'], why: '' },
      { predict: { q: 'O₂ fixé ?', options: [['0,15 kg = 150 g', ''], ['4,15 kg', 'diff']] }, op: '2,15 − 2', lines: ['m(O₂) = 0,15 kg = 150 g'], why: '' },
      { lines: ['L’air marin, humide et salé, accélère la rouille : il faut peindre la grille.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Un objet en fer perd de la masse en rouillant.', ar: 'جسم من الحديد يفقد كتلة عندما يصدأ.', truth: false, code: 'masse', why: 'Il gagne la masse du dioxygène fixé.' },
    { claim: 'La couche de rouille protège le fer en dessous.', ar: 'طبقة الصدأ تحمي الحديد تحتها.', truth: false, code: 'poreuse', why: 'Elle est poreuse : la rouille continue.' },
    { claim: 'Une fenêtre en aluminium ne rouille pas comme le fer.', ar: 'نافذة الألومنيوم لا تصدأ مثل الحديد.', truth: true, code: 'alu', why: 'Sa couche d’alumine la protège.' },
  ],
  ensemble: { intro: 'On pèse un paquet de laine de fer : 4,0 g. Humide, à l’air, une semaine plus tard : 4,6 g.', expr: 'avant 4,0 g ; après 4,6 g',
    steps: [
      { type: 'mcq', q: 'A. La masse a…', options: [['augmenté', ''], ['diminué', 'masse']] },
      { type: 'num', q: 'B. O₂ fixé = … g', ans: 0.6, traps: [[8.6, 'diff'], [4.6, 'diff']], hint: '4,6 − 4,0.' },
      { type: 'num', q: 'C. En mg = … mg', ans: 600, traps: [[60, 'diff'], [6, 'diff']], hint: '1 g = 1 000 mg.' },
      { type: 'mcq', q: 'D. Pour ralentir la rouille, on…', options: [['peint ou huile le fer', ''], ['le laisse à l’air humide', 'conditions']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle mesure', levels: [
    { label: 'Niveau 1 · Masse fixée', make(R) { const a = R.pick([2, 3, 4, 5, 6, 8]), g = R.pick([0.3, 0.5, 0.6, 0.8, 1.2]);
      return numQ({ text: `Un objet en fer pèse ${N(a)} g, puis ${N(r2(a + g))} g une fois rouillé. Calcule la masse de dioxygène fixée.`, label: 'm(O₂)', unit: 'g', ans: g, traps: [[r2(2 * a + g), 'diff'], [r2(a + g), 'diff']], hint: `${N(r2(a + g))} − ${N(a)}.` }); } },
    { label: 'Niveau 2 · Masse finale', make(R) { const a = R.pick([10, 20, 50, 100]), g = R.pick([1, 2, 3, 5]);
      return numQ({ text: `Un morceau de fer de ${a} g fixe ${g} g de dioxygène. Calcule sa masse après.`, label: 'm', unit: 'g', ans: a + g, traps: [[a - g, 'masse']], hint: `${a} + ${g}.` }); } },
    { label: 'Niveau 3 · En kg et g', make(R) { const a = R.pick([1, 2, 5, 10]), g = R.pick([0.05, 0.1, 0.12, 0.25]);
      return numQ({ text: `Une grille de ${a} kg pèse ${N(r2(a + g))} kg après un an. Calcule la masse de dioxygène fixée, en g.`, label: 'm(O₂)', unit: 'g', ans: r2(g * 1000), traps: [[g, 'diff'], [r2(g * 100), 'diff']], hint: `${N(r2(a + g))} − ${a} kg, puis × 1 000.` }); } } ] },
  life: { q: 'Une ancre de bateau en fer de 25 kg pèse 25,4 kg après une saison en mer. Combien de grammes de dioxygène a-t-elle fixés ?', ar: 'مرساة قارب من الحديد كتلتها 25 kg تصبح 25,4 kg بعد موسم في البحر. كم غراما من ثنائي الأكسجين ثبّتت؟',
    label: 'm(O₂)', unit: 'g', ans: 400, traps: [[0.4, 'diff'], [50400, 'diff']], hint: '0,4 kg en g.' },
  check: [
    { type: 'mcq', q: 'La rouille se forme avec…', ar: 'يتكون الصدأ بوجود…', options: [['le dioxygène et l’eau', ''], ['le diazote seul', 'conditions']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pourquoi le fer rouille-t-il en profondeur ?', ar: 'لماذا يصدأ الحديد في العمق؟', options: [['la rouille est poreuse', ''], ['la rouille est imperméable', 'poreuse']] } ],
  pass: 4,
  challenge: { text: 'Un clou de 3 g fixe 0,9 g de dioxygène. De combien de pour cent sa masse a-t-elle augmenté ?', label: 'hausse', unit: '%', ans: 30, hint: '0,9 ÷ 3 × 100.' },
  summary: [
    { text: 'Je calcule la masse de dioxygène fixée.', from: ['p0', 'c1'] },
    { text: 'Je prévois la masse finale.', from: ['p1', 'c2'] },
    { text: 'Je travaille en kg et en g.', from: ['p2', 'c3'] },
    { text: 'Je connais les conditions de la rouille.', from: ['c0', 'c4', 'blanks'] } ],
};
