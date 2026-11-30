/* TASK:BEGIN · the only block that changes from one task to another */
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const sg = n => n < 0 ? `− ${-n}` : `+ ${n}`;
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// the student gives the smallest or the largest solution of an equation that factorises
function mk(expr, roots, want, traps, hint) {
  const ans = want === 'min' ? Math.min(...roots) : Math.max(...roots);
  return numQ({ expr, label: want === 'min' ? 'Plus petite solution' : 'Plus grande solution', text: `Factorise, résous, puis écris la ${want === 'min' ? 'plus petite' : 'plus grande'} solution.`, ans, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Équations et inéquations',
    tache: 3, total: 3,
    title: 'Se ramener à un produit nul',
    titleAr: 'الرجوع إلى جداء منعدم',
    objective: 'Factoriser x² − a², x² + bx ou (x + p)² − q² pour résoudre l’équation avec le produit nul.',
    objectiveAr: 'تعميل x² − a² أو x² + bx أو (x + p)² − q² لحل المعادلة بالجداء المنعدم.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    oubli: { fr: 'x² = 16 a DEUX solutions : 4 et −4, car (−4)² = 16 aussi.', ar: 'x² = 16 له حلان: 4 و −4، لأن (−4)² = 16 أيضًا.' },
    moitie: { fr: 'x² = 16 ne donne pas x = 8 : on cherche le nombre dont le carré vaut 16.', ar: 'x² = 16 لا يعطي x = 8: نبحث عن العدد الذي مربعه 16.' },
    diviser: { fr: 'On ne divise pas par x : on perd la solution x = 0. On factorise : x² + 5x = x(x + 5).', ar: 'لا نقسم على x: نفقد الحل x = 0. نعمّل: x² + 5x = x(x + 5).' },
    signe: { fr: 'x + 5 = 0 donne x = −5 : attention au signe.', ar: 'x + 5 = 0 يعطي x = −5: انتبه للإشارة.' },
    identite: { fr: 'A² − B² = (A − B)(A + B) avec A = x + p : (x + 1)² − 9 = (x + 1 − 3)(x + 1 + 3).', ar: 'A² − B² = (A − B)(A + B) مع A = x + p: (x + 1)² − 9 = (x + 1 − 3)(x + 1 + 3).' },
    negatif: { fr: 'x² = −9 n’a pas de solution : un carré n’est jamais négatif.', ar: 'x² = −9 ليس له حل: المربع لا يكون سالبًا أبدًا.' },
  },
  keywords: [
    { fr: 'Factoriser', ar: 'تعميل', def: 'Écrire comme un produit.', ex: 'x² − 9 = (x − 3)(x + 3)' },
    { fr: 'Facteur commun', ar: 'عامل مشترك', def: 'x dans x² + 5x.', ex: 'x(x + 5)' },
    { fr: 'Différence de carrés', ar: 'فرق مربعين', def: 'A² − B² = (A − B)(A + B).', ex: '(x + 1)² − 9' },
    { fr: 'x² = a', ar: 'x² = a', def: 'a > 0 : x = √a ou x = −√a ; a < 0 : pas de solution.', ex: 'x² = 25 : ±5' },
    { fr: 'Produit nul', ar: 'جداء منعدم', def: 'Un facteur nul suffit.', ex: 'x = 0 ou x = −5' },
    { fr: 'Ensemble vide', ar: 'مجموعة فارغة', def: 'Aucune solution.', ex: 'x² = −1' },
  ],
  prepare: [
    { q: 'Factorise x² − 49.', ar: 'عمّل x² − 49.', options: [['(x − 7)(x + 7)', ''], ['(x − 7)²', 'identite'], ['(x − 49)(x + 49)', 'moitie']] },
    { q: 'Factorise x² + 3x.', ar: 'عمّل x² + 3x.', options: [['x(x + 3)', ''], ['x²(1 + 3)', 'diviser']] },
    { q: '(−6)² = ?', ar: '(−6)² = ؟', options: [['36', ''], ['−36', 'oubli']] },
  ],
  target: {
    task: 'Résoudre une équation en la ramenant à un produit nul.',
    ar: 'حل معادلة بإرجاعها إلى جداء منعدم.',
    criteria: ['Je mets tout d’un côté pour avoir « … = 0 ».', 'Je factorise (facteur commun ou identité).', 'Je trouve toutes les solutions, sans en oublier.'],
    method: ['Écrire l’équation sous la forme … = 0.', 'Factoriser.', 'Appliquer le produit nul.', 'Donner toutes les solutions.'],
  },
  retiens: [
    { title: 'x² = a', ar: 'x² = a', lines: ['x² = 25 ⇔ x² − 25 = 0 ⇔ (x − 5)(x + 5) = 0.', 'Solutions : 5 et −5.', 'x² = −4 : pas de solution.'],
      check: { q: 'Les solutions de x² = 81 sont…', ar: 'حلول x² = 81 هي…', options: [['9 et −9', ''], ['9 seulement', 'oubli'], ['40,5', 'moitie']] } },
    { title: 'Facteur commun', ar: 'العامل المشترك', lines: ['x² = 7x ⇔ x² − 7x = 0 ⇔ x(x − 7) = 0.', 'Solutions : 0 et 7.', 'Ne pas diviser par x : on perdrait 0.'],
      check: { q: 'Les solutions de x² + 4x = 0 sont…', ar: 'حلول x² + 4x = 0 هي…', options: [['0 et −4', ''], ['−4 seulement', 'diviser'], ['0 et 4', 'signe']] },
      blanks: [
        { text: 'x² = 36 a pour solutions {0}.', answers: [0], code: 'oubli' },
        { text: 'x² = −1 a {0}.', answers: [2], code: 'negatif' },
        { text: 'x² = 2x donne x(x − 2) = 0, donc x = 0 {0} x = 2.', answers: [4], code: 'diviser' },
      ],
      bank: ['6 et −6', '6', 'aucune solution', 'une solution', 'ou', 'et seulement'] },
  ],
  example: {
    intro: 'Résoudre :', expr: '(x − 2)² − 25 = 0',
    methods: [
      { name: 'Différence de carrés', ar: 'فرق مربعين', steps: [
        { predict: { q: 'On reconnaît A² − B² avec…', options: [['A = x − 2 et B = 5', ''], ['A = x et B = 27', 'identite']] }, op: 'A² − B²', lines: ['(x − 2 − 5)(x − 2 + 5) = 0'], why: 'A² − B² = (A − B)(A + B).' },
        { op: 'réduire', lines: ['(x − 7)(x + 3) = 0'], why: 'On réduit chaque facteur.' },
        { predict: { q: 'Les solutions sont…', options: [['7 et −3', ''], ['−7 et 3', 'signe'], ['7 seulement', 'oubli']] }, op: 'produit nul', lines: ['x = 7 ou x = −3'], why: 'Chaque facteur peut être nul.' },
        { lines: ['Vérification : (7 − 2)² − 25 = 0 ✓ et (−3 − 2)² − 25 = 0 ✓'], why: 'Deux solutions.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'x² = 49 donne x = 7.', ar: 'x² = 49 يعطي x = 7.', truth: false, code: 'oubli', why: 'il manque −7.' },
    { claim: 'x² = 5x donne x = 0 ou x = 5.', ar: 'x² = 5x يعطي x = 0 أو x = 5.', truth: true, code: 'diviser', why: 'x(x − 5) = 0.' },
    { claim: 'x² + 16 = 0 donne x = 4 ou x = −4.', ar: 'x² + 16 = 0 يعطي x = 4 أو x = −4.', truth: false, code: 'negatif', why: 'x² = −16 : pas de solution.' },
  ],
  ensemble: {
    intro: 'Résolvons ensemble :', expr: 'x² = 3x',
    steps: [
      { type: 'mcq', q: 'A. On écrit…', options: [['x² − 3x = 0', ''], ['x = 3 (on divise par x)', 'diviser']] },
      { type: 'mcq', q: 'B. On factorise :', options: [['x(x − 3) = 0', ''], ['x(x + 3) = 0', 'signe']] },
      { type: 'num', q: 'C. La plus petite solution est…', ans: 0, traps: [[3, 'diviser'], [-3, 'signe']], hint: 'x = 0 ou x = 3.' },
    ],
  },
  practice: {
    prompt: 'Factorise, résous, écris la solution demandée.', newLabel: 'Nouvelle équation',
    levels: [
      { label: 'Niveau 1 · x² = a', make(R) {
        const a = R.int(2, 15), want = R.pick(['min', 'max']);
        return mk(`x² = ${a * a}`, [a, -a], want, [[want === 'min' ? a : -a, 'oubli'], [a * a / 2, 'moitie']], `${a * a} = ${a}².`);
      } },
      { label: 'Niveau 2 · x² = bx', make(R) {
        const b = nz(R, -12, 12), want = R.pick(['min', 'max']), roots = [0, b];
        const ans = want === 'min' ? Math.min(0, b) : Math.max(0, b);
        return mk(`x² = ${b === 1 ? '' : b === -1 ? '−' : b < 0 ? '−' + -b : b}x`, roots, want, [[ans === 0 ? b : 0, 'diviser'], [-b, 'signe']].filter(([v]) => v !== ans), 'x² − bx = x(x − b).');
      } },
      { label: 'Niveau 3 · (x + p)² = q²', make(R) {
        return retry(R => { const p = nz(R, -9, 9), q = R.int(1, 9), want = R.pick(['min', 'max']), roots = [q - p, -q - p];
          const ans = want === 'min' ? Math.min(...roots) : Math.max(...roots), other = roots.find(r => r !== ans);
          return mk(`(x ${sg(p)})² = ${q * q}`, roots, want, [[other, 'oubli'], [-ans, 'signe'], [want === 'min' ? -q * q - p : q * q - p, 'identite']].filter(([v]) => v !== ans), 'A² − B² avec A = x + p et B = q.'); }, R);
      } },
    ],
  },
  life: {
    q: 'Un carré de côté x cm a une aire de 144 cm². Quelle est la longueur du côté ? (on garde la solution positive de x² = 144)',
    ar: 'مربع ضلعه x cm مساحته 144 cm². ما طول الضلع؟ (نحتفظ بالحل الموجب لـ x² = 144)',
    label: 'Côté', unit: 'cm', ans: 12, traps: [[72, 'moitie'], [-12, 'oubli']],
    hint: '12 × 12 = 144.',
  },
  check: [
    { type: 'mcq', q: 'Combien de solutions pour x² = 0 ?', ar: 'كم حلًا للمعادلة x² = 0؟', options: [['une : 0', ''], ['deux', 'oubli'], ['aucune', 'negatif']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’équation x² + 9 = 0…', ar: 'المعادلة x² + 9 = 0…', options: [['n’a pas de solution', ''], ['a pour solutions 3 et −3', 'negatif']] },
  ],
  pass: 4,
  challenge: { text: 'Résous (2x − 1)² = (x + 4)². Écris la plus grande solution.', label: 'Plus grande solution', ans: 5,
    hint: '(2x − 1 − x − 4)(2x − 1 + x + 4) = 0, soit (x − 5)(3x + 3) = 0.' },
  summary: [
    { text: 'Je résous x² = a sans oublier la solution négative.', from: ['p0', 'ret0'] },
    { text: 'Je factorise par x au lieu de diviser.', from: ['p1', 'c2'] },
    { text: 'J’utilise A² − B² pour (x + p)² = q².', from: ['p2', 'c3'] },
    { text: 'Je reconnais une équation sans solution.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
