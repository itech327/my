/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Le théorème de Thalès',
    tache: 3, total: 3,
    title: 'Thalès en papillon et en situation',
    titleAr: 'طاليس في وضعية الفراشة وفي مسائل',
    objective: 'Appliquer Thalès quand les droites se croisent en A (configuration papillon), et dans un problème.',
    objectiveAr: 'تطبيق طاليس عندما يتقاطع المستقيمان في A (وضعية الفراشة)، وفي مسألة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    sommet: { fr: 'Le sommet commun est A, au milieu du papillon. Tous les rapports partent de A : AM/AB = AN/AC = MN/BC.', ar: 'الرأس المشترك هو A في وسط الفراشة. كل النسب تنطلق من A: AM/AB = AN/AC = MN/BC.' },
    somme: { fr: 'Dans le papillon, AB n’est pas AM + MB : B est de l’autre côté de A.', ar: 'في الفراشة AB ليس AM + MB: النقطة B في الجهة الأخرى من A.' },
    correspond: { fr: 'Associe les côtés qui se correspondent : M avec B, N avec C.', ar: 'اربط الأضلاع المتناظرة: M مع B و N مع C.' },
    croix: { fr: 'Produit en croix : on multiplie en diagonale, puis on divise par le troisième nombre.', ar: 'الجداء المتقاطع: نضرب قطريًا ثم نقسم على العدد الثالث.' },
    additif: { fr: 'Thalès est une proportionnalité : on multiplie, on n’ajoute pas.', ar: 'طاليس تناسبية: نضرب ولا نضيف.' },
  },
  keywords: [
    { fr: 'Configuration papillon', ar: 'وضعية الفراشة', def: 'Deux droites sécantes en A, avec M, N d’un côté et B, C de l’autre.', ex: '(MN) // (BC)' },
    { fr: 'Sécantes', ar: 'متقاطعان', def: 'Deux droites qui se coupent.', ex: 'en A' },
    { fr: 'Sommet commun', ar: 'الرأس المشترك', def: 'Le point A.', ex: 'AM, AB, AN, AC' },
    { fr: 'Correspondance', ar: 'التناظر', def: 'M ↔ B, N ↔ C.', ex: 'MN ↔ BC' },
    { fr: 'Rapport', ar: 'نسبة', def: 'Le même dans les trois fractions.', ex: 'k = 0,5' },
    { fr: 'Mesure indirecte', ar: 'قياس غير مباشر', def: 'Calculer une distance qu’on ne peut pas mesurer.', ex: 'largeur d’une rivière' },
  ],
  prepare: [
    { q: '3/x = 4,5/12. x = ?', ar: '3/x = 4,5/12. x = ؟', options: [['8', ''], ['18', 'croix'], ['10,5', 'additif']] },
    { q: 'Papillon : AM = 2, AB = 5. AB est-il égal à AM + MB ?', ar: 'الفراشة: AM = 2 و AB = 5. هل AB = AM + MB؟', options: [['non, B est de l’autre côté de A', ''], ['oui', 'somme']] },
    { q: 'Dans AM/AB = MN/BC, MN correspond à…', ar: 'في AM/AB = MN/BC، MN يناظر…', options: [['BC', ''], ['AC', 'correspond']] },
  ],
  target: {
    task: 'Calculer une longueur avec Thalès en configuration papillon ou dans un problème.',
    ar: 'حساب طول بطاليس في وضعية الفراشة أو في مسألة.',
    criteria: ['Je repère A, les parallèles et les points correspondants.', 'J’écris AM/AB = AN/AC = MN/BC.', 'Je calcule par produit en croix.'],
    method: ['(MN) // (BC), M ∈ (AB), N ∈ (AC), droites sécantes en A.', 'AM/AB = AN/AC = MN/BC.', 'Choisir les deux rapports utiles.', 'Produit en croix, unité, phrase.'],
  },
  retiens: [
    { title: 'Le papillon', ar: 'الفراشة', lines: ['(MB) et (NC) se coupent en A, (MN) // (BC).', 'AM = 3, AB = 6, BC = 8.', 'MN/BC = AM/AB : MN = 3 × 8 ÷ 6 = 4.'],
      check: { q: 'Papillon : AM = 2, AB = 8, AC = 10. AN = ?', ar: 'الفراشة: AM = 2 و AB = 8 و AC = 10. AN = ؟', options: [['2,5', ''], ['40', 'croix'], ['4', 'additif']] } },
    { title: 'Mesurer une rivière', ar: 'قياس عرض نهر', lines: ['On ne peut pas mesurer la largeur BC directement.', 'On construit un petit triangle AMN avec (MN) // (BC).', 'AM = 4, AB = 20, MN = 6 : BC = 6 × 20 ÷ 4 = 30 m.'],
      check: { q: 'AM = 5, AB = 40, MN = 3. BC = ?', ar: 'AM = 5 و AB = 40 و MN = 3. BC = ؟', options: [['24', ''], ['38', 'additif'], ['0,375', 'croix']] },
      blanks: [
        { text: 'Dans le papillon, les rapports partent de {0}.', answers: [0], code: 'sommet' },
        { text: 'MN correspond à {0}.', answers: [2], code: 'correspond' },
        { text: 'Dans le papillon, AB {0} AM + MB.', answers: [4], code: 'somme' },
      ],
      bank: ['A', 'M', 'BC', 'AC', 'n’est pas', 'est'] },
  ],
  example: {
    intro: 'Papillon : (MN) // (BC), sécantes en A. AM = 2,4 ; AN = 3 ; AB = 6 ; BC = 8. Calculer :', expr: 'AC et MN',
    methods: [
      { name: 'Thalès', ar: 'طاليس', steps: [
        { predict: { q: 'On écrit…', options: [['AM/AB = AN/AC = MN/BC', ''], ['AM/AN = AB/AC = MN/BC', 'correspond']] }, op: 'rapports', lines: ['2,4/6 = 3/AC = MN/8'], why: 'Tout part de A.' },
        { predict: { q: 'AC = ?', options: [['6 × 3 ÷ 2,4 = 7,5', ''], ['2,4 × 3 ÷ 6 = 1,2', 'croix']] }, op: 'AC', lines: ['AC = 7,5'], why: '' },
        { op: 'MN', lines: ['MN = 2,4 × 8 ÷ 6 = 3,2'], why: '' },
        { lines: ['AC = 7,5 et MN = 3,2'], why: 'Rapport 0,4 partout ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Papillon : AM = 3, AB = 4, donc MB = 1.', ar: 'الفراشة: AM = 3 و AB = 4 إذن MB = 1.', truth: false, code: 'somme', why: 'MB = AM + AB = 7, car A est entre M et B.' },
    { claim: 'Papillon : AM = 5, AB = 10, BC = 12 : MN = 6.', ar: 'الفراشة: AM = 5 و AB = 10 و BC = 12: MN = 6.', truth: true, code: 'croix', why: '5 × 12 ÷ 10.' },
    { claim: 'Dans le papillon, AM/AB = AC/AN.', ar: 'في الفراشة AM/AB = AC/AN.', truth: false, code: 'correspond', why: 'AM/AB = AN/AC.' },
  ],
  ensemble: {
    intro: 'Papillon : (MN) // (BC). AN = 4, AC = 10, MN = 3,2. Calculons :', expr: 'AN = 4 · AC = 10 · MN = 3,2',
    steps: [
      { type: 'mcq', q: 'A. On utilise…', options: [['AN/AC = MN/BC', ''], ['AN/AC = BC/MN', 'correspond']] },
      { type: 'num', q: 'B. BC = …', ans: 8, traps: [[1.28, 'croix'], [9.2, 'additif']], hint: '10 × 3,2 ÷ 4.' },
      { type: 'num', q: 'C. Le rapport AN/AC = …', ans: 0.4, traps: [[2.5, 'correspond']], hint: '4 ÷ 10.' },
    ],
  },
  practice: {
    prompt: 'Calcule la longueur demandée.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Papillon, côté MN', make(R) {
        const k = R.pick([0.25, 0.4, 0.5, 0.6, 0.75]), ab = R.int(2, 12) * 4, bc = R.int(2, 12) * 5, am = r2(ab * k);
        return numQ({ text: `Papillon : (MN) // (BC), sécantes en A. AM = ${N(am)}, AB = ${ab}, BC = ${bc}. Calcule MN.`, label: 'MN', ans: r2(bc * k), traps: [[r2(ab * bc / am), 'croix'], [r2(bc - ab + am), 'additif'], [r2(am * bc / (ab + am)), 'somme']], hint: `MN = ${N(am)} × ${bc} ÷ ${ab}.` });
      } },
      { label: 'Niveau 2 · Papillon, côté AC', make(R) {
        const k = R.pick([0.25, 0.4, 0.5, 0.6, 0.75]), ab = R.int(2, 12) * 4, ac = R.int(2, 12) * 5, am = r2(ab * k), an = r2(ac * k);
        return numQ({ text: `Papillon : (MN) // (BC), sécantes en A. AM = ${N(am)}, AB = ${ab}, AN = ${N(an)}. Calcule AC.`, label: 'AC', ans: ac, traps: [[r2(am * an / ab), 'croix'], [r2(an + ab - am), 'additif'], [r2(ab * am / an), 'correspond']], hint: `AC = ${ab} × ${N(an)} ÷ ${N(am)}.` });
      } },
      { label: 'Niveau 3 · Problèmes', make(R) {
        const am = R.pick([2, 3, 4, 5]), f = R.int(4, 12), mn = R.pick([1.5, 2, 2.5, 3, 4]), ab = am * f;
        return numQ({ text: `Pour mesurer la largeur BC d’une rivière, on place M et N avec (MN) // (BC) : AM = ${am} m, AB = ${ab} m, MN = ${N(mn)} m. Calcule BC.`, label: 'BC', unit: 'm', ans: r2(mn * f), traps: [[r2(mn * am / ab), 'croix'], [r2(mn + ab - am), 'additif']], hint: `BC = ${N(mn)} × ${ab} ÷ ${am}.` });
      } },
    ],
  },
  life: {
    q: 'Un bâton de 1,2 m planté verticalement a une ombre de 0,8 m. Au même moment, l’ombre d’un minaret mesure 18 m. Hauteur du minaret, en m ?',
    ar: 'عصا طولها 1,2 m مغروسة عموديًا ظلها 0,8 m. في نفس اللحظة ظل صومعة 18 m. ما ارتفاع الصومعة بالمتر؟',
    label: 'Hauteur', unit: 'm', ans: 27, traps: [[12, 'croix'], [18.4, 'additif']],
    hint: 'h/1,2 = 18/0,8.',
  },
  check: [
    { type: 'mcq', q: 'Papillon : (MN) // (BC). Laquelle est juste ?', ar: 'الفراشة: (MN) // (BC). أيها صحيحة؟', options: [['AM/AB = MN/BC', ''], ['AM/MB = MN/BC', 'somme'], ['AB/AM = MN/BC', 'correspond']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans le papillon, A est…', ar: 'في الفراشة النقطة A…', options: [['entre M et B', ''], ['après B', 'sommet']] },
  ],
  pass: 4,
  challenge: { text: 'Papillon : (MN) // (BC), AM = 3, MB = 12 (M et B de part et d’autre de A), BC = 18. Calcule MN.', label: 'MN', ans: 6,
    hint: 'AB = MB − AM = 9.' },
  summary: [
    { text: 'J’applique Thalès dans le papillon.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un côté du grand triangle.', from: ['p1', 'c2'] },
    { text: 'Je résous un problème de mesure indirecte.', from: ['p2', 'c3'] },
    { text: 'J’associe les côtés correspondants.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
