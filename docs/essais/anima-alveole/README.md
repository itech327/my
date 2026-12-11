# Essai : la compétence Anima sur une figure SVT 3AC (11 déc. 2026)

**Statut : essai, non publié, pas dans `pro-site`.**

- Compétence : [Garinmckayl/anima](https://github.com/Garinmckayl/anima) (MIT, commit `ae5e5f9` du 30 nov. 2026). Lue avant usage : ses scripts n'appellent que Chrome en local (port de débogage), aucun service extérieur. Exécutée dans la session avec l'accord du propriétaire.
- Figure : sac alvéolaire au bout d'une bronchiole, capillaire autour ; globules rouges qui passent du bleu au rouge, O₂ et CO₂ qui traversent ; boutons O₂ / CO₂ / pause ; lecture PO₂ et PCO₂ du globule suivi.
- Valeurs : OpenStax Anatomy & Physiology 2e, 22.4 (PO₂ alvéolaire ≈ 104, sang arrivant 40, sang repartant 100 mmHg ; PCO₂ 40 / 45 mmHg ; air 20,9 % O₂, 0,04 % CO₂). Les mmHg sont marqués APPRO.
- Fichiers : `build.mjs` (à placer dans `examples/alveole/` du dépôt Anima, puis `node examples/alveole/build.mjs [--light]`), `alveole.html` (sombre), `alveole-light.html` (clair). 77 Ko chacun, sans dépendance extérieure.

## Ce que montre l'essai

- **Bien :** page autonome légère, style dessin isométrique sobre, modèle unique qui pilote l'animation et la lecture, mouvement réduit respecté, sources affichées, thèmes clair et sombre.
- **Limites pour taalim.men :**
  - rien pour l'arabe : polices monospace qui cassent les lettres arabes, pas de RTL, pas de bascule FR/AR comme dans nos leçons ; il a fallu des correctifs à la main ;
  - pensé pour l'ordinateur : à 390 px les étiquettes (9 px) deviennent illisibles et l'exemple « neuron » déborde (412 px) ;
  - pas de prédiction, pas d'exercices, pas de bilan : c'est une illustration, pas une leçon en 7 moments ;
  - le vrai niveau de finition Anima (audits de géométrie, contrôle des traits, gros plans 4×) demande 30 à 90 min par figure selon la compétence elle-même ; cet essai n'a pas fait ces audits.
- **Usage possible :** une figure Anima comme moment 3 (expérience) d'une leçon `fikra`, ou comme illustration d'en-tête, après adaptation arabe et mobile. Pas comme remplacement de nos leçons.
