/* Essai : la tâche une étape à la fois. L'étape suit le # de l'adresse (bouton retour du téléphone). Rien n'est verrouillé ni reconstruit. */
(() => {
const $ = s => document.querySelector(s);
const head = $('#head'), secs = [...document.querySelectorAll('#main > [id^="s-"]')], foot = $('#foot');
if (!secs.length) return;
const steps = [head, ...secs], bar = document.createElement('div'); bar.id = 'pasbar';
bar.innerHTML = '<button type="button" class="prev" aria-label="Retour · رجوع">←</button><span></span><button type="button" class="next">Suivant · <bdi lang="ar">التالي</bdi> →</button><button type="button" class="all">Tout</button>';
document.body.appendChild(bar);
steps.forEach(e => e.dataset.pas = ''); if (foot) foot.dataset.pas = '';
let all = false, cur = 0;
const index = () => Math.max(0, steps.findIndex(e => e.id && '#' + e.id === location.hash));
const go = i => { if (i === 0) { history.pushState(null, '', location.pathname + location.search); show(); } else location.hash = steps[i].id; };
function show() {
  cur = index();
  document.body.classList.toggle('pas-on', !all);
  steps.forEach((e, i) => e.hidden = !all && i !== cur);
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
