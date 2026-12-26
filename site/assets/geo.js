/* Géométrie 2AC : symétrie axiale et droite des milieux. Générateurs purs (testés par node) puis les écrans. */
const GEOG = (Z => {
  const { Q } = Z;
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const num = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const val = v => Q(Math.round(v * 100), 100);
  const ex = (kind, what, whatAr, q, v, traps, hint) => {
    const seen = [v];
    traps = traps.filter(([t]) => t >= 0 && !seen.includes(t) && seen.push(t)).map(([t, f, a]) => [[val(t)], f, a]);
    return { kind, what, whatAr, q, v, ans: [val(v)], traps, hint, dec: num(v) };
  };
  /* un nombre de demi-centimètres entre a et b */
  const len = (r, a, b) => int(r, a * 2, b * 2) / 2;

  const sym = [
    r => { const d = len(r, 2, 9);
      return ex('Distance à l’axe', 'A′ est le symétrique de A par rapport à (Δ). Combien mesure AA′ ?', 'ما هو طول AA′؟', `A est à ${num(d)} cm de (Δ)`, 2 * d,
        [[d, 'AA′ traverse l’axe : il y a la même distance des deux côtés.', 'AA′ يقطع المحور: نفس المسافة من الجهتين.']], ['(Δ) est la médiatrice de [AA′].', 'المحور هو واسط [AA′].']); },
    r => { const d = len(r, 2, 9);
      return ex('Retour à l’axe', 'A′ est le symétrique de A par rapport à (Δ). À quelle distance de (Δ) se trouve A ?', 'ما المسافة بين A والمحور؟', `AA′ = ${num(2 * d)} cm`, d,
        [[2 * d, 'C’est la distance de A à A′. L’axe est au milieu.', 'هذا طول AA′ والمحور في المنتصف.'], [4 * d, 'Il faut diviser par 2, pas multiplier.', 'نقسم على 2 ولا نضرب.']], ['L’axe coupe [AA′] en son milieu.', 'المحور يقطع [AA′] في منتصفه.']); },
    r => { const ab = len(r, 3, 12), d = len(r, 1, 6);
      return ex('Longueurs', 'A′ et B′ sont les symétriques de A et B par rapport à (Δ). Calcule A′B′.', 'احسب A′B′', `AB = ${num(ab)} cm ; A est à ${num(d)} cm de (Δ)`, ab,
        [[2 * ab, 'La symétrie conserve les longueurs : rien ne double.', 'التماثل يحافظ على المسافات.'], [ab + 2 * d, 'La distance à l’axe ne change pas la longueur du segment.', 'المسافة إلى المحور لا تغيّر طول القطعة.']], ['Une figure et sa symétrique sont superposables.', 'الشكل ومماثله قابلان للتطابق.']); },
    r => { const a = int(r, 25, 155); if (a === 90) return sym[3](r);
      return ex('Angles', 'A′B′C′ est le symétrique de l’angle ABC par rapport à (Δ). Que mesure-t-il, en degrés ?', 'ما قياس الزاوية A′B′C′ بالدرجة؟', `angle ABC = ${a}°`, a,
        [[180 - a, 'La symétrie conserve les angles : on ne prend pas le supplément.', 'التماثل يحافظ على قياس الزوايا.'], [360 - a, 'L’image se retourne, mais l’angle garde sa mesure.', 'الشكل ينقلب وقياس الزاوية لا يتغير.']], ['Longueurs et angles sont conservés.', 'المسافات والزوايا محفوظة.']); },
  ];

  const mid = [
    r => { const bc = len(r, 4, 20);
      return ex('La moitié', 'M et N sont les milieux de [AB] et [AC]. Calcule MN.', 'احسب MN', `BC = ${num(bc)} cm`, bc / 2,
        [[2 * bc, 'MN est plus court que BC : on divise par 2.', 'MN أقصر من BC: نقسم على 2.'], [bc, 'MN n’est pas égal à BC : il en vaut la moitié.', 'MN يساوي نصف BC.']], ['MN est la moitié de BC.', 'MN نصف BC.']); },
    r => { const mn = len(r, 2, 11);
      return ex('Le double', 'M et N sont les milieux de [AB] et [AC]. Calcule BC.', 'احسب BC', `MN = ${num(mn)} cm`, 2 * mn,
        [[mn / 2, 'BC est le grand côté : on multiplie par 2.', 'BC هو الأكبر: نضرب في 2.'], [mn, 'BC vaut le double de MN.', 'BC ضعف MN.']], ['BC = 2 × MN.', 'BC = 2 × MN.']); },
    r => { const ac = len(r, 4, 18);
      return ex('La réciproque', 'M est le milieu de [AB], N est sur [AC] et (MN) // (BC). Calcule AN.', 'احسب AN', `AC = ${num(ac)} cm`, ac / 2,
        [[ac, 'N n’est pas C : la parallèle coupe [AC] en son milieu.', 'المستقيم الموازي يقطع [AC] في منتصفه.'], [2 * ac, 'AN est une partie de [AC].', 'AN جزء من [AC].']], ['La parallèle passant par un milieu coupe l’autre côté en son milieu.', 'الموازي المار من منتصف ضلع يقطع الآخر في منتصفه.']); },
    r => { const a = int(r, 3, 8) * 2, b = a + int(r, 1, 4), c = b + int(r, 0, a - 1), p = (a + b + c) / 2;
      return ex('Le petit triangle', 'On joint les milieux des trois côtés. Calcule le périmètre du triangle obtenu.', 'احسب محيط المثلث المحصل', `côtés : ${a} cm, ${b} cm, ${c} cm`, p,
        [[a + b + c, 'Chaque côté du petit triangle est la moitié d’un côté du grand.', 'كل ضلع في المثلث الصغير نصف ضلع من الكبير.'], [p / 2, 'On divise une seule fois par 2.', 'نقسم على 2 مرة واحدة.']], ['Applique la droite des milieux trois fois.', 'طبّق الخاصية ثلاث مرات.']); },
  ];

  /* axes du labo : un point et une direction */
  const AXES = { v: { d: [0, 1], f: p => [-p[0], p[1]] }, h: { d: [1, 0], f: p => [p[0], -p[1]] }, o: { d: [1, 1], f: p => [p[1], p[0]] } };
  /* pourquoi p n'est pas le symétrique de a ? '' si c'est juste */
  const diagnose = (axis, a, p) => {
    const { d, f } = AXES[axis], t = f(a);
    if (p[0] === t[0] && p[1] === t[1]) return '';
    if (p[0] === a[0] && p[1] === a[1]) return 'same';
    const off = d[0] * d[1] ? (p[0] + a[0]) - (p[1] + a[1]) : d[0] ? p[1] + a[1] : p[0] + a[0];   /* milieu hors de l'axe */
    const slant = (p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1];                                     /* (AA') non perpendiculaire */
    return slant ? 'perp' : off ? 'dist' : '';
  };
  return { G: { sym, mid }, AXES, diagnose, num };
})(typeof QG !== 'undefined' ? QG : require('./q.js'));
if (typeof module !== 'undefined') module.exports = GEOG;

if (typeof window !== 'undefined') window.GEO = ({ $, $$, toast, finish, pic, spark }, K) => {
  const { tx, bi, why, head } = K, { AXES, diagnose, num, G } = GEOG;
  const slider = (id, label, min, max, val) => `<label class="sl">${label} <input type="range" id="${id}" min="${min}" max="${max}" step="1" value="${val}"><b id="v${id}"></b></label>`;
  const NOTE = 'Écris seulement le nombre, par exemple <b>7,5</b>.';

  /* ---- labo symétrie : placer l'image sur le quadrillage ---- */
  const U = 30, X = x => 180 + x * U, Y = y => 180 - y * U;
  const dot = (p, cls, name) => `<circle class="${cls}" cx="${X(p[0])}" cy="${Y(p[1])}" r="7"/><text x="${X(p[0])}" y="${Y(p[1]) - 11}">${name}</text>`;
  const miroir = el => {
    const box = head(el, 'Place l’image', 'ضع المماثل');
    const R = [{ axis: 'v', a: [-3, 2], s: [1, -2], f: 'L’axe est vertical.', ar: 'المحور رأسي.' }, { axis: 'h', a: [2, 3], s: [-2, -1], f: 'L’axe est horizontal.', ar: 'المحور أفقي.' }, { axis: 'o', a: [-1, 3], s: [-3, -2], f: 'L’axe est penché. Attention au piège.', ar: 'المحور مائل، انتبه للفخ.' }];
    const WHY = {
      same: ['A est resté sur place : seuls les points de (Δ) sont leur propre image.', 'بقيت A في مكانها: فقط نقط المحور تبقى ثابتة.'],
      perp: ['La droite (AA′) doit être perpendiculaire à (Δ).', 'يجب أن يكون (AA′) عمودياً على المحور.'],
      dist: ['La direction est bonne, mais pas la distance : (Δ) doit passer par le milieu de [AA′].', 'الاتجاه صحيح والمسافة خاطئة: المحور يمر من منتصف [AA′].'],
    };
    let k = 0;
    const load = () => {
      const { axis, a, s, f, ar } = R[k];
      box.innerHTML = `${bi(`${k + 1} / 3. ${f} Déplace A′ jusqu’au symétrique de A par rapport à (Δ).`, `${ar} حرّك A′ إلى مماثل A بالنسبة للمحور.`)}<div id="fig"></div>${slider('x', '↔', -5, 5, s[0])}${slider('y', '↕', -5, 5, s[1])}<div class="row" id="vr"><button type="button" class="primary" id="ck">Vérifier</button></div><div id="fb" aria-live="polite"></div>`;
      const draw = ok => {
        const p = [+$('#x', box).value, +$('#y', box).value], d = AXES[axis].d, m = [(a[0] + p[0]) / 2, (a[1] + p[1]) / 2];
        $('#vx', box).textContent = String(p[0]).replace('-', '−'); $('#vy', box).textContent = String(p[1]).replace('-', '−');
        const grid = Array.from({ length: 11 }, (_, i) => `M${X(i - 5)} ${Y(5)}V${Y(-5)}M${X(-5)} ${Y(i - 5)}H${X(5)}`).join('');
        let mark = '';
        if (ok) {
          const u = [d[0] / Math.hypot(...d), d[1] / Math.hypot(...d)], n = [(a[0] - p[0]), (a[1] - p[1])], l = Math.hypot(...n), v = [n[0] / l, n[1] / l], s = .35;
          const P = (i, j) => `${X(m[0] + i * u[0] * s + j * v[0] * s)} ${Y(m[1] + i * u[1] * s + j * v[1] * s)}`;
          const tick = t => { const c = [a[0] + t * (p[0] - a[0]), a[1] + t * (p[1] - a[1])]; return `M${X(c[0] - u[0] * .25)} ${Y(c[1] - u[1] * .25)}L${X(c[0] + u[0] * .25)} ${Y(c[1] + u[1] * .25)}`; };
          mark = `<path class="dash" d="M${X(a[0])} ${Y(a[1])}L${X(p[0])} ${Y(p[1])}"/><path class="s" d="M${P(1, 0)}L${P(1, 1)}L${P(0, 1)}${tick(.25)}${tick(.75)}"/>`;
        }
        $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 360" role="img" aria-label="Quadrillage, l’axe (Δ), le point A et le point A′"><path class="g" d="${grid}"/><path class="axis" d="M${X(-5 * d[0])} ${Y(-5 * d[1])}L${X(5 * d[0])} ${Y(5 * d[1])}"/><text x="${d[0] * d[1] ? X(4.4) : d[0] ? X(4.6) : X(.6)}" y="${d[0] * d[1] ? Y(3.6) : d[0] ? Y(.4) : Y(4.5)}">(Δ)</text>${mark}${dot(a, 'orig', 'A')}${dot(p, 'img', 'A′')}</svg>`;
        return p;
      };
      $$('input', box).forEach(i => i.oninput = () => { $('#fb', box).innerHTML = ''; draw(false); });
      $('#ck', box).onclick = () => {
        const code = diagnose(axis, a, draw(false));
        if (code) { $('#fb', box).innerHTML = why(false, ...WHY[code]); return; }
        draw(true); $$('input, #ck', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = `${why(true, '(Δ) est la médiatrice de [AA′] : elle est perpendiculaire à (AA′) et passe par son milieu.', 'المحور هو واسط [AA′]: عمودي عليه ويمر من منتصفه.')}<div class="row"><button type="button" class="primary" id="nc">${k < 2 ? 'Axe suivant' : 'Recommencer'}</button></div>`;
        if (k === 2) finish(1);
        $('#nc', box).onclick = () => { k = (k + 1) % 3; load(); };
      };
      draw(false);
    };
    load();
  };

  /* ---- labo milieux : M sur [AB], N sur [AC] ---- */
  const milieux = el => {
    const box = head(el, 'Deux points qui glissent', 'نقطتان تنزلقان'), got = new Set();
    const ms = [['Mets M et N sur ½, puis fais bouger A de 3 crans : MN change-t-il ?', 'ضع M و N على ½ ثم حرّك A بثلاث درجات: هل يتغير MN؟'], ['Obtiens (MN) parallèle à (BC) avec MN plus long que la moitié de BC.', 'اجعل (MN) موازياً و MN أطول من نصف BC.'], ['Garde M au milieu et casse le parallélisme.', 'أبق M في المنتصف وأفسد التوازي.']];
    box.innerHTML = `${bi('BC = 8 cm. Règle M et N : ½ est le milieu, 3/10 veut dire aux trois dixièmes du côté en partant de A. Déforme le triangle avec A.', 'غيّر موضعي M و N انطلاقاً من A: ½ هو المنتصف. ثم غيّر شكل المثلث. طول BC هو 8 cm.')}<div id="fig"></div>${slider('m', 'M', 1, 9, 3)}${slider('n', 'N', 1, 9, 7)}${slider('x', 'A ↔', 1, 7, 3)}${slider('y', 'A ↕', 3, 6, 5)}<div class="eq" id="e" aria-live="polite"></div><ul class="missions">${ms.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
    let from = null;
    const tick = i => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, box).classList.add('ok'); toast('Mission réussie'); if (got.size === 3) finish(1); };
    const draw = touched => {
      const [tm, tn, ax, ay] = ['m', 'n', 'x', 'y'].map(i => +$('#' + i, box).value);
      const A = [ax, ay], B = [0, 0], C = [8, 0], on = (P, t) => [A[0] + (P[0] - A[0]) * t / 10, A[1] + (P[1] - A[1]) * t / 10], M = on(B, tm), N = on(C, tn);
      const mn = Math.hypot(N[0] - M[0], N[1] - M[1]), par = tm === tn, S = p => `${20 + p[0] * 40} ${270 - p[1] * 40}`, T = (p, s, dx, dy) => `<text x="${20 + p[0] * 40 + dx}" y="${270 - p[1] * 40 + dy}">${s}</text>`;
      $('#vm', box).textContent = tm === 5 ? '½' : `${tm}/10`; $('#vn', box).textContent = tn === 5 ? '½' : `${tn}/10`; $('#vx', box).textContent = ax; $('#vy', box).textContent = ay;
      $('#fig', box).innerHTML = `<svg class="geo" viewBox="0 0 360 295" role="img" aria-label="Triangle ABC et le segment [MN]"><path class="s" d="M${S(B)}L${S(A)}L${S(C)}"/><path class="base" d="M${S(B)}L${S(C)}"/><path class="seg" d="M${S(M)}L${S(N)}"/><circle class="orig" cx="${20 + M[0] * 40}" cy="${270 - M[1] * 40}" r="6"/><circle class="orig" cx="${20 + N[0] * 40}" cy="${270 - N[1] * 40}" r="6"/>${T(A, 'A', 0, -9)}${T(B, 'B', -8, 18)}${T(C, 'C', 8, 18)}${T(M, 'M', -15, 4)}${T(N, 'N', 15, 4)}</svg>`;
      $('#e', box).innerHTML = `${K.mx(`MN ${Math.abs(mn * 10 - Math.round(mn * 10)) > 1e-9 ? '≈' : '='} ${String(Math.round(mn * 10) / 10).replace('.', ',')} cm`)}<p>${par ? '(MN) est parallèle à (BC)' : '(MN) n’est pas parallèle à (BC)'}</p>`;
      if (!touched) return;
      if (tm === 5 && tn === 5) { if (!from) from = A; else if (Math.abs(ax - from[0]) + Math.abs(ay - from[1]) >= 3) tick(0); } else from = null;
      if (par && tm > 5) tick(1);
      if (tm === 5 && !par) tick(2);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  const q4 = pic('Une énigme', `<circle cx="160" cy="55" r="46" fill="var(--x2)"/><text x="160" y="72" class="w">?</text>${spark(70, 30)}${spark(252, 76)}`);
  const lab = pic('Des instruments de géométrie', '<path d="M70 92V18l96 74Z" fill="var(--x1)"/><path d="M92 76V60l22 16Z" fill="var(--card)"/><rect x="186" y="70" width="90" height="22" rx="3" fill="var(--u)"/><path d="M196 70v8M210 70v12M224 70v8M238 70v12M252 70v8M266 70v12" stroke="var(--ink)" stroke-width="2"/>');
  const loupe = pic('Une loupe sur un raisonnement', '<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>');
  const vrai = pic('Vrai ou faux', '<circle cx="118" cy="55" r="40" fill="var(--x1)"/><path d="M100 56l13 13 25-27" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="212" cy="55" r="40" fill="var(--bad)"/><path d="M198 41l28 28M226 41l-28 28" stroke="#fff" stroke-width="9" stroke-linecap="round"/>');
  const cible = pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>');
  /* scènes d'accroche : elles bougent avant la réponse, la preuve ne se joue qu'après la bonne */
  const man = (x, c) => `<g transform="translate(${x} 0)"><g class="breathe"><circle cx="0" cy="62" r="13" fill="${c}"/><path d="M0 76v34M0 84l-16 14M0 84l16 14M0 110l-12 26M0 110l12 26" stroke="${c}" stroke-width="6" stroke-linecap="round" fill="none"/></g></g>`;
  const scene = (label, body) => `<svg class="scene" viewBox="0 0 360 180" role="img" aria-label="${label}" direction="ltr">${body}</svg>`;
  const HOOK = {
    sym: { voix: 'voix/miroir.mp3?v=1', say: 'رجعتي بمتر واحد… وتصويرتك؟ رد بالك، فيها فخ!', fig: scene('Un élève devant un grand miroir, avec son image', `<path d="M0 140h360" class="floor"/><rect x="176" y="14" width="8" height="126" rx="3" class="glass"/><path class="shine" d="M177 120l6-18"/><g class="me">${man(130, 'var(--u)')}</g><g class="twin">${man(230, 'var(--x2)')}</g><g class="gap0"><path d="M130 158H180M130 151v14M180 151v14" class="rule"/><text x="155" y="176">2 m</text></g><g class="gap1"><path d="M105 158H255M105 151v14M255 151v14" class="rule"/><text x="180" y="176">6 m</text></g>`) },
    mid: { voix: 'voix/mare.mp3?v=1', say: 'تقيس الضاية بلا ما تفزگ رجليك… كيفاش؟', fig: scene('Une mare entre B et C et un point A sur la terre ferme', `<ellipse cx="180" cy="142" rx="112" ry="26" class="water"/><ellipse cx="150" cy="140" rx="22" ry="6" class="wave"/><ellipse cx="212" cy="147" rx="18" ry="5" class="wave w2"/><path d="M180 18L50 142M180 18L310 142" class="way"/><path d="M50 142H310" class="ask"/><path d="M115 80H245" class="mn"/><circle cx="180" cy="18" r="6" fill="var(--ink)"/><circle cx="115" cy="80" r="6" fill="var(--u)"/><circle cx="245" cy="80" r="6" fill="var(--u)"/><circle cx="50" cy="142" r="6" fill="var(--ink)"/><circle cx="310" cy="142" r="6" fill="var(--ink)"/><circle class="walk" r="8" fill="var(--x1)"/><text x="180" y="14" dy="-2">A</text><text x="36" y="146">B</text><text x="324" y="146">C</text><text x="98" y="78">M</text><text x="262" y="78">N</text><text x="180" y="72">35 m</text><text x="180" y="138" class="q0">? m</text><text x="180" y="138" class="q1">70 m</text>`) },
  };

  const covers = {
    sym: pic('Deux triangles de part et d’autre d’un axe', '<path d="M160 6v100" stroke="var(--bad)" stroke-width="4" stroke-dasharray="10 7"/><path d="M140 20L80 92h60Z" fill="var(--u)"/><path d="M180 20l60 72h-60Z" fill="var(--x2)"/>'),
    mid: pic('Un triangle et sa droite des milieux', '<path d="M160 8L84 100h152Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><path d="M84 100h152" stroke="var(--x2)" stroke-width="7"/><path d="M122 54h76" stroke="var(--x1)" stroke-width="7"/><circle cx="122" cy="54" r="7" fill="var(--u)"/><circle cx="198" cy="54" r="7" fill="var(--u)"/>'),
  };
  const lesson = (id, title, labName, gens, views) => ({
    hook: HOOK[id], title, views: [...views, K.train(4, gens, NOTE)], art: [q4, lab, loupe, vrai, cible], cover: covers[id],
    sess: [['L’énigme', 'اللغز', 'Ton estimation d’abord'], labName, ['Le détective', 'المحقق', 'Trouver la ligne fausse'], ['Vrai ou faux ?', 'صحيح أم خطأ؟', 'Décider vite, et savoir pourquoi'], ['L’entraînement', 'التمرين', 'Des exercices qui changent à chaque fois']],
  });

  return {
    sym: lesson('sym', ['La symétrie axiale', 'التماثل المحوري', 'Ton image dans un miroir n’est pas où tu la crois.', 'صورتك في المرآة ليست حيث تظن.'],
      ['Place l’image', 'ضع المماثل', 'Trois axes, dont un penché'], G.sym, [
      K.estimate(0, { hook: HOOK.sym, t: 'Le miroir', ta: 'المرآة', q: 'Tu es à 2 m d’un grand miroir. Tu recules de 1 m. La distance entre toi et ton image augmente de…', qa: 'أنت على بعد 2 m من المرآة وتتراجع 1 m. المسافة بينك وبين صورتك تزداد بـ…',
        opts: [['0 m', 'لا تتغير', 'L’image ne reste pas sur place : elle bouge aussi.', 'الصورة لا تبقى في مكانها.'], ['1 m', 'متر واحد', 'Toi, tu recules de 1 m. Mais ton image, que fait-elle ?', 'أنت تتراجع مترا، وماذا تفعل صورتك؟'], ['2 m', 'متران', 'L’image est aussi loin derrière le miroir que toi devant : tu recules de 1 m, elle aussi. [[4 → 6]] m.', 'الصورة تبعد خلف المرآة بقدر بعدك أمامها: تتحرك هي أيضا.']], good: 2 }),
      miroir,
      K.detective(2, [
        { l: ['(Δ) est la médiatrice de [AA′]', 'donc (AA′) ⊥ (Δ)', 'et le milieu de [AA′] est A'], bad: 2, f: 'Le milieu de [AA′] est un point de (Δ), pas le point A.', a: 'منتصف [AA′] نقطة من المحور وليس A.' },
        { l: ['A′ et B′ sont les symétriques de A et B', 'donc A′B′ = 2 × AB'], bad: 1, f: 'La symétrie conserve les longueurs : A′B′ = AB.', a: 'التماثل يحافظ على المسافات: A′B′ = AB.' },
        { l: ['M appartient à (Δ)', 'donc son symétrique est M lui-même', 'et MM′ = 2 cm'], bad: 2, f: 'M′ = M, donc MM′ = 0.', a: 'M′ = M إذن MM′ = 0.' },
      ]),
      K.vf(3, [
        ['Le symétrique d’un cercle a le même rayon.', true, 'La symétrie conserve les longueurs.', 'التماثل يحافظ على المسافات.'],
        ['Trois points alignés ont des images alignées.', true, 'La symétrie conserve l’alignement.', 'التماثل يحافظ على الاستقامية.'],
        ['Un segment et son symétrique sont toujours parallèles.', false, 'Seulement dans certaines positions : un segment penché par rapport à (Δ) a une image penchée de l’autre côté.', 'ليس دائما: يتوقف على وضعية القطعة بالنسبة للمحور.'],
        ['Un carré a 4 axes de symétrie.', true, 'Les deux diagonales et les deux médiatrices des côtés.', 'القطران وواسطا الأضلاع.'],
        ['La diagonale d’un rectangle non carré est un axe de symétrie.', false, 'En pliant le long de la diagonale, les deux moitiés ne se superposent pas.', 'عند الطي على القطر لا يتطابق النصفان.'],
      ]),
    ]),
    mid: lesson('mid', ['La droite des milieux', 'مستقيم المنتصفين', 'Mesurer une longueur que l’on ne peut pas parcourir.', 'قياس طول لا يمكن قطعه.'],
      ['Deux points qui glissent', 'نقطتان تنزلقان', 'Quand (MN) devient-elle parallèle ?'], G.mid, [
      K.estimate(0, { hook: HOOK.mid, t: 'La mare', ta: 'البركة', q: 'Une mare sépare B et C. D’un point A, tu vas jusqu’au milieu M de [AB] et au milieu N de [AC]. Tu mesures MN = 35 m. Et BC ?', qa: 'بركة تفصل B عن C. من A تصل إلى منتصفي [AB] و [AC] وتقيس MN = 35 m. كم BC؟',
        opts: [['35 m', '35 مترا', 'MN est plus près de A : le triangle s’élargit en descendant.', 'المثلث يتسع كلما ابتعدنا عن A.'], ['70 m', '70 مترا', 'BC est le double de MN. La suite de la leçon montre pourquoi on peut l’affirmer.', 'BC ضعف MN، وسيظهر السبب في الدرس.'], ['On ne peut pas savoir sans la forme du triangle.', 'لا يمكن دون معرفة شكل المثلث', 'Surprenant : la forme ne compte pas. Tu le vérifieras au labo.', 'الشكل لا يؤثر، ستتحقق في المختبر.']], good: 1 }),
      milieux,
      K.detective(2, [
        { l: ['M milieu de [AB], N milieu de [AC]', 'donc (MN) // (BC)', 'et MN = 2 × BC'], bad: 2, f: 'C’est l’inverse : BC = 2 × MN.', a: 'العكس: BC = 2 × MN.' },
        { l: ['M milieu de [AB], N un point de [AC]', 'donc (MN) // (BC)'], bad: 1, f: 'N doit être le milieu de [AC] : avec un seul milieu, rien n’est sûr.', a: 'يجب أن يكون N منتصف [AC].' },
        { l: ['M milieu de [AB] et (MN) // (BC)', 'N est sur [AC]', 'donc AN = AC'], bad: 2, f: 'La réciproque dit : N est le milieu de [AC], donc AN = AC ÷ 2.', a: 'N منتصف [AC] إذن AN = AC ÷ 2.' },
      ]),
      K.vf(3, [
        ['La droite des milieux est parallèle au troisième côté.', true, 'C’est la propriété directe.', 'هذه هي الخاصية المباشرة.'],
        ['Un triangle a une seule droite des milieux.', false, 'Il en a trois, une pour chaque paire de côtés.', 'له ثلاثة مستقيمات.'],
        ['Si MN = BC ÷ 2, alors M et N sont forcément les milieux.', false, 'Avec BC = 8 cm, par exemple, un segment de 4 cm peut aussi joindre d’autres points des deux côtés. La longueur seule ne suffit pas.', 'الطول وحده لا يكفي.'],
        ['Si BC = 9 cm, le segment des milieux mesure 4,5 cm.', true, 'La moitié de 9.', 'نصف 9.'],
        ['La parallèle à (BC) passant par le milieu de [AB] coupe [AC] en son milieu.', true, 'C’est la réciproque.', 'هذه هي الخاصية العكسية.'],
      ]),
    ]),
  };
};
