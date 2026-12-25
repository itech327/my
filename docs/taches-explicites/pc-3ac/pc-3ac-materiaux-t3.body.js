const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Les matériaux', tache: 3, total: 3, app: 'pc',
    title: 'Trier et recycler', titleAr: 'الفرز والتدوير',
    objective: 'Classer les matériaux en familles et calculer ce que rapporte leur recyclage.', objectiveAr: 'تصنيف المواد إلى أسر وحساب ما يوفره تدويرها.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs arrondies : une canette d’aluminium ≈ 13,5 g ; recycler l’aluminium économise environ 95 % de l’énergie nécessaire pour le produire.' },
  misconceptions: {
    famille: { fr: 'Les familles : métaux, plastiques, verre, matériaux naturels (bois, papier…).', ar: 'الأسر: الفلزات، البلاستيك، الزجاج، المواد الطبيعية (الخشب، الورق…).' },
    pourcent: { fr: 'x % de A = A × x ÷ 100.', ar: 'x % من A = A × x ÷ 100.' },
    unite: { fr: '1 kg = 1 000 g : convertir avant de comparer.', ar: '1 kg = 1 000 g: نحوّل قبل المقارنة.' },
    reste: { fr: 'Économiser 95 % veut dire qu’il ne reste que 5 % à dépenser.', ar: 'اقتصاد 95 % يعني أنه لا يبقى سوى 5 % للإنفاق.' },
  },
  keywords: [
    { fr: 'Métaux', ar: 'الفلزات', def: 'Fer, aluminium, cuivre, zinc : conducteurs, brillants.', ex: '' },
    { fr: 'Plastiques', ar: 'البلاستيك', def: 'Fabriqués à partir du pétrole ; isolants, légers.', ex: '' },
    { fr: 'Verre', ar: 'الزجاج', def: 'Transparent, isolant, recyclable à l’infini.', ex: '' },
    { fr: 'Matériaux naturels', ar: 'المواد الطبيعية', def: 'Bois, papier, coton, laine.', ex: '' },
    { fr: 'Tri sélectif', ar: 'الفرز الانتقائي', def: 'Séparer les déchets par famille.', ex: '' },
    { fr: 'Recyclage', ar: 'التدوير', def: 'Refaire un matériau à partir des déchets.', ex: '' },
  ],
  prepare: [
    { q: '13,5 × 100 = ?', ar: '13,5 × 100 = ؟', options: [['1 350', ''], ['113,5', 'pourcent']] },
    { q: '95 % de 200 = ?', ar: '95 % من 200 = ؟', options: [['190', ''], ['19 000', 'pourcent']] },
    { q: 'Une bouteille d’eau en PET est…', ar: 'قارورة ماء من PET هي…', options: [['un plastique', ''], ['du verre', 'famille']] },
  ],
  target: { task: 'Calculer la masse et l’énergie économisées par le recyclage.', ar: 'حساب الكتلة والطاقة الموفرتين بالتدوير.',
    criteria: ['Je reconnais la famille d’un matériau.', 'Je calcule une masse totale.', 'x % de A = A × x ÷ 100.'],
    method: ['Classer l’objet.', 'Compter et multiplier les masses.', 'Convertir en kg.', 'Calculer le pourcentage.'] },
  retiens: [
    { title: 'Les familles', ar: 'الأسر', lines: ['Canette : métal (aluminium ou fer).', 'Bouteille d’eau : plastique. Bocal : verre.', 'Carton, cahier : matériaux naturels (papier).'],
      check: { q: 'Un fil électrique a un cœur en…', ar: 'سلك كهربائي قلبه من…', options: [['métal (cuivre)', ''], ['verre', 'famille']] } },
    { title: 'Calculer le gain', ar: 'حساب الربح', lines: ['200 canettes × 13,5 g = 2 700 g = 2,7 kg d’aluminium.', 'Recycler économise environ 95 % de l’énergie.', 'Pour 100 unités d’énergie, il n’en faut plus que 5.'],
      check: { q: '1 000 canettes = ? kg', ar: '1 000 علبة = ؟ kg', options: [['13,5 kg', ''], ['13 500 kg', 'unite']] },
      blanks: [
        { text: 'x % de A = A × x ÷ {0}.', answers: [0], code: 'pourcent' },
        { text: '1 kg = {0} g.', answers: [2], code: 'unite' },
        { text: 'Économiser 95 %, c’est n’en dépenser que {0} %.', answers: [4], code: 'reste' },
      ],
      bank: ['100', '10', '1 000', '50', '5', '95'] },
  ],
  example: { intro: 'Au collège, on collecte 400 canettes d’aluminium de 13,5 g. Produire 1 kg d’aluminium neuf demande 60 unités d’énergie. Calculer :', expr: 'l’énergie économisée en recyclant',
    methods: [ { name: 'Masse, énergie, 95 %', ar: 'الكتلة، الطاقة، 95 %', steps: [
      { predict: { q: 'Masse d’aluminium ?', options: [['5,4 kg', ''], ['5 400 kg', 'unite']] }, op: '400 × 13,5', lines: ['400 × 13,5 = 5 400 g = 5,4 kg'], why: '' },
      { predict: { q: 'Énergie pour du neuf ?', options: [['324 unités', ''], ['65,4 unités', 'pourcent']] }, op: '× 60', lines: ['5,4 × 60 = 324 unités'], why: '' },
      { predict: { q: 'Économie ?', options: [['307,8 unités', ''], ['16,2 unités', 'reste']] }, op: '× 95 ÷ 100', lines: ['324 × 95 ÷ 100 = 307,8 unités économisées'], why: 'Il ne reste que 16,2 unités à dépenser.', final: true } ] } ] },
  attention: [
    { claim: 'Le carton et le papier sont des plastiques.', ar: 'الكرتون والورق من البلاستيك.', truth: false, code: 'famille', why: 'Ce sont des matériaux naturels (fibres de bois).' },
    { claim: '50 canettes de 13,5 g font 675 g.', ar: '50 علبة من 13,5 g تعطي 675 g.', truth: true, code: 'unite', why: '50 × 13,5 = 675.' },
    { claim: 'Économiser 95 % de 200 unités, c’est en dépenser 190.', ar: 'اقتصاد 95 % من 200 وحدة يعني إنفاق 190.', truth: false, code: 'reste', why: 'On en économise 190 et on n’en dépense que 10.' },
  ],
  ensemble: { intro: 'Une famille jette chaque semaine 12 bouteilles en plastique de 30 g.', expr: '12 bouteilles de 30 g par semaine',
    steps: [
      { type: 'num', q: 'A. Masse par semaine = … g', ans: 360, traps: [[42, 'pourcent']], hint: '12 × 30.' },
      { type: 'num', q: 'B. Masse par an (52 semaines) = … kg', ans: 18.72, traps: [[18720, 'unite'], [187.2, 'unite']], hint: '360 × 52 = 18 720 g.' },
      { type: 'num', q: 'C. Si 75 % sont recyclés : … kg', ans: 14.04, traps: [[1404, 'pourcent'], [4.68, 'reste']], hint: '18,72 × 75 ÷ 100.' },
      { type: 'mcq', q: 'D. Ces bouteilles appartiennent à la famille…', options: [['des plastiques', ''], ['des matériaux naturels', 'famille']] } ] },
  practice: { prompt: 'Calcule.', newLabel: 'Nouvelle collecte', levels: [
    { label: 'Niveau 1 · Masse totale', make(R) { const n = R.pick([20, 50, 80, 100, 150, 200]), m = R.pick([13.5, 15, 30, 25]);
      return numQ({ text: `On collecte ${n} objets de ${N(m)} g. Calcule la masse totale en g.`, label: 'm', unit: 'g', ans: r2(n * m), traps: [[r2(n + m), 'pourcent'], [r2(n * m / 1000), 'unite']], hint: `${n} × ${N(m)}.` }); } },
    { label: 'Niveau 2 · En kg', make(R) { const n = R.pick([200, 400, 500, 1000, 2000]), m = R.pick([13.5, 15, 30]);
      return numQ({ text: `On collecte ${SP(n)} objets de ${N(m)} g. Calcule la masse totale en kg.`, label: 'm', unit: 'kg', ans: r2(n * m / 1000), traps: [[r2(n * m), 'unite'], [r2(n * m / 100), 'unite']], hint: `${SP(n)} × ${N(m)} g, puis ÷ 1 000.` }); } },
    { label: 'Niveau 3 · Pourcentage', make(R) { const A = R.pick([40, 60, 120, 200, 300, 500]), p = R.pick([25, 50, 75, 95]);
      return numQ({ text: `Recycler économise ${p} % de ${A} unités d’énergie. Combien d’unités économise-t-on ?`, label: 'E', unit: 'unités', ans: r2(A * p / 100), traps: [[A * p, 'pourcent'], [r2(A - A * p / 100), 'reste']], hint: `${A} × ${p} ÷ 100.` }); } } ] },
  life: { q: 'Un café de quartier jette 30 canettes d’aluminium de 13,5 g par jour. Combien de kg d’aluminium en 30 jours ?', ar: 'مقهى حي يرمي 30 علبة ألومنيوم من 13,5 g يوميا. كم كيلوغراما من الألومنيوم في 30 يوما؟',
    label: 'm', unit: 'kg', ans: 12.15, traps: [[12150, 'unite'], [405, 'unite']], hint: '30 × 13,5 × 30 g, puis ÷ 1 000.' },
  check: [
    { type: 'mcq', q: 'Un pot de confiture en verre va dans le bac…', ar: 'جرة مربى زجاجية توضع في حاوية…', options: [['du verre', ''], ['des plastiques', 'famille']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: '95 % d’économie : sur 100 unités, on dépense encore…', ar: 'اقتصاد 95 %: من 100 وحدة ننفق بعد…', options: [['5 unités', ''], ['95 unités', 'reste']] } ],
  pass: 4,
  challenge: { text: 'Combien faut-il de canettes de 13,5 g pour recycler 1 kg d’aluminium ? Arrondis à l’unité supérieure.', label: 'n', unit: 'canettes', ans: 75, hint: '1 000 ÷ 13,5 ≈ 74,07.' },
  summary: [
    { text: 'Je calcule une masse totale.', from: ['p0', 'c1'] },
    { text: 'Je convertis en kg.', from: ['p1', 'c2'] },
    { text: 'Je calcule un pourcentage d’économie.', from: ['p2', 'c3', 'c4'] },
    { text: 'Je classe les matériaux.', from: ['c0', 'blanks'] } ],
};
