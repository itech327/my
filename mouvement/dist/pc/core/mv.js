/* Moteur « Mouvement » : une séance = ouverture, je me prépare, je regarde,
   nous faisons, je fais seul, bilan. Aucune dépendance, aucun script en ligne. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function S(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function T(parent, x, y, t, cls, anchor) {
    var e = S('text', { x: x, y: y, 'class': cls || 'lbl', 'text-anchor': anchor || 'middle' }, parent);
    e.textContent = t; return e;
  }
  function H(tag, cls, html, parent) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e;
  }
  // valeur du HUD : police réduite quand le texte est long, pour ne pas le couper
  function fit(span, v) { v = String(v); span.textContent = v; span.style.fontSize = v.length > 12 ? '12px' : v.length > 8 ? '14px' : v.length > 6 ? '17px' : ''; }
  var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function show(el, on) {
    var was = el.style.opacity === '1';
    el.style.opacity = on ? 1 : 0; el.style.pointerEvents = on ? '' : 'none'; if (el.classList) el.classList.toggle('is-on', !!on);
    // un élément qui apparaît s'allume un instant : l'œil voit ce qui vient de changer
    if (on && !was && !CALM && el.classList) { el.classList.remove('flash'); void el.getBoundingClientRect(); el.classList.add('flash'); drawOn(el); }
  }
  // un trait qui apparaît se trace, comme au crayon (0,7 s) ; pas les pointillés ni ce qui porte data-nodraw
  function drawOn(el) {
    if (!el.querySelectorAll || el.hasAttribute('data-nodraw')) return;
    var list = [].slice.call(el.querySelectorAll('line,path,polyline,circle,ellipse,rect'));
    if (/^(line|path|polyline|circle|ellipse|rect)$/.test(el.tagName)) list.push(el);
    list.slice(0, 24).forEach(function (n) {
      var cs = getComputedStyle(n);
      if (cs.stroke === 'none' || (cs.strokeDasharray && cs.strokeDasharray !== 'none') || !n.getTotalLength) return;
      var f = cs.fill; if (f && f !== 'none' && !/rgba\(.*, 0\)/.test(f) && n.tagName !== 'line' && n.tagName !== 'polyline') return;
      var L; try { L = n.getTotalLength(); } catch (_) { return; }
      if (!(L > 8) || L > 4000) return;
      n.style.transition = 'none'; n.style.strokeDasharray = L; n.style.strokeDashoffset = L;
      void n.getBoundingClientRect();
      n.style.transition = 'stroke-dashoffset .7s cubic-bezier(.2,0,0,1)'; n.style.strokeDashoffset = 0;
      setTimeout(function () { n.style.transition = n.style.strokeDasharray = n.style.strokeDashoffset = ''; }, 800);
    });
  }
  // réaction à une réponse : petite vibration sur téléphone, éclat sur le message
  function buzz(ok) { if (CALM) return; try { if (navigator.vibrate) navigator.vibrate(ok ? 12 : [8, 60, 8]); } catch (_) {} }
  // [[...]] dans un texte arabe : passage en sens gauche-droite (formules, lettres)
  // sans [[...]] : toute suite latine ou chiffrée (AB = 10, d = 2 × r, OM < r) est isolée d'office, pour garder son ordre
  var LTR = /[A-Za-z0-9(\[\u2212][A-Za-z0-9'’()\[\]=×÷<>≤≥≠+\-\u2212·.,\/²³°% ]*[A-Za-z0-9'’)\]²³°%]|[A-Za-z0-9]/g;
  function ar(s) {
    s = s || '';
    if (s.indexOf('[[') >= 0) return s.replace(/\[\[(.+?)\]\]/g, '<bdi dir="ltr">$1</bdi>');
    return s.replace(/<[^>]*>|&[#a-z0-9]+;/gi, function (m) { return '\u0000' + m + '\u0001'; })
      .split(/(\u0000[^\u0001]*\u0001)/).map(function (p) { return p.charAt(0) === '\u0000' ? p.slice(1, -1) : p.replace(LTR, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; }); }).join('');
  }
  function parseNum(v) { return parseFloat(String(v).replace(/\s/g, '').replace(/[\u2212\u2013]/g, '-').replace(',', '.')); }
  function fmt(n, d) { if (Number.isInteger(n)) return String(n); return n.toFixed(d == null ? 2 : d).replace('.', ','); }

  /* ---------- scène : légende mot par mot, éléments nommés, HUD ---------- */
  function scene(card, def, onEnd, opt) {
    opt = opt || {};
    card.classList.add('scn');
    var cap = H('div', 'cap', '', card);
    var stage = H('div', 'stage', '', card);
    var svg = S('svg', { viewBox: def.vb || '0 0 360 300', role: 'img', 'aria-label': def.label || 'Animation' }, stage);
    var hud = H('div', 'hud', def.hud.map(function (h) { return '<div data-k="' + h[0] + '"><small>' + h[1] + '</small><span>–</span></div>'; }).join(''), card);
    var arl = H('div', 'ar', '', card); arl.style.minHeight = '28px'; arl.style.marginTop = '8px';
    var nav = H('div', 'nav', '<button class="btn" data-prev aria-label="Étape précédente">◀</button><div class="dots"></div><button class="btn pri" data-next>Suivant ▶</button>', card);
    var dots = nav.querySelector('.dots'), prev = nav.querySelector('[data-prev]'), next = nav.querySelector('[data-next]');
    dots.innerHTML = def.steps.map(function () { return '<i></i>'; }).join('');
    var els = def.draw(svg, MV) || {};
    var named = Object.keys(els).filter(function (n) { return els[n] && els[n].nodeType === 1 && !els[n].hasAttribute('data-keep'); });
    // une pièce rangée dans un groupe nommé suit son groupe, sauf si une étape la cite elle-même
    var cited = {}; def.steps.forEach(function (st) { (st.on || []).forEach(function (n) { cited[n] = 1; }); });
    named = named.filter(function (n) {
      if (cited[n]) return true;
      for (var p = els[n].parentNode; p && p !== svg; p = p.parentNode) if (named.some(function (m) { return els[m] === p; })) return false;
      return true;
    });
    named.forEach(function (n) { els[n].classList.add('fade'); });
    var k = 0, timers = [], spot = null;
    // glisser sur la scène : à gauche pour avancer, à droite pour revenir (téléphone)
    var tx = null, ty = 0;
    stage.addEventListener('touchstart', function (e) { var t = e.touches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (tx == null) return; var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
      if (Math.abs(dx) < 50 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      (dx < 0 ? next : prev).click();
    }, { passive: true });
    function caption(s) {
      timers.forEach(clearTimeout); timers = [];
      var parts = s.split(/(\*\*[^*]+\*\*|\s+)/).filter(Boolean);
      cap.innerHTML = parts.map(function (p) {
        if (/^\s+$/.test(p)) return ' ';
        return p.indexOf('**') === 0 ? '<span class="w"><b>' + p.slice(2, -2) + '</b></span>' : '<span class="w">' + p + '</span>';
      }).join('');
      [].forEach.call(cap.children, function (w, i) { timers.push(setTimeout(function () { w.classList.add('in'); }, 80 * i)); });
    }
    function setHud(v) {
      for (var key in v) {
        var d = hud.querySelector('[data-k="' + key + '"]'); if (!d) continue;
        var val = v[key], hot = Array.isArray(val);
        fit(d.querySelector('span'), hot ? val[0] : val); d.classList.toggle('hot', hot);
      }
    }
    function go(i) {
      k = Math.max(0, Math.min(def.steps.length - 1, i));
      var st = def.steps[k], on = st.on || [], hot = st.hot || [];
      caption(st.cap); arl.innerHTML = ar(st.ar);
      setHud(st.hud || {});
      var fresh = named.filter(function (n) { return on.indexOf(n) >= 0 && els[n].style.opacity !== '1'; });
      named.forEach(function (n) { show(els[n], on.indexOf(n) >= 0); els[n].classList.toggle('hot', hot.indexOf(n) >= 0); });
      // projecteur : ce qui vient d'apparaître (ou d'être souligné) reste vif, le reste s'efface un instant
      var focus = hot.length ? hot : fresh;
      clearTimeout(spot); svg.classList.remove('spot');
      if (!CALM && focus.length && focus.length < on.length) {
        named.forEach(function (n) { els[n].classList.toggle('focus', focus.indexOf(n) >= 0); });
        svg.classList.add('spot'); spot = setTimeout(function () { svg.classList.remove('spot'); }, 1700);
      }
      if (st.run) st.run(els, svg);
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle('on', j <= k); });
      prev.disabled = k === 0;
      next.textContent = k === def.steps.length - 1 ? (def.end || 'Continuer ▶') : 'Suivant ▶';
    }
    /* lecture automatique (ouverture) : les étapes avancent seules, au rythme de la légende ;
       le bouton pause l'arrête, toucher ◀ ou ▶ reprend la main. Pas de lecture seule si l'élève a demandé moins de mouvement. */
    var auto = null, playing = false, pb = null;
    function stepTime() { var w = (def.steps[k].cap || '').split(/\s+/).length; return Math.max(2600, Math.min(6500, 1500 + w * 260)); }
    function tick() {
      clearTimeout(auto);
      if (!playing) return;
      auto = setTimeout(function () {
        if (!playing || !card.offsetParent) { stop(); return; }
        if (k < def.steps.length - 1) { go(k + 1); tick(); }
        else { stop(); if (opt.autoEnd) onEnd(); }
      }, stepTime());
    }
    function stop() { playing = false; clearTimeout(auto); if (pb) { pb.textContent = '▶'; pb.setAttribute('aria-label', 'Lire la scène'); card.classList.remove('playing'); } }
    function play() { playing = true; if (pb) { pb.textContent = '❚❚'; pb.setAttribute('aria-label', 'Pause'); card.classList.add('playing'); } tick(); }
    if (opt.auto && def.steps.length > 1) {
      pb = H('button', 'btn play', '▶', null); pb.setAttribute('aria-label', 'Lire la scène');
      nav.insertBefore(pb, dots);
      pb.onclick = function () { if (playing) stop(); else { if (k === def.steps.length - 1) go(0); play(); } };
    }
    /* récit en darija (facultatif) : def.audio = fichier, def.cues = début de chaque étape en secondes.
       Jamais lancé tout seul : l'élève appuie sur « Écouter », la scène suit alors la voix. */
    var snd = null, sb = null;
    if (def.audio && window.Audio) {
      sb = H('button', 'btn listen', '🔊 Écouter', null); sb.setAttribute('aria-label', 'Écouter le récit en darija');
      card.insertBefore(sb, stage);
      sb.onclick = function () {
        if (snd && !snd.paused) { snd.pause(); sb.textContent = '🔊 Écouter'; return; }
        stop();
        if (!snd) {
          snd = new Audio(def.audio); snd.preload = 'auto';
          snd.addEventListener('timeupdate', function () {
            var c = def.cues || [], j = 0; while (j < c.length && snd.currentTime >= c[j]) j++;
            j = Math.min(j, def.steps.length - 1); if (j !== k) go(j);
          });
          snd.addEventListener('ended', function () { sb.textContent = '🔊 Réécouter'; if (opt.autoEnd) setTimeout(onEnd, 500); });
        }
        if (snd.ended || snd.currentTime === 0) { snd.currentTime = 0; go(0); }
        snd.play().then(function () { sb.textContent = '❚❚ Pause'; })['catch'](function () {});
      };
    }
    function hush() { if (snd && !snd.paused) { snd.pause(); sb.textContent = '🔊 Écouter'; } }
    prev.onclick = function () { stop(); hush(); go(k - 1); };
    next.onclick = function () { stop(); hush(); if (k === def.steps.length - 1) onEnd(); else go(k + 1); };
    return { go: go, svg: svg, els: els, play: function () { if (pb && !CALM) play(); }, stop: function () { stop(); hush(); } };
  }

  /* ---------- petits outils d'exercice ---------- */
  // jours d'activité (série) : un jour compte dès une réponse juste
  function touchDay() {
    try {
      var d = JSON.parse(store.get('mv_days') || '[]'), t = dayNo();
      if (d[d.length - 1] !== t) { d.push(t); d = d.slice(-60); store.set('mv_days', JSON.stringify(d)); }
    } catch (_) {}
  }
  function daysInfo() {
    var d = []; try { d = JSON.parse(store.get('mv_days') || '[]'); } catch (_) {}
    var set = {}, t = dayNo(); d.forEach(function (x) { set[x] = 1; });
    var n = 0, k = set[t] ? t : t - 1; while (set[k]) { n++; k--; }
    var week = []; for (var i = 6; i >= 0; i--) week.push(!!set[t - i]);
    return { n: n, week: week, today: !!set[t] };
  }
  function feedback(fb, ok, msg) {
    fb.className = 'fb ' + (ok ? 'ok' : 'ko'); fb.textContent = msg; buzz(ok); if (ok) touchDay();
    if (!CALM) { void fb.offsetWidth; fb.classList.add(ok ? 'win' : 'shake'); }
    if (ok && MV.progress) MV.progress();
  }

  // question numérique : {q, a, tol, unit, hint, ok}
  function numQ(parent, o, done) {
    var d = H('div', '', '<div class="q">' + o.q + '</div><div class="row"><input class="num" inputmode="decimal" aria-label="Réponse">' +
      (o.unit ? '<span class="small">' + o.unit + '</span>' : '') + '<button class="btn" data-v>Vérifier</button>' +
      (o.hint ? '<button class="btn" data-h>Indice</button>' : '') + '</div><div class="fb" aria-live="polite"></div>', parent);
    var inp = d.querySelector('input'), fb = d.querySelector('.fb'), bv = d.querySelector('[data-v]'), bh = d.querySelector('[data-h]'), miss = false;
    function check() {
      if (inp.value.trim() === '') { feedback(fb, false, 'Écris d\'abord ta réponse.'); return; }
      var v = parseNum(inp.value);
      if (!isNaN(v) && Math.abs(v - o.a) <= (o.tol || 1e-9)) {
        feedback(fb, true, 'Juste. ' + (o.ok || '')); inp.disabled = bv.disabled = true; if (bh) bh.disabled = true; if (done) done(!miss);
      } else { miss = true; feedback(fb, false, o.ko || 'Pas encore. Vérifie ton calcul' + (o.hint ? ' ou demande l\'indice.' : '.')); }
    }
    bv.onclick = check; inp.onkeydown = function (e) { if (e.key === 'Enter') check(); };
    if (bh) bh.onclick = function () { miss = true; fb.className = 'fb'; fb.textContent = o.hint; };
    return d;
  }
  // ordre d'affichage aléatoire des choix (Vrai/Faux et Oui/Non restent en place) ; les indices ne changent pas
  function mixBox(box) {
    var k = [].slice.call(box.children);
    if (k.every(function (b) { return /^\s*(vrai|faux|oui|non)\b/i.test(b.textContent); })) return;
    for (var i = k.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = k[i]; k[i] = k[j]; k[j] = t; }
    k.forEach(function (b) { box.appendChild(b); });
  }
  // choix multiple : {q, o:[...], a, e, ko}
  function optQ(parent, o, done) {
    var d = H('div', '', '<div class="q">' + o.q + '</div><div class="opts"></div><div class="fb" aria-live="polite"></div>', parent);
    var box = d.querySelector('.opts'), fb = d.querySelector('.fb'), miss = false;
    o.o.forEach(function (t, i) {
      var b = H('button', 'btn opt', t, box);
      b.onclick = function () {
        if (i === o.a) { b.classList.add('ok'); [].forEach.call(box.children, function (x) { x.disabled = true; }); feedback(fb, true, 'Juste. ' + (o.e || '')); if (done) done(!miss); }
        else { miss = true; b.classList.add('ko'); b.disabled = true; feedback(fb, false, o.ko || 'Relis la question et essaie encore.'); }
      };
    });
    mixBox(box);
    return d;
  }
  // toucher une zone d'une figure : {q, targets:{nom:element}, good, ok, ko}
  function tapQ(parent, o, done) {
    var d = H('div', '', '<div class="q">' + o.q + '</div><div class="fb" aria-live="polite"></div>', parent), fb = d.querySelector('.fb'), over = false;
    Object.keys(o.targets).forEach(function (n) {
      var el = o.targets[n]; el.style.cursor = 'pointer'; el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', n);
      function pick() {
        if (over) return;
        if (n === o.good) { over = true; feedback(fb, true, 'Juste. ' + (o.ok || '')); if (o.onGood) o.onGood(); if (done) done(); }
        else feedback(fb, false, o.ko || 'Ce n\'est pas cette partie.');
      }
      el.addEventListener('click', pick);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    return d;
  }
  // suite d'étapes guidées : chaque étape s'affiche quand la précédente est juste
  function guide(parent, steps, onDone) {
    var i = 0;
    function nextStep() {
      if (i >= steps.length) { if (onDone) onDone(); return; }
      var st = steps[i++], fn = st.type === 'tap' ? tapQ : st.type === 'opt' ? optQ : numQ;
      fn(parent, st, function () { if (st.after) st.after(); setTimeout(nextStep, 350); });
    }
    nextStep();
  }
  function slider(parent, o, cb) {
    var d = H('div', 'sl', '<label>' + o.label + '</label><input type="range" min="' + o.min + '" max="' + o.max + '" step="' + (o.step || 1) + '" value="' + o.value + '" aria-label="' + o.label + '"><output></output>', parent);
    var inp = d.querySelector('input'), out = d.querySelector('output');
    function upd() { var v = +inp.value; out.textContent = o.fmt ? o.fmt(v) : v; cb(v); }
    inp.addEventListener('input', upd);
    return { input: inp, update: upd, get value() { return +inp.value; } };
  }
  function hudBox(parent, cells) {
    var hud = H('div', 'hud', cells.map(function (h) { return '<div data-k="' + h[0] + '"' + (h[2] ? ' class="hot"' : '') + '><small>' + h[1] + '</small><span>–</span></div>'; }).join(''), parent);
    return function (k, v) { var d = hud.querySelector('[data-k="' + k + '"] span'); if (d) fit(d, v); };
  }

  /* ---------- alertes vers l'enseignant : Telegram par le relais du site principal ---------- */
  // Visite : anonyme, une fois par session. Notes : seulement avec l'accord de l'élève, sous un code d'élève : le prénom ou pseudo reste sur l'appareil.
  var SITE = { maths: 'Maths en mouvement', pc: 'PC en mouvement', svt: 'SVT en mouvement', tech: 'Technologie en mouvement' }[document.documentElement.getAttribute('data-s')] || 'Cours en mouvement';
  function sid() {
    var v; try { v = sessionStorage.getItem('mv_sid'); if (!v) { v = 'mv' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); sessionStorage.setItem('mv_sid', v); } } catch (_) { v = ''; }
    return v;
  }
  function alias() { return 'Élève ' + sid().replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase(); }
  // niveaux reconnus par le relais (variable CLASSES du Worker) : un ancien code 2APIC1 devient 2APIC
  var CLASSES = ['1APIC', '2APIC', '3APIC'], CLS_LBL = { '1APIC': '1AC · الأولى', '2APIC': '2AC · الثانية', '3APIC': '3AC · الثالثة' };
  function niveau(v) { var m = /^([123])(?:APIC|AC)\d*$/.exec(String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '')); return m ? m[1] + 'APIC' : ''; }
  function eleve() { try { var e = JSON.parse(store.get('mv_eleve') || 'null'); if (e && 'name' in e) { delete e.name; store.set('mv_eleve', JSON.stringify(e)); } if (e) e.cls = niveau(e.cls); return e; } catch (_) { return null; } }
  /* Turnstile (phase 2) : laissez-passer demandé une fois par session, seulement pour les notes nommées.
     Sans clé de site dans notify-config.js, rien n'est chargé. */
  var passWait = null;
  function getPass(cb) {
    var key = window.LAB_TURNSTILE_SITEKEY || '', u = window.LAB_NOTIFY_URL;
    if (!key || !u) return cb('');
    try { var o = JSON.parse(sessionStorage.getItem('mv_pass') || 'null'); if (o && o.pass && o.exp > Date.now() + 60000) return cb(o.pass); } catch (_) {}
    if (passWait) { passWait.push(cb); return; }
    passWait = [cb];
    var box = null, timer = setTimeout(function () { done(''); }, 20000);
    function done(p) { clearTimeout(timer); var l = passWait || []; passWait = null; if (box && box.parentNode) box.parentNode.removeChild(box); l.forEach(function (f) { f(p); }); }
    function go() {
      try {
        box = document.createElement('div'); box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:9999'; document.body.appendChild(box);
        window.turnstile.render(box, { sitekey: key, appearance: 'interaction-only', action: 'notes',
          callback: function (t) {
            fetch(u.replace(/\/$/, '') + '/token', { method: 'POST', body: JSON.stringify({ t: t }), headers: { 'Content-Type': 'text/plain;charset=UTF-8' } })
              .then(function (r) { return r.ok ? r.json() : {}; })
              .then(function (j) { if (j && j.pass) { try { sessionStorage.setItem('mv_pass', JSON.stringify({ pass: j.pass, exp: j.exp })); } catch (_) {} } done((j && j.pass) || ''); })
              ['catch'](function () { done(''); });
          },
          'error-callback': function () { done(''); }
        });
      } catch (_) { done(''); }
    }
    if (window.turnstile) return go();
    var sc = document.createElement('script'); sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; sc.async = true;
    sc.onload = go; sc.onerror = function () { done(''); }; document.head.appendChild(sc);
  }
  function send(p) {
    if (p.type !== 'open' && !p.pass && window.LAB_TURNSTILE_SITEKEY) return getPass(function (x) { p.pass = x || 'none'; send(p); });
    if (p.pass === 'none') delete p.pass;
    var u = window.LAB_NOTIFY_URL; if (!u) return;
    p.v = 1; p.page = SITE; p.t = Date.now();
    try { fetch(u, { method: 'POST', body: JSON.stringify(p), keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' } }).catch(function () {}); } catch (_) {}
  }
  function notifyOpen() {
    try { if (sessionStorage.getItem('mv_open')) return; sessionStorage.setItem('mv_open', '1'); } catch (_) { return; }
    var e = eleve(); send(e && e.consent ? { type: 'open', name: alias(), sid: sid() } : { type: 'open' });
  }
  function notifyResult(o) {
    var e = eleve(); if (!e || !e.consent) return false;
    send(Object.assign({ type: 'series', sid: sid(), name: alias(), cls: e.cls || '' }, o)); return true;
  }
  (function () { // code de classe dans le lien : ?c=CODE
    var m = location.search.match(/[?&]c=([A-Za-z0-9]{3,12})/), e = eleve();
    var k = m && niveau(m[1]); if (!k) return;
    if (e) { e.cls = k; store.set('mv_eleve', JSON.stringify(e)); } else store.set('mv_cls', k);
  })();
  // carte « Envoyer mes résultats à mon enseignant » ; onSave est appelé après l'enregistrement
  function eleveCard(parent, onSave) {
    var c = H('div', 'card eleve', '', parent);
    function vue() {
      var e = eleve();
      if (e && e.consent) {
        c.innerHTML = '<div class="eyebrow">Mon enseignant</div><p class="small">Mes notes sont envoyées à mon enseignant sous le code <b></b>, sans mon nom' + (e.cls ? ', niveau <b></b>' : '') + '.</p>' +
          '<div class="ar">تُرسل نقطي إلى أستاذي برمز بدون اسمي.</div>';
        var b = c.querySelectorAll('b'); b[0].textContent = alias(); if (b[1]) b[1].textContent = CLS_LBL[e.cls] || e.cls;
        var row = H('div', 'row', '', c);
        H('button', 'btn', 'Modifier', row).onclick = form;
        H('button', 'btn', 'Ne plus envoyer', row).onclick = function () { store.set('mv_eleve', JSON.stringify({ cls: e.cls, consent: false })); vue(); };
      } else form();
    }
    function form() {
      var e = eleve() || {};
      c.innerHTML = '<div class="eyebrow">Envoyer mes notes à mon enseignant</div>' +
        '<div class="ar">إرسال نقطي إلى أستاذي (اختياري)</div>' +
        '<p class="small">Aucune information personnelle n’est demandée. Ton code : <b dir="ltr"></b> · رمزك العشوائي، لا يُطلب منك أي اسم.</p>' +
        '<div class="row"><select class="num txt cls" aria-label="Niveau"><option value="">Niveau · المستوى</option>' +
        CLASSES.map(function (k) { return '<option value="' + k + '">' + CLS_LBL[k] + '</option>'; }).join('') + '</select></div>' +
        '<p class="small">Choisis ton niveau : sans lui, l’alerte arrive mais tes notes ne sont pas gardées. · اختر مستواك، وإلا لا تُحفظ نقطك.</p>' +
        '<p class="small">L’enseignant reçoit seulement ce code, le niveau, le chapitre et le score, sans nom, appareil ni ville.</p>' +
        '<div class="fb"></div>';
      c.querySelector('b').textContent = alias();
      var sel = c.querySelector('select'), k0 = e.cls || niveau(store.get('mv_cls')) || '';
      if (CLASSES.indexOf(k0) >= 0) sel.value = k0;
      var row = H('div', 'row', '', c);
      H('button', 'btn pri', 'Commencer', row).onclick = function () {
        store.set('mv_eleve', JSON.stringify({ cls: sel.value, consent: true }));
        send({ type: 'open', name: alias(), sid: sid() });
        vue(); if (onSave) onSave();
      };
    }
    vue();
    return c;
  }

  /* ---------- évaluation et plein écran ---------- */
  // Je me prépare compte pour un tiers, Je fais seul pour deux tiers.
  function noteSur20(p, P, s, N) { return Math.round(20 * ((P ? p / P : 0) + 2 * (N ? s / N : 0)) / ((P ? 1 : 0) + (N ? 2 : 0)) * 2) / 2; }
  function mention(n) { return n >= 16 ? 'Très bien · حسن جدا' : n >= 14 ? 'Bien · حسن' : n >= 12 ? 'Assez bien · مستحسن' : n >= 10 ? 'Passable · مقبول' : 'À revoir · يحتاج إلى مراجعة'; }
  // thème clair ou sombre, mémorisé ; la scène animée reste sombre comme un tableau
  function theme() { var t = store.get('mv_theme'); return t || (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); }
  function applyTheme(t) { document.documentElement.classList.toggle('light', t === 'light'); var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'light' ? '#f4f5f7' : '#141517'); }
  applyTheme(theme());
  function themeBtn(parent, before) {
    if (!parent) return;
    var b = H('button', 'fsbtn thbtn', '', null); parent.insertBefore(b, before || null);
    function upd() { var l = theme() === 'light'; b.innerHTML = l ? '☾<span class="t"> Sombre</span>' : '☀<span class="t"> Clair</span>'; b.setAttribute('aria-label', l ? 'Passer en thème sombre' : 'Passer en thème clair'); }
    b.onclick = function () { var t = theme() === 'light' ? 'dark' : 'light'; store.set('mv_theme', t); applyTheme(t); upd(); };
    upd();
  }
  function fullscreenBtn() {
    var de = document.documentElement, req = de.requestFullscreen || de.webkitRequestFullscreen;
    var top = document.querySelector('.top'); if (!top) return;
    themeBtn(top, top.querySelector('.brand'));
    if (!req) return;
    var b = H('button', 'fsbtn', '⛶<span class="t"> Plein écran</span>', null); top.insertBefore(b, top.querySelector('.brand'));
    b.setAttribute('aria-label', 'Plein écran');
    function isFs() { return document.fullscreenElement || document.webkitFullscreenElement; }
    function upd() { b.setAttribute('aria-label', isFs() ? 'Quitter le plein écran' : 'Plein écran'); b.innerHTML = isFs() ? '✕<span class="t"> Quitter</span>' : '⛶<span class="t"> Plein écran</span>'; document.body.classList.toggle('fs', !!isFs()); }
    b.onclick = function () {
      if (isFs()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { var r = req.call(de); if (r && r.catch) r.catch(function () {}); }
    };
    document.addEventListener('fullscreenchange', upd); document.addEventListener('webkitfullscreenchange', upd);
  }

  /* ---------- prédiction avant l'explication ---------- */
  // def.predire = { q, ar?, o:[choix], a:index juste, e:explication, ear? } : le choix est enregistré, la réponse vient après la scène.
  var PRED_KEY = 'mv_pred1';
  function predStats() { try { var o = JSON.parse(store.get(PRED_KEY) || 'null'); if (o && o.by) return o; } catch (_) {} return { by: {} }; }
  function predLine() { var b = predStats().by, k = Object.keys(b); if (!k.length) return ''; var ok = k.filter(function (x) { return b[x]; }).length; return ok + ' / ' + k.length; }
  function predictCard(parent, pr, onPick, onNext) {
    var c = H('div', 'card pred', '<div class="eyebrow">Je prédis avant de savoir</div><div class="q">' + pr.q + '</div>' + (pr.ar ? '<div class="ar">' + ar(pr.ar) + '</div>' : '') +
      '<div class="opts"></div><p class="small">Pas de note ici : ton intuition compte. La réponse viendra dans « Je regarde ».</p><div class="fb" aria-live="polite"></div>', parent);
    var box = c.querySelector('.opts'), fb = c.querySelector('.fb'), done = false;
    pr.o.forEach(function (t, i) {
      var b = H('button', 'btn opt', t, box);
      b.onclick = function () {
        if (done) return; done = true;
        [].forEach.call(box.children, function (x) { x.disabled = true; }); b.classList.add('sel');
        fb.className = 'fb'; fb.textContent = 'Prédiction enregistrée : ' + t + '.';
        onPick(i);
        var nb = H('button', 'btn pri', 'Je me prépare ▶', c); nb.style.marginTop = '12px'; nb.onclick = onNext;
      };
    });
    mixBox(box);
    return c;
  }

  /* ---------- la séance ---------- */
  var NAMES = ['Ouverture', 'Je me prépare', 'Je regarde', 'Nous faisons', 'Je fais seul', 'Bilan'];
  function lesson(def) {
    var main = document.getElementById('mv'); if (!main) return;
    var stepper = H('nav', 'stepper', '', main); stepper.setAttribute('aria-label', 'Étapes de la séance');
    var secs = NAMES.map(function (n) { var s = H('section', 'mv-sec', '', main); s.dataset.t = n; return s; });
    var cur = 0, scenes = [], score = { prep: 0, seul: 0, done: 0 };
    // barre de progression : chaque réponse juste et chaque étape franchie la fait avancer
    var bar = H('div', 'mvbar', '<i></i>', null); stepper.parentNode.insertBefore(bar, stepper.nextSibling);
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', 'Progression dans la leçon'); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100');
    var guideN = 0; (def.faisons || []).forEach(function () { guideN += 3; });
    var pTotal = def.prepare.length + def.seul.length + guideN + 6, pDone = 0, seen = {};
    function progress(key) {
      if (key) { if (seen[key]) return; seen[key] = 1; }
      pDone = key === 'sec5' ? pTotal : Math.min(pTotal - 1, pDone + 1);
      var pc = Math.round(100 * pDone / pTotal);
      bar.firstChild.style.width = pc + '%'; bar.setAttribute('aria-valuenow', pc); bar.classList.toggle('full', pc >= 100);
    }
    MV.progress = function () { progress(); };
    function barTop() { bar.style.top = (stepper.offsetHeight - 1) + 'px'; }
    barTop(); window.addEventListener('resize', barTop);
    store.set('mv_last', def.id);
    fullscreenBtn();
    NAMES.forEach(function (n, i) { var b = H('button', '', (i + 1) + '. ' + n, stepper); b.onclick = function () { go(i); }; });
    function go(i) {
      cur = i;
      secs.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      [].forEach.call(stepper.children, function (b, j) { b.classList.toggle('on', j === i); if (j < i) b.classList.add('done'); });
      var b = stepper.children[i]; if (b.scrollIntoView) b.scrollIntoView({ inline: 'center', block: 'nearest' });
      window.scrollTo(0, 0);
      if (scenes[i]) { scenes[i].stop(); scenes[i].go(0); }
      progress('sec' + i);
      if (i === 0 && scenes[0]) scenes[0].play();
      if (i === 5) { store.set('mv_done_' + def.id, '1'); showScore(); }
    }
    function nextBtn(parent, label, to) { var b = H('button', 'btn pri', label, parent); b.style.marginTop = '12px'; b.onclick = function () { go(to); }; return b; }

    // 1. Ouverture
    // durée estimée : étapes à regarder, cartes de préparation, exercices seuls ; arrondie à 5 min
    var nSteps = (def.ouverture && def.ouverture.steps ? def.ouverture.steps.length : 0) + (def.regarde && def.regarde.steps ? def.regarde.steps.length : 0);
    var mins = Math.max(5, Math.round((1 + nSteps * 0.3 + def.prepare.length * 0.4 + def.seul.length * 1.5) / 5) * 5);
    // objectif replié : la scène reste visible dès l'arrivée sur la page
    H('details', 'card obj', '<summary><span class="eyebrow">Objectif · environ ' + mins + ' min</span><span class="obj1">' + def.objectif.fr + '</span></summary><div class="ar">' + ar(def.objectif.ar) + '</div>' +
      (def.prerequis ? '<div class="eyebrow" style="margin-top:12px">Avant de commencer · قبل أن تبدأ</div><div class="small">' + def.prerequis.fr + '</div><div class="ar small">' + ar(def.prerequis.ar) + '</div>' : ''), secs[0]);
    var c0 = H('div', 'card', '', secs[0]);
    var cp = null;
    if (def.predire) {
      def.ouverture.end = def.ouverture.end || 'Je fais ma prédiction ▶';
      cp = predictCard(secs[0], def.predire, function (i) {
        score.pred = i === def.predire.a ? 1 : 0; score.predPick = i;
        var all = predStats(); all.by[def.id] = score.pred; store.set(PRED_KEY, JSON.stringify(all));
      }, function () { go(1); });
      cp.style.display = 'none';
      scenes[0] = scene(c0, def.ouverture, function () { if (cp.style.display === 'none') { cp.style.display = ''; cp.classList.add('arrive'); } if (cp.scrollIntoView) cp.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' }); }, { auto: true, autoEnd: true });
    } else {
      def.ouverture.end = def.ouverture.end || 'Je me prépare ▶';
      scenes[0] = scene(c0, def.ouverture, function () { go(1); }, { auto: true });
    }

    // figure facultative (core/fig.js) : chaîne SVG ou fonction qui la renvoie
    function figHTML(f) { try { var h = typeof f === 'function' ? f() : f; return h ? '<div class="figbox">' + h + '</div>' : ''; } catch (e) { return ''; } }

    // 2. Je me prépare
    var c1 = H('div', 'card', '<div class="eyebrow">Je me prépare · vrai ou faux ?</div>', secs[1]), left = def.prepare.length;
    var go2 = nextBtn(c1, 'Je regarde ▶', 2); go2.style.display = 'none';
    def.prepare.forEach(function (p, i) {
      var d = H('div', '', figHTML(p[3] || (def.figs && def.figs.prep && def.figs.prep[i])) + '<div class="q"><span class="qn">' + (i + 1) + '</span>' + p[0] + '</div><div class="tf"><button class="btn">Vrai</button><button class="btn">Faux</button></div><div class="fb" aria-live="polite"></div>');
      c1.insertBefore(d, go2);
      var bs = d.querySelectorAll('button'), fb = d.querySelector('.fb');
      function ans(x) {
        var ok = x === p[1]; if (ok) score.prep++; else progress(); feedback(fb, ok, (ok ? 'Juste. ' : 'Pas tout à fait. ') + p[2]);
        bs[0].disabled = bs[1].disabled = true; bs[x ? 0 : 1].classList.add(ok ? 'ok' : 'ko');
        if (--left === 0) go2.style.display = '';
      }
      bs[0].onclick = function () { ans(true); }; bs[1].onclick = function () { ans(false); };
    });

    // 3. Je regarde
    var c2 = H('div', 'card', '', secs[2]), verdict = null;
    def.regarde.end = def.regarde.end || 'Nous faisons ▶';
    if (def.predire) {
      verdict = H('div', 'card verdict', '', secs[2]); verdict.style.display = 'none';
      var lastSt = def.regarde.steps[def.regarde.steps.length - 1], prevRun = lastSt.run;
      lastSt.run = function (e, svg) { if (prevRun) prevRun(e, svg); showVerdict(); };
    }
    scenes[2] = scene(c2, def.regarde, function () { progress('regarde'); go(3); });
    function showVerdict() {
      var pr = def.predire;
      if (score.pred == null) { verdict.style.display = 'none'; return; }
      verdict.style.display = '';
      verdict.innerHTML = '<div class="eyebrow">Ma prédiction · الجواب</div>' +
        '<p>Tu avais prédit : <b>' + pr.o[score.predPick] + '</b>.</p>' +
        '<p>Réponse : <b>' + pr.o[pr.a] + '</b>. ' + (score.pred ? 'Prédiction juste.' : 'Pas cette fois, et c\'est utile : se tromper avant d\'apprendre aide à mieux retenir.') + '</p>' +
        '<p class="small">' + pr.e + '</p>' + (pr.ear ? '<div class="ar">' + ar(pr.ear) + '</div>' : '');
    }

    // 4. Nous faisons
    def.faisons.forEach(function (f, i) {
      var c = H('div', 'card', '<div class="eyebrow">Nous faisons · ' + (i + 1) + '. ' + f.title + '</div>', secs[3]);
      if (f.intro) H('p', 'small', f.intro, c);
      f.build(c, MV, function () { progress('f' + i); if (i === def.faisons.length - 1) nextBtn(c, 'Je fais seul ▶', 4); });
    });

    // 5. Je fais seul
    var c4 = H('div', 'card', '<div class="eyebrow">Je fais seul</div>', secs[4]), rest = def.seul.length;
    var fin = H('div', 'row', '', c4);
    def.seul.forEach(function (x, i) {
      var w = H('div', '', '<div class="eyebrow" style="margin-top:16px">' + x.lvl + '</div>' + figHTML(x.fig || (def.figs && def.figs.seul && def.figs.seul[i])));
      c4.insertBefore(w, fin);
      (x.o ? optQ : numQ)(w, x, function (first) { score.done++; if (first) score.seul++; if (--rest === 0) { bb.classList.add('pri'); bb.textContent = 'Bilan ▶'; } });
    });
    var bb = H('button', 'btn', 'Passer au bilan', fin); bb.style.marginTop = '12px'; bb.onclick = function () { go(5); };

    // 6. Bilan
    var c5 = H('div', 'card', '', secs[5]), ev = H('div', 'card eval', '', secs[5]), sent = false;
    eleveCard(secs[5], function () { if (score.done === def.seul.length) showScore(); });
    function showScore() {
      var P = def.prepare.length, N = def.seul.length, note = noteSur20(score.prep, P, score.seul, N);
      var key = 'mv_score_' + def.id, best = +(store.get(key) || -1);
      if (score.done === N && note > best) { store.set(key, String(note)); best = note; }
      if (score.done === N && !sent) {
        var h1 = document.querySelector('h1');
        sent = notifyResult({ title: 'Leçon : ' + (h1 ? h1.textContent : def.id), d: 0, good: score.prep + score.seul, asked: P + N, pct: Math.round(100 * (score.prep + score.seul) / (P + N)), pts: note, max: 20 });
      }
      if (score.done === N) badgeCheck(false);
      ev.innerHTML = '<div class="eyebrow">Mon évaluation</div>' +
        (score.done < N ? '<p class="small">Termine les ' + N + ' exercices de « Je fais seul » pour obtenir ta note. Exercices réussis : ' + score.done + ' sur ' + N + '.</p>' :
        '<div class="note20"><b>' + fmt(note, 1) + '</b><span>/ 20</span></div><div class="mention">' + mention(note) + '</div>') +
        '<table class="voc"><tr><td>Je me prépare : bonnes réponses</td><td class="mono">' + score.prep + ' / ' + P + '</td></tr>' +
        '<tr><td>Je fais seul : réussis du premier coup</td><td class="mono">' + score.seul + ' / ' + N + '</td></tr>' +
        (def.predire && score.pred != null ? '<tr><td>Ma prédiction dans cette leçon</td><td class="mono">' + (score.pred ? 'juste' : 'à retenir') + '</td></tr>' : '') +
        (predLine() ? '<tr><td>Mes prédictions justes (toutes les leçons)</td><td class="mono">' + predLine() + '</td></tr>' : '') +
        (best >= 0 ? '<tr><td>Ma meilleure note</td><td class="mono">' + fmt(best, 1) + ' / 20</td></tr>' : '') + '</table>' +
        '<p class="small">Une réponse juste après une erreur ou après l\'indice ne compte pas dans la note.</p>';
    }
    def.bilan.end = def.bilan.end || 'Recommencer ▶';
    scenes[5] = scene(c5, def.bilan, function () { go(0); });
    H('div', 'card', '<div class="eyebrow">À retenir</div>' + def.retenir.map(function (r) { return '<div class="retenir">' + r + '</div>'; }).join('') +
      '<div class="ar">' + ar(def.retenirAr) + '</div><table class="voc" style="margin-top:10px">' +
      def.voc.map(function (v) { return '<tr><td>' + v[0] + '</td><td>' + v[1] + '</td></tr>'; }).join('') + '</table>', secs[5]);

    tacheCard(def.id, secs[5]);
    labCard(def.id, secs[5]);
    proCard(def.id, secs[5]);
    go(0);
    MV.go = go;
  }

  // passerelle vers Pro : la même notion existe en version Pro (histoire racontée, expérience au doigt, défi chronométré)
  var PRO = {
    maths: { '1ac-angles': '1ac-angles', '1ac-fractions': '1ac-fractions-egales', '2ac-calcul-litteral': '2ac-calcul-litteral', '2ac-cosinus': '2ac-cosinus',
      '2ac-droites-remarquables': '2ac-droites-remarquables', '2ac-equations': '2ac-equations', '2ac-proportionnalite': '2ac-proportionnalite', '2ac-puissances': '2ac-puissances',
      '2ac-pyramides-cones': '2ac-pyramides-cones', '2ac-triangle-rectangle-cercle': '2ac-triangle-rectangle-cercle', '2ac-symetrie': '2ac-symetrie-axiale-3d',
      '3ac-agrandissement': '3ac-agrandissement-3d', '3ac-fonctions': '3ac-fonction-lineaire', '3ac-identites': '3ac-identites-remarquables', '3ac-ordre': '3ac-ordre',
      '3ac-racines-carrees': '3ac-racine-carree', '3ac-repere': '3ac-repere', '3ac-systemes': '3ac-systemes', '3ac-thales': '3ac-thales', '3ac-trigonometrie': '3ac-trigonometrie-3d',
      '3ac-vecteurs': '3ac-vecteurs-translation', '3ac-statistiques': '3ac-moyenne', '3ac-equations': '3ac-inequations' },
    pc: { '1ac-masse-volumique': '1ac-masse-volumique', '1ac-melanges': '1ac-melanges', '1ac-etats-matiere': '1ac-changements-etat', '1ac-lois-circuits': '1ac-serie-derivation',
      '2ac-air': '2ac-air-composition', '2ac-combustions': '2ac-combustions', '2ac-lois-reaction': '2ac-conservation-masse', '2ac-couleurs': '2ac-couleurs-lumiere',
      '2ac-courant-alternatif': '2ac-courant-alternatif', '2ac-lentilles': '2ac-lentilles', '2ac-loupe-oeil': '2ac-loupe-oeil', '2ac-molecules': '2ac-molecules-atomes',
      '2ac-pollution-air': '2ac-pollution-air', '2ac-propagation': '2ac-propagation-lumiere', '3ac-acides-bases': '3ac-ph', '3ac-energie-electrique': '3ac-energie-electrique',
      '3ac-equilibre-forces': '3ac-equilibre-deux-forces', '3ac-loi-ohm': '3ac-loi-ohm', '3ac-masse-poids': '3ac-poids-masse', '3ac-metaux-acides': '3ac-metaux-acides',
      '3ac-reactions-air': '3ac-metaux-oxydation', '3ac-tests-ions': '3ac-tests-ions', '3ac-vitesse-moyenne': '3ac-vitesse-moyenne' },
    svt: { '2ac-chaines-montagnes': '2ac-chaines-montagnes', '2ac-deformations': '2ac-deformations', '2ac-seismes': '2ac-seismes', '2ac-tectonique': '2ac-tectonique',
      '3ac-digestion': '3ac-digestion', '3ac-immunite': '3ac-immunite', '3ac-respiration-homme': '3ac-echanges-gazeux', '3ac-sang': '3ac-circulation' }
  };
  var ESSAI = { 'maths-3ac-repere': 1, 'svt-2ac-seismes': 1, 'pc-2ac-refraction': 1 };
  // pont vers les tâches explicites du même chapitre (taalim.men/taches), d'après tools/taches_map.json
  var TACHES = {"1ac-priorites":"maths-1ac-priorites","1ac-fractions":"maths-1ac-fractions","1ac-relatifs":"maths-1ac-relatifs","1ac-operations-relatifs":"maths-1ac-relatifs2","1ac-developpement":"maths-1ac-litteral","1ac-equations":"maths-1ac-equations","1ac-proportionnalite":"maths-1ac-proportionnalite","1ac-parallelogrammes":"maths-1ac-quadrilateres","1ac-cercle":"maths-1ac-cercle","1ac-angles":"maths-1ac-paralleles","2ac-rationnels":"maths-2ac-rationnels","2ac-puissances":"maths-2ac-puissances","2ac-calcul-litteral":"maths-2ac-litteral","2ac-equations":"maths-2ac-equations","2ac-ordre":"maths-2ac-ordre","2ac-pythagore":"maths-2ac-pythagore","2ac-statistique":"maths-2ac-statistiques","2ac-triangle-rectangle-cercle":"maths-2ac-cercle","2ac-translation":"maths-2ac-translation","3ac-racines-carrees":"maths-3ac-racines","3ac-identites":"maths-3ac-identites","3ac-ordre":"maths-3ac-ordre","3ac-equations":"maths-3ac-equations","3ac-systemes":"maths-3ac-systemes","3ac-trigonometrie":"maths-3ac-pythagore","3ac-fonctions":"maths-3ac-fonctions","3ac-thales":"maths-3ac-thales","3ac-repere":"maths-3ac-repere"};
  function tacheCard(id, box) {
    var sub = (location.hostname.split('.')[0] || ''), k = sub === 'maths' && TACHES[id];
    if (!k) return;
    var u = 'https://taalim.men/taches/' + k + '-t';
    H('div', 'card tache-bridge', '<div class="eyebrow">Applique ce que tu viens d\'apprendre</div>' +
      '<p>Trois tâches guidées sur ce chapitre : tu estimes, on essaie ensemble, puis tu vérifies seul.</p>' +
      '<div class="ar">' + ar('ثلاث مهام موجّهة في هذا الدرس: تقدّر، نجرّب معًا، ثم تتحقق وحدك.') + '</div>' +
      '<p class="tb" style="margin-top:10px"><a class="btn pri" href="' + u + '1">Tâche 1 ▶</a> <a class="btn" href="' + u + '2">Tâche 2</a> <a class="btn" href="' + u + '3">Tâche 3</a></p>', box);
  }
  // leçons 2AC : le labo du site 2AC (pc2ac, svt2ac), séance 2 de la leçon correspondante
  var LABS = {
    svt: { site: 'svt2ac', m: { '2ac-tectonique': 'tectonique', '2ac-seismes': 'seismes', '2ac-volcans': 'volcans', '2ac-roches-magmatiques': 'roches', '2ac-deformations': 'deformations', '2ac-chaines-montagnes': 'montagnes', '2ac-reproduction-animaux': 'animaux', '2ac-reproduction-plantes': 'plantes', '2ac-reproduction-homme': 'homme', '2ac-heredite': 'heredite' } },
    maths: { site: 'maths2ac', m: { '2ac-rationnels': '#/rat', '2ac-addition-rationnels': '#/add', '2ac-symetrie': '#/sym', '2ac-multiplication-rationnels': '#/mult', '2ac-droite-milieux': '#/mid', '2ac-quatre-operations': '#/qop', '2ac-droites-remarquables': '#/drt', '2ac-puissances': '#/pw', '2ac-calcul-litteral': '#/cl', '2ac-triangle-rectangle-cercle': '#/cer', '2ac-pythagore': '#/py', '2ac-cosinus': '#/cos', '2ac-equations': '#/eq', '2ac-translation': '#/tra', '2ac-ordre': '#/ord', '2ac-proportionnalite': '#/prop', '2ac-statistique': '#/stat', '2ac-pyramides-cones': '#/cone' } },
    pc: { site: 'pc2ac', m: { '2ac-air': 'air', '2ac-molecules': 'molecules', '2ac-combustions': 'combustions', '2ac-lois-reaction': 'lois', '2ac-matieres': 'matieres', '2ac-pollution-air': 'pollution', '2ac-lumiere': 'sources', '2ac-couleurs': 'couleurs', '2ac-propagation': 'propagation', '2ac-lentilles': 'lentilles', '2ac-loupe-oeil': 'lentilles', '2ac-courant-alternatif': 'alternatif', '2ac-installation-domestique': 'installation' } }
  };
  function labCard(id, box) {
    var sub = (location.hostname.split('.')[0] || ''), L = LABS[sub], k = L && L.m[id];
    if (!k) return;
    var u = 'https://' + L.site + '.taalim.men/#/l/' + k;
    if (k.charAt(0) === '#') {   // maths2ac : une leçon par page, pas de séances numérotées
      H('div', 'card tache-bridge', '<div class="eyebrow">La leçon 2AC</div>' +
        '<p>Cette notion en version longue : tu manipules, tu devines, puis tu t\'entraînes avec des exercices qui changent à chaque fois.</p>' +
        '<div class="ar">' + ar('هذا الدرس في نسخة مطوّلة: تحرّك وتخمّن، ثم تتمرّن على تمارين تتغيّر في كل مرة.') + '</div>' +
        '<p class="tb" style="margin-top:10px"><a class="btn pri" href="https://' + L.site + '.taalim.men/' + k + '">Ouvrir la leçon ▶</a></p>', box);
      return;
    }
    H('div', 'card tache-bridge', '<div class="eyebrow">Le labo 2AC</div>' +
      '<p>La même leçon en cinq séances courtes : une énigme, un labo que tu manipules, le lexique, un quiz, un mémo.</p>' +
      '<div class="ar">' + ar('نفس الدرس في خمس حصص قصيرة: لغز، ومختبر تحرّكه بيدك، ومعجم، واختبار، وخلاصة.') + '</div>' +
      '<p class="tb" style="margin-top:10px"><a class="btn pri" href="' + u + '/2">Ouvrir le labo ▶</a> <a class="btn" href="' + u + '/1">L\'énigme</a></p>', box);
  }
  function proCard(id, box) {
    var sub = (location.hostname.split('.')[0] || '').replace(/^www$/, ''), m = PRO[sub], pid = m && m[id];
    if (!pid) return;
    var full = sub + '-' + pid, essai = !!ESSAI[full];
    var href = essai ? 'https://taalim.men/essai-pro/' + full : 'https://taalim.men/#pro-t';
    H('div', 'card pro-bridge', '<div class="eyebrow">Aller plus loin</div>' +
      '<p>Cette notion existe en version Pro : une histoire racontée, une expérience que tu manipules du doigt, un défi chronométré.</p>' +
      '<div class="ar">' + ar('هذا الدرس موجود في نسخة Pro: قصة مسرودة، وتجربة تحرّكها بإصبعك، وتحدٍّ بالوقت.') + '</div>' +
      '<p style="margin-top:10px"><a class="btn pri" href="' + href + '">' + (essai ? 'Essayer la leçon Pro, offerte' : 'Découvrir les leçons Pro') + '</a></p>', box);
  }

  // accueil : une carte « Où j'en suis » (niveau, progression, prochaine étape, révision du jour)
  function gateway() {
    var hero = document.querySelector('.hero'); if (!hero) return;
    var links = [].slice.call(document.querySelectorAll('a[data-lesson]'));
    if (!links.length) return;
    function lvOf(a) { var n = a; while (n && !(n.tagName === 'H2' && n.id)) n = n.previousElementSibling; return n ? n.id : ''; }
    var done = function (a) { return !!store.get('mv_done_' + a.getAttribute('data-lesson')); };
    var last = store.get('mv_last'), cur = null;
    links.forEach(function (a) { if (a.getAttribute('data-lesson') === last) cur = a; });
    var lv = cur ? lvOf(cur) : lvOf(links[0]);
    var mine = links.filter(function (a) { return lvOf(a) === lv; });
    var nDone = mine.filter(done).length, nxt = null, verb = 'Commencer';
    if (cur && !done(cur)) { nxt = cur; verb = 'Continuer'; }
    else {
      var from = cur ? mine.indexOf(cur) + 1 : 0;
      nxt = mine.slice(from).concat(mine.slice(0, from)).filter(function (a) { return !done(a); })[0] || null;
      if (nxt && nDone) verb = 'Suite';
    }
    var rev = null; try { rev = JSON.parse(store.get('mv_rev1') || 'null'); } catch (_) {}
    var today = (function () { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); })();
    var nDue = rev && rev.cards ? Object.keys(rev.cards).filter(function (k) { return rev.cards[k][1] <= today; }).length : 0;
    var c = H('div', 'card gate', '', null); hero.parentNode.insertBefore(c, hero.nextSibling);
    var h = lv ? lv.replace(/^n/, '') + 'AC' : '';
    H('div', 'eyebrow', 'Où j\'en suis' + (h ? ' · ' + h : '') + ' · أين وصلت', c);
    H('div', 'gate-n', nDone ? '<b>' + nDone + '</b> sur ' + mine.length + ' leçons terminées' : 'Premier pas : une leçon de 10 minutes', c);
    var bar = H('div', 'bar', '<i></i>', c); bar.firstChild.style.width = Math.round(100 * nDone / mine.length) + '%';
    if (nxt) {
      var a = H('a', 'btn pri big', '', c); a.href = nxt.getAttribute('href');
      a.textContent = verb + ' : ' + nxt.querySelector('b').textContent + ' ▶';
    } else H('p', 'small', 'Toutes les leçons de ce niveau sont terminées. Passe un examen ou lance la révision du jour.', c);
    var r = H('a', 'btn', '', c); r.href = 'revision/';
    r.textContent = nDue ? 'Révision du jour · ' + nDue + (nDue > 1 ? ' cartes à revoir' : ' carte à revoir') : 'Révision du jour · 5 minutes';
    badgeCheck(true);
    // ma série : les 7 derniers jours, et la prochaine étape à franchir
    var di = daysInfo(), DJ = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], wd = (new Date().getDay() + 6) % 7;
    var sr = H('div', 'streak', '', c);
    sr.innerHTML = '<div class="days" aria-hidden="true">' + di.week.map(function (on, i) { return '<i class="' + (on ? 'on' : '') + (i === 6 ? ' now' : '') + '"><b>' + DJ[(wd - 6 + i + 14) % 7] + '</b></i>'; }).join('') + '</div>' +
      '<div class="st"><b>' + (di.n ? di.n + ' jour' + (di.n > 1 ? 's' : '') + ' de suite' : 'Commence ta série') + '</b><span class="small">' +
      (di.today ? 'Aujourd\'hui compte déjà.' : di.n ? 'Une réponse juste aujourd\'hui pour la garder.' : 'Une réponse juste par jour suffit.') + '</span></div>';
    var got = badgeEarned(), st = badgeStats(), nb = Object.keys(got).length;
    var nextB = BADGES.filter(function (b) { return !got[b.id]; }).sort(function (a, b) { return (b.t ? st[b.k] / b.t : 0) - (a.t ? st[a.k] / a.t : 0); })[0];
    var pl = H('a', 'parc', '', c); pl.href = 'parcours/';
    pl.innerHTML = '<span class="chips">' + BADGES.map(function (b) { return '<i class="' + (got[b.id] ? 'on' : '') + '" title="' + b.n + '"></i>'; }).join('') + '</span>' +
      '<span><b>Mon parcours : ' + nb + ' / ' + BADGES.length + '</b>' + (nextB ? '<span class="small">Prochaine étape : ' + nextB.n + ' · ' + Math.min(st[nextB.k], nextB.t) + ' / ' + nextB.t + '</span>' : '') + '</span><span aria-hidden="true">▶</span>';
  }

  // accueil : un seul niveau visible, les 3 prochaines leçons, le reste derrière un bouton
  function declutter() {
    var nav = document.querySelector('nav.lvl'), hs = [].slice.call(document.querySelectorAll('main > h2[id]'));
    if (!nav || !hs.length) return;
    var groups = hs.map(function (h) {
      var items = [], n = h.nextElementSibling;
      while (n && !(n.tagName === 'H2' && n.id)) { if (n.classList.contains('lesson') && n.hasAttribute('data-lesson')) items.push(n); n = n.nextElementSibling; }
      return { id: h.id, h: h, items: items };
    });
    // l'évaluation en ligne compacte ; la révision du jour vit déjà dans la carte « Où j'en suis »
    [].forEach.call(document.querySelectorAll('a.lesson.exam'), function (a) {
      if (a.getAttribute('href') === 'revision/' && document.querySelector('.gate')) a.style.display = 'none'; else a.classList.add('compact');
    });
    var gate = document.querySelector('.gate'), cur = store.get('mv_lvl');
    var last = store.get('mv_last'), lastA = last && document.querySelector('a[data-lesson="' + last + '"]');
    function gid(a) { for (var i = 0; i < groups.length; i++) if (groups[i].items.indexOf(a) >= 0) return groups[i].id; return ''; }
    var start = lastA ? gid(lastA) : '';
    if (!start) start = (groups.filter(function (g) { return g.items.length; })[0] || groups[0]).id;
    var active = start, expanded = false;
    var tabs = [].slice.call(nav.querySelectorAll('a'));
    // même règle que la carte du haut : leçon en cours, sinon la suivante non terminée, sinon la première
    function isDone(a) { return !!store.get('mv_done_' + a.getAttribute('data-lesson')); }
    function startIdx(g) {
      var n = g.items.length, ci = lastA ? g.items.indexOf(lastA) : -1;
      if (ci >= 0 && !isDone(lastA)) return ci;
      for (var k = 0; k < n; k++) { var i = (Math.max(ci + 1, 0) + k) % n; if (!isDone(g.items[i])) return i; }
      return 0;
    }
    function render() {
      groups.forEach(function (g) {
        var on = g.id === active; g.h.style.display = on ? '' : 'none';
        var firstTodo = startIdx(g);
        var from = Math.max(0, Math.min(firstTodo, g.items.length - 3));
        g.items.forEach(function (a, i) { a.style.display = on && (expanded || (i >= from && i < from + 3)) ? '' : 'none'; });
        var more = g.h.nextElementSibling; while (more && !more.classList.contains('more') && !(more.tagName === 'H2' && more.id)) more = more.nextElementSibling;
        if (more && more.classList.contains('more')) more.style.display = on && g.items.length > 3 ? '' : 'none';
      });
      tabs.forEach(function (t) { var on = t.getAttribute('href') === '#' + active; t.classList.toggle('on', on); t.setAttribute('aria-current', on ? 'true' : 'false'); });
      groups.forEach(function (g) { if (g.btn) g.btn.textContent = expanded ? 'Voir moins' : 'Toutes les leçons du niveau (' + g.items.length + ')'; });
    }
    groups.forEach(function (g) {
      var m = H('div', 'more', '<button class="btn" type="button"></button>', null);
      var last = g.items.length ? g.items[g.items.length - 1] : g.h;
      last.parentNode.insertBefore(m, last.nextSibling);
      g.btn = m.firstChild; g.btn.onclick = function () { expanded = !expanded; render(); };
    });
    tabs.forEach(function (t) { t.addEventListener('click', function (e) { e.preventDefault(); active = t.getAttribute('href').slice(1); expanded = false; store.set('mv_lvl', active); render(); }); });
    if (cur && groups.some(function (g) { return g.id === cur; }) && !lastA) active = cur;
    render();
  }

  // accueil : coche les leçons terminées
  function home() {
    gateway();
    [].forEach.call(document.querySelectorAll('[data-lesson]'), function (a) {
      var id = a.getAttribute('data-lesson'), sc = store.get('mv_score_' + id);
      if (store.get('mv_done_' + id)) { var n = a.querySelector('.n'); if (n) n.textContent = '✓'; }
      if (sc) { var t = H('span', 'badge', fmt(+sc, 1) + '/20', null); a.appendChild(t); }
    });
    declutter();
  }


  /* ---------- étapes (badges) : individuelles, jamais comparées entre élèves ---------- */
  var BADGES = [
    { id: 'pas1', fam: 'Compréhension', n: 'Premier pas', ar: 'الخطوة الأولى', d: 'Terminer une leçon', k: 'lessons', t: 1 },
    { id: 'lec5', fam: 'Compréhension', n: 'Cinq leçons', ar: 'خمسة دروس', d: 'Terminer cinq leçons', k: 'lessons', t: 5 },
    { id: 'lec15', fam: 'Compréhension', n: 'Quinze leçons', ar: 'خمسة عشر درساً', d: 'Terminer quinze leçons', k: 'lessons', t: 15 },
    { id: 'exc3', fam: 'Excellence', n: 'Maîtrise nette', ar: 'إتقان واضح', d: 'Obtenir 16/20 ou plus à trois leçons', k: 'excel', t: 3 },
    { id: 'reg3', fam: 'Régularité', n: 'Trois jours de suite', ar: 'ثلاثة أيام متتالية', d: 'Travailler trois jours de suite (une leçon ou la révision)', k: 'streak', t: 3 },
    { id: 'reg7', fam: 'Régularité', n: 'Une semaine de suite', ar: 'أسبوع متتال', d: 'Travailler sept jours de suite (une leçon ou la révision)', k: 'streak', t: 7 },
    { id: 'mem10', fam: 'Mémoire', n: 'Mémoire solide', ar: 'ذاكرة راسخة', d: 'Maîtriser dix cartes de révision', k: 'master', t: 10 },
    { id: 'mem30', fam: 'Mémoire', n: 'Mémoire d\'acier', ar: 'ذاكرة فولاذية', d: 'Maîtriser trente cartes de révision', k: 'master', t: 30 },
    { id: 'int5', fam: 'Intuition', n: 'Esprit curieux', ar: 'عقل فضولي', d: 'Faire cinq prédictions avant d\'apprendre', k: 'preds', t: 5 }
  ];
  function dayNo() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); }
  function badgeStats() {
    var o = { lessons: 0, excel: 0, master: 0, streak: 0, preds: 0 };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k.indexOf('mv_done_') === 0) o.lessons++;
        else if (k.indexOf('mv_score_') === 0 && +localStorage.getItem(k) >= 16) o.excel++;
      }
    } catch (e) {}
    var rev = null; try { rev = JSON.parse(store.get('mv_rev1') || 'null'); } catch (e) {}
    if (rev && rev.cards) o.master = Object.keys(rev.cards).filter(function (c) { return rev.cards[c][0] >= 3; }).length;
    if (rev && rev.streak && rev.streak.last >= dayNo() - 1) o.streak = rev.streak.n || 0;
    o.streak = Math.max(o.streak, daysInfo().n);
    o.preds = Object.keys(predStats().by).length;
    return o;
  }
  function badgeEarned() { try { return JSON.parse(store.get('mv_badges') || '{}') || {}; } catch (e) { return {}; } }
  // enregistre les étapes atteintes ; avec quiet = false, annonce les nouvelles
  function badgeCheck(quiet) {
    var st = badgeStats(), got = badgeEarned(), fresh = [];
    BADGES.forEach(function (b) { if (!got[b.id] && st[b.k] >= b.t) { got[b.id] = dayNo(); fresh.push(b); } });
    if (fresh.length) store.set('mv_badges', JSON.stringify(got));
    if (fresh.length && !quiet) badgeToast(fresh);
    return fresh;
  }
  function badgeToast(list) {
    var PARC = document.body && document.body.hasAttribute('data-home') ? 'parcours/' : '../parcours/';
    var old = document.querySelector('.toast'); if (old) old.remove();
    var t = H('div', 'toast', '', document.body); t.setAttribute('role', 'status');
    t.innerHTML = '<div class="eyebrow">Étape franchie · <span class="ar">مرحلة جديدة</span></div>' +
      list.map(function (b) { return '<div><b>' + b.n + '</b> <span class="small">' + b.d + '</span></div>'; }).join('') +
      '<a class="btn" href="' + PARC + '">Voir mon parcours</a><button class="btn" type="button" aria-label="Fermer">Fermer</button>';
    t.querySelector('button').onclick = function () { t.remove(); };
    setTimeout(function () { if (t.parentNode) t.remove(); }, 12000);
  }

  var MV = window.MV = { notifyResult: notifyResult, eleveCard: eleveCard, S: S, T: T, H: H, show: show, ar: ar, fmt: fmt, parseNum: parseNum, noteSur20: noteSur20, mention: mention, fullscreenBtn: fullscreenBtn, numQ: numQ, optQ: optQ, tapQ: tapQ, guide: guide, slider: slider, hud: hudBox, lesson: lesson, store: store, badges: { defs: BADGES, stats: badgeStats, earned: badgeEarned, check: badgeCheck } };
  notifyOpen();
  if (document.body && document.body.hasAttribute('data-home')) { home(); var hero = document.querySelector('.hero'); if (hero) themeBtn(hero, hero.firstChild); }
})();
