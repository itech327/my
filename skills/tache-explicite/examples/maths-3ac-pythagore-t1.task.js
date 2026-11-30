/* TASK:BEGIN · the only block that changes from one task to another */
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]];
const isSq = n => Number.isInteger(Math.sqrt(n));

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Pythagore et trigonométrie',
    tache: 1, total: 3,
    title: 'Calculer une longueur avec Pythagore',
    titleAr: 'حساب طول بمبرهنة فيثاغورس',
    objective: 'Dans un triangle rectangle, calculer l’hypoténuse ou un côté de l’angle droit.',
    objectiveAr: 'في مثلث قائم الزاوية، حساب الوتر أو أحد ضلعي الزاوية القائمة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    somme: { fr: 'On n’additionne pas les longueurs : on additionne leurs CARRÉS. BC² = AB² + AC².', ar: 'لا نجمع الأطوال بل مربعاتها: BC² = AB² + AC².' },
    racine: { fr: 'Tu as trouvé BC² ; il reste à prendre la racine carrée : BC = √(BC²).', ar: 'وجدت BC²؛ بقي أخذ الجذر المربع: BC = √(BC²).' },
    hypo: { fr: 'L’hypoténuse est le côté opposé à l’angle droit, le plus long. Pour un côté de l’angle droit, on SOUSTRAIT : AC² = BC² − AB².', ar: 'الوتر هو الضلع المقابل للزاوية القائمة وهو الأطول. لضلع الزاوية القائمة نطرح: AC² = BC² − AB².' },
    carre: { fr: 'On met chaque longueur au carré séparément : 3² + 4² = 9 + 16, pas (3 + 4)².', ar: 'نرفع كل طول للمربع على حدة: 3² + 4² = 9 + 16 وليس (3 + 4)².' },
    double: { fr: 'Le carré n’est pas le double : 6² = 36, pas 12.', ar: 'المربع ليس الضعف: 6² = 36 وليس 12.' },
  },
  keywords: [
    { fr: 'Triangle rectangle', ar: 'مثلث قائم الزاوية', def: 'Un triangle qui a un angle droit.', ex: 'ABC rectangle en A' },
    { fr: 'Hypoténuse', ar: 'الوتر', def: 'Le côté opposé à l’angle droit, le plus long.', ex: '[BC] si l’angle droit est en A' },
    { fr: 'Théorème de Pythagore', ar: 'مبرهنة فيثاغورس', def: 'BC² = AB² + AC² si ABC est rectangle en A.', ex: '5² = 3² + 4²' },
    { fr: 'Carré', ar: 'مربع', def: 'Un nombre multiplié par lui-même.', ex: '7² = 49' },
    { fr: 'Racine carrée', ar: 'جذر مربع', def: 'Pour revenir de BC² à BC.', ex: '√49 = 7' },
    { fr: 'Valeur exacte', ar: 'قيمة مضبوطة', def: 'Écrite avec √ si ce n’est pas un carré parfait.', ex: 'BC = √20' },
  ],
  prepare: [
    { q: '9² = ?', ar: '9² = ؟', options: [['81', ''], ['18', 'double']] },
    { q: '√144 = ?', ar: '√144 = ؟', options: [['12', ''], ['72', 'racine']] },
    { q: 'Dans ABC rectangle en A, l’hypoténuse est…', ar: 'في ABC القائم في A، الوتر هو…', options: [['[BC]', ''], ['[AB]', 'hypo']] },
  ],
  target: {
    task: 'Calculer une longueur dans un triangle rectangle avec le théorème de Pythagore.',
    ar: 'حساب طول في مثلث قائم الزاوية بمبرهنة فيثاغورس.',
    criteria: ['Je repère l’angle droit et l’hypoténuse.', 'J’écris l’égalité de Pythagore avec les carrés.', 'Je prends la racine carrée à la fin.'],
    method: ['Écrire : ABC rectangle en A, donc BC² = AB² + AC².', 'Remplacer par les longueurs connues.', 'Calculer le carré cherché (additionner ou soustraire).', 'Prendre la racine carrée.'],
  },
  retiens: [
    { title: 'Le théorème', ar: 'المبرهنة', lines: ['Si ABC est rectangle en A, alors BC² = AB² + AC².', 'AB = 6 et AC = 8 : BC² = 36 + 64 = 100, BC = 10.', 'L’hypoténuse est toujours le plus long côté.'],
      check: { q: 'AB = 5, AC = 12, rectangle en A. BC = ?', ar: 'AB = 5 و AC = 12، قائم في A. BC = ؟', options: [['13', ''], ['17', 'somme'], ['169', 'racine']] } },
    { title: 'Un côté de l’angle droit', ar: 'ضلع الزاوية القائمة', lines: ['AC² = BC² − AB².', 'BC = 17 et AB = 8 : AC² = 289 − 64 = 225, AC = 15.', 'Si le résultat n’est pas un carré parfait : AC = √n.'],
      check: { q: 'BC = 10, AB = 6, rectangle en A. AC = ?', ar: 'BC = 10 و AB = 6، قائم في A. AC = ؟', options: [['8', ''], ['4', 'hypo'], ['√136', 'hypo']] },
      blanks: [
        { text: 'Dans ABC rectangle en B, l’hypoténuse est {0}.', answers: [0], code: 'hypo' },
        { text: '3² + 4² = {0}.', answers: [2], code: 'carre' },
        { text: 'BC² = 50, donc BC = {0}.', answers: [4], code: 'racine' },
      ],
      bank: ['[AC]', '[AB]', '25', '49', '√50', '50'] },
  ],
  example: {
    intro: 'ABC est rectangle en A, AB = 4,5 cm et AC = 6 cm. Calculer :', expr: 'BC',
    methods: [
      { name: 'Pythagore', ar: 'فيثاغورس', steps: [
        { predict: { q: 'On écrit…', options: [['BC² = AB² + AC²', ''], ['BC = AB + AC', 'somme'], ['AB² = BC² + AC²', 'hypo']] }, op: 'égalité', lines: ['BC² = AB² + AC²'], why: '[BC] est l’hypoténuse.' },
        { predict: { q: '4,5² + 6² = ?', options: [['56,25', ''], ['110,25', 'carre'], ['21', 'double']] }, op: 'carrés', lines: ['BC² = 20,25 + 36 = 56,25'], why: '4,5 × 4,5 = 20,25.' },
        { op: '√', lines: ['BC = √56,25 = 7,5'], why: '7,5 × 7,5 = 56,25.' },
        { lines: ['BC = 7,5 cm'], why: 'C’est bien le plus long côté.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AB = 3 et AC = 4 donnent BC = 7.', ar: 'AB = 3 و AC = 4 يعطيان BC = 7.', truth: false, code: 'somme', why: 'BC² = 9 + 16 = 25, BC = 5.' },
    { claim: 'Si BC² = 64, alors BC = 8.', ar: 'إذا كان BC² = 64 فإن BC = 8.', truth: true, code: 'racine', why: '√64 = 8.' },
    { claim: 'Pour un côté de l’angle droit, on additionne aussi les carrés.', ar: 'لضلع الزاوية القائمة نجمع المربعات أيضًا.', truth: false, code: 'hypo', why: 'on soustrait du carré de l’hypoténuse.' },
  ],
  ensemble: {
    intro: 'ABC rectangle en A, BC = 25 et AB = 7. Calculons :', expr: 'AC',
    steps: [
      { type: 'mcq', q: 'A. On écrit…', options: [['AC² = BC² − AB²', ''], ['AC² = BC² + AB²', 'hypo']] },
      { type: 'num', q: 'B. AC² = 625 − 49 = …', ans: 576, traps: [[674, 'hypo'], [18, 'somme']], hint: '625 − 49.' },
      { type: 'num', q: 'C. AC = …', ans: 24, traps: [[576, 'racine'], [288, 'racine']], hint: '24 × 24 = 576.' },
    ],
  },
  practice: {
    prompt: 'Donne la longueur demandée.', newLabel: 'Nouveau triangle',
    levels: [
      { label: 'Niveau 1 · L’hypoténuse', make(R) {
        const [a, b, c] = R.pick(TRIPLES), k = R.pick([1, 1, 2, 3]);
        return numQ({ text: `ABC est rectangle en A, AB = ${a * k} cm et AC = ${b * k} cm. Calcule BC.`, label: 'BC', unit: 'cm', ans: c * k, traps: [[(a + b) * k, 'somme'], [(c * k) ** 2, 'racine']], hint: 'BC² = AB² + AC².' });
      } },
      { label: 'Niveau 2 · Un côté de l’angle droit', make(R) {
        const [a, b, c] = R.pick(TRIPLES), k = R.pick([1, 1, 2]);
        return numQ({ text: `ABC est rectangle en A, BC = ${c * k} cm et AB = ${a * k} cm. Calcule AC.`, label: 'AC', unit: 'cm', ans: b * k, traps: [[(c - a) * k, 'somme'], [(b * k) ** 2, 'racine'], [(c * c + a * a) * k * k, 'hypo']], hint: 'AC² = BC² − AB².' });
      } },
      { label: 'Niveau 3 · Valeur exacte BC = √n', make(R) {
        let a, b; do { a = R.int(1, 12); b = R.int(1, 12); } while (isSq(a * a + b * b));
        return numQ({ text: `ABC est rectangle en A, AB = ${a} et AC = ${b}. Écris BC = √n : donne n.`, label: 'n', ans: a * a + b * b, traps: [[a + b, 'somme'], [(a + b) ** 2, 'carre'], [2 * a + 2 * b, 'double']], hint: 'n = AB² + AC².' });
      } },
    ],
  },
  life: {
    q: 'Une échelle de 5 m est posée contre un mur. Son pied est à 3 m du mur. À quelle hauteur touche-t-elle le mur, en m ?',
    ar: 'سلم طوله 5 m مسنود إلى حائط. قدمه على بعد 3 m من الحائط. على أي ارتفاع يلمس الحائط بالمتر؟',
    label: 'Hauteur', unit: 'm', ans: 4, traps: [[2, 'somme'], [16, 'racine'], [34, 'hypo']],
    hint: 'L’échelle est l’hypoténuse : h² = 5² − 3².',
  },
  check: [
    { type: 'mcq', q: 'Dans DEF rectangle en E, l’égalité de Pythagore est…', ar: 'في DEF القائم في E، مساواة فيثاغورس هي…', options: [['DF² = DE² + EF²', ''], ['DE² = DF² + EF²', 'hypo'], ['DF = DE + EF', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'AB = 1 et AC = 1, rectangle en A. BC = ?', ar: 'AB = 1 و AC = 1، قائم في A. BC = ؟', options: [['√2', ''], ['2', 'somme'], ['1', 'carre']] },
  ],
  pass: 4,
  challenge: { text: 'Un carré a une diagonale de 10 cm. Son côté c vérifie c² + c² = 100. Calcule c² (l’aire du carré).', label: 'c²', unit: 'cm²', ans: 50,
    hint: '2c² = 100.' },
  summary: [
    { text: 'Je calcule l’hypoténuse.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un côté de l’angle droit.', from: ['p1', 'c2'] },
    { text: 'J’écris une valeur exacte avec √.', from: ['p2', 'c3'] },
    { text: 'Je repère l’hypoténuse.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
