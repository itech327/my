/* LESSON:BEGIN · SVT 3AC · Les échanges dans les alvéoles */
const LESSON = {
  meta: {
    kicker: 'SVT · 3e année collège · La respiration · Le concept en main',
    title: 'Ce que le sang gagne et perd dans les alvéoles',
    titleAr: 'ما يكسبه الدم وما يفقده في الأسناخ الرئوية',
    short: 'Échanges dans les alvéoles',
    classes: ['3APIC'],
    footer: 'Prototype « Le concept en main » pour taalim.men, hors production. Textes, valeurs et dessins originaux. Valeurs arrondies pour 100 mL de sang au repos ; elles varient selon les manuels. Non relu par un professeur de SVT.'
  },

  misconceptions: {
    sens: { fr: "Le sens est inversé : dans l'alvéole, le dioxygène passe de l'air vers le sang, et le dioxyde de carbone du sang vers l'air.", ar: 'الاتجاه معكوس: في السنخ ينتقل الأكسجين من الهواء إلى الدم، وثنائي أكسيد الكربون من الدم إلى الهواء.' },
    sang_vide: { fr: "Le sang ne se vide pas de son CO₂ : il en garde beaucoup (environ 48 mL pour 100 mL). Il en cède seulement une petite partie.", ar: 'الدم لا يفقد كل CO2: يبقى فيه الكثير، ويفقد جزءا صغيرا فقط.' },
    veine_vide: { fr: "Arrivé aux poumons, le sang n'est pas privé de dioxygène : il en contient encore environ 15 mL pour 100 mL.", ar: 'الدم الذي يصل إلى الرئتين ليس خاليا من الأكسجين: ما زال يحتوي على حوالي 15 mL في كل 100 mL.' },
    lieu: { fr: "Les bronches et la trachée conduisent l'air. Les échanges se font dans les alvéoles, à travers une paroi très fine collée aux capillaires.", ar: 'القصبات والرغامى تنقل الهواء فقط. التبادلات تتم في الأسناخ عبر جدار رقيق جدا ملتصق بالشعيرات الدموية.' },
    transforme: { fr: "Les poumons ne fabriquent pas de CO₂ à partir de O₂ : ils échangent. Ce sont les cellules des organes qui consomment O₂ et produisent CO₂.", ar: 'الرئتان لا تحولان O2 إلى CO2 بل تبادلان. الخلايا هي التي تستهلك O2 وتنتج CO2.' },
    paroi: { fr: "Plus la paroi est épaisse, moins les gaz la traversent vite : une paroi très fine est une condition de l'échange.", ar: 'كلما كان الجدار سميكا عبرته الغازات ببطء أكبر: رقة الجدار شرط للتبادل.' },
    valeur: { fr: "Tu as donné la quantité contenue dans le sang qui repart. Ce qui a été fixé, c'est la différence entre la sortie et l'entrée.", ar: 'أعطيت ما يحتويه الدم عند الخروج. الكمية المثبتة هي الفرق بين الخروج والدخول.' },
    somme: { fr: "On n'additionne pas l'entrée et la sortie : on calcule la différence.", ar: 'لا نجمع قيمتي الدخول والخروج، بل نحسب الفرق.' },
    litres: { fr: "Le débit est en litres : 1 L = 1000 mL, soit 10 fois 100 mL. Multiplie par 10 avant d'utiliser la valeur « pour 100 mL ».", ar: 'الصبيب باللتر: 1 L = 1000 mL أي 10 مرات 100 mL. اضرب في 10 قبل استعمال القيمة «لكل 100 mL».' },
    par100: { fr: "La valeur est donnée pour 100 mL de sang, pas pour 1 mL : il faut diviser par 100.", ar: 'القيمة معطاة لكل 100 mL من الدم وليس لكل 1 mL: يجب القسمة على 100.' }
  },

  hook: {
    title: 'Moins d’une seconde pour changer de couleur',
    audio: 'audio/svt-3ac-alveoles-question.mp3',
    audioText: 'الدم اللي كيوصل للرئة لونو أحمر غامق، واللي كيخرج منها أحمر فاتح. وكيدوز فواحد العرق رقيق كتر من الشعرة، فأقل من ثانية. شنو اللي ربح الدم فهاد الثانية، وشنو اللي خسر؟ واش كيخرج بلا حتى شي ثنائي أكسيد الكاربون؟ دير التوقع ديالك.',
    svg: `<svg class="fig" viewBox="0 0 640 210" role="img" aria-label="Du sang rouge sombre entre sous une alvéole et ressort rouge vif">
      <path class="ink" fill="var(--card)" d="M220 120 C200 40 300 20 330 40 C370 10 450 40 430 110 Z"/>
      <path class="ink" d="M300 40 C290 20 260 8 230 6" style="stroke-width:2"/>
      <text x="330" y="85" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--ink)">alvéole</text>
      <path d="M40 150 C200 150 220 125 330 125 S470 150 600 150" fill="none" stroke="#7a2140" stroke-width="16" stroke-linecap="round" opacity=".35"/>
      <circle cx="90" cy="150" r="11" fill="#6b1f3a"/><circle cx="560" cy="150" r="11" fill="#e0322a"/>
      <text x="90" y="190" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="17" fill="var(--ink)">rouge sombre</text>
      <text x="560" y="190" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="17" fill="var(--heat-text)">rouge vif</text>
      <text x="330" y="190" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--glow-text)">gagné ? perdu ?</text></svg>`,
    text: "Le sang qui arrive aux poumons est rouge sombre. Celui qui en repart est rouge vif. Entre les deux, il a longé une alvéole dans un vaisseau plus fin qu'un cheveu, en moins d'une seconde.\nQu'a-t-il gagné, qu'a-t-il perdu ? Repart-il sans aucun dioxyde de carbone ?",
    ar: 'الدم الذي يصل إلى الرئتين أحمر داكن، والذي يغادرها أحمر فاتح. بينهما مرّ بجانب سنخ رئوي في وعاء أرق من شعرة، في أقل من ثانية.\nماذا ربح وماذا فقد؟ وهل يخرج بدون أي ثنائي أكسيد الكربون؟'
  },

  predict: [
    { q: "Comparé au sang qui arrive aux poumons, le sang qui en repart contient :", ar: 'مقارنة بالدم الذي يصل إلى الرئتين، الدم الذي يغادرها يحتوي على:',
      options: [['plus de O₂ et moins de CO₂', ''], ['moins de O₂ et plus de CO₂', 'sens'], ['plus de O₂ et plus du tout de CO₂', 'sang_vide']] },
    { q: "Le sang qui arrive aux poumons contient-il du dioxygène ?", ar: 'هل يحتوي الدم الذي يصل إلى الرئتين على الأكسجين؟',
      options: [['oui, encore environ 15 mL pour 100 mL', ''], ['non, les organes ont tout pris', 'veine_vide'], ['oui, plus que le sang qui repart', 'sens']] }
  ],

  experiment: {
    title: 'Un globule rouge le long d’une alvéole',
    intro: "Déplace le globule rouge dans le capillaire, de l'entrée (à gauche) à la sortie (à droite), ou fais circuler le sang. Les quantités de gaz sont données pour 100 mL de sang.",
    introAr: 'حرّك الكرية الحمراء في الشعيرة الدموية، من المدخل (يساراً) إلى المخرج (يميناً)، أو اجعل الدم يدور. كميات الغازات معطاة لكل 100 mL من الدم.',
    html: `<svg class="fig" viewBox="0 0 640 300" role="img" aria-label="Alvéole pulmonaire et capillaire sanguin ; un globule rouge le parcourt">
      <path class="ink" d="M262 70 C250 40 220 20 170 14" style="stroke-width:22;stroke:var(--line);fill:none;stroke-linecap:round"/>
      <path class="ink" d="M262 70 C250 40 220 20 170 14" style="fill:none;stroke-width:1.5"/>
      <text x="168" y="44" text-anchor="end" font-family="Kalam" font-weight="700" font-size="18" fill="var(--soft)">bronchiole</text>
      <path id="sac" d="M150 190 C120 120 190 58 262 70 C300 40 400 40 450 80 C520 70 545 150 500 190 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      <text x="330" y="112" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="22" fill="var(--ink)">air de l'alvéole</text>
      <text x="330" y="140" text-anchor="middle" font-size="16" fill="var(--soft)">riche en O₂, pauvre en CO₂</text>
      <path id="wall" d="M150 190 L500 190" stroke="var(--ink)" stroke-width="2" fill="none"/>
      <g id="cap"></g>
      <text x="40" y="266" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">entrée</text>
      <text x="600" y="266" text-anchor="end" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">sortie</text>
      <text x="330" y="292" text-anchor="middle" font-size="16" fill="var(--soft)">capillaire sanguin, le sang circule →</text>
      <g id="flux"><text id="fo" font-family="Kalam" font-weight="700" font-size="24" fill="var(--blue)" text-anchor="middle">O₂ ↓</text><text id="fc" font-family="Kalam" font-weight="700" font-size="24" fill="var(--heat-text)" text-anchor="middle">CO₂ ↑</text></g>
      <ellipse id="gr" rx="15" ry="9" stroke="var(--ink)" stroke-width="1.2"/></svg>
    <div class="readout">
      <div class="card"><small>Dioxygène (mL / 100 mL)</small><b id="xo" style="color:var(--blue)"></b></div>
      <div class="card"><small>Dioxyde de carbone (mL / 100 mL)</small><b id="xc" style="color:var(--heat-text)"></b></div>
      <div class="card"><small>Couleur du sang</small><b id="xk"></b></div>
      <div class="card"><small>Paroi</small><b id="xe"></b></div></div>
    <div class="ctl">
      <div><label for="U">Position du globule <span id="Uo"></span></label><input id="U" type="range" min="0" max="100" step="5" value="50"></div>
      <div><label for="E">Épaisseur de la paroi (APPRO) <span id="Eo"></span></label><input id="E" type="range" min="1" max="4" step="1" value="1"></div></div>
    <div class="row"><button class="b primary" id="go">Faire circuler le sang</button></div>`,
    missions: [
      { id: 'entree', text: "Paroi normale : place le globule à l'entrée du capillaire et note ses quantités de O₂ et de CO₂.", ar: 'جدار عادي: ضع الكرية عند مدخل الشعيرة وسجّل كميتي O₂ و CO₂.' },
      { id: 'sortie', text: 'Paroi normale : place-le à la sortie. Qu’a-t-il gagné, qu’a-t-il perdu ? Garde-t-il du CO₂ ?', ar: 'جدار عادي: ضعها عند المخرج. ماذا اكتسبت، وماذا فقدت؟ هل تحتفظ بـ CO₂؟' },
      { id: 'paroi', text: 'Rends la paroi 3 ou 4 fois plus épaisse et regarde ce que contient le sang à la sortie.', ar: 'اجعل الجدار أسمك بـ 3 أو 4 مرات وانظر إلى ما يحتويه الدم عند المخرج.' }
    ],
    required: ['entree', 'sortie'],
    note: "Modèle simplifié, recalculé à chaque mouvement : O₂ = 15 + 5 × (1 − e^(−6u/p)) et CO₂ = 52 − 4 × (1 − e^(−6u/p)), où s est la part de l'alvéole déjà longée (0 avant l'alvéole, 1 après) et p l'épaisseur relative de la paroi. Hors de l'alvéole, rien ne change. Les gaz passent tant que l'air de l'alvéole et le sang ne sont pas au même niveau.",
    mount(root, api) {
      const $ = s => root.querySelector(s), nf = api.nf;
      const O2 = (u, p) => 15 + 5 * (1 - Math.exp(-6 * u / p)), CO2 = (u, p) => 52 - 4 * (1 - Math.exp(-6 * u / p));
      // capillary centre line: cubic Bézier under the alveolus
      const P = [[40, 235], [200, 235], [200, 205], [330, 205]], Q = [[330, 205], [460, 205], [460, 235], [600, 235]];
      const bz = (A, t) => { const m = 1 - t; return [0, 1].map(k => m * m * m * A[0][k] + 3 * m * m * t * A[1][k] + 3 * m * t * t * A[2][k] + t * t * t * A[3][k]); };
      const at = u => u < .5 ? bz(P, u * 2) : bz(Q, u * 2 - 1);
      const col = o => { const t = Math.max(0, Math.min(1, (o - 15) / 5)), a = [107, 31, 58], b = [224, 50, 42]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`; };
      const sx = x => Math.max(0, Math.min(1, (x - 150) / 350)); // contact with the alveolus: x = 150 to 500
      const S = u => sx(at(u)[0]);
      const N = 30;
      $('#cap').innerHTML = Array.from({ length: N }, (_, i) => { const [x1, y1] = at(i / N), [x2, y2] = at((i + 1) / N); return `<line id="s${i}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="28" stroke-linecap="butt" opacity=".6"/>`; }).join('');
      let anim = null;
      const show = () => {
        const u = +$('#U').value / 100, p = +$('#E').value, s = S(u), o = O2(s, p), c = CO2(s, p);
        for (let i = 0; i < N; i++) $('#s' + i).setAttribute('stroke', col(O2(S((i + .5) / N), p)));
        $('#wall').setAttribute('stroke-width', 2 + (p - 1) * 3);
        const [x, y] = at(u); const g = $('#gr'); g.setAttribute('cx', x.toFixed(1)); g.setAttribute('cy', y.toFixed(1)); g.setAttribute('fill', col(o));
        const left = (20 - o) / 5; // how much the blood still lacks: drives the flux arrows
        $('#fo').setAttribute('x', x - 34); $('#fo').setAttribute('y', 176); $('#fc').setAttribute('x', x + 40); $('#fc').setAttribute('y', 176);
        $('#flux').setAttribute('opacity', s <= 0 || s >= 1 ? '0' : (0.15 + 0.85 * Math.min(1, left * 1.4)).toFixed(2));
        $('#xo').textContent = nf(o, 1); $('#xc').textContent = nf(c, 1);
        $('#xk').textContent = o < 16.5 ? 'rouge sombre' : o < 19.5 ? 'rouge' : 'rouge vif';
        $('#xe').textContent = p === 1 ? 'fine (normale)' : p + ' fois plus épaisse';
        $('#Uo').textContent = '= ' + Math.round(u * 100) + ' %'; $('#Eo').textContent = '= × ' + p;
        if (p === 1 && u <= .05) api.done('entree');
        if (p === 1 && u >= .95) api.done('sortie');
        if (p >= 3 && u >= .95) api.done('paroi');
      };
      $('#U').addEventListener('input', () => { if (anim) { cancelAnimationFrame(anim); anim = null; } show(); });
      $('#E').addEventListener('input', show);
      $('#go').addEventListener('click', () => {
        if (anim) cancelAnimationFrame(anim);
        if (api.reduce) { $('#U').value = 100; show(); return; }
        const t0 = performance.now();
        const step = now => { const k = Math.min(1, (now - t0) / 4000); $('#U').value = Math.round(k * 20) * 5; show(); anim = k < 1 ? requestAnimationFrame(step) : null; };
        $('#U').value = 0; show(); anim = requestAnimationFrame(step);
      });
      show();
    }
  },

  rule: {
    audio: 'audio/svt-3ac-alveoles-regle.mp3',
    audioText: 'القاعدة هي: الدم اللي كيوصل للرئة فيه تقريبا خمستاش ميليلتر ديال الأوكسجين فكل مية ميليلتر، وكيخرج وفيه عشرين. وثنائي أكسيد الكاربون كينقص من اتنين وخمسين لتمنية وربعين، يعني الدم كيبقى فيه بزاف منو. هاد التبادل كيوقع فالحويصلات الرئوية، حيت الجدار ديالها رقيق بزاف ولاصق فالشعيرات الدموية. والرئة ما كتصنعش ثنائي أكسيد الكاربون، الخلايا هوما اللي كيصنعوه.',
    blocks: [
      { formula: 'O₂ : 15 → 20 mL pour 100 mL', text: "En longeant une alvéole, le sang gagne du dioxygène. Le sang qui arrive aux poumons (sang « veineux ») en contient déjà un peu ; celui qui repart (sang « artériel ») en est riche, il est rouge vif.", ar: 'عند مروره بجانب السنخ، يكسب الدم الأكسجين: الدم الوريدي يحتوي على قليل منه، والدم الشرياني غني به.' },
      { formula: 'CO₂ : 52 → 48 mL pour 100 mL', text: "Le sang perd une partie de son dioxyde de carbone, qui passe dans l'air de l'alvéole et sera expiré. Il en garde la plus grande partie.", ar: 'يفقد الدم جزءا من ثنائي أكسيد الكربون الذي ينتقل إلى هواء السنخ ثم يُزفر، ويحتفظ بأغلبه.' },
      { formula: 'paroi très fine + capillaires', text: "Ces échanges se font dans les alvéoles pulmonaires : leur paroi très fine est collée à un réseau de capillaires. Les poumons échangent les gaz ; ce sont les cellules des organes qui consomment O₂ et produisent CO₂.", ar: 'تتم هذه التبادلات في الأسناخ الرئوية لأن جدارها رقيق جدا وملتصق بشبكة من الشعيرات الدموية.' }
    ],
    seen: "à l'entrée, le globule porte 15 mL de O₂ et 52 mL de CO₂ pour 100 mL de sang ; à la sortie, 20 mL de O₂ et 48 mL de CO₂. Rien ne change avant et après l'alvéole ; l'essentiel se passe sous le premier tiers de l'alvéole. Avec une paroi 4 fois plus épaisse, le sang ressort avec moins de 19 mL de O₂."
  },

  proof: {
    title: 'Pourquoi les gaz vont-ils dans ce sens, et pourquoi ça s’arrête ?',
    html: `<p>Un gaz passe toujours de l'endroit où il est le plus abondant vers celui où il l'est le moins : c'est la <b>diffusion</b>. L'air de l'alvéole est plus riche en O₂ que le sang qui arrive : O₂ passe donc dans le sang. Le sang qui arrive est plus riche en CO₂ que l'air de l'alvéole : CO₂ passe dans l'air.</p>
      <p>Au fil du capillaire, le sang se rapproche de l'air de l'alvéole. Quand ils sont presque au même niveau, plus rien ne passe : c'est pour cela que les valeurs ne bougent presque plus après le premier tiers de l'alvéole.</p>
      <p>Une paroi épaisse ralentit la diffusion : le sang n'a pas le temps de se charger avant la sortie. D'où l'importance d'une paroi très fine et d'une très grande surface d'alvéoles.</p>`,
    ar: 'ينتقل الغاز دائما من حيث يكون أوفر إلى حيث يكون أقل: هذا هو الانتشار. هواء السنخ أغنى بالأكسجين من الدم الوارد فينتقل O2 إلى الدم، والدم الوارد أغنى بـ CO2 فينتقل إلى الهواء. وحين يتقارب الدم والهواء يتوقف التبادل. والجدار السميك يبطئ الانتشار.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) { const a = R.pick([14, 15, 16]), b = R.pick([19, 20, 21]);
        return { q: `100 mL de sang arrivent aux poumons avec ${a} mL de dioxygène et en repartent avec ${b} mL.\nCombien de mL de dioxygène ces 100 mL de sang ont-ils fixés ?`, ar: `100 mL من الدم تصل إلى الرئتين بـ ${a} mL من ثنائي الأكسجين وتغادرهما بـ ${b} mL.\nكم mL من ثنائي الأكسجين ثبّتت هذه 100 mL من الدم؟`, unit: 'mL', ans: b - a, digits: 0,
          traps: [[b, 'valeur'], [a + b, 'somme'], [a - b, 'sens']] }; } },
      { label: 'Niveau 2', make(R) { const V = R.int(4, 8), d = R.pick([4, 5, 6]);
        return { q: `Au repos, ${V} L de sang traversent les poumons chaque minute. Chaque 100 mL de ce sang y fixe ${d} mL de dioxygène.\nQuel volume de dioxygène le sang fixe-t-il en une minute ?`, ar: `في الراحة، تعبر ${V} L من الدم الرئتين كل دقيقة. وكل 100 mL من هذا الدم تثبّت فيهما ${d} mL من ثنائي الأكسجين.\nما حجم ثنائي الأكسجين الذي يثبّته الدم في دقيقة واحدة؟`, unit: 'mL', ans: V * 10 * d, digits: 0,
          traps: [[V * d, 'litres'], [V * 1000 * d, 'par100']] }; } },
      { label: 'Niveau 3', make(R) { const V = R.int(4, 8), c1 = R.pick([52, 53, 54]), c2 = R.pick([47, 48, 49]);
        return { q: `${V} L de sang traversent les poumons chaque minute. Ils arrivent avec ${c1} mL de CO₂ pour 100 mL de sang et repartent avec ${c2} mL pour 100 mL.\nQuel volume de CO₂ passe dans l'air des alvéoles en une minute ?`, ar: `${V} L من الدم تعبر الرئتين كل دقيقة. تصل بـ ${c1} mL من CO₂ لكل 100 mL من الدم وتغادر بـ ${c2} mL لكل 100 mL.\nما حجم CO₂ الذي يمر إلى هواء الأسناخ في دقيقة واحدة؟`, unit: 'mL', ans: V * 10 * (c1 - c2), digits: 0,
          traps: [[V * (c1 - c2), 'litres'], [V * 10 * c2, 'valeur'], [V * 10 * (c1 + c2), 'somme']] }; } }
    ]
  },

  check: [
    { q: "Où le sang échange-t-il ses gaz avec l'air ?", ar: 'أين يتبادل الدم غازاته مع الهواء؟',
      options: [['dans les alvéoles pulmonaires', ''], ['dans la trachée et les bronches', 'lieu'], ['dans les poumons, qui transforment O₂ en CO₂', 'transforme']] },
    { q: "Pour 100 mL, le sang qui repart des poumons contient environ :", ar: 'لكل 100 mL، يحتوي الدم الذي يغادر الرئتين تقريبا على:',
      options: [['20 mL de O₂ et 48 mL de CO₂', ''], ['20 mL de O₂ et 0 mL de CO₂', 'sang_vide'], ['15 mL de O₂ et 52 mL de CO₂', 'sens']] },
    { q: "Chez une personne dont la paroi des alvéoles s'est épaissie, le sang qui repart des poumons contient :", ar: 'عند شخص أصبح جدار أسناخه سميكا، يحتوي الدم الذي يغادر الرئتين على:',
      options: [['moins de O₂ que la normale', ''], ['plus de O₂, car la paroi le retient mieux', 'paroi'], ['autant de O₂ : la paroi ne joue aucun rôle', 'paroi']] }
  ]
};
/* LESSON:END */
