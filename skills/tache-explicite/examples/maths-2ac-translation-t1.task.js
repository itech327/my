/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Vecteurs et translation',
    tache: 1, total: 3,
    title: 'Ce que conserve une translation',
    titleAr: 'ما تحافظ عليه الإزاحة',
    objective: 'Une translation conserve les longueurs, les angles, les aires et le parallélisme.',
    objectiveAr: 'الإزاحة تحافظ على الأطوال والزوايا والمساحات والتوازي.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    conserve: { fr: 'La translation fait GLISSER la figure : la figure image a les mêmes mesures.', ar: 'الإزاحة تزلق الشكل: الشكل الصورة له نفس القياسات.' },
    ajoute: { fr: 'On n’ajoute pas la longueur du vecteur aux longueurs de la figure.', ar: 'لا نضيف طول المتجهة إلى أطوال الشكل.' },
    double: { fr: 'L’image n’est ni agrandie ni réduite.', ar: 'الصورة ليست مكبرة ولا مصغرة.' },
    vecteur: { fr: 'Chaque point se déplace du vecteur : AA′ = BB′ = longueur du vecteur.', ar: 'كل نقطة تنتقل بالمتجهة: AA′ = BB′ = طول المتجهة.' },
  },
  keywords: [
    { fr: 'Vecteur', ar: 'متجهة', def: 'Direction, sens, longueur.', ex: 'u, AB' },
    { fr: 'Translation', ar: 'إزاحة', def: 'Glissement selon un vecteur.', ex: '' },
    { fr: 'Image', ar: 'صورة', def: 'A′ est l’image de A.', ex: '' },
    { fr: 'Conservation', ar: 'المحافظة', def: 'Longueurs, angles, aires, parallélisme.', ex: '' },
    { fr: 'Figure image', ar: 'الشكل الصورة', def: 'Superposable à la figure.', ex: '' },
    { fr: 'AA′ = BB′', ar: 'AA′ = BB′', def: 'Tous les points bougent pareil.', ex: '' },
  ],
  prepare: [
    { q: 'Un triangle glisse sans tourner. Ses côtés…', ar: 'مثلث ينزلق دون أن يدور. أضلاعه…', options: [['gardent leur longueur', ''], ['doublent', 'double']] },
    { q: 'AB = 5 cm, vecteur de 3 cm. A′B′ = ?', ar: 'AB = 5 cm ومتجهة طولها 3 cm. A′B′ = ؟', options: [['5 cm', ''], ['8 cm', 'ajoute']] },
    { q: 'AA′ = 4 cm. BB′ = ?', ar: 'AA′ = 4 cm. BB′ = ؟', options: [['4 cm', ''], ['on ne sait pas', 'vecteur']] },
  ],
  target: {
    task: 'Donner une mesure de la figure image par une translation.',
    ar: 'إعطاء قياس في الشكل الصورة بإزاحة.',
    criteria: ['Je reconnais la translation.', 'J’utilise la conservation (longueur, angle, aire).', 'Je n’ajoute pas la longueur du vecteur.'],
    method: ['A′B′ = AB.', 'Angle image = angle.', 'Aire image = aire.', 'AA′ = BB′ = CC′ = longueur du vecteur.'],
  },
  retiens: [
    { title: 'Conservation', ar: 'المحافظة', lines: ['Triangle ABC : AB = 6, Â = 40°, aire 12 cm².', 'Image A′B′C′ : A′B′ = 6, Â′ = 40°, aire 12 cm².', 'Seule la position change.'],
      check: { q: 'Périmètre de ABC 18 cm. Périmètre de l’image ?', ar: 'محيط ABC هو 18 cm. محيط الصورة؟', options: [['18 cm', ''], ['36 cm', 'double']] } },
    { title: 'Le déplacement', ar: 'الانتقال', lines: ['Vecteur de longueur 5 cm.', 'AA′ = BB′ = CC′ = 5 cm.', 'Les segments [AA′], [BB′] sont parallèles et de même sens.'],
      check: { q: 'CC′ = 7 cm. AA′ = ?', ar: 'CC′ = 7 cm. AA′ = ؟', options: [['7 cm', ''], ['14 cm', 'vecteur']] },
      blanks: [
        { text: 'Une translation conserve les {0}.', answers: [0], code: 'conserve' },
        { text: 'A′B′ = AB, on n’{0} pas la longueur du vecteur.', answers: [2], code: 'ajoute' },
        { text: 'AA′ = BB′ = la longueur du {0}.', answers: [4], code: 'vecteur' },
      ],
      bank: ['longueurs', 'positions', 'ajoute', 'enlève', 'vecteur', 'segment'] },
  ],
  example: {
    intro: 'Le rectangle ABCD (6 cm × 4 cm) a pour image A′B′C′D′ par la translation de vecteur u (longueur 9 cm). Calculer :', expr: 'A′B′, l’aire de A′B′C′D′ et AA′',
    methods: [
      { name: 'Conservation', ar: 'المحافظة', steps: [
        { predict: { q: 'A′B′ = ?', options: [['6 cm', ''], ['15 cm', 'ajoute']] }, op: 'longueur', lines: ['A′B′ = 6 cm'], why: '' },
        { predict: { q: 'Aire de l’image = ?', options: [['24 cm²', ''], ['48 cm²', 'double']] }, op: 'aire', lines: ['Aire = 24 cm²'], why: '' },
        { lines: ['AA′ = 9 cm'], why: 'Longueur du vecteur.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Par translation, un angle de 35° devient 70°.', ar: 'بالإزاحة زاوية 35° تصبح 70°.', truth: false, code: 'double', why: 'il reste 35°.' },
    { claim: 'L’image d’une droite parallèle à (d) est parallèle à (d).', ar: 'صورة مستقيم مواز لـ (d) موازية لـ (d).', truth: true, code: 'conserve', why: '' },
    { claim: 'AB = 4, vecteur 2 : A′B′ = 6.', ar: 'AB = 4 والمتجهة 2: A′B′ = 6.', truth: false, code: 'ajoute', why: 'A′B′ = 4.' },
  ],
  ensemble: {
    intro: 'Cercle de centre O, rayon 3,5 cm, translaté de 10 cm.', expr: 'r = 3,5 · vecteur 10',
    steps: [
      { type: 'num', q: 'A. Rayon de l’image = …', ans: 3.5, traps: [[13.5, 'ajoute'], [7, 'double']], hint: '' },
      { type: 'num', q: 'B. OO′ = …', ans: 10, traps: [[3.5, 'vecteur']], hint: '' },
      { type: 'num', q: 'C. Périmètre de l’image (π ≈ 3,14) = …', ans: 21.98, traps: [[43.96, 'double']], hint: '2 × 3,14 × 3,5.' },
    ],
  },
  practice: {
    prompt: 'Une figure est transformée par une translation. Calcule.', newLabel: 'Nouvelle figure',
    levels: [
      { label: 'Niveau 1 · Une longueur', make(R) { const a = R.int(2, 20), v = R.int(2, 15); if (a === v) return this.make(R);
        return numQ({ text: `AB = ${a} cm ; vecteur de longueur ${v} cm. A′B′ = ?`, label: 'A′B′', unit: 'cm', ans: a, traps: [[a + v, 'ajoute'], [2 * a, 'double'], [v, 'vecteur']].filter(t => t[0] !== a), hint: 'Conservée.' }); } },
      { label: 'Niveau 2 · Un angle ou une aire', make(R) { const k = R.int(0, 1), x = k ? R.int(20, 160) : R.int(5, 80), v = R.int(2, 15);
        return numQ({ text: k ? `Â = ${x}° ; vecteur ${v} cm. Â′ = ?` : `Aire de la figure : ${x} cm² ; vecteur ${v} cm. Aire de l’image ?`, label: k ? 'Â′' : 'Aire', unit: k ? '°' : 'cm²', ans: x, traps: [[x + v, 'ajoute'], [2 * x, 'double']].filter(t => t[0] !== x), hint: 'Conservé.' }); } },
      { label: 'Niveau 3 · Déplacement d’un point', make(R) { const v = r2(R.int(20, 150) / 10), a = R.int(2, 12); if (a === v) return this.make(R);
        return numQ({ text: `AA′ = ${N(v)} cm et AB = ${a} cm. Calcule BB′.`, label: 'BB′', unit: 'cm', ans: v, traps: [[a, 'vecteur'], [r2(a + v), 'ajoute']].filter(t => t[0] !== v), hint: 'Même vecteur.' }); } },
    ],
  },
  life: {
    q: 'Sur un tapis roulant, une valise de 70 cm de long avance de 3 m. Quelle est la longueur de la valise à l’arrivée, en cm ?',
    ar: 'على بساط متحرك، حقيبة طولها 70 cm تتقدم 3 m. ما طول الحقيبة عند الوصول بالسنتيمتر؟',
    label: 'Longueur', unit: 'cm', ans: 70, traps: [[370, 'ajoute'], [300, 'vecteur']],
    hint: 'La translation conserve les longueurs.',
  },
  check: [
    { type: 'mcq', q: 'Une translation conserve…', ar: 'الإزاحة تحافظ على…', options: [['les longueurs et les angles', ''], ['seulement les angles', 'conserve']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'L’image d’un carré de côté 4 par translation est…', ar: 'صورة مربع ضلعه 4 بإزاحة هي…', options: [['un carré de côté 4', ''], ['un carré de côté 8', 'double']] },
  ],
  pass: 4,
  challenge: { text: 'Un triangle de périmètre 27 cm est translaté deux fois de suite (vecteurs de 5 cm puis 8 cm). Périmètre de l’image finale ?', label: 'Périmètre', unit: 'cm', ans: 27,
    hint: 'Chaque translation conserve les longueurs.' },
  summary: [
    { text: 'Je sais que la longueur est conservée.', from: ['p0', 'ret0'] },
    { text: 'Je sais que angles et aires sont conservés.', from: ['p1', 'c2'] },
    { text: 'Je sais que tous les points bougent du vecteur.', from: ['p2', 'c3'] },
    { text: 'Je n’ajoute pas le vecteur aux mesures.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
