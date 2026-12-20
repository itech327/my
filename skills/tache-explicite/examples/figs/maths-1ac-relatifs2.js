/* figures · relatifs 2 (1AC): subtraction as adding the opposite, products of signs, powers of ten */
{
  const T = TASK, t = T.meta.tache, n = K.n, v = s => +String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-');
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const nice = r => r <= 12 ? 1 : r <= 24 ? 2 : r <= 60 ? 5 : r <= 120 ? 10 : 20;
  const jumps = (list, o = {}) => { const ps = [0]; list.forEach(x => ps.push(Math.round((ps[ps.length - 1] + x) * 100) / 100));
    const st = nice(Math.max(...ps, 0) - Math.min(...ps, 0) + 2), lo = Math.floor((Math.min(...ps, 0) - st) / st) * st, hi = Math.ceil((Math.max(...ps, 0) + st) / st) * st;
    return K.line(lo, hi, { step: st, jumps: list.map((x, i) => ({ from: ps[i], to: ps[i + 1], label: (o.labs && o.labs[i]) || ((x > 0 ? '+' : '−') + n(Math.abs(x))), c: x > 0 ? 'blue' : 'heat' })), marks: [{ v: ps[ps.length - 1], label: o.end ?? '?', c: 'glow', up: false }], stack: list.length > 2, h: 124, label: o.label || 'Des sauts', small: o.small }); };
  /* a − b drawn as a + (opposite of b) */
  const sub = (a, b, o = {}) => jumps([a, -b], { labs: [(a > 0 ? '+' : '−') + n(Math.abs(a)), 'opposé de ' + (b > 0 ? '+' : '−') + n(Math.abs(b))], ...o });
  const signs = (fs, o = {}) => { const neg = fs.filter(x => x < 0).length; return K.chips([...fs.map((x, i) => ({ t: '(' + (x < 0 ? '−' : '+') + n(Math.abs(x)) + ')', c: x < 0 ? 'heat' : 'blue' })).flatMap((c, i) => i ? ['×', c] : [c]), '→', { t: neg + ' négatif' + (neg > 1 ? 's' : '') + ' : ' + (o.hide ? '?' : neg % 2 ? '−' : '+'), c: o.hide ? 'glow' : neg % 2 ? 'heat' : 'ok' }], { size: 16, label: 'Le signe d’un produit' }); };
  const pv = (x, sh, o = {}) => { const cols = ['m', 'c', 'd', 'u', '1/10', '1/100', '1/1000', '1/10⁴'], W = 36, x0 = 16; let s = ''; const [ip, dp = ''] = String(x).replace('.', ',').split(','), dig = {};
    [...ip].reverse().forEach((d, i) => dig[3 - i] = d); [...dp].forEach((d, i) => dig[4 + i] = d); cols.forEach((c, i) => { s += G.text(x0 + i * W + W / 2, 14, c, { size: 10, c: 'soft' }) + G.rect(x0 + i * W, 22, W, 34, { fill: i < 4 ? 'card' : 'blue', op: i < 4 ? 1 : 0.15, c: 'line', w: 1.2 }) + (dig[i] != null ? G.text(x0 + i * W + W / 2, 46, dig[i], { size: 17, bold: true }) : ''); });
    s += G.circle(x0 + 4 * W, 52, 3.5, { fill: 'heat', c: 'none' }); if (sh) s += G.arrow(x0 + 4 * W, 72, x0 + (4 + sh) * W, 72, { c: 'heat', w: 2.6, fx: 'drift' }) + G.text(300, 92, o.op || '', { size: 14, bold: true, anchor: 'end' });
    return G.svg(320, 100, s, { label: 'Tableau de numération' }); };
  const pow = e => { const m = String(e).match(/10([⁻]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/); if (!m) return null; const d = '⁰¹²³⁴⁵⁶⁷⁸⁹'; return (m[1] ? -1 : 1) * +[...m[2]].map(c => d.indexOf(c)).join(''); };
  if (t === 1) {
    T.keywords[2].fig = sub(5, -2, { end: '+7', small: 1 }); T.keywords[3].fig = K.line(-5, 12, { marks: [{ v: -4, label: '−4' }, { v: 11, label: '+11', c: 'heat' }], jumps: [{ from: -4, to: 11, label: 'écart 15' }], small: 1 });
    T.target.fig = sub(-6.5, -9);
    T.retiens[0].explore = { title: 'Choisis ce qu’on enlève', ar: 'اختر ما نطرحه', inputs: [{ id: 'b', label: 'b', min: -8, max: 8, value: -3 }],
      draw: v => sub(2, v.b, { end: n(2 - v.b) }), say: v => `2 − (${v.b < 0 ? '−' : '+'}${Math.abs(v.b)}) = 2 + (${v.b < 0 ? '+' : '−'}${Math.abs(v.b)}) = ${n(2 - v.b)}.`, goal: { text: 'Défi : un résultat plus grand que 2.', test: v => v.b < 0 } };
    T.retiens[1].fig = K.chips(['5', { t: '− (+3)', c: 'heat' }, '=', '5', { t: '− 3', c: 'ok' }]);
    T.example.fig = k => sub(-6.5, -9, { end: k >= 3 ? '+2,5' : '?' }); T.ensemble.fig = sub(5, 12);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const a = (e.match(/[+−-]\s*\d+(?:,\d+)?/g) || []).map(v); return a.length === 2 ? sub(a[0], a[1]) : ''; }));
    T.life.fig = K.line(-6, 14, { step: 2, marks: [{ v: -4, label: '−4 °C' }, { v: 11, label: '+11 °C', c: 'heat' }], jumps: [{ from: -4, to: 11, label: '?' }], label: 'Écart de température' });
  }
  if (t === 2) {
    T.keywords[2].fig = signs([-2, 3]); T.keywords[3].fig = signs([-2, -3, -1]);
    T.target.fig = signs([-2.5, 4, -3]);
    T.retiens[0].explore = { title: 'Change les signes', ar: 'غيّر الإشارات', inputs: [{ id: 'a', label: 'premier', min: -1, max: 1, step: 2, value: -1 }, { id: 'b', label: 'deuxième', min: -1, max: 1, step: 2, value: 1 }, { id: 'c', label: 'troisième', min: -1, max: 1, step: 2, value: -1 }],
      draw: v => signs([2 * v.a, 3 * v.b, 5 * v.c]), say: v => `(${v.a < 0 ? '−' : '+'}2) × (${v.b < 0 ? '−' : '+'}3) × (${v.c < 0 ? '−' : '+'}5) = ${n(30 * v.a * v.b * v.c)}.` };
    T.retiens[1].fig = signs([-1, -1, -1, -1]);
    T.example.fig = k => signs([-2.5, 4, -3], { hide: k < 1 }); T.ensemble.fig = signs([-5, 2, -1, -3], { hide: 1 });
    T.practice.levels.forEach(L => wrap(L, (q, e) => signs((e.match(/[+−-]\s*\d+(?:,\d+)?/g) || []).map(v), { hide: 1 })));
    T.life.fig = K.line(-24, 3, { step: 3, jumps: Array.from({ length: 7 }, (_, i) => ({ from: -3 * i, to: -3 * i - 3, c: 'heat' })), marks: [{ v: -21, label: '?', c: 'glow', up: false }], label: '7 minutes à −3 m', h: 130 });
    T.challenge.fig = signs(Array(10).fill(-2), { hide: 1 });
  }
  if (t === 3) {
    T.keywords[0].fig = pv('1000', 0); T.keywords[2].fig = pv('0,01', 0);
    T.target.fig = pv('0,8', 4, { op: '× 10⁴' });
    T.retiens[0].explore = { title: 'Choisis l’exposant', ar: 'اختر الأس', inputs: [{ id: 'p', label: 'n', min: -4, max: 3, value: 2 }],
      draw: v => pv(n(Math.round(10 ** v.p * 1e6) / 1e6), 0), say: v => `10${v.p < 0 ? '⁻' : ''}${String(Math.abs(v.p)).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')} = ${n(Math.round(10 ** v.p * 1e6) / 1e6)}.` };
    T.retiens[1].fig = pv('3,5', 2, { op: '× 10²' });
    T.example.fig = k => pv(k >= 3 ? '8000' : '0,8', k >= 3 ? 0 : 4, { op: '× 10⁴' }); T.ensemble.fig = pv('325', -5 > -4 ? -4 : -4, { op: '× 10⁻⁵ : 5 rangs' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = pow(e), m = String(e).match(/^([\d,]+)\s*×/); return p == null ? '' : m ? pv(m[1], Math.max(-4, Math.min(3, p)), { op: '× ' + e.split('×')[1].trim() }) : pv('1', Math.max(-4, Math.min(3, p)), { op: e }); }));
    T.life.fig = pv('2', -3, { op: '× 10⁻³' }); T.challenge.fig = pv('1000', -4, { op: '× 10⁻⁵' });
  }
}
