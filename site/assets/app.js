/* Maths 2AC · pilote « calcul littéral ». Progress stays in this browser. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const M = '−';
/* [[math]] inside Arabic stays left-to-right */
const ar = t => esc(t).replace(/\[\[(.*?)\]\]/g, '<bdi dir="ltr">$1</bdi>');
const both = (f, a, tag = 'p') => `<${tag}>${esc(f)}</${tag}><${tag} class="ar">${ar(a)}</${tag}>`;
const sg = v => v < 0 ? ` ${M} ${-v}` : ` + ${v}`;

const KEY = 'maths2ac.v2';
/* retour vers la leçon gratuite du site général */
const cours = slug => `<p><a class="btn" href="https://maths.taalim.men/${slug}/">Le cours de base · الدرس</a></p>`;
let S = { xp: 0, done: {}, m: [], ar: true };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1600); }
const paint = () => { $('#pts').textContent = S.xp + ' XP'; document.body.classList.toggle('noar', !S.ar); $('#arbtn').setAttribute('aria-pressed', String(S.ar)); };
let pre = '';   // lesson prefix for saved progress
function finish(n) {
  const k = pre + n;
  if (!S.done[k]) { S.done[k] = true; S.xp += 20; save(); paint(); toast('+20 XP'); }
  const nx = $('#next'); if (nx) nx.hidden = false;
}

const SESS = [
  ['Le tour de magie', 'خدعة الأعداد', 'Je devine ton résultat'],
  ['Les tuiles', 'القطع', 'Construire une expression avec les mains'],
  ['Le détective', 'المحقق', 'Un exemple guidé, puis trouver la faute'],
  ['La machine', 'علّم الآلة', 'Donne-lui des règles et regarde-la passer l’examen'],
  ['L’entraînement', 'التمرين', 'Des exercices qui changent à chaque fois'],
  ['Ton tour à toi', 'خدعتك أنت', 'Fabrique un tour et piège un ami'],
];

/* les leçons de l'année, dans l'ordre du site général ; `k` = module prêt */
const COURS = [
  ['rationnels', 'Les nombres rationnels', 'الأعداد الجذرية', 'rat'],
  ['addition-rationnels', 'Additionner et soustraire des rationnels', 'جمع وطرح الأعداد الجذرية', 'add'],
  ['symetrie', 'La symétrie axiale', 'التماثل المحوري', 'sym'],
  ['multiplication-rationnels', 'Multiplier et diviser des rationnels', 'ضرب وقسمة الأعداد الجذرية', 'mult'],
  ['droite-milieux', 'La droite des milieux', 'مستقيم المنتصفين', 'mid'],
  ['quatre-operations', 'Les quatre opérations', 'العمليات الأربع', 'qop'],
  ['droites-remarquables', 'Droites remarquables dans un triangle', 'المستقيمات الهامة في مثلث', 'drt'],
  ['puissances', 'Les puissances', 'القوى', 'pw'],
  ['calcul-litteral', 'Calcul littéral', 'الحساب الحرفي', 'cl'],
  ['triangle-rectangle-cercle', 'Triangle rectangle et cercle', 'المثلث القائم الزاوية والدائرة', 'cer'],
  ['pythagore', 'Le théorème de Pythagore', 'مبرهنة فيتاغورس', 'py'],
  ['cosinus', 'Cosinus d’un angle aigu', 'جيب تمام زاوية حادة', 'cos'],
  ['equations', 'Équations du premier degré', 'المعادلات من الدرجة الأولى', 'eq'],
  ['translation', 'Vecteurs et translations', 'المتجهات والإزاحات', 'tra'],
  ['ordre', 'Ordre et opérations', 'الترتيب والعمليات', 'ord'],
  ['proportionnalite', 'Proportionnalité', 'التناسبية', 'prop'],
  ['statistique', 'Statistique', 'الإحصاء', 'stat'],
  ['pyramides-cones', 'Pyramides et cônes', 'الهرم ومخروط الدوران', 'cone'],
];
const ready = () => COURS.filter(c => c[3] && LS[c[3]]);
const preOf = id => id === 'cl' ? '' : id;   // la première leçon publiée garde ses anciennes clés
const keys = id => LS[id].guide ? LS[id].guide.order : LS[id].sess.map((_, i) => i);
const doneIn = id => keys(id).filter(k => S.done[preOf(id) + k]).length;
const bar = (n, max) => `<div class="bar" role="progressbar" aria-label="Progression" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${n}"><i style="width:${n / max * 100}%"></i></div>`;

function home() {
  $('#view').innerHTML = `<h1>Maths 2AC</h1><p class="ar keep">رياضيات الثانية إعدادي</p>
  <p>Choisis une leçon.</p><p class="ar">اختر درساً.</p>
  <ol class="path all">${COURS.map((c, i) => {
    const id = c[3], L = id && LS[id];
    const body = n => `<span class="k">${n}</span><span><span class="t">${c[1]}</span> · <bdi class="ar keep">${c[2]}</bdi>`;
    if (!L) return `<li><span class="soon">${body(i + 1)}<small>Bientôt · قريباً</small></span></span></li>`;
    const n = doneIn(id), total = keys(id).length, full = n === total;
    return `<li><a href="#/${id}" class="${full ? 'done' : ''}">${body(full ? '✓' : i + 1)}<small>${n} / ${total} étapes</small></span></a></li>`;
  }).join('')}</ol>`;
}
function lessonHome(id) {
  const L = LS[id], p = preOf(id), [t, ta, l, la] = L.title, list = ready(), at = list.findIndex(c => c[3] === id), nx = list[at + 1], slug = list[at][0];
  if (L.guide) {
    GD.home(id, L, s => S.done[p + s], (nx ? `<p><a class="btn" href="#/${nx[3]}">Leçon suivante : ${nx[1]} · <bdi class="ar keep">${nx[2]}</bdi></a></p>` : ''));
    return;
  }
  $('#view').innerHTML = `<a class="back" href="#/">← Toutes les leçons</a>${L.hook ? '' : L.cover || L.art[0]}<h1>${t}</h1>${L.hook ? K.hookHtml(L.hook) + `<p><a class="btn primary" href="#/${id}/1">${L.hook.go ? 'À toi · <bdi class="ar keep">' + L.hook.go + '</bdi>' : 'Ton estimation · <bdi class="ar keep">عطي تقديرك</bdi>'}</a></p>` : ''}<p class="ar keep">${ta}</p><p>${l}</p><p class="ar">${la}</p>${bar(doneIn(id), L.sess.length)}
  <ol class="path">${L.sess.map((s, i) => `<li><a href="#/${id}/${i + 1}" class="${S.done[p + i] ? 'done' : ''}"><span class="k">${S.done[p + i] ? '✓' : i + 1}</span><span><span class="t">${s[0]}</span> · <bdi class="ar keep">${s[1]}</bdi><small>${s[2]}</small></span></a></li>`).join('')}</ol>
  ${nx ? `<p><a class="btn primary" href="#/${nx[3]}">Leçon suivante : ${nx[1]} · <bdi class="ar keep">${nx[2]}</bdi></a></p>` : ''}${cours('2ac-' + slug)}`;
  K.hookPlay($('#view'));
}

/* ---- shared: a row of tiles ---- */
const tiles = (x, u, goneX = 0, goneU = 0) =>
  `<div class="tiles">${Array.from({ length: x }, (_, i) => `<span class="tx${i >= x - goneX ? ' gone' : ''}">x</span>`).join('')}${Array.from({ length: u }, (_, i) => `<span class="tu${i >= u - goneU ? ' gone' : ''}" style="animation-delay:${i * 40}ms"></span>`).join('')}</div>`;

/* ---- 1 · the trick ---- */
function magie(el) {
  const steps = [
    ['Pense à un nombre entre 1 et 20. Garde-le pour toi.', 'فكّر في عدد بين [[1]] و[[20]] ولا تقله.'],
    ['Ajoute 5.', 'أضف [[5]].'],
    ['Multiplie le tout par 2.', 'اضرب الكل في [[2]].'],
    ['Retire 4.', 'اطرح [[4]].'],
    ['Prends la moitié.', 'خذ النصف.'],
    ['Retire ton nombre de départ.', 'اطرح العدد الذي فكرت فيه.'],
  ];
  let i = 0;
  el.innerHTML = `<div class="voix"><button type="button" id="vbtn">▶ <span class="ar keep">سمع التحدي</span></button>
    <p class="ar keep" lang="ar">فكّر فشي عدد وما تقولوش ليا. غادي نعرف الجواب ديالك، ومن بعد قول ليا كيفاش عرفتو!</p><audio id="aud" preload="none" src="voix/magie.mp3?v=2"></audio></div>
    <div id="st"></div>`;
  const au = $('#aud', el), vb = $('#vbtn', el);
  vb.onclick = () => au.paused ? au.play().catch(() => {}) : au.pause();
  au.onplay = () => vb.firstChild.textContent = '❚❚ '; au.onpause = () => vb.firstChild.textContent = '▶ ';
  au.onerror = () => vb.hidden = true;
  const show = () => {
    const box = $('#st', el);
    if (i < steps.length) {
      box.innerHTML = `<p class="big">${esc(steps[i][0])}</p><p class="ar">${ar(steps[i][1])}</p><div class="row"><button class="primary" type="button" id="ok">C’est fait · درتها</button><span>${i + 1} / ${steps.length}</span></div>`;
      $('#ok', box).onclick = () => { i++; show(); };
      return;
    }
    box.innerHTML = `<p class="big">Tu as trouvé… 3</p><p class="ar">النتيجة التي عندك هي 3</p>
      <h3>Pourquoi ton nombre n’a-t-il rien changé ?</h3><p class="ar">لماذا لم يغيّر العدد الذي اخترته شيئاً؟</p>
      <div class="opts">
        <button type="button" data-o="0">Le site a deviné le nombre que tu avais choisi.<span class="ar">الموقع خمّن العدد الذي اخترته.</span></button>
        <button type="button" data-o="1">Les cinq opérations s’annulent toutes entre elles.<span class="ar">العمليات الخمس يُلغي بعضها بعضاً كلياً.</span></button>
        <button type="button" data-o="2">Ton nombre entre dans le calcul, puis il en ressort.<span class="ar">العدد يدخل في الحساب ثم يخرج منه.</span></button>
      </div><div id="rv"></div>`;
    $$('[data-o]', box).forEach(b => b.onclick = () => {
      $$('[data-o]', box).forEach(x => { x.disabled = true; if (x.dataset.o === '2') x.classList.add('right'); });
      const ok = b.dataset.o === '2'; if (!ok) b.classList.add('wrong');
      reveal($('#rv', box), ok);
    });
  };
  show();
}
function reveal(el, ok) {
  /* the number is unknown: draw it as a tile x */
  const F = [
    ['Ton nombre, on ne le connaît pas. On l’appelle x.', 'لا نعرف عددك، فنسمّيه [[x]].', tiles(1, 0), 'x'],
    ['Ajoute 5.', 'أضف [[5]].', tiles(1, 5), 'x + 5'],
    ['Double tout.', 'ضاعف الكل.', tiles(1, 5) + tiles(1, 5), '2(x + 5) = 2x + 10'],
    ['Retire 4.', 'اطرح [[4]].', tiles(1, 5, 0, 2) + tiles(1, 5, 0, 2), '2x + 10 − 4 = 2x + 6'],
    ['La moitié : une seule rangée reste.', 'النصف: يبقى صف واحد.', tiles(1, 3), '(2x + 6) ÷ 2 = x + 3'],
    ['Retire ton nombre : la tuile x s’en va.', 'اطرح عددك: تذهب القطعة [[x]].', tiles(1, 3, 1, 0), 'x + 3 − x = 3'],
  ];
  let i = 0;
  el.innerHTML = `<div class="why ${ok ? '' : 'no'}"><b>${ok ? 'Bien vu.' : 'Pas tout à fait.'}</b> Regarde ce que devient ton nombre.<p class="ar">شاهد ما يحدث لعددك.</p></div><div class="panel" id="fr" aria-live="polite"></div>`;
  const step = () => {
    const f = F[i];
    $('#fr', el).innerHTML = `${both(f[0], f[1])}<div class="mat">${f[2]}</div><div class="eq">${f[3]}</div>
      <div class="row">${i < F.length - 1 ? '<button class="primary" type="button" id="nx">Étape suivante</button>' : `<p><b>x a disparu : quel que soit ton nombre, il reste 3.</b></p><p class="ar">اختفى <bdi dir="ltr">x</bdi>: مهما كان عددك يبقى 3.</p>`}</div>`;
    if (i < F.length - 1) $('#nx', el).onclick = () => { i++; step(); }; else finish(0);
  };
  step();
  el.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

/* ---- 2 · area tiles ---- */
function tuiles(el) {
  const goals = [
    ['g1', 'Construis le rectangle (x + 3)(x + 2).', 'ابنِ المستطيل [[(x + 3)(x + 2)]].', (a, b) => a + b === 5 && a * b === 6],
    ['g2', 'Trouve le rectangle dont l’aire est x² + 7x + 12.', 'ابحث عن المستطيل الذي مساحته [[x² + 7x + 12]].', (a, b) => a + b === 7 && a * b === 12],
    ['g3', 'Fais un carré dont l’aire contient 6x.', 'كوّن مربعاً في مساحته [[6x]].', (a, b) => a === 3 && b === 3],
  ];
  el.innerHTML = `<h2>Un rectangle, deux écritures</h2><p class="ar">مستطيل واحد وكتابتان</p>
    <form id="try" class="panel"><p><b>Avant les tuiles, donne ton estimation.</b> Se tromper ici ne coûte rien.</p><p class="ar">قبل القطع، اكتب تقديرك. الخطأ هنا لا يُحسب عليك.</p>
      <div class="eq">(x + 3)(x + 2)</div>
      <div class="ans"><span>= x² +</span><span class="num"><input inputmode="numeric" aria-label="Coefficient de x"></span><span>x +</span><span class="num"><input inputmode="numeric" aria-label="Nombre seul"></span><button class="primary" type="submit">Valider</button></div></form>
    <div id="lab" hidden><p id="mine" aria-live="polite"></p>
    <div id="fig"></div>
    <label class="sl">a <input type="range" id="a" min="0" max="6" value="0"><b id="va"></b></label>
    <label class="sl">b <input type="range" id="b" min="0" max="6" value="0"><b id="vb"></b></label>
    <label class="sl">x vaut <input type="range" id="x" min="3" max="10" value="5"><b id="vx"></b></label>
    <div class="eq" id="e1" aria-live="polite"></div><div class="eq" id="e2"></div>
    <ul class="missions">${goals.map(g => `<li data-m="${g[0]}">${esc(g[1])}<p class="ar">${ar(g[2])}</p></li>`).join('')}</ul></div>`;
  let guess = null;
  $('#try', el).onsubmit = e => {
    e.preventDefault();
    const v = $$('#try input', el).map(i => /^\d+$/.test(i.value.trim()) ? +i.value : NaN);
    if (v.some(Number.isNaN)) { toast('Écris un nombre dans chaque case (0 est permis)'); return; }
    guess = v; $('#try', el).hidden = true; $('#lab', el).hidden = false;
    $('#mine', el).innerHTML = `Ton estimation : <bdi dir="ltr">x² + ${v[0]}x + ${v[1]}</bdi>. Les tuiles vont trancher.<span class="ar" style="display:block">القطع ستحكم على تقديرك.</span>`;
  };
  const got = new Set();
  const draw = () => {
    const a = +$('#a', el).value, b = +$('#b', el).value, x = +$('#x', el).value;
    $('#va', el).textContent = a; $('#vb', el).textContent = b; $('#vx', el).textContent = x;
    const u = Math.min(300 / (x + a), 250 / (x + b)), X = x * u, W = (x + a) * u, H = (x + b) * u, L = 30, T = 22;
    const r = (px, py, w, h, c) => `<rect x="${px}" y="${py}" width="${w}" height="${h}" fill="var(${c})" stroke="var(--card)" stroke-width="2"/>`;
    let s = r(L, T, X, X, '--x2');
    for (let i = 0; i < a; i++) s += r(L + X + i * u, T, u, X, '--x1');
    for (let j = 0; j < b; j++) s += r(L, T + X + j * u, X, u, '--x1');
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += r(L + X + i * u, T + X + j * u, u, u, '--u');
    const t = (px, py, v, anc = 'middle') => `<text x="${px}" y="${py}" text-anchor="${anc}" fill="var(--ink)">${v}</text>`;
    s += t(L + X / 2, 15, 'x') + (a ? t(L + X + a * u / 2, 15, a) : '') + t(22, T + X / 2 + 4, 'x', 'end') + (b ? t(22, T + X + b * u / 2 + 4, b, 'end') : '');
    s += `<text x="${L + X / 2}" y="${T + X / 2 + 4}" text-anchor="middle" style="fill:#fff">x²</text>`;
    $('#fig', el).innerHTML = `<svg class="rect" viewBox="0 0 ${L + W + 8} ${T + H + 8}" role="img" aria-label="Rectangle de côtés x + ${a} et x + ${b}">${s}</svg>`;
    $('#e1', el).textContent = `(x + ${a})(x + ${b}) = x² + ${a + b}x + ${a * b}`;
    $('#e2', el).textContent = `x = ${x} : ${x + a} × ${x + b} = ${(x + a) * (x + b)}`;
    goals.forEach(g => { if (!got.has(g[0]) && g[3](a, b)) { got.add(g[0]); $(`[data-m=${g[0]}]`, el).classList.add('ok'); toast('Mission réussie'); } });
    if (guess && got.has('g1')) {
      const right = guess[0] === 5 && guess[1] === 6;
      const t = [10, 2, 1].find(n => n * n + guess[0] * n + guess[1] !== (n + 3) * (n + 2));
      $('#mine', el).innerHTML = right
        ? '<b>Ton estimation était juste : x² + 5x + 6. Les tuiles montrent pourquoi.</b><span class="ar" style="display:block">تقديرك صحيح، والقطع تبيّن لماذا.</span>'
        : `<b>Avec x = ${t}, ton estimation donne ${t * t + guess[0] * t + guess[1]}, mais le rectangle (x + 3)(x + 2) a alors une aire de ${(t + 3) * (t + 2)}.</b><span class="ar" style="display:block">تقديرك لا يعطي نفس المساحة: ابحث في القطع عمّا ينقص.</span>`;
    }
    if (got.size === goals.length) { finish(1); }
  };
  $$('input', el).forEach(i => i.oninput = draw);
  draw();
}

/* ---- 3 · worked example, then spot the wrong line ---- */
function detective(el) {
  const ex = [
    ['A = 3(x + 4) − 2(x − 1)', 'Le but : une écriture plus courte.', 'الهدف: كتابة أقصر.'],
    ['A = 3x + 12 − 2(x − 1)', '3 multiplie x, puis 3 multiplie 4.', '[[3]] تضرب في [[x]] ثم في [[4]].'],
    ['A = 3x + 12 − 2x + 2', '−2 multiplie x et aussi −1 : (−2) × (−1) = +2.', '[[−2]] تضرب في [[x]] وفي [[−1]]: [[(−2) × (−1) = +2]].'],
    ['A = x + 14', 'On regroupe les x entre eux, les nombres entre eux.', 'نجمع حدود [[x]] معاً والأعداد معاً.'],
  ];
  const cases = [
    { lines: ['B = 5(x − 2) + 3x', 'B = 5x − 2 + 3x', 'B = 8x − 2'], bad: 1, fr: '5 doit multiplier aussi −2 : on obtient 5x − 10 + 3x = 8x − 10.', ar: '[[5]] تضرب في [[−2]] أيضاً: [[8x − 10]].' },
    { lines: ['C = 4x + 3 + 2x', 'C = 6x + 3', 'C = 9x'], bad: 2, fr: '6x et 3 ne sont pas des termes semblables : la réponse reste 6x + 3.', ar: '[[6x]] و[[3]] حدّان غير متشابهين: الجواب [[6x + 3]].' },
    { lines: ['D = (x − 3)(x + 5)', 'D = x² + 5x − 3x + 15', 'D = x² + 2x + 15'], bad: 1, fr: '(−3) × 5 = −15, donc D = x² + 2x − 15.', ar: '[[(−3) × 5 = −15]]، إذن [[D = x² + 2x − 15]].' },
  ];
  let i = 0;
  el.innerHTML = `<h2>L’exemple, ligne par ligne</h2><p class="ar">المثال سطراً سطراً</p><div class="lines" id="ex"></div><div id="note" aria-live="polite"></div><div class="row"><button class="primary" type="button" id="more">Ligne suivante</button></div><div id="cases"></div>`;
  const add = () => {
    $('#ex', el).insertAdjacentHTML('beforeend', `<div>${ex[i][0]}</div>`);
    $('#note', el).innerHTML = both(ex[i][1], ex[i][2]);
    if (++i === ex.length) { $('#more', el).hidden = true; game(); }
  };
  $('#more', el).onclick = add; add();
  function game() { ENQUETE($('#cases', el), cases, { line: l => l, expl: c => both(c.fr, c.ar), done: () => finish(2) }); }
}

/* ---- 4 · teach the machine ---- */
const RULES = [
  { show: 'k(x + a)', sample: 'Que fait-elle avec 3(x + 4) ?', ar: 'ماذا تفعل أمام قوس مضروب في عدد؟', opts: ['3x + 4', '3x + 12', '7x'],
    exam: { q: '5(x + 2)', real: x => 5 * (x + 2), by: [['5x + 2', x => 5 * x + 2], ['5x + 10', x => 5 * x + 10], ['7x', x => 7 * x]] } },
  { show: 'ax + b + cx', sample: 'Que fait-elle avec 4x + 3 + 2x ?', ar: 'كيف تختزل؟', opts: ['6x + 3', '9x', '6x² + 3'],
    exam: { q: '7x + 4 + x', real: x => 8 * x + 4, by: [['8x + 4', x => 8 * x + 4], ['12x', x => 12 * x], ['8x² + 4', x => 8 * x * x + 4]] } },
  { show: '(x + a)(x + b)', sample: 'Que fait-elle avec (x + 2)(x + 5) ?', ar: 'كيف تنشر جداء قوسين؟', opts: ['x² + 10', 'x² + 10x + 7', 'x² + 7x + 10'],
    exam: { q: '(x + 4)(x + 6)', real: x => (x + 4) * (x + 6), by: [['x² + 24', x => x * x + 24], ['x² + 24x + 10', x => x * x + 24 * x + 10], ['x² + 10x + 24', x => x * x + 10 * x + 24]] } },
];
function machine(el) {
  const pick = [null, null, null];
  el.innerHTML = `<h2>Apprends à la machine</h2><p class="ar">أنت الأستاذ الآن</p>
    <div class="voix"><button type="button" id="mbtn">▶ <span class="ar keep">سمع التحدي</span></button><p class="ar keep" lang="ar">هاد الآلة ما كتعرف والو. غادي تدير بالضبط اللي علمتيها، حتى إلا كان غلط. واش تقدر تخليها تنجح؟</p><audio id="maud" preload="none" src="voix/machine.mp3?v=1"></audio></div>
    <svg class="mach" viewBox="0 0 320 130" role="img" aria-label="La machine" direction="ltr">
      <path class="belt" d="M0 98H320"/><rect class="body" x="100" y="20" width="120" height="92" rx="10"/><rect class="screen" x="114" y="32" width="92" height="34" rx="4"/>
      <text class="face" x="160" y="55">?</text><g class="gear"><circle cx="160" cy="89" r="12"/><path d="M160 72v8M160 98v8M143 89h8M169 89h8M148 77l6 6M166 95l6 6M172 77l-6 6M154 95l-6 6"/></g>
      <text class="io in" x="48" y="90"></text><text class="io out" x="272" y="90"></text></svg>
    <p>La machine ne sait rien. Elle applique exactement ce que tu lui apprends, même si c’est faux.</p><p class="ar">الآلة لا تعرف شيئاً، وتطبق ما تعلّمه لها حرفياً ولو كان خطأ.</p>
    ${RULES.map((r, i) => `<div class="panel"><p><b>${r.sample}</b></p><p class="ar">${r.ar}</p><div class="row mix" role="group" aria-label="Règle ${i + 1}">${r.opts.map((o, j) => `<button type="button" data-r="${i}" data-o="${j}" aria-pressed="false"><bdi dir="ltr">${o}</bdi></button>`).join('')}</div></div>`).join('')}
    <div class="row"><button class="primary" type="button" id="exam" disabled>Faire passer l’examen · امتحنها</button></div><div id="res" aria-live="polite"></div>`;
  $('#mbtn', el).onclick = () => { const s = $('#maud', el); s.currentTime = 0; s.play().catch(() => toast('Audio indisponible')); };
  const svg = $('.mach', el), say = (c, t) => { $(c, svg).textContent = t; };
  let run = 0;
  const stop = () => { run++; svg.classList.remove('on', 'ok', 'no'); say('.in', ''); say('.out', ''); say('.face', '?'); };
  $$('[data-r]', el).forEach(b => b.onclick = () => {
    stop();
    pick[+b.dataset.r] = +b.dataset.o;
    $$(`[data-r="${b.dataset.r}"]`, el).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $('#exam', el).disabled = pick.includes(null); $('#res', el).innerHTML = '';
  });
  $('#exam', el).onclick = async () => {
    stop(); const me = run;
    const wait = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 750;
    const pause = () => new Promise(r => setTimeout(r, wait));
    $('#res', el).innerHTML = ''; svg.scrollIntoView({ block: 'center', behavior: 'smooth' });
    let good = 0;
    for (const [i, r] of RULES.entries()) {
      const [txt, f] = r.exam.by[pick[i]], A = r.exam.real(2), B = f(2), ok = A === B; if (ok) good++;
      svg.classList.remove('ok', 'no'); svg.classList.add('on'); say('.in', r.exam.q); say('.out', ''); say('.face', '…');
      await pause(); if (me !== run || !svg.isConnected) return;
      svg.classList.remove('on'); svg.classList.add(ok ? 'ok' : 'no'); say('.out', txt); say('.face', ok ? '✓' : '✗');
      $('#res', el).insertAdjacentHTML('beforeend', `<div class="why ${ok ? '' : 'no'}"><div class="eq">${r.exam.q} → ${txt}</div><p>Contrôle avec x = 2 : la question vaut <b>${A}</b>, la réponse de la machine vaut <b>${B}</b> ${ok ? '✓' : '✗'}</p></div>`);
      await pause(); if (me !== run || !svg.isConnected) return;
    }
    $('#res', el).insertAdjacentHTML('beforeend', `<p class="big">${good} / 3</p>` + (good === 3
      ? '<p><b>La machine a réussi : tes règles sont bonnes.</b></p><p class="ar">نجحت الآلة، إذن قواعدك صحيحة.</p>'
      : '<p>Change la règle qui a échoué, puis repasse l’examen.</p><p class="ar">غيّر القاعدة التي فشلت ثم أعد الامتحان.</p>')
      + '<p>Une seule valeur de x suffit pour prouver qu’une règle est fausse. Pour être sûr qu’elle est juste, on développe.</p><p class="ar">قيمة واحدة لـ <bdi dir="ltr">x</bdi> تكفي لإثبات أن القاعدة خاطئة. للتأكد من صحتها ننشر.</p>');
    if (good === 3) finish(3);
    $('#res', el).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
}

/* ---- 5 · generated practice ---- */
function train(el) {
  const GOAL = 8; let k = 0, good = 0, ex;
  el.innerHTML = `<div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
  const next = () => {
    ex = GEN.G[GEN.ORDER[k++ % GEN.ORDER.length]](Math.random);
    count();
    const [what, expr] = ex.q.split(/\s*: /);
    $('#q', el).innerHTML = `<h3>${what}</h3><p class="eq" id="expr">${expr}</p><p class="ar">${ar(ex.ar)}</p><form class="ans">${ex.parts.map((p, i) => `<span>${p}</span>${i < ex.ans.length ? `<span class="num"><input inputmode="numeric" autocomplete="off" aria-label="Case ${i + 1}"><button type="button" aria-label="Changer le signe">±</button></span>` : ''}`).join('')}<button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
    $$('.num button', el).forEach(b => b.onclick = () => { const i = b.previousElementSibling; i.value = i.value.startsWith('-') ? i.value.slice(1) : '-' + i.value; i.focus(); });
    let tries = 0;
    $('form', el).onsubmit = e => {
      e.preventDefault();
      const v = $$('input', el).map(i => { const s = i.value.trim().replace(M, '-'); return /^-?\d+$/.test(s) ? +s : NaN; });
      if (v.some(Number.isNaN)) { toast('Remplis chaque case avec un nombre entier'); return; }
      const res = GEN.check(ex, v);
      if (res.ok) {
        if (!tries) good++;
        count();
        $('#fb', el).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
        $$('input, form button', el).forEach(x => x.disabled = true);
        $('#nq', el).onclick = next;
        if (good >= GOAL) finish(4);
      } else {
        tries++;
        $('#fb', el).innerHTML = `<div class="why no">${both(res.msg, res.ar)}</div>${tries > 1 ? `<p>Réponse : <bdi dir="ltr">${ex.ans.map(GEN.n).join(' ; ')}</bdi></p><div class="row"><button type="button" id="nq">Un autre</button></div>` : ''}`;
        if (tries > 1) $('#nq', el).onclick = next;
      }
    };
  };
  const count = () => { $('#cnt', el).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', el).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', el).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
  next();
}

/* ---- 5 · build your own trick ---- */
function creer(el) {
  el.innerHTML = `<h2>Fabrique ton tour</h2><p class="ar">اصنع خدعتك</p>
    <p>Objectif : un tour qui finit toujours sur 7.</p><p class="ar">الهدف: خدعة نتيجتها دائماً 7.</p>
    <label class="sl">ajoute <input type="range" id="p" min="1" max="10" value="4"><b id="vp"></b></label>
    <label class="sl">fois <input type="range" id="m" min="2" max="5" value="3"><b id="vm"></b></label>
    <label class="sl">retire <input type="range" id="r" min="0" max="20" value="0"><b id="vr"></b></label>
    <div class="panel" id="rec" aria-live="polite"></div>`;
  const draw = () => {
    const p = +$('#p', el).value, m = +$('#m', el).value, r = +$('#r', el).value;
    $('#vp', el).textContent = p; $('#vm', el).textContent = m; $('#vr', el).textContent = r;
    const c = m * p - r, q = c / m, whole = Number.isInteger(q);
    const fin = whole ? String(q).replace('-', M) : null;
    $('#rec', el).innerHTML = `<p>1. Pense à un nombre. 2. Ajoute ${p}. 3. Multiplie par ${m}.${r ? ` 4. Retire ${r}.` : ''} Puis divise par ${m} et retire ton nombre.</p>
      <div class="eq">(${m}(x + ${p})${r ? ` ${M} ${r}` : ''}) ÷ ${m} ${M} x = ${whole ? fin : `${String(c).replace('-', M)}/${m}`}</div>
      ${whole && q === 7 ? '<div class="why"><b>Ton tour est prêt.</b> Essaie-le sur quelqu’un à la maison.<p class="ar">خدعتك جاهزة. جرّبها على أحد في البيت.</p></div>' : `<p>Ton tour donne toujours ${whole ? fin : 'une fraction'}. Vise 7.</p>`}`;
    if (whole && q === 7) finish(5);
  };
  $$('input', el).forEach(i => i.oninput = draw);
  draw();
}

/* ---- small pictures, one per stage ---- */
const pic = (label, body) => `<svg class="art" viewBox="0 0 320 110" role="img" aria-label="${label}" direction="ltr">${body}</svg>`;
const grid = (x, y, c, r, w, h, f) => Array.from({ length: c * r }, (_, i) => `<rect x="${x + (i % c) * w}" y="${y + Math.floor(i / c) * h}" width="${w - 2}" height="${h - 2}" rx="1" fill="${f}"/>`).join('');
const spark = (x, y) => `<path fill="var(--u)" d="M${x} ${y - 9}l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z"/>`;
const ART = [
  pic('Cartes cachées et point d’interrogation', `<g transform="rotate(-14 120 60)"><rect class="c" x="92" y="20" width="52" height="74" rx="6"/><text x="118" y="66">7</text></g><g transform="rotate(12 200 60)"><rect class="c" x="174" y="20" width="52" height="74" rx="6"/><text x="200" y="66">12</text></g><rect x="132" y="10" width="56" height="84" rx="7" fill="var(--x2)"/><text x="160" y="66" class="w">?</text>${spark(62, 34)}${spark(262, 28)}${spark(250, 82)}`),
  pic('Un jardin carré agrandi de deux côtés', `<rect x="96" y="8" width="62" height="62" fill="var(--x2)"/>${grid(160, 8, 3, 1, 14, 64, 'var(--x1)')}${grid(96, 72, 1, 2, 64, 14, 'var(--x1)')}${grid(160, 72, 3, 2, 14, 14, 'var(--u)')}<text x="127" y="45" class="w">x²</text><text class="s" x="52" y="44">Jardin</text><text class="s" x="258" y="92">+ allées</text>`),
  pic('Une loupe sur une ligne de calcul', `<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>`),
  '',
  pic('Une cible et une flèche', `<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>${spark(68, 30)}`),
  pic('Une idée qui devient un tour', `<circle cx="160" cy="46" r="34" fill="var(--u)"/><path d="M146 84h28M149 94h22M154 104h12" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><text x="160" y="57">x</text><text class="s" x="72" y="62">+ 5</text><text class="s" x="248" y="62">× 2</text>${spark(100, 22)}${spark(222, 20)}`),
];

const VIEWS = [magie, tuiles, detective, machine, train, creer];
const H = { $, $$, esc, ar, both, toast, finish, pic, spark };
const K = window.KIT(H);
const LS = { eq: window.EQ(H), pw: window.PW(H), py: window.PY(H), ...window.NB(H, K), ...window.GEO(H, K) };
for (const id of ['eq', 'pw', 'py']) LS[id].hook = window.HOOKS[id];
const GD = window.GUIDE(H, K);
GD.data.ord.scene = LS.ord.hook.fig;
GD.data.prop.scene = LS.prop.hook.fig;
GD.data.stat.scene = LS.stat.hook.fig;
GD.data.cone.scene = LS.cone.hook.fig;
for (const [id, g] of Object.entries(GD.data)) if (LS[id]) LS[id].guide = g;
/* septième station, commune aux trois premières leçons */
const Qs = window.QQ(H);
SESS.push(Qs.sess); VIEWS.push(Qs.view('calc')); ART.push(Qs.art);
for (const id of ['eq', 'pw']) { LS[id].sess.push(Qs.sess); LS[id].views.push(Qs.view(id)); LS[id].art.push(Qs.art); }
LS.cl = { title: ['Calcul littéral', 'الحساب الحرفي', 'Une lettre, et tu peux deviner le résultat de quelqu’un d’autre.', 'بحرف واحد يمكنك أن تعرف نتيجة غيرك قبل أن يقولها.'], sess: SESS, views: VIEWS, art: ART, cover: ART[1], hook: window.HOOKS.cl };
LS.cl.guide = GD.data.cl;
/* l’ordre des réponses change à chaque affichage ; data-o garde l’indice d’origine */
const melange = () => $$('.opts, .mix').forEach(b => {
  if (b.dataset.mix || b.children.length < 3) return;
  b.dataset.mix = 1; const k = [...b.children];
  for (let i = k.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [k[i], k[j]] = [k[j], k[i]]; }
  b.append(...k);
});
/* السؤال قبل الأجوبة يأخذ لوناً خاصاً به */
const colore = () => $$('.opts, .mix').forEach(b => {
  let n = b.previousElementSibling;
  if (n && n.matches('p.ar')) { n.classList.add('qz'); n = n.previousElementSibling; }
  if (n && n.matches('p:not(.count), h3, div.q, div.eq')) n.classList.add('qz');
});
/* صحيح/خطأ ونعم/لا: نفس القاعدة */
const colore2 = () => $$('#view [data-o], #view [data-v], #view [data-d]').forEach(x => {
  const box = x.parentElement;
  if (!x.matches('button') || box.classList.contains('rep') || box.matches('.opts, .mix')) return;
  box.classList.add('rep');
  let n = box.previousElementSibling;
  while (n && !n.matches('p:not(.count):not(.ar), h3, div.q, div.eq')) n = n.previousElementSibling;
  if (!n) return;
  n.classList.add('qz');
  if (n.nextElementSibling?.matches('p.ar')) n.nextElementSibling.classList.add('qz');
});
new MutationObserver(() => { melange(); colore(); colore2(); }).observe($('#view'), { childList: true, subtree: true });
function route() {
  const m = location.hash.match(/^#\/([a-z]*)\/?(\d*|rappel|retenir|ensemble|bilan)$/) || [];
  const id = m[1] || (m[2] ? 'cl' : ''), k = +m[2] - 1, L = LS[id];   // #/3 = ancien lien du calcul littéral
  if (!L) { home(); window.scrollTo(0, 0); return; }
  pre = preOf(id);
  const G = L.guide, key = G && G.order.find(s => String(G.path[s]) === m[2]);
  if (key !== undefined) { guided(id, L, key); return; }
  if (!L.views[k]) { lessonHome(id); window.scrollTo(0, 0); return; }
  const base = '#/' + id;
  $('#view').innerHTML = `<a class="back" href="${base}">← Les étapes</a>${L.hook && !L.hook.own && !k ? '' : L.art[k]}<section class="panel" id="body"></section><div class="row" id="next" hidden><a class="btn primary" href="${k < L.sess.length - 1 ? base + '/' + (k + 2) : base}">${k < L.sess.length - 1 ? 'Étape suivante' : 'Terminer'}</a></div>`;
  L.views[k]($('#body'));
  if (S.done[pre + k]) $('#next').hidden = false;
  window.scrollTo(0, 0);
}
/* une étape d'un parcours guidé : où j'en suis, le contenu, l'étape d'après */
function guided(id, L, key) {
  const G = L.guide, i = G.order.indexOf(key), nk = G.order[i + 1], base = '#/' + id;
  $('#view').innerHTML = `<a class="back" href="${base}">← Ta route</a><p class="where">Étape ${i + 1} sur ${G.order.length} · <b>${G.names[key][0]}</b></p>${bar(i + 1, G.order.length)}<section class="panel" id="body"></section><div class="row" id="next" hidden><a class="btn primary" href="${nk === undefined ? base : base + '/' + G.path[nk]}">${nk === undefined ? 'Terminer' : 'Étape suivante : ' + G.names[nk][0]}</a></div>`;
  (typeof key === 'number' ? L.views[key] : G.views[key])($('#body'));
  if (S.done[pre + key]) $('#next').hidden = false;
  window.scrollTo(0, 0);
}
$('#arbtn').onclick = () => { S.ar = !S.ar; save(); paint(); };
addEventListener('hashchange', route);
paint(); route();

/* texte arabe : isoler les expressions latines (A′B′ = AB, [AC], (Δ)) pour qu'elles se lisent de gauche à droite */
const LAT = /[\[(]*[A-Za-zΔ0-9](?:[A-Za-zΔ0-9′'()\[\]=÷×⊥+−\/ .,:;°-]*[A-Za-zΔ0-9′'\])°])?/g;
const isoler = () => $$('.ar').forEach(el => {
  if (!/[\u0600-\u06FF]/.test(el.textContent)) return;
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) if (!w.currentNode.parentElement.closest('bdi, .math') && !w.currentNode.data.includes('\u2066')) nodes.push(w.currentNode);
  nodes.forEach(n => { const t = n.data.replace(LAT, m => '\u2066' + (m.length < 18 ? m.replace(/ /g, '\u00a0') : m) + '\u2069'); if (t !== n.data) n.data = t; });
});
new MutationObserver(isoler).observe(document.body, { childList: true, subtree: true, characterData: true }); isoler();
})();
