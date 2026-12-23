/* Essai : la voix du crochet. Un grand bouton sous la scène ; rien ne joue sans un geste de l'élève. */
(() => {
const fig = document.querySelector('#hk figure'); if (!fig) return;
const a = new Audio(VOIX), b = document.createElement('button');
b.type = 'button'; b.id = 'voix';
const paint = on => { b.innerHTML = on ? '❚❚ <span lang="ar">وقّف</span>' : '▶ <span lang="ar">سمع السؤال</span>'; b.classList.toggle('on', on); };
paint(false);
b.onclick = () => a.paused ? a.play().catch(() => paint(false)) : a.pause();
a.onplay = () => paint(true); a.onpause = a.onended = () => paint(false);
fig.after(b);
addEventListener('hashchange', () => a.pause());
})();
