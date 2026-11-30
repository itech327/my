/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '+') + nf(Math.abs(x), 6);          // +4 ; −3,5
const pp = x => `(${sn(x)})`;
const r1 = x => Math.round(x * 10) / 10;
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
// a + b, with the classic slips as traps
function mkA(a, b, hint) {
  const ans = r1(a + b), big = Math.abs(a) >= Math.abs(b) ? a : b;
  const traps = [[-ans, 'signe']];
  if (a * b < 0) traps.push([r1(Math.sign(big) * (Math.abs(a) + Math.abs(b))), 'somme']);   // added the distances across signs
  else traps.push([r1(Math.sign(a) * Math.abs(Math.abs(a) - Math.abs(b))), 'diff']);        // subtracted with the same sign
  return numQ({ expr: `${pp(a)} + ${pp(b)}`, ans, traps, hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les nombres relatifs',
    tache: 2, total: 3,
    title: 'Additionner deux nombres relatifs',
    titleAr: 'جمع عددين نسبيين',
    objective: 'Additionner deux relatifs de même signe ou de signes contraires, entiers ou décimaux.',
    objectiveAr: 'جمع عددين نسبيين لهما نفس الإشارة أو إشارتان مختلفتان، صحيحين أو عشريين.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    signe: { fr: 'Le signe est faux. Même signe : on garde ce signe. Signes contraires : on prend le signe du nombre le plus loin de zéro.', ar: 'الإشارة خاطئة. نفس الإشارة: نحتفظ بها. إشارتان مختلفتان: نأخذ إشارة العدد الأبعد عن الصفر.' },
    somme: { fr: 'Signes contraires : on SOUSTRAIT les distances à zéro, on ne les additionne pas. (−9) + (+4) = −5.', ar: 'إشارتان مختلفتان: نطرح المسافتين إلى الصفر ولا نجمعهما. (−9) + (+4) = −5.' },
    diff: { fr: 'Même signe : on ADDITIONNE les distances à zéro. (−6) + (−3) = −9, pas −3.', ar: 'نفس الإشارة: نجمع المسافتين إلى الصفر. (−6) + (−3) = −9 وليس −3.' },
    oppose: { fr: 'Deux opposés ont une somme nulle : (−7) + (+7) = 0.', ar: 'مجموع عددين متقابلين منعدم: (−7) + (+7) = 0.' },
    virgule: { fr: 'Aligne les virgules : 3,5 − 1,25 = 2,25.', ar: 'ضع الفواصل تحت بعضها: 3,5 − 1,25 = 2,25.' },
  },
  keywords: [
    { fr: 'Somme', ar: 'مجموع', def: 'Le résultat d’une addition.', ex: '(−2) + (+5) = +3' },
    { fr: 'Même signe', ar: 'نفس الإشارة', def: 'Deux positifs, ou deux négatifs.', ex: '(−2) et (−5)' },
    { fr: 'Signes contraires', ar: 'إشارتان مختلفتان', def: 'Un positif et un négatif.', ex: '(−2) et (+5)' },
    { fr: 'Distance à zéro', ar: 'المسافة إلى الصفر', def: 'Le nombre sans son signe.', ex: '5 pour −5' },
    { fr: 'Opposés', ar: 'متقابلان', def: 'Leur somme est 0.', ex: '(−4) + (+4) = 0' },
    { fr: 'Gain, perte', ar: 'ربح، خسارة', def: 'Un gain est positif, une perte négative.', ex: 'perdre 3 DH : −3' },
  ],
  prepare: [
    { q: 'La distance à zéro de −8 est…', ar: 'المسافة إلى الصفر لـ −8 هي…', options: [['8', ''], ['−8', 'signe']] },
    { q: 'Calcule 4,5 + 2,75.', ar: 'احسب 4,5 + 2,75.', options: [['7,25', ''], ['6,80', 'virgule']] },
    { q: 'Le plus loin de zéro : −9 ou +4 ?', ar: 'الأبعد عن الصفر: −9 أم +4؟', options: [['−9', ''], ['+4', 'signe']] },
  ],
  target: {
    task: 'Calculer la somme de deux nombres relatifs.',
    ar: 'حساب مجموع عددين نسبيين.',
    criteria: ['Je regarde si les signes sont pareils ou contraires.', 'Même signe : j’additionne les distances ; signes contraires : je les soustrais.', 'Je mets le bon signe.'],
    method: ['Comparer les signes.', 'Même signe : additionner les distances à zéro, garder le signe.', 'Signes contraires : soustraire la petite distance de la grande.', 'Prendre le signe du nombre le plus loin de zéro.'],
  },
  retiens: [
    { title: 'Même signe', ar: 'نفس الإشارة', lines: ['On additionne les distances à zéro.', 'On garde le signe commun.', '(−6) + (−3) = −9 ; (+6) + (+3) = +9.'],
      check: { q: '(−7) + (−5) = ?', ar: '(−7) + (−5) = ؟', options: [['−12', ''], ['−2', 'diff'], ['+12', 'signe']] } },
    { title: 'Signes contraires', ar: 'إشارتان مختلفتان', lines: ['On soustrait les distances à zéro : la grande moins la petite.', 'On prend le signe du nombre le plus loin de zéro.', '(−9) + (+4) = −5 ; (+9) + (−4) = +5.'],
      check: { q: '(+3) + (−10) = ?', ar: '(+3) + (−10) = ؟', options: [['−7', ''], ['+7', 'signe'], ['−13', 'somme']] },
      blanks: [
        { text: '(−8) + (−2) = {0}.', answers: [0], code: 'diff' },
        { text: '(−8) + (+2) = {0}.', answers: [1], code: 'somme' },
        { text: '(−8) + (+8) = {0}.', answers: [3], code: 'oppose' },
      ],
      bank: ['−10', '−6', '+10', '0', '−16'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−12,5) + (+4)',
    methods: [
      { name: 'Distances et signe', ar: 'المسافات والإشارة', steps: [
        { predict: { q: 'Les signes sont…', options: [['contraires', ''], ['pareils', 'signe']] }, op: 'signes', lines: ['un négatif et un positif'], why: 'On va soustraire les distances à zéro.' },
        { predict: { q: '12,5 − 4 = ?', options: [['8,5', ''], ['16,5', 'somme']] }, op: 'distances', lines: ['12,5 − 4 = 8,5'], why: 'La grande distance moins la petite.' },
        { predict: { q: 'Le signe du résultat ?', options: [['−, car −12,5 est le plus loin de zéro', ''], ['+', 'signe']] }, op: 'signe', lines: ['(−12,5) + (+4) = −8,5'], why: 'Le signe du plus loin de zéro.' },
        { lines: ['(−12,5) + (+4) = −8,5'], why: 'Sur la droite graduée : on part de −12,5 et on avance de 4 vers la droite.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(−5) + (+3) = −8', ar: '(−5) + (+3) = −8', truth: false, code: 'somme', why: 'signes contraires : 5 − 3 = 2, signe − : −2.' },
    { claim: '(−4) + (−4) = −8', ar: '(−4) + (−4) = −8', truth: true, code: 'diff', why: 'même signe : 4 + 4 = 8, signe −.' },
    { claim: '(+6) + (−11) = +5', ar: '(+6) + (−11) = +5', truth: false, code: 'signe', why: '−11 est le plus loin de zéro : −5.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '(+7) + (−15)',
    steps: [
      { type: 'mcq', q: 'A. Les signes sont…', options: [['contraires : je soustrais les distances', ''], ['pareils : j’additionne', 'somme']] },
      { type: 'num', q: 'B. 15 − 7 = …', ans: 8, traps: [[22, 'somme']], hint: 'La grande distance moins la petite.' },
      { type: 'num', q: 'C. (+7) + (−15) = … (avec le signe)', ans: -8, traps: [[8, 'signe'], [-22, 'somme']], hint: '−15 est le plus loin de zéro.' },
    ],
  },
  practice: {
    prompt: 'Calcule. Écris le résultat avec son signe (par exemple −7 ou 3,5).', newLabel: 'Nouveau calcul',
    levels: [
      { label: 'Niveau 1 · Même signe', make(R) {
        const s = R.pick([1, -1]); return mkA(s * R.int(1, 25), s * R.int(1, 25), 'Même signe : j’additionne les distances, je garde le signe.');
      } },
      { label: 'Niveau 2 · Signes contraires', make(R) {
        let a, b; do { a = R.int(1, 30); b = R.int(1, 30); } while (a === b); const s = R.pick([1, -1]);
        return mkA(s * a, -s * b, 'Je soustrais les distances. Le signe du plus loin de zéro.');
      } },
      { label: 'Niveau 3 · Décimaux', make(R) {
        let a, b; do { a = R.int(1, 99) / 10; b = R.int(1, 99) / 10; } while (a === b);
        return mkA(R.pick([1, -1]) * a, R.pick([1, -1]) * b, 'Les signes d’abord. Aligne les virgules.');
      } },
    ],
  },
  life: {
    q: 'Un compte de téléphone est à −15 DH (une dette). Samir recharge 40 DH. Combien y a-t-il maintenant sur le compte ?',
    ar: 'رصيد هاتف في −15 درهمًا (دَين). شحن سمير 40 درهمًا. كم أصبح الرصيد؟',
    label: 'Solde', unit: 'DH', ans: 25, traps: [[55, 'somme'], [-25, 'signe']],
    hint: '(−15) + (+40).',
  },
  check: [
    { type: 'mcq', q: '(−9) + (+9) = ?', ar: '(−9) + (+9) = ؟', options: [['0', ''], ['−18', 'somme'], ['+18', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '(−2,5) + (−1,5) = ?', ar: '(−2,5) + (−1,5) = ؟', options: [['−4', ''], ['−1', 'diff'], ['+4', 'signe']] },
  ],
  pass: 4,
  challenge: { text: 'Quel nombre faut-il ajouter à −13 pour obtenir +5 ?', label: 'Nombre', ans: 18,
    hint: 'De −13 à 0, puis de 0 à 5 : 13 + 5.' },
  summary: [
    { text: 'J’additionne deux relatifs de même signe.', from: ['p0', 'ret0'] },
    { text: 'J’additionne deux relatifs de signes contraires.', from: ['p1', 'c2'] },
    { text: 'Je calcule avec des décimaux relatifs.', from: ['p2', 'c3'] },
    { text: 'Je sais que deux opposés font 0.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
