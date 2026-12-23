/* Deux voix discutent la question, avec la réplique écrite. Rien ne joue sans un geste de l'élève. */
(() => {
const fig = document.querySelector('#hk figure'); if (!fig) return;
const a = new Audio(VOIX), b = document.createElement('button'), c = document.createElement('p');
b.type = 'button'; b.id = 'voix'; c.id = 'rep'; c.dir = 'rtl'; c.lang = 'ar'; c.hidden = true;
const paint = on => { b.innerHTML = on ? '❚❚ <span lang="ar">وقّف</span>' : (LIGNES.length > 1 ? '▶ <span lang="ar">سمع النقاش</span>' : '▶ <span lang="ar">سمع التحدي</span>'); b.classList.toggle('on', on); };
paint(false);
b.onclick = () => a.paused ? a.play().catch(() => paint(false)) : a.pause();
a.onplay = () => paint(true); a.onpause = a.onended = () => paint(false);
a.ontimeupdate = () => { const l = [...LIGNES].reverse().find(x => a.currentTime >= x[0]); if (!l) return; c.hidden = false; c.innerHTML = '<b></b> '; c.firstChild.textContent = l[1] + ':'; c.append(l[2]); c.className = l[1] === 'سلمى' ? 's' : 'i'; };
fig.after(b, c);
addEventListener('hashchange', () => a.pause());
})();
