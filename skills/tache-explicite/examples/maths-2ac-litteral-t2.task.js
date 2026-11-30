/* TASK:BEGIN · the only block that changes from one task to another */
function poly(terms) {
  return terms.map(([c, v], i) => {
    if (typeof c === 'string') return (i ? ' + ' : '') + c + v;
    const s = c < 0 ? (i ? ' − ' : '−') : (i ? ' + ' : ''), a = Math.abs(c);
    return s + (a === 1 && v ? '' : a) + v;
  }).join('');
}
const nz = (R, a, b) => { let v; do v = R.int(a, b); while (!v); return v; };
const retry = (make, R) => { for (;;) { const q = make(R); if (q && q.traps.length) return q; } };

const TASK = {
  meta: {
    kicker: 'Mathématiques · 2e année collège · Calcul littéral',
    tache: 2, total: 3,
    title: 'Réduire une expression',
    titleAr: 'تبسيط تعبير',
    objective: 'Regrouper les termes semblables (en x², en x, constants) d’une expression, avec leurs signes.',
    objectiveAr: 'تجميع الحدود المتشابهة (بـ x² وبـ x والثابتة) في تعبير، مع إشاراتها.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Textes et valeurs originaux.'
  },
  misconceptions: {
    melange: { fr: 'On n’additionne pas des x avec des nombres : 3x + 5 reste 3x + 5, ce n’est pas 8x.', ar: 'لا نجمع x مع الأعداد: 3x + 5 يبقى 3x + 5 وليس 8x.' },
    degre: { fr: 'x² et x ne sont pas semblables : 2x² + 3x ne se réduit pas en 5x² ni en 5x.', ar: 'x² و x ليسا متشابهين: 2x² + 3x لا يُبسَّط إلى 5x² ولا إلى 5x.' },
    signe: { fr: 'Chaque terme garde le signe qui est devant lui : 5x − 8x = −3x.', ar: 'كل حد يحتفظ بالإشارة التي أمامه: 5x − 8x = −3x.' },
    paren: { fr: 'Un signe − devant une parenthèse change tous les signes : −(2x − 3) = −2x + 3.', ar: 'إشارة − أمام قوس تغيّر كل الإشارات: −(2x − 3) = −2x + 3.' },
    coef: { fr: 'x tout seul vaut 1x : x + 4x = 5x.', ar: 'x وحده يساوي 1x: x + 4x = 5x.' },
  },
  keywords: [
    { fr: 'Réduire', ar: 'تبسيط', def: 'Écrire avec le moins de termes possible.', ex: '2x + 3x = 5x' },
    { fr: 'Termes semblables', ar: 'حدود متشابهة', def: 'Même partie littérale : x avec x, x² avec x².', ex: '4x et −x' },
    { fr: 'Partie littérale', ar: 'الجزء الحرفي', def: 'La lettre et son exposant.', ex: 'x² dans 3x²' },
    { fr: 'Coefficient', ar: 'معامل', def: 'Le nombre devant.', ex: '−7 dans −7x' },
    { fr: 'Terme constant', ar: 'حد ثابت', def: 'Un nombre seul.', ex: '+4' },
    { fr: 'Supprimer des parenthèses', ar: 'حذف الأقواس', def: 'Avec + on garde les signes, avec − on les change.', ex: '−(x − 1) = −x + 1' },
  ],
  prepare: [
    { q: '5 − 9 = ?', ar: '5 − 9 = ؟', options: [['−4', ''], ['4', 'signe'], ['−14', 'signe']] },
    { q: 'x + x = ?', ar: 'x + x = ؟', options: [['2x', ''], ['x²', 'degre']] },
    { q: 'Le coefficient de −x est…', ar: 'معامل −x هو…', options: [['−1', ''], ['0', 'coef'], ['1', 'signe']] },
  ],
  target: {
    task: 'Réduire une expression littérale.',
    ar: 'تبسيط تعبير حرفي.',
    criteria: ['Je repère les familles : x², x, nombres.', 'J’additionne les coefficients d’une même famille, avec leurs signes.', 'Je ne mélange jamais deux familles.'],
    method: ['Supprimer les parenthèses (attention au −).', 'Souligner chaque famille d’une couleur.', 'Additionner les coefficients de chaque famille.', 'Écrire le résultat : x², puis x, puis le nombre.'],
  },
  retiens: [
    { title: 'Termes semblables', ar: 'الحدود المتشابهة', lines: ['3x + 5x = 8x ; 7x − 9x = −2x.', 'x² + 4x² = 5x².', '3x + 5 ne se réduit pas.'],
      check: { q: '4x + 3 − x + 6 = ?', ar: '4x + 3 − x + 6 = ؟', options: [['3x + 9', ''], ['12x', 'melange'], ['4x + 9', 'coef']] } },
    { title: 'Parenthèses', ar: 'الأقواس', lines: ['+(a − b) = a − b : on garde les signes.', '−(a − b) = −a + b : on les change tous.', '5x − (2x − 4) = 5x − 2x + 4 = 3x + 4.'],
      check: { q: '6 − (x + 2) = ?', ar: '6 − (x + 2) = ؟', options: [['4 − x', ''], ['8 − x', 'paren'], ['4 + x', 'paren']] },
      blanks: [
        { text: '2x² + 3x = {0}.', answers: [0], code: 'degre' },
        { text: '−(3x − 1) = {0}.', answers: [2], code: 'paren' },
        { text: 'x + 6x = {0}.', answers: [4], code: 'coef' },
      ],
      bank: ['2x² + 3x, on ne peut pas réduire', '5x³', '−3x + 1', '−3x − 1', '7x', '6x²'] },
  ],
  example: {
    intro: 'Réduire :', expr: '4x² − 3x + 7 − x² + 5x − 9',
    methods: [
      { name: 'Par familles', ar: 'حسب العائلات', steps: [
        { predict: { q: 'Les termes en x² ?', options: [['4x² et −x²', ''], ['4x² et −3x', 'degre']] }, op: 'x²', lines: ['4x² − x² = 3x²'], why: '4 − 1 = 3.' },
        { predict: { q: '−3x + 5x = ?', options: [['2x', ''], ['−8x', 'signe'], ['8x', 'signe']] }, op: 'x', lines: ['−3x + 5x = 2x'], why: 'Chaque coefficient avec son signe.' },
        { op: 'nombres', lines: ['7 − 9 = −2'], why: 'Les constantes ensemble.' },
        { lines: ['4x² − 3x + 7 − x² + 5x − 9 = 3x² + 2x − 2'], why: 'Vérification avec x = 1 : 4 − 3 + 7 − 1 + 5 − 9 = 3 et 3 + 2 − 2 = 3.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '2x + 3 = 5x', ar: '2x + 3 = 5x', truth: false, code: 'melange', why: 'un nombre ne s’additionne pas à des x.' },
    { claim: '7x − 10x = −3x', ar: '7x − 10x = −3x', truth: true, code: 'signe', why: '7 − 10 = −3.' },
    { claim: '9 − (x − 4) = 5 − x', ar: '9 − (x − 4) = 5 − x', truth: false, code: 'paren', why: '−(x − 4) = −x + 4 : 13 − x.' },
  ],
  ensemble: {
    intro: 'Réduisons ensemble :', expr: '2x − 5 − (3x − 8)',
    steps: [
      { type: 'mcq', q: 'A. On supprime la parenthèse :', options: [['2x − 5 − 3x + 8', ''], ['2x − 5 − 3x − 8', 'paren']] },
      { type: 'num', q: 'B. 2x − 3x = ?x', ans: -1, traps: [[1, 'signe'], [5, 'signe']], hint: '2 − 3.' },
      { type: 'num', q: 'C. −5 + 8 = …', ans: 3, traps: [[-13, 'paren'], [-3, 'signe']], hint: 'Les nombres ensemble.' },
    ],
  },
  practice: {
    prompt: 'Réduis et donne le nombre demandé.', newLabel: 'Nouvelle expression',
    levels: [
      { label: 'Niveau 1 · Termes en x et nombres', make(R) {
        return retry(R => { const a = nz(R, -9, 9), b = nz(R, -9, 9), c = nz(R, -9, 9), d = nz(R, -9, 9); if (!(a + c)) return null; const ask = R.pick(['a', 'b']);
          return numQ({ expr: `${poly([[a, 'x'], [b, ''], [c, 'x'], [d, '']])} = ax + b`, label: ask, ans: ask === 'a' ? a + c : b + d,
            traps: [[a + b + c + d, 'melange'], ask === 'a' ? [a - c, 'signe'] : [b - d, 'signe']], hint: ask === 'a' ? 'Additionne les coefficients des x.' : 'Additionne les nombres seuls.' }); }, R);
      } },
      { label: 'Niveau 2 · Avec x²', make(R) {
        return retry(R => { const a = nz(R, -9, 9), b = nz(R, -9, 9), c = nz(R, -9, 9), d = nz(R, -9, 9); if (!(a + c) || !(b + d)) return null; const ask = R.pick(['a', 'b']);
          return numQ({ expr: `${poly([[a, 'x²'], [b, 'x'], [c, 'x²'], [d, 'x']])} = ax² + bx`, label: ask, ans: ask === 'a' ? a + c : b + d,
            traps: [[a + b + c + d, 'degre'], ask === 'a' ? [a + b, 'degre'] : [b + c, 'degre']], hint: 'x² avec x², x avec x.' }); }, R);
      } },
      { label: 'Niveau 3 · Avec une parenthèse précédée de −', make(R) {
        return retry(R => { const a = nz(R, -9, 9), b = nz(R, -9, 9), c = nz(R, -9, 9), d = nz(R, -9, 9); if (!(a - c)) return null; const ask = R.pick(['a', 'b']);
          return numQ({ expr: `${poly([[a, 'x'], [b, '']])} − (${poly([[c, 'x'], [d, '']])}) = ax + b`, label: ask, ans: ask === 'a' ? a - c : b - d,
            traps: ask === 'a' ? [[a + c, 'paren']] : [[b + d, 'paren']], hint: 'Le − change tous les signes dans la parenthèse.' }); }, R);
      } },
    ],
  },
  life: {
    q: 'Un rectangle a pour côtés 2x + 3 et x − 1. Son périmètre 2(2x + 3) + 2(x − 1) s’écrit ax + b. Combien vaut a ?',
    ar: 'مستطيل بُعداه 2x + 3 و x − 1. محيطه 2(2x + 3) + 2(x − 1) يُكتب ax + b. كم يساوي a؟',
    label: 'a', ans: 6, traps: [[3, 'coef'], [10, 'melange']],
    hint: '4x + 6 + 2x − 2.',
  },
  check: [
    { type: 'mcq', q: 'Lesquels sont semblables ?', ar: 'أيها متشابهة؟', options: [['−2x et 7x', ''], ['3x et 3x²', 'degre'], ['5x et 5', 'melange']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: '3x − (5 − 2x) = ?', ar: '3x − (5 − 2x) = ؟', options: [['5x − 5', ''], ['x − 5', 'paren'], ['0', 'melange']] },
  ],
  pass: 4,
  challenge: { text: 'Réduis A = 2x² − 3(x² − 2x) + x(x − 6). Combien vaut A ?', label: 'A', ans: 0,
    hint: '2x² − 3x² + 6x + x² − 6x.' },
  summary: [
    { text: 'Je regroupe les x et les nombres.', from: ['p0', 'ret0'] },
    { text: 'Je ne mélange pas x² et x.', from: ['p1', 'c2'] },
    { text: 'Je supprime une parenthèse précédée de −.', from: ['p2', 'c3'] },
    { text: 'Je reconnais les termes semblables.', from: ['c0', 'blanks'] },
  ],
};
/* TASK:END */
