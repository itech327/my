/* svt2ac · time-driven simulations for lessons 4 to 10 (schematic, said so on screen) */
(() => {
const PC = window.PC2AC, sims = PC.sims, loop = PC.loop, { card, range, cv, ctxOf, text, dot } = PC.ah;
const btns = list => `<div class="actions">${list.map(([id, fr, ar, main = true]) => `<button class="btn${main ? ' primary' : ''}" type="button" id="${id}">${fr} <span class="ar" style="display:inline">· ${ar}</span></button>`).join('')}</div>`;
const seg = list => `<div class="seg" role="group">${list.map(([v, fr, ar], i) => `<button type="button" data-v="${v}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${fr} <span class="ar" style="display:inline">· ${ar}</span></button>`).join('')}</div>`;
const pick = (root, box, fn) => box.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { box.querySelectorAll('[data-v]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); fn(b.dataset.v); });
const rect = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const poly = (c, pts, col, line) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = col; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = 1; c.stroke(); } };
const oval = (c, x, y, rx, ry, col, a = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, 7); c.fill(); };
const line = (c, x1, y1, x2, y2, col, w = 2) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
/* runs p from 0 to 1 in `secs` once started; draw(p) every frame */
const anim = (root, draw, secs, end) => { let p = -1; loop(root, dt => { if (p >= 0 && p < 1) { p = Math.min(1, p + dt / secs); draw(p); if (p === 1) end(); } else draw(Math.max(0, p)); });
  return { go: () => { p = 0; }, stop: () => { p = -1; draw(0); }, get p() { return p; } }; };

function early(btn, ok, fr, ar) {
  const row = btn.closest('.actions') || btn.parentElement; let n = row.parentElement.querySelector('.early');
  if (ok) { if (n) n.remove(); return; }
  if (!n) { n = document.createElement('p'); n.className = 'why no early'; n.setAttribute('role', 'status'); row.after(n); }
  n.innerHTML = `${fr}<span class="ar">${ar}</span>`;
}
sims.cooling = {
  html: () => cv('Cristaux vus à la loupe pendant le refroidissement', 260) + seg([['slow', 'Lent, en profondeur', 'بطيء'], ['fast', 'Rapide, en surface', 'سريع']]) + btns([['go', '▶ Refroidir', 'برّد']]) +
    `<div class="readout">${card('tp', 'Magma', 'الصهارة')}${card('st', 'Structure', 'البنية')}</div><p class="note">Schéma : la durée réelle se compte bien plus longuement, des milliers d’années en profondeur.</p>`,
  mount(root, api) {
    const c = ctxOf(root), cols = ['#F0AFA5', '#B9B6BE', '#F4F1EC', '#2B2430'];
    const seeds = n => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, d = 108 * Math.sqrt((i + .5) / n); return [180 + Math.cos(a) * d, 130 + Math.sin(a) * d, i]; });
    const big = seeds(26), small = seeds(170); let mode = 'slow';
    const draw = p => {
      rect(c, 0, 0, 360, 260, '#171433'); c.save(); c.beginPath(); c.arc(180, 130, 112, 0, 7); c.clip();
      rect(c, 0, 0, 360, 260, `rgb(${Math.round(232 - 170 * p)},${Math.round(92 - 40 * p)},${Math.round(58 + 6 * p)})`);
      (mode === 'slow' ? big : small).forEach(([x, y, i]) => { const r = (mode === 'slow' ? 27 : 4.2) * p * (.75 + (i % 4) * .12); if (r <= 0) return;
        poly(c, [0, 1, 2, 3, 4, 5].map(k => [x + Math.cos(k + i) * r, y + Math.sin(k + i) * r]), cols[(i * 7) % 4], 'rgba(0,0,0,.35)'); });
      c.restore(); c.strokeStyle = '#FFD166'; c.lineWidth = 6; c.beginPath(); c.arc(180, 130, 114, 0, 7); c.stroke(); line(c, 260, 210, 300, 250, '#FFD166', 12);
      root.querySelector('#tp').textContent = p === 0 ? 'liquide' : p < 1 ? 'refroidit…' : 'solide';
      root.querySelector('#st').textContent = p < 1 ? '?' : mode === 'slow' ? 'grenue' : 'microlitique';
    };
    let secs = 5; const a = anim(root, p => draw(p), secs, () => api.done(mode === 'slow' ? 'gren' : 'micro'));
    pick(root, root, v => { mode = v; a.stop(); });
    root.querySelector('#go').onclick = a.go;
  },
};

sims.strata = {
  html: () => cv('Couches de roche soumises à une force', 220) +
    `<div id="s-r">${seg([['soft', 'Roche souple', 'لينة'], ['hard', 'Roche rigide', 'صلبة']])}</div><div id="s-f">${seg([['comp', 'Compression', 'انضغاط'], ['ext', 'Distension', 'تمدد']])}</div>` + btns([['go', '▶ Appliquer la force', 'طبق القوة']]) +
    `<div class="readout">${card('rs', 'Résultat', 'النتيجة')}</div><p class="note">Schéma simplifié. En vrai, cela prend des millions d’années.</p>`,
  mount(root, api) {
    const c = ctxOf(root), cols = ['#B46A4A', '#E9C27A', '#8C5A3C', '#D9A35F']; let rock = 'soft', force = 'comp';
    const kind = () => force === 'ext' ? 'norm' : rock === 'soft' ? 'pli' : 'inv';
    const draw = p => {
      const k = kind(), dir = force === 'comp' ? 1 : -1, squeeze = 26 * p * dir, L = 50 + squeeze, R = 310 - squeeze;
      rect(c, 0, 0, 360, 220, '#DDEBF6');
      cols.forEach((col, i) => { const y = 70 + i * 34;
        if (k === 'pli') { const f = x => y - 34 * p * Math.sin((x - L) / (R - L) * Math.PI * 3); const xs = Array.from({ length: 41 }, (_, j) => L + j * (R - L) / 40);
          poly(c, xs.map(x => [x, f(x)]).concat(xs.slice().reverse().map(x => [x, i === 3 ? 204 : f(x) + 34])), col, '#4A3428'); }
        else { const s = 26 * p * dir, fx = v => 150 + (v - 60) * .42;
          poly(c, [[L, y], [fx(y), y], [fx(y + 34), y + 34], [L, y + 34]], col, '#4A3428');
          const dy = -s, dx = -s * .42; poly(c, [[fx(y) + dx, y + dy], [R, y + dy], [R, y + 34 + dy], [fx(y + 34) + dx, y + 34 + dy]], col, '#4A3428'); } });
      if (k !== 'pli') line(c, 150 - 14, 36, 150 + 82, 210, '#13203F', 3);
      if (p > 0) [[18, dir], [342, -dir]].forEach(([x, d]) => { line(c, x - 12 * d, 130, x + 12 * d, 130, '#B3261E', 4); line(c, x + 12 * d, 130, x + 3 * d, 122, '#B3261E', 4); line(c, x + 12 * d, 130, x + 3 * d, 138, '#B3261E', 4); });
      root.querySelector('#rs').textContent = p < 1 ? (p ? '…' : 'couches horizontales') : k === 'pli' ? 'un pli' : k === 'inv' ? 'une faille inverse' : 'une faille normale';
    };
    const a = anim(root, draw, 2.6, () => api.done(kind()));
    pick(root, root.querySelector('#s-r'), v => { rock = v; a.stop(); });
    pick(root, root.querySelector('#s-f'), v => { force = v; a.stop(); });
    root.querySelector('#go').onclick = a.go;
  },
};

sims.ranges = {
  html: () => cv('Deux plaques qui se rapprochent, vues en coupe', 230) + seg([['sub', 'Océan et continent', 'محيط وقارة'], ['col', 'Continent et continent', 'قارتان']]) + btns([['go', '▶ Rapprocher les plaques', 'قرب الصفيحتين']]) +
    `<div class="readout">${card('rs', 'Chaîne', 'السلسلة')}${card('vl', 'Volcans', 'البراكين')}</div><p class="note">Schéma simplifié, hauteurs exagérées.</p>`,
  mount(root, api) {
    const c = ctxOf(root); let mode = 'sub', T = 0;
    const draw = p => {
      rect(c, 0, 0, 360, 230, '#DDEBF6'); rect(c, 0, 118, 360, 112, '#E3BE8A'); T += .05;
      if (mode === 'sub') {
        rect(c, 0, 95, 200, 25, '#4F9FD0'); const s = 40 * p;
        poly(c, [[0, 120], [190, 120], [190 + 70 + s, 200 + s * .4], [165 + 70 + s, 214 + s * .4], [165, 146], [0, 146]], '#2E8C63');
        poly(c, [[190, 120], [200, 100], [235, 95 - 40 * p], [262, 95 - 14 * p], [360, 95], [360, 140], [226, 140]], '#B46A4A', '#4A3428');
        for (let i = 0; i < 12; i++) { const u = (i / 12 + (p === 1 ? T * .12 : 0)) % 1; dot(c, 20 + u * 160, 132, 2.4, '#fff'); }
        if (p > .6) { const h = 95 - 40 * p; line(c, 236, 165, 236, h, '#FF6B3D', 5); for (let i = 0; i < 6; i++) { const u = (T * .5 + i / 6) % 1; dot(c, 236 + Math.sin(i * 3) * 8 * u, h - u * 40, 3 + u * 5, `rgba(120,110,125,${1 - u})`); } }
        if (p > 0) text(c, 'fosse', 190, 88, '#13203F', 'center'); text(c, 'océan', 60, 88, '#13203F'); text(c, 'continent', 352, 158, '#13203F', 'right');
      } else {
        const gap = 60 * (1 - Math.min(1, p * 2)), h = Math.max(0, p - .5) * 2;
        if (gap > 0) rect(c, 180 - gap, 100, gap * 2, 20, '#4F9FD0');
        const side = (s, col) => poly(c, [[180 - s * 180, 100], [180 - s * (gap + 90), 100], [180 - s * (gap + 45), 100 - 45 * h], [180 - s * (gap + 14), 100 - 30 * h], [180 - s * gap, 100 - 82 * h], [180 - s * gap, 165 + 16 * h], [180 - s * 180, 165]], col, '#4A3428');
        side(1, '#B46A4A'); side(-1, '#C98A5A');
        if (h > 0) { c.strokeStyle = '#2F7FB5'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); [[135, 100 - 45 * h], [166, 100 - 30 * h], [180, 100 - 82 * h], [194, 100 - 30 * h], [225, 100 - 45 * h]].forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); if (h === 1) { line(c, 197, 62, 244, 30, '#13203F', 1); text(c, 'sédiments marins', 352, 26, '#13203F', 'right', 11); } }
        text(c, 'continent', 10, 188, '#13203F'); text(c, 'continent', 350, 188, '#13203F', 'right');
      }
      root.querySelector('#rs').textContent = p < 1 ? (p ? '…' : '?') : mode === 'sub' ? 'de subduction' : 'de collision';
      root.querySelector('#vl').textContent = p < 1 ? '?' : mode === 'sub' ? 'oui' : 'presque pas';
    };
    const a = anim(root, draw, 3.5, () => api.done(mode === 'sub' ? 'andes' : 'hima'));
    pick(root, root, v => { mode = v; a.stop(); });
    root.querySelector('#go').onclick = a.go;
  },
};

sims.frog = {
  html: () => cv('De la ponte à la petite grenouille', 220) + btns([['go', '▶ Féconder les ovules', 'أخصب']]) + `<div class="ctl" style="margin-top:8px">${range('w', 'Semaines', 'الأسابيع', 0, 16, 1, 0)}</div>` + btns([['play', '▶ Faire passer le temps', 'مرر الوقت', false]]) +
    `<div class="readout">${card('sg', 'Stade', 'المرحلة')}${card('br', 'Respire avec', 'يتنفس بـ')}</div><p class="note">Durées approximatives : elles dépendent de la température de l’eau.</p>`,
  mount(root, api) {
    const c = ctxOf(root), inp = root.querySelector('#w'), eggs = [[120, 120], [150, 100], [180, 126], [156, 148], [208, 104], [214, 144], [184, 166]];
    let f = -1, run = false, w = 0, T = 0;
    root.querySelector('#go').onclick = () => { f = 0; };
    root.querySelector('#play').onclick = e => { const ok = f >= 1; early(e.currentTarget, ok, 'D’abord : féconde les ovules.', 'أولاً: أخصب البويضات.'); if (ok) { w = 0; run = true; } };
    inp.addEventListener('input', () => { run = false; early(root.querySelector('#play'), f >= 1, 'D’abord : féconde les ovules.', 'أولاً: أخصب البويضات.'); });
    loop(root, dt => {
      T += dt; if (f >= 0 && f < 1) { f = Math.min(1, f + dt / 2.5); if (f === 1) api.done('fec'); }
      if (run) { w += dt * 3; if (w >= 16) { w = 16; run = false; } inp.value = Math.round(w); }
      const fec = f >= 1; inp.disabled = !fec; const k = fec ? +inp.value : 0;
      rect(c, 0, 0, 360, 220, '#1F6F7A'); rect(c, 0, 0, 360, 24, '#7FB8E8');
      if (k < 2) { eggs.forEach(([x, y], i) => { dot(c, x, y, 15, 'rgba(220,245,235,.35)'); dot(c, x, y, fec ? 7 + (k ? 2 : 0) : 6, fec ? '#13203F' : '#6E5A78');
          if (f >= 0 && f < 1) for (let j = 0; j < 3; j++) { const a = i + j * 2.1, d = 90 * (1 - f) + 9, sx = x + Math.cos(a) * d, sy = y + Math.sin(a) * d; dot(c, sx, sy, 2.6, '#fff'); line(c, sx, sy, sx + Math.cos(a) * 9, sy + Math.sin(a) * 9 + Math.sin(T * 20 + j) * 3, '#fff', 1); } }); }
      else if (k < 14) { const legs = k >= 7, front = k >= 10, tail = k < 11 ? 46 : 46 * (14 - k) / 3, x = 170 + Math.sin(T * 1.4) * 40, y = 118;
        c.strokeStyle = '#8FD0A8'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 22, y); c.quadraticCurveTo(x + 22 + tail * .6, y + Math.sin(T * 9) * 16, x + 24 + tail, y); c.stroke();
        oval(c, x, y, 30, 22, '#3DAE7C'); dot(c, x - 14, y - 8, 5, '#fff'); dot(c, x - 15, y - 8, 2.6, '#13203F');
        if (legs) [-1, 1].forEach(s => line(c, x + 12, y + s * 18, x + 26, y + s * 34, '#2E8C63', 7)); if (front) [-1, 1].forEach(s => line(c, x - 12, y + s * 18, x - 18, y + s * 32, '#2E8C63', 6));
        if (!front) for (let i = 0; i < 3; i++) line(c, x - 6 + i * 6, y - 4, x - 8 + i * 6, y + 6, '#E86A8F', 2); }
      else { const x = 180, y = 124 - Math.abs(Math.sin(T * 2)) * 14; oval(c, x, 168, 60, 10, '#56BE8C'); [-1, 1].forEach(s => { line(c, x + s * 30, y + 10, x + s * 52, y + 34, '#2E8C63', 10); dot(c, x + s * 18, y - 24, 11, '#3DAE7C'); dot(c, x + s * 18, y - 26, 4, '#13203F'); }); oval(c, x, y, 40, 28, '#3DAE7C'); }
      const sg = !fec ? 'gamètes' : k < 2 ? 'cellules-œufs' : k < 7 ? 'têtard' : k < 14 ? 'métamorphose' : 'petite grenouille';
      root.querySelector('#w-o').textContent = '= ' + k; root.querySelector('#sg').textContent = sg; root.querySelector('#br').textContent = k < 2 ? '·' : k < 10 ? 'des branchies' : k < 14 ? 'poumons en formation' : 'poumons et peau';
      if (fec && k >= 14) api.done('meta');
    });
  },
};

sims.flower = {
  html: () => cv('Une fleur devient un fruit', 270) + btns([['go', '▶ Étape suivante', 'المرحلة الموالية'], ['rs', 'Recommencer', 'من جديد', false]]) + `<div class="readout">${card('sg', 'Étape', 'المرحلة')}</div>`,
  mount(root, api) {
    const c = ctxOf(root), NAMES = ['fleur ouverte', 'pollinisation', 'fécondation', 'fruit et graine'], IDS = [null, 'pol', 'fec', 'fruit']; let step = 0, p = 1, T = 0;
    root.querySelector('#go').onclick = () => { if (p >= 1 && step < 3) { step++; p = 0; } };
    root.querySelector('#rs').onclick = () => { step = 0; p = 1; };
    loop(root, dt => {
      T += dt; if (p < 1) { p = Math.min(1, p + dt / 2.2); if (p === 1) api.done(IDS[step]); }
      const q = k => step > k ? 1 : step === k ? p : 0, wilt = q(3);
      rect(c, 0, 0, 360, 270, '#DDEBF6'); line(c, 180, 270, 180, 205, '#2E8C63', 8);
      c.globalAlpha = 1 - wilt; [-1, 1].forEach(s => { oval(c, 180 + s * 76, 140, 62, 34, '#F3B9CC', s * -.55); line(c, 180 + s * 14, 190, 180 + s * 62, 92, '#56627E', 3); oval(c, 180 + s * 64, 86, 10, 15, '#E9A23B', s * .4); }); c.globalAlpha = 1;
      line(c, 180, 186, 180, 70, '#2E8C63', 9); oval(c, 180, 66, 15, 9, '#2E8C63');
      oval(c, 180, 198, 26 + 34 * wilt, 32 + 30 * wilt, wilt > .5 ? '#8FBF6A' : '#3DAE7C'); oval(c, 180, 198, 11 + 15 * wilt, 14 + 22 * wilt, step >= 3 ? '#C98A5A' : '#fff');
      if (step === 1 && p < 1) { const x = 244 - 64 * p, y = 70 - Math.sin(p * Math.PI) * 30 - 16; oval(c, x, y, 15, 10, '#FFD166'); line(c, x - 4, y - 8, x - 4, y + 8, '#2B2430', 3); line(c, x + 5, y - 8, x + 5, y + 8, '#2B2430', 3); oval(c, x, y - 12 - Math.sin(T * 30) * 2, 9, 6, 'rgba(255,255,255,.9)'); }
      if (step >= 1 && wilt < 1) for (let i = 0; i < 4; i++) dot(c, 172 + i * 5, 60 + (i % 2) * 4, 3 * q(1), '#E9A23B');
      if (step >= 2 && step < 3) { line(c, 180, 64, 180, 64 + 130 * q(2), '#E9A23B', 3); dot(c, 180, 64 + 130 * q(2), 4, '#B3261E'); }
      if (step === 0) { text(c, 'étamine', 70, 62, '#13203F', 'center'); text(c, 'pistil', 204, 52, '#13203F'); text(c, 'ovaire', 214, 214, '#13203F'); }
      if (wilt === 1) { text(c, 'fruit', 252, 190, '#13203F'); text(c, 'graine', 90, 232, '#13203F', 'center'); line(c, 114, 228, 168, 206, '#13203F', 1); line(c, 244, 188, 226, 192, '#13203F', 1); }
      root.querySelector('#sg').textContent = NAMES[step] + (p < 1 ? '…' : '');
    });
  },
};

sims.pregnancy = {
  html: () => cv('Trajet de la cellule-œuf puis développement, schéma', 190) + btns([['go', '▶ De l’ovulation à la nidation', 'من الإباضة إلى التعشيش']]) + `<div class="ctl" style="margin-top:8px">${range('m', 'Mois de grossesse', 'شهر الحمل', 0, 9, 1, 0)}</div>` + btns([['play', '▶ Faire passer les mois', 'مرر الأشهر', false]]) +
    `<div class="readout">${card('sg', 'Stade', 'المرحلة')}${card('sz', 'Taille ≈', 'الطول')}</div><p class="note">Schéma simplifié. Tailles approximatives.</p>`,
  mount(root, api) {
    const c = ctxOf(root), inp = root.querySelector('#m'), SIZE = [0.01, 0.5, 3, 9, 16, 25, 30, 37, 45, 50]; let p = -1, run = false, m = 0;
    root.querySelector('#go').onclick = () => { p = 0; };
    root.querySelector('#play').onclick = e => { const ok = p >= 1; early(e.currentTarget, ok, 'D’abord : le trajet jusqu’à la nidation.', 'أولاً: تتبع المسار حتى التعشيش.'); if (ok) { m = 0; run = true; } };
    inp.addEventListener('input', () => { run = false; early(root.querySelector('#play'), p >= 1, 'D’abord : le trajet jusqu’à la nidation.', 'أولاً: تتبع المسار حتى التعشيش.'); });
    const B = (u, a, b, d) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * d;
    loop(root, dt => {
      if (p >= 0 && p < 1) { p = Math.min(1, p + dt / 6); if (p === 1) api.done('nid'); }
      if (run) { m += dt * 1.6; if (m >= 9) { m = 9; run = false; } inp.value = Math.round(m); }
      const nid = p >= 1; inp.disabled = !nid; const k = nid ? +inp.value : 0, u = Math.max(0, p);
      rect(c, 0, 0, 360, 190, '#241A3E');
      c.strokeStyle = 'rgba(232,106,143,.5)'; c.lineWidth = 24; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 100); c.quadraticCurveTo(140, 0, 232, 66); c.stroke();
      oval(c, 46, 126, 30, 22, '#A8335A'); c.beginPath(); c.moveTo(214, 52); c.lineTo(346, 52); c.quadraticCurveTo(340, 150, 280, 168); c.quadraticCurveTo(220, 150, 214, 52); c.fillStyle = 'rgba(232,106,143,.5)'; c.fill();
      text(c, 'ovaire', 46, 166, '#fff', 'center'); text(c, 'trompe', 126, 82, '#fff', 'center'); text(c, 'utérus', 280, 184, '#fff', 'center');
      if (!k) { const v = Math.min(1, u * 1.25), x = u < .8 ? B(v, 62, 140, 232) : 232 + (u - .8) / .2 * 40, y = u < .8 ? B(v, 100, 0, 66) : 66 + (u - .8) / .2 * 40, n = u < .25 ? 1 : u < .45 ? 2 : u < .65 ? 4 : 8;
        for (let i = 0; i < n; i++) { const a = i * 2.4, d = n === 1 ? 0 : 7; dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, n === 1 ? 11 : n < 8 ? 7 : 5, '#F4C7B8'); }
        if (p >= 0 && u < .25) { const s = 1 - u / .25; dot(c, x + 60 * s + 10, y - 20 * s, 3.5, '#fff'); line(c, x + 60 * s + 10, y - 20 * s, x + 60 * s + 26, y - 24 * s, '#fff', 1.5); } }
      else { const r = 6 + SIZE[k] * .9; dot(c, 280, 106, Math.min(52, r + 8), 'rgba(140,200,240,.35)'); oval(c, 280, 106, r * .72, r, '#F4C7B8', .4); line(c, 280, 106, 322, 74, '#FFD166', 3); oval(c, 326, 70, 12, 8, '#FFD166', -.6); text(c, 'placenta', 352, 40, '#FFD166', 'right', 11); }
      root.querySelector('#m-o').textContent = '= ' + k;
      root.querySelector('#sg').textContent = !nid ? (p < 0 ? 'ovule' : u < .25 ? 'fécondation' : u < .8 ? 'cellule-œuf qui se divise' : 'nidation') : k === 0 ? 'cellule-œuf installée' : k < 3 ? 'embryon' : k < 9 ? 'fœtus' : 'naissance';
      root.querySelector('#sz').textContent = k === 0 ? '0,1 mm' : SIZE[k] < 1 ? '5 mm' : SIZE[k] + ' cm';
      if (nid && k >= 9) api.done('nais');
    });
  },
};

sims.chromo = {
  html: () => cv('Un ovule X et un spermatozoïde X ou Y', 200) + btns([['bx', 'Spermatozoïde X', 'X'], ['by', 'Spermatozoïde Y', 'Y']]) + btns([['many', '▶ 100 fécondations au hasard', '100 إخصاب', false]]) +
    `<div class="readout">${card('ov', 'Chromosomes', 'الصبغيات')}${card('sx', 'Cellule-œuf', 'البيضة')}${card('nb', 'Filles / garçons', 'بنات / أولاد')}</div><p class="note">Seule la paire du sexe est dessinée. Le résultat des 100 essais change à chaque fois.</p>`,
  mount(root, api) {
    const c = ctxOf(root); let s = null, p = -1, got = null;
    const chr = (x, y, k, col) => { [[-7, -13, 7, 13], [7, -13, -7, 13]].forEach((v, i) => { if (k === 'X') line(c, x + v[0], y + v[1], x + v[2], y + v[3], col, 5); }); if (k === 'Y') { line(c, x - 7, y - 13, x, y - 1, col, 5); line(c, x + 7, y - 13, x, y - 1, col, 5); line(c, x, y - 1, x, y + 13, col, 5); } };
    const go = k => { s = k; p = 0; got = null; };
    root.querySelector('#bx').onclick = () => go('X'); root.querySelector('#by').onclick = () => go('Y');
    root.querySelector('#many').onclick = () => { let f = 0; for (let i = 0; i < 100; i++) if (Math.random() < .5) f++; got = [f, 100 - f]; api.done('serie'); };
    loop(root, dt => {
      if (p >= 0 && p < 1) { p = Math.min(1, p + dt / 1.8); if (p === 1) api.done(s === 'X' ? 'fille' : 'garcon'); }
      const u = Math.max(0, p);
      rect(c, 0, 0, 360, 200, '#141C40'); dot(c, 110, 100, 56, '#F4C7B8'); chr(96, 100, 'X', '#A8335A');
      if (s) { const x = 310 - 175 * u; if (u < 1) { oval(c, x, 100, 22, 15, '#DDE6FF'); c.strokeStyle = '#DDE6FF'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 20, 100); for (let i = 1; i <= 8; i++) c.lineTo(x + 20 + i * 7, 100 + Math.sin(i + u * 30) * 7); c.stroke(); chr(x, 100, s, '#2F5BD3'); } else chr(128, 100, s, s === 'X' ? '#5A45C8' : '#0A7591'); }
      else text(c, 'choisis un spermatozoïde', 262, 104, '#fff', 'center', 11);
      text(c, p >= 1 ? 'cellule-œuf' : 'ovule', 110, 178, '#fff', 'center');
      root.querySelector('#ov').textContent = p >= 1 ? '23 + 23 = 46' : '23 et 23';
      root.querySelector('#sx').textContent = p >= 1 ? (s === 'X' ? 'XX : fille' : 'XY : garçon') : '?';
      root.querySelector('#nb').textContent = got ? got[0] + ' / ' + got[1] : '·';
    });
  },
};
})();
