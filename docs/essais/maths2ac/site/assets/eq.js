/* Équations du premier degré : générateurs purs (testés par node) puis les six stations. */
const EQG = (() => {
  const M = '−';
  const n = v => String(v).replace('-', M);
  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const nz = (r, a, b) => { let v = 0; while (!v) v = int(r, a, b); return v; };
  const term = a => a === 1 ? 'x' : a === -1 ? M + 'x' : n(a) + 'x';
  const side = (a, b) => (a ? term(a) : '') + (b ? (a ? (b < 0 ? ` ${M} ${-b}` : ` + ${b}`) : n(b)) : (a ? '' : '0'));
  const SIGN = ['Un terme a changé de membre sans que l’opération soit la même des deux côtés : vérifie les signes.', 'انتقل حد من طرف إلى آخر دون نفس العملية في الطرفين: راجع الإشارات.'];
  const SUB = ['Ici x est multiplié par un nombre : on divise les deux membres, on ne soustrait pas.', 'هنا x مضروب في عدد: نقسم الطرفين ولا نطرح.'];
  const DIV = ['Il reste un coefficient devant x : divise encore les deux membres.', 'بقي معامل أمام x: اقسم الطرفين عليه.'];
  const ONE = ['La parenthèse : le nombre de devant multiplie les deux termes.', 'العدد الذي أمام القوس يُضرب في الحدّين معاً.'];
  const make = (kind, ar, sol, L, R, fL, fR, traps) => {
    const seen = new Set([sol]);
    return { kind, ar, sol, q: `${L} = ${R}`, fL, fR, traps: traps.filter(([v]) => Number.isInteger(v) && !seen.has(v) && seen.add(v)) };
  };
  const G = {
    ajout(r) { const s = nz(r, -9, 9), b = nz(r, -9, 9), d = s + b;
      return make('Une addition', 'جمع', s, side(1, b), n(d), x => x + b, () => d, [[d + b, ...SIGN]]); },
    produit(r) { const s = nz(r, -9, 9), a = nz(r, 2, 7) * (r() < .35 ? -1 : 1), d = a * s;
      return make('Un produit', 'جداء', s, term(a), n(d), x => a * x, () => d, [[d - a, ...SUB], [-s, 'Regarde le signe : le quotient de deux nombres suit la règle des signes.', 'انتبه للإشارة: قاعدة إشارة الخارج.']]); },
    deux(r) { const s = nz(r, -9, 9), a = int(r, 2, 6), b = nz(r, -9, 9), d = a * s + b;
      return make('Deux étapes', 'مرحلتان', s, side(a, b), n(d), x => a * x + b, () => d, [[(d + b) / a, ...SIGN], [d - b, ...DIV], [d - b - a, ...SUB]]); },
    membres(r) { const s = nz(r, -8, 8), a = int(r, 2, 8); let c = a; while (c === a || !c) c = int(r, -4, 7); const b = nz(r, -9, 9), d = (a - c) * s + b;
      return make('x des deux côtés', 'المجهول في الطرفين', s, side(a, b), side(c, d), x => a * x + b, x => c * x + d, [[(d - b) / (a + c), ...SIGN], [(d + b) / (a - c), ...SIGN], [d - b, ...DIV]]); },
    parentheses(r) { const s = nz(r, -8, 8), k = int(r, 2, 5), b = nz(r, -6, 6), d = k * (s + b);
      return make('Avec une parenthèse', 'بقوس', s, `${k}(${side(1, b)})`, n(d), x => k * (x + b), () => d, [[(d - b) / k, ...ONE], [d / k + b, ...SIGN], [d - k * b, ...DIV]]); },
  };
  const check = (ex, v) => {
    if (v === ex.sol) return { ok: true };
    const t = ex.traps.find(t => t[0] === v);
    return t ? { ok: false, msg: t[1], ar: t[2] } : { ok: false, msg: `Remplace x par ${n(v)} : le membre de gauche vaut ${n(ex.fL(v))}, celui de droite ${n(ex.fR(v))}.`, ar: 'عوّض x بجوابك: الطرفان غير متساويين.' };
  };
  return { G, check, n, ORDER: ['ajout', 'produit', 'deux', 'membres', 'deux', 'parentheses', 'membres', 'parentheses'] };
})();
if (typeof module !== 'undefined') module.exports = EQG;

if (typeof window !== 'undefined') window.EQ = ({ $, $$, esc, ar, both, toast, finish, pic, spark }) => {
  const M = '−', n = EQG.n;
  const bi = (f, a) => `<p>${f}</p><p class="ar">${a}</p>`;
  const voix = (id, text) => `<div class="voix"><button type="button" data-voix="${id}">▶ <span class="ar keep">سمع التحدي</span></button><p class="ar keep" lang="ar">${text}</p><audio preload="none" src="voix/${id}.mp3?v=1"></audio></div>`;
  const bindVoix = el => $$('[data-voix]', el).forEach(b => b.onclick = () => { const a = b.parentElement.querySelector('audio'); a.currentTime = 0; a.play().catch(() => toast('Audio indisponible')); });
  const eqText = (a, b, c, d) => {
    const s = (x, w) => x && w ? `${x > 1 ? x : ''}x + ${w}` : x ? `${x > 1 ? x : ''}x` : String(w);
    return `${s(a, b)} = ${s(c, d)}`;
  };

  /* one persistent balance: the beam turns, the pans stay level and slide */
  function balance(host) {
    host.innerHTML = `<svg class="bal" viewBox="0 0 320 190" role="img" direction="ltr"><path class="foot" d="M160 62L134 182h52z"/><path class="beam" d="M62 62H258"/><circle class="pivot" cx="160" cy="62" r="7"/><g class="pan l"></g><g class="pan r"></g></svg>`;
    const svg = $('svg', host);
    const pan = (cx, boxes, weights) => {
      let s = `<path class="rope" d="M${cx} 62L${cx - 56} 140M${cx} 62L${cx + 56} 140"/><path class="tray" d="M${cx - 66} 140h132l-10 10h-112z"/>`;
      const bw = 27, x0 = cx - boxes * bw / 2;
      for (let i = 0; i < boxes; i++) s += `<rect class="box" x="${x0 + i * bw + 1}" y="${114}" width="${bw - 3}" height="25" rx="3"/><text x="${x0 + i * bw + bw / 2 - .5}" y="132">x</text>`;
      for (let i = 0; i < weights; i++) { const per = 7, row = Math.floor(i / per), inRow = Math.min(per, weights - row * per), x = cx - inRow * 8 + (i % per) * 16 + 8, y = (boxes ? 105 : 132) - row * 16; s += `<circle class="kg" cx="${x}" cy="${y}" r="7"/><text class="one" x="${x}" y="${y + 3.5}">1</text>`; }
      return s;
    };
    return (a, b, c, d, x) => {
      const diff = c * x + d - (a * x + b), deg = diff ? Math.sign(diff) * Math.min(9, 3 + Math.abs(diff) / 2) : 0;
      const dy = 98 * Math.sin(deg * Math.PI / 180), dx = 98 * (1 - Math.cos(deg * Math.PI / 180));
      $('.beam', svg).style.transform = `rotate(${deg}deg)`;
      $('.pan.l', svg).innerHTML = pan(62, a, b); $('.pan.r', svg).innerHTML = pan(258, c, d);
      $('.pan.l', svg).style.transform = `translate(${dx}px,${-dy}px)`; $('.pan.r', svg).style.transform = `translate(${-dx}px,${dy}px)`;
      svg.classList.toggle('off', !!diff);
      svg.setAttribute('aria-label', `Balance ${diff ? 'penchée' : 'en équilibre'} : ${eqText(a, b, c, d)}`);
      return diff;
    };
  }

  /* 1 · mystery boxes: estimate, the scale answers */
  function mystere(el) {
    el.innerHTML = `<h2>Les boîtes mystère</h2><p class="ar">الصناديق الغامضة</p>
      ${voix('boites', 'تلاتة ديال الصناديق قد قد، ومعاهم جوج كيلو، والميزان متوازن مع حداش كيلو. شحال فالصندوق الواحد؟ عطيني تقديرك!')}
      <div id="b"></div>${bi('Trois boîtes identiques et 2 kg font équilibre avec 11 kg.', 'ثلاثة صناديق متماثلة و2 كيلوغرام تتوازن مع 11 كيلوغراماً.')}
      <label class="sl">une boîte <input type="range" id="g" min="1" max="6" value="1"><b id="vg">1 kg</b></label>
      <div class="row"><button class="primary" type="button" id="try">Poser mon estimation</button></div><div id="fb" aria-live="polite"></div>`;
    bindVoix(el);
    const draw = balance($('#b', el));
    // the picture shows the question, level: the content of a box stays hidden
    draw(3, 2, 0, 11, 3);
    $('#g', el).oninput = e => { $('#vg', el).textContent = e.target.value + ' kg'; };
    $('#try', el).onclick = () => {
      const g = +$('#g', el).value, left = 3 * g + 2, d = draw(3, 2, 0, 11, g);
      $('#fb', el).innerHTML = d ? `<div class="why no">${bi(`Avec ${g} kg par boîte, la gauche pèse ${left} kg : ${left < 11 ? 'trop léger' : 'trop lourd'}.`, left < 11 ? 'الكفة اليسرى أخف. غيّر تقديرك.' : 'الكفة اليسرى أثقل. غيّر تقديرك.')}</div>`
        : `<div class="why">${bi(`Équilibre : 3 × ${g} + 2 = 11. Tu viens de résoudre <bdi dir="ltr">3x + 2 = 11</bdi>. La suite : trouver sans essayer.`, `توازن. لقد حللت <bdi dir="ltr">3x + 2 = 11</bdi>. الآن: كيف نجد الحل دون تجريب؟`)}</div>`;
      if (!d) finish(0);
    };
  }

  /* 2 · act on the pans */
  function peser(el) {
    const LV = [[1, 4, 0, 9, 5], [3, 2, 1, 8, 3], [4, 1, 2, 9, 4]];
    let k = 0, st, hist, x;
    el.innerHTML = `<h2>Isoler la boîte</h2><p class="ar">اعزل الصندوق</p>${bi('Obtiens une seule boîte d’un côté, sans casser l’équilibre. Essaie aussi un geste d’un seul côté.', 'اترك صندوقاً واحداً وحده دون أن يختل التوازن. وجرّب أيضاً حركة في كفة واحدة.')}
      <p id="lv"></p><div id="b"></div><div class="eq" id="e" aria-live="polite"></div>
      <div class="ops">
        <span>enlever 1 kg</span><button type="button" data-m="w" data-s="l">à gauche</button><button type="button" data-m="w" data-s="b">des deux</button><button type="button" data-m="w" data-s="r">à droite</button>
        <span>enlever 1 boîte</span><button type="button" data-m="x" data-s="l">à gauche</button><button type="button" data-m="x" data-s="b">des deux</button><button type="button" data-m="x" data-s="r">à droite</button></div>
      <div class="row"><button type="button" id="share">Partager les deux plateaux</button><button type="button" id="undo">Annuler</button></div><div id="fb" aria-live="polite"></div>`;
    const draw = balance($('#b', el));
    const show = () => {
      const [a, b, c, d] = st, diff = draw(a, b, c, d, x);
      $('#e', el).innerHTML = `<bdi dir="ltr">${eqText(a, b, c, d).replace(' = ', diff ? ' ≠ ' : ' = ')}</bdi>`;
      $$('[data-m]', el).forEach(btn => { const i = btn.dataset.m === 'x' ? 0 : 1, s = btn.dataset.s; btn.disabled = !!diff || (s !== 'r' && !st[i]) || (s !== 'l' && !st[i + 2]); });
      $('#share', el).disabled = !!diff || !(a > 1 && !b && !c && d % a === 0);
      $('#undo', el).disabled = !hist.length;
      const solved = !diff && ((a === 1 && !b && !c) || (c === 1 && !d && !a));
      if (diff) $('#fb', el).innerHTML = `<div class="why no">${bi('La balance penche : ce qu’on fait d’un côté, on doit le faire de l’autre. Annule.', 'مال الميزان: ما نفعله في كفة نفعله في الأخرى. تراجع.')}</div>`;
      else if (solved) {
        $('#fb', el).innerHTML = `<div class="why">${bi(`La solution de l’équation est <bdi dir="ltr">x = ${x}</bdi>.`, `حل المعادلة هو <bdi dir="ltr">${x}</bdi>.`)}</div>${k < LV.length - 1 ? '<div class="row"><button class="primary" type="button" id="nl">Équation suivante</button></div>' : ''}`;
        $$('[data-m], #share, #undo', el).forEach(btn => btn.disabled = true);
        if ($('#nl', el)) $('#nl', el).onclick = () => { k++; load(); }; else finish(1);
      } else $('#fb', el).innerHTML = '';
    };
    const load = () => { const L = LV[k]; st = L.slice(0, 4); x = L[4]; hist = []; $('#lv', el).textContent = `Équation ${k + 1} sur ${LV.length}`; show(); };
    $$('[data-m]', el).forEach(btn => btn.onclick = () => {
      hist.push(st.slice()); const i = btn.dataset.m === 'x' ? 0 : 1, s = btn.dataset.s;
      if (s !== 'r') st[i]--; if (s !== 'l') st[i + 2]--; show();
    });
    $('#share', el).onclick = () => { hist.push(st.slice()); st = [1, 0, 0, st[3] / st[0]]; show(); };
    $('#undo', el).onclick = () => { st = hist.pop(); show(); };
    load();
  }

  /* 3 · where the scale stops */
  function sansBalance(el) {
    const Q = [
      [`x ${M} 3 = 5`, ['ajouter 3 aux deux membres', 'retirer 3 aux deux membres', 'ajouter 3 à gauche seulement'], 0, `x = 8`, 'On ne pose pas « −3 kg » sur un plateau, mais la règle reste : la même opération des deux côtés.', 'لا نضع «ناقص 3 كيلو» في كفة، لكن القاعدة تبقى: نفس العملية في الطرفين.'],
      [`x + 7 = 2`, ['retirer 2 aux deux membres', 'retirer 7 aux deux membres', 'ajouter 7 aux deux membres'], 1, `x = ${M}5`, 'La solution peut être négative : aucune boîte ne pèse −5 kg, pourtant −5 + 7 = 2.', 'قد يكون الحل سالباً: لا صندوق يزن ناقص 5، ومع ذلك فالمساواة صحيحة.'],
      [`${M}2x = 6`, ['ajouter 2 aux deux membres', 'diviser les deux membres par 2', `diviser les deux membres par ${M}2`], 2, `x = ${M}3`, 'On divise par tout le coefficient, avec son signe.', 'نقسم على المعامل كله بإشارته.'],
      [`3(x + 2) = 12`, ['développer, retirer 6, diviser par 3', 'diviser par 3, puis retirer 2', 'retirer 2, puis diviser par 3'], 1, `x = 2`, 'Les deux premiers chemins sont justes. Diviser d’abord est plus court : 2 étapes au lieu de 3. Le troisième est faux : le 2 est dans la parenthèse.', 'الطريقان الأولان صحيحان، والقسمة أولاً أقصر. الثالث خاطئ لأن 2 داخل القوس.'],
    ];
    let k = 0;
    el.innerHTML = `<h2>Sans la balance</h2><p class="ar">بدون ميزان</p><div id="q"></div>`;
    const next = () => {
      if (k === Q.length) { $('#q', el).innerHTML = `<div class="panel"><p class="big">La règle</p>${bi('On garde l’égalité en ajoutant, retranchant, multipliant ou divisant (par un nombre non nul) les deux membres.', 'تبقى المساواة صحيحة إذا أضفنا أو طرحنا أو ضربنا أو قسمنا (على عدد غير منعدم) الطرفين معاً.')}</div>`; finish(2); return; }
      const [e, opts, good, sol, f, a] = Q[k];
      $('#q', el).innerHTML = `<p>${k + 1} / ${Q.length} · ${k === 3 ? 'Quel est le chemin le plus court ?' : 'Quel geste isole x ?'}</p><p class="ar">${k === 3 ? 'ما أقصر طريق؟' : 'أي عملية تعزل x؟'}</p><div class="eq"><bdi dir="ltr">${e}</bdi></div><div class="opts">${opts.map((o, i) => `<button type="button" data-o="${i}">${o}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
      $$('[data-o]', el).forEach(b => b.onclick = () => {
        if (+b.dataset.o !== good) {
          b.disabled = true;
          const partial = k === 3 && b.dataset.o === '0';
          $('#fb', el).innerHTML = `<div class="why ${partial ? '' : 'no'}">${partial ? bi('Ce chemin est juste, mais il y en a un plus court.', 'طريق صحيح، لكن هناك أقصر.') : bi('Ce geste ne laisse pas x seul avec une égalité vraie. Cherche encore.', 'هذه العملية لا تعزل x. ابحث مرة أخرى.')}</div>`; return;
        }
        $$('[data-o]', el).forEach(x => x.disabled = true);
        $('#fb', el).innerHTML = `<div class="why"><div class="eq"><bdi dir="ltr">${sol}</bdi></div>${bi(f, a)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', el).onclick = () => { k++; next(); };
      });
    };
    next();
  }

  /* 4 · worked example, then find the first wrong line */
  function detective(el) {
    const ex = [
      [`5x ${M} 4 = 2x + 11`, 'L’inconnue est des deux côtés.', 'المجهول في الطرفين.'],
      [`3x ${M} 4 = 11`, 'On retranche 2x aux deux membres.', 'نطرح 2x من الطرفين.'],
      [`3x = 15`, 'On ajoute 4 aux deux membres.', 'نضيف 4 إلى الطرفين.'],
      [`x = 5`, 'On divise les deux membres par 3. Vérification : 21 = 21.', 'نقسم الطرفين على 3. تحقق: 21 = 21.'],
    ];
    const cases = [
      { l: ['4x + 3 = 15', '4x = 18', 'x = 4,5'], bad: 1, f: 'Il fallait retrancher 3 aux deux membres : 4x = 12.', a: 'كان يجب طرح 3 من الطرفين.' },
      { l: [`7x = 2x + 20`, '5x = 20', `x = 15`], bad: 2, f: 'x est multiplié par 5 : on divise, x = 4.', a: 'x مضروب في 5: نقسم ولا نطرح.' },
      { l: [`2(x + 5) = 16`, '2x + 5 = 16', '2x = 11'], bad: 1, f: 'Le 2 multiplie aussi le 5 : 2x + 10 = 16.', a: '2 تُضرب في 5 أيضاً.' },
    ];
    let shown = 0, k = 0, score = 0;
    el.innerHTML = `<h2>Le détective</h2><p class="ar">المحقق</p><div class="lines" id="ex"></div><div id="note" aria-live="polite"></div><div class="row"><button class="primary" type="button" id="more">Ligne suivante</button></div><div id="cases"></div>`;
    const line = () => { $('#ex', el).insertAdjacentHTML('beforeend', `<div><bdi dir="ltr">${ex[shown][0]}</bdi></div>`); $('#note', el).innerHTML = both(ex[shown][1], ex[shown][2]); shown++; if (shown === ex.length) { $('#more', el).hidden = true; inquiry(); } };
    const inquiry = () => {
      const box = $('#cases', el);
      if (k === cases.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${cases.length}</p>${bi('Fautes trouvées du premier coup.', 'الأخطاء التي وجدتها من المحاولة الأولى.')}</div>`; finish(3); return; }
      const c = cases[k]; let first = true;
      box.innerHTML = `<div class="panel"><h3>Enquête ${k + 1} sur ${cases.length} : touche la première ligne fausse</h3><p class="ar">المس أول سطر خاطئ</p><div class="lines">${c.l.map((l, j) => `<button type="button" data-j="${j}"${j ? '' : ' disabled'}><bdi dir="ltr">${l}</bdi></button>`).join('')}</div><div id="fb" aria-live="polite"></div></div>`;
      $$('[data-j]', box).forEach(b => b.onclick = () => {
        if (+b.dataset.j !== c.bad) { first = false; b.disabled = true; $('#fb', box).innerHTML = `<div class="why no">${bi('Cette ligne découle bien de la précédente. Cherche encore.', 'هذا السطر صحيح بالنسبة لما قبله. ابحث أيضاً.')}</div>`; return; }
        if (first) score++;
        $$('[data-j]', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = `<div class="why">${both(c.f, c.a)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', box).onclick = () => { k++; inquiry(); };
      });
    };
    $('#more', el).onclick = line; line();
  }

  /* 5 · from a situation to an equation */
  function probleme(el) {
    const P = [
      { f: 'Je pense à un nombre. Son triple diminué de 4 donne 20.', a: 'ثلاثة أضعاف عدد ناقص 4 يساوي 20. ما هو؟', x: 'x est le nombre cherché.', o: [`x + 3 ${M} 4 = 20`, `3x ${M} 4 = 20`, `3(x ${M} 4) = 20`], g: 1, s: 8, u: 'Le nombre est 8.' },
      { f: 'Un rectangle a pour périmètre 26 cm. Sa longueur dépasse sa largeur de 3 cm.', a: 'محيط مستطيل 26 سم، وطوله يزيد على عرضه بـ 3 سم.', x: 'x est la largeur en cm.', o: ['2(2x + 3) = 26', 'x + (x + 3) = 26', '4x + 3 = 26'], g: 0, s: 5, u: 'Largeur 5 cm, longueur 8 cm.' },
      { f: 'Salma a 40 DH et économise 15 DH par semaine. Youssef a 100 DH et économise 5 DH par semaine. Dans combien de semaines auront-ils la même somme ?', a: 'بعد كم أسبوعاً يصير لسلمى ويوسف نفس المبلغ؟', x: 'x est le nombre de semaines.', o: ['40x + 15 = 100x + 5', '55x = 105x', '40 + 15x = 100 + 5x'], g: 2, s: 6, u: 'Dans 6 semaines, chacun a 130 DH.' },
    ];
    let k = 0;
    el.innerHTML = `<h2>De l’histoire à l’équation</h2><p class="ar">من الوضعية إلى المعادلة</p><div id="q"></div>`;
    const next = () => {
      if (k === P.length) { $('#q', el).innerHTML = `<div class="panel"><p class="big">La méthode</p>${bi('1. Choisir l’inconnue. 2. Écrire l’équation. 3. La résoudre. 4. Vérifier et répondre par une phrase.', '1. اختيار المجهول. 2. كتابة المعادلة. 3. حلها. 4. التحقق والجواب بجملة.')}</div>`; finish(4); return; }
      const p = P[k];
      $('#q', el).innerHTML = `<div class="panel">${bi(p.f, p.a)}<p><b>${p.x}</b></p></div><p>Quelle équation raconte l’histoire ?</p><p class="ar">أي معادلة تعبّر عن الوضعية؟</p><div class="opts">${p.o.map((o, i) => `<button type="button" data-o="${i}"><bdi dir="ltr">${o}</bdi></button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
      $$('[data-o]', el).forEach(b => b.onclick = () => {
        if (+b.dataset.o !== p.g) { b.disabled = true; $('#fb', el).innerHTML = `<div class="why no">${bi('Relis l’histoire phrase par phrase : cette équation dit autre chose.', 'أعد قراءة الوضعية جملة جملة: هذه المعادلة تقول شيئاً آخر.')}</div>`; return; }
        $$('[data-o]', el).forEach(x => x.disabled = true);
        $('#fb', el).innerHTML = `<p>Bonne équation. Maintenant, résous-la.</p><p class="ar">معادلة صحيحة. حلها الآن.</p><form class="ans"><span>x =</span><span class="num"><input inputmode="numeric" autocomplete="off" aria-label="x"></span><button class="primary" type="submit">Vérifier</button></form><div id="res" aria-live="polite"></div>`;
        $('form', el).onsubmit = e => {
          e.preventDefault();
          const t = $('input', el).value.trim();
          if (!/^\d+$/.test(t)) { toast('Écris un nombre entier'); return; }
          if (+t !== p.s) { $('#res', el).innerHTML = `<div class="why no">${bi('Remplace x par ton nombre dans les deux membres : ils diffèrent.', 'عوّض x بعددك: الطرفان مختلفان.')}</div>`; return; }
          $$('input, form button', el).forEach(x => x.disabled = true);
          $('#res', el).innerHTML = `<div class="why"><b>${p.u}</b></div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
          $('#nc', el).onclick = () => { k++; next(); };
        };
      });
    };
    next();
  }

  /* 6 · generated practice */
  function train(el) {
    const GOAL = 8; let k = 0, good = 0, ex;
    el.innerHTML = `<div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
    const count = () => { $('#cnt', el).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', el).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', el).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
    const next = () => {
      ex = EQG.G[EQG.ORDER[k++ % EQG.ORDER.length]](Math.random); count();
      $('#q', el).innerHTML = `<h3>Résous</h3><p class="eq" id="expr"><bdi dir="ltr">${ex.q}</bdi></p><p class="ar">حل المعادلة</p><form class="ans"><span>x =</span><span class="num"><input inputmode="numeric" autocomplete="off" aria-label="x"><button type="button" aria-label="Changer le signe">±</button></span><button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
      $('.num button', el).onclick = () => { const i = $('input', el); i.value = i.value.startsWith('-') ? i.value.slice(1) : '-' + i.value; i.focus(); };
      let tries = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        const t = $('input', el).value.trim().replace(M, '-');
        if (!/^-?\d+$/.test(t)) { toast('Écris un nombre entier'); return; }
        const res = EQG.check(ex, +t);
        if (res.ok) {
          if (!tries) good++; count();
          $('#fb', el).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
          $$('input, form button', el).forEach(x => x.disabled = true); $('#nq', el).onclick = next;
          if (good >= GOAL) finish(5);
        } else {
          tries++;
          $('#fb', el).innerHTML = `<div class="why no">${both(res.msg, res.ar)}</div>${tries > 1 ? `<p>La solution est <bdi dir="ltr">${n(ex.sol)}</bdi></p><div class="row"><button type="button" id="nq">Une autre</button></div>` : ''}`;
          if (tries > 1) $('#nq', el).onclick = next;
        }
      };
    };
    next();
  }

  const scaleArt = (l, r) => `<path d="M160 30L140 100h40z" fill="var(--x2)"/><path d="M70 30h180" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path d="M70 30l-30 46M70 30l30 46M250 30l-30 46M250 30l30 46" stroke="var(--soft)" stroke-width="2" fill="none"/><path d="M34 76h72l-8 10H42zM214 76h72l-8 10h-56z" fill="var(--x1)"/>${l}${r}`;
  return {
    title: ['Équations', 'المعادلات', 'Une égalité, un nombre caché : garde l’équilibre et il se montre.', 'مساواة وعدد مخفي: حافظ على التوازن فيظهر.'],
    sess: [
      ['Les boîtes mystère', 'الصناديق الغامضة', 'Ton estimation, la balance répond'],
      ['Isoler la boîte', 'اعزل الصندوق', 'Agir sur les deux plateaux'],
      ['Sans la balance', 'بدون ميزان', 'Nombres négatifs et chemin le plus court'],
      ['Le détective', 'المحقق', 'Trouver la première ligne fausse'],
      ['De l’histoire à l’équation', 'من الوضعية إلى المعادلة', 'Trois situations à traduire'],
      ['L’entraînement', 'التمرين', 'Des équations qui changent à chaque fois'],
    ],
    views: [mystere, peser, sansBalance, detective, probleme, train],
    art: [
      pic('Trois boîtes sur une balance', scaleArt('<rect x="46" y="58" width="17" height="17" rx="3" fill="var(--x2)"/><rect x="64" y="58" width="17" height="17" rx="3" fill="var(--x2)"/><rect x="82" y="58" width="17" height="17" rx="3" fill="var(--x2)"/>', '<circle cx="250" cy="63" r="13" fill="var(--u)"/>') + spark(160, 12)),
      pic('Une main retire le même poids des deux côtés', scaleArt('<circle cx="70" cy="64" r="11" fill="var(--u)"/>', '<circle cx="250" cy="64" r="11" fill="var(--u)"/>') + '<path d="M70 48V14M60 24l10-11 10 11M250 48V14M240 24l10-11 10 11" fill="none" stroke="var(--bad)" stroke-width="5" stroke-linecap="round"/>'),
      pic('Un thermomètre sous zéro', '<rect class="c" x="146" y="8" width="28" height="76" rx="14"/><circle cx="160" cy="86" r="20" fill="var(--x2)"/><path d="M160 86V62" stroke="var(--x2)" stroke-width="10"/><path d="M178 40h12M178 58h12" stroke="var(--ink)" stroke-width="3"/><text class="s" x="206" y="45">0</text><text class="s" x="210" y="63">−5</text><text x="90" y="66">−x</text>'),
      pic('Une loupe sur une équation', '<rect class="c" x="50" y="14" width="190" height="82" rx="8"/><path class="l" d="M68 36h120M68 76h96"/><path d="M68 56h130" stroke="var(--bad)" stroke-width="7" stroke-linecap="round"/><circle cx="212" cy="54" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 76l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="65">≠</text>'),
      pic('Une tirelire et des pièces', '<ellipse cx="160" cy="60" rx="58" ry="40" fill="var(--x1)"/><path d="M134 24h52" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><rect x="124" y="94" width="14" height="14" fill="var(--x1)"/><rect x="182" y="94" width="14" height="14" fill="var(--x1)"/><text class="w" x="160" y="72">x</text><circle cx="160" cy="10" r="9" fill="var(--u)"/><circle cx="70" cy="90" r="12" fill="var(--u)"/><circle cx="86" cy="74" r="12" fill="var(--u)"/><circle cx="252" cy="88" r="12" fill="var(--u)"/>'),
      pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' + spark(68, 30)),
    ],
  };
};
