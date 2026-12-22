---
name: bab-mowali-carte
description: Build, test and publish one chapter card of the game « الباب الموالي · La porte suivante » (three doors on Pro lessons, a chest, Fanous voices by Younes) for pro.taalim.men. Use for any new game card, a review card (défi de fin de semestre), relinking a door to a Pro lesson, or a game voice fix.
---

# Carte « الباب الموالي » · La porte suivante

The game lives in `docs/bab-mowali/` on branch `plan/modeles-pro` of `itech327/my`, and is copied to `jeu/` of branch `pro-site` (served at pro.taalim.men behind the Pro code). Read `docs/ETAT.md` first (shared work log), then `docs/bab-mowali/README.md`. 32 cards were live on 22 December 2026; copy one that is close to yours.

A new chapter is **one card file and nothing else**: the engine `bab.js` never changes for a card.

## 1. What a card is

`chapitres/<id>.js` sets `window.BAB_CHAPTER`:

- `id`, `storageKey` (`bab_mowali_<id without dashes>_v1`), `kicker`/`kickerAr`, `levelLabel`/`levelLabelAr`, `courseBase: 'https://pro.taalim.men/lecons/'`, `chestCourse`, `endpoint: 'https://relay.taalim.men/api/bab'`, `sim`, `bonusAt: 70`, `alertMin: 3`.
- `ill`: SVG strings, `viewBox 0 0 320 160`, palette `#9b92dc #6ccdb6 #ffcf5c #f27b60 #e371cb #f2eff9 #aaa3bf #1e1a2b #2f2942`, helper `T(x, y, text, colour, size, bold)`.
- `doors[4]`: three doors, then the chest.
  - Door: `id` = **the Pro lesson slug, with no `url`** (the engine builds the link and adds `?bab=<card>&porte=<n>` so the lesson shows « Retour à la porte »). A lesson that exists only on the public site uses `url`.
  - `title`, `ar`, `ill`, `hook`/`hookAr` (a character states a common mistake, the pupil must decide), `frags` (exactly: `vf` with 3 items, `num` with a positive answer, `qcm` with 3 options), `reveal`/`revealAr`, `cliff`/`cliffAr` (the hook of the next door), `key` (from door 2 on: a recall question on the previous door's answer).
  - Chest: `chest:true`; either a Pro lesson of the next chapter, or `course:false` for a review challenge that joins the three doors in three steps (« Défi du semestre »).
- `audio`: four MP3 paths `audio/<prefix>-bab1|bab2|bab3|sandouq.mp3`.

## 2. Build

1. Pick three Pro lessons that exist in `pro-site/lecons/` (`ls`), read each lesson's `"rule"` block and keep its formulas and numbers. Never invent a rule the lesson does not teach.
2. One story thread, local and plausible for a Moroccan teenager (souk, hammam, oued, riad, camp d'Ifrane). Every prop must be realistic in its setting.
3. Write the card with `tools/mk_card.py` (a Python dict → the JS file; see `examples/svt-1ac-oued.py`), or by hand from a close card.
4. Page: `sed "s/maths-3ac-nombres/<id>/" maths-3ac-nombres.html > <id>.html`.

## 2b. Living scene and bet (lecon-accroche, since 22 December 2026)

Every new card has them; the engine (`bab.js`) supports them and cards without them still work.

- **Motion**: put an engine class on the SVG element that carries the idea: `a-float` (swims, floats), `a-sway`, `a-pulse` (the open question, a flame), `a-blink` (a cross on what disappears), `a-flow` on a line (arrows, a beam), `a-rise` with `d1`/`d2` (bubbles, steam). All stop under « reduce motion ».
- **Two states of the same drawing**: wrap the question marks and what the answer removes in `<g class="scn-pre">`; put what the answer shows (the gauge that drops, ▲▼, ✓, the right value) in `<g class="scn-rev">`. The reveal card shows the drawing with class `rev`: `scn-pre` hidden, `scn-rev` shown.
- **Bet** on each of the three doors: `bet:{q, qAr, o:[[fr, ar], …], cap, capAr}`. Two or three options, one of them the character's mistake. No verdict before the end of the door; `cap` is the one-line explanation under the revealed drawing, and the pupil's bet is recalled there.
- To add these to an existing card: `tools/vivant.py` (`patch(card, scenes, bets)`), see `examples/svt-1ac-oued.py` for a card written with them.
- Check: `python3 tools/scene.py <id>.html --shots DIR` (moves, hidden before, shown after, bet without verdict, nothing moves with reduced motion, 390 px, light and dark). Then look at every drawing in both states side by side: no label on a line, no text over a revealed element.

## 3. Check

- `test/verif-<id>.mjs`: recompute every number independently (answers, keys, traps, chest), check each door id is a Pro slug, positive `num` answers, 3 options per `qcm`. Copy `examples/verif-svt-1ac-oued.mjs`. Compare numbers as numbers (a string in `Math.abs` gives NaN).
- Look at every illustration (render the `ill` strings to PNG): no label over a line, nothing cut at the edge, colours that show the answer only where intended.
- `python3 test/play.py <id>.html`: plays the 4 doors, hints, chest, teacher view, 420 px.
- `python3 test/scene.py <id>.html`: the living scene and the bet (section 2b).

## 4. Voice (Fanous)

Use the `darija-voice` skill. Fanous is always **Younes**, `mode darija`, `delivery radio`, `pace medium`.

- Door 1 starts « أنا فانوس، … » joined to the sentence, and ends « جْمَعْ التّْلاتَة دْ الأَجْزاءْ، وْغادي تْعْرَفْ. ». The chest starts « بْرافو، حَلّيتي التّْلاتَة دْ البيبانْ! ».
- Full tashkeel, numbers in words, decimals with « فاصلة », 9 alone is « تسعود ». No Latin letters: « بي آشْ » for pH, « إيكْسْ » for x.
- Names of animals and objects: the Darija word must mean the same thing (« البلارج » is the stork, not the heron: say « مالك الحزين »).
- If Sada reports the fallback model, stop and do not use the clip.
- Download the WAV with `curl` from `voice.taalim.men/audio/<id>`, then: `ffmpeg -nostdin -i in.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ac 1 -ar 44100 -c:a libmp3lame -b:a 64k -id3v2_version 0 -write_xing 0 tmp.mp3`, then append 0,5 s of silence without re-encoding: `ffmpeg -i "concat:tmp.mp3|sil.mp3" -c copy -id3v2_version 0 -write_xing 0 out.mp3`. Always `-nostdin` in a loop.
- Add each text to `audio/textes-fanous.json`.

## 5. Register and publish

1. `cartes.json`: one entry (`id`, `niveau`, `titre`, `page`, `carte`, `audio`, `lien: jeu/<id>.html?cls=<1|2|3>APIC`, `portes`).
2. `sh outils/copier-vers-pro.sh <pro-site>/jeu`, then one line in `LESSONS` of `pro-site/index.html`, next to the cards of the same subject and level, with `k: 'Jeu'`.
3. `python3 outils/sante.py <pro-site>`: must say « aucun problème ».
4. README line, ETAT line. Commit `plan/modeles-pro` with `[skip ci]`.
5. **Push only after the owner's explicit permission** (« نعم », « انشر »). Send the four MP3s to the owner first. Then check the Cloudflare Pages project `pro`: the production deployment of your commit must be `deploy:success`.
6. Say plainly what was not verified: no human listened to the voices, no teacher reviewed the content, the live page was not opened (it is behind the Pro code).

## Rules

- No pupil names or personal data anywhere; the class code only.
- A lesson is never locked; only the story is.
- A door that points to the public site is relinked as soon as the Pro lesson exists (id = slug, remove `url`, update the test). If another session relinks in `pro-site` directly, copy its change back to `docs/bab-mowali/`, or the next copy restores the old link.
