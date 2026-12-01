/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Le théorème de Thalès',
    tache: 2, total: 3,
    title: 'Les droites sont-elles parallèles ?',
    titleAr: 'هل المستقيمان متوازيان؟',
    objective: 'Utiliser la réciproque de Thalès pour prouver que deux droites sont parallèles, ou qu’elles ne le sont pas.',
    objectiveAr: 'استعمال عكس مبرهنة طاليس لإثبات توازي مستقيمين أو عدم توازيهما.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    separe: { fr: 'On calcule les deux rapports séparément, puis on compare. On n’écrit pas « = » avant d’avoir vérifié.', ar: 'نحسب النسبتين كلًا على حدة ثم نقارن. لا نكتب «=» قبل التحقق.' },
    ordre: { fr: 'Les points doivent être dans le même ordre : A, M, B et A, N, C.', ar: 'يجب أن تكون النقط بنفس الترتيب: A، M، B و A، N، C.' },
    segment: { fr: 'Le rapport est AM/AB, pas AM/MB.', ar: 'النسبة هي AM/AB وليس AM/MB.' },
    egal: { fr: 'Si les rapports sont différents, les droites ne sont PAS parallèles.', ar: 'إذا كانت النسبتان مختلفتين فالمستقيمان غير متوازيين.' },
    inverse: { fr: 'Petit ÷ grand des deux côtés : AM/AB et AN/AC, pas AB/AM.', ar: 'صغير ÷ كبير في الجهتين: AM/AB و AN/AC وليس AB/AM.' },
  },
  keywords: [
    { fr: 'Réciproque de Thalès', ar: 'عكس مبرهنة طاليس', def: 'Si AM/AB = AN/AC et les points dans le même ordre, alors (MN) // (BC).', ex: '' },
    { fr: 'Points alignés', ar: 'نقط مستقيمية', def: 'A, M, B sur une même droite.', ex: 'M ∈ [AB]' },
    { fr: 'Même ordre', ar: 'نفس الترتيب', def: 'M entre A et B, N entre A et C.', ex: '' },
    { fr: 'Rapport', ar: 'نسبة', def: 'Un quotient de longueurs.', ex: 'AM/AB = 0,4' },
    { fr: 'Comparer', ar: 'مقارنة', def: 'Calculer chaque rapport, puis comparer.', ex: '0,4 = 0,4' },
    { fr: 'Contraposée', ar: 'المضاد للعكس', def: 'Si AM/AB ≠ AN/AC, alors (MN) n’est pas parallèle à (BC).', ex: '' },
  ],
  prepare: [
    { q: '6 ÷ 15 = ?', ar: '6 ÷ 15 = ؟', options: [['0,4', ''], ['2,5', 'inverse']] },
    { q: '2/5 et 6/15 sont…', ar: '2/5 و 6/15…', options: [['égaux', ''], ['différents', 'egal']] },
    { q: 'AM = 3, MB = 9. AM/AB = ?', ar: 'AM = 3 و MB = 9. AM/AB = ؟', options: [['0,25', ''], ['0,33', 'segment']] },
  ],
  target: {
    task: 'Prouver que deux droites sont parallèles ou non avec la réciproque de Thalès.',
    ar: 'إثبات توازي مستقيمين أو عدمه بعكس مبرهنة طاليس.',
    criteria: ['Je calcule AM/AB et AN/AC séparément.', 'Je compare les deux résultats.', 'Je vérifie l’ordre des points et je conclus.'],
    method: ['AM/AB = … (calcul).', 'AN/AC = … (calcul).', 'Égaux et même ordre → (MN) // (BC).', 'Différents → pas parallèles.'],
  },
  retiens: [
    { title: 'La réciproque', ar: 'العكس', lines: ['AM = 2, AB = 5 ; AN = 3, AC = 7,5.', 'AM/AB = 0,4 et AN/AC = 0,4.', 'Égaux, même ordre : (MN) // (BC).'],
      check: { q: 'AM/AB = 0,6 et AN/AC = 0,6, même ordre. Donc…', ar: 'AM/AB = 0,6 و AN/AC = 0,6 بنفس الترتيب. إذن…', options: [['(MN) // (BC)', ''], ['on ne peut rien dire', 'egal']] } },
    { title: 'Pas parallèles', ar: 'غير متوازيين', lines: ['AM = 3, AB = 8 ; AN = 4, AC = 10.', 'AM/AB = 0,375 et AN/AC = 0,4.', 'Différents : (MN) n’est pas parallèle à (BC).'],
      check: { q: 'AM/AB = 0,5 et AN/AC = 0,45. Donc…', ar: 'AM/AB = 0,5 و AN/AC = 0,45. إذن…', options: [['(MN) et (BC) ne sont pas parallèles', ''], ['(MN) // (BC)', 'egal']] },
      blanks: [
        { text: 'Je calcule les deux rapports {0}.', answers: [0], code: 'separe' },
        { text: 'Le rapport est AM ÷ {0}.', answers: [2], code: 'segment' },
        { text: 'Rapports différents : les droites ne sont {0} parallèles.', answers: [4], code: 'egal' },
      ],
      bank: ['séparément', 'ensemble', 'AB', 'MB', 'pas', 'toujours'] },
  ],
  example: {
    intro: 'A, M, B alignés et A, N, C alignés dans le même ordre. AM = 4,2 ; AB = 7 ; AN = 5,4 ; AC = 9. (MN) // (BC) ?', expr: 'AM = 4,2 · AB = 7 · AN = 5,4 · AC = 9',
    methods: [
      { name: 'Réciproque', ar: 'العكس', steps: [
        { predict: { q: 'AM/AB = ?', options: [['0,6', ''], ['1,67', 'inverse']] }, op: '1er rapport', lines: ['AM/AB = 4,2 ÷ 7 = 0,6'], why: '' },
        { predict: { q: 'AN/AC = ?', options: [['0,6', ''], ['1,5', 'segment']] }, op: '2e rapport', lines: ['AN/AC = 5,4 ÷ 9 = 0,6'], why: '' },
        { lines: ['AM/AB = AN/AC et même ordre : (MN) // (BC).'], why: 'Réciproque de Thalès.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AM = 3, AB = 9, AN = 4, AC = 12 : (MN) // (BC).', ar: 'AM = 3 و AB = 9 و AN = 4 و AC = 12: (MN) // (BC).', truth: true, code: 'separe', why: '1/3 = 1/3.' },
    { claim: 'AM = 2, MB = 4, AN = 3, NC = 5 : les rapports sont égaux.', ar: 'AM = 2 و MB = 4 و AN = 3 و NC = 5: النسبتان متساويتان.', truth: false, code: 'segment', why: '2/6 ≈ 0,33 et 3/8 = 0,375.' },
    { claim: 'Rapports 0,7 et 0,72 : c’est presque pareil, donc parallèles.', ar: 'النسبتان 0,7 و 0,72: متقاربتان إذن متوازيان.', truth: false, code: 'egal', why: 'il faut l’égalité exacte.' },
  ],
  ensemble: {
    intro: 'Même ordre. AM = 5, MB = 3, AN = 7,5, NC = 4,5. Vérifions :', expr: 'AM = 5 · MB = 3 · AN = 7,5 · NC = 4,5',
    steps: [
      { type: 'num', q: 'A. AM/AB = 5 ÷ 8 = …', ans: 0.625, traps: [[1.67, 'segment'], [1.6, 'inverse']], hint: 'AB = 8.' },
      { type: 'num', q: 'B. AN/AC = 7,5 ÷ 12 = …', ans: 0.625, traps: [[1.67, 'segment'], [1.6, 'inverse']], hint: 'AC = 12.' },
      { type: 'mcq', q: 'C. Conclusion :', options: [['(MN) // (BC)', ''], ['pas parallèles', 'egal']] },
    ],
  },
  practice: {
    prompt: 'A, M, B et A, N, C sont alignés dans le même ordre. Calcule.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Le rapport AM/AB', make(R) {
        const k = R.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), ab = R.int(2, 15) * 4, am = r2(ab * k);
        return numQ({ text: `AM = ${N(am)} et AB = ${ab}. Calcule AM/AB.`, label: 'AM/AB', ans: k, traps: [[r2(ab / am), 'inverse'], [r2(am / (ab - am)), 'segment']], hint: `${N(am)} ÷ ${ab}.` });
      } },
      { label: 'Niveau 2 · Avec NC', make(R) {
        const k = R.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), ac = R.int(2, 15) * 4, an = r2(ac * k), nc = r2(ac - an);
        return numQ({ text: `AN = ${N(an)} et NC = ${N(nc)}. Calcule AN/AC.`, label: 'AN/AC', ans: k, traps: [[r2(an / nc), 'segment'], [r2(ac / an), 'inverse']], hint: `AC = ${N(an)} + ${N(nc)} = ${ac}.` });
      } },
      { label: 'Niveau 3 · AN pour avoir des parallèles', make(R) {
        const k = R.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), ab = R.int(2, 10) * 4, ac = R.int(2, 12) * 5, am = r2(ab * k);
        if (ab === ac) return this.make(R);
        return numQ({ text: `AM = ${N(am)}, AB = ${ab}, AC = ${ac}. Quelle longueur AN rend (MN) // (BC) ?`, label: 'AN', ans: r2(ac * k), traps: [[r2(ab * am / ac), 'inverse'], [r2(am + ac - ab), 'separe'], [r2(ac * am / (ab - am)), 'segment']], hint: `AN/${ac} = ${N(am)}/${ab}.` });
      } },
    ],
  },
  life: {
    q: 'Un menuisier pose une traverse [MN] sur un cadre triangulaire ABC : AM = 36 cm, AB = 90 cm, AN = 30 cm, AC = 75 cm. Calcule AN/AC. (Si c’est égal à AM/AB = 0,4, la traverse est parallèle à la base.)',
    ar: 'نجار يضع عارضة [MN] على إطار مثلث ABC: AM = 36 cm و AB = 90 cm و AN = 30 cm و AC = 75 cm. احسب AN/AC. (إذا كانت تساوي AM/AB = 0,4 فالعارضة موازية للقاعدة.)',
    label: 'AN/AC', ans: 0.4, traps: [[2.5, 'inverse'], [0.67, 'segment']],
    hint: '30 ÷ 75.',
  },
  check: [
    { type: 'mcq', q: 'AM/AB = 0,35 et AN/AC = 0,35, points dans le même ordre. Alors…', ar: 'AM/AB = 0,35 و AN/AC = 0,35 بنفس الترتيب. إذن…', options: [['(MN) // (BC)', ''], ['(MN) ⊥ (BC)', 'egal']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'AM/AB = 0,5 et AN/AC = 0,48. Alors…', ar: 'AM/AB = 0,5 و AN/AC = 0,48. إذن…', options: [['(MN) et (BC) ne sont pas parallèles', ''], ['(MN) // (BC)', 'egal']] },
  ],
  pass: 4,
  challenge: { text: 'AB = 12, AM = 9, AC = 16. Pour que (MN) // (BC), combien vaut NC ?', label: 'NC', ans: 4,
    hint: 'AN = 16 × 0,75 = 12.' },
  summary: [
    { text: 'Je calcule le rapport AM/AB.', from: ['p0', 'ret0'] },
    { text: 'Je calcule AN/AC à partir de NC.', from: ['p1', 'c2'] },
    { text: 'Je trouve la longueur qui donne des parallèles.', from: ['p2', 'c3'] },
    { text: 'Je conclus : parallèles ou non.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
