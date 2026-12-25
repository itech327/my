/* Théorème de Pythagore : générateurs purs (testés par node) puis les six stations. */
const PYG = (() => {
  const T = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]];
  const num = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const pick = (r, l) => l[Math.floor(r() * l.length)];
  const names = [['ABC', 'A', 'B', 'C'], ['DEF', 'E', 'D', 'F'], ['RST', 'S', 'R', 'T'], ['KLM', 'L', 'K', 'M']];
  const make = o => {
    const seen = new Set([o.sol]);
    o.traps = o.traps.filter(([v]) => v > 0 && !seen.has(Math.round(v * 100) / 100) && seen.add(Math.round(v * 100) / 100));
    return o;
  };
  const ROOT = ['Tu as trouvé le carré du côté : il reste à prendre la racine carrée.', 'وجدت مربع الضلع: بقي أن تأخذ الجذر المربع.'];
  const SUM = ['On n’additionne pas les longueurs : le théorème porte sur les carrés des côtés.', 'لا نجمع الأطوال: المبرهنة تخص مربعات الأضلاع.'];
  const DIFF = ['On ne soustrait pas les longueurs : on soustrait les carrés des côtés.', 'لا نطرح الأطوال: نطرح مربعات الأضلاع.'];
  const G = {
    hyp(r) { const [a, b, c] = pick(r, T), [t, R, P, Q] = pick(r, names);
      return make({ kind: 'L’hypoténuse', q: `${t} est rectangle en ${R}. ${R}${P} = ${num(a)} cm et ${R}${Q} = ${num(b)} cm. Calcule ${P}${Q}.`, ar: 'احسب طول الوتر', sol: c, sides: [a, b, c],
        traps: [[c * c, ...ROOT], [a + b, ...SUM], [(a * a + b * b) / 2, 'Prendre la racine carrée ne veut pas dire diviser par 2.', 'الجذر المربع ليس قسمة على 2.']] }); },
    cote(r) { const [a, b, c] = pick(r, T), [t, R, P, Q] = pick(r, names);
      return make({ kind: 'Un côté de l’angle droit', q: `${t} est rectangle en ${R}. ${P}${Q} = ${num(c)} cm et ${R}${P} = ${num(a)} cm. Calcule ${R}${Q}.`, ar: 'احسب طول أحد ضلعي الزاوية القائمة', sol: b, sides: [a, b, c],
        traps: [[b * b, ...ROOT], [c - a, ...DIFF], [Math.sqrt(c * c + a * a), 'L’hypoténuse est le plus grand côté : ici on soustrait les carrés.', 'الوتر هو أكبر ضلع: هنا نطرح المربعين.']] }); },
    echelle(r) { const [a, b, c] = pick(r, T.filter(t => t[2] <= 13));
      return make({ kind: 'L’échelle', q: `Une échelle de ${num(c)} m est posée contre un mur. Son pied est à ${num(a)} m du mur. À quelle hauteur touche-t-elle le mur ?`, ar: 'سلّم مسنود على حائط: ما علو نقطة التماس؟', sol: b, sides: [a, b, c],
        traps: [[c - a, ...DIFF], [b * b, ...ROOT], [Math.sqrt(c * c + a * a), 'L’échelle est l’hypoténuse : c’est le plus grand côté.', 'السلم هو الوتر، أي أطول ضلع.']] }); },
  };
  const check = (ex, v) => {
    if (Math.abs(v - ex.sol) < 1e-9) return { ok: true };
    const t = ex.traps.find(t => Math.abs(t[0] - v) < 0.006);
    return t ? { ok: false, msg: t[1], ar: t[2] } : { ok: false, msg: 'Repère d’abord l’hypoténuse (en face de l’angle droit), puis écris l’égalité avec les carrés.', ar: 'حدد الوتر أولاً (المقابل للزاوية القائمة) ثم اكتب المساواة بالمربعات.' };
  };
  return { G, check, num, ORDER: ['hyp', 'hyp', 'cote', 'hyp', 'cote', 'echelle'] };
})();
if (typeof module !== 'undefined') module.exports = PYG;

if (typeof window !== 'undefined') window.PY = ({ $, $$, esc, ar, both, toast, finish, pic, spark }) => {
  const num = PYG.num;
  const bi = (f, a) => `<p>${f}</p><p class="ar">${a}</p>`;
  const voix = (id, text) => `<div class="voix"><button type="button" data-voix="${id}">▶ <span class="ar keep">سمع التحدي</span></button><p class="ar keep" lang="ar">${text}</p><audio preload="none" src="voix/${id}.mp3?v=1"></audio></div>`;
  const bindVoix = el => $$('[data-voix]', el).forEach(b => b.onclick = () => { const a = b.parentElement.querySelector('audio'); a.currentTime = 0; a.play().catch(() => toast('Audio indisponible')); });
  const P = pts => pts.map(p => p.map(v => +v.toFixed(2)).join(',')).join(' ');

  /* 1 · la fenêtre et l'échelle : estimer, l'échelle répond */
  function echelle(el) {
    el.innerHTML = `<h2>L’échelle et la fenêtre</h2><p class="ar">السلم والنافذة</p>
      ${voix('sellom', 'الشرجم طالع فالحيط بربعة ديال الميترو، ورجل السلوم بعيدة على الحيط بتلاتة. شحال خاص يكون طول السلوم؟ عطيني تقديرك!')}
      <svg class="py" viewBox="0 0 320 250" role="img" aria-label="Un mur, une fenêtre à 4 m et une échelle" direction="ltr">
        <path d="M30 210H310" class="g"/><rect x="70" y="2" width="34" height="208" class="wall"/><rect x="78" y="38" width="20" height="24" class="win"/>
        <path id="ech" class="lad"/><path class="dim" d="M104 224H224M104 219v10M224 219v10M56 210V50M51 210h10M51 50h10"/>
        <text x="164" y="242">3 m</text><text x="36" y="134">4 m</text><text id="lt" x="200" y="120"></text></svg>
      <label class="sl">l’échelle <input type="range" id="g" min="3.5" max="6" step="0.5" value="3.5"><b id="vg">3,5 m</b></label>
      <div class="row"><button class="primary" type="button" id="try">Poser mon estimation</button></div><div id="fb" aria-live="polite"></div>`;
    bindVoix(el);
    $('#g', el).oninput = e => { $('#vg', el).textContent = num(+e.target.value) + ' m'; $('#fb', el).innerHTML = ''; };
    $('#try', el).onclick = () => {
      const L = +$('#g', el).value, h = Math.sqrt(L * L - 9), u = 40, top = 210 - h * u;
      $('#ech', el).setAttribute('d', `M224 210L104 ${top}`);
      $('#lt', el).textContent = num(L) + ' m';
      const good = L === 5;
      $('#fb', el).innerHTML = good
        ? `<div class="why">${bi('Elle arrive pile à la fenêtre : 5 m. Remarque : 3² + 4² = 9 + 16 = 25 = 5². Hasard ? La suite va le dire.', 'وصل السلم بالضبط إلى النافذة: 5 أمتار. لاحظ: <bdi dir="ltr">3² + 4² = 5²</bdi>. صدفة؟ سنرى.')}</div>`
        : `<div class="why no">${bi(h < 4 ? `L’échelle touche le mur à ${num(h)} m : trop bas.` : `L’échelle arrive à ${num(h)} m : au-dessus de la fenêtre.`, h < 4 ? 'السلم قصير: لم يصل إلى النافذة.' : 'السلم طويل: تجاوز النافذة.')}</div>`;
      if (good) finish(0);
    };
  }

  /* 2 · les carrés sur les côtés, avec un angle réglable */
  function carres(el) {
    const seen = new Set();
    el.innerHTML = `<h2>Les carrés sur les côtés</h2><p class="ar">المربعات على الأضلاع</p>${bi('Change l’angle. Pour quel angle les carrés de 9 et de 16 valent-ils ensemble exactement le troisième ?', 'غيّر الزاوية. متى يساوي مجموع المربعين 9 و16 المربع الثالث بالضبط؟')}
      <svg class="py" id="s" role="img" direction="ltr"></svg>
      <label class="sl">angle <input type="range" id="t" min="50" max="130" step="5" value="60"><b id="vt"></b></label><div class="eq" id="e" aria-live="polite"></div><div id="fb" aria-live="polite"></div>`;
    const a = 3, b = 4, u = 24;
    let box;
    const draw = (deg = +$('#t', el).value) => {
      const t = deg * Math.PI / 180;
      const C = [0, 0], A = [b * u, 0], B = [a * u * Math.cos(t), -a * u * Math.sin(t)];
      /* carré extérieur sur [PQ], à l'opposé du troisième sommet R */
      const sq = (p, q, r) => { let n = [-(q[1] - p[1]), q[0] - p[0]]; if (n[0] * (r[0] - p[0]) + n[1] * (r[1] - p[1]) > 0) n = [-n[0], -n[1]]; return [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]; };
      const S = [[sq(C, A, B), 16, 'k1'], [sq(C, B, A), 9, 'k2']], c2 = a * a + b * b - 2 * a * b * Math.cos(t);
      S.push([sq(A, B, C), c2, 'k3']);
      const all = S.flatMap(s => s[0]);
      const mid = s => [s.reduce((m, p) => m + p[0], 0) / 4, s.reduce((m, p) => m + p[1], 0) / 4];
      const right = deg === 90;
      const svg = $('#s', el);
      if (box) svg.setAttribute('viewBox', box);
      svg.setAttribute('aria-label', `Triangle d’angle ${deg} degrés avec un carré sur chaque côté`);
      svg.innerHTML = S.map(([s, v, k]) => `<polygon class="${k}" points="${P(s)}"/><text class="w" x="${mid(s)[0]}" y="${mid(s)[1] + 5}">${num(Math.round(v * 10) / 10)}</text>`).join('') + `<polygon class="tri" points="${P([C, A, B])}"/>` + (right ? `<path class="ra" d="M10 0V-10H0"/>` : '');
      $('#vt', el).textContent = deg + '°';
      const c = num(Math.round(c2 * 10) / 10);
      $('#e', el).innerHTML = `<bdi dir="ltr">9 + 16 ${right ? '=' : '≠'} ${c}</bdi>`;
      seen.add(deg < 90 ? 'a' : deg > 90 ? 'o' : 'd');
      $('#fb', el).innerHTML = right ? `<div class="why">${bi('Angle droit : 9 + 16 = 25. C’est le théorème de Pythagore. Le grand côté, en face de l’angle droit, s’appelle l’hypoténuse.', 'عند الزاوية القائمة: <bdi dir="ltr">9 + 16 = 25</bdi>. هذه مبرهنة فيتاغورس. الضلع المقابل للزاوية القائمة هو الوتر.')}</div>`
        : `<div class="why no">${bi(deg < 90 ? 'Angle aigu : le troisième carré est plus petit que la somme.' : 'Angle obtus : le troisième carré est plus grand que la somme.', deg < 90 ? 'زاوية حادة: المربع الثالث أصغر من المجموع.' : 'زاوية منفرجة: المربع الثالث أكبر من المجموع.')}</div>`;
      return all;
    };
    const all = []; for (let d = 50; d <= 130; d += 5) all.push(...draw(d));
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]), x = Math.min(...xs) - 6, y = Math.min(...ys) - 6;
    box = `${x} ${y} ${Math.max(...xs) - x + 6} ${Math.max(...ys) - y + 6}`; seen.clear(); draw();
    $('#t', el).oninput = () => { draw(); if (seen.has('d') && seen.size > 1) finish(1); };
  }

  /* 3 · la preuve : quatre triangles glissent */
  function preuve(el) {
    const u = 40, T = [[[[0, 0], [3, 0], [0, 4]], [0, 3]], [[[3, 0], [7, 0], [7, 3]], [0, 0]], [[[7, 3], [7, 7], [4, 7]], [-4, 0]], [[[4, 7], [0, 7], [0, 4]], [3, -4]]];
    let moved = false;
    el.innerHTML = `<h2>La preuve qui glisse</h2><p class="ar">البرهان بالانزلاق</p>${bi('Un grand carré, quatre triangles rectangles identiques. La place qui reste est colorée. Fais glisser les triangles : la place libre change-t-elle d’aire ?', 'مربع كبير وأربعة مثلثات قائمة متطابقة. انقل المثلثات: هل تتغير مساحة الفراغ؟')}
      <svg class="py pz" viewBox="-4 -4 288 288" role="img" aria-label="Quatre triangles dans un carré" direction="ltr"><rect class="hole" width="280" height="280"/>${T.map(([p]) => `<polygon class="tri" points="${P(p.map(q => [q[0] * u, q[1] * u]))}"/>`).join('')}<g class="lb"></g></svg>
      <div class="eq" id="e" aria-live="polite"></div><div class="row"><button class="primary" type="button" id="mv">Faire glisser</button></div><div id="fb" aria-live="polite"></div>`;
    const lab = () => {
      $('.lb', el).innerHTML = moved ? '<text class="w" x="60" y="68">a² = 9</text><text class="w" x="200" y="206">b² = 16</text>' : '<text class="w" x="140" y="146">c² = ?</text>';
    };
    lab();
    $('#mv', el).onclick = () => {
      moved = !moved;
      $$('polygon', el).forEach((p, i) => p.style.transform = moved ? `translate(${T[i][1][0] * u}px,${T[i][1][1] * u}px)` : '');
      $('.lb', el).innerHTML = ''; setTimeout(lab, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 900);
      $('#mv', el).textContent = moved ? 'Revenir' : 'Faire glisser';
      if (moved) {
        $('#e', el).innerHTML = '<bdi dir="ltr">c² = a² + b²</bdi>';
        $('#fb', el).innerHTML = `<div class="why">${bi('Même grand carré, mêmes quatre triangles : la place libre a la même aire avant et après. Donc c² = 9 + 16 = 25 et c = 5. Cela marche pour tout triangle rectangle.', 'نفس المربع ونفس المثلثات، إذن مساحة الفراغ لم تتغير: <bdi dir="ltr">c² = a² + b²</bdi>.')}</div>`;
        finish(2);
      }
    };
  }

  /* 4 · le détective */
  function detective(el) {
    const cases = [
      { l: ['ABC rectangle en A, AB = 6, AC = 8', 'BC² = 6² + 8²', 'BC² = 100', 'BC = 50'], bad: 3, f: 'La racine carrée n’est pas la moitié : BC = 10, car 10 × 10 = 100.', a: 'الجذر المربع ليس النصف: <bdi dir="ltr">BC = 10</bdi>.' },
      { l: ['RST rectangle en S, RS = 9, ST = 12', 'RT = RS + ST', 'RT = 21'], bad: 1, f: 'On additionne les carrés : RT² = 81 + 144 = 225, RT = 15.', a: 'نجمع المربعين لا الطولين.' },
      { l: ['KLM rectangle en L, KM = 13, KL = 5', 'KL² = KM² + LM²', '25 = 169 + LM²'], bad: 1, f: 'L’hypoténuse est [KM], en face de L : KM² = KL² + LM².', a: 'الوتر هو <bdi dir="ltr">[KM]</bdi> المقابل للزاوية القائمة.' },
    ];
    let k = 0, score = 0;
    el.innerHTML = `<h2>Le détective</h2><p class="ar">المحقق</p><div id="cases"></div>`;
    const next = () => {
      const box = $('#cases', el);
      if (k === cases.length) { box.innerHTML = `<div class="panel"><p class="big">${score} / ${cases.length}</p>${bi('Fautes trouvées du premier coup.', 'الأخطاء التي وجدتها من المحاولة الأولى.')}</div>`; finish(3); return; }
      const c = cases[k]; let first = true;
      box.innerHTML = `<div class="panel"><h3>Enquête ${k + 1} sur ${cases.length} : touche la première ligne fausse</h3><p class="ar">المس أول سطر خاطئ</p><div class="lines">${c.l.map((l, j) => `<button type="button" data-j="${j}"${j ? '' : ' disabled'}><bdi dir="ltr">${l}</bdi></button>`).join('')}</div><div id="fb" aria-live="polite"></div></div>`;
      $$('[data-j]', box).forEach(b => b.onclick = () => {
        if (+b.dataset.j !== c.bad) { first = false; b.disabled = true; $('#fb', box).innerHTML = `<div class="why no">${bi('Cette ligne découle bien de la précédente. Cherche encore.', 'هذا السطر صحيح بالنسبة لما قبله. ابحث أيضاً.')}</div>`; return; }
        if (first) score++;
        $$('[data-j]', box).forEach(x => x.disabled = true);
        $('#fb', box).innerHTML = `<div class="why">${bi(c.f, c.a)}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', box).onclick = () => { k++; next(); };
      });
    };
    next();
  }

  /* 5 · la réciproque : l'œil ne suffit pas */
  function macon(el) {
    const Q = [[3, 4, 5], [6, 7, 9], [5, 12, 13], [8, 9, 12], [8, 15, 17]];
    let k = 0, score = 0;
    el.innerHTML = `<h2>Le coin du maçon</h2><p class="ar">زاوية البنّاء</p><p><b>Approfondissement</b> · <span class="ar keep">تعمّق</span></p>${bi('Un maçon tend une corde pour vérifier un coin. L’œil peut se tromper : décide par le calcul.', 'البنّاء يتحقق من زاوية بالحبل. العين قد تخطئ، فاحسم بالحساب.')}<div id="q"></div>`;
    const tri = (a, b, c) => {
      const t = Math.acos((a * a + b * b - c * c) / (2 * a * b)), u = 230 / Math.max(b, c), B = [b * u, 0], A = [a * u * Math.cos(t), -a * u * Math.sin(t)];
      return `<svg class="py" viewBox="-30 ${-a * u - 24} ${b * u + 60} ${a * u + 50}" role="img" aria-label="Triangle de côtés ${a}, ${b} et ${c}" direction="ltr"><polygon class="tri" points="${P([[0, 0], B, A])}"/><text x="${b * u / 2}" y="18">${b}</text><text x="${A[0] / 2 - 14}" y="${A[1] / 2}">${a}</text><text x="${(A[0] + B[0]) / 2 + 14}" y="${A[1] / 2 - 4}">${c}</text></svg>`;
    };
    const next = () => {
      if (k === Q.length) { $('#q', el).innerHTML = `<div class="panel"><p class="big">${score} / ${Q.length}</p>${bi('Règle : si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle (réciproque). Sinon, il n’est pas rectangle.', 'إذا كان مربع أكبر ضلع يساوي مجموع مربعي الضلعين الآخرين فالمثلث قائم الزاوية، وإلا فليس قائماً.')}</div>`; finish(4); return; }
      const [a, b, c] = Q[k], yes = a * a + b * b === c * c;
      $('#q', el).innerHTML = `<p>${k + 1} / ${Q.length} · Ce coin est-il droit ?</p><p class="ar">هل الزاوية قائمة؟</p>${tri(a, b, c)}<div class="row"><button type="button" data-o="1">Oui · نعم</button><button type="button" data-o="0">Non · لا</button></div><div id="fb" aria-live="polite"></div>`;
      $$('[data-o]', el).forEach(btn => btn.onclick = () => {
        const ok = (btn.dataset.o === '1') === yes; if (ok) score++;
        $$('[data-o]', el).forEach(x => x.disabled = true);
        $('#fb', el).innerHTML = `<div class="why ${ok ? '' : 'no'}"><div class="eq"><bdi dir="ltr">${a}² + ${b}² = ${a * a + b * b} ${yes ? '=' : '≠'} ${c}² = ${c * c}</bdi></div>${bi(yes ? 'Le coin est droit.' : 'Le coin n’est pas droit, même s’il en a l’air.', yes ? 'الزاوية قائمة.' : 'الزاوية ليست قائمة ولو بدت كذلك.')}</div><div class="row"><button class="primary" type="button" id="nc">Continuer</button></div>`;
        $('#nc', el).onclick = () => { k++; next(); };
      });
    };
    next();
  }

  /* 6 · entraînement */
  function train(el) {
    const GOAL = 8; let k = 0, good = 0, ex;
    el.innerHTML = `<div class="bar" role="progressbar" aria-label="Réponses justes" aria-valuemin="0" aria-valuemax="${GOAL}" aria-valuenow="0" id="pb"><i style="width:0"></i></div><p id="cnt"></p><div id="q"></div>`;
    const count = () => { $('#cnt', el).textContent = `${ex.kind} · ${Math.min(good, GOAL)} sur ${GOAL} du premier coup`; $('#pb i', el).style.width = Math.min(100, good / GOAL * 100) + '%'; $('#pb', el).setAttribute('aria-valuenow', String(Math.min(good, GOAL))); };
    const next = () => {
      ex = PYG.G[PYG.ORDER[k++ % PYG.ORDER.length]](Math.random); count();
      const unit = ex.kind === 'L’échelle' ? 'm' : 'cm';
      $('#q', el).innerHTML = `<p id="expr" data-sol="${ex.sol}"><b>${esc(ex.q)}</b></p><p class="ar">${ex.ar}</p><form class="ans"><span class="num"><input inputmode="decimal" autocomplete="off" aria-label="Réponse"></span><span>${unit}</span><button class="primary" type="submit">Vérifier</button></form><div id="fb" aria-live="polite"></div>`;
      let tries = 0;
      $('form', el).onsubmit = e => {
        e.preventDefault();
        const t = $('input', el).value.trim().replace(',', '.');
        if (!/^\d+(\.\d+)?$/.test(t)) { toast('Écris un nombre'); return; }
        const res = PYG.check(ex, +t);
        if (res.ok) {
          if (!tries) good++; count();
          $('#fb', el).innerHTML = `<div class="why">Juste.${tries ? ' Il compte comme entraînement, pas dans la barre.' : ''}<p class="ar">صحيح.</p></div><div class="row"><button class="primary" type="button" id="nq">Suivant</button></div>`;
          $$('input, form button', el).forEach(x => x.disabled = true); $('#nq', el).onclick = next;
          if (good >= GOAL) finish(5);
        } else {
          tries++;
          $('#fb', el).innerHTML = `<div class="why no">${both(res.msg, res.ar)}</div>${tries > 1 ? `<p>Réponse : <bdi dir="ltr">${num(ex.sol)} ${unit}</bdi></p><div class="row"><button type="button" id="nq">Une autre</button></div>` : ''}`;
          if (tries > 1) $('#nq', el).onclick = next;
        }
      };
    };
    next();
  }

  const triArt = extra => `<path d="M110 92H210L110 17Z" fill="var(--card)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><path d="M110 80h12v12" fill="none" stroke="var(--bad)" stroke-width="3"/>${extra}`;
  return {
    title: ['Théorème de Pythagore', 'مبرهنة فيتاغورس', 'Trois côtés, une égalité cachée : elle trahit tous les faux angles droits.', 'ثلاثة أضلاع ومساواة خفية تكشف الزوايا القائمة المزيفة.'],
    sess: [
      ['L’échelle et la fenêtre', 'السلم والنافذة', 'Ton estimation, l’échelle répond'],
      ['Les carrés sur les côtés', 'المربعات على الأضلاع', 'Régler l’angle et découvrir l’égalité'],
      ['La preuve qui glisse', 'البرهان بالانزلاق', 'Quatre triangles, une évidence'],
      ['Le détective', 'المحقق', 'Les trois pièges classiques'],
      ['Le coin du maçon', 'زاوية البنّاء', 'Approfondissement : la réciproque'],
      ['L’entraînement', 'التمرين', 'Des triangles qui changent à chaque fois'],
    ],
    views: [echelle, carres, preuve, detective, macon, train],
    art: [
      pic('Une échelle contre un mur', '<rect x="100" y="8" width="24" height="94" fill="var(--x2)"/><rect x="106" y="20" width="12" height="16" fill="var(--u)"/><path d="M80 102h170" stroke="var(--ink)" stroke-width="4"/><path d="M196 102L124 26" stroke="var(--x1)" stroke-width="9" stroke-linecap="round"/><text x="232" y="56">?</text>' + spark(62, 30)),
      pic('Un triangle rectangle avec des carrés', '<rect x="62" y="34" width="44" height="58" fill="var(--x1)"/><rect x="112" y="96" width="98" height="12" fill="var(--x2)"/>' + triArt('') + '<text x="246" y="66">a²</text>'),
      pic('Quatre triangles dans un carré', '<rect x="110" y="5" width="100" height="100" fill="var(--u)"/><path d="M110 5h43L110 62zM153 5h57v43zM210 48v57h-43zM167 105h-57V62z" fill="var(--x2)"/>' + spark(72, 40) + spark(250, 72)),
      pic('Une loupe sur un triangle', triArt('<circle cx="212" cy="50" r="30" fill="none" stroke="var(--acc)" stroke-width="7"/><path d="M234 72l30 26" stroke="var(--acc)" stroke-width="11" stroke-linecap="round"/><text x="212" y="61">≠</text>')),
      pic('Une corde à nœuds en triangle', triArt('<g fill="var(--u)"><circle cx="110" cy="42" r="6"/><circle cx="110" cy="67" r="6"/><circle cx="143" cy="92" r="6"/><circle cx="176" cy="92" r="6"/><circle cx="135" cy="36" r="6"/><circle cx="160" cy="54" r="6"/><circle cx="185" cy="73" r="6"/></g>')),
      pic('Une cible et une flèche', '<circle cx="160" cy="55" r="48" fill="var(--x2)"/><circle cx="160" cy="55" r="32" fill="var(--card)"/><circle cx="160" cy="55" r="17" fill="var(--x1)"/><circle cx="160" cy="55" r="5" fill="var(--u)"/><path d="M160 55L256 12M244 8l14 3-6 13" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' + spark(68, 30)),
    ],
  };
};
