/* figures · nombres relatifs 1AC: jumps on a number line */
{
  const T = TASK, t = T.meta.tache, n = K.n, v = s => +String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-');
  const terms = e => (String(e).match(/[+−-]\s*\d+(?:,\d+)?/g) || []).map(v);
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const nice = r => r <= 12 ? 1 : r <= 24 ? 2 : r <= 60 ? 5 : r <= 120 ? 10 : 20;
  /* chain of jumps from 0 (or from start) for the list of terms; last point '?' unless shown */
  const jumps = (list, o = {}) => { const ps = [o.start ?? 0]; list.forEach(x => ps.push(Math.round((ps[ps.length - 1] + x) * 100) / 100));
    const st = nice(Math.max(...ps, 0) - Math.min(...ps, 0) + 2), lo = Math.floor((Math.min(...ps, 0) - st) / st) * st, hi = Math.ceil((Math.max(...ps, 0) + st) / st) * st;
    return K.line(lo, hi, { step: st, jumps: list.map((x, i) => ({ from: ps[i], to: ps[i + 1], label: (x > 0 ? '+' : '−') + n(Math.abs(x)), c: x > 0 ? 'blue' : 'heat' })),
      marks: [{ v: ps[ps.length - 1], label: o.end ?? '?', c: 'glow', up: false }], stack: list.length > 2, h: 124, label: o.label || 'Des sauts sur la droite graduée', small: o.small }); };
  const pts = (list, o = {}) => { const st = nice(Math.max(...list, 0) - Math.min(...list, 0) + 2), lo = Math.floor((Math.min(...list, 0) - st) / st) * st, hi = Math.ceil((Math.max(...list, 0) + st) / st) * st;
    return K.line(lo, hi, { step: st, marks: list.map((x, i) => ({ v: x, label: o.labels ? o.labels[i] : n(x), c: ['blue', 'heat', 'ok', 'glow'][i % 4], up: i % 2 === 0 })), h: 130, label: o.label || 'Nombres sur une droite graduée', small: o.small }); };
  if (t === 1) {
    T.keywords[0].fig = pts([-3, 2], { small: 1 }); T.keywords[1].fig = pts([-4, -1, 3], { small: 1 }); T.keywords[3].fig = K.line(-5, 5, { marks: [{ v: -3, label: '−3' }, { v: 3, label: '+3', c: 'heat' }], jumps: [{ from: 0, to: -3, c: 'blue' }, { from: 0, to: 3, c: 'heat' }], small: 1 });
    T.keywords[4].fig = K.line(-5, 5, { marks: [{ v: -4, label: '−4' }], jumps: [{ from: 0, to: -4, label: '4', c: 'blue' }], small: 1 });
    T.target.fig = pts([-3.5, 2, -7, 0]);
    T.retiens[0].explore = { title: 'Déplace le point A', ar: 'حرّك النقطة A', inputs: [{ id: 'a', label: 'A', min: -8, max: 8, step: 0.5, value: -3 }],
      handles: [{ at: v => [22 + (v.a + 10) / 20 * 276, 70], move: (v, x) => ({ a: (x - 22) / 276 * 20 - 10 }) }],
      draw: v => K.line(-10, 10, { step: 1, every: 2, marks: [{ v: v.a, label: 'A' }, { v: -v.a, label: 'opposé', c: 'heat', up: false }], jumps: [{ from: 0, to: v.a, label: n(Math.abs(v.a)), c: 'blue' }] }),
      say: v => `A = ${n(v.a)} : son opposé est ${n(-v.a)}, sa distance à zéro est ${n(Math.abs(v.a))}.` };
    T.retiens[1].fig = pts([-6, -2, 1]);
    T.example.fig = k => pts([-3.5, 2, -7, 0], { labels: k >= 3 ? ['−3,5', '2', '−7', '0'] : ['?', '?', '?', '?'].map((x, i) => [n(-3.5), '2', n(-7), '0'][i]) });
    T.ensemble.fig = pts([-1.5, -4, -0.5]);
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { if (/opposé/.test(e)) { const a = v(e.match(/[−-]?\d+(?:,\d+)?/)[0]); return K.line(-Math.ceil(Math.abs(a) + 2), Math.ceil(Math.abs(a) + 2), { step: nice(2 * Math.abs(a) + 4), marks: [{ v: a, label: n(a) }, { v: -a, label: '?', c: 'heat', up: false }] }); }
      return pts((e.match(/[−-]?\d+(?:,\d+)?/g) || []).map(v)); }));
    T.life.fig = pts([-4, -1.5, 3], { labels: ['Ifrane', 'Midelt', 'Errachidia'], label: 'Températures du matin' });
    T.challenge.fig = K.line(-8, 8, { marks: [{ v: -3.5, label: '−3,5' }, { v: -7, label: '?', c: 'heat', up: false }], jumps: [{ from: 0, to: -3.5, label: '3,5', c: 'blue' }] });
  }
  if (t === 2) {
    T.keywords[1].fig = jumps([-3, -4], { end: '−7', small: 1 }); T.keywords[2].fig = jumps([5, -8], { end: '−3', small: 1 }); T.keywords[4].fig = jumps([6, -6], { end: '0', small: 1 });
    T.target.fig = jumps([-12.5, 4]);
    T.retiens[0].fig = jumps([-3, -5], { end: '−8' });
    T.retiens[1].explore = { title: 'Choisis le deuxième nombre', ar: 'اختر العدد الثاني', inputs: [{ id: 'b', label: 'b', min: -10, max: 10, value: -9 }],
      draw: v => jumps([4, v.b], { end: n(4 + v.b) }), say: v => `(+4) + (${v.b > 0 ? '+' : v.b < 0 ? '−' : ''}${Math.abs(v.b)}) = ${n(4 + v.b)}.`, goal: { text: 'Défi : obtiens 0.', test: v => v.b === -4 } };
    T.example.fig = k => jumps([-12.5, 4], { end: k >= 4 ? '−8,5' : '?' }); T.ensemble.fig = jumps([7, -15]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => jumps(terms(e))));
    T.life.fig = jumps([-15, 40], { label: 'Le compte de téléphone' }); T.challenge.fig = jumps([-13, 18], { end: '+5' }).replace('>+18<', '>?<');
  }
  if (t === 3) {
    T.keywords[0].fig = jumps([6, -4, 3], { small: 1 }); T.keywords[3].fig = jumps([6, -6], { end: '0', small: 1 });
    T.target.fig = jumps([-6, 11, -8, 6, 4]);
    T.retiens[0].fig = jumps([5, 3, -2, -4], { end: '+2' });
    T.retiens[1].explore = { title: 'Ajoute les termes un par un', ar: 'أضف الحدود واحدًا واحدًا', inputs: [{ id: 'k', label: 'termes', min: 1, max: 5, value: 2 }],
      draw: v => jumps([-6, 11, -8, 6, 4].slice(0, v.k), { end: n([-6, 11, -8, 6, 4].slice(0, v.k).reduce((a, b) => a + b, 0)) }), say: v => `Après ${v.k} terme${v.k > 1 ? 's' : ''} : ${n([-6, 11, -8, 6, 4].slice(0, v.k).reduce((a, b) => a + b, 0))}. (−6) et (+6) s’annulent.` };
    T.example.fig = k => jumps([-6, 11, -8, 6, 4], { end: k >= 4 ? '+7' : '?' }); T.ensemble.fig = jumps([9, -14, 3, -5]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => jumps(terms(e))));
    T.life.fig = jumps([5, -9, 3], { start: 2, label: 'L’ascenseur, du 2e étage' });
  }
}
