/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '') + nf(Math.abs(x), 6);
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const lin = (k, c) => `${k === 1 ? '' : k === -1 ? '−' : sn(k)}x${c ? (c < 0 ? ' − ' + -c : ' + ' + c) : ''}`;
// a < x < b, bounds of kx + c ; ask the lower (m) or the upper (M) bound
function mkE(a, b, k, c, ask, hint) {
  const lo = Math.min(k * a, k * b) + c, hi = Math.max(k * a, k * b) + c, ans = ask === 'm' ? lo : hi;
  const traps = [[ask === 'm' ? a + c : b + c, 'multi']];
  if (k < 0) traps.push([ask === 'm' ? k * a + c : k * b + c, 'inverse']);
  if (c) traps.push([ask === 'm' ? lo - c : hi - c, 'ajout'], [ask === 'm' ? lo - 2 * c : hi - 2 * c, 'signe']);
  return numQ({ expr: `${sn(a)} < x < ${sn(b)}\ndonc   m < ${lin(k, c)} < M`, label: ask, ans, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Ordre et opérations',
    tache: 2, total: 3,
    title: 'Ordre et opérations : encadrer ax + b',
    titleAr: 'الترتيب والعمليات: تأطير ax + b',
    objective: 'Utiliser les propriétés de l’ordre pour encadrer x + c, kx et kx + c, sans oublier d’inverser avec un nombre négatif.',
    objectiveAr: 'استعمال خاصيات الترتيب لتأطير x + c و kx و kx + c، دون نسيان قلب الترتيب مع عدد سالب.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    multi: { fr: 'On multiplie les deux bornes par k : si 2 < x < 5, alors 6 < 3x < 15.', ar: 'نضرب الحدين معًا في k: إذا كان 2 < x < 5 فإن 6 < 3x < 15.' },
    inverse: { fr: 'En multipliant par un nombre NÉGATIF, l’ordre s’inverse : 2 < x < 5 donne −15 < −3x < −6.', ar: 'عند الضرب في عدد سالب ينقلب الترتيب: 2 < x < 5 يعطي −15 < −3x < −6.' },
    ajout: { fr: 'N’oublie pas d’ajouter c aux deux bornes, à la fin.', ar: 'لا تنس إضافة c إلى الحدين في الأخير.' },
    signe: { fr: 'Ajouter un nombre négatif, c’est soustraire : 6 + (−4) = 2.', ar: 'إضافة عدد سالب هي الطرح: 6 + (−4) = 2.' },
    ordre: { fr: 'Ajouter ou soustraire le même nombre ne change pas l’ordre.', ar: 'إضافة أو طرح نفس العدد لا يغير الترتيب.' },
  },
  keywords: [
    { fr: 'Encadrement', ar: 'تأطير', def: 'm < A < M : A est entre m et M.', ex: '2 < x < 5' },
    { fr: 'Borne', ar: 'حد', def: 'Les nombres m et M.', ex: '2 et 5' },
    { fr: 'Ordre et addition', ar: 'الترتيب والجمع', def: 'a < b ⇒ a + c < b + c.', ex: 'x < 5 ⇒ x + 1 < 6' },
    { fr: 'Ordre et multiplication', ar: 'الترتيب والضرب', def: 'k > 0 : même ordre ; k < 0 : ordre inversé.', ex: 'x < 5 ⇒ −2x > −10' },
    { fr: 'Inverser', ar: 'قلب الترتيب', def: '< devient >, et les bornes s’échangent.', ex: '−15 < −3x < −6' },
    { fr: 'Amplitude', ar: 'سعة', def: 'M − m, la longueur de l’encadrement.', ex: '5 − 2 = 3' },
  ],
  prepare: [
    { q: 'Si x < 7, alors x + 2 < …', ar: 'إذا كان x < 7 فإن x + 2 < …', options: [['9', ''], ['7', 'ajout'], ['5', 'signe']] },
    { q: 'Le plus petit : −12 ou −6 ?', ar: 'الأصغر: −12 أم −6؟', options: [['−12', ''], ['−6', 'inverse']] },
    { q: '3 × (−4) + 1 = ?', ar: '3 × (−4) + 1 = ؟', options: [['−11', ''], ['−13', 'signe'], ['13', 'signe']] },
  ],
  target: {
    task: 'Encadrer kx + c quand on connaît un encadrement de x.',
    ar: 'تأطير kx + c عندما نعرف تأطيرًا لـ x.',
    criteria: ['Je multiplie les deux bornes par k.', 'Si k est négatif, j’inverse l’ordre et j’échange les bornes.', 'J’ajoute c aux deux bornes.'],
    method: ['Partir de a < x < b.', 'Multiplier par k (inverser si k < 0).', 'Ajouter c.', 'Vérifier avec une valeur de x entre a et b.'],
  },
  retiens: [
    { title: 'Addition et multiplication par k > 0', ar: 'الجمع والضرب في k > 0', lines: ['a < x < b ⇒ a + c < x + c < b + c.', 'k > 0 : ka < kx < kb.', '2 < x < 5 ⇒ 6 < 3x < 15 ⇒ 7 < 3x + 1 < 16.'],
      check: { q: '1 < x < 4, encadre 2x + 3.', ar: '1 < x < 4، أطّر 2x + 3.', options: [['5 < 2x + 3 < 11', ''], ['4 < 2x + 3 < 7', 'multi'], ['2 < 2x + 3 < 8', 'ajout']] } },
    { title: 'Multiplication par k < 0', ar: 'الضرب في k < 0', lines: ['k < 0 : l’ordre s’inverse.', '2 < x < 5 ⇒ −10 < −2x < −4.', 'Puis on ajoute : −9 < −2x + 1 < −3.'],
      check: { q: '1 < x < 3, encadre −x.', ar: '1 < x < 3، أطّر −x.', options: [['−3 < −x < −1', ''], ['−1 < −x < −3', 'inverse']] },
      blanks: [
        { text: 'Si x < y, alors x − 4 {0} y − 4.', answers: [0], code: 'ordre' },
        { text: 'Si x < y, alors −5x {0} −5y.', answers: [1], code: 'inverse' },
        { text: 'Si 3 < x < 4, alors 6 < 2x < {0}.', answers: [2], code: 'multi' },
      ],
      bank: ['<', '>', '8', '6'] },
  ],
  example: {
    intro: 'On sait que −1 < x < 3. Encadrer :', expr: '−2x + 5',
    methods: [
      { name: 'Étape par étape', ar: 'مرحلة بمرحلة', steps: [
        { predict: { q: 'On multiplie par −2. L’ordre…', options: [['s’inverse', ''], ['reste le même', 'inverse']] }, op: '× (−2)', lines: ['−1 < x < 3', '−6 < −2x < 2'], why: '(−2) × 3 = −6 et (−2) × (−1) = 2, et on remet dans l’ordre.' },
        { predict: { q: 'On ajoute 5 :', options: [['−1 < −2x + 5 < 7', ''], ['−6 < −2x + 5 < 2', 'ajout']] }, op: '+ 5', lines: ['−1 < −2x + 5 < 7'], why: '−6 + 5 = −1 et 2 + 5 = 7.' },
        { lines: ['−1 < −2x + 5 < 7'], why: 'Vérification avec x = 0 : −2 × 0 + 5 = 5, bien entre −1 et 7.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Si 2 < x < 4, alors −8 < −2x < −4.', ar: 'إذا كان 2 < x < 4 فإن −8 < −2x < −4.', truth: true, code: 'inverse', why: 'on a inversé et remis dans l’ordre.' },
    { claim: 'Si 1 < x < 2, alors 4 < 3x + 1 < 5.', ar: 'إذا كان 1 < x < 2 فإن 4 < 3x + 1 < 5.', truth: false, code: 'multi', why: '3 < 3x < 6, donc 4 < 3x + 1 < 7.' },
    { claim: 'Si x < y, alors −x < −y.', ar: 'إذا كان x < y فإن −x < −y.', truth: false, code: 'inverse', why: '× (−1) inverse : −x > −y.' },
  ],
  ensemble: {
    intro: 'On sait que 2 < x < 6. Encadrons ensemble :', expr: '−3x + 4',
    steps: [
      { type: 'num', q: 'A. La borne inférieure de −3x est…', ans: -18, traps: [[-6, 'inverse'], [-1, 'multi']], hint: '−3 × 6 : le plus petit.' },
      { type: 'num', q: 'B. La borne supérieure de −3x est…', ans: -6, traps: [[-18, 'inverse']], hint: '−3 × 2.' },
      { type: 'num', q: 'C. Donc ? < −3x + 4 < −2. La borne inférieure est…', ans: -14, traps: [[-18, 'ajout'], [-22, 'signe']], hint: '−18 + 4.' },
    ],
  },
  practice: {
    prompt: 'Donne la borne demandée.', newLabel: 'Nouvel encadrement',
    levels: [
      { label: 'Niveau 1 · x + c', make(R) {
        const a = R.int(-9, 6), b = a + R.int(1, 6);
        return mkE(a, b, 1, nz(R, -9, 9), R.pick(['m', 'M']), 'On ajoute c aux deux bornes.');
      } },
      { label: 'Niveau 2 · kx + c avec k > 0', make(R) {
        const a = R.int(-6, 6), b = a + R.int(1, 5);
        return mkE(a, b, R.int(2, 7), nz(R, -9, 9), R.pick(['m', 'M']), 'On multiplie par k, puis on ajoute c.');
      } },
      { label: 'Niveau 3 · kx + c avec k < 0', make(R) {
        const a = R.int(-6, 6), b = a + R.int(1, 5);
        return mkE(a, b, -R.int(1, 6), nz(R, -9, 9), R.pick(['m', 'M']), 'k négatif : l’ordre s’inverse.');
      } },
    ],
  },
  life: {
    q: 'Le prix d’un litre d’essence est entre 13 DH et 15 DH. Un taxi en prend 20 litres et paie 10 DH de plus pour le lavage. Quel est le montant minimum, en DH ?',
    ar: 'ثمن لتر البنزين بين 13 و 15 درهمًا. سيارة أجرة تأخذ 20 لترًا وتدفع 10 دراهم إضافية للغسل. ما أدنى مبلغ بالدرهم؟',
    label: 'Minimum', unit: 'DH', ans: 270, traps: [[23, 'multi'], [260, 'ajout']],
    hint: '20 × 13 + 10.',
  },
  check: [
    { type: 'mcq', q: 'Si x < y, alors…', ar: 'إذا كان x < y فإن…', options: [['−4x > −4y', ''], ['−4x < −4y', 'inverse'], ['x − 4 > y − 4', 'ordre']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Si 0 < x < 1, alors…', ar: 'إذا كان 0 < x < 1 فإن…', options: [['−1 < −x < 0', ''], ['0 < −x < −1', 'inverse'], ['−1 < −x < 1', 'multi']] },
  ],
  pass: 4,
  challenge: { text: 'On sait que 1 < x < 2. Encadre (3 − 2x)/5 : m < (3 − 2x)/5 < M. Donne M.', label: 'M', ans: 0.2,
    hint: '−4 < −2x < −2, puis −1 < 3 − 2x < 1, puis ÷ 5.' },
  summary: [
    { text: 'J’encadre x + c.', from: ['p0', 'ret0'] },
    { text: 'J’encadre kx + c avec k > 0.', from: ['p1', 'c2'] },
    { text: 'J’inverse l’ordre avec un nombre négatif.', from: ['p2', 'c3'] },
    { text: 'Je connais les règles de l’ordre.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
