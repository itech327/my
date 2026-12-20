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
      + MARKS.map(([h, n]) => `<line x1="150" x2="158" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--soft)"/><text x="160" y="${Y(h) + 3}" font-size="9" fill="var(--soft)">${n}</text>`).join('')
      + `<path d="${Array.from({ length: 121 }, (_, h) => (h ? 'L' : 'M') + X(tempAt(h)).toFixed(1) + ' ' + Y(h).toFixed(1)).join(' ')}" fill="none" stroke="var(--rx)" stroke-width="2.5"/>`
      + [-80, -40, 0, 40, 80].map(t => `<text x="${X(t)}" y="298" font-size="8" text-anchor="middle" fill="var(--soft)">${t}°</text>`).join('');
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
      if (!closed) { moved.add(V); if (moved.size >= 3) api.done('ouvert'); }
    };
    inp.addEventListener('input', draw);
    wireSeg(root, '.seg', v => { closed = v === '1'; if (closed) { mass = +inp.value * 1.3 / 1000; inp.value = 40; mass = 40 * 1.3 / 1000; } moved.clear(); draw(); });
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
    <p class="note" id="ftn"></p>`,
  mount(root, api) {
    const st = { fuel: true, ox: true, heat: false }, cut = new Set(); let wasOn = false;
    const g = root.querySelector('#ft');
    const draw = () => {
      const on = st.fuel && st.ox && st.heat;
      const side = (x1, y1, x2, y2, k, label, ar) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${st[k] ? 'var(--rx)' : 'var(--line)'}" stroke-width="8" stroke-linecap="round" ${st[k] ? '' : 'stroke-dasharray="6 10"'}/><text x="${(x1 + x2) / 2 + (k === 'heat' ? 0 : k === 'fuel' ? -58 : 58)}" y="${(y1 + y2) / 2 + (k === 'heat' ? 22 : 0)}" font-size="12" text-anchor="middle" fill="var(--ink)" font-weight="600">${label}</text>`;
      g.innerHTML = side(160, 20, 80, 160, 'fuel', 'combustible') + side(160, 20, 240, 160, 'ox', 'dioxygène') + side(80, 160, 240, 160, 'heat', 'chaleur')
        + (on ? `<path d="M160 70 C 140 100 140 130 160 140 C 180 130 182 100 160 70 Z" fill="#F2B134"/><path d="M160 96 C 151 112 152 128 160 134 C 168 128 169 112 160 96 Z" fill="#E8592B"/>` : `<text x="160" y="118" text-anchor="middle" font-size="13" fill="var(--soft)">pas de flamme</text>`);
      root.querySelector('#ftn').textContent = on ? 'Les trois conditions sont réunies : la combustion a lieu. Retire un côté pour l’éteindre.' : 'Il manque au moins une condition : pas de combustion.';
      if (on) { wasOn = true; api.done('allume'); }
    };
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k, wasBurning = st.fuel && st.ox && st.heat;
      st[k] = !st[k]; b.classList.toggle('on', st[k]); b.setAttribute('aria-pressed', String(st[k]));
      if (wasBurning && !st[k]) { cut.add(k); if (cut.size >= 3) api.done('trois'); }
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
const AC = { H: ['#F4F4F4', '#9AA3B5', 6], C: ['#2E3440', '#2E3440', 9], O: ['#E0403A', '#A82A25', 8.5] };
sims.reaction = {
  html: () => `${seg('Réaction', Object.entries(RX).map(([k, r]) => [k, r.name]), 'C')}
    <svg class="simsvg" viewBox="0 0 320 170" role="img" aria-label="Molécules des réactifs et des produits" style="margin-top:10px"><g id="rx"></g></svg>
    <div class="ctl" style="margin-top:8px">${range('av', 'Avancement de la réaction', 'تقدم التفاعل', 0, 100, 25, 0)}</div>
    <div class="readout">${card('rr', 'Molécules de réactifs', 'جزيئات المتفاعلات')}${card('rp', 'Molécules de produits', 'جزيئات النواتج')}${card('ra', 'Atomes de chaque sorte', 'ذرات كل نوع')}</div>`,
  mount(root, api) {
    let key = 'C'; const tried = new Set();
    const inp = root.querySelector('#av'), g = root.querySelector('#rx');
    const mols = (list, E, kOn, x0, w) => { // list of [formula, coefficient, atoms]; kOn(index within species, coefficient) says if drawn solid
      let out = '', k = 0;
      list.forEach(([f, c, atoms]) => { for (let i = 0; i < c * E; i++) {
        const cx = x0 + 30 + (k % 2) * (w - 60), cy = 24 + Math.floor(k / 2) * 30; k++;
        const on = kOn(i, c);
        out += `<g opacity="${on ? 1 : .12}" data-on="${on ? 1 : 0}" transform="translate(${cx} ${cy})">${atoms.map(([e, x, y]) => `<circle data-e="${e}" cx="${x}" cy="${y}" r="${AC[e][2]}" fill="${AC[e][0]}" stroke="${AC[e][1]}" stroke-width="1.5"/>`).join('')}<text y="${atoms.length > 3 ? 24 : 20}" font-size="9" text-anchor="middle" fill="var(--soft)">${f}</text></g>`; } });
      return out;
    };
    const draw = () => {
      const r = RX[key], E = r.e, done = Math.round(+inp.value / 100 * E);
      g.innerHTML = `<text x="80" y="165" text-anchor="middle" font-size="11" fill="var(--soft)">réactifs</text><text x="240" y="165" text-anchor="middle" font-size="11" fill="var(--soft)">produits</text><path d="M150 80 h20 m-6 -5 l6 5 -6 5" fill="none" stroke="var(--soft)" stroke-width="2"/>`
        + mols(r.reac, E, (i, c) => i >= done * c, 0, 160) + mols(r.prod, E, (i, c) => i < done * c, 160, 160);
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
      row.innerHTML = all.map((m, k) => `${k === e.r.length ? '<span aria-hidden="true">→</span>' : k ? '<span aria-hidden="true">+</span>' : ''}
        <span style="display:inline-flex;align-items:center;gap:4px;border:1px solid var(--line);border-radius:12px;padding:2px 4px">
        <button class="b" type="button" data-m="${k}" data-d="-1" aria-label="Diminuer le coefficient de ${m[0]}" style="min-width:36px;padding:0">−</button>
        <b style="min-width:20px;text-align:center">${co[k]}</b><span>${m[0]}</span>
        <button class="b" type="button" data-m="${k}" data-d="1" aria-label="Augmenter le coefficient de ${m[0]}" style="min-width:36px;padding:0">+</button></span>`).join('');
      const els = [...new Set(all.flatMap(m => Object.keys(m[1])))];
      const side = list => els.map(el => list.reduce((a, m, k) => a + (m[1][el] || 0) * co[list === e.r ? k : e.r.length + k], 0));
      const L = side(e.r), R = side(e.p), ok = L.every((v, k) => v === R[k]), g = co.reduce(gcd);
      root.querySelector('#eqt').innerHTML = `<tr><th>Atome</th>${els.map(x => `<th>${x}</th>`).join('')}</tr><tr><td>Réactifs</td>${L.map(v => `<td>${v}</td>`).join('')}</tr><tr><td>Produits</td>${R.map((v, k) => `<td style="color:${v === L[k] ? 'var(--ok)' : 'var(--bad)'}">${v}</td>`).join('')}</tr>`;
      const v = root.querySelector('#eqv'); v.className = 'why ' + (ok ? 'ok' : 'no');
      v.innerHTML = ok ? (g > 1 ? `Équilibrée, mais tous les coefficients se divisent par ${g} : prends les plus petits entiers.<span class="ar" style="display:block">موزونة، لكن كل المعاملات تقبل القسمة على ${g}: خذ أصغر الأعداد الصحيحة.</span>` : 'Équilibrée : autant d’atomes de chaque sorte avant et après.<span class="ar" style="display:block">موزونة: نفس عدد ذرات كل نوع قبل التفاعل وبعده.</span>')
        : 'Pas encore : compare les nombres d’atomes de chaque sorte.<span class="ar" style="display:block">ليس بعد: قارن عدد ذرات كل نوع.</span>';
      if (ok && g === 1) { solved.add(i); PC.flag('eqSet', [...solved]); PC.flag('eqBalanced', solved.size); api.done('un'); if (solved.size >= 3) api.done('trois'); if (i === 6) api.done('butane'); }
    };
    root.addEventListener('click', ev => { const b = ev.target.closest('[data-m]'); if (!b) return; const k = +b.dataset.m; co[k] = Math.max(1, Math.min(13, co[k] + +b.dataset.d)); render(); });
    wireSeg(root, '.seg', v => { i = +v; co = []; render(); });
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
  html: () => `<p>Pour chaque matière : naturelle (existe dans la nature) ou synthétique (fabriquée par une réaction chimique) ?</p><p class="ar">لكل مادة: طبيعية (توجد في الطبيعة) أم مصنعة (تحضر بتفاعل كيميائي)؟</p>
    <ul style="list-style:none;padding:0;display:grid;gap:8px">${MAT.map(([f, a], i) => `<li style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;border:1px solid var(--line);border-radius:12px;padding:8px 10px" data-row="${i}"><span><b>${esc(f)}</b><span class="ar" style="display:block">${iso(a)}</span></span><span class="seg" style="margin:0"><button type="button" data-a="n">naturelle</button><button type="button" data-a="s">synthétique</button></span></li>`).join('')}</ul>
    <p id="srt" class="note"></p>`,
  mount(root, api) {
    const ok = new Set();
    root.querySelectorAll('[data-row]').forEach(li => li.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const i = +li.dataset.row, right = MAT[i][2] === b.dataset.a;
      li.querySelectorAll('[data-a]').forEach(x => { x.classList.remove('on'); x.style.borderColor = ''; });
      b.style.borderColor = right ? 'var(--ok)' : 'var(--bad)'; b.classList.toggle('on', right);
      right ? ok.add(i) : ok.delete(i);
      root.querySelector('#srt').textContent = `${ok.size} sur ${MAT.length} bien classées.` + (right ? '' : ' Indice : une matière synthétique est le produit d’une réaction chimique faite par l’homme.');
      if (ok.size === MAT.length) api.done('tri');
    }));
  },
};

})();
