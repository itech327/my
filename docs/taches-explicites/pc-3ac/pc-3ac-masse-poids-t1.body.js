const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Le poids et la masse', tache: 1, total: 3, app: 'pc',
    title: 'Calculer un poids', titleAr: 'حساب الوزن',
    objective: 'Calculer le poids d’un corps avec P = m × g.', objectiveAr: 'حساب وزن جسم بالعلاقة P = m × g.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. On prend g = 10 N/kg sur Terre (valeur plus précise : 9,8 N/kg).' },
  misconceptions: {
    confond: { fr: 'La masse (kg) n’est pas le poids (N) : le poids est une force, P = m × g.', ar: 'الكتلة (kg) ليست هي الوزن (N): الوزن قوة، P = m × g.' },
    gramme: { fr: 'Dans P = m × g, la masse est en kilogrammes : 500 g = 0,5 kg.', ar: 'في P = m × g الكتلة بالكيلوغرام: 500 g = 0,5 kg.' },
    add: { fr: 'Le poids est un PRODUIT : P = m × g, pas m + g.', ar: 'الوزن جداء: P = m × g، وليس m + g.' },
    div: { fr: 'On multiplie la masse par g ; on ne divise pas.', ar: 'نضرب الكتلة في g ولا نقسم.' },
  },
  keywords: [
    { fr: 'Masse', ar: 'الكتلة', def: 'Quantité de matière, en kilogrammes (kg). Mesurée avec une balance.', ex: '' },
    { fr: 'Poids', ar: 'الوزن', def: 'Force d’attraction de la Terre, en newtons (N). Mesuré avec un dynamomètre.', ex: '' },
    { fr: 'Intensité de pesanteur', ar: 'شدة الثقالة', def: 'g, en N/kg. Sur Terre, g ≈ 10 N/kg.', ex: '' },
    { fr: 'P = m × g', ar: 'P = m × g', def: 'Le poids en N, la masse en kg, g en N/kg.', ex: '2 kg × 10 = 20 N' },
    { fr: 'Dynamomètre', ar: 'الدينامومتر', def: 'Appareil qui mesure une force en newtons.', ex: '' },
    { fr: 'Direction et sens', ar: 'الاتجاه والمنحى', def: 'Le poids est vertical, vers le bas.', ex: '' },
  ],
  prepare: [
    { q: '3 × 10 = ?', ar: '3 × 10 = ؟', options: [['30', ''], ['13', 'add']] },
    { q: '500 g = ? kg', ar: '500 g = ؟ kg', options: [['0,5 kg', ''], ['500 kg', 'gramme']] },
    { q: 'Le poids se mesure en…', ar: 'يقاس الوزن بـ…', options: [['newtons (N)', ''], ['kilogrammes (kg)', 'confond']] },
  ],
  target: { task: 'Calculer le poids d’un objet à partir de sa masse.', ar: 'حساب وزن جسم انطلاقا من كتلته.',
    criteria: ['m en kg.', 'P = m × g, avec g = 10 N/kg.', 'Le poids s’écrit en N.'],
    method: ['Lire la masse.', 'Convertir en kg si besoin.', 'Multiplier par g.', 'Écrire l’unité N.'] },
  retiens: [
    { title: 'P = m × g', ar: 'P = m × g', lines: ['m en kg, g en N/kg : P en newtons (N).', 'Un sac de 4 kg : P = 4 × 10 = 40 N.', 'La masse se lit sur une balance, le poids sur un dynamomètre.'],
      check: { q: 'm = 6 kg. P = ?', ar: 'm = 6 kg. P = ؟', options: [['60 N', ''], ['16 N', 'add']] } },
    { title: 'Les grammes', ar: 'الغرامات', lines: ['250 g = 0,25 kg.', 'P = 0,25 × 10 = 2,5 N.', 'Ne jamais mettre des grammes dans P = m × g.'],
      check: { q: 'm = 200 g. P = ?', ar: 'm = 200 g. P = ؟', options: [['2 N', ''], ['2 000 N', 'gramme']] },
      blanks: [
        { text: 'Le poids s’exprime en {0}.', answers: [0], code: 'confond' },
        { text: 'P = m {0} g.', answers: [2], code: 'add' },
        { text: '1 kg = {0} g.', answers: [4], code: 'gramme' },
      ],
      bank: ['newtons', 'kilogrammes', '×', '+', '1 000', '100'] },
  ],
  example: { intro: 'Un cartable a une masse de 6 500 g. On prend g = 10 N/kg. Calculer :', expr: 'son poids',
    methods: [ { name: 'kg, puis × g', ar: 'بالكيلوغرام ثم × g', steps: [
      { predict: { q: 'm en kg ?', options: [['6,5 kg', ''], ['6 500 kg', 'gramme']] }, op: '÷ 1 000', lines: ['m = 6 500 g = 6,5 kg'], why: '' },
      { predict: { q: 'P ?', options: [['65 N', ''], ['16,5 N', 'add']] }, op: '× 10', lines: ['P = 6,5 × 10 = 65 N'], why: '' },
      { lines: ['Le poids est une force verticale, vers le bas, de 65 N.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Un élève « pèse 50 kg » : son poids est 50 kg.', ar: 'تلميذ « يزن 50 kg »: وزنه 50 kg.', truth: false, code: 'confond', why: 'Sa masse est 50 kg ; son poids est 50 × 10 = 500 N.' },
    { claim: 'Une bouteille de 1,5 kg a un poids de 15 N.', ar: 'قارورة كتلتها 1,5 kg وزنها 15 N.', truth: true, code: 'add', why: '1,5 × 10 = 15.' },
    { claim: 'Un téléphone de 200 g a un poids de 2 000 N.', ar: 'هاتف كتلته 200 g وزنه 2 000 N.', truth: false, code: 'gramme', why: '200 g = 0,2 kg : P = 2 N.' },
  ],
  ensemble: { intro: 'Au souk, on achète 2 kg de tomates et 750 g d’oignons, dans le même sac.', expr: 'g = 10 N/kg',
    steps: [
      { type: 'num', q: 'A. 750 g = … kg', ans: 0.75, traps: [[750, 'gramme'], [7.5, 'gramme']], hint: '750 ÷ 1 000.' },
      { type: 'num', q: 'B. Masse totale = … kg', ans: 2.75, traps: [[752, 'gramme']], hint: '2 + 0,75.' },
      { type: 'num', q: 'C. Poids du sac = … N', ans: 27.5, traps: [[12.75, 'add'], [0.275, 'div']], hint: '2,75 × 10.' },
      { type: 'mcq', q: 'D. Pour mesurer ce poids, on utilise…', options: [['un dynamomètre', ''], ['une balance', 'confond']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvel objet', levels: [
    { label: 'Niveau 1 · En kg', make(R) { const m = R.pick([2, 3, 5, 8, 12, 25, 40, 60, 1.5, 2.5]);
      return numQ({ text: `Un objet a une masse de ${N(m)} kg. Calcule son poids (g = 10 N/kg).`, label: 'P', unit: 'N', ans: r2(m * 10), traps: [[r2(m + 10), 'add'], [r2(m / 10), 'div']], hint: `${N(m)} × 10.` }); } },
    { label: 'Niveau 2 · En grammes', make(R) { const g = R.pick([100, 200, 250, 400, 500, 750, 1200, 2500]);
      return numQ({ text: `Un objet a une masse de ${SP(g)} g. Calcule son poids (g = 10 N/kg).`, label: 'P', unit: 'N', ans: r2(g / 100), traps: [[g * 10, 'gramme'], [r2(g / 1000), 'confond']], hint: `${SP(g)} g = ${N(g / 1000)} kg, puis × 10.` }); } },
    { label: 'Niveau 3 · Avec g = 9,8', make(R) { const m = R.pick([1, 2, 5, 10, 20, 50]);
      return numQ({ text: `Une masse de ${m} kg. Calcule son poids avec g = 9,8 N/kg.`, label: 'P', unit: 'N', ans: r2(m * 9.8), traps: [[r2(m + 9.8), 'add'], [r2(m / 9.8), 'div']], hint: `${m} × 9,8.` }); } } ] },
  life: { q: 'Une bonbonne de gaz pleine a une masse de 12 kg (6 kg de gaz et 6 kg de bouteille). Quel est son poids, en N ?', ar: 'كتلة قنينة غاز ممتلئة 12 kg. ما وزنها بالنيوتن؟',
    label: 'P', unit: 'N', ans: 120, traps: [[12, 'confond'], [22, 'add']], hint: '12 × 10.' },
  check: [
    { type: 'mcq', q: 'L’unité de la masse est…', ar: 'وحدة الكتلة هي…', options: [['le kilogramme', ''], ['le newton', 'confond']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Un livre de 800 g a un poids de…', ar: 'كتاب كتلته 800 g وزنه…', options: [['8 N', ''], ['8 000 N', 'gramme']] } ],
  pass: 4,
  challenge: { text: 'Un ascenseur supporte au plus 6 000 N. Combien de personnes de 75 kg peut-il porter au maximum (g = 10 N/kg) ?', label: 'Personnes', unit: 'personnes', ans: 8, hint: 'Poids d’une personne : 750 N.' },
  summary: [
    { text: 'Je calcule P = m × g.', from: ['p0', 'c1'] },
    { text: 'Je convertis les grammes en kilogrammes.', from: ['p1', 'c2', 'c4'] },
    { text: 'J’utilise une autre valeur de g.', from: ['p2', 'c3'] },
    { text: 'Je distingue masse et poids.', from: ['c0', 'blanks'] } ],
};
