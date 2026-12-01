/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Le théorème de Thalès',
    tache: 1, total: 3,
    title: 'Calculer une longueur avec Thalès',
    titleAr: 'حساب طول بمبرهنة طاليس',
    objective: 'Écrire les rapports égaux de Thalès dans un triangle et calculer une longueur.',
    objectiveAr: 'كتابة النسب المتساوية لطاليس في مثلث وحساب طول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    rapports: { fr: 'Les rapports vont ensemble : AM/AB = AN/AC = MN/BC. Le petit triangle en haut, le grand en bas, toujours dans le même ordre.', ar: 'النسب متطابقة: AM/AB = AN/AC = MN/BC. المثلث الصغير في الأعلى والكبير في الأسفل وبنفس الترتيب.' },
    segment: { fr: 'On utilise AB (le côté entier), pas MB (le morceau restant).', ar: 'نستعمل AB (الضلع كاملًا) وليس MB (الجزء المتبقي).' },
    additif: { fr: 'Thalès est une proportionnalité : on multiplie, on n’ajoute pas la même différence.', ar: 'طاليس تناسبية: نضرب ولا نضيف نفس الفرق.' },
    croix: { fr: 'Produit en croix : AM/AB = MN/BC donne MN = AM × BC ÷ AB.', ar: 'الجداء المتقاطع: AM/AB = MN/BC يعطي MN = AM × BC ÷ AB.' },
    hypothese: { fr: 'Thalès ne s’applique que si (MN) // (BC).', ar: 'طاليس لا تطبق إلا إذا كان (MN) // (BC).' },
  },
  keywords: [
    { fr: 'Droites parallèles', ar: 'مستقيمان متوازيان', def: '(MN) // (BC) : la condition de Thalès.', ex: 'M ∈ [AB], N ∈ [AC]' },
    { fr: 'Théorème de Thalès', ar: 'مبرهنة طاليس', def: 'AM/AB = AN/AC = MN/BC.', ex: '3/6 = 2/4 = 5/10' },
    { fr: 'Rapport', ar: 'نسبة', def: 'Petit ÷ grand pour une réduction.', ex: 'k = 0,5' },
    { fr: 'Côtés correspondants', ar: 'أضلاع متناظرة', def: 'AM avec AB, AN avec AC, MN avec BC.', ex: '' },
    { fr: 'Produit en croix', ar: 'الجداء المتقاطع', def: 'Pour trouver la longueur inconnue.', ex: 'x = 4 × 9 ÷ 6' },
    { fr: 'Réduction', ar: 'تصغير', def: 'Le triangle AMN est une réduction de ABC.', ex: 'k < 1' },
  ],
  prepare: [
    { q: '4/10 = x/15. x = ?', ar: '4/10 = x/15. x = ؟', options: [['6', ''], ['9', 'additif'], ['37,5', 'croix']] },
    { q: 'M ∈ [AB], AM = 3, MB = 5. AB = ?', ar: 'M ∈ [AB] و AM = 3 و MB = 5. AB = ؟', options: [['8', ''], ['5', 'segment'], ['2', 'segment']] },
    { q: 'Pour appliquer Thalès dans ABC avec M ∈ [AB] et N ∈ [AC], il faut…', ar: 'لتطبيق طاليس في ABC مع M ∈ [AB] و N ∈ [AC] يجب…', options: [['(MN) // (BC)', ''], ['AM = AN', 'hypothese']] },
  ],
  target: {
    task: 'Calculer une longueur avec le théorème de Thalès.',
    ar: 'حساب طول بمبرهنة طاليس.',
    criteria: ['Je vérifie les parallèles et l’alignement des points.', 'J’écris les trois rapports égaux dans le bon ordre.', 'Je choisis deux rapports et je fais le produit en croix.'],
    method: ['Écrire : (MN) // (BC), M ∈ [AB], N ∈ [AC].', 'Donc AM/AB = AN/AC = MN/BC.', 'Remplacer les longueurs connues.', 'Produit en croix pour l’inconnue.'],
  },
  retiens: [
    { title: 'Les rapports égaux', ar: 'النسب المتساوية', lines: ['M ∈ [AB], N ∈ [AC], (MN) // (BC).', 'AM/AB = AN/AC = MN/BC.', 'AM = 2, AB = 6, BC = 9 : MN = 2 × 9 ÷ 6 = 3.'],
      check: { q: 'AM = 4, AB = 10, AC = 15. AN = ?', ar: 'AM = 4 و AB = 10 و AC = 15. AN = ؟', options: [['6', ''], ['9', 'additif'], ['37,5', 'croix']] } },
    { title: 'Attention au segment', ar: 'انتبه للقطعة', lines: ['AM = 3 et MB = 6 : AB = 9 (pas 6).', 'AN/AC = 3/9 = 1/3.', 'Si AC = 12, alors AN = 4.'],
      check: { q: 'AM = 5, MB = 10, BC = 21. MN = ?', ar: 'AM = 5 و MB = 10 و BC = 21. MN = ؟', options: [['7', ''], ['10,5', 'segment']] },
      blanks: [
        { text: 'Thalès s’applique si (MN) est {0} à (BC).', answers: [0], code: 'hypothese' },
        { text: 'AM/AB = AN/AC = {0}.', answers: [2], code: 'rapports' },
        { text: 'Si AM = 2 et MB = 3, alors AB = {0}.', answers: [4], code: 'segment' },
      ],
      bank: ['parallèle', 'perpendiculaire', 'MN/BC', 'BC/MN', '5', '3'] },
  ],
  example: {
    intro: 'ABC avec M ∈ [AB], N ∈ [AC], (MN) // (BC). AM = 4,5 ; AB = 7,5 ; AN = 3 ; BC = 10. Calculer :', expr: 'AC et MN',
    methods: [
      { name: 'Thalès', ar: 'طاليس', steps: [
        { predict: { q: 'On écrit…', options: [['AM/AB = AN/AC = MN/BC', ''], ['AM/AB = AC/AN = MN/BC', 'rapports']] }, op: 'rapports', lines: ['4,5/7,5 = 3/AC = MN/10'], why: '(MN) // (BC).' },
        { predict: { q: 'AC = ?', options: [['7,5 × 3 ÷ 4,5 = 5', ''], ['4,5 × 3 ÷ 7,5 = 1,8', 'croix']] }, op: 'AC', lines: ['AC = 5'], why: 'Produit en croix avec 4,5/7,5 = 3/AC.' },
        { op: 'MN', lines: ['MN = 4,5 × 10 ÷ 7,5 = 6'], why: 'Avec 4,5/7,5 = MN/10.' },
        { lines: ['AC = 5 et MN = 6'], why: 'Le rapport est 0,6 partout ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AM = 2, AB = 5, BC = 10 : MN = 7 (on enlève 3).', ar: 'AM = 2 و AB = 5 و BC = 10: MN = 7 (نطرح 3).', truth: false, code: 'additif', why: 'MN = 2 × 10 ÷ 5 = 4.' },
    { claim: 'AM = 6, AB = 8, AN = 9 : AC = 12.', ar: 'AM = 6 و AB = 8 و AN = 9: AC = 12.', truth: true, code: 'croix', why: '8 × 9 ÷ 6 = 12.' },
    { claim: 'On peut appliquer Thalès même si (MN) n’est pas parallèle à (BC).', ar: 'يمكن تطبيق طاليس حتى لو لم يكن (MN) موازيًا لـ (BC).', truth: false, code: 'hypothese', why: 'le parallélisme est indispensable.' },
  ],
  ensemble: {
    intro: '(MN) // (BC), M ∈ [AB], N ∈ [AC]. AM = 6, MB = 4, AN = 7,2. Calculons :', expr: 'AB puis AC',
    steps: [
      { type: 'num', q: 'A. AB = …', ans: 10, traps: [[4, 'segment'], [2, 'segment']], hint: '6 + 4.' },
      { type: 'mcq', q: 'B. On écrit…', options: [['6/10 = 7,2/AC', ''], ['6/4 = 7,2/AC', 'segment'], ['10/6 = 7,2/AC', 'rapports']] },
      { type: 'num', q: 'C. AC = …', ans: 12, traps: [[4.8, 'segment'], [4.32, 'croix'], [11.2, 'additif']], hint: '10 × 7,2 ÷ 6.' },
    ],
  },
  practice: {
    prompt: 'Dans chaque cas, (MN) // (BC), M ∈ [AB] et N ∈ [AC]. Calcule la longueur demandée.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Le côté MN', make(R) {
        const k = R.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), ab = R.int(2, 12) * 5, bc = R.int(2, 12) * 4;
        const am = r2(ab * k), mn = r2(bc * k);
        return numQ({ text: `AM = ${N(am)}, AB = ${ab}, BC = ${bc}. Calcule MN.`, label: 'MN', ans: mn, traps: [[r2(bc - ab + am), 'additif'], [r2(ab * bc / am), 'croix'], [r2(am * bc / (ab - am)), 'segment']], hint: `MN = ${N(am)} × ${bc} ÷ ${ab}.` });
      } },
      { label: 'Niveau 2 · Le côté AC', make(R) {
        const k = R.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), ab = R.int(2, 12) * 5, ac = R.int(2, 12) * 4;
        const am = r2(ab * k), an = r2(ac * k);
        return numQ({ text: `AM = ${N(am)}, AB = ${ab}, AN = ${N(an)}. Calcule AC.`, label: 'AC', ans: ac, traps: [[r2(am * an / ab), 'croix'], [r2(an + ab - am), 'additif'], [r2(an * (ab - am) / am), 'segment']], hint: `AC = ${ab} × ${N(an)} ÷ ${N(am)}.` });
      } },
      { label: 'Niveau 3 · Avec MB', make(R) {
        const am = R.int(2, 9), mb = R.int(2, 9), f = R.int(2, 6), bc = (am + mb) * f;
        if (am === mb) return this.make(R);
        return numQ({ text: `AM = ${am}, MB = ${mb}, BC = ${bc}. Calcule MN.`, label: 'MN', ans: am * f, traps: [[r2(am * bc / mb), 'segment'], [r2(bc * (am + mb) / am), 'croix'], [bc - mb, 'additif']], hint: `AB = ${am} + ${mb} = ${am + mb}.` });
      } },
    ],
  },
  life: {
    q: 'Pour mesurer un arbre, Salma (1,5 m) se place à 4 m de l’arbre ; son ombre et celle de l’arbre finissent au même point, à 2 m d’elle. Ombre de l’arbre : 6 m. Hauteur de l’arbre, en m ?',
    ar: 'لقياس شجرة، تقف سلمى (1,5 m) على بعد 4 m من الشجرة؛ ظلها وظل الشجرة ينتهيان في نفس النقطة على بعد 2 m منها. ظل الشجرة 6 m. ما ارتفاع الشجرة بالمتر؟',
    label: 'Hauteur', unit: 'm', ans: 4.5, traps: [[5.5, 'additif'], [3, 'segment'], [0.5, 'croix']],
    hint: '1,5/h = 2/6.',
  },
  check: [
    { type: 'mcq', q: '(MN) // (BC). L’égalité correcte est…', ar: '(MN) // (BC). المساواة الصحيحة هي…', options: [['AN/AC = MN/BC', ''], ['AN/NC = MN/BC', 'segment'], ['AC/AN = MN/BC', 'rapports']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Avant d’écrire les rapports de Thalès, je vérifie que…', ar: 'قبل كتابة نسب طاليس أتحقق من أن…', options: [['(MN) // (BC)', ''], ['ABC est rectangle', 'hypothese']] },
  ],
  pass: 4,
  challenge: { text: '(MN) // (BC), AM = 3, MB = 2, AC = 12,5. Calcule NC.', label: 'NC', ans: 5,
    hint: 'AN = 12,5 × 3 ÷ 5 = 7,5, puis NC = AC − AN.' },
  summary: [
    { text: 'Je calcule MN.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un côté du grand triangle.', from: ['p1', 'c2'] },
    { text: 'J’utilise AB = AM + MB.', from: ['p2', 'c3'] },
    { text: 'Je vérifie la condition de parallélisme.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
