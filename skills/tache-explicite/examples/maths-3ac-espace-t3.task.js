/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const PI = 3.14;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Géométrie dans l’espace',
    tache: 3, total: 3,
    title: 'Section d’une pyramide ou d’un cône',
    titleAr: 'مقطع هرم أو مخروط',
    objective: 'Un plan parallèle à la base coupe une petite pyramide (ou un petit cône) réduction de la grande, de rapport k = h′ ÷ h.',
    objectiveAr: 'مستوى مواز للقاعدة يقطع هرمًا (أو مخروطًا) صغيرًا هو تصغير للكبير بنسبة k = h′ ÷ h.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    rapport: { fr: 'k = hauteur de la PETITE ÷ hauteur de la GRANDE (k < 1).', ar: 'k = ارتفاع الصغير ÷ ارتفاع الكبير (k < 1).' },
    cube: { fr: 'Le volume de la petite pyramide = k³ × volume de la grande.', ar: 'حجم الهرم الصغير = k³ × حجم الكبير.' },
    hauteur: { fr: 'La hauteur de la petite pyramide se mesure depuis le SOMMET, pas depuis la base.', ar: 'ارتفاع الهرم الصغير يقاس من الرأس وليس من القاعدة.' },
    tronc: { fr: 'Volume du tronc = grand volume − petit volume.', ar: 'حجم الجذع = الحجم الكبير − الحجم الصغير.' },
  },
  keywords: [
    { fr: 'Section', ar: 'مقطع', def: 'Intersection avec un plan.', ex: '' },
    { fr: 'Plan parallèle à la base', ar: 'مستوى مواز للقاعدة', def: 'La section est une réduction de la base.', ex: '' },
    { fr: 'Petite pyramide', ar: 'الهرم الصغير', def: 'Entre le sommet et la section.', ex: '' },
    { fr: 'Tronc', ar: 'الجذع', def: 'Partie entre la section et la base.', ex: '' },
    { fr: 'k = h′ ÷ h', ar: 'k = h′ ÷ h', def: 'Rapport de réduction.', ex: '' },
    { fr: 'k³', ar: 'k³', def: 'Pour les volumes.', ex: '' },
  ],
  prepare: [
    { q: '4 ÷ 12 = ?', ar: '4 ÷ 12 = ؟', options: [['1/3', ''], ['3', 'rapport']] },
    { q: '(1/3)³ = ?', ar: '(1/3)³ = ؟', options: [['1/27', ''], ['1/9', 'cube']] },
    { q: '810 − 30 = ?', ar: '810 − 30 = ؟', options: [['780', ''], ['840', 'tronc']] },
  ],
  target: {
    task: 'Calculer le volume d’une petite pyramide ou d’un tronc obtenu par section.',
    ar: 'حساب حجم هرم صغير أو جذع ناتج عن مقطع.',
    criteria: ['Je repère la hauteur de la petite pyramide (depuis le sommet).', 'k = h′ ÷ h.', 'V′ = k³ × V ; tronc = V − V′.'],
    method: ['h′ = distance sommet-section.', 'k = h′ ÷ h.', 'V′ = k³ × V.', 'Tronc = V − V′.'],
  },
  retiens: [
    { title: 'La petite pyramide', ar: 'الهرم الصغير', lines: ['Grande pyramide : h = 12, V = 270.', 'Section à 4 du sommet : k = 4 ÷ 12 = 1/3.', 'V′ = 270 ÷ 27 = 10.'],
      check: { q: 'h = 10, section à 5 du sommet, V = 400. V′ = ?', ar: 'h = 10 والمقطع على بعد 5 من الرأس و V = 400. V′ = ؟', options: [['50', ''], ['200', 'cube'], ['100', 'cube']] } },
    { title: 'Le tronc', ar: 'الجذع', lines: ['V = 270, V′ = 10.', 'Tronc = 270 − 10 = 260.', 'Attention : section à 4 de la BASE donne h′ = 8.'],
      check: { q: 'h = 9, section à 3 au-dessus de la base. k = ?', ar: 'h = 9 والمقطع على ارتفاع 3 فوق القاعدة. k = ؟', options: [['2/3', ''], ['1/3', 'hauteur']] },
      blanks: [
        { text: 'k = hauteur de la petite ÷ hauteur de la {0}.', answers: [0], code: 'rapport' },
        { text: 'V′ = {0} × V.', answers: [2], code: 'cube' },
        { text: 'Tronc = V {0} V′.', answers: [5], code: 'tronc' },
      ],
      bank: ['grande', 'petite', 'k³', 'k²', '+', '−'] },
  ],
  example: {
    intro: 'Un cône de hauteur 15 cm et de volume 600 cm³ est coupé par un plan parallèle à la base, à 5 cm du sommet. Calculer :', expr: 'le volume du petit cône et du tronc',
    methods: [
      { name: 'k³', ar: 'k³', steps: [
        { predict: { q: 'k = ?', options: [['1/3', ''], ['3', 'rapport'], ['2/3', 'hauteur']] }, op: 'k', lines: ['k = 5 ÷ 15 = 1/3'], why: '' },
        { predict: { q: 'V′ = ?', options: [['600 ÷ 27 ≈ 22,22', ''], ['200', 'cube']] }, op: 'k³', lines: ['V′ ≈ 22,22 cm³'], why: '' },
        { lines: ['Tronc ≈ 600 − 22,22 = 577,78 cm³'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'k = 0,5 : V′ = V ÷ 2.', ar: 'k = 0,5: V′ = V ÷ 2.', truth: false, code: 'cube', why: 'V ÷ 8.' },
    { claim: 'h = 20, section à 15 du sommet : k = 0,75.', ar: 'h = 20 والمقطع على 15 من الرأس: k = 0,75.', truth: true, code: 'rapport', why: '' },
    { claim: 'h = 20, section à 5 au-dessus de la base : k = 0,25.', ar: 'h = 20 والمقطع على 5 فوق القاعدة: k = 0,25.', truth: false, code: 'hauteur', why: 'h′ = 15, k = 0,75.' },
  ],
  ensemble: {
    intro: 'Pyramide : h = 16 cm, V = 512 cm³. Section à 8 cm du sommet.', expr: 'h = 16 · h′ = 8 · V = 512',
    steps: [
      { type: 'num', q: 'A. k = …', ans: 0.5, traps: [[2, 'rapport']], hint: '8 ÷ 16.' },
      { type: 'num', q: 'B. V′ = …', ans: 64, traps: [[256, 'cube'], [128, 'cube']], hint: '512 × 0,125.' },
      { type: 'num', q: 'C. Tronc = …', ans: 448, traps: [[576, 'tronc']], hint: '512 − 64.' },
    ],
  },
  practice: {
    prompt: 'Section parallèle à la base. Calcule.', newLabel: 'Nouvelle section',
    levels: [
      { label: 'Niveau 1 · Le rapport k', make(R) { const h = R.pick([10, 12, 15, 20, 24, 30]), f = R.pick([0.25, 0.5, 0.75, 0.2, 0.4]); const hp = r2(h * f); if (!Number.isInteger(hp * 10)) return this.make(R);
        return numQ({ text: `Hauteur totale ${h} cm ; section à ${N(hp)} cm du sommet. k = ?`, label: 'k', ans: f, traps: [[r2(h / hp), 'rapport'], [r2(1 - f), 'hauteur']].filter(t => t[0] !== f), hint: `${N(hp)} ÷ ${h}.` }); } },
      { label: 'Niveau 2 · Petit volume', make(R) { const k = R.pick([0.5, 0.25, 0.2]), v = R.int(1, 20) * (k === 0.25 ? 64 : k === 0.2 ? 125 : 8);
        return numQ({ text: `Rapport k = ${N(k)}, grand volume ${v} cm³. Volume de la petite pyramide ?`, label: 'V′', unit: 'cm³', ans: r2(v * k ** 3), traps: [[r2(v * k), 'cube'], [r2(v * k * k), 'cube']], hint: `k³ = ${N(r2(k ** 3 * 1000) / 1000)}.` }); } },
      { label: 'Niveau 3 · Volume du tronc', make(R) { const h = R.pick([6, 9, 12]), hp = h / 3, v = R.int(1, 20) * 27;
        const vp = v / 27;
        return numQ({ text: `Hauteur ${h} cm, section à ${hp} cm du sommet, grand volume ${v} cm³. Volume du tronc ?`, label: 'Tronc', unit: 'cm³', ans: v - vp, traps: [[vp, 'tronc'], [v - v / 3, 'cube'], [v + vp, 'tronc']], hint: `V′ = ${v} ÷ 27.` }); } },
    ],
  },
  life: {
    q: 'Un abat-jour est un tronc de cône : grand cône de hauteur 30 cm et volume 8 100 cm³, coupé à 10 cm du sommet. Volume de l’abat-jour (tronc), en cm³ ?',
    ar: 'غطاء مصباح جذع مخروط: مخروط كبير ارتفاعه 30 cm وحجمه 8 100 cm³ مقطوع على بعد 10 cm من الرأس. حجم الغطاء (الجذع) بـ cm³؟',
    label: 'V', unit: 'cm³', ans: 7800, traps: [[300, 'tronc'], [5400, 'cube']],
    hint: 'k = 1/3 ; V′ = 8 100 ÷ 27 = 300.',
  },
  check: [
    { type: 'mcq', q: 'Le petit cône est…', ar: 'المخروط الصغير…', options: [['une réduction du grand', ''], ['un agrandissement du grand', 'rapport']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'k = 1/2 : V′ = …', ar: 'k = 1/2: V′ = …', options: [['V ÷ 8', ''], ['V ÷ 2', 'cube'], ['V ÷ 4', 'cube']] },
  ],
  pass: 4,
  challenge: { text: 'Une pyramide de volume 1 000 cm³ est coupée ; la petite pyramide a un volume de 8 cm³. Rapport k ?', label: 'k', ans: 0.2,
    hint: 'k³ = 8 ÷ 1 000.' },
  summary: [
    { text: 'Je calcule k.', from: ['p0', 'ret0'] },
    { text: 'Je calcule le petit volume.', from: ['p1', 'c2'] },
    { text: 'Je calcule le tronc.', from: ['p2', 'c3'] },
    { text: 'Je mesure depuis le sommet.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
