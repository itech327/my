/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const sum = a => a.reduce((x, y) => x + y, 0);

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Statistiques',
    tache: 3, total: 3,
    title: 'La moyenne',
    titleAr: 'المعدل',
    objective: 'Calculer la moyenne d’une série, simple ou avec effectifs (moyenne pondérée).',
    objectiveAr: 'حساب معدل سلسلة، بسيطة أو بالحصيصات (المعدل المرجح).',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    pondere: { fr: 'Avec un tableau, on multiplie chaque valeur par son effectif avant d’additionner.', ar: 'مع جدول، نضرب كل قيمة في حصيصها قبل الجمع.' },
    diviseur: { fr: 'On divise par l’effectif TOTAL, pas par le nombre de valeurs différentes.', ar: 'نقسم على الحصيص الإجمالي وليس على عدد القيم المختلفة.' },
    milieu: { fr: 'La moyenne n’est pas la valeur du milieu du tableau.', ar: 'المعدل ليس القيمة الوسطى في الجدول.' },
    oubli: { fr: 'N’oublie pas de diviser : la somme n’est pas la moyenne.', ar: 'لا تنس القسمة: المجموع ليس هو المعدل.' },
  },
  keywords: [
    { fr: 'Moyenne', ar: 'المعدل', def: 'Somme des valeurs ÷ nombre de valeurs.', ex: '(8 + 12) ÷ 2 = 10' },
    { fr: 'Moyenne pondérée', ar: 'المعدل المرجح', def: '(Σ valeur × effectif) ÷ effectif total.', ex: '' },
    { fr: 'Produit valeur × effectif', ar: 'جداء القيمة × الحصيص', def: 'La somme des notes égales.', ex: '5 élèves × 12 = 60' },
    { fr: 'Effectif total', ar: 'الحصيص الإجمالي', def: 'Le diviseur.', ex: '25' },
    { fr: 'Coefficient', ar: 'المعامل', def: 'Poids d’une note (comme un effectif).', ex: 'maths coef 3' },
    { fr: 'Arrondi', ar: 'تقريب', def: 'Souvent au centième.', ex: '11,47' },
  ],
  prepare: [
    { q: '(9 + 13 + 11) ÷ 3 = ?', ar: '(9 + 13 + 11) ÷ 3 = ؟', options: [['11', ''], ['33', 'oubli']] },
    { q: '4 élèves ont 15. Somme de leurs notes ?', ar: '4 تلاميذ لهم 15. مجموع نقطهم؟', options: [['60', ''], ['19', 'pondere']] },
    { q: '120 ÷ 8 = ?', ar: '120 ÷ 8 = ؟', options: [['15', ''], ['40', 'diviseur']] },
  ],
  target: {
    task: 'Calculer la moyenne d’une série statistique.',
    ar: 'حساب معدل سلسلة إحصائية.',
    criteria: ['Je multiplie chaque valeur par son effectif.', 'J’additionne ces produits.', 'Je divise par l’effectif total.'],
    method: ['Produits : valeur × effectif.', 'Somme des produits.', 'Effectif total.', 'Moyenne = somme ÷ total.'],
  },
  retiens: [
    { title: 'Moyenne simple', ar: 'المعدل البسيط', lines: ['Notes : 12, 8, 15, 13.', 'Somme : 48 ; nombre : 4.', 'Moyenne : 48 ÷ 4 = 12.'],
      check: { q: 'Moyenne de 6, 9, 12 ?', ar: 'معدل 6 و 9 و 12؟', options: [['9', ''], ['27', 'oubli']] } },
    { title: 'Moyenne pondérée', ar: 'المعدل المرجح', lines: ['Notes : 10 | 14 ; effectifs : 3 | 2.', 'Somme : 10 × 3 + 14 × 2 = 58 ; total : 5.', 'Moyenne : 58 ÷ 5 = 11,6.'],
      check: { q: 'Notes 8 | 12, effectifs 1 | 3. Moyenne ?', ar: 'النقط 8 | 12، الحصيصات 1 | 3. المعدل؟', options: [['11', ''], ['10', 'pondere'], ['22', 'diviseur']] },
      blanks: [
        { text: 'Je multiplie chaque valeur par son {0}.', answers: [0], code: 'pondere' },
        { text: 'Je divise par l’{0}.', answers: [2], code: 'diviseur' },
        { text: 'La somme n’est pas la moyenne : il faut {0}.', answers: [4], code: 'oubli' },
      ],
      bank: ['effectif', 'rang', 'effectif total', 'nombre de valeurs', 'diviser', 'arrondir'] },
  ],
  example: {
    intro: 'Pointures dans une équipe :', expr: 'Pointure : 39 | 40 | 41 | 42\nEffectif : 2 | 5 | 4 | 1',
    methods: [
      { name: 'Pondérée', ar: 'المرجح', steps: [
        { predict: { q: 'Somme des produits :', options: [['78 + 200 + 164 + 42 = 484', ''], ['39 + 40 + 41 + 42 = 162', 'pondere']] }, op: 'produits', lines: ['Somme = 484'], why: 'valeur × effectif.' },
        { predict: { q: 'On divise par…', options: [['12', ''], ['4', 'diviseur']] }, op: 'total', lines: ['Total = 2 + 5 + 4 + 1 = 12'], why: '' },
        { lines: ['Moyenne = 484 ÷ 12 ≈ 40,33'], why: 'Proche de 40 : cohérent.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Notes 10 et 16 avec effectifs 1 et 3 : moyenne 13.', ar: 'النقطتان 10 و 16 بالحصيصين 1 و 3: المعدل 13.', truth: false, code: 'pondere', why: '(10 + 48) ÷ 4 = 14,5.' },
    { claim: 'Pour 4 valeurs différentes avec un total de 20 élèves, on divise par 20.', ar: 'لـ 4 قيم مختلفة ومجموع 20 تلميذًا نقسم على 20.', truth: true, code: 'diviseur', why: 'effectif total.' },
    { claim: 'La moyenne de 5, 7, 9, 19 est 8 (la valeur du milieu).', ar: 'معدل 5 و 7 و 9 و 19 هو 8 (القيمة الوسطى).', truth: false, code: 'milieu', why: '40 ÷ 4 = 10.' },
  ],
  ensemble: {
    intro: 'Temps de sommeil (h) :', expr: 'Heures : 7 | 8 | 9\nEffectif : 4 | 10 | 6',
    steps: [
      { type: 'num', q: 'A. Somme des produits = …', ans: 162, traps: [[24, 'pondere']], hint: '28 + 80 + 54.' },
      { type: 'num', q: 'B. Effectif total = …', ans: 20, traps: [[3, 'diviseur']], hint: '4 + 10 + 6.' },
      { type: 'num', q: 'C. Moyenne = …', ans: 8.1, traps: [[54, 'diviseur'], [162, 'oubli']], hint: '162 ÷ 20.' },
    ],
  },
  practice: {
    prompt: 'Calcule la moyenne (arrondie au centième si besoin).', newLabel: 'Nouvelle série',
    levels: [
      { label: 'Niveau 1 · Moyenne simple', make(R) {
        const n = R.int(3, 6), v = Array.from({ length: n }, () => R.int(4, 20)), s = sum(v);
        return numQ({ text: `Notes : ${v.join(' ; ')}. Calcule la moyenne.`, label: 'Moyenne', ans: r2(s / n), traps: [[s, 'oubli'], [r2(s / (n - 1)), 'diviseur']].filter(t => t[0] !== r2(s / n)), hint: `${s} ÷ ${n}.` });
      } },
      { label: 'Niveau 2 · Pondérée, 3 valeurs', make(R) {
        const v = [R.int(6, 9), R.int(10, 13), R.int(14, 18)], e = v.map(() => R.int(1, 8)), T = sum(e), S = sum(v.map((x, i) => x * e[i]));
        const m = r2(S / T), wrong = r2(sum(v) / 3);
        return numQ({ text: `Notes : ${v.join(' | ')} ; effectifs : ${e.join(' | ')}. Calcule la moyenne.`, label: 'Moyenne', ans: m, traps: [[wrong, 'pondere'], [r2(S / 3), 'diviseur'], [S, 'oubli']].filter(t => t[0] !== m), hint: `Somme ${S}, total ${T}.` });
      } },
      { label: 'Niveau 3 · Avec coefficients', make(R) {
        const n = [R.int(8, 18), R.int(8, 18), R.int(8, 18)], c = [R.int(1, 4), R.int(1, 4), R.int(1, 4)], T = sum(c), S = sum(n.map((x, i) => x * c[i]));
        if (c[0] === c[1] && c[1] === c[2]) return this.make(R);
        const m = r2(S / T);
        return numQ({ text: `Maths ${n[0]} (coef ${c[0]}), Français ${n[1]} (coef ${c[1]}), SVT ${n[2]} (coef ${c[2]}). Moyenne ?`, label: 'Moyenne', ans: m, traps: [[r2(sum(n) / 3), 'pondere'], [r2(S / 3), 'diviseur']].filter(t => t[0] !== m), hint: `(${n.map((x, i) => x + ' × ' + c[i]).join(' + ')}) ÷ ${T}.` });
      } },
    ],
  },
  life: {
    q: 'Une épicerie vend des œufs : 3 jours à 120 œufs, 2 jours à 150, 2 jours à 95. Moyenne d’œufs vendus par jour ?',
    ar: 'بقال يبيع البيض: 3 أيام بـ 120 بيضة، ويومان بـ 150، ويومان بـ 95. معدل البيض المبيع يوميًا؟',
    label: 'Moyenne', ans: 121.43, traps: [[121.67, 'pondere'], [283.33, 'diviseur'], [850, 'oubli']],
    hint: '(360 + 300 + 190) ÷ 7.',
  },
  check: [
    { type: 'mcq', q: 'Pour une moyenne pondérée, on divise par…', ar: 'للمعدل المرجح نقسم على…', options: [['l’effectif total', ''], ['le nombre de valeurs différentes', 'diviseur']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Moyenne de 10 (3 fois) et 20 (1 fois) :', ar: 'معدل 10 (3 مرات) و 20 (مرة واحدة):', options: [['12,5', ''], ['15', 'pondere'], ['50', 'oubli']] },
  ],
  pass: 4,
  challenge: { text: 'La moyenne de 4 notes est 12. Avec une 5e note, la moyenne devient 13. Quelle est la 5e note ?', label: 'Note', ans: 17,
    hint: '5 × 13 − 4 × 12.' },
  summary: [
    { text: 'Je calcule une moyenne simple.', from: ['p0', 'ret0'] },
    { text: 'Je calcule une moyenne pondérée.', from: ['p1', 'c2'] },
    { text: 'J’utilise des coefficients.', from: ['p2', 'c3'] },
    { text: 'Je divise par l’effectif total.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
