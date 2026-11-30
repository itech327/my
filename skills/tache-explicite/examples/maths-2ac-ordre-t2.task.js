/* TASK:BEGIN · the only block that changes from one task to another */
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const num = n => (n < 0 ? '−' + -n : String(n));
const lin = (k, c) => `${k === 1 ? '' : k === -1 ? '−' : num(k)}x${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
// x op b  ⇒  kx + c op' ? ; the student gives the bound
function mkB(op, b, k, c, hint) {
  const ans = k * b + c, op2 = k > 0 ? op : FLIP[op];
  const traps = [[b + c, 'multi'], [k * b, 'ajout'], [k * (b + c), 'ordre']];
  return numQ({ expr: `x ${op} ${num(b)}   donc   ${lin(k, c)} ${op2} ?`, label: 'Borne', ans, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Ordre et opérations',
    tache: 2, total: 3,
    title: 'Ordre et opérations',
    titleAr: 'الترتيب والعمليات',
    objective: 'Savoir ce que deviennent a < b quand on ajoute, soustrait ou multiplie les deux membres.',
    objectiveAr: 'معرفة ما يصبح عليه a < b عند إضافة أو طرح أو ضرب الطرفين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    inverse: { fr: 'En multipliant par un nombre NÉGATIF, on change le sens : x < 3 donne −2x > −6.', ar: 'عند الضرب في عدد سالب نغيّر الاتجاه: x < 3 يعطي −2x > −6.' },
    multi: { fr: 'On multiplie la borne aussi : x < 4 donne 3x < 12.', ar: 'نضرب الحد أيضًا: x < 4 يعطي 3x < 12.' },
    ajout: { fr: 'N’oublie pas d’ajouter (ou soustraire) c à la borne.', ar: 'لا تنس إضافة (أو طرح) c إلى الحد.' },
    ordre: { fr: 'On multiplie d’abord, puis on ajoute : 3 × 4 − 2, pas 3 × (4 − 2).', ar: 'نضرب أولًا ثم نضيف: 3 × 4 − 2 وليس 3 × (4 − 2).' },
    addition: { fr: 'Ajouter ou soustraire le même nombre ne change pas le sens.', ar: 'إضافة أو طرح نفس العدد لا يغيّر الاتجاه.' },
  },
  keywords: [
    { fr: 'Inégalité', ar: 'متفاوتة', def: 'a < b, a ≤ b, a > b, a ≥ b.', ex: '3 < 7' },
    { fr: 'Membres', ar: 'طرفان', def: 'Les deux côtés de l’inégalité.', ex: 'a et b' },
    { fr: 'Ajouter', ar: 'إضافة', def: 'a < b ⇒ a + c < b + c.', ex: '3 + 2 < 7 + 2' },
    { fr: 'Multiplier par k > 0', ar: 'الضرب في k > 0', def: 'Même sens.', ex: '3 × 2 < 7 × 2' },
    { fr: 'Multiplier par k < 0', ar: 'الضرب في k < 0', def: 'Sens contraire.', ex: '3 × (−2) > 7 × (−2)' },
    { fr: 'Sens', ar: 'اتجاه', def: '< ou >.', ex: '< devient >' },
  ],
  prepare: [
    { q: '3 < 7. Compare −3 et −7.', ar: '3 < 7. قارن −3 و −7.', options: [['−3 > −7', ''], ['−3 < −7', 'inverse']] },
    { q: '5 × 4 − 3 = ?', ar: '5 × 4 − 3 = ؟', options: [['17', ''], ['5', 'ordre']] },
    { q: 'Si a < b, alors a + 10 … b + 10', ar: 'إذا كان a < b فإن a + 10 … b + 10', options: [['<', ''], ['>', 'addition']] },
  ],
  target: {
    task: 'Utiliser les propriétés de l’ordre pour trouver une inégalité.',
    ar: 'استعمال خاصيات الترتيب لإيجاد متفاوتة.',
    criteria: ['Ajouter ou soustraire : le sens reste.', 'Multiplier par un positif : le sens reste ; par un négatif : il change.', 'Je calcule la nouvelle borne : k × b + c.'],
    method: ['Multiplier les deux membres par k.', 'Changer le sens si k < 0.', 'Ajouter c aux deux membres.', 'Écrire la nouvelle inégalité.'],
  },
  retiens: [
    { title: 'Ajouter et multiplier par k > 0', ar: 'الإضافة والضرب في k > 0', lines: ['a < b ⇒ a + c < b + c.', 'a < b et k > 0 ⇒ ka < kb.', 'x < 4 ⇒ 3x < 12 ⇒ 3x − 2 < 10.'],
      check: { q: 'x < 5 ⇒ 2x + 1 < ?', ar: 'x < 5 ⇒ 2x + 1 < ؟', options: [['11', ''], ['6', 'multi'], ['12', 'ordre']] } },
    { title: 'Multiplier par k < 0', ar: 'الضرب في k < 0', lines: ['a < b et k < 0 ⇒ ka > kb.', 'x < 4 ⇒ −3x > −12.', '−3x + 5 > −7.'],
      check: { q: 'x > 2 ⇒ −x … −2', ar: 'x > 2 ⇒ −x … −2', options: [['<', ''], ['>', 'inverse']] },
      blanks: [
        { text: 'Si a > b, alors a − 7 {0} b − 7.', answers: [0], code: 'addition' },
        { text: 'Si a > b, alors −4a {0} −4b.', answers: [1], code: 'inverse' },
        { text: 'Si x ≤ 6, alors 2x ≤ {0}.', answers: [2], code: 'multi' },
      ],
      bank: ['>', '<', '12', '8'] },
  ],
  example: {
    intro: 'On sait que x ≥ −2. Compléter :', expr: '−4x + 3 ≤ ?',
    methods: [
      { name: 'Étape par étape', ar: 'مرحلة بمرحلة', steps: [
        { predict: { q: 'On multiplie par −4 : le sens…', options: [['change', ''], ['reste', 'inverse']] }, op: '× (−4)', lines: ['x ≥ −2   ⇒   −4x ≤ 8'], why: '(−4) × (−2) = 8, et le sens change.' },
        { predict: { q: 'On ajoute 3 :', options: [['−4x + 3 ≤ 11', ''], ['−4x + 3 ≤ 8', 'ajout']] }, op: '+ 3', lines: ['−4x + 3 ≤ 11'], why: 'Le sens reste.' },
        { lines: ['x ≥ −2   ⇒   −4x + 3 ≤ 11'], why: 'Vérification avec x = 0 : 3 ≤ 11 ✓.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'x < 3 ⇒ −5x < −15', ar: 'x < 3 ⇒ −5x < −15', truth: false, code: 'inverse', why: 'on multiplie par −5 : −5x > −15.' },
    { claim: 'x ≥ 1 ⇒ x + 4 ≥ 5', ar: 'x ≥ 1 ⇒ x + 4 ≥ 5', truth: true, code: 'addition', why: 'on ajoute 4.' },
    { claim: 'x < 2 ⇒ 3x < 2', ar: 'x < 2 ⇒ 3x < 2', truth: false, code: 'multi', why: '3x < 6.' },
  ],
  ensemble: {
    intro: 'On sait que x < 7. Complétons :', expr: '−2x + 1 > ?',
    steps: [
      { type: 'mcq', q: 'A. On multiplie par −2 :', options: [['−2x > −14', ''], ['−2x < −14', 'inverse']] },
      { type: 'num', q: 'B. On ajoute 1 : la borne est…', ans: -13, traps: [[-14, 'ajout'], [-15, 'ajout'], [6, 'multi']], hint: '−14 + 1.' },
      { type: 'mcq', q: 'C. Vérification avec x = 0 :', options: [['1 > −13 ✓', ''], ['1 < −13', 'inverse']] },
    ],
  },
  practice: {
    prompt: 'Donne la borne.', newLabel: 'Nouvelle inégalité',
    levels: [
      { label: 'Niveau 1 · x + c', make(R) { return mkB(R.pick(['<', '≤', '>', '≥']), R.int(-9, 9), 1, nz(R, -9, 9), 'On ajoute c à la borne.'); } },
      { label: 'Niveau 2 · kx + c, k > 0', make(R) { return mkB(R.pick(['<', '≤', '>', '≥']), nz(R, -9, 9), R.int(2, 7), nz(R, -9, 9), 'k × borne, puis + c.'); } },
      { label: 'Niveau 3 · kx + c, k < 0', make(R) { return mkB(R.pick(['<', '≤', '>', '≥']), nz(R, -9, 9), -R.int(1, 6), nz(R, -9, 9), 'Le sens change avec k négatif.'); } },
    ],
  },
  life: {
    q: 'Un livreur fait au moins 12 livraisons par jour (x ≥ 12). Il gagne 15 DH par livraison et paie 30 DH d’essence. Son gain 15x − 30 est au moins de combien ?',
    ar: 'يقوم موزع بـ 12 توصيلة على الأقل يوميًا (x ≥ 12). يربح 15 درهمًا لكل توصيلة ويدفع 30 درهمًا للبنزين. ربحه 15x − 30 على الأقل كم؟',
    label: 'Gain minimum', unit: 'DH', ans: 150, traps: [[180, 'ajout'], [-18, 'multi']],
    hint: '15 × 12 − 30.',
  },
  check: [
    { type: 'mcq', q: 'Si a < b, alors…', ar: 'إذا كان a < b فإن…', options: [['−a > −b', ''], ['−a < −b', 'inverse'], ['a − 1 > b − 1', 'addition']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'x ≤ 0 ⇒ 5x − 2 …', ar: 'x ≤ 0 ⇒ 5x − 2 …', options: [['≤ −2', ''], ['≥ −2', 'inverse'], ['≤ 3', 'ordre']] },
  ],
  pass: 4,
  challenge: { text: 'Si 2x − 3 < 7, quelle borne obtient-on pour x ? (x < ?)', label: 'Borne', ans: 5,
    hint: '2x < 10, puis on divise par 2.' },
  summary: [
    { text: 'J’ajoute un nombre aux deux membres.', from: ['p0', 'ret0'] },
    { text: 'Je multiplie par un positif.', from: ['p1', 'c2'] },
    { text: 'Je change le sens avec un négatif.', from: ['p2', 'c3'] },
    { text: 'Je connais les propriétés de l’ordre.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
