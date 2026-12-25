const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux et l’air', tache: 2, total: 3, app: 'pc',
    title: 'Compter les atomes', titleAr: 'عدّ الذرات',
    objective: 'Lire une formule chimique et compter les atomes de chaque sorte.', objectiveAr: 'قراءة صيغة كيميائية وعدّ الذرات من كل نوع.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.' },
  misconceptions: {
    indice: { fr: 'L’indice (petit chiffre en bas) compte les atomes de l’élément juste avant : O₂ = 2 atomes O.', ar: 'الدليل (الرقم الصغير في الأسفل) يعد ذرات العنصر الذي قبله مباشرة: O₂ = ذرتا أكسجين.' },
    coef: { fr: 'Le coefficient (grand chiffre devant) multiplie TOUTE la molécule : 3 O₂ = 6 atomes O.', ar: 'المعامل (الرقم الكبير أمام الجزيئة) يضرب كل الجزيئة: 3 O₂ = 6 ذرات أكسجين.' },
    un: { fr: 'Sans indice, il y a UN atome : CO₂ a 1 C et 2 O.', ar: 'بدون دليل توجد ذرة واحدة: CO₂ فيها C واحدة و O اثنتان.' },
    tous: { fr: 'On compte un élément à la fois ; on ne mélange pas les sortes d’atomes.', ar: 'نعد عنصرا واحدا في كل مرة؛ ولا نخلط أنواع الذرات.' },
  },
  keywords: [
    { fr: 'Atome', ar: 'الذرة', def: 'La plus petite particule d’un élément : Fe, O, C, H…', ex: '' },
    { fr: 'Molécule', ar: 'الجزيئة', def: 'Assemblage d’atomes liés.', ex: 'O₂, CO₂, H₂O' },
    { fr: 'Formule', ar: 'الصيغة', def: 'Symboles et indices.', ex: 'Fe₂O₃' },
    { fr: 'Indice', ar: 'الدليل', def: 'Petit chiffre en bas, après un symbole.', ex: 'H₂O : 2 H' },
    { fr: 'Coefficient', ar: 'المعامل', def: 'Grand chiffre devant une formule.', ex: '3 H₂O' },
    { fr: 'Oxyde', ar: 'الأكسيد', def: 'Corps formé d’un métal et d’oxygène.', ex: 'Fe₂O₃, Al₂O₃, CuO' },
  ],
  prepare: [
    { q: 'Atomes O dans O₂ ?', ar: 'ذرات O في O₂؟', options: [['2', ''], ['1', 'indice']] },
    { q: 'Atomes C dans CO₂ ?', ar: 'ذرات C في CO₂؟', options: [['1', ''], ['2', 'un']] },
    { q: '3 × 2 = ?', ar: '3 × 2 = ؟', options: [['6', ''], ['5', 'coef']] },
  ],
  target: { task: 'Compter les atomes d’un élément dans une formule et dans plusieurs molécules.', ar: 'عدّ ذرات عنصر في صيغة وفي عدة جزيئات.',
    criteria: ['L’indice compte les atomes dans UNE molécule.', 'Sans indice : 1 atome.', 'Le coefficient multiplie tout.'],
    method: ['Choisir l’élément.', 'Lire son indice (1 si rien).', 'Multiplier par le coefficient.', 'Additionner si l’élément apparaît plusieurs fois.'] },
  retiens: [
    { title: 'Indices', ar: 'الأدلة', lines: ['Fe₂O₃ : 2 atomes Fe et 3 atomes O.', 'Al₂O₃ : 2 Al et 3 O. CuO : 1 Cu et 1 O.', 'Une molécule de Fe₂O₃ compte 5 atomes en tout.'],
      check: { q: 'Atomes O dans Al₂O₃ ?', ar: 'ذرات O في Al₂O₃؟', options: [['3', ''], ['2', 'indice']] } },
    { title: 'Coefficients', ar: 'المعاملات', lines: ['3 O₂ : 3 × 2 = 6 atomes O.', '2 Fe₂O₃ : 4 Fe et 6 O.', '2 H₂O : 4 H et 2 O.'],
      check: { q: 'Atomes O dans 4 CO₂ ?', ar: 'ذرات O في 4 CO₂؟', options: [['8', ''], ['6', 'coef']] },
      blanks: [
        { text: 'Dans O₂, le 2 est un {0}.', answers: [0], code: 'indice' },
        { text: 'Dans 3 O₂, le 3 est un {0}.', answers: [1], code: 'coef' },
        { text: 'CO₂ contient {0} atome de carbone.', answers: [2], code: 'un' },
      ],
      bank: ['indice', 'coefficient', '1', '2', 'atome', 'ion'] },
  ],
  example: { intro: 'La rouille est représentée simplement par la formule Fe₂O₃. Compter :', expr: 'les atomes O dans 4 Fe₂O₃',
    methods: [ { name: 'Indice, puis coefficient', ar: 'الدليل ثم المعامل', steps: [
      { predict: { q: 'O dans une Fe₂O₃ ?', options: [['3', ''], ['2', 'indice']] }, op: 'indice de O', lines: ['1 molécule : 3 atomes O'], why: '' },
      { predict: { q: 'O dans 4 Fe₂O₃ ?', options: [['12', ''], ['7', 'coef']] }, op: '× 4', lines: ['4 × 3 = 12 atomes O'], why: '' },
      { lines: ['Et 4 × 2 = 8 atomes Fe.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'H₂O contient 2 atomes d’oxygène.', ar: 'H₂O تحتوي على ذرتي أكسجين.', truth: false, code: 'indice', why: 'Le 2 concerne H : 2 H et 1 O.' },
    { claim: '2 O₂ contiennent 4 atomes d’oxygène.', ar: '2 O₂ تحتوي على 4 ذرات أكسجين.', truth: true, code: 'coef', why: '2 × 2 = 4.' },
    { claim: 'CO₂ contient 2 atomes de carbone.', ar: 'CO₂ تحتوي على ذرتي كربون.', truth: false, code: 'un', why: 'C n’a pas d’indice : 1 atome.' },
  ],
  ensemble: { intro: 'Équation de la combustion du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O.', expr: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
    steps: [
      { type: 'num', q: 'A. Atomes H à gauche = …', ans: 4, traps: [[1, 'un'], [5, 'tous']], hint: 'CH₄ : indice 4.' },
      { type: 'num', q: 'B. Atomes O à gauche = …', ans: 4, traps: [[2, 'coef'], [3, 'coef']], hint: '2 × 2.' },
      { type: 'num', q: 'C. Atomes O à droite = …', ans: 4, traps: [[3, 'coef'], [2, 'coef']], hint: '2 dans CO₂ + 2 × 1 dans 2 H₂O.' },
      { type: 'num', q: 'D. Atomes H à droite = …', ans: 4, traps: [[2, 'coef']], hint: '2 × 2.' } ] },
  practice: { prompt: 'Compte.', newLabel: 'Nouvelle formule', levels: [
    { label: 'Niveau 1 · Une molécule', make(R) { const [f, el, k, tr] = R.pick([['Fe₂O₃', 'O', 3, 2], ['Fe₂O₃', 'Fe', 2, 3], ['Al₂O₃', 'Al', 2, 3], ['H₂O', 'O', 1, 2], ['CO₂', 'C', 1, 2], ['CH₄', 'H', 4, 1], ['C₃H₈', 'H', 8, 3], ['Fe₃O₄', 'O', 4, 3]]);
      return numQ({ text: `Combien d’atomes ${el} dans une molécule de ${f} ?`, label: el, unit: 'atomes', ans: k, traps: [[tr, 'indice']], hint: 'Lis l’indice juste après le symbole (1 s’il n’y en a pas).' }); } },
    { label: 'Niveau 2 · Avec un coefficient', make(R) { const c = R.int(2, 5), [f, el, k] = R.pick([['O₂', 'O', 2], ['H₂O', 'H', 2], ['CO₂', 'O', 2], ['Fe₂O₃', 'O', 3], ['Al₂O₃', 'Al', 2], ['CuO', 'O', 1]]);
      return numQ({ text: `Combien d’atomes ${el} dans ${c} ${f} ?`, label: el, unit: 'atomes', ans: c * k, traps: [[k, 'coef'], [c + k, 'coef']], hint: `${c} × ${k}.` }); } },
    { label: 'Niveau 3 · Un côté d’équation', make(R) { const [s, el, k, tr] = R.pick([['2 CO₂ + 3 H₂O', 'O', 7, 5], ['2 H₂O + O₂', 'O', 4, 3], ['4 Fe + 3 O₂', 'O', 6, 5], ['2 CuO + CO₂', 'O', 4, 3], ['3 CO₂ + 4 H₂O', 'O', 10, 7]]);
      return numQ({ text: `Combien d’atomes ${el} en tout dans : ${s} ?`, label: el, unit: 'atomes', ans: k, traps: [[tr, 'coef']], hint: 'Compte molécule par molécule, puis additionne.' }); } } ] },
  life: { q: 'Le gaz butane de la bonbonne a pour formule C₄H₁₀. Combien d’atomes en tout dans une molécule ?', ar: 'غاز البوتان في القنينة صيغته C₄H₁₀. كم ذرة في المجموع في جزيئة واحدة؟',
    label: 'atomes', unit: 'atomes', ans: 14, traps: [[2, 'tous'], [40, 'tous']], hint: '4 C + 10 H.' },
  check: [
    { type: 'mcq', q: 'Dans 3 H₂O, il y a…', ar: 'في 3 H₂O توجد…', options: [['6 atomes H et 3 atomes O', ''], ['2 atomes H et 1 atome O', 'coef']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'CuO contient…', ar: 'CuO تحتوي على…', options: [['1 atome Cu et 1 atome O', ''], ['0 atome O', 'un']] } ],
  pass: 4,
  challenge: { text: 'Combien d’atomes d’oxygène en tout dans : 2 Fe₂O₃ + 3 CO₂ ?', label: 'O', unit: 'atomes', ans: 12, hint: '2 × 3 + 3 × 2.' },
  summary: [
    { text: 'Je lis un indice.', from: ['p0', 'c1'] },
    { text: 'J’applique un coefficient.', from: ['p1', 'c0', 'c2'] },
    { text: 'Je compte un côté d’équation.', from: ['p2', 'c3'] },
    { text: 'Je sais qu’un symbole seul vaut 1 atome.', from: ['c4', 'blanks'] } ],
};
