/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Triangles isométriques et semblables',
    tache: 2, total: 3,
    title: 'Triangles semblables : le rapport',
    titleAr: 'المثلثات المتشابهة: النسبة',
    objective: 'Deux triangles semblables ont des côtés proportionnels : calculer le rapport k et une longueur.',
    objectiveAr: 'مثلثان متشابهان أضلاعهما متناسبة: حساب النسبة k وطول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    rapport: { fr: 'k = côté du 2e triangle ÷ côté HOMOLOGUE du 1er.', ar: 'k = ضلع المثلث الثاني ÷ الضلع المناظر في الأول.' },
    additif: { fr: 'Les côtés sont proportionnels : on multiplie par k, on n’ajoute pas.', ar: 'الأضلاع متناسبة: نضرب في k ولا نضيف.' },
    angles: { fr: 'Les angles homologues sont ÉGAUX (pas multipliés par k).', ar: 'الزوايا المتناظرة متساوية (لا تضرب في k).' },
    homologue: { fr: 'Associe les côtés homologues (le plus petit avec le plus petit…).', ar: 'اربط الأضلاع المتناظرة (الأصغر مع الأصغر…).' },
  },
  keywords: [
    { fr: 'Semblables', ar: 'متشابهان', def: 'Mêmes angles, côtés proportionnels.', ex: '' },
    { fr: 'Rapport k', ar: 'النسبة k', def: 'k > 1 agrandissement, k < 1 réduction.', ex: '' },
    { fr: 'Homologues', ar: 'متناظرة', def: 'Côtés opposés à des angles égaux.', ex: '' },
    { fr: 'Proportionnalité', ar: 'تناسبية', def: 'DE/AB = EF/BC = DF/AC = k.', ex: '' },
    { fr: 'Deux angles égaux', ar: 'زاويتان متساويتان', def: 'Suffit pour être semblables.', ex: '' },
    { fr: 'Thalès', ar: 'طاليس', def: 'Les triangles de Thalès sont semblables.', ex: '' },
  ],
  prepare: [
    { q: '15 ÷ 6 = ?', ar: '15 ÷ 6 = ؟', options: [['2,5', ''], ['0,4', 'rapport']] },
    { q: '8 × 1,5 = ?', ar: '8 × 1,5 = ؟', options: [['12', ''], ['9,5', 'additif']] },
    { q: 'Semblables, k = 2, Â = 40°. D̂ = ?', ar: 'متشابهان، k = 2 و Â = 40°. D̂ = ؟', options: [['40°', ''], ['80°', 'angles']] },
  ],
  target: {
    task: 'Calculer le rapport de similitude et une longueur inconnue.',
    ar: 'حساب نسبة التشابه وطول مجهول.',
    criteria: ['J’associe les côtés homologues.', 'k = côté du 2e ÷ côté homologue du 1er.', 'Longueur = k × côté homologue ; angles inchangés.'],
    method: ['Repérer les homologues.', 'k = DE ÷ AB.', 'EF = k × BC.', 'Angles égaux.'],
  },
  retiens: [
    { title: 'Le rapport', ar: 'النسبة', lines: ['ABC et DEF semblables : AB = 4, DE = 10.', 'k = 10 ÷ 4 = 2,5.', 'BC = 6 : EF = 2,5 × 6 = 15.'],
      check: { q: 'AB = 5, DE = 15, BC = 7. EF = ?', ar: 'AB = 5 و DE = 15 و BC = 7. EF = ؟', options: [['21', ''], ['17', 'additif'], ['2,33', 'rapport']] } },
    { title: 'Réduction', ar: 'التصغير', lines: ['AB = 12, DE = 9 : k = 0,75.', 'AC = 8 : DF = 6.', 'Les angles ne changent pas.'],
      check: { q: 'AB = 20, DE = 8. k = ?', ar: 'AB = 20 و DE = 8. k = ؟', options: [['0,4', ''], ['2,5', 'rapport'], ['12', 'additif']] },
      blanks: [
        { text: 'Les côtés de deux triangles semblables sont {0}.', answers: [0], code: 'additif' },
        { text: 'Les angles homologues sont {0}.', answers: [2], code: 'angles' },
        { text: 'EF = k {0} BC.', answers: [4], code: 'rapport' },
      ],
      bank: ['proportionnels', 'additionnés', 'égaux', 'doublés', '×', '+'] },
  ],
  example: {
    intro: 'ABC et MNP semblables (A ↔ M, B ↔ N, C ↔ P). AB = 6, BC = 9, AC = 7,5 ; MN = 4. Calculer :', expr: 'k, NP et MP',
    methods: [
      { name: 'Rapport', ar: 'النسبة', steps: [
        { predict: { q: 'k = ?', options: [['4 ÷ 6 ≈ 0,67', ''], ['6 ÷ 4 = 1,5', 'rapport']] }, op: 'k', lines: ['k = 4/6 = 2/3'], why: '' },
        { predict: { q: 'NP = ?', options: [['6', ''], ['7', 'additif']] }, op: '× k', lines: ['NP = 9 × 2/3 = 6'], why: '' },
        { lines: ['MP = 7,5 × 2/3 = 5'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'AB = 3, DE = 6, BC = 5 : EF = 8.', ar: 'AB = 3 و DE = 6 و BC = 5: EF = 8.', truth: false, code: 'additif', why: 'k = 2 : EF = 10.' },
    { claim: 'k = 3 : les angles sont aussi multipliés par 3.', ar: 'k = 3: الزوايا تضرب أيضًا في 3.', truth: false, code: 'angles', why: 'ils restent égaux.' },
    { claim: 'AB = 8, DE = 2 : k = 0,25.', ar: 'AB = 8 و DE = 2: k = 0,25.', truth: true, code: 'rapport', why: '2 ÷ 8.' },
  ],
  ensemble: {
    intro: 'Triangles semblables : AB = 4,5 ; BC = 6 ; DE = 7,5.', expr: 'AB = 4,5 · BC = 6 · DE = 7,5',
    steps: [
      { type: 'num', q: 'A. k = … (au centième)', ans: 1.67, traps: [[0.6, 'rapport'], [3, 'additif']], hint: '7,5 ÷ 4,5.' },
      { type: 'num', q: 'B. EF = … (exact : 6 × 7,5 ÷ 4,5)', ans: 10, traps: [[9, 'additif'], [3.6, 'rapport']], hint: '45 ÷ 4,5.' },
      { type: 'mcq', q: 'C. C’est…', options: [['un agrandissement', ''], ['une réduction', 'rapport']] },
    ],
  },
  practice: {
    prompt: 'ABC et DEF sont semblables (A ↔ D, B ↔ E, C ↔ F). Calcule.', newLabel: 'Nouveau couple',
    levels: [
      { label: 'Niveau 1 · Le rapport k', make(R) { const k = R.pick([0.25, 0.5, 0.75, 1.5, 2, 2.5, 3, 4]), ab = R.int(2, 12) * 4;
        return numQ({ text: `AB = ${ab} et DE = ${N(r2(ab * k))}. Calcule k.`, label: 'k', ans: k, traps: [[r2(1 / k), 'rapport'], [r2(ab * k - ab), 'additif']].filter(t => t[0] !== k), hint: `${N(r2(ab * k))} ÷ ${ab}.` }); } },
      { label: 'Niveau 2 · Une longueur', make(R) { const k = R.pick([0.5, 1.5, 2, 2.5, 3]), ab = R.int(2, 10) * 2, bc = R.int(2, 12) * 2; if (ab === bc) return this.make(R);
        const de = r2(ab * k);
        return numQ({ text: `AB = ${ab}, BC = ${bc}, DE = ${N(de)}. Calcule EF.`, label: 'EF', ans: r2(bc * k), traps: [[r2(bc + de - ab), 'additif'], [r2(bc / k), 'rapport'], [de, 'homologue']].filter(t => t[0] !== r2(bc * k)), hint: `k = ${N(k)}.` }); } },
      { label: 'Niveau 3 · Retrouver un côté du 1er', make(R) { const k = R.pick([1.5, 2, 2.5, 3, 4]), ac = R.int(2, 12) * 2;
        return numQ({ text: `Rapport k = ${N(k)} (de ABC vers DEF) et DF = ${N(r2(ac * k))}. Calcule AC.`, label: 'AC', ans: ac, traps: [[r2(ac * k * k), 'rapport'], [r2(ac * k - k), 'additif']].filter(t => t[0] !== ac), hint: `AC = DF ÷ k.` }); } },
    ],
  },
  life: {
    q: 'Une maquette de toit triangulaire a des côtés 12 cm, 16 cm, 20 cm. Le vrai toit a son plus petit côté de 3 m. Longueur du plus grand côté du vrai toit, en m ?',
    ar: 'مجسم سقف مثلث أضلاعه 12 cm و 16 cm و 20 cm. أصغر ضلع للسقف الحقيقي 3 m. طول أكبر ضلع للسقف الحقيقي بالمتر؟',
    label: 'Côté', unit: 'm', ans: 5, traps: [[11, 'additif'], [1.8, 'rapport']],
    hint: '12 cm ↔ 3 m : 1 cm de maquette vaut 0,25 m ; 20 × 0,25.',
  },
  check: [
    { type: 'mcq', q: 'Deux triangles semblables ont…', ar: 'مثلثان متشابهان لهما…', options: [['les mêmes angles', ''], ['les mêmes côtés', 'additif']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'k = 0,5. C’est…', ar: 'k = 0,5. إنه…', options: [['une réduction', ''], ['un agrandissement', 'rapport']] },
  ],
  pass: 4,
  challenge: { text: 'ABC et DEF semblables, AB = 6, DE = 9, périmètre de ABC = 20. Périmètre de DEF ?', label: 'Périmètre', ans: 30,
    hint: 'Les périmètres sont aussi multipliés par k = 1,5.' },
  summary: [
    { text: 'Je calcule le rapport k.', from: ['p0', 'ret0'] },
    { text: 'Je calcule une longueur avec k.', from: ['p1', 'c2'] },
    { text: 'Je reviens au premier triangle.', from: ['p2', 'c3'] },
    { text: 'Je sais que les angles ne changent pas.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
