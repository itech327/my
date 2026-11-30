/* TASK:BEGIN · the only block that changes from one task to another */
const r1 = x => Math.round(x * 10) / 10;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les équations',
    tache: 1, total: 3,
    title: 'Résoudre x + a = b et x − a = b',
    titleAr: 'حل x + a = b و x − a = b',
    objective: 'Trouver x en gardant l’équilibre de la balance : on fait la même opération des deux côtés.',
    objectiveAr: 'إيجاد x مع الحفاظ على توازن الميزان: نقوم بنفس العملية في الطرفين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    sens: { fr: 'Pour enlever + a, on SOUSTRAIT a des deux côtés : x + 7 = 12 donne x = 12 − 7 = 5.', ar: 'لحذف + a نطرح a من الطرفين: x + 7 = 12 يعطي x = 12 − 7 = 5.' },
    sens2: { fr: 'Pour enlever − a, on AJOUTE a des deux côtés : x − 4 = 9 donne x = 9 + 4 = 13.', ar: 'لحذف − a نضيف a إلى الطرفين: x − 4 = 9 يعطي x = 9 + 4 = 13.' },
    balance: { fr: 'Une équation est une balance : ce qu’on fait d’un côté, on le fait de l’autre.', ar: 'المعادلة ميزان: ما نفعله في طرف نفعله في الآخر.' },
    verifie: { fr: 'Vérifie en remplaçant x : les deux côtés doivent donner le même nombre.', ar: 'تحقق بتعويض x: يجب أن يعطي الطرفان نفس العدد.' },
    virgule: { fr: 'Aligne les virgules : 12,5 − 3,75 = 8,75.', ar: 'ضع الفواصل تحت بعضها: 12,5 − 3,75 = 8,75.' },
  },
  keywords: [
    { fr: 'Équation', ar: 'معادلة', def: 'Une égalité avec un nombre inconnu.', ex: 'x + 7 = 12' },
    { fr: 'Inconnue', ar: 'مجهول', def: 'Le nombre cherché, souvent x.', ex: 'x' },
    { fr: 'Solution', ar: 'حل', def: 'Le nombre qui rend l’égalité vraie.', ex: 'x = 5' },
    { fr: 'Balance', ar: 'ميزان', def: 'Les deux côtés doivent rester égaux.', ex: '− 7 des deux côtés' },
    { fr: 'Opération inverse', ar: 'العملية العكسية', def: '+ et − s’annulent ; × et ÷ s’annulent.', ex: '+ 7 puis − 7' },
    { fr: 'Vérifier', ar: 'التحقق', def: 'Remplacer x par la solution.', ex: '5 + 7 = 12 ✓' },
  ],
  prepare: [
    { q: '? + 7 = 12', ar: '? + 7 = 12', options: [['5', ''], ['19', 'sens']] },
    { q: '? − 4 = 9', ar: '? − 4 = 9', options: [['13', ''], ['5', 'sens2']] },
    { q: '8,5 − 2,25 = ?', ar: '8,5 − 2,25 = ؟', options: [['6,25', ''], ['6,3', 'virgule']] },
  ],
  target: {
    task: 'Résoudre une équation x + a = b ou x − a = b.',
    ar: 'حل معادلة x + a = b أو x − a = b.',
    criteria: ['Je fais la même opération des deux côtés.', 'J’utilise l’opération inverse : − pour enlever +, + pour enlever −.', 'Je vérifie ma solution.'],
    method: ['Repérer ce qui est « collé » à x.', 'Faire l’opération inverse des deux côtés.', 'Calculer x.', 'Vérifier.'],
  },
  retiens: [
    { title: 'Enlever + a', ar: 'حذف + a', lines: ['x + 7 = 12.', 'x + 7 − 7 = 12 − 7.', 'x = 5. Vérification : 5 + 7 = 12 ✓.'],
      check: { q: 'x + 15 = 40. x = ?', ar: 'x + 15 = 40. x = ؟', options: [['25', ''], ['55', 'sens']] } },
    { title: 'Enlever − a', ar: 'حذف − a', lines: ['x − 4 = 9.', 'x − 4 + 4 = 9 + 4.', 'x = 13. Vérification : 13 − 4 = 9 ✓.'],
      check: { q: 'x − 6 = 2. x = ?', ar: 'x − 6 = 2. x = ؟', options: [['8', ''], ['−4', 'sens2']] },
      blanks: [
        { text: 'Pour résoudre x + 9 = 20, je {0} 9 des deux côtés.', answers: [0], code: 'sens' },
        { text: 'Pour résoudre x − 3 = 5, j’{0} 3 des deux côtés.', answers: [2], code: 'sens2' },
        { text: 'Si x = 11, alors x + 9 = {0}.', answers: [3], code: 'verifie' },
      ],
      bank: ['soustrais', 'multiplie', 'ajoute', '20', '2'] },
  ],
  example: {
    intro: 'Résoudre :', expr: 'x + 3,6 = 10',
    methods: [
      { name: 'La balance', ar: 'الميزان', steps: [
        { predict: { q: 'Pour enlever + 3,6 :', options: [['− 3,6 des deux côtés', ''], ['+ 3,6 des deux côtés', 'sens']] }, op: '− 3,6', lines: ['x + 3,6 − 3,6 = 10 − 3,6'], why: 'L’opération inverse de + 3,6.' },
        { predict: { q: '10 − 3,6 = ?', options: [['6,4', ''], ['7,4', 'virgule'], ['13,6', 'sens']] }, op: 'calcul', lines: ['x = 6,4'], why: '10,0 − 3,6.' },
        { lines: ['Vérification : 6,4 + 3,6 = 10 ✓'], why: 'La solution est x = 6,4.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'x + 5 = 8 donne x = 13.', ar: 'x + 5 = 8 يعطي x = 13.', truth: false, code: 'sens', why: 'x = 8 − 5 = 3.' },
    { claim: 'x − 2 = 10 donne x = 12.', ar: 'x − 2 = 10 يعطي x = 12.', truth: true, code: 'sens2', why: 'x = 10 + 2.' },
    { claim: 'Dans une équation, on peut enlever 4 d’un seul côté.', ar: 'في معادلة يمكن حذف 4 من طرف واحد فقط.', truth: false, code: 'balance', why: 'la balance ne serait plus équilibrée.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: 'x − 7,5 = 12',
    steps: [
      { type: 'mcq', q: 'A. On fait…', options: [['+ 7,5 des deux côtés', ''], ['− 7,5 des deux côtés', 'sens2']] },
      { type: 'num', q: 'B. x = 12 + 7,5 = …', ans: 19.5, traps: [[4.5, 'sens2']], hint: '12 + 7 = 19, puis + 0,5.' },
      { type: 'mcq', q: 'C. Vérification : 19,5 − 7,5 = …', options: [['12 ✓', ''], ['27', 'verifie']] },
    ],
  },
  practice: {
    prompt: 'Résous. Écris la valeur de x.', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · x + a = b', make(R) { const x = R.int(1, 60), a = R.int(2, 40); return numQ({ expr: `x + ${a} = ${x + a}`, label: 'x', ans: x, traps: [[x + 2 * a, 'sens']], hint: `Soustrais ${a} des deux côtés.` }); } },
      { label: 'Niveau 2 · x − a = b', make(R) { const x = R.int(10, 90), a = R.int(2, x - 1); return numQ({ expr: `x − ${a} = ${x - a}`, label: 'x', ans: x, traps: [[x - 2 * a, 'sens2']], hint: `Ajoute ${a} des deux côtés.` }); } },
      { label: 'Niveau 3 · Avec des décimaux', make(R) { const x = r1(R.int(10, 300) / 10), a = r1(R.int(5, 150) / 10), plus = R.int(0, 1);
        return plus ? numQ({ expr: `x + ${nf(a, 6)} = ${nf(r1(x + a), 6)}`, label: 'x', ans: x, traps: [[r1(x + 2 * a), 'sens']], hint: 'Soustrais, en alignant les virgules.' })
          : numQ({ expr: `x − ${nf(a, 6)} = ${nf(r1(x - a), 6)}`, label: 'x', ans: x, traps: [[r1(x - 2 * a), 'sens2']], hint: 'Ajoute, en alignant les virgules.' }); } },
    ],
  },
  life: {
    q: 'Nadia avait des dirhams. Elle achète un livre à 35 DH et il lui reste 48 DH. Combien avait-elle ? (x − 35 = 48)',
    ar: 'كان مع نادية مبلغ من الدراهم. اشترت كتابًا بـ 35 درهمًا وبقي لها 48 درهمًا. كم كان معها؟ (x − 35 = 48)',
    label: 'x', unit: 'DH', ans: 83, traps: [[13, 'sens2']],
    hint: 'x = 48 + 35.',
  },
  check: [
    { type: 'mcq', q: 'La solution de x + 12 = 30 est…', ar: 'حل x + 12 = 30 هو…', options: [['18', ''], ['42', 'sens']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'x = 4 est-il solution de x − 1 = 5 ?', ar: 'هل x = 4 حل لـ x − 1 = 5؟', options: [['Non : 4 − 1 = 3', ''], ['Oui', 'verifie']] },
  ],
  pass: 4,
  challenge: { text: 'Résous : x + 2,75 = 10 − 1,5.', label: 'x', ans: 5.75,
    hint: 'Calcule d’abord 10 − 1,5 = 8,5.' },
  summary: [
    { text: 'Je résous x + a = b.', from: ['p0', 'ret0'] },
    { text: 'Je résous x − a = b.', from: ['p1', 'c2'] },
    { text: 'Je résous avec des décimaux.', from: ['p2', 'c3'] },
    { text: 'Je vérifie ma solution.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
