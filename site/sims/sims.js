/* pc2ac · simulations written for this site (the lesson-engine widgets come from fikra-spec.js) */
(() => {
const PC = window.PC2AC, { esc, iso, nf } = PC.util;
const sims = PC.sims;
const arP = t => (t ? `<p class="ar">${iso(t)}</p>` : '');

/* ---------- molecular models (2D projection of real geometry) ---------- */
const CPK = { H: ['#F4F4F4', '#9AA3B5', 13], C: ['#2E3440', '#2E3440', 19], O: ['#E0403A', '#A82A25', 18], N: ['#3A6FE0', '#2A50A8', 18] };
const MOLS = [
  { id: 'H2', name: 'dihydrogène', ar: 'ثنائي الهيدروجين', atoms: [['H', -21, 0], ['H', 21, 0]], bonds: [[0, 1]] },
  { id: 'O2', name: 'dioxygène', ar: 'ثنائي الأكسجين', atoms: [['O', -24, 0], ['O', 24, 0]], bonds: [[0, 1, 2]] },
  { id: 'N2', name: 'diazote', ar: 'ثنائي الآزوت', atoms: [['N', -24, 0], ['N', 24, 0]], bonds: [[0, 1, 3]] },
  { id: 'H2O', name: 'eau', ar: 'الماء', atoms: [['O', 0, -10], ['H', -33, 16], ['H', 33, 16]], bonds: [[0, 1], [0, 2]] },
  { id: 'CO2', name: 'dioxyde de carbone', ar: 'ثنائي أكسيد الكربون', atoms: [['C', 0, 0], ['O', -48, 0], ['O', 48, 0]], bonds: [[0, 1, 2], [0, 2, 2]] },
  { id: 'CH4', name: 'méthane', ar: 'الميثان', atoms: [['C', 0, 0], ['H', 0, -44], ['H', -40, 20], ['H', 40, 20], ['H', 8, 30]], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
  { id: 'NH3', fm: 'NH₃', name: 'ammoniac', ar: 'الأمونياك', atoms: [['N', 0, -6], ['H', -38, 22], ['H', 38, 22], ['H', 0, 32]], bonds: [[0, 1], [0, 2], [0, 3]] },
  { id: 'CO', name: 'monoxyde de carbone', ar: 'أحادي أكسيد الكربون', atoms: [['C', -24, 0], ['O', 24, 0]], bonds: [[0, 1, 3]] },
];
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
const formula = m => { if (m.fm) return m.fm; const c = {}; m.atoms.forEach(a => c[a[0]] = (c[a[0]] || 0) + 1); return ['C', 'H', 'N', 'O'].filter(k => c[k]).map(k => k + (c[k] > 1 ? sub(c[k]) : '')).join(''); };
sims.molmodel = {
  html: () => `<div class="seg" role="group" aria-label="Molécule">${MOLS.map((m, i) => `<button type="button" data-i="${i}" class="${i === 3 ? 'on' : ''}" aria-pressed="${i === 3}">${formula(m)}</button>`).join('')}</div>
    <svg class="simsvg" viewBox="-160 -80 320 160" role="img" aria-label="Modèle moléculaire" style="margin-top:10px;max-height:260px"><g id="mm"></g></svg>
    <div class="readout"><div class="card"><small>Nom</small><b id="mn" style="white-space:normal;font-size:17px"></b><small class="ar" id="mna"></small></div><div class="card"><small>Atomicité</small><b id="ma"></b></div><div class="card"><small>Corps pur</small><b id="mk"></b><small class="ar" id="mka"></small></div></div>
    <p class="note">Couleurs conventionnelles : hydrogène blanc, carbone noir, oxygène rouge, azote bleu.</p>`,
  mount(root, api) {
    const seen = new Set(), kinds = new Set();
    const draw = i => {
      const m = MOLS[i], g = root.querySelector('#mm');
      const bond = ([a, b, n = 1]) => { const A = m.atoms[a], B = m.atoms[b], dx = B[1] - A[1], dy = B[2] - A[2], L = Math.hypot(dx, dy), ox = -dy / L * 5, oy = dx / L * 5; return Array.from({ length: n }, (_, k) => { const o = k - (n - 1) / 2; return `<line x1="${A[1] + ox * o}" y1="${A[2] + oy * o}" x2="${B[1] + ox * o}" y2="${B[2] + oy * o}" stroke="var(--soft)" stroke-width="3" stroke-linecap="round"/>`; }).join(''); };
      g.innerHTML = m.bonds.map(bond).join('') + m.atoms.map(([e, x, y]) => `<circle cx="${x}" cy="${y}" r="${CPK[e][2]}" fill="${CPK[e][0]}" stroke="${CPK[e][1]}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${e === 'H' ? '#13203F' : '#fff'}">${e}</text>`).join('');
      const simple = new Set(m.atoms.map(a => a[0])).size === 1;
      root.querySelector('#mn').textContent = m.name; root.querySelector('#mna').textContent = m.ar;
      root.querySelector('#ma').textContent = m.atoms.length;
      root.querySelector('#mk').textContent = simple ? 'simple' : 'composé'; root.querySelector('#mka').textContent = simple ? 'بسيط' : 'مركب';
      seen.add(i); kinds.add(simple);
      api.step('quatre', seen.size, 4);
      if (seen.size >= 4) api.done('quatre');
      if (kinds.size === 2) api.done('deux');
      if (m.id === 'CO2' || m.id === 'CO') { seen.has(4) && seen.has(7) && api.done('co'); }
    };
    root.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      root.querySelectorAll('[data-i]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      draw(+b.dataset.i);
    });
    draw(3);
  },
};
/* small helpers shared by the simulations */
const seg = (name, items, on) => `<div class="seg" role="group" aria-label="${esc(name)}">${items.map(([v, l], i) => `<button type="button" data-v="${esc(v)}" class="${v === on ? 'on' : ''}" aria-pressed="${v === on}">${l}</button>`).join('')}</div>`;
const wireSeg = (root, sel, fn) => root.querySelectorAll(sel + ' [data-v]').forEach(b => b.onclick = () => {
  b.parentNode.querySelectorAll('[data-v]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); fn(b.dataset.v);
});
const card = (id, label, ar) => `<div class="card"><small>${label}</small>${ar ? `<small class="ar" style="text-align:center">${iso(ar)}</small>` : ''}<b id="${id}"></b></div>`;
const range = (id, label, ar, min, max, step, val) => `<label for="${id}">${label} <span id="${id}-o"></span>${ar ? `<small class="ar" style="display:block">${iso(ar)}</small>` : ''}</label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;

/* ---------- 1 · the atmosphere: layers, temperature and pressure with altitude (standard atmosphere) ---------- */
const tempAt = h => h <= 11 ? 15 - 6.5 * h : h <= 20 ? -56.5 : h <= 32 ? -56.5 + (h - 20) : h <= 47 ? -44.5 + 2.8 * (h - 32) : h <= 51 ? -2.5 : h <= 71 ? -2.5 - 2.8 * (h - 51) : h <= 85 ? -58.5 - 2 * (h - 71) : h <= 91 ? -86.5 : h <= 110 ? -86.5 + (h - 91) * 53.5 / 19 : -33 + 12 * (h - 110);
const LAYERS = [[0, 12, 'troposphère', 'التروبوسفير', '#7CCBE6'], [12, 50, 'stratosphère', 'الستراتوسفير', '#5A9BD8'], [50, 85, 'mésosphère', 'الميزوسفير', '#3D6BB8'], [85, 120, 'thermosphère', 'الترموسفير', '#28407F']];
const MARKS = [[4.167, 'Toubkal', 'توبقال'], [10, 'avion de ligne', 'طائرة ركاب'], [25, 'couche d’ozone', 'طبقة الأوزون'], [35, 'ballon-sonde', 'منطاد الرصد'], [90, 'étoiles filantes', 'الشهب'], [100, 'limite de l’espace', 'حدود الفضاء']];
sims.atmosphere = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 300" role="img" aria-label="Couches de l’atmosphère et courbe de température"><g id="at"></g></svg>
    <div class="ctl" style="margin-top:8px">${range('h', 'Altitude', 'الارتفاع', 0, 120, 1, 0)}</div>
    <div class="readout">${card('lay', 'Couche', 'الطبقة')}${card('tt', 'Température', 'درجة الحرارة')}${card('pp', 'Pression', 'الضغط')}</div>
    <p class="note">Valeurs de l’atmosphère standard (moyennes) ; la hauteur des couches varie avec la latitude et la saison.</p>`,
  mount(root, api) {
    const g = root.querySelector('#at'), Y = h => 285 - h * 2.3, X = t => 200 + (t + 100) * 0.6;
    const base = LAYERS.map(([a, b, n, , c]) => `<rect x="10" y="${Y(b)}" width="140" height="${Y(a) - Y(b)}" fill="${c}" opacity=".85"/><text x="16" y="${Y(b) + 14}" font-size="11" fill="#fff" font-weight="600">${n}</text>`).join('')
      + `<rect x="10" y="${Y(30)}" width="140" height="${Y(20) - Y(30)}" fill="#F2B134" opacity=".35"/>`
      + `<path d="${Array.from({ length: 121 }, (_, h) => (h ? 'L' : 'M') + X(tempAt(h)).toFixed(1) + ' ' + Y(h).toFixed(1)).join(' ')}" fill="none" stroke="var(--rx)" stroke-width="2.5"/>`
      + MARKS.map(([h, n]) => `<line x1="150" x2="158" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--soft)"/><text x="160" y="${Y(h) + 3}" font-size="11.5" fill="var(--soft)" stroke="var(--surface2)" stroke-width="3" paint-order="stroke">${n}</text>`).join('')
      + [-80, -40, 0, 40, 80].map(t => `<text x="${X(t)}" y="298" font-size="9.5" text-anchor="middle" fill="var(--soft)">${t}°</text>`).join('');
    const inp = root.querySelector('#h');
    const draw = () => {
      const h = +inp.value, T = tempAt(h), P = 1013 * Math.exp(-h / 7), L = LAYERS.find(l => h >= l[0] && h <= l[1]);
      g.innerHTML = base + `<line x1="10" x2="310" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="${X(T)}" cy="${Y(h)}" r="5" fill="var(--rx)" stroke="var(--ink)"/>`;
      root.querySelector('#h-o').textContent = '= ' + h + ' km';
      root.querySelector('#lay').textContent = L[2];
      root.querySelector('#tt').textContent = nf(T, 0) + ' °C';
      root.querySelector('#pp').textContent = (P >= 10 ? nf(P, 0) : P >= 0.1 ? nf(P, 2) : nf(P, 4)) + ' hPa';
      if (h >= 4 && h <= 5) api.done('toubkal');
      if (h >= 20 && h <= 30) api.done('ozone');
      if (T <= -85) api.done('froid');
      if (h >= 100) api.done('espace');
    };
    inp.addEventListener('input', draw); draw();
  },
};

/* ---------- 2 · a closed syringe: compressible and expansible air, same mass ---------- */
sims.syringe = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 150" role="img" aria-label="Seringue reliée à un manomètre"><g id="sy"></g></svg>
    <div class="ctl" style="margin-top:8px"><div>${range('V', 'Volume d’air dans la seringue', 'حجم الهواء في المحقنة', 10, 60, 2, 40)}</div>
    <div><div class="wlab">Embout <small class="ar" style="display:block">طرف المحقنة</small></div>${seg('Embout', [['1', 'Bouché · مسدود'], ['0', 'Ouvert · مفتوح']], '1')}</div></div>
    <div class="readout">${card('sp', 'Pression lue', 'الضغط المقروء')}${card('sm', 'Masse de l’air enfermé', 'كتلة الهواء المحبوس')}${card('sv', 'Volume', 'الحجم')}</div>
    <p class="note">On part de 40 mL d’air à la pression atmosphérique (1013 hPa), à température constante. 1 L d’air a une masse d’environ 1,3 g.</p>`,
  mount(root, api) {
    let closed = true, mass = 40 * 1.3 / 1000, moved = new Set();
    const inp = root.querySelector('#V'), g = root.querySelector('#sy');
    const draw = () => {
      const V = +inp.value, P = closed ? 1013 * 40 / V : 1013;
      if (!closed) mass = V * 1.3 / 1000;
      const x = 40 + V * 3, ang = -Math.PI * 1.25 + Math.min(P, 4100) / 4100 * Math.PI * 1.5;
      g.innerHTML = `<rect x="40" y="55" width="186" height="40" rx="4" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <rect x="42" y="57" width="${x - 42}" height="36" fill="var(--mat)" opacity="${Math.min(.85, .25 + 0.4 * 40 / V)}"/>
        ${Array.from({ length: 28 }, (_, i) => `<circle cx="${46 + ((i * 37) % 100) / 100 * (x - 50)}" cy="${61 + ((i * 53) % 100) / 100 * 28}" r="1.8" fill="var(--ink)"/>`).join('')}
        <rect x="${x}" y="57" width="8" height="36" fill="var(--soft)"/><rect x="${x + 8}" y="72" width="70" height="6" fill="var(--soft)"/><rect x="${x + 78}" y="58" width="8" height="34" rx="2" fill="var(--soft)"/>
        <rect x="22" y="70" width="18" height="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        ${closed ? '<rect x="14" y="66" width="10" height="18" rx="2" fill="var(--ink)"/>' : '<path d="M14 75 h-8" stroke="var(--soft)" stroke-width="2" stroke-dasharray="2 2"/>'}
        <circle cx="40" cy="28" r="22" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><line x1="40" y1="50" x2="40" y2="55" stroke="var(--ink)" stroke-width="2"/>
        <line x1="40" y1="28" x2="${40 + 17 * Math.cos(ang)}" y2="${28 + 17 * Math.sin(ang)}" stroke="var(--bad)" stroke-width="2.5" stroke-linecap="round"/>
        <text x="70" y="22" font-size="11" fill="var(--soft)">manomètre</text>`;
      root.querySelector('#V-o').textContent = '= ' + V + ' mL';
      root.querySelector('#sp').textContent = nf(P, 0) + ' hPa';
      root.querySelector('#sm').textContent = nf(mass * 1000, 0) + ' mg';
      root.querySelector('#sv').textContent = V + ' mL';
      if (closed && V <= 20) api.done('comprime');
      if (closed && V >= 60) api.done('detend');
      if (!closed) { moved.add(V); api.step('ouvert', moved.size, 3); if (moved.size >= 3) api.done('ouvert'); }
    };
    inp.addEventListener('input', draw);
    wireSeg(root, '.seg', v => { closed = v === '1'; if (closed) { mass = +inp.value * 1.3 / 1000; inp.value = 40; mass = 40 * 1.3 / 1000; } moved.clear(); api.step('ouvert', 0, 3); draw(); });
    draw();
  },
};

/* ---------- 4 · the fire triangle ---------- */
sims.firetriangle = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 190" role="img" aria-label="Triangle du feu"><g id="ft"></g></svg>
    <div class="seg" role="group" aria-label="Conditions" style="margin-top:8px">
      <button type="button" data-k="fuel" aria-pressed="true" class="on">Combustible · وقود</button>
      <button type="button" data-k="ox" aria-pressed="true" class="on">Dioxygène · ثنائي الأكسجين</button>
      <button type="button" data-k="heat" aria-pressed="false">Chaleur · حرارة</button></div>
    <p class="note" id="ftn"></p><p class="ar" id="ftna"></p>`,
  mount(root, api) {
    const st = { fuel: true, ox: true, heat: false }, cut = new Set(); let wasOn = false;
    const g = root.querySelector('#ft');
    const draw = () => {
      const on = st.fuel && st.ox && st.heat;
      const side = (x1, y1, x2, y2, k, label, ar) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st[k] ? 'var(--rx)' : 'var(--line)'}" stroke-width="8" stroke-linecap="round" ${st[k] ? '' : 'stroke-dasharray="6 10"'}/><text x="${(x1 + x2) / 2 + (k === 'heat' ? 0 : k === 'fuel' ? -58 : 58)}" y="${(y1 + y2) / 2 + (k === 'heat' ? 22 : 0)}" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">${label}</text>`;
      g.innerHTML = side(160, 20, 80, 160, 'fuel', 'combustible') + side(160, 20, 240, 160, 'ox', 'dioxygène') + side(80, 160, 240, 160, 'heat', 'chaleur')
        + (on ? `<path d="M160 70 C 140 100 140 130 160 140 C 180 130 182 100 160 70 Z" fill="#F2B134"/><path d="M160 96 C 151 112 152 128 160 134 C 168 128 169 112 160 96 Z" fill="#E8592B"/>` : `<text x="160" y="118" text-anchor="middle" font-size="13" fill="var(--soft)">pas de flamme</text>`);
      root.querySelector('#ftn').textContent = on ? 'Les trois conditions sont réunies : la combustion a lieu. Retire un côté pour l’éteindre.' : 'Il manque au moins une condition : pas de combustion.';
      root.querySelector('#ftna').textContent = on ? 'اجتمعت الشروط الثلاثة: يحدث الاحتراق. أزل ضلعاً لإطفائه.' : 'ينقص شرط على الأقل: لا يحدث احتراق.';
      if (on) { wasOn = true; api.done('allume'); }
    };
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k, wasBurning = st.fuel && st.ox && st.heat;
      st[k] = !st[k]; b.classList.toggle('on', st[k]); b.setAttribute('aria-pressed', String(st[k]));
      if (wasBurning && !st[k]) { cut.add(k); api.step('trois', cut.size, 3); if (cut.size >= 3) api.done('trois'); }
      draw();
    });
    draw();
  },
};

/* ---------- 5 · a chemical reaction seen at the scale of atoms ---------- */
const RX = { // e: number of reaction events shown; each event turns one set of reactants into one set of products
  C: { name: 'C + O₂ → CO₂', e: 4, reac: [['C', 1, [['C', 0, 0]]], ['O₂', 1, [['O', -10, 0], ['O', 10, 0]]]], prod: [['CO₂', 1, [['C', 0, 0], ['O', -20, 0], ['O', 20, 0]]]] },
  H: { name: '2 H₂ + O₂ → 2 H₂O', e: 2, reac: [['H₂', 2, [['H', -8, 0], ['H', 8, 0]]], ['O₂', 1, [['O', -10, 0], ['O', 10, 0]]]], prod: [['H₂O', 2, [['O', 0, -4], ['H', -14, 8], ['H', 14, 8]]]] },
  M: { name: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', e: 2, reac: [['CH₄', 1, [['C', 0, 0], ['H', 0, -16], ['H', -15, 7], ['H', 15, 7], ['H', 3, 12]]], ['O₂', 2, [['O', -10, 0], ['O', 10, 0]]]], prod: [['CO₂', 1, [['C', 0, 0], ['O', -20, 0], ['O', 20, 0]]], ['H₂O', 2, [['O', 0, -4], ['H', -14, 8], ['H', 14, 8]]]] },
};
const AC = { H: ['#F4F4F4', '#9AA3B5', 6], C: ['#2E3440', '#8A93A8', 9], O: ['#E0403A', '#A82A25', 8.5] };
sims.reaction = {
  html: () => `${seg('Réaction', Object.entries(RX).map(([k, r]) => [k, r.name]), 'C')}
    <svg class="simsvg" viewBox="0 0 320 170" role="img" aria-label="Molécules des réactifs et des produits" style="margin-top:10px"><g id="rx"></g></svg>
    <div class="ctl" style="margin-top:8px">${range('av', 'Avancement de la réaction', 'تقدم التفاعل', 0, 100, 25, 0)}</div>
    <div class="readout">${card('rr', 'Molécules de réactifs', 'جزيئات المتفاعلات')}${card('rp', 'Molécules de produits', 'جزيئات النواتج')}${card('ra', 'Atomes de chaque sorte', 'ذرات كل نوع')}</div>`,
  mount(root, api) {
    let key = 'C'; const tried = new Set();
    const inp = root.querySelector('#av'), g = root.querySelector('#rx');
    // one species per row group, two molecules per row: nothing overlaps, whatever the phone width
    const box = atoms => [Math.min(...atoms.map(([e, x, y]) => y - AC[e][2])), Math.max(...atoms.map(([e, x, y]) => y + AC[e][2]))];
    const mols = (list, E, kOn, x0) => { // list of [formula, coefficient, atoms]; kOn(index within species, coefficient) says if drawn solid
      let out = '', top = 4;
      list.forEach(([f, c, atoms]) => {
        const [a, b] = box(atoms), h = b - a + 20;
        for (let i = 0; i < c * E; i++) {
          const cx = x0 + 35 + (i % 2) * 70, cy = top - a + Math.floor(i / 2) * h, on = kOn(i, c);
          out += `<g class="mol" opacity="${on ? 1 : .14}" data-on="${on ? 1 : 0}" transform="translate(${cx} ${cy})">${atoms.map(([e, x, y]) => `<circle data-e="${e}" cx="${x}" cy="${y}" r="${AC[e][2]}" fill="${AC[e][0]}" stroke="${AC[e][1]}" stroke-width="1.5"/>`).join('')}<text y="${b + 11}" font-size="11" text-anchor="middle" fill="var(--soft)">${f}</text></g>`;
        }
        top += Math.ceil(c * E / 2) * h + 4;
      });
      return [out, top];
    };
    const draw = () => {
      const r = RX[key], E = r.e, done = Math.round(+inp.value / 100 * E);
      const [rs, rh] = mols(r.reac, E, (i, c) => i >= done * c, 0), [ps, ph] = mols(r.prod, E, (i, c) => i < done * c, 180);
      const H = Math.max(rh, ph), mid = H / 2;
      g.ownerSVGElement.setAttribute('viewBox', `0 0 320 ${H + 20}`);
      g.innerHTML = `<text x="70" y="${H + 14}" text-anchor="middle" font-size="12" fill="var(--soft)">réactifs</text><text x="250" y="${H + 14}" text-anchor="middle" font-size="12" fill="var(--soft)">produits</text><path d="M148 ${mid} h24 m-7 -6 l7 6 -7 6" fill="none" stroke="var(--soft)" stroke-width="2.5"/>` + rs + ps;
      const nr = r.reac.reduce((a, m) => a + m[1] * (E - done), 0), np = r.prod.reduce((a, m) => a + m[1] * done, 0);
      const c = {}; g.querySelectorAll('[data-on="1"] [data-e]').forEach(a => c[a.dataset.e] = (c[a.dataset.e] || 0) + 1);
      root.querySelector('#av-o').textContent = '= ' + Math.round(done / E * 100) + ' %';
      root.querySelector('#rr').textContent = nr; root.querySelector('#rp').textContent = np;
      root.querySelector('#ra').textContent = Object.entries(c).map(([e, n]) => e + ' ' + n).join(' · ');
      if (done === E) { tried.add(key); api.done('fin'); if (tried.size >= 2) api.done('deux'); }
    };
    inp.addEventListener('input', draw);
    wireSeg(root, '.seg', v => { key = v; inp.step = 100 / RX[key].e; inp.value = 0; draw(); });
    inp.step = 100 / RX[key].e;
    draw();
  },
};

/* ---------- 6 · balance a chemical equation (atoms are conserved) ---------- */
const EQ = [
  { r: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], p: [['H₂O', { H: 2, O: 1 }]], sol: [2, 1, 2] },
  { r: [['C', { C: 1 }], ['O₂', { O: 2 }]], p: [['CO', { C: 1, O: 1 }]], sol: [2, 1, 2] },
  { r: [['Mg', { Mg: 1 }], ['O₂', { O: 2 }]], p: [['MgO', { Mg: 1, O: 1 }]], sol: [2, 1, 2] },
  { r: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], sol: [1, 2, 1, 2] },
  { r: [['Al', { Al: 1 }], ['O₂', { O: 2 }]], p: [['Al₂O₃', { Al: 2, O: 3 }]], sol: [4, 3, 2] },
  { r: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }]], p: [['Fe₃O₄', { Fe: 3, O: 4 }]], sol: [3, 2, 1] },
  { r: [['C₄H₁₀', { C: 4, H: 10 }], ['O₂', { O: 2 }]], p: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], sol: [2, 13, 8, 10] },
];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
sims.balance = {
  html: () => `${seg('Équation', EQ.map((e, i) => [String(i), e.r.map(x => x[0]).join(' + ')]), '0')}
    <div id="eqrow" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:14px 0;font:600 18px 'Bricolage Grotesque',sans-serif"></div>
    <div class="scroll"><table id="eqt"></table></div><p id="eqv" class="why" style="margin-top:10px"></p>`,
  mount(root, api) {
    let i = 0, co = [], solved = new Set(PC.flagGet('eqSet') || []);
    const row = root.querySelector('#eqrow');
    const render = () => {
      const e = EQ[i], all = e.r.concat(e.p);
      if (co.length !== all.length) co = all.map(() => 1);
      row.innerHTML = all.map((m, k) => `<span style="display:inline-flex;align-items:center;gap:6px">${k === e.r.length ? '<span aria-hidden="true">→</span>' : k ? '<span aria-hidden="true">+</span>' : ''}
        <span style="display:inline-flex;align-items:center;gap:4px;border:1px solid var(--line);border-radius:12px;padding:2px 4px">
        <button class="b" type="button" data-m="${k}" data-d="-1" aria-label="Diminuer le coefficient de ${m[0]}" style="min-width:44px;padding:0">−</button>
        <b style="min-width:20px;text-align:center">${co[k]}</b><span>${m[0]}</span>
        <button class="b" type="button" data-m="${k}" data-d="1" aria-label="Augmenter le coefficient de ${m[0]}" style="min-width:44px;padding:0">+</button></span></span>`).join('');
      const els = [...new Set(all.flatMap(m => Object.keys(m[1])))];
      const side = list => els.map(el => list.reduce((a, m, k) => a + (m[1][el] || 0) * co[list === e.r ? k : e.r.length + k], 0));
      const L = side(e.r), R = side(e.p), ok = L.every((v, k) => v === R[k]), g = co.reduce(gcd);
      root.querySelector('#eqt').innerHTML = `<tr><th>Atome</th>${els.map(x => `<th>${x}</th>`).join('')}</tr><tr><td>Réactifs</td>${L.map(v => `<td>${v}</td>`).join('')}</tr><tr><td>Produits</td>${R.map((v, k) => `<td style="color:${v === L[k] ? 'var(--ok)' : 'var(--bad)'}">${v === L[k] ? v : `<b>${v} ✗</b>`}</td>`).join('')}</tr>`;
      const diff = els.map((x, k) => L[k] === R[k] ? '' : `<bdi dir="ltr" style="white-space:nowrap;font-weight:700">${x} : ${L[k]} ≠ ${R[k]}</bdi>`).filter(Boolean).join(' · ');
      const v = root.querySelector('#eqv'); v.className = 'why ' + (ok ? 'ok' : 'no');
      v.innerHTML = ok ? (g > 1 ? `Équilibrée, mais tous les coefficients se divisent par ${g} : prends les plus petits entiers.<span class="ar" style="display:block">موزونة، لكن كل المعاملات تقبل القسمة على ${g}: خذ أصغر الأعداد الصحيحة.</span>` : 'Équilibrée : autant d’atomes de chaque sorte avant et après.<span class="ar" style="display:block">موزونة: نفس عدد ذرات كل نوع قبل التفاعل وبعده.</span>')
        : `Pas encore. Avant ≠ après pour ${diff}.<span class="ar" lang="ar" dir="rtl" style="display:block">ليس بعد. العدد قبل التفاعل لا يساوي العدد بعده: ${diff}</span>`;
      if (ok && g === 1) { solved.add(i); PC.flag('eqSet', [...solved]); PC.flag('eqBalanced', solved.size); api.step('trois', solved.size, 3); api.done('un'); if (solved.size >= 3) api.done('trois'); if (i === 6) api.done('butane'); }
    };
    root.addEventListener('click', ev => { const b = ev.target.closest('[data-m]'); if (!b) return; const k = +b.dataset.m; co[k] = Math.max(1, Math.min(13, co[k] + +b.dataset.d)); render(); });
    wireSeg(root, '.seg', v => { i = +v; co = []; render(); });
    if (solved.size) api.step('trois', solved.size, 3);
    render();
  },
};

/* ---------- 7 · fractional distillation of crude oil ---------- */
const FR = [[-160, 40, 'gaz de pétrole (butane, propane)', 'غاز البترول (البوتان، البروبان)', '#BFE6F2'], [40, 180, 'essence', 'البنزين', '#F6D98B'], [180, 250, 'kérosène (carburant d’avion)', 'الكيروسين (وقود الطائرات)', '#F2B56B'], [250, 350, 'gazole', 'الغازوال', '#D98A4A'], [350, 600, 'fioul et bitume (résidus)', 'الفيول والزفت (البقايا)', '#5C3A23']];
sims.distillation = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 230" role="img" aria-label="Colonne de distillation du pétrole"><g id="ds"></g></svg>
    <div class="ctl" style="margin-top:8px">${range('T', 'Température du pétrole chauffé', 'درجة حرارة البترول المسخن', 20, 400, 10, 20)}</div>
    <div class="readout">${card('dn', 'Fraction qui s’évapore maintenant', 'الجزء الذي يتبخر الآن')}${card('dc', 'Fractions déjà recueillies', 'الأجزاء المحصل عليها')}</div><style>#dn,#dc{white-space:normal;font-size:17px}</style>
    <p class="note">Le pétrole brut est un mélange naturel. La distillation le sépare en fractions selon leur température d’ébullition ; elle ne le transforme pas chimiquement.</p>`,
  mount(root, api) {
    const inp = root.querySelector('#T'), g = root.querySelector('#ds');
    const draw = () => {
      const T = +inp.value, now = FR.find(f => T > f[0] && T <= f[1]) || FR[4];
      const col = FR.map((f, k) => { const y = 44 + k * 34; const on = T > f[0]; return `<rect x="60" y="${y}" width="80" height="32" fill="${on ? f[4] : 'var(--surface)'}" stroke="var(--ink)" stroke-width="1.5"/><line x1="140" y1="${y + 16}" x2="168" y2="${y + 16}" stroke="var(--ink)" stroke-width="1.5"/><rect x="168" y="${y + 6}" width="18" height="20" fill="${T >= f[1] || (k === 4 && T >= 350) ? f[4] : 'var(--surface)'}" stroke="var(--ink)" stroke-width="1.2"/><text x="192" y="${y + 20}" font-size="10" fill="var(--ink)">${f[2].split(' (')[0]}</text>`; }).join('');
      g.innerHTML = `<path d="M60 214 h80 l10 10 h-100 z" fill="var(--soft)"/>${col}<path d="M100 214 q -8 -6 0 -12 q 8 -6 0 -12" fill="none" stroke="var(--bad)" stroke-width="2" opacity="${T > 30 ? 1 : .3}"/><text x="30" y="200" font-size="10" fill="var(--soft)" transform="rotate(-90 30 200)">chaud en bas</text><text x="100" y="12" text-anchor="middle" font-size="10" fill="var(--soft)">froid en haut</text>`;
      root.querySelector('#T-o').textContent = '= ' + T + ' °C';
      root.querySelector('#dn').textContent = now[2];
      const done = FR.filter(f => T >= f[1]).map(f => f[2].split(' (')[0]);
      root.querySelector('#dc').textContent = done.length ? done.join(', ') : 'aucune';
      if (T >= 180) api.done('essence');
      if (T >= 350) api.done('gazole');
    };
    inp.addEventListener('input', draw); draw();
  },
};

/* ---------- 7 · sort: natural or synthetic ---------- */
const MAT = [['coton', 'القطن', 'n'], ['nylon', 'النايلون', 's'], ['pétrole brut', 'البترول الخام', 'n'], ['sac en polyéthylène', 'كيس البولي إيثيلين', 's'], ['laine', 'الصوف', 'n'], ['aspirine', 'الأسبرين', 's'], ['dioxygène de la photosynthèse', 'ثنائي الأكسجين من التركيب الضوئي', 'n'], ['dioxygène préparé avec de l’eau oxygénée', 'ثنائي الأكسجين المحضر بالماء الأكسجيني', 's'], ['bois', 'الخشب', 'n'], ['PVC', 'البولي فينيل كلوريد', 's']];
sims.sort = {
  html: x => { const items = x.items || MAT, cats = x.cats || [['n', 'naturelle'], ['s', 'synthétique']];
    return `${x.ask ? `<p>${esc(x.ask.fr)}</p><p class="ar">${iso(x.ask.ar)}</p>` : `<p>Pour chaque matière : naturelle (existe dans la nature) ou synthétique (fabriquée par une réaction chimique) ?</p><p class="ar">لكل مادة: طبيعية (توجد في الطبيعة) أم مصنعة (تحضر بتفاعل كيميائي)؟</p>`}
    <ul style="list-style:none;padding:0;display:grid;gap:8px">${items.map(([f, a], i) => `<li style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;padding:8px 10px" data-row="${i}"><span><b>${esc(f)}</b><span class="ar" style="display:block">${iso(a)}</span></span><span class="seg" style="margin:0">${cats.map(([k, l]) => `<button type="button" data-a="${k}" data-l="${esc(l)}">${esc(l)}</button>`).join('')}</span><span class="fb" aria-live="polite" style="flex-basis:100%"></span></li>`).join('')}</ul>
    <p id="srt" class="note"></p>`; },
  mount(root, api, x) {
    const items = x.items || MAT, ok = new Set();
    const hint = x.hint || 'Indice : une matière synthétique est le produit d’une réaction chimique faite par l’homme.';
    const hintAr = x.hint ? x.hintAr : 'تلميح: المادة المصنعة ناتجة عن تفاعل كيميائي يقوم به الإنسان.';
    root.querySelectorAll('[data-row]').forEach(li => li.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const i = +li.dataset.row, right = items[i][2] === b.dataset.a;
      li.querySelectorAll('[data-a]').forEach(y => { y.classList.remove('on'); y.style.borderColor = ''; y.textContent = y.dataset.l; });
      b.textContent = (right ? '✓ ' : '✗ ') + b.dataset.l;
      li.querySelector('.fb').innerHTML = right ? '' : `<span style="color:var(--bad);font-weight:600">${esc(hint)}</span>${hintAr ? `<span class="ar" style="display:block">${iso(hintAr)}</span>` : ''}`;
      b.style.borderColor = right ? 'var(--ok)' : 'var(--bad)'; b.classList.toggle('on', right);
      right ? ok.add(i) : ok.delete(i);
      root.querySelector('#srt').textContent = `${ok.size} sur ${items.length} bien classés.`;
      if (ok.size === items.length) api.done('tri');
    }));
  },
};

/* ---------- 9 · seeing an object: light must go from a source to the object, then from the object to the eye ---------- */
sims.visibility = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 170" role="img" aria-label="Lampe, objet, écrans et œil"><g id="vi"></g></svg>
    <div class="seg" role="group" aria-label="Expérience" style="margin-top:8px">
      <button type="button" data-k="lamp" class="on" aria-pressed="true">Lampe allumée · مصباح مشتعل</button>
      <button type="button" data-k="s1" aria-pressed="false">Écran lampe–objet · حاجز قبل الجسم</button>
      <button type="button" data-k="s2" aria-pressed="false">Écran objet–œil · حاجز قبل العين</button></div>
    <p class="note" id="vin"></p><p class="ar" id="vina"></p>`,
  mount(root, api) {
    const st = { lamp: true, s1: false, s2: false }, g = root.querySelector('#vi'); let seen = false;
    const draw = () => {
      const lit = st.lamp && !st.s1, vis = lit && !st.s2;
      g.innerHTML = `<circle cx="40" cy="40" r="14" fill="${st.lamp ? '#F6D44B' : 'var(--surface)'}" stroke="var(--ink)" stroke-width="2"/><text x="40" y="72" text-anchor="middle" font-size="12.5" fill="var(--soft)">lampe</text>
        ${st.lamp ? `<line x1="54" y1="48" x2="${st.s1 ? 105 : 150}" y2="${st.s1 ? 75 : 102}" stroke="#E9A23B" stroke-width="2.5"/>` : ''}
        ${st.s1 ? '<rect x="105" y="60" width="7" height="45" fill="var(--ink)"/>' : ''}
        <circle cx="165" cy="110" r="18" fill="${lit ? '#3DAE7C' : '#2A3A55'}" stroke="var(--ink)" stroke-width="2"/><text x="165" y="146" text-anchor="middle" font-size="12.5" fill="var(--soft)">objet</text>
        ${lit ? `<line x1="183" y1="105" x2="${st.s2 ? 232 : 272}" y2="${st.s2 ? 96 : 88}" stroke="#3DAE7C" stroke-width="2.5"/>` : ''}
        ${st.s2 ? '<rect x="232" y="70" width="7" height="45" fill="var(--ink)"/>' : ''}
        <path d="M285 78 q 14 10 0 20 q -10 -10 0 -20 z" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><circle cx="287" cy="88" r="3" fill="var(--ink)"/><text x="288" y="118" text-anchor="middle" font-size="12.5" fill="var(--soft)">œil</text>`;
      root.querySelector('#vin').textContent = vis ? 'L’œil voit l’objet : il diffuse une partie de la lumière qu’il reçoit. C’est une source secondaire.' : !st.lamp ? 'Lampe éteinte : l’objet ne reçoit pas de lumière, l’œil ne le voit pas.' : st.s1 ? 'L’écran arrête la lumière de la lampe : l’objet reste dans l’ombre.' : 'L’objet est éclairé, mais sa lumière n’arrive pas à l’œil.';
      root.querySelector('#vina').textContent = vis ? 'ترى العين الجسم: إنه ينشر جزءاً من الضوء الذي يتلقاه. إنه منبع ضوئي ثانوي.' : !st.lamp ? 'المصباح مطفأ: لا يتلقى الجسم الضوء، فلا تراه العين.' : st.s1 ? 'يوقف الحاجز ضوء المصباح: يبقى الجسم في الظل.' : 'الجسم مضاء، لكن ضوءه لا يصل إلى العين.';
      if (vis) { seen = true; api.done('voir'); }
      if (seen && !st.lamp) api.done('nuit');
      if (seen && st.lamp && !st.s1 && st.s2) api.done('cache');
    };
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; st[k] = !st[k]; b.classList.toggle('on', st[k]); b.setAttribute('aria-pressed', String(st[k])); draw(); });
    draw();
  },
};

/* ---------- 10 · white light through a prism, and coloured objects under coloured light ---------- */
const BANDS = [['rouge', '#E53935'], ['orange', '#F28C28'], ['jaune', '#F5D33B'], ['vert', '#43A047'], ['bleu', '#1E88E5'], ['indigo', '#3949AB'], ['violet', '#8E24AA']];
const LIGHTS = { W: ['blanche', 'بيضاء', [1, 1, 1]], R: ['rouge', 'حمراء', [1, 0, 0]], G: ['verte', 'خضراء', [0, 1, 0]], B: ['bleue', 'زرقاء', [0, 0, 1]] };
const OBJS = { W: ['blanc', 'أبيض', [1, 1, 1]], R: ['rouge', 'أحمر', [1, 0, 0]], G: ['vert', 'أخضر', [0, 1, 0]], B: ['bleu', 'أزرق', [0, 0, 1]], Y: ['jaune', 'أصفر', [1, 1, 0]] };
const NAME = { '0,0,0': ['noir', 'أسود', '#111'], '1,0,0': ['rouge', 'أحمر', '#E53935'], '0,1,0': ['vert', 'أخضر', '#43A047'], '0,0,1': ['bleu', 'أزرق', '#1E88E5'], '1,1,0': ['jaune', 'أصفر', '#F5D33B'], '1,1,1': ['blanc', 'أبيض', '#fff'], '0,1,1': ['cyan', 'سماوي', '#26C6DA'], '1,0,1': ['magenta', 'أرجواني', '#D81B60'] };
sims.prism = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 210" role="img" aria-label="Prisme et objet coloré"><g id="pr"></g></svg>
    <div class="ctl" style="margin-top:8px"><div><div class="wlab">Lumière <small class="ar" style="display:block">الضوء</small></div>${seg('Lumière', Object.entries(LIGHTS).map(([k, v]) => [k, v[0]]), 'W')}</div>
    <div><div class="wlab">Objet <small class="ar" style="display:block">الجسم</small></div><div class="seg obj" role="group" aria-label="Objet">${Object.entries(OBJS).map(([k, v]) => `<button type="button" data-o="${k}" class="${k === 'W' ? 'on' : ''}" aria-pressed="${k === 'W'}">${v[0]}</button>`).join('')}</div></div></div>
    <div class="readout">${card('pa', 'L’objet paraît', 'يبدو الجسم')}</div>`,
  mount(root, api) {
    let L = 'W', O = 'W'; const g = root.querySelector('#pr');
    const draw = () => {
      const l = LIGHTS[L][2], o = OBJS[O][2], seenC = l.map((v, i) => v * o[i]), nm = NAME[seenC.join(',')];
      const pass = i => (L === 'W') || (L === 'R' && i <= 1) || (L === 'G' && i === 3) || (L === 'B' && i >= 4 && i <= 5);
      const col = L === 'W' ? '#fff' : NAME[l.join(',')][2];
      g.innerHTML = `<line x1="10" y1="62" x2="110" y2="62" stroke="${col}" stroke-width="5" opacity=".9"/><line x1="10" y1="62" x2="110" y2="62" stroke="var(--ink)" stroke-width="1" opacity=".3"/>
        <path d="M100 100 L140 30 L180 100 Z" fill="var(--surface)" fill-opacity=".6" stroke="var(--ink)" stroke-width="2"/>
        ${BANDS.map(([n, c], i) => pass(i) ? `<path d="M150 62 L260 ${68 + i * 13} L260 ${80 + i * 13} Z" fill="${c}" opacity=".9"/>` : '').join('')}
        ${BANDS.map(([n], i) => (pass(i) ? `<text x="266" y="${78 + i * 13}" font-size="11.5" fill="var(--ink)">${n}</text>` : '')).join('')}
        <text x="10" y="54" font-size="12" fill="var(--soft)">lumière ${LIGHTS[L][0]}</text>
        <rect x="40" y="150" width="70" height="44" rx="8" fill="${nm[2]}" stroke="var(--ink)" stroke-width="2"/><text x="120" y="168" font-size="11" fill="var(--ink)">objet ${OBJS[O][0]} éclairé</text><text x="120" y="183" font-size="11" fill="var(--ink)">en lumière ${LIGHTS[L][0]}</text>`;
      root.querySelector('#pa').innerHTML = `${nm[0]} <small class="ar" style="display:block">${nm[1]}</small>`;
      if (L === 'W') api.done('spectre');
      if (nm[0] === 'noir') api.done('noir');
      if (O === 'W' && L !== 'W') api.done('blanc');
    };
    wireSeg(root, '.ctl > div:first-child .seg', v => { L = v; draw(); });
    root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-o]').forEach(y => { y.classList.toggle('on', y === b); y.setAttribute('aria-pressed', String(y === b)); }); O = b.dataset.o; draw(); });
    draw();
  },
};

/* ---------- 11 · three cards with a hole: light goes straight ---------- */
sims.holes = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 150" role="img" aria-label="Lampe, trois cartons troués et œil"><g id="ho"></g></svg>
    <div class="ctl" style="margin-top:8px">${[1, 2, 3].map(k => range('c' + k, 'Hauteur du trou du carton ' + k, 'ارتفاع ثقب الورق المقوى ' + k, -3, 3, 1, k === 2 ? 2 : 0)).map(h => `<div>${h}</div>`).join('')}</div>
    <p class="note" id="hon"></p><p class="ar" id="hona"></p>`,
  mount(root, api) {
    const g = root.querySelector('#ho'), ins = [1, 2, 3].map(k => root.querySelector('#c' + k)); let aligned = false;
    const draw = () => {
      const y = ins.map(i => +i.value), Y = v => 75 - v * 14, xs = [100, 160, 220];
      let reach = 30, ok = true; for (let k = 0; k < 3; k++) { if (y[k] !== 0) { reach = xs[k]; ok = false; break; } }
      if (ok) reach = 285;
      g.innerHTML = `<circle cx="22" cy="75" r="11" fill="#F6D44B" stroke="var(--ink)" stroke-width="2"/><line x1="33" y1="75" x2="${reach}" y2="75" stroke="#E9A23B" stroke-width="3"/>`
        + xs.map((x, k) => `<rect x="${x - 3}" y="15" width="6" height="${Y(y[k]) - 4 - 15}" fill="var(--soft)"/><rect x="${x - 3}" y="${Y(y[k]) + 4}" width="6" height="${135 - Y(y[k]) - 4}" fill="var(--soft)"/><text x="${x}" y="148" text-anchor="middle" font-size="9" fill="var(--soft)">${k + 1}</text>`).join('')
        + `<path d="M292 68 q 14 7 0 14 q -9 -7 0 -14 z" fill="${ok ? '#F6D44B' : 'var(--surface)'}" stroke="var(--ink)" stroke-width="2"/><line x1="10" y1="75" x2="310" y2="75" stroke="var(--line)" stroke-dasharray="3 4"/>`;
      root.querySelectorAll('[id$="-o"]').forEach((o, k) => o.textContent = '= ' + (y[k] > 0 ? '+' : '') + y[k] + ' cm');
      root.querySelector('#hon').textContent = ok ? 'Les trois trous sont alignés avec la lampe et l’œil : la lumière arrive.' : 'Un carton arrête la lumière : elle ne contourne pas les obstacles.';
      root.querySelector('#hona').textContent = ok ? 'الثقوب الثلاثة على استقامة واحدة مع المصباح والعين: يصل الضوء.' : 'يوقف الورق المقوى الضوء: الضوء لا يلتف حول الحواجز.';
      if (ok) { aligned = true; api.done('aligne'); } else if (aligned) api.done('unseul');
    };
    ins.forEach(i => i.addEventListener('input', draw)); draw();
  },
};

/* ---------- 11 · how long light takes ---------- */
const TRIPS = [['Terre → Lune', 'الأرض ← القمر', 384400], ['tour de la Terre', 'دورة حول الأرض', 40000], ['Soleil → Terre', 'الشمس ← الأرض', 1.496e8], ['Soleil → Neptune', 'الشمس ← نبتون', 4.5e9], ['Proxima du Centaure → Terre', 'بروكسيما القنطور ← الأرض', 4.01e13]];
const dur = t => t < 60 ? nf(t, t < 1 ? 3 : 1) + ' s' : t < 3600 ? Math.floor(t / 60) + ' min ' + Math.round(t % 60) + ' s' : t < 86400 * 365 ? nf(t / 3600, 1) + ' h' : nf(t / (86400 * 365.25), 2) + ' années';
sims.lightspeed = {
  html: () => `<p>La lumière se propage dans le vide à environ 300 000 km/s. Choisis un trajet.</p><p class="ar">ينتشر الضوء في الفراغ بسرعة تقارب 300000 km/s. اختر مساراً.</p>
    ${seg('Trajet', TRIPS.map((t, i) => [String(i), t[0]]), '0')}
    <div class="readout">${card('ld', 'Distance', 'المسافة')}${card('lt', 'Durée du trajet de la lumière', 'مدة مسار الضوء')}</div>`,
  mount(root, api) {
    const draw = i => { const t = TRIPS[i], s = t[2] / 300000;
      root.querySelector('#ld').textContent = t[2] >= 1e9 ? nf(t[2] / 1e9, 2) + ' milliards de km' : t[2] >= 1e6 ? nf(t[2] / 1e6, 1) + ' millions de km' : nf(t[2], 0) + ' km';
      root.querySelector('#lt').textContent = dur(s);
      if (i === 2) api.done('soleil'); if (i === 4) api.done('annee'); };
    wireSeg(root, '.seg', v => draw(+v)); draw(0);
  },
};

/* ---------- 12 · the pinhole camera: inverted image, size by similar triangles, blur grows with the hole ---------- */
sims.camera = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 170" role="img" aria-label="Chambre noire"><g id="cn"></g></svg>
    <div class="ctl" style="margin-top:8px"><div>${range('d', 'Distance objet – trou', 'المسافة جسم – ثقب', 20, 100, 10, 60)}</div><div>${range('p', 'Profondeur de la boîte', 'عمق العلبة', 10, 60, 5, 30)}</div><div>${range('t', 'Diamètre du trou', 'قطر الثقب', 1, 8, 1, 1)}</div></div>
    <div class="readout">${card('ch', 'Taille de l’image', 'طول الصورة')}${card('cs', 'Sens', 'الاتجاه')}${card('cf', 'Netteté', 'الوضوح')}</div>
    <p class="note">L’objet (une bougie) mesure 12 cm. Taille de l’image = 12 × profondeur ÷ distance.</p>`,
  mount(root, api) {
    const ins = ['d', 'p', 't'].map(k => root.querySelector('#' + k)), g = root.querySelector('#cn'), AB = 12;
    const draw = () => {
      const [d, p, t] = ins.map(i => +i.value), h = AB * p / d, blur = t * (d + p) / d, s = 1.1;
      const xh = 150, xo = xh - d * s, xs = xh + p * s, yc = 85;
      g.innerHTML = `<rect x="${xh}" y="20" width="${p * s}" height="130" fill="var(--ink)" opacity=".85"/><rect x="${xh - 2}" y="${yc - t}" width="4" height="${2 * t}" fill="var(--surface2)"/>
        <rect x="${xs - 3}" y="20" width="3" height="130" fill="#EDE7D9"/>
        <line x1="${xo}" y1="${yc}" x2="${xo}" y2="${yc - AB * 3}" stroke="var(--rx)" stroke-width="5"/><path d="M${xo} ${yc - AB * 3 - 10} q 5 6 0 10 q -5 -4 0 -10 z" fill="#F2B134"/>
        <line x1="${xo}" y1="${yc - AB * 3}" x2="${xs}" y2="${yc + h * 3}" stroke="#F2B134" stroke-width="1" opacity=".8"/><line x1="${xo}" y1="${yc}" x2="${xs}" y2="${yc}" stroke="#F2B134" stroke-width="1" opacity=".8"/>
        <line x1="${xs - 1.5}" y1="${yc}" x2="${xs - 1.5}" y2="${yc + h * 3}" stroke="var(--rx)" stroke-width="${Math.max(3, Math.min(12, blur * 1.4))}" opacity="${Math.max(.35, 1 - blur / 14)}"/>
        <text x="${xo}" y="${yc + 16}" text-anchor="middle" font-size="11.5" fill="var(--soft)">objet</text><text x="${xh + p * s / 2}" y="160" text-anchor="middle" font-size="11.5" fill="var(--soft)">boîte</text>`;
      root.querySelector('#d-o').textContent = '= ' + d + ' cm'; root.querySelector('#p-o').textContent = '= ' + p + ' cm'; root.querySelector('#t-o').textContent = '= ' + t + ' mm';
      root.querySelector('#ch').textContent = nf(h, 1) + ' cm'; root.querySelector('#cs').textContent = 'renversée';
      root.querySelector('#cf').textContent = t <= 2 ? 'nette' : t <= 4 ? 'un peu floue' : 'floue';
      api.done('renverse'); if (h > AB) api.done('grand'); if (t >= 6) api.done('flou');
    };
    ins.forEach(i => i.addEventListener('input', draw)); draw();
  },
};

/* ---------- 15 · home installation: appliances in parallel, 16 A breaker, 30 mA differential, earth wire, tester screwdriver ---------- */
const APPS = [['lampe', 'مصباح', 100], ['tele', 'تلفاز', 150], ['frigo', 'ثلاجة', 200], ['bouilloire', 'غلاية', 2000], ['four', 'فرن', 2200], ['chauffage', 'مدفأة', 1500]];
const APPFR = { lampe: 'Lampe', tele: 'Télévision', frigo: 'Réfrigérateur', bouilloire: 'Bouilloire', four: 'Four', chauffage: 'Radiateur' };
sims.maison = {
  html: () => `<svg class="simsvg" viewBox="0 0 330 210" role="img" aria-label="Tableau électrique et appareils en dérivation"><g id="ms"></g></svg>
    <div class="wlab" style="margin-top:8px">Appareils branchés <small class="ar" style="display:block">الأجهزة المشغّلة</small></div>
    <div class="seg" role="group" aria-label="Appareils">${APPS.map(([k, a, P]) => `<button type="button" data-ap="${k}" aria-pressed="false">${APPFR[k]} · ${P} W</button>`).join('')}</div>
    <div class="seg" role="group" aria-label="Sécurité" style="margin-top:8px">
      <button type="button" data-k="defaut" aria-pressed="false">Défaut : la carcasse du four touche la phase · عطب</button>
      <button type="button" data-k="terre" class="on" aria-pressed="true">Fil de terre branché · سلك الأرض</button></div>
    <div class="seg" role="group" aria-label="Tournevis testeur" style="margin-top:8px"><button type="button" data-tt="g">Testeur, trou gauche · الثقب الأيسر</button><button type="button" data-tt="d">Testeur, trou droit · الثقب الأيمن</button></div>
    <div class="readout">${card('mP', 'Puissance totale', 'القدرة الكلية')}${card('mI', 'Intensité I = P ÷ U', 'الشدة')}${card('mE', 'État', 'الحالة')}</div>
    <div class="actions"><button class="btn" type="button" id="mR">Réarmer le disjoncteur · إعادة التشغيل</button></div>
    <p class="note" id="mN"></p><p class="ar" id="mNa"></p>`,
  mount(root, api) {
    const on = new Set(), st = { defaut: false, terre: true }; let cut = '', tester = '', danger = false;
    const g = root.querySelector('#ms');
    const draw = () => {
      const P = APPS.filter(a => on.has(a[0])).reduce((t, a) => t + a[2], 0), I = P / 220;
      if (!cut && I > 16) { cut = 'surcharge'; api.done('surcharge'); }
      const fourOn = on.has('four');
      if (!cut && st.defaut && fourOn && st.terre) { cut = 'diff'; api.done('terre'); }
      danger = !cut && st.defaut && fourOn && !st.terre;
      if (danger) api.done('danger');
      const live = !cut;
      const wire = (y, c, w = 3) => `<line x1="70" y1="${y}" x2="320" y2="${y}" stroke="${c}" stroke-width="${w}"/>`;
      g.innerHTML = `<rect x="6" y="20" width="56" height="74" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <rect x="14" y="30" width="40" height="22" rx="3" fill="${cut ? '#E5484D' : '#3DAE7C'}"/><path d="M${cut ? 26 : 34} 36 v10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <rect x="14" y="60" width="40" height="24" rx="3" fill="var(--surface2)" stroke="var(--soft)"/>
        ${wire(40, '#9B5A2E')}${wire(62, '#2F6BD8')}${wire(84, '#3DAE7C', 2)}${wire(84, '#F2D33B', 1)}
        ${APPS.map(([k], i) => { const x = 90 + i * 38, lit = on.has(k) && live; return `<line x1="${x}" y1="40" x2="${x}" y2="128" stroke="#9B5A2E" stroke-width="2" opacity=".7"/><line x1="${x + 8}" y1="62" x2="${x + 8}" y2="128" stroke="#2F6BD8" stroke-width="2" opacity=".7"/>
          ${k === 'four' || k === 'bouilloire' || k === 'frigo' ? `<line x1="${x + 16}" y1="84" x2="${x + 16}" y2="${k === 'four' && !st.terre ? 104 : 128}" stroke="#3DAE7C" stroke-width="2"/>` : ''}
          <rect x="${x - 6}" y="128" width="30" height="30" rx="5" fill="${lit ? (k === 'lampe' ? '#F6D44B' : '#E9A23B') : 'var(--surface)'}" stroke="${k === 'four' && danger ? '#E5484D' : 'var(--ink)'}" stroke-width="${k === 'four' && danger ? 4 : 2}"/>
          ${lit && live ? [0, 1, 2].map(j => `<circle r="2.6" fill="#F2B33D"><animateMotion dur="1.6s" begin="${j * .5}s" repeatCount="indefinite" path="M${x} 40 V128 M${x + 8} 128 V62"/></circle>`).join('') : ''}`; }).join('')}
        <text x="90" y="176" font-size="11.5" fill="var(--soft)">phase</text><text x="140" y="176" font-size="11.5" fill="var(--soft)">neutre</text><text x="196" y="176" font-size="11.5" fill="var(--soft)">terre</text>
        <line x1="72" y1="172" x2="86" y2="172" stroke="#9B5A2E" stroke-width="4"/><line x1="122" y1="172" x2="136" y2="172" stroke="#2F6BD8" stroke-width="4"/><line x1="178" y1="172" x2="192" y2="172" stroke="#3DAE7C" stroke-width="4"/>
        <rect x="250" y="178" width="62" height="28" rx="6" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/><circle cx="270" cy="192" r="4" fill="var(--ink)"/><circle cx="292" cy="192" r="4" fill="var(--ink)"/>
        ${tester ? `<path d="M${tester === 'g' ? 270 : 292} 190 L${tester === 'g' ? 236 : 316} 150" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><circle cx="${tester === 'g' ? 236 : 316}" cy="150" r="6" fill="${tester === 'g' && !cut ? '#F2B33D' : 'var(--surface)'}" stroke="var(--ink)" stroke-width="1.5"/>` : ''}`;
      root.querySelector('#mP').textContent = nf(P, 0) + ' W';
      root.querySelector('#mI').textContent = nf(I, 1) + ' A';
      root.querySelector('#mE').textContent = cut === 'surcharge' ? 'disjoncteur coupé' : cut === 'diff' ? 'différentiel coupé' : danger ? 'DANGER' : 'normal';
      const [fr, ar] = tester && cut ? ['Le courant est coupé : le testeur reste éteint. Réarme le disjoncteur.', 'التيار مقطوع: يبقى المفك الكاشف مطفأ. أعد التشغيل.']
        : cut === 'surcharge' ? ['Trop d’appareils à la fois : I dépasse 16 A, les fils chauffent. Le disjoncteur coupe le courant pour éviter l’incendie.', 'أجهزة كثيرة في آن واحد: تتجاوز الشدة 16 A وتسخن الأسلاك. يقطع القاطع التيار لتجنب الحريق.']
        : cut === 'diff' ? ['Le courant fuit par la carcasse vers la terre : le disjoncteur différentiel (30 mA) le détecte et coupe tout. Personne n’est électrocuté.', 'يتسرب التيار عبر هيكل الفرن نحو الأرض: يكشفه القاطع التفاضلي (30 mA) ويقطع كل شيء. لا أحد يُصعق.']
        : danger ? ['Sans fil de terre, la carcasse du four reste sous tension : la toucher, c’est faire passer le courant à travers son corps vers le sol.', 'بدون سلك الأرض يبقى هيكل الفرن تحت التوتر: لمسه يعني مرور التيار عبر الجسم نحو الأرض.']
        : tester === 'g' ? ['Le testeur s’allume : ce trou est relié à la phase, le fil dangereux.', 'يضيء المفك الكاشف: هذا الثقب متصل بالطور، السلك الخطير.']
        : tester === 'd' ? ['Le testeur reste éteint : ce trou est relié au neutre.', 'يبقى المفك الكاشف مطفأ: هذا الثقب متصل بالمحايد.']
        : ['Les appareils sont branchés en dérivation entre la phase et le neutre : chacun reçoit 220 V. Les intensités s’ajoutent.', 'الأجهزة مركبة على التوازي بين الطور والمحايد: يتلقى كل منها 220 V. والشدات تُجمع.'];
      root.querySelector('#mN').textContent = fr; root.querySelector('#mNa').innerHTML = iso(ar);
    };
    root.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => { tester = ''; const k = b.dataset.ap; on.has(k) ? on.delete(k) : on.add(k); b.classList.toggle('on', on.has(k)); b.setAttribute('aria-pressed', String(on.has(k))); draw(); });
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; tester = ''; st[k] = !st[k]; b.classList.toggle('on', st[k]); b.setAttribute('aria-pressed', String(st[k])); draw(); });
    root.querySelectorAll("[data-tt]").forEach(b => b.onclick = () => { tester = b.dataset.tt; if (tester === 'g' && !cut) api.done('phase'); draw(); });
    root.querySelector('#mR').onclick = () => { cut = ''; tester = ''; draw(); };
    draw();
  },
};

})();
