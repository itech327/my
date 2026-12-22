/* Essai : la tâche une étape à la fois. L'étape suit le # de l'adresse (bouton retour du téléphone). Rien n'est verrouillé ni reconstruit. */
(() => {
const $ = s => document.querySelector(s);
const head = $('#head'), secs = [...document.querySelectorAll('#main > [id^="s-"]')], foot = $('#foot');
if (!secs.length) return;
// sections longues : une règle, ou une question, par étape
const SPLIT = { 's-retiens': ':scope > .mini', 's-verifie': ':scope > .q, :scope > .ex' };
const steps = [{ el: head }], bar = document.createElement('div'); bar.id = 'pasbar';
secs.forEach(el => { const parts = SPLIT[el.id] ? [...el.querySelectorAll(SPLIT[el.id])] : [];
  if (parts.length < 2) steps.push({ el, hash: '#' + el.id });
  else parts.forEach((part, k) => steps.push({ el, parts, k, hash: '#' + el.id + (k ? '.' + (k + 1) : '') })); });
bar.innerHTML = '<button type="button" class="prev" aria-label="Retour · رجوع">←</button><span></span><button type="button" class="next">Suivant · <bdi lang="ar">التالي</bdi> →</button><button type="button" class="all">Tout</button>';
document.body.appendChild(bar);
[head, ...secs, foot].forEach(e => e && (e.dataset.pas = ''));
steps.forEach(t => t.parts && [...t.el.children].forEach(c => c.dataset.pas = ''));
let all = false, cur = 0;
const index = () => Math.max(0, steps.findIndex(t => t.hash === location.hash));
const go = i => { if (i === 0) { history.pushState(null, '', location.pathname + location.search); show(); } else location.hash = steps[i].hash; };
function show() {
  cur = index();
  document.body.classList.toggle('pas-on', !all);
  const now = steps[cur];
  [head, ...secs].forEach(e => e.hidden = !all && e !== now.el);
  // dans une section découpée : la partie courante, le titre, l'intro au début, le bilan à la fin
  steps.forEach(t => { if (!t.parts || t.k) return; const on = !all && t.el === now.el, first = t.el.querySelector('h2');
    [...t.el.children].forEach(c => { const i = t.parts.indexOf(c);
      c.hidden = on && (i >= 0 ? i !== now.k : c.tagName === 'P' ? now.k > 0 : c.id === 'qres' ? now.k < t.parts.length - 1 : false); }); });
  if (foot) foot.hidden = !all && cur !== steps.length - 1;
  bar.querySelector('span').textContent = all ? '' : `${cur + 1} / ${steps.length}`;
  bar.querySelector('.prev').disabled = all || cur === 0;
  bar.querySelector('.next').disabled = all || cur === steps.length - 1;
  bar.querySelector('.all').textContent = all ? 'Pas à pas · خطوة خطوة' : 'Tout';
  if (!all) scrollTo(0, 0);
}
bar.querySelector('.prev').onclick = () => go(cur - 1);
bar.querySelector('.next').onclick = () => go(cur + 1);
bar.querySelector('.all').onclick = () => { all = !all; show(); };
addEventListener('hashchange', show); addEventListener('popstate', show);
show();
})();
