/* TASK:BEGIN · the only block that changes from one task to another */
// fractions as [numerator, denominator], denominator > 0
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const F = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fv = f => f[0] / f[1];
const fs = f => { const [n, d] = F(f[0], f[1]); return (n < 0 ? '−' : '') + Math.abs(n) + (d === 1 ? '' : '/' + d); };
function irr(R, dmin, dmax, sign = 1) {   // an irreducible fraction that is not an integer
  for (;;) { const d = R.int(dmin, dmax), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1 && n % d) return [sign * n, d]; }
}
// the wrong ways of comparing: numerators only, « bigger denominator is bigger », sizes without the sign
const KEYS = { ok: fv, numer: f => f[0], denom: f => f[1], negatif: f => Math.abs(fv(f)) };
const pickBy = (list, mode, want) => list.reduce((b, f) => (want === 'max' ? KEYS[mode](f) > KEYS[mode](b) : KEYS[mode](f) < KEYS[mode](b)) ? f : b);
function mkC(list, want, hint) {
  const vals = list.map(fv); if (new Set(vals).size < vals.length) return null;   // no ties
  const best = pickBy(list, 'ok', want);
  return numQ({ expr: list.map(fs).join('   ;   '), ans: fv(best), ansText: fs(best), label: want === 'max' ? 'Le plus grand' : 'Le plus petit',
    text: (want === 'max' ? 'Écris le plus grand' : 'Écris le plus petit') + ' de ces nombres, sous forme de fraction (par exemple −3/4).',
    traps: ['numer', 'denom', 'negatif'].map(m => [fv(pickBy(list, m, want)), m]), hint });
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Nombres rationnels',
    tache: 1, total: 3,
    title: 'Comparer des nombres rationnels',
    titleAr: 'مقارنة أعداد جذرية',
    objective: 'Dire lequel de plusieurs nombres rationnels, positifs ou négatifs, est le plus grand ou le plus petit.',
    objectiveAr: 'تحديد أكبر أو أصغر عدد من بين أعداد جذرية موجبة أو سالبة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    numer: { fr: 'On ne compare pas les numérateurs seuls quand les dénominateurs sont différents. On réduit d’abord au même dénominateur.', ar: 'لا نقارن البسطين وحدهما إذا اختلف المقامان. نوحّد المقامات أولًا.' },
    denom: { fr: 'Un plus grand dénominateur ne donne pas un plus grand nombre : 1/8 < 1/2, car on partage en plus de parts, donc chaque part est plus petite.', ar: 'المقام الأكبر لا يعني عددًا أكبر: 1/8 < 1/2، لأننا نقسم إلى أجزاء أكثر فيصغر كل جزء.' },
    negatif: { fr: 'Pour les négatifs, c’est l’inverse : le plus grand est le plus proche de zéro. −1/4 > −3/4.', ar: 'في الأعداد السالبة الأمر معكوس: الأكبر هو الأقرب إلى الصفر. −1/4 > −3/4.' },
    signe: { fr: 'Un nombre négatif est toujours plus petit qu’un nombre positif.', ar: 'العدد السالب دائمًا أصغر من العدد الموجب.' },
    commun: { fr: 'Le dénominateur commun est un multiple des deux dénominateurs : 12 est un multiple de 6 et de 4. On n’additionne pas les dénominateurs.', ar: 'المقام المشترك مضاعف للمقامين معًا: 12 مضاعف لـ 6 و 4. لا نجمع المقامين.' },
    simpl: { fr: 'Pour simplifier, on divise le numérateur ET le dénominateur par le même nombre.', ar: 'للاختزال نقسم البسط والمقام معًا على نفس العدد.' },
  },
  keywords: [
    { fr: 'Nombre rationnel', ar: 'عدد جذري', def: 'Un nombre qui s’écrit a/b, avec a et b entiers, b non nul.', ex: '−5/3' },
    { fr: 'Numérateur', ar: 'بسط', def: 'Le nombre au-dessus du trait de fraction.', ex: '5 dans 5/3' },
    { fr: 'Dénominateur', ar: 'مقام', def: 'Le nombre sous le trait, jamais égal à 0.', ex: '3 dans 5/3' },
    { fr: 'Même dénominateur', ar: 'توحيد المقامات', def: 'Écrire deux fractions avec le même dénominateur pour les comparer.', ex: '2/3 = 8/12 et 3/4 = 9/12' },
    { fr: 'Fractions égales', ar: 'كسور متساوية', def: 'On multiplie ou on divise haut et bas par le même nombre.', ex: '3/5 = 6/10' },
    { fr: 'Opposé', ar: 'مقابل', def: 'Le même nombre avec le signe contraire.', ex: 'l’opposé de 2/7 est −2/7' },
  ],
  prepare: [
    { q: 'Quelle fraction est égale à 6/8 ?', ar: 'أي كسر يساوي 6/8؟', options: [['3/4', ''], ['3/8', 'simpl'], ['6/4', 'simpl']] },
    { q: 'Compare 3/7 et 5/7.', ar: 'قارن 3/7 و 5/7.', options: [['3/7 < 5/7', ''], ['3/7 > 5/7', 'denom']] },
    { q: 'Compare −4 et 1.', ar: 'قارن −4 و 1.', options: [['−4 < 1', ''], ['−4 > 1', 'negatif']] },
  ],
  target: {
    task: 'Comparer deux nombres rationnels, et trouver le plus grand ou le plus petit de plusieurs rationnels.',
    ar: 'مقارنة عددين جذريين، وإيجاد أكبر أو أصغر عدد من بين عدة أعداد جذرية.',
    criteria: ['Je regarde d’abord les signes.', 'Je réduis au même dénominateur avant de comparer les numérateurs.', 'Pour deux négatifs, je pense à la droite graduée.'],
    method: ['Les signes : un négatif est plus petit qu’un positif.', 'Même signe : réduire au même dénominateur.', 'Comparer les numérateurs.', 'Deux négatifs : l’ordre s’inverse par rapport aux distances à zéro.'],
  },
  retiens: [
    { title: 'Même dénominateur', ar: 'نفس المقام', lines: ['Si deux fractions ont le même dénominateur positif, la plus grande a le plus grand numérateur.', 'Sinon, on les écrit avec un dénominateur commun : 2/3 = 8/12 et 3/4 = 9/12.', 'Donc 2/3 < 3/4.'],
      check: { q: 'Quel est le plus grand : 5/6 ou 7/9 ?', ar: 'أيهما أكبر: 5/6 أم 7/9؟', options: [['5/6, car 15/18 > 14/18', ''], ['7/9, car 7 > 5', 'numer'], ['7/9, car 9 > 6', 'denom']] } },
    { title: 'Avec des négatifs', ar: 'مع الأعداد السالبة', lines: ['Un négatif est plus petit que zéro, donc plus petit que tout positif.', 'Entre deux négatifs, le plus grand est le plus proche de zéro.', 'Exemple : 1/4 < 3/4, donc −3/4 < −1/4.'],
      check: { q: 'Quel est le plus grand : −2/5 ou −4/5 ?', ar: 'أيهما أكبر: −2/5 أم −4/5؟', options: [['−2/5', ''], ['−4/5', 'negatif']] },
      blanks: [
        { text: 'Pour comparer 3/4 et 5/6, je les écris avec {0}.', answers: [0], code: 'numer' },
        { text: 'Entre deux négatifs, le plus grand est le plus {0} de zéro.', answers: [2], code: 'negatif' },
        { text: 'Un nombre négatif est toujours {0} un nombre positif.', answers: [4], code: 'signe' },
      ],
      bank: ['le même dénominateur', 'le même numérateur', 'proche', 'loin', 'plus petit que', 'plus grand que'] },
  ],
  example: {
    intro: 'Comparer :', expr: '−5/6   et   −3/4',
    methods: [
      { name: 'Pas à pas', ar: 'خطوة خطوة', steps: [
        { op: 'signes', lines: ['les deux sont négatifs'], why: 'Le signe ne décide pas : il faut comparer les tailles.' },
        { predict: { q: 'Quel dénominateur commun ?', options: [['12', ''], ['10, car 6 + 4 = 10', 'commun'], ['6, le plus grand des deux', 'commun']] }, op: '× 2 · × 3', lines: ['5/6 = 10/12', '3/4 = 9/12'], why: '12 est un multiple de 6 et de 4.' },
        { predict: { q: '10/12 > 9/12. Donc, pour les négatifs…', options: [['−10/12 < −9/12', ''], ['−10/12 > −9/12', 'negatif']] }, op: 'ordre', lines: ['−10/12 < −9/12'], why: '−9/12 est plus proche de zéro.' },
        { lines: ['−5/6 < −3/4'], why: 'On revient aux fractions de départ.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '5/9 > 4/5, car 5 > 4.', ar: '5/9 > 4/5 لأن 5 > 4.', truth: false, code: 'numer', why: '5/9 = 25/45 et 4/5 = 36/45, donc 5/9 < 4/5.' },
    { claim: '1/10 > 1/3, car 10 > 3.', ar: '1/10 > 1/3 لأن 10 > 3.', truth: false, code: 'denom', why: 'un dixième est plus petit qu’un tiers.' },
    { claim: '−1/2 > −7/8', ar: '−1/2 > −7/8', truth: true, code: 'negatif', why: '−1/2 = −4/8 est plus proche de zéro que −7/8.' },
  ],
  ensemble: {
    intro: 'Trouvons ensemble le plus petit :', expr: '2/3   ;   −1/2   ;   −5/6',
    steps: [
      { type: 'mcq', q: 'A. Lequel peut-on écarter tout de suite ?', options: [['2/3, il est positif', ''], ['−5/6, il a le plus grand dénominateur', 'denom']] },
      { type: 'num', q: 'B. Écris −1/2 avec le dénominateur 6 : −?/6. Le numérateur est…', ans: -3, traps: [[-1, 'simpl'], [3, 'signe']], hint: 'On multiplie le haut et le bas par 3.' },
      { type: 'num', q: 'C. −3/6 et −5/6 : le plus petit est… (écris la fraction)', ans: -5 / 6, traps: [[-1 / 2, 'negatif']], hint: 'Le plus loin de zéro, du côté négatif.' },
    ],
  },
  practice: {
    prompt: 'Écris le nombre demandé.', newLabel: 'Nouvelle série',
    levels: [
      { label: 'Niveau 1 · Deux positifs', make(R) {
        return retry(R => mkC([irr(R, 2, 9), irr(R, 2, 9)], 'max', 'Réduis au même dénominateur, puis compare les numérateurs.'), R);
      } },
      { label: 'Niveau 2 · Deux négatifs', make(R) {
        return retry(R => mkC([irr(R, 2, 9, -1), irr(R, 2, 9, -1)], R.pick(['max', 'min']), 'Compare les tailles, puis inverse : le plus grand est le plus proche de zéro.'), R);
      } },
      { label: 'Niveau 3 · Trois rationnels', make(R) {
        return retry(R => mkC([irr(R, 2, 8, -1), irr(R, 2, 8, -1), irr(R, 2, 8, R.pick([1, -1]))], R.pick(['max', 'min']), 'Les signes d’abord, puis un dénominateur commun.'), R);
      } },
    ],
  },
  life: {
    q: 'Un congélateur de Marrakech affiche trois températures pendant la nuit : −5/2 °C, −7/4 °C et −3 °C. Quelle est la plus haute température ?',
    ar: 'سجل مجمد في مراكش ثلاث درجات حرارة ليلًا: −5/2 °C و −7/4 °C و −3 °C. ما أعلى درجة؟',
    label: 'Plus haute', unit: '°C', ans: -7 / 4, ansText: '−7/4', traps: [[-3, 'negatif'], [-5 / 2, 'denom']],
    hint: 'Écris −10/4, −7/4 et −12/4. La plus haute est la plus proche de zéro.',
  },
  check: [
    { type: 'mcq', q: 'Quel signe : 7/8 … 5/6 ?', ar: 'أي علامة: 7/8 … 5/6؟', options: [['>', ''], ['<', 'denom'], ['=', 'numer']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel rangement est en ordre croissant ?', ar: 'أي ترتيب تصاعدي؟', options: [['−3/2 < −1/3 < 1/4', ''], ['−1/3 < −3/2 < 1/4', 'negatif'], ['1/4 < −1/3 < −3/2', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Trouve la fraction de dénominateur 12 qui est exactement au milieu de −1/3 et 1/2.', label: 'Milieu', ans: 1 / 12, ansText: '1/12',
    hint: '−1/3 = −4/12 et 1/2 = 6/12. Le milieu de −4 et 6 est 1.' },
  summary: [
    { text: 'Je compare avec un dénominateur commun.', from: ['p0', 'ret0'] },
    { text: 'Je sais comparer deux négatifs.', from: ['p1', 'c2'] },
    { text: 'Je regarde d’abord les signes.', from: ['p2', 'c3'] },
    { text: 'Je range des rationnels.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
