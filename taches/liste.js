/* Liste des tâches explicites : ce que l'élève a déjà fait, lu dans ce navigateur seulement.
   Les pages de tâches écrivent localStorage['tache:' + chemin] = { first: { idQuestion: juste du premier coup }, errs }.
   Ce script ne fait que lire ces clés, et retient la dernière tâche ouverte depuis cette liste (tx:last). Rien ne quitte l'appareil. */
(function () {
  'use strict';
  var LS; try { LS = window.localStorage; LS.getItem('x'); } catch (_) { return; }
  function rec(id) {
    var raw = LS.getItem('tache:/taches/' + id + '.html') || LS.getItem('tache:/taches/' + id);
    if (!raw) return null;
    try { var o = JSON.parse(raw), f = o.first || {}, ks = Object.keys(f), chk = ks.filter(function (k) { return /^c\d/.test(k); });
      return { asked: ks.length, good: ks.filter(function (k) { return f[k]; }).length, done: chk.length > 0, cGood: chk.filter(function (k) { return f[k]; }).length, cAll: chk.length };
    } catch (_) { return null; }
  }
  var links = [].slice.call(document.querySelectorAll('.lec .taches a[href^="taches/"]')), order = [], byId = {};
  links.forEach(function (a) {
    var id = a.getAttribute('href').replace(/^taches\//, '').replace(/\.html$/, ''), r = rec(id);
    order.push(id); byId[id] = { a: a, r: r };
    a.addEventListener('click', function () { try { LS.setItem('tx:last', id); } catch (_) {} });
    if (!r) return;
    var m = document.createElement('em'); m.className = 'st ' + (r.done ? 'done' : 'started');
    m.textContent = r.done ? '✓ ' + r.cGood + '/' + r.cAll : 'en cours';
    m.setAttribute('aria-label', r.done ? 'Terminée : ' + r.cGood + ' sur ' + r.cAll + ' du premier coup' : 'Commencée');
    a.appendChild(m);
    var det = a.closest('details'); if (det) det.classList.add('touched');
  });
  var nDone = order.filter(function (id) { return byId[id].r && byId[id].r.done; }).length;
  var last = LS.getItem('tx:last'); if (!byId[last]) last = null;
  // la suite : la tâche après la dernière ouverte si celle-ci est finie, sinon elle-même
  var next = null;
  if (last) { var r = byId[last].r, i = order.indexOf(last); next = r && r.done ? order.slice(i + 1).filter(function (id) { return !(byId[id].r && byId[id].r.done); })[0] : last; }
  if (!next) next = order.filter(function (id) { return !(byId[id].r && byId[id].r.done); })[0];
  var box = document.getElementById('suite'); if (!box || !next) return;
  var t = byId[next].a.querySelector('span').firstChild.textContent, lec = byId[next].a.closest('details').querySelector('summary span').firstChild.textContent;
  var resume = last === next && byId[next].r;
  box.innerHTML = '<a class="suite" href="taches/' + next + '.html">' +
    '<span class="k">' + (resume ? 'Reprendre où tu t\u2019es arrêté' : last ? 'La suite pour toi' : 'Pour commencer') + '</span>' +
    '<b>' + t + '</b><span class="l">' + lec + '</span>' +
    '<span class="n">' + (nDone ? nDone + ' tâche' + (nDone > 1 ? 's' : '') + ' terminée' + (nDone > 1 ? 's' : '') + ' sur ' + order.length : order.length + ' tâches, trois par leçon') + '</span></a>';
  box.querySelector('a').addEventListener('click', function () { try { LS.setItem('tx:last', next); } catch (_) {} });
  box.hidden = false;
})();
