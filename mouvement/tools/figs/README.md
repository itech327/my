# Figures des leçons gratuites

Une figure par carte « Je me prépare » (3) et par exercice « Je fais seul » (4).

- `maths/`, `pc/`, `svt/` : un fichier par leçon, une expression JS `{ prep: [...], seul: [...] }` (ou une IIFE qui la renvoie) écrite avec `G`, `K` et `P` de `core/fig.js`.
- `python3 inject.py pc/2ac-lumiere …` : recopie le fichier entre `/* FIGS:BEGIN */` et `/* FIGS:END */` dans `lessons/<matière>/<id>.js` (idempotent).
- `node galmk.js /tmp/g.html pc/2ac-lumiere …` puis `python3 galshot.py /tmp/g.html g.png` : galerie rapide pour relire les figures.
- `node dig.js lessons/pc/2ac-lumiere.js` : résumé des questions d’une leçon.

Une figure ne donne jamais la réponse : elle montre la situation et met « ? » à la place du résultat.
