/* Prototype : accroche en tête d'une tâche explicite (méthode skills/lecon-accroche). Ajouté après le moteur, sans le modifier. */
(() => {
const served = /^https?:$/.test(location.protocol);
// la fenêtre de session ne coupe plus le début : elle est proposée au premier exercice, avant toute réponse notée
let hadSkip = false;
try { hadSkip = sessionStorage.getItem('lab_skip') === '1'; sessionStorage.setItem('lab_skip', '1'); } catch (_) {}
const $ = s => document.querySelector(s);
const SVG = `<svg class="scn" viewBox="0 0 360 230" role="img" aria-label="Une échelle contre un mur : 75 degrés au sol, 90 degrés au pied du mur, l'angle en haut est inconnu">
<path class="l" d="M30 200H330M270 200V16"/>
<g class="wall"><path d="M270 40h22M270 70h22M270 100h22M270 130h22M270 160h22"/></g>
<g class="secA"><path class="c1" d="M229.6 200 L259.6 200 A30 30 0 0 0 237.4 171 Z"/></g>
<g class="secB"><path class="c2" d="M270 200 v-24 h-24 v24 Z"/></g>
<g class="secC"><path class="c3" d="M270 49.3 L251.9 116.9 A70 70 0 0 0 270 119.3 Z"/></g>
<path class="ladder" d="M229.6 200L270 49.3"/>
<path class="rung" d="M234 183l12 3M240 161l12 3M246 139l12 3M252 117l12 3M258 95l12 3"/>
<g class="swing"><path class="l thin" d="M250 122V146"/><path class="pot" d="M241 146h18l-3 17h-12z"/></g>
<text x="186" y="192">75°</text><text x="276" y="192">90°</text><text class="q" x="236" y="94">?</text>
<g class="scn-rev"><path class="l thin" d="M40 118H180"/>
<path class="c1 m1" d="M110 118 L162 118 A52 52 0 0 0 123.5 67.8 Z"/><path class="c2 m2" d="M110 118 L123.5 67.8 A52 52 0 0 0 59.8 104.5 Z"/><path class="c3 m3" d="M110 118 L59.8 104.5 A52 52 0 0 0 58 118 Z"/>
<text x="110" y="140" text-anchor="middle">75° + 90° + 15° = 180°</text></g>
</svg>`;
const box = document.createElement('section'); box.id = 'hk';
box.innerHTML = `<figure>${SVG}<figcaption aria-live="polite"></figcaption></figure>
<p class="tease">Le haut de l’échelle est hors de portée. Tu peux quand même connaître son angle avec le mur, sans monter.</p>
<p class="tease ar" dir="rtl" lang="ar">أعلى السلم بعيد عن يدك. ومع ذلك يمكنك معرفة زاويته مع الحائط دون أن تصعد.</p>
<p class="bet"><b>Ton estimation</b> · <span lang="ar">تقديرك</span> : l’angle en haut mesure…</p>
<div class="opts"><button type="button" class="opt">105°</button><button type="button" class="opt">15°</button><button type="button" class="opt">165°</button></div>
<a class="go" href="#s-prep" hidden>Je commence · <span lang="ar">أبدأ</span> ↓</a>
<p class="note">Aucun nom demandé. Une visite anonyme (page, heure, pays) est signalée à l’enseignant. <a href="../confidentialite.html" target="_blank" rel="noopener">Confidentialité</a></p>`;
const head = $('#head'), brand = head.querySelector('.brand');
brand.after(box);
// le pari est enregistré ; la réponse n'apparaît qu'après 3 réponses justes du premier coup, ou à la fin de la série « Je vérifie »
let bet = '', open = false, ended = false;
const reveal = () => { open = true;
  box.querySelector('.scn').classList.add('rev');
  box.querySelector('figcaption').innerHTML = `Ton estimation : <bdi dir="ltr">${bet}</bdi>. Les trois angles du triangle, posés côte à côte, forment une ligne droite : 180°. Il suffit d’en connaître deux.<span class="ar" dir="rtl" lang="ar">زوايا المثلث الثلاث، جنباً إلى جنب، تكوّن خطاً مستقيماً: <bdi dir="ltr">180°</bdi>. تكفي معرفة اثنتين.</span>`;
};
box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
  box.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b));
  bet = b.textContent;
  if (open) return reveal();
  if (ended) return announce();
  box.querySelector('figcaption').innerHTML = 'Estimation notée. Fais la tâche : la réponse reviendra ici.<span class="ar" dir="rtl" lang="ar">سُجّل تقديرك. أنجز المهمة وسيظهر الجواب هنا.</span>';
  box.querySelector('.go').hidden = false;
}));
// mots-clés : repliés
const mots = $('#s-mots'), fl = mots.querySelector('.flips'), det = document.createElement('details');
det.innerHTML = `<summary>Voir les ${fl.children.length} mots · <span lang="ar">الكلمات المفتاحية</span></summary>`;
fl.before(det); det.appendChild(fl);
// progression : un angle plat qui se remplit, une part par question réussie du premier coup
const GOAL = 12, meter = document.createElement('div'); meter.id = 'mtr';
meter.innerHTML = '<svg viewBox="0 0 44 24" aria-hidden="true"><path class="bg" d="M4 22A18 18 0 0 1 40 22"/><path class="fg" pathLength="100" d="M4 22A18 18 0 0 1 40 22"/></svg><span role="status"></span>';
document.body.appendChild(meter);
let row = 0;
const good = () => Object.values(S.first).filter(Boolean).length;
const paint = msg => { const deg = Math.min(180, Math.round(good() * 180 / GOAL));
  meter.querySelector('.fg').style.strokeDasharray = `${deg / 1.8} 100`;
  meter.querySelector('span').textContent = msg || `${deg}° / 180°`; meter.classList.toggle('full', deg === 180); meter.hidden = !Object.keys(S.first).length; };
const announce = () => { if (!bet || open) return;
  reveal(); meter.hidden = false; paint('Voir la réponse à ton estimation ↑');
  // en mode « une étape à la fois », le message ramène à la scène
  meter.style.cursor = 'pointer'; meter.style.pointerEvents = 'auto'; meter.tabIndex = 0; meter.setAttribute('role', 'button');
  meter.onclick = () => { location.hash = ''; setTimeout(() => box.scrollIntoView(), 60); };
  meter.onkeydown = e => { if (e.key === 'Enter') meter.onclick(); };
};
// fin de tâche : la série « Je vérifie » est terminée, quel que soit le score
const series = window.labSeries;
window.labSeries = (...a) => { if (series) series(...a); ended = true; announce(); };
const base = window.score;
window.score = (id, ok, code, assisted) => { const first = !(id in S.first); base(id, ok, code, assisted);
  if (!first) return; row = ok && !assisted ? row + 1 : 0;
  paint(row >= 3 ? `${row} d’affilée · ${Math.min(180, Math.round(good() * 180 / GOAL))}°` : '');
  if (good() >= 3) announce();
  meter.classList.remove('pop'); void meter.offsetWidth; if (ok && !assisted) meter.classList.add('pop'); };
paint();
// la barre de progression s'efface quand les choix de l'estimation sont à l'écran, pour ne pas les couvrir
new IntersectionObserver(es => meter.classList.toggle('cache', es[es.length - 1].isIntersecting)).observe(box.querySelector('.opts'));
// session : proposée quand l'élève arrive à « Je me prépare »
if (served) {
  const target = $('#s-prep'); let asked = hadSkip;
  if (target) new IntersectionObserver((es, o) => { if (asked || !es[0].isIntersecting || !(window.Lab && Lab.openStart)) return;
    asked = true; o.disconnect(); if (!(Lab.Session && Lab.Session.cur())) Lab.openStart(); }, { rootMargin: '0px 0px -40% 0px' }).observe(target);
  addEventListener('load', () => setTimeout(() => { try { if (!hadSkip) sessionStorage.removeItem('lab_skip'); } catch (_) {} }, 1500));
}
})();
