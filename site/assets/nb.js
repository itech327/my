/* Leçons sur les nombres rationnels : générateurs purs (testés par node et Python) puis les écrans. */
const NBG = (Z => {
  const { Q, add, sub, mul, div, eq } = Z, M = '−';
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const nz = (r, a, b) => { let v = 0; while (!v) v = int(r, a, b); return v; };
  const pick = (r, l) => l[int(r, 0, l.length - 1)];
  const neg = a => [-a[0], a[1]];
  const fr = a => a[1] === 1 ? `${a[0] < 0 ? M : ''}${Math.abs(a[0])}` : `${a[0] < 0 ? M : ''}{${Math.abs(a[0])}/${a[1]}}`;
  const par = a => a[0] < 0 ? `(${fr(a)})` : fr(a);
  const n = v => v < 0 ? `(${M}${-v})` : String(v);
  const make = o => {
    const seen = [o.ans[0]];
    o.traps = o.traps.filter(([v]) => v && !seen.some(s => eq(s, v)) && seen.push(v)).map(([v, f, a]) => [[v], f, a]);
    return o;
  };
  const ex = (kind, what, whatAr, q, ans, traps, hint) => make({ kind, what, whatAr, q, ans: [ans], traps, hint });
  const SIGN = ['Vérifie le signe : deux signes identiques donnent +, deux signes différents donnent −.', 'تحقق من الإشارة: إشارتان متماثلتان تعطيان + ومختلفتان تعطيان −.'];
  const DEN = ['On n’additionne pas les dénominateurs : on garde un dénominateur commun.', 'لا نجمع المقامين: نحتفظ بمقام موحد.'];
  const NUM = ['En changeant le dénominateur, il faut aussi multiplier le numérateur.', 'عند توحيد المقامات نضرب البسط أيضاً.'];
  /* fraction propre et irréductible a/d */
  const proper = (r, d) => { for (;;) { const f = Q(int(r, 1, d - 1), d); if (f[1] === d) return f; } };

  const rat = [
    r => { const b = pick(r, [2, 4, 5, 8]) * pick(r, [1, -1]); let a = nz(r, -15, 15); while (a % b === 0) a = nz(r, -15, 15); const s = Q(a, b);
      return ex('Un quotient', 'Calcule le quotient', 'احسب الخارج', `${n(a)} ÷ ${n(b)}`, s,
        [[neg(s), ...SIGN], [Q(b, a), 'La division est à l’envers : le premier nombre va au numérateur.', 'القسمة معكوسة: العدد الأول في البسط.']], ['Le signe d’abord, puis les distances à zéro.', 'الإشارة أولاً ثم المسافتان عن الصفر.']); },
    r => { const d = pick(r, [3, 4, 5, 7]), f = proper(r, d), k = int(r, 2, 6), sa = pick(r, [1, -1]), sb = pick(r, [1, -1]), s = Q(sa * sb * f[0], f[1]);
      return Object.assign(ex('Simplifier', 'Écris sous forme irréductible', 'اختزل إلى أبسط شكل', `${n(sa * f[0] * k)} ÷ ${n(sb * d * k)}`, s,
        [[neg(s), ...SIGN], [Q(sa * sb * f[1], f[0]), 'La fraction est retournée.', 'الكسر مقلوب.']], ['Divise en haut et en bas par le même nombre.', 'اقسم البسط والمقام على نفس العدد.']), { irr: true }); },
    r => { const d = pick(r, [2, 3, 4, 5, 7]), a = d * int(r, 0, 2) + int(r, 1, d - 1), s = Q(a, d), k = r() < .5;
      return ex('L’opposé', 'Donne l’opposé', 'أعط مقابل العدد', k ? `−{${a}/${d}}` : `{${a}/${d}}`, k ? s : neg(s),
        [[k ? neg(s) : s, 'L’opposé change le signe.', 'المقابل يغيّر الإشارة.'], [Q(d, a), 'Ne confonds pas l’opposé (changer le signe) et l’inverse (retourner).', 'لا تخلط بين المقابل (تغيير الإشارة) والمقلوب.'], [Q(-d, a), 'Ne confonds pas l’opposé (changer le signe) et l’inverse (retourner).', 'لا تخلط بين المقابل (تغيير الإشارة) والمقلوب.']], ['Même distance à zéro, de l’autre côté.', 'نفس المسافة عن الصفر في الجهة الأخرى.']); },
  ];

  const addi = [
    r => { const d = pick(r, [5, 7, 9, 11]), top = () => { for (;;) { const v = nz(r, -8, 8); if (Q(v, d)[1] === d) return v; } }, a = top(), b = top(), s = Q(a + b, d), m = r() < .5, res = m ? Q(a - b, d) : s;
      const w = v => v < 0 ? `(${M}{${-v}/${d}})` : `{${v}/${d}}`;
      return ex('Même dénominateur', 'Calcule', 'احسب', `${w(a)} ${m ? M : '+'} ${w(b)}`, res,
        [[m ? Q(a + b, d) : Q(a - b, d), 'Regarde bien l’opération et le signe de chaque nombre.', 'انتبه للعملية ولإشارة كل عدد.'], [Q(m ? a - b : a + b, 2 * d), ...DEN], [neg(res), ...SIGN]], ['Garde le dénominateur et calcule avec les numérateurs.', 'احتفظ بالمقام واحسب بالبسطين.']); },
    r => { const [d, e] = pick(r, [[2, 3], [3, 4], [2, 5], [4, 6], [3, 5]]), a = proper(r, d), b = proper(r, e), m = r() < .5, s = m ? sub(a, b) : add(a, b);
      return ex('Deux dénominateurs', 'Calcule', 'احسب', `${fr(a)} ${m ? M : '+'} ${fr(b)}`, s,
        [[Q(m ? a[0] - b[0] : a[0] + b[0], m ? d - e : d + e), ...DEN], [Q(m ? a[0] - b[0] : a[0] + b[0], d * e / (d === 4 && e === 6 ? 2 : 1)), ...NUM]], ['Cherche d’abord le même dénominateur.', 'ابحث أولاً عن مقام موحد.']); },
    r => { const d = pick(r, [2, 3, 4, 5, 8]), a = proper(r, d), k = nz(r, -4, 4), s = sub([k, 1], a);
      return ex('Un entier et une fraction', 'Calcule', 'احسب', `${n(k)} − ${fr(a)}`, s,
        [[Q(k - a[0], d), 'L’entier s’écrit d’abord avec le même dénominateur.', 'نكتب العدد الصحيح بنفس المقام أولاً.'], [add([k, 1], a), 'C’est une soustraction.', 'إنها عملية طرح.']], ['Écris l’entier comme une fraction de même dénominateur.', 'اكتب العدد الصحيح على شكل كسر بنفس المقام.']); },
    r => { const d = pick(r, [3, 4, 5, 7]), a = proper(r, d), b = proper(r, d), s = add(a, b);
      return ex('Soustraire un négatif', 'Calcule', 'احسب', `${fr(a)} − (−${fr(b)})`, s,
        [[sub(a, b), 'Soustraire un nombre, c’est ajouter son opposé.', 'طرح عدد هو إضافة مقابله.'], [neg(s), ...SIGN]], ['Transforme la soustraction en addition de l’opposé.', 'حوّل الطرح إلى جمع المقابل.']); },
  ];

  const mult = [
    r => { const d = pick(r, [3, 4, 5, 7]), e = pick(r, [2, 3, 5]), a = neg(proper(r, d)), b0 = proper(r, e), b = r() < .5 ? neg(b0) : b0, s = mul(a, b);
      return ex('Produit', 'Calcule', 'احسب', `${par(a)} × ${par(b)}`, s,
        [[neg(s), ...SIGN], [add(a, b), 'C’est un produit : on multiplie les numérateurs entre eux et les dénominateurs entre eux.', 'إنه جداء: نضرب البسطين والمقامين.']], ['Signe, puis numérateurs entre eux et dénominateurs entre eux.', 'الإشارة ثم البسط في البسط والمقام في المقام.']); },
    r => { const d = pick(r, [3, 4, 5]), e = pick(r, [2, 3, 7]), a = proper(r, d), b0 = proper(r, e), b = r() < .5 ? neg(b0) : b0, s = div(a, b);
      return ex('Quotient', 'Calcule', 'احسب', `${fr(a)} ÷ ${par(b)}`, s,
        [[mul(a, b), 'Diviser, c’est multiplier par l’inverse : retourne la deuxième fraction.', 'القسمة ضرب في المقلوب: اقلب الكسر الثاني.'], [div(b, a), 'On retourne la deuxième fraction, pas la première.', 'نقلب الكسر الثاني لا الأول.'], [neg(s), ...SIGN]], ['Multiplie par l’inverse de la deuxième fraction.', 'اضرب في مقلوب الكسر الثاني.']); },
    r => { const d = pick(r, [3, 5, 7, 8]), a = proper(r, d), k = pick(r, [-6, -4, -3, -2, 2, 3, 4, 6]), s = mul(a, [k, 1]);
      return ex('Fois un entier', 'Calcule', 'احسب', `${fr(a)} × ${n(k)}`, s,
        [[Q(a[0] * k, a[1] * k), 'L’entier multiplie seulement le numérateur.', 'العدد الصحيح يُضرب في البسط فقط.'], [neg(s), ...SIGN]], ['Un entier k s’écrit k sur 1.', 'العدد الصحيح k يكتب k على 1.']); },
  ];

  const qop = [
    r => { const d = pick(r, [2, 3, 4]), a = proper(r, d), b = proper(r, pick(r, [3, 4, 5])), k = nz(r, -4, 4), s = add(a, mul(b, [k, 1]));
      return ex('Priorité du produit', 'Calcule', 'احسب', `${fr(a)} + ${fr(b)} × ${n(k)}`, s,
        [[mul(add(a, b), [k, 1]), 'La multiplication passe avant l’addition.', 'الضرب قبل الجمع.']], ['Cherche d’abord le produit.', 'ابدأ بالجداء.']); },
    r => { const d = pick(r, [2, 4, 5]), a = proper(r, d), k = int(r, 1, 3), m = nz(r, -6, 6), s = mul(sub(a, [k, 1]), [m, 1]);
      return ex('Parenthèses', 'Calcule', 'احسب', `(${fr(a)} − ${k}) × ${n(m)}`, s,
        [[sub(a, [k * m, 1]), 'La parenthèse se calcule d’abord, avant de multiplier.', 'نحسب ما بين القوسين أولاً.'], [neg(s), ...SIGN]], ['Calcule la parenthèse d’abord.', 'احسب القوس أولاً.']); },
    r => { const a = proper(r, pick(r, [3, 4, 5])), b = proper(r, pick(r, [2, 3])), c = proper(r, pick(r, [2, 4])), q = div(a, b), s = sub(q, c);
      return ex('Quotient puis différence', 'Calcule', 'احسب', `${fr(a)} ÷ ${fr(b)} − ${fr(c)}`, s,
        [[sub(mul(a, b), c), 'Diviser, c’est multiplier par l’inverse.', 'القسمة ضرب في المقلوب.'], [eq(b, c) ? null : div(a, sub(b, c)), 'La division passe avant la soustraction.', 'القسمة قبل الطرح.']], ['La division d’abord, la soustraction ensuite.', 'القسمة أولاً ثم الطرح.']); },
  ];
  return { G: { rat, add: addi, mult, qop }, fr, par };
})(typeof QG !== 'undefined' ? QG : require('./q.js'));
if (typeof module !== 'undefined') module.exports = NBG;

if (typeof window !== 'undefined') window.NB = ({ $, $$, esc, toast, finish, pic, spark }, K) => {
  const { mx, tx, bi, why, head } = K, Z = QG, G = NBG.G, fr = NBG.fr, M = '−';
  const dec = q => { const v = q[0] / q[1], t = Math.round(v * 100) / 100; return (Math.abs(t - v) > 1e-9 ? '≈ ' : '') + String(t).replace('-', M).replace('.', ','); };
  const slider = (id, label, min, max, val) => `<label class="sl">${label} <input type="range" id="${id}" min="${min}" max="${max}" step="1" value="${val}"><b id="v${id}"></b></label>`;
  const missions = list => `<ul class="missions">${list.map((m, i) => `<li data-m="${i}">${tx(m[0])}<p class="ar">${tx(m[1])}</p></li>`).join('')}</ul>`;
  const tick = (el, got, i, total, n) => { if (got.has(i)) return; got.add(i); $(`[data-m="${i}"]`, el).classList.add('ok'); toast('Mission réussie'); if (got.size === total) finish(n); };

  /* ---- labo 1 : le quotient sur la droite graduée ---- */
  const droite = el => {
    const box = head(el, 'Le quotient sur la droite', 'الخارج على المستقيم المدرج'), B = [-4, -3, -2, -1, 1, 2, 3, 4], got = new Set();
    const ms = [['Obtiens [[−{3/2}]].', 'احصل على [[−{3/2}]].'], ['Obtiens un nombre positif avec a et b négatifs.', 'احصل على عدد موجب و a و b سالبان.'], ['Obtiens zéro.', 'احصل على الصفر.']];
    box.innerHTML = `${bi('Règle a et b : où tombe le quotient a ÷ b ?', 'غيّر a و b : أين يقع الخارج؟')}<div id="fig"></div>${slider('a', 'a', -8, 8, 3)}${slider('b', 'b', 0, 7, 7)}<div class="eq" id="e" aria-live="polite"></div><p id="s"></p>${missions(ms)}`;
    const draw = touched => {
      const a = +$('#a', box).value, b = B[+$('#b', box).value], q = Z.Q(a, b), x = 180 + 20 * q[0] / q[1];
      $('#va', box).textContent = String(a).replace('-', M); $('#vb', box).textContent = String(b).replace('-', M);
      $('#fig', box).innerHTML = `<svg class="line" viewBox="0 0 360 70" role="img" aria-label="Droite graduée de −8 à 8"><path class="ax" d="M8 34H352${Array.from({ length: 17 }, (_, i) => `M${20 + i * 20} ${i === 8 ? 24 : 29}V${i === 8 ? 44 : 39}`).join('')}"/>${[-8, -6, -4, -2, 0, 2, 4, 6, 8].map(k => `<text x="${180 + 20 * k}" y="60">${String(k).replace('-', M)}</text>`).join('')}<circle class="pt" cx="${x}" cy="34" r="7"/></svg>`;
      $('#e', box).innerHTML = mx(`${a < 0 ? `(${M}${-a})` : a} ÷ ${b < 0 ? `(${M}${-b})` : b} = ${fr(q)}${q[1] === 1 ? '' : `  (${dec(q)})`}`);
      $('#s', box).innerHTML = a === 0 ? tx('Zéro divisé par un nombre non nul donne zéro.') : (a < 0) === (b < 0) ? tx('Même signe : le quotient est positif, à droite de zéro.') : tx('Signes différents : le quotient est négatif, à gauche de zéro.');
      if (!touched) return;
      if (q[0] === -3 && q[1] === 2) tick(box, got, 0, 3, 1);
      if (a < 0 && b < 0) tick(box, got, 1, 3, 1);
      if (a === 0) tick(box, got, 2, 3, 1);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* barre d'unités : `n` parts coloriées sur des unités coupées en `d` */
  const barre = (n, d, cls, y, units = 2) => Array.from({ length: units * d }, (_, i) => `<rect class="${i < n ? cls : 'c0'}" x="${4 + i * 176 / d}" y="${y}" width="${176 / d}" height="26"/>`).join('') + Array.from({ length: units + 1 }, (_, i) => `<path class="ax" d="M${4 + i * 176} ${y - 4}v34"/>`).join('');
  const lcm = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return a * b / x; };
  /* quatre curseurs a/b et c/d avec a ≤ b, c ≤ d */
  const deux = (box, start, n = ['a', 'b', 'c', 'd']) => {
    const get = () => {
      const b = +$('#b', box).value, d = +$('#d', box).value;
      $('#a', box).value = Math.min(+$('#a', box).value, b); $('#c', box).value = Math.min(+$('#c', box).value, d);
      const a = +$('#a', box).value, c = +$('#c', box).value;
      for (const [k, v] of Object.entries({ a, b, c, d })) $('#v' + k, box).textContent = v;
      return { a, b, c, d };
    };
    return { html: slider('a', n[0], 0, 6, start[0]) + slider('b', n[1], 2, 6, start[1]) + slider('c', n[2], 0, 6, start[2]) + slider('d', n[3], 2, 6, start[3]), get };
  };

  /* ---- labo 2 : additionner avec le même découpage ---- */
  const bandes = el => {
    const box = head(el, 'Le même découpage', 'نفس التقسيم'), got = new Set(), s = deux(box, [1, 2, 1, 4], ['haut bleu', 'bas bleu', 'haut vert', 'bas vert'].map((t, i) => `<span>${t}<br><small class="ar">${i % 2 ? 'المقام' : 'البسط'}</small></span>`));
    const ms = [['Obtiens [[{5/6}]].', 'احصل على [[{5/6}]].'], ['Obtiens exactement 1 avec deux dénominateurs différents (aucune barre vide ni pleine).', 'احصل على 1 بالضبط بمقامين مختلفين.'], ['Dépasse 1.', 'تجاوز 1.']];
    box.classList.add('bn'); box.innerHTML = `${bi('Deux fractions, une somme. Fais glisser les curseurs : la troisième barre montre le découpage commun.', 'كسران ومجموعهما. حرك المؤشرات: الشريط الثالث يبين التقسيم المشترك.')}${bi('Chaque barre va de 0 à 2 : le trait du milieu marque 1.', 'كل شريط يمتد من 0 إلى 2، والخط الأوسط هو 1.')}<div id="fig"></div>${s.html}<div class="eq" id="e" aria-live="polite"></div>${missions(ms)}`;
    const draw = touched => {
      const { a, b, c, d } = s.get(), L = lcm(b, d), p = a * L / b, q = c * L / d, sum = Z.Q(p + q, L);
      const third = Array.from({ length: 2 * L }, (_, i) => `<rect class="${i < p ? 'c1' : i < p + q ? 'c2' : 'c0'}" x="${4 + i * 176 / L}" y="96" width="${176 / L}" height="26"/>`).join('') + [0, 1, 2].map(i => `<path class="ax" d="M${4 + i * 176} 92v34"/>`).join('');
      $('#fig', box).innerHTML = `<svg class="line" viewBox="0 0 360 148" role="img" aria-label="Trois barres de 0 à 2 : les deux fractions et leur somme">${barre(a, b, 'c1', 6)}${barre(c, d, 'c2', 46)}${third}<text x="8" y="142">0</text><text x="180" y="142">1</text><text x="352" y="142">2</text></svg>`;
      $('#e', box).innerHTML = mx(`{${a}/${b}} + {${c}/${d}} = {${p}/${L}} + {${q}/${L}} = ${fr([p + q, L])}${sum[1] === L ? '' : ' = ' + fr(sum)}`);
      if (!touched) return;
      if (sum[0] === 5 && sum[1] === 6) tick(box, got, 0, 3, 1);
      if (sum[0] === 1 && sum[1] === 1 && b !== d && a > 0 && a < b && c > 0 && c < d) tick(box, got, 1, 3, 1);
      if (sum[0] > sum[1]) tick(box, got, 2, 3, 1);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo 3 : la fraction d'une fraction ---- */
  const rectangle = el => {
    const box = head(el, 'Une part d’une part', 'جزء من جزء'), got = new Set(), s = deux(box, [2, 3, 1, 2], [['colonnes prises', 'أعمدة مأخوذة'], ['colonnes en tout', 'كل الأعمدة'], ['lignes prises', 'صفوف مأخوذة'], ['lignes en tout', 'كل الصفوف']].map(([t, a]) => `<span>${t}<br><small class="ar">${a}</small></span>`));
    const ms = [['Obtiens [[{1/2}]] sans prendre aucune unité entière.', 'احصل على [[{1/2}]] دون أخذ الوحدة كاملة.'], ['Obtiens [[{1/4}]].', 'احصل على [[{1/4}]].'], ['Obtiens zéro.', 'احصل على الصفر.']];
    box.classList.add('bn'); box.innerHTML = `${bi('Une tablette de chocolat : on prend une part des colonnes, puis une part de cette part en lignes. Fais glisser les curseurs.', 'لوح شوكولاتة: نأخذ جزءاً من الأعمدة ثم جزءاً من هذا الجزء في الصفوف. حرك المؤشرات.')}${bi('Les cases orange montrent le produit.', 'المربعات البرتقالية تمثل الجداء.')}<div id="fig"></div>${s.html}<div class="eq" id="e" aria-live="polite"></div>${missions(ms)}`;
    const draw = touched => {
      const { a, b, c, d } = s.get(), q = Z.mul(Z.Q(a, b), Z.Q(c, d)), w = 280 / b, h = 180 / d;
      $('#fig', box).innerHTML = `<svg class="line" viewBox="0 0 288 188" role="img" aria-label="Tablette de ${b} colonnes et ${d} lignes">${Array.from({ length: b * d }, (_, i) => { const x = i % b, y = Math.floor(i / b); return `<rect class="${x < a ? (y < c ? 'c3' : 'c1') : 'c0'}" x="${4 + x * w}" y="${4 + y * h}" width="${w}" height="${h}"/>`; }).join('')}</svg>`;
      $('#e', box).innerHTML = mx(`{${a}/${b}} × {${c}/${d}} = {${a * c}/${b * d}}${q[1] === b * d ? '' : ' = ' + fr(q)}`);
      if (!touched) return;
      if (q[0] === 1 && q[1] === 2 && a < b && c < d) tick(box, got, 0, 3, 1);
      if (q[0] === 1 && q[1] === 4) tick(box, got, 1, 3, 1);
      if (q[0] === 0) tick(box, got, 2, 3, 1);
    };
    $$('input', box).forEach(i => i.oninput = () => draw(true)); draw(false);
  };

  /* ---- labo 4 : toucher l'opération à faire maintenant ---- */
  const prio = el => {
    const box = head(el, 'Quelle opération d’abord ?', 'بأي عملية نبدأ؟');
    /* valeurs, opérations, intervalle des opérations entre parenthèses */
    const E = [{ v: [[1, 2], [3, 4], [2, 3]], o: ['+', '×'] }, { v: [[1, 2], [3, 4], [8, 1]], o: ['−', '×'], p: 0 }, { v: [[5, 6], [1, 3], [2, 1], [1, 1]], o: ['−', '÷', '+'] }];
    let k = 0, v, o, p;
    const run = { '+': Z.add, '−': Z.sub, '×': Z.mul, '÷': Z.div };
    const prec = i => i < 0 || i >= o.length ? 0 : (i === p ? 10 : 0) + (o[i] === '×' || o[i] === '÷' ? 2 : 1);
    const show = msg => {
      const num = (q, i) => (i === p ? '( ' : '') + mx(q[0] < 0 && i ? `(${fr(q)})` : fr(q)) + (p !== undefined && i === p + 1 ? ' )' : '');
      box.innerHTML = `${bi('Touche l’opération que l’on peut faire maintenant.', 'المس العملية التي يمكن إنجازها الآن.')}<p>${k + 1} / ${E.length}</p><p class="eq" id="x">${num(v[0], 0)}${o.map((s, i) => ` <button type="button" class="opq" data-i="${i}" aria-label="Opération ${s}">${s}</button> ${num(v[i + 1], i + 1)}`).join('')}</p><div id="fb" aria-live="polite">${msg || ''}</div>`;
      $$('[data-i]', box).forEach(b => b.onclick = () => {
        const i = +b.dataset.i;
        if (!(prec(i - 1) < prec(i) && prec(i + 1) <= prec(i))) { $('#fb', box).innerHTML = why(false, 'Pas encore : parenthèses d’abord, puis × et ÷, puis + et −, de gauche à droite.', 'ليس بعد: القوسان أولاً ثم × و ÷ ثم + و − من اليسار إلى اليمين.'); return; }
        const r = run[o[i]](v[i], v[i + 1]);
        v.splice(i, 2, r); o.splice(i, 1); if (i === p) p = undefined; else if (p > i) p--;
        if (o.length) { show(why(true, 'Bien : une opération de moins.', 'أحسنت: عملية أقل.')); return; }
        box.innerHTML = `<p class="eq">${mx('= ' + fr(v[0]))}</p>${why(true, 'Résultat obtenu dans le bon ordre.', 'وصلت إلى النتيجة بالترتيب الصحيح.')}<div class="row"><button${k < E.length - 1 ? ' class="primary"' : ''} type="button" id="nc">${k < E.length - 1 ? 'Expression suivante' : 'Recommencer les trois'}</button></div>`;
        if (k === E.length - 1) finish(1);
        $('#nc', box).onclick = () => { if (k < E.length - 1) k++; else k = 0; load(); };
      });
    };
    const load = () => { v = E[k].v.map(x => x.slice()); o = E[k].o.slice(); p = E[k].p; show(); };
    load();
  };

  const q4 = t => pic(t, `<circle cx="160" cy="55" r="46" fill="var(--x2)"/><text x="160" y="72" class="w">?</text>${spark(70, 30)}${spark(252, 76)}`);
  const lab = pic('Des blocs à manipuler', '<rect x="86" y="30" width="46" height="46" fill="var(--x2)"/><rect x="137" y="30" width="46" height="46" fill="var(--x1)"/><rect x="188" y="30" width="46" height="46" fill="var(--u)"/><path d="M86 92h148" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>');
  const loupe = pic('Une loupe sur un calcul', '<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>');
  const vrai = pic('Vrai ou faux', '<circle cx="118" cy="55" r="40" fill="var(--x1)"/><path d="M100 56l13 13 25-27" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="212" cy="55" r="40" fill="var(--bad)"/><path d="M198 41l28 28M226 41l-28 28" stroke="#fff" stroke-width="9" stroke-linecap="round"/>');
  const cible = pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>');
  const covers = {
    rat: pic('Une droite graduée', '<path d="M30 70h260M50 60v20M110 60v20M170 56v28M230 60v20M270 60v20" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="70" r="11" fill="var(--u)"/><text x="170" y="104">0</text><text x="110" y="38">−½</text>' + spark(250, 30)),
    add: pic('Deux barres de parts', '<rect x="60" y="24" width="100" height="26" fill="var(--x2)"/><rect x="160" y="24" width="100" height="26" fill="var(--card)" stroke="var(--ink)"/><rect x="60" y="66" width="50" height="26" fill="var(--x1)"/><rect x="110" y="66" width="150" height="26" fill="var(--card)" stroke="var(--ink)"/>' + spark(290, 58)),
    mult: pic('Une tablette à partager', Array.from({ length: 12 }, (_, i) => `<rect x="${88 + i % 4 * 37}" y="${8 + Math.floor(i / 4) * 33}" width="34" height="30" rx="4" fill="${i % 4 < 3 && i < 8 ? 'var(--u)' : i % 4 < 3 ? 'var(--x2)' : 'var(--x1)'}"/>`).join('')),
    qop: pic('Les touches des quatre opérations', ['+', '−', '×', '÷'].map((o, i) => `<rect x="${34 + i * 66}" y="28" width="54" height="54" rx="10" fill="${['var(--x2)', 'var(--x1)', 'var(--u)', 'var(--bad)'][i]}"/><text x="${61 + i * 66}" y="68" class="w">${o}</text>`).join('')),
  };
  const lesson = (id, title, labName, gens, views) => ({
    hook: window.HOOKS[id], title, views: [...views, K.train(4, gens)], art: [q4('Un point d’interrogation'), lab, loupe, vrai, cible], cover: covers[id],
    sess: [['L’énigme', 'اللغز', 'Ton estimation d’abord'], labName, ['Le détective', 'المحقق', 'Trouver la ligne fausse'], ['Vrai ou faux ?', 'صحيح أم خطأ؟', 'Décider vite, et savoir pourquoi'], ['L’entraînement', 'التمرين', 'Des exercices qui changent à chaque fois']],
  });

  return {
    rat: lesson('rat', ['Les nombres rationnels', 'الأعداد الجذرية', 'Un signe mal placé, et le nombre saute de l’autre côté de zéro.', 'إشارة في غير موضعها تنقل العدد إلى الجهة الأخرى من الصفر.'],
      ['La droite graduée', 'المستقيم المدرج', 'Fais bouger le quotient'], G.rat, [
      K.estimate(0, { hook: window.HOOKS.rat, t: 'Trois écritures, une intruse', ta: 'ثلاث كتابات ودخيلة', q: 'Une de ces trois écritures ne désigne pas le même nombre que les deux autres. Laquelle ?', qa: 'إحدى هذه الكتابات لا تمثل نفس العدد. أيها؟',
        opts: [['[[(−3) ÷ 4]]', 'الأولى', 'Elle vaut [[−0,75]], comme [[3 ÷ (−4)]]. Cherche encore.', 'تساوي [[−0,75]] مثل الثانية.'], ['[[3 ÷ (−4)]]', 'الثانية', 'Elle vaut [[−0,75]], comme [[(−3) ÷ 4]]. Cherche encore.', 'تساوي [[−0,75]] مثل الأولى.'], ['[[(−3) ÷ (−4)]]', 'الثالثة', 'Deux nombres négatifs : le quotient est positif, [[{3/4}]]. Les deux autres valent [[−{3/4}]].', 'خارج عددين سالبين موجب، أما الآخران فسالبان.']], good: 2 }),
      droite,
      K.detective(2, [
        { l: ['x = (−8) ÷ (−2)', 'x = −(8 ÷ 2)', 'x = −4'], bad: 1, f: 'Deux signes identiques donnent un quotient positif : [[x = 4]].', a: 'خارج عددين لهما نفس الإشارة موجب: [[x = 4]].' },
        { l: ['{7/4} = 1 + {3/4}', '−{7/4} = −(1 + {3/4})', '−{7/4} = −1 + {3/4}'], bad: 2, f: 'L’opposé change les deux signes : [[−{7/4} = −1 − {3/4}]].', a: 'المقابل يغيّر إشارة الحدين معاً.' },
        { l: ['y = −{5/2}', 'y = −(5 ÷ 2)', 'y = −5,2'], bad: 2, f: 'La barre de fraction est une division, pas une virgule : [[−{5/2} = −2,5]].', a: 'خط الكسر قسمة وليس فاصلة: [[−2,5]].' },
      ]),
      K.vf(3, [
        ['{−3/5} = {3/−5}', true, 'Les deux valent [[−{3/5}]] : le signe moins peut être en haut ou en bas.', 'كلاهما يساوي [[−{3/5}]].'],
        ['{−2/−7} < 0', false, 'Deux signes moins : le quotient est positif.', 'إشارتا ناقص تعطيان خارجاً موجباً.'],
        ['−3 < −{9/4} < −2', true, '[[−{9/4} = −2,25]], entre [[−3]] et [[−2]].', '[[−2,25]] محصور بين [[−3]] و [[−2]].'],
        ['0 ÷ (−5) = 0', true, 'Zéro divisé par un nombre non nul vaut zéro.', 'صفر على عدد غير منعدم يساوي صفراً.'],
        ['−{1/2} < −{3/4}', false, '[[−0,75]] est plus à gauche que [[−0,5]] : c’est le plus petit.', '[[−0,75]] على يسار [[−0,5]] فهو الأصغر.'],
      ]),
    ]),
    add: lesson('add', ['Additionner et soustraire', 'الجمع والطرح', 'On ne peut additionner que des parts de même taille.', 'لا نجمع إلا أجزاء من نفس القد.'],
      ['Le même découpage', 'نفس التقسيم', 'Trois barres pour voir la somme'], G.add, [
      K.estimate(0, { hook: window.HOOKS.add, t: 'Yassine a-t-il raison ?', ta: 'هل ياسين على صواب؟', q: 'Yassine affirme que [[{1/2} + {1/3} = {2/5}]]. Sans calculer : peut-il avoir raison ?', qa: 'دون حساب: هل يمكن أن يكون محقاً؟',
        opts: [['Oui, c’est possible.', 'نعم، هذا ممكن.', 'Compare : [[{2/5}]] est plus petit que [[{1/2}]]. En ajoutant, le total aurait diminué ?', 'قارن: هل ينقص المجموع بعد الإضافة؟'], ['Non, c’est impossible.', 'لا، هذا مستحيل.', 'On ajoute une part positive à [[{1/2}]] : le résultat doit dépasser [[{1/2}]]. Or [[{2/5} < {1/2}]].', 'نضيف عدداً موجباً إلى [[{1/2}]] فيجب أن يكبر.'], ['Impossible à savoir sans calculer.', 'لا يمكن المعرفة دون حساب.', 'Un ordre de grandeur suffit : compare [[{2/5}]] avec [[{1/2}]].', 'يكفي التقدير: قارن العددين.']], good: 1 }),
      bandes,
      K.detective(2, [
        { l: ['{2/3} + {1/6}', '= {3/9}', '= {1/3}'], bad: 1, f: 'Mets d’abord au même dénominateur : [[{4/6} + {1/6} = {5/6}]].', a: 'نوحّد المقام أولاً: [[{5/6}]].' },
        { l: ['{3/4} − {5/4}', '= {−2/4}', '= {1/2}'], bad: 2, f: 'Le signe moins reste : [[{−2/4} = −{1/2}]].', a: 'إشارة ناقص تبقى: [[−{1/2}]].' },
        { l: ['{1/5} − (−{2/5})', '= {1/5} − {2/5}', '= −{1/5}'], bad: 1, f: 'Soustraire un négatif, c’est ajouter : [[{1/5} + {2/5} = {3/5}]].', a: 'طرح عدد سالب هو جمع: [[{3/5}]].' },
      ]),
      K.vf(3, [
        ['{2/7} + {3/7} = {5/14}', false, 'Le dénominateur ne change pas : [[{5/7}]].', 'المقام لا يتغير: [[{5/7}]].'],
        ['{1/2} − {3/4} = −{1/4}', true, '[[{2/4} − {3/4} = −{1/4}]].', 'بعد توحيد المقام نجد [[−{1/4}]].'],
        ['1 − {2/5} = {3/5}', true, '[[1 = {5/5}]].', '[[1 = {5/5}]].'],
        ['−{1/3} + {1/3} = 0', true, 'La somme de deux opposés est nulle.', 'مجموع عددين متقابلين منعدم.'],
        ['{1/4} + 0,5 = 0,54', false, '[[{1/4} = 0,25]], donc la somme vaut [[0,75]].', 'المجموع هو [[0,75]].'],
      ]),
    ]),
    mult: lesson('mult', ['Multiplier et diviser', 'الضرب والقسمة', 'Multiplier n’agrandit pas toujours, diviser ne rapetisse pas toujours.', 'الضرب لا يكبّر دائماً والقسمة لا تصغّر دائماً.'],
      ['Une part d’une part', 'جزء من جزء', 'La tablette montre le produit'], G.mult, [
      K.estimate(0, { hook: window.HOOKS.mult, t: 'Multiplier, ça agrandit ?', ta: 'هل الضرب يكبّر؟', q: 'Sans calculer : [[12 × {3/4}]] est…', qa: 'دون حساب: هذا الجداء…',
        opts: [['plus grand que 12', 'أكبر من 12', 'Tu prends seulement trois quarts de 12, pas 12 et plus.', 'أنت تأخذ ثلاثة أرباع 12 فقط.'], ['plus petit que 12', 'أصغر من 12', 'Trois quarts de 12 font 9 : multiplier par un nombre entre 0 et 1 réduit.', 'ثلاثة أرباع 12 هي 9: الضرب في عدد بين 0 و1 يصغّر.'], ['égal à 12', 'يساوي 12', 'Il faudrait multiplier par 1.', 'يساوي 12 فقط عند الضرب في 1.']], good: 1 }),
      rectangle,
      K.detective(2, [
        { l: ['{2/3} ÷ {4/5}', '= {3/2} × {4/5}', '= {12/10}'], bad: 1, f: 'On retourne la deuxième fraction : [[{2/3} × {5/4} = {5/6}]].', a: 'نقلب الكسر الثاني: [[{5/6}]].' },
        { l: ['(−{3/4}) × (−{2/3})', '= {6/12}', '= −{1/2}'], bad: 2, f: 'En simplifiant, le signe ne change pas : [[{6/12} = {1/2}]].', a: 'الاختزال لا يغيّر الإشارة.' },
        { l: ['{2/7} × 3', '= {6/21}', '= {2/7}'], bad: 1, f: 'L’entier multiplie seulement le numérateur : [[{6/7}]].', a: 'نضرب البسط فقط: [[{6/7}]].' },
      ]),
      K.vf(3, [
        ['(−{1/2}) × {4/3} = −{2/3}', true, '[[−{4/6} = −{2/3}]].', 'بعد الاختزال.'],
        ['{3/5} × {5/3} = 1', true, 'Un nombre fois son inverse vaut 1.', 'العدد في مقلوبه يساوي 1.'],
        ['(−{2/7}) × {7/2} = 1', false, 'L’inverse garde le signe : l’inverse de [[−{2/7}]] est [[−{7/2}]].', 'المقلوب يحتفظ بالإشارة.'],
        ['6 ÷ {1/3} = 2', false, 'Combien de tiers dans 6 ? [[6 × 3 = 18]].', 'كم ثلثاً في 6؟ [[18]].'],
        ['{1/3} ÷ 2 = {1/6}', true, 'La moitié d’un tiers est un sixième.', 'نصف الثلث هو السدس.'],
      ]),
    ]),
    qop: lesson('qop', ['Les quatre opérations', 'العمليات الأربع', 'Même calcul, deux ordres, deux résultats : un seul est juste.', 'نفس الحساب بترتيبين يعطي نتيجتين، واحدة فقط صحيحة.'],
      ['Quelle opération d’abord ?', 'بأي عملية نبدأ؟', 'Toucher l’opération au bon moment'], G.qop, [
      K.estimate(0, { hook: window.HOOKS.qop, t: 'Combien ça fait ?', ta: 'كم يساوي هذا؟', q: 'Sans écrire : [[{1/2} + {1/2} × {1/2}]] vaut…', qa: 'دون كتابة: كم يساوي؟',
        opts: [['[[{1/2}]]', 'نصف', 'Tu as additionné d’abord. La multiplication passe avant.', 'بدأت بالجمع، والضرب أسبق.'], ['[[{3/4}]]', 'ثلاثة أرباع', 'D’abord le produit [[{1/4}]], puis [[{1/2} + {1/4}]].', 'الجداء أولاً ثم الجمع.'], ['[[{3/2}]]', 'ثلاثة أنصاف', 'Les trois nombres ne sont pas tous additionnés : il y a un signe ×.', 'هناك علامة ضرب.']], good: 1 }),
      prio,
      K.detective(2, [
        { l: ['2 − {1/3} × 3', '= {5/3} × 3', '= 5'], bad: 1, f: 'Le produit d’abord : [[2 − 1 = 1]].', a: 'الجداء أولاً: [[1]].' },
        { l: ['{3/4} ÷ {1/2} × {2/3}', '= {3/4} ÷ {1/3}', '= {9/4}'], bad: 1, f: '÷ et × se font de gauche à droite : [[{3/2} × {2/3} = 1]].', a: 'من اليسار إلى اليمين: [[1]].' },
        { l: ['−{1/2} × (4 − 6)', '= −{1/2} × (−2)', '= −1'], bad: 2, f: 'Deux facteurs négatifs : le produit est positif, [[1]].', a: 'جداء عددين سالبين موجب: [[1]].' },
      ]),
      K.vf(3, [
        ['2 + 3 × {1/3} = 3', true, 'Le produit vaut 1, puis [[2 + 1]].', 'الجداء أولاً.'],
        ['(2 + 3) × {1/5} = 1', true, 'La parenthèse vaut 5.', 'القوس يساوي 5.'],
        ['1 − {1/2} + {1/4} = {1/4}', false, 'De gauche à droite : [[{1/2} + {1/4} = {3/4}]].', 'من اليسار إلى اليمين: [[{3/4}]].'],
        ['6 ÷ 2 × 3 = 1', false, 'De gauche à droite : [[3 × 3 = 9]].', 'النتيجة [[9]].'],
        ['(−{2/3}) × (−{3/2}) − 1 = 0', true, 'Le produit vaut 1.', 'الجداء يساوي 1.'],
      ]),
    ]),
  };
};
