/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '+') + nf(Math.abs(x), 6);
const r1 = x => Math.round(x * 10) / 10;
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };
// a sum of several relatives; traps: distances added, sign flipped, a group forgotten
function mkL(list, hint) {
  const ans = r1(list.reduce((s, v) => s + v, 0)), pos = r1(list.filter(v => v > 0).reduce((s, v) => s + v, 0)), neg = r1(list.filter(v => v < 0).reduce((s, v) => s + v, 0));
  return numQ({ expr: list.map(v => `(${sn(v)})`).join(' + '), ans,
    traps: [[r1(list.reduce((s, v) => s + Math.abs(v), 0)), 'somme'], [-ans, 'signe'], [pos, 'oubli'], [neg, 'oubli']], hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les nombres relatifs',
    tache: 3, total: 3,
    title: 'Calculer une somme de plusieurs relatifs',
    titleAr: 'حساب مجموع عدة أعداد نسبية',
    objective: 'Calculer une somme de plusieurs nombres relatifs en regroupant les positifs et les négatifs.',
    objectiveAr: 'حساب مجموع عدة أعداد نسبية بتجميع الموجبة والسالبة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    somme: { fr: 'Tu as additionné toutes les distances, sans tenir compte des signes. Les négatifs font baisser la somme.', ar: 'جمعت كل المسافات دون الانتباه للإشارات. الأعداد السالبة تُنقص المجموع.' },
    signe: { fr: 'Le signe est faux : compare le total des positifs et le total des négatifs. Le plus grand en distance donne le signe.', ar: 'الإشارة خاطئة: قارن مجموع الموجبة ومجموع السالبة. الأكبر مسافةً يعطي الإشارة.' },
    oubli: { fr: 'Tu as oublié un groupe : il faut ajouter le total des positifs ET le total des négatifs.', ar: 'نسيت مجموعة: يجب جمع مجموع الموجبة ومجموع السالبة معًا.' },
    oppose: { fr: 'Repère les opposés : ils s’annulent et simplifient le calcul.', ar: 'ابحث عن المتقابلات: يلغي بعضها بعضًا ويسهل الحساب.' },
    diff: { fr: 'Même signe : on additionne les distances. (−6) + (−3) = −9.', ar: 'نفس الإشارة: نجمع المسافات. (−6) + (−3) = −9.' },
  },
  keywords: [
    { fr: 'Regrouper', ar: 'تجميع', def: 'Mettre ensemble les positifs, puis les négatifs.', ex: '(+3) + (+5) et (−2) + (−4)' },
    { fr: 'Commutativité', ar: 'التبادلية', def: 'On peut changer l’ordre des termes d’une somme.', ex: 'a + b = b + a' },
    { fr: 'Associativité', ar: 'التجميعية', def: 'On peut regrouper les termes comme on veut.', ex: '(a + b) + c = a + (b + c)' },
    { fr: 'Opposés', ar: 'متقابلان', def: 'Ils s’annulent.', ex: '(−5) + (+5) = 0' },
    { fr: 'Terme', ar: 'حد', def: 'Chaque nombre d’une somme.', ex: '−2 dans 3 + (−2)' },
    { fr: 'Bilan', ar: 'حصيلة', def: 'Le total des gains et des pertes.', ex: '+20 − 35 = −15' },
  ],
  prepare: [
    { q: '(−6) + (−3) = ?', ar: '(−6) + (−3) = ؟', options: [['−9', ''], ['−3', 'diff'], ['+9', 'signe']] },
    { q: '(+10) + (−4) = ?', ar: '(+10) + (−4) = ؟', options: [['+6', ''], ['+14', 'somme'], ['−6', 'signe']] },
    { q: '(−3) + (+3) = ?', ar: '(−3) + (+3) = ؟', options: [['0', ''], ['−6', 'somme']] },
  ],
  target: {
    task: 'Calculer une somme de plusieurs nombres relatifs.',
    ar: 'حساب مجموع عدة أعداد نسبية.',
    criteria: ['Je repère les opposés et je les supprime.', 'J’additionne tous les positifs, puis tous les négatifs.', 'Je termine par une somme de deux nombres de signes contraires.'],
    method: ['Barrer les paires d’opposés.', 'Total des positifs.', 'Total des négatifs.', 'Additionner ces deux totaux.'],
  },
  retiens: [
    { title: 'Regrouper', ar: 'التجميع', lines: ['Dans une somme, on peut changer l’ordre des termes.', 'On regroupe les positifs et les négatifs.', '(+4) + (−7) + (+6) + (−2) = (+10) + (−9) = +1.'],
      check: { q: '(+5) + (−8) + (+2) = ?', ar: '(+5) + (−8) + (+2) = ؟', options: [['−1', ''], ['+15', 'somme'], ['+1', 'signe']] } },
    { title: 'Les opposés', ar: 'المتقابلات', lines: ['Deux opposés s’annulent : (−9) + (+9) = 0.', 'On les barre avant de calculer.', '(−9) + (+3) + (+9) = +3.'],
      check: { q: '(+12) + (−4,5) + (−12) = ?', ar: '(+12) + (−4,5) + (−12) = ؟', options: [['−4,5', ''], ['+4,5', 'signe'], ['−28,5', 'somme']] },
      blanks: [
        { text: 'Dans une somme, je peux {0} des termes.', answers: [0], code: 'oubli' },
        { text: '(−7) + (+7) = {0}.', answers: [2], code: 'oppose' },
        { text: '(+3) + (−5) + (−4) = (+3) + {0}.', answers: [3], code: 'diff' },
      ],
      bank: ['changer l’ordre', 'changer les signes', '0', '(−9)', '(−1)'] },
  ],
  example: {
    intro: 'Calculer :', expr: '(−6) + (+11) + (−8) + (+6) + (+4)',
    methods: [
      { name: 'Regrouper', ar: 'التجميع', steps: [
        { predict: { q: 'Y a-t-il des opposés ?', options: [['Oui : (−6) et (+6)', ''], ['Non', 'oppose']] }, op: 'opposés', lines: ['(−6) + (+6) = 0', 'il reste (+11) + (−8) + (+4)'], why: 'On les barre.' },
        { predict: { q: 'Total des positifs (+11) + (+4) ?', options: [['+15', ''], ['+7', 'diff']] }, op: 'positifs', lines: ['(+11) + (+4) = +15'], why: 'Même signe.' },
        { op: '+ et −', lines: ['(+15) + (−8) = +7'], why: 'Signes contraires : 15 − 8 = 7, signe +.' },
        { lines: ['(−6) + (+11) + (−8) + (+6) + (+4) = +7'], why: 'Vérification de gauche à droite : 5, −3, 3, 7.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '(−2) + (+5) + (−4) = +11', ar: '(−2) + (+5) + (−4) = +11', truth: false, code: 'somme', why: 'les négatifs enlèvent : (+5) + (−6) = −1.' },
    { claim: '(+8) + (−3) + (−8) = −3', ar: '(+8) + (−3) + (−8) = −3', truth: true, code: 'oppose', why: '(+8) et (−8) s’annulent.' },
    { claim: '(−1) + (−2) + (+10) = +13', ar: '(−1) + (−2) + (+10) = +13', truth: false, code: 'somme', why: '(−3) + (+10) = +7.' },
  ],
  ensemble: {
    intro: 'Calculons ensemble :', expr: '(+9) + (−14) + (+3) + (−5)',
    steps: [
      { type: 'num', q: 'A. Total des positifs : (+9) + (+3) = …', ans: 12, traps: [[6, 'diff']], hint: 'Même signe.' },
      { type: 'num', q: 'B. Total des négatifs : (−14) + (−5) = …', ans: -19, traps: [[-9, 'diff'], [19, 'signe']], hint: 'Même signe : 14 + 5, signe −.' },
      { type: 'num', q: 'C. (+12) + (−19) = …', ans: -7, traps: [[7, 'signe'], [31, 'somme'], [-31, 'somme']], hint: '19 − 12, signe du plus loin de zéro.' },
    ],
  },
  practice: {
    prompt: 'Calcule la somme. Écris le résultat avec son signe.', newLabel: 'Nouvelle somme',
    levels: [
      { label: 'Niveau 1 · Trois termes', make(R) {
        return retry(R => mkL([nz(R, -15, 15), nz(R, -15, 15), nz(R, -15, 15)], 'Positifs ensemble, négatifs ensemble.'), R);
      } },
      { label: 'Niveau 2 · Cinq termes, avec des opposés', make(R) {
        return retry(R => { const o = R.int(2, 12), l = [nz(R, -20, 20), o, nz(R, -20, 20), -o, nz(R, -20, 20)];
          for (let i = l.length - 1; i > 0; i--) { const j = R.int(0, i); [l[i], l[j]] = [l[j], l[i]]; }
          return mkL(l, `Repère les opposés : (+${o}) et (−${o}).`); }, R);
      } },
      { label: 'Niveau 3 · Avec des décimaux', make(R) {
        return retry(R => mkL([r1(nz(R, -90, 90) / 10), r1(nz(R, -90, 90) / 10), r1(nz(R, -90, 90) / 10), r1(nz(R, -90, 90) / 10)], 'Regroupe, puis aligne les virgules.'), R);
      } },
    ],
  },
  life: {
    q: 'Un ascenseur part du 2e étage, monte de 5, descend de 9, puis monte de 3. À quel étage arrive-t-il ? (le rez-de-chaussée est 0)',
    ar: 'مصعد ينطلق من الطابق 2، يصعد 5، ينزل 9، ثم يصعد 3. في أي طابق يصل؟ (الطابق الأرضي هو 0)',
    label: 'Étage', ans: 1, traps: [[19, 'somme'], [-1, 'signe'], [10, 'oubli']],
    hint: '(+2) + (+5) + (−9) + (+3).',
  },
  check: [
    { type: 'mcq', q: 'Pour calculer (+7) + (−4) + (−7), le plus rapide est de…', ar: 'لحساب (+7) + (−4) + (−7) الأسرع هو…', options: [['barrer (+7) et (−7)', ''], ['additionner 7 + 4 + 7', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Dans un jeu : +15, −20, +8, −3. Bilan ?', ar: 'في لعبة: +15، −20، +8، −3. الحصيلة؟', options: [['0', ''], ['+46', 'somme'], ['+23', 'oubli']] },
  ],
  pass: 4,
  challenge: { text: 'Calcule astucieusement : (−1) + (+2) + (−3) + (+4) + … + (−19) + (+20).', label: 'Somme', ans: 10,
    hint: 'Regroupe par deux : (−1) + (+2) = +1, et il y a 10 paires.' },
  summary: [
    { text: 'J’additionne trois relatifs.', from: ['p0', 'ret0'] },
    { text: 'Je repère et barre les opposés.', from: ['p1', 'c2'] },
    { text: 'Je calcule une somme de décimaux relatifs.', from: ['p2', 'c3'] },
    { text: 'Je regroupe positifs et négatifs.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
