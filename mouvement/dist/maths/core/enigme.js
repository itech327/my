/* Énigme du jour : une question courte par matière, la même pour tous ce jour-là (window.MVE). */
(function () {
  'use strict';
  var R = window.MVE || [], box = document.getElementById('enigme');
  if (!box || !R.length || !window.MV) return;
  var H = window.MV.H, store = window.MV.store;
  var d = new Date(), day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), hsh = 0;
  for (var i = 0; i < day.length; i++) hsh = (hsh * 31 + day.charCodeAt(i)) >>> 0;
  var r = R[hsh % R.length], saved = {};
  try { saved = JSON.parse(store.get('mv_enigme') || '{}') || {}; } catch (_) {}
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var card = H('div', 'card enigme', '<div class="eyebrow">Énigme du jour · لغز اليوم</div><p class="q">' + esc(r.q) + '</p><p class="ar">' + esc(r.qa || '') + '</p>', box);
  var opts = H('div', 'opts', '', card), fb = H('p', 'small', '', card);
  fb.setAttribute('aria-live', 'polite');
  function reveal(k) {
    [].forEach.call(opts.children, function (b, j) { b.disabled = true; var n = +b.getAttribute('data-k'); if (n === r.a) b.classList.add('ok'); else if (n === k) b.classList.add('ko'); });
    fb.innerHTML = '<b>' + (k === r.a ? 'Exact.' : 'Pas tout à fait.') + '</b> ' + esc(r.e) + (r.ea ? '<span class="ar" style="display:block">' + esc(r.ea) + '</span>' : '');
  }
  // ordre d'affichage aléatoire (Vrai/Faux et Oui/Non restent en place)
  var order = r.o.map(function (_, i) { return i; });
  if (!r.o.every(function (t) { return /^\s*(vrai|faux|oui|non)\b/i.test(t); })) {
    for (var n = order.length - 1; n > 0; n--) { var m = Math.floor(Math.random() * (n + 1)), x = order[n]; order[n] = order[m]; order[m] = x; }
  }
  order.forEach(function (k) {
    var t = r.o[k], b = H('button', 'btn', esc(t), opts);
    b.setAttribute('data-k', k);
    b.onclick = function () { store.set('mv_enigme', JSON.stringify({ day: day, pick: k })); reveal(k); };
  });
  if (saved.day === day && typeof saved.pick === 'number' && saved.pick < r.o.length) reveal(saved.pick);
})();
