/* svt2ac · art: hook scene (class rev after the answer) and mémo model */
(() => {
const PC = window.PC2AC;
const amm = (x, y) => `<g transform="translate(${x} ${y})" class="scn-amm"><circle r="13"/><path d="M-8 0 a8 8 0 1 1 8 8 a4.5 4.5 0 1 1 -4.5 -4.5 a2 2 0 1 1 2 2"/></g>`;
const hook = `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une montagne de l’Atlas et, dans sa roche, une coquille">
  <circle cx="306" cy="40" r="18" class="scn-sun"/>
  <g class="scn-drift"><ellipse cx="66" cy="42" rx="34" ry="9" class="scn-cloud"/><ellipse cx="94" cy="36" rx="22" ry="9" class="scn-cloud"/></g>
  <path d="M0 220 L0 180 L80 120 L120 140 L186 52 L232 108 L268 90 L360 170 V220 Z" class="scn-mnt"/>
  <path d="M168 76 L186 52 L204 76 L195 72 L188 80 L180 71 Z" class="scn-snow"/>
  <path d="M112 152 Q186 92 262 150 M92 178 Q186 122 290 178" class="scn-strata"/>
  <g class="scn-pulse">${amm(186, 128)}</g>
  <g class="scn-rev">
    <g class="scn-push"><path d="M12 204 h52 m-10 -8 l10 8 l-10 8" class="scn-arr"/></g>
    <g class="scn-push2"><path d="M348 204 h-52 m10 -8 l-10 8 l10 8" class="scn-arr"/></g>
    <path d="M186 186 V152 m-7 9 l7 -9 l7 9" class="scn-arr scn-up"/>
  </g>
</svg>`;
const memo = `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Deux plaques : écartement à gauche, rapprochement à droite">
  <rect x="10" y="50" width="70" height="26" class="scn-pl"/><rect x="110" y="50" width="70" height="26" class="scn-pl"/><path d="M95 92 V54" class="scn-mag"/>
  <path d="M60 36 H22 m9 -7 l-9 7 l9 7 M130 36 h38 m-9 -7 l9 7 l-9 7" class="scn-arr"/>
  <path d="M200 76 L240 70 L268 30 L290 62 L304 48 L350 76 Z" class="scn-mnt"/>
  <path d="M208 98 h44 m-9 -7 l9 7 l-9 7 M342 98 h-44 m9 -7 l-9 7 l9 7" class="scn-arr"/>
</svg>`;
PC.attachArt = () => { const l = PC.lessons.find(x => x.id === 'tectonique'); l.hook.svg = hook; l.memo.svg = memo;
  l.hook.rev = { fr: 'La poussée des deux plaques a plissé les couches et les a soulevées, coquille comprise.', ar: 'دفعُ الصفيحتين طوى الطبقات ورفعها، ومعها القوقعة.' }; };
})();
