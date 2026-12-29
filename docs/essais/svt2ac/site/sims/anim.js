/* svt2ac · time-driven simulations. A loop stops by itself when its element leaves the page. */
(() => {
const PC = window.PC2AC, sims = PC.sims, { iso, nf } = PC.util;
const loop = PC.loop = (root, step) => {
  let last = 0, was = false;
  const f = now => {
    if (!root.isConnected) { if (was) return; } else was = true;
    const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
    if (root.isConnected && root.offsetParent !== null) step(dt);
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
};
const card = (id, label, ar) => `<div class="card"><small>${label}</small><small class="ar" style="text-align:center">${iso(ar)}</small><b id="${id}"></b></div>`;
const range = (id, label, ar, min, max, step, val) => `<label for="${id}">${label} <span id="${id}-o"></span><small class="ar" style="display:block">${iso(ar)}</small></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
const btn = (id, fr, ar) => `<div class="actions"><button class="btn primary" type="button" id="${id}">${fr} <span class="ar" style="display:inline">· ${ar}</span></button></div>`;
const cv = (label, h) => `<canvas class="simcanvas" width="720" height="${h * 2}" role="img" aria-label="${label}"></canvas>`;
const ctxOf = root => { const c = root.querySelector('canvas').getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); return c; };
const text = (c, s, x, y, col = '#fff', al = 'left', size = 14) => { c.fillStyle = col; c.font = `600 ${size}px "IBM Plex Sans",sans-serif`; c.textAlign = al; c.fillText(s, x, y); };
const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };

PC.ah = { card, range, btn, cv, ctxOf, text, dot };

/* séisme: waves leave the focus at 6 km/s; the drawing is compressed 5 times in time */
const intensity = d => Math.max(1, Math.round(9 - 2 * Math.log(1 + d / 15) / Math.LN2));
const effect = i => i >= 8 ? 'destructions' : i >= 6 ? 'dégâts' : i >= 4 ? 'ressenti' : 'faible';
sims.quake = {
  html: () => cv('Coupe du sol : foyer, épicentre, ondes et une station', 250) +
    `<div class="ctl" style="margin-top:8px">${range('d', 'Distance du village', 'بُعد القرية', 0, 150, 5, 60)}</div>${btn('go', '▶ Déclencher la rupture', 'أطلق التكسر')}
    <div class="readout">${card('tm', 'L’onde arrive en', 'تصل الموجة بعد')}${card('in', 'Intensité ici', 'الشدة هنا')}${card('mg', 'Magnitude', 'القوة')}</div>
    <p class="note">Modèle simplifié : ondes à 6 km/s, foyer proche de la surface, intensité de 1 à 9. Le temps est accéléré 5 fois.</p>`,
  mount(root, api) {
    const c = ctxOf(root), inp = root.querySelector('#d'), G = 96, EX = 70, X = d => EX + d * 1.75, FY = 176;
    let t = -1, rec = [];
    const draw = () => {
      const d = +inp.value, D = Math.hypot(d, 12), arrived = t >= 0 && t * 6 >= D, amp = arrived ? Math.max(0, 1 - (t - D / 6) / 9) * (intensity(d) - 1) : 0;
      const g = c.createLinearGradient(0, 0, 0, G); g.addColorStop(0, '#0B1533'); g.addColorStop(1, '#3B4F8C'); c.fillStyle = g; c.fillRect(0, 0, 360, G);
      ['#7A5A3A', '#66482F', '#533A27', '#422E20'].forEach((col, k) => { c.fillStyle = col; c.fillRect(0, G + k * 39, 360, 39); });
      c.strokeStyle = '#141517'; c.lineWidth = 3; c.setLineDash([7, 4]); c.beginPath(); c.moveTo(30, G); c.lineTo(120, 250); c.stroke(); c.setLineDash([]);
      if (t >= 0) for (let k = 0; k < 4; k++) { const r = (t * 6 - k * 8) * 1.75; if (r > 0 && r < 330) { c.strokeStyle = `rgba(255,122,92,${1 - r / 330})`; c.lineWidth = 3; c.beginPath(); c.arc(EX, FY, r, 0, 7); c.stroke(); } }
      dot(c, EX, FY, 7, '#FFD166'); dot(c, EX, G, 5, '#FFD166'); text(c, 'foyer', EX + 12, FY + 4); text(c, 'épicentre', EX, G - 10, '#FFD166', 'center');
      const sh = api.reduce ? 0 : Math.sin(t * 40) * amp * .8, vx = X(d) + sh;
      c.fillStyle = '#E2B07A'; c.fillRect(vx - 11, G - 18, 22, 18); c.fillStyle = arrived && amp > 0 ? '#FF7A5C' : '#fff'; c.beginPath(); c.moveTo(vx - 15, G - 18); c.lineTo(vx, G - 30); c.lineTo(vx + 15, G - 18); c.fill();
      c.fillStyle = '#F6F3E8'; c.fillRect(196, 8, 156, 48); c.strokeStyle = '#B3261E'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(200, 32);
      rec.forEach((v, i) => c.lineTo(200 + i * 1.2, 32 + v)); c.stroke(); text(c, 'sismographe du village', 274, 68, '#fff', 'center', 10);
      root.querySelector('#d-o').textContent = '= ' + d + ' km';
      root.querySelector('#tm').textContent = nf(D / 6, 0) + ' s';
      root.querySelector('#in').textContent = intensity(d) + ' · ' + effect(intensity(d));
      root.querySelector('#mg').textContent = '6,8';
      return { d, arrived, amp };
    };
    const reset = () => { t = -1; rec = []; draw(); };
    let acc = 0;
    loop(root, dt => {
      if (t < 0 || t > 36) return;
      t += dt * 5; acc += dt; const s = draw();
      if (acc > .06) { acc = 0; if (rec.length < 124) rec.push(Math.sin(rec.length * 2.1) * s.amp * 2.6); }
      if (s.arrived) { if (s.d <= 10) api.done('pres'); if (s.d >= 100) api.done('loin'); }
    });
    root.querySelector('#go').onclick = () => { t = 0; rec = []; };
    inp.addEventListener('input', reset); reset();
  },
};

/* volcan: the lava’s viscosity decides how the gas leaves */
sims.volcano = {
  html: () => cv('Coupe d’un volcan en éruption', 280) +
    `<div class="ctl" style="margin-top:8px">${range('v', 'Viscosité de la lave', 'لزوجة اللابة', 0, 10, 1, 5)}</div>${btn('go', '▶ Lancer l’éruption', 'أطلق الثوران')}
    <div class="readout">${card('gz', 'Les gaz', 'الغازات')}${card('ty', 'Éruption', 'الثوران')}</div>
    <p class="note">Schéma simplifié : une viscosité de 0 à 10, sans unité.</p>`,
  mount(root, api) {
    const c = ctxOf(root), inp = root.querySelector('#v');
    let t = -1, P = [], seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const kind = () => +inp.value <= 3 ? 'eff' : +inp.value >= 7 ? 'exp' : 'mix';
    const draw = dt => {
      const v = +inp.value / 10, k = kind(), top = 128 - v * 30, half = 170 - v * 70, on = t >= 0, sh = on && k === 'exp' && t < 2.5 && !api.reduce ? Math.sin(t * 60) * 2.5 : 0;
      c.save(); c.translate(sh, 0);
      const g = c.createLinearGradient(0, 0, 0, 230); g.addColorStop(0, '#171433'); g.addColorStop(1, on ? '#B54A36' : '#4A5590'); c.fillStyle = g; c.fillRect(-4, 0, 368, 280);
      c.fillStyle = '#4A3428'; c.fillRect(-4, 230, 368, 50);
      c.fillStyle = '#5C4450'; c.beginPath(); c.moveTo(180 - half, 230); c.lineTo(166, top); c.lineTo(194, top); c.lineTo(180 + half, 230); c.fill();
      c.fillStyle = '#FF8A3D'; c.fillRect(174, top, 12, 255 - top);
      c.fillStyle = '#E2533A'; c.beginPath(); c.ellipse(180, 258, 74, 17, 0, 0, 7); c.fill();
      for (let i = 0; i < 9; i++) { const u = ((t > 0 ? t * (.7 - v * .4) : 0) + i / 9) % 1; dot(c, 176 + (i % 3) * 4, 255 - u * (255 - top), 1.6 + u * 2, 'rgba(255,240,200,.85)'); }
      if (on && k !== 'exp') { const len = Math.min(1, t / (2 + v * 6)); c.strokeStyle = '#FF8A3D'; c.lineWidth = 7 + v * 6; c.lineCap = 'round'; c.setLineDash([22, 6]); c.lineDashOffset = -t * 30 * (1 - v);
        [-1, 1].forEach(s => { c.beginPath(); c.moveTo(180 + s * 12, top); c.lineTo(180 + s * (12 + (half - 12) * len), top + (230 - top) * len); c.stroke(); }); c.setLineDash([]); }
      if (on && k !== 'eff') {
        if (t < 4 && !api.reduce) for (let i = 0; i < 1; i++) {
          P.push({ x: 180 + rnd() * 10 - 5, y: top, vx: rnd() * 150 - 75, vy: -rnd() * (k === 'exp' ? 190 : 90) - 40, r: 2 + rnd() * 3, ash: 0 });
          if (k === 'exp') P.push({ x: 180 + rnd() * 16 - 8, y: top, vx: rnd() * 36 - 18, vy: -30 - rnd() * 45, r: 7 + rnd() * 8, ash: 1, a: .8 });
        }
        if (api.reduce) { for (let i = 0; i < 9; i++) dot(c, 180 + (i % 3 - 1) * 26, top - 20 - i * 9, 20, 'rgba(160,155,165,.7)'); }
      }
      P = P.filter(p => { if (p.ash) { p.r += dt * 9; p.a -= dt * .2; } else p.vy += 160 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        dot(c, p.x, p.y, p.r, p.ash ? `rgba(165,158,170,${Math.max(0, p.a)})` : '#FFD166'); return p.ash ? p.a > 0 : p.y < 232; });
      c.restore();
      text(c, 'chambre magmatique', 352, 272, '#fff', 'right', 11); text(c, 'cheminée', 168, 205, '#fff', 'right', 11); text(c, 'cratère', 204, top + 2, '#fff', 'left', 11);
    };
    const show = () => {
      const k = kind(); root.querySelector('#v-o').textContent = '= ' + inp.value + (k === 'eff' ? ' · fluide' : k === 'exp' ? ' · très visqueuse' : ' · moyenne');
      root.querySelector('#gz').textContent = k === 'eff' ? 's’échappent' : k === 'exp' ? 'piégés' : 'freinés';
      root.querySelector('#ty').textContent = t < 0 ? '?' : k === 'eff' ? 'effusive' : k === 'exp' ? 'explosive' : 'mixte : change la viscosité';
    };
    loop(root, dt => { if (t < 0 || (t > 9 && !P.length)) return; t += dt; draw(dt); if (t > 1.5 && kind() !== 'mix') api.done(kind()); });
    root.querySelector('#go').onclick = () => { t = 0; P = []; show(); };
    inp.addEventListener('input', () => { t = -1; P = []; draw(0); show(); }); draw(0); show();
  },
};
})();
