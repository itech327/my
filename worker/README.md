# Alertes Telegram

Le site est statique : il ne peut pas garder un secret. Le jeton du bot reste donc dans un petit relais Cloudflare Worker. Le site envoie les événements au relais, et le relais écrit à Telegram.

## Alertes envoyées

| Événement | Contenu |
| --- | --- |
| Ouverture d'une page | Nom de l'application. Visite anonyme, sans nom ni IP. Le pays seul (code à deux lettres) est ajouté par le relais. |
| Connexion | Nom, appareil, ville approximative (déduite du fuseau horaire). Pas d'IP. Seulement si l'élève a coché le consentement. |
| Série terminée | Nom, chapitre, niveau, score, points. |
| Fin de session (bouton Terminer) | Résumé complet, niveaux, fiches à revoir. |
| Fermeture de la page | Résumé de la session en cours. Une seule fois sans nouvelle réponse. |

Quand le relais est actif, le formulaire de session exige le consentement et dit que les résultats sont envoyés à l'enseignant.

## Installation

1. Telegram, `@BotFather`, commande `/newbot`. Note le jeton.
2. Écris un message à ton bot. Ouvre `https://api.telegram.org/bot<JETON>/getUpdates` et repère `chat` puis `id`.
3. Cloudflare, Workers et Pages, Create, Worker. Colle `worker/worker.js` et déploie. Avec la ligne de commande : `npx wrangler deploy` depuis le dossier `worker/`.
4. Réglages du Worker, variables et secrets :
   - secret `BOT_TOKEN` : le jeton
   - secret `CHAT_ID` : ton identifiant de conversation
   - variable `ALLOWED_ORIGIN` : `https://itech327.github.io` (sans chemin)
5. Copie l'adresse du Worker dans `lab/notify-config.js`, entre les guillemets de `LAB_NOTIFY_URL`, puis pousse le fichier.

Ne mets jamais le jeton dans le dépôt ni dans une conversation.

## Protections

- Origine contrôlée, taille du message limitée, texte nettoyé, envoi en texte brut.
- Limite : 40 messages par minute et par IP, 60 par heure et par session. La limite est en mémoire et se remet à zéro quand le Worker redémarre.
- Une personne qui connaît l'adresse du relais peut tenter d'envoyer de faux messages hors navigateur. Les limites réduisent l'effet. Si cela arrive, change l'adresse du Worker.

## Tests

```
node worker/test_worker.mjs
python3 tests/notify_test.py
```

## Tableau de bord enseignant

Le relais garde aussi, dans une base Cloudflare D1, les événements des élèves qui ont accepté le suivi (connexion, séries, fin de session), sous un code d'élève (« Élève » + 4 caractères de l'identifiant de session) et jamais sous un nom : le serveur ignore tout nom, appareil ou ville reçu. Jamais l'adresse IP. Les visites anonymes ne sont pas gardées. Les lignes de plus de 60 jours sont effacées.

La page `/teacher` lit `/api/teacher/events` sur le relais. L'accès demande une clé : le secret `TEACHER_KEY` du Worker, 12 caractères au moins. Sans ce secret, tout est refusé. Après 10 échecs en 10 minutes, l'adresse IP est bloquée. La clé reste dans l'onglet (sessionStorage) jusqu'à « Quitter ».

1. D1 : base `taalim`, tables de `worker/schema.sql`, liaison `DB` sur le Worker.
2. Secret `TEACHER_KEY` : une phrase de passe longue, saisie dans le tableau de bord Cloudflare, jamais dans le dépôt ni une conversation.
3. Classes : donner aux élèves un lien `https://taalim.men/maths?c=CODE` (3 à 12 lettres ou chiffres) ou le code à saisir au démarrage.

Le bouton « Supprimer » efface toutes les lignes d'un élève. C'est la réponse à une demande de parent.

Option plus tard : Cloudflare Access (Zero Trust) devant `/teacher`, si le compte l'active sans carte bancaire.

## Adresse publique : relay.taalim.men

Le relais est servi sur un domaine de taalim.men, pas sur un sous-domaine workers.dev d'un compte personnel.
Dans Cloudflare : Workers & Pages > taalim-relay > Settings > Domains & Routes > Add > Custom domain > `relay.taalim.men`.
Ensuite `lab/notify-config.js` contient `https://relay.taalim.men`. Garder l'ancienne adresse workers.dev active quelques jours, le temps que les pages en cache passent à la nouvelle.

## Jeu « الباب الموالي » (28/11/2026)
- **Anonyme par construction :** table `bab_events (ts, cls, sid, chapter, type, door)`, sans colonne de nom, d'IP ni d'appareil. `sid` est un identifiant aléatoire de l'appareil. Un nom envoyé par erreur est ignoré.
- `POST /api/bab` reçoit `{ chapter, cls, sid, type, door }` et répond 204. La classe doit être connue (`CLASSES`), sinon 400 et rien n'est stocké. Limites : 120 événements par minute et par IP (une classe sort souvent par la même IP) et 200 par heure et par appareil.
- `GET /api/bab/progress?cls=&chapter=` renvoie `{ n, donePct }`, le pourcentage d'appareils qui ont fini chaque porte. `donePct` vaut `null` sous 3 appareils.
- **Cron quotidien (18:07 UTC) :** un seul message Telegram par jour, qui liste par classe, chapitre et porte les élèves bloqués. Bloqué veut dire : `start` sans `done`, dernier `start` il y a plus de 2 jours, activité dans les 14 derniers jours. Une porte n'est listée qu'à partir de 3 élèves.
- Conservation : 60 jours, comme `events`.
- Tests : `node --no-warnings test_bab.mjs` (vraie base SQLite via `node:sqlite`, même SQL que D1) et `node test_worker.mjs`.
- **Déploiement :** seulement le code (`PUT …/scripts/taalim-relay/content`, les liaisons et secrets restent), puis `ALLOWED_ORIGIN` (ajout de pro.taalim.men) et le cron par l'API. La table a été créée avec le bloc `bab_events` de `schema.sql`.
