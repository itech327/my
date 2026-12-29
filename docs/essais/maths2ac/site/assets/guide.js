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
    const card = ([t, ta, f, a, math, fig = ''], i) => `<div class="fiche f${i % 3}"><h3>${t} <bdi class="ar keep">${ta}</bdi></h3>${fig}${bi(f, a)}${math ? math.split(' ; ').map(m => `<p class="eq">${mx(m)}</p>`).join('') : ''}</div>`;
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
  const bilan = (id, get) => (g, n, missed) => { const G = get(); return `<p class="big">${g} / ${n}</p>` + (g === n ? bi(`Leçon réussie : les ${n > 3 ? 'quatre' : 'trois'} objectifs sont atteints.`, `نجحت في الدرس: تحققت الأهداف ${n > 3 ? 'الأربعة' : 'الثلاثة'}.`)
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
    K.hookPlay($('#view'));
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
  /* ---- la symétrie axiale ---- */
  /* figure codée : les symétriques sont calculés, jamais placés à la main.
     pts : {A:[x,y]} ; un nom suivi de ′ est calculé à partir de l'axe. */
  const mir = (label, { axis, pts = {}, images = [], segs = [], code = [], below = [], circle, w = 260, h = 160 }) => {
    const [a, b] = axis, L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    const foot = p => { const t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]; return [a[0] + t * u[0], a[1] + t * u[1]]; };
    const flip = p => { const f = foot(p); return [2 * f[0] - p[0], 2 * f[1] - p[1]]; };
    const all = { ...pts }; images.forEach(n => all[n + '′'] = flip(pts[n]));
    const F = v => v.map(x => +x.toFixed(1)).join(' ');
    const at = (p, q, k) => [p[0] + q[0] * k, p[1] + q[1] * k];
    const marks = code.map(n => {
      const p = pts[n], f = foot(p), d = Math.hypot(p[0] - f[0], p[1] - f[1]), v = [(p[0] - f[0]) / d, (p[1] - f[1]) / d];
      const tick = m => `M${F(at(m, u, -6))}L${F(at(m, u, 6))}`, half = k => [f[0] + v[0] * d * k, f[1] + v[1] * d * k];
      return `<path class="dash" d="M${F(p)}L${F(flip(p))}"/><path class="tick" d="M${F(at(f, u, 9))}L${F(at(at(f, u, 9), v, 9))}L${F(at(f, v, 9))}${tick(half(.55))}${tick(half(-.55))}"/>`;
    }).join('');
    const names = Object.entries(all).map(([n, p]) => {
      const f = foot(p), d = Math.hypot(p[0] - f[0], p[1] - f[1]), v = d > 1 ? [(p[0] - f[0]) / d, (p[1] - f[1]) / d] : [u[1], -u[0]];
      const t = below.includes(n.replace('′', '')) ? [p[0], p[1] + 16] : at(p, v, 15);
      return `<circle class="${n.endsWith('′') ? 'img' : 'orig'}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5"/><text x="${t[0].toFixed(1)}" y="${(t[1] + 5).toFixed(1)}">${n}</text>`;
    }).join('');
    const lines = segs.map(([m, n, cls = 's']) => `<path class="${cls}" d="M${F(all[m])}L${F(all[n])}"/>`).join('');
    return `<svg class="geo mini" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" direction="ltr">${circle ? `<circle class="s" cx="${circle[0]}" cy="${circle[1]}" r="${circle[2]}"/>` : ''}<path class="axis" d="M${F(a)}L${F(b)}"/><text x="${(b[0] + 17).toFixed(1)}" y="${(b[1] + (b[1] > h / 2 ? 0 : 12)).toFixed(1)}">(Δ)</text>${lines}${marks}${names}</svg>`;
  };
  const V = { axis: [[130, 154], [130, 6]] };
  const tris = { below: ['B', 'C'], pts: { A: [54.3, 68.6], B: [22, 116], C: [108, 116] }, images: ['A', 'B', 'C'], segs: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['A′', 'B′'], ['B′', 'C′'], ['C′', 'A′']] };
  /* la moitié d'un motif de zellige : la pointe A est à 4 cm de l'axe */
  const zellij = (() => {
    const star = Array.from({ length: 9 }, (_, i) => { const t = (90 + 22.5 * i) * Math.PI / 180, r = i % 2 ? 44 : 74; return `${(180 + r * Math.cos(t)).toFixed(1)} ${(90 - r * Math.sin(t)).toFixed(1)}`; });
    return `<svg class="anim run" viewBox="0 0 360 180" role="img" aria-label="La moitié gauche d’un motif de zellige, un axe, et la moitié droite à compléter. Le point A est à 4 centimètres de l’axe." direction="ltr">
    <path class="used" d="M${star.join('L')}Z" style="fill:var(--x2);opacity:.85"/>
    <path d="M180 6V174" style="stroke:var(--bad);stroke-width:3;stroke-dasharray:9 6;fill:none"/>
    <path class="empty" d="M188 16H312V164H188Z"/>
    <g class="h1"><circle cx="106" cy="90" r="6" style="fill:var(--u);stroke:var(--ink)"/><text x="88" y="95" class="c">A</text></g>
    <path d="M106 160H180M106 153v14M180 153v14" style="stroke:var(--ink);stroke-width:1.5;fill:none"/><text x="143" y="176" class="c">4 cm</text>
    <text x="198" y="14" class="c">(Δ)</text>
    <text x="250" y="98" class="q c h2">A′ ?</text></svg>`;
  })();
  const sym = {
    scene: zellij, voix: 'voix/zellij.mp3?v=1',
    story: ['Un artisan dessine un motif de zellige. La moitié gauche est prête ; le point A est à 4 cm de l’axe (Δ). Pour que les deux moitiés se superposent quand on plie, où doit-il placer le point A′, et à quelle distance de A\u00a0?',
      'يرسم صانع زليج نقشة. النصف الأيسر جاهز، والنقطة A تبعد عن المحور (Δ) بـ 4 cm. أين يضع النقطة A′ كي يتطابق النصفان عند الطي، وكم تبعد عن A؟'],
    goals: [['placer le symétrique d’un point, même quand l’axe est penché', 'إنشاء مماثلة نقطة ولو كان المحور مائلاً'], ['trouver une longueur ou un angle grâce à ce que la symétrie conserve', 'إيجاد طول أو زاوية بفضل ما يحافظ عليه التماثل'], ['reconnaître un axe de symétrie d’une figure', 'التعرف على محور تماثل شكل']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['Le miroir', 'المرآة'], 1: ['Place l’image', 'ضع المماثل'] },
    phases: rat.phases,
  };
  sym.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['(AB) ⊥ (Δ) veut dire que les deux droites…', '(AB) ⊥ (Δ) تعني أن المستقيمين…', [['se coupent à angle droit', 'يتقاطعان بزاوية قائمة'], ['ne se croisent jamais', 'لا يتقاطعان أبداً'], ['ont la même longueur', 'لهما نفس الطول']], 0, '⊥ se lit « perpendiculaire à » : un angle droit.', 'متعامدان: زاوية قائمة.'],
      ['M est le milieu de [AB] et AB = 8 cm. AM = ?', 'M منتصف [AB] و AB = 8 cm. كم AM؟', ['16 cm', '4 cm', '2 cm'], 1, 'Le milieu partage le segment en deux parties égales : 8 ÷ 2 = 4 cm.', 'المنتصف يقسم القطعة إلى جزأين متساويين.'],
      ['La médiatrice de [AB] est la droite qui…', 'واسط [AB] هو المستقيم الذي…', [['passe par A et B', 'يمر من A و B'], ['est parallèle à [AB]', 'يوازي [AB]'], ['est perpendiculaire à [AB] en son milieu', 'يعامد [AB] في منتصفه']], 2, 'Deux conditions à la fois : l’angle droit et le milieu.', 'شرطان معاً: التعامد والمنتصف.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Maintenant, que se passe-t-il quand on plie une figure le long d’une droite ?', 'أنت جاهز. ماذا يحدث حين نطوي شكلاً حول مستقيم؟')}`),
    R: fiche('R', {
      cards: [
        ['Le symétrique d’un point', 'مماثلة نقطة', 'A′ est le symétrique de A par rapport à (Δ) quand (Δ) est la médiatrice de [AA′] : (AA′) est perpendiculaire à (Δ), et (Δ) passe par le milieu de [AA′].', 'A′ مماثلة A بالنسبة لـ (Δ) حين يكون (Δ) واسط [AA′].', '', mir('(Δ) est la médiatrice du segment [AA′]', { ...V, pts: { A: [60, 80] }, images: ['A'], code: ['A'] })],
        ['Un point sur l’axe', 'نقطة على المحور', 'Un point de (Δ) ne bouge pas : il est son propre symétrique.', 'كل نقطة من المحور مماثلتها هي نفسها.', '', mir('M est sur (Δ) : son symétrique est M', { ...V, pts: { M: [130, 80] } })],
        ['Ce qui se conserve', 'ما يحافظ عليه التماثل', 'La figure symétrique garde les mêmes longueurs, les mêmes angles et le même alignement : un segment donne un segment de même longueur, un cercle donne un cercle de même rayon. Mais l’image d’un segment n’est pas toujours parallèle au segment.', 'يحافظ التماثل على المسافات والزوايا والاستقامية: مماثلة قطعة قطعة لها نفس الطول، ومماثلة دائرة دائرة لها نفس الشعاع. لكن مماثلة قطعة ليست دائماً موازية لها.', '', mir('Deux triangles symétriques', { ...V, ...tris })],
        ['Axe de symétrie d’une figure', 'محور تماثل شكل', 'Une droite est un axe de symétrie d’une figure si, en pliant, les deux moitiés se superposent. Le carré en a 4. La diagonale d’un rectangle non carré n’en est pas un.', 'المستقيم محور تماثل لشكل إذا تطابق نصفاه عند الطي. للمربع 4 محاور، وقطر المستطيل غير المربع ليس محوراً.', '', `<svg class="geo mini" viewBox="0 0 220 150" role="img" aria-label="Un carré et ses quatre axes de symétrie" direction="ltr"><path class="s" d="M55 20H165V130H55Z"/><path class="axis" d="M110 6V144M40 75H180M45 10L175 140M175 10L45 140"/></svg>`],
      ],
      example: {
        q: ['A′, B′ et M′ sont les symétriques de A, B et M par rapport à (Δ). M est le milieu de [AB] et AB = 6 cm. Calcule A′M′.', 'A′ و B′ و M′ مماثلات A و B و M بالنسبة لـ (Δ). M منتصف [AB] و AB = 6 cm. احسب A′M′.'],
        fig: mir('Le segment [AB] avec son milieu M, et son symétrique', { ...V, pts: { A: [40, 30], M: [62, 76], B: [84, 122] }, images: ['A', 'M', 'B'], segs: [['A', 'B'], ['A′', 'B′']] }),
        lines: [
          ['A′B′ = AB = 6 cm', 'La symétrie conserve les longueurs.', 'التماثل يحافظ على المسافات.'],
          ['M′ milieu de [A′B′]', 'Elle conserve aussi l’alignement et les longueurs : le milieu reste le milieu.', 'ويحافظ على المنتصف.'],
          ['A′M′ = 6 ÷ 2 = 3 cm', 'La moitié de [A′B′].', 'نصف [A′B′].'],
        ],
      },
      close: ['Retour au zellige : A′ est de l’autre côté de (Δ), sur la perpendiculaire à (Δ) passant par A, à 4 cm de l’axe. Donc AA′ = 4 + 4 = 8 cm.', 'نعود إلى الزليج: A′ في الجهة الأخرى، على العمودي على (Δ) المار من A، وعلى بعد 4 cm. إذن AA′ = 8 cm.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['A′B′C′ est le symétrique du triangle ABC par rapport à (Δ). AB = 4 cm, AC = 5 cm, BC = 6 cm et l’angle ABC mesure 56°. On trouve tout sur A′B′C′ sans règle ni rapporteur.', 'A′B′C′ مماثل المثلث ABC. و AB = 4 cm و AC = 5 cm و BC = 6 cm والزاوية ABC قياسها 56°. نجد كل شيء في A′B′C′ دون قياس.'], [
      ['Étape 1 : A′B′ = ?', 'الخطوة 1: كم A′B′؟', ['8 cm', '4 cm', '2 cm'], 1, 'La symétrie conserve les longueurs : A′B′ = AB = 4 cm.', 'التماثل يحافظ على المسافات.'],
      ['Étape 2 : l’angle A′B′C′ = ?', 'الخطوة 2: كم الزاوية A′B′C′؟', ['56°', '124°', '304°'], 0, 'La symétrie conserve les angles : le triangle se retourne, l’angle garde sa mesure.', 'الشكل ينقلب والزاوية لا تتغير.'],
      ['Étape 3 : le périmètre de A′B′C′ = ?', 'الخطوة 3: ما محيط A′B′C′؟', ['30 cm', '7,5 cm', '15 cm'], 2, '4 + 5 + 6 = 15 cm, le même que celui de ABC.', 'نفس محيط ABC.'],
    ], () => bi('Longueurs, angle, périmètre : tu les as trouvés sans rien mesurer. À toi de jouer.', 'وجدت الأطوال والزاوية والمحيط دون قياس. الآن دورك.'), mir('Le triangle ABC et son symétrique A′B′C′', { ...V, ...tris })),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['L’axe est penché. Quel point est le symétrique de A par rapport à (Δ) ?', 'المحور مائل. ما هي مماثلة A؟', ['le point M', 'le point N', 'le point P'], 1, '(AN) est perpendiculaire à (Δ) et (Δ) passe par le milieu de [AN].', 'المحور واسط [AN].', 1, mir('Un axe penché, le point A et trois points M, N, P', { axis: [[45, 140], [175, 10]], pts: { A: [60, 55], M: [160, 55], N: [130, 125], P: [160, 95] }, w: 220 })],
      ['Le cercle de centre O a un rayon de 3 cm. Quel est le rayon de son symétrique par rapport à (Δ) ?', 'دائرة شعاعها 3 cm. ما شعاع مماثلتها؟', ['3 cm', '6 cm', '1,5 cm'], 0, 'La symétrie conserve les longueurs : même rayon.', 'نفس الشعاع.', 'R', mir('Un cercle de centre O, de rayon 3 centimètres, à côté d’un axe', { ...V, pts: { O: [62, 80] }, circle: [62, 80, 40] })],
      ['La droite rouge est une diagonale d’un rectangle qui n’est pas un carré. Est-ce un axe de symétrie ?', 'المستقيم الأحمر قطر مستطيل ليس مربعاً. هل هو محور تماثل؟', [['oui : il coupe le rectangle en deux triangles égaux', 'نعم: يقسمه إلى مثلثين متقايسين'], ['oui : toute diagonale est un axe', 'نعم: كل قطر محور'], ['non : en pliant, les moitiés ne se superposent pas', 'لا: عند الطي لا يتطابق النصفان']], 2, 'Deux triangles égaux ne suffisent pas : ils doivent se superposer par pliage.', 'لا يكفي التقايس، يجب أن يتطابقا بالطي.', 'R', `<svg class="geo mini" viewBox="0 0 220 150" role="img" aria-label="Un rectangle et une de ses diagonales" direction="ltr"><path class="s" d="M35 35H185V115H35Z"/><path class="axis" d="M14 126.2L206 23.8"/></svg>`],
    ], bilan('sym', () => sym)),
  };
  /* ---- les droites remarquables ---- */
  /* figure calculée : le pied de la hauteur, celui de la bissectrice et le milieu ne sont jamais placés à la main */
  const tl = (label, { A = [35, 14], B = [12, 92], C = [134, 92], line, g, names = 'ABC', seg = '', small = false } = {}) => {
    const F = v => v.map(x => +x.toFixed(1)).join(' '), add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
    const dir = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
    const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const u = dir(B, C), n = [u[1], -u[0]], M = mid(B, C), c = len(A, B), b = len(A, C);
    const H = add(B, u, (A[0] - B[0]) * u[0] + (A[1] - B[1]) * u[1]), D = add(B, u, len(B, C) * c / (b + c));
    const tick = (m, v) => `M${F(add(m, v, -5))}L${F(add(m, v, 5))}`, square = p => `M${F(add(p, u, 9))}L${F(add(add(p, u, 9), n, 9))}L${F(add(p, n, 9))}`;
    const halves = tick(mid(B, M), n) + tick(mid(M, C), n);
    let extra = '';
    if (line === 'med') extra = `<path class="axis" d="M${F(add(M, n, -10))}L${F(add(M, n, 86))}"/><path class="tick" d="${square(M)}${halves}"/>`;
    if (line === 'mdn') extra = `<path class="base" d="M${F(A)}L${F(M)}"/><path class="tick" d="${halves}"/>`;
    if (line === 'hau') extra = `<path class="base" d="M${F(A)}L${F(H)}"/><path class="tick" d="${square(H)}"/>`;
    if (line === 'bis') {
      const d = dir(A, D), arc = (p, q) => `M${F(add(A, p, 20))}A20 20 0 0 ${p[0] * q[1] - p[1] * q[0] > 0 ? 1 : 0} ${F(add(A, q, 20))}`, dash = q => { const m = dir([0, 0], [d[0] + q[0], d[1] + q[1]]); return `M${F(add(A, m, 16))}L${F(add(A, m, 25))}`; };
      extra = `<path class="base" d="M${F(A)}L${F(D)}"/><path class="tick" d="${arc(dir(A, B), d)}${arc(d, dir(A, C))}${dash(dir(A, B))}${dash(dir(A, C))}"/>`;
    }
    if (g) {
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], from = { A, B, C }[g.from], to = g.from === 'A' ? M : g.from === 'B' ? mid(A, C) : mid(A, B), sides = g.from === 'A' ? [B, C] : g.from === 'B' ? [A, C] : [A, B];
      const v = dir(...sides), w = [v[1], -v[0]];
      extra = `<path class="base" d="M${F(from)}L${F(to)}"/><path class="tick" d="${tick(mid(sides[0], to), w)}${tick(mid(to, sides[1]), w)}"/><circle class="img" cx="${G[0].toFixed(1)}" cy="${G[1].toFixed(1)}" r="5"/><text x="${(G[0] + (g.from === 'B' ? 4 : 10)).toFixed(1)}" y="${(G[1] + (g.from === 'B' ? 15 : -3)).toFixed(1)}">G</text>${g.end ? `<text x="${(to[0] + g.at[0]).toFixed(1)}" y="${(to[1] + g.at[1]).toFixed(1)}">${g.end}</text>` : ''}`;
    }
    return `<svg class="geo ${small ? 'four' : 'mini tl'}" viewBox="0 0 150 116" role="img" aria-label="${label}" direction="ltr"><path class="s" d="M${F(A)}L${F(B)}L${F(C)}Z"/>${extra}<text x="${A[0]}" y="${A[1] - 4}">${names[0]}</text><text x="${B[0] - 7}" y="${B[1] + 14}">${names[1]}</text><text x="${C[0] + 7}" y="${C[1] + 14}">${names[2]}</text>${seg}</svg>`;
  };
  const four = `<div class="fours">${[['med', 'Médiatrice', 'الواسط', 'perpendiculaire au côté, en son milieu', 'عمودي على الضلع في منتصفه'], ['bis', 'Bissectrice', 'المنصف', 'partage l’angle en deux angles égaux', 'يقسم الزاوية إلى متقايستين'], ['mdn', 'Médiane', 'المتوسط', 'joint un sommet au milieu d’en face', 'يصل رأساً بمنتصف الضلع المقابل'], ['hau', 'Hauteur', 'الارتفاع', 'part d’un sommet, perpendiculaire au côté d’en face', 'من رأس عمودياً على الضلع المقابل']].map(([k, f, a, d, da]) => `<figure>${tl(f + ' dans le triangle ABC', { line: k, small: true })}<figcaption><b>${f}</b> <bdi class="ar keep">${a}</bdi><span>${d}</span><span class="ar">${da}</span></figcaption></figure>`).join('')}</div>`;
  const points = `<ul class="points">${[['Médiatrices', 'الواسطات', 'centre du cercle circonscrit : même distance des sommets', 'مركز الدائرة المحيطة: نفس البعد عن الرؤوس'], ['Bissectrices', 'المنصفات', 'centre du cercle inscrit : même distance des côtés', 'مركز الدائرة المحاطة: نفس البعد عن الأضلاع'], ['Médianes', 'المتوسطات', 'centre de gravité : le point d’équilibre', 'مركز الثقل: نقطة التوازن'], ['Hauteurs', 'الارتفاعات', 'orthocentre', 'مركز التعامد']].map(([f, a, d, da]) => `<li><b>${f}</b> <bdi class="ar keep">${a}</bdi><span>${d}</span><span class="ar">${da}</span></li>`).join('')}</ul>`;
  const table = `<svg class="anim run" viewBox="0 0 360 180" role="img" aria-label="Un plateau de table triangulaire ABC ; M est le milieu de [BC] et le segment [AM] mesure 90 centimètres ; la place du pied est inconnue" direction="ltr">
    <path class="used" d="M110 22L50 142H310Z" style="fill:var(--x1);opacity:.28"/><path class="case" d="M110 22L50 142H310Z"/>
    <g class="h1"><path d="M110 22L180 142" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:6 5;fill:none"/><text x="166" y="78" class="c">90 cm</text></g>
    <path d="M115 136v12M245 136v12" style="stroke:var(--ink);stroke-width:2"/>
    <text x="104" y="17" class="c">A</text><text x="36" y="150" class="c">B</text><text x="324" y="150" class="c">C</text><text x="180" y="164" class="c">M</text>
    <text x="290" y="56" class="q c h2">pied ?</text></svg>`;
  const drt = {
    scene: table, voix: 'voix/tabla.mp3?v=1',
    story: ['Un menuisier veut poser un plateau triangulaire sur un seul pied, bien en équilibre. Le segment [AM], qui va de A au milieu M de [BC], mesure 90 cm. À quelle distance de A doit-il fixer le pied\u00a0?',
      'يريد نجار وضع سطح مائدة على شكل مثلث فوق رجل واحدة متوازناً. القطعة [AM]، من A إلى منتصف [BC]، طولها 90 cm. على أي بعد من A يثبّت الرجل؟'],
    goals: [['reconnaître médiatrice, bissectrice, médiane et hauteur sur une figure', 'التعرف على الواسط والمنصف والمتوسط والارتفاع في شكل'], ['savoir à quoi sert le point où trois droites se coupent', 'معرفة دور نقطة تلاقي كل ثلاثة مستقيمات'], ['calculer une longueur avec le centre de gravité', 'حساب طول باستعمال مركز الثقل']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['Le puits', 'البئر'], 1: ['La machine aux droites', 'آلة المستقيمات'] },
    phases: rat.phases,
  };
  drt.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['M est le milieu de [BC] et BC = 10 cm. BM = ?', 'M منتصف [BC] و BC = 10 cm. كم BM؟', ['20 cm', '2 cm', '5 cm'], 2, 'Le milieu partage le segment en deux : 10 ÷ 2 = 5 cm.', 'المنتصف يقسم القطعة إلى جزأين متساويين.'],
      ['La bissectrice d’un angle de 60° le partage en deux angles de…', 'منصف زاوية قياسها 60° يقسمها إلى زاويتين قياس كل منهما…', ['30°', '60°', '120°'], 0, 'Deux angles égaux : 60 ÷ 2 = 30°.', 'زاويتان متقايستان.'],
      ['M est sur la médiatrice de [AB]. Alors…', 'M على واسط [AB]. إذن…', ['MA = AB', 'MA = MB', 'MA = 2 × MB'], 1, 'Tout point de la médiatrice est à la même distance de A et de B.', 'كل نقطة من الواسط متساوية البعد عن A و B.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Dans un triangle, on peut tracer quatre sortes de droites. Où se rencontrent-elles ?', 'أنت جاهز. في المثلث يمكن رسم أربعة أنواع من المستقيمات. أين تتلاقى؟')}`),
    R: fiche('R', {
      cards: [
        ['Quatre droites', 'أربعة مستقيمات', 'Chaque droite a sa règle : regarde le codage.', 'لكل مستقيم قاعدته: لاحظ الترميز.', '', four],
        ['Quatre points', 'أربع نقط', 'Les trois droites d’une même famille se coupent en un seul point.', 'المستقيمات الثلاثة من نفس النوع تتلاقى في نقطة واحدة.', '', points],
        ['Le centre de gravité', 'مركز الثقل', 'G est sur chaque médiane, aux deux tiers en partant du sommet : AG = [[{2/3}]] × AM et GM = [[{1/3}]] × AM. Donc AG = 2 × GM.', 'G على بعد ثلثي المتوسط انطلاقاً من الرأس، و AG = 2 × GM.', '', tl('Le centre de gravité G sur la médiane [AM]', { g: { from: 'A', end: 'M', at: [0, 16] } })],
        ['Dedans ou dehors ?', 'داخل المثلث أم خارجه؟', 'Le centre de gravité et le centre du cercle inscrit sont toujours dans le triangle. Avec un angle obtus, le centre du cercle circonscrit et l’orthocentre sortent du triangle. Dans un triangle rectangle, l’orthocentre est le sommet de l’angle droit.', 'مركز الثقل ومركز الدائرة المحاطة داخل المثلث دائماً. مع زاوية منفرجة يخرج مركز الدائرة المحيطة ومركز التعامد. في المثلث القائم، مركز التعامد هو رأس الزاوية القائمة.', ''],
      ],
      example: {
        q: ['[AM] est une médiane du triangle ABC, AM = 12 cm et G est le centre de gravité. Calcule AG et GM.', '[AM] متوسط في المثلث ABC و AM = 12 cm و G مركز الثقل. احسب AG و GM.'],
        fig: tl('La médiane [AM] et le centre de gravité G', { g: { from: 'A', end: 'M', at: [0, 16] } }),
        lines: [
          ['AG = {2/3} × 12 = 8 cm', 'G est aux deux tiers depuis le sommet A.', 'على بعد الثلثين من الرأس A.'],
          ['GM = 12 − 8 = 4 cm', 'Le reste de la médiane : un tiers.', 'الباقي هو الثلث.'],
          ['8 = 2 × 4', 'Vérification : AG est le double de GM.', 'تحقق: AG ضعف GM.'],
        ],
      },
      close: ['Retour à la table : le pied va au centre de gravité, là où les médianes se coupent. Sur [AM], AG = [[{2/3}]] × 90 = 60 cm : à 60 cm de A, pas au milieu.', 'نعود إلى النجار: يثبّت الرجل في مركز الثقل، على بعد 60 cm من A وليس في المنتصف.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['[AM] est une médiane de ABC, G le centre de gravité, AM = 9 cm et BC = 8 cm. On avance une étape à la fois.', '[AM] متوسط و G مركز الثقل و AM = 9 cm و BC = 8 cm. نتقدم خطوة بخطوة.'], [
      ['Étape 1 : [AM] est une médiane. BM = ?', 'الخطوة 1: كم BM؟', ['8 cm', '4 cm', '2 cm'], 1, 'Une médiane arrive au milieu du côté : BM = 8 ÷ 2 = 4 cm.', 'المتوسط يصل إلى منتصف الضلع.'],
      ['Étape 2 : AG = ?', 'الخطوة 2: كم AG؟', ['3 cm', '4,5 cm', '6 cm'], 2, 'AG = [[{2/3}]] × 9 = 6 cm.', 'ثلثا المتوسط.'],
      ['Étape 3 : GM = ?', 'الخطوة 3: كم GM؟', ['3 cm', '6 cm', '4,5 cm'], 0, '9 − 6 = 3 cm : un tiers de la médiane.', 'ثلث المتوسط.'],
    ], () => bi('Tu as suivi le chemin : le milieu d’abord, puis les deux tiers et le tiers. À toi de jouer.', 'اتبعت الطريق: المنتصف أولاً ثم الثلثان والثلث. الآن دورك.'), tl('La médiane [AM] et le centre de gravité G', { g: { from: 'A', end: 'M', at: [0, 16] } })),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['D’après le codage, la droite rouge est…', 'حسب الترميز، المستقيم الأحمر هو…', [['une hauteur', 'ارتفاع'], ['une médiatrice', 'واسط'], ['une médiane', 'متوسط']], 1, 'Perpendiculaire au côté et en son milieu : médiatrice. Elle ne passe pas par le sommet.', 'عمودي على الضلع في منتصفه: واسط.', 'R', tl('Un triangle avec une droite perpendiculaire à un côté en son milieu', { line: 'med' })],
      ['On veut le cercle qui touche les trois côtés, à l’intérieur du triangle. Son centre est le point de concours des…', 'نريد الدائرة التي تمس الأضلاع الثلاثة من الداخل. مركزها نقطة تلاقي…', [['médiatrices', 'الواسطات'], ['médianes', 'المتوسطات'], ['bissectrices', 'المنصفات']], 2, 'Les bissectrices donnent le point à la même distance des trois côtés.', 'المنصفات تعطي نقطة متساوية البعد عن الأضلاع.', 'R'],
      ['[BN] est une médiane, G le centre de gravité et BG = 10 cm. BN = ?', '[BN] متوسط و G مركز الثقل و BG = 10 cm. كم BN؟', ['15 cm', '30 cm', '12 cm'], 0, 'BG fait les deux tiers : un tiers vaut 5 cm, BN vaut 15 cm.', 'الثلثان 10 إذن الكل 15.', 'G', tl('La médiane [BN] et le centre de gravité G', { g: { from: 'B', end: 'N', at: [13, -2] } })],
    ], bilan('drt', () => drt)),
  };
  /* ---- les puissances ---- */
  /* une carte mémoire et des photos : la figure ne donne pas le nombre de photos */
  const memoire = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Une carte mémoire de 64 Go et une photo de 4 Mo ; combien de photos tiennent dans la carte ?" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    <path class="case" d="M34 24h70l22 22v106H34z"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect class="used" x="${44 + i * 14}" y="30" width="8" height="24" rx="2"/>`).join('')}
    <text x="80" y="108" class="lbl" text-anchor="middle">64 Go</text><text x="80" y="128" class="lbl" text-anchor="middle">≈ 2³⁶ octets</text>
    <g class="h1"><rect class="case" x="160" y="44" width="76" height="60" rx="6"/><circle class="left" cx="179" cy="62" r="8"/><path class="left" d="M166 98l22-24 14 14 12-10 16 20z"/>
    <text x="198" y="126" class="lbl" text-anchor="middle">4 Mo ≈ 2²²</text></g>
    <text x="300" y="86" class="q c h2" text-anchor="middle">× ?</text></svg>`;
  const pw = {
    scene: memoire, voix: 'voix/karta.mp3?v=1',
    story: ['Une carte mémoire vide a une capacité de [[64]] Go, environ [[2^36]] octets. Une photo pèse environ [[4]] Mo, soit [[2^22]] octets. Combien de photos peut-on y mettre ?',
      'بطاقة ذاكرة فارغة سعتها [[64]] جيغا، أي حوالي [[2^36]] بايت. والصورة الواحدة حوالي [[4]] ميغا، أي [[2^22]] بايت. كم صورة يمكن أن تسع؟'],
    goals: [['calculer avec les règles des puissances', 'الحساب بقواعد القوى'], ['comprendre les exposants zéro et négatifs', 'فهم الأس المنعدم والأس السالب'], ['écrire un nombre en écriture scientifique', 'كتابة عدد كتابة علمية']],
    order: ['A', 0, 1, 2, 4, 'R', 'G', 3, 5, 6, 'B'],
    path: { A: 'rappel', 0: 1, 1: 2, 2: 3, 4: 5, R: 'retenir', G: 'ensemble', 3: 4, 5: 6, 6: 7, B: 'bilan' },
    names: { A: rat.names.A, 0: ['La feuille pliée', 'الورقة المطوية'], 1: ['Je compte les facteurs', 'أعدّ العوامل'], 2: ['Je descends l’escalier', 'أنزل الدرج'], 4: ['Du minuscule à l’immense', 'من الصغير إلى الكبير'], R: rat.names.R, G: rat.names.G,
      3: rat.names[2], 5: rat.names[4], 6: ['Avec des fractions', 'مع الكسور'], B: rat.names.B },
    phases: [['Je découvre', 'أكتشف', ['A', 0, 1, 2, 4]], ['Je retiens', 'أحفظ', ['R', 'G']], ['Je deviens fort', 'أتقوى', [3, 5, 6, 'B']]],
  };
  pw.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Que vaut [[2 × 2 × 2]] ?', 'كم يساوي [[2 × 2 × 2]]؟', ['[[6]]', '[[8]]', '[[222]]'], 1, '[[2 × 2 = 4]], puis [[4 × 2 = 8]].', 'نضرب خطوة بخطوة.'],
      ['Quel est le signe de [[(−3) × (−3)]] ?', 'ما إشارة [[(−3) × (−3)]]؟', [['positif', 'موجب'], ['négatif', 'سالب']], 0, 'Moins par moins donne plus : [[9]].', 'جداء عددين سالبين موجب.'],
      ['Que vaut [[10 × 10 × 10]] ?', 'كم يساوي [[10 × 10 × 10]]؟', ['[[30]]', '[[10 000]]', '[[1 000]]'], 2, 'Trois facteurs [[10]] : un [[1]] suivi de trois zéros.', 'ثلاثة أصفار بعد الواحد.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Et si on multipliait toujours par le même nombre ?', 'أنت جاهز. ماذا لو ضربنا دائماً في نفس العدد؟')}`),
    R: fiche('R', {
      cards: [
        ['La puissance', 'القوة', '[[a^n]] est le produit de [[n]] facteurs égaux à [[a]]. Avec une base négative : exposant pair, résultat positif ; exposant impair, résultat négatif.', '[[a^n]] هو جداء [[n]] عوامل تساوي [[a]]. إذا كان الأساس سالباً: أس زوجي يعطي موجباً، وأس فردي يعطي سالباً.', '(−2)^4 = 16 ; (−2)^3 = −8'],
        ['Même base', 'نفس الأساس', 'Produit : on additionne les exposants. Quotient : on les soustrait. Puissance d’une puissance : on les multiplie. Ici [[a ≠ 0]].', 'الجداء: نجمع الأسس. الخارج: نطرحها. قوة القوة: نضربها. هنا [[a ≠ 0]].', 'a^m × a^n = a^{m+n} ; a^m ÷ a^n = a^{m−n} ; (a^m)^n = a^{m×n}'],
        ['Même exposant', 'نفس الأس', 'Produit : on multiplie les bases, l’exposant ne change pas. Fraction : l’exposant va en haut et en bas, avec [[b ≠ 0]].', 'الجداء: نضرب الأساسين والأس لا يتغير. الكسر: الأس يطبق على البسط والمقام، مع [[b ≠ 0]].', 'a^n × b^n = (a × b)^n ; ({a/b})^n = a^n / b^n'],
        ['Zéro et négatif', 'الأس المنعدم والسالب', 'Pour [[a ≠ 0]]. L’exposant négatif donne l’inverse, pas un nombre négatif.', 'مع [[a ≠ 0]]. الأس السالب يعطي المقلوب، لا عدداً سالباً.', 'a^0 = 1 ; a^{−n} = 1 / a^n'],
        ['Écriture scientifique', 'الكتابة العلمية', 'Un nombre entre [[1]] et [[10]] ([[10]] exclu), fois une puissance de [[10]].', 'عدد بين [[1]] و [[10]] ([[10]] غير داخل)، مضروب في قوة للعدد [[10]].', '45 000 = 4,5 × 10^4 ; 0,0032 = 3,2 × 10^{−3}'],
      ],
      example: {
        q: ['Simplifie [[(2^5 × 2^3) ÷ 2^6]].', 'بسّط [[(2^5 × 2^3) ÷ 2^6]].'],
        lines: [
          ['2^5 × 2^3 = 2^8', 'Produit : on additionne les exposants.', 'نجمع الأسس.'],
          ['2^8 ÷ 2^6 = 2^2', 'Quotient : on les soustrait.', 'نطرح الأسس.'],
          ['2^2 = 4', 'On calcule à la fin.', 'نحسب في الأخير.'],
        ],
      },
      close: ['Retour à la carte mémoire : [[2^36 ÷ 2^22 = 2^14 = 16 384]]. Environ [[16 000]] photos.', 'نعود إلى بطاقة الذاكرة: [[2^36 ÷ 2^22 = 2^14 = 16 384]]، أي حوالي [[16 000]] صورة.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On simplifie [[(5^4 × 5^2) ÷ 5^3]], une étape à la fois.', 'نبسّط [[(5^4 × 5^2) ÷ 5^3]] خطوة بخطوة.'], [
      ['Étape 1 : [[5^4 × 5^2]] = ?', 'الخطوة [[1]]', ['[[5^8]]', '[[25^6]]', '[[5^6]]'], 2, 'Même base : [[4 + 2 = 6]].', 'نجمع الأسس.'],
      ['Étape 2 : [[5^6 ÷ 5^3]] = ?', 'الخطوة [[2]]', ['[[5^3]]', '[[5^2]]', '[[1^3]]'], 0, 'Même base : [[6 − 3 = 3]].', 'نطرح الأسس.'],
      ['Étape 3 : [[5^3]] = ?', 'الخطوة [[3]]', ['[[15]]', '[[125]]', '[[53]]'], 1, '[[5 × 5 × 5 = 125]].', 'ثلاثة عوامل.'],
    ], () => bi('Trois gestes : le produit, le quotient, puis le calcul. À toi.', 'ثلاث خطوات: الجداء ثم الخارج ثم الحساب. دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['[[7^3 × 7^2]] = ?', 'اختر الجواب', ['[[7^6]]', '[[7^5]]', '[[49^5]]'], 1, 'Même base : on additionne, [[3 + 2 = 5]].', 'نجمع الأسس.', 'R'],
      ['[[2^{−3}]] = ?', 'اختر الجواب', ['[[−8]]', '[[−6]]', '[[{1/8}]]'], 2, 'L’inverse de [[2^3]] : [[{1/8}]].', 'مقلوب [[2^3]].', 2],
      ['Écriture scientifique de [[0,00045]]', 'الكتابة العلمية للعدد [[0,00045]]', ['[[4,5 × 10^{−4}]]', '[[4,5 × 10^4]]', '[[45 × 10^{−5}]]'], 0, 'Un seul chiffre non nul avant la virgule ; le nombre est petit, l’exposant est négatif.', 'العدد صغير فالأس سالب.', 4],
    ], bilan('pw', () => pw)),
  };
  /* ---- le calcul littéral ---- */
  const box = (x, y, s, c = '') => `<rect class="case" x="${x}" y="${y}" width="64" height="40" rx="8"/><text x="${x + 32}" y="${y + 26}" class="c ${c}">${s}</text>`;
  const tour = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Un nombre secret passe par cinq opérations ; quel sera le résultat ?" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    ${box(14, 24, '?', 'q')}${box(104, 24, '+ 5')}${box(194, 24, '× 2')}${box(284, 24, '− 4')}
    <g class="h1"><path class="case" d="M316 68v40M282 132h-20"/>${box(284, 112, '÷ 2')}${box(194, 112, '− ?', 'q')}</g>
    <path class="case" d="M80 44h20M170 44h20M260 44h20"/>
    <g class="h2"><path class="case" d="M192 132h-22"/>${box(104, 112, '…', 'q')}<text x="46" y="138" class="c">moi, je sais</text></g></svg>`;
  const cl = {
    scene: tour, voix: 'voix/magie.mp3?v=2',
    story: ['Un ami te dit : « Pense à un nombre et ne me le dis pas. Fais mes calculs, et je saurai ton résultat. » Comment peut-il connaître le résultat d’un nombre qu’il ne connaît pas ?',
      'يقول لك صديقك: «فكّر في عدد ولا تقله لي، أنجز حساباتي وسأعرف نتيجتك». كيف يعرف نتيجة عدد لا يعرفه؟'],
    goals: [['développer un produit', 'نشر جداء'], ['réduire une expression', 'اختزال تعبير'], ['factoriser avec un facteur commun', 'التعميل بعامل مشترك']],
    order: ['A', 0, 1, 3, 'R', 'G', 2, 4, 5, 6, 'B'],
    path: { A: 'rappel', 0: 1, 1: 2, 3: 4, R: 'retenir', G: 'ensemble', 2: 3, 4: 5, 5: 6, 6: 7, B: 'bilan' },
    names: { A: rat.names.A, 0: ['Le tour de magie', 'خدعة الأعداد'], 1: ['Les tuiles', 'القطع'], 3: ['J’apprends à la machine', 'أعلّم الآلة'], R: rat.names.R, G: rat.names.G,
      2: ['Je corrige une copie', 'أصحح ورقة'], 4: ['Je m’entraîne', 'أتمرن'], 5: ['J’invente mon tour', 'أصنع خدعتي'], 6: ['Avec des fractions', 'مع الكسور'], B: rat.names.B },
    phases: [['Je découvre', 'أكتشف', ['A', 0, 1, 3]], ['Je retiens', 'أحفظ', ['R', 'G']], ['Je deviens fort', 'أتقوى', [2, 4, 5, 6, 'B']]],
  };
  cl.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Que vaut [[(−3) × 4]] ?', 'كم يساوي [[(−3) × 4]]؟', ['[[1]]', '[[−12]]', '[[12]]'], 1, 'Signes différents : le produit est négatif.', 'إشارتان مختلفتان: الجداء سالب.'],
      ['Que vaut [[2 × (3 + 4)]] ?', 'كم يساوي [[2 × (3 + 4)]]؟', ['[[14]]', '[[10]]', '[[24]]'], 0, 'La parenthèse d’abord : [[3 + 4 = 7]], puis [[2 × 7 = 14]].', 'القوس أولاً.'],
      ['L’aire d’un rectangle de côtés [[5]] cm et [[3]] cm ?', 'مساحة مستطيل بعداه [[5]] و [[3]] سنتيمترات؟', ['[[8]] cm²', '[[16]] cm²', '[[15]] cm²'], 2, 'Aire = longueur × largeur.', 'المساحة = الطول في العرض.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Et maintenant, un nombre que personne ne connaît.', 'أنت جاهز. والآن عدد لا يعرفه أحد.')}`),
    R: fiche('R', {
      cards: [
        ['La lettre', 'الحرف', '[[x]] remplace un nombre qu’on ne connaît pas encore. [[3x]] veut dire [[3 × x]].', '[[x]] يعوض عدداً لا نعرفه بعد. و [[3x]] تعني [[3 × x]].', '3x = x + x + x'],
        ['Développer', 'النشر', 'Le nombre devant la parenthèse multiplie chacun des deux termes.', 'العدد الذي أمام القوس يُضرب في الحدين معاً.', 'k(a + b) = ka + kb ; k(a − b) = ka − kb'],
        ['Deux parenthèses', 'جداء قوسين', 'Chaque terme de la première multiplie chaque terme de la seconde : quatre produits.', 'كل حد من القوس الأول يُضرب في كل حد من الثاني: أربعة جداءات.', '(a + b)(c + d) ; = ac + ad + bc + bd'],
        ['Réduire', 'الاختزال', 'On ne regroupe que les termes semblables : les [[x]] avec les [[x]], les nombres avec les nombres.', 'نجمع الحدود المتشابهة فقط.', '4x + 3 + 2x = 6x + 3'],
        ['Factoriser', 'التعميل', 'Le chemin inverse : on met le facteur commun devant une parenthèse.', 'الطريق المعاكس: نخرج العامل المشترك أمام قوس.', 'ka + kb = k(a + b) ; 6x + 9 = 3(2x + 3)'],
      ],
      example: {
        q: ['Développe et réduis [[2(x + 3) + 4x]].', 'انشر واختزل [[2(x + 3) + 4x]].'],
        lines: [
          ['2(x + 3) + 4x = 2x + 6 + 4x', 'On développe : [[2]] multiplie [[x]] et [[3]].', 'ننشر.'],
          ['2x + 6 + 4x = 6x + 6', 'On réduit : [[2x + 4x = 6x]].', 'نختزل.'],
          ['6x + 6 = 6(x + 1)', 'On peut factoriser : [[6]] est commun.', 'ويمكن أن نعمّل.'],
        ],
      },
      close: ['Vérifie avec [[x = 2]] : au début [[2 × 5 + 8 = 18]], à la fin [[6 × 3 = 18]].', 'للتحقق نعوض [[x]] بالعدد [[2]] فنجد [[18]] في البداية وفي النهاية.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On développe, on réduit, puis on factorise [[2(x + 4) + 4x]], une étape à la fois.', 'ننشر ثم نختزل ثم نعمّل [[2(x + 4) + 4x]] خطوة بخطوة.'], [
      ['Étape 1 : [[2(x + 4)]] = ?', 'الخطوة [[1]]: انشر', ['[[2x + 4]]', '[[x + 8]]', '[[2x + 8]]'], 2, '[[2]] multiplie les deux termes.', '[[2]] تضرب في الحدين.'],
      ['Étape 2 : dans [[2x + 8 + 4x]], quels termes se regroupent ?', 'الخطوة [[2]]: ما الحدود المتشابهة؟', ['[[2x]] et [[4x]]', '[[8]] et [[4x]]', '[[2x]] et [[8]]'], 0, 'Les deux termes en [[x]].', 'الحدان اللذان فيهما [[x]].'],
      ['Étape 3 : on réduit, on obtient ?', 'الخطوة [[3]]: اختزل', ['[[14x]]', '[[6x + 8]]', '[[12x + 8]]'], 1, '[[2x + 4x = 6x]], et le [[8]] reste seul.', 'العدد [[8]] يبقى وحده.'],
      ['Étape 4 : factorise [[6x + 8]]', 'الخطوة [[4]]: عمّل', ['[[6(x + 8)]]', '[[2(3x + 4)]]', '[[2(6x + 8)]]'], 1, '[[6x = 2 × 3x]] et [[8 = 2 × 4]] : le facteur commun est [[2]].', 'العامل المشترك هو [[2]].'],
    ], () => bi('Quatre gestes : développer, repérer les semblables, réduire, factoriser. À toi.', 'أربع خطوات: ننشر، ونحدد المتشابهة، ونختزل، ثم نعمّل. دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Développe [[5(x − 3)]]', 'انشر', ['[[5x − 3]]', '[[2x]]', '[[5x − 15]]'], 2, '[[5]] multiplie aussi [[3]].', '[[5]] تضرب في [[3]] أيضاً.', 'R'],
      ['Réduis [[7x − 2 + x]]', 'اختزل', ['[[8x − 2]]', '[[6x]]', '[[7x − 1]]'], 0, '[[7x + x = 8x]], et [[−2]] reste seul.', 'العدد [[−2]] يبقى وحده.', 'G'],
      ['Factorise [[4x + 12]]', 'عمّل', ['[[4(x + 12)]]', '[[4(x + 3)]]', '[[x(4 + 12)]]'], 1, '[[12 = 4 × 3]], le facteur commun est [[4]].', 'العامل المشترك هو [[4]].', 'R'],
    ], bilan('cl', () => cl)),
  };
  /* ---- triangle rectangle et cercle ---- */
  const eq2 = (mx, my, o = 1) => {
    const u = [90, 270].map(x => { const d = Math.hypot(x - mx, 132 - my); return [(x - mx) / d, (132 - my) / d]; });
    const p = (i, j) => `${(mx + i * u[0][0] + j * u[1][0]).toFixed(1)} ${(my + i * u[0][1] + j * u[1][1]).toFixed(1)}`;
    const e = x => `${(mx + 1.25 * (x - mx)).toFixed(1)} ${(my + 1.25 * (132 - my)).toFixed(1)}`;
    return `<g opacity="${o}"><path class="case" d="M${e(90)}L${mx} ${my}L${e(270)}"/><path class="case" d="M${p(13, 0)}L${p(13, 13)}L${p(0, 13)}"/><circle class="used" cx="${mx}" cy="${my}" r="6"/></g>`;
  };
  const clous = `<svg class="anim run" viewBox="0 0 360 176" role="img" aria-label="Une équerre posée contre deux clous A et B ; on la fait glisser : quelle courbe trace son coin ?" direction="ltr">
    <rect class="sky" width="360" height="176" rx="10"/>
    ${eq2(135, 54)}<g class="h1">${eq2(231.6, 58.3, .6)}</g>
    <circle class="left" cx="90" cy="132" r="7"/><circle class="left" cx="270" cy="132" r="7"/>
    <text x="90" y="156" class="c">A</text><text x="270" y="156" class="c">B</text><text x="180" y="156" class="c">10 cm</text>
    <text x="182" y="40" class="q c h2">?</text></svg>`;
  /* A sur le demi-cercle, [BC] = diamètre */
  const demi = (b, c, a, med) => `<svg class="anim" viewBox="0 0 360 150" role="img" aria-label="Triangle ${a}${b}${c} rectangle en ${a}, de sommets sur le cercle de centre O, milieu de [${b}${c}]" direction="ltr">
    <path class="empty" d="M80 122A100 100 0 0 1 280 122"/><path class="case" d="M80 122H280L130 35.4Z"/>${med ? '<path class="case" d="M180 122L130 35.4"/>' : ''}
    <path class="case" d="M125 44.1L133.7 49.1L138.7 40.4"/><circle class="used" cx="180" cy="122" r="5"/>
    <text x="68" y="140" class="c">${b}</text><text x="292" y="140" class="c">${c}</text><text x="122" y="28" class="c">${a}</text><text x="180" y="142" class="c">O</text></svg>`;
  const cer = {
    scene: clous, voix: 'voix/kous.mp3?v=1',
    story: ['Deux clous [[A]] et [[B]] sont plantés à [[10]] cm l’un de l’autre. On fait glisser une équerre en gardant ses deux bords contre les clous, un crayon dans son coin. Quelle courbe le crayon va-t-il tracer ?',
      'مسماران [[A]] و [[B]] بينهما [[10]] سنتيمترات. نزلق كوساً بحيث تبقى حافتاه ملتصقتين بالمسمارين، وفي رأسه قلم. أي منحنى سيرسمه القلم؟'],
    goals: [['placer le centre du cercle circonscrit et calculer la médiane issue de l’angle droit', 'تحديد مركز الدائرة المحيطة وحساب المتوسط المنطلق من الزاوية القائمة'], ['trouver l’angle droit quand un point est sur un cercle de diamètre [AB]', 'إيجاد الزاوية القائمة عندما تكون نقطة على دائرة قطرها [AB]'], ['prouver qu’un triangle est rectangle', 'إثبات أن مثلثاً قائم الزاوية']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['L’énigme de l’équerre', 'لغز الكوس'], 1: ['L’équerre glissante', 'الكوس المنزلق'] },
    phases: rat.phases,
  };
  cer.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Dans un triangle rectangle, le côté en face de l’angle droit s’appelle :', 'في المثلث القائم الزاوية، الضلع المقابل للزاوية القائمة يسمى:', [['la hauteur', 'الارتفاع'], ['l’hypoténuse', 'الوتر'], ['la base', 'القاعدة']], 1, 'C’est l’hypoténuse, le plus long côté.', 'إنه الوتر، وهو أطول ضلع.'],
      ['Un cercle a pour diamètre [[10]] cm. Son rayon mesure :', 'دائرة قطرها [[10]] سنتيمترات. شعاعها:', ['[[5]] cm', '[[20]] cm', '[[10]] cm'], 0, 'Le rayon est la moitié du diamètre.', 'الشعاع نصف القطر.'],
      ['Dans le triangle ABC, la médiane issue de [[A]] passe par :', 'في المثلث ABC، المتوسط المنطلق من [[A]] يمر من:', [['le milieu de [AB]', 'منتصف [AB]'], ['le milieu de [AC]', 'منتصف [AC]'], ['le milieu de [BC]', 'منتصف [BC]']], 2, 'Elle rejoint le milieu du côté opposé.', 'يصل الرأس بمنتصف الضلع المقابل.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Maintenant, une équerre et deux clous.', 'أنت جاهز. والآن كوس ومسماران.')}`),
    R: fiche('R', {
      cards: [
        ['Le centre', 'المركز', 'Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l’hypoténuse.', 'في مثلث قائم الزاوية، مركز الدائرة المحيطة هو منتصف الوتر.', 'OA = OB = OC', demi('B', 'C', 'A', true)],
        ['La médiane', 'المتوسط', 'La médiane issue de l’angle droit mesure la moitié de l’hypoténuse.', 'المتوسط المنطلق من الزاوية القائمة يساوي نصف الوتر.', 'OA = BC ÷ 2'],
        ['Sur le cercle', 'على الدائرة', 'Si [[M]] est sur le cercle de diamètre [AB], différent de [[A]] et [[B]], alors le triangle AMB est rectangle en [[M]].', 'إذا كانت [[M]] على الدائرة التي قطرها [AB] وتخالف [[A]] و [[B]]، فإن المثلث AMB قائم الزاوية في [[M]].', ''],
        ['Pour prouver', 'للبرهان', 'Si [[O]] est le milieu de [BC] et si OA = BC ÷ 2, alors le triangle ABC est rectangle en [[A]].', 'إذا كانت [[O]] منتصف [BC] وكان OA = BC ÷ 2، فإن المثلث ABC قائم الزاوية في [[A]].', ''],
      ],
      example: {
        q: ['[[O]] est le milieu de [BC], BC = [[12]] cm et OA = [[6]] cm. Que dire du triangle ABC ?', '[[O]] منتصف [BC] و BC = [[12]] سنتيمتراً و OA = [[6]] سنتيمترات. ماذا نقول عن المثلث ABC؟'],
        lines: [
          ['BC ÷ 2 = 6', 'On calcule la moitié du côté [BC].', 'نحسب نصف الضلع [BC].'],
          ['OA = BC ÷ 2', 'La médiane issue de [[A]] mesure la moitié de [BC].', 'المتوسط المنطلق من [[A]] يساوي نصف [BC].'],
          ['angle BAC = 90°', 'Donc ABC est rectangle en [[A]].', 'إذن المثلث ABC قائم الزاوية في [[A]].'],
        ],
      },
      close: ['Retour aux clous : le coin de l’équerre reste toujours à [[5]] cm du milieu de [AB]. Il trace un demi-cercle de diamètre [AB].', 'نعود إلى المسمارين: رأس الكوس يبقى دائماً على بعد [[5]] سنتيمترات من منتصف [AB]، فيرسم نصف دائرة قطرها [AB].'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['ABC est rectangle en [[A]], BC = [[10]] cm et [[O]] est le milieu de [BC]. On cherche OA.', 'ABC قائم الزاوية في [[A]] و BC = [[10]] سنتيمترات و [[O]] منتصف [BC]. نبحث عن OA.'], [
      ['Étape 1 : le centre du cercle circonscrit est le milieu de :', 'الخطوة [[1]]: مركز الدائرة المحيطة هو منتصف:', ['[AB]', '[AC]', '[BC]'], 2, '[BC] est en face de l’angle droit : c’est l’hypoténuse.', '[BC] يقابل الزاوية القائمة: هو الوتر.'],
      ['Étape 2 : OB = ?', 'الخطوة [[2]]', ['[[5]] cm', '[[10]] cm', '[[20]] cm'], 0, '[[O]] est le milieu de [BC] : [[10 ÷ 2 = 5]].', 'المنتصف يقسم [BC] إلى نصفين.'],
      ['Étape 3 : OA = ?', 'الخطوة [[3]]', ['[[10]] cm', '[[5]] cm', '[[2,5]] cm'], 1, '[[A]] et [[B]] sont sur le même cercle de centre [[O]] : OA = OB.', 'النقطتان [[A]] و [[B]] على نفس الدائرة التي مركزها [[O]].'],
    ], () => bi('Trois gestes : repérer l’hypoténuse, placer son milieu, prendre la moitié. À toi.', 'ثلاث خطوات: نحدد الوتر، ثم منتصفه، ثم نأخذ النصف. دورك.'), demi('B', 'C', 'A', true)),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['EFG est rectangle en [[E]] et FG = [[16]] cm. La médiane issue de [[E]] mesure :', 'EFG قائم الزاوية في [[E]] و FG = [[16]] سنتيمتراً. طول المتوسط المنطلق من [[E]]:', ['[[16]] cm', '[[8]] cm', '[[32]] cm'], 1, 'La moitié de l’hypoténuse [FG].', 'نصف الوتر [FG].', 'R'],
      ['[[M]] est sur le cercle de diamètre [AB] et l’angle MAB vaut [[35°]]. L’angle MBA vaut :', '[[M]] على الدائرة التي قطرها [AB] وقياس الزاوية MAB هو [[35°]]. قياس الزاوية MBA:', ['[[55°]]', '[[145°]]', '[[35°]]'], 0, 'L’angle en [[M]] est droit : [[90 − 35 = 55]].', 'الزاوية عند [[M]] قائمة.', 1],
      ['[[O]] est le milieu de [RS], OT = [[4]] cm et RS = [[8]] cm. Le triangle RST est :', '[[O]] منتصف [RS] و OT = [[4]] سنتيمترات و RS = [[8]] سنتيمترات. المثلث RST:', [['rectangle en R', 'قائم في R'], ['rectangle en S', 'قائم في S'], ['rectangle en T', 'قائم في T']], 2, 'OT = RS ÷ 2 : l’angle droit est en [[T]].', 'المتوسط المنطلق من [[T]] يساوي نصف [RS].', 'R'],
    ], bilan('cer', () => cer)),
  };
  /* ---- théorème de Pythagore ---- */
  const echelle = `<svg class="anim run" viewBox="0 0 360 190" role="img" aria-label="Une échelle contre un mur : la fenêtre est à 4 m du sol, le pied de l’échelle à 3 m du mur. Quelle longueur d’échelle ?" direction="ltr">
    <rect class="sky" width="360" height="190" rx="10"/>
    <path class="case" d="M40 160H320M140 160V14"/><rect class="empty" x="118" y="26" width="22" height="30"/>
    <path class="case" d="M140 148h12v12"/><path class="case" d="M140 40L230 160"/>
    <circle class="used" cx="140" cy="40" r="6"/><circle class="left" cx="230" cy="160" r="6"/>
    <g class="h1"><path class="empty" d="M96 160V40M90 160h12M90 40h12"/><text x="66" y="105" class="c">4 m</text></g>
    <g class="h1"><text x="185" y="182" class="c">3 m</text></g>
    <text x="216" y="92" class="q c h2">? m</text></svg>`;
  /* triangle rectangle en a : [a b] vertical, [a c] horizontal */
  const rect = (a, b, c, lab = {}) => `<svg class="anim" viewBox="0 0 360 160" role="img" aria-label="Triangle ${a}${b}${c} rectangle en ${a}" direction="ltr">
    <path class="case" d="M120 128V32L248 128Z"/>${lab.arc ? '<path class="case" d="M222 128A26 26 0 0 1 227.2 112.4"/>' : ''}<path class="case" d="M120 116h12v12"/>
    <text x="108" y="28" class="c">${b}</text><text x="108" y="148" class="c">${a}</text><text x="262" y="148" class="c">${c}</text>
    ${lab.v ? `<text x="100" y="86" class="c">${lab.v}</text>` : ''}${lab.h ? `<text x="184" y="148" class="c">${lab.h}</text>` : ''}${lab.d ? `<text x="${lab.d.length > 3 ? 236 : 200}" y="${lab.d.length > 3 ? 66 : 70}" class="c">${lab.d}</text>` : ''}</svg>`;
  const py = {
    scene: echelle, voix: 'voix/sellom.mp3?v=1',
    story: ['Une fenêtre est à [[4]] m du sol. Le pied de l’échelle doit rester à [[3]] m du mur. Quelle longueur d’échelle faut-il pour arriver juste à la fenêtre ?',
      'نافذة على علو [[4]] أمتار من الأرض، ورجل السلم يجب أن تبقى على بعد [[3]] أمتار من الحائط. كم يجب أن يكون طول السلم ليصل بالضبط إلى النافذة؟'],
    goals: [['reconnaître l’hypoténuse et écrire l’égalité de Pythagore', 'التعرف على الوتر وكتابة متساوية فيتاغورس'], ['calculer l’hypoténuse', 'حساب طول الوتر'], ['calculer un côté de l’angle droit', 'حساب طول أحد ضلعي الزاوية القائمة']],
    order: ['A', 0, 1, 2, 'R', 'G', 3, 4, 5, 'B'],
    path: { A: 'rappel', 0: 1, 1: 2, 2: 3, R: 'retenir', G: 'ensemble', 3: 4, 4: 5, 5: 6, B: 'bilan' },
    names: { A: rat.names.A, 0: ['L’échelle et la fenêtre', 'السلم والنافذة'], 1: ['Les carrés sur les côtés', 'المربعات على الأضلاع'], 2: ['La preuve qui glisse', 'البرهان بالانزلاق'], R: rat.names.R, G: rat.names.G,
      3: ['Je cherche l’erreur', 'أبحث عن الخطأ'], 4: ['Le coin du maçon (approfondissement)', 'زاوية البنّاء (تعمّق)'], 5: ['Je m’entraîne', 'أتمرن'], B: rat.names.B },
    phases: [['Je découvre', 'أكتشف', ['A', 0, 1, 2]], ['Je retiens', 'أحفظ', ['R', 'G']], ['Je deviens fort', 'أتقوى', [3, 4, 5, 'B']]],
  };
  py.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Un carré a pour côté [[3]] cm. Son aire est :', 'مربع طول ضلعه [[3]] سنتيمترات. مساحته:', ['[[12]] cm²', '[[9]] cm²', '[[6]] cm²'], 1, 'L’aire d’un carré est côté × côté : [[3 × 3 = 9]].', 'مساحة المربع هي الضلع في نفسه.'],
      ['Que vaut [[5²]] ?', 'كم يساوي [[5²]]؟', ['[[25]]', '[[10]]', '[[7]]'], 0, '[[5² = 5 × 5 = 25]].', 'المربع هو ضرب العدد في نفسه، لا في [[2]].'],
      ['Quel nombre positif a pour carré [[49]] ?', 'ما هو العدد الموجب الذي مربعه [[49]]؟', ['[[24,5]]', '[[14]]', '[[7]]'], 2, '[[7 × 7 = 49]].', 'لا نقسم على [[2]] : نبحث عن العدد الذي إذا ضرب في نفسه أعطى [[49]].'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Maintenant, une échelle et une fenêtre.', 'أنت جاهز. والآن سلم ونافذة.')}`),
    R: fiche('R', {
      cards: [
        ['L’hypoténuse', 'الوتر', 'C’est le côté en face de l’angle droit, le plus long du triangle.', 'هو الضلع المقابل للزاوية القائمة، وهو أطول أضلاع المثلث.', '', rect('A', 'B', 'C', { d: 'hypoténuse' })],
        ['Le théorème', 'المبرهنة', 'Si le triangle ABC est rectangle en [[A]], alors le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.', 'إذا كان المثلث ABC قائم الزاوية في [[A]]، فإن مربع الوتر يساوي مجموع مربعي الضلعين الآخرين.', 'BC² = AB² + AC²'],
        ['Chercher l’hypoténuse', 'حساب الوتر', 'On additionne les deux carrés. Exemple : AB = [[15]] et AC = [[20]].', 'نجمع المربعين. مثال: AB = [[15]] و AC = [[20]].', 'BC² = 225 + 400 = 625 ; BC = 25'],
        ['Chercher un autre côté', 'حساب ضلع آخر', 'Du carré de l’hypoténuse, on retranche le carré du côté connu. Exemple : BC = [[30]] et AC = [[24]].', 'نطرح مربع الضلع المعروف من مربع الوتر. مثال: BC = [[30]] و AC = [[24]].', 'AB² = 900 − 576 = 324 ; AB = 18'],
      ],
      example: {
        q: ['XYZ est rectangle en [[Y]], XY = [[5]] cm et YZ = [[12]] cm. Calculer XZ.', 'XYZ قائم الزاوية في [[Y]] و XY = [[5]] سنتيمترات و YZ = [[12]] سنتيمتراً. احسب XZ.'],
        lines: [
          ['XZ² = XY² + YZ²', 'L’hypoténuse est [XZ], en face de [[Y]].', 'الوتر هو [XZ] المقابل لـ [[Y]].'],
          ['XZ² = 25 + 144 = 169', 'On calcule les carrés, puis leur somme.', 'نحسب المربعين ثم نجمعهما.'],
          ['XZ = 13 cm', 'Car [[13 × 13 = 169]].', 'لأن [[13 × 13 = 169]].'],
        ],
      },
      close: ['Retour à l’échelle : [[3² + 4² = 9 + 16 = 25 = 5²]]. Il faut une échelle de [[5]] m.', 'نعود إلى السلم: [[3² + 4² = 5²]]. نحتاج سلماً طوله [[5]] أمتار.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['ABC est rectangle en [[A]], AB = [[8]] cm et BC = [[17]] cm. On cherche AC.', 'ABC قائم الزاوية في [[A]] و AB = [[8]] سنتيمترات و BC = [[17]] سنتيمتراً. نبحث عن AC.'], [
      ['Étape 1 : l’hypoténuse est :', 'الخطوة [[1]]: الوتر هو:', ['[AB]', '[AC]', '[BC]'], 2, '[BC] est en face de l’angle droit [[A]].', '[BC] يقابل الزاوية القائمة.'],
      ['Étape 2 : l’égalité de Pythagore est :', 'الخطوة [[2]]: متساوية فيتاغورس هي:', ['BC² = AB² + AC²', 'AB² = BC² + AC²', 'AC² = AB² + BC²'], 0, 'Le carré de l’hypoténuse est seul d’un côté.', 'مربع الوتر وحده في طرف.'],
      ['Étape 3 : AC² = ?', 'الخطوة [[3]]', ['[[289 + 64 = 353]]', '[[289 − 64 = 225]]', '[[17 − 8 = 9]]'], 1, 'De [[289 = 64 + AC²]] on tire [[AC² = 289 − 64]].', 'من [[289 = 64 + AC²]] نستنتج [[AC² = 289 − 64]].'],
      ['Étape 4 : AC = ?', 'الخطوة [[4]]', ['[[112,5]] cm', '[[15]] cm', '[[225]] cm'], 1, '[[15 × 15 = 225]].', 'العدد الذي مربعه [[225]] هو [[15]].'],
    ], () => bi('Quatre gestes : hypoténuse, égalité, calcul du carré, puis le nombre. À toi.', 'أربع خطوات: الوتر، ثم المتساوية، ثم المربع، ثم العدد. دورك.'), rect('A', 'B', 'C', { v: '8', d: '17', h: '?' })),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['EFG est rectangle en [[F]]. L’égalité vraie est :', 'EFG قائم الزاوية في [[F]]. المتساوية الصحيحة:', ['EF² = EG² + FG²', 'EG² = EF² + FG²', 'FG² = EF² + EG²'], 1, 'L’hypoténuse est [EG], en face de [[F]].', 'الوتر هو [EG] المقابل لـ [[F]].', 'R'],
      ['Les côtés de l’angle droit mesurent [[12]] cm et [[16]] cm. L’hypoténuse mesure :', 'ضلعا الزاوية القائمة [[12]] و [[16]] سنتيمتراً. طول الوتر:', ['[[20]] cm', '[[28]] cm', '[[400]] cm'], 0, '[[144 + 256 = 400]] et [[20 × 20 = 400]].', 'نجمع المربعين ثم نبحث عن العدد الذي مربعه [[400]].', 'R'],
      ['L’hypoténuse mesure [[25]] cm et un côté de l’angle droit [[7]] cm. L’autre côté mesure :', 'طول الوتر [[25]] سنتيمتراً وأحد ضلعي الزاوية القائمة [[7]] سنتيمترات. طول الضلع الآخر:', ['[[18]] cm', '[[32]] cm', '[[24]] cm'], 2, '[[625 − 49 = 576]] et [[24 × 24 = 576]].', 'نطرح المربعين: [[625 − 49 = 576]].', 'G'],
    ], bilan('py', () => py)),
  };
  /* ---- cosinus d’un angle aigu ---- */
  const calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const feu = `<svg class="anim run" viewBox="0 0 360 200" role="img" aria-label="Une échelle de 10 m contre un immeuble, à 60° avec le sol : à quelle distance du mur est son pied ?" direction="ltr">
    <rect class="sky" width="360" height="200" rx="10"/>
    <path class="case" d="M30 172H320M240 172V14"/><rect class="empty" x="240" y="22" width="34" height="30"/>
    <path class="case" d="M175 172L240 59.4"/><path class="case" d="M240 160h-12v12"/><path class="case" d="M199 172A24 24 0 0 0 187 151.2"/>
    <path d="M248 50q-7 -11 0 -24q3.5 8 7 4q7 13 -3 20z" fill="var(--bad)">${calme ? '' : `<animate attributeName="opacity" dur="0.5s" repeatCount="indefinite" values="1;.5;1"/>`}</path><path d="M261 50q-8 -11 0 -24q4 8 8 4q8 13 -3 20z" fill="var(--bad)">${calme ? '' : `<animate attributeName="opacity" dur="0.7s" repeatCount="indefinite" values="1;.5;1"/>`}</path><circle class="left" cx="175" cy="172" r="6"/>
    <text x="180" y="100" class="c">10 m</text><text x="212" y="160" class="c">60°</text>
    <text x="208" y="192" class="q c">? m</text></svg>`;
  const cos = {
    scene: feu, voix: 'voix/matafi.mp3?v=1',
    story: ['Le feu est à l’étage. L’échelle des pompiers mesure [[10]] m et doit faire un angle de [[60°]] avec le sol. À quelle distance du mur faut-il poser son pied ?',
      'الحريق في الطابق. طول سلم رجال المطافئ [[10]] أمتار، ويجب أن يصنع مع الأرض زاوية قياسها [[60°]]. على أي بعد من الحائط نضع رجله؟'],
    goals: [['écrire le cosinus d’un angle aigu dans un triangle rectangle', 'كتابة جيب تمام زاوية حادة في مثلث قائم الزاوية'], ['calculer le côté adjacent', 'حساب طول الضلع المحادي'], ['calculer l’hypoténuse', 'حساب طول الوتر']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { ...rat.names, 0: ['L’intervention des pompiers', 'تدخل رجال المطافئ'], 1: ['L’échelle des pompiers', 'سلم رجال المطافئ'] },
    phases: rat.phases,
  };
  cos.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['EFG est rectangle en [[E]]. Son hypoténuse est :', 'EFG قائم الزاوية في [[E]]. وتره هو:', ['[EF]', '[FG]', '[EG]'], 1, 'C’est le côté en face de l’angle droit.', 'هو الضلع المقابل للزاوية القائمة.'],
      ['Que vaut [[12 ÷ 20]] ?', 'كم يساوي [[12 ÷ 20]]؟', ['[[0,6]]', '[[1,6]]', '[[8]]'], 0, '[[12 ÷ 20 = 0,6]].', 'نقسم [[12]] على [[20]].'],
      ['Que vaut [[14 × 0,5]] ?', 'كم يساوي [[14 × 0,5]]؟', ['[[28]]', '[[14,5]]', '[[7]]'], 2, 'Multiplier par [[0,5]], c’est prendre la moitié.', 'الضرب في [[0,5]] هو أخذ النصف.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Maintenant, un immeuble en feu.', 'أنت جاهز. والآن عمارة تحترق.')}`),
    R: fiche('R', {
      cards: [
        ['Le côté adjacent', 'الضلع المحادي', 'Dans ABC rectangle en [[A]], le côté adjacent à l’angle [[B]] est [AB] : il touche [[B]] et ce n’est pas l’hypoténuse.', 'في المثلث ABC القائم الزاوية في [[A]]، الضلع المحادي للزاوية [[B]] هو [AB]: يمر من [[B]] وليس هو الوتر.', '', rect('A', 'C', 'B', { h: 'adjacent', d: 'hypoténuse', arc: true })],
        ['Le cosinus', 'جيب التمام', 'C’est le côté adjacent divisé par l’hypoténuse. Il dépend seulement de l’angle, pas de la taille du triangle. Il est compris entre [[0]] et [[1]].', 'هو خارج الضلع المحادي على الوتر. يتعلق بقياس الزاوية فقط، لا بكبر المثلث، وهو محصور بين [[0]] و [[1]].', 'cos B = AB ÷ BC'],
        ['Chercher le côté adjacent', 'حساب الضلع المحادي', 'On multiplie l’hypoténuse par le cosinus. Exemple : BC = [[50]] et cos B = [[0,8]].', 'نضرب الوتر في جيب التمام. مثال: BC = [[50]] و cos B = [[0,8]].', 'AB = BC × cos B ; AB = 50 × 0,8 = 40'],
        ['Chercher l’hypoténuse', 'حساب الوتر', 'On divise le côté adjacent par le cosinus. Exemple : AB = [[9]] et cos B = [[0,6]].', 'نقسم الضلع المحادي على جيب التمام. مثال: AB = [[9]] و cos B = [[0,6]].', 'BC = AB ÷ cos B ; BC = 9 ÷ 0,6 = 15'],
      ],
      example: {
        q: ['EFG est rectangle en [[E]], FG = [[30]] cm et cos F = [[0,7]]. Calculer EF.', 'EFG قائم الزاوية في [[E]] و FG = [[30]] سنتيمتراً و cos F = [[0,7]]. احسب EF.'],
        lines: [
          ['cos F = EF ÷ FG', '[EF] est adjacent à l’angle [[F]], [FG] est l’hypoténuse.', 'الضلع [EF] محادٍ للزاوية [[F]] و [FG] هو الوتر.'],
          ['EF = FG × cos F', 'On cherche le côté adjacent : on multiplie.', 'نبحث عن المحادي فنضرب.'],
          ['EF = 30 × 0,7 = 21 cm', '[[21]] cm, plus court que l’hypoténuse.', '[[21]] سنتيمتراً، وهو أقصر من الوتر.'],
        ],
      },
      close: ['Retour à l’incendie : [[cos 60° = 0,5]], donc le pied est à [[10 × 0,5 = 5]] m du mur.', 'نعود إلى الحريق: [[cos 60° = 0,5]]، إذن رجل السلم على بعد [[5]] أمتار من الحائط.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['MNP est rectangle en [[M]], NP = [[40]] cm et cos N = [[0,9]]. On cherche MN.', 'MNP قائم الزاوية في [[M]] و NP = [[40]] سنتيمتراً و cos N = [[0,9]]. نبحث عن MN.'], [
      ['Étape 1 : le côté adjacent à l’angle [[N]] est :', 'الخطوة [[1]]: الضلع المحادي للزاوية [[N]] هو:', ['[NP]', '[MP]', '[MN]'], 2, '[MN] touche [[N]] et n’est pas l’hypoténuse.', '[MN] يمر من [[N]] وليس هو الوتر.'],
      ['Étape 2 : cos N = ?', 'الخطوة [[2]]: cos N = ؟', ['MN ÷ NP', 'MP ÷ NP', 'NP ÷ MN'], 0, 'Adjacent divisé par hypoténuse.', 'المحادي على الوتر.'],
      ['Étape 3 : MN = ?', 'الخطوة [[3]]: MN = ؟', ['[[40 ÷ 0,9]]', '[[40 × 0,9]]', '[[40 − 0,9]]'], 1, 'On cherche le côté adjacent : on multiplie.', 'نبحث عن المحادي فنضرب.'],
      ['Étape 4 : MN = ?', 'الخطوة [[4]]: احسب MN', ['[[39,1]] cm', '[[36]] cm', '[[360]] cm'], 1, '[[40 × 0,9 = 36]].', 'و [[36]] أصغر من [[40]]، وهذا منطقي.'],
    ], () => bi('Quatre gestes : adjacent, formule, opération, résultat plus petit que l’hypoténuse. À toi.', 'أربع خطوات: المحادي، ثم القانون، ثم العملية، ثم نتيجة أصغر من الوتر. دورك.'), rect('M', 'P', 'N', { h: '?', d: '40', arc: true })),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['RST est rectangle en [[S]]. cos R = ?', 'RST قائم الزاوية في [[S]]. cos R = ؟', ['ST ÷ RT', 'RS ÷ RT', 'RT ÷ RS'], 1, 'Adjacent à [[R]] : [RS]. Hypoténuse : [RT].', 'المحادي لـ [[R]] هو [RS] والوتر [RT].', 'R'],
      ['ABC est rectangle en [[A]], BC = [[30]] cm et cos B = [[0,3]]. AB mesure :', 'ABC قائم الزاوية في [[A]] و BC = [[30]] سنتيمتراً و cos B = [[0,3]]. طول AB:', ['[[9]] cm', '[[100]] cm', '[[29,7]] cm'], 0, '[[30 × 0,3 = 9]].', 'نضرب الوتر في جيب التمام.', 'G'],
      ['ABC est rectangle en [[A]], AB = [[12]] cm et cos B = [[0,4]]. BC mesure :', 'ABC قائم الزاوية في [[A]] و AB = [[12]] سنتيمتراً و cos B = [[0,4]]. طول BC:', ['[[4,8]] cm', '[[12,4]] cm', '[[30]] cm'], 2, '[[12 ÷ 0,4 = 30]] : l’hypoténuse est plus longue que [AB].', 'نقسم المحادي على جيب التمام.', 'R'],
    ], bilan('cos', () => cos)),
  };
  /* ---- équations du premier degré ---- */
  const coffres = `<svg class="anim run" viewBox="0 0 360 184" role="img" aria-label="Une balance en équilibre : trois boîtes identiques et deux poids de 1 kg à gauche, un poids de 11 kg à droite" direction="ltr"><rect class="sky" width="360" height="184" rx="10"/><path class="case" d="M180 118L162 170h36Z"/><path class="case" d="M70 118H290"/><path class="case" d="M24 114h120M222 114h114"/><rect class="case" x="30" y="86" width="28" height="26" rx="3"/><text x="44" y="105" class="q c">?</text><rect class="case" x="62" y="86" width="28" height="26" rx="3"/><text x="76" y="105" class="q c">?</text><rect class="case" x="94" y="86" width="28" height="26" rx="3"/><text x="108" y="105" class="q c">?</text><circle class="left" cx="128" cy="103" r="8"/><circle class="left" cx="146" cy="103" r="8"/><circle class="used" cx="280" cy="94" r="19"/><text x="280" y="66" class="c">11 kg</text><text x="140" y="80" class="c">2 × 1 kg</text><text x="76" y="56" class="q c">? kg</text></svg>`;
  const eq = {
    scene: coffres, voix: 'voix/boites.mp3?v=1',
    story: ['Trois boîtes identiques et deux poids de [[1]] kg font équilibre avec [[11]] kg. Combien pèse une boîte, sans l’ouvrir ?',
      'ثلاثة صناديق متماثلة ووزنان من [[1]] كيلوغرام تتوازن مع [[11]] كيلوغراماً. كم يزن الصندوق الواحد دون أن نفتحه؟'],
    goals: [['résoudre une équation comme ax + b = c', 'حل معادلة من الشكل [[ax + b = c]]'], ['résoudre quand x est dans les deux membres', 'حل معادلة المجهول فيها في الطرفين'], ['traduire une situation par une équation', 'ترجمة وضعية إلى معادلة']],
    order: ['A', 0, 1, 2, 'R', 'G', 3, 4, 5, 6, 'B'],
    path: { A: 'rappel', 0: 1, 1: 2, 2: 3, R: 'retenir', G: 'ensemble', 3: 4, 4: 5, 5: 6, 6: 7, B: 'bilan' },
    names: { A: rat.names.A, 0: ['Les boîtes mystère', 'الصناديق الغامضة'], 1: ['Isoler la boîte', 'أعزل الصندوق'], 2: ['Sans la balance', 'بدون ميزان'], R: rat.names.R, G: rat.names.G,
      3: rat.names[2], 4: ['De l’histoire à l’équation', 'من الوضعية إلى المعادلة'], 5: rat.names[4], 6: ['Fractions et décimaux', 'الكسور والأعداد العشرية'], B: rat.names.B },
    phases: [['Je découvre', 'أكتشف', ['A', 0, 1, 2]], ['Je retiens', 'أحفظ', ['R', 'G']], ['Je deviens fort', 'أتقوى', [3, 4, 5, 6, 'B']]],
  };
  eq.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Que vaut [[4 × (−3)]] ?', 'كم يساوي [[4 × (−3)]]؟', ['[[−12]]', '[[12]]', '[[1]]'], 0, 'Signes contraires : le produit est négatif.', 'إشارتان مختلفتان: الجداء سالب.'],
      ['Réduis [[5x − 2x]].', 'اختزل [[5x − 2x]].', ['[[3]]', '[[3x]]', '[[7x]]'], 1, '[[5]] fois x moins [[2]] fois x : il reste [[3x]].', 'خمس مرات x ناقص مرتين x تساوي [[3x]].'],
      ['Développe [[4(x + 1)]].', 'انشر [[4(x + 1)]].', ['[[4x + 1]]', '[[x + 4]]', '[[4x + 4]]'], 2, 'Le [[4]] multiplie les deux termes.', 'العدد [[4]] يضرب في الحدين معاً.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Trois boîtes t’attendent.', 'أنت جاهز. في انتظارك ثلاثة صناديق.')}`),
    R: fiche('R', {
      cards: [
        ['L’équation et sa solution', 'المعادلة وحلها', 'Une équation est une égalité qui contient un nombre inconnu x. La solution est la valeur de x qui rend l’égalité vraie.', 'المعادلة متساوية تحتوي على عدد مجهول x. وحلها هو قيمة x التي تجعل المتساوية صحيحة.', '4x − 5 = 19 ; 4 × 6 − 5 = 19 ; x = 6'],
        ['Ajouter ou retrancher', 'الجمع والطرح', 'On ajoute ou on retranche le même nombre aux deux membres : l’égalité reste vraie.', 'نضيف نفس العدد إلى الطرفين أو نطرحه منهما فتبقى المتساوية صحيحة.', 'x − 8 = 5 ; x = 5 + 8 ; x = 13'],
        ['Multiplier ou diviser', 'الضرب والقسمة', 'On multiplie ou on divise les deux membres par le même nombre non nul.', 'نضرب الطرفين في نفس العدد غير المنعدم أو نقسمهما عليه.', '−6x = 42 ; x = 42 ÷ (−6) ; x = −7'],
        ['x dans les deux membres', 'المجهول في الطرفين', 'On rassemble les x d’un côté et les nombres de l’autre, puis on divise.', 'نجمع حدود x في طرف والأعداد في الطرف الآخر ثم نقسم.', '8x − 1 = 3x + 14 ; 5x = 15 ; x = 3'],
        ['Résoudre un problème', 'حل مسألة', 'Choisir l’inconnue, écrire l’équation, la résoudre, puis vérifier et répondre par une phrase. Ainsi, « le double d’un nombre augmenté de 11 donne 37 » s’écrit comme ci-dessous.', 'نختار المجهول، ثم نكتب المعادلة ونحلها، ثم نتحقق ونجيب بجملة. مثلاً: «ضعف عدد مضاف إليه 11 يساوي 37» تكتب كما يلي.', '2x + 11 = 37 ; 2x = 26 ; x = 13'],
        ['Avec des fractions', 'مع الكسور', 'On multiplie les deux membres par un multiple commun des dénominateurs. Ici [[15]].', 'نضرب الطرفين في مضاعف مشترك للمقامين، وهو هنا [[15]].', '{x/3} + {x/5} = 16 ; 5x + 3x = 240 ; 8x = 240 ; x = 30'],
      ],
      example: {
        q: ['Résous [[5(x − 2) = 30]].', 'حل المعادلة [[5(x − 2) = 30]].'],
        lines: [
          ['5x − 10 = 30', 'On développe : [[5]] multiplie les deux termes.', 'ننشر: العدد [[5]] يضرب في الحدين.'],
          ['5x = 40', 'On ajoute [[10]] aux deux membres.', 'نضيف [[10]] إلى الطرفين.'],
          ['x = 8', 'On divise par [[5]]. Vérification : [[5 × (8 − 2) = 30]].', 'نقسم على [[5]]. التحقق: [[5 × (8 − 2) = 30]].'],
        ],
      },
      close: ['Retour aux boîtes : [[3x + 2 = 11]], donc [[3x = 9]] et [[x = 3]]. Chaque boîte pèse [[3]] kg.', 'نعود إلى الصناديق: [[3x + 2 = 11]]، إذن [[3x = 9]] و [[x = 3]]. كل صندوق يزن [[3]] كيلوغرامات.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On résout [[6x + 4 = 2x + 24]], une étape à la fois.', 'نحل المعادلة [[6x + 4 = 2x + 24]] خطوة بخطوة.'], [
      ['Étape 1 : on retranche [[2x]] aux deux membres de [[6x + 4 = 2x + 24]].', 'الخطوة [[1]]: نطرح [[2x]] من الطرفين.', ['[[8x + 4 = 24]]', '[[4x + 4 = 24]]', '[[4x = 28]]'], 1, '[[6x − 2x = 4x]], et il ne reste que [[24]] à droite.', 'يبقى في الطرف الأيمن [[24]] فقط.'],
      ['Étape 2 : on retranche [[4]] aux deux membres de [[4x + 4 = 24]].', 'الخطوة [[2]]: نطرح [[4]] من الطرفين.', ['[[4x = 28]]', '[[x = 20]]', '[[4x = 20]]'], 2, '[[24 − 4 = 20]].', 'نطرح من الطرفين معاً.'],
      ['Étape 3 : on divise les deux membres de [[4x = 20]] par [[4]].', 'الخطوة [[3]]: نقسم الطرفين على [[4]].', ['[[x = 5]]', '[[x = 16]]', '[[x = 80]]'], 0, '[[20 ÷ 4 = 5]].', 'نقسم ولا نطرح.'],
      ['Étape 4 : on vérifie avec [[x = 5]]. Que valent les deux membres ?', 'الخطوة [[4]]: نتحقق. كم يساوي كل طرف؟', [['34 et 34', '[[34]] و [[34]]'], ['34 et 31', '[[34]] و [[31]]'], ['15 et 31', '[[15]] و [[31]]']], 0, '[[6 × 5 + 4 = 34]] et [[2 × 5 + 24 = 34]].', 'الطرفان متساويان: الحل صحيح.'],
    ], () => bi('Quatre gestes : rassembler les x, isoler, diviser, vérifier. À toi.', 'أربع خطوات: نجمع حدود x، ثم نعزل، ثم نقسم، ثم نتحقق. دورك.')),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Trois questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'ثلاثة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['La solution de [[5x + 7 = 42]] est :', 'حل المعادلة [[5x + 7 = 42]] هو:', ['[[7]]', '[[9,8]]', '[[30]]'], 0, '[[5x = 35]], donc [[x = 7]].', 'نطرح [[7]] ثم نقسم على [[5]].', 'R'],
      ['La solution de [[9x − 4 = 4x + 26]] est :', 'حل المعادلة [[9x − 4 = 4x + 26]] هو:', ['[[4,4]]', '[[6]]', '[[30]]'], 1, '[[5x = 30]], donc [[x = 6]].', 'نجمع حدود x في طرف والأعداد في الآخر.', 'G'],
      ['Amine multiplie un nombre x par [[4]], ajoute [[9]] et trouve [[45]]. Quelle équation convient ?', 'ضرب أمين عدداً x في [[4]] ثم أضاف [[9]] فوجد [[45]]. ما المعادلة المناسبة؟', ['[[4(x + 9) = 45]]', '[[x + 4 + 9 = 45]]', '[[4x + 9 = 45]]'], 2, 'D’abord multiplier par [[4]], ensuite ajouter [[9]].', 'نضرب أولاً ثم نضيف.', 4],
    ], bilan('eq', () => eq)),
  };
  /* ---- vecteurs et translations ---- */
  const canape = `<svg class="scene dragme" data-goal="200 -68" viewBox="0 0 360 184" role="group" aria-label="Fais glisser le canapé jusqu’à son dessin, sans le tourner" direction="ltr"><path class="way" d="M230 22L262 22L262 52L322 52L322 87L230 87Z"/><g class="drag" tabindex="0" role="button" aria-label="Canapé à déplacer (flèches du clavier)"><path d="M30 90L62 90L62 120L122 120L122 155L30 155Z" fill="var(--x2)" stroke="var(--ink)" stroke-width="3"/></g><text class="say" x="180" y="176">اسحب الكنبة بصبعك</text></svg>`;
  const grille = `<svg class="anim" viewBox="0 0 360 190" role="img" aria-label="Quadrillage : de A vers B, quatre carreaux à droite et un vers le haut ; un troisième point M" direction="ltr"><path d="M30 170V20M60 170V20M90 170V20M120 170V20M150 170V20M180 170V20M210 170V20M240 170V20M270 170V20M300 170V20M330 170V20M30 170H330M30 140H330M30 110H330M30 80H330M30 50H330M30 20H330" stroke="var(--line)" stroke-width="1" fill="none"/><path d="M60 140L180 110" stroke="var(--u)" stroke-width="4" fill="none"/><path d="M180 110l-13 -3M180 110l-10 8" stroke="var(--u)" stroke-width="4" fill="none"/><circle class="used" cx="60" cy="140" r="5"/><text x="46" y="154" class="c">A</text><circle class="used" cx="180" cy="110" r="5"/><text x="194" y="126" class="c">B</text><circle class="used" cx="120" cy="80" r="5"/><text x="106" y="72" class="c">M</text></svg>`;
  const paral = `<svg class="anim" viewBox="0 0 360 190" role="img" aria-label="Le parallélogramme A B M′ M : M′ est quatre carreaux à droite et un au-dessus de M" direction="ltr"><path d="M30 170V20M60 170V20M90 170V20M120 170V20M150 170V20M180 170V20M210 170V20M240 170V20M270 170V20M300 170V20M330 170V20M30 170H330M30 140H330M30 110H330M30 80H330M30 50H330M30 20H330" stroke="var(--line)" stroke-width="1" fill="none"/><path d="M60 140L120 80M180 110L240 50" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="7 5" fill="none"/><path d="M60 140L180 110M180 110L167.3 107.4M180 110L170.0 118.3" stroke="var(--u)" stroke-width="4" fill="none"/><path d="M120 80L240 50M240 50L227.3 47.4M240 50L230.0 58.3" stroke="var(--u)" stroke-width="4" fill="none"/><circle class="used" cx="60" cy="140" r="5"/><text x="46" y="154" class="c">A</text><circle class="used" cx="180" cy="110" r="5"/><text x="194" y="126" class="c">B</text><circle class="used" cx="120" cy="80" r="5"/><text x="106" y="72" class="c">M</text><circle class="used" cx="240" cy="50" r="5"/><text x="256" y="44" class="c">M′</text></svg>`;
  const construire = `<svg class="anim" viewBox="0 0 360 190" role="img" aria-label="Construction : la parallèle à (AB) passant par M, et M′ à la distance AB" direction="ltr"><path d="M30 102.5L330 27.5" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 5" fill="none"/><path d="M60 140L180 110M180 110L167.3 107.4M180 110L170.0 118.3" stroke="var(--u)" stroke-width="4" fill="none"/><path d="M120 80L240 50M240 50L227.3 47.4M240 50L230.0 58.3" stroke="var(--x2)" stroke-width="4" fill="none"/><circle class="used" cx="60" cy="140" r="5"/><text x="46" y="154" class="c">A</text><circle class="used" cx="180" cy="110" r="5"/><text x="194" y="126" class="c">B</text><circle class="used" cx="120" cy="80" r="5"/><text x="106" y="72" class="c">M</text><circle class="used" cx="240" cy="50" r="5"/><text x="256" y="64" class="c">M′</text></svg>`;
  const chasles = `<svg class="anim" viewBox="0 0 360 190" role="img" aria-label="Deux déplacements bout à bout : de A à B puis de B à C, c’est aller de A à C" direction="ltr"><path d="M30 170V20M60 170V20M90 170V20M120 170V20M150 170V20M180 170V20M210 170V20M240 170V20M270 170V20M300 170V20M330 170V20M30 170H330M30 140H330M30 110H330M30 80H330M30 50H330M30 20H330" stroke="var(--line)" stroke-width="1" fill="none"/><path d="M60 140L150 50M150 50L137.7 54.3M150 50L145.7 62.3" stroke="var(--u)" stroke-width="4" fill="none"/><path d="M150 50L270 110M270 110L262.1 99.7M270 110L257.0 109.8" stroke="var(--u)" stroke-width="4" fill="none"/><path d="M60 140L270 110M270 110L257.6 106.1M270 110L259.2 117.3" stroke="var(--x2)" stroke-width="4" fill="none"/><circle class="used" cx="60" cy="140" r="5"/><text x="46" y="154" class="c">A</text><circle class="used" cx="150" cy="50" r="5"/><text x="136" y="44" class="c">B</text><circle class="used" cx="270" cy="110" r="5"/><text x="286" y="124" class="c">C</text></svg>`;
  const tra = {
    scene: canape, voix: 'voix/kanaba.mp3?v=1',
    story: ['Le canapé doit glisser jusqu’à sa nouvelle place sans tourner. Quel chemin fait chacun de ses coins ?',
      'يجب أن تنزلق الكنبة إلى مكانها الجديد دون أن تدور. أي مسار يقطعه كل ركن من أركانها؟'],
    goals: [['reconnaître l’image d’un point par une translation', 'التعرف على صورة نقطة بإزاحة'], ['trouver le parallélogramme formé', 'تحديد متوازي الأضلاع الناتج'], ['utiliser ce que la translation conserve', 'استعمال ما تحافظ عليه الإزاحة'], ['additionner deux vecteurs', 'جمع متجهتين']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { A: rat.names.A, 0: ['Le canapé', 'الكنبة'], 1: ['La machine à glisser', 'آلة الإزاحة'], R: rat.names.R, G: rat.names.G, 2: rat.names[2], 3: rat.names[3], 4: rat.names[4], B: rat.names.B },
    phases: rat.phases,
  };
  tra.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Dans un parallélogramme, les côtés opposés sont :', 'في متوازي الأضلاع، الضلعان المتقابلان:', [['perpendiculaires', 'متعامدان'], ['parallèles et de même longueur', 'متوازيان ومتقايسان'], ['de longueurs différentes', 'مختلفا الطول']], 1, 'Ils sont parallèles et de même longueur.', 'هما متوازيان ولهما نفس الطول.'],
      ['Un quadrilatère est un parallélogramme quand ses diagonales :', 'يكون الرباعي متوازي أضلاع عندما يكون قطراه:', [['se coupent en leur milieu', 'يتقاطعان في منتصفهما'], ['ont la même longueur', 'متقايسين'], ['sont perpendiculaires', 'متعامدين']], 0, 'Les diagonales doivent avoir le même milieu.', 'يجب أن يكون للقطرين نفس المنتصف.'],
      ['[MN] mesure [[8]] cm. Son image par une symétrie axiale mesure :', 'طول [MN] هو [[8]] سنتيمترات. ما طول صورته بتماثل محوري؟', ['[[16]] cm', '[[4]] cm', '[[8]] cm'], 2, 'La symétrie conserve les longueurs.', 'التماثل يحافظ على المسافات.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Le canapé t’attend.', 'أنت جاهز. الكنبة في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['Glisser sans tourner', 'ننقل دون تدوير', 'La translation qui transforme A en B envoie chaque point M sur un point M′. De M vers M′ : la même direction, le même sens et la même longueur que de A vers B.', 'الإزاحة التي تحول A إلى B تحول كل نقطة M إلى نقطة M′. من M إلى M′: نفس الاتجاه ونفس المنحى ونفس الطول كما من A إلى B.', 'MM′ = AB'],
        ['Le vecteur', 'المتجهة', 'Ce déplacement s’appelle le vecteur AB. Il a une direction, un sens et une longueur. Dire que M′ est l’image de M, c’est dire que les vecteurs MM′ et AB sont égaux.', 'هذا الانتقال يسمى المتجهة AB، ولها اتجاه ومنحى وطول. القول إن M′ صورة M يعني أن المتجهتين MM′ و AB متساويتان.', ''],
        ['Le parallélogramme', 'متوازي الأضلاع', 'Si M n’est pas sur la droite (AB), alors ABM′M est un parallélogramme : on lit les sommets en faisant le tour.', 'إذا كانت M لا تنتمي إلى المستقيم (AB) فإن ABM′M متوازي أضلاع: نقرأ الرؤوس بالترتيب.', '', paral],
        ['Vecteur opposé et vecteur nul', 'مقابل متجهة والمتجهة المنعدمة', 'Le vecteur BA a la même direction et la même longueur que AB, mais le sens contraire : c’est son opposé. Le vecteur AA ne déplace rien : c’est le vecteur nul.', 'المتجهة BA لها نفس اتجاه وطول AB ومنحى معاكس: إنها مقابلتها. والمتجهة AA لا تنقل شيئاً: إنها المتجهة المنعدمة.', '⟨BA⟩ = −⟨AB⟩ ; ⟨AA⟩ = ⟨0⟩'],
        ['Additionner deux vecteurs', 'مجموع متجهتين', 'Aller de A à B, puis de B à C, revient à aller de A à C. C’est la relation de Chasles.', 'الانتقال من A إلى B ثم من B إلى C هو الانتقال من A إلى C. هذه علاقة شال.', '⟨AB⟩ + ⟨BC⟩ = ⟨AC⟩', chasles],
        ['Ce qui ne change pas', 'ما لا يتغير', 'La translation conserve les longueurs, les angles, l’alignement et les milieux.', 'الإزاحة تحافظ على المسافات وقياس الزوايا واستقامية النقط والمنتصفات.', 'M′N′ = MN'],
        ['Droites et cercles', 'المستقيمات والدوائر', 'L’image d’une droite est une droite parallèle. L’image d’un cercle de centre O est un cercle de même rayon, dont le centre est l’image de O.', 'صورة مستقيم هي مستقيم يوازيه. وصورة دائرة مركزها O هي دائرة لها نفس الشعاع ومركزها صورة O.', ''],
        ['Translation ou symétrie ?', 'إزاحة أم تماثل؟', 'Une symétrie axiale retourne la figure comme un miroir. Une translation la fait glisser sans la retourner.', 'التماثل المحوري يقلب الشكل مثل المرآة، أما الإزاحة فتنقله دون أن تقلبه.', ''],
      ],
      example: {
        q: ['On donne A, B et un point M hors de (AB), avec AB = [[3]] cm. Construis M′, image de M par la translation qui transforme A en B.', 'نعتبر A و B ونقطة M خارج (AB) بحيث AB = [[3]] سنتيمترات. أنشئ M′ صورة M بالإزاحة التي تحول A إلى B.'],
        lines: [
          ['(MM′) // (AB)', 'On trace par M la droite parallèle à (AB).', 'نرسم من M المستقيم الموازي لـ (AB).'],
          ['MM′ = 3 cm', 'On reporte [[3]] cm sur cette droite, à partir de M, dans le sens de A vers B.', 'ننقل [[3]] سنتيمترات على هذا المستقيم ابتداء من M في منحى A نحو B.'],
          ['AM = BM′', 'Contrôle : ABM′M est un parallélogramme, donc ses côtés [AM] et [BM′] ont la même longueur.', 'للتحقق: ABM′M متوازي أضلاع، إذن الضلعان [AM] و [BM′] متقايسان.'],
        ],
        fig: construire,
      },
      close: ['Retour au canapé : tous les coins font le même chemin. Une seule flèche décrit tout le déplacement : c’est le vecteur.', 'نعود إلى الكنبة: كل الأركان تقطع نفس المسار. سهم واحد يصف الانتقال كله: إنه المتجهة.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On place M′, image de M par la translation qui transforme A en B, une étape à la fois. Un carreau mesure [[1]] cm.', 'نحدد M′ صورة M بالإزاحة التي تحول A إلى B خطوة بخطوة. طول ضلع المربع [[1]] سنتيمتر.'], [
      ['Étape 1 : quel déplacement mène de A vers B ?', 'الخطوة [[1]]: ما الانتقال من A إلى B؟', [['1 à droite, 4 en haut', '[[1]] نحو اليمين و[[4]] نحو الأعلى'], ['4 à droite, 1 en haut', '[[4]] نحو اليمين و[[1]] نحو الأعلى'], ['4 à gauche, 1 en bas', '[[4]] نحو اليسار و[[1]] نحو الأسفل']], 1, 'On compte en partant de A.', 'نعد المربعات انطلاقاً من A.'],
      ['Étape 2 : pour placer M′, que fait-on ?', 'الخطوة [[2]]: كيف نحدد M′؟', [['On part de M et on refait ce déplacement', 'ننطلق من M ونعيد نفس الانتقال'], ['On part de B et on refait ce déplacement', 'ننطلق من B ونعيد نفس الانتقال'], ['On place M′ au milieu de [AB]', 'نضع M′ في منتصف [AB]']], 0, 'C’est M qui glisse.', 'النقطة M هي التي تنتقل.'],
      ['Étape 3 : quel quadrilatère est un parallélogramme ?', 'الخطوة [[3]]: أي رباعي هو متوازي أضلاع؟', ['ABMM′', 'AMBM′', 'ABM′M'], 2, 'On fait le tour : A, B, puis M′, puis M.', 'ندور بالترتيب: A ثم B ثم M′ ثم M.', undefined, paral],
      ['Étape 4 : AB ≈ [[4,1]] cm. Combien mesure [MM′] ?', 'الخطوة [[4]]: AB ≈ [[4,1]] سنتيمتر. ما طول [MM′]؟', ['[[8,2]] cm', '[[4,1]] cm', '[[2,05]] cm'], 1, 'MM′ = AB : le même déplacement.', 'MM′ = AB لأنه نفس الانتقال.', undefined, paral],
    ], () => bi('Quatre gestes : lire le déplacement, partir de M, le refaire, vérifier le parallélogramme. À toi.', 'أربع خطوات: نقرأ الانتقال، ننطلق من M، نعيده، ثم نتحقق من متوازي الأضلاع. دورك.'), grille),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Quatre questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'أربعة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['La translation qui transforme A en B transforme C en D. Que sait-on ?', 'الإزاحة التي تحول A إلى B تحول C إلى D. ماذا نعلم؟', [['D est le milieu de [AB]', 'D منتصف [AB]'], ['De C vers D : même direction, même sens et même longueur que de A vers B', 'من C إلى D: نفس الاتجاه والمنحى والطول كما من A إلى B'], ['De D vers C : même direction, même sens et même longueur que de A vers B', 'من D إلى C: نفس الاتجاه والمنحى والطول كما من A إلى B']], 1, 'C’est C qui va vers D, comme A va vers B.', 'C تنتقل إلى D كما تنتقل A إلى B.', 'R'],
      ['La translation qui transforme E en F transforme G en H, et G n’est pas sur (EF). Quel quadrilatère est un parallélogramme ?', 'الإزاحة التي تحول E إلى F تحول G إلى H، و G لا تنتمي إلى (EF). أي رباعي متوازي أضلاع؟', ['EFHG', 'EFGH', 'EGFH'], 0, 'On fait le tour : E, F, H, G.', 'ندور بالترتيب: E ثم F ثم H ثم G.', 'G'],
      ['Un cercle de centre O a pour rayon [[4,5]] cm. O′ est l’image de O par une translation. L’image du cercle est :', 'دائرة مركزها O وشعاعها [[4,5]] سنتيمتر، و O′ صورة O بإزاحة. صورة الدائرة هي:', [['un cercle de centre O, de rayon 9 cm', 'دائرة مركزها O وشعاعها [[9]] سنتيمترات'], ['un cercle de centre O′, plus grand', 'دائرة مركزها O′ وأكبر منها'], ['un cercle de centre O′, de rayon 4,5 cm', 'دائرة مركزها O′ وشعاعها [[4,5]] سنتيمتر']], 2, 'Le centre glisse, le rayon ne change pas.', 'المركز ينتقل والشعاع لا يتغير.', 'R'],
      ['Que vaut [[⟨EF⟩ + ⟨FG⟩]] ?', 'كم يساوي [[⟨EF⟩ + ⟨FG⟩]]؟', ['[[⟨GE⟩]]', '[[⟨EG⟩]]', '[[⟨FE⟩]]'], 1, 'On part de E, on passe par F, on arrive en G.', 'ننطلق من E ونمر من F ونصل إلى G.', 'R'],
    ], bilan('tra', () => tra)),
  };
  /* ---- ordre et opérations ---- */
  const miroir = `<svg class="anim" viewBox="0 0 360 150" role="img" aria-label="Deux droites graduées : 1 et 4, puis leurs images −2 et −8 après multiplication par −2 ; les places sont échangées" direction="ltr"><path d="M8 38H352M180 31v14" stroke="var(--line)" stroke-width="3" fill="none"/><path d="M8 112H352M180 105v14" stroke="var(--line)" stroke-width="3" fill="none"/><text x="180" y="136" class="c">0</text><path d="M196 38L148 112M244 38L52 112" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5" fill="none"/><circle cx="196" cy="38" r="7" fill="var(--u)"/><text x="196" y="26" class="c">1</text><circle cx="244" cy="38" r="7" fill="var(--x2)"/><text x="244" y="26" class="c">4</text><circle cx="148" cy="112" r="7" fill="var(--u)"/><text x="148" y="142" class="c">−2</text><circle cx="52" cy="112" r="7" fill="var(--x2)"/><text x="52" y="142" class="c">−8</text><text x="318" y="80" class="c">× (−2)</text></svg>`;
  const decale = `<svg class="anim" viewBox="0 0 360 140" role="img" aria-label="Le segment de 4 à 6, puis le même segment décalé de 3, de 7 à 9" direction="ltr"><path d="M8 36H352M20 29v14" stroke="var(--line)" stroke-width="3" fill="none"/><text x="20" y="60" class="c">0</text><path d="M8 104H352M20 97v14" stroke="var(--line)" stroke-width="3" fill="none"/><text x="20" y="128" class="c">0</text><path d="M124 36H176" stroke="var(--x2)" stroke-width="7" fill="none"/><path d="M202 104H254" stroke="var(--u)" stroke-width="7" fill="none"/><path d="M124 36L202 104M176 36L254 104" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5" fill="none"/><text x="124" y="20" class="c">4</text><text x="176" y="20" class="c">6</text><text x="202" y="130" class="c">7</text><text x="254" y="130" class="c">9</text></svg>`;
  const droite = `<svg class="anim" viewBox="0 0 360 80" role="img" aria-label="Droite graduée : x est entre 2 et 4" direction="ltr"><path d="M8 40H352M60 33v14" stroke="var(--line)" stroke-width="3" fill="none"/><text x="60" y="64" class="c">0</text><path d="M112 40H164" stroke="var(--x2)" stroke-width="7" fill="none"/><circle cx="112" cy="40" r="7" fill="var(--x2)"/><text x="112" y="28" class="c">2</text><circle cx="164" cy="40" r="7" fill="var(--x2)"/><text x="164" y="28" class="c">4</text><text x="138" y="66" class="c">x</text></svg>`;
  const ord = {
    scene: '', voix: 'voix/qleb.mp3?v=1',
    story: ['L’orange vaut [[1]], le bleu vaut [[3]]. Applique la même opération aux deux : peux-tu rendre l’orange plus grand que le bleu ?',
      'البرتقالي يساوي [[1]] والأزرق [[3]]. طبق على كليهما نفس العملية: هل يمكنك أن تجعل البرتقالي أكبر من الأزرق؟'],
    goals: [['comparer deux nombres avec leur différence', 'مقارنة عددين باستعمال فرقهما'], ['ajouter ou soustraire un même nombre sans se tromper de sens', 'الجمع أو الطرح دون خطأ في اتجاه المتفاوتة'], ['multiplier par un nombre positif ou négatif', 'الضرب في عدد موجب أو سالب'], ['encadrer une expression', 'تأطير تعبير']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { A: rat.names.A, 0: ['Ton estimation', 'تقديرك'], 1: ['Le miroir', 'المرآة'], R: rat.names.R, G: rat.names.G, 2: rat.names[2], 3: rat.names[3], 4: rat.names[4], B: rat.names.B },
    phases: rat.phases,
  };
  ord.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Quel est le plus petit de ces trois nombres ?', 'ما أصغر هذه الأعداد الثلاثة؟', ['[[4]]', '[[−12]]', '[[−8]]'], 1, 'Sur la droite graduée, [[−12]] est le plus à gauche.', 'على المستقيم المدرج، [[−12]] هو الأبعد نحو اليسار.'],
      ['Calcule [[6 − 10]].', 'احسب [[6 − 10]].', ['[[−4]]', '[[4]]', '[[−16]]'], 0, 'On retire [[10]] à [[6]] : on passe sous zéro.', 'نطرح [[10]] من [[6]] فننزل تحت الصفر.'],
      ['Calcule [[(−4) × 5]].', 'احسب [[(−4) × 5]].', ['[[20]]', '[[1]]', '[[−20]]'], 2, 'Deux signes différents : le produit est négatif.', 'إشارتان مختلفتان: الجداء سالب.'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Le miroir t’attend.', 'أنت جاهز. المرآة في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['Les quatre signes', 'الرموز الأربعة', 'On lit : plus petit que, plus grand que, plus petit ou égal, plus grand ou égal. Écrire x ≥ 6 veut dire que x vaut 6 ou plus.', 'نقرأ: أصغر من، أكبر من، أصغر من أو يساوي، أكبر من أو يساوي. كتابة [[x ≥ 6]] تعني أن [[x]] يساوي [[6]] أو أكثر.', 'a < b , a > b , a ≤ b , a ≥ b'],
        ['Comparer avec la différence', 'المقارنة بالفرق', 'On calcule a − b. S’il est négatif, a est plus petit que b. S’il est positif, a est plus grand. S’il est nul, ils sont égaux.', 'نحسب [[a − b]]. إذا كان سالباً فإن [[a]] أصغر من [[b]]. وإذا كان موجباً فإن [[a]] أكبر. وإذا كان منعدماً فهما متساويان.', '{5/8} − {7/12} = {1/24} ; {5/8} > {7/12}'],
        ['Ajouter ou soustraire', 'الجمع والطرح', 'On ajoute ou on soustrait le même nombre aux deux membres : le sens ne change jamais, même si ce nombre est négatif.', 'نضيف أو نطرح نفس العدد من الطرفين: الاتجاه لا يتغير أبداً، حتى لو كان العدد سالباً.', 'a < b ⇒ a + c < b + c ; a < b ⇒ a − c < b − c'],
        ['Additionner deux inégalités', 'جمع متفاوتتين', 'Deux inégalités de même sens s’additionnent membre à membre. On ne les soustrait pas membre à membre.', 'نجمع متفاوتتين لهما نفس الاتجاه طرفاً بطرف. ولا نطرحهما طرفاً بطرف.', 'a ≤ b , c ≤ d ⇒ a + c ≤ b + d'],
        ['Multiplier par un positif', 'الضرب في عدد موجب', 'On multiplie les deux membres par un nombre positif : le sens reste le même.', 'نضرب الطرفين في عدد موجب: يبقى الاتجاه كما هو.', 'a < b , k > 0 ⇒ ka < kb'],
        ['Multiplier par un négatif', 'الضرب في عدد سالب', 'On multiplie les deux membres par un nombre négatif : le sens se retourne. Regarde les deux points échanger leurs places.', 'نضرب الطرفين في عدد سالب: ينقلب الاتجاه. لاحظ كيف تتبادل النقطتان موضعيهما.', 'a < b , k < 0 ⇒ ka > kb ; 1 < 4 ; −2 > −8', miroir],
        ['Encadrer une somme', 'تأطير مجموع', 'Encadrer x, c’est le placer entre deux nombres. Pour encadrer x + 3, on ajoute 3 partout.', 'تأطير [[x]] هو حصره بين عددين. ولتأطير [[x + 3]] نضيف [[3]] في كل الأطراف.', '4 < x < 6 ; 7 < x + 3 < 9', decale],
        ['Encadrer un produit', 'تأطير جداء', 'Avec un nombre positif, les bornes gardent leur place. Avec un nombre négatif, elles échangent leurs places.', 'مع عدد موجب يبقى الحدان في موضعيهما. ومع عدد سالب يتبادلان الموضعين.', '4 < x < 6 ; 20 < 5x < 30 ; −12 < −2x < −8'],
      ],
      example: {
        q: ['On sait que [[6 < x < 8]]. Encadre [[−4x + 5]].', 'نعلم أن [[6 < x < 8]]. أطّر [[−4x + 5]].'],
        lines: [
          ['6 < x < 8', 'On part de ce qu’on connaît.', 'ننطلق مما نعرفه.'],
          ['−32 < −4x < −24', 'On multiplie par [[−4]] : les bornes échangent leurs places.', 'نضرب في [[−4]]: يتبادل الحدان موضعيهما.'],
          ['−27 < −4x + 5 < −19', 'On ajoute [[5]] partout : le sens ne change pas.', 'نضيف [[5]] في كل الأطراف: الاتجاه لا يتغير.'],
        ],
      },
      close: ['Retour au défi : seule la multiplication par un négatif fait passer l’orange devant le bleu.', 'نعود إلى التحدي: الضرب في عدد سالب وحده يجعل البرتقالي يتقدم على الأزرق.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On encadre [[−5x + 30]] quand [[2 ≤ x ≤ 4]], une étape à la fois.', 'نؤطر [[−5x + 30]] علماً أن [[2 ≤ x ≤ 4]] خطوة بخطوة.'], [
      ['Étape 1 : on multiplie par [[−5]]. Que devient le sens ?', 'الخطوة [[1]]: نضرب في [[−5]]. ماذا يحدث للاتجاه؟', [['Il reste le même', 'يبقى كما هو'], ['Il se retourne', 'ينقلب'], ['Les inégalités deviennent des égalités', 'تصبح المتفاوتات متساويات']], 1, 'Le nombre [[−5]] est négatif.', 'العدد [[−5]] سالب.'],
      ['Étape 2 : quel est l’encadrement de [[−5x]] ?', 'الخطوة [[2]]: ما تأطير [[−5x]]؟', ['[[−20 ≤ −5x ≤ −10]]', '[[−10 ≤ −5x ≤ −20]]', '[[10 ≤ −5x ≤ 20]]'], 0, 'La plus petite borne vient de [[x = 4]].', 'الحد الأصغر يأتي من [[x = 4]].'],
      ['Étape 3 : on ajoute [[30]] partout. Qu’obtient-on ?', 'الخطوة [[3]]: نضيف [[30]] في كل الأطراف. ماذا نحصل؟', ['[[40 ≤ −5x + 30 ≤ 50]]', '[[20 ≤ −5x + 30 ≤ 10]]', '[[10 ≤ −5x + 30 ≤ 20]]'], 2, '[[−20 + 30 = 10]] et [[−10 + 30 = 20]].', '[[−20 + 30 = 10]] و [[−10 + 30 = 20]].'],
      ['Étape 4 : contrôle avec [[x = 2,5]]. Combien vaut [[−5x + 30]] ?', 'الخطوة [[4]]: نتحقق بأخذ [[x = 2,5]]. كم يساوي [[−5x + 30]]؟', ['[[42,5]]', '[[17,5]]', '[[12,5]]'], 1, '[[−12,5 + 30 = 17,5]], bien entre [[10]] et [[20]].', '[[−12,5 + 30 = 17,5]] وهو فعلاً بين [[10]] و [[20]].'],
    ], () => bi('Trois gestes : multiplier en surveillant le signe, ajouter, vérifier avec une valeur. À toi.', 'ثلاث خطوات: نضرب مع الانتباه للإشارة، نضيف، ثم نتحقق بقيمة. دورك.'), droite),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Quatre questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'أربعة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['On sait que [[a − b = −0,75]]. Que peut-on dire ?', 'نعلم أن [[a − b = −0,75]]. ماذا نستنتج؟', ['[[a > b]]', '[[a < b]]', '[[a = b]]'], 1, 'La différence est négative : a est le plus petit.', 'الفرق سالب: [[a]] هو الأصغر.', 'R'],
      ['On sait que [[x ≤ 14]]. Que peut-on dire de [[x − 9]] ?', 'نعلم أن [[x ≤ 14]]. ماذا نقول عن [[x − 9]]؟', ['[[x − 9 ≤ 5]]', '[[x − 9 ≥ 5]]', '[[x − 9 ≥ 23]]'], 0, 'On soustrait [[9]] : le sens reste.', 'نطرح [[9]]: يبقى الاتجاه.', 'R'],
      ['On sait que [[m > 8]]. Que peut-on dire de [[−6m]] ?', 'نعلم أن [[m > 8]]. ماذا نقول عن [[−6m]]؟', ['[[−6m > −48]]', '[[−6m > 48]]', '[[−6m < −48]]'], 2, 'On multiplie par un négatif : le sens se retourne.', 'نضرب في عدد سالب: ينقلب الاتجاه.', 'R'],
      ['On sait que [[3 < y < 9]]. Quel est l’encadrement de [[−2y]] ?', 'نعلم أن [[3 < y < 9]]. ما تأطير [[−2y]]؟', ['[[−6 < −2y < −18]]', '[[−18 < −2y < −6]]', '[[6 < −2y < 18]]'], 1, 'Les bornes échangent leurs places.', 'يتبادل الحدان موضعيهما.', 'G'],
    ], bilan('ord', () => ord)),
  };
  /* ---- proportionnalité ---- */
  const kilos = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : 2, 4, 6 kg coûtent 9, 18, 27 dirhams" direction="ltr"><rect x="120" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="36" class="c">2</text><rect x="184" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="36" class="c">4</text><rect x="248" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280.0" y="36" class="c">6</text><rect x="120" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="76" class="c">9</text><rect x="184" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="76" class="c">18</text><rect x="248" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280.0" y="76" class="c">27</text><text x="60" y="36" class="c">kg</text><text x="60" y="76" class="c">DH</text></svg>`;
  const nuage = `<svg class="anim" viewBox="0 0 360 170" role="img" aria-label="Quatre points alignés avec l’origine du repère" direction="ltr"><path d="M40 8V140H345" stroke="var(--ink)" stroke-width="3" fill="none"/><path d="M40 140L340 11" stroke="var(--x2)" stroke-width="3" fill="none"/><circle cx="110" cy="110" r="6" fill="var(--u)"/><circle cx="180" cy="80" r="6" fill="var(--u)"/><circle cx="250" cy="50" r="6" fill="var(--u)"/><circle cx="320" cy="20" r="6" fill="var(--u)"/><text x="28" y="158" class="c">O</text></svg>`;
  const quatre = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : 3 donne 12, 8 donne la valeur cherchée" direction="ltr"><rect x="120" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="36" class="c">3</text><rect x="184" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="36" class="c">8</text><rect x="120" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="76" class="c">12</text><rect x="184" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="76" class="c">?</text><text x="60" y="36" class="c">1re</text><text x="60" y="76" class="c">2e</text></svg>`;
  const solde = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : pour 100 dirhams la remise est 35, pour 240 dirhams elle est cherchée" direction="ltr"><rect x="120" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="36" class="c">100</text><rect x="184" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="36" class="c">240</text><rect x="120" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="76" class="c">35</text><rect x="184" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="76" class="c">?</text><text x="60" y="36" class="c">prix</text><text x="60" y="76" class="c">remise</text></svg>`;
  const paire = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : 5, 8, 12 et 35, 56, 84" direction="ltr"><rect x="120" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="36" class="c">5</text><rect x="184" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="36" class="c">8</text><rect x="248" y="10" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280.0" y="36" class="c">12</text><rect x="120" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="152.0" y="76" class="c">35</text><rect x="184" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="216.0" y="76" class="c">56</text><rect x="248" y="50" width="64" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="280.0" y="76" class="c">84</text><text x="60" y="36" class="c">x</text><text x="60" y="76" class="c">y</text></svg>`;
  const prop = {
    scene: '', voix: 'voix/sorea.mp3?v=1',
    story: ['Tu vas à [[60]] km à la vitesse de [[60 km/h]], puis tu reviens à [[30 km/h]]. Ta vitesse moyenne est-elle [[45 km/h]] ? Essaie : ton rival garde la même vitesse à l’aller et au retour.',
      'تذهب مسافة [[60]] كيلومتراً بسرعة [[60 km/h]] ثم تعود بسرعة [[30 km/h]]. هل سرعتك المتوسطة [[45 km/h]]؟ جرّب: منافسك يحافظ على نفس السرعة ذهاباً وإياباً.'],
    goals: [['reconnaître un tableau de proportionnalité et trouver son coefficient', 'التعرف على جدول تناسبية وإيجاد معامله'], ['calculer une quatrième proportionnelle, par exemple un pourcentage', 'حساب الرابع المتناسب، مثلا نسبة مئوية'], ['utiliser une échelle', 'استعمال السلم'], ['calculer une vitesse moyenne', 'حساب السرعة المتوسطة']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { A: rat.names.A, 0: ['La course', 'السباق'], 1: ['La route en points', 'الطريق بالنقط'], R: rat.names.R, G: rat.names.G, 2: rat.names[2], 3: rat.names[3], 4: rat.names[4], B: rat.names.B },
    phases: rat.phases,
  };
  prop.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Par quel nombre faut-il multiplier [[6]] pour obtenir [[42]] ?', 'في أي عدد نضرب [[6]] لنحصل على [[42]]؟', ['[[36]]', '[[7]]', '[[48]]'], 1, '[[6 × 7 = 42]].', '[[6 × 7 = 42]].'],
      ['Écris [[1/4]] sous forme décimale.', 'اكتب [[1/4]] على شكل عدد عشري.', ['[[0,25]]', '[[0,4]]', '[[1,4]]'], 0, 'Un quart, c’est [[1 ÷ 4]].', 'الربع هو [[1 ÷ 4]].'],
      ['Combien de centimètres y a-t-il dans un mètre ?', 'كم سنتيمتراً في المتر الواحد؟', ['[[10]]', '[[1000]]', '[[100]]'], 2, '[[1 m = 100 cm]].', '[[1 m = 100 cm]].'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. La course t’attend.', 'أنت جاهز. السباق في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['Le tableau de proportionnalité', 'جدول التناسبية', 'On passe de la première ligne à la seconde en multipliant toujours par le même nombre : le coefficient de proportionnalité.', 'ننتقل من السطر الأول إلى الثاني بالضرب دائماً في نفس العدد: معامل التناسب.', '2 × 4,5 = 9 ; 4 × 4,5 = 18 ; 6 × 4,5 = 27', kilos],
        ['Le graphique', 'التمثيل المبياني', 'Une situation est proportionnelle quand ses points sont alignés avec l’origine du repère.', 'تكون الوضعية تناسبية عندما تكون نقطها مستقيمية مع أصل المعلم.', '', nuage],
        ['La quatrième proportionnelle', 'الرابع المتناسب', 'Trois nombres sont connus, on cherche le quatrième : avec le coefficient, ou avec l’égalité des produits en croix.', 'نعرف ثلاثة أعداد ونبحث عن الرابع: بمعامل التناسب أو بتساوي الجداءين.', '3 × x = 8 × 12 ; x = 32', quatre],
        ['Le pourcentage', 'النسبة المئوية', 'Prendre [[15 %]] d’un nombre, c’est le multiplier par [[15/100]]. Pour trouver un pourcentage, on ramène la part sur [[100]].', 'أخذ [[15 %]] من عدد هو ضربه في [[15/100]]. ولإيجاد نسبة مئوية نرد الجزء إلى [[100]].', '80 × 15 ÷ 100 = 12 ; 9 ÷ 36 = 25 ÷ 100'],
        ['L’échelle', 'السلم', 'À l’échelle [[1/200]], [[1 cm]] sur le plan représente [[200 cm]] en vrai. Les deux longueurs sont dans la même unité.', 'في السلم [[1/200]] يمثل [[1 cm]] على التصميم [[200 cm]] في الحقيقة. نكتب الطولين بنفس الوحدة.', '4 cm × 200 = 800 cm = 8 m'],
        ['La vitesse moyenne', 'السرعة المتوسطة', 'C’est la distance totale divisée par la durée totale. À vitesse constante, la distance est proportionnelle à la durée.', 'هي المسافة الكلية مقسومة على المدة الكلية. وعندما تكون السرعة ثابتة تتناسب المسافة مع المدة.', 'v = d ÷ t ; 150 km ÷ 2 h = 75 km/h'],
        ['Les durées', 'المدد الزمنية', 'Avant de diviser, on écrit la durée en heures. Les minutes sont des soixantièmes d’heure.', 'قبل القسمة نكتب المدة بالساعات. الدقيقة جزء من ستين من الساعة.', '24 min = 24/60 h = 0,4 h'],
      ],
      example: {
        q: ['Un car parcourt [[182 km]] en [[2 h 48 min]]. Quelle est sa vitesse moyenne ?', 'تقطع حافلة [[182 km]] في [[2 h 48 min]]. ما سرعتها المتوسطة؟'],
        lines: [
          ['48 min = 0,8 h', 'On écrit les minutes en heures : [[48 ÷ 60]].', 'نكتب الدقائق بالساعات: [[48 ÷ 60]].'],
          ['t = 2,8 h', 'On ajoute les [[2]] heures.', 'نضيف الساعتين.'],
          ['v = 182 ÷ 2,8 = 65 km/h', 'Distance divisée par durée.', 'المسافة على المدة.'],
        ],
      },
      close: ['Retour à la course : [[120 km]] en tout et [[3 h]] en tout, donc [[40 km/h]]. La moyenne n’est pas au milieu de [[60]] et [[30]], car le retour dure plus longtemps.', 'نعود إلى السباق: [[120 km]] في المجموع و [[3 h]] في المجموع، إذن [[40 km/h]]. المتوسطة ليست وسط [[60]] و [[30]] لأن الإياب يدوم أكثر.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['Un blouson à [[240 DH]] est soldé à [[35 %]]. On trouve son nouveau prix, une étape à la fois.', 'معطف ثمنه [[240 DH]] عليه تخفيض [[35 %]]. نبحث عن ثمنه الجديد خطوة بخطوة.'], [
      ['Étape 1 : que veut dire une remise de [[35 %]] ?', 'الخطوة [[1]]: ماذا يعني تخفيض [[35 %]]؟', [['On enlève toujours [[35 DH]]', 'نحذف دائماً [[35 DH]]'], ['On enlève [[35 DH]] sur chaque [[100 DH]]', 'نحذف [[35 DH]] من كل [[100 DH]]'], ['Le nouveau prix est [[35 DH]]', 'الثمن الجديد [[35 DH]]']], 1, 'Pour cent veut dire sur cent.', 'بالمئة تعني من كل مئة.'],
      ['Étape 2 : quel calcul donne la remise ?', 'الخطوة [[2]]: أي عملية تعطي التخفيض؟', ['[[240 × 35 ÷ 100]]', '[[240 × 100 ÷ 35]]', '[[35 × 100 ÷ 240]]'], 0, 'Produits en croix : [[100 × remise = 240 × 35]].', 'بتساوي الجداءين نحسب التخفيض: [[240 × 35 ÷ 100]].'],
      ['Étape 3 : combien vaut la remise, en DH ?', 'الخطوة [[3]]: كم قيمة التخفيض بالدرهم؟', ['[[205]]', '[[8400]]', '[[84]]'], 2, '[[240 × 35 = 8400]], puis on divise par [[100]].', '[[240 × 35 = 8400]] ثم نقسم على [[100]].'],
      ['Étape 4 : quel est le prix soldé, en DH ?', 'الخطوة [[4]]: ما الثمن بعد التخفيض بالدرهم؟', ['[[205]]', '[[156]]', '[[324]]'], 1, '[[240 − 84 = 156]].', '[[240 − 84 = 156]].'],
    ], () => bi('Trois gestes : lire le pourcentage, calculer la remise, la soustraire. À toi.', 'ثلاث خطوات: نقرأ النسبة، نحسب التخفيض، ثم نطرحه. دورك.'), solde),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Quatre questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'أربعة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Quel est le coefficient qui mène de la ligne x à la ligne y ?', 'ما المعامل الذي ينقلنا من سطر x إلى سطر y؟', ['[[30]]', '[[7]]', ['Ce n’est pas proportionnel', 'ليست وضعية تناسبية']], 1, '[[5 × 7 = 35]], [[8 × 7 = 56]], [[12 × 7 = 84]].', 'نضرب دائماً في [[7]].', 'R', paire],
      ['Dans une classe de [[35]] élèves, [[14]] font du sport. Quel est leur pourcentage, en % ?', 'في قسم فيه [[35]] تلميذا، [[14]] منهم يمارسون الرياضة. ما نسبتهم المئوية؟', ['[[14]]', '[[40]]', '[[21]]'], 1, '[[35]] élèves font [[100 %]], donc [[14 × 100 ÷ 35 = 40]].', '[[35]] تلميذا تمثل [[100 %]] إذن [[14 × 100 ÷ 35 = 40]].', 'G'],
      ['Sur un plan à l’échelle [[1/250]], un terrain mesure [[6 cm]]. Quelle est sa vraie longueur, en mètres ?', 'على تصميم سلمه [[1/250]] طول قطعة أرضية [[6 cm]]. ما طولها الحقيقي بالمتر؟', ['[[1500]]', '[[41,7]]', '[[15]]'], 2, '[[6 × 250 = 1500 cm]], soit [[15 m]].', '[[6 × 250 = 1500 cm]] أي [[15 m]].', 'R'],
      ['Un cycliste parcourt [[27 km]] en [[45 min]]. Quelle est sa vitesse moyenne, en km/h ?', 'يقطع دراج [[27 km]] في [[45 min]]. ما سرعته المتوسطة بـ [[km/h]]؟', ['[[20,25]]', '[[36]]', '[[60]]'], 1, '[[45 min = 0,75 h]] et [[27 ÷ 0,75 = 36]].', '[[45 min = 0,75 h]] و [[27 ÷ 0,75 = 36]].', 'R'],
    ], bilan('prop', () => prop)),
  };
  /* ---- statistique ---- */
  const freres = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : 0, 1, 2, 3 frères, effectifs 4, 9, 5, 2" direction="ltr"><rect x="120" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="36" class="c">0</text><rect x="174" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="36" class="c">1</text><rect x="228" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="36" class="c">2</text><rect x="282" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="36" class="c">3</text><rect x="120" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="76" class="c">4</text><rect x="174" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="76" class="c">9</text><rect x="228" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="76" class="c">5</text><rect x="282" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="76" class="c">2</text><text x="60" y="36" class="c">frères</text><text x="60" y="76" class="c">effectif</text></svg>`;
  const cumul = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau des effectifs cumulés : 4, 13, 18, 20" direction="ltr"><rect x="120" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="36" class="c">0</text><rect x="174" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="36" class="c">1</text><rect x="228" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="36" class="c">2</text><rect x="282" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="36" class="c">3</text><rect x="120" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="76" class="c">4</text><rect x="174" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="76" class="c">13</text><rect x="228" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="76" class="c">18</text><rect x="282" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="76" class="c">20</text><text x="60" y="36" class="c">frères</text><text x="60" y="76" class="c">cumulé</text></svg>`;
  const batons = `<svg class="anim" viewBox="0 0 360 150" role="img" aria-label="Diagramme en bâtons des effectifs 4, 9, 5, 2" direction="ltr"><path d="M30 120H340" stroke="var(--ink)" stroke-width="3"/><rect x="60" y="76" width="34" height="44" fill="var(--x2)"/><text x="77" y="68" class="c">4</text><text x="77" y="142" class="c">0</text><rect x="135" y="21" width="34" height="99" fill="var(--x2)"/><text x="152" y="13" class="c">9</text><text x="152" y="142" class="c">1</text><rect x="210" y="65" width="34" height="55" fill="var(--x2)"/><text x="227" y="57" class="c">5</text><text x="227" y="142" class="c">2</text><rect x="285" y="98" width="34" height="22" fill="var(--x2)"/><text x="302" y="90" class="c">2</text><text x="302" y="142" class="c">3</text></svg>`;
  const livres = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : 1, 2, 3 livres, effectifs 5, 12, 8" direction="ltr"><rect x="120" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="36" class="c">1</text><rect x="174" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="36" class="c">2</text><rect x="228" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="36" class="c">3</text><rect x="120" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="76" class="c">5</text><rect x="174" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="76" class="c">12</text><rect x="228" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="76" class="c">8</text><text x="60" y="36" class="c">livres</text><text x="60" y="76" class="c">effectif</text></svg>`;
  const notes = `<svg class="anim" viewBox="0 0 360 100" role="img" aria-label="Tableau : notes 9, 11, 13, 15, effectifs 3, 7, 8, 2" direction="ltr"><rect x="120" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="36" class="c">9</text><rect x="174" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="36" class="c">11</text><rect x="228" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="36" class="c">13</text><rect x="282" y="10" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="36" class="c">15</text><rect x="120" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="147.0" y="76" class="c">3</text><rect x="174" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="201.0" y="76" class="c">7</text><rect x="228" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="255.0" y="76" class="c">8</text><rect x="282" y="50" width="54" height="40" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="309.0" y="76" class="c">2</text><text x="60" y="36" class="c">note</text><text x="60" y="76" class="c">effectif</text></svg>`;
  const stat = {
    scene: '', voix: 'voix/fawq.mp3?v=1',
    story: ['Cinq élèves, cinq notes. Peut-on avoir quatre élèves sur cinq au-dessus de la moyenne ? Change les notes et essaie.',
      'خمسة تلاميذ وخمس نقط. هل يمكن أن يكون أربعة من خمسة فوق المعدل؟ غيّر النقط وجرّب.'],
    goals: [['calculer un effectif cumulé', 'حساب الحصيص المتراكم'], ['calculer une fréquence', 'حساب التردد'], ['calculer une moyenne avec des effectifs', 'حساب المعدل باستعمال الحصيصات'], ['dire ce qu’une moyenne permet d’affirmer', 'معرفة ما يسمح المعدل بقوله']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { A: rat.names.A, 0: ['Après le défi', 'بعد التحدي'], 1: ['La classe en bâtons', 'القسم بالأعمدة'], R: rat.names.R, G: rat.names.G, 2: rat.names[2], 3: rat.names[3], 4: rat.names[4], B: rat.names.B },
    phases: rat.phases,
  };
  stat.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Combien font [[7 + 9 + 4]] ?', 'كم يساوي [[7 + 9 + 4]]؟', ['[[20]]', '[[16]]', '[[21]]'], 0, '[[7 + 9 = 16]], puis [[16 + 4 = 20]].', '[[7 + 9 = 16]] ثم [[16 + 4 = 20]].'],
      ['Combien font [[48 ÷ 4]] ?', 'كم يساوي [[48 ÷ 4]]؟', ['[[14]]', '[[12]]', '[[44]]'], 1, '[[4 × 12 = 48]].', '[[4 × 12 = 48]].'],
      ['Écris [[0,3]] en pourcentage.', 'اكتب [[0,3]] على شكل نسبة مئوية.', ['[[3 %]]', '[[0,3 %]]', '[[30 %]]'], 2, '[[0,3 = 30 ÷ 100]].', '[[0,3 = 30 ÷ 100]].'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Le défi t’attend.', 'أنت جاهز. التحدي في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['L’effectif', 'الحصيص', 'On a demandé à [[20]] élèves combien ils ont de frères. L’effectif d’une valeur est le nombre de fois où elle apparaît. L’effectif total est la somme des effectifs.', 'سألنا [[20]] تلميذاً عن عدد إخوتهم. حصيص قيمة هو عدد مرات ظهورها. الحصيص الإجمالي هو مجموع الحصيصات.', '4 + 9 + 5 + 2 = 20', freres],
        ['L’effectif cumulé', 'الحصيص المتراكم', 'On ajoute l’effectif d’une valeur à tous ceux des valeurs plus petites.', 'نضيف حصيص القيمة إلى حصيصات القيم الأصغر منها.', '4 + 9 = 13 ; 13 + 5 = 18 ; 18 + 2 = 20', cumul],
        ['La fréquence', 'التردد', 'C’est l’effectif divisé par l’effectif total. On l’écrit en décimal ou en pourcentage.', 'هو الحصيص مقسوماً على الحصيص الإجمالي. نكتبه عدداً عشرياً أو نسبة مئوية.', '9 ÷ 20 = 0,45 = 45 %'],
        ['La fréquence cumulée', 'التردد المتراكم', 'C’est l’effectif cumulé divisé par l’effectif total. La dernière vaut [[100 %]].', 'هو الحصيص المتراكم مقسوماً على الحصيص الإجمالي. الأخير يساوي [[100 %]].', '13 ÷ 20 = 65 %'],
        ['Les diagrammes', 'المبيانات', 'Diagramme en bâtons : la hauteur suit l’effectif. Diagramme circulaire : l’angle vaut la fréquence fois [[360°]].', 'المخطط بالقضبان: الارتفاع يتبع الحصيص. المخطط القطاعي: الزاوية تساوي التردد في [[360°]].', '0,45 × 360° = 162°', batons],
        ['La moyenne', 'المعدل الحسابي', 'On multiplie chaque valeur par son effectif, on additionne, puis on divise par l’effectif total. Donc le total vaut la moyenne fois l’effectif total.', 'نضرب كل قيمة في حصيصها ثم نجمع ونقسم على الحصيص الإجمالي. إذن المجموع هو المعدل في الحصيص الإجمالي.', '0 × 4 + 1 × 9 + 2 × 5 + 3 × 2 = 25 ; 25 ÷ 20 = 1,25 ; 1,25 × 20 = 25'],
      ],
      example: {
        q: ['Pointures : [[38]] ([[6]] élèves), [[39]] ([[10]] élèves), [[40]] ([[4]] élèves). Quelle est la moyenne ?', 'مقاسات الأحذية: [[38]] ([[6]] تلاميذ) و [[39]] ([[10]] تلاميذ) و [[40]] ([[4]] تلاميذ). ما المعدل؟'],
        lines: [
          ['6 + 10 + 4 = 20', 'L’effectif total.', 'الحصيص الإجمالي.'],
          ['38 × 6 + 39 × 10 + 40 × 4 = 778', 'Chaque pointure compte selon son effectif.', 'كل مقاس يحسب بحصيصه.'],
          ['778 ÷ 20 = 38,9', 'La moyenne n’est pas forcément une pointure.', 'المعدل ليس بالضرورة مقاساً.'],
        ],
      },
      close: ['Retour au défi : avec [[8, 11, 11, 11, 12]], la moyenne vaut [[53 ÷ 5 = 10,6]] et quatre notes sur cinq sont au-dessus. La moyenne ne coupe pas la classe en deux.', 'نعود إلى التحدي: مع [[8, 11, 11, 11, 12]] المعدل هو [[53 ÷ 5 = 10,6]] وأربع نقط من خمس فوقه. المعدل لا يقسم القسم إلى نصفين.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['On a demandé à des élèves combien de livres ils ont lus. On analyse le tableau, une étape à la fois.', 'سألنا تلاميذ عن عدد الكتب التي قرؤوها. نحلل الجدول خطوة بخطوة.'], [
      ['Étape 1 : quel est l’effectif total ?', 'الخطوة [[1]]: ما الحصيص الإجمالي؟', ['[[6]]', '[[25]]', '[[3]]'], 1, '[[5 + 12 + 8 = 25]].', '[[5 + 12 + 8 = 25]].'],
      ['Étape 2 : quel est l’effectif cumulé de la valeur [[2]] ?', 'الخطوة [[2]]: ما الحصيص المتراكم للقيمة [[2]]؟', ['[[17]]', '[[12]]', '[[20]]'], 0, '[[5 + 12 = 17]] élèves ont lu au plus [[2]] livres.', '[[5 + 12 = 17]] تلميذاً قرؤوا كتابين على الأكثر.'],
      ['Étape 3 : quelle est la fréquence de la valeur [[2]], en % ?', 'الخطوة [[3]]: ما تردد القيمة [[2]] بالمئة؟', ['[[12]]', '[[68]]', '[[48]]'], 2, '[[12 ÷ 25 = 0,48]], soit [[48 %]].', '[[12 ÷ 25 = 0,48]] أي [[48 %]].'],
      ['Étape 4 : combien de livres en moyenne ?', 'الخطوة [[4]]: ما معدل عدد الكتب؟', ['[[2]]', '[[2,12]]', '[[17,67]]'], 1, '[[5 + 24 + 24 = 53]] et [[53 ÷ 25 = 2,12]].', '[[5 + 24 + 24 = 53]] و [[53 ÷ 25 = 2,12]].'],
    ], () => bi('Total, cumul, fréquence, moyenne. À toi.', 'الإجمالي ثم المتراكم ثم التردد ثم المعدل. دورك.'), livres),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Quatre questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'أربعة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Quel est l’effectif cumulé de la note [[11]] ?', 'ما الحصيص المتراكم للنقطة [[11]]؟', ['[[7]]', '[[10]]', '[[18]]'], 1, '[[3 + 7 = 10]].', '[[3 + 7 = 10]].', 'R', notes],
      ['Quelle est la fréquence de la note [[13]], en % ?', 'ما تردد النقطة [[13]] بالمئة؟', ['[[40]]', '[[8]]', '[[13]]'], 0, '[[8 ÷ 20 = 0,4]], soit [[40 %]].', '[[8 ÷ 20 = 0,4]] أي [[40 %]].', 'G', notes],
      ['Quelle est la moyenne de ces notes ?', 'ما معدل هذه النقط؟', ['[[12]]', '[[59,5]]', '[[11,9]]'], 2, '[[27 + 77 + 104 + 30 = 238]] et [[238 ÷ 20 = 11,9]].', '[[238 ÷ 20 = 11,9]].', 'G', notes],
      ['La moyenne d’un contrôle est [[10]]. Qu’est-ce qui est toujours vrai ?', 'معدل فرض هو [[10]]. ما الصحيح دائماً؟', [['La moitié des élèves a plus de [[10]]', 'نصف التلاميذ لهم أكثر من [[10]]'], ['Au moins un élève a exactement [[10]]', 'تلميذ على الأقل له [[10]] بالضبط'], ['Le total des notes est [[10]] fois le nombre d’élèves', 'مجموع النقط يساوي [[10]] مرات عدد التلاميذ']], 2, 'Moyenne = total ÷ nombre, donc total = moyenne × nombre.', 'المعدل هو المجموع على العدد، إذن المجموع هو المعدل في العدد.', 'R'],
    ], bilan('stat', () => stat)),
  };
  /* ---- pyramides et cônes ---- */
  const pyram = `<svg class="anim" viewBox="0 0 360 170" role="img" aria-label="Pyramide à base carrée, sommet S et hauteur SH" direction="ltr"><path d="M70 140L230 140L290 100L180 16Z" stroke="var(--ink)" stroke-width="2.5" fill="none"/><path d="M230 140L180 16L70 140" stroke="var(--ink)" stroke-width="2.5" fill="none"/><path d="M70 140L130 100L290 100M130 100L180 16" stroke="var(--ink)" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/><path d="M180 16V120" stroke="var(--u)" stroke-width="3" stroke-dasharray="7 4"/><text x="180" y="12" class="c">S</text><text x="192" y="128" class="c">H</text></svg>`;
  const cone1 = `<svg class="anim" viewBox="0 0 360 170" role="img" aria-label="Cône obtenu en faisant tourner un triangle rectangle" direction="ltr"><path d="M100 130L180 16L260 130" stroke="var(--ink)" stroke-width="2.5" fill="none"/><ellipse cx="180" cy="130" rx="80" ry="22" stroke="var(--ink)" stroke-width="2.5" fill="none"/><path d="M180 16V130H260Z" fill="var(--x2)" opacity=".35"/><path d="M180 16V130H260" stroke="var(--u)" stroke-width="3" fill="none"/><text x="168" y="80" class="c">h</text><text x="218" y="124" class="c">r</text><text x="236" y="70" class="c">g</text></svg>`;
  const patron = `<svg class="anim" viewBox="0 0 360 200" role="img" aria-label="Patron d’une pyramide à base carrée : un carré et quatre triangles" direction="ltr"><g stroke="var(--ink)" stroke-width="2.5" fill="none"><path d="M140 60h80v80h-80Z"/><path d="M140 60L180 8L220 60M220 60L272 100L220 140M220 140L180 192L140 140M140 140L88 100L140 60"/></g></svg>`;
  const cone = {
    scene: '', voix: 'voix/qam.mp3?v=1',
    story: ['Un cône et un cylindre ont la même base et la même hauteur. Combien de cônes pleins faut-il pour remplir le cylindre ? Devine, puis verse.',
      'مخروط وأسطوانة لهما نفس القاعدة ونفس الارتفاع. كم مخروطاً مملوءاً يلزم لملء الأسطوانة؟ خمّن ثم صبّ.'],
    goals: [['reconnaître la pyramide, le cône et leurs éléments', 'التعرف على الهرم والمخروط وعناصرهما'], ['calculer le volume d’une pyramide', 'حساب حجم الهرم'], ['calculer le volume d’un cône', 'حساب حجم المخروط'], ['calculer une aire latérale', 'حساب المساحة الجانبية']],
    order: ['A', 0, 1, 'R', 'G', 2, 3, 4, 'B'],
    path: rat.path,
    names: { A: rat.names.A, 0: ['Après le défi', 'بعد التحدي'], 1: ['La pyramide et son prisme', 'الهرم وموشوره'], R: rat.names.R, G: rat.names.G, 2: rat.names[2], 3: rat.names[3], 4: rat.names[4], B: rat.names.B },
    phases: rat.phases,
  };
  cone.views = {
    A: quiz('A', 'Je me rappelle', 'أتذكر', ['Trois choses que tu connais déjà. Une erreur ici n’est pas grave : on te la rappelle.', 'ثلاثة أشياء تعرفها من قبل. الخطأ هنا عادي، وسنذكرك بها.'], [
      ['Quelle est l’aire d’un carré de côté [[7 cm]], en cm² ?', 'ما مساحة مربع ضلعه [[7 cm]]؟', ['[[28]]', '[[49]]', '[[14]]'], 1, '[[7 × 7 = 49]].', '[[7 × 7 = 49]].'],
      ['Quelle est l’aire d’un disque de rayon [[5 cm]], en cm² ?', 'ما مساحة قرص شعاعه [[5 cm]]؟', ['[[25 × π]]', '[[10 × π]]', '[[5 × π]]'], 0, 'Aire du disque : [[π × r × r]].', 'مساحة القرص: [[π × r × r]].'],
      ['Un triangle a une base de [[12 cm]] et une hauteur de [[5 cm]]. Son aire, en cm² ?', 'مثلث قاعدته [[12 cm]] وارتفاعه [[5 cm]]. ما مساحته؟', ['[[60]]', '[[17]]', '[[30]]'], 2, '[[12 × 5 ÷ 2 = 30]].', '[[12 × 5 ÷ 2 = 30]].'],
    ], (g, n) => `<p class="big">${g} / ${n}</p>${bi('Tu es prêt. Le défi t’attend.', 'أنت جاهز. التحدي في انتظارك.')}`),
    R: fiche('R', {
      cards: [
        ['La pyramide', 'الهرم', 'Une base qui est un polygone, des faces latérales triangulaires et un sommet. La hauteur est la distance du sommet au plan de la base.', 'قاعدة مضلعة وأوجه جانبية مثلثة ورأس. الارتفاع هو المسافة بين الرأس ومستوى القاعدة.', '', pyram],
        ['Le volume de la pyramide', 'حجم الهرم', 'On multiplie l’aire de la base B par la hauteur h, puis on prend le tiers.', 'نضرب مساحة القاعدة B في الارتفاع h ثم نأخذ الثلث.', 'V = {1/3} × B × h ; {1/3} × 36 × 10 = 120 cm³'],
        ['Le cône de révolution', 'المخروط الدوراني', 'On fait tourner un triangle rectangle autour d’un côté de l’angle droit. La base est un disque de rayon r. La génératrice g relie le sommet à un point du cercle.', 'ندير مثلثاً قائم الزاوية حول أحد ضلعي الزاوية القائمة. القاعدة قرص شعاعه r. المولد g يصل الرأس بنقطة من الدائرة.', '', cone1],
        ['Le volume du cône', 'حجم المخروط', 'La même règle que la pyramide, avec l’aire du disque.', 'نفس قاعدة الهرم مع مساحة القرص.', 'V = {1/3} × π × r × r × h ; {1/3} × π × 25 × 6 = 50 × π cm³'],
        ['Le patron et l’aire latérale', 'النشر والمساحة الجانبية', 'En dépliant une pyramide, on voit ses triangles. L’aire latérale est la somme de leurs aires, sans la base. Ici : côté de la base [[8 cm]], hauteur de chaque face [[5 cm]].', 'بنشر الهرم نرى مثلثاته. المساحة الجانبية هي مجموع مساحاتها دون القاعدة. هنا: ضلع القاعدة [[8 cm]] وارتفاع كل وجه [[5 cm]].', '4 × (8 × 5 ÷ 2) = 80 cm²', patron],
        ['L’aire latérale du cône', 'المساحة الجانبية للمخروط', 'Elle vaut π fois le rayon fois la génératrice g.', 'تساوي π في الشعاع في المولد g.', 'π × r × g ; π × 6 × 10 = 60 × π cm²'],
      ],
      example: {
        q: ['Une pyramide a une base carrée de côté [[5 cm]] et une hauteur de [[12 cm]]. Quel est son volume ?', 'هرم قاعدته مربع ضلعه [[5 cm]] وارتفاعه [[12 cm]]. ما حجمه؟'],
        lines: [
          ['B = 5 × 5 = 25 cm²', 'D’abord l’aire de la base.', 'أولاً مساحة القاعدة.'],
          ['25 × 12 = 300', 'Base fois hauteur.', 'القاعدة في الارتفاع.'],
          ['300 ÷ 3 = 100 cm³', 'On prend le tiers.', 'نأخذ الثلث.'],
        ],
      },
      close: ['Retour au défi : le cylindre vaut [[π × r × r × h]] et le cône en est le tiers. Il faut donc [[3]] cônes.', 'نعود إلى التحدي: حجم الأسطوانة [[π × r × r × h]] وحجم المخروط ثلثه. إذن يلزم [[3]] مخاريط.'],
    }),
    G: quiz('G', 'On le fait ensemble', 'نحله معاً', ['Un cône : rayon [[9 cm]], hauteur [[12 cm]], génératrice g de [[15 cm]]. On calcule, une étape à la fois.', 'مخروط: شعاعه [[9 cm]] وارتفاعه [[12 cm]] والمولد g طوله [[15 cm]]. نحسب خطوة بخطوة.'], [
      ['Étape 1 : quelle est l’aire de la base, en cm² ?', 'الخطوة [[1]]: ما مساحة القاعدة؟', ['[[18 × π]]', '[[81 × π]]', '[[9 × π]]'], 1, '[[π × 9 × 9 = 81 × π]].', '[[π × 9 × 9 = 81 × π]].'],
      ['Étape 2 : quel est le volume, en cm³ ?', 'الخطوة [[2]]: ما الحجم؟', ['[[972 × π]]', '[[405 × π]]', '[[324 × π]]'], 2, '[[81 × 12 ÷ 3 = 324]].', '[[81 × 12 ÷ 3 = 324]].'],
      ['Étape 3 : quel calcul donne l’aire latérale ?', 'الخطوة [[3]]: أي عملية تعطي المساحة الجانبية؟', ['[[π × 9 × 15]]', '[[π × 9 × 12]]', '[[π × 9 × 9]]'], 0, 'Pour l’aire latérale on prend la génératrice g, pas la hauteur.', 'نأخذ المولد g وليس الارتفاع.'],
      ['Étape 4 : quelle est l’aire latérale, en cm² ?', 'الخطوة [[4]]: كم المساحة الجانبية؟', ['[[108 × π]]', '[[135 × π]]', '[[216 × π]]'], 1, '[[9 × 15 = 135]].', '[[9 × 15 = 135]].'],
    ], () => bi('Base, volume avec h, aire latérale avec g. À toi.', 'القاعدة ثم الحجم بالارتفاع h ثم المساحة الجانبية بالمولد g. دورك.'), cone1),
    B: quiz('B', 'Je vérifie que je sais', 'أتحقق من تعلمي', ['Quatre questions, sans aide. Elles disent ce que tu sais et ce qu’il faut revoir.', 'أربعة أسئلة دون مساعدة، لتعرف ما تتقنه وما تراجعه.'], [
      ['Dans une pyramide, la hauteur est…', 'في الهرم، الارتفاع هو…', [['la longueur d’une arête latérale', 'طول حرف جانبي'], ['la distance du sommet au plan de la base', 'المسافة بين الرأس ومستوى القاعدة'], ['le côté de la base', 'ضلع القاعدة']], 1, 'Elle est perpendiculaire au plan de la base.', 'هو عمودي على مستوى القاعدة.', 'R'],
      ['Une pyramide a une base rectangulaire de [[6 cm]] sur [[4 cm]] et une hauteur de [[9 cm]]. Son volume, en cm³ ?', 'هرم قاعدته مستطيل بعداه [[6 cm]] و [[4 cm]] وارتفاعه [[9 cm]]. ما حجمه؟', ['[[216]]', '[[108]]', '[[72]]'], 2, '[[6 × 4 × 9 = 216]] puis [[216 ÷ 3 = 72]].', '[[216 ÷ 3 = 72]].', 'R'],
      ['Un cône a un rayon de [[4 cm]] et une hauteur de [[15 cm]]. Son volume, en cm³ ?', 'مخروط شعاعه [[4 cm]] وارتفاعه [[15 cm]]. ما حجمه؟', ['[[80 × π]]', '[[240 × π]]', '[[20 × π]]'], 0, '[[4 × 4 × 15 ÷ 3 = 80]].', '[[4 × 4 × 15 ÷ 3 = 80]].', 'G'],
      ['Un cône a un rayon de [[7 cm]] et sa génératrice g mesure [[10 cm]]. Son aire latérale, en cm² ?', 'مخروط شعاعه [[7 cm]] ومولده g طوله [[10 cm]]. ما مساحته الجانبية؟', ['[[49 × π]]', '[[70 × π]]', '[[140 × π]]'], 1, '[[π × 7 × 10 = 70 × π]].', '[[π × 7 × 10 = 70 × π]].', 'R'],
    ], bilan('cone', () => cone)),
  };
  return { home, data: { rat, add, mult, qop, mid, sym, drt, pw, cl, cer, py, cos, eq, tra, ord, prop, stat, cone } };
};
