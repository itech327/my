/* Les puissances : générateurs purs (testés par node) puis les six stations. */
const PWG = (() => {
  const M = '−', n = v => String(v).replace('-', M);
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pw = (a, e) => `${a}<sup>${n(e)}</sup>`;
  const RULE = {
    prod: ['Même base : on additionne les exposants.', 'نفس الأساس: نجمع الأسس.'],
    quot: ['Même base : exposant du haut moins exposant du bas.', 'نفس الأساس: أس البسط ناقص أس المقام.'],
    pow: ['Puissance d’une puissance : on multiplie les exposants.', 'قوة القوة: نضرب الأسس.'],
    base: ['Même exposant : on multiplie les bases, l’exposant ne change pas.', 'نفس الأس: نضرب الأساسين والأس لا يتغير.'],
    neg: ['Un exposant négatif donne l’inverse : a⁻ⁿ = 1 / aⁿ. Calcule aⁿ : c’est le dénominateur.', 'الأس السالب يعطي المقلوب: [[a⁻ⁿ = 1 / aⁿ]]. احسب [[aⁿ]]: إنه المقام.'],
    sci: ['Compte de combien de rangs la virgule se déplace ; un nombre plus petit que 1 a un exposant négatif.', 'عُدّ مراتب انتقال الفاصلة؛ العدد الأصغر من 1 أسه سالب.'],
  };
  const make = (rule, kind, q, ans, sol, lhs, rhs, traps) => {
    const seen = new Set([sol]);
    return { kind, q, ans, sol, lhs, rhs, msg: RULE[rule], traps: traps.filter(v => Number.isInteger(v) && !seen.has(v) && seen.add(v)) };
  };
  const G = {
    prod(r) { const a = int(r, 2, 7), m = int(r, 2, 6), k = int(r, 2, 6);
      return make('prod', 'Un produit', `${pw(a, m)} × ${pw(a, k)}`, [`${a}`, '', 1], m + k, a ** m * a ** k, v => a ** v, [m * k, m - k]); },
    quot(r) { const a = int(r, 2, 7), m = int(r, 2, 7); let k = int(r, 2, 7); if (k === m) k = m === 7 ? 2 : m + 1;
      return make('quot', 'Un quotient', `${pw(a, m)} ÷ ${pw(a, k)}`, [`${a}`, '', 1], m - k, a ** m / a ** k, v => a ** v, [m + k, k - m, m / k]); },
    pow(r) { const a = int(r, 2, 5), m = int(r, 2, 4), k = int(r, 2, 4);
      return make('pow', 'Puissance d’une puissance', `(${pw(a, m)})<sup>${k}</sup>`, [`${a}`, '', 1], m * k, (a ** m) ** k, v => a ** v, [m + k, m ** k]); },
    base(r) { const a = int(r, 2, 6), b = int(r, 2, 6), e = int(r, 2, 5);
      return make('base', 'Même exposant', `${pw(a, e)} × ${pw(b, e)}`, ['', `<sup>${e}</sup>`, 0], a * b, a ** e * b ** e, v => v ** e, [a + b]); },
    neg(r) { const a = int(r, 2, 5), e = int(r, 2, 3);
      return make('neg', 'Exposant négatif', pw(a, -e), ['1 /', '', 0], a ** e, a ** -e, v => 1 / v, [a * e, -(a ** e)]); },
    sci(r) { const d = int(r, 11, 99), small = r() < .5, e = int(r, 2, 6) * (small ? -1 : 1);
      const digits = String(d), x = d / 10;
      const written = e < 0 ? '0,' + '0'.repeat(-e - 1) + digits.replace(/0$/, '') : String(Math.round(x * 10 ** e)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return make('sci', 'Écriture scientifique', written, [`${String(x).replace('.', ',')} × 10`, '', 1], e, Number(written.replace(/ /g, '').replace(',', '.')), v => x * 10 ** v, [-e, e + 1, e - 1]); },
  };
  const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.abs(a);
  return { G, n, close, ORDER: ['prod', 'quot', 'pow', 'neg', 'base', 'sci', 'quot', 'sci'] };
})();
if (typeof module !== 'undefined') module.exports = PWG;

if (typeof window !== 'undefined') window.PW = ({ $, $$, both, toast, finish, pic, spark }) => {
  const n = PWG.n;
  const bi = (f, a) => `<p>${f}</p><p class="ar">${a}</p>`;
  const ltr = s => `<bdi dir="ltr">${s}</bdi>`;
  const fr = v => v.toLocaleString('fr-FR', { maximumFractionDigits: v < 1 ? 4 : v < 100 ? 1 : 0 });
  const voix = (id, text) => `<div class="voix"><button type="button" data-voix="${id}">▶ <span class="ar keep">سمع التحدي</span></button><p class="ar keep" lang="ar">${text}</p><audio preload="none" src="voix/${id}.mp3?v=1"></audio></div>`;
  const opts = list => `<div class="opts">${list.map((o, i) => `<button type="button" data-o="${i}">${o}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  const quiz = (el, Q, title, done) => {
    let k = 0;
    const next = () => {
      if (k === Q.length) return done();
      const [ask, askAr, choices, good, why, whyAr, hint = 'Écris les facteurs un par un, puis compte.', hintAr = 'اكتب العوامل واحداً واحداً ثم عُدّها.'] = Q[k];
      el.innerHTML = `<p>${k + 1} / ${Q.length} · ${ask}</p><p class="ar">${askAr}</p>${opts(choices.map(ltr))}`;
      $$('[data-o]', el).forEach(b => b.onclick = () => {
        if (+b.dataset.o !== good) { b.disabled = true; $('#fb', el).innerHTML = `<div class="why no">${bi(hint, hintAr)}</div>`; return; }
        $$('[data-o]', el).forEach(x => x.disabled = true);
        $('#fb', el).innerHTML = `<div class="why">${bi(why, whyAr)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', el).onclick = () => { k++; next(); };
      });
    };
    next();
  };

  function pli(el) {
    el.innerHTML = `<h2>La feuille pliée</h2><p class="ar">الورقة المطوية</p>
      ${voix('pli', 'ورقة رقيقة، عشر ديال الميليمتر. لو قدرنا نطويوها جوج وأربعين مرة، فين غيوصل السمك ديالها؟ للسقف؟ للسحاب؟ ولا للقمر؟')}
      ${bi('Une feuille de 0,1 mm. Imagine qu’on puisse la plier 42 fois : jusqu’où monte son épaisseur ? Donne ton estimation.', 'ورقة سمكها 0,1 مم. تخيّل أننا طويناها 42 مرة: إلى أين يصل سمكها؟ أعط تقديرك.')}
      ${opts(['Le plafond · السقف', 'Les nuages · السحاب', 'La Lune · القمر'])}<div id="lab" hidden>
      <label class="sl">plis <input type="range" id="p" min="0" max="42" value="0"><b id="vp">0</b></label>
      <div class="eq" id="v" aria-live="polite"></div><div class="bar" aria-hidden="true"><i id="h" style="width:0"></i></div><p id="cmp"></p></div>`;
    $$('[data-voix]', el).forEach(b => b.onclick = () => { const a = b.parentElement.querySelector('audio'); a.currentTime = 0; a.play().catch(() => toast('Audio indisponible')); });
    let guess = null;
    $$('[data-o]', el).forEach(b => b.onclick = () => {
      guess = +b.dataset.o; $$('[data-o]', el).forEach(x => { x.disabled = true; x.setAttribute('aria-pressed', String(x === b)); });
      $('#lab', el).hidden = false; $('#fb', el).innerHTML = bi('Maintenant plie : chaque pli double l’épaisseur.', 'الآن اطوِ: كل طية تضاعف السمك.');
    });
    $('#p', el).oninput = e => {
      const p = +e.target.value, m = 1e-4 * 2 ** p;
      $('#vp', el).textContent = p;
      $('#v', el).innerHTML = ltr(`0,1 mm × 2<sup>${p}</sup> = ${m < .01 ? fr(m * 1000) + ' mm' : m < 1 ? fr(m * 100) + ' cm' : m < 1000 ? fr(m) + ' m' : fr(m / 1000) + ' km'}`);
      $('#h', el).style.width = p / 42 * 100 + '%';
      $('#cmp', el).textContent = m >= 3.84e8 ? 'Plus loin que la Lune (environ 384 000 km) !' : m >= 1e7 ? 'Plus que le diamètre de la Terre.' : m >= 4167 ? 'Plus haut que le Toubkal.' : m >= 3 ? 'Plus haut qu’un plafond.' : m >= .01 ? 'Comme un livre, puis une table.' : 'Encore tout mince.';
      if (p === 42) { $('#fb', el).innerHTML = `<div class="why">${bi(`${guess === 2 ? 'Ton estimation était juste.' : 'La réponse : la Lune.'} 2<sup>42</sup> dépasse 4 000 milliards. En vrai, aucune feuille ne se plie autant : c’est un calcul.`, `${guess === 2 ? 'تقديرك صحيح.' : 'الجواب: القمر.'} في الواقع لا يمكن طي ورقة هذا العدد من المرات: هذا حساب فقط.`)}</div>`; finish(0); }
    };
  }

  function facteurs(el) {
    el.innerHTML = `<h2>Compter les facteurs</h2><p class="ar">عدّ العوامل</p>${bi('Règle les curseurs et compte les jetons : la règle apparaît toute seule.', 'حرّك المؤشرين وعُدّ القطع: ستظهر القاعدة وحدها.')}
      <label class="sl">m <input type="range" id="m" min="1" max="5" value="3"><b id="vm"></b></label><label class="sl">n <input type="range" id="k" min="1" max="5" value="2"><b id="vk"></b></label>
      <div class="eq" id="t"></div><div class="tiles" id="chips" aria-hidden="true"></div><div id="ask"></div>`;
    const chips = (c, cls) => `<span class="${cls}">2</span>`.repeat(c);
    const draw = () => {
      const m = +$('#m', el).value, k = +$('#k', el).value;
      $('#vm', el).textContent = m; $('#vk', el).textContent = k;
      $('#t', el).innerHTML = ltr(`2<sup>${m}</sup> × 2<sup>${k}</sup> = 2<sup>${m + k}</sup> = ${2 ** (m + k)}`);
      $('#chips', el).innerHTML = chips(m, 'tx') + chips(k, 'tx alt');
    };
    $$('input', el).forEach(i => i.oninput = draw); draw();
    quiz($('#ask', el), [
      ['Complète : 5<sup>4</sup> × 5<sup>3</sup>', 'أكمل', ['5<sup>12</sup>', '5<sup>7</sup>', '25<sup>7</sup>'], 1, '4 facteurs puis 3 facteurs : 7 facteurs 5.', '4 عوامل ثم 3: المجموع 7.'],
      ['Complète : 3<sup>6</sup> ÷ 3<sup>2</sup>', 'أكمل', ['3<sup>4</sup>', '3<sup>3</sup>', '3<sup>8</sup>'], 0, '6 facteurs en haut, 2 en bas qui se simplifient : il en reste 4.', '6 عوامل نختزل منها 2 فتبقى 4.'],
      ['Complète : (7<sup>2</sup>)<sup>3</sup>', 'أكمل', ['7<sup>5</sup>', '7<sup>8</sup>', '7<sup>6</sup>'], 2, '3 paquets de 2 facteurs : 6 facteurs.', '3 مجموعات في كل منها عاملان.'],
    ], '', () => { $('#ask', el).innerHTML = `<div class="panel lines"><div>${ltr('a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>')}</div><div>${ltr('a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>')}</div><div>${ltr('(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>')}</div></div><p class="ar">مع a عدد غير منعدم.</p>`; finish(1); });
  }

  function escalier(el) {
    let e = 3;
    el.innerHTML = `<h2>L’escalier vers le bas</h2><p class="ar">النزول في الدرج</p>${bi('À chaque marche on divise par 2. Que devient l’exposant ?', 'في كل درجة نقسم على 2. ماذا يصير الأس؟')}
      <div class="lines" id="st"></div><div class="row"><button class="primary" type="button" id="down">Descendre : ÷ 2</button></div><div id="ask"></div>`;
    const val = x => x >= 0 ? String(2 ** x) : `1/${2 ** -x}`;
    const step = () => $('#st', el).insertAdjacentHTML('beforeend', `<div>${ltr(`2<sup>${n(e)}</sup> = ${val(e)}`)}</div>`);
    step();
    $('#down', el).onclick = () => {
      e--; step(); if (e > -3) return;
      $('#down', el).hidden = true;
      quiz($('#ask', el), [
        ['Que vaut 5<sup>0</sup> ?', 'كم يساوي؟', ['0', '5', '1'], 2, 'Une marche sous 5<sup>1</sup> : 5 ÷ 5 = 1.', 'درجة تحت الأس 1: خمسة على خمسة.', 'Regarde l’escalier : que vaut 2<sup>0</sup> ? Fais pareil avec 5.', 'انظر إلى الدرج: كم يساوي <bdi dir="ltr">2<sup>0</sup></bdi>؟ افعل نفس الشيء مع 5.'],
        ['Que vaut 10<sup>−2</sup> ?', 'كم يساوي؟', ['0,01', '−100', '−20'], 0, 'C’est 1/100. Un exposant négatif ne rend pas le nombre négatif.', 'الأس السالب لا يجعل العدد سالباً.', 'Descends l’escalier depuis 10<sup>0</sup> = 1 : à chaque marche, on divise par 10.', 'انزل الدرج من <bdi dir="ltr">10<sup>0</sup> = 1</bdi>: في كل درجة نقسم على 10.'],
        ['Que vaut (−3)<sup>2</sup> ?', 'انتبه للقوسين', ['−9', '9', '−6'], 1, '(−3) × (−3) = 9. Sans parenthèses, −3<sup>2</sup> vaut −9.', 'بدون قوسين تكون النتيجة ناقص 9.', 'Écris le produit : (−3) × (−3). Quel est le signe ?', 'اكتب الجداء: <bdi dir="ltr">(−3) × (−3)</bdi>. ما إشارته؟'],
      ], '', () => { $('#ask', el).innerHTML = `<div class="panel lines"><div>${ltr('a<sup>0</sup> = 1')}</div><div>${ltr('a<sup>−n</sup> = 1/a<sup>n</sup>')}</div></div><p class="ar">مع a عدد غير منعدم.</p>`; finish(2); });
    };
  }

  function detective(el) {
    const C = [
      { l: ['2<sup>3</sup> × 2<sup>4</sup>', '2<sup>12</sup>', '4 096'], bad: 1, f: 'On additionne : 2<sup>7</sup> = 128.', a: 'نجمع الأسس ولا نضربها.' },
      { l: ['3<sup>2</sup> + 3<sup>3</sup>', '3<sup>5</sup>', '243'], bad: 1, f: 'La règle vaut pour un produit, pas pour une somme : 9 + 27 = 36.', a: 'القاعدة للجداء لا للمجموع.' },
      { l: ['10<sup>6</sup> ÷ 10<sup>2</sup>', '10<sup>6−2</sup> = 10<sup>4</sup>', '40'], bad: 2, f: '10<sup>4</sup> = 10 000, pas 10 × 4.', a: 'القوة ليست جداء الأساس في الأس.' },
    ];
    let k = 0, score = 0;
    el.innerHTML = `<h2>Le détective</h2><p class="ar">المحقق</p><div id="c"></div>`;
    const next = () => {
      const box = $('#c', el);
      if (k === C.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${C.length}</p>${bi('Fautes trouvées du premier coup.', 'الأخطاء التي وجدتها من المحاولة الأولى.')}</div>`; finish(3); return; }
      const c = C[k]; let first = true;
      box.innerHTML = `<h3>Enquête ${k + 1} sur ${C.length} : touche la première ligne fausse</h3><p class="ar">المس أول سطر خاطئ</p><div class="lines">${c.l.map((l, j) => `<button type="button" data-j="${j}"${j ? '' : ' disabled'}>${ltr(l)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
      $$('[data-j]', box).forEach(b => b.onclick = () => {
        if (+b.dataset.j !== c.bad) { first = false; b.disabled = true; $('#fb', box).innerHTML = `<div class="why no">${bi('Cette ligne découle bien de la précédente. Cherche encore.', 'هذا السطر صحيح بالنسبة لما قبله.')}</div>`; return; }
        if (first) score++;
        $$('[data-j]', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = `<div class="why">${bi(c.f, c.a)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', box).onclick = () => { k++; next(); };
      });
    };
    next();
  }

  function voyage(el) {
    const O = [[-10, 'Un atome', 'ذرة', '1 × 10<sup>−10</sup> m'], [-4, 'L’épaisseur d’une feuille', 'سمك ورقة', '1 × 10<sup>−4</sup> m'], [-3, 'Une fourmi', 'نملة', '5 × 10<sup>−3</sup> m'], [0, 'La taille d’un élève', 'قامة تلميذ', '1,6 × 10<sup>0</sup> m'], [3, 'Le Toubkal', 'توبقال', '4,167 × 10<sup>3</sup> m'], [7, 'Le diamètre de la Terre', 'قطر الأرض', '1,27 × 10<sup>7</sup> m'], [8, 'La distance Terre-Lune', 'المسافة إلى القمر', '3,84 × 10<sup>8</sup> m']];
    el.innerHTML = `<h2>Du minuscule à l’immense</h2><p class="ar">من الصغير جداً إلى الكبير جداً</p>${bi('Glisse et voyage. Une écriture scientifique : un nombre entre 1 et 10 (10 exclu) fois une puissance de 10.', 'حرّك وسافر. الكتابة العلمية: عدد بين 1 و10 (دون 10) مضروب في قوة للعدد 10.')}
      <label class="sl">voyage <input type="range" id="z" min="0" max="${O.length - 1}" value="3"><b></b></label><div class="panel" id="o" aria-live="polite"></div><div id="ask"></div>`;
    const seen = new Set(); let asked = false;
    const draw = () => {
      const i = +$('#z', el).value, [, f, a, v] = O[i];
      $('#o', el).innerHTML = `<p class="big">${f}</p><p class="ar">${a}</p><div class="eq">${ltr(v)}</div>`;
      seen.add(i);
      if (!asked && seen.has(0) && seen.has(O.length - 1)) { asked = true; quiz($('#ask', el), [
        ['Écriture scientifique de 45 000', 'الكتابة العلمية', ['45 × 10<sup>3</sup>', '4,5 × 10<sup>4</sup>', '0,45 × 10<sup>5</sup>'], 1, 'Les trois valent 45 000, mais un seul commence par un nombre entre 1 et 10.', 'الثلاثة متساوية، لكن واحدة فقط علمية.', 'Ce nombre vaut bien 45 000, mais le premier facteur doit être entre 1 et 10 (10 exclu).', 'هذا يساوي 45 000 فعلاً، لكن العامل الأول يجب أن يكون بين 1 و10 (دون 10).'],
        ['Écriture scientifique de 0,0032', 'الكتابة العلمية', ['3,2 × 10<sup>−3</sup>', '3,2 × 10<sup>3</sup>', '32 × 10<sup>−4</sup>'], 0, 'La virgule avance de 3 rangs ; le nombre est petit, l’exposant est négatif.', 'العدد صغير فالأس سالب.', '0,0032 est plus petit que 1 : l’exposant est négatif, et le premier facteur est entre 1 et 10.', 'العدد أصغر من 1: الأس سالب، والعامل الأول بين 1 و10.'],
      ], '', () => { $('#ask', el).innerHTML = `<div class="why">${bi('Voyage terminé.', 'انتهت الرحلة.')}</div>`; finish(4); }); }
    };
    $('#z', el).oninput = draw; draw();
  }

  function train(el) {
    const GOAL = 8; let k = 0, good = 0, ex;
    el.innerHTML = `<div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
    const count = () => { $('#cnt', el).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', el).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', el).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
    const next = () => {
      ex = PWG.G[PWG.ORDER[k++ % PWG.ORDER.length]](Math.random); count();
      $('#q', el).innerHTML = `<h3>Complète</h3><p class="eq" id="expr" data-sol="${ex.sol}">${ltr(ex.q)}</p><form class="ans"><span>= ${ex.ans[0]}</span><span class="num${ex.ans[2] ? ' sup' : ''}"><input inputmode="numeric" autocomplete="off" aria-label="Réponse"><button type="button" aria-label="Changer le signe">±</button></span>${ex.ans[1] ? `<span>${ex.ans[1]}</span>` : ''}<button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
      $('.num button', el).onclick = () => { const i = $('input', el); i.value = i.value.startsWith('-') ? i.value.slice(1) : '-' + i.value; i.focus(); };
      let tries = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        const t = $('input', el).value.trim().replace('−', '-');
        if (!/^-?\d+$/.test(t)) { toast('Écris un nombre entier'); return; }
        if (+t === ex.sol) {
          if (!tries) good++; count();
          $('#fb', el).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
          $$('input, form button', el).forEach(x => x.disabled = true); $('#nq', el).onclick = next;
          if (good >= GOAL) finish(5);
        } else {
          tries++;
          $('#fb', el).innerHTML = `<div class="why no">${both(ex.msg[0], ex.msg[1])}</div>${tries > 1 ? `<p>Réponse : ${ltr(n(ex.sol))}</p><div class="row"><button type="button" id="nq">Une autre</button></div>` : ''}`;
          if (tries > 1) $('#nq', el).onclick = next;
        }
      };
    };
    next();
  }

  const sheet = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="2" fill="var(--x2)"/>`;
  return {
    title: ['Les puissances', 'القوى', 'Quelques plis de papier suffisent pour dépasser la Lune.', 'طيّات قليلة من الورق تكفي لتجاوز القمر.'],
    sess: [['La feuille pliée', 'الورقة المطوية', 'Ton estimation, puis le calcul'], ['Compter les facteurs', 'عدّ العوامل', 'Découvrir les règles'], ['L’escalier', 'الدرج', 'Exposant zéro et négatif'], ['Le détective', 'المحقق', 'Les pièges classiques'], ['Du minuscule à l’immense', 'الكتابة العلمية', 'Puissances de 10'], ['L’entraînement', 'التمرين', 'Des calculs qui changent à chaque fois']],
    views: [pli, facteurs, escalier, detective, voyage, train],
    art: [
      pic('Une pile de feuilles qui monte vers la Lune', [0, 1, 2, 3, 4, 5].map(i => sheet(90, 92 - i * 12, 100)).join('') + '<circle cx="246" cy="30" r="22" fill="var(--u)"/><path d="M196 46l26-10M212 30l10 6-7 10" stroke="var(--ink)" stroke-width="4" fill="none" stroke-linecap="round"/>' + spark(70, 28)),
      pic('Des jetons qui se comptent', [0, 1, 2].map(i => `<circle cx="${70 + i * 34}" cy="55" r="15" fill="var(--x2)"/>`).join('') + '<text x="178" y="66">×</text>' + [0, 1].map(i => `<circle cx="${218 + i * 34}" cy="55" r="15" fill="var(--u)"/>`).join('')),
      pic('Un escalier qui descend', [0, 1, 2, 3, 4].map(i => `<rect x="${70 + i * 36}" y="${12 + i * 18}" width="34" height="${96 - i * 18}" rx="3" fill="${i < 3 ? 'var(--x2)' : 'var(--x1)'}"/>`).join('') + '<text class="s" x="270" y="92">÷ 2</text>'),
      pic('Une loupe sur un calcul', '<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>'),
      pic('Une planète et son satellite', '<circle cx="110" cy="55" r="44" fill="var(--x2)"/><ellipse cx="92" cy="40" rx="18" ry="11" fill="var(--x1)"/><ellipse cx="124" cy="72" rx="14" ry="9" fill="var(--x1)"/><circle cx="252" cy="36" r="14" fill="var(--u)"/><path d="M160 58l66-16" stroke="var(--soft)" stroke-width="3" stroke-dasharray="6 6"/>' + spark(206, 86) + spark(288, 74)),
      pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' + spark(68, 30)),
    ],
  };
};
