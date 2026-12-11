// Essai taalim.men : l'alvéole pulmonaire et son capillaire (SVT 3AC), avec le kit Anima.
// node examples/alveole/build.mjs [--light]
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BIO_CSS, blobOf, blobSvg } from "../../kit/blob.mjs";
import { branchPieces, branchSvg } from "../../kit/branch.mjs";
import { fitProjection, figureSvg, iso, pageHtml, pathOf, plateHtml } from "../../kit/iso-kit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const light = process.argv.includes("--light");
const WIDTH = 760;
const HEIGHT = 440;

// --- Valeurs (OpenStax Anatomy & Physiology 2e, 22.4) ---------------------------------
const V = { alvO2: 104, alvCO2: 40, venO2: 40, venCO2: 45, artO2: 100, airO2: 20.9, airCO2: 0.04 };

// --- Géométrie (schématique, unités arbitraires) --------------------------------------
const ring = (c, rx, ry, z, phase = 0, n = 40) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const w = 1 + 0.05 * Math.sin(a * 3 + phase) + 0.03 * Math.cos(a * 5 - phase);
    return [c[0] + Math.cos(a) * rx * w, c[1] + Math.sin(a) * ry * w, z];
  });
// Un sac alvéolaire : trois alvéoles au bout d'une bronchiole.
const alveoli = [
  { c: [0, 0, 6], rx: 30, ry: 26, ph: 0.3, tone: "hi" },
  { c: [-26, 22, 4], rx: 19, ry: 16, ph: 1.4, tone: "mid" },
  { c: [-24, -24, 4], rx: 18, ry: 15, ph: 2.2, tone: "mid" },
];
const bronchiole = [[-96, 2, 7], [-78, 2, 7], [-60, 1, 7], [-40, 0, 7]];
// Capillaire : il arrive à gauche (sang pauvre en O2), longe l'alvéole principale, repart à droite.
const capillary = Array.from({ length: 48 }, (_, i) => {
  const t = i / 47;
  const a = Math.PI * (1.08 - 1.16 * t);
  return [Math.cos(a) * 34 + 2, Math.sin(a) * 30 + 4, 9 + 3 * Math.sin(t * Math.PI)];
});
const inlet = [[-62, 56, 6], [-48, 50, 7], ...capillary.slice(0, 1)];
const outlet = [capillary.at(-1), [52, 46, 8], [78, 58, 7]];
const vessel = [...inlet.slice(0, -1), ...capillary, ...outlet.slice(1)];

const bounds = [...bronchiole, ...vessel, [-44, -40, 0], [-46, 40, 0], [40, -30, 12], [80, 60, 6], [0, 0, 22]];
const P = fitProjection(bounds, WIDTH, HEIGHT, { pad: 50, azimuth: 45, elevation: 30 });
const at = (p) => iso(p, P);

const label = (fr, ar, point, dx, dy, anchor = "start") => {
  const [x, y] = at(point);
  const tx = x + dx;
  const ty = y + dy;
  return `<path class="bio-label-line" d="${pathOf([[x, y], [tx - (anchor === "end" ? -3 : 3), ty + 2]])}"/>`
    + `<text class="bio-label" x="${tx}" y="${ty}" text-anchor="${anchor}">${fr}</text>`
    + `<text class="bio-label-ar" x="${tx}" y="${ty + 12}" text-anchor="${anchor}" direction="rtl">${ar}</text>`;
};

const tube = (points, r, tone) =>
  branchPieces(points, r, P, { maxLength: 14, spacing: 1.6 }).map((piece) => branchSvg(piece, { tone })).join("");

const sacs = alveoli
  .slice()
  .sort((a, b) => a.c[2] - b.c[2])
  .map((a, i) => blobSvg(blobOf(ring(a.c, a.rx, a.ry, a.c[2], a.ph), P, { tone: a.tone, id: `alv-${i}` })))
  .join("");
const inner = blobSvg(blobOf(ring([2, 0, 8], 20, 16, 8, 0.9), P, { tone: "lo", id: "lumen" }));
const vesselPath = pathOf(vessel.map(at));
const capPath = pathOf(capillary.map(at));

const svgBody = [
  tube(bronchiole, 3.6, "mid"),
  sacs,
  inner,
  tube(vessel, 2.8, "lo"),
  `<path id="cap-track" class="track" d="${capPath}"/>`,
  `<path id="vessel-track" class="track" d="${vesselPath}"/>`,
  `<g id="cells"></g><g id="gas"></g>`,
  label("bronchiole", "قصيبة", bronchiole[1], -6, -18, "end"),
  label("alvéole", "حويصلة رئوية", [-24, -36, 4], -6, -16, "end"),
  label("air alvéolaire", "هواء الحويصلة", [4, -6, 8], 70, -70, "start"),
  label("capillaire", "شعيرة دموية", capillary[38], 40, 14, "start"),
  label("sang pauvre en O₂", "دم فقير بـ \u2066O₂\u2069", inlet[0], -4, 18, "end"),
  label("sang riche en O₂", "دم غني بـ \u2066O₂\u2069", outlet.at(-1), 4, 18, "start"),
].join("");

const figure = figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label: "Sac alvéolaire au bout d'une bronchiole, entouré d'un capillaire : le dioxygène passe de l'air alvéolaire au sang, le dioxyde de carbone passe du sang à l'air.",
  body: svgBody,
  className: "alv-figure",
});

const framed = plateHtml({
  fig: "Fig 1 · SVT 3AC",
  title: "Échanges gazeux · التبادلات الغازية",
  hint: "Espace : pause · O₂ / CO₂ : boutons",
  readout: `PO₂ ${V.venO2} mmHg`,
  caption: "Schéma, pas à l'échelle. Les globules rouges traversent le capillaire ; le point suivi indique sa pression partielle en dioxygène.",
  body: `<div class="alv-svg">${figure}</div>
<div class="alv-ctrl" role="group" aria-label="Gaz montré">
<button type="button" data-gas="o2" aria-pressed="true">O₂ · ثنائي الأكسجين</button>
<button type="button" data-gas="co2" aria-pressed="true">CO₂ · ثنائي أكسيد الكربون</button>
<button type="button" class="motion-toggle" aria-pressed="false">Pause · توقف</button>
</div>`,
});

const readers = `<section class="alv-text">
<p><strong>À retenir.</strong> L'air de l'alvéole est riche en dioxygène (PO₂ ≈ ${V.alvO2} mmHg) ; le sang qui arrive en est pauvre (≈ ${V.venO2} mmHg). Le dioxygène passe donc de l'air vers le sang, à travers la paroi très fine de l'alvéole et du capillaire. Le dioxyde de carbone fait le chemin inverse (≈ ${V.venCO2} mmHg dans le sang contre ≈ ${V.alvCO2} mmHg dans l'air). Le sang repart riche en dioxygène (≈ ${V.artO2} mmHg).</p>
<p dir="rtl" lang="ar"><strong>للتذكر.</strong> هواء الحويصلة غني بثنائي الأكسجين، والدم القادم فقير به، فينتقل ثنائي الأكسجين من الهواء إلى الدم عبر جدار رقيق جدا. وينتقل ثنائي أكسيد الكربون في الاتجاه المعاكس، فيغادر الدم غنيا بثنائي الأكسجين.</p>
<p class="appro">APPRO · Les pressions partielles (mmHg) dépassent le programme de 3AC, qui compare la composition de l'air inspiré et expiré.</p>
</section>`;
const sources = `<footer class="bio-sources"><p>Valeurs : air atmosphérique O₂ ${String(V.airO2).replace(".", ",")} % et CO₂ ${String(V.airCO2).replace(".", ",")} % ; air alvéolaire PO₂ ≈ ${V.alvO2} mmHg et PCO₂ ≈ ${V.alvCO2} mmHg ; sang arrivant aux capillaires pulmonaires PO₂ ≈ ${V.venO2} mmHg et PCO₂ ≈ ${V.venCO2} mmHg ; sang des veines pulmonaires PO₂ ≈ ${V.artO2} mmHg (<a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange">OpenStax, Anatomy and Physiology 2e, 22.4 Gas Exchange</a>). L'équilibre le long du capillaire est dessiné de façon schématique.</p><p>Figure éducative, réalisée avec le kit Anima (MIT).</p></footer>`;

const script = `
const V = ${JSON.stringify(V)};
const fig = document.querySelector(".alv-figure");
const cap = fig.querySelector("#cap-track");
const ves = fig.querySelector("#vessel-track");
const cells = fig.querySelector("#cells");
const gas = fig.querySelector("#gas");
const readout = document.querySelector("[data-readout]");
const toggle = document.querySelector(".motion-toggle");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const NS = "http://www.w3.org/2000/svg";
const L = ves.getTotalLength(), LC = cap.getTotalLength();
const capStart = (() => { // position du début du capillaire sur le vaisseau entier
  const p = cap.getPointAtLength(0); let best = 0, bd = 1e9;
  for (let s = 0; s <= L; s += 0.5) { const q = ves.getPointAtLength(s); const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = s; } }
  return best; })();
// Modèle : PO2 du sang en fonction de la fraction u du capillaire parcourue (0 → 1).
const po2 = (u) => u <= 0 ? V.venO2 : V.artO2 - (V.artO2 - V.venO2) * Math.exp(-6 * Math.min(1, u));
const pco2 = (u) => u <= 0 ? V.venCO2 : V.alvCO2 + (V.venCO2 - V.alvCO2) * Math.exp(-6 * Math.min(1, u));
const mix = (u) => { const k = (po2(u) - V.venO2) / (V.artO2 - V.venO2); return \`color-mix(in srgb, var(--anatomy-red) \${Math.round(k * 100)}%, var(--anatomy-blue))\`; };
const N = 9, cellEls = [];
for (let i = 0; i < N; i++) { const e = document.createElementNS(NS, "ellipse"); e.setAttribute("rx", 4.2); e.setAttribute("ry", 2.6); e.setAttribute("class", "rbc" + (i === 3 ? " tracked" : "")); cells.appendChild(e); cellEls.push(e); }
const centre = (() => { const b = fig.querySelector("#lumen") || fig; const r = b.getBBox(); return [r.x + r.width / 2, r.y + r.height / 2]; })();
const parts = [];
for (let i = 0; i < 14; i++) { const e = document.createElementNS(NS, "circle"); const o2 = i % 2 === 0; e.setAttribute("r", o2 ? 2.1 : 1.8); e.setAttribute("class", o2 ? "gas o2" : "gas co2"); gas.appendChild(e); parts.push({ e, o2, seed: i / 14 }); }
let show = { o2: true, co2: true }, playing = !reduce.matches, frame = 0, visible = true, t0 = performance.now();
const period = 9000;
const draw = (now) => {
  const t = ((now - t0) % period) / period;
  cellEls.forEach((e, i) => {
    const s = ((t + i / N) % 1) * L; const p = ves.getPointAtLength(s);
    const u = (s - capStart) / LC;
    e.setAttribute("cx", p.x); e.setAttribute("cy", p.y); e.style.fill = mix(u);
    if (i === 3) readout.textContent = "PO₂ " + Math.round(po2(u)) + " mmHg · PCO₂ " + Math.round(pco2(u)) + " mmHg";
  });
  parts.forEach((g) => {
    const k = (t * 3 + g.seed) % 1; const q = cap.getPointAtLength(((g.seed * 7.3) % 1) * LC * 0.85);
    const [a, b] = g.o2 ? [centre, [q.x, q.y]] : [[q.x, q.y], centre];
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    g.e.setAttribute("cx", a[0] + (b[0] - a[0]) * e); g.e.setAttribute("cy", a[1] + (b[1] - a[1]) * e);
    g.e.style.opacity = (g.o2 ? show.o2 : show.co2) ? Math.sin(Math.PI * k).toFixed(2) : 0;
  });
};
const loop = (now) => { frame = 0; if (!playing || !visible) return; draw(now); frame = requestAnimationFrame(loop); };
const start = () => { if (playing && visible && !frame) frame = requestAnimationFrame(loop); };
const stop = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
document.querySelectorAll("[data-gas]").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.gas; show[k] = !show[k]; b.setAttribute("aria-pressed", show[k]); if (!playing) draw(performance.now()); }));
toggle.addEventListener("click", () => { playing = !playing; toggle.setAttribute("aria-pressed", !playing); toggle.textContent = playing ? "Pause · توقف" : "Lecture · تشغيل"; playing ? start() : stop(); });
document.addEventListener("keydown", (e) => { if (e.code !== "Space" || e.target.closest("button,a,input")) return; e.preventDefault(); toggle.click(); });
new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(fig);
draw(t0 + period * 0.42);
if (reduce.matches) { playing = false; toggle.textContent = "Lecture · تشغيل"; } else start();
`;

const style = `
.alv-figure .bio-blob-base{fill:var(--anatomy-shade-2)}
.alv-figure .bio-blob-shade{fill:var(--anatomy-shade-0);opacity:.6}
.alv-figure .bio-blob-highlight{fill:var(--anatomy-top);opacity:.66}
.alv-figure .bio-label{fill:var(--anatomy-text);font:9px var(--anatomy-mono);letter-spacing:.015em}
.alv-figure .bio-label-ar{fill:var(--anatomy-muted);font:10px "Noto Naskh Arabic","Geeza Pro",Tahoma,serif}
.alv-figure .bio-label-line{fill:none;stroke:var(--anatomy-faint);stroke-width:.65}
.alv-figure .vessel-wall{fill:none;stroke:var(--anatomy-mid);stroke-width:9;stroke-linecap:round;stroke-linejoin:round}
.alv-figure .vessel-blood{fill:none;stroke:var(--anatomy-paper);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.alv-figure .track{fill:none;stroke:none}
.alv-figure .rbc{stroke:var(--anatomy-paper);stroke-width:.6}
.alv-figure .rbc.tracked{stroke:var(--anatomy-lit);stroke-width:1.2}
.alv-figure .gas.o2{fill:var(--anatomy-red)}
.alv-figure .gas.co2{fill:var(--anatomy-dot)}
.alv-ctrl{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:8px}
.alv-ctrl button{border:1px solid var(--anatomy-faint);background:transparent;color:var(--anatomy-text);font:13px ui-sans-serif,system-ui,"Noto Naskh Arabic",Tahoma,sans-serif;padding:8px 10px;min-height:44px;cursor:pointer}
.alv-ctrl button[aria-pressed="false"][data-gas]{opacity:.45}
.alv-ctrl button:focus-visible{outline:2px solid var(--anatomy-lit);outline-offset:3px}
.alv-text,.bio-sources{max-width:760px;margin:14px auto;color:var(--anatomy-muted);font-size:13px;line-height:1.7}
.alv-text strong{color:var(--anatomy-strong)}
.alv-text [lang=ar]{font-family:"Noto Naskh Arabic","Geeza Pro",Tahoma,serif;font-size:15px}
.alv-text .appro{font-size:12px}
.bio-sources a{color:var(--anatomy-text);text-underline-offset:2px}
.iso-plate-corner{font-family:ui-sans-serif,system-ui,"Noto Naskh Arabic",Tahoma,sans-serif!important;letter-spacing:0!important}
@media (max-width:480px){.iso-page{width:calc(100% - 16px)!important;margin:16px auto}}
`;

let html = pageHtml({
  title: "Échanges gazeux dans l'alvéole | taalim.men · essai Anima",
  theme: light ? "light" : "dark",
  width: WIDTH + 40,
  body: `<style>${BIO_CSS}${style}</style>${framed}${readers}${sources}`,
  script,
});
html = html.replace('<html lang="en">', '<html lang="fr">');
const filename = light ? "alveole-light.html" : "alveole.html";
writeFileSync(join(HERE, filename), html);
console.log(`wrote examples/alveole/${filename}`);
