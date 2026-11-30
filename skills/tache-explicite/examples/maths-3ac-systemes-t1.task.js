/* TASK:BEGIN · the only block that changes from one task to another */
const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Systèmes d’équations',
    tache: 1, total: 3,
    title: 'Résoudre un système de deux équations à deux inconnues',
    titleAr: 'حل نظمة معادلتين من الدرجة الأولى بمجهولين',
    objective: 'Trouver le couple (x ; y) qui vérifie les deux équations, par substitution ou par combinaison, puis le vérifier.',
    objectiveAr: 'إيجاد الزوج (x ; y) الذي يحقق المعادلتين معًا، بالتعويض أو بالتأليفة الخطية، ثم التحقق منه.',
    footer: 'Tâche explicite originale, inspirée de la démarche Je me prépare, Je regarde, Nous faisons, Je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Attention au signe : soustraire −4y revient à ajouter 4y. Et pour éliminer, des coefficients opposés s’additionnent.', ar: 'انتبه للإشارة: طرح −4y يعني إضافة 4y. ولحذف مجهول، المعاملان المتقابلان يُجمعان.' },
    membre: { fr: 'Quand on multiplie une équation, on multiplie ses DEUX membres, à gauche et à droite du signe =.', ar: 'عند ضرب معادلة في عدد، نضرب طرفيها معًا، يمين ويسار علامة =.' },
    ordre: { fr: 'Le couple s’écrit (x ; y) : d’abord x, ensuite y. Tu as inversé les deux valeurs.', ar: 'الزوج يُكتب (x ; y): أولًا x ثم y. لقد قلبتَ القيمتين.' },
    transp: { fr: 'Un terme qui change de membre change de signe : 21 − 10y = 1 donne −10y = 1 − 21.', ar: 'الحد الذي ينتقل إلى الطرف الآخر تتغير إشارته: 21 − 10y = 1 تعطي −10y = 1 − 21.' },
    verif: { fr: 'Une solution du système doit vérifier les DEUX équations. On remplace x et y dans chacune.', ar: 'حل النظمة يجب أن يحقق المعادلتين معًا. نعوّض x و y في كل واحدة.' },
    choix: { fr: 'On choisit le coefficient qui rend les deux termes en x égaux (ou opposés) : 1 × 3 = 3.', ar: 'نختار العدد الذي يجعل حدّي x متساويين أو متقابلين.' },
    juxta: { fr: '3x avec x = 2 se calcule 3 × 2 = 6 : on multiplie, on ne colle pas les chiffres.', ar: '3x مع x = 2 تُحسب 3 × 2 = 6: نضرب ولا نُلصق الأرقام.' },
    divise: { fr: 'Après 3x = 15, il reste à diviser par 3 : x = 5.', ar: 'بعد 3x = 15 يجب القسمة على 3: x = 5.' },
    paralleles: { fr: 'Même coefficient directeur et ordonnées différentes : droites parallèles, aucun point commun, aucune solution.', ar: 'نفس المعامل الموجه وأرتوبين مختلفين: مستقيمان متوازيان، لا نقطة مشتركة، لا حل.' },
    confondues: { fr: 'Mêmes m et même p : c’est la même droite, tous ses points sont communs, une infinité de solutions.', ar: 'نفس m ونفس p: نفس المستقيم، كل نقطه مشتركة، عدد لا نهائي من الحلول.' },
    secantes: { fr: 'Coefficients directeurs différents : les droites se coupent en un seul point, une seule solution.', ar: 'معاملان موجهان مختلفان: المستقيمان يتقاطعان في نقطة واحدة، حل وحيد.' },
  },
  keywords: [
    { fr: 'Système', ar: 'نظمة', def: 'Deux équations à résoudre en même temps.', ex: '{ x + y = 5 ; x − y = 1 }' },
    { fr: 'Inconnue', ar: 'مجهول', def: 'Une lettre dont on cherche la valeur.', ex: 'x et y' },
    { fr: 'Solution', ar: 'حل', def: 'Le couple (x ; y) qui vérifie les deux équations.', ex: '(3 ; 2)' },
    { fr: 'Substitution', ar: 'التعويض', def: 'On isole une inconnue, puis on la remplace dans l’autre équation.', ex: 'x = 7 − 2y' },
    { fr: 'Combinaison linéaire', ar: 'التأليفة الخطية', def: 'On multiplie les équations pour qu’une inconnue disparaisse quand on les ajoute ou les soustrait.', ex: '3 × ① − ②' },
    { fr: 'Droites sécantes', ar: 'مستقيمان متقاطعان', def: 'Deux droites qui se coupent en un seul point.', ex: 'y = 2x et y = −x + 3' },
  ],
  prepare: [
    { q: 'Résoudre 3x − 5 = 10.', ar: 'حل المعادلة 3x − 5 = 10.', options: [['x = 5', ''], ['x = 15', 'divise'], ['x = 5/3', 'transp']] },
    { q: 'On remplace x par 2 dans 3x − y = 4. On obtient :', ar: 'نعوّض x بالعدد 2 في 3x − y = 4. نحصل على:', options: [['6 − y = 4', ''], ['32 − y = 4', 'juxta'], ['5 − y = 4', 'juxta']] },
    { q: 'Le point (1 ; 3) est-il sur la droite y = 2x + 1 ?', ar: 'هل النقطة (1 ; 3) تنتمي إلى المستقيم y = 2x + 1؟', options: [['Oui, car 2 × 1 + 1 = 3', ''], ['Non, car 1 ≠ 3', 'verif']] },
  ],
  target: {
    task: 'Résoudre un système de deux équations du premier degré à deux inconnues, puis vérifier la solution.',
    ar: 'حل نظمة معادلتين من الدرجة الأولى بمجهولين، ثم التحقق من الحل.',
    criteria: ['J’obtiens une équation à une seule inconnue.', 'J’écris la solution sous la forme (x ; y).', 'Je vérifie le couple dans les deux équations.'],
    method: ['Choisir l’inconnue à éliminer.', 'Obtenir une équation à une inconnue, la résoudre.', 'Remplacer pour trouver l’autre inconnue.', 'Vérifier dans ① et ②.'],
  },
  retiens: [
    { title: 'Par substitution', ar: 'طريقة التعويض', lines: ['On isole une inconnue dans une équation : x = 7 − 2y.', 'On la remplace dans l’autre équation : une seule inconnue reste.', 'On calcule, puis on remplace pour trouver l’autre.'],
      check: { q: 'Dans { x + 2y = 7 ; 3x − 4y = 1 }, quelle inconnue est la plus simple à isoler ?', options: [['x dans ①', ''], ['y dans ②', 'choix']] } },
    { title: 'Par combinaison linéaire', ar: 'طريقة التأليفة الخطية', lines: ['On multiplie les deux membres d’une équation (ou des deux) pour obtenir le même coefficient devant x, ou des coefficients opposés.', 'Mêmes coefficients : on soustrait. Coefficients opposés : on additionne.', 'L’inconnue disparaît, on résout, puis on remplace.'],
      check: { q: 'Dans { 2x + 3y = 8 ; x − 3y = 1 }, pour éliminer y :', options: [['on additionne', ''], ['on soustrait', 'signe']] } },
    { title: 'Interprétation graphique', ar: 'التأويل المبياني', graph: true, lines: ['Chaque équation y = mx + p est une droite. La solution du système est le point commun aux deux droites.'],
      blanks: [
        { text: 'Si m = m′ et p ≠ p′, les droites sont {0} et le système {1}.', answers: [1, 4], code: 'paralleles' },
        { text: 'Si m = m′ et p = p′, les droites sont {0} et le système {1}.', answers: [2, 5], code: 'confondues' },
        { text: 'Si m ≠ m′, les droites sont {0} et le système {1}.', answers: [0, 3], code: 'secantes' },
      ],
      bank: ['sécantes', 'parallèles', 'confondues', 'a une seule solution', 'n’a pas de solution', 'a une infinité de solutions'] },
  ],
  example: {
    sys: [[1, 2, 7], [3, -4, 1]],
    methods: [
      { name: 'Substitution', ar: 'التعويض', steps: [
        { predict: { q: 'Quelle inconnue isoler ?', options: [['x dans ①', ''], ['y dans ②', 'choix']] }, op: 'Dans ①', lines: ['x = 7 − 2y'], why: 'Dans ①, x a le coefficient 1 : on l’isole sans fraction.' },
        { op: 'Dans ②', lines: ['3(7 − 2y) − 4y = 1'], why: 'On remplace x par 7 − 2y : il ne reste que y.' },
        { predict: { q: '21 − 6y − 4y = 1. Que vaut −10y ?', options: [['−10y = −20', ''], ['−10y = 22', 'transp'], ['−10y = 20', 'signe']] }, lines: ['21 − 10y = 1', '−10y = 1 − 21 = −20'], why: '21 change de membre, il change de signe.' },
        { lines: ['y = −20 ÷ (−10) = 2'], why: 'On divise par le coefficient de y.' },
        { op: 'Dans ①', lines: ['x = 7 − 2 × 2 = 3'], why: 'On remplace y = 2 dans x = 7 − 2y.' },
        { lines: ['① : 3 + 2 × 2 = 7 ✓', '② : 3 × 3 − 4 × 2 = 1 ✓', 'Solution : (3 ; 2)'], why: 'Le couple vérifie les deux équations.', final: true },
      ] },
      { name: 'Combinaison', ar: 'التأليفة', steps: [
        { predict: { q: 'Par combien multiplier ① pour avoir 3x comme dans ② ?', options: [['par 3', ''], ['par 4', 'choix'], ['par −1', 'choix']] }, op: '3 × ①', lines: ['3x + 6y = 21  ③'], why: 'On multiplie les DEUX membres de ① par 3.' },
        { op: '②', lines: ['3x − 4y = 1'], why: 'Même coefficient 3x : on va soustraire.' },
        { predict: { q: '③ − ② : 6y − (−4y) = ?', options: [['10y', ''], ['2y', 'signe'], ['−10y', 'signe']] }, op: '③ − ②', lines: ['6y − (−4y) = 21 − 1', '10y = 20'], why: 'Les termes en x disparaissent. Moins un nombre négatif : on ajoute.' },
        { lines: ['y = 20 ÷ 10 = 2'], why: 'On divise par 10.' },
        { op: 'Dans ①', lines: ['x + 2 × 2 = 7', 'x = 3'], why: 'On remplace y = 2 dans l’équation la plus simple.' },
        { lines: ['Solution : (3 ; 2), vérifiée dans ① et ②'], why: 'Les deux méthodes donnent le même couple.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Pour éliminer y dans { 2x + 3y = 8 ; x − 3y = 1 }, on soustrait les deux équations.', ar: 'لحذف y نطرح المعادلتين.', truth: false, code: 'signe', why: '3y et −3y sont opposés : on les ADDITIONNE, 3y + (−3y) = 0.' },
    { claim: 'Quand on multiplie une équation par 3, on multiplie seulement le membre de gauche.', ar: 'عند ضرب معادلة في 3 نضرب الطرف الأيسر فقط.', truth: false, code: 'membre', why: 'On multiplie les deux membres, sinon l’égalité devient fausse.' },
    { claim: 'Le couple (3 ; 2) veut dire x = 3 et y = 2.', ar: 'الزوج (3 ; 2) يعني x = 3 و y = 2.', truth: true, code: 'ordre', why: 'On écrit toujours x d’abord, y ensuite.' },
  ],
  ensemble: {
    sys: [[2, 1, 11], [3, -1, 4]],
    steps: [
      { type: 'mcq', q: 'A. Quelle opération élimine y ?', options: [['① + ②', ''], ['① − ②', 'signe']] },
      { type: 'num', q: 'B. ① + ② donne 5x = …', ans: 15, traps: [[7, 'signe']], hint: '11 + 4 = ?' },
      { type: 'num', q: 'C. Donc x = …', ans: 3, traps: [[15, 'divise']], hint: 'Divise 15 par 5.' },
      { type: 'num', q: 'D. Dans ① : 2 × 3 + y = 11, donc y = …', ans: 5, traps: [[17, 'transp']], hint: 'y = 11 − 6.' },
    ],
  },
  practice: {
    levels: [
      { label: 'Niveau 1 · Substitution', make(R) {
        const x = R.int(-4, 6), y = R.int(-4, 6), b1 = R.pick([2, 3, -2, -3]), a2 = R.pick([2, 3, 4, 5]), b2 = R.pick([1, -1, 2, -2, 3]);
        if (a2 * b1 === b2) return this.make(R);
        return pairQ([[1, b1, x + b1 * y], [a2, b2, a2 * x + b2 * y]], [x, y], 'Isole x dans ①, puis remplace-le dans ②.');
      } },
      { label: 'Niveau 2 · Combinaison', make(R) {
        const x = R.int(-5, 5), y = R.int(-5, 5), a1 = R.pick([2, 3, 4, 5]), b1 = R.pick([2, 3, -2, -3, 5]), a2 = R.pick([2, 3, 4, -2, -3]), b2 = R.pick([2, 3, 4, -3, -4, 5]);
        if (a1 * b2 - a2 * b1 === 0) return this.make(R);
        return pairQ([[a1, b1, a1 * x + b1 * y], [a2, b2, a2 * x + b2 * y]], [x, y], `Multiplie ① par ${Math.abs(a2)} et ② par ${Math.abs(a1)} pour avoir le même nombre de x.`);
      } },
      { label: 'Niveau 3 · Fractions', make(R) {
        const x = R.int(-3, 7), y = R.int(-3, 7), d = [R.pick([2, 3]), R.pick([2, 3, 4]), R.pick([2, 3]), R.pick([2, 4])];
        const A = R.int(-2, 4), B = R.int(-2, 4), C = R.int(-2, 4), D = R.int(-2, 4);
        const u1 = A * d[0] - x, v1 = B * d[1] - y, u2 = C * d[2] - x, v2 = D * d[3] - y;   // (x + u)/d is an integer at the solution
        const frac = (v, u, den) => `(${v}${u ? (u > 0 ? ' + ' : ' − ') + Math.abs(u) : ''})/${den}`;
        const e1 = { t: `${frac('x', u1, d[0])} + ${frac('y', v1, d[1])} = ${A + B}`, f: (X, Y) => (X + u1) / d[0] + (Y + v1) / d[1], r: A + B };
        const e2 = { t: `${frac('x', u2, d[2])} − ${frac('y', v2, d[3])} = ${C - D}`, f: (X, Y) => (X + u2) / d[2] - (Y + v2) / d[3], r: C - D };
        return pairQ([e1, e2], [x, y], 'Multiplie chaque équation par le dénominateur commun pour enlever les fractions.');
      } },
    ],
  },
  life: {
    q: 'Au souk, 2 kg de tomates et 1 kg d’oignons coûtent 17 DH. 1 kg de tomates et 3 kg d’oignons coûtent 21 DH. Quel est le prix t d’un kg de tomates et le prix o d’un kg d’oignons ?',
    ar: 'في السوق، 2 kg طماطم و 1 kg بصل بـ 17 درهما، و 1 kg طماطم و 3 kg بصل بـ 21 درهما. ما ثمن الكيلوغرام من كل منهما؟',
    names: ['t', 'o'], unit: 'DH', sys: [[2, 1, 17], [1, 3, 21]], ans: [6, 5], hint: 'Écris 2t + o = 17 et t + 3o = 21, puis isole o dans la première.',
  },
  check: [
    { type: 'mcq', q: '(2 ; 1) est-il solution de { x + y = 3 ; 2x − y = 3 } ?', ar: 'هل (2 ; 1) حل للنظمة؟', options: [['Oui, il vérifie les deux équations', ''], ['Non, il ne vérifie que la première', 'verif']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'mcq', q: 'y = 2x + 1 et y = 2x − 3. Le système :', ar: 'النظمة:', options: [['n’a pas de solution', ''], ['a une infinité de solutions', 'confondues'], ['a une seule solution', 'secantes']] },
    { type: 'mcq', q: 'Pour éliminer x dans { 3x + 2y = 7 ; 2x − 5y = 1 }, on multiplie ① par 2 et ② par …', ar: 'لحذف x نضرب ① في 2 و ② في…', options: [['3, puis on soustrait', ''], ['2, puis on soustrait', 'choix'], ['3, puis on additionne', 'signe']] },
  ],
  pass: 4,
  challenge: { sys: [{ t: '(x − 1)/2 + (y + 1)/3 = 3', f: (x, y) => (x - 1) / 2 + (y + 1) / 3, r: 3 }, { t: '(x + 1)/3 − (y − 2)/4 = 2', f: (x, y) => (x + 1) / 3 - (y - 2) / 4, r: 2 }], ans: [5, 2],
    hint: 'Multiplie la première par 6 et la seconde par 12 : 3x + 2y = 19 et 4x − 3y = 14.' },
  summary: [
    { text: 'Je sais isoler une inconnue et la remplacer (substitution).', from: ['p0'] },
    { text: 'Je sais éliminer une inconnue par combinaison.', from: ['p1', 'c4'] },
    { text: 'Je vérifie ma solution dans les deux équations.', from: ['c0'] },
    { text: 'Je relie un système à deux droites.', from: ['c3', 'blanks'] },
  ],
};
/* TASK:END */
