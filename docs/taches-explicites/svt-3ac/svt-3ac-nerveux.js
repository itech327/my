{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 1000) / 1000).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const BLUE = '#3a7fc2';
  /* the path of the message: receptor, sensory nerve, centre, motor nerve, muscle; k highlights a step */
  const path = (o = {}) => { const box = (x, lab, i) => G.rect(x, 70, 52, 34, { fill: o.k === i ? 'glow' : 'card', op: o.k === i ? 0.5 : 1, c: 'line', rx: 6, fx: o.k === i ? 'pulse' : null }) + G.text(x + 26, 92, lab, { size: 10 });
    const labs = o.labs || ['œil', 'nerf', 'cerveau', 'nerf', 'muscle']; let b = '';
    labs.forEach((l, i) => { b += box(8 + i * 62, l, i); if (i < labs.length - 1) b += G.arrow(60 + i * 62, 87, 70 + i * 62, 87, { c: i < 2 ? BLUE : 'heat', w: 2 }); });
    return G.svg(320, 150, b + G.text(85, 125, 'message sensitif', { size: 10, c: 'soft' }) + G.text(240, 125, 'ordre moteur', { size: 10, c: 'soft' }) +
      G.text(160, 40, o.t || '', { size: 13, bold: true, fx: pulse(o.t) }), { label: 'Le chemin du message nerveux' }); };
  /* reaction trials as bars, with the mean line when known */
  const trials = (a, o = {}) => { const W = 260 / a.length, mx = Math.max(...a, 300); let b = '';
    a.forEach((v, i) => { const h = v / mx * 100; b += G.rect(30 + i * W + 6, 130 - h, W - 12, h, { fill: 'glow', op: 0.5, c: 'glow' }) + G.text(30 + i * W + W / 2, 124 - h, `${v}`, { size: 11 }); });
    const m = a.reduce((x, y) => x + y, 0) / a.length, y = 130 - m / mx * 100;
    return G.svg(320, 165, G.line(25, 130, 295, 130, { c: 'soft' }) + b + (o.mean ? G.line(25, y, 295, y, { c: 'heat', w: 2, dash: 1 }) : '') +
      G.text(160, 150, 'essais (ms)', { size: 11, c: 'soft' }) + G.text(160, 22, o.t || 'moyenne : ? ms', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'Temps de réaction de chaque essai' }); };
  /* the falling ruler */
  const ruler = (o = {}) => G.svg(320, 170, G.rect(140, 20, 26, 130, { fill: 'card', c: 'ink', w: 1.6 }) + Array.from({ length: 12 }, (_, i) => G.line(140, 30 + i * 10, i % 5 ? 148 : 154, 30 + i * 10, { c: 'soft', w: 1 })).join('') +
    G.arrow(185, 40, 185, 110, { c: 'heat', w: 2.4, fx: 'drift' }) + G.text(200, 80, 'elle tombe', { size: 11, anchor: 'start', c: 'soft' }) +
    G.poly([[100, 120], [138, 112], [138, 134], [100, 140]], { fill: 'heat', op: 0.3, c: 'heat' }) + G.text(110, 160, 'la main se ferme', { size: 11, c: 'soft' }) +
    G.text(250, 140, o.t || '? ms', { size: 14, bold: true, fx: pulse(o.t || '?') }), { label: 'Une règle qui tombe entre les doigts' });
  /* a nerve fibre with distance and time */
  const fibre = (d, tt, o = {}) => G.svg(320, 150, G.circle(40, 75, 16, { fill: 'glow', op: 0.5, c: 'glow' }) + G.line(56, 75, 270, 75, { c: 'ink', w: 3 }) +
    Array.from({ length: 6 }, (_, i) => G.rect(70 + i * 34, 69, 26, 12, { fill: 'ok', op: 0.35, c: 'none', rx: 6 })).join('') + G.line(270, 75, 290, 60, { c: 'ink', w: 2 }) + G.line(270, 75, 290, 90, { c: 'ink', w: 2 }) +
    G.circle(90, 75, 6, { fill: 'heat', c: 'none', fx: 'drift' }) + G.text(160, 50, d, { size: 13, bold: true, fx: pulse(d) }) + G.text(160, 110, tt, { size: 13, bold: true, fx: pulse(tt) }) +
    G.text(160, 140, o.q ?? 'vitesse : ? m/s', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Une fibre nerveuse : distance et durée du message' });
  /* the road: a car, the distance travelled during the reaction, then braking */
  const road = (v, tt, o = {}) => { const d1 = o.d1 ?? 15, d2 = o.d2 || 0, sc = 250 / Math.max(40, d1 + d2);
    return G.svg(320, 160, G.rect(20, 70, 290, 40, { fill: 'line', op: 0.35, c: 'none' }) + G.line(20, 90, 310, 90, { c: 'card', w: 2, dash: 1 }) +
      G.rect(24, 76, 26, 14, { fill: BLUE, op: 0.7, c: 'none', rx: 4 }) + G.rect(50, 70, d1 * sc, 6, { fill: 'heat', op: 0.7, c: 'none' }) + (d2 ? G.rect(50 + d1 * sc, 70, d2 * sc, 6, { fill: 'ok', op: 0.7, c: 'none' }) : '') +
      G.text(50 + d1 * sc / 2, 62, o.l1 ?? 'réaction : ? m', { size: 11, bold: true, fx: pulse(o.l1 ?? '?') }) + (d2 ? G.text(50 + d1 * sc + d2 * sc / 2, 128, o.l2 || 'freinage', { size: 11 }) : '') +
      G.text(160, 28, `${v} · ${tt}`, { size: 13, bold: true }) + G.text(160, 150, o.b || '', { size: 11, c: 'soft' }), { label: 'Distance parcourue pendant la réaction' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = path({ k: 0 }); T.keywords[1].fig = path({ k: 1 }); T.keywords[2].fig = path({ k: 2 }); T.keywords[3].fig = path({ k: 3 }); T.keywords[4].fig = path({ k: 4 });
    T.keywords[5].fig = ruler({ t: '≈ 200 ms' });
    T.target.fig = ruler();
    T.retiens[0].fig = path({ t: 'œil → cerveau → main' }); T.retiens[1].fig = trials([220, 180, 200, 190, 210], { mean: 1, t: 'moyenne : 200 ms' });
    T.prepare[2].fig = path({ k: 2, labs: ['œil', 'nerf', '?', 'nerf', 'main'] });
    T.example.fig = k => trials([220, 180, 200, 190, 210], { mean: k >= 2, t: k >= 3 ? '200 ms = 0,2 s' : k >= 2 ? 'moyenne : 200 ms' : k >= 1 ? 'somme : 1 000 ms' : 'moyenne : ? ms' });
    T.attention[0].fig = path({ k: 2 }); T.attention[2].fig = trials([230, 170, 260, 190], { t: 'des essais différents' });
    T.ensemble.fig = trials([230, 210, 250, 190]);
    wrap(P[0], v => ruler({ t: `${v[0]} ms = ? s` }));
    wrap(P[1], v => trials(v));
    wrap(P[2], v => trials([v[0], v[1]], { t: 'baisse : ? %' }));
    T.life.fig = road('penalty 25 m/s', '0,44 s', { d1: 11, l1: '11 m', b: 'le gardien réagit en 0,25 s' });
    T.challenge.fig = ruler({ t: '0,092 s = ? ms' });
    T.check[0].fig = path();
  }
  if (t === 2) {
    T.keywords[0].fig = fibre('neurone', '', { q: '' }); T.keywords[1].fig = fibre('1 m', '0,01 s', { q: '100 m/s' }); T.keywords[2].fig = fibre('des milliers de fibres', '', { q: '' });
    T.keywords[3].fig = fibre('signal électrique', '', { q: '' }); T.keywords[4].fig = fibre('1,2 m', '20 ms', { q: '60 m/s' }); T.keywords[5].fig = path({ k: 2, labs: ['peau', 'nerf', 'moelle', 'nerf', 'muscle'] });
    T.target.fig = fibre('0,9 m', '15 ms');
    T.retiens[0].fig = fibre('1,2 m', '0,02 s', { q: '60 m/s' }); T.retiens[1].fig = fibre('1,5 m', '50 m/s', { q: 'durée : 30 ms' });
    T.example.fig = k => fibre(k >= 1 ? '90 cm = 0,9 m' : '90 cm', k >= 2 ? '15 ms = 0,015 s' : '15 ms', { q: k >= 3 ? '60 m/s' : 'vitesse : ? m/s' });
    T.attention[0].fig = fibre('1,5 m', 'quelques ms', { q: 'pas instantané' }); T.attention[1].fig = fibre('0,6 m', '0,01 s', { q: '60 m/s ?' });
    T.ensemble.fig = fibre('girafe : 5 m', '50 m/s', { q: 'durée : ? ms' });
    wrap(P[0], v => fibre(`${n(v[0])} m`, `${n(v[1])} s`));
    wrap(P[1], v => fibre(`${v[0]} cm`, `${v[1]} ms`));
    wrap(P[2], v => fibre(`${n(v[0])} m`, `${v[1]} m/s`, { q: 'durée : ? ms' }));
    T.life.fig = fibre('0,8 m', '1 m/s', { q: 'durée : ? s' }); T.challenge.fig = fibre('1,8 m', '100 m/s', { q: 'durée : ? ms' });
  }
  if (t === 3) {
    T.keywords[0].fig = road('54 km/h', '1 s', { l1: '15 m' }); T.keywords[1].fig = road('54 km/h', '1 s', { l1: '15 m' }); T.keywords[2].fig = road('54 km/h', '1 s', { l1: '15 m', d2: 14 });
    T.keywords[3].fig = road('54 km/h', '1 s', { l1: '15 m', d2: 14, b: 'arrêt = réaction + freinage' }); T.keywords[4].fig = road('54 km/h', 'fatigué : 1,5 s', { d1: 22.5, l1: '22,5 m' }); T.keywords[5].fig = road('54 km/h', 'téléphone', { d1: 22.5 });
    T.target.fig = road('54 km/h', '1 s');
    T.retiens[0].fig = road('54 km/h = 15 m/s', '1 s', { l1: '15 m' }); T.retiens[1].fig = road('15 m/s', '1,5 s', { d1: 22.5, l1: '22,5 m' });
    T.example.fig = k => road(k >= 1 ? '54 km/h = 15 m/s' : '54 km/h', k >= 3 ? '1,5 s' : '1 s', { d1: k >= 3 ? 22.5 : 15, l1: k >= 3 ? '22,5 m' : k >= 2 ? '15 m' : '? m' });
    T.attention[0].fig = road('54 km/h', 'téléphone', { d1: 22.5 }); T.attention[2].fig = road('90 km/h', '1 s', { d1: 25, l1: '25 m', d2: 40, b: 'arrêt = ?' });
    T.ensemble.fig = road('36 km/h', '0,8 s', { d1: 8 });
    wrap(P[0], v => road(`${v[0]} km/h`, '? m/s', { d1: 10, l1: '' }));
    wrap(P[1], v => road(`${v[0]} m/s`, `${n(v[1])} s`, { d1: v[0] * v[1] }));
    wrap(P[2], v => road(`${v[0]} km/h`, `${n(v[1])} s + ${v[2]} %`, { d1: v[0] / 3.6 * v[1] * (1 + v[2] / 100) }));
    T.life.fig = road('72 km/h', '2 s sans regarder', { d1: 40 }); T.challenge.fig = road('90 km/h', '1 s', { d1: 25, d2: 40, l2: 'freinage 40 m', b: 'arrêt = ? m' });
  }
}
