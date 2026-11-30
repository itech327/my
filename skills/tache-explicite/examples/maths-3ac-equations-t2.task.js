/* TASK:BEGIN · the only block that changes from one task to another */
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const ax = a => a === 1 ? 'x' : a === -1 ? '−x' : (a < 0 ? '−' + -a : a) + 'x';
const lin = (a, b) => `${ax(a)} ${b < 0 ? '− ' + -b : '+ ' + b}`;
const num = n => (n < 0 ? '−' + -n : String(n));
const FLIP = { '<': '>', '≤': '≥', '>': '<', '≥': '≤' }, STRICT = { '<': '≤', '≤': '<', '>': '≥', '≥': '>' };
// extreme integer of « x op k »: the largest for < and ≤, the smallest for > and ≥
const extreme = (op, k) => op === '<' ? Math.ceil(k) - 1 : op === '≤' ? Math.floor(k) : op === '>' ? Math.floor(k) + 1 : Math.ceil(k);
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// ax + b op c
function mkI(a, b, op, c, hint) {
  const k = (c - b) / a, sol = a > 0 ? op : FLIP[op], want = sol === '<' || sol === '≤' ? 'plus grand' : 'plus petit';
  const ans = extreme(sol, k), traps = [];
  if (a < 0) traps.push([extreme(op, k), 'inverse']);                     // the sign of a forgotten
  traps.push([extreme(sol, (c + b) / a), 'signe'], [extreme(STRICT[sol], k), 'strict'], [extreme(sol, (c - b) * a), 'operation']);
  return numQ({ expr: `${lin(a, b)} ${op} ${num(c)}`, label: `Le ${want} entier solution`, text: `Résous, puis écris le ${want} nombre entier solution.`, ans, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Équations et inéquations',
    tache: 2, total: 3,
    title: 'Résoudre une inéquation du premier degré',
    titleAr: 'حل متراجحة من الدرجة الأولى',
    objective: 'Résoudre ax + b < c (ou ≤, >, ≥) en changeant le sens quand on divise par un nombre négatif.',
    objectiveAr: 'حل ax + b < c (أو ≤ أو > أو ≥) مع تغيير الاتجاه عند القسمة على عدد سالب.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    inverse: { fr: 'En multipliant ou en divisant par un nombre NÉGATIF, on change le sens de l’inégalité : −2x < 6 donne x > −3.', ar: 'عند الضرب أو القسمة على عدد سالب نغيّر اتجاه المتراجحة: −2x < 6 يعطي x > −3.' },
    signe: { fr: 'Pour enlever + b, on soustrait b des deux côtés, comme dans une équation.', ar: 'لحذف + b نطرح b من الطرفين كما في المعادلة.' },
    strict: { fr: 'Attention à < et ≤ : avec x < 4, le nombre 4 n’est pas solution ; avec x ≤ 4, il l’est.', ar: 'انتبه لـ < و ≤: مع x < 4 العدد 4 ليس حلًا، ومع x ≤ 4 هو حل.' },
    operation: { fr: 'On divise par le coefficient de x, on ne multiplie pas.', ar: 'نقسم على معامل x ولا نضرب.' },
    addition: { fr: 'Ajouter ou soustraire ne change jamais le sens.', ar: 'الجمع والطرح لا يغيّران الاتجاه أبدًا.' },
  },
  keywords: [
    { fr: 'Inéquation', ar: 'متراجحة', def: 'Une inégalité avec une inconnue.', ex: '2x − 3 < 7' },
    { fr: 'Solution', ar: 'حل', def: 'Tout nombre qui rend l’inégalité vraie.', ex: 'x = 1 est solution de x < 5' },
    { fr: 'Sens', ar: 'اتجاه', def: '<, ≤, > ou ≥.', ex: '< devient >' },
    { fr: 'Strict, large', ar: 'صارمة، واسعة', def: '< et > sont stricts ; ≤ et ≥ incluent la borne.', ex: 'x ≤ 3 : 3 est solution' },
    { fr: 'Ensemble des solutions', ar: 'مجموعة الحلول', def: 'Souvent une demi-droite.', ex: 'tous les x < 5' },
    { fr: 'Droite graduée', ar: 'مستقيم مدرج', def: 'On hachure ce qui n’est pas solution.', ex: 'crochet ouvert ou fermé' },
  ],
  prepare: [
    { q: 'Si x < 3, alors −2x … −6', ar: 'إذا كان x < 3 فإن −2x … −6', options: [['>', ''], ['<', 'inverse']] },
    { q: 'Le plus grand entier tel que x < 4 est…', ar: 'أكبر عدد صحيح يحقق x < 4 هو…', options: [['3', ''], ['4', 'strict']] },
    { q: '5x = −20, donc x = …', ar: '5x = −20 إذن x = …', options: [['−4', ''], ['−100', 'operation'], ['4', 'signe']] },
  ],
  target: {
    task: 'Résoudre une inéquation et repérer ses solutions entières.',
    ar: 'حل متراجحة والتعرف على حلولها الصحيحة.',
    criteria: ['J’isole x comme dans une équation.', 'Je change le sens si je divise par un nombre négatif.', 'Je fais attention à la borne (stricte ou non).'],
    method: ['Soustraire b des deux côtés (le sens ne change pas).', 'Diviser par a ; si a < 0, changer le sens.', 'Écrire x < k, x ≤ k, x > k ou x ≥ k.', 'Tester une valeur pour vérifier.'],
  },
  retiens: [
    { title: 'Comme une équation…', ar: 'مثل المعادلة…', lines: ['3x − 2 < 10 → 3x < 12 → x < 4.', 'Ajouter, soustraire, multiplier ou diviser par un positif : le sens reste.', 'Les solutions sont tous les nombres plus petits que 4.'],
      check: { q: '2x + 5 ≥ 11 donne…', ar: '2x + 5 ≥ 11 يعطي…', options: [['x ≥ 3', ''], ['x ≥ 8', 'signe'], ['x ≤ 3', 'inverse']] } },
    { title: '…sauf avec un négatif', ar: '…إلا مع العدد السالب', lines: ['−3x < 12 → x > −4 (÷ (−3) : on change le sens).', 'Vérification : x = 0 > −4 et −3 × 0 = 0 < 12 ✓.', 'Avec x = −5 : 15 < 12 est faux ✓.'],
      check: { q: '−x ≤ 7 donne…', ar: '−x ≤ 7 يعطي…', options: [['x ≥ −7', ''], ['x ≤ −7', 'inverse'], ['x ≥ 7', 'signe']] },
      blanks: [
        { text: 'x + 4 > 1 donne x {0} −3.', answers: [0], code: 'addition' },
        { text: '−5x > 10 donne x {0} −2.', answers: [1], code: 'inverse' },
        { text: 'Pour x ≤ 6, le plus grand entier solution est {0}.', answers: [3], code: 'strict' },
      ],
      bank: ['>', '<', '5', '6'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '7 − 2x > 13',
    methods: [
      { name: 'Isoler x', ar: 'عزل x', steps: [
        { predict: { q: 'On soustrait 7 :', options: [['−2x > 6', ''], ['−2x > 20', 'signe']] }, op: '− 7', lines: ['−2x > 6'], why: 'Le sens ne change pas.' },
        { predict: { q: 'On divise par −2 :', options: [['x < −3', ''], ['x > −3', 'inverse']] }, op: '÷ (−2)', lines: ['x < −3'], why: 'On divise par un négatif : on change le sens.' },
        { lines: ['Les solutions sont les nombres strictement inférieurs à −3. Le plus grand entier solution est −4.'], why: 'Vérification avec x = −4 : 7 + 8 = 15 > 13 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '−4x < 8 donne x < −2.', ar: '−4x < 8 يعطي x < −2.', truth: false, code: 'inverse', why: 'on divise par −4 : x > −2.' },
    { claim: 'x − 3 ≥ 2 donne x ≥ 5.', ar: 'x − 3 ≥ 2 يعطي x ≥ 5.', truth: true, code: 'addition', why: 'on ajoute 3, le sens reste.' },
    { claim: 'Le plus petit entier tel que x > 2 est 2.', ar: 'أصغر عدد صحيح يحقق x > 2 هو 2.', truth: false, code: 'strict', why: '2 n’est pas strictement supérieur à 2 : c’est 3.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: '−3x + 4 ≤ 19',
    steps: [
      { type: 'num', q: 'A. On soustrait 4 : −3x ≤ …', ans: 15, traps: [[23, 'signe']], hint: '19 − 4.' },
      { type: 'mcq', q: 'B. On divise par −3 :', options: [['x ≥ −5', ''], ['x ≤ −5', 'inverse'], ['x ≥ 5', 'signe']] },
      { type: 'num', q: 'C. Le plus petit entier solution est…', ans: -5, traps: [[-4, 'strict'], [-6, 'inverse']], hint: 'x ≥ −5 : −5 est solution.' },
    ],
  },
  practice: {
    prompt: 'Résous et écris l’entier demandé.', newLabel: 'Nouvelle inéquation',
    levels: [
      { label: 'Niveau 1 · a positif', make(R) { return retry(R => mkI(R.int(1, 9), nz(R, -15, 15), R.pick(['<', '≤', '>', '≥']), R.int(-20, 20), 'Comme une équation : le sens reste.'), R); } },
      { label: 'Niveau 2 · a négatif', make(R) { return retry(R => mkI(-R.int(1, 9), nz(R, -15, 15), R.pick(['<', '≤', '>', '≥']), R.int(-20, 20), 'Divise par a négatif : change le sens.'), R); } },
      { label: 'Niveau 3 · Borne non entière', make(R) { return retry(R => { const a = nz(R, -7, 7), b = nz(R, -15, 15), c = R.int(-20, 20); if (Math.abs(a) < 2 || (c - b) % a === 0) return null; return mkI(a, b, R.pick(['<', '≤', '>', '≥']), c, 'Calcule la borne en fraction, puis cherche l’entier.'); }, R); } },
    ],
  },
  life: {
    q: 'Une salle des fêtes coûte 500 DH plus 40 DH par invité. Le budget est de 2 500 DH au plus. Combien d’invités au maximum ? (500 + 40x ≤ 2 500)',
    ar: 'قاعة حفلات ثمنها 500 درهم زائد 40 درهمًا لكل مدعو. الميزانية 2 500 درهم على الأكثر. ما أكبر عدد من المدعوين؟ (500 + 40x ≤ 2 500)',
    label: 'Invités au maximum', ans: 50, traps: [[75, 'signe'], [49, 'strict']],
    hint: '40x ≤ 2 000.',
  },
  check: [
    { type: 'mcq', q: 'Quand faut-il changer le sens ?', ar: 'متى يجب تغيير الاتجاه؟', options: [['En multipliant ou divisant par un négatif', ''], ['En soustrayant un nombre', 'addition'], ['Jamais', 'inverse']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'x = −2 est-il solution de 3x + 1 > −4 ?', ar: 'هل x = −2 حل لـ 3x + 1 > −4؟', options: [['Non : −5 > −4 est faux', ''], ['Oui', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Combien de nombres entiers vérifient à la fois 2x − 1 > −7 et −x + 4 ≥ 0 ?', label: 'Nombre d’entiers', ans: 7,
    hint: 'x > −3 et x ≤ 4 : de −2 à 4.' },
  summary: [
    { text: 'Je résous comme une équation quand a > 0.', from: ['p0', 'ret0'] },
    { text: 'Je change le sens avec un négatif.', from: ['p1', 'c2'] },
    { text: 'Je trouve l’entier extrême, borne stricte ou non.', from: ['p2', 'c3'] },
    { text: 'Je sais quand changer le sens.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
