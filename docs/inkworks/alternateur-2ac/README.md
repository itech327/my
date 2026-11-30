# Alternateur 2AC · pilote inkworks (FR + AR)

Page 3D « comment ça marche » pour le cours PC 2AC sur le courant alternatif : un aimant tourne devant une bobine, la tension change de signe à chaque demi-tour, une lampe s'allume dans les deux sens. Fait avec la compétence `inkworks` (branche `skills`), **hors production**.

**Ouvrir :** `python3 serve.py 9081`, puis
- `http://localhost:9081/?m=alternateur&lang=fr&layout=sheet` (planche complète) ou `&layout=figure` (carte seule)
- `http://localhost:9081/?m=alternateur&lang=ar&layout=sheet`

**Ce que la page montre (une seule variable : l'angle du rotor θ)**
- flux dans la bobine = cos θ ; tension u = 311 × sin θ (valeur maximale du secteur) ;
- fréquence f = tours par minute ÷ 60, période T = 1 ÷ f : à 3000 tr/min on lit 50 Hz et 20 ms ;
- deux alternances (positive de 0° à 180°, négative de 180° à 360°) : une couleur par signe.

**Modifications du kit dans ce dossier** (la compétence elle-même n'est pas touchée) :
- `js/sheet.js` : dictionnaire d'interface optionnel `mech.ui` (français et arabe) pour les boutons, le cartouche et le ralenti ; option `plot.noYNumbers` pour cacher les graduations numériques de l'axe vertical.
- `js/mechanisms/alternateur.js` : mécanisme, textes FR/AR, mise en page de l'arabe (sens d'écriture, chiffres isolés).

**Testé :** `tools/smoke.py --browser chromium` : tous les contrôles passent (lecture, pas à pas, curseur de vitesse, boutons de ralenti, couches, légendes, orbite) en planche et en carte, à trois tailles, en FR et en AR. Seule alerte : la police Google Fonts n'a pas pu se charger dans l'environnement (réseau bloqué), sans effet sur le modèle. Captures : `apercu-fr.png`, `apercu-ar.png`.

**Police arabe (30 nov, choix du propriétaire) :** Noto Naskh Arabic, chargée depuis Google Fonts dans `index.html`, comme les leçons « Le concept en main ». En arabe, l'espacement des lettres et les capitales du kit sont désactivés (ils cassent la liaison des lettres), et la taille et l'interligne des paragraphes sont ajustés. Le rendu avec la vraie police n'a pas pu être vu dans l'environnement de travail (réseau bloqué) : à vérifier sur un appareil. Sous 740 px de hauteur, la ligne « période T » est masquée volontairement (règle CSS), ce n'est pas une coupure.

**Pas testé :** relecture par un professeur (le modèle est simplifié : une paire de pôles, bobine unique, sens de la tension par convention) ; rendu avec les vraies polices Geist et Instrument Serif ; affichage sur un vrai téléphone ; son.

**Limites :** la page n'a ni exercices générés ni mesure du travail de l'élève : elle complète le cours (le pendant interactif de la page « oscilloscope »), elle ne le remplace pas. Les textes arabes et français n'ont pas été relus par un enseignant.
