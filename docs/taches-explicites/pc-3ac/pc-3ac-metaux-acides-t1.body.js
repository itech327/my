const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Métaux et solutions acides', tache: 1, total: 3, app: 'pc',
    title: 'Quels métaux réagissent ?', titleAr: 'أي الفلزات تتفاعل؟',
    objective: 'Prévoir quels métaux réagissent avec l’acide chlorhydrique et calculer la masse de métal consommée.', objectiveAr: 'توقع الفلزات التي تتفاعل مع حمض الكلوريدريك وحساب كتلة الفلز المستهلكة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Expériences à faire seulement en classe, avec gants et lunettes.' },
  misconceptions: {
    cuivre: { fr: 'Le cuivre ne réagit pas avec l’acide chlorhydrique dilué ; fer, zinc et aluminium réagissent.', ar: 'النحاس لا يتفاعل مع حمض الكلوريدريك المخفف؛ الحديد والزنك والألومنيوم تتفاعل.' },
    gaz: { fr: 'Le gaz dégagé est le dihydrogène (H₂) : il détone à l’approche d’une flamme.', ar: 'الغاز المنطلق هو ثنائي الهيدروجين (H₂): يحدث فرقعة عند تقريب لهب.' },
    diff: { fr: 'Masse consommée = masse avant − masse après.', ar: 'الكتلة المستهلكة = الكتلة قبل − الكتلة بعد.' },
    pourcent: { fr: 'Pourcentage consommé = masse consommée ÷ masse de départ × 100.', ar: 'النسبة المستهلكة = الكتلة المستهلكة ÷ الكتلة البدئية × 100.' },
  },
  keywords: [
    { fr: 'Acide chlorhydrique', ar: 'حمض الكلوريدريك', def: 'Solution acide contenant des ions H⁺ et Cl⁻.', ex: '' },
    { fr: 'Effervescence', ar: 'الفوران', def: 'Bulles de gaz qui se forment.', ex: '' },
    { fr: 'Dihydrogène', ar: 'ثنائي الهيدروجين', def: 'H₂ : détonation à la flamme.', ex: '' },
    { fr: 'Fer, zinc, aluminium', ar: 'الحديد والزنك والألومنيوم', def: 'Ils réagissent avec l’acide.', ex: '' },
    { fr: 'Cuivre', ar: 'النحاس', def: 'Il ne réagit pas avec l’acide chlorhydrique dilué.', ex: '' },
    { fr: 'Métal consommé', ar: 'الفلز المستهلك', def: 'Le morceau diminue : il passe en solution.', ex: '' },
  ],
  prepare: [
    { q: 'Le cuivre dans l’acide chlorhydrique…', ar: 'النحاس في حمض الكلوريدريك…', options: [['ne réagit pas', ''], ['dégage du gaz', 'cuivre']] },
    { q: '5 − 3,2 = ?', ar: '5 − 3,2 = ؟', options: [['1,8', ''], ['8,2', 'diff']] },
    { q: 'Le gaz qui détone est…', ar: 'الغاز الذي يحدث فرقعة هو…', options: [['le dihydrogène', ''], ['le dioxygène', 'gaz']] },
  ],
  target: { task: 'Prévoir la réaction et calculer la part de métal consommée.', ar: 'توقع التفاعل وحساب الجزء المستهلك من الفلز.',
    criteria: ['Fe, Zn, Al réagissent ; Cu non.', 'Gaz : H₂ (détonation).', 'm consommée = avant − après.'],
    method: ['Reconnaître le métal.', 'Prévoir s’il réagit.', 'Calculer la masse consommée.', 'Calculer le pourcentage.'] },
  retiens: [
    { title: 'Qui réagit ?', ar: 'من يتفاعل؟', lines: ['Fer, zinc, aluminium : effervescence, le métal disparaît peu à peu.', 'Cuivre : rien ne se passe.', 'Gaz recueilli + flamme : petite détonation, c’est H₂.'],
      check: { q: 'Une casserole en aluminium avec du vinaigre fort…', ar: 'قدر من الألومنيوم مع خل قوي…', options: [['peut être attaquée', ''], ['ne risque rien', 'cuivre']] } },
    { title: 'La masse consommée', ar: 'الكتلة المستهلكة', lines: ['Zinc : 2,0 g avant, 1,4 g après.', 'Consommé : 2,0 − 1,4 = 0,6 g.', '0,6 ÷ 2,0 × 100 = 30 %.'],
      check: { q: 'Avant 4 g, après 3 g. Consommé ?', ar: 'قبل 4 g، بعد 3 g. المستهلك؟', options: [['1 g', ''], ['7 g', 'diff']] },
      blanks: [
        { text: 'Le métal qui ne réagit pas est le {0}.', answers: [0], code: 'cuivre' },
        { text: 'Le gaz dégagé est le {0}.', answers: [3], code: 'gaz' },
        { text: 'm consommée = m avant {0} m après.', answers: [4], code: 'diff' },
      ],
      bank: ['cuivre', 'zinc', 'dioxygène', 'dihydrogène', '−', '+'] },
  ],
  example: { intro: 'Une plaque de fer de 5,6 g reste dans l’acide chlorhydrique. Retirée, rincée, séchée : 4,2 g. Calculer :', expr: 'la masse consommée et le pourcentage',
    methods: [ { name: 'Différence, puis pourcentage', ar: 'الفرق ثم النسبة', steps: [
      { predict: { q: 'Consommé ?', options: [['1,4 g', ''], ['9,8 g', 'diff']] }, op: '5,6 − 4,2', lines: ['m consommée = 1,4 g'], why: '' },
      { predict: { q: 'Pourcentage ?', options: [['25 %', ''], ['1,4 %', 'pourcent']] }, op: '1,4 ÷ 5,6 × 100', lines: ['25 % du fer a réagi'], why: '' },
      { lines: ['Le fer consommé est passé dans la solution sous forme d’ions Fe²⁺.'], why: 'La tâche 2 apprend à les reconnaître.', final: true } ] } ] },
  attention: [
    { claim: 'Un fil de cuivre dans l’acide chlorhydrique dégage du dihydrogène.', ar: 'سلك نحاس في حمض الكلوريدريك يطلق ثنائي الهيدروجين.', truth: false, code: 'cuivre', why: 'Le cuivre ne réagit pas avec cet acide.' },
    { claim: 'Le gaz dégagé par le zinc dans l’acide détone près d’une flamme.', ar: 'الغاز المنطلق من الزنك في الحمض يحدث فرقعة قرب لهب.', truth: true, code: 'gaz', why: 'C’est le dihydrogène.' },
    { claim: '3 g de zinc deviennent 2,4 g : 5,4 g ont réagi.', ar: '3 g من الزنك تصبح 2,4 g: تفاعل 5,4 g.', truth: false, code: 'diff', why: '3 − 2,4 = 0,6 g.' },
  ],
  ensemble: { intro: 'Une grenaille de zinc de 6,5 g réagit avec l’acide. À la fin, il reste 5,2 g.', expr: 'avant 6,5 g ; après 5,2 g',
    steps: [
      { type: 'num', q: 'A. Zinc consommé = … g', ans: 1.3, traps: [[11.7, 'diff']], hint: '6,5 − 5,2.' },
      { type: 'num', q: 'B. Pourcentage consommé = … %', ans: 20, traps: [[1.3, 'pourcent'], [0.2, 'pourcent']], hint: '1,3 ÷ 6,5 × 100.' },
      { type: 'mcq', q: 'C. Le gaz est…', options: [['le dihydrogène', ''], ['le dioxyde de carbone', 'gaz']] },
      { type: 'mcq', q: 'D. Avec du cuivre à la place du zinc…', options: [['rien ne se passerait', ''], ['le même gaz se dégagerait', 'cuivre']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle expérience', levels: [
    { label: 'Niveau 1 · Masse consommée', make(R) { const a = R.pick([2, 3, 4, 5, 6.5]), c = R.pick([0.4, 0.5, 0.8, 1.2]);
      return numQ({ text: `Un morceau de métal pèse ${N(a)} g, puis ${N(r2(a - c))} g après la réaction. Calcule la masse consommée.`, label: 'm', unit: 'g', ans: c, traps: [[r2(2 * a - c), 'diff'], [r2(a - c), 'diff']], hint: `${N(a)} − ${N(r2(a - c))}.` }); } },
    { label: 'Niveau 2 · Pourcentage', make(R) { const a = R.pick([2, 4, 5, 8, 10]), p = R.pick([10, 20, 25, 40, 50]);
      return numQ({ text: `Sur ${a} g de métal, ${N(r2(a * p / 100))} g ont réagi. Quel pourcentage a réagi ?`, label: '%', unit: '%', ans: p, traps: [[r2(a * p / 100), 'pourcent'], [r2(p / 100), 'pourcent']], hint: `${N(r2(a * p / 100))} ÷ ${a} × 100.` }); } },
    { label: 'Niveau 3 · Masse restante', make(R) { const a = R.pick([2, 4, 5, 10]), p = R.pick([10, 20, 25, 50]);
      return numQ({ text: `On plonge ${a} g de zinc dans l’acide ; ${p} % réagissent. Quelle masse reste-t-il ?`, label: 'm', unit: 'g', ans: r2(a - a * p / 100), traps: [[r2(a * p / 100), 'diff'], [a - p, 'pourcent']], hint: `${a} × ${p} ÷ 100 réagissent, puis soustrais.` }); } } ] },
  life: { q: 'Une vieille gouttière en zinc de 900 g a perdu 4 % de sa masse sous les pluies acides. Combien de grammes a-t-elle perdus ?', ar: 'مزراب قديم من الزنك كتلته 900 g فقد 4 % من كتلته بسبب الأمطار الحمضية. كم غراما فقد؟',
    label: 'm', unit: 'g', ans: 36, traps: [[3600, 'pourcent'], [864, 'diff']], hint: '900 × 4 ÷ 100.' },
  check: [
    { type: 'mcq', q: 'Lequel ne réagit pas avec l’acide chlorhydrique dilué ?', ar: 'أي فلز لا يتفاعل مع حمض الكلوريدريك المخفف؟', options: [['le cuivre', ''], ['le fer', 'cuivre']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour reconnaître le dihydrogène, on…', ar: 'للتعرف على ثنائي الهيدروجين…', options: [['approche une flamme : détonation', ''], ['utilise l’eau de chaux', 'gaz']] } ],
  pass: 4,
  challenge: { text: 'Un clou de fer de 2,8 g réagit à 75 % avec l’acide. Quelle masse de fer est passée dans la solution, en g ?', label: 'm', unit: 'g', ans: 2.1, hint: '2,8 × 75 ÷ 100.' },
  summary: [
    { text: 'Je calcule une masse consommée.', from: ['p0', 'c1'] },
    { text: 'Je calcule un pourcentage consommé.', from: ['p1', 'c2'] },
    { text: 'Je calcule la masse restante.', from: ['p2', 'c3'] },
    { text: 'Je sais quels métaux réagissent et quel gaz se dégage.', from: ['c0', 'c4', 'blanks'] } ],
};
