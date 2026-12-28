/* Parcours guidé d'une leçon : une situation, l'objectif, ce qu'il faut se rappeler,
   la découverte, la fiche « je retiens », l'exercice, puis la vérification.
   Les étapes ajoutées ont leurs propres clés (A, R, B) : les anciennes progressions restent. */
window.GUIDE = ({ $, $$, toast, finish }, K) => {
  const { mx, tx, bi, why } = K;
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* trois ou quatre questions, une à la fois : [fr, ar, choix, bon, rappel fr, rappel ar, étape à revoir] */
  const quiz = (key, title, titleAr, intro, items, end, fig = '') => el => {
    let k = 0, good = 0; const missed = [];
    const next = () => {
      if (k === items.length) {
        el.innerHTML = `<h2>${title}</h2>${end(good, items.length, missed)}`; finish(key); return;
      }
      const [f, a, opts, ok, rf, ra, back, own] = items[k];
      el.innerHTML = `<h2>${title}</h2><p class="ar">${titleAr}</p>${k ? '' : bi(...intro)}<p class="count">Question ${k + 1} sur ${items.length}</p>
        ${own || fig}<div class="q">${bi(f, a)}</div><div class="opts row3">${opts.map((o, i) => `<button type="button" data-o="${i}">${Array.isArray(o) ? `${tx(o[0])}<span class="ar">${tx(o[1])}</span>` : tx(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
      $$('[data-o]', el).forEach(b => b.onclick = () => {
        const right = +b.dataset.o === ok;
        if (right) good++; else if (back !== undefined) missed.push(back);
        $$('[data-o]', el).forEach(x => { x.disabled = true; if (+x.dataset.o === ok) x.classList.add('right'); });
        if (!right) b.classList.add('wrong');
        $('#fb', el).innerHTML = why(right, rf, ra) + '<div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>';
        $('#nc', el).onclick = () => { k++; next(); };
        $('#nc', el).scrollIntoView({ block: 'nearest' });
      });
    };
    next();
  };

  /* fiche : des cartes qui s'ouvrent une à une, puis un exemple résolu ligne par ligne */
  const fiche = (key, o) => el => {
    let n = 1, m = 0; const total = o.cards.length;
    el.innerHTML = `<h2>Je retiens</h2><p class="ar">الخلاصة</p><div id="cards"></div><div id="ex" hidden></div>
      <div class="row"><button class="primary" type="button" id="more"></button></div>`;
    const card = ([t, ta, f, a, math, fig = ''], i) => `<div class="fiche f${i % 3}"><h3>${t} <bdi class="ar keep">${ta}</bdi></h3>${fig}${bi(f, a)}${math ? `<p class="eq">${mx(math)}</p>` : ''}</div>`;
    const paint = () => {
      $('#more', el).textContent = n < total ? 'La suite' : m === 0 ? 'Voir un exemple résolu' : m < o.example.lines.length ? 'Ligne suivante' : 'J’ai compris';
    };
    $('#cards', el).innerHTML = card(o.cards[0], 0);
    $('#more', el).onclick = () => {
      if (n < total) { $('#cards', el).insertAdjacentHTML('beforeend', card(o.cards[n], n)); n++; }
      else if (m < o.example.lines.length) {
        const ex = $('#ex', el);
        if (!m) { ex.hidden = false; ex.innerHTML = `<div class="panel"><h3>Exemple résolu <bdi class="ar keep">مثال محلول</bdi></h3>${bi(...o.example.q)}${o.example.fig || ''}<ol class="steps"></ol></div>`; }
        const [math, f, a] = o.example.lines[m++];
        $('.steps', ex).insertAdjacentHTML('beforeend', `<li><p class="eq">${mx(math)}</p>${bi(f, a)}</li>`);
      } else { $('#more', el).hidden = true; $('#ex', el).insertAdjacentHTML('beforeend', `<div class="why">${bi(...o.close)}</div>`); finish(key); }
      paint(); if (!$('#more', el).hidden) $('#more', el).scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    };
    paint();
  };

  /* bilan : réussi, ou quoi revoir */
  const bilan = (id, get) => (g, n, missed) => { const G = get(); return `<p class="big">${g} / ${n}</p>` + (g === n ? bi('Leçon réussie : les trois objectifs sont atteints.', 'نجحت في الدرس: تحققت الأهداف الثلاثة.')
    : bi('Encore un petit effort. Revois ceci, puis recommence.', 'بقي قليل. راجع هذا ثم أعد المحاولة.') + [...new Set(missed)].map(s => `<p><a class="btn" href="#/${id}/${G.path[s]}">${G.names[s][0]} · <bdi class="ar keep">${G.names[s][1]}</bdi></a></p>`).join('')); };

  /* page d'accueil de la leçon : la situation, l'objectif, la route */
  const home = (id, L, done, next) => {
    const G = L.guide, order = G.order, todo = order.findIndex(s => !done(s)), at = todo < 0 ? order.length - 1 : todo, count = order.filter(done).length;
    const stop = s => `<li class="${done(s) ? 'done' : ''}${s === order[at] && todo >= 0 ? ' here' : ''}"><a href="#/${id}/${G.path[s]}"><span class="dot">${done(s) ? '✓' : order.indexOf(s) + 1}</span><span><span class="t">${G.names[s][0]}</span><bdi class="ar keep">${G.names[s][1]}</bdi></span>${s === order[at] && todo >= 0 ? '<em>Tu es ici</em>' : ''}</a></li>`;
    $('#view').innerHTML = `<a class="back" href="#/">← Toutes les leçons</a><h1>${L.title[0]}</h1><p class="ar keep">${L.title[1]}</p>
      <section class="scenario">${G.scene}<div class="say">${bi(...G.story)}<button type="button" id="play">▶ <span class="ar keep">سمع الحكاية</span></button><audio preload="none" src="${G.voix}"></audio></div></section>
      <section class="panel goal"><h2>À la fin, tu sauras</h2><p class="ar">في آخر الدرس ستقدر على</p><ul>${G.goals.map(g => `<li>${bi(...g)}</li>`).join('')}</ul></section>
      <p class="go"><a class="btn primary" href="#/${id}/${G.path[order[at]]}">${count ? (todo < 0 ? 'Revoir la vérification' : 'Continuer') : 'Commencer'} · <bdi class="ar keep">${count ? (todo < 0 ? 'أعد التحقق' : 'تابع') : 'ابدأ من هنا'}</bdi></a></p>
      <h2 class="route-t">Ta route : ${count} / ${order.length}</h2>
      ${G.phases.map(([t, a, steps]) => `<h3 class="phase">${t} <bdi class="ar keep">${a}</bdi></h3><ol class="road">${steps.map(stop).join('')}</ol>`).join('')}
      ${next || ''}`;
    const au = $('audio'), pl = $('#play');
    pl.onclick = () => { if (au.paused) { au.currentTime = 0; au.play().catch(() => toast('Audio indisponible')); const s = $('.scenario svg'); s.classList.remove('run'); void s.getBoundingClientRect(); s.classList.add('run'); } else au.pause(); };
  };

  /* ---- les nombres rationnels ---- */
  const thermo = `<svg class="thermo run" viewBox="0 0 360 170" role="img" aria-label="À Ifrane : 3 degrés à 20 h, moins 4 degrés à 22 h" direction="ltr">
    <rect class="sky" width="360" height="170" rx="10"/>
    <path class="hill" d="M0 170V128l52-44 40 34 54-58 62 60 40-28 112 52v26z"/>
    <path class="snow" d="M128 79l18-19 20 19-11-3-9 7-8-7zM36 98l16-14 17 14-10-2-7 5-6-5z"/>
    <circle class="moon" cx="306" cy="34" r="17"/>
    <rect class="tube" x="62" y="14" width="18" height="128" rx="9"/><circle class="tube" cx="71" cy="144" r="17"/><circle class="merc" cx="71" cy="144" r="11"/>
    <rect class="merc col" x="66" y="34" width="10" height="106" rx="5"/>
    ${[[3, 34], [0, 76], [-4, 132]].map(([v, y]) => `<path class="tick" d="M82 ${y}h9"/><text x="96" y="${y + 5}">${String(v).replace('-', '−')} °C</text>`).join('')}
    <g class="h1"><rect x="190" y="30" width="96" height="34" rx="8" class="chip"/><text x="238" y="52" class="c">20 h : 3 °C</text></g>
    <g class="h2"><rect x="214" y="76" width="112" height="34" rx="8" class="chip"/><text x="270" y="98" class="c">22 h : −4 °C</text></g>
    <text x="270" y="140" class="q c">? °C / h</text></svg>`;
  const rat = {
    scene: thermo, voix: 'voix/ifrane.mp3?v=1',
    story: ['À Ifrane, à 20 h, il fait [[3 °C]]. À 22 h, il fait [[−4 °C]]. De combien la température change-t-elle chaque heure ?',
      'في إفران، على الساعة [[20]] الحرارة [[3 °C]]، وعلى الساعة [[22]] صارت [[−4 °C]]. بكم تتغير في كل ساعة؟'],
    goals: [['reconnaître un nombre rationnel', 'التعرف على عدد جذري'], ['trouver son signe sans te tromper', 'تحديد إشارته دون خطأ'], ['le placer sur une droite graduée', 'تمثيله على مستقيم مدرج']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: { A: 'rappel', 0: 1, 1: 2, R: 'retenir', G: 'ensemble', 2: 3, 3: 4, 4: 5, B: 'bilan' },
    names: { A: ['Je me rappelle', 'أتذكر'], 0: ['L’énigme des trois écritures', 'لغز الكتابات الثلاث'], 1: ['Je fais bouger le quotient', 'أحرك الخارج'], R: ['Je retiens', 'الخلاصة'], G: ['On le fait ensemble', 'نحله معاً'],
      2: ['Je cherche l’erreur', 'أبحث عن الخطأ'], 3: ['Vrai ou faux ?', 'صحيح أم خطأ؟'], 4: ['Je m’entraîne', 'أتمرن'], B: ['Je vérifie que je sais', 'أتحقق من تعلمي'] },
    phases: [['Je découvre', 'أكتشف', ['A', 0, 1]], ['Je retiens', 'أحفظ', ['R', 'G']], ['Je deviens fort', 'أتقوى', [2, 3, 4, 'B']]],
  };
  rat.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Que vaut [[3 ÷ 4]] ?', 'كم يساوي [[3 ÷ 4]]؟', ['1,33', '0,75', '34'], 1, 'On partage 3 en 4 parts égales : chaque part vaut [[{3/4} = 0,75]].', 'نقسم [[3]] إلى [[4]] حصص متساوية، وكل حصة هي [[0,75]].'],
      ['Sur la droite graduée, où est [[−2]] ?', 'أين يوجد [[−2]] على المستقيم المدرج؟', [['à gauche de −1', 'على يسار [[−1]]'], ['à droite de −1', 'على يمين [[−1]]'], ['à droite de 0', 'على يمين [[0]]']], 0, 'Plus un nombre est petit, plus il est à gauche : [[−2 < −1 < 0]].', 'كلما كان العدد أصغر كان موضعه أكثر إلى اليسار.'],
      ['Que vaut [[(−2) × (−5)]] ?', 'كم يساوي [[(−2) × (−5)]]؟', ['−10', '−7', '10'], 2, 'Deux facteurs de même signe : le produit est positif.', 'جداء عددين لهما نفس الإشارة موجب.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Une énigme t’attend.', 'أنت جاهز. في انتظارك لغز.')}`),
    R: fiche('R', {
      cards: [
        ['Le nombre rationnel', 'العدد الجذري', 'C’est le quotient [[{a/b}]] de deux nombres relatifs entiers a et b, avec b différent de zéro.', 'هو خارج [[{a/b}]] حيث a و b عددان صحيحان نسبيان و b يخالف الصفر.', '−7 ÷ 2 = {−7/2} = −3,5'],
        ['Le signe', 'الإشارة', 'Mêmes signes : le quotient est positif. Signes contraires : il est négatif.', 'إذا كانت للبسط والمقام نفس الإشارة فالخارج موجب، وإذا اختلفتا فهو سالب.', ''],
        ['Une seule valeur, trois écritures', 'قيمة واحدة وثلاث كتابات', 'Le signe moins peut être devant, en haut ou en bas.', 'يمكن أن تكون علامة الناقص أمام الكسر أو في البسط أو في المقام.', '−{3/4} = {−3/4} = {3/−4}'],
        ['Sur la droite', 'على المستقيم', 'On coupe chaque unité en b parts égales, puis on compte a parts : à droite si le nombre est positif, à gauche s’il est négatif.', 'نقسم كل وحدة إلى b أجزاء متساوية ثم نعد a أجزاء: نحو اليمين إذا كان العدد موجباً ونحو اليسار إذا كان سالباً.', ''],
      ],
      example: {
        q: ['Écris [[(−18) ÷ 24]] le plus simplement possible.', 'اكتب [[(−18) ÷ 24]] في أبسط شكل.'],
        lines: [
          ['(−18) ÷ 24 → signe −', 'D’abord le signe : signes contraires, donc négatif.', 'أولاً الإشارة: مختلفتان فالخارج سالب.'],
          ['−{18/24}', 'Ensuite les distances à zéro : 18 sur 24.', 'ثم المسافتان إلى الصفر: [[18]] على [[24]].'],
          ['−{18/24} = −{3/4} = −0,75', 'On divise le haut et le bas par 6.', 'نقسم البسط والمقام على [[6]].'],
        ],
      },
      close: ['Retour à Ifrane : la température change de [[−7 ÷ 2 = −3,5 °C]] chaque heure. Elle baisse de 3,5 degrés.', 'نعود إلى إفران: تتغير الحرارة بمقدار [[−3,5 °C]] كل ساعة، أي تنخفض ب [[3,5]] درجات.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On écrit [[(−20) ÷ (−8)]] le plus simplement possible, une étape à la fois.', 'نكتب [[(−20) ÷ (−8)]] في أبسط شكل، خطوة بخطوة.'], [
      ['Étape 1 : quel est le signe de [[(−20) ÷ (−8)]] ?', 'الخطوة [[1]]: ما إشارة الخارج؟', [['négatif', 'سالب'], ['positif', 'موجب']], 1, 'Les deux nombres ont le même signe : positif.', 'للعددين نفس الإشارة: الخارج موجب.'],
      ['Étape 2 : quelle fraction écrit-on avec les distances à zéro ?', 'الخطوة [[2]]: أي كسر نكتب بالمسافتين إلى الصفر؟', ['[[{8/20}]]', '[[{20/8}]]'], 1, 'Le premier nombre va en haut : [[{20/8}]].', 'العدد الأول يكتب في البسط.'],
      ['Étape 3 : on divise le haut et le bas de [[{20/8}]] par 4. On obtient :', 'الخطوة [[3]]: نقسم البسط والمقام على [[4]]، فنحصل على:', ['[[{5/2}]]', '[[{4/2}]]', '[[{16/4}]]'], 0, '[[20 ÷ 4 = 5]] et [[8 ÷ 4 = 2]] : le résultat est [[{5/2} = 2,5]].', 'النتيجة هي [[{5/2} = 2,5]].'],
    ], () => bi('Tu as fait les trois gestes : le signe, la fraction, la simplification. Maintenant, à toi de jouer.', 'أنجزت الخطوات الثلاث: الإشارة ثم الكسر ثم الاختزال. الآن دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Quel est le signe de [[{−5/−8}]] ?', 'ما إشارة [[{−5/−8}]]؟', [['négatif', 'سالب'], ['positif', 'موجب']], 1, 'Mêmes signes en haut et en bas : positif.', 'نفس الإشارة في البسط والمقام: موجب.', 'R'],
      ['Lequel est égal à [[−{2/5}]] ?', 'أيها يساوي [[−{2/5}]]؟', ['[[{−2/−5}]]', '[[{5/−2}]]', '[[{2/−5}]]'], 2, 'Un seul signe moins, en bas : [[{2/−5} = −{2/5}]].', 'علامة ناقص واحدة في المقام.', 'R'],
      ['Où se place [[−{3/2}]] ?', 'أين يقع [[−{3/2}]]؟', [['entre −2 et −1', 'بين [[−2]] و [[−1]]'], ['entre 1 et 2', 'بين [[1]] و [[2]]'], ['entre −3 et −2', 'بين [[−3]] و [[−2]]']], 0, 'On compte 3 moitiés vers la gauche : on arrive à [[−1,5]].', 'نعد ثلاثة أنصاف نحو اليسار فنصل إلى [[−1,5]].', 1],
    ], bilan('rat', () => rat)),
  };
  /* ---- additionner et soustraire ---- */
  /* la batterie en quarts, la consommation en tiers : les parts n'ont pas la même taille, et rien ne donne le reste */
  const battery = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Une batterie remplie aux trois quarts ; les vidéos consomment un tiers de la batterie entière" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    <text x="44" y="24" class="lbl">le matin : 3/4</text>
    <rect class="case" x="36" y="34" width="276" height="54" rx="10"/><rect class="case" x="314" y="49" width="10" height="24" rx="3"/>
    ${[0, 1, 2, 3].map(i => `<rect class="${i < 3 ? 'left' : 'empty'}" x="${44 + i * 66}" y="42" width="63" height="38" rx="4"/>`).join('')}
    <g class="h1"><text x="44" y="112" class="lbl">les vidéos : 1/3 de la batterie</text>
    ${[0, 1, 2].map(i => `<rect class="${i ? 'empty' : 'used'}" x="${44 + i * 88}" y="120" width="85" height="24" rx="4"/>`).join('')}</g>
    <text x="174" y="167" class="q c h2">il reste : ?</text></svg>`;
  const add = {
    scene: battery, voix: 'voix/batterie.mp3?v=1',
    story: ['Le matin, la batterie du téléphone de Salma est remplie aux [[{3/4}]]. En route, les vidéos consomment [[{1/3}]] de la batterie entière. Quelle fraction lui reste-t-il ?',
      'في الصباح كانت بطارية هاتف سلمى مملوءة بنسبة [[{3/4}]]، واستهلكت الفيديوهات [[{1/3}]] من البطارية كلها. ما الكسر الذي بقي؟'],
    goals: [['additionner et soustraire avec le même dénominateur', 'جمع وطرح أعداد جذرية لها نفس المقام'], ['trouver un dénominateur commun', 'توحيد المقامين'], ['soustraire en ajoutant l’opposé', 'الطرح بإضافة المقابل']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['Yassine a-t-il raison ?', 'هل ياسين على صواب؟'], 1: ['Je découpe les barres', 'أقسّم الأشرطة'] },
    phases: rat.phases,
  };
  add.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['[[{1/2}]] est égal à :', '[[{1/2}]] يساوي:', ['[[{3/6}]]', '[[{1/6}]]', '[[{4/5}]]'], 0, 'On multiplie le haut et le bas par le même nombre : [[{1/2} = {3/6}]].', 'نضرب البسط والمقام في نفس العدد.'],
      ['Quel est le plus petit multiple commun à 3 et 4 ?', 'ما أصغر مضاعف مشترك للعددين [[3]] و [[4]]؟', ['7', '12', '1'], 1, '[[12 = 3 × 4]] est dans les deux tables, celle de 3 et celle de 4.', '[[12]] يوجد في جدولي [[3]] و [[4]].'],
      ['Quel est l’opposé de [[−5]] ?', 'ما مقابل [[−5]]؟', ['−5', '[[{1/5}]]', '5'], 2, 'Deux opposés ont la même distance à zéro et des signes contraires.', 'للمتقابلين نفس المسافة إلى الصفر وإشارتان مختلفتان.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Yassine t’attend avec son calcul.', 'أنت جاهز. ياسين ينتظرك بحسابه.')}`),
    R: fiche('R', {
      cards: [
        ['Même dénominateur', 'نفس المقام', 'On additionne (ou on soustrait) les numérateurs et on garde le dénominateur.', 'نجمع أو نطرح البسطين ونحتفظ بالمقام.', '{2/7} + {3/7} = {5/7}'],
        ['Dénominateurs différents', 'مقامان مختلفان', 'On écrit d’abord les deux fractions avec le même dénominateur : on multiplie le haut et le bas par le même nombre.', 'نوحّد المقامين أولاً بضرب البسط والمقام في نفس العدد.', '{1/2} + {1/3} = {3/6} + {2/6} = {5/6}'],
        ['Soustraire', 'الطرح', 'Soustraire un nombre, c’est ajouter son opposé.', 'طرح عدد هو إضافة مقابله.', '{1/5} − (−{2/5}) = {1/5} + {2/5} = {3/5}'],
      ],
      example: {
        q: ['Calcule [[−{5/6} + {3/4}]].', 'احسب [[−{5/6} + {3/4}]].'],
        lines: [
          ['{−5/6} + {3/4}', 'Le signe moins va avec le numérateur.', 'علامة الناقص ترافق البسط.'],
          ['{−10/12} + {9/12}', 'Dénominateur commun : 12.', 'المقام الموحد هو [[12]].'],
          ['{−1/12} = −{1/12}', 'On calcule [[−10 + 9 = −1]].', 'نحسب [[−10 + 9 = −1]].'],
        ],
      },
      close: ['Retour au téléphone de Salma : [[{3/4} − {1/3} = {9/12} − {4/12} = {5/12}]]. Il lui reste 5 douzièmes de batterie, un peu moins de la moitié.', 'نعود إلى هاتف سلمى: بقي [[{5/12}]] من البطارية، أي أقل بقليل من النصف.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On calcule [[{2/5} − (−{1/3})]], une étape à la fois.', 'نحسب [[{2/5} − (−{1/3})]] خطوة بخطوة.'], [
      ['Étape 1 : on remplace la soustraction par une addition. Laquelle est juste ?', 'الخطوة [[1]]: نعوّض الطرح بالجمع. أيّهما صحيح؟', ['[[{2/5} + (−{1/3})]]', '[[{2/5} + {1/3}]]'], 1, 'On ajoute l’opposé de [[−{1/3}]], c’est [[{1/3}]].', 'نضيف مقابل [[−{1/3}]] وهو [[{1/3}]].'],
      ['Étape 2 : quel dénominateur commun choisir pour 5 et 3 ?', 'الخطوة [[2]]: ما المقام الموحد؟', ['8', '15'], 1, '15 est dans la table de 5 et dans celle de 3.', '[[15]] يوجد في جدولي [[5]] و [[3]].'],
      ['Étape 3 : [[{6/15} + {5/15}]] donne :', 'الخطوة [[3]]: [[{6/15} + {5/15}]] يساوي:', ['[[{11/15}]]', '[[{11/30}]]', '[[{30/15}]]'], 0, 'On additionne les numérateurs et on garde 15.', 'نجمع البسطين ونحتفظ بالمقام [[15]].'],
    ], () => bi('Tu as fait les trois gestes : l’opposé, le même dénominateur, l’addition des numérateurs. À toi de jouer.', 'أنجزت الخطوات الثلاث: المقابل ثم توحيد المقام ثم جمع البسطين. الآن دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['[[{−3/7} + {5/7}]] = ?', 'احسب.', ['[[{2/14}]]', '[[{2/7}]]', '[[−{8/7}]]'], 1, 'On garde 7 et on calcule [[−3 + 5 = 2]].', 'نحتفظ بالمقام ونحسب [[−3 + 5 = 2]].', 'R'],
      ['[[{1/4} + {2/3}]] = ?', 'احسب.', ['[[{3/7}]]', '[[{3/12}]]', '[[{11/12}]]'], 2, '[[{3/12} + {8/12} = {11/12}]].', 'بعد توحيد المقام: [[{11/12}]].', 'R'],
      ['[[{1/2} − (−{3/2})]] = ?', 'احسب.', ['2', '−1', '1'], 0, 'On ajoute l’opposé : [[{1/2} + {3/2} = {4/2} = 2]].', 'نضيف المقابل فنجد [[2]].', 'G'],
    ], bilan('add', () => add)),
  };
  /* ---- multiplier et diviser ---- */
  /* la part mangée est montrée sur une barre à part : on ne peut pas compter la réponse sur la tablette */
  const choco = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Il reste les trois quarts d’une tablette ; Amine mange les deux cinquièmes de ce reste" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    <text x="44" y="24" class="lbl">il reste : 3/4 de la tablette</text>
    <rect class="case" x="36" y="34" width="276" height="54" rx="6"/>
    ${[0, 1, 2, 3].map(i => `<rect class="${i < 3 ? 'left' : 'empty'}" x="${44 + i * 66}" y="42" width="63" height="38" rx="4"/>`).join('')}
    <g class="h1"><text x="44" y="112" class="lbl">Amine mange 2/5 de ce reste</text>
    ${[0, 1, 2, 3, 4].map(i => `<rect class="${i < 2 ? 'used' : 'empty'}" x="${44 + i * 39}" y="120" width="37" height="24" rx="4"/>`).join('')}</g>
    <text x="180" y="167" class="q c h2">de la tablette entière : ?</text></svg>`;
  const mult = {
    scene: choco, voix: 'voix/choco.mp3?v=1',
    story: ['Il reste les [[{3/4}]] d’une tablette de chocolat. Amine mange les [[{2/5}]] de ce reste. Quelle fraction de la tablette entière a-t-il mangée\u00a0?',
      'بقيت [[{3/4}]] من لوحة شوكولاتة. أكل أمين [[{2/5}]] من هذا الباقي. ما الكسر الذي أكله من اللوحة كاملة؟'],
    goals: [['multiplier deux nombres rationnels', 'ضرب عددين جذريين'], ['diviser en multipliant par l’inverse', 'القسمة بالضرب في المقلوب'], ['prévoir si le résultat grandit ou rapetisse', 'توقع هل تكبر النتيجة أم تصغر']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['Multiplier, ça agrandit ?', 'هل الضرب يكبّر؟'], 1: ['Une part d’une part', 'جزء من جزء'] },
    phases: rat.phases,
  };
  mult.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Que vaut [[(−3) × 4]] ?', 'كم يساوي [[(−3) × 4]]؟', ['12', '−12', '1'], 1, 'Deux facteurs de signes contraires : le produit est négatif.', 'جداء عددين مختلفي الإشارة سالب.'],
      ['Simplifie [[{8/12}]].', 'اختزل [[{8/12}]].', ['[[{2/3}]]', '[[{4/8}]]', '[[{3/2}]]'], 0, 'On divise le haut et le bas par 4 : [[{8/12} = {2/3}]].', 'نقسم البسط والمقام على [[4]].'],
      ['Par quoi faut-il multiplier [[4]] pour obtenir [[1]] ?', 'في كم نضرب [[4]] لنحصل على [[1]]؟', ['−4', '0', '[[{1/4}]]'], 2, '[[4 × {1/4} = 1]] : on dit que [[{1/4}]] est l’inverse de 4.', '[[{1/4}]] هو مقلوب [[4]].'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. La tablette t’attend.', 'أنت جاهز. لوحة الشوكولاتة في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['Multiplier', 'الضرب', 'On multiplie les numérateurs entre eux et les dénominateurs entre eux. Pas besoin du même dénominateur.', 'نضرب البسط في البسط والمقام في المقام، دون توحيد المقام.', '{2/3} × {5/7} = {10/21}'],
        ['Le signe', 'الإشارة', 'Mêmes signes : résultat positif. Signes contraires : résultat négatif.', 'نفس الإشارة: النتيجة موجبة. إشارتان مختلفتان: سالبة.', '(−{1/2}) × {3/5} = −{3/10}'],
        ['L’inverse', 'المقلوب', 'L’inverse de [[{c/d}]] est [[{d/c}]] : leur produit vaut 1. Il garde le même signe. Zéro n’a pas d’inverse.', 'مقلوب [[{c/d}]] هو [[{d/c}]] وجداؤهما [[1]]. للمقلوب نفس الإشارة، والصفر ليس له مقلوب.', '(−{2/7}) × (−{7/2}) = 1'],
        ['Diviser', 'القسمة', 'Diviser par [[{c/d}]], c’est multiplier par son inverse [[{d/c}]]. On ne divise jamais par zéro.', 'القسمة على [[{c/d}]] هي الضرب في مقلوبه [[{d/c}]]. ولا نقسم أبداً على الصفر.', '{3/4} ÷ {1/8} = {3/4} × 8 = 6'],
        ['Plus grand ou plus petit ?', 'أكبر أم أصغر؟', 'Pour un nombre positif : le multiplier par un nombre entre 0 et 1 le réduit, le diviser par ce nombre l’agrandit.', 'بالنسبة لعدد موجب: ضربه في عدد بين [[0]] و[[1]] يصغّره، وقسمته عليه تكبّره.', ''],
      ],
      example: {
        q: ['Calcule [[(−{5/6}) ÷ (−{10/9})]].', 'احسب [[(−{5/6}) ÷ (−{10/9})]].'],
        lines: [
          ['{5/6} ÷ {10/9}', 'Le signe d’abord : mêmes signes, résultat positif.', 'أولاً الإشارة: متماثلتان فالنتيجة موجبة.'],
          ['{5/6} × {9/10}', 'On multiplie par l’inverse de la deuxième fraction.', 'نضرب في مقلوب الكسر الثاني.'],
          ['{45/60} = {3/4}', 'On multiplie puis on simplifie par 15.', 'نضرب ثم نختزل على [[15]].'],
        ],
      },
      close: ['Retour à la tablette : [[{2/5} × {3/4} = {6/20} = {3/10}]]. Amine a mangé trois dixièmes de la tablette entière.', 'نعود إلى اللوحة: أكل أمين [[{3/10}]] من اللوحة كاملة.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On calcule [[(−{3/7}) ÷ {2/5}]], une étape à la fois.', 'نحسب [[(−{3/7}) ÷ {2/5}]] خطوة بخطوة.'], [
      ['Étape 1 : quel est le signe du résultat ?', 'الخطوة [[1]]: ما إشارة النتيجة؟', [['positif', 'موجب'], ['négatif', 'سالب']], 1, 'Les deux nombres ont des signes contraires : négatif.', 'للعددين إشارتان مختلفتان: سالبة.'],
      ['Étape 2 : quel produit remplace la division [[{3/7} ÷ {2/5}]] ?', 'الخطوة [[2]]: أي جداء يعوض القسمة؟', ['[[{3/7} × {5/2}]]', '[[{7/3} × {2/5}]]'], 0, 'On garde la première fraction et on retourne la deuxième.', 'نحتفظ بالكسر الأول ونقلب الثاني.'],
      ['Étape 3 : avec le signe, le résultat est :', 'الخطوة [[3]]: النتيجة مع إشارتها:', ['[[−{6/35}]]', '[[{15/14}]]', '[[−{15/14}]]'], 2, '[[3 × 5 = 15]] et [[7 × 2 = 14]], puis le signe moins : [[−{15/14}]].', 'النتيجة [[−{15/14}]].'],
    ], () => bi('Tu as fait les trois gestes : le signe, l’inverse, le produit. À toi de jouer.', 'أنجزت الخطوات الثلاث: الإشارة ثم المقلوب ثم الجداء. الآن دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['[[(−{3/4}) × {2/5}]] = ?', 'احسب.', ['[[−{5/9}]]', '[[−{3/10}]]', '[[{3/10}]]'], 1, '[[−{6/20} = −{3/10}]].', 'الإشارة سالبة ثم نختزل.', 'R'],
      ['[[{2/3} ÷ {5/7}]] = ?', 'احسب.', ['[[{10/21}]]', '[[{15/14}]]', '[[{14/15}]]'], 2, '[[{2/3} × {7/5} = {14/15}]].', 'نضرب في المقلوب.', 'G'],
      ['Sans calculer : [[20 × {7/8}]] est…', 'دون حساب: هذا الجداء…', [['plus grand que 20', 'أكبر من [[20]]'], ['plus petit que 20', 'أصغر من [[20]]']], 1, '[[{7/8}]] est entre 0 et 1 : le produit est plus petit que 20.', 'الضرب في عدد بين [[0]] و[[1]] يصغّر.', 0],
    ], bilan('mult', () => mult)),
  };
  /* ---- les quatre opérations ---- */
  /* les bouteilles ne sont pas découpées : le reste ne se lit pas sur le dessin */
  const juice = `<svg class="anim run" viewBox="0 -8 360 184" role="img" aria-label="Deux bouteilles d’un litre et trois verres d’un quart de litre" direction="ltr">
    <rect class="sky" y="-8" width="360" height="184" rx="10"/>
    <text x="91" y="9" class="lbl" text-anchor="middle">au départ</text><text x="257" y="54" class="lbl h1" text-anchor="middle">à servir</text>
    ${[40, 98].map(x => `<rect class="case" x="${x + 13}" y="18" width="18" height="18" rx="3"/><rect class="case" x="${x}" y="34" width="44" height="96" rx="10"/><rect class="left" x="${x + 5}" y="44" width="34" height="81" rx="6"/><text x="${x + 22}" y="148" class="lbl" text-anchor="middle">1 L</text>`).join('')}
    <g class="h1">${[182, 238, 294].map(x => `<path class="case" d="M${x} 70h38l-5 60h-28z"/><path class="left" d="M${x + 4} 92h30l-3 33h-24z"/><text x="${x + 19}" y="148" class="lbl" text-anchor="middle">1/4 L</text>`).join('')}</g>
    <text x="180" y="172" class="q c h2">il reste : ?</text></svg>`;
  const qop = {
    scene: juice, voix: 'voix/asir.mp3?v=1',
    story: ['Salma a [[2]] litres de jus. Elle remplit [[3]] verres de [[{1/4}]] de litre chacun. Quelle quantité de jus lui reste-t-il\u00a0?',
      'عند سلمى لتران من العصير. ملأت [[3]] كؤوس، في كل كأس [[{1/4}]] لتر. ما كمية العصير الباقية؟'],
    goals: [['calculer les parenthèses d’abord', 'حساب ما بين القوسين أولاً'], ['faire × et ÷ avant + et −', 'إنجاز × و ÷ قبل + و −'], ['aller de gauche à droite entre deux opérations de même rang', 'الحساب من اليسار إلى اليمين في العمليات المتساوية الأسبقية']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['Combien ça fait ?', 'كم يساوي هذا؟'], 1: ['Quelle opération d’abord ?', 'بأي عملية نبدأ؟'] },
    phases: rat.phases,
  };
  qop.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['[[{2/3} × {3/4}]] = ?', 'احسب.', ['[[{5/7}]]', '[[{1/2}]]', '[[{8/9}]]'], 1, 'On multiplie puis on simplifie : [[{6/12} = {1/2}]].', 'نضرب ثم نختزل.'],
      ['[[{1/2} + {1/4}]] = ?', 'احسب.', ['[[{2/6}]]', '[[{1/8}]]', '[[{3/4}]]'], 2, '[[{2/4} + {1/4} = {3/4}]].', 'نوحّد المقام أولاً.'],
      ['[[3 ÷ {1/4}]] = ?', 'احسب.', ['12', '[[{3/4}]]', '[[{1/12}]]'], 0, 'On multiplie par l’inverse : [[3 × 4 = 12]].', 'نضرب في المقلوب.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Maintenant, plusieurs opérations dans un même calcul.', 'أنت جاهز. الآن عدة عمليات في حساب واحد.')}`),
    R: fiche('R', {
      cards: [
        ['D’abord les parenthèses', 'القوسان أولاً', 'Ce qui est entre parenthèses se calcule avant tout le reste.', 'نحسب ما بين القوسين قبل كل شيء.', '({1/2} + {1/4}) × 4 = {3/4} × 4 = 3'],
        ['Puis × et ÷', 'ثم الضرب والقسمة', 'La multiplication et la division passent avant l’addition et la soustraction.', 'الضرب والقسمة قبل الجمع والطرح.', '{1/2} + {1/2} × {1/2} = {1/2} + {1/4} = {3/4}'],
        ['De gauche à droite', 'من اليسار إلى اليمين', '× et ÷ ont le même rang, + et − aussi : on les fait dans l’ordre de lecture.', 'للضرب والقسمة نفس الأسبقية، وكذلك للجمع والطرح: ننجزها من اليسار إلى اليمين.', '6 ÷ 2 × 3 = 3 × 3 = 9'],
      ],
      example: {
        q: ['Calcule [[{1/2} − ({3/4} − {1/4}) ÷ {3/2}]].', 'احسب [[{1/2} − ({3/4} − {1/4}) ÷ {3/2}]].'],
        lines: [
          ['{1/2} − {1/2} ÷ {3/2}', 'D’abord la parenthèse : [[{3/4} − {1/4} = {1/2}]].', 'القوسان أولاً.'],
          ['{1/2} − {1/2} × {2/3} = {1/2} − {1/3}', 'Ensuite la division, avant la soustraction.', 'ثم القسمة قبل الطرح.'],
          ['{3/6} − {2/6} = {1/6}', 'Enfin la soustraction, au même dénominateur.', 'وأخيراً الطرح بعد توحيد المقام.'],
        ],
      },
      close: ['Retour au jus de Salma : [[2 − 3 × {1/4} = 2 − {3/4} = {5/4}]]. Il reste 5 quarts de litre, soit un litre et un quart.', 'نعود إلى عصير سلمى: بقي [[{5/4}]] لتر، أي لتر وربع.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On calcule [[({1/2} + {1/4}) × {2/3} − 1]], une étape à la fois.', 'نحسب [[({1/2} + {1/4}) × {2/3} − 1]] خطوة بخطوة.'], [
      ['Étape 1 : par quoi commence-t-on ?', 'الخطوة [[1]]: بماذا نبدأ؟', [['la parenthèse', 'القوسان'], ['la multiplication', 'الضرب'], ['la soustraction', 'الطرح']], 0, 'La parenthèse d’abord : [[{1/2} + {1/4} = {3/4}]].', 'القوسان أولاً.'],
      ['Étape 2 : il reste [[{3/4} × {2/3} − 1]]. Que donne le produit ?', 'الخطوة [[2]]: ما الجداء؟', ['[[{5/7}]]', '[[{1/2}]]', '[[{8/9}]]'], 1, '[[{6/12} = {1/2}]].', 'نضرب ثم نختزل.'],
      ['Étape 3 : [[{1/2} − 1]] = ?', 'الخطوة [[3]]: احسب.', ['[[{1/2}]]', '[[−{1/2}]]'], 1, '[[{1/2} − {2/2} = −{1/2}]].', 'النتيجة سالبة.'],
    ], () => bi('Tu as suivi les trois rangs : la parenthèse, le produit, la soustraction. À toi de jouer.', 'اتبعت الأسبقيات الثلاث: القوسان ثم الجداء ثم الطرح. الآن دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['[[{1/3} + {2/3} × {1/4}]] = ?', 'احسب.', ['[[{1/4}]]', '[[{1/2}]]', '[[{3/4}]]'], 1, 'Le produit d’abord : [[{1/6}]], puis [[{1/3} + {1/6} = {1/2}]].', 'الجداء أولاً.', 'R'],
      ['[[(1 − {2/5}) × {5/3}]] = ?', 'احسب.', ['[[{1/3}]]', '[[−{5/3}]]', '1'], 2, 'La parenthèse d’abord : [[{3/5} × {5/3} = 1]].', 'القوسان أولاً.', 'G'],
      ['[[{1/2} ÷ {1/4} × 2]] = ?', 'احسب.', ['4', '1', '[[{1/4}]]'], 0, 'De gauche à droite : [[{1/2} ÷ {1/4} = 2]], puis [[2 × 2 = 4]].', 'من اليسار إلى اليمين.', 'R'],
    ], bilan('qop', () => qop)),
  };
  /* ---- la droite des milieux ---- */
  /* la charpente : la base est cotée, la traverse reste à trouver */
  const roof = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Une charpente triangulaire de base 6 mètres et une traverse entre les milieux des deux côtés" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    <path class="case" d="M180 26L50 138H310Z"/>
    <g class="h1"><rect class="used" x="115" y="78" width="130" height="8" rx="4"/></g>
    <text x="180" y="19" class="lbl" text-anchor="middle">A</text><text x="36" y="146" class="lbl" text-anchor="middle">B</text><text x="324" y="146" class="lbl" text-anchor="middle">C</text><text x="99" y="82" class="lbl" text-anchor="middle">M</text><text x="261" y="82" class="lbl" text-anchor="middle">N</text>
    <text x="180" y="158" class="lbl" text-anchor="middle">BC = 6 m</text>
    <text x="180" y="70" class="q c h2">MN = ?</text></svg>`;
  /* petite figure codée : traits égaux sur les moitiés, chevrons sur les parallèles */
  const tri = (label, { m = true, n = true, par = false, top = '', base = '', names: [a, b, c, i, j] = 'ABCMN' } = {}) => `<svg class="geo mini" viewBox="0 0 220 150" role="img" aria-label="${label}" direction="ltr">
    <path class="s" d="M30 118L110 18L190 118"/><path class="base" d="M30 118H190"/><path class="seg" d="M70 68H150"/>
    ${m ? '<path class="tick" d="M85 39l10 8M45 89l10 8"/>' : ''}${n ? '<path class="tick" d="M123 45l10-8M127 50l10-8M163 95l10-8M167 100l10-8"/>' : ''}
    ${par ? '<path class="tick" d="M104 62l9 6-9 6M104 112l9 6-9 6"/>' : ''}
    <text x="110" y="13">${a}</text><text x="20" y="134">${b}</text><text x="200" y="134">${c}</text><text x="56" y="72">${i}</text><text x="165" y="72">${j}</text>
    ${top ? `<text x="110" y="87">${top}</text>` : ''}${base ? `<text x="110" y="140">${base}</text>` : ''}</svg>`;
  const mid = {
    scene: roof, voix: 'voix/saqf.mp3?v=1',
    story: ['Un menuisier construit une charpente triangulaire : la base [BC] mesure 6 m. Il fixe une traverse [MN] entre les milieux des deux côtés. Quelle longueur de bois doit-il couper\u00a0?',
      'يبني نجار سقفاً على شكل مثلث طول قاعدته [BC] هو 6 أمتار. يثبّت عارضة [MN] بين منتصفي الضلعين. ما طول الخشبة التي عليه قطعها؟'],
    goals: [['reconnaître que la droite des milieux est parallèle au troisième côté', 'معرفة أن مستقيم المنتصفين يوازي الضلع الثالث'], ['calculer une longueur : la moitié ou le double', 'حساب طول: النصف أو الضعف'], ['trouver un milieu grâce à une parallèle', 'إيجاد منتصف بفضل مستقيم مواز']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['La mare', 'البركة'], 1: ['Deux points qui glissent', 'نقطتان تنزلقان'] },
    phases: rat.phases,
  };
  mid.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['M est le milieu de [AB] et AB = 10 cm. AM = ?', 'M منتصف [AB] و AB = 10 cm. كم AM؟', ['2 cm', '5 cm', '20 cm'], 1, 'Le milieu partage le segment en deux parties égales : 10 ÷ 2 = 5 cm.', 'المنتصف يقسم القطعة إلى جزأين متساويين.'],
      ['(MN) // (BC) veut dire que les deux droites…', '(MN) // (BC) تعني أن المستقيمين…', [['se coupent à angle droit', 'يتقاطعان بزاوية قائمة'], ['ont la même direction et ne se croisent pas', 'لهما نفس الاتجاه ولا يتقاطعان'], ['ont la même longueur', 'لهما نفس الطول']], 1, 'Deux droites parallèles gardent le même écart.', 'المستقيمان المتوازيان يحافظان على نفس البعد.'],
      ['La moitié de 7 cm, c’est…', 'نصف 7 cm هو…', ['3,5 cm', '14 cm', '3 cm'], 0, '7 ÷ 2 = 3,5 cm.', '7 ÷ 2 = 3,5.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Que se passe-t-il quand on relie deux milieux dans un triangle ?', 'أنت جاهز. ماذا يحدث حين نصل منتصفي ضلعين في مثلث؟')}`),
    R: fiche('R', {
      cards: [
        ['Parallèle', 'التوازي', 'Dans un triangle, la droite qui passe par les milieux de deux côtés est parallèle au troisième côté.', 'في مثلث، المستقيم المار من منتصفي ضلعين يوازي الضلع الثالث.', '', tri('M et N milieux, (MN) parallèle à (BC)', { par: true })],
        ['La moitié', 'النصف', 'Le segment qui joint les deux milieux mesure la moitié du troisième côté : MN = BC ÷ 2, donc BC = 2 × MN.', 'القطعة الواصلة بين المنتصفين طولها نصف الضلع الثالث.', '', tri('BC vaut 8 cm et MN vaut 4 cm', { top: '4 cm', base: '8 cm' })],
        ['Dans l’autre sens', 'في الاتجاه العكسي', 'La droite qui passe par le milieu d’un côté et qui est parallèle à un deuxième côté coupe le troisième en son milieu.', 'المستقيم المار من منتصف ضلع والموازي لضلع ثان يقطع الضلع الثالث في منتصفه.', '', tri('M milieu et (MN) parallèle à (BC) : N est alors le milieu', { n: false, par: true })],
      ],
      example: {
        q: ['ABC est un triangle avec BC = 10 cm et AC = 6 cm. M est le milieu de [AB]. La parallèle à (BC) passant par M coupe [AC] en N. Calcule AN et MN.', 'في المثلث ABC لدينا BC = 10 cm و AC = 6 cm و M منتصف [AB]. الموازي لـ (BC) المار من M يقطع [AC] في N. احسب AN و MN.'],
        fig: tri('M milieu de [AB], (MN) parallèle à (BC), BC vaut 10 cm', { n: false, par: true, base: '10 cm' }),
        lines: [
          ['AN = 6 ÷ 2 = 3 cm', 'M est un milieu et (MN) // (BC) : N est donc le milieu de [AC].', 'M منتصف و (MN) // (BC) إذن N منتصف [AC].'],
          ['MN = 10 ÷ 2 = 5 cm', 'Maintenant M et N sont deux milieux : MN est la moitié de BC.', 'الآن M و N منتصفان: MN نصف BC.'],
        ],
      },
      close: ['Retour à la charpente : M et N sont les milieux, donc MN = 6 ÷ 2 = 3 m. Le menuisier coupe 3 m de bois.', 'نعود إلى النجار: MN = 6 ÷ 2 = 3 m، إذن يقطع 3 أمتار من الخشب.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['M et N sont les milieux de [AB] et [AC]. AB = 7 cm, AC = 9 cm, BC = 12 cm. On cherche le périmètre du triangle AMN, une étape à la fois.', 'M و N منتصفا [AB] و [AC]. و AB = 7 cm و AC = 9 cm و BC = 12 cm. نبحث عن محيط AMN خطوة بخطوة.'], [
      ['Étape 1 : M et N sont des milieux. Que peut-on dire de (MN) ?', 'الخطوة 1: ماذا نقول عن (MN)؟', ['(MN) ⊥ (BC)', '(MN) // (BC)', 'MN = BC'], 1, 'La droite des milieux est parallèle au troisième côté.', 'مستقيم المنتصفين يوازي الضلع الثالث.'],
      ['Étape 2 : MN = ?', 'الخطوة 2: كم MN؟', ['6 cm', '24 cm', '4,5 cm'], 0, 'MN = BC ÷ 2 = 12 ÷ 2 = 6 cm.', 'نصف الضلع الثالث BC.'],
      ['Étape 3 : AM est la moitié de AB (3,5 cm) et AN la moitié de AC (4,5 cm). Périmètre de AMN ?', 'الخطوة 3: AM نصف AB (3,5 cm) و AN نصف AC (4,5 cm). ما محيط AMN؟', ['28 cm', '14 cm', '17 cm'], 1, '3,5 + 4,5 + 6 = 14 cm.', 'نجمع الأضلاع الثلاثة.'],
    ], () => bi('Tu as suivi le chemin : deux milieux, la parallèle, la moitié, puis le périmètre. À toi de jouer.', 'اتبعت الطريق: منتصفان ثم التوازي ثم النصف ثم المحيط. الآن دورك.'), tri('Triangle ABC, M et N milieux de [AB] et [AC], BC vaut 12 cm', { base: '12 cm' })),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Dans EFG, I et J sont les milieux de [EF] et [EG], et IJ = 7 cm. FG = ?', 'في EFG، I و J منتصفا [EF] و [EG]، و IJ = 7 cm. كم FG؟', ['14 cm', '3,5 cm', '7 cm'], 0, 'FG = 2 × IJ = 14 cm : le troisième côté est le double.', 'الضلع الثالث هو الضعف.', 'R', tri('Triangle EFG, I et J milieux, IJ vaut 7 cm', { top: '7 cm', base: '?', names: 'EFGIJ' })],
      ['Dans RST, K est le milieu de [RS]. La parallèle à (ST) passant par K coupe [RT] en L, et RT = 9 cm. RL = ?', 'في RST، K منتصف [RS]. الموازي لـ (ST) المار من K يقطع [RT] في L، و RT = 9 cm. كم RL؟', ['9 cm', '4,5 cm', '18 cm'], 1, 'L est le milieu de [RT] : RL = 9 ÷ 2 = 4,5 cm.', 'L منتصف [RT].', 'R', tri('Triangle RST, K milieu de [RS], (KL) parallèle à (ST)', { n: false, par: true, names: 'RSTKL' })],
      ['Dans DEF, P et Q sont les milieux de [DE] et [DF]. Qu’est-ce qui est sûr ?', 'في DEF، P و Q منتصفا [DE] و [DF]. ما المؤكد؟', ['(PQ) // (DF)', 'PQ = 2 × EF', '(PQ) // (EF)'], 2, '(PQ) est parallèle au troisième côté, [EF].', 'توازي الضلع الثالث [EF].', 'G', tri('Triangle DEF, P et Q milieux de [DE] et [DF]', { names: 'DEFPQ' })],
    ], bilan('mid', () => mid)),
  };
  return { home, data: { rat, add, mult, qop, mid } };
};
