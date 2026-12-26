/* « Retour à la porte » · العودة إلى الباب
   Chargé dans les leçons de pro.taalim.men (injecté par functions/_middleware.js de pro-site).
   Quand la leçon a été ouverte depuis une porte du jeu (?bab=<carte>&porte=<n>), affiche un bouton
   qui ramène à la carte. La classe vient de localStorage « bab_cls » (même origine que le jeu).
   Aucune donnée envoyée, rien d’autre n’est lu. */
/* Progression : quand le bilan d'une leçon s'affiche (#rep), son nom est noté sur cet appareil (« pro_done »),
   lu par la bibliothèque. Aucune donnée envoyée. */
(function () {
  var m = location.pathname.match(/\/lecons\/([a-z0-9-]+)(?:\.html)?$/);
  if (!m) return;
  var watch = new MutationObserver(function () {
    var rep = document.getElementById('rep');
    if (!rep || rep.hidden) return;
    watch.disconnect();
    try {
      var done = JSON.parse(localStorage.getItem('pro_done') || '[]');
      if (done.indexOf(m[1]) < 0) done.push(m[1]);
      localStorage.setItem('pro_done', JSON.stringify(done));
    } catch (e) {}
  });
  watch.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();
(function () {
  try {
    var q = new URLSearchParams(location.search), bab = q.get('bab') || '', porte = q.get('porte') || '';
    if (bab) sessionStorage.setItem('bab_retour', JSON.stringify({ bab: bab, porte: porte }));
    else { var s = JSON.parse(sessionStorage.getItem('bab_retour') || 'null'); if (s) { bab = s.bab; porte = s.porte; } }
    if (!/^[a-z0-9-]{3,40}$/.test(bab) || !/^[1-4]?$/.test(porte)) return;
    var cls = ''; try { cls = localStorage.getItem('bab_cls') || ''; } catch (e) {}
    var href = '/jeu/' + bab + '.html' + (/^[\w-]{1,20}$/.test(cls) ? '?cls=' + encodeURIComponent(cls) : '');
    var a = document.createElement('a');
    a.href = href; a.className = 'bab-retour'; a.setAttribute('aria-label', 'Retour à la porte ' + porte + ' du jeu');
    a.innerHTML = '<span>← ' + (porte === '4' ? 'Retour au coffre' : 'Retour à la porte ' + porte) + '</span><span lang="ar" dir="rtl">العودة إلى ' + (porte === '4' ? 'الصندوق' : 'الباب') + '</span>';
    var st = document.createElement('style');
    st.textContent = '.bab-retour{position:fixed;left:12px;bottom:12px;z-index:9999;display:flex;flex-direction:column;gap:2px;padding:8px 14px;border-radius:12px;background:#1e1a2b;color:#f2eff9;font:600 14px/1.3 Figtree,system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.35);border:1px solid #6ccdb6}.bab-retour span[lang=ar]{font-family:"IBM Plex Sans Arabic","Noto Naskh Arabic",sans-serif;font-weight:500;font-size:13px;color:#6ccdb6}.bab-retour:focus-visible{outline:3px solid #ffcf5c;outline-offset:2px}body{padding-bottom:76px}@media print{.bab-retour{display:none}}';
    a.addEventListener('click', function () { sessionStorage.removeItem('bab_retour'); });
    var add = function () { document.head.appendChild(st); document.body.appendChild(a); };
    if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  } catch (e) {}
})();
