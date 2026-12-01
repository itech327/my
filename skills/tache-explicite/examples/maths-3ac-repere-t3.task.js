/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => (v < 0 ? '−' : '') + String(Math.abs(v)).replace('.', ',');
const P = (n, x, y) => `${n}(${N(x)} ; ${N(y)})`;

const TASK = {
  meta: {
    kicker: 'Mathématiques · 3e année collège · Repère dans le plan',
    tache: 3, total: 3,
    title: 'L’équation réduite d’une droite',
    titleAr: 'المعادلة المختصرة لمستقيم',
    objective: 'Trouver y = mx + p d’une droite passant par deux points, et reconnaître des droites parallèles.',
    objectiveAr: 'إيجاد y = mx + p لمستقيم يمر من نقطتين، والتعرف على المستقيمات المتوازية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    pente: { fr: 'm = (y_B − y_A) ÷ (x_B − x_A) : les y en haut, les x en bas.', ar: 'm = (y_B − y_A) ÷ (x_B − x_A): الأراتيب في الأعلى والأفاصيل في الأسفل.' },
    p: { fr: 'p = y_A − m × x_A, après avoir trouvé m.', ar: 'p = y_A − m × x_A بعد إيجاد m.' },
    parallele: { fr: 'Deux droites sont parallèles si elles ont le même coefficient directeur m.', ar: 'يكون مستقيمان متوازيين إذا كان لهما نفس المعامل الموجه m.' },
    signe: { fr: 'Attention aux signes dans les différences.', ar: 'انتبه للإشارات في الفروق.' },
    appartient: { fr: 'Un point appartient à la droite si ses coordonnées vérifient y = mx + p.', ar: 'تنتمي نقطة إلى المستقيم إذا حققت إحداثياتها y = mx + p.' },
  },
  keywords: [
    { fr: 'Équation réduite', ar: 'المعادلة المختصرة', def: 'y = mx + p.', ex: 'y = 2x − 1' },
    { fr: 'Coefficient directeur m', ar: 'المعامل الموجه m', def: 'La pente.', ex: 'm = 2' },
    { fr: 'Ordonnée à l’origine p', ar: 'الأرتوب عند الأصل p', def: 'y quand x = 0.', ex: 'p = −1' },
    { fr: 'Droites parallèles', ar: 'مستقيمان متوازيان', def: 'Même m.', ex: 'y = 3x + 1 et y = 3x − 4' },
    { fr: 'Appartenance', ar: 'الانتماء', def: 'Vérifier y = mx + p.', ex: '' },
    { fr: 'Droites perpendiculaires', ar: 'مستقيمان متعامدان', def: 'm × m′ = −1.', ex: '2 et −0,5' },
  ],
  prepare: [
    { q: '(9 − 3) ÷ (4 − 1) = ?', ar: '(9 − 3) ÷ (4 − 1) = ؟', options: [['2', ''], ['0,5', 'pente']] },
    { q: '5 − 2 × 3 = ?', ar: '5 − 2 × 3 = ؟', options: [['−1', ''], ['9', 'p']] },
    { q: 'y = 4x − 1 et y = 4x + 7 sont…', ar: 'y = 4x − 1 و y = 4x + 7…', options: [['parallèles', ''], ['sécantes', 'parallele']] },
  ],
  target: {
    task: 'Déterminer l’équation réduite d’une droite passant par deux points.',
    ar: 'تحديد المعادلة المختصرة لمستقيم يمر من نقطتين.',
    criteria: ['Je calcule m avec les deux points.', 'Je calcule p avec un point.', 'Je vérifie avec l’autre point.'],
    method: ['m = (y_B − y_A) ÷ (x_B − x_A).', 'p = y_A − m × x_A.', 'Écrire y = mx + p.', 'Vérifier : y_B = m × x_B + p ?'],
  },
  retiens: [
    { title: 'm puis p', ar: 'm ثم p', lines: ['A(1 ; 3), B(4 ; 9).', 'm = 6 ÷ 3 = 2 ; p = 3 − 2 × 1 = 1.', 'y = 2x + 1. Vérif : 2 × 4 + 1 = 9 ✓.'],
      check: { q: 'A(0 ; −2), B(2 ; 4). m = ?', ar: 'A(0 ; −2) و B(2 ; 4). m = ؟', options: [['3', ''], ['1/3', 'pente'], ['1', 'signe']] } },
    { title: 'Parallèles', ar: 'التوازي', lines: ['(D) : y = −2x + 5.', 'Une droite parallèle a m = −2.', 'Exemple : y = −2x + 1.'],
      check: { q: 'Parallèle à y = 0,5x − 3 :', ar: 'موازٍ لـ y = 0,5x − 3:', options: [['y = 0,5x + 2', ''], ['y = 2x − 3', 'parallele'], ['y = −3x + 0,5', 'parallele']] },
      blanks: [
        { text: 'm = (différence des {0}) ÷ (différence des x).', answers: [0], code: 'pente' },
        { text: 'p = y_A {0} m × x_A.', answers: [3], code: 'p' },
        { text: 'Deux droites parallèles ont le même {0}.', answers: [4], code: 'parallele' },
      ],
      bank: ['y', 'x', '+', '−', 'm', 'p'] },
  ],
  example: {
    intro: 'Droite passant par A(−2 ; 7) et B(3 ; −3). Déterminer :', expr: 'y = mx + p',
    methods: [
      { name: 'm puis p', ar: 'm ثم p', steps: [
        { predict: { q: 'm = ?', options: [['(−3 − 7) ÷ (3 − (−2)) = −2', ''], ['(3 + 2) ÷ (−3 − 7) = −0,5', 'pente'], ['(−3 − 7) ÷ (3 − 2) = −10', 'signe']] }, op: 'm', lines: ['m = −10 ÷ 5 = −2'], why: '' },
        { predict: { q: 'p = 7 − (−2) × (−2) = ?', options: [['3', ''], ['11', 'signe']] }, op: 'p', lines: ['p = 7 − 4 = 3'], why: '' },
        { lines: ['y = −2x + 3. Vérif : −6 + 3 = −3 ✓'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'y = 3x + 2 passe par (1 ; 5).', ar: 'y = 3x + 2 يمر من (1 ; 5).', truth: true, code: 'appartient', why: '3 × 1 + 2 = 5.' },
    { claim: 'A(1 ; 2), B(3 ; 8) : m = 1/3.', ar: 'A(1 ; 2) و B(3 ; 8): m = 1/3.', truth: false, code: 'pente', why: 'm = 6 ÷ 2 = 3.' },
    { claim: 'y = 2x + 1 et y = x + 2 sont parallèles.', ar: 'y = 2x + 1 و y = x + 2 متوازيان.', truth: false, code: 'parallele', why: 'm différents : 2 et 1.' },
  ],
  ensemble: {
    intro: 'Droite passant par A(2 ; 1) et B(6 ; 3).', expr: 'A(2 ; 1) · B(6 ; 3)',
    steps: [
      { type: 'num', q: 'A. m = …', ans: 0.5, traps: [[2, 'pente']], hint: '2 ÷ 4.' },
      { type: 'num', q: 'B. p = …', ans: 0, traps: [[2, 'p'], [1, 'p']], hint: '1 − 0,5 × 2.' },
      { type: 'mcq', q: 'C. L’équation :', options: [['y = 0,5x', ''], ['y = 2x', 'pente']] },
    ],
  },
  practice: {
    prompt: 'Calcule la valeur demandée.', newLabel: 'Nouvelle droite',
    levels: [
      { label: 'Niveau 1 · Coefficient directeur', make(R) { const m = R.pick([-3, -2, -1, 2, 3, 4, 0.5, -0.5]), p = R.int(-6, 6), x1 = R.int(-5, 3), x2 = x1 + R.pick([2, 4]);
        const y1 = m * x1 + p, y2 = m * x2 + p;
        return numQ({ text: `${P('A', x1, y1)} et ${P('B', x2, y2)}. Calcule m.`, label: 'm', ans: m, traps: [[r2((x2 - x1) / (y2 - y1)), 'pente'], [-m, 'signe']].filter(t => t[0] !== m), hint: `(${N(y2)} − ${y1 < 0 ? '(' + N(y1) + ')' : N(y1)}) ÷ ${x2 - x1}.` }); } },
      { label: 'Niveau 2 · Ordonnée à l’origine', make(R) { const m = R.pick([-3, -2, 2, 3, 4]), p = R.int(-8, 8), x = R.int(-4, 5); if (!x || !p) return this.make(R);
        const y = m * x + p;
        return numQ({ text: `y = ${N(m)}x + p passe par ${P('A', x, y)}. Calcule p.`, label: 'p', ans: p, traps: [[y + m * x, 'p'], [y, 'p'], [-p, 'signe']].filter(t => t[0] !== p), hint: `p = ${N(y)} − ${N(m)} × ${x < 0 ? '(' + N(x) + ')' : N(x)}.` }); } },
      { label: 'Niveau 3 · Ordonnée d’un point', make(R) { const m = R.pick([-3, -2, 2, 3]), p = R.int(-6, 6), x1 = R.int(-3, 1), x2 = x1 + 2, x3 = R.int(-5, 6); if ([x1, x2, 0].includes(x3)) return this.make(R);
        const y1 = m * x1 + p, y2 = m * x2 + p;
        return numQ({ text: `La droite (AB) passe par ${P('A', x1, y1)} et ${P('B', x2, y2)}. Quelle est l’ordonnée de son point d’abscisse ${N(x3)} ?`, label: 'y', ans: m * x3 + p, traps: [[r2(x3 * 2 / (y2 - y1) + p), 'pente'], [m * x3, 'p'], [-m * x3 + p, 'signe']].filter(t => t[0] !== m * x3 + p), hint: `m = ${N(m)}, puis p.` }); } },
    ],
  },
  life: {
    q: 'Une piste de ski descend en ligne droite de A(0 ; 120) à B(400 ; 40) (en m). Quel est son coefficient directeur ?',
    ar: 'مسار تزلج ينزل في خط مستقيم من A(0 ; 120) إلى B(400 ; 40) (بالمتر). ما معامله الموجه؟',
    label: 'm', ans: -0.2, traps: [[0.2, 'signe'], [-5, 'pente']],
    hint: '(40 − 120) ÷ 400.',
  },
  check: [
    { type: 'mcq', q: 'La droite y = −x + 4 passe par…', ar: 'المستقيم y = −x + 4 يمر من…', options: [['(1 ; 3)', ''], ['(1 ; 5)', 'appartient'], ['(−1 ; 3)', 'signe']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Parallèle à y = 3x − 2 passant par (0 ; 5) :', ar: 'موازٍ لـ y = 3x − 2 ويمر من (0 ; 5):', options: [['y = 3x + 5', ''], ['y = 5x − 2', 'parallele']] },
  ],
  pass: 4,
  challenge: { text: 'La droite (D) est parallèle à y = 2x + 7 et passe par A(3 ; 1). Calcule son ordonnée à l’origine p.', label: 'p', ans: -5,
    hint: 'm = 2, puis p = 1 − 2 × 3.' },
  summary: [
    { text: 'Je calcule m.', from: ['p0', 'ret0'] },
    { text: 'Je calcule p.', from: ['p1', 'c2'] },
    { text: 'J’utilise l’équation pour trouver un point.', from: ['p2', 'c3'] },
    { text: 'Je reconnais des droites parallèles.', from: ['c4', 'blanks'] },
  ],
};
/* TASK:END */
