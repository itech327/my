/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’éducation nutritionnelle', tache: 1, total: 3, app: 'svt',
    title: 'L’énergie apportée par un aliment', titleAr: 'الطاقة التي يمنحها غذاء',
    objective: 'Calculer la valeur énergétique d’un aliment à partir de sa composition en nutriments.', objectiveAr: 'حساب القيمة الطاقية لغذاء انطلاقا من تركيبه من المغذيات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs arrondies : glucides et protides 17 kJ/g, lipides 38 kJ/g ; compositions d’aliments simplifiées.' },
  misconceptions: {
    lip17: { fr: 'Un gramme de lipides apporte 38 kJ, plus du double d’un gramme de glucides ou de protides (17 kJ).', ar: 'غرام واحد من الدهنيات يمنح 38 kJ، أي أكثر من ضعف غرام من السكريات أو البروتيدات (17 kJ).' },
    mult: { fr: 'Énergie d’un nutriment = sa masse en grammes × l’énergie d’un gramme : on multiplie, on n’additionne pas.', ar: 'طاقة مغذٍّ = كتلته بالغرام × طاقة غرام واحد: نضرب ولا نجمع.' },
    oubli: { fr: 'L’énergie d’un aliment est la somme des énergies de ses trois nutriments énergétiques.', ar: 'طاقة الغذاء هي مجموع طاقات مغذياته الطاقية الثلاثة.' },
    cent: { fr: 'Les valeurs sont données pour 100 g : pour m grammes, on multiplie par m puis on divise par 100.', ar: 'القيم معطاة لكل 100 g: لكتلة m غراما نضرب في m ثم نقسم على 100.' },
    eau: { fr: 'L’eau, les sels minéraux et les vitamines sont indispensables mais n’apportent pas d’énergie.', ar: 'الماء والأملاح المعدنية والفيتامينات ضرورية لكنها لا تمنح طاقة.' },
  },
  keywords: [
    { fr: 'Aliment', ar: 'غذاء', def: 'Ce que l’on mange : pain, sardines, lentilles…', ex: '' },
    { fr: 'Nutriment', ar: 'مغذٍّ', def: 'Substance simple tirée des aliments et utilisée par les cellules.', ex: '' },
    { fr: 'Glucides', ar: 'السكريات', def: 'Sucres et amidon : 17 kJ par gramme.', ex: '' },
    { fr: 'Lipides', ar: 'الدهنيات', def: 'Graisses et huiles : 38 kJ par gramme.', ex: '' },
    { fr: 'Protides', ar: 'البروتيدات', def: 'Matériaux de construction du corps : 17 kJ par gramme.', ex: '' },
    { fr: 'Valeur énergétique', ar: 'القيمة الطاقية', def: 'Énergie apportée par un aliment, en kilojoules (kJ).', ex: '' },
  ],
  prepare: [
    { q: '17 × 20 = ?', ar: '17 × 20 = ؟', options: [['340', ''], ['37', 'mult']] },
    { q: '38 × 5 = ?', ar: '38 × 5 = ؟', options: [['190', ''], ['85', 'lip17']] },
    { q: 'L’eau apporte-t-elle de l’énergie ?', ar: 'هل يمنح الماء طاقة؟', options: [['non', ''], ['oui, beaucoup', 'eau']] },
  ],
  target: {
    task: 'Calculer l’énergie que t’apporte un aliment de ton repas.',
    ar: 'حساب الطاقة التي يمنحك إياها غذاء من وجبتك.',
    criteria: ['Énergie d’un nutriment = masse × 17 ou × 38.', 'J’additionne glucides, protides et lipides.', 'Je ramène à la portion mangée.'],
    method: ['Lire la composition pour 100 g.', 'Multiplier chaque masse par son énergie par gramme.', 'Additionner les trois énergies.', 'Multiplier par m ÷ 100 pour une portion de m grammes.'],
  },
  retiens: [
    { title: 'Ce qu’apporte un gramme', ar: 'ما يمنحه غرام واحد', lines: ['1 g de glucides → 17 kJ.', '1 g de protides → 17 kJ.', '1 g de lipides → 38 kJ.'],
      check: { q: '10 g d’huile (lipides) = ?', ar: '10 g من الزيت (دهنيات) = ؟', options: [['380 kJ', ''], ['170 kJ', 'lip17']] } },
    { title: 'Calculer la valeur énergétique', ar: 'حساب القيمة الطاقية', lines: ['E = 17 × glucides + 17 × protides + 38 × lipides (masses en g).', 'Ce calcul donne l’énergie pour 100 g.', 'Portion de m grammes : E × m ÷ 100.'],
      check: { q: '1 000 kJ pour 100 g. Combien pour 50 g ?', ar: '1 000 kJ لكل 100 g. كم لـ 50 g؟', options: [['500 kJ', ''], ['50 000 kJ', 'cent']] },
      blanks: [
        { text: '1 g de lipides apporte {0} kJ.', answers: [0], code: 'lip17' },
        { text: 'On {0} les énergies des trois nutriments.', answers: [2], code: 'oubli' },
        { text: 'L’eau et les vitamines apportent {0} énergie.', answers: [4], code: 'eau' },
      ],
      bank: ['38', '17', 'additionne', 'multiplie', 'aucune', 'beaucoup d’'] },
  ],
  example: {
    intro: 'Pour 100 g de pain : glucides 55 g, protides 9 g, lipides 1 g. Calculer :', expr: 'la valeur énergétique de 100 g de pain',
    methods: [
      { name: 'Nutriment par nutriment', ar: 'مغذيا بعد مغذٍّ', steps: [
        { predict: { q: 'Énergie des glucides ?', options: [['935 kJ', ''], ['72 kJ', 'mult']] }, op: '55 × 17', lines: ['Glucides : 55 × 17 = 935 kJ'], why: '17 kJ par gramme.' },
        { op: '9 × 17', lines: ['Protides : 9 × 17 = 153 kJ'], why: '' },
        { predict: { q: 'Énergie des lipides ?', options: [['38 kJ', ''], ['17 kJ', 'lip17']] }, op: '1 × 38', lines: ['Lipides : 1 × 38 = 38 kJ'], why: '38 kJ par gramme de lipides.' },
        { op: '+', lines: ['E = 935 + 153 + 38 = 1 126 kJ pour 100 g de pain'], why: 'On additionne les trois.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: '1 g de lipides apporte autant d’énergie que 1 g de glucides.', ar: 'غرام من الدهنيات يمنح نفس طاقة غرام من السكريات.', truth: false, code: 'lip17', why: '38 kJ contre 17 kJ.' },
    { claim: 'Un verre d’eau n’apporte pas d’énergie.', ar: 'كأس ماء لا يمنح طاقة.', truth: true, code: 'eau', why: 'L’eau est indispensable, mais elle ne fournit pas de kJ.' },
    { claim: 'Pour 200 g d’un aliment, l’énergie est le double de celle de 100 g.', ar: 'لـ 200 g من غذاء تكون الطاقة ضعف طاقة 100 g.', truth: true, code: 'cent', why: '200 ÷ 100 = 2.' },
  ],
  ensemble: {
    intro: 'Pour 100 g de sardines : protides 20 g, lipides 10 g, pas de glucides. Ton assiette en contient 150 g.', expr: 'protides 20 g · lipides 10 g · portion 150 g',
    steps: [
      { type: 'num', q: 'A. Énergie des protides = … kJ', ans: 340, traps: [[37, 'mult'], [760, 'lip17']], hint: '20 × 17.' },
      { type: 'num', q: 'B. Énergie des lipides = … kJ', ans: 380, traps: [[170, 'lip17'], [48, 'mult']], hint: '10 × 38.' },
      { type: 'num', q: 'C. Énergie pour 100 g = … kJ', ans: 720, traps: [[340, 'oubli'], [380, 'oubli']], hint: '340 + 380.' },
      { type: 'num', q: 'D. Énergie pour 150 g = … kJ', ans: 1080, traps: [[108000, 'cent'], [720, 'cent']], hint: '720 × 150 ÷ 100.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvel aliment',
    levels: [
      { label: 'Niveau 1 · Un nutriment', make(R) { const [nom, k, ar] = R.pick([['glucides', 17, 'g'], ['protides', 17, 'p'], ['lipides', 38, 'l']]), m = R.int(2, 60);
        return numQ({ text: `Un aliment contient ${m} g de ${nom}. Quelle énergie apportent ces ${nom} ?`, label: 'E', unit: 'kJ', ans: m * k,
          traps: [[m * (k === 17 ? 38 : 17), 'lip17'], [m + k, 'mult']], hint: `${m} × ${k}.` }); } },
      { label: 'Niveau 2 · Un aliment entier', make(R) { const g = R.int(0, 60), p = R.int(2, 25), l = R.int(1, 30);
        return numQ({ text: `Pour 100 g d’un aliment : glucides ${g} g, protides ${p} g, lipides ${l} g. Quelle est sa valeur énergétique pour 100 g ?`, label: 'E', unit: 'kJ', ans: 17 * g + 17 * p + 38 * l,
          traps: [[17 * (g + p + l), 'lip17'], [17 * g + 17 * p, 'oubli'], [g + p + l, 'mult']], hint: `17 × ${g} + 17 × ${p} + 38 × ${l}.` }); } },
      { label: 'Niveau 3 · Une portion', make(R) { const E = R.pick([150, 250, 340, 600, 720, 1100, 1500, 1800, 2400]), m = R.pick([20, 30, 50, 150, 200, 250, 300]);
        return numQ({ text: `Un aliment apporte ${SP(E)} kJ pour 100 g. Combien de kJ apporte une portion de ${m} g ?`, label: 'E', unit: 'kJ', ans: r2(E * m / 100),
          traps: [[E * m, 'cent'], [E, 'cent'], [E + m, 'mult']], hint: `${SP(E)} × ${m} ÷ 100.` }); } },
    ],
  },
  life: {
    q: 'Un msemen de 80 g contient, pour 100 g : glucides 48 g, protides 8 g, lipides 14 g. Quelle énergie t’apporte ce msemen ?',
    ar: 'مسمن من 80 g يحتوي لكل 100 g على: سكريات 48 g، بروتيدات 8 g، دهنيات 14 g. ما الطاقة التي يمنحك إياها هذا المسمن؟',
    label: 'E', unit: 'kJ', ans: 1187.2, traps: [[1484, 'cent'], [952, 'lip17']],
    hint: 'Pour 100 g : 17 × 48 + 17 × 8 + 38 × 14 = 1 484 kJ, puis × 80 ÷ 100.',
  },
  check: [
    { type: 'mcq', q: 'Quel nutriment apporte le plus d’énergie par gramme ?', ar: 'أي مغذٍّ يمنح أكبر طاقة لكل غرام؟', options: [['les lipides', ''], ['les glucides', 'lip17']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Les vitamines apportent…', ar: 'الفيتامينات تمنح…', options: [['aucune énergie', ''], ['38 kJ par gramme', 'eau']] },
  ],
  pass: 4,
  challenge: { text: 'Une course de 30 min dépense 1 000 kJ. Les dattes apportent 1 250 kJ pour 100 g. Combien de grammes de dattes rendent cette énergie ?', label: 'm', unit: 'g', ans: 80,
    hint: '100 g → 1 250 kJ, donc 1 000 kJ ↔ 1 000 × 100 ÷ 1 250.' },
  summary: [
    { text: 'Je calcule l’énergie d’un nutriment.', from: ['p0', 'c0', 'c1'] },
    { text: 'J’additionne les trois nutriments.', from: ['p1', 'c2'] },
    { text: 'Je ramène à une portion.', from: ['p2', 'c3'] },
    { text: 'Je sais ce qui n’apporte pas d’énergie.', from: ['c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  /* nutrient colours: glucides glow, protides ok, lipides heat */
  const NUT = { g: ['glucides', 'glow', 17], p: ['protides', 'ok', 17], l: ['lipides', 'heat', 38] };
  /* composition of 100 g of a food: one bar per nutrient, length = grams, with the energy label or ? */
  const comp = (g, p, l, o = {}) => { const rows = [['g', g], ['p', p], ['l', l]], sc = 170 / Math.max(60, g, p, l);
    const body = rows.map(([k, m], i) => { const y = 22 + i * 44, [nom, col, e] = NUT[k], lab = o.kj && m ? (o.kj === '?' ? '? kJ' : `${S3(m * e)} kJ`) : '';
      return G.text(78, y + 17, nom, { size: 13, anchor: 'end', bold: true }) + G.rect(86, y, Math.max(2, m * sc), 24, { fill: col, op: 0.55, c: col, w: 1.5 }) +
        G.text(92 + Math.max(2, m * sc), y + 17, `${n(m)} g` + (lab ? ` → ${lab}` : ''), { size: 12, anchor: 'start', fx: lab === '? kJ' ? 'pulse' : null }); }).join('');
    return G.svg(320, 170, body + G.text(160, 162, o.t || 'pour 100 g', { size: 12, c: 'soft' }), { label: o.label || 'Composition pour 100 g : glucides, protides, lipides' }); };
  /* energy of one gram: three columns 17, 17, 38 */
  const perg = (o = {}) => { const col = (x, k) => { const [nom, c, e] = NUT[k], h = e * 2.6; return G.rect(x, 130 - h, 60, h, { fill: c, op: o.hi && o.hi !== k ? 0.2 : 0.6, c, w: 1.5, fx: o.hi === k ? 'pulse' : null }) +
      G.text(x + 30, 122 - h, `${e} kJ`, { size: 14, bold: true }) + G.text(x + 30, 150, nom, { size: 12, c: 'soft' }); };
    return G.svg(320, 170, G.line(30, 130, 290, 130, { c: 'soft' }) + col(50, 'g') + col(130, 'p') + col(210, 'l') + G.text(160, 166, 'énergie d’un gramme', { size: 12, c: 'soft' }), { label: 'Énergie d’un gramme de chaque nutriment' }); };
  /* portion: 100 g bar and m g bar, energies proportional */
  const portion = (E, m, o = {}) => { const W = 220, mx = Math.max(100, m), w1 = 100 / mx * W, w2 = m / mx * W;
    return G.svg(320, 150, G.text(54, 44, '100 g', { size: 13, anchor: 'end', bold: true }) + G.rect(62, 26, w1, 26, { fill: 'glow', op: 0.5, c: 'glow' }) + G.text(62 + w1 / 2, 44, `${S3(E)} kJ`, { size: 13, bold: true }) +
      G.text(54, 98, o.m || `${n(m)} g`, { size: 13, anchor: 'end', bold: true, fx: pulse(o.m) }) + G.rect(62, 80, w2, 26, { fill: 'glow', op: 0.5, c: 'glow', dash: 1 }) + G.text(62 + Math.max(w2, 40) / 2, 98, o.q || '? kJ', { size: 13, bold: true, fx: pulse(o.q || '?') }) +
      G.text(160, 140, o.b || `même aliment : × ${n(m)} ÷ 100`, { size: 12, c: 'soft' }), { label: 'Énergie de 100 g et d’une portion' }); };
  /* stacked energy bar of a food, revealed nutrient by nutrient */
  const stack = (parts, o = {}) => { const tot = parts.reduce((s, p) => s + p[1], 0), sc = 250 / (o.max || tot); let x = 35;
    const body = parts.map(([k, e, show]) => { const w = e * sc, c = NUT[k][1], r = G.rect(x, 50, w, 34, { fill: c, op: show ? 0.6 : 0.12, c, w: 1.5 }) + (show && w > 34 ? G.text(x + w / 2, 72, S3(e), { size: 12, bold: true }) : ''); x += w; return r; }).join('');
    return G.svg(320, 150, body + G.text(160, 34, o.t || '', { size: 14, bold: true, fx: pulse(o.t) }) + G.text(160, 112, 'glucides · protides · lipides (kJ)', { size: 12, c: 'soft' }), { label: 'Énergie apportée, nutriment par nutriment' }); };
  /* a day of 24 h: one block per activity, width = hours, height = kJ per hour */
  const day = (acts, o = {}) => { const sc = 270 / 24; let x = 25;
    const body = acts.map(([lab, h, P, show]) => { const w = h * sc, H = P / 2400 * 90, r = G.rect(x, 120 - H, w, H, { fill: P >= 1500 ? 'heat' : P >= 900 ? 'glow' : 'blue', op: show === false ? 0.15 : 0.55, c: 'line', w: 1 }) +
      (w > 26 ? G.text(x + w / 2, 136, `${n(h)} h`, { size: 11 }) : '') + (w > 30 ? G.text(x + w / 2, 150, lab, { size: 10, c: 'soft' }) : ''); x += w; return r; }).join('');
    return G.svg(320, 175, G.line(25, 120, 295, 120, { c: 'soft' }) + body + G.text(160, 22, o.t || 'hauteur : kJ par heure · largeur : durée', { size: 12, bold: !!o.t, fx: pulse(o.t) }) +
      G.text(160, 170, o.b || '24 h', { size: 12, c: 'soft' }), { label: 'Une journée : activités, durées et dépenses par heure' }); };
  /* one activity: a clock sector for the duration and the kJ/h */
  const act = (P, min, o = {}) => { const a = Math.min(min, 60) / 60 * 360, extra = min > 60 ? G.circle(95, 85, 48, { fill: 'glow', op: 0.25, c: 'glow' }) : '';
    return G.svg(320, 170, extra + G.circle(95, 85, 52, { c: 'soft', w: 2 }) + (min >= 60 && min % 60 === 0 ? G.circle(95, 85, 52, { fill: 'glow', op: 0.45, c: 'glow' }) : G.arc(95, 85, 52, 90 - a, 90, { fill: 'glow', op: 0.55 })) +
      G.text(95, 160, o.d || `${min} min`, { size: 14, bold: true }) + G.text(230, 70, `${S3(P)} kJ`, { size: 16, bold: true }) + G.text(230, 92, 'par heure', { size: 12, c: 'soft' }) +
      G.text(230, 130, o.q ?? '? kJ', { size: 15, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Durée de l’activité sur une horloge' }); };
  /* intake versus spending: two bars and the gap */
  const bilan = (A, D, o = {}) => { const mx = Math.max(A, D), h1 = A / mx * 100, h2 = D / mx * 100;
    return G.svg(320, 175, G.line(40, 135, 280, 135, { c: 'soft' }) + G.rect(70, 135 - h1, 70, h1, { fill: 'ok', op: 0.5, c: 'ok' }) + G.rect(180, 135 - h2, 70, h2, { fill: 'heat', op: 0.5, c: 'heat' }) +
      G.text(105, 130 - h1, S3(A), { size: 13, bold: true }) + G.text(215, 135 - h2 + 20, S3(D), { size: 13, bold: true }) + G.text(105, 152, 'apport', { size: 12, c: 'soft' }) + G.text(215, 152, 'dépense', { size: 12, c: 'soft' }) +
      (A > D ? G.rect(180, 135 - h1, 70, h1 - h2, { fill: 'none', c: 'glow', dash: 1, w: 2, fx: 'pulse' }) : '') + G.text(160, 172, o.t || 'excès = ? kJ', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'Apport et dépense de la journée' }); };
  /* donut: the share of each nutrient or meal */
  const donut = (parts, o = {}) => { let a = 90, body = '';
    parts.forEach(([p, col, lab, show]) => { const d = p * 3.6, mid = a - d / 2, L = G.at(110, 88, mid, 84);
      body += G.arc(110, 88, 66, a - d, a, { fill: col, op: show === false ? 0.15 : 0.6 }) + G.text(L[0], L[1] + 5, /\?$/.test(lab) ? '?' : `${p} %`, { size: 12, bold: true, fx: /\?$/.test(lab) ? 'pulse' : null }); a -= d; });
    body += G.circle(110, 88, 34, { fill: 'card', c: 'none' }) + G.text(110, 93, o.c || '', { size: 12, bold: true, fx: pulse(o.c) });
    const leg = parts.map(([p, col, lab], i) => G.rect(212, 40 + i * 26, 14, 14, { fill: col, op: 0.6, c: 'none' }) + G.text(232, 52 + i * 26, lab, { size: 12, anchor: 'start' })).join('');
    return G.svg(320, 180, body + leg, { label: o.label || 'Partage en pourcentages' }); };
  const NUTD = [[55, 'glow', 'glucides'], [30, 'heat', 'lipides'], [15, 'ok', 'protides']];
  const MEALS = [[25, 'blue', 'petit-déjeuner'], [35, 'glow', 'déjeuner'], [15, 'ok', 'goûter'], [25, 'heat', 'dîner']];
  /* energy to mass: a kJ bar divided into grams */
  const toMass = (E, k, o = {}) => { const c = k === 38 ? 'heat' : 'glow', cells = Math.min(12, Math.max(4, Math.round(E / k / 10)));
    let body = G.rect(30, 40, 260, 30, { fill: c, op: 0.45, c }) + G.text(160, 61, `${S3(E)} kJ`, { size: 14, bold: true });
    for (let i = 0; i < cells; i++) body += G.rect(30 + i * 260 / cells + 2, 100, 260 / cells - 4, 22, { fill: c, op: 0.3, c, w: 1, rx: 3 });
    return G.svg(320, 165, body + G.arrow(160, 74, 160, 96, { c: 'soft', w: 2 }) + G.text(200, 89, `÷ ${k}`, { size: 13, bold: true, anchor: 'start' }) +
      G.text(160, 148, o.q || '? g', { size: 15, bold: true, fx: pulse(o.q || '?') }), { label: 'De l’énergie en kJ à la masse en grammes' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = comp(55, 9, 1, { t: '100 g de pain' }); T.keywords[1].fig = comp(0, 20, 10, { t: '100 g de sardines' });
    T.keywords[2].fig = perg({ hi: 'g' }); T.keywords[3].fig = perg({ hi: 'l' }); T.keywords[4].fig = perg({ hi: 'p' }); T.keywords[5].fig = stack([['g', 935, 1], ['p', 153, 1], ['l', 38, 1]], { t: '1 126 kJ pour 100 g de pain' });
    T.target.fig = comp(48, 8, 14, { kj: '?', t: 'msemen, pour 100 g' });
    T.retiens[0].fig = perg(); T.retiens[1].fig = portion(1000, 50);
    T.prepare[2].fig = perg();
    T.example.fig = k => stack([['g', 935, k >= 1], ['p', 153, k >= 2], ['l', 38, k >= 3]], { t: k >= 4 ? '1 126 kJ' : '? kJ' });
    T.attention[0].fig = perg({ hi: 'l' }); T.attention[2].fig = portion(720, 200, { q: '× 2' });
    T.ensemble.fig = comp(0, 20, 10, { kj: '?', t: 'sardines, pour 100 g · portion 150 g' });
    wrap(P[0], (v, q) => { const nom = /lipides/.test(q.text) ? 'l' : /protides/.test(q.text) ? 'p' : 'g'; return comp(nom === 'g' ? v[0] : 0, nom === 'p' ? v[0] : 0, nom === 'l' ? v[0] : 0, { kj: '?', t: 'un seul nutriment ici' }); });
    wrap(P[1], v => comp(v[1], v[2], v[3], { kj: '?' }));
    wrap(P[2], v => portion(v[0], v[2]));
    T.life.fig = comp(48, 8, 14, { t: 'msemen, pour 100 g · il pèse 80 g' });
    T.challenge.fig = portion(1250, 80, { q: '1 000 kJ', m: '? g', b: 'même aliment : énergie et masse proportionnelles' });
    T.check[0].fig = perg();
  }
  if (t === 2) {
    const yous = (k) => day([['sommeil', 9, 250, k >= 1], ['classe', 7, 450, k >= 2], ['marche', 1, 900, k >= 2], ['foot', 1.5, 2000, k >= 3], ['assis', 5.5, 400, k >= 4]], { t: k >= 5 ? '11 500 kJ' : '? kJ' });
    T.keywords[0].fig = yous(5); T.keywords[1].fig = day([['sommeil', 9, 250], ['éveil', 15, 400, false]], { t: 'même en dormant : 250 kJ/h' });
    T.keywords[2].fig = act(2000, 60, { q: '' }); T.keywords[3].fig = act(900, 60, { q: '' });
    T.keywords[4].fig = bilan(11500, 11500, { t: 'équilibre' }); T.keywords[5].fig = bilan(12500, 10600);
    T.target.fig = yous(0);
    T.retiens[0].fig = act(900, 120, { d: '2 h', q: '1 800 kJ' }); T.retiens[1].fig = bilan(11000, 10000);
    T.example.fig = k => yous(k);
    T.attention[0].fig = day([['sommeil', 9, 250], ['éveil', 15, 400, false]]); T.attention[1].fig = act(900, 45, { q: '675 kJ ?' }); T.attention[2].fig = bilan(12500, 10600, { t: 'excès stocké' });
    T.ensemble.fig = day([['sommeil', 8, 250], ['classe', 6, 450], ['vélo', 0.5, 1500], ['', 9.5, 0, false]], { t: '? kJ' });
    wrap(P[0], v => act(v[0], v[1] * 60, { d: `${v[1]} h` }));
    wrap(P[1], v => act(v[0], v[1]));
    wrap(P[2], (v, q) => day([['sommeil', v[0], 250], ['classe', v[2], 450], ['sport', v[4], v[5]], ['', 24 - v[0] - v[2] - v[4], 0, false]], { t: '? kJ', b: 'le reste n’est pas compté ici' }));
    T.life.fig = bilan(12500, 10600); T.challenge.fig = toMass(1900, 38, { q: '? g de graisse' });
  }
  if (t === 3) {
    T.keywords[0].fig = donut(NUTD, { c: 'ration' }); T.keywords[1].fig = donut(NUTD, { c: '100 %' }); T.keywords[2].fig = donut(NUTD);
    T.keywords[3].fig = donut(MEALS, { c: 'repas' });
    T.target.fig = donut(NUTD, { c: '? g' });
    T.retiens[0].fig = donut(MEALS, { c: '100 %' }); T.retiens[1].fig = toMass(3420, 38, { q: '90 g de lipides' });
    T.prepare[1].fig = toMass(760, 38); T.prepare[2].fig = donut([[25, 'blue', 'petit-déjeuner'], [35, 'glow', 'déjeuner'], [15, 'ok', 'goûter'], [25, 'heat', 'dîner ?', false]], { c: '?' });
    T.example.fig = k => donut([[55, 'glow', 'glucides', k >= 3], [30, 'heat', 'lipides', k >= 1], [15, 'ok', 'protides', k >= 4]], { c: k >= 5 ? '12 920 kJ' : '?' });
    T.attention[0].fig = donut(MEALS); T.attention[1].fig = toMass(3420, 38, { q: '÷ 38' }); T.attention[2].fig = toMass(3040, 38);
    T.ensemble.fig = donut(NUTD, { c: '10 200 kJ' });
    wrap(P[0], (v, q) => { const p = v[1]; return donut(MEALS.map(m => [m[0], m[1], m[2], m[0] === p ? true : false]), { c: '? kJ' }); });
    wrap(P[1], (v, q) => toMass(v[0], /lipides/.test(q.text) ? 38 : 17));
    wrap(P[2], (v, q) => donut(NUTD.map(d => [d[0], d[1], d[2], q.text.includes(d[2])]), { c: '? g' }));
    T.life.fig = donut(MEALS.map(m => [m[0], m[1], m[2], m[2] === 'goûter']), { c: '? kJ' });
    T.challenge.fig = donut(MEALS.map(m => [m[0], m[1], m[2], m[2] === 'petit-déjeuner']), { c: '? g' });
  }
}

/* TASK:END */
