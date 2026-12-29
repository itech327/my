/* pinned copy for pc2ac (Latin isolates keep their parentheses balanced) · fikra-spec v1.6.1 (v1.6 + labels, choices, Arabic in the experiment and exercises) · turns a lesson SPEC (pure JSON, no code) into the LESSON object the engine expects.
   A SPEC can come from a teacher form or from an AI proposal: it never contains JavaScript or HTML.
   Every text is escaped, every formula goes through a small safe expression parser (no eval),
   and the experiment is one widget from a closed library. Exposes one global: FikraSpec. */
var FikraSpec = (function () {
  'use strict';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Arabic line (v1.6.1): escaped, Latin runs isolated by the engine's iso() when it is there */
  // same rule as the engine's iso(), kept here because the widget HTML is built before the engine script runs
  const isoS = t => { /* Latin runs go into an LTR isolate; works on escaped text, < and > included */
    const raw = String(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); let out = '', i = 0;
    raw.replace(/[A-Za-z0-9√(−αδπρΩ][A-Za-z0-9'/²³¹⁰-⁹⁺⁻₀-₉·=+\-−×÷√,.();°αδπρΩ∥→≈≤≥<>≠ ]*[A-Za-z0-9'²³¹⁰-⁹⁺⁻₀-₉)°αδπρΩ]/g, (m, at) => { let a = 0, b = m.length; const n = c => m.slice(a, b).split(c).length - 1; while (b > a && m[b - 1] === ')' && n(')') > n('(')) b--; while (a < b && m[a] === '(' && n('(') > n(')')) a++; if (b - a < 2) return m; out += esc(raw.slice(i, at + a)) + `<bdi dir="ltr" class="lt">${esc(m.slice(a, b))}</bdi>`; i = at + b; return m; });
    return out + esc(raw.slice(i)); };
  const arT = t => isoS(esc(t));
  const AR = 'font-family:\'Noto Naskh Arabic\',serif;direction:rtl;display:block;color:var(--soft)';

  /* ---------- safe expressions: + - * / ^, comparisons, && ||, ( ), functions, variables ---------- */
  const FN = { sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, min: Math.min, max: Math.max, pow: Math.pow,
    round: (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d,
    // trigonometry in degrees, as in the collège programme
    cosd: x => Math.cos(x * Math.PI / 180), sind: x => Math.sin(x * Math.PI / 180), tand: x => Math.tan(x * Math.PI / 180),
    acosd: x => Math.acos(x) * 180 / Math.PI, asind: x => Math.asin(x) * 180 / Math.PI, atand: x => Math.atan(x) * 180 / Math.PI };
  const CONST = { pi: Math.PI };
  function tokenize(src) {
    const out = [], re = /\s*(?:(\d+(?:\.\d+)?)|([A-Za-z_]\w*)|(<=|>=|==|!=|&&|\|\||[-+*/^(),<>!]))/y;
    let m; re.lastIndex = 0;
    while (re.lastIndex < src.length) {
      const at = re.lastIndex; m = re.exec(src);
      if (!m) { if (/^\s*$/.test(src.slice(at))) break; throw new Error(`symbole inattendu dans « ${src} » à la position ${at + 1}`); }
      out.push(m[1] ? { t: 'n', v: +m[1] } : m[2] ? { t: 'id', v: m[2] } : { t: 'op', v: m[3] });
    }
    return out;
  }
  function parse(src, known) {
    const tk = tokenize(String(src)); let i = 0;
    const peek = () => tk[i], eat = v => { if (tk[i] && tk[i].v === v) { i++; return true; } return false; };
    const need = v => { if (!eat(v)) throw new Error(`« ${v} » attendu dans « ${src} »`); };
    const bin = (next, ops) => () => { let a = next(); for (;;) { const p = peek(); if (p && p.t === 'op' && ops.includes(p.v)) { i++; a = { op: p.v, a, b: next() }; } else return a; } };
    let or;
    const atom = () => {
      const p = tk[i++]; if (!p) throw new Error(`expression incomplète : « ${src} »`);
      if (p.t === 'n') return { n: p.v };
      if (p.t === 'op' && p.v === '(') { const e = or(); need(')'); return e; }
      if (p.t === 'op' && (p.v === '-' || p.v === '!')) return { op: 'u' + p.v, a: unary() };
      if (p.t === 'id') {
        if (eat('(')) { if (!FN[p.v]) throw new Error(`fonction inconnue « ${p.v} »`); const args = []; if (!eat(')')) { do args.push(or()); while (eat(',')); need(')'); } return { f: p.v, args }; }
        if (p.v in CONST) return { n: CONST[p.v] };
        if (known && !known.includes(p.v)) throw new Error(`variable inconnue « ${p.v} » dans « ${src} »`);
        return { v: p.v };
      }
      throw new Error(`symbole « ${p.v} » mal placé dans « ${src} »`);
    };
    const unary = atom;
    const pow = () => { const a = unary(); return eat('^') ? { op: '^', a, b: pow() } : a; };
    const mul = bin(pow, ['*', '/']), add = bin(mul, ['+', '-']), cmp = bin(add, ['<', '>', '<=', '>=', '==', '!=']), and = bin(cmp, ['&&']);
    or = bin(and, ['||']);
    const e = or(); if (i < tk.length) throw new Error(`fin inattendue dans « ${src} »`); return e;
  }
  function ev(e, env) {
    if ('n' in e) return e.n;
    if ('v' in e) { if (!(e.v in env)) throw new Error(`variable « ${e.v} » sans valeur`); return env[e.v]; }
    if (e.f) return FN[e.f](...e.args.map(a => ev(a, env)));
    const a = ev(e.a, env);
    switch (e.op) {
      case 'u-': return -a; case 'u!': return a ? 0 : 1;
      case '&&': return a && ev(e.b, env) ? 1 : 0; case '||': return a || ev(e.b, env) ? 1 : 0;
    }
    const b = ev(e.b, env);
    switch (e.op) {
      case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return a / b; case '^': return a ** b;
      case '<': return +(a < b); case '>': return +(a > b); case '<=': return +(a <= b); case '>=': return +(a >= b);
      case '==': return +(Math.abs(a - b) < 1e-9); case '!=': return +(Math.abs(a - b) >= 1e-9);
    }
  }
  const compile = (src, known) => { const ast = parse(src, known); return env => ev(ast, env); };

  /* ---------- text templates: {x} or {x:2} ---------- */
  const fill = (tpl, env, nf) => esc(tpl).replace(/\{(\w+)(?::(\d))?\}/g, (m, k, d) => {
    if (!(k in env)) throw new Error(`{${k}} sans valeur dans « ${tpl} »`); return nf(env[k], d == null ? 2 : +d);
  });


  /* ---------- scene (v1.5): a live SVG picture bound to the sliders, no code ----------
     scene = { w, h, anim, items: [ { type, ...attrs, show, repeat: { n, as }, fill, stroke, sw, op, dash, text, size, anchor, ar } ] }
     type: rect (x y w h rx) · circle (cx cy r) · ellipse (cx cy rx ry) · line / arrow (x1 y1 x2 y2) · poly (points [[x,y]…], closed)
           · text (x y text size anchor ar) · arc (cx cy r a1 a2 in degrees, sector) .
     Every number may be an expression of the sliders, the outputs, i (repeat index, or the name given in repeat.as) and t or sec (seconds, when anim is true; use sec when the lesson already has a value named t).
     Colours are names from a closed list, never CSS. Texts are templates {x} or {x:1}, inserted as plain text.
     v1.6 · fx: pulse | float | spin | blink | drift | appear (CSS motion, off with reduced motion; best on hook and story pictures), delay (s).
     v1.6 · scene.drag = [ { input, axis: x|y, p0, p1, hx, hy } ]: the student drags a handle drawn at (hx, hy); the pointer position p0 → p1
            maps to the slider's min → max. params.guess = { text, axis, truth, a, b, scale, unit, tol, mission }: the student places a marker
            on the picture, then sees the truth (px expression). params.defi = { text, output, cible: 'int a b step' | 'pick …', tol, time, rounds }:
            a timed challenge. Names usable in the scene: defi (1 while a challenge runs), cible, guess (0 off, 1 placing, 2 revealed). */
  const COL = { ink: 'var(--ink)', soft: 'var(--soft)', line: 'var(--line)', card: 'var(--card)', bg: 'var(--bg)', blue: 'var(--blue)', ok: 'var(--ok)', bad: 'var(--bad)',
    glow: 'var(--glow)', heat: 'var(--heat)', 'glow-text': 'var(--glow-text)', 'heat-text': 'var(--heat-text)', none: 'none',
    red: '#e5484d', orange: '#f28c28', yellow: '#f5c400', green: '#30a46c', teal: '#12a594', sky: '#4cb5f5', indigo: '#5b5bd6', violet: '#8e4ec6',
    pink: '#d6409f', brown: '#a07553', grey: '#8b8d98', white: '#ffffff', black: '#1c1c1c', water: '#7cc4f2', sand: '#e7c98b', rock: '#9a8473', leaf: '#5fb35f' };
  const NUM_KEYS = ['x', 'y', 'w', 'h', 'rx', 'ry', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2', 'a1', 'a2', 'sw', 'op', 'size', 'rot', 'dx', 'dy'];
  const SVGNS = 'http://www.w3.org/2000/svg';
  const FX = ['pulse', 'float', 'spin', 'blink', 'drift', 'appear'];
  function sceneOf(sc, names) {
    if (!sc) return null;
    const known = names.concat(['t', 'sec', 'i', 'j', 'k', 'defi', 'cible', 'guess']);
    const num = v => typeof v === 'number' ? () => v : compile(String(v), known);
    const items = (sc.items || []).map((it, k) => {
      const where = `scene.items[${k}]`;
      if (!['rect', 'circle', 'ellipse', 'line', 'arrow', 'poly', 'text', 'arc'].includes(it.type)) throw new Error(`${where} : type « ${it.type} » inconnu`);
      if (it.fx != null && !FX.includes(it.fx)) throw new Error(`${where} : fx « ${it.fx} » inconnu (${FX.join(', ')})`);
      ['fill', 'stroke'].forEach(c => { if (it[c] != null && !(it[c] in COL)) throw new Error(`${where} : couleur « ${it[c]} » inconnue (${Object.keys(COL).join(', ')})`); });
      const f = {}; NUM_KEYS.forEach(key => { if (it[key] != null) f[key] = num(it[key]); });
      return { it, f, show: it.show != null ? num(it.show) : null, n: it.repeat ? num(it.repeat.n) : null, as: (it.repeat && it.repeat.as) || 'i',
        pts: it.points ? it.points.map(([a, b]) => [num(a), num(b)]) : null };
    });
    const drag = (sc.drag || []).map((d, k) => {
      if (!names.includes(d.input)) throw new Error(`scene.drag[${k}] : curseur « ${d.input} » inconnu`);
      if (!['x', 'y'].includes(d.axis)) throw new Error(`scene.drag[${k}] : axis doit être x ou y`);
      return { input: d.input, axis: d.axis, p0: +d.p0, p1: +d.p1, hx: num(d.hx), hy: num(d.hy) };
    });
    return { w: +sc.w || 320, h: +sc.h || 200, anim: !!sc.anim, items, drag };
  }
  function sceneSvg(S, env, nf, doc) {
    const d = doc || document, el = (n, a) => { const e = d.createElementNS(SVGNS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const svg = el('svg', { viewBox: `0 0 ${S.w} ${S.h}`, class: 'fscene', role: 'img' });
    const defs = el('defs', {}), mk = el('marker', { id: 'fs-ar', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' });
    mk.appendChild(el('path', { d: 'M0 0L10 5L0 10z', fill: 'context-stroke' })); defs.appendChild(mk); svg.appendChild(defs);
    const R = v => Math.round(v * 100) / 100;
    S.items.forEach(({ it, f, show, n, as, pts }) => {
      const count = n ? Math.max(0, Math.min(200, Math.floor(n(env)))) : 1;
      for (let i = 0; i < count; i++) {
        const e2 = n ? Object.assign({}, env, { [as]: i }) : env;
        if (show && !show(e2)) continue;
        const g = k => f[k] ? f[k](e2) : undefined, a = {};
        const fill = COL[it.fill || (it.type === 'line' || it.type === 'arrow' ? 'none' : it.type === 'text' ? 'ink' : 'none')];
        const stroke = COL[it.stroke || (it.type === 'text' ? 'none' : 'ink')];
        a.fill = fill; a.stroke = stroke; a['stroke-width'] = R(g('sw') ?? 2); a['stroke-linecap'] = 'round'; a['stroke-linejoin'] = 'round';
        if (f.op) a.opacity = R(Math.max(0, Math.min(1, g('op'))));
        if (it.dash) a['stroke-dasharray'] = '6 5';
        let node;
        if (it.type === 'rect') { let w = g('w'), h = g('h'), x = g('x'), y = g('y'); if (w < 0) { x += w; w = -w; } if (h < 0) { y += h; h = -h; } node = el('rect', Object.assign(a, { x: R(x), y: R(y), width: R(w), height: R(h), rx: R(g('rx') || 0) })); }
        else if (it.type === 'circle') node = el('circle', Object.assign(a, { cx: R(g('cx')), cy: R(g('cy')), r: R(Math.max(0, g('r'))) }));
        else if (it.type === 'ellipse') node = el('ellipse', Object.assign(a, { cx: R(g('cx')), cy: R(g('cy')), rx: R(Math.max(0, g('rx'))), ry: R(Math.max(0, g('ry'))) }));
        else if (it.type === 'line' || it.type === 'arrow') { node = el('line', Object.assign(a, { x1: R(g('x1')), y1: R(g('y1')), x2: R(g('x2')), y2: R(g('y2')) })); if (it.type === 'arrow') node.setAttribute('marker-end', 'url(#fs-ar)'); }
        else if (it.type === 'poly') node = el(it.open ? 'polyline' : 'polygon', Object.assign(a, { points: pts.map(([px, py]) => R(px(e2)) + ',' + R(py(e2))).join(' ') }));
        else if (it.type === 'arc') { const cx = g('cx'), cy = g('cy'), r = Math.max(0, g('r')), a1 = g('a1') * Math.PI / 180, a2 = g('a2') * Math.PI / 180;
          const p1 = [cx + r * Math.cos(a1), cy - r * Math.sin(a1)], p2 = [cx + r * Math.cos(a2), cy - r * Math.sin(a2)], large = Math.abs(a2 - a1) % (2 * Math.PI) > Math.PI ? 1 : 0, sweep = a2 > a1 ? 0 : 1;
          node = el('path', Object.assign(a, { d: `M${R(cx)} ${R(cy)}L${R(p1[0])} ${R(p1[1])}A${R(r)} ${R(r)} 0 ${large} ${sweep} ${R(p2[0])} ${R(p2[1])}${it.open ? '' : 'Z'}` })); if (it.open) node.setAttribute('d', `M${R(p1[0])} ${R(p1[1])}A${R(r)} ${R(r)} 0 ${large} ${sweep} ${R(p2[0])} ${R(p2[1])}`); }
        else { node = el('text', Object.assign(a, { x: R(g('x')), y: R(g('y')), 'font-size': R(g('size') || 14), 'text-anchor': it.anchor || 'middle', 'font-weight': it.bold ? 700 : 400,
          'font-family': it.ar ? "'Noto Naskh Arabic',serif" : '"Atkinson Hyperlegible",sans-serif' }));
          if (it.ar) node.setAttribute('direction', 'rtl');
          node.textContent = String(it.text || '').replace(/\{(\w+)(?::(\d))?\}/g, (m, k, dd) => k in e2 ? nf(e2[k], dd == null ? 2 : +dd) : m); }
        if (it.fx) { node.setAttribute('class', 'fx-' + it.fx); if (it.delay) node.style.animationDelay = (+it.delay) + 's'; }
        const rot = g('rot'), dx = g('dx'), dy = g('dy');
        if (rot || dx || dy) node.setAttribute('transform', `${dx || dy ? `translate(${R(dx || 0)} ${R(dy || 0)})` : ''}${rot ? ` rotate(${R(rot)} ${R(g('cx') ?? g('x') ?? 0)} ${R(g('cy') ?? g('y') ?? 0)})` : ''}`);
        svg.appendChild(node);
      }
    });
    if (S.drag && S.drag.length && !(env.guess === 1) && !(env.defi === 0.5)) S.drag.forEach(d => {
      const x = d.hx(env), y = d.hy(env); if (!isFinite(x) || !isFinite(y)) return;
      svg.appendChild(el('circle', { cx: R(x), cy: R(y), r: 14, fill: COL.blue, 'fill-opacity': '0.12', stroke: COL.blue, 'stroke-width': 2, 'stroke-dasharray': '4 3', class: 'fx-grab' }));
    });
    if (S.ov) S.ov(svg, el, env, R);
    return svg;
  }
  const SCENE_CSS = '<style>.fscene{display:block;width:100%;height:auto;max-height:58vh;margin:4px 0 10px;background:color-mix(in srgb,var(--blue) 5%,var(--card));border:1.5px solid var(--line);border-radius:14px}'
    + '[class^=fx-]{transform-box:fill-box;transform-origin:center}.fx-pulse{animation:fxp 1.6s ease-in-out infinite}.fx-float{animation:fxf 2.4s ease-in-out infinite}'
    + '.fx-spin{animation:fxs 6s linear infinite}.fx-blink{animation:fxb 1.2s ease-in-out infinite}.fx-drift{animation:fxd 3s ease-in-out infinite}.fx-appear{animation:fxa .7s ease-out both}'
    + '.fx-grab{animation:fxp 1.4s ease-in-out infinite}'
    + '@keyframes fxp{50%{transform:scale(1.12)}}@keyframes fxf{50%{transform:translateY(-5px)}}@keyframes fxs{to{transform:rotate(360deg)}}@keyframes fxb{50%{opacity:.3}}'
    + '@keyframes fxd{50%{transform:translateX(8px)}}@keyframes fxa{from{opacity:0;transform:translateY(8px)}}'
    + '@media(prefers-reduced-motion:reduce){[class^=fx-]{animation:none!important}}'
    + '.fstory{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.fstory figure{flex:0 0 86%;margin:0;scroll-snap-align:center}'
    + '.fstory figcaption{font-size:15px;line-height:1.45;color:var(--ink)}.fstory figcaption b{color:var(--soft);font-weight:700;margin-inline-end:6px}.fstory .ar{display:block;margin-top:4px}'
    + '.fx-ui{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}.fx-msg{font-size:15px;color:var(--ink);margin:4px 0;min-height:1.2em}.fx-time{height:8px;border-radius:6px;background:var(--line);overflow:hidden;margin:4px 0}'
    + '.fx-time i{display:block;height:100%;background:var(--blue);width:100%}</style>';
  const nfPlain = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toString().replace('.', ',');

  /* ---------- widgets ---------- */
  const WIDGETS = {};
  /* an input is a slider, or a row of buttons when it has choices: [[value, label, ar?], …] */
  function sliders(ins) {
    return ins.map(s => {
      const lab = `${esc(s.label)} <span id="w-${s.id}-o"></span>${s.ar ? `<small style="${AR}">${arT(s.ar)}</small>` : ''}`;
      if (s.choices) {
        const v0 = +(s.value ?? s.choices[0][0]);
        return `<div class="wlab" id="w-${s.id}-l">${lab}</div><div class="seg wch" role="group" aria-labelledby="w-${s.id}-l">${s.choices.map(([v, l, a]) =>
          `<button type="button" data-v="${+v}" data-for="${esc(s.id)}" aria-pressed="${+v === v0}" class="${+v === v0 ? 'on' : ''}">${esc(l)}${a && a !== l ? `<small style="font-family:'Noto Naskh Arabic',serif;direction:rtl;display:block;font-weight:400">${arT(a)}</small>` : ''}</button>`).join('')}</div>
          <input id="w-${s.id}" type="hidden" value="${v0}">`;
      }
      return `<label for="w-${s.id}">${lab}</label>
      <input id="w-${s.id}" type="range" min="${+s.min}" max="${+s.max}" step="${+(s.step || 1)}" value="${+(s.value ?? s.min)}">`;
    }).join('');
  }
  function wireChoices(root) {
    root.querySelectorAll('.wch button').forEach(b => b.addEventListener('click', () => {
      const inp = root.querySelector('#w-' + b.dataset.for); inp.value = b.dataset.v;
      b.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      inp.dispatchEvent(new Event('input'));
    }));
  }
  const choiceText = (s, v) => { const c = s.choices && s.choices.find(c => Math.abs(c[0] - v) < 1e-9); return c ? c[1] : null; };
  function cards(outs) {
    return `<div class="readout">${outs.map(o => `<div class="card"><small>${esc(o.label)}</small>${o.arHtml || o.ar ? `<small style="font-family:'Noto Naskh Arabic',serif;direction:rtl">${o.arHtml || arT(o.ar)}</small>` : ''}<b id="w-${o.id}"></b></div>`).join('')}</div>`;
  }
  const carnet = (ins, outs) => `<div class="row"><button type="button" class="b" id="w-note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr>${ins.concat(outs).map(c => `<th>${esc(c.label)}${c.unit ? ` (${esc(c.unit)})` : ''}</th>`).join('')}</tr></thead><tbody id="w-log"></tbody></table></div>`;

  /* an output with labels shows a word ({"0": "non", "1": "oui"}) instead of the number; labelsAr adds the Arabic word */
  function outText(o, v, api) {
    if (!isFinite(v)) return '—';
    if (o.labels) { const k = String(Math.round(v)), w = o.labels[k]; if (w != null) return esc(w) + (o.labelsAr && o.labelsAr[k] ? ` <small style="font-family:'Noto Naskh Arabic',serif">${arT(o.labelsAr[k])}</small>` : ''); }
    return api.nf(v, o.digits ?? 2) + (o.unit ? ' ' + esc(o.unit) : '');
  }
  function core(p, extraDraw) {
    const ins = p.inputs || [], outs = p.outputs || [], names = ins.map(s => s.id);
    const fx = []; outs.forEach(o => { fx.push([o, compile(o.expr, names.concat(fx.map(f => f[0].id)))]); });
    const all = names.concat(outs.map(o => o.id));
    const SC = sceneOf(p.scene, all);
    const GU = p.guess ? (() => { const gq = p.guess; if (!SC) throw new Error('guess demande une scène');
      if (!['x', 'y'].includes(gq.axis)) throw new Error('guess.axis doit être x ou y');
      return { text: String(gq.text || ''), axis: gq.axis, truth: compile(String(gq.truth), all), a: +gq.a, b: +gq.b, scale: +gq.scale || 0, unit: String(gq.unit || ''), tol: +gq.tol || 8, mission: gq.mission ? String(gq.mission) : null }; })() : null;
    const DF = p.defi ? (() => { const dq = p.defi; if (!all.includes(dq.output)) throw new Error(`defi.output « ${dq.output} » inconnu`);
      const m = String(dq.cible).trim().split(/\s+/); let gen;
      if (m[0] === 'int') { const [a, b, st] = m.slice(1).map(Number); const k = Math.floor((b - a) / (st || 1)); gen = () => a + (st || 1) * Math.floor(Math.random() * (k + 1)); }
      else if (m[0] === 'pick') { const v = m.slice(1).map(Number); gen = () => v[Math.floor(Math.random() * v.length)]; }
      else throw new Error('defi.cible : « int a b pas » ou « pick v1 v2 … »');
      return { text: String(dq.text || ''), output: dq.output, gen, tol: +dq.tol || 0, time: +dq.time || 20, rounds: +dq.rounds || 5 }; })() : null;
    if (SC && GU) SC.ov = (svg, el, env, R) => { if (!env.guess) return; const st = SC.gst; if (st.g == null) return;
      const ln = (v, col, dash) => GU.axis === 'x' ? el('line', { x1: R(v), x2: R(v), y1: GU.a, y2: GU.b, stroke: col, 'stroke-width': 3, 'stroke-dasharray': dash ? '6 4' : '', 'stroke-linecap': 'round' })
        : el('line', { y1: R(v), y2: R(v), x1: GU.a, x2: GU.b, stroke: col, 'stroke-width': 3, 'stroke-dasharray': dash ? '6 4' : '', 'stroke-linecap': 'round' });
      svg.appendChild(ln(st.g, COL.violet, true));
      const mid = (GU.a + GU.b) / 2; svg.appendChild(el('circle', GU.axis === 'x' ? { cx: R(st.g), cy: mid, r: 9, fill: COL.violet } : { cx: mid, cy: R(st.g), r: 9, fill: COL.violet }));
      if (env.guess === 2) svg.appendChild(ln(st.truth, COL.green, false)); };
    return { ins, outs, names: names.concat(outs.map(o => o.id)), scene: !!SC, mount(root, api, missions) {
      const $ = s => root.querySelector(s);
      let host = null, last = null, t0 = performance.now();
      const gst = { mode: 0, g: null, truth: 0 }, dst = { on: 0, cible: NaN, round: 0, score: 0, streak: 0, end: 0, timer: null };
      if (SC) { SC.gst = gst; host = document.createElement('div'); host.className = 'fscene-host'; root.prepend(host); }
      let ui = null;
      if (GU || DF) { ui = document.createElement('div'); ui.innerHTML = `<div class="fx-ui">${GU ? '<button type="button" class="b" id="fx-g">Je prédis sur le dessin · تقديري على الرسم</button>' : ''}${DF ? '<button type="button" class="b" id="fx-d">Défi chrono · تحدي الوقت</button>' : ''}</div><div class="fx-time" hidden><i></i></div><p class="fx-msg" aria-live="polite"></p>`; if (host) host.after(ui); else root.prepend(ui); }
      const msg = t => { if (ui) ui.querySelector('.fx-msg').innerHTML = t; };
      const extras = () => ({ defi: dst.on, cible: dst.on ? dst.cible : NaN, guess: gst.mode });
      const paint = env => { if (!host) return; last = env; const tm = SC.anim && !api.reduce ? (performance.now() - t0) / 1000 : 0, e = Object.assign({ t: tm, sec: tm }, env, extras()); host.replaceChildren(sceneSvg(SC, e, api.nf)); };
      const lock = on => ins.forEach(s => { $('#w-' + s.id).disabled = on; });
      const setIn = (id, v) => { const s = ins.find(z => z.id === id), st = +(s.step || 1), lo = +s.min, hi = +s.max; v = Math.max(lo, Math.min(hi, lo + Math.round((v - lo) / st) * st));
        const e = $('#w-' + id); if (+e.value !== v) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); } };
      if (host && ((SC.drag && SC.drag.length) || GU)) {
        host.style.touchAction = (SC.drag || []).some(d => d.axis === 'y') || (GU && GU.axis === 'y') ? 'none' : 'pan-y';
        let grab = null;
        const pos = ev => { const svg = host.querySelector('svg'), r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * SC.w, (ev.clientY - r.top) / r.height * SC.h]; };
        const move = ev => { const [x, y] = pos(ev);
          if (grab === 'g') { gst.g = Math.max(GU.axis === 'x' ? 0 : 0, Math.min(GU.axis === 'x' ? SC.w : SC.h, GU.axis === 'x' ? x : y)); paint(last); return; }
          grab.forEach(d => { const v = (d.axis === 'x' ? x : y), s = ins.find(z => z.id === d.input); setIn(d.input, +s.min + (v - d.p0) / (d.p1 - d.p0) * (s.max - s.min)); }); };
        host.addEventListener('pointerdown', ev => { const [x, y] = pos(ev);
          if (gst.mode === 1) grab = 'g';
          else if (gst.mode === 0 && SC.drag.length) { const e = Object.assign({}, last, extras()); let best = null, bd = 46;
            SC.drag.forEach(d => { const dd = Math.hypot(d.hx(e) - x, d.hy(e) - y); if (dd < bd) { bd = dd; best = d; } });
            grab = best ? SC.drag.filter(d => Math.hypot(d.hx(e) - best.hx(e), d.hy(e) - best.hy(e)) < 1) : null; }
          if (!grab) return; ev.preventDefault(); host.setPointerCapture(ev.pointerId); move(ev); });
        host.addEventListener('pointermove', ev => { if (grab) move(ev); });
        const up = () => { grab = null; }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
      }
      if (GU) { const bg = ui.querySelector('#fx-g');
        bg.addEventListener('click', () => {
          if (gst.mode === 0) { if (dst.on) return; gst.mode = 1; gst.g = GU.axis === 'x' ? SC.w / 2 : SC.h / 2; lock(true); bg.textContent = 'Vérifier ma prédiction · تحقق من تقديري';
            msg(esc(GU.text) + ' <small>(glisse le repère violet sur le dessin)</small><span class="ar" lang="ar" dir="rtl" style="display:block">اسحب العلامة البنفسجية على الرسم ثم تحقق.</span>'); paint(last); }
          else if (gst.mode === 1) { gst.mode = 2; gst.truth = GU.truth(last); const err = Math.abs(gst.g - gst.truth);
            const val = GU.scale ? api.nf(err / GU.scale, 1) + (GU.unit ? ' ' + esc(GU.unit) : '') : '';
            msg(err <= GU.tol ? `<b style="color:var(--glow-text)">Bien vu !</b> Le trait vert est la vraie position${val ? ' (écart ' + val + ')' : ''}.<span class="ar" lang="ar" dir="rtl" style="display:block">أحسنت. الخط الأخضر هو الموضع الصحيح.</span>` : `<b style="color:var(--heat-text)">Pas tout à fait.</b> Le trait vert est la vraie position${val ? ' : écart ' + val : ''}. Cherche pourquoi.<span class="ar" lang="ar" dir="rtl" style="display:block">ليس تماماً. الخط الأخضر هو الموضع الصحيح. ابحث عن السبب.</span>`);
            bg.textContent = 'Continuer · تابع'; if (GU.mission) api.done(GU.mission); paint(last); }
          else { gst.mode = 0; gst.g = null; lock(false); bg.textContent = 'Je prédis sur le dessin · تقديري على الرسم'; msg(''); paint(last); } }); }
      if (DF) { const bd = ui.querySelector('#fx-d'), bar = ui.querySelector('.fx-time'), bi = bar.querySelector('i');
        const key = 'fikra-defi:' + location.pathname; const best = () => { try { return +localStorage.getItem(key) || 0; } catch (e) { return 0; } };
        const tpl = () => esc(DF.text).replace(/\{cible\}/g, api.nf(dst.cible, 2));
        const next = () => { dst.round++; if (dst.round > DF.rounds) return stop(true); let c, k = 0, now = last[DF.output];
          do { c = DF.gen(); k++; } while (Math.abs(c - now) <= DF.tol && k < 30); dst.cible = c; dst.end = performance.now() + DF.time * 1000;
          msg(`<b>${dst.round} / ${DF.rounds}</b> · ${tpl()} · score <b>${dst.score}</b>${dst.streak > 1 ? ' · série ' + dst.streak : ''}`); paint(last); };
        const stop = done => { clearInterval(dst.timer); dst.on = 0; bar.hidden = true; bd.textContent = 'Défi chrono · تحدي الوقت'; if (GU) ui.querySelector('#fx-g').disabled = false;
          if (done) { const b = best(), nb = Math.max(b, dst.score); try { localStorage.setItem(key, nb); } catch (e) {} msg(`Défi terminé : <b>${dst.score} points</b>${dst.score > b ? ' · nouveau record !' : ' · record ' + b}.`); } else msg('');
          if (last) paint(last); };
        bd.addEventListener('click', () => { if (dst.on) return stop(false); if (gst.mode) return; Object.assign(dst, { on: 1, round: 0, score: 0, streak: 0 }); bar.hidden = false; bd.textContent = 'Arrêter le défi · أوقف التحدي'; if (GU) ui.querySelector('#fx-g').disabled = true; next();
          dst.timer = setInterval(() => { const left = (dst.end - performance.now()) / 1000; bi.style.width = Math.max(0, 100 * left / DF.time) + '%';
            if (left <= 0) { dst.streak = 0; msg(`Temps écoulé : la cible était ${api.nf(dst.cible, 2)}.`); setTimeout(() => dst.on && next(), 900); dst.end = Infinity; } }, 100); });
        SC && (SC.dcheck = env => { if (!dst.on || !isFinite(dst.end)) return; if (Math.abs(env[DF.output] - dst.cible) <= DF.tol + 1e-9) {
          const left = Math.max(0, (dst.end - performance.now()) / 1000); dst.streak++; dst.score += 10 + Math.ceil(left) + (dst.streak > 1 ? 5 : 0); dst.end = Infinity;
          msg(`<b style="color:var(--glow-text)">Touché !</b> +${10 + Math.ceil(left)}${dst.streak > 1 ? ' +5 série' : ''} · score <b>${dst.score}</b>`); setTimeout(() => dst.on && next(), 700); } });
        if (!SC) throw new Error('defi demande une scène'); }
      if (SC && SC.anim && !api.reduce) { const loop = () => { if (last && host.isConnected && host.offsetParent !== null) paint(last); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
      const read = () => { const env = {}; ins.forEach(s => env[s.id] = +$('#w-' + s.id).value); fx.forEach(([o, f]) => env[o.id] = f(env)); return env; };
      const unit = u => u ? ' ' + esc(u) : '';
      const draw = () => {
        const env = read();
        ins.forEach(s => { const ct = choiceText(s, env[s.id]); $(`#w-${s.id}-o`).textContent = ct != null ? '' : '= ' + api.nf(env[s.id], 2) + (s.unit ? ' ' + s.unit : ''); });
        outs.forEach(o => $('#w-' + o.id).innerHTML = outText(o, env[o.id], api));
        if (extraDraw) extraDraw(root, env, api);
        paint(env);
        if (SC && SC.dcheck) SC.dcheck(env);
        missions.forEach(m => m.step(env));
      };
      ins.forEach(s => $('#w-' + s.id).addEventListener('input', draw));
      wireChoices(root);
      $('#w-note').addEventListener('click', () => {
        const env = read(), tr = document.createElement('tr');
        tr.innerHTML = ins.concat(outs).map(c => `<td>${c.choices ? esc(choiceText(c, env[c.id]) ?? '') : c.labels ? outText(c, env[c.id], api) : api.nf(env[c.id], c.digits ?? 2)}</td>`).join(''); $('#w-log').prepend(tr);
        if (extraDraw && extraDraw.note) extraDraw.note(root, env);
      });
      draw();
    } };
  }

  /* curseurs: sliders, computed values, optional bars, a carnet */
  WIDGETS.curseurs = p => {
    const c = core(p, (root, env) => (p.bars || []).forEach(b => {
      const el = root.querySelector('#w-bar-' + b.id); el.style.width = Math.max(0, Math.min(100, 100 * env[b.id] / b.max)) + '%';
    }));
    const bars = (p.bars || []).map(b => `<div class="wbar"><small>${esc(b.label || b.id)}</small>${b.ar ? `<small style="${AR};display:inline;margin-left:10px">${arT(b.ar)}</small>` : ''}<div><i id="w-bar-${b.id}"></i></div></div>`).join('');
    return { names: c.names, mount: c.mount,
      html: SCENE_CSS + `<style>.wbar{margin:6px 0}.wbar div{height:14px;border:1.5px solid var(--ink);border-radius:8px;overflow:hidden;background:var(--card)}.wbar i{display:block;height:100%;width:0;background:var(--blue);transition:width .2s}</style>`
        + cards(c.outs) + bars + sliders(c.ins) + carnet(c.ins, c.outs) };
  };

  /* graphe: a curve y = f(var) drawn with the current slider values, a moving point, ghost curves when noted */
  WIDGETS.graphe = p => {
    const g = p.curve, W = 400, H = 300, m = 34;
    const names = (p.inputs || []).map(s => s.id);
    const f = compile(g.expr, names);
    const X = x => m + (x - g.xmin) / (g.xmax - g.xmin) * (W - 2 * m), Y = y => H - m - (y - g.ymin) / (g.ymax - g.ymin) * (H - 2 * m);
    const clampY = y => Math.max(g.ymin - 1e3, Math.min(g.ymax + 1e3, y));
    const path = env => { let d = ''; for (let k = 0; k <= 120; k++) { const x = g.xmin + (g.xmax - g.xmin) * k / 120, y = f({ ...env, [g.var]: x }); if (isFinite(y)) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(clampY(y)).toFixed(1); } return d; };
    const draw = (root, env) => {
      root.querySelector('#w-curve').setAttribute('d', path(env));
      const x = env[g.var], y = f(env), pt = root.querySelector('#w-pt'), inside = y >= g.ymin && y <= g.ymax;
      pt.setAttribute('cx', X(x)); pt.setAttribute('cy', Y(Math.max(g.ymin, Math.min(g.ymax, y)))); pt.style.opacity = inside ? 1 : .3;
      root.querySelector('#w-px').setAttribute('d', `M${X(x)} ${Y(0)}V${Y(Math.max(g.ymin, Math.min(g.ymax, y)))}H${X(0)}`);
    };
    draw.note = (root, env) => { const gh = document.createElementNS('http://www.w3.org/2000/svg', 'path'); gh.setAttribute('d', path(env)); gh.setAttribute('class', 'ghost'); root.querySelector('#w-ghosts').appendChild(gh); };
    const c = core(p, draw);
    let grid = '';
    const step = (a, b) => { const r = b - a; return r <= 12 ? 1 : r <= 30 ? 2 : r <= 60 ? 5 : r <= 120 ? 10 : Math.pow(10, Math.floor(Math.log10(r / 6))); };
    const sx = step(g.xmin, g.xmax), sy = step(g.ymin, g.ymax);
    for (let x = Math.ceil(g.xmin / sx) * sx; x <= g.xmax; x += sx) grid += `<path d="M${X(x)} ${m}V${H - m}"/>` + (x ? `<text x="${X(x)}" y="${Y(0) + 14 > H - 4 ? H - 4 : Y(0) + 14}" text-anchor="middle">${x}</text>` : '');
    for (let y = Math.ceil(g.ymin / sy) * sy; y <= g.ymax; y += sy) grid += `<path d="M${m} ${Y(y)}H${W - m}"/>` + (y ? `<text x="${X(0) - 5}" y="${Y(y) + 4}" text-anchor="end">${y}</text>` : '');
    const svg = `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.label || 'Représentation graphique')}">
      <style>.wg path{stroke:var(--line,#ccc);stroke-width:1}.wg text{font:11px sans-serif;fill:var(--ink)}.ghost{fill:none;stroke:#999;stroke-width:1.5;stroke-dasharray:4 4}</style>
      <g class="wg">${grid}</g><path d="M${m} ${Y(0)}H${W - m}M${X(0)} ${m}V${H - m}" stroke="var(--ink)" stroke-width="1.5"/>
      <text x="${W - m + 4}" y="${Y(0) - 6}" font-size="13" font-family="sans-serif" fill="var(--ink)">${esc(g.xlabel || g.var)}</text>
      <text x="${X(0) + 6}" y="${m - 8}" font-size="13" font-family="sans-serif" fill="var(--ink)">${esc(g.ylabel || 'y')}</text>
      <g id="w-ghosts"></g><path id="w-curve" fill="none" stroke="var(--blue)" stroke-width="3"/>
      <path id="w-px" fill="none" stroke="var(--heat)" stroke-width="1.5" stroke-dasharray="5 4"/><circle id="w-pt" r="7" fill="var(--heat)"/></svg>`;
    return { names: c.names, mount: c.mount, html: svg + cards(c.outs) + sliders(c.ins) + carnet(c.ins, c.outs) };
  };

  /* tubes: lab tubes (each with its own constants), shared sliders, reagents that colour each tube from an expression,
     optional plaque à godets (one tube, one reagent, a variable stepped over the wells). Mission names: the inputs,
     <tube>_<reagent> (the computed value), reactif (1-based index of the reagent applied, 0 before any). */
  WIDGETS.tubes = p => {
    const ins = p.inputs || [], tubes = p.tubes || [], rs = p.reagents || [], plate = p.plate, inNames = ins.map(s => s.id);
    if (!tubes.length || !rs.length) throw new Error('tubes : il faut au moins un tube et un réactif');
    const tv = [...new Set(tubes.flatMap(t => Object.keys(t.vars || {})))], base = inNames.concat(tv);
    const R = rs.map(r => ({ ...r, f: compile(r.expr, base), sc: (r.colors || []).slice().sort((a, b) => b[0] - a[0]) }));
    const colourOf = (r, v) => { for (const c of r.sc) if (v >= c[0]) return c; return r.sc[r.sc.length - 1] || [0, '', '#ccc']; };
    const names = inNames.concat(['reactif'], tubes.flatMap(t => rs.map(r => `${t.id}_${r.id}`)));
    const pr = plate ? { tube: tubes.find(t => t.id === plate.tube), r: R.find(r => r.id === plate.reagent) } : null;
    if (plate && (!pr.tube || !pr.r)) throw new Error('tubes : plaque, tube ou réactif inconnu');
    const TW = 54, gap = 18, W = Math.max(320, tubes.length * (TW + gap) + gap), H = 230;
    const tubeSvg = tubes.map((t, i) => { const x = gap + i * (TW + gap);
      return `<g><path d="M${x} 20V170a${TW / 2} ${TW / 2} 0 0 0 ${TW} 0V20" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
        <path id="w-liq-${esc(t.id)}" d="M${x + 3} 80V170a${TW / 2 - 3} ${TW / 2 - 3} 0 0 0 ${TW - 6} 0V80Z" fill="#e8eef5"/>
        <text x="${x + TW / 2}" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${esc(t.short || String(i + 1))}</text></g>`; }).join('');
    const legend = tubes.map((t, i) => `<li><b>${esc(t.short || String(i + 1))}</b> · ${esc(t.label)} <span class="tres" id="w-res-${esc(t.id)}"></span></li>`).join('');
    const btns = rs.map((r, i) => `<button type="button" class="b" data-r="${i}">${esc(r.label)}</button>`).join(' ');
    const wells = plate ? plate.values.map((v, k) => `<div class="well"><i id="w-well-${k}"></i><small>${esc(String(v).replace('.', ','))}${plate.unit ? ' ' + esc(plate.unit) : ''}</small></div>`).join('') : '';
    const html = `<style>.wtl{list-style:none;padding:0;margin:6px 0}.wtl li{margin:4px 0}.tres{font-weight:700}.wplate{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.well{display:flex;flex-direction:column;align-items:center;gap:2px}.well i{width:34px;height:34px;border-radius:50%;border:2px solid var(--ink);background:#f4f4f2}</style>
      <svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.label || 'Tubes à essai')}">${tubeSvg}</svg>
      <ul class="wtl">${legend}</ul><div class="row">${btns}</div>
      ${plate ? `<p class="note" style="margin-bottom:0">${esc(plate.label || 'Plaque à godets')}</p><div class="wplate">${wells}</div>` : ''}`
      + sliders(ins);
    return { names, html, mount(root, api, missions) {
      const $ = s => root.querySelector(s); let cur = -1;
      const envOf = () => { const e = {}; ins.forEach(s => e[s.id] = +$('#w-' + s.id).value); return e; };
      const draw = () => {
        const g = envOf(), env = { ...g, reactif: cur + 1 };
        ins.forEach(s => $(`#w-${s.id}-o`).textContent = '= ' + api.nf(g[s.id], 2) + (s.unit ? ' ' + s.unit : ''));
        tubes.forEach(t => {
          const te = { ...g }; tv.forEach(k => te[k] = (t.vars || {})[k] ?? 0);
          R.forEach(r => env[`${t.id}_${r.id}`] = r.f(te));
          const liq = $('#w-liq-' + t.id), res = $('#w-res-' + t.id);
          if (cur < 0) { liq.setAttribute('fill', '#e8eef5'); res.textContent = ''; }
          else { const c = colourOf(R[cur], env[`${t.id}_${R[cur].id}`]); liq.setAttribute('fill', c[2]); res.textContent = '→ ' + c[1]; }
        });
        if (pr) plate.values.forEach((v, k) => { const te = { ...g, [plate.var]: v }; tv.forEach(n => te[n] = (pr.tube.vars || {})[n] ?? 0);
          $('#w-well-' + k).style.background = colourOf(pr.r, pr.r.f(te))[2]; });
        missions.forEach(m => m.step(env));
      };
      ins.forEach(s => $('#w-' + s.id).addEventListener('input', draw));
      wireChoices(root);
      root.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { cur = +b.dataset.r; root.querySelectorAll('[data-r]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
      draw();
    } };
  };

  /* circuit: a generator, an interrupteur and two or three dipoles (lamps or resistors), in series or in parallel,
     drawn as a schematic with a flow of current, an ammeter, and every value computed from U = R x I, the series
     and parallel rules. Names usable in missions and exercises: U (V), montage (0 = série, 1 = dérivation),
     ferme (1 = interrupteur fermé), I, Rtot, and for each dipole <id>: R_<id>, U_<id>, I_<id>, P_<id>. */
  WIDGETS.circuit = p => {
    const D = p.dipoles || [], src = p.source || { id: 'U', label: 'Tension du générateur', ar: 'توتر المولد', min: 1, max: 12, step: 1, value: 6, unit: 'V' };
    if (D.length < 2 || D.length > 3) throw new Error('circuit : il faut 2 ou 3 dipôles');
    const ids = D.map(d => String(d.id)); if (new Set(ids).size !== ids.length || ids.some(i => !/^\w+$/.test(i))) throw new Error('circuit : identifiants de dipôles invalides');
    const sl = D.filter(d => d.R && typeof d.R === 'object'), mont = p.montages && p.montages.length ? p.montages : ['serie', 'derivation'];
    const start = Object.assign({ montage: mont[0] === 'derivation' ? 1 : 0, ferme: 1 }, p.start || {});
    const n = D.length, fixedR = d => (typeof d.R === 'number' ? d.R : d.R.value ?? d.R.min);
    const names = ['U', 'montage', 'ferme', 'I', 'Rtot'].concat(...D.map(d => ['R_' + d.id, 'U_' + d.id, 'I_' + d.id, 'P_' + d.id]));
    const sum = a => a.reduce((x, y) => x + y, 0);
    const calc = v => {
      const R = D.map(d => Math.max(1, v['R_' + d.id])), on = v.ferme ? 1 : 0, env = { U: v.U, montage: v.montage, ferme: v.ferme };
      let Rtot, I, Ik, Uk;
      if (v.montage === 0) { Rtot = sum(R); I = on * v.U / Rtot; Ik = R.map(() => I); Uk = R.map(r => r * I); }
      else { Rtot = 1 / sum(R.map(r => 1 / r)); Ik = R.map(r => on * v.U / r); Uk = R.map(() => on * v.U); I = sum(Ik); }
      env.I = I; env.Rtot = Rtot;
      D.forEach((d, k) => { env['R_' + d.id] = R[k]; env['U_' + d.id] = Uk[k]; env['I_' + d.id] = Ik[k]; env['P_' + d.id] = Uk[k] * Ik[k]; });
      return env;
    };
    /* ---- schematic ---- */
    const W = 400, H = 250, top = 55, bot = 205, L = 45;
    const bx = (mont, k) => mont === 0 ? 90 + 265 * (k + .5) / n : (n === 2 ? 170 + 150 * k : 150 + 85 * k);
    const body = (d, k, x, y, vert, mt) => {
      const lamp = d.kind !== 'resistor';
      const sh = lamp ? `<circle id="w-ring-${mt}-${esc(d.id)}" cx="${x}" cy="${y}" r="16" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/><circle id="w-glow-${mt}-${esc(d.id)}" cx="${x}" cy="${y}" r="14" fill="var(--glow)" opacity="0"/>
          <path d="M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}" stroke="var(--ink)" stroke-width="2"/>`
        : `<rect x="${vert ? x - 9 : x - 23}" y="${vert ? y - 23 : y - 9}" width="${vert ? 18 : 46}" height="${vert ? 46 : 18}" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/>`;
      const lb = vert ? `<text x="${x + 26}" y="${y + 5}" font-size="14" font-weight="700" fill="var(--ink)">${esc(d.short || d.id)}</text>`
        : `<text x="${x}" y="${y - 24}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${esc(d.short || d.id)}</text>`;
      return sh + lb;
    };
    const switchSvg = (x, y, mt) => `<g><circle cx="${x - 20}" cy="${y}" r="3.5" fill="var(--ink)"/><circle cx="${x + 20}" cy="${y}" r="3.5" fill="var(--ink)"/>
      <path id="w-sw-${mt}" d="M${x - 20} ${y}L${x + 18} ${y}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></g>`;
    const ammeter = (x, y) => `<g><circle cx="${x}" cy="${y}" r="16" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">A</text></g>`;
    const battery = `<g><path d="M${L - 14} 115H${L + 14}" stroke="var(--ink)" stroke-width="3.5"/><path d="M${L - 8} 128H${L + 8}" stroke="var(--ink)" stroke-width="3.5"/>
      <text x="${L + 22}" y="112" font-size="14" font-weight="700" fill="var(--ink)">+</text><text x="${L + 22}" y="136" font-size="14" font-weight="700" fill="var(--ink)">−</text></g>`;
    const layout = mt => {
      const xs = D.map((_, k) => bx(mt, k)); let wires, bodies, parts, flows = [];
      if (mt === 0) {
        wires = `M${L} 115V${top}H355V${bot}H${L}V128`;
        bodies = D.map((d, k) => body(d, k, xs[k], top, false, mt)).join('');
        parts = switchSvg(270, bot, mt) + ammeter(130, bot);
        flows = [{ d: `M${L} 115V${top}H355V${bot}H${L}V128`, i: 'main' }];
      } else {
        const xl = xs[n - 1];
        wires = `M${L} 115V${top}H${xl}M${L} 128V${bot}H${xl}` + xs.map(x => `M${x} ${top}V${bot}`).join('');
        bodies = D.map((d, k) => body(d, k, xs[k], 130, true, mt)).join('');
        parts = switchSvg(105, top, mt) + ammeter(105, bot);
        flows = [{ d: `M${L} 115V${top}H${xs[0]}`, i: 'main' }, { d: `M${xs[0]} ${bot}H${L}V128`, i: 'main' }];
        for (let k = 0; k < n; k++) {
          flows.push({ d: `M${xs[k]} ${top}V${bot}`, i: k });
          if (k < n - 1) { flows.push({ d: `M${xs[k]} ${top}H${xs[k + 1]}`, i: 'tail' + k }); flows.push({ d: `M${xs[k + 1]} ${bot}H${xs[k]}`, i: 'tail' + k }); }
        }
      }
      const fl = flows.map((f, j) => `<path class="wflow" data-i="${f.i}" d="${f.d}" fill="none" stroke="var(--heat)" stroke-width="4" stroke-dasharray="1 15" stroke-linecap="round"/>`).join('');
      return `<g id="w-lay-${mt}"><path d="${wires}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>${fl}${bodies}${parts}</g>`;
    };
    const svg = `<style>@keyframes wflow{to{stroke-dashoffset:-16}}.wflow{opacity:0}.wflow.on{opacity:1;animation:wflow var(--wd,1s) linear infinite}.wflow.on.still{animation:none}
      .wmeter{font:700 15px sans-serif;fill:var(--ink)}</style>
      <svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.label || 'Circuit électrique')}">${battery}${[0, 1].filter(m => mont.includes(m ? 'derivation' : 'serie')).map(layout).join('')}
      <text id="w-am" class="wmeter" x="${W - 12}" y="${H - 10}" text-anchor="end"></text></svg>`;
    const montBtns = mont.length > 1 ? `<div class="row"><button type="button" class="b" data-m="0">En série<span style="display:block;font:400 14px 'Noto Naskh Arabic',serif;direction:rtl">على التوالي</span></button><button type="button" class="b" data-m="1">En dérivation<span style="display:block;font:400 14px 'Noto Naskh Arabic',serif;direction:rtl">على التفرع</span></button></div>` : '';
    const sliderIns = [{ id: src.id || 'U', label: src.label, ar: src.ar || 'توتر المولد', min: src.min, max: src.max, step: src.step || 1, value: src.value ?? src.min, unit: src.unit || 'V' }]
      .concat(sl.map(d => ({ id: 'R_' + d.id, label: 'Résistance de ' + (d.label || d.id), ar: 'مقاومة ' + (d.labelAr || d.label || d.id), min: d.R.min, max: d.R.max, step: d.R.step || 1, value: d.R.value ?? d.R.min, unit: 'Ω' })));
    const cardsOf = [{ id: 'I', label: 'Courant dans la pile', arHtml: 'التيار في المولد', unit: 'A' }, { id: 'Rtot', label: 'Résistance équivalente', arHtml: 'المقاومة المكافئة', unit: 'Ω' }]
      .concat(...D.map(d => [{ id: 'U_' + d.id, label: 'Tension aux bornes de ' + (d.short || d.id), arHtml: 'التوتر بين مربطي <bdi dir="ltr">' + esc(d.short || d.id) + '</bdi>', unit: 'V' }, { id: 'I_' + d.id, label: 'Courant dans ' + (d.short || d.id), arHtml: 'التيار في <bdi dir="ltr">' + esc(d.short || d.id) + '</bdi>', unit: 'A' }]));
    const carnetCols = sliderIns.map(s => ({ ...s, digits: 1 })).concat(cardsOf.map(c => ({ ...c, digits: c.unit === 'A' ? 3 : 2 })));
    const html = svg + `<div class="row"><button type="button" class="b" id="w-sw-btn" aria-pressed="true"></button></div>` + montBtns + cards(cardsOf) + sliders(sliderIns) + carnet([], carnetCols).replace('<th>', '<th>');
    return { names: names.concat(['I']).filter((v, i, a) => a.indexOf(v) === i), html, mount(root, api, missions) {
      const $ = s => root.querySelector(s); let mt = start.montage, closed = start.ferme ? 1 : 0;
      const read = () => { const v = { U: +$('#w-' + sliderIns[0].id).value, montage: mt, ferme: closed };
        D.forEach(d => v['R_' + d.id] = sl.includes(d) ? +$('#w-R_' + d.id).value : fixedR(d)); return calc(v); };
      const draw = () => {
        const env = read();
        sliderIns.forEach(s => $('#w-' + s.id + '-o').textContent = '= ' + api.nf(env[s.id === (src.id || 'U') ? 'U' : s.id], 1) + ' ' + s.unit);
        // a current under 0,1 A keeps three decimals, so 1 V on 120 Ω reads 0,008 A and not 0,01 A
        const nfA = x => api.nf(x, x > 1e-9 && x < 0.1 ? 3 : 2);
        cardsOf.forEach(c => $('#w-' + c.id).textContent = (c.unit === 'A' ? nfA(env[c.id]) : api.nf(env[c.id], 2)) + ' ' + c.unit);
        [0, 1].forEach(m => { const g = $('#w-lay-' + m); if (g) g.style.display = m === mt ? '' : 'none'; });
        root.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === mt));
        const sw = $('#w-sw-btn'); sw.setAttribute('aria-pressed', closed ? 'true' : 'false'); sw.innerHTML = (closed ? 'Interrupteur fermé · cliquer pour ouvrir' : 'Interrupteur ouvert · cliquer pour fermer') + `<span style="display:block;font:400 14px 'Noto Naskh Arabic',serif;direction:rtl">${closed ? 'القاطع مغلق · انقر لفتحه' : 'القاطع مفتوح · انقر لإغلاقه'}</span>`;
        const hand = $('#w-sw-' + mt), cx = mt === 0 ? 270 : 105, cy = mt === 0 ? bot : top;
        if (hand) hand.setAttribute('d', closed ? `M${cx - 20} ${cy}L${cx + 18} ${cy}` : `M${cx - 20} ${cy}L${cx + 14} ${cy - 24}`);
        // a lamp glows with P ÷ Pn; above 1,5 × Pn its outline turns red (it would burn out)
        const over = [];
        D.forEach(d => { const g = $('#w-glow-' + mt + '-' + d.id), r = $('#w-ring-' + mt + '-' + d.id), q = env['P_' + d.id] / (d.pn || 2);
          if (g) g.setAttribute('opacity', Math.min(1, q).toFixed(2));
          if (r) { r.setAttribute('stroke', q > 1.5 ? 'var(--bad)' : 'var(--ink)'); if (q > 1.5) over.push(d.short || d.id); } });
        // flow speed follows the current in each wire
        const iof = key => key === 'main' ? env.I : /^tail/.test(key) ? sum(D.slice(+key.slice(4) + 1).map(d => env['I_' + d.id])) : env['I_' + D[+key].id];
        root.querySelectorAll('#w-lay-' + mt + ' .wflow').forEach(el => { const i = iof(el.dataset.i), on = i > 1e-6;
          el.classList.toggle('on', on); el.classList.toggle('still', !api.reduce ? false : true); el.style.setProperty('--wd', Math.max(.3, Math.min(5, .5 / i)).toFixed(2) + 's'); });
        $('#w-am').textContent = 'I = ' + nfA(env.I) + ' A' + (over.length ? ' · ' + over.join(', ') + ' : surtension' : '');
        missions.forEach(m => m.step(env));
      };
      root.querySelectorAll('input[type=range]').forEach(i => i.addEventListener('input', draw));
      root.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mt = +b.dataset.m; draw(); }));
      $('#w-sw-btn').addEventListener('click', () => { closed = closed ? 0 : 1; draw(); });
      $('#w-note').addEventListener('click', () => { const env = read(), tr = document.createElement('tr');
        tr.innerHTML = carnetCols.map(c => `<td>${api.nf(env[c.id === (src.id || 'U') ? 'U' : c.id], c.digits)}</td>`).join(''); $('#w-log').prepend(tr); });
      draw();
    } };
  };


  /* thales: a triangle ABC, M on [AB] with AM = k x AB, N on [AC] with AN = t x AC, the segment [MN] drawn green
     when (MN) is parallel to (BC). Names for missions and exercises: AB, AC, k, t, AM, AN, BC, MN, para (1 when k = t),
     rBC (MN / BC). Param: angle (angle A in degrees, default 55). */
  WIDGETS.thales = p => {
    const A = +(p.angle || 55), c = Math.cos(A * Math.PI / 180), sn = Math.sin(A * Math.PI / 180);
    const ins = p.inputs || [
      { id: 'AB', label: 'Longueur AB', ar: 'الطول AB', min: 4, max: 10, step: 1, value: 8, unit: 'cm' },
      { id: 'AC', label: 'Longueur AC', ar: 'الطول AC', min: 4, max: 10, step: 1, value: 6, unit: 'cm' },
      { id: 'k', label: 'Position de M : AM ÷ AB', ar: 'موضع M: AM ÷ AB', min: .2, max: .8, step: .1, value: .5 },
      { id: 't', label: 'Position de N : AN ÷ AC', ar: 'موضع N: AN ÷ AC', min: .2, max: .8, step: .1, value: .3 }];
    const f = `${c.toFixed(6)}`;
    const outs = [
      { id: 'AM', label: 'AM', expr: 'k*AB', unit: 'cm', digits: 2 }, { id: 'AN', label: 'AN', expr: 't*AC', unit: 'cm', digits: 2 },
      { id: 'BC', label: 'BC', expr: `sqrt(AB^2+AC^2-2*AB*AC*${f})`, unit: 'cm', digits: 2 },
      { id: 'MN', label: 'MN', expr: `sqrt(AM^2+AN^2-2*AM*AN*${f})`, unit: 'cm', digits: 2 },
      { id: 'para', label: '(MN) ∥ (BC) ?', ar: 'هل (MN) ∥ (BC)؟', expr: 'abs(k-t) < 0.001', digits: 0, labels: { 0: 'non', 1: 'oui' }, labelsAr: { 0: 'لا', 1: 'نعم' } },
      { id: 'rBC', label: 'MN ÷ BC', expr: 'MN/BC', digits: 2 }];
    const cc = core({ inputs: ins, outputs: outs }, (root, env) => {
      const g = id => root.querySelector('#w-' + id);
      const s = Math.min(320 / Math.max(env.AB, env.AC * c), 195 / (env.AC * sn)), ox = 40, oy = 232;
      const P = (d, a) => [ox + s * d * c * (a ? 1 : 0) + s * d * (a ? 0 : 1), oy - s * d * sn * (a ? 1 : 0)];
      const pt = { A: [ox, oy], B: P(env.AB, 0), C: P(env.AC, 1), M: P(env.AM, 0), N: P(env.AN, 1) };
      const xy = (id, q, dx, dy) => { const e = g('p-' + id); e.setAttribute('cx', q[0]); e.setAttribute('cy', q[1]); const t = g('l-' + id); t.setAttribute('x', q[0] + dx); t.setAttribute('y', q[1] + dy); };
      xy('A', pt.A, -16, 6); xy('B', pt.B, 8, 6); xy('C', pt.C, 8, -4); xy('M', pt.M, -4, 22); xy('N', pt.N, -22, -6);
      g('tri').setAttribute('points', [pt.A, pt.B, pt.C].map(q => q.join(',')).join(' '));
      const mn = g('mn'); mn.setAttribute('x1', pt.M[0]); mn.setAttribute('y1', pt.M[1]); mn.setAttribute('x2', pt.N[0]); mn.setAttribute('y2', pt.N[1]);
      mn.setAttribute('stroke', env.para ? 'var(--ok)' : 'var(--bad)');
      g('verdict').textContent = env.para ? '(MN) ∥ (BC)' : '(MN) pas parallèle à (BC)';
    });
    const svg = `<svg class="fig" viewBox="0 0 400 280" role="img" aria-label="Triangle ABC avec les points M et N">
      <polygon id="w-tri" points="" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
      <line id="w-mn" x1="0" y1="0" x2="0" y2="0" stroke="var(--bad)" stroke-width="4" stroke-linecap="round"/>
      ${['A', 'B', 'C', 'M', 'N'].map(n => `<circle id="w-p-${n}" r="4.5" fill="var(--ink)"/><text id="w-l-${n}" font-size="16" font-weight="700" fill="var(--ink)">${n}</text>`).join('')}
      <text id="w-verdict" x="200" y="274" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)"></text></svg>`;
    return { names: cc.names, mount: cc.mount, html: svg + cards(cc.outs) + sliders(cc.ins) + carnet(cc.ins, cc.outs) };
  };


  /* triangle: a triangle ABC built from the sides a = CB, b = CA and the angle C (degrees); the third side and the two
     other angles are computed. Names for missions and exercises: a, b, C, c, A, B, somme (A + B + C), a2, b2, c2,
     sab (a2 + b2), droit (1 when C = 90 degrees). The right angle mark turns green when C = 90. */
  WIDGETS.triangle = p => {
    const ins = p.inputs || [
      { id: 'a', label: 'Côté a = CB', ar: 'الضلع a = CB', min: 3, max: 10, step: 1, value: 6, unit: 'cm' },
      { id: 'b', label: 'Côté b = CA', ar: 'الضلع b = CA', min: 3, max: 10, step: 1, value: 8, unit: 'cm' },
      { id: 'C', label: 'Angle en C', ar: 'الزاوية في C', min: 30, max: 150, step: 5, value: 60, unit: '°' }];
    const outs = [
      { id: 'c', label: 'Côté c = AB', ar: 'الضلع c = AB', expr: 'sqrt(a^2+b^2-2*a*b*cosd(C))', unit: 'cm', digits: 2 },
      { id: 'A', label: 'Angle en A', ar: 'الزاوية في A', expr: 'acosd((b^2+c^2-a^2)/(2*b*c))', unit: '°', digits: 1 },
      { id: 'B', label: 'Angle en B', ar: 'الزاوية في B', expr: 'acosd((a^2+c^2-b^2)/(2*a*c))', unit: '°', digits: 1 },
      { id: 'somme', label: 'A + B + C', ar: 'مجموع الزوايا', expr: 'A+B+C', unit: '°', digits: 1 },
      { id: 'a2', label: 'a²', expr: 'a^2', digits: 1 }, { id: 'b2', label: 'b²', expr: 'b^2', digits: 1 },
      { id: 'sab', label: 'a² + b²', expr: 'a^2+b^2', digits: 1 }, { id: 'c2', label: 'c²', expr: 'c^2', digits: 1 },
      { id: 'droit', label: 'Angle droit en C ?', ar: 'هل الزاوية في C قائمة؟', expr: 'abs(C-90) < 0.5', digits: 0, labels: { 0: 'non', 1: 'oui' }, labelsAr: { 0: 'لا', 1: 'نعم' } }];
    const cc = core({ inputs: ins, outputs: outs }, (root, env) => {
      const g = id => root.querySelector('#w-' + id), r = Math.PI / 180;
      const pts = { C: [0, 0], B: [env.a, 0], A: [env.b * Math.cos(env.C * r), env.b * Math.sin(env.C * r)] };
      const xs = Object.values(pts).map(q => q[0]), ys = Object.values(pts).map(q => q[1]);
      const x0 = Math.min(...xs), y1 = Math.max(...ys), s = Math.min(250 / (Math.max(...xs) - x0), 175 / y1), ox = (400 - s * (Math.max(...xs) - x0)) / 2 - s * x0, oy = 210;
      const T = q => [ox + s * q[0], oy - s * q[1]], P = {}; Object.keys(pts).forEach(k => P[k] = T(pts[k]));
      g('t-tri').setAttribute('points', ['A', 'B', 'C'].map(k => P[k].join(',')).join(' '));
      const cen = [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];
      const put = (id, q, dist, t) => { let dx = q[0] - cen[0], dy = q[1] - cen[1]; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
        const e = g('t-' + id); e.setAttribute('x', q[0] + dx * dist); e.setAttribute('y', q[1] + dy * dist + 5); e.textContent = t;
        e.setAttribute('text-anchor', dx > .35 ? 'start' : dx < -.35 ? 'end' : 'middle'); };
      const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2], f = v => api0.nf(v, 0);
      put('A', P.A, 16, 'A ' + f(env.A) + '°'); put('B', P.B, 16, 'B ' + f(env.B) + '°'); put('C', P.C, 16, 'C ' + f(env.C) + '°');
      put('a', mid(P.C, P.B), 18, 'a = ' + f(env.a)); put('b', mid(P.C, P.A), 18, 'b = ' + f(env.b)); put('c', mid(P.A, P.B), 18, 'c = ' + api0.nf(env.c, 2));
      const m = g('t-ang'); m.setAttribute('d', env.droit ? `M${P.C[0] + 16 * Math.sign(P.B[0] - P.C[0])} ${P.C[1]}v-16h${-16 * Math.sign(P.B[0] - P.C[0])}` : '');
    });
    let api0 = { nf: (v, d) => String(+v.toFixed(d)).replace('.', ',') };
    const text = id => `<text id="w-t-${id}" font-size="15" font-weight="700" fill="var(--ink)" stroke="var(--card)" stroke-width="4" paint-order="stroke"></text>`;
    const svg = `<svg class="fig" viewBox="0 0 400 250" role="img" aria-label="Triangle ABC">
      <polygon id="w-t-tri" points="" fill="var(--card)" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
      <path id="w-t-ang" d="" fill="none" stroke="var(--ok)" stroke-width="3"/>${['A', 'B', 'C', 'a', 'b', 'c'].map(text).join('')}</svg>`;
    const mount = (root, api, missions) => { api0 = api; cc.mount(root, api, missions); };
    return { names: cc.names, mount, html: svg + cards(cc.outs) + sliders(cc.ins) + carnet(cc.ins, cc.outs) };
  };

  /* ---------- missions: « valeurs » (each listed value of one input seen, optionally while a condition holds) or « condition » ---------- */
  function missionRunners(list, names, api) {
    return list.map(ms => {
      if (ms.type === 'valeurs') {
        const when = ms.when ? compile(ms.when, names) : () => 1, seen = new Set();
        return { step(env) { if (!when(env)) return; ms.values.forEach(v => { if (Math.abs(env[ms.input] - v) < 1e-9) seen.add(v); }); if (seen.size === ms.values.length) api.done(ms.id); } };
      }
      if (ms.type === 'condition') { const c = compile(ms.expr, names); return { step(env) { if (c(env)) api.done(ms.id); } }; }
      throw new Error(`mission « ${ms.id} » : type inconnu « ${ms.type} »`);
    });
  }

  /* ---------- exercises: vars, then question template, answer and traps as expressions ---------- */
  function level(lv) {
    const names = [], gens = (lv.vars || []).map(([k, def]) => {
      const d = String(def).trim(), w = d.split(/\s+/); let g;
      if (w[0] === 'int') { const [a, b, s] = w.slice(1).map(Number); g = R => R.int(a, b, s || 1); }
      else if (w[0] === 'pick') { const list = w.slice(1).map(Number); if (list.some(isNaN)) throw new Error(`liste invalide pour ${k}`); g = R => R.pick(list); }
      else { const f = compile(d, names.slice()); g = (R, env) => f(env); }
      names.push(k); return [k, g];
    });
    const ans = compile(lv.answer, names), traps = (lv.traps || []).map(([e, c]) => [compile(e, names), c]);
    return { label: lv.label, make(R) {
      const env = {}; gens.forEach(([k, g]) => env[k] = g(R, env));
      const un = t => t.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
      return { q: un(fill(lv.q, env, R.nf)), ar: lv.ar ? un(fill(lv.ar, env, R.nf)) : '',
        unit: lv.unit || ' ', ans: ans(env), digits: lv.digits ?? 2, traps: traps.map(([f, c]) => [f(env), c]) };
    } };
  }


  /* the opening picture: the same scene language, drawn once (numbers and t = 0 only) */
  function storyHtml(st) {
    if (!Array.isArray(st) || st.length < 2 || st.length > 5) throw new Error('hook.story : 2 à 5 images');
    if (typeof document === 'undefined') return '';
    return SCENE_CSS + `<div class="fstory" tabindex="0" aria-label="Histoire en ${st.length} images, glisse pour avancer">` + st.map((p, i) => {
      const svg = sceneSvg(sceneOf(need0(p, 'scene'), []), { t: 0, sec: 0 }, nfPlain).outerHTML;
      return `<figure>${svg}<figcaption><b>${i + 1}/${st.length}</b>${esc(p.text || '')}${p.ar ? `<span class="ar" dir="rtl" lang="ar">${isoAr(esc(p.ar))}</span>` : ''}</figcaption></figure>`; }).join('') + '</div>';
  }
  const isoAr = t => { const E = { '&lt;': '\uE001', '&gt;': '\uE002', '&amp;': '\uE003', '&quot;': '\uE004' }, B = { '\uE001': '&lt;', '\uE002': '&gt;', '\uE003': '&amp;', '\uE004': '&quot;' };
    const ch = 'A-Za-z0-9°₀-₉⁺⁻²³√\\uE001\\uE002\\u2212';
    const re = new RegExp(`[${ch}(][${ch}'.,=+×÷%/()\\s–-]*[${ch}'%)]|[${ch}]`, 'g');
    return t.replace(/&(lt|gt|amp|quot);/g, m => E[m]).replace(re, m => `<bdi dir="ltr">${m.length < 24 ? m.replace(/ /g, '\u00a0') : m}</bdi>`).replace(/[\uE001-\uE004]/g, c => B[c]); };
  const need0 = (o, k) => { if (!o || !o[k]) throw new Error(`hook.story : ${k} manquant`); return o[k]; };
  function hookSvg(sc) {
    if (!sc) return '';
    const S = sceneOf(sc, []);
    if (typeof document === 'undefined') return '';
    const svg = sceneSvg(S, { t: 0, sec: 0 }, nfPlain);
    return SCENE_CSS + svg.outerHTML;
  }

  /* ---------- the whole lesson ---------- */
  function lessonFromSpec(S) {
    const need = (o, k, where) => { if (o == null || o[k] == null || o[k] === '') throw new Error(`${where}.${k} manquant`); return o[k]; };
    ['meta', 'misconceptions', 'hook', 'predict', 'experiment', 'rule', 'proof', 'exercises', 'check'].forEach(k => need(S, k, 'spec'));
    const x = S.experiment, mk = WIDGETS[x.widget];
    if (!mk) throw new Error(`widget inconnu « ${x.widget} ». Disponibles : ${Object.keys(WIDGETS).join(', ')}`);
    const w = mk(x.params || {});
    (x.missions || []).forEach(m => { if (m.type === 'valeurs' && !w.names.includes(m.input)) throw new Error(`mission « ${m.id} » : curseur « ${m.input} » inconnu`); });
    const q = arr => arr.map(it => ({ q: esc(it.q), ar: String(it.ar || ''), options: it.options.map(([l, c]) => [esc(l), String(c)]) }));
    const mis = {}; Object.entries(S.misconceptions).forEach(([k, v]) => mis[k] = { fr: esc(v.fr), ar: String(v.ar || '') });
    const voice = o => o.audio ? { audio: String(o.audio), audioText: String(o.audioText || '') } : {};
    const levels = S.exercises.levels.map(level);
    return {
      meta: { kicker: esc(S.meta.kicker), title: esc(need(S.meta, 'title', 'meta')), titleAr: String(S.meta.titleAr || ''), short: esc(S.meta.short || S.meta.title), classes: (S.meta.classes || []).map(String), footer: String(S.meta.footer || '') },
      misconceptions: mis,
      hook: { title: esc(S.hook.title), svg: S.hook.story ? storyHtml(S.hook.story) : hookSvg(S.hook.scene), text: esc(S.hook.text), ar: String(S.hook.ar || ''), ...voice(S.hook) },
      predict: q(S.predict),
      experiment: { title: esc(x.title), titleAr: String(x.titleAr || ''), intro: esc(x.intro || ''), introAr: String(x.introAr || ''), html: w.html,
        missions: (x.missions || []).map(m => ({ id: String(m.id), text: esc(m.text), ar: String(m.ar || '') })), required: x.required && x.required.length ? x.required.map(String) : undefined, note: esc(x.note || ''),
        mount(root, api) { w.mount(root, api, missionRunners(x.missions || [], w.names, api)); } },
      rule: { blocks: S.rule.blocks.map(b => ({ formula: esc(b.formula), text: esc(b.text || ''), ar: String(b.ar || '') })), seen: esc(S.rule.seen || ''), ...voice(S.rule) },
      proof: { title: esc(S.proof.title), html: (S.proof.paras || []).map((p, i) => `<p${i === 0 && S.proof.firstIsFormula ? ' class="hand" style="font-size:20px"' : ''}>${esc(p)}</p>`).join(''), ar: String(S.proof.ar || '') },
      exercises: { levels },
      check: q(S.check)
    };
  }

  return { lessonFromSpec, compile, widgets: () => Object.keys(WIDGETS), version: 'v1.6.2' };
})();
