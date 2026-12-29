// Fiche de relecture pour les enseignants, générée depuis les cartes (node outils/fiche-revue.mjs > fiche.html).
// Toutes les cartes de cartes.json + le prototype PC 1AC. Textes FR et AR, réponses, voix de Fanous, case de remarques.
import fs from 'fs';
const dir = new URL('../', import.meta.url);
const inv = JSON.parse(fs.readFileSync(new URL('cartes.json', dir), 'utf8'));
const voix = JSON.parse(fs.readFileSync(new URL('audio/textes-fanous.json', dir), 'utf8'));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let AR = {};
const load = (f) => { global.window = {}; eval(fs.readFileSync(new URL(f, dir), 'utf8')); window.BAB_CHAPTER.__ar = window.BAB_AR || {}; return window.BAB_CHAPTER; };
// Arabe d’une ligne, sous le français ; « réécrit » marque les phrases reformulées le 29 décembre.
const REECRIT = new Set(['Pour appliquer Thalès, les droites (MN) et (BC) peuvent se couper.', 'Avec des appareils neufs, on peut enlever le fusible.', 'L’ombre portée est la partie sombre de la balle elle-même.', 'Seul le fer réagit avec le dioxygène de l’air ; l’aluminium, jamais.', 'Pour être un vertébré, un animal doit avoir des pattes.', 'Tout le dioxygène de l’air inspiré reste dans le corps.']);
const a = (fr) => (REECRIT.has(fr) ? ' <span class="r">réécrit</span>' : '') + (AR[fr] ? `<br><span dir="rtl" lang="ar" class="t">${esc(AR[fr])}</span>` : '');
const al = (l) => l.map((x) => esc(x) + (AR[x] ? ` <span dir="rtl" lang="ar">(${esc(AR[x])})</span>` : '')).join(' · ');
const cartes = inv.cartes.map((c) => ({ c, C: load(c.carte), audio: c.audio }))
  .concat([{ c: { niveau: 'PC 1AC', titre: 'Matière et environnement (prototype, hors Pro)' }, C: load('chapitres/pc-1ac-matiere.js'), audio: ['audio/bab1.mp3', 'audio/bab2.mp3', 'audio/bab3.mp3', 'audio/sandouq.mp3'], proto: true }]);
const cle = (a) => { const k = a.split('/').pop().replace('.mp3', ''); return voix[k] ?? voix['pc1ac-' + k] ?? ''; };
const NOTE = '<td class="n"></td>';
function frag(f) {
  if (f.t === 'vf') return f.items.map((i) => `<tr><td>${esc(f.title)} · vrai/faux</td><td>${esc(i.s)}${a(i.s)}</td><td><b>${i.v ? 'Vrai' : 'Faux'}</b> — ${esc(i.h)}${a(i.h)}</td>${NOTE}</tr>`).join('');
  if (f.t === 'qcm') return `<tr><td>${esc(f.title)} · choix</td><td>${esc(f.q)}${a(f.q)}<br><small>${al(f.o)}</small></td><td><b>${esc(f.o[f.a])}</b> — ${esc(f.h)}${a(f.h)}</td>${NOTE}</tr>`;
  if (f.t === 'num') return `<tr><td>${esc(f.title)} · calcul</td><td>${esc(f.q)}${a(f.q)}</td><td><b>${String(f.ans).replace('.', ',')} ${esc(f.unit)}</b> — ${esc(f.h)}${a(f.h)}</td>${NOTE}</tr>`;
  if (f.t === 'order') return `<tr><td>${esc(f.title)} · ordre</td><td>${esc(f.q)}${a(f.q)}</td><td><b>${f.items.map(esc).join(' → ')}</b> — ${esc(f.h)}${a(f.h)}<br><small>${al(f.items)}</small></td>${NOTE}</tr>`;
  if (f.t === 'sort') return `<tr><td>${esc(f.title)} · tri</td><td>${esc(f.q)}${a(f.q)}</td><td><b>${f.items.map((i) => esc(i[0]) + ' : ' + esc(f.bins[i[1]])).join(' · ')}</b> — ${esc(f.h)}${a(f.h)}<br><small>${al(f.items.map((i) => i[0]).concat(f.bins))}</small></td>${NOTE}</tr>`;
  return '';
}
let n = 0;
const body = cartes.map(({ c, C, audio, proto }) => {
  AR = C.__ar;
  const portes = C.doors.map((d, i) => {
    n++;
    const lien = d.url || (C.courseBase + d.id);
    const rows = [];
    if (d.key) rows.push(`<tr><td>Mot de passe</td><td>${esc(d.key.q)}${a(d.key.q)}<br><small>${al(d.key.o)}</small></td><td><b>${esc(d.key.o[d.key.a])}</b> — ${esc(d.key.h)}${a(d.key.h)}</td>${NOTE}</tr>`);
    rows.push(`<tr><td>Énigme</td><td>${esc(d.hook)}</td><td dir="rtl" lang="ar">${esc(d.hookAr)}</td>${NOTE}</tr>`);
    rows.push(`<tr><td>Fanous (darija)</td><td colspan="2" dir="rtl" lang="ar">${esc(cle(audio[i]))}</td>${NOTE}</tr>`);
    (d.frags || []).forEach((f) => rows.push(frag(f)));
    if (d.reveal) rows.push(`<tr><td>Révélation</td><td>${esc(d.reveal)}</td><td dir="rtl" lang="ar">${esc(d.revealAr)}</td>${NOTE}</tr>`);
    if (d.cliff) rows.push(`<tr><td>Énigme suivante</td><td>${esc(d.cliff)}</td><td dir="rtl" lang="ar">${esc(d.cliffAr)}</td>${NOTE}</tr>`);
    return `<h3>${d.chest ? 'Coffre' : 'Porte ' + (i + 1)} · ${esc(d.title)} <span dir="rtl" lang="ar">${esc(d.ar)}</span></h3><p class="l">${proto ? esc(lien) : d.course === false ? 'Sans leçon (défi régional)' : (d.url ? 'Site public : ' : 'Leçon Pro : ') + esc(lien)}</p>
<table><thead><tr><th>Moment</th><th>Texte</th><th>Réponse / arabe</th><th>Remarques</th></tr></thead><tbody>${rows.join('')}</tbody></table>`;
  }).join('');
  return `<section><h2>${esc(c.niveau)} · ${esc(c.titre)}</h2>${portes}</section>`;
}).join('');
const date = new Date().toISOString().slice(0, 10);
process.stdout.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Relecture du jeu · الباب الموالي</title>
<meta name="claude:search" content="Fiche de relecture pour enseignants du jeu éducatif « La porte suivante ». Pour chaque carte et chaque porte : énigme, textes français et traduction arabe, réponses, voix darija et colonne de remarques. Tableaux sobres à imprimer, comme un cahier de correction.">
<style>
/* VOICE: fiche de relecture sobre, à imprimer
   IDEA: un cahier de correction, une table par porte
   PICTURE: les tables elles-mêmes, colonne remarques vide
   COLOUR and TYPE: noir sur blanc, accent violet discret; Figtree/Cairo système
   LAYOUT: une colonne, sections par carte */
:root{color-scheme:light dark;--bg:light-dark(#fff,#0d0b14);--ink:light-dark(#1d1830,#f2eff9);--soft:light-dark(#5b5570,#aaa3bf);--line:light-dark(#ddd6c6,#2f2942);--acc:light-dark(#6a5fc4,#9b92dc)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0 auto;max-width:1100px;padding:18px 14px 50px;background:var(--bg);color:var(--ink);font:15px/1.55 Figtree,"Segoe UI",system-ui,sans-serif;overflow-x:clip}
h1{font-size:30px;line-height:1.1;margin:6px 0}h2{font-size:22px;color:var(--acc);margin:34px 0 4px;border-bottom:2px solid var(--acc);padding-bottom:4px}h3{font-size:16.5px;margin:18px 0 2px}
[lang=ar]{font-family:Cairo,"Segoe UI",Tahoma,sans-serif}.l,.s{color:var(--soft);font-size:13.5px;margin:0 0 6px;overflow-wrap:anywhere}
table{width:100%;border-collapse:collapse;margin:4px 0 8px;font-size:14px}th,td{border:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:start}th{background:light-dark(#f4f1ea,#161320);font-size:13px}
td:first-child{width:14%;color:var(--soft);font-size:13px}td.n{width:18%}small{color:var(--soft)}.t{display:block;color:var(--soft);text-align:right}.r{background:light-dark(#fff1bf,#4a3d10);border-radius:4px;padding:0 5px;font-size:12px}.p{border:1px solid var(--acc);border-radius:10px;padding:8px 10px 8px 28px}
@media(max-width:700px){table,thead,tbody,tr,td,th{display:block;width:100%!important}thead{display:none}tr{border:1px solid var(--line);margin:6px 0}td{border:0;border-bottom:1px dashed var(--line)}td.n{min-height:34px}td.n::before{content:"Remarques :";color:var(--soft);font-size:12px}}
@media print{body{max-width:none;font-size:11pt}h2{break-before:page}table{break-inside:auto}tr{break-inside:avoid}}
</style></head><body>
<h1>Relecture du jeu « La porte suivante » · الباب الموالي</h1>
<p class="s">${cartes.length} cartes (dont le prototype 1AC), ${n} portes et coffres. Générée le ${date} depuis les cartes du dépôt (outils/fiche-revue.mjs). Pour chaque porte : l’énigme, la voix de Fanous en darija, les trois parties avec leurs réponses, la révélation et l’énigme suivante. Notez dans la colonne « Remarques » toute erreur scientifique, formulation arabe à revoir ou mot mal prononcé par la voix.</p>
<h2>À vérifier en priorité</h2><ul class="p"><li>PC 2AC · Laboratoire : la voix dit 230 V et 325 V. Vérifier Ueff = Umax ÷ √2 et ces valeurs.</li><li>PC 2AC · Laboratoire : réfraction avec le modèle simplifié r = i ÷ n, au lieu de sin i = n sin r. À garder ou à remplacer.</li><li>Arabe des parties : questions, affirmations, options et indices ont maintenant leur traduction, affichée sous le français. Elle est à relire ligne par ligne.</li><li>Six affirmations fausses sont reformulées sans double négation (marque « réécrit »), et treize indices qui répétaient la règle ont été réécrits.</li></ul>
${body}
<h2>Questions générales</h2><table><tbody>
<tr><td>Niveau</td><td>Les énigmes sont-elles à la portée des élèves du niveau indiqué ?</td>${NOTE}</tr>
<tr><td>Arabe</td><td>Les traductions arabes et les termes scientifiques sont-ils justes ?</td>${NOTE}</tr>
<tr><td>Voix</td><td>La darija de Fanous est-elle naturelle et bien prononcée (lettres, voyelles) ?</td>${NOTE}</tr>
<tr><td>Classe</td><td>Comment utiliseriez-vous le jeu en classe ou à la maison ?</td>${NOTE}</tr>
</tbody></table></body></html>`);
