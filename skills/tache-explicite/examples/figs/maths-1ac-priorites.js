/* figures · priorités et décimaux 1AC: the next operation lit up, a place-value table, a zoomed number line */
{
  const T = TASK, t = T.meta.tache, n = K.n, v = s => +String(s).replace(/\s/g, '').replace(',', '.');
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const tok = e => String(e).replace(/(\d)\s+(?=\d{3}\b)/g, '$1').match(/\d+(?:,\d+)?|[×÷+−\-()]/g).map(x => x === '-' ? '−' : x);
  /* index range [i, j] of the next operation: innermost brackets first, then × ÷, then + − (left to right) */
  const next = tk => { let lo = 0, hi = tk.length - 1; for (let i = 0; i < tk.length; i++) if (tk[i] === '(') { const j = tk.indexOf(')', i); const inner = tk.slice(i + 1, j); if (!inner.includes('(')) { lo = i + 1; hi = j - 1; break; } }
    let k = -1; for (let i = lo; i <= hi; i++) if (tk[i] === '×' || tk[i] === '÷') { k = i; break; } if (k < 0) for (let i = lo; i <= hi; i++) if (tk[i] === '+' || tk[i] === '−') { if (i > lo) { k = i; break; } }
    return k < 0 ? null : [k - 1, k + 1, lo, hi]; };
  const step = tk => { const r = next(tk); if (!r) return tk; const [a, b, lo, hi] = r, x = v(tk[a]), y = v(tk[b]), op = tk[a + 1]; const z = Math.round((op === '×' ? x * y : op === '÷' ? x / y : op === '+' ? x + y : x - y) * 1e6) / 1e6;
    let out = [...tk.slice(0, a), n(z), ...tk.slice(b + 1)]; const i = out.indexOf(n(z), a - 1); if (out[a - 1] === '(' && out[a + 1] === ')') out = [...out.slice(0, a - 1), n(z), ...out.slice(a + 2)]; return out; };
  const show = (tk, o = {}) => { const r = next(tk); return K.chips(tk.map((x, i) => r && i >= r[0] && i <= r[1] ? { t: x, c: o.c || 'heat', fx: o.fx } : x), { size: tk.length > 13 ? 15 : 18, label: o.label || 'L’opération à faire en premier' }); };
  const chain = (e, k) => { let tk = tok(e); for (let i = 0; i < k; i++) tk = step(tk); return tk.length === 1 ? K.chips([{ t: '= ' + tk[0], c: 'ok' }]) : show(tk); };
  /* place-value table with the digits of x, and an arrow for the shift */
  const pv = (x, sh = 0, o = {}) => { const cols = ['m', 'c', 'd', 'u', '1/10', '1/100', '1/1000'], W = 40, x0 = 20; let s = '';
    const row = (num, y, c) => { const [ip, dp = ''] = String(num).replace('.', ',').split(','); const dig = {}; [...ip].reverse().forEach((d, i) => dig[3 - i] = d); [...dp].forEach((d, i) => dig[4 + i] = d);
      cols.forEach((_, i) => { s += G.rect(x0 + i * W, y, W, 34, { fill: i < 4 ? 'card' : 'blue', op: i < 4 ? 1 : 0.15, c: 'line', w: 1.2 }) + (dig[i] != null ? G.text(x0 + i * W + W / 2, y + 24, dig[i], { size: 18, bold: true, c: c ? 'ink' : 'ink' }) : ''); });
      s += G.circle(x0 + 4 * W, y + 28, 3.5, { fill: 'heat', c: 'none' }); };
    cols.forEach((c, i) => s += G.text(x0 + i * W + W / 2, 16, c, { size: 11, c: 'soft' }));
    row(x, 24); if (o.res != null) { row(o.res, 96); s += G.arrow(160, 64, 160 + sh * 40, 92, { c: 'heat', w: 2.6, fx: 'drift' }) + G.text(300, 84, o.op || '', { size: 14, bold: true, anchor: 'end' }); }
    else if (sh) s += G.arrow(x0 + 4 * W, 68, x0 + (4 + sh) * W, 68, { c: 'heat', w: 2.6, fx: 'drift' }) + G.text(300, 84, o.op || '', { size: 14, bold: true, anchor: 'end' });
    return G.svg(320, o.res != null ? 136 : 92, s, { label: o.label || 'Tableau de numération' }); };
  /* a zoomed number line around the numbers */
  const zoom = (nums, o = {}) => { const lo = Math.floor(Math.min(...nums) * 10) / 10 - 0.1, hi = Math.ceil(Math.max(...nums) * 10) / 10 + 0.1;
    return K.line(Math.round(lo * 10) / 10, Math.round(hi * 10) / 10, { step: 0.1, every: hi - lo > 1.2 ? 0.5 : 0.1, marks: nums.map((x, i) => ({ v: x, label: o.labels ? o.labels[i] : n(x), c: ['blue', 'heat', 'ok', 'glow'][i % 4], up: i % 2 === 0 })), h: 130, label: o.label || 'Les nombres sur une droite graduée' }); };
  if (t === 1) {
    T.target.fig = show(tok('6 + 4 × (8 − 3)'));
    T.retiens[0].explore = { title: 'Calcule pas à pas', ar: 'احسب خطوة بخطوة', inputs: [{ id: 'k', label: 'étape', min: 0, max: 3, value: 0 }], draw: v => chain('6 + 4 × (8 − 3)', v.k),
      say: v => ['D’abord les parenthèses : 8 − 3.', 'Puis la multiplication : 4 × 5.', 'Enfin l’addition : 6 + 20.', '6 + 4 × (8 − 3) = 26.'][v.k], goal: { text: 'Défi : va jusqu’au résultat.', test: v => v.k === 3 } };
    T.retiens[1].fig = show(tok('20 − 8 + 3'));
    T.example.fig = k => chain('5 + 3 × (12 − 4) ÷ 6', k); T.ensemble.fig = show(tok('40 − 24 ÷ 4 × 2 + (9 − 3)'));
    T.practice.levels.forEach(L => wrap(L, (q, e) => show(tok(e))));
    T.life.fig = show(tok('100 − (3 × 12 + 15)'), { label: 'Ce que paie Amine' });
  }
  if (t === 2) {
    T.keywords[1].fig = pv('3,47', 0).replace('class="fig"', 'class="fig small"'); T.keywords[4].fig = pv('3,47', 1, { op: '× 10' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = pv('3,47', 2, { res: '347', op: '× 100' });
    T.retiens[0].explore = { title: 'Décale la virgule', ar: 'أزح الفاصلة', inputs: [{ id: 'p', label: 'rangs', min: -3, max: 3, value: 1 }],
      draw: v => pv('4,2', v.p, { res: n(Math.round(4.2 * 10 ** v.p * 1e6) / 1e6), op: v.p >= 0 ? '× ' + n(10 ** v.p) : '÷ ' + n(10 ** -v.p) }),
      say: v => v.p > 0 ? `× ${n(10 ** v.p)} : la virgule va de ${v.p} rang${v.p > 1 ? 's' : ''} vers la droite.` : v.p < 0 ? `÷ ${n(10 ** -v.p)} : ${-v.p} rang${v.p < -1 ? 's' : ''} vers la gauche.` : 'Sans décalage, rien ne change.',
      goal: { text: 'Défi : obtiens 0,042.', test: v => v.p === -2 } };
    T.retiens[1].fig = pv('4', -2, { res: '0,04', op: '÷ 100' });
    T.example.fig = k => pv('0,46', 3, k >= 2 ? { res: '460', op: '× 1 000' } : { op: '× 1 000' }); T.ensemble.fig = pv('13,5', -3, { op: '÷ 1 000' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/^([\d,]+)\s*([×÷])\s*([\d\s,]+)$/); if (!m) return ''; const f = v(m[3]), sh = Math.round(Math.log10(f)) * (m[2] === '×' ? 1 : -1); return pv(m[1].length > 6 ? m[1].slice(0, 6) : m[1], sh, { op: m[2] + ' ' + m[3].trim() }); }));
    T.life.fig = pv('0,35', -2, { op: '÷ 100' });
  }
  if (t === 3) {
    T.keywords[0].fig = zoom([2.5, 2.35]).replace('class="fig"', 'class="fig small"'); T.keywords[2].fig = zoom([1.2, 1.5, 1.8], { labels: ['1', '2', '3'] }).replace('class="fig"', 'class="fig small"');
    T.target.fig = zoom([8.6, 8.57]);
    T.retiens[0].explore = { title: 'Place le nombre', ar: 'ضع العدد', inputs: [{ id: 'x', label: 'nombre', min: 6.2, max: 6.6, step: 0.01, value: 6.3 }], draw: v => zoom([6.4, v.x]),
      say: v => v.x > 6.4 ? `${n(v.x)} > 6,4 : il est à droite.` : v.x < 6.4 ? `${n(v.x)} < 6,4 : il est à gauche.` : `${n(v.x)} = 6,40 = 6,4.`, goal: { text: 'Défi : un nombre entre 6,4 et 6,41.', test: v => v.x > 6.4 && v.x < 6.41 } };
    T.retiens[1].fig = zoom([6.4, 6.38]);
    T.example.fig = k => zoom([8.6, 8.57], { labels: k >= 3 ? ['8,60', '8,57'] : ['8,6', '8,57'] }); T.ensemble.fig = zoom([5.3, 5.03, 5.29]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const a = (e.match(/\d+,\d+|\d+/g) || []).map(v); return a.length ? zoom(a) : ''; }));
    T.life.fig = zoom([3.4, 3.38, 3.09], { labels: ['Salma', 'Yassine', 'Nour'] });
    T.challenge.fig = zoom([7.98, 7.99]);
  }
}
