/* TASK:BEGIN · the only block that changes from one task to another */
const sn = x => (x < 0 ? '−' : '') + nf(Math.abs(x), 6);           // −3,5
const sp = x => x < 0 ? `(${sn(x)})` : (x > 0 ? `(+${nf(x, 6)})` : '0');
const r1 = x => Math.round(x * 10) / 10;
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const KEYS = { ok: v => v, negatif: v => Math.abs(v), signe: v => -v };   // wrong ways: sizes without sign, sign ignored
function mkC(list, want, hint) {
  if (new Set(list).size < list.length) return null;
  const pick = mode => list.reduce((b, v) => (want === 'max' ? KEYS[mode](v) > KEYS[mode](b) : KEYS[mode](v) < KEYS[mode](b)) ? v : b);
  return numQ({ expr: list.map(sn).join('   ;   '), label: want === 'max' ? 'Le plus grand' : 'Le plus petit', text: want === 'max' ? 'Écris le plus grand de ces nombres.' : 'Écris le plus petit de ces nombres.',
    ans: pick('ok'), traps: [[pick('negatif'), 'negatif'], [pick('signe'), 'negatif']], hint });
}
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Les nombres relatifs',
    tache: 1, total: 3,
    title: 'Opposé, distance à zéro, comparer des relatifs',
    titleAr: 'المقابل، المسافة إلى الصفر، مقارنة الأعداد النسبية',
    objective: 'Trouver l’opposé et la distance à zéro d’un nombre relatif, et comparer des relatifs.',
    objectiveAr: 'إيجاد مقابل عدد نسبي ومسافته إلى الصفر، ومقارنة أعداد نسبية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    negatif: { fr: 'Entre deux négatifs, le plus grand est le plus proche de zéro : −2 > −9, même si 9 > 2.', ar: 'بين عددين سالبين، الأكبر هو الأقرب إلى الصفر: −2 > −9 رغم أن 9 > 2.' },
    signe: { fr: 'Un nombre négatif est toujours plus petit qu’un nombre positif : −100 < 1.', ar: 'العدد السالب دائمًا أصغر من العدد الموجب: −100 < 1.' },
    distance: { fr: 'La distance à zéro est toujours positive : celle de −7 est 7.', ar: 'المسافة إلى الصفر دائمًا موجبة: مسافة −7 هي 7.' },
    oppose: { fr: 'L’opposé change le signe : l’opposé de −4 est 4, celui de 4 est −4.', ar: 'المقابل يغيّر الإشارة: مقابل −4 هو 4، ومقابل 4 هو −4.' },
    zero: { fr: 'Zéro n’est ni positif ni négatif ; il est plus grand que tous les négatifs.', ar: 'الصفر ليس موجبًا ولا سالبًا، وهو أكبر من كل الأعداد السالبة.' },
  },
  keywords: [
    { fr: 'Nombre relatif', ar: 'عدد نسبي', def: 'Un nombre avec un signe + ou −.', ex: '−3 ; +5,2' },
    { fr: 'Droite graduée', ar: 'مستقيم مدرج', def: 'Une droite avec une origine 0 et une unité.', ex: '… −2 −1 0 1 2 …' },
    { fr: 'Abscisse', ar: 'أفصول', def: 'Le nombre qui repère un point sur la droite.', ex: 'A(−3)' },
    { fr: 'Opposé', ar: 'مقابل', def: 'Même distance à zéro, signe contraire.', ex: '−6 et 6' },
    { fr: 'Distance à zéro', ar: 'المسافة إلى الصفر', def: 'Le nombre sans son signe.', ex: 'celle de −6 est 6' },
    { fr: 'Ordre croissant', ar: 'ترتيب تصاعدي', def: 'Du plus petit au plus grand.', ex: '−5 < −1 < 2' },
  ],
  prepare: [
    { q: 'Quel nombre est entre −1 et 1 ?', ar: 'أي عدد بين −1 و 1؟', options: [['0', ''], ['−2', 'signe'], ['2', 'signe']] },
    { q: 'Il fait −3 °C le matin et 5 °C à midi. Quand fait-il le plus froid ?', ar: 'درجة الحرارة −3 °C صباحًا و 5 °C ظهرًا. متى يكون الجو أبرد؟', options: [['le matin', ''], ['à midi', 'signe']] },
    { q: 'Le point au milieu de −4 et 4 est…', ar: 'النقطة التي في منتصف −4 و 4 هي…', options: [['0', ''], ['−4', 'oppose'], ['8', 'distance']] },
  ],
  target: {
    task: 'Trouver l’opposé et la distance à zéro, comparer et ranger des relatifs.',
    ar: 'إيجاد المقابل والمسافة إلى الصفر، ومقارنة وترتيب أعداد نسبية.',
    criteria: ['Je regarde d’abord les signes.', 'Entre deux négatifs, je choisis le plus proche de zéro comme plus grand.', 'J’imagine la droite graduée : plus à droite = plus grand.'],
    method: ['Placer mentalement les nombres sur la droite graduée.', 'Un négatif est à gauche de zéro, un positif à droite.', 'Le plus grand est le plus à droite.', 'Vérifier les négatifs : plus loin de zéro = plus petit.'],
  },
  retiens: [
    { title: 'Opposé et distance à zéro', ar: 'المقابل والمسافة إلى الصفر', lines: ['L’opposé de 5 est −5, l’opposé de −5 est 5.', 'La distance à zéro de 5 et de −5 est 5.', 'Deux opposés sont à la même distance de zéro.'],
      check: { q: 'La distance à zéro de −12 est…', ar: 'المسافة إلى الصفر لـ −12 هي…', options: [['12', ''], ['−12', 'distance']] } },
    { title: 'Comparer', ar: 'المقارنة', lines: ['Sur la droite graduée, le plus grand est le plus à droite.', 'Un négatif est plus petit qu’un positif.', 'Deux négatifs : −8 < −3, car −8 est plus loin de zéro.'],
      check: { q: 'Quel est le plus grand : −6 ou −2 ?', ar: 'أيهما أكبر: −6 أم −2؟', options: [['−2', ''], ['−6', 'negatif']] },
      blanks: [
        { text: 'L’opposé de −9 est {0}.', answers: [0], code: 'oppose' },
        { text: '−5 est {0} −1.', answers: [2], code: 'negatif' },
        { text: '0 est {0} −7.', answers: [3], code: 'zero' },
      ],
      bank: ['9', '−9', 'plus petit que', 'plus grand que'] },
  ],
  example: {
    intro: 'Ranger dans l’ordre croissant :', expr: '−3,5   ;   2   ;   −7   ;   0',
    methods: [
      { name: 'La droite graduée', ar: 'المستقيم المدرج', steps: [
        { predict: { q: 'Quels nombres sont à gauche de zéro ?', options: [['−3,5 et −7', ''], ['2', 'signe']] }, op: 'signes', lines: ['négatifs : −3,5 ; −7   ·   zéro : 0   ·   positif : 2'], why: 'On sépare d’abord les signes.' },
        { predict: { q: 'Entre −3,5 et −7, le plus petit est…', options: [['−7, plus loin de zéro', ''], ['−3,5', 'negatif']] }, op: 'négatifs', lines: ['−7 < −3,5'], why: '−7 est plus à gauche sur la droite.' },
        { lines: ['−7 < −3,5 < 0 < 2'], why: 'De la gauche vers la droite de la droite graduée.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '−10 > −2, car 10 > 2.', ar: '−10 > −2 لأن 10 > 2.', truth: false, code: 'negatif', why: '−10 est plus loin de zéro, donc −10 < −2.' },
    { claim: 'La distance à zéro de −4,5 est 4,5.', ar: 'المسافة إلى الصفر لـ −4,5 هي 4,5.', truth: true, code: 'distance', why: 'on enlève le signe.' },
    { claim: '0 < −1', ar: '0 < −1', truth: false, code: 'zero', why: 'zéro est plus grand que tous les négatifs.' },
  ],
  ensemble: {
    intro: 'Trouvons ensemble le plus grand :', expr: '−1,5   ;   −4   ;   −0,5',
    steps: [
      { type: 'mcq', q: 'A. Ces nombres sont tous…', options: [['négatifs', ''], ['positifs', 'signe']] },
      { type: 'num', q: 'B. Le plus proche de zéro est…', ans: -0.5, traps: [[-4, 'negatif'], [0.5, 'distance']], hint: 'Regarde les distances : 1,5 ; 4 ; 0,5.' },
      { type: 'num', q: 'C. Le plus petit est…', ans: -4, traps: [[-0.5, 'negatif']], hint: 'Le plus loin de zéro, côté négatif.' },
    ],
  },
  practice: {
    prompt: 'Écris le nombre demandé (avec son signe).', newLabel: 'Nouvel exercice',
    levels: [
      { label: 'Niveau 1 · Opposé et distance à zéro', make(R) {
        const v = nz(R, -30, 30), k = R.pick(['opp', 'dist']);
        return k === 'opp' ? numQ({ expr: `l’opposé de ${sn(v)}`, label: 'Opposé', ans: -v, traps: [[v, 'oppose']], hint: 'Change le signe.' })
          : numQ({ expr: `la distance à zéro de ${sn(v)}`, label: 'Distance', ans: Math.abs(v), traps: [[-Math.abs(v), 'distance']], hint: 'Une distance est positive.' });
      } },
      { label: 'Niveau 2 · Le plus grand de deux', make(R) {
        return retry(R => { const a = R.int(1, 20), b = R.int(1, 20); if (a === b) return null; const s = R.int(0, 2);
          const list = s === 0 ? [-a, -b] : s === 1 ? [-a, b] : [-a, -b];
          return mkC(list, 'max', 'Le plus grand est le plus à droite sur la droite graduée.'); }, R);
      } },
      { label: 'Niveau 3 · Trois nombres avec des décimaux', make(R) {
        return retry(R => mkC([-r1(R.int(5, 95) / 10), -r1(R.int(5, 95) / 10), r1(R.int(-50, 50) / 10)], R.pick(['max', 'min']), 'Les signes d’abord, puis la distance à zéro.'), R);
      } },
    ],
  },
  life: {
    q: 'Trois villes un matin d’hiver : Ifrane −4 °C, Midelt −1,5 °C, Errachidia 3 °C. Quelle est la température la plus basse ?',
    ar: 'ثلاث مدن في صباح شتوي: إفران −4 °C، ميدلت −1,5 °C، الرشيدية 3 °C. ما أدنى درجة حرارة؟',
    label: 'La plus basse', unit: '°C', ans: -4, traps: [[-1.5, 'negatif'], [3, 'signe']],
    hint: 'La plus basse est la plus à gauche sur la droite graduée.',
  },
  check: [
    { type: 'mcq', q: 'Quel signe : −7 … −3 ?', ar: 'أي علامة: −7 … −3؟', options: [['<', ''], ['>', 'negatif'], ['=', 'distance']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Quel rangement est en ordre croissant ?', ar: 'أي ترتيب تصاعدي؟', options: [['−6 < −2 < 0 < 4', ''], ['−2 < −6 < 0 < 4', 'negatif'], ['0 < −2 < −6 < 4', 'zero']] },
  ],
  pass: 4,
  challenge: { text: 'Je suis un nombre négatif. Ma distance à zéro est le double de celle de −3,5. Qui suis-je ?', label: 'Nombre', ans: -7,
    hint: 'Distance de −3,5 : 3,5. Le double : 7. Et je suis négatif.' },
  summary: [
    { text: 'Je trouve l’opposé et la distance à zéro.', from: ['p0', 'ret0'] },
    { text: 'Je compare deux relatifs.', from: ['p1', 'c2'] },
    { text: 'Je compare des négatifs et des décimaux.', from: ['p2', 'c3'] },
    { text: 'Je range des relatifs.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
