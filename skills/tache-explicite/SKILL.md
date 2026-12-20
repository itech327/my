---
name: tache-explicite
description: Build one « tâche explicite » page for a Moroccan collège lesson (FR + AR, one HTML file) in the explicit-teaching order, from Mots-clés to Je résume, with generated exercises that diagnose errors, then validate it with the task test. Use it to modernise the classic exercise pages.
---

# Tâche explicite · مهمة صريحة

One page = one task of one lesson (« Tâche 1 sur 3 »), for a 1AC, 2AC or 3AC student, about 20 minutes on a phone. It follows explicit teaching: the teacher shows, we do it together, the student does it alone, then a final check without help.

Files (GitHub `itech327/my`, branch `skills`, folder `skills/tache-explicite/`):

- `template/tache-template.html`: the engine, the style and a full valid example (solving a system of two equations, 3AC).
- `examples/maths-3ac-systemes-t1.task.js`: the same example's TASK block alone.
- `tools/build_tache.py`: `new TASK_BLOCK.js OUT.html` builds a page; `sync PAGE.html` refreshes its style and engine.
- `tools/session_test.py SITE_ROOT taches/PAGE.html`: on a checkout of `lessons-site`, checks that the page joins the class session (see below).
- `tools/tache_test.py`: the test every page must pass. It reuses the contrast check of `fikra-lesson/tools/flow_test.py`, so fetch both skills.

Use `fikra-lesson` instead when the lesson needs a live model computed from equations (predict, experiment, rule). The two formats share the same style and the same checks.

## The twelve sections, in order

1. **Mots-clés · كلمات مفتاحية**: flip cards, French term + Arabic + definition + example.
2. **Je me prépare · أستعد**: 2 or 3 warm-up questions on the prerequisites.
3. **La tâche · المهمة**: the task, 3 success criteria « Je réussis si… », the method in 3 or 4 steps.
4. **Je retiens · أتذكر**: 2 or 3 short cards, each with numbered lines and one quick check. Optional: the two-lines graph, a sentence bank to complete.
5. **J'étudie l'exemple · أدرس المثال**: one worked example, steps revealed one at a time, the operation in the margin (« 3 × ① »), numbered and coloured equations. Before key steps, the student predicts; the next step stays locked until he answers or asks « Je ne sais pas, montrer ». Two methods side by side when the programme has two.
6. **Attention · انتبه**: 3 common errors as true/false, each explained.
7. **On essaie ensemble · نجرب معًا**: one system solved in steps A to D, with hints.
8. **Je m'entraîne · أتدرب**: generated exercises in 3 levels, with an optional hint.
9. **Dans la vie · في الحياة**: one Moroccan everyday context (souk, bus, phone plan…).
10. **Je vérifie · أتحقق**: 5 questions, no hint, pass at `pass` correct on the first try (4 / 5).
11. **Défi · تحدٍّ**: one harder question.
12. **Je résume · ألخص**: a checklist ticked by the student's results, the report with a class code only, spaced revision.

## Class session and report

Served by the site, the page loads `/lab/notify-config.js` and `/lab/lab.js` (bridge mode): the same session bar and start window as the subject pages. With a session (no name asked: a random student code and a level), each first try is logged under the chapter `tache-<page>` and the final check is sent once to the teacher as a « series » titled « Tâche · <title> »; the teacher page lists it as its own chapter. Without a session, nothing is sent; « Copier le bilan » still copies a one-line report with the class code only. Opened as a file, the page works without the library. After any change to the engine or to `lab/lab.js`, run `session_test.py` on two pages.

## Scoring rules

- Only first tries without hint count as « du premier coup ». A hint, a wrong try, or « montrer » makes the item assisted.
- A wrong pair (x ; y) always gets a computed check of each equation (« ② : 4x − 2y → 12 ≠ 14 ✗ »), plus the misconception when it matches a known error (inverted couple, sign of y, right side not multiplied).
- No student name anywhere; the report uses a class code (3APIC-2).

## Write the TASK block

Copy the closest example in `examples/` and replace everything. There are two kinds of answers:

- **One number** (most lessons): exercises return `numQ({ expr, ans, traps: [[value, code], …], hint })`. Add `label: 'k'` when the student gives one letter of a formula (√72 = a√2, 2⁵ × 2³ = 2ᵏ); the verdict then shows « k = 8 ». Add `ansText: '3/4'` for an exact fraction, and `irr: 'code'` when the fraction must be irreducible (4/8 for 1/2 is then diagnosed with that code, not accepted). `numQ` drops traps that equal the answer or each other.
- **A pair (x ; y)** for systems: equations are `[a, b, c]` for ax + by = c, or `{ t, f(x, y), r }`; exercises return `pairQ(equations, [x, y], hint)` and the engine adds the classic traps.

Each trap is computed from the wrong method itself (left to right, numerators added, exponents multiplied…), never typed by hand. Every misconception has a short code, a French sentence and an Arabic sentence. Write powers with superscripts (2⁵, 10⁻³) and roots with √: the engine keeps them in order inside Arabic lines.

Examples: priorities, powers of ten, decimals (1AC); fractions (1AC); rationals, powers (2AC); square roots, identities, systems (3AC).

Texts, numbers and examples are original. A teacher's sheet or a blog can inspire the structure; never copy its sentences, exercises or drawings.

## Build and test

```
python3 tools/build_tache.py new my-task.js my-task.html
python3 tools/tache_test.py my-task.html --shots shots/
```

The engine validates the task at load (one right option per question, codes exist, 300 generated exercises per level, each with a numeric answer and at least some diagnosed traps; for systems an integer and unique solution). The test then fails on: a red box or a page error; an answer or a later example step visible before its time; a prediction that does not lock the next step; a known error not explained; a hint that still counts as a first try; a final check that passes below the threshold or fails above it; the graph not reaching secant, parallel and coincident lines; the sentence bank refused; the summary not ticking after a full run; overflow at 420 px; a file over 150 KB; any text under 4.5:1 contrast (3:1 large) in light or dark mode; `light-dark()` in the CSS or a `color-mix()` without a plain fallback (older TV and tablet browsers would lose every colour and frame).

Look at the shots in both modes before delivering. The page scales itself on screens wider than 1200 px (TV, projector).

## Deliver

- Work outside production: pages go to branch `plan/modeles-pro`, folder `docs/taches-explicites/`, commit message with `[skip ci]`. The classic pages of `lessons-site` change only after the owner's explicit « go ».
- Before any push, read `docs/ETAT.md` on `plan/modeles-pro`, stay inside your session's area, and log what you did there.
- Say what was tested, and what was not (teacher review, Darija voice).

## Identité taalim.men

Le template suit l’identité du site : fond `#0d0b14`, surfaces `#161320`, ligne `#2f2942`, texte `#f2eff9`, texte doux `#aaa3bf`, accent maths `#e371cb` (clair : `#c2409f`), réussite `#6ccdb6`, erreur `#f27b60` ; polices Figtree (FR) et Cairo (AR) chargées par `../fonts/fonts.css` ; pas de titres en capitales ni de police à chasse fixe. L’en-tête porte le logo (arc et trois points) vers l’accueil et le lien « ← Toutes les tâches » vers `../taches.html#maths-<année>`. Ne pas changer ces couleurs dans une tâche ; les tests de contraste de `tache_test.py` restent la référence.

## Figures (engine v1.2)

A task without pictures is a task without life: every section gets a drawing computed from the task's own numbers.

- The FIG block gives `G`: `G.svg(w,h,body,{label,small})`, `line seg arrow circle dot rect poly text arc angle right apex at label`. Colours are theme names (`ink soft blue ok bad glow heat card line`); text only `ink soft glow-text heat-text`. Motion: `fx: 'pulse'|'float'|'blink'|'drift'|'appear'|'draw'` (reduced motion is respected).
- Optional `fig` (SVG string or function) on: `keywords[i]`, `target`, `retiens[i]`, `attention[i]`, `ensemble`, mcq questions (`prepare`, `check`), and any generated question (`q.fig` set in `make`). `example.fig(k)` is redrawn after each revealed step (k = steps shown).
- `retiens[i].explore = { title, ar, inputs:[{id,label,min,max,step,value,unit}], handles:[{at(v), move(v,x,y)}], draw(v), say(v), goal:{text,test(v)} }`: a live figure; handles are dragged on the drawing.
- Drawings must be true: compute every point from the values (a 38° angle is drawn at 38°). A figure must never give away the answer in its labels: unknowns show «?».
- To add figures to an existing generated question, wrap `make` after the TASK object: `const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = ...; return q; }`.
- `K` (also in the FIG block) gives ready-made school figures: `K.line` (number line, jumps, `stack` for long chains), `K.balance`, `K.bars`, `K.pie`, `K.area`, `K.plane`, `K.circle`, `K.rtri`, `K.box`, `K.chart`, `K.chips`.
- Lesson figure files live in `examples/figs/LESSON.js` (one file for the 3 tasks, switched on `TASK.meta.tache`); `examples/figs/mk.sh LESSON` appends it to each task block, builds, runs `tache_test` and draws a gallery of every figure with `figshot.py` (look at it before shipping).
- Shared drawing helpers for a lesson go inside the TASK block (example: `examples/figs/angles-lib.js`, used by `maths-1ac-angles-t1..t3`).
- After `sync` on a page published in `lessons-site`, run that site's `tools/build.py`: it recomputes the script hash in the page CSP.
