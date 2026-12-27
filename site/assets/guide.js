/* Parcours guidé d'une leçon : une situation, l'objectif, ce qu'il faut se rappeler,
   la découverte, la fiche « je retiens », l'exercice, puis la vérification.
   Les étapes ajoutées ont leurs propres clés (A, R, B) : les anciennes progressions restent. */
window.GUIDE = ({ $, $$, toast, finish }, K) => {
  const { mx, tx, bi, why } = K;
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* trois ou quatre questions, une à la fois : [fr, ar, choix, bon, rappel fr, rappel ar, étape à revoir] */
  const quiz = (key, title, titleAr, intro, items, end) => el => {
    let k = 0, good = 0; const missed = [];
    const next = () => {
      if (k === items.length) {
        el.innerHTML = `<h2>${title}</h2>${end(good, items.length, missed)}`; finish(key); return;
      }
      const [f, a, opts, ok, rf, ra, back] = items[k];
      el.innerHTML = `<h2>${title}</h2><p class="ar">${titleAr}</p>${k ? '' : bi(...intro)}<p class="count">Question ${k + 1} sur ${items.length}</p>
        <div class="q">${bi(f, a)}</div><div class="opts row3">${opts.map((o, i) => `<button type="button" data-o="${i}">${Array.isArray(o) ? `${tx(o[0])}<span class="ar">${tx(o[1])}</span>` : tx(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
      $$('[data-o]', el).forEach(b => b.onclick = () => {
        const right = +b.dataset.o === ok;
        if (right) good++; else if (back) missed.push(back);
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
    const card = ([t, ta, f, a, math], i) => `<div class="fiche f${i % 3}"><h3>${t} <bdi class="ar keep">${ta}</bdi></h3>${bi(f, a)}${math ? `<p class="eq">${mx(math)}</p>` : ''}</div>`;
    const paint = () => {
      $('#more', el).textContent = n < total ? 'La suite' : m === 0 ? 'Voir un exemple résolu' : m < o.example.lines.length ? 'Ligne suivante' : 'J’ai compris';
    };
    $('#cards', el).innerHTML = card(o.cards[0], 0);
    $('#more', el).onclick = () => {
      if (n < total) { $('#cards', el).insertAdjacentHTML('beforeend', card(o.cards[n], n)); n++; }
      else if (m < o.example.lines.length) {
        const ex = $('#ex', el);
        if (!m) { ex.hidden = false; ex.innerHTML = `<div class="panel"><h3>Exemple résolu <bdi class="ar keep">مثال محلول</bdi></h3>${bi(...o.example.q)}<ol class="steps"></ol></div>`; }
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
  return { home, data: { rat, add } };
};
