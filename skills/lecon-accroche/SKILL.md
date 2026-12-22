---
name: lecon-accroche
description: Build the opening of a lesson so a teenager wants the answer (animated two-state scene, one surprising sentence, a bet before the explanation), then a lesson in short sessions. Use for any new interactive lesson or app (maths, PC, SVT), or when a page is said to have no pictures, no life or no hook.
---

# Leçon accroche · الخطّاف أولاً

The method of pc2ac.taalim.men (15 lessons, physique-chimie 2AC). It was written after the owner rejected, twice, pages that were correct but flat: «دروس بلا صور و نماذج متحركة هي دروس بلا روح» and «أين الخطاف؟».

## Order of the opening screen

Keep this order; on a phone the pupil must see the scene first, without scrolling.

1. **Scene**: an animated SVG of a real, local situation (a Moroccan kitchen, the souk, the road to a summit). It moves before any click.
2. **Small title.**
3. **One surprising sentence**, large, FR then AR. It is the hook: a number or a contradiction the pupil did not expect («Ta chambre contient environ 60 kg d'air»). Compute every number; a wrong one destroys trust. A calm description of the situation is not a hook.
4. Two or three lines of context.
5. **« Ton estimation · تخمينك »** (never « رهان » / « pari » : owner's rule), then a sharp question with 2 or 3 options.
6. After the click, the **same scene** shows why (second state), with a short FR + AR caption. Before the click nothing in the picture gives the answer away. Do not print « juste / faux » here: it is a bet, the lesson settles it.

Then short sessions: manipulate (a live model computed from the equations) **before** the text cards, words FR/AR, mini-quiz with an explanation for every right answer, summary with a small moving model.

## The scene

- One inline `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="…">`, drawn for this lesson. No image files, no emoji as pictures.
- Parts that only appear after the answer go in `<g class="scn-rev">`; the click adds `rev` to the `svg`.
- Colours from CSS variables, so light and dark both work.
- `prefers-reduced-motion`: no animation, and the revealed state is still complete and readable.
- In Arabic text, wrap numbers with units in `<bdi dir="ltr">` (otherwise « 1,2 g » shows as « g 1,2 »).
- Teenagers mock anything childish: no mascots, no faces on objects.

Start from `template/accroche.html` (one self-contained file that passes the check). Real examples: branch `pc2ac-site`, `site/lessons/hooks.js` (15 sentences), `art-s1.js`, `art-s2.js` (scenes), `site/assets/art.css`.

## Check before delivering

```
python3 tools/check_accroche.py PAGE_OR_URL [--shots DIR]
```

It opens the page at 390 px in light and dark and fails if the scene is missing, does not move, reveals before the click, does not reveal after it, overflows, or if reduced motion still animates. Selectors are options (`--scene`, `--option`, `--caption`). Then look at the screenshots: the check cannot tell whether the hook is surprising or the drawing clear.

After a deploy, a phone can keep old files for hours (Cloudflare served 4 h): version every asset URL (`?v=DATE`) and change it each time.

## Publishing

Work branches only. Never `lessons-site`, `mouvement` or `pro-site` without the owner's «go». Arabic and science still need a teacher.
