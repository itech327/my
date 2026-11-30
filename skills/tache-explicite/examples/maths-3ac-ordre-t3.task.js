/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const d1 = (R, lo, hi) => R.int(lo * 10, hi * 10) / 10;
const f = x => nf(x, 6);
// a < x < b and c < y < d: bounds of x + y, x − y or x × y (all positive for ×)
function mkS(op, a, b, c, d, ask, hint) {
  let lo, hi; const traps = [];
  if (op === '+') { lo = a + c; hi = b + d; traps.push([ask === 'm' ? a + d : b + c, 'croise']); }
  if (op === '−') { lo = a - d; hi = b - c; traps.push([ask === 'm' ? a - c : b - d, 'difference']); }
  if (op === '×') { lo = a * c; hi = b * d; traps.push([ask === 'm' ? a + c : b + d, 'operation'], [ask === 'm' ? a * d : b * c, 'croise']); }
  const name = { '+': 'x + y', '−': 'x − y', '×': 'xy' }[op];
  return numQ({ expr: `${f(a)} < x < ${f(b)}   et   ${f(c)} < y < ${f(d)}\ndonc   m < ${name} < M`, label: ask, ans: r2(ask === 'm' ? lo : hi), traps: traps.map(([v, k]) => [r2(v), k]), hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Encadrement',
    tache: 3, total: 3,
    title: 'Encadrer une somme, une différence, un produit',
    titleAr: 'تأطير مجموع وفرق وجداء',
    objective: 'À partir d’encadrements de x et de y, encadrer x + y, x − y et xy, et donner la précision.',
    objectiveAr: 'انطلاقًا من تأطيري x و y، تأطير x + y و x − y و xy، وإعطاء الدقة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    croise: { fr: 'Pour une somme (ou un produit de positifs), on combine petit avec petit et grand avec grand.', ar: 'في المجموع (أو جداء أعداد موجبة) نجمع الصغير مع الصغير والكبير مع الكبير.' },
    difference: { fr: 'Pour x − y, on ne soustrait pas les bornes correspondantes : on ajoute x et −y. Le minimum est petit x − grand y.', ar: 'في x − y لا نطرح الحدود المتقابلة: نجمع x و −y. الأصغر هو أصغر x ناقص أكبر y.' },
    operation: { fr: 'Pour un produit, on multiplie les bornes (nombres positifs), on ne les additionne pas.', ar: 'في الجداء نضرب الحدود (أعداد موجبة) ولا نجمعها.' },
    precision: { fr: 'La précision (amplitude) est M − m.', ar: 'الدقة (السعة) هي M − m.' },
    signe: { fr: '−y s’encadre en inversant : 2 < y < 3 donne −3 < −y < −2.', ar: 'نؤطر −y بقلب الترتيب: 2 < y < 3 يعطي −3 < −y < −2.' },
  },
  keywords: [
    { fr: 'Encadrement', ar: 'تأطير', def: 'm < A < M.', ex: '1,4 < √2 < 1,5' },
    { fr: 'Valeur approchée', ar: 'قيمة مقربة', def: 'Une borne d’un encadrement.', ex: '1,4 pour √2' },
    { fr: 'Amplitude', ar: 'سعة', def: 'M − m : la précision.', ex: '0,1' },
    { fr: 'Somme d’encadrements', ar: 'جمع تأطيرين', def: 'On additionne membre à membre.', ex: 'a + c < x + y < b + d' },
    { fr: 'Opposé', ar: 'مقابل', def: '−y : l’ordre s’inverse.', ex: '−3 < −y < −2' },
    { fr: 'Produit d’encadrements', ar: 'جداء تأطيرين', def: 'Membre à membre, si tout est positif.', ex: 'ac < xy < bd' },
  ],
  prepare: [
    { q: 'Si 2 < y < 3, alors −y est entre…', ar: 'إذا كان 2 < y < 3 فإن −y بين…', options: [['−3 et −2', ''], ['−2 et −3, dans cet ordre', 'signe']] },
    { q: '1,4 + 1,7 = ?', ar: '1,4 + 1,7 = ؟', options: [['3,1', ''], ['2,11', 'operation']] },
    { q: '1,5 × 1,8 = ?', ar: '1,5 × 1,8 = ؟', options: [['2,7', ''], ['3,3', 'operation']] },
  ],
  target: {
    task: 'Encadrer x + y, x − y et xy à partir d’encadrements de x et y.',
    ar: 'تأطير x + y و x − y و xy انطلاقًا من تأطيري x و y.',
    criteria: ['Pour une somme, j’additionne membre à membre.', 'Pour une différence, j’encadre −y puis j’additionne.', 'Pour un produit de positifs, je multiplie membre à membre.'],
    method: ['Écrire les deux encadrements l’un sous l’autre.', 'Pour x − y : écrire l’encadrement de −y (inversé).', 'Additionner ou multiplier membre à membre.', 'Calculer l’amplitude M − m.'],
  },
  retiens: [
    { title: 'Somme et différence', ar: 'المجموع والفرق', lines: ['a < x < b et c < y < d ⇒ a + c < x + y < b + d.', 'Pour x − y : −d < −y < −c, donc a − d < x − y < b − c.', 'Exemple : 1,4 < √2 < 1,5 et 1,7 < √3 < 1,8 ⇒ 3,1 < √2 + √3 < 3,3.'],
      check: { q: 'Avec ces encadrements, √3 − √2 est plus grand que…', ar: 'بهذين التأطيرين √3 − √2 أكبر من…', options: [['0,2 = 1,7 − 1,5', ''], ['0,3 = 1,7 − 1,4', 'difference']] } },
    { title: 'Produit', ar: 'الجداء', lines: ['Si tous les nombres sont positifs : ac < xy < bd.', '1,4 < √2 < 1,5 et 1,7 < √3 < 1,8 ⇒ 2,38 < √6 < 2,7.', 'L’amplitude grandit : 2,7 − 2,38 = 0,32.'],
      check: { q: '2 < x < 3 et 4 < y < 5. xy est plus petit que…', ar: '2 < x < 3 و 4 < y < 5. xy أصغر من…', options: [['15 = 3 × 5', ''], ['8 = 2 × 4', 'croise'], ['8 = 3 + 5', 'operation']] },
      blanks: [
        { text: 'Pour encadrer x − y, j’encadre d’abord {0}.', answers: [0], code: 'difference' },
        { text: 'Si 1 < y < 2, alors {0} < −y < −1.', answers: [2], code: 'signe' },
        { text: 'L’amplitude de 3,1 < A < 3,3 est {0}.', answers: [4], code: 'precision' },
      ],
      bank: ['−y', 'x + y', '−2', '2', '0,2', '6,4'] },
  ],
  example: {
    intro: 'On sait que 3,2 < x < 3,3 et 1,4 < y < 1,5. Encadrer :', expr: 'x − y',
    methods: [
      { name: 'Ajouter l’opposé', ar: 'إضافة المقابل', steps: [
        { predict: { q: 'Encadrement de −y ?', options: [['−1,5 < −y < −1,4', ''], ['−1,4 < −y < −1,5', 'signe']] }, op: '−y', lines: ['−1,5 < −y < −1,4'], why: 'Multiplier par −1 inverse l’ordre.' },
        { predict: { q: 'Borne inférieure de x − y ?', options: [['3,2 − 1,5 = 1,7', ''], ['3,2 − 1,4 = 1,8', 'difference']] }, op: '+', lines: ['3,2 + (−1,5) < x − y < 3,3 + (−1,4)'], why: 'On additionne membre à membre.' },
        { lines: ['1,7 < x − y < 1,9'], why: 'L’amplitude est 0,2 : la somme des deux amplitudes.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Si 1 < x < 2 et 3 < y < 4, alors −2 < x − y < −2.', ar: 'إذا كان 1 < x < 2 و 3 < y < 4 فإن −2 < x − y < −2.', truth: false, code: 'difference', why: '1 − 4 < x − y < 2 − 3, soit −3 < x − y < −1.' },
    { claim: 'Si 1 < x < 2 et 3 < y < 4, alors 4 < x + y < 6.', ar: 'إذا كان 1 < x < 2 و 3 < y < 4 فإن 4 < x + y < 6.', truth: true, code: 'croise', why: '1 + 3 et 2 + 4.' },
    { claim: 'Si 2 < x < 3 et 5 < y < 6, alors 7 < xy < 9.', ar: 'إذا كان 2 < x < 3 و 5 < y < 6 فإن 7 < xy < 9.', truth: false, code: 'operation', why: 'on multiplie : 10 < xy < 18.' },
  ],
  ensemble: {
    intro: 'On sait que 2,2 < √5 < 2,3 et 1,7 < √3 < 1,8. Encadrons :', expr: '√5 − √3',
    steps: [
      { type: 'mcq', q: 'A. Encadrement de −√3 :', options: [['−1,8 < −√3 < −1,7', ''], ['−1,7 < −√3 < −1,8', 'signe']] },
      { type: 'num', q: 'B. Borne inférieure de √5 − √3 : 2,2 − 1,8 = …', ans: 0.4, traps: [[0.5, 'difference']], hint: 'Petit x − grand y.' },
      { type: 'num', q: 'C. Borne supérieure : 2,3 − 1,7 = …', ans: 0.6, traps: [[0.5, 'difference']], hint: 'Grand x − petit y.' },
    ],
  },
  practice: {
    prompt: 'Donne la borne demandée.', newLabel: 'Nouvel encadrement',
    levels: [
      { label: 'Niveau 1 · Somme', make(R) {
        const a = d1(R, 0.5, 9), c = d1(R, 0.5, 9), e = R.pick([0.1, 0.2, 0.5, 1]);
        return mkS('+', a, r2(a + e), c, r2(c + e), R.pick(['m', 'M']), 'Petit + petit, grand + grand.');
      } },
      { label: 'Niveau 2 · Différence', make(R) {
        const a = d1(R, 2, 9), c = d1(R, 0.5, 5), e = R.pick([0.1, 0.2, 0.5]);
        return mkS('−', a, r2(a + e), c, r2(c + e), R.pick(['m', 'M']), 'Encadre −y, puis additionne.');
      } },
      { label: 'Niveau 3 · Produit', make(R) {
        const a = R.int(1, 9), c = R.int(1, 9);
        return mkS('×', a, a + 1, c, c + 1, R.pick(['m', 'M']), 'Petit × petit, grand × grand (tout est positif).');
      } },
    ],
  },
  life: {
    q: 'Un terrain rectangulaire mesure entre 24 m et 25 m de long et entre 15 m et 16 m de large. Quelle est l’aire maximale, en m² ?',
    ar: 'أرض مستطيلة طولها بين 24 m و 25 m وعرضها بين 15 m و 16 m. ما أكبر مساحة ممكنة بالمتر المربع؟',
    label: 'M', unit: 'm²', ans: 400, traps: [[41, 'operation'], [384, 'croise']],
    hint: '25 × 16.',
  },
  check: [
    { type: 'mcq', q: 'Si 1 < x < 2 et 5 < y < 7, alors x − y est entre…', ar: 'إذا كان 1 < x < 2 و 5 < y < 7 فإن x − y بين…', options: [['−6 et −3', ''], ['−4 et −5', 'difference'], ['6 et 9', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’amplitude de 3,1 < √2 + √3 < 3,3 est…', ar: 'سعة 3,1 < √2 + √3 < 3,3 هي…', options: [['0,2', ''], ['6,4', 'precision'], ['0,1', 'croise']] },
  ],
  pass: 4,
  challenge: { text: 'On sait que 1,4 < √2 < 1,5. Encadre 3 − 2√2 : m < 3 − 2√2 < M. Donne M.', label: 'M', ans: 0.2,
    hint: '2,8 < 2√2 < 3, puis −3 < −2√2 < −2,8, puis + 3.' },
  summary: [
    { text: 'J’encadre une somme.', from: ['p0', 'ret0'] },
    { text: 'J’encadre une différence avec l’opposé.', from: ['p1', 'c2'] },
    { text: 'J’encadre un produit de positifs.', from: ['p2', 'c3'] },
    { text: 'Je calcule l’amplitude.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
