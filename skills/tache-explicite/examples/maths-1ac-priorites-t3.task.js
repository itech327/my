/* TASK:BEGIN · the only block that changes from one task to another */
// decimals kept as written ('5,08'): the wrong ways of comparing read the digits, not the value
const val = s => +s.replace(',', '.');
const parts = s => { const [i, d = ''] = s.split(','); return { i: +i, d }; };
const KEYS = {
  ok: s => [val(s)],
  longueur: s => { const p = parts(s); return [p.i, +(p.d || 0)]; },                    // « 3,12 > 3,9 car 12 > 9 »
  zero: s => { const p = parts(s); return [p.i, +('0.' + (p.d.replace(/^0+/, '') || 0))]; }, // « 5,08 se lit 5,8 »
  entiere: s => [+(parts(s).d || 0)],                                                    // the integer part forgotten
};
const cmp = (a, b) => { for (let k = 0; k < Math.max(a.length, b.length); k++) { const d = (a[k] || 0) - (b[k] || 0); if (d) return d; } return 0; };
const pickBy = (list, mode, want) => list.reduce((best, s) => { const c = cmp(KEYS[mode](s), KEYS[mode](best)); return (want === 'max' ? c > 0 : c < 0) ? s : best; });
function mkC(list, want, R) {
  list = list.slice().sort(() => R.int(0, 1) - 0.5);
  const ans = val(pickBy(list, 'ok', want));
  return numQ({ expr: list.join('   ;   '), ans, label: want === 'max' ? 'Le plus grand' : 'Le plus petit',
    text: want === 'max' ? 'Écris le plus grand de ces nombres.' : 'Écris le plus petit de ces nombres.',
    traps: ['longueur', 'zero', 'entiere'].map(m => [val(pickBy(list, m, want)), m]),
    hint: 'Compare d’abord les parties entières, puis les dixièmes, puis les centièmes. Tu peux ajouter des zéros pour avoir autant de chiffres.' });
}

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Calcul avec entiers et décimaux',
    tache: 3, total: 3,
    title: 'Comparer et ranger des nombres décimaux',
    titleAr: 'مقارنة وترتيب أعداد عشرية',
    objective: 'Dire lequel de plusieurs décimaux est le plus grand ou le plus petit, en comparant rang par rang.',
    objectiveAr: 'تحديد أكبر أو أصغر عدد من بين أعداد عشرية، بالمقارنة مرتبة بمرتبة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    longueur: { fr: 'Un décimal n’est pas plus grand parce qu’il a plus de chiffres après la virgule. 3,9 = 3,90 et 90 centièmes > 12 centièmes : 3,9 > 3,12.', ar: 'العدد العشري لا يكون أكبر لأن له أرقامًا أكثر بعد الفاصلة. 3,9 = 3,90 و 90 جزءًا من مئة أكبر من 12: إذن 3,9 > 3,12.' },
    zero: { fr: 'Le zéro juste après la virgule compte : 5,08 a 0 dixième, 5,8 en a 8. Donc 5,08 < 5,8.', ar: 'الصفر بعد الفاصلة مباشرة له قيمة: 5,08 فيه 0 عشر، و 5,8 فيه 8 أعشار. إذن 5,08 < 5,8.' },
    entiere: { fr: 'On compare d’abord les parties entières. 9,987 < 12,1 car 9 < 12, quels que soient les chiffres après la virgule.', ar: 'نقارن أولًا الأجزاء الصحيحة. 9,987 < 12,1 لأن 9 < 12، مهما كانت الأرقام بعد الفاصلة.' },
    rang: { fr: 'Revois les rangs : après la virgule viennent les dixièmes, puis les centièmes, puis les millièmes.', ar: 'راجع المراتب: بعد الفاصلة الأعشار، ثم الأجزاء من مئة، ثم الأجزاء من ألف.' },
    egal: { fr: 'Un zéro à la fin de la partie décimale ne change pas le nombre : 2,5 = 2,50 = 2,500.', ar: 'الصفر في آخر الجزء العشري لا يغيّر العدد: 2,5 = 2,50 = 2,500.' },
  },
  keywords: [
    { fr: 'Comparer', ar: 'قارن', def: 'Dire lequel est le plus grand, ou s’ils sont égaux.', ex: '4,7 > 4,65' },
    { fr: 'Ranger', ar: 'رتّب', def: 'Écrire des nombres du plus petit au plus grand, ou l’inverse.', ex: '1,2 < 1,25 < 1,3' },
    { fr: 'Ordre croissant', ar: 'ترتيب تصاعدي', def: 'Du plus petit au plus grand.', ex: '0,5 < 2 < 2,1' },
    { fr: 'Ordre décroissant', ar: 'ترتيب تنازلي', def: 'Du plus grand au plus petit.', ex: '2,1 > 2 > 0,5' },
    { fr: 'Partie entière', ar: 'الجزء الصحيح', def: 'Ce qui est avant la virgule.', ex: '17 dans 17,04' },
    { fr: 'Partie décimale', ar: 'الجزء العشري', def: 'Ce qui est après la virgule.', ex: '04 dans 17,04' },
  ],
  prepare: [
    { q: 'Dans 7,305, quel est le chiffre des dixièmes ?', ar: 'في 7,305 ما هو رقم الأعشار؟', options: [['3', ''], ['0', 'rang'], ['5', 'rang']] },
    { q: '2,5 et 2,50 sont…', ar: '2,5 و 2,50 هما…', options: [['égaux', ''], ['différents : 2,50 est plus grand', 'egal']] },
    { q: '0,7 c’est combien de centièmes ?', ar: '0,7 كم جزءًا من مئة؟', options: [['70', ''], ['7', 'rang'], ['700', 'rang']] },
  ],
  target: {
    task: 'Comparer deux décimaux, et trouver le plus grand ou le plus petit de plusieurs décimaux.',
    ar: 'مقارنة عددين عشريين، وإيجاد أكبر أو أصغر عدد من بين عدة أعداد عشرية.',
    criteria: ['Je compare d’abord les parties entières.', 'Puis je compare rang par rang : dixièmes, centièmes, millièmes.', 'Je ne me laisse pas tromper par le nombre de chiffres.'],
    method: ['Comparer les parties entières.', 'Si elles sont égales, écrire les décimaux avec autant de chiffres (ajouter des zéros).', 'Comparer les dixièmes, puis les centièmes…', 'Écrire la réponse avec < ou >.'],
  },
  retiens: [
    { title: 'Comparer rang par rang', ar: 'المقارنة مرتبة بمرتبة', lines: ['La plus grande partie entière donne le plus grand nombre.', 'Parties entières égales : on compare les dixièmes, puis les centièmes, puis les millièmes.', 'Le premier rang différent décide.'],
      check: { q: 'Quel est le plus grand : 6,4 ou 6,38 ?', ar: 'أيهما أكبر: 6,4 أم 6,38؟', options: [['6,4', ''], ['6,38', 'longueur']] } },
    { title: 'Ajouter des zéros pour comparer', ar: 'إضافة أصفار للمقارنة', lines: ['Un zéro à la fin de la partie décimale ne change rien : 6,4 = 6,40.', 'Avec le même nombre de chiffres, on compare comme des entiers : 640 centièmes > 638 centièmes.', 'Un zéro juste après la virgule, lui, compte : 4,05 < 4,5.'],
      check: { q: 'Quel est le plus petit : 4,05 ou 4,5 ?', ar: 'أيهما أصغر: 4,05 أم 4,5؟', options: [['4,05', ''], ['4,5', 'zero']] },
      blanks: [
        { text: 'Pour comparer 12,3 et 9,87, je regarde d’abord {0}.', answers: [0], code: 'entiere' },
        { text: '7,2 et 7,20 sont {0}.', answers: [2], code: 'egal' },
        { text: '3,9 est {0} 3,12.', answers: [3], code: 'longueur' },
      ],
      bank: ['les parties entières', 'le nombre de chiffres', 'égaux', 'plus grand que', 'plus petit que'] },
  ],
  example: {
    intro: 'Comparer :', expr: '8,6   et   8,57',
    methods: [
      { name: 'Rang par rang', ar: 'مرتبة بمرتبة', steps: [
        { op: 'entiers', lines: ['8 et 8 : égaux'], why: 'Les parties entières ne décident pas : on regarde après la virgule.' },
        { predict: { q: 'Que fait-on pour comparer facilement ?', options: [['écrire 8,60 et 8,57', ''], ['comparer 6 et 57', 'longueur']] }, op: 'zéros', lines: ['8,6 = 8,60', '8,60   et   8,57'], why: 'Avec deux chiffres chacun, on compare des centièmes.' },
        { predict: { q: 'Les dixièmes : 6 et 5. Donc…', options: [['8,6 est plus grand', ''], ['8,57 est plus grand', 'longueur']] }, op: 'dixièmes', lines: ['6 dixièmes > 5 dixièmes'], why: 'Le premier rang différent décide.' },
        { lines: ['8,6 > 8,57'], why: 'Et pourtant 8,57 a plus de chiffres : le nombre de chiffres ne compte pas.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '3,12 > 3,9 car 12 > 9', ar: '3,12 > 3,9 لأن 12 > 9', truth: false, code: 'longueur', why: '3,9 = 3,90 : 90 centièmes > 12 centièmes, donc 3,9 > 3,12.' },
    { claim: '4,05 < 4,5', ar: '4,05 < 4,5', truth: true, code: 'zero', why: '0 dixième contre 5 dixièmes.' },
    { claim: '1,999 > 2', ar: '1,999 > 2', truth: false, code: 'entiere', why: 'la partie entière 1 est plus petite que 2 : 1,999 < 2.' },
  ],
  ensemble: {
    intro: 'Rangeons ensemble ces trois nombres :', expr: '5,3   ;   5,03   ;   5,29',
    steps: [
      { type: 'mcq', q: 'A. Les parties entières…', options: [['sont toutes égales à 5 : on regarde les décimales', ''], ['décident : 5,29 est le plus grand', 'longueur']] },
      { type: 'num', q: 'B. Le plus petit est…', ans: 5.03, traps: [[5.3, 'zero']], hint: '5,30 ; 5,03 ; 5,29 : compare les dixièmes 3, 0 et 2.' },
      { type: 'num', q: 'C. Le plus grand est…', ans: 5.3, traps: [[5.29, 'longueur']], hint: '5,30 et 5,29 : 30 centièmes > 29 centièmes.' },
    ],
  },
  practice: {
    prompt: 'Écris le nombre demandé.', newLabel: 'Nouvelle série',
    levels: [
      { label: 'Niveau 1 · Le plus grand de deux', make(R) {
        const n = R.int(1, 20), d = R.int(2, 9);
        return mkC([`${n},${d}`, `${n},${d - 1}${R.int(1, 9)}`], 'max', R);
      } },
      { label: 'Niveau 2 · Le plus petit de trois', make(R) {
        const n = R.int(1, 20), x = R.int(2, 8);
        return mkC([`${n},${x}`, `${n},${x - 1}${R.int(5, 9)}`, `${n},${x}${R.int(1, 9)}`], 'min', R);
      } },
      { label: 'Niveau 3 · Le plus grand de trois', make(R) {
        const n = R.int(3, 15), a = R.int(1, 4);
        return mkC([`${n},${a}`, `${n - 1},${R.int(500, 999)}`, `${n},0${R.int(a + 1, 9)}`], 'max', R);
      } },
    ],
  },
  life: {
    q: 'Au saut en longueur, Salma saute 3,4 m, Yassine 3,38 m et Nour 3,09 m. Quelle est la plus grande distance ?',
    ar: 'في القفز الطويل قفزت سلمى 3,4 m وياسين 3,38 m ونور 3,09 m. ما أطول مسافة؟',
    label: 'Plus grande distance', unit: 'm', ans: 3.4, traps: [[3.38, 'longueur'], [3.09, 'zero']],
    hint: 'Écris 3,40 ; 3,38 ; 3,09 et compare les centièmes.',
  },
  check: [
    { type: 'mcq', q: 'Quel signe mettre : 0,8 … 0,75 ?', ar: 'أي علامة نضع: 0,8 … 0,75؟', options: [['>', ''], ['<', 'longueur'], ['=', 'egal']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel rangement est en ordre croissant ?', ar: 'أي ترتيب تصاعدي؟', options: [['2,06 < 2,4 < 2,45', ''], ['2,4 < 2,06 < 2,45', 'zero'], ['2,4 < 2,45 < 2,06', 'longueur']] },
  ],
  pass: 4,
  challenge: { text: 'Quel est le plus petit nombre à deux chiffres après la virgule qui est plus grand que 7,98 ?', label: 'Réponse', ans: 7.99,
    hint: 'Avec deux chiffres après la virgule, on avance d’un centième.' },
  summary: [
    { text: 'Je compare d’abord les parties entières.', from: ['p2', 'att2'] },
    { text: 'Je compare rang par rang, sans me fier au nombre de chiffres.', from: ['p0', 'ret0'] },
    { text: 'Je sais qu’un zéro après la virgule compte.', from: ['p1', 'c2'] },
    { text: 'Je range des décimaux.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
