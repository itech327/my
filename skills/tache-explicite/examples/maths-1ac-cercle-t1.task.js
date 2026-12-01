/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 1re année collège · Le cercle',
    tache: 1, total: 3,
    title: 'Rayon, diamètre et corde',
    titleAr: 'الشعاع والقطر والوتر',
    objective: 'Passer du rayon au diamètre et reconnaître les éléments d’un cercle.',
    objectiveAr: 'المرور من الشعاع إلى القطر والتعرف على عناصر الدائرة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    double: { fr: 'Le diamètre est le DOUBLE du rayon : D = 2 × r.', ar: 'القطر ضعف الشعاع: D = 2 × r.' },
    moitie: { fr: 'Le rayon est la MOITIÉ du diamètre : r = D ÷ 2.', ar: 'الشعاع نصف القطر: r = D ÷ 2.' },
    corde: { fr: 'Une corde joint deux points du cercle ; le diamètre est la plus longue corde (il passe par le centre).', ar: 'الوتر يصل بين نقطتين من الدائرة؛ القطر أطول وتر (يمر من المركز).' },
    distance: { fr: 'Tous les points du cercle sont à la même distance r du centre.', ar: 'كل نقط الدائرة على نفس المسافة r من المركز.' },
  },
  keywords: [
    { fr: 'Cercle', ar: 'دائرة', def: 'Points à la même distance du centre.', ex: 'C(O ; 3 cm)' },
    { fr: 'Centre', ar: 'المركز', def: 'Le point O.', ex: '' },
    { fr: 'Rayon', ar: 'الشعاع', def: 'Distance du centre à un point du cercle.', ex: 'r = 3 cm' },
    { fr: 'Diamètre', ar: 'القطر', def: 'Corde passant par le centre : D = 2r.', ex: 'D = 6 cm' },
    { fr: 'Corde', ar: 'وتر', def: 'Segment joignant deux points du cercle.', ex: '' },
    { fr: 'Disque', ar: 'قرص', def: 'Le cercle et son intérieur.', ex: '' },
  ],
  prepare: [
    { q: '2 × 3,5 = ?', ar: '2 × 3,5 = ؟', options: [['7', ''], ['5,5', 'double']] },
    { q: '9 ÷ 2 = ?', ar: '9 ÷ 2 = ؟', options: [['4,5', ''], ['18', 'moitie']] },
    { q: 'Le diamètre passe par…', ar: 'القطر يمر من…', options: [['le centre', ''], ['n’importe quel point', 'corde']] },
  ],
  target: {
    task: 'Utiliser rayon, diamètre et distance au centre.',
    ar: 'استعمال الشعاع والقطر والمسافة إلى المركز.',
    criteria: ['Je repère si on donne le rayon ou le diamètre.', 'D = 2r, r = D ÷ 2.', 'Un point est sur le cercle si sa distance au centre vaut r.'],
    method: ['Lire la donnée.', 'Doubler ou diviser par 2.', 'Comparer une distance au rayon.', 'Écrire l’unité.'],
  },
  retiens: [
    { title: 'Rayon et diamètre', ar: 'الشعاع والقطر', lines: ['r = 4 cm : D = 8 cm.', 'D = 15 cm : r = 7,5 cm.', 'Le diamètre est la plus longue corde.'],
      check: { q: 'D = 11 cm. r = ?', ar: 'D = 11 cm. r = ؟', options: [['5,5 cm', ''], ['22 cm', 'moitie']] } },
    { title: 'Sur le cercle ?', ar: 'على الدائرة؟', lines: ['Cercle de centre O, rayon 5 cm.', 'OA = 5 : A est sur le cercle.', 'OB = 3 : B est à l’intérieur ; OC = 7 : C est à l’extérieur.'],
      check: { q: 'Rayon 6 cm, OM = 6 cm. M est…', ar: 'الشعاع 6 cm و OM = 6 cm. M…', options: [['sur le cercle', ''], ['à l’intérieur', 'distance']] },
      blanks: [
        { text: 'Le diamètre vaut {0} fois le rayon.', answers: [0], code: 'double' },
        { text: 'Le rayon vaut la {0} du diamètre.', answers: [2], code: 'moitie' },
        { text: 'La plus longue corde est le {0}.', answers: [4], code: 'corde' },
      ],
      bank: ['2', '3', 'moitié', 'double', 'diamètre', 'rayon'] },
  ],
  example: {
    intro: 'Une roue de vélo a un diamètre de 66 cm. Calculer :', expr: 'son rayon',
    methods: [
      { name: 'r = D ÷ 2', ar: 'r = D ÷ 2', steps: [
        { predict: { q: 'r = ?', options: [['33 cm', ''], ['132 cm', 'moitie']] }, op: '÷ 2', lines: ['r = 66 ÷ 2 = 33 cm'], why: '' },
        { lines: ['r = 33 cm'], why: 'Le rayon est plus petit que le diamètre.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'r = 6 cm, donc D = 3 cm.', ar: 'r = 6 cm إذن D = 3 cm.', truth: false, code: 'double', why: 'D = 12 cm.' },
    { claim: 'Une corde de 10 cm dans un cercle de rayon 4 cm est impossible.', ar: 'وتر طوله 10 cm في دائرة شعاعها 4 cm مستحيل.', truth: true, code: 'corde', why: 'la plus longue corde mesure 8 cm.' },
    { claim: 'Rayon 5, OA = 4 : A est sur le cercle.', ar: 'الشعاع 5 و OA = 4: A على الدائرة.', truth: false, code: 'distance', why: 'A est à l’intérieur.' },
  ],
  ensemble: {
    intro: 'Un rond-point a un diamètre de 24 m.', expr: 'D = 24 m',
    steps: [
      { type: 'num', q: 'A. Rayon = …', ans: 12, traps: [[48, 'moitie']], hint: '24 ÷ 2.' },
      { type: 'num', q: 'B. Plus longue corde = …', ans: 24, traps: [[12, 'corde']], hint: 'Le diamètre.' },
      { type: 'mcq', q: 'C. Un lampadaire à 12 m du centre est…', options: [['sur le cercle', ''], ['à l’extérieur', 'distance']] },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau cercle',
    levels: [
      { label: 'Niveau 1 · Diamètre', make(R) { const r = R.pick([R.int(1, 30), r2(R.int(5, 150) / 10)]);
        return numQ({ text: `Rayon : ${N(r)} cm. Calcule le diamètre.`, label: 'D', unit: 'cm', ans: r2(2 * r), traps: [[r2(r / 2), 'double']], hint: `2 × ${N(r)}.` }); } },
      { label: 'Niveau 2 · Rayon', make(R) { const d = R.int(3, 60);
        return numQ({ text: `Diamètre : ${d} cm. Calcule le rayon.`, label: 'r', unit: 'cm', ans: d / 2, traps: [[2 * d, 'moitie'], [d - 2, 'moitie']].filter(t => t[0] !== d / 2), hint: `${d} ÷ 2.` }); } },
      { label: 'Niveau 3 · Plus longue corde', make(R) { const r = R.int(2, 25);
        return numQ({ text: `Cercle de rayon ${r} cm. Quelle est la longueur de la plus longue corde ?`, label: 'Corde', unit: 'cm', ans: 2 * r, traps: [[r, 'corde'], [r / 2, 'double']], hint: 'C’est le diamètre.' }); } },
    ],
  },
  life: {
    q: 'Une pizza a un rayon de 16 cm. Quelle est la longueur de la plus grande découpe droite qui passe par son centre, en cm ?',
    ar: 'بيتزا شعاعها 16 cm. ما طول أكبر قطع مستقيم يمر من مركزها بالسنتيمتر؟',
    label: 'Longueur', unit: 'cm', ans: 32, traps: [[16, 'corde'], [8, 'double']],
    hint: 'Le diamètre.',
  },
  check: [
    { type: 'mcq', q: 'r = 2,5 cm. D = ?', ar: 'r = 2,5 cm. D = ؟', options: [['5 cm', ''], ['1,25 cm', 'double']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Cercle de centre O et de rayon 4. OP = 6. P est…', ar: 'دائرة مركزها O وشعاعها 4. OP = 6. P…', options: [['à l’extérieur', ''], ['sur le cercle', 'distance']] },
  ],
  pass: 4,
  challenge: { text: 'Deux cercles de même centre ont des rayons de 3 cm et 8 cm. Quelle est la largeur de l’anneau entre eux ?', label: 'Largeur', unit: 'cm', ans: 5,
    hint: '8 − 3.' },
  summary: [
    { text: 'Je calcule un diamètre.', from: ['p0', 'ret0'] },
    { text: 'Je calcule un rayon.', from: ['p1', 'c2'] },
    { text: 'Je connais la plus longue corde.', from: ['p2', 'c3'] },
    { text: 'Je situe un point par rapport au cercle.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
