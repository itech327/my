/* figures · racines carrées 3AC: a square and its side, √(a × b) as a grid, like roots in colour */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* a square of area A; side √A */
  const square = (A, o = {}) => { const s0 = Math.min(150, 40 + Math.sqrt(A) * 10), x0 = 160 - s0 / 2, y0 = 16; let s = G.rect(x0, y0, s0, s0, { fill: 'blue', op: 0.3, w: 2.4 }) + G.text(160, y0 + s0 / 2 + 6, o.area ?? 'aire ' + n(A), { size: 15, bold: true });
    s += G.line(x0, y0 + s0 + 10, x0 + s0, y0 + s0 + 10, { c: 'heat', w: 3 }) + G.text(160, y0 + s0 + 30, o.side ?? '√' + n(A) + ' = ?', { size: 15, bold: true, fx: (o.side ?? '?').includes('?') ? 'pulse' : null });
    return G.svg(320, y0 + s0 + 40, s, { label: o.label || 'Un carré, son aire et son côté' }); };
  /* √(k² × m) = k√m: a k × k grid of squares of area m */
  const grid = (k, m, o = {}) => { const u = Math.min(36, 150 / k), x0 = 160 - k * u / 2; let s = '';
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += G.rect(x0 + i * u, 14 + j * u, u, u, { fill: (i + j) % 2 ? 'blue' : 'heat', op: 0.3, c: 'ink', w: 1 }) + (u >= 26 ? G.text(x0 + (i + 0.5) * u, 14 + (j + 0.5) * u + 4, String(m), { size: 11 }) : '');
    s += G.text(160, 14 + k * u + 22, o.lab ?? `√${k * k * m} = ${k}√${m}`, { size: 15, bold: true }) + G.line(x0, 14 + k * u + 4, x0 + k * u, 14 + k * u + 4, { c: 'ok', w: 3 });
    return G.svg(320, 14 + k * u + 32, s, { label: o.label || `${k * k} carrés d’aire ${m}` }); };
  const big = x => { for (let k = Math.floor(Math.sqrt(x)); k > 1; k--) if (x % (k * k) === 0) return [k, x / (k * k)]; return [1, x]; };
  const col = r => ({ 2: 'blue', 3: 'heat', 5: 'ok', 6: 'glow', 7: 'blue' })[r] || 'line';
  const radChips = e => { const parts = String(e).split('=')[0].match(/[+−-]?\s*\d*√\d+/g) || []; return K.chips(parts.flatMap(p => { const m = p.replace(/\s/g, '').match(/^([+−-]?)(\d*)√(\d+)$/), [k, r] = big(+m[3]), c = (+m[2] || 1) * k;
      const sg = m[1] ? m[1].replace('-', '−') + ' ' : ''; return [{ t: sg + (m[2] || '') + '√' + m[3], c: 'line' }, '→', { t: sg + (c === 1 ? '' : c) + '√' + r, c: col(r) }]; }), { size: 15, label: 'Chaque racine simplifiée, colorée selon son radical' }); };
  if (t === 1) {
    T.keywords[0].fig = square(9, { side: 'côté 3' }); T.keywords[1].fig = square(9, { side: '√9 = 3' }); T.keywords[3].fig = square(16, { side: '√16 = 4' });
    T.target.fig = square(0.49, { area: 'aire 0,49' });
    T.retiens[0].explore = { title: 'Change l’aire', ar: 'غيّر المساحة', inputs: [{ id: 'a', label: 'aire', min: 1, max: 100, value: 25 }],
      draw: v => square(v.a, { side: '√' + v.a + ' ≈ ' + n(Math.round(Math.sqrt(v.a) * 100) / 100) }), say: v => Number.isInteger(Math.sqrt(v.a)) ? `${v.a} est un carré parfait : √${v.a} = ${Math.sqrt(v.a)}.` : `√${v.a} n’est pas entier : entre ${Math.floor(Math.sqrt(v.a))} et ${Math.floor(Math.sqrt(v.a)) + 1}.` };
    T.retiens[1].fig = K.chips([{ t: '√(−4)', c: 'bad' }, ' : n’existe pas ', { t: '√((−4)²) = 4', c: 'ok' }]);
    T.example.fig = k => square(0.49, { side: k >= 3 ? '√0,49 = 0,7' : '√0,49 = ?' }); T.ensemble.fig = square(16, { area: '144/9', side: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = String(e).match(/^√(\d+(?:,\d+)?)$/); return m ? square(+m[1].replace(',', '.')) : ''; }));
    T.life.fig = square(196, { label: 'Un jardin carré de 196 m²' });
  }
  if (t === 2) {
    T.keywords[2].fig = grid(6, 2); T.keywords[3].fig = grid(6, 2);
    T.target.fig = grid(6, 2, { lab: '√72 = ?' });
    T.retiens[0].explore = { title: 'Cherche le plus grand carré', ar: 'ابحث عن أكبر مربع', inputs: [{ id: 'k', label: 'k', min: 2, max: 6, value: 2 }],
      draw: v => 72 % (v.k * v.k) ? K.chips([{ t: `${v.k * v.k} ne divise pas 72`, c: 'bad' }]) : grid(v.k, 72 / (v.k * v.k)), say: v => 72 % (v.k * v.k) ? 'Essaie un autre carré.' : `72 = ${v.k * v.k} × ${72 / (v.k * v.k)} : √72 = ${v.k}√${72 / (v.k * v.k)}${v.k === 6 ? ', on ne peut plus simplifier.' : '.'}`, goal: { text: 'Défi : le plus grand carré.', test: v => v.k === 6 } };
    T.retiens[1].fig = K.chips([{ t: '√6 × √15', c: 'blue' }, '=', { t: '√90', c: 'heat' }, '=', { t: '3√10', c: 'ok' }]);
    T.example.fig = k => grid(6, 2, { lab: k >= 4 ? '√72 = 6√2' : '√72 = √36 × √2' }); T.ensemble.fig = grid(3, 10, { lab: '√90 = ?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = String(e).match(/^√(\d+)\s*=/); if (m) { const [k, r] = big(+m[1]); return k > 1 && k <= 8 ? grid(k, r, { lab: '√' + m[1] + ' = ?' }) : ''; } return K.chips([{ t: e, c: 'blue' }]); }));
    T.life.fig = grid(5, 2, { lab: '√50 = ?', label: 'Un carreau de zellige de 50 cm²' });
  }
  if (t === 3) {
    T.keywords[1].fig = radChips('3√2 + 5√2'); T.keywords[2].fig = T.keywords[1].fig;
    T.target.fig = radChips('2√50 − 3√8');
    T.retiens[0].fig = radChips('3√2 + 5√2 − √3');
    T.retiens[1].explore = { title: 'Simplifie puis regroupe', ar: 'بسّط ثم اجمع', inputs: [{ id: 'k', label: 'étape', min: 0, max: 2, value: 0 }],
      draw: v => [K.chips([{ t: '2√50', c: 'line' }, '−', { t: '3√8', c: 'line' }]), radChips('2√50 − 3√8'), K.chips([{ t: '10√2', c: 'blue' }, '−', { t: '6√2', c: 'blue' }, '=', { t: '4√2', c: 'ok' }])][v.k],
      say: v => ['Les radicaux sont différents : on ne peut pas encore réduire.', '√50 = 5√2 et √8 = 2√2 : même couleur, même radical.', '10√2 − 6√2 = (10 − 6)√2 = 4√2.'][v.k] };
    T.example.fig = k => k < 2 ? radChips('2√50 − 3√8') : K.chips([{ t: '10√2', c: 'blue' }, '−', { t: '6√2', c: 'blue' }, '=', { t: k >= 3 ? '4√2' : '?', c: 'ok' }]); T.ensemble.fig = radChips('√45 + 2√20');
    T.practice.levels.forEach(L => wrap(L, (q, e) => radChips(e)));
    T.life.fig = radChips('√20 + √45'); T.challenge.fig = T.target.fig;
  }
}
