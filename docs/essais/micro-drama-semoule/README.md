# Essai : micro-drama « السميد والدينامومتر » (12 déc. 2026)

**Statut : essai, non publié.** Compétences utilisées : `micro-drama-pro` (fiche, accroches, vérificateur), `darija-voice` (texte), voix Sada, `sound-effects` (bibliothèque CC0 et règles de mixage).

## L'épisode (46 s, 1080×1920, 30 i/s) — version 2, plausible
Version 1 abandonnée (12 déc.) : un dynamomètre de labo 0–500 N et un sac de 25 kg dans une épicerie n'étaient pas crédibles (avis du propriétaire).

Hind a emprunté au professeur un dynamomètre à ressort 0–20 N « pour mesurer à la maison ». À l'épicerie, elle y accroche son sachet de semoule « 1 kg » : l'aiguille indique 9,8. Si Larbi plaisante (« neuf kilos pour le prix d'un ? »), sa balance affiche 1,000 kg. Hind essaie un paquet de thé de 500 g : 4,9. Elle remarque le « N » en haut de la graduation : newton, pas kilo. 1 × 9,8 = 9,8 et 0,5 × 9,8 = 4,9 : les deux appareils ont raison. Fin suspendue : « Et sur la Lune ? », renvoi à la leçon Pro « La masse et le poids » (3AC).

- Personnages hors champ, objets dessinés en code (pas de visage, pas de vidéo générée, aucun coût).
- 10 répliques en darija (Nour pour Hind, Younes pour Si Larbi), 71 mots, 1,54 mot/s.
- Indices plantés : le « N » en haut de la graduation dès la 1re image (récolté à 29,4 s) ; le thé sur le comptoir dès 4,6 s (récolté à 20,8 s).
- `episode.py check` : 0 erreur, 0 alerte (durées réelles des voix).

## Son
- Pas de musique. 21 repères, 17 sons, tous CC0 (Freesound, Kenney) selon le manifeste de la compétence. Effets baissés de 6 dB sous les voix.
- Mesuré sur `episode.mp4` : −16,2 LUFS, crête vraie −5,0 dBFS (stéréo et mono).
- **Licences non revérifiées en ligne aujourd'hui** : à faire avant toute publication (pages Freesound de chaque son, voir `SOUND.md`).
- Le script `sound_pass.py` de la compétence exige une musique et plante sur un silence ; `mix.py` applique ses règles à la main (whoosh 2 images en avance, riser qui finit sur le choc, voix > effets).

## Refaire
`python3 make_episode.py` (durées réelles depuis `wav/`), `python3 render.py stills 1 16.5` ou `python3 render.py frames`, puis `ffmpeg -framerate 30 -i frames/%05d.jpg -c:v libx264 -crf 20 -pix_fmt yuv420p silent.mp4`, puis `mix.py` (venv avec numpy et soundfile).

## À faire avant publication
Écoute humaine complète ; avis d'un professeur ; vérification des licences ; mention « contenu généré par IA » selon la plateforme ; accord explicite sur le fichier, le texte, le compte et la date.
