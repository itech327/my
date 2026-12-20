/* figures · équations 1AC: a balance for every equation */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const X = (k = 1) => ({ t: k === 1 ? 'x' : n(k) + 'x', c: 'heat', w: k === 1 ? 34 : 46 });
  const C = v => ({ t: n(v), w: Math.max(34, String(n(v)).length * 10 + 12) });
  /* left side of "ax ± b = c" or "x ÷ a = c" as boxes */
  const parse = e => { e = String(e).replace(/\s+/g, ''); const m = e.match(/^(\d+(?:,\d+)?)?x(?:÷(\d+(?:,\d+)?))?([+−-]\d+(?:,\d+)?)?=(.+)$/); if (!m) return null;
    const v = s => +String(s).replace(',', '.').replace('−', '-'); return { a: m[1] ? v(m[1]) : 1, d: m[2] ? v(m[2]) : 0, b: m[3] ? v(m[3].replace('−', '-')) : 0, c: v(m[4]) }; };
  const xs = (a, d) => d ? [{ t: 'x ÷ ' + n(d), c: 'heat', w: 64 }] : a <= 5 && Number.isInteger(a) ? Array.from({ length: a }, () => X()) : [X(a)];
  const bal = (q, o = {}) => { if (!q) return ''; const L = xs(q.a, q.d); if (q.b) L.push({ t: (q.b > 0 ? '' : '− ') + n(Math.abs(q.b)), w: 40, c: q.b < 0 ? 'glow' : null });
    return K.balance(L, [C(q.c)], { tilt: o.tilt || 0, label: o.label || 'Balance en équilibre', over: o.over }); };
  const eq = s => bal(parse(s));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(q); return q; }; };
  const tilt = d => Math.max(-14, Math.min(14, d * 2));
  const live = (q, sol, title) => ({ title: title || 'Cherche x sur la balance', ar: 'ابحث عن x في الميزان', inputs: [{ id: 'x', label: 'x', min: 0, max: Math.max(12, sol * 2), step: sol % 1 ? 0.5 : 1, value: 0 }],
    draw: v => { const L = q.d ? v.x / q.d : q.a * v.x + q.b; return K.balance(xs(q.a, q.d).concat(q.b ? [{ t: (q.b > 0 ? '' : '− ') + n(Math.abs(q.b)), w: 40 }] : []), [C(q.c)], { tilt: tilt(L - q.c), label: 'Balance' }) +
      G.svg(320, 34, G.text(160, 24, `gauche : ${n(Math.round(L * 100) / 100)}   droite : ${n(q.c)}`, { size: 14, bold: true }), { small: 1 }); },
    say: v => { const L = q.d ? v.x / q.d : q.a * v.x + q.b; return Math.abs(L - q.c) < 1e-9 ? `x = ${n(v.x)} : la balance est en équilibre.` : `x = ${n(v.x)} : le côté ${L > q.c ? 'gauche est trop lourd' : 'gauche est trop léger'}.`; },
    goal: { text: 'Défi : mets la balance en équilibre.', test: v => Math.abs((q.d ? v.x / q.d : q.a * v.x + q.b) - q.c) < 1e-9 } });
  const ex = T.example, ens = T.ensemble;
  if (t === 1) {
    T.keywords[0].fig = eq('x + 2 = 5').replace('class="fig"', 'class="fig small"'); T.keywords[3].fig = T.keywords[0].fig;
    T.target.fig = eq('x + 7 = 12');
    T.retiens[0].explore = live({ a: 1, b: 7, c: 12, d: 0 }, 5); T.retiens[1].explore = live({ a: 1, b: -4, c: 9, d: 0 }, 13);
    ex.fig = k => k < 1 ? eq('x + 3,6 = 10') : K.balance([X()], [{ t: k >= 2 ? '6,4' : '10 − 3,6', w: 80, fx: k >= 2 ? 'appear' : null }], { label: 'On enlève 3,6 des deux côtés' });
    ens.fig = eq('x − 7,5 = 12');
    T.life.fig = K.balance([X(), { t: '− 35', w: 50, c: 'glow' }], [C(48)], { label: 'x − 35 = 48' });
    T.challenge.fig = K.balance([X(), C(2.75)], [{ t: '10 − 1,5', w: 80 }], { label: 'x + 2,75 = 10 − 1,5' });
  }
  if (t === 2) {
    T.keywords[0].fig = eq('4x = 12').replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = eq('x ÷ 3 = 2').replace('class="fig"', 'class="fig small"');
    T.target.fig = eq('6x = 42');
    T.retiens[0].explore = live({ a: 6, b: 0, c: 42, d: 0 }, 7); T.retiens[1].explore = live({ a: 1, b: 0, c: 9, d: 4 }, 36);
    ex.fig = k => k < 1 ? eq('2,5x = 10') : K.balance([X()], [{ t: k >= 2 ? '4' : '10 ÷ 2,5', w: 80 }], { label: 'On divise les deux côtés par 2,5' });
    ens.fig = eq('x ÷ 8 = 1,5');
    T.life.fig = K.balance(Array.from({ length: 6 }, () => ({ t: 'x', c: 'heat', w: 24 })), [C(45)], { label: '6 cahiers coûtent 45 DH' });
    T.challenge.fig = K.balance([X(3), X(2)], [C(40)], { label: '3x + 2x = 40' });
  }
  if (t === 3) {
    T.target.fig = eq('3x + 4 = 19');
    T.retiens[0].explore = live({ a: 3, b: 4, c: 19, d: 0 }, 5); T.retiens[1].fig = eq('3x + 7 = 31');
    ex.fig = k => k < 2 ? K.balance([X(), X(), X(), X(), { t: '3', w: 34 }], [C(23)], { label: '4 stylos et une gomme à 3 DH' }) : K.balance([X(), X(), X(), X()], [{ t: k >= 3 ? '20' : '23 − 3', w: 64 }], { label: 'On enlève la gomme' });
    ens.fig = eq('6x − 8 = 34');
    T.life.fig = K.balance([{ t: '6', w: 34 }, X(3)], [C(42)], { label: 'Taxi : 6 + 3x = 42' });
    T.challenge.fig = K.balance([X(4), { t: '− 9', w: 40, c: 'glow' }], [C(35)], { label: '4x − 9 = 35' });
  }
  T.practice.levels.forEach(L => wrap(L, q => q.expr ? eq(q.expr) : ''));
}
