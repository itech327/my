/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '+') + nf(Math.abs(x), 6);
const pp = x => `(${sn(x)})`;
const r1 = x => Math.round(x * 10) / 10;
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
// a − b: the traps are the classic slips
function mkD(a, b, hint) {
  const ans = r1(a - b);
  return numQ({ expr: `${pp(a)} − ${pp(b)}`, ans, traps: [[r1(a + b), 'oppose'], [-ans, 'signe'], [r1(Math.abs(a) - Math.abs(b)), 'distance']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Relatifs : soustraire, multiplier',
    tache: 1, total: 3,
    title: 'Soustraire des nombres relatifs',
    titleAr: 'طرح الأعداد النسبية',
    objective: 'Transformer une soustraction en addition de l’opposé, puis calculer.',
    objectiveAr: 'تحويل الطرح إلى جمع المقابل ثم الحساب.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    oppose: { fr: 'Soustraire un nombre, c’est ajouter son OPPOSÉ : (+3) − (−5) = (+3) + (+5) = +8. Tu as gardé le signe du nombre soustrait.', ar: 'طرح عدد هو إضافة مقابله: (+3) − (−5) = (+3) + (+5) = +8. احتفظت بإشارة العدد المطروح.' },
    signe: { fr: 'Le signe du résultat est faux : après avoir écrit l’addition, prends le signe du nombre le plus loin de zéro.', ar: 'إشارة النتيجة خاطئة: بعد كتابة الجمع خذ إشارة العدد الأبعد عن الصفر.' },
    distance: { fr: 'On ne soustrait pas simplement les distances à zéro : écris d’abord l’addition de l’opposé.', ar: 'لا نطرح المسافتين إلى الصفر مباشرة: اكتب أولًا جمع المقابل.' },
    addition: { fr: 'Revois l’addition : même signe, on additionne les distances ; signes contraires, on les soustrait.', ar: 'راجع الجمع: نفس الإشارة نجمع المسافات، وإشارتان مختلفتان نطرحها.' },
  },
  keywords: [
    { fr: 'Différence', ar: 'فرق', def: 'Le résultat d’une soustraction.', ex: '(+2) − (+7) = −5' },
    { fr: 'Opposé', ar: 'مقابل', def: 'Même distance à zéro, signe contraire.', ex: 'l’opposé de −4 est +4' },
    { fr: 'Ajouter l’opposé', ar: 'إضافة المقابل', def: 'a − b = a + (opposé de b).', ex: '5 − (−2) = 5 + 2' },
    { fr: 'Écart', ar: 'الفارق', def: 'Une différence entre deux valeurs.', ex: 'de −3 °C à +4 °C : 7 °C' },
    { fr: 'Simplifier l’écriture', ar: 'تبسيط الكتابة', def: 'Supprimer parenthèses et signes inutiles.', ex: '(+5) − (+2) = 5 − 2' },
    { fr: 'Somme algébrique', ar: 'مجموع جبري', def: 'Une suite d’additions et de soustractions.', ex: '3 − 7 + 2' },
  ],
  prepare: [
    { q: 'L’opposé de −6 est…', ar: 'مقابل −6 هو…', options: [['+6', ''], ['−6', 'oppose']] },
    { q: '(−8) + (+3) = ?', ar: '(−8) + (+3) = ؟', options: [['−5', ''], ['−11', 'addition'], ['+5', 'signe']] },
    { q: '(+4) + (+9) = ?', ar: '(+4) + (+9) = ؟', options: [['+13', ''], ['+5', 'addition']] },
  ],
  target: {
    task: 'Calculer la différence de deux relatifs.',
    ar: 'حساب فرق عددين نسبيين.',
    criteria: ['Je remplace « − b » par « + opposé de b ».', 'Je calcule l’addition obtenue.', 'Je vérifie le signe.'],
    method: ['Garder le premier nombre.', 'Changer « − » en « + ».', 'Remplacer le second nombre par son opposé.', 'Calculer l’addition.'],
  },
  retiens: [
    { title: 'La règle', ar: 'القاعدة', lines: ['Soustraire un nombre, c’est ajouter son opposé.', 'a − b = a + (−b).', '(+3) − (−5) = (+3) + (+5) = +8.'],
      check: { q: '(+2) − (+9) = ?', ar: '(+2) − (+9) = ؟', options: [['−7', ''], ['+11', 'oppose'], ['+7', 'signe']] } },
    { title: 'Écritures simplifiées', ar: 'الكتابة المبسطة', lines: ['(+5) − (+2) s’écrit 5 − 2.', '(−4) − (−6) = −4 + 6 = 2.', 'Deux signes − qui se suivent donnent +.'],
      check: { q: '−4 − (−6) = ?', ar: '−4 − (−6) = ؟', options: [['2', ''], ['−10', 'oppose'], ['−2', 'signe']] },
      blanks: [
        { text: '(+7) − (−3) = (+7) + {0}.', answers: [0], code: 'oppose' },
        { text: '(−1) − (+4) = (−1) + {0}.', answers: [3], code: 'oppose' },
        { text: '(+7) − (−3) = {0}.', answers: [4], code: 'addition' },
      ],
      bank: ['(+3)', '(−3)', '(+4)', '(−4)', '+10', '+4'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−6,5) − (−9)',
    methods: [
      { name: 'Ajouter l’opposé', ar: 'إضافة المقابل', steps: [
        { predict: { q: 'On écrit…', options: [['(−6,5) + (+9)', ''], ['(−6,5) + (−9)', 'oppose']] }, op: '− → + opposé', lines: ['(−6,5) − (−9) = (−6,5) + (+9)'], why: 'L’opposé de −9 est +9.' },
        { predict: { q: '(−6,5) + (+9) = ?', options: [['+2,5', ''], ['−2,5', 'signe'], ['+15,5', 'addition']] }, op: '+', lines: ['= +2,5'], why: 'Signes contraires : 9 − 6,5 = 2,5, signe de +9.' },
        { lines: ['(−6,5) − (−9) = +2,5'], why: 'Vérification : (+2,5) + (−9) = −6,5.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(+4) − (−2) = +2', ar: '(+4) − (−2) = +2', truth: false, code: 'oppose', why: '(+4) + (+2) = +6.' },
    { claim: '(−3) − (+5) = −8', ar: '(−3) − (+5) = −8', truth: true, code: 'oppose', why: '(−3) + (−5) = −8.' },
    { claim: '(−10) − (−4) = −14', ar: '(−10) − (−4) = −14', truth: false, code: 'oppose', why: '(−10) + (+4) = −6.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '(+5) − (+12)',
    steps: [
      { type: 'mcq', q: 'A. On écrit…', options: [['(+5) + (−12)', ''], ['(+5) + (+12)', 'oppose']] },
      { type: 'num', q: 'B. 12 − 5 = …', ans: 7, traps: [[17, 'addition']], hint: 'Signes contraires : on soustrait les distances.' },
      { type: 'num', q: 'C. (+5) − (+12) = … (avec le signe)', ans: -7, traps: [[7, 'signe'], [17, 'oppose']], hint: '−12 est le plus loin de zéro.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris le résultat avec son signe.', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Entiers', make(R) { return mkD(nz(R, -15, 15), nz(R, -15, 15), 'Ajoute l’opposé du second nombre.'); } },
      { label: 'Niveau 2 · Soustraire un négatif', make(R) { return mkD(nz(R, -20, 20), -R.int(1, 20), '− (−b) devient + b.'); } },
      { label: 'Niveau 3 · Décimaux', make(R) { return mkD(r1(nz(R, -99, 99) / 10), r1(nz(R, -99, 99) / 10), 'Ajoute l’opposé, puis aligne les virgules.'); } },
    ],
  },
  life: {
    q: 'À Ifrane, il fait −4 °C la nuit et +11 °C l’après-midi. Quel est l’écart de température ? (calcule (+11) − (−4))',
    ar: 'في إفران درجة الحرارة −4 °C ليلًا و +11 °C بعد الظهر. ما الفارق؟ (احسب (+11) − (−4))',
    label: 'Écart', unit: '°C', ans: 15, traps: [[7, 'oppose'], [-15, 'signe']],
    hint: '(+11) + (+4).',
  },
  check: [
    { type: 'mcq', q: '(−7) − (−7) = ?', ar: '(−7) − (−7) = ؟', options: [['0', ''], ['−14', 'oppose'], ['+14', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '3 − 10 = ?', ar: '3 − 10 = ؟', options: [['−7', ''], ['7', 'signe'], ['13', 'oppose']] },
  ],
  pass: 4,
  challenge: { text: 'Calcule : 2 − (−3) − (+7) − (−1,5).', label: 'Résultat', ans: -0.5,
    hint: '2 + 3 − 7 + 1,5.' },
  summary: [
    { text: 'Je transforme une soustraction en addition.', from: ['p0', 'ret0'] },
    { text: 'Je soustrais un nombre négatif.', from: ['p1', 'c2'] },
    { text: 'Je soustrais des décimaux relatifs.', from: ['p2', 'c3'] },
    { text: 'J’écris l’opposé correctement.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
