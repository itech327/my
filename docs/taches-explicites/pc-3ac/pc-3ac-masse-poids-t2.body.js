const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le poids et la masse', tache: 2, total: 3, app: 'pc',
    title: 'Trouver la masse ou g', titleAr: 'إيجاد الكتلة أو g',
    objective: 'Utiliser P = m × g à l’envers : m = P ÷ g et g = P ÷ m.', objectiveAr: 'استعمال P = m × g في الاتجاه المعاكس: m = P ÷ g و g = P ÷ m.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. On prend g = 10 N/kg sur Terre.' },
  misconceptions: {
    inv: { fr: 'm = P ÷ g : on divise le poids par g, pas l’inverse.', ar: 'm = P ÷ g: نقسم الوزن على g، وليس العكس.' },
    mult: { fr: 'Pour retrouver la masse, on DIVISE le poids par g.', ar: 'لإيجاد الكتلة نقسم الوزن على g.' },
    unite: { fr: 'g s’exprime en N/kg : poids en N divisé par masse en kg.', ar: 'g بوحدة N/kg: الوزن بالنيوتن مقسوما على الكتلة بالكيلوغرام.' },
    gramme: { fr: 'La masse doit être en kg : 300 g = 0,3 kg.', ar: 'الكتلة بالكيلوغرام: 300 g = 0,3 kg.' },
  },
  keywords: [
    { fr: 'm = P ÷ g', ar: 'm = P ÷ g', def: 'La masse à partir du poids.', ex: '30 N ÷ 10 = 3 kg' },
    { fr: 'g = P ÷ m', ar: 'g = P ÷ m', def: 'L’intensité de pesanteur à partir d’une mesure.', ex: '19,6 N ÷ 2 kg = 9,8 N/kg' },
    { fr: 'Proportionnalité', ar: 'التناسبية', def: 'Le poids est proportionnel à la masse ; le coefficient est g.', ex: '' },
    { fr: 'N/kg', ar: 'N/kg', def: 'Unité de g.', ex: '' },
    { fr: 'Dynamomètre', ar: 'الدينامومتر', def: 'Il mesure P ; on en déduit m.', ex: '' },
    { fr: 'Tableau de mesures', ar: 'جدول القياسات', def: 'Si P ÷ m est constant, ce quotient est g.', ex: '' },
  ],
  prepare: [
    { q: '45 ÷ 10 = ?', ar: '45 ÷ 10 = ؟', options: [['4,5', ''], ['450', 'mult']] },
    { q: '39,2 ÷ 4 = ?', ar: '39,2 ÷ 4 = ؟', options: [['9,8', ''], ['0,1', 'inv']] },
    { q: '300 g = ? kg', ar: '300 g = ؟ kg', options: [['0,3 kg', ''], ['3 kg', 'gramme']] },
  ],
  target: { task: 'Retrouver une masse ou la valeur de g à partir de mesures.', ar: 'إيجاد كتلة أو قيمة g انطلاقا من قياسات.',
    criteria: ['m = P ÷ g.', 'g = P ÷ m, en N/kg.', 'Masse en kg.'],
    method: ['Repérer ce qu’on cherche.', 'Choisir la bonne relation.', 'Convertir en kg si besoin.', 'Calculer et écrire l’unité.'] },
  retiens: [
    { title: 'La masse depuis le poids', ar: 'الكتلة انطلاقا من الوزن', lines: ['Le dynamomètre indique 35 N.', 'm = P ÷ g = 35 ÷ 10 = 3,5 kg.', 'Vérification : 3,5 × 10 = 35 N.'],
      check: { q: 'P = 80 N. m = ?', ar: 'P = 80 N. m = ؟', options: [['8 kg', ''], ['800 kg', 'mult']] } },
    { title: 'Mesurer g', ar: 'قياس g', lines: ['Mesures : 0,5 kg → 4,9 N ; 2 kg → 19,6 N.', '4,9 ÷ 0,5 = 9,8 et 19,6 ÷ 2 = 9,8.', 'Le quotient est constant : g = 9,8 N/kg.'],
      check: { q: '3 kg → 29,4 N. g = ?', ar: '3 kg → 29,4 N. g = ؟', options: [['9,8 N/kg', ''], ['0,1 N/kg', 'inv']] },
      blanks: [
        { text: 'm = P {0} g.', answers: [1], code: 'mult' },
        { text: 'g s’exprime en {0}.', answers: [2], code: 'unite' },
        { text: 'Dans ces calculs, la masse est en {0}.', answers: [4], code: 'gramme' },
      ],
      bank: ['×', '÷', 'N/kg', 'kg/N', 'kg', 'g'] },
  ],
  example: { intro: 'Un dynamomètre affiche 24 N quand on y suspend un sac de farine. On prend g = 10 N/kg. Calculer :', expr: 'la masse de farine',
    methods: [ { name: 'm = P ÷ g', ar: 'm = P ÷ g', steps: [
      { predict: { q: 'Quelle relation ?', options: [['m = P ÷ g', ''], ['m = P × g', 'mult']] }, op: 'P ÷ g', lines: ['m = 24 ÷ 10'], why: '' },
      { predict: { q: 'm = ?', options: [['2,4 kg', ''], ['240 kg', 'mult']] }, op: '÷ 10', lines: ['m = 2,4 kg'], why: '' },
      { lines: ['Vérification : 2,4 × 10 = 24 N.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Un poids de 50 N correspond à une masse de 500 kg.', ar: 'وزن 50 N يقابل كتلة 500 kg.', truth: false, code: 'mult', why: 'm = 50 ÷ 10 = 5 kg.' },
    { claim: '2 kg pèsent 19,6 N : g = 9,8 N/kg.', ar: '2 kg تزن 19,6 N: g = 9,8 N/kg.', truth: true, code: 'unite', why: '19,6 ÷ 2 = 9,8.' },
    { claim: '300 g pèsent 2,94 N : g = 2,94 ÷ 300.', ar: '300 g تزن 2,94 N: g = 2,94 ÷ 300.', truth: false, code: 'gramme', why: 'Il faut m = 0,3 kg : g = 9,8 N/kg.' },
  ],
  ensemble: { intro: 'En classe, on suspend des masses à un dynamomètre : 0,2 kg → 1,96 N ; 0,5 kg → 4,9 N ; 1 kg → 9,8 N.', expr: 'tableau de mesures',
    steps: [
      { type: 'num', q: 'A. 1,96 ÷ 0,2 = …', ans: 9.8, traps: [[0.1, 'inv'], [0.39, 'mult']], hint: 'P ÷ m.' },
      { type: 'num', q: 'B. 4,9 ÷ 0,5 = …', ans: 9.8, traps: [[0.1, 'inv'], [2.45, 'mult']], hint: 'P ÷ m.' },
      { type: 'mcq', q: 'C. Le poids est-il proportionnel à la masse ?', options: [['oui, le quotient est constant', ''], ['non, les poids sont différents', 'unite']] },
      { type: 'num', q: 'D. Masse qui pèse 14,7 N = … kg', ans: 1.5, traps: [[144.06, 'mult'], [0.67, 'inv']], hint: '14,7 ÷ 9,8.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle mesure', levels: [
    { label: 'Niveau 1 · La masse', make(R) { const m = R.pick([2, 3, 4.5, 6, 8, 12, 15, 0.5]);
      return numQ({ text: `Un dynamomètre indique ${N(m * 10)} N. Calcule la masse (g = 10 N/kg).`, label: 'm', unit: 'kg', ans: m, traps: [[r2(m * 100), 'mult'], [r2(10 / (m * 10)), 'inv']], hint: `${N(m * 10)} ÷ 10.` }); } },
    { label: 'Niveau 2 · La valeur de g', make(R) { const m = R.pick([2, 4, 5, 10, 0.5]), g = R.pick([9.8, 1.6, 3.7, 24.8]);
      return numQ({ text: `Une masse de ${N(m)} kg a un poids de ${N(r2(m * g))} N. Calcule g.`, label: 'g', unit: 'N/kg', ans: g, traps: [[r2(m / (m * g)), 'inv'], [r2(m * m * g), 'mult']], hint: `${N(r2(m * g))} ÷ ${N(m)}.` }); } },
    { label: 'Niveau 3 · Masse en grammes', make(R) { const gr = R.pick([200, 300, 400, 500, 800]);
      return numQ({ text: `Un objet pèse ${N(gr / 100)} N (g = 10 N/kg). Calcule sa masse en grammes.`, label: 'm', unit: 'g', ans: gr, traps: [[r2(gr / 1000), 'gramme'], [gr * 100, 'mult']], hint: `${N(gr / 100)} ÷ 10 = ${N(gr / 1000)} kg, puis × 1 000.` }); } } ] },
  life: { q: 'Un pèse-bagage indique 230 N pour une valise avant un voyage en avion. La compagnie autorise 23 kg. Quelle est la masse de la valise, en kg ?', ar: 'يشير ميزان الحقائب إلى 230 N لحقيبة قبل السفر. تسمح الشركة بـ 23 kg. ما كتلة الحقيبة بالكيلوغرام؟',
    label: 'm', unit: 'kg', ans: 23, traps: [[2300, 'mult'], [230, 'unite']], hint: '230 ÷ 10 : tout juste dans la limite.' },
  check: [
    { type: 'mcq', q: 'Pour trouver une masse à partir d’un poids…', ar: 'لإيجاد كتلة انطلاقا من وزن…', options: [['on divise par g', ''], ['on multiplie par g', 'mult']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’unité de g est…', ar: 'وحدة g هي…', options: [['le N/kg', ''], ['le kg/N', 'unite']] } ],
  pass: 4,
  challenge: { text: 'Un astronaute et son équipement pèsent 1 600 N sur Terre (g = 10 N/kg). Quelle est leur masse, en kg ?', label: 'm', unit: 'kg', ans: 160, hint: '1 600 ÷ 10.' },
  summary: [
    { text: 'Je calcule une masse : m = P ÷ g.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je calcule g : g = P ÷ m.', from: ['p1', 'c2'] },
    { text: 'Je passe aux grammes.', from: ['p2', 'c3'] },
    { text: 'Je connais l’unité de g.', from: ['c4', 'blanks'] } ],
};
