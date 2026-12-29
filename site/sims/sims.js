/* svt2ac · simulations (schematic shapes, stated as such on screen) */
(() => {
const PC = window.PC2AC, sims = PC.sims, { iso, nf } = PC.util;
const card = (id, label, ar) => `<div class="card"><small>${label}</small><small class="ar" style="text-align:center">${iso(ar)}</small><b id="${id}"></b></div>`;
const range = (id, label, ar, min, max, step, val) => `<label for="${id}">${label} <span id="${id}-o"></span><small class="ar" style="display:block">${iso(ar)}</small></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;

/* 1 · continents: the two coasts share one curve; the gap closes when time goes back to 130 Ma */
const COAST = [[0, 30], [26, 46], [34, 72], [16, 92], [2, 108], [6, 134], [20, 164], [30, 196]];
const pts = (a, dx) => a.map(([x, y]) => `${(x + dx).toFixed(1)},${y}`).join(' ');
sims.drift = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 220" role="img" aria-label="L’Amérique du Sud et l’Afrique, schéma"><g id="dr"></g></svg>
    <div class="ctl" style="margin-top:8px">${range('t', 'Il y a', 'منذ', 0, 200, 5, 0)}</div>
    <div class="actions"><button class="btn primary" type="button" id="play">▶ Remonter le temps <span class="ar" style="display:inline">· ارجع بالزمن</span></button></div>
    <div class="actions"><button class="btn" type="button" data-k="fos" aria-pressed="false">Fossiles <span class="ar" style="display:inline">· المستحاثات</span></button><button class="btn" type="button" data-k="roc" aria-pressed="false">Roches anciennes <span class="ar" style="display:inline">· الصخور</span></button></div>
    <div class="readout">${card('gap', 'Océan entre les deux', 'المحيط بينهما')}</div>
    <p class="note" id="dn">Formes très simplifiées. L’Atlantique Sud a commencé à s’ouvrir il y a environ 130 millions d’années.</p>`,
  mount(root, api) {
    const g = root.querySelector('#dr'), inp = root.querySelector('#t'), on = {};
    const draw = () => {
      const t = +inp.value, open = Math.max(0, 1 - t / 130), mid = 150, h = open * 42;
      const sa = mid - 8 - h, af = mid - 8 + h;
      const america = pts(COAST, sa) + ' ' + pts([[-10, 206], [-28, 160], [-70, 104], [-84, 70], [-56, 30], [-30, 18]], sa);
      const africa = pts(COAST, af) + ' ' + pts([[58, 204], [90, 150], [132, 70], [112, 30], [56, 14]], af);
      const pair = (y, x, dy, cls) => [sa + x - 24, af + x + 8].map(px => cls(px, y)).join('');
      g.innerHTML = `<rect width="320" height="220" fill="var(--mat)" opacity=".25"/>
        <polygon points="${america}" fill="var(--env)" stroke="var(--ink)" stroke-width="1.5"/><polygon points="${africa}" fill="var(--rx)" stroke="var(--ink)" stroke-width="1.5"/>
        ${on.roc ? [[sa - 6, 'M0 0 h30 v14 h-30Z'], [af + 12, 'M0 0 h30 v14 h-30Z']].map(([x, d]) => `<path d="${d}" transform="translate(${x} 62)" fill="var(--lum)" stroke="var(--ink)"/>`).join('') : ''}
        ${on.fos ? [sa - 2, af + 24].map(x => `<g transform="translate(${x} 146)" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"><path d="M-12 2 q8 -8 16 0 t12 -2"/><path d="M-6 0 v7 M4 1 v7"/><circle cx="18" cy="-1" r="2.5"/></g>`).join('') : ''}
        <text x="${Math.max(8, sa - 70)}" y="112" font-size="13" font-weight="600" fill="#13203F">Am. du Sud</text><text x="${Math.min(250, af + 52)}" y="92" font-size="13" font-weight="600" fill="#13203F">Afrique</text>`;
      root.querySelector('#t-o').textContent = t + ' millions d’années';
      root.querySelector('#gap').textContent = open === 0 ? 'fermé' : open === 1 ? 'Atlantique actuel' : 'plus étroit';
      if (t >= 130) api.done('colle');
    };
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; on[k] = !on[k]; b.setAttribute('aria-pressed', String(on[k])); b.classList.toggle('primary', on[k]); api.done(k); draw(); });
    inp.addEventListener('input', draw); draw();
    let run = false, v = 0; PC.loop(root, dt => { if (!run) return; v += dt * 45; if (v >= 200) { v = 200; run = false; } inp.value = v; draw(); });
    root.querySelector('#play').onclick = () => { v = 0; run = true; };
  },
};

/* 2 · plate boundaries: distance (km) = speed (cm/yr) × time (Ma) × 10 */
const KINDS = { conv: ['Convergence', 'تقارب'], div: ['Divergence', 'تباعد'], trans: ['Coulissage', 'انزلاق'] };
sims.bounds = {
  html: () => `<svg class="simsvg" viewBox="0 0 320 180" role="img" aria-label="Deux plaques vues en coupe"><g id="bd"></g></svg>
    <div class="seg" role="group" aria-label="Mouvement">${Object.entries(KINDS).map(([k, [f, a]], i) => `<button type="button" data-v="${k}" class="${i ? '' : 'on'}" aria-pressed="${!i}">${f} <span class="ar" style="display:inline">· ${a}</span></button>`).join('')}</div>
    <div class="ctl" style="margin-top:8px">${range('ty', 'Vitesse', 'السرعة', 1, 10, 1, 2)}${range('T', 'Durée', 'المدة', 0, 20, 1, 0)}</div>
    <div class="actions"><button class="btn primary" type="button" id="play">▶ Faire avancer les plaques <span class="ar" style="display:inline">· حرّك الصفائح</span></button></div>
    <div class="readout">${card('dk', 'Déplacement relatif', 'الانتقال النسبي')}${card('rs', 'Résultat', 'النتيجة')}</div>
    <p class="note">Schéma simplifié, hauteurs exagérées. 1 cm par an pendant 1 million d’années = 10 km.</p>`,
  mount(root, api) {
    let kind = 'conv'; const g = root.querySelector('#bd'), v = root.querySelector('#ty'), T = root.querySelector('#T');
    const arr = (x, y, d) => `<path d="M${x} ${y} h${40 * d} m${-9 * d} -7 l${9 * d} 7 l${-9 * d} 7" fill="none" stroke="var(--env-t)" stroke-width="3.5"/>`;
    const slab = (x, w) => `<rect x="${x}" y="110" width="${w}" height="28" fill="var(--env)" opacity=".85" stroke="var(--ink)"/>`;
    const layers = f => {
      const y = (x, k) => 110 - k * 10 - f * (52 * Math.exp(-(((x - 160) / 62) ** 2)) + 7 * Math.sin((x - 160) / 13) * Math.exp(-(((x - 160) / 90) ** 2)));
      const line = k => Array.from({ length: 33 }, (_, i) => [i * 10, y(i * 10, k).toFixed(1)]);
      const band = (k, c) => `<polygon points="${line(k + 1).concat(line(k).reverse()).join(' ')}" fill="${c}" stroke="var(--ink)" stroke-width=".8"/>`;
      const sy = y(160, 1) - 5;
      return `<rect y="${80}" width="320" height="30" fill="var(--mat)" opacity="${(.45 * (1 - f)).toFixed(2)}"/>` + band(0, 'var(--rx)') + band(1, 'var(--surface)') + band(2, 'var(--lum)')
        + `<g transform="translate(160 ${sy.toFixed(1)})" fill="none" stroke="var(--ink)" stroke-width="1.8"><circle r="6" fill="var(--surface)"/><path d="M-3.5 0 a3.5 3.5 0 1 1 3.5 3.5 a1.8 1.8 0 1 1 -1 -2.5"/></g>`;
    };
    const draw = () => {
      const s = +v.value, t = +T.value, d = s * t * 10, f = Math.min(1, d / 400);
      let h = `<rect y="138" width="320" height="42" fill="var(--rx)" opacity=".45"/><text x="8" y="174" font-size="13" fill="var(--ink)">asthénosphère</text>`, res = 'rien encore';
      if (kind === 'conv') {
        h += slab(0, 160) + slab(160, 160) + layers(f) + arr(14, 30, 1) + arr(306, 30, -1);
        if (d > 0) res = d < 100 ? 'des plis : continue' : 'une chaîne de montagnes';
        if (d >= 100) api.done('mont');
      } else if (kind === 'div') {
        const w = Math.min(110, d / 4);
        h += slab(0, 160 - w / 2) + slab(160 + w / 2, 160 - w / 2) + (d ? `<rect x="${160 - w / 2}" y="124" width="${w}" height="14" fill="var(--ink)" opacity=".75"/><rect x="${160 - w / 2}" y="98" width="${w}" height="26" fill="var(--mat)" opacity=".55"/><path d="M160 178 V128" stroke="var(--bad)" stroke-width="8" stroke-linecap="round"/>` : '') + arr(90, 88, -1) + arr(230, 88, 1);
        if (d > 0) res = d < 200 ? 'une fente : continue' : 'un océan';
        if (d >= 200) api.done('ocean');
      } else {
        const sh = Math.min(50, d / 8);
        h = `<rect y="0" width="320" height="180" fill="var(--env)" opacity=".25"/><line x1="160" y1="0" x2="160" y2="180" stroke="var(--bad)" stroke-width="3"/><path d="M60 ${90 - sh} H160 M160 ${90 + sh} H260" stroke="var(--ink)" stroke-width="6"/><path d="M110 40 v-28 m-7 9 l7 -9 l7 9 M210 140 v28 m-7 -9 l7 9 l7 -9" fill="none" stroke="var(--env-t)" stroke-width="3.5"/><text x="8" y="16" font-size="13" fill="var(--ink)">vu du dessus : une route coupée en deux</text>`;
        if (d > 0) res = 'des séismes';
      }
      g.innerHTML = h;
      root.querySelector('#ty-o').textContent = '= ' + s + ' cm/an';
      root.querySelector('#T-o').textContent = '= ' + t + ' Ma';
      root.querySelector('#dk').textContent = nf(d, 0) + ' km';
      root.querySelector('#rs').textContent = res;
    };
    root.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { root.querySelectorAll('[data-v]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); kind = b.dataset.v; run = false; T.value = 0; draw(); });
    let run = false, x = 0; v.addEventListener('input', draw); T.addEventListener('input', () => { run = false; draw(); }); draw();
    PC.loop(root, dt => { if (!run) return; x += dt * 5; if (x >= 20) { x = 20; run = false; } T.value = x; draw(); });
    root.querySelector('#play').onclick = () => { x = 0; run = true; };
  },
};
})();
