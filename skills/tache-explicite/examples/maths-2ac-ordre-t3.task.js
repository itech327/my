/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const d1 = (R, lo, hi) => R.int(lo * 10, hi * 10) / 10;
const f = x => nf(x, 6);
// a < x < b and c < y < d: bounds of x + y, 2x + y, or 2(x + y)
function mkS(kind, a, b, c, d, ask, hint) {
  let lo, hi; const traps = [];
  if (kind === 'sum') { lo = a + c; hi = b + d; traps.push([ask === 'm' ? a + d : b + c, 'croise']); }
  if (kind === 'lin') { lo = 2 * a + c; hi = 2 * b + d; traps.push([ask === 'm' ? a + c : b + d, 'multi'], [ask === 'm' ? 2 * a + d : 2 * b + c, 'croise']); }
  if (kind === 'per') { lo = 2 * (a + c); hi = 2 * (b + d); traps.push([ask === 'm' ? a + c : b + d, 'perimetre'], [ask === 'm' ? 2 * a + c : 2 * b + d, 'multi']); }
  const name = { sum: 'x + y', lin: '2x + y', per: '2(x + y)' }[kind];
  return numQ({ expr: `${f(a)} < x < ${f(b)}   et   ${f(c)} < y < ${f(d)}\ndonc   m < ${name} < M`, label: ask, ans: r2(ask === 'm' ? lo : hi), traps: traps.map(([v, k]) => [r2(v), k]), hint });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Encadrement',
    tache: 3, total: 3,
    title: 'Encadrer une somme et un périmètre',
    titleAr: 'تأطير مجموع ومحيط',
    objective: 'À partir d’encadrements de x et de y, encadrer x + y, 2x + y et un périmètre 2(x + y).',
    objectiveAr: 'انطلاقًا من تأطيري x و y، تأطير x + y و 2x + y والمحيط 2(x + y).',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    croise: { fr: 'On additionne petit avec petit et grand avec grand : a + c < x + y < b + d.', ar: 'نجمع الصغير مع الصغير والكبير مع الكبير: a + c < x + y < b + d.' },
    multi: { fr: 'Pour 2x, on multiplie les deux bornes de x par 2 avant d’additionner.', ar: 'في 2x نضرب حدي x في 2 قبل الجمع.' },
    perimetre: { fr: 'Le périmètre d’un rectangle est 2(L + l) : on multiplie l’encadrement de L + l par 2.', ar: 'محيط المستطيل 2(L + l): نضرب تأطير L + l في 2.' },
    amplitude: { fr: 'L’amplitude d’un encadrement est M − m.', ar: 'سعة التأطير هي M − m.' },
    virgule: { fr: 'Aligne les virgules : 3,4 + 2,75 = 6,15.', ar: 'ضع الفواصل تحت بعضها: 3,4 + 2,75 = 6,15.' },
  },
  keywords: [
    { fr: 'Encadrement', ar: 'تأطير', def: 'm < A < M.', ex: '3 < x < 4' },
    { fr: 'Valeur approchée', ar: 'قيمة مقربة', def: 'Une borne de l’encadrement.', ex: '3,1 pour π' },
    { fr: 'Additionner deux encadrements', ar: 'جمع تأطيرين', def: 'Membre à membre.', ex: 'a + c < x + y < b + d' },
    { fr: 'Multiplier par 2', ar: 'الضرب في 2', def: 'Les deux bornes.', ex: '6 < 2x < 8' },
    { fr: 'Périmètre', ar: 'محيط', def: '2(L + l) pour un rectangle.', ex: '2(5 + 3) = 16' },
    { fr: 'Amplitude', ar: 'سعة', def: 'M − m.', ex: '4 − 3 = 1' },
  ],
  prepare: [
    { q: '3,4 + 2,75 = ?', ar: '3,4 + 2,75 = ؟', options: [['6,15', ''], ['5,79', 'virgule']] },
    { q: 'Si 2 < x < 3, alors 2x est entre…', ar: 'إذا كان 2 < x < 3 فإن 2x بين…', options: [['4 et 6', ''], ['2 et 3', 'multi']] },
    { q: 'Périmètre d’un rectangle 6 cm × 4 cm ?', ar: 'محيط مستطيل 6 cm × 4 cm؟', options: [['20 cm', ''], ['10 cm', 'perimetre'], ['24 cm', 'perimetre']] },
  ],
  target: {
    task: 'Encadrer une somme, une expression 2x + y et un périmètre.',
    ar: 'تأطير مجموع وتعبير 2x + y ومحيط.',
    criteria: ['J’additionne membre à membre : petit + petit, grand + grand.', 'Je multiplie d’abord les bornes si besoin.', 'Pour un périmètre, je multiplie par 2 l’encadrement de L + l.'],
    method: ['Écrire les encadrements l’un sous l’autre.', 'Multiplier si un coefficient apparaît.', 'Additionner membre à membre.', 'Calculer l’amplitude.'],
  },
  retiens: [
    { title: 'Somme', ar: 'المجموع', lines: ['a < x < b et c < y < d ⇒ a + c < x + y < b + d.', '3,1 < x < 3,2 et 1,4 < y < 1,5 ⇒ 4,5 < x + y < 4,7.', 'L’amplitude est 0,2.'],
      check: { q: '2 < x < 3 et 5 < y < 6 : x + y est entre…', ar: '2 < x < 3 و 5 < y < 6: x + y بين…', options: [['7 et 9', ''], ['8 et 8', 'croise']] } },
    { title: 'Périmètre', ar: 'المحيط', lines: ['Un rectangle : 4,2 < L < 4,3 et 2,5 < l < 2,6.', '6,7 < L + l < 6,9.', '13,4 < P < 13,8.'],
      check: { q: '3 < L < 4 et 1 < l < 2 : le périmètre est entre…', ar: '3 < L < 4 و 1 < l < 2: المحيط بين…', options: [['8 et 12', ''], ['4 et 6', 'perimetre']] },
      blanks: [
        { text: 'Pour encadrer x + y, j’additionne {0}.', answers: [0], code: 'croise' },
        { text: 'Si 1 < x < 2, alors {0} < 2x < 4.', answers: [2], code: 'multi' },
        { text: 'L’amplitude de 4,5 < A < 4,7 est {0}.', answers: [4], code: 'amplitude' },
      ],
      bank: ['petit avec petit, grand avec grand', 'petit avec grand', '2', '1', '0,2', '9,2'] },
  ],
  example: {
    intro: 'On sait que 5,3 < x < 5,4 et 2,1 < y < 2,2. Encadrer :', expr: '2x + y',
    methods: [
      { name: 'Multiplier puis additionner', ar: 'الضرب ثم الجمع', steps: [
        { predict: { q: 'Encadrement de 2x ?', options: [['10,6 < 2x < 10,8', ''], ['5,3 < 2x < 5,4', 'multi']] }, op: '× 2', lines: ['10,6 < 2x < 10,8'], why: 'On multiplie les deux bornes.' },
        { predict: { q: 'Borne inférieure de 2x + y ?', options: [['10,6 + 2,1 = 12,7', ''], ['10,6 + 2,2 = 12,8', 'croise']] }, op: '+', lines: ['12,7 < 2x + y < 13'], why: 'Petit + petit, grand + grand.' },
        { lines: ['12,7 < 2x + y < 13'], why: 'Amplitude : 0,3.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '1 < x < 2 et 3 < y < 4 ⇒ 5 < x + y < 5.', ar: '1 < x < 2 و 3 < y < 4 ⇒ 5 < x + y < 5.', truth: false, code: 'croise', why: '4 < x + y < 6.' },
    { claim: '2 < x < 3 ⇒ 4 < 2x < 6.', ar: '2 < x < 3 ⇒ 4 < 2x < 6.', truth: true, code: 'multi', why: 'on multiplie par 2.' },
    { claim: '3 < L + l < 4 ⇒ 3 < P < 4.', ar: '3 < L + l < 4 ⇒ 3 < P < 4.', truth: false, code: 'perimetre', why: 'P = 2(L + l) : 6 < P < 8.' },
  ],
  ensemble: {
    intro: 'On sait que 7,5 < L < 7,6 et 4,2 < l < 4,3. Encadrons le périmètre :', expr: 'P = 2(L + l)',
    steps: [
      { type: 'num', q: 'A. Borne inférieure de L + l : …', ans: 11.7, traps: [[11.8, 'croise']], hint: '7,5 + 4,2.' },
      { type: 'num', q: 'B. Borne supérieure de L + l : …', ans: 11.9, traps: [[11.8, 'croise']], hint: '7,6 + 4,3.' },
      { type: 'num', q: 'C. Borne inférieure de P : …', ans: 23.4, traps: [[11.7, 'perimetre']], hint: '2 × 11,7.' },
    ],
  },
  practice: {
    prompt: 'Donne la borne demandée.', newLabel: 'Nouvel encadrement',
    levels: [
      { label: 'Niveau 1 · x + y', make(R) { const a = d1(R, 0.5, 9), c = d1(R, 0.5, 9), e = R.pick([0.1, 0.2, 0.5, 1]); return mkS('sum', a, r2(a + e), c, r2(c + e), R.pick(['m', 'M']), 'Petit + petit, grand + grand.'); } },
      { label: 'Niveau 2 · 2x + y', make(R) { const a = d1(R, 0.5, 9), c = d1(R, 0.5, 9), e = R.pick([0.1, 0.2, 0.5]); return mkS('lin', a, r2(a + e), c, r2(c + e), R.pick(['m', 'M']), 'Multiplie l’encadrement de x par 2.'); } },
      { label: 'Niveau 3 · Périmètre', make(R) { const a = d1(R, 2, 9), c = d1(R, 0.5, 5), e = R.pick([0.1, 0.2, 0.5]); return mkS('per', a, r2(a + e), c, r2(c + e), R.pick(['m', 'M']), 'Encadre L + l, puis multiplie par 2.'); } },
    ],
  },
  life: {
    q: 'Une table mesure entre 1,8 m et 1,9 m de long et entre 0,8 m et 0,9 m de large. Quel est son périmètre minimal, en m ?',
    ar: 'طول طاولة بين 1,8 m و 1,9 m وعرضها بين 0,8 m و 0,9 m. ما أصغر محيط لها بالمتر؟',
    label: 'Périmètre minimal', unit: 'm', ans: 5.2, traps: [[2.6, 'perimetre'], [5.4, 'croise']],
    hint: '2 × (1,8 + 0,8).',
  },
  check: [
    { type: 'mcq', q: '4 < x < 5 et 1 < y < 2 : x + y est entre…', ar: '4 < x < 5 و 1 < y < 2: x + y بين…', options: [['5 et 7', ''], ['6 et 6', 'croise'], ['3 et 4', 'multi']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’amplitude de 12,7 < A < 13 est…', ar: 'سعة 12,7 < A < 13 هي…', options: [['0,3', ''], ['25,7', 'amplitude']] },
  ],
  pass: 4,
  challenge: { text: 'On sait que 3,1 < π < 3,2. Un cercle a pour rayon 5 cm. Son périmètre 2πr est au plus de combien de cm ?', label: 'M', unit: 'cm', ans: 32,
    hint: '2 × 5 × 3,2.' },
  summary: [
    { text: 'J’encadre une somme.', from: ['p0', 'ret0'] },
    { text: 'J’encadre 2x + y.', from: ['p1', 'c2'] },
    { text: 'J’encadre un périmètre.', from: ['p2', 'c3'] },
    { text: 'Je calcule l’amplitude.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
