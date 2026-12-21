/* Cours en mouvement · figures statiques pour « Je me prépare » et « Je fais seul ».
   Copie de la bibliothèque G et K des tâches explicites (skills/tache-explicite, bloc FIG) : ne pas modifier ici sans la reporter là-bas.
   Les couleurs passent par des variables locales à .fig (voir mv.css) : l'accent du site reste la seule couleur vive. */
/* FIG copy · tâche explicite · figures v1 · do not edit in a task: run tools/build_tache.py sync */
/* Drawing helpers for TASK blocks. Every helper returns SVG markup; G.svg wraps it. Coordinates are SVG units (y downwards).
   Colours: ink, soft, line, card, bg, blue (accent), ok, bad, glow, heat, glow-text, heat-text, or a plain #hex for fills.
   Text uses ink, soft, glow-text, heat-text only (contrast is tested). Motion: fx = pulse | float | blink | drift | appear | draw, delay (s). */
const G = (() => {
  const T = { ink: 'var(--ink)', soft: 'var(--soft)', line: 'var(--line)', card: 'var(--card)', bg: 'var(--bg)', blue: 'var(--blue)', ok: 'var(--ok)', bad: 'var(--bad)',
    glow: 'var(--glow)', heat: 'var(--heat)', 'glow-text': 'var(--glow-text)', 'heat-text': 'var(--heat-text)', none: 'none' };
  const c = v => v == null ? 'none' : (T[v] || (/^#[0-9a-f]{3,8}$/i.test(v) ? v : 'var(--ink)'));
  const n = v => Math.round(v * 10) / 10;
  const e = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const fx = o => (o.fx ? ` class="fx-${o.fx}"` : '') + (o.delay ? ` style="animation-delay:${+o.delay}s"` : '');
  const st = (o, d = {}) => ` fill="${c(o.fill ?? d.fill ?? 'none')}" stroke="${c(o.c ?? d.c ?? 'ink')}" stroke-width="${o.w ?? d.w ?? 2}"` +
    (o.op != null ? ` opacity="${o.op}"` : '') + (o.dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linecap="round" stroke-linejoin="round"' + fx(o);
  const P = (x, y) => [x, y];
  const rad = d => d * Math.PI / 180;
  /* point at angle a (degrees, counterclockwise, maths convention) and distance r from (x, y) */
  const at = (x, y, a, r) => [x + r * Math.cos(rad(a)), y - r * Math.sin(rad(a))];
  const dirOf = (A, B) => Math.atan2(-(B[1] - A[1]), B[0] - A[0]) * 180 / Math.PI;
  const G = {
    P, at, dirOf,
    svg(w, h, body, o = {}) { return `<svg class="fig${o.small ? ' small' : ''}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${e(o.label || 'figure')}">${body}</svg>`; },
    line(x1, y1, x2, y2, o = {}) { return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"${st(o)}${o.fx === 'draw' ? ' pathLength="1"' : ''}/>`; },
    seg(A, B, o = {}) { return G.line(A[0], A[1], B[0], B[1], o); },
    arrow(x1, y1, x2, y2, o = {}) { const a = Math.atan2(y2 - y1, x2 - x1), k = o.head || 9;
      const h1 = [x2 - k * Math.cos(a - 0.45), y2 - k * Math.sin(a - 0.45)], h2 = [x2 - k * Math.cos(a + 0.45), y2 - k * Math.sin(a + 0.45)];
      return `<g${fx(o)}>${G.line(x1, y1, x2, y2, { ...o, fx: null, delay: null })}<path d="M${n(h1[0])} ${n(h1[1])}L${n(x2)} ${n(y2)}L${n(h2[0])} ${n(h2[1])}"${st({ ...o, fx: null, delay: null })}/></g>`; },
    circle(cx, cy, r, o = {}) { return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"${st(o)}/>`; },
    dot(p, o = {}) { return G.circle(p[0], p[1], o.r || 4, { fill: o.fill || 'ink', c: 'none', ...o }); },
    rect(x, y, w, h, o = {}) { return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${o.rx || 0}"${st(o)}/>`; },
    poly(pts, o = {}) { return `<path d="M${pts.map(p => n(p[0]) + ' ' + n(p[1])).join('L')}${o.open ? '' : 'Z'}"${st(o)}${o.fx === 'draw' ? ' pathLength="1"' : ''}/>`; },
    text(x, y, t, o = {}) { const col = ['ink', 'soft', 'glow-text', 'heat-text'].includes(o.c) ? o.c : 'ink';
      return `<text x="${n(x)}" y="${n(y)}" fill="${c(col)}" font-size="${o.size || 14}" text-anchor="${o.anchor || 'middle'}"${o.bold ? ' font-weight="700"' : ''}${o.ar ? ' direction="rtl" font-family="Cairo,\'Noto Naskh Arabic\',sans-serif"' : ''}${o.italic ? ' font-style="italic"' : ''}${fx(o)}>${e(t)}</text>`; },
    /* sector from angle a1 to a2 (degrees, counterclockwise from the right) */
    arc(cx, cy, r, a1, a2, o = {}) { let d = a2 - a1; while (d < 0) d += 360; const s = at(cx, cy, a1, r), f = at(cx, cy, a1 + d, r), big = d > 180 ? 1 : 0;
      return o.open ? `<path d="M${n(s[0])} ${n(s[1])}A${r} ${r} 0 ${big} 0 ${n(f[0])} ${n(f[1])}"${st({ w: 2, ...o, fill: 'none' })}/>`
        : `<path d="M${n(cx)} ${n(cy)}L${n(s[0])} ${n(s[1])}A${r} ${r} 0 ${big} 0 ${n(f[0])} ${n(f[1])}Z"${st({ c: 'none', ...o })}/>`; },
    /* angle at vertex V between the rays V→A and V→B (the smaller one), filled, with an optional label on the bisector */
    angle(V, A, B, o = {}) { let a1 = dirOf(V, A), a2 = dirOf(V, B), d = a2 - a1; while (d <= -180) d += 360; while (d > 180) d -= 360;
      if (d < 0) { const t = a1; a1 = a2; a2 = t; d = -d; } const r = o.r || 26, mid = a1 + d / 2, L = at(V[0], V[1], mid, r + (o.lr || 16));
      return `<g${fx(o)}>${G.arc(V[0], V[1], r, a1, a1 + d, { fill: o.fill || 'blue', op: o.op ?? 0.35 })}${G.arc(V[0], V[1], r, a1, a1 + d, { open: 1, c: o.c || 'blue', w: 2 })}` +
        (o.label != null ? G.text(L[0], L[1] + 5, o.label, { size: o.size || 13, c: o.lc || 'ink', bold: o.bold }) : '') + '</g>'; },
    right(V, A, B, s = 12, o = {}) { const u = (P1) => { const dx = P1[0] - V[0], dy = P1[1] - V[1], l = Math.hypot(dx, dy); return [dx / l * s, dy / l * s]; };
      const a = u(A), b = u(B); return G.poly([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], { open: 1, c: o.c || 'ink', w: 1.6 }); },
    /* triangle on base A→B with angles a at A and b at B (degrees): returns C above the base */
    apex(A, B, a, b) { const base = Math.hypot(B[0] - A[0], B[1] - A[1]), cc = 180 - a - b, AC = base * Math.sin(rad(b)) / Math.sin(rad(cc)), d0 = dirOf(A, B);
      return at(A[0], A[1], d0 + a, AC); },
    label(p, t, o = {}) { return G.text(p[0] + (o.dx || 0), p[1] + (o.dy || 0), t, { size: o.size || 15, bold: true, c: o.c || 'ink' }); },
  };
  return G;
})();
/* K · ready-made school figures built on G (number line, balance, fraction bar, pie, area model, plane, circle, right triangle, solids, bar chart) */
const K = (() => {
  const n = v => typeof v === 'number' ? String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−') : String(v);
  const K = { n,
    /* number line from a to b; marks: [{ v, label, c: 'blue'|'heat'|'ok'|'glow', up }], jumps: [{ from, to, label, c }] */
    line(a, b, o = {}) { const W = o.w || 320, nj = (o.jumps || []).length, H = o.stack ? 70 + nj * 22 : o.h || 110, x0 = 22, x1 = W - 22, y = o.stack ? H - 46 : o.y || 70, X = v => x0 + (v - a) / (b - a) * (x1 - x0);
      let s = G.arrow(x0 - 8, y, x1 + 10, y, { w: 2 }); const st = o.step || (b - a <= 20 ? 1 : (b - a) / 10);
      for (let v = a; v <= b + 1e-9; v += st) { const z = Math.round(v * 1e6) / 1e6, big = o.every ? Math.abs(z / o.every - Math.round(z / o.every)) < 1e-6 : true;
        s += G.line(X(z), y - (big ? 6 : 3), X(z), y + (big ? 6 : 3), { w: 1.6, c: z === 0 ? 'ink' : 'soft' }) + (big && o.ticks !== false ? G.text(X(z), y + 22, n(z), { size: 12, c: 'soft' }) : ''); }
      if (o.stack) (o.jumps || []).forEach((j, i) => { const xa = X(j.from), xb = X(j.to), yy = y - 18 - (nj - 1 - i) * 22, c = j.c || 'blue';
        s += G.line(xa, y, xa, yy, { c: 'line', w: 1, dash: 1 }) + G.arrow(xa, yy, xb, yy, { c, w: 2.6, head: 7 }) + G.text(Math.max(xa, xb) + 6, yy + 5, j.label ?? '', { size: 12, bold: true, anchor: 'start' }); });
      else (o.jumps || []).forEach((j, i) => { const xa = X(j.from), xb = X(j.to), h = 26 + 8 * (i % 2), m = (xa + xb) / 2;
        s += `<path d="M${xa} ${y - 4}Q${m} ${y - 4 - 2 * h} ${xb} ${y - 4}"${''} fill="none" stroke="var(--${j.c || 'blue'})" stroke-width="2.4"${j.fx ? ` class="fx-${j.fx}"` : ''}/>` +
          G.arrow(xb + (xa < xb ? -6 : 6), y - 10, xb, y - 4, { c: j.c || 'blue', head: 7 }) + (j.label != null ? G.text(m, y - 8 - h, j.label, { size: 13, bold: true }) : ''); });
      (o.marks || []).forEach(m => { s += G.circle(X(m.v), y, 6, { fill: m.c || 'blue', c: 'ink', w: 1.5, fx: m.label === '?' ? 'pulse' : m.fx });
        if (m.label != null) s += G.text(X(m.v), m.up === false ? y + 40 : y - 14, m.label, { size: 14, bold: true }); });
      return G.svg(W, H, s, { label: o.label || 'Droite graduée', small: o.small }); },
    /* balance: left and right are lists of boxes { t, w, c } ; tilt in degrees (positive = left side down) */
    balance(left, right, o = {}) { const W = 320, H = o.h || 170, cx = 160, py = 40, L = 100, t = (o.tilt || 0) * Math.PI / 180;
      const A = [cx - L * Math.cos(t), py + L * Math.sin(t)], B = [cx + L * Math.cos(t), py - L * Math.sin(t)];
      const pan = (P, items) => { let x = P[0], y = P[1] + 50, tot = items.reduce((a, b) => a + (b.w || 34) + 4, -4); let s = G.line(P[0], P[1], P[0] - 46, y, { w: 1.4, c: 'soft' }) + G.line(P[0], P[1], P[0] + 46, y, { w: 1.4, c: 'soft' }) + G.line(P[0] - 54, y, P[0] + 54, y, { w: 3 });
        const sc = tot > 104 ? 104 / tot : 1; tot *= sc; let xx = x - tot / 2; items.forEach(it => { const w = (it.w || 34) * sc; s += G.rect(xx, y - 30, w, 28, { rx: 5, fill: it.c || 'card', c: 'ink', w: 1.6, fx: it.fx }) + G.text(xx + w / 2, y - 11, it.t, { size: (it.size || 14) * Math.max(0.75, sc), bold: true }); xx += w + 4 * sc; }); return s; };
      const s = G.poly([[cx - 16, H - 8], [cx + 16, H - 8], [cx, py + 4]], { fill: 'line', c: 'soft' }) + G.seg(A, B, { w: 4 }) + G.dot([cx, py], { r: 5 }) + pan(A, left) + pan(B, right) + (o.over || '');
      return G.svg(W, H, s, { label: o.label || 'Balance', small: o.small }); },
    /* fraction bar: parts equal parts, the first k filled; several bars stacked with rows: [[parts, k, label], ...] */
    bars(rows, o = {}) { const W = o.w || 320, h = 30, gap = 18, x0 = o.label === false ? 10 : Math.max(60, Math.max(...rows.map(r => String(r[2] ?? '').length)) * 8.6 + 16), w = W - x0 - 12; let s = '';
      rows.forEach(([p, k, lab, c], i) => { const y = 12 + i * (h + gap); if (lab != null) s += G.text(x0 - 10, y + h / 2 + 6, lab, { size: 15, bold: true, anchor: 'end' });
        if (p > 40) { s += G.rect(x0, y, w, h, { fill: 'card', c: 'ink', w: 1.4 }) + G.rect(x0, y, w * k / p, h, { fill: c || 'blue', op: 0.75, c: 'ink', w: 1.4 }); return; }
        for (let j = 0; j < p; j++) s += G.rect(x0 + j * w / p, y, w / p, h, { fill: j < k ? (c || 'blue') : 'card', op: j < k ? 0.75 : 1, c: 'ink', w: 1.4 }); });
      return G.svg(W, 12 + rows.length * (h + gap), s, { label: o.labelText || 'Barres de fractions', small: o.small }); },
    pie(p, k, o = {}) { const r = o.r || 52, cx = o.cx || 70, cy = o.cy || 64; let s = G.circle(cx, cy, r, { fill: 'card', w: 2 });
      for (let j = 0; j < p; j++) { const a1 = 90 - j * 360 / p, a2 = 90 - (j + 1) * 360 / p; if (j < k) s += G.arc(cx, cy, r, a2, a1, { fill: o.c || 'blue', op: 0.75 }); s += G.line(cx, cy, ...G.at(cx, cy, a1, r), { w: 1.4 }); }
      return o.body ? s : G.svg(o.w || 140, o.h || 130, s, { label: o.label || `${k} parts sur ${p}`, small: o.small }); },
    /* area model: cols [{ w, t }], rows [{ h, t }], cells[i][j] = text (row i, column j) */
    area(cols, rows, cells = [], o = {}) { const W = o.w || 320, sx = (W - 60) / cols.reduce((a, c) => a + c.w, 0), sy = Math.min(sx, (o.maxh || 170) / rows.reduce((a, r) => a + r.h, 0));
      let s = '', x = 44; const fills = ['blue', 'heat', 'glow', 'ok'];
      cols.forEach((c, j) => { let y = 34; rows.forEach((r, i) => { s += G.rect(x, y, c.w * sx, r.h * sy, { fill: fills[(i * cols.length + j) % 4], op: 0.3, c: 'ink', w: 1.6 });
        const t = (cells[i] || [])[j]; if (t != null) s += G.text(x + c.w * sx / 2, y + r.h * sy / 2 + 5, t, { size: 14, bold: true }); y += r.h * sy; });
        s += G.text(x + c.w * sx / 2, 24, c.t, { size: 14, bold: true }); x += c.w * sx; });
      let y = 34; rows.forEach(r => { s += G.text(30, y + r.h * sy / 2 + 5, r.t, { size: 14, bold: true, anchor: 'end' }); y += r.h * sy; });
      return G.svg(W, y + 10, s, { label: o.label || 'Rectangle découpé', small: o.small }); },
    /* plane with axes; pts [{ x, y, t, c }], segs [[p, q, opts]], polys [[pts, opts]], lines [{ f, c }] */
    plane(x0, x1, y0, y1, o = {}) { const W = o.w || 320, u = Math.min((W - 30) / (x1 - x0), (o.maxh || 260) / (y1 - y0)), H = (y1 - y0) * u + 30, ox = 15 - x0 * u, oy = 15 + y1 * u, P = (x, y) => [ox + x * u, oy - y * u];
      let s = ''; for (let x = Math.ceil(x0); x <= x1; x++) s += G.line(...P(x, y0), ...P(x, y1), { c: 'line', w: 1 }); for (let y = Math.ceil(y0); y <= y1; y++) s += G.line(...P(x0, y), ...P(x1, y), { c: 'line', w: 1 });
      if (y0 <= 0 && y1 >= 0) s += G.arrow(...P(x0, 0), ...P(x1, 0), { w: 1.6, c: 'soft' }); if (x0 <= 0 && x1 >= 0) s += G.arrow(...P(0, y0), ...P(0, y1), { w: 1.6, c: 'soft' });
      if (o.unit !== false && x0 <= 0 && x1 >= 1) s += G.text(...P(1, 0).map((v, i) => v + (i ? 16 : 0)), '1', { size: 11, c: 'soft' }) + G.text(...P(0, 1).map((v, i) => v - (i ? -4 : 10)), '1', { size: 11, c: 'soft' }) + G.text(...P(0, 0).map((v, i) => v + (i ? 16 : -9)), 'O', { size: 11, c: 'soft' });
      (o.lines || []).forEach(l => { const pts = []; for (let k = 0; k <= 80; k++) { const x = x0 + (x1 - x0) * k / 80, y = l.f(x); if (y >= y0 - 0.01 && y <= y1 + 0.01) pts.push(P(x, y)); } if (pts.length > 1) s += G.poly(pts, { open: 1, c: l.c || 'blue', w: 2.6, fx: l.fx }); });
      (o.polys || []).forEach(([pts, op]) => { s += G.poly(pts.map(p => P(p[0], p[1])), { fill: 'blue', op: 0.85, c: 'ink', w: 2, ...op }); });
      (o.segs || []).forEach(([p, q, op]) => { s += G.seg(P(...p), P(...q), { w: 2.2, ...op }); });
      (o.arrows || []).forEach(([p, q, op]) => { s += G.arrow(...P(...p), ...P(...q), { w: 2.4, c: 'heat', ...op }); });
      (o.pts || []).forEach(p => { const q = P(p.x, p.y); s += G.circle(q[0], q[1], 5, { fill: p.c || 'blue', c: 'ink', w: 1.4, fx: p.t === '?' ? 'pulse' : p.fx }); if (p.t) { const R = q[0] > W * 0.55 && p.dx == null; s += G.text(q[0] + (p.dx ?? (R ? -10 : 10)), q[1] + (p.dy ?? -9), p.t, { size: 13, bold: true, anchor: R ? 'end' : 'start' }); } });
      return G.svg(W, H, s + (o.over ? o.over(P) : ''), { label: o.label || 'Repère', small: o.small }); },
    /* graph with independent x and y scales; fns [{ f, c, label }], pts [{ x, y, t, c }], vl / hl: vertical or horizontal guide values */
    graph(x0, x1, y0, y1, o = {}) { const W = o.w || 320, H = o.h || 210, l = 34, r = 12, tp = 12, b = 26, X = x => l + (x - x0) / (x1 - x0) * (W - l - r), Y = y => H - b - (y - y0) / (y1 - y0) * (H - tp - b);
      const nice = d => { const p = 10 ** Math.floor(Math.log10(d / 5)), m = d / 5 / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }, sx = o.sx || nice(x1 - x0), sy = o.sy || nice(y1 - y0);
      let s = ''; for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) s += G.line(X(x), Y(y0), X(x), Y(y1), { c: 'line', w: 1 }) + G.text(X(x), H - 8, n(Math.round(x * 1e6) / 1e6), { size: 11, c: 'soft' });
      for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) s += G.line(X(x0), Y(y), X(x1), Y(y), { c: 'line', w: 1 }) + G.text(l - 4, Y(y) + 4, n(Math.round(y * 1e6) / 1e6), { size: 11, c: 'soft', anchor: 'end' });
      if (y0 <= 0 && y1 >= 0) s += G.line(X(x0), Y(0), X(x1), Y(0), { c: 'soft', w: 1.8 }); if (x0 <= 0 && x1 >= 0) s += G.line(X(0), Y(y0), X(0), Y(y1), { c: 'soft', w: 1.8 });
      (o.hl || []).forEach(v => s += G.line(X(x0), Y(v), X(x1), Y(v), { c: 'heat', w: 1.6, dash: 1 })); (o.vl || []).forEach(v => s += G.line(X(v), Y(y0), X(v), Y(y1), { c: 'heat', w: 1.6, dash: 1 }));
      (o.fns || []).forEach(F => { const pts = []; for (let k = 0; k <= 120; k++) { const x = x0 + (x1 - x0) * k / 120, y = F.f(x); if (isFinite(y) && y >= y0 - (y1 - y0) * 0.02 && y <= y1 + (y1 - y0) * 0.02) pts.push([X(x), Y(y)]); else if (pts.length > 1) break; }
        if (pts.length > 1) s += G.poly(pts, { open: 1, c: F.c || 'blue', w: 2.8, fx: F.fx }); if (F.label && pts.length) s += G.text(pts[pts.length - 1][0] - 4, pts[pts.length - 1][1] + (F.dy ?? -8), F.label, { size: 13, bold: true, anchor: 'end' }); });
      (o.pts || []).forEach(p => { s += G.circle(X(p.x), Y(p.y), 5.5, { fill: p.c || 'heat', c: 'ink', w: 1.4, fx: p.t === '?' ? 'pulse' : null }); if (p.guide) s += G.line(X(p.x), Y(p.y), X(p.x), Y(Math.max(y0, Math.min(0, y1))), { c: 'soft', dash: 1, w: 1.2 }) + G.line(X(p.x), Y(p.y), X(Math.max(x0, Math.min(0, x1))), Y(p.y), { c: 'soft', dash: 1, w: 1.2 });
        if (p.t) { const R = X(p.x) > W * 0.6; s += G.text(X(p.x) + (R ? -9 : 9), Y(p.y) - 9, p.t, { size: 13, bold: true, anchor: R ? 'end' : 'start' }); } });
      return G.svg(W, H, s + (o.over ? o.over(X, Y) : ''), { label: o.label || 'Graphique', small: o.small }); },
    /* circle of radius r (in figure units), with optional radius, diameter, chord and labels */
    circle(o = {}) { const W = 320, H = o.h || 200, cx = 160, cy = H / 2, R = o.R || 78; let s = G.circle(cx, cy, R, { fill: o.disk ? 'blue' : 'card', op: o.disk ? 0.3 : 1, w: 2.4 });
      if (o.disk) s += G.circle(cx, cy, R, { w: 2.4 });
      if (o.diam) { const a = o.diamAt ?? 0, P = G.at(cx, cy, a, R), Q = G.at(cx, cy, a + 180, R); s += G.seg(P, Q, { c: 'heat', w: 3, fx: o.diamFx }) + G.dot(P) + G.dot(Q) + (o.diam !== true ? G.text((cx + P[0]) / 2 + 2, (cy + P[1]) / 2 - 10, o.diam, { size: 14, bold: true }) : ''); }
      if (o.rad) { const a = o.radAt ?? 50, P = G.at(cx, cy, a, R); s += G.seg([cx, cy], P, { c: 'blue', w: 3, fx: o.radFx }) + G.dot(P) + (o.rad !== true ? G.text((cx + P[0]) / 2 + 12, (cy + P[1]) / 2, o.rad, { size: 14, bold: true, anchor: 'start' }) : ''); }
      if (o.chord) { const [a1, a2] = o.chord, P = G.at(cx, cy, a1, R), Q = G.at(cx, cy, a2, R); s += G.seg(P, Q, { c: 'ok', w: 3 }) + G.dot(P) + G.dot(Q); }
      s += G.dot([cx, cy]) + G.text(cx - 10, cy + 18, o.centre || 'O', { size: 14, bold: true });
      (o.pts || []).forEach(p => { const q = G.at(cx, cy, p.a, R * (p.k ?? 1)); s += G.circle(q[0], q[1], 5, { fill: p.c || 'heat', c: 'ink', w: 1.4 }) + G.text(q[0] + 10, q[1] - 6, p.t, { size: 13, bold: true, anchor: 'start' }); });
      return G.svg(W, H, s + (o.extra || ''), { label: o.label || 'Cercle', small: o.small }); },
    /* right triangle with legs a (horizontal) and b (vertical) drawn to scale; labels la, lb, lc (hypotenuse), names [right vertex, end of a, end of b] */
    rtri(a, b, o = {}) { const W = 320, H = o.h || 190, sh = o.lb && String(o.lb).length > 4 ? String(o.lb).length * 7.5 - 22 : 0, sc = Math.min((230 - sh) / a, (H - 50) / b), A = [50 + sh, H - 26], B = [50 + sh + a * sc, H - 26], C = [50 + sh, H - 26 - b * sc];
      let s = G.poly([A, B, C], { fill: 'card', w: 2.4 }) + G.right(A, B, C, 13);
      s += G.seg(A, B, { c: 'blue', w: 3 }) + G.seg(A, C, { c: 'heat', w: 3 }) + G.seg(B, C, { c: o.hc || 'ink', w: 3 });
      if (o.la != null) s += G.text((A[0] + B[0]) / 2, A[1] + 20, o.la, { size: 14, bold: true });
      if (o.lb != null) s += G.text(A[0] - 10, (A[1] + C[1]) / 2 + 5, o.lb, { size: 14, bold: true, anchor: 'end' });
      if (o.lc != null) s += G.text((B[0] + C[0]) / 2 + 12, (B[1] + C[1]) / 2 - 6, o.lc, { size: 14, bold: true, anchor: 'start', fx: o.lc === '?' ? 'pulse' : null });
      const nm = o.names || ['A', 'B', 'C']; s += G.label([A[0] - 12, A[1] + 14], nm[0]) + G.label([B[0] + 12, B[1] + 6], nm[1]) + G.label([C[0] - 4, C[1] - 8], nm[2]);
      if (o.squares) [[A, B, 1], [C, A, 1], [B, C, 1]].forEach(([P, Q], i) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], nx = dy, ny = -dx, f = i === 2 ? -1 : 1;
        s += G.poly([P, Q, [Q[0] + nx * f, Q[1] + ny * f], [P[0] + nx * f, P[1] + ny * f]], { fill: ['blue', 'heat', 'glow'][i], op: 0.28, c: ['blue', 'heat', 'ink'][i], w: 1.4 }); });
      return G.svg(W, H, s, { label: o.label || 'Triangle rectangle', small: o.small }); },
    /* cavalier box l × w × h (figure units), labels */
    box(l, w, h, o = {}) { const W = o.w || 320, H = o.h || 190, sc = Math.min(170 / (l + w * 0.5), (H - 40) / (h + w * 0.5)), dx = w * sc * 0.5, dy = -w * sc * 0.5, x = (W - l * sc - dx) / 2, y = H - 18;
      const p = (a, b, c) => [x + a * sc + c * dx / w * (w ? 1 : 0), y - b * sc + c * dy / w * (w ? 1 : 0)];
      const A = p(0, 0, 0), B = p(l, 0, 0), C = p(l, h, 0), D = p(0, h, 0), E = p(0, 0, w), F = p(l, 0, w), Gp = p(l, h, w), Hh = p(0, h, w);
      let s = G.poly([A, B, C, D], { fill: 'blue', op: 0.22, c: 'ink', w: 2.2 }) + G.poly([D, C, Gp, Hh], { fill: 'glow', op: 0.3, c: 'ink', w: 2.2 }) + G.poly([B, F, Gp, C], { fill: 'heat', op: 0.25, c: 'ink', w: 2.2 });
      s += G.seg(A, E, { dash: 1, c: 'soft', w: 1.6 }) + G.seg(E, F, { dash: 1, c: 'soft', w: 1.6 }) + G.seg(E, Hh, { dash: 1, c: 'soft', w: 1.6 });
      if (o.ll != null) s += G.text((A[0] + B[0]) / 2, A[1] + 16, o.ll, { size: 14, bold: true }); if (o.lh != null) s += G.text(A[0] - 8, (A[1] + D[1]) / 2 + 5, o.lh, { size: 14, bold: true, anchor: 'end' });
      if (o.lw != null) s += G.text((B[0] + F[0]) / 2 + 10, (B[1] + F[1]) / 2 + 8, o.lw, { size: 14, bold: true, anchor: 'start' });
      return G.svg(W, H, s + (o.extra || ''), { label: o.label || 'Pavé droit', small: o.small }); },
    /* bar chart: data [[label, value]], hl = index to highlight */
    chart(data, o = {}) { const W = o.w || 320, H = o.h || 190, max = o.max || Math.max(...data.map(d => d[1])) * 1.15, bw = (W - 50) / data.length, y0 = H - 28;
      let s = G.line(38, y0, W - 6, y0, { w: 1.6 }) + G.line(38, y0, 38, 12, { w: 1.6 });
      data.forEach(([lab, v], i) => { const h = v / max * (y0 - 20), x = 44 + i * bw; s += G.rect(x + bw * 0.15, y0 - h, bw * 0.7, h, { fill: o.hl === i ? 'heat' : 'blue', op: 0.8, c: 'ink', w: 1.2, fx: o.fx }) +
        G.text(x + bw / 2, y0 + 18, lab, { size: 12 }) + (o.values !== false ? G.text(x + bw / 2, y0 - h - 6, n(v), { size: 12, bold: true }) : ''); });
      if (o.mean != null) { const y = y0 - o.mean / max * (y0 - 20); s += G.line(38, y, W - 6, y, { c: 'ok', w: 2.4, dash: 1 }) + G.text(W - 8, y - 6, o.meanLabel || 'moyenne', { size: 12, anchor: 'end', c: 'ink', bold: true }); }
      return G.svg(W, H, s, { label: o.label || 'Diagramme en bâtons', small: o.small }); },
    /* tiles of an expression, each part coloured, the step being done highlighted */
    chips(parts, o = {}) { const W = o.w || 320; let x = 8, s = '', y = 18, rows = 1; const fs = o.size || 18;
      parts.forEach(p => { const t = typeof p === 'string' ? { t: p } : p, w = Math.max(18, String(t.t).length * fs * 0.6 + (t.c ? 16 : 6)); if (x + w > W - 8) { x = 8; y += 46; rows++; }
        if (t.c) s += G.rect(x, y, w, 36, { rx: 8, fill: t.c, op: 0.35, c: t.c, w: 1.6, fx: t.fx }); s += G.text(x + w / 2, y + 25, t.t, { size: fs, bold: !!t.c }); x += w + 4; });
      return G.svg(W, y + 46, s, { label: o.label || 'Expression', small: o.small }); },
  };
  return K;
})();

/* P · physique-chimie : circuits, verrerie, particules, thermomètre, lumière, signaux */
const P = (() => {
  const n = K.n, bg = 'card';
  /* a component centred at (x, y), horizontal (v = vertical) */
  const comp = (t, x, y, o = {}) => { const v = o.v, R = (dx, dy) => v ? [x - dy, y + dx] : [x + dx, y + dy]; let s = '';
    const cover = (w, h) => G.rect(x - (v ? h : w) / 2, y - (v ? w : h) / 2, v ? h : w, v ? w : h, { fill: 'bg', c: 'none' }).replace('var(--ink)', 'var(--bg)').replace('fill="var(--ink)"', 'fill="var(--bg)"');
    const ln = (a, b, c, d, op = {}) => G.seg(R(a, b), R(c, d), { w: 2.4, ...op });
    if (t === 'pile') { s += cover(26, 40) + ln(-5, -16, -5, 16, { w: 3 }) + ln(5, -9, 5, 9, { w: 5 }) + G.text(...R(-14, -14), o.flip ? '−' : '+', { size: 13, bold: true }) + G.text(...R(14, -14), o.flip ? '+' : '−', { size: 13, bold: true }); }
    else if (t === 'lampe') { s += G.circle(x, y, 13, { fill: o.on ? 'glow' : 'card', op: 1, w: 2.2, fx: o.on ? 'pulse' : null }) + ln(-9, -9, 9, 9, { w: 1.8 }) + ln(-9, 9, 9, -9, { w: 1.8 }); }
    else if (t === 'inter') { s += cover(34, 20) + G.dot(R(-14, 0), { r: 3 }) + G.dot(R(14, 0), { r: 3 }) + (o.closed ? ln(-14, 0, 14, 0) : ln(-14, 0, 10, -14)); }
    else if (t === 'A' || t === 'V' || t === 'M') { s += G.circle(x, y, 13, { fill: 'card', w: 2.2 }) + G.text(x, y + 5, t, { size: 14, bold: true }); }
    else if (t === 'diode') { const d = o.flip ? -1 : 1; s += G.poly([R(-8 * d, -9), R(-8 * d, 9), R(8 * d, 0)], { fill: 'card', w: 2.2 }) + ln(8 * d, -9, 8 * d, 9, { w: 2.6 }); }
    else if (t === 'R') { s += G.rect(...(v ? [x - 8, y - 18, 16, 36] : [x - 18, y - 8, 36, 16]), { fill: 'card', w: 2.2 }); }
    else if (t === 'fus') { s += G.rect(...(v ? [x - 6, y - 16, 12, 32] : [x - 16, y - 6, 32, 12]), { fill: 'card', w: 2 }) + ln(-16, 0, 16, 0, { w: 1.4 }); }
    if (o.lab) s += G.text(...R(0, -22), o.lab, { size: 12, bold: true });
    return s; };
  const P = { comp,
    /* series loop: top = list of [type, opts]; the battery sits on the left side; arrows = show current direction */
    loop(top, o = {}) { const x0 = 40, x1 = 280, y0 = 50, y1 = 150; let s = G.rect(x0, y0, x1 - x0, y1 - y0, { fill: 'none', w: 2.4 }) + comp('pile', x0, 100, { v: 1, flip: o.flip });
      const k = top.length; top.forEach(([t, op], i) => { s += comp(t, x0 + (x1 - x0) * (i + 1) / (k + 1), y0, op || {}); });
      (o.bottom || []).forEach(([t, op], i, a) => { s += comp(t, x0 + (x1 - x0) * (i + 1) / (a.length + 1), y1, op || {}); });
      if (o.right) s += comp(o.right[0], x1, 100, { v: 1, ...(o.right[1] || {}) });
      if (o.arrows) s += G.arrow(70, y0 - 12, 110, y0 - 12, { c: 'heat', w: 2, head: 6 }).replace(/x1="70" y1="38" x2="110"/, m => o.flip ? m.replace('70', 'X').replace('110', '70').replace('X', '110') : m);
      if (o.Vover) { const [i, lab] = o.Vover, xc = x0 + (x1 - x0) * (i + 1) / (k + 1); s += G.line(xc - 24, y0, xc - 24, 18, { w: 1.6 }) + G.line(xc + 24, y0, xc + 24, 18, { w: 1.6 }) + G.line(xc - 24, 18, xc + 24, 18, { w: 1.6 }) + comp('V', xc, 18) + (lab ? G.text(xc + 40, 22, lab, { size: 12, bold: true, anchor: 'start' }) : ''); }
      return G.svg(320, 176, s + (o.extra || ''), { label: o.label || 'Un circuit en série', small: o.small }); },
    /* two branches in parallel between x = 110 and 250 */
    par(b1, b2, o = {}) { let s = G.line(40, 40, 40, 160, { w: 2.4 }) + G.line(40, 40, 110, 40, { w: 2.4 }) + G.line(40, 160, 110, 160, { w: 2.4 }) + comp('pile', 40, 100, { v: 1 });
      s += G.line(110, 40, 110, 160, { w: 2.4 }) + G.line(280, 40, 280, 160, { w: 2.4 }) + G.line(110, 40, 280, 40, { w: 2.4 }) + G.line(110, 160, 280, 160, { w: 2.4 }) + G.line(110, 100, 280, 100, { w: 2.4 });
      b1.forEach(([t, op], i) => s += comp(t, 110 + 170 * (i + 1) / (b1.length + 1), 40, op || {})); b2.forEach(([t, op], i) => s += comp(t, 110 + 170 * (i + 1) / (b2.length + 1), 100, op || {}));
      s += G.dot([110, 40], { r: 4 }) + G.dot([110, 160], { r: 4 }) + G.line(110, 100, 110, 100) + G.dot([110, 100], { r: 4 }) + G.dot([280, 100], { r: 4 }) + (o.main ? comp(o.main[0], 75, 160, o.main[1] || {}) : '');
      return G.svg(320, 180, s + (o.extra || ''), { label: o.label || 'Un circuit en dérivation' }); },
    /* a beaker (bécher) with a liquid level 0..1, content: 'eau' | 'boue' | 'huile' | 'sirop' | custom svg */
    beaker(lvl, o = {}) { const x = o.x ?? 110, w = o.w ?? 100, top = 40, bot = 170, h = (bot - top) * lvl; let s = '';
      if (o.layers) { let y = bot; o.layers.forEach(([f, c, lab]) => { const hh = (bot - top) * f; s += G.rect(x + 2, y - hh, w - 4, hh, { fill: c, op: 0.45, c: 'none' }) + (lab ? G.text(x + w + 10, y - hh / 2 + 4, lab, { size: 12, bold: true, anchor: 'start' }) : ''); y -= hh; }); }
      else s += G.rect(x + 2, bot - h, w - 4, h, { fill: o.c || 'blue', op: 0.35, c: 'none' });
      if (o.grains) for (let i = 0; i < o.grains; i++) s += G.circle(x + 12 + (i * 37) % (w - 24), bot - 8 - (i * 23) % Math.max(10, h - 14), 2.6, { fill: o.gc || 'ink', c: 'none' });
      s += `<path d="M${x} ${top - 6} L${x} ${bot} L${x + w} ${bot} L${x + w} ${top - 6}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>`;
      if (o.lab) s += G.text(x + w / 2, bot + 20, o.lab, { size: 13, bold: true });
      return o.body ? s : G.svg(320, 196, s + (o.extra || ''), { label: o.label || 'Un bécher' }); },
    /* particles in a box: 'solide' (ordered), 'liquide' (packed, disordered), 'gaz' (spread) */
    particles(state, o = {}) { const x0 = o.x ?? 100, y0 = 30, W = o.w ?? 120, H = 130; let s = o.nobox ? '' : G.rect(x0, y0, W, H, { fill: 'card', w: 2 }), k = 0; const cols = Math.max(3, Math.floor((W - 16) / 19));
      const pts = state === 'solide' ? [...Array(6)].flatMap((_, i) => [...Array(5)].map((_, j) => [x0 + 14 + i * 19, y0 + H - 14 - j * 19])) : state === 'liquide' ? [...Array(cols * 4)].map((_, i) => { const c = i % cols, r = Math.floor(i / cols); return [x0 + 12 + c * (W - 24) / (cols - 0.5) + (r % 2) * 7 + ((i * 7) % 5), y0 + H - 12 - r * 15 - ((i * 11) % 4)]; }) : [...Array(9)].map((_, i) => [x0 + 18 + (i % 3) * (W - 36) / 2 + ((i * 13) % 11) - 5, y0 + 18 + Math.floor(i / 3) * (H - 36) / 2 + ((i * 17) % 13) - 6]);
      pts.forEach(p => s += G.circle(p[0], p[1], 7, { fill: 'blue', op: 0.7, w: 1, fx: state === 'gaz' ? 'float' : null }));
      if (o.lab !== false) s += G.text(x0 + W / 2, y0 + H + 22, o.lab || state, { size: 13, bold: true });
      return o.body ? s : G.svg(320, 196, s, { label: o.label || 'Les particules : ' + state }); },
    thermo(t, o = {}) { const lo = o.lo ?? -10, hi = o.hi ?? 110, x = o.x ?? 160, top = 20, bot = 160, Y = v => bot - (v - lo) / (hi - lo) * (bot - top); let s = G.rect(x - 9, top - 6, 18, bot - top + 12, { rx: 9, fill: 'card', w: 2 }) + G.circle(x, bot + 14, 14, { fill: 'heat', op: 0.75, w: 2 }) + G.rect(x - 4, Y(t), 8, bot + 6 - Y(t), { fill: 'heat', op: 0.75, c: 'none' });
      for (let v = Math.ceil(lo / 10) * 10; v <= hi; v += o.step ?? 20) s += G.line(x + 10, Y(v), x + 18, Y(v), { c: 'soft', w: 1.2 }) + G.text(x + 22, Y(v) + 4, n(v), { size: 11, c: 'soft', anchor: 'start' });
      if (o.lab) s += G.text(x - 18, Y(t) + 4, o.lab, { size: 13, bold: true, anchor: 'end' });
      return o.body ? s : G.svg(320, 190, s + (o.extra || ''), { label: o.label || 'Un thermomètre' }); },
    /* a wave u(t): kind 'sin' | 'const' | 'square', period in px */
    signal(kind, o = {}) { const W = 320, H = 150, y0 = 80, A = o.A ?? 50, T = o.T ?? 120, pts = []; for (let x = 20; x <= 300; x += 2) { const t = (x - 20) / T * 2 * Math.PI; const v = kind === 'sin' ? Math.sin(t) : kind === 'square' ? (Math.sin(t) >= 0 ? 1 : -1) : 0.7; pts.push([x, y0 - A * v]); }
      let s = G.line(20, y0, 300, y0, { c: 'soft', w: 1.4 }) + G.line(20, 15, 20, 145, { c: 'soft', w: 1.4 }) + G.poly(pts, { open: 1, c: 'blue', w: 2.8 }) + G.text(304, y0 - 6, 't', { size: 12, c: 'soft', anchor: 'end' }) + G.text(26, 20, 'U', { size: 12, c: 'soft', anchor: 'start' });
      if (o.period) s += G.line(20, 140, 20 + T, 140, { c: 'heat', w: 2.4 }) + G.text(20 + T / 2, 134, o.period, { size: 13, bold: true });
      return G.svg(W, H, s + (o.extra || ''), { label: o.label || 'Une tension en fonction du temps' }); },
    /* light ray hitting a lens: 'conv' | 'div' */
    lens(kind, o = {}) { const x = 160, s0 = kind === 'conv' ? `<path d="M${x} 30 Q${x + 18} 100 ${x} 170 Q${x - 18} 100 ${x} 30Z" fill="var(--blue)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2"/>` : `<path d="M${x - 12} 30 L${x + 12} 30 Q${x + 2} 100 ${x + 12} 170 L${x - 12} 170 Q${x - 2} 100 ${x - 12} 30Z" fill="var(--blue)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2"/>`;
      let s = G.line(10, 100, 310, 100, { c: 'soft', w: 1.2, dash: 1 }) + s0; [-40, 0, 40].forEach(dy => { s += G.line(20, 100 + dy, x, 100 + dy, { c: 'glow', w: 2.2 }); s += kind === 'conv' ? G.line(x, 100 + dy, x + 120, 100 - dy * 0.5, { c: 'glow', w: 2.2 }) : G.line(x, 100 + dy, x + 140, 100 + dy * 1.8, { c: 'glow', w: 2.2 }); });
      if (kind === 'conv') s += G.dot([x + 80, 100], { r: 4, fill: 'heat' }) + G.text(x + 80, 120, o.f || 'F′', { size: 13, bold: true });
      return G.svg(320, 200, s + (o.extra || ''), { label: o.label || (kind === 'conv' ? 'Lentille convergente' : 'Lentille divergente') }); },
    /* a gauge (manometer / dial) pointing at value v in [lo, hi] */
    gauge(v, lo, hi, unit, o = {}) { const cx = 160, cy = 120, R = 80, a = 180 - (v - lo) / (hi - lo) * 180; let s = G.arc(cx, cy, R, 0, 180, { open: 1, w: 3 });
      for (let i = 0; i <= 4; i++) { const ai = 180 - i * 45, p = G.at(cx, cy, ai, R), q = G.at(cx, cy, ai, R - 10), t = G.at(cx, cy, ai, R + 14); s += G.seg(p, q, { w: 1.6 }) + G.text(t[0], t[1] + 4, n(lo + (hi - lo) * i / 4), { size: 11, c: 'soft' }); }
      s += G.seg([cx, cy], G.at(cx, cy, a, R - 16), { c: 'heat', w: 3.4 }) + G.dot([cx, cy], { r: 6 }) + G.text(cx, cy + 26, o.lab ?? n(v) + ' ' + unit, { size: 15, bold: true });
      return G.svg(320, 160, s, { label: o.label || 'Un cadran' }); },
  };
  return P;
})();
window.G = G; window.K = K; window.MVFIG = { G: G, K: K, P: P }; // les leçons passent par MVFIG : certaines ont leurs propres variables G ou K
