const TASK = {
  meta: { kicker: 'Physique-chimie · 3e année collège · Métaux et solutions acides', tache: 2, total: 3, app: 'pc',
    title: 'Reconnaître les ions formés', titleAr: 'التعرف على الأيونات المتكونة',
    objective: 'Reconnaître les ions métalliques par la soude et compter les charges des ions.', objectiveAr: 'التعرف على الأيونات الفلزية بالصودا وعدّ شحن الأيونات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Tests à faire seulement en classe, avec gants et lunettes.' },
  misconceptions: {
    couleur: { fr: 'Avec la soude : Fe²⁺ → précipité vert ; Fe³⁺ → rouille ; Cu²⁺ → bleu ; Zn²⁺ et Al³⁺ → blanc.', ar: 'مع الصودا: Fe²⁺ راسب أخضر؛ Fe³⁺ بلون الصدأ؛ Cu²⁺ أزرق؛ Zn²⁺ و Al³⁺ أبيض.' },
    charge: { fr: 'L’exposant donne la charge d’UN ion : Al³⁺ porte 3 charges +.', ar: 'الأس يعطي شحنة أيون واحد: Al³⁺ يحمل 3 شحن موجبة.' },
    coef: { fr: 'Pour plusieurs ions, on multiplie : 2 Al³⁺ portent 6 charges +.', ar: 'لعدة أيونات نضرب: 2 Al³⁺ تحمل 6 شحن موجبة.' },
    chlore: { fr: 'Les ions chlorure Cl⁻ se reconnaissent au nitrate d’argent : précipité blanc qui noircit à la lumière.', ar: 'أيونات الكلورور Cl⁻ تُعرف بنترات الفضة: راسب أبيض يسود في الضوء.' },
  },
  keywords: [
    { fr: 'Ion', ar: 'الأيون', def: 'Atome ou groupe d’atomes qui porte une charge.', ex: 'Fe²⁺, Cl⁻' },
    { fr: 'Cation', ar: 'الكاتيون', def: 'Ion positif : a perdu des électrons.', ex: 'Zn²⁺' },
    { fr: 'Anion', ar: 'الأنيون', def: 'Ion négatif : a gagné des électrons.', ex: 'Cl⁻, OH⁻' },
    { fr: 'Soude', ar: 'الصودا', def: 'Solution qui donne des précipités colorés avec les ions métalliques.', ex: '' },
    { fr: 'Précipité', ar: 'الراسب', def: 'Solide qui apparaît dans la solution.', ex: '' },
    { fr: 'Nitrate d’argent', ar: 'نترات الفضة', def: 'Test des ions chlorure.', ex: '' },
  ],
  prepare: [
    { q: 'Charge de l’ion Zn²⁺ ?', ar: 'شحنة الأيون Zn²⁺؟', options: [['+2', ''], ['−2', 'charge']] },
    { q: 'Soude + Fe²⁺ donne un précipité…', ar: 'الصودا + Fe²⁺ تعطي راسبا…', options: [['vert', ''], ['bleu', 'couleur']] },
    { q: '2 × 3 = ?', ar: '2 × 3 = ؟', options: [['6', ''], ['5', 'coef']] },
  ],
  target: { task: 'Identifier l’ion métallique formé et compter les charges.', ar: 'تحديد الأيون الفلزي المتكون وعدّ الشحن.',
    criteria: ['Couleur du précipité → ion.', 'Exposant = charges d’un ion.', 'Coefficient × charge pour plusieurs ions.'],
    method: ['Ajouter quelques gouttes de soude.', 'Lire la couleur.', 'Nommer l’ion.', 'Compter les charges.'] },
  retiens: [
    { title: 'Les tests', ar: 'الاختبارات', lines: ['Soude : Fe²⁺ vert, Fe³⁺ rouille, Cu²⁺ bleu.', 'Zn²⁺ et Al³⁺ : précipité blanc.', 'Nitrate d’argent : Cl⁻, précipité blanc qui noircit.'],
      check: { q: 'Précipité bleu avec la soude : ion…', ar: 'راسب أزرق مع الصودا: الأيون…', options: [['Cu²⁺', ''], ['Fe²⁺', 'couleur']] } },
    { title: 'Compter les charges', ar: 'عدّ الشحن', lines: ['Fe²⁺ : 2 charges + ; Al³⁺ : 3 charges +.', '2 H⁺ : 2 charges + ; 3 Cl⁻ : 3 charges −.', '2 Al³⁺ : 2 × 3 = 6 charges +.'],
      check: { q: 'Charges + dans 3 Zn²⁺ ?', ar: 'الشحن الموجبة في 3 Zn²⁺؟', options: [['6', ''], ['2', 'coef']] },
      blanks: [
        { text: 'Soude + ions fer II : précipité {0}.', answers: [0], code: 'couleur' },
        { text: 'Al³⁺ porte {0} charges positives.', answers: [3], code: 'charge' },
        { text: 'Les ions Cl⁻ se testent au nitrate d’{0}.', answers: [4], code: 'chlore' },
      ],
      bank: ['vert', 'bleu', '2', '3', 'argent', 'aluminium'] },
  ],
  example: { intro: 'On fait réagir du fer avec l’acide chlorhydrique, puis on ajoute de la soude à la solution obtenue. Un précipité vert apparaît. Déterminer :', expr: 'l’ion formé et ses charges dans 2 ions',
    methods: [ { name: 'Couleur, puis charges', ar: 'اللون ثم الشحن', steps: [
      { predict: { q: 'Ion ?', options: [['Fe²⁺', ''], ['Cu²⁺', 'couleur']] }, op: 'vert', lines: ['Précipité vert : ions fer II, Fe²⁺'], why: '' },
      { predict: { q: 'Charges + dans 2 Fe²⁺ ?', options: [['4', ''], ['2', 'coef']] }, op: '2 × 2', lines: ['4 charges +'], why: '' },
      { lines: ['La solution contient aussi les ions Cl⁻ de l’acide : elle reste neutre électriquement.'], why: '', final: true } ] } ] },
  attention: [
    { claim: 'Un précipité blanc avec la soude prouve que l’ion est Fe²⁺.', ar: 'راسب أبيض مع الصودا يثبت أن الأيون هو Fe²⁺.', truth: false, code: 'couleur', why: 'Fe²⁺ donne un précipité vert ; blanc : Zn²⁺ ou Al³⁺.' },
    { claim: '2 Al³⁺ portent 6 charges positives.', ar: '2 Al³⁺ تحمل 6 شحن موجبة.', truth: true, code: 'coef', why: '2 × 3 = 6.' },
    { claim: 'L’ion Cl⁻ est un ion positif.', ar: 'الأيون Cl⁻ أيون موجب.', truth: false, code: 'charge', why: 'Le signe − : c’est un anion, négatif.' },
  ],
  ensemble: { intro: 'L’aluminium réagit avec l’acide chlorhydrique. La soude donne un précipité blanc. L’équation fait apparaître 2 Al³⁺ et 6 Cl⁻.', expr: '2 Al³⁺ ; 6 Cl⁻',
    steps: [
      { type: 'num', q: 'A. Charges + dans 2 Al³⁺ = …', ans: 6, traps: [[3, 'coef'], [5, 'coef']], hint: '2 × 3.' },
      { type: 'num', q: 'B. Charges − dans 6 Cl⁻ = …', ans: 6, traps: [[1, 'coef']], hint: '6 × 1.' },
      { type: 'num', q: 'C. Charge totale = …', ans: 0, traps: [[12, 'charge'], [6, 'charge']], hint: '+6 − 6.' },
      { type: 'mcq', q: 'D. Le précipité blanc confirme…', options: [['Al³⁺ (ou Zn²⁺)', ''], ['Fe²⁺', 'couleur']] } ] },
  practice: { prompt: 'Compte les charges.', newLabel: 'Nouveaux ions', levels: [
    { label: 'Niveau 1 · Un ion', make(R) { const [f, k] = R.pick([['Fe²⁺', 2], ['Fe³⁺', 3], ['Al³⁺', 3], ['Zn²⁺', 2], ['Cu²⁺', 2], ['H⁺', 1]]);
      return numQ({ text: `Combien de charges positives porte un ion ${f} ?`, label: 'charges', unit: '', ans: k, traps: [[k === 1 ? 2 : 1, 'charge']], hint: 'Lis l’exposant (1 s’il n’y a que +).' }); } },
    { label: 'Niveau 2 · Plusieurs ions', make(R) { const c = R.int(2, 6), [f, k] = R.pick([['Fe²⁺', 2], ['Al³⁺', 3], ['Zn²⁺', 2], ['H⁺', 1], ['Fe³⁺', 3]]);
      return numQ({ text: `Combien de charges positives portent ${c} ${f} ?`, label: 'charges', unit: '', ans: c * k, traps: [[k, 'coef'], [c + k, 'coef']], hint: `${c} × ${k}.` }); } },
    { label: 'Niveau 3 · Équilibrer les charges', make(R) { const [f, k] = R.pick([['Fe²⁺', 2], ['Zn²⁺', 2], ['Al³⁺', 3], ['Cu²⁺', 2], ['Fe³⁺', 3]]), c = R.int(1, 3);
      return numQ({ text: `Une solution contient ${c} ${f}. Combien d’ions Cl⁻ faut-il pour qu’elle soit neutre ?`, label: 'Cl⁻', unit: 'ions', ans: c * k, traps: [[c, 'coef'], [k, 'coef']], hint: `${c} × ${k} charges + à compenser.` }); } } ] },
  life: { q: 'Une vieille conduite en cuivre a laissé de l’eau bleutée. Avec la soude, précipité bleu. Combien de charges positives portent 5 ions de cet ion ?', ar: 'أنبوب نحاسي قديم ترك ماء مزرقا. مع الصودا راسب أزرق. كم شحنة موجبة تحملها 5 أيونات من هذا الأيون؟',
    label: 'charges', unit: '', ans: 10, traps: [[5, 'coef'], [7, 'coef']], hint: 'Bleu : Cu²⁺, puis 5 × 2.' },
  check: [
    { type: 'mcq', q: 'Précipité vert avec la soude : ion…', ar: 'راسب أخضر مع الصودا: الأيون…', options: [['Fe²⁺', ''], ['Cu²⁺', 'couleur']] },
    { type: 'gen', level: 0 }, { type: 'gen', level: 1 }, { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pour tester les ions Cl⁻, on utilise…', ar: 'لاختبار الأيونات Cl⁻ نستعمل…', options: [['le nitrate d’argent', ''], ['la soude', 'chlore']] } ],
  pass: 4,
  challenge: { text: 'Une solution contient 4 Fe³⁺ et des ions Cl⁻. Combien d’ions Cl⁻ pour la neutralité électrique ?', label: 'Cl⁻', unit: 'ions', ans: 12, hint: '4 × 3.' },
  summary: [
    { text: 'Je lis la charge d’un ion.', from: ['p0', 'c1'] },
    { text: 'Je compte les charges de plusieurs ions.', from: ['p1', 'c2'] },
    { text: 'J’équilibre les charges d’une solution.', from: ['p2', 'c3'] },
    { text: 'Je reconnais les ions par les tests.', from: ['c0', 'c4', 'blanks'] } ],
};
