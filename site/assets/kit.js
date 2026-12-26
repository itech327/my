/* Stations communes aux leçons : estimation, détective, vrai ou faux, entraînement. */
window.KIT = ({ $, $$, esc, both, toast, finish }) => {
  /* {2/3} → fraction empilée ; ^n → exposant */
  const math = t => esc(t).replace(/\{(−?\w+)\/(−?\w+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^(−?\d+)/g, '<sup>$1</sup>');
  const mx = t => `<bdi class="math" dir="ltr">${math(t)}</bdi>`;
  /* texte avec [[expression]] */
  const tx = t => String(t).split(/\[\[(.*?)\]\]/).map((x, i) => i % 2 ? mx(x) : esc(x)).join('');
  /* une phrase passe à la ligne ; un calcul reste d'un seul bloc */
  const line = l => /[a-zà-ÿ’]{4,} [a-zà-ÿ’(]/i.test(l) ? tx(l) : mx(l);
  const bi = (f, a) => `<p>${tx(f)}</p><p class="ar">${tx(a)}</p>`;
  const why = (ok, f, a) => `<div class="why ${ok ? '' : 'no'}">${bi(f, a)}</div>`;
  const head = (el, t, a) => { el.innerHTML = `<h2>${esc(t)}</h2><p class="ar">${esc(a)}</p><div class="box"></div>`; return $('.box', el); };

  /* accroche : scène animée et défi lu à voix haute */
  const hookHtml = h => `<div class="hook">${h.fig}<p class="cri ar keep" lang="ar" dir="rtl">${esc(h.say)}</p><button type="button" class="hplay">▶ <span class="ar keep">سمع التحدي</span></button><audio preload="none" src="${h.voix}"></audio></div>`;
  /* accroche jouable : on glisse la pièce (sans la tourner) jusqu’à son dessin */
  const dragHook = root => {
    const svg = $('svg.dragme', root); if (!svg) return;
    const piece = $('.drag', svg), [gx, gy] = svg.dataset.goal.split(' ').map(Number), msg = $('.say', svg);
    let x = 0, y = 0, start = null, tries = 0;
    const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
    const move = () => piece.setAttribute('transform', `translate(${x} ${y})`);
    const drop = () => {
      if (Math.hypot(x - gx, y - gy) <= 9) { x = gx; y = gy; svg.classList.add('placed'); msg.textContent = tries ? `✓ من المحاولة ${tries + 1}` : '✓ من المرة الأولى!'; }
      else { tries++; msg.textContent = `ماشي بالضبط… المحاولة ${tries + 1}`; }
      move();
    };
    piece.onpointerdown = e => { if (svg.classList.contains('placed')) return; const [a, b] = at(e); start = [a - x, b - y]; piece.setPointerCapture(e.pointerId); };
    piece.onpointermove = e => { if (!start) return; const [a, b] = at(e); x = a - start[0]; y = b - start[1]; move(); };
    piece.onpointerup = piece.onpointercancel = () => { if (start) { start = null; drop(); } };
    piece.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    piece.onkeydown = e => {
      const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key];
      if (!d || svg.classList.contains('placed')) return; e.preventDefault(); x += d[0]; y += d[1]; move();
      if (Math.hypot(x - gx, y - gy) <= 9) drop();
    };
  };
  /* accroche jouable : on choisit une vitesse moyenne et on fait la course */
  const raceHook = root => {
    const svg = $('svg.raceme', root); if (!svg) return;
    const q = c => $(c, svg), msg = q('.rc-say'); let v = 45, raf = 0;
    const x = km => 30 + km * 2.5;
    const place = h => { q('.rc-me').setAttribute('transform', `translate(${x(h <= 1 ? 60 * h : Math.min(120, 60 + 30 * (h - 1)))} 0)`); q('.rc-ghost').setAttribute('transform', `translate(${x(Math.min(120, v * h))} 0)`); };
    const set = d => { cancelAnimationFrame(raf); v = Math.max(20, Math.min(90, v + d)); q('.rc-val').textContent = `${v} km/h`; msg.textContent = 'اختار السرعة واضغط انطلق'; place(0); };
    const end = () => { msg.textContent = v === 40 ? '✓ وصلتو فنفس الوقت!' : v > 40 ? `${v}: سبقتي… ماشي هي المتوسطة` : `${v}: تعطلتي… ماشي هي المتوسطة`; };
    const go = () => {
      cancelAnimationFrame(raf); msg.textContent = '…';
      const H = Math.max(3, 120 / v);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { place(H); return end(); }
      let t0;
      const step = now => { if (!svg.isConnected) return; t0 = t0 || now; const h = Math.min(H, (now - t0) / 1000); place(h); if (h < H) raf = requestAnimationFrame(step); else end(); };
      raf = requestAnimationFrame(step);
    };
    [['.rc-minus', () => set(-5)], ['.rc-plus', () => set(5)], ['.rc-go', go]].forEach(([c, f]) => { const b = q(c); b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
  };
  /* accroche jouable : rendre le point orange plus grand que le bleu */
  const flipHook = root => {
    const svg = $('svg.flipme', root); if (!svg) return;
    const q = c => $(c, svg), msg = q('.fl-say'); let op = 'x', k = 2, tries = 0, raf = 0;
    const x = v => 180 + v * 16, txt = v => v < 0 ? `−${-v}` : `${v}`;
    const place = t => [['.fl-a', 1], ['.fl-b', 3]].forEach(([c, v]) => q(c).setAttribute('transform', `translate(${x(op === 'x' ? v * (1 + (k - 1) * t) : v + k * t)} 0)`));
    const show = () => {
      cancelAnimationFrame(raf); place(0);
      q('.fl-val').textContent = `${op === 'x' ? '×' : '+'} ${k < 0 ? `(${txt(k)})` : k}`;
      q('.fl-mul').classList.toggle('on', op === 'x'); q('.fl-add').classList.toggle('on', op === '+');
      q('.fl-mul').setAttribute('aria-pressed', op === 'x'); q('.fl-add').setAttribute('aria-pressed', op === '+');
      msg.textContent = 'اختار العملية والعدد واضغط طبق';
    };
    const end = () => {
      const win = op === 'x' && k < 0;
      msg.textContent = win ? (tries === 1 ? '✓ من المرة الأولى! تقلبو' : `✓ تقلبو! من المحاولة ${tries}`) : op === 'x' && k === 0 ? `بجوج فـ 0… حتى واحد ما كبر` : `البرتقالي باقي الصغير. المحاولة ${tries}`;
      svg.classList.toggle('won', win);
    };
    const go = () => {
      cancelAnimationFrame(raf); tries++; msg.textContent = '…'; svg.classList.remove('won');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { place(1); return end(); }
      let t0;
      const step = now => { if (!svg.isConnected) return; t0 = t0 || now; const t = Math.min(1, (now - t0) / 1600); place(t); if (t < 1) raf = requestAnimationFrame(step); else end(); };
      raf = requestAnimationFrame(step);
    };
    const set = f => { f(); svg.classList.remove('won'); show(); };
    [['.fl-add', () => set(() => { op = '+'; })], ['.fl-mul', () => set(() => { op = 'x'; })], ['.fl-down', () => set(() => { k = Math.max(-3, k - 1); })], ['.fl-up', () => set(() => { k = Math.min(3, k + 1); })], ['.fl-go', go]].forEach(([c, f]) => { const b = q(c); b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    show();
  };
  /* accroche jouable : quatre élèves sur cinq au-dessus de la moyenne */
  const meanHook = root => {
    const svg = $('svg.meangame', root); if (!svg) return;
    const q = c => $(c, svg), v = [8, 9, 10, 11, 12]; let taps = 0, won = false;
    const show = () => {
      const sum = v.reduce((a, b) => a + b, 0), m = sum / 5, up = v.filter(x => 5 * x > sum).length;
      v.forEach((x, i) => {
        const r = q(`.st-bar${i}`), t = q(`.st-num${i}`);
        r.setAttribute('y', 118 - x * 5); r.setAttribute('height', Math.max(1, x * 5)); r.setAttribute('fill', 5 * x > sum ? 'var(--u)' : 'var(--x2)'); t.setAttribute('y', 112 - x * 5); t.textContent = x;
      });
      q('.st-mean').setAttribute('transform', `translate(0 ${118 - m * 5})`);
      q('.st-mtxt').textContent = `المعدل ${String(Math.round(m * 10) / 10).replace('.', ',')}`;
      if (up >= 4 && !won) won = taps;
      q('.st-say').textContent = up >= 4 ? `✓ ${up} من 5 فوق المعدل! ب${won} ديال الضغطات` : taps ? `فوق المعدل: ${up} من 5` : 'بدل النقط حتى يولي 4 فوق المعدل';
      if (up < 4) won = false;
    };
    v.forEach((_, i) => [['.st-up', 1], ['.st-dn', -1]].forEach(([c, d]) => {
      const b = q(c + i), f = () => { v[i] = Math.max(0, Math.min(20, v[i] + d)); taps++; show(); };
      b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } };
    }));
    show();
  };
  /* accroche jouable : combien de cônes pour remplir le cylindre */
  const pourHook = root => {
    const svg = $('svg.pourgame', root); if (!svg) return;
    const q = c => $(c, svg), msg = q('.cn-say'); let n = 2, tries = 0, raf = 0;
    const fill = x => { const h = Math.min(3, x) * 40; q('.cn-water').setAttribute('y', 150 - h); q('.cn-water').setAttribute('height', h); };
    const set = d => { cancelAnimationFrame(raf); n = Math.max(1, Math.min(5, n + d)); q('.cn-val').textContent = `× ${n}`; q('.cn-count').textContent = ''; svg.classList.remove('spill', 'won'); fill(0); msg.textContent = 'اختار العدد واضغط صب'; };
    const end = () => {
      msg.textContent = n === 3 ? (tries === 1 ? '✓ بالضبط 3، من المرة الأولى!' : `✓ بالضبط 3! من المحاولة ${tries}`) : n < 3 ? `باقي خاوية شوية. المحاولة ${tries}` : `فاضت! المحاولة ${tries}`;
      svg.classList.toggle('spill', n > 3); svg.classList.toggle('won', n === 3);
    };
    const go = () => {
      cancelAnimationFrame(raf); tries++; msg.textContent = '…'; svg.classList.remove('spill', 'won');
      const show = x => { fill(x); q('.cn-count').textContent = `صبة ${Math.max(1, Math.ceil(x))} من ${n}`; };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { show(n); return end(); }
      let t0;
      const step = now => { if (!svg.isConnected) return; t0 = t0 || now; const x = Math.min(n, (now - t0) / 700); show(x); if (x < n) raf = requestAnimationFrame(step); else end(); };
      raf = requestAnimationFrame(step);
    };
    [['.cn-down', () => set(-1)], ['.cn-up', () => set(1)], ['.cn-go', go]].forEach(([c, f]) => { const b = q(c); b.onclick = f; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    set(0);
  };
  const hookPlay = root => { pourHook(root); meanHook(root); flipHook(root); raceHook(root); dragHook(root); const b = $('.hplay', root); if (b) b.onclick = () => { const s = $('.hook audio', root); s.currentTime = 0; s.play().catch(() => toast('Audio indisponible')); }; };

  /* une estimation : choisir, puis lire pourquoi ; on peut corriger */
  const estimate = (n, o) => el => {
    const box = head(el, o.t, o.ta);
    box.innerHTML = `${o.hook ? hookHtml(o.hook) : ''}${bi(o.q, o.qa)}${o.fig || ''}<div class="opts">${o.opts.map((p, i) => `<button type="button" data-o="${i}">${tx(p[0])}<span class="ar">${tx(p[1])}</span></button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
    if (o.hook) hookPlay(box);
    $$('[data-o]', box).forEach(b => b.onclick = () => {
      const p = o.opts[+b.dataset.o], ok = +b.dataset.o === o.good;
      $$('[data-o]', box).forEach(x => x.classList.remove('wrong'));
      b.classList.add(ok ? 'right' : 'wrong');
      $('#fb', box).innerHTML = why(ok, p[2], p[3]);
      if (ok) { $$('[data-o]', box).forEach(x => x.disabled = true); finish(n); const s = $('.scene', box); if (s) { s.classList.add('play'); s.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
    });
  };

  /* toucher la première ligne fausse ; la ligne 0 est la donnée */
  const detective = (n, cases) => el => {
    const box = head(el, 'Le détective', 'المحقق'); let k = 0, score = 0;
    const next = () => {
      if (k === cases.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${cases.length}</p>${bi('Fautes trouvées du premier coup.', 'الأخطاء التي وجدتها من المحاولة الأولى.')}</div>`; finish(n); return; }
      const c = cases[k]; let first = true;
      box.innerHTML = `<div class="panel"><h3>Enquête ${k + 1} sur ${cases.length} : touche la première ligne fausse</h3><p class="ar">المس أول سطر خاطئ</p><div class="lines">${c.l.map((l, j) => `<button type="button" data-j="${j}"${j ? '' : ' disabled'}>${line(l)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div></div>`;
      $$('[data-j]', box).forEach(b => b.onclick = () => {
        if (+b.dataset.j !== c.bad) { first = false; b.disabled = true; $('#fb', box).innerHTML = why(false, 'Cette ligne découle bien de la précédente. Cherche encore.', 'هذا السطر صحيح بالنسبة لما قبله. ابحث أيضاً.'); return; }
        if (first) score++;
        $$('[data-j]', box).forEach(x => x.disabled = true); b.classList.add('wrong');
        $('#fb', box).innerHTML = why(true, c.f, c.a) + '<div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>';
        $('#nc', box).onclick = () => { k++; next(); };
      });
    };
    next();
  };

  /* vrai ou faux : [énoncé, vrai ?, explication, شرح] */
  const vf = (n, items) => el => {
    const box = head(el, 'Vrai ou faux ?', 'صحيح أم خطأ؟'); let k = 0, score = 0;
    const next = () => {
      if (k === items.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${items.length}</p>${bi('Bonnes réponses.', 'الأجوبة الصحيحة.')}</div>`; finish(n); return; }
      const [q, yes, f, a] = items[k];
      box.innerHTML = `<p>${k + 1} / ${items.length}</p><p class="eq">${line(q)}</p><div class="row"><button type="button" data-v="1">Vrai · صحيح</button><button type="button" data-v="0">Faux · خطأ</button></div><div id="fb" aria-live="polite"></div>`;
      $$('[data-v]', box).forEach(b => b.onclick = () => {
        const ok = (b.dataset.v === '1') === yes; if (ok) score++;
        $$('[data-v]', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = why(ok, f, a) + '<div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>';
        $('#nc', box).onclick = () => { k++; next(); };
      });
    };
    next();
  };

  /* exercices générés : gens(random) → { kind, what, whatAr, q, ans:[rationnel], traps, hint } */
  const train = (n, gens, note) => el => {
    const box = head(el, 'L’entraînement', 'التمرين'), GOAL = 8; let k = 0, good = 0, ex;
    box.innerHTML = `<p>${note || 'Écris <b>−3/4</b> ou <b>−0,75</b>.'}</p><div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
    const count = () => { $('#cnt', box).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', box).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', box).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
    const next = () => {
      ex = gens[k++ % gens.length](Math.random); count();
      $('#q', box).innerHTML = `<h3>${esc(ex.what)}</h3><p class="eq" id="expr" data-sol="${ex.ans[0][0]}/${ex.ans[0][1]}">${mx(ex.q)}</p><p class="ar">${esc(ex.whatAr)}</p><form class="ans"><span>=</span><span class="num q"><input inputmode="decimal" autocomplete="off" aria-label="Réponse"><button type="button" data-k="s" aria-label="Changer le signe">±</button><button type="button" data-k="f" aria-label="Barre de fraction">/</button></span><button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
      const input = $('input', box);
      $$('[data-k]', box).forEach(b => b.onclick = () => { input.value = b.dataset.k === 's' ? (/^[-−]/.test(input.value) ? input.value.slice(1) : '-' + input.value) : (input.value.includes('/') ? input.value : input.value + '/'); input.focus(); });
      let tries = 0;
      $('form', box).onsubmit = e => {
        e.preventDefault();
        const v = QG.parse(input.value);
        if (!v) { toast('Écris un nombre : −3/4 ou −0,75'); return; }
        const res = QG.check(ex, [v]), raw = input.value.replace(/−/g, '-').replace(/\s/g, '').match(/^-?(\d+)\/(-?)(\d+)$/);
        if (res.ok && ex.irr && raw && (raw[2] || QG.Q(+raw[1], +raw[3])[1] !== +raw[3])) { $('#fb', box).innerHTML = `<div class="why no">${both('C’est la bonne valeur, mais la fraction n’est pas encore irréductible.', 'القيمة صحيحة لكن الكسر غير مختزل بعد.')}</div>`; return; }
        if (res.ok) {
          if (!tries) good++; count();
          $('#fb', box).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
          $$('input, form button', box).forEach(x => x.disabled = true); $('#nq', box).onclick = next;
          if (good >= GOAL) finish(n);
        } else {
          tries++;
          $('#fb', box).innerHTML = `<div class="why no">${both(res.msg, res.ar)}</div>${tries > 1 ? `<p>Réponse : ${mx(ex.dec || QG.show(ex.ans[0]))}</p><div class="row"><button type="button" id="nq">Un autre</button></div>` : ''}`;
          if (tries > 1) $('#nq', box).onclick = next;
        }
      };
    };
    next();
  };
  return { hookHtml, hookPlay, math, mx, tx, bi, why, head, estimate, detective, vf, train };
};
