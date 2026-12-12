# Essai : micro-drama « السميد والدينامومتر » (12 déc. 2026)

**Statut : essai, non publié.** Compétences utilisées : `micro-drama-pro` (fiche, accroches, vérificateur), `darija-voice` (texte), voix Sada, `sound-effects` (bibliothèque CC0 et règles de mixage).

## L'épisode (46 s, 1080×1920, 30 i/s)
Hind accroche un sac de semoule « 25 kg » au dynamomètre du labo : l'écran affiche 245 N. Elle accuse le vendeur, Si Larbi. Sa balance affiche 25,0 kg. Hind essaie 1 kg de sucre : 9,8 N. Elle remarque le « N » : newton, pas kilo. 25 × 9,8 = 245 : les deux appareils ont raison. Fin suspendue : « Et sur la Lune ? », avec renvoi à la leçon Pro « La masse et le poids » (3AC), qui traite la Lune.

- Personnages hors champ, seulement des objets dessinés en code (pas de visage, pas de vidéo générée, aucun coût).
- 10 répliques en darija (Nour pour Hind, Younes pour Si Larbi), 68 mots, 1,48 mot/s.
- Indices plantés : le « N » à l'écran dès la 1re image (récolté à 29,4 s) ; le sucre sur le comptoir dès 4,6 s (récolté à 20,8 s).
- `episode.py check` : 0 erreur, 0 alerte (avec les durées réelles des voix).

## Son
- Pas de musique. 21 repères, 17 sons, tous CC0 (Freesound, Kenney) selon le manifeste de la compétence. Effets baissés de 6 dB sous les voix.
- Mesuré sur `episode.mp4` : −16,1 LUFS, crête vraie −5,0 dBFS (stéréo et mono).
- **Licences non revérifiées en ligne aujourd'hui** : à faire avant toute publication (pages Freesound de chaque son, voir `SOUND.md`).
- Le script `sound_pass.py` de la compétence exige une musique et plante sur un silence ; `mix.py` applique ses règles à la main (whoosh 2 images en avance, riser qui finit sur le choc, voix > effets).

## Refaire
`python3 make_episode.py` (durées réelles depuis `wav/`), `python3 render.py stills 1 16.5` ou `python3 render.py frames`, puis `ffmpeg -framerate 30 -i frames/%05d.jpg -c:v libx264 -crf 20 -pix_fmt yuv420p silent.mp4`, puis `mix.py` (venv avec numpy et soundfile).

## À faire avant publication
Écoute humaine complète ; avis d'un professeur (dynamomètre de labo 0–500 N plausible ?) ; vérification des licences ; mention « contenu généré par IA » selon la plateforme ; accord explicite sur le fichier, le texte, le compte et la date.
