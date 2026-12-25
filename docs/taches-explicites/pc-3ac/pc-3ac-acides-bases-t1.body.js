const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Solutions acides et basiques', tache: 1, total: 3, app: 'pc',
    title: 'Classer avec le pH', titleAr: 'التصنيف بواسطة pH',
    objective: 'Classer une solution (acide, neutre, basique) d’après son pH et comparer leur acidité.', objectiveAr: 'تصنيف محلول (حمضي، محايد، قاعدي) حسب pH ومقارنة حمضيته.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs de pH approchées.' },
  misconceptions: {
    sens: { fr: 'Plus le pH est PETIT, plus la solution est acide.', ar: 'كلما صغر pH كان المحلول أكثر حمضية.' },
    sept: { fr: 'pH = 7 : neutre ; pH < 7 : acide ; pH > 7 : basique.', ar: 'pH = 7: محايد؛ pH < 7: حمضي؛ pH > 7: قاعدي.' },
    basique: { fr: 'Plus le pH est GRAND (au-dessus de 7), plus la solution est basique.', ar: 'كلما كبر pH (فوق 7) كان المحلول أكثر قاعدية.' },
    eau: { fr: 'L’eau pure est neutre : pH = 7.', ar: 'الماء الخالص محايد: pH = 7.' },
  },
  keywords: [
    { fr: 'pH', ar: 'pH', def: 'Nombre de 0 à 14 qui indique l’acidité.', ex: '' },
    { fr: 'Acide', ar: 'حمضي', def: 'pH < 7.', ex: 'citron ≈ 2, vinaigre ≈ 3' },
    { fr: 'Neutre', ar: 'محايد', def: 'pH = 7.', ex: 'eau pure' },
    { fr: 'Basique', ar: 'قاعدي', def: 'pH > 7.', ex: 'eau savonneuse ≈ 10, javel ≈ 12' },
    { fr: 'Papier pH', ar: 'ورق pH', def: 'Il change de couleur ; on lit le pH sur l’échelle.', ex: '' },
    { fr: 'pH-mètre', ar: 'جهاز pH', def: 'Il mesure le pH avec précision.', ex: '' },
  ],
  prepare: [
    { q: 'pH = 3 : la solution est…', ar: 'pH = 3: المحلول…', options: [['acide', ''], ['basique', 'sept']] },
    { q: 'Le plus acide : pH 2 ou pH 5 ?', ar: 'الأكثر حمضية: pH 2 أم pH 5؟', options: [['pH 2', ''], ['pH 5', 'sens']] },
    { q: 'L’eau pure a un pH de…', ar: 'pH الماء الخالص…', options: [['7', ''], ['0', 'eau']] },
  ],
  target: { task: 'Classer des solutions du quotidien d’après leur pH.', ar: 'تصنيف محاليل من الحياة اليومية حسب pH.',
    criteria: ['Comparer le pH à 7.', 'Plus petit pH = plus acide.', 'Plus grand pH = plus basique.'],
    method: ['Mesurer le pH.', 'Comparer à 7.', 'Classer : acide, neutre, basique.', 'Ranger du plus acide au plus basique.'] },
  retiens: [
    { title: 'L’échelle de pH', ar: 'سلم pH', lines: ['0 ← plus acide … 7 neutre … plus basique → 14.', 'Jus de citron ≈ 2 ; vinaigre ≈ 3 ; lait ≈ 6,5.', 'Eau pure 7 ; eau savonneuse ≈ 10 ; eau de javel ≈ 12.'],
      check: { q: 'pH = 6,5 : le lait est…', ar: 'pH = 6,5: الحليب…', options: [['légèrement acide', ''], ['basique', 'sept']] } },
    { title: 'Comparer', ar: 'المقارنة', lines: ['pH 2 est plus acide que pH 4.', 'pH 12 est plus basique que pH 9.', 'L’écart à 7 indique la force.'],
      check: { q: 'La plus basique : pH 8 ou pH 11 ?', ar: 'الأكثر قاعدية: pH 8 أم pH 11؟', options: [['pH 11', ''], ['pH 8', 'basique']] },
      blanks: [
        { text: 'Une solution neutre a un pH égal à {0}.', answers: [0], code: 'sept' },
        { text: 'Plus le pH est {0}, plus la solution est acide.', answers: [2], code: 'sens' },
        { text: 'pH > 7 : la solution est {0}.', answers: [5], code: 'basique' },
      ],
      bank: ['7', '0', 'petit', 'grand', 'acide', 'basique'] },
  ],
  example: { intro: 'On mesure : citron 2,4 ; eau de javel 12 ; eau minérale 7 ; vinaigre 3. Ranger :', expr: 'du plus acide au plus basique',
    methods: [ { name: 'Comparer à 7, puis ranger', ar: 'المقارنة بـ 7 ثم الترتيب', steps: [
      { predict: { q: 'Le plus acide ?', options: [['le citron (2,4)', ''], ['la javel (12)', 'sens']] }, op: 'plus petit pH', lines: ['Acides : citron 2,4 puis vinaigre 3'], why: '' },
      { predict: { q: 'L’eau minérale est…', options: [['neutre', ''], ['acide', 'sept']] }, op: 'pH = 7', lines: ['Neutre : eau 7'], why: '' },
      { lines: ['Ordre : citron, vinaigre, eau, javel.'], why: 'La javel (12) est la plus basique.', final: true } ] } ] },
  attention: [
    { claim: 'Un pH de 9 est plus acide qu’un pH de 4.', ar: 'pH = 9 أكثر حمضية من pH = 4.', truth: false, code: 'sens', why: '9 > 7 : basique ; 4 est acide.' },
    { claim: 'Une solution de pH 7 est neutre.', ar: 'محلول pH = 7 محايد.', truth: true, code: 'sept', why: 'Comme l’eau pure.' },
    { claim: 'L’eau de javel (pH 12) est très acide.', ar: 'ماء جافيل (pH 12) حمضي جدا.', truth: false, code: 'basique', why: 'Elle est très basique (et corrosive).' },
  ],
  ensemble: { intro: 'Quatre solutions : A pH 2 ; B pH 7 ; C pH 9 ; D pH 13.', expr: 'A 2 · B 7 · C 9 · D 13',
    steps: [
      { type: 'num', q: 'A. Nombre de solutions acides = …', ans: 1, traps: [[2, 'sept'], [3, 'sens']], hint: 'pH < 7.' },
      { type: 'num', q: 'B. Nombre de solutions basiques = …', ans: 2, traps: [[3, 'sept'], [1, 'basique']], hint: 'pH > 7.' },
      { type: 'num', q: 'C. pH de la plus basique = …', ans: 13, traps: [[2, 'basique'], [9, 'basique']], hint: 'Le plus grand pH.' },
      { type: 'mcq', q: 'D. La solution B est…', options: [['neutre', ''], ['acide', 'eau']] } ] },
  practice: { prompt: 'Réponds avec un nombre.', newLabel: 'Nouvelles solutions', levels: [
    { label: 'Niveau 1 · Compter les acides', make(R) { const L = Array.from({ length: 5 }, () => R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13])), n = L.filter(x => x < 7).length;
      return numQ({ text: `Solutions de pH : ${L.join(' ; ')}. Combien sont acides ?`, label: 'acides', unit: 'solutions', ans: n, traps: [[L.filter(x => x <= 7).length, 'sept'], [L.filter(x => x > 7).length, 'sens']], hint: 'Compte les pH plus petits que 7.' }); } },
    { label: 'Niveau 2 · La plus acide', make(R) { const L = [R.pick([1, 2, 3]), R.pick([4, 5, 6]), R.pick([8, 9, 10]), R.pick([11, 12, 13])].sort(() => R.int(0, 1) - 0.5);
      return numQ({ text: `Solutions de pH : ${L.join(' ; ')}. Écris le pH de la plus acide.`, label: 'pH', unit: '', ans: Math.min(...L), traps: [[Math.max(...L), 'sens']], hint: 'Le plus petit pH.' }); } },
    { label: 'Niveau 3 · La plus basique', make(R) { const L = [R.pick([1, 2, 3]), R.pick([5, 6, 7]), R.pick([8, 9, 10]), R.pick([11, 12, 13])].sort(() => R.int(0, 1) - 0.5);
      return numQ({ text: `Solutions de pH : ${L.join(' ; ')}. Écris le pH de la plus basique.`, label: 'pH', unit: '', ans: Math.max(...L), traps: [[Math.min(...L), 'basique']], hint: 'Le plus grand pH.' }); } } ] },
  life: { q: 'Dans la cuisine : jus de citron (pH 2), lben (pH 4,5), eau du robinet (pH 7,5), bicarbonate dissous (pH 8,5), javel (pH 12). Combien de ces solutions sont acides ?', ar: 'في المطبخ: عصير الليمون (pH 2)، اللبن (pH 4,5)، ماء الصنبور (pH 7,5)، البيكربونات المذابة (pH 8,5)، جافيل (pH 12). كم منها حمضي؟',
    label: 'acides', unit: 'solutions', ans: 2, traps: [[3, 'sept'], [3, 'basique']], hint: 'pH < 7 : citron et lben.' },
  check: [
    { type: 'mcq', q: 'Une solution de pH 4 est…', ar: 'محلول pH = 4…', options: [['acide', ''], ['basique', 'sept']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'La plus acide : pH 1 ou pH 6 ?', ar: 'الأكثر حمضية: pH 1 أم pH 6؟', options: [['pH 1', ''], ['pH 6', 'sens']] } ],
  pass: 4,
  challenge: { text: 'Solutions : 1,5 ; 3 ; 6,8 ; 7 ; 8,2 ; 11 ; 13,5. Combien ne sont ni acides ni basiques ?', label: 'neutres', unit: 'solutions', ans: 1, hint: 'Seul pH = 7 est neutre.' },
  summary: [
    { text: 'Je reconnais une solution acide.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je trouve la plus acide.', from: ['p1', 'c2', 'c4'] },
    { text: 'Je trouve la plus basique.', from: ['p2', 'c3'] },
    { text: 'Je connais la valeur neutre.', from: ['blanks', 'c0'] } ],
};
