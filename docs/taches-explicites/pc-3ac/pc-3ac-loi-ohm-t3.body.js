const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · La loi d’Ohm', tache: 3, total: 3, app: 'pc',
    title: 'Lire une caractéristique', titleAr: 'قراءة المميزة',
    objective: 'Exploiter un tableau ou un graphique U = f(I) pour trouver R et prévoir une tension.', objectiveAr: 'استغلال جدول أو مبيان U = f(I) لإيجاد R وتوقع توتر.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Mesures arrondies.' },
  misconceptions: {
    pente: { fr: 'R est le quotient U ÷ I d’un point de la droite (le coefficient directeur).', ar: 'R هي الخارج U ÷ I لنقطة من المستقيم (المعامل الموجه).' },
    origine: { fr: 'La caractéristique d’un conducteur ohmique est une droite qui passe par l’origine.', ar: 'مميزة الموصل الأومي مستقيم يمر من الأصل.' },
    prop: { fr: 'U est proportionnelle à I : si I double, U double.', ar: 'U تتناسب مع I: إذا تضاعفت I تضاعفت U.' },
    mA: { fr: 'Lire les unités des axes : souvent I est en mA.', ar: 'نقرأ وحدات المحورين: غالبا تكون I بـ mA.' },
  },
  keywords: [
    { fr: 'Caractéristique', ar: 'المميزة', def: 'La courbe U en fonction de I.', ex: '' },
    { fr: 'Droite par l’origine', ar: 'مستقيم يمر من الأصل', def: 'Signe d’un conducteur ohmique.', ex: '' },
    { fr: 'Proportionnalité', ar: 'التناسبية', def: 'U ÷ I garde la même valeur.', ex: '' },
    { fr: 'Coefficient', ar: 'المعامل', def: 'Ce quotient constant est R.', ex: '' },
    { fr: 'Point de mesure', ar: 'نقطة القياس', def: 'Un couple (I ; U).', ex: '(0,02 A ; 4 V)' },
    { fr: 'Lampe', ar: 'المصباح', def: 'Sa caractéristique n’est pas une droite : ce n’est pas un conducteur ohmique.', ex: '' },
  ],
  prepare: [
    { q: '4 ÷ 0,02 = ?', ar: '4 ÷ 0,02 = ؟', options: [['200', ''], ['0,08', 'pente']] },
    { q: 'Si I double, U…', ar: 'إذا تضاعفت I فإن U…', options: [['double', ''], ['ne change pas', 'prop']] },
    { q: '25 mA = ? A', ar: '25 mA = ؟ A', options: [['0,025 A', ''], ['25 A', 'mA']] },
  ],
  target: { task: 'Trouver R sur une caractéristique et prévoir une tension.', ar: 'إيجاد R على المميزة وتوقع توتر.',
    criteria: ['Droite par l’origine : conducteur ohmique.', 'R = U ÷ I d’un point.', 'U = R × I pour prévoir.'],
    method: ['Vérifier la droite par l’origine.', 'Lire un point (I en A).', 'R = U ÷ I.', 'Prévoir avec U = R × I.'] },
  retiens: [
    { title: 'Un tableau proportionnel', ar: 'جدول تناسبي', lines: ['I : 0,01 A ; 0,02 A ; 0,04 A.', 'U : 2,2 V ; 4,4 V ; 8,8 V.', 'U ÷ I = 220 partout : R = 220 Ω.'],
      check: { q: 'I = 0,05 A, U = 5 V, I = 0,1 A, U = 10 V. R = ?', ar: 'I = 0,05 A و U = 5 V، I = 0,1 A و U = 10 V. R = ؟', options: [['100 Ω', ''], ['0,01 Ω', 'pente']] } },
    { title: 'Prévoir', ar: 'التوقع', lines: ['Avec R = 220 Ω et I = 0,05 A :', 'U = 220 × 0,05 = 11 V.', 'Sur le graphique, ce point est sur la même droite.'],
      check: { q: 'R = 150 Ω. U pour 40 mA ?', ar: 'R = 150 Ω. U من أجل 40 mA؟', options: [['6 V', ''], ['6 000 V', 'mA']] },
      blanks: [
        { text: 'La caractéristique d’un conducteur ohmique passe par l’{0}.', answers: [0], code: 'origine' },
        { text: 'R = U {0} I d’un point.', answers: [3], code: 'pente' },
        { text: 'Si I triple, U est multipliée par {0}.', answers: [4], code: 'prop' },
      ],
      bank: ['origine', 'axe', '×', '÷', '3', '9'] },
  ],
  example: { intro: 'Mesures sur un conducteur : (I = 10 mA ; U = 4,7 V) et (I = 30 mA ; U = 14,1 V). Calculer :', expr: 'sa résistance, puis U pour 25 mA',
    methods: [ { name: 'Quotient, puis produit', ar: 'الخارج ثم الجداء', steps: [
      { predict: { q: 'I du premier point en A ?', options: [['0,01 A', ''], ['10 A', 'mA']] }, op: '÷ 1 000', lines: ['I = 0,01 A'], why: '' },
      { predict: { q: 'R ?', options: [['470 Ω', ''], ['0,002 Ω', 'pente']] }, op: '4,7 ÷ 0,01', lines: ['R = 470 Ω ; et 14,1 ÷ 0,03 = 470 aussi'], why: 'Même quotient : conducteur ohmique.' },
      { op: '470 × 0,025', lines: ['U = 470 × 0,025 = 11,75 V'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Une droite qui ne passe pas par l’origine est la caractéristique d’un conducteur ohmique.', ar: 'مستقيم لا يمر من الأصل هو مميزة موصل أومي.', truth: false, code: 'origine', why: 'Pour un conducteur ohmique, I = 0 donne U = 0.' },
    { claim: 'Si U = 3 V pour 15 mA, alors U = 6 V pour 30 mA.', ar: 'إذا كان U = 3 V من أجل 15 mA فإن U = 6 V من أجل 30 mA.', truth: true, code: 'prop', why: 'Proportionnalité : I double, U double.' },
    { claim: 'Avec (20 mA ; 4 V), R = 4 ÷ 20 = 0,2 Ω.', ar: 'مع (20 mA ; 4 V) تكون R = 4 ÷ 20 = 0,2 Ω.', truth: false, code: 'mA', why: '20 mA = 0,02 A : R = 200 Ω.' },
  ],
  ensemble: { intro: 'Tableau de mesures : I = 0,02 A → U = 2 V ; I = 0,05 A → U = 5 V ; I = 0,08 A → U = 8 V.', expr: 'trois points',
    steps: [
      { type: 'num', q: 'A. U ÷ I pour le premier point = …', ans: 100, traps: [[0.01, 'pente'], [0.04, 'pente']], hint: '2 ÷ 0,02.' },
      { type: 'mcq', q: 'B. Est-ce un conducteur ohmique ?', options: [['oui : U ÷ I est constant', ''], ['non : U change', 'prop']] },
      { type: 'num', q: 'C. R = … Ω', ans: 100, traps: [[0.01, 'pente']], hint: 'Le quotient commun.' },
      { type: 'num', q: 'D. U pour 120 mA = … V', ans: 12, traps: [[12000, 'mA'], [1.2, 'mA']], hint: '100 × 0,12.' } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle caractéristique', levels: [
    { label: 'Niveau 1 · R depuis un point', make(R) { const r = R.pick([50, 100, 150, 220, 330, 470]), i = R.pick([0.01, 0.02, 0.03, 0.05]);
      return numQ({ text: `Sur la caractéristique, le point (I = ${N(i)} A ; U = ${N(r2(r * i))} V). Calcule R.`, label: 'R', unit: 'Ω', ans: r, traps: [[r2(i / (r * i)), 'pente'], [r2(r * i * i), 'pente']], hint: `${N(r2(r * i))} ÷ ${N(i)}.` }); } },
    { label: 'Niveau 2 · Point en mA', make(R) { const r = R.pick([100, 200, 250, 500]), m = R.pick([10, 20, 40]);
      return numQ({ text: `Sur la caractéristique, le point (I = ${m} mA ; U = ${N(r * m / 1000)} V). Calcule R.`, label: 'R', unit: 'Ω', ans: r, traps: [[r2(r / 1000), 'mA'], [r2(m / (r * m / 1000)), 'pente']], hint: `${m} mA = ${N(m / 1000)} A.` }); } },
    { label: 'Niveau 3 · Prévoir', make(R) { const r = R.pick([100, 200, 220, 470]), a = R.pick([10, 20]), b = R.pick([30, 50, 60]);
      return numQ({ text: `Un conducteur ohmique donne U = ${N(r * a / 1000)} V pour ${a} mA. Quelle tension pour ${b} mA ?`, label: 'U', unit: 'V', ans: r2(r * b / 1000), traps: [[r * b, 'mA'], [r2(r * a / 1000), 'prop']], hint: `R = ${r} Ω, puis × ${N(b / 1000)}.` }); } } ] },
  life: { q: 'Pour régler la luminosité d’une guirlande, on teste un conducteur : 6 V pour 12 mA. Quelle tension pour 30 mA, en V ?', ar: 'لضبط إضاءة سلسلة مصابيح نجرب موصلا: 6 V من أجل 12 mA. ما التوتر من أجل 30 mA؟',
    label: 'U', unit: 'V', ans: 15, traps: [[6, 'prop'], [15000, 'mA']], hint: 'R = 6 ÷ 0,012 = 500 Ω.' },
  check: [
    { type: 'mcq', q: 'La caractéristique d’un conducteur ohmique est…', ar: 'مميزة موصل أومي…', options: [['une droite par l’origine', ''], ['une courbe quelconque', 'origine']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si I est multipliée par 3, U est…', ar: 'إذا ضُربت I في 3 فإن U…', options: [['multipliée par 3', ''], ['inchangée', 'prop']] } ],
  pass: 4,
  challenge: { text: 'Deux conducteurs : A donne 6 V pour 20 mA, B donne 6 V pour 50 mA. Quelle est la différence de leurs résistances, en Ω ?', label: 'R(A) − R(B)', unit: 'Ω', ans: 180, hint: 'R(A) = 300 Ω, R(B) = 120 Ω.' },
  summary: [
    { text: 'Je calcule R depuis un point.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je lis un point en mA.', from: ['p1', 'c2'] },
    { text: 'Je prévois une tension.', from: ['p2', 'c3'] },
    { text: 'Je reconnais un conducteur ohmique.', from: ['c4', 'blanks'] } ],
};
