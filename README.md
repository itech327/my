# pc2ac.taalim.men · Physique-chimie 2AC (parcours international)

One static page (no build), served from `site/` (Pages output directory); `tools/` and this README are not published. Each lesson of the programme is a tile of a periodic table; its five electrons are five short sessions: an everyday puzzle (Étincelle), a lab, the FR/AR lexicon, a five-question quiz with an explanation per answer, and a memo. XP, levels, badges and streak stay in the browser (`localStorage`), with no name and no account.

- `index.html`, `assets/app.js` (routes `#/`, `#/l/<id>`, `#/l/<id>/<1-5>`), `assets/app.css`, `assets/fonts.css` + `fonts/` (local, no external resource).
- `site/lessons/s1.js`, `site/lessons/s2.js`: lesson content. `lessons/specs.js`: pinned copies of five Pro lesson specs whose experiments are reused (`python3 tools/import_specs.py` refreshes them); `assets/fikra-spec.js`: pinned copy of the lesson engine that mounts those experiments.
- `sims/sims.js`: simulations written for this site (atmosphere, syringe, fire triangle, reaction at the atom scale, equation balancing, distillation, natural or synthetic sort, molecular models).
- Tests: `python3 tools/check.py [--shots DIR]` walks every lesson through its five sessions in light and dark mode at 390 px (lab missions are met with `tools/solutions.json`); `python3 tools/contrast.py` checks text contrast.

Status (20 Dec 2026): semester 1 complete (8 lessons), semester 2 listed. Not linked from the other taalim.men sites; `noindex`. Access (open or code) not decided. Arabic texts and the programme order need a teacher's review.
