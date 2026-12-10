# Documentation technique à remettre aux clients

Édition française 1.4 du 10 décembre 2026 : contrat SDK navigateur v1, API serveur, webhooks et connexion automatique.

- [Guide maintenable](INTEGRATION_API_FR.md).
- [PDF prêt à transmettre](../../output/pdf/ApisnixPhone-API-Guide-integration-FR.pdf), 25 pages.
- [Kit client](../../output/ApisnixPhone-API-Kit-integration-FR.zip) : PDF, source Markdown et dossier [exemple](exemple/README.md).
- [Contrat interne et historique de validation](../WEBPHONE_EMBED.md), non inclus dans le kit.

Ce document est distinct des manuels d'utilisation existants ; ceux-ci ne sont
pas modifiés. La remise du kit n'active aucun domaine et ne crée aucun accès.
Les identifiants individuels doivent être transmis séparément. Le kit ne contient
ni information d'exploitation privée, ni secret, ni accès réel.

## Régénérer

Depuis la racine, avec Python 3 et ReportLab :

```sh
python3 scripts/build-integration-guide.py
```

Le script construit le PDF depuis le Markdown et assemble le ZIP avec les seuls
fichiers clients. Les polices Vera sont fournies par ReportLab ; aucun chemin de
runtime propre à une machine n'est inscrit dans le script. Les sorties sont
déterministes pour des sources et une version de ReportLab identiques.

La présentation reprend le logo original `branding/apisnix-mark.png`, sans
modification, sur la couverture et en tête de chaque page. Couleurs APISNIX bleu
et jaune, tableaux contrastés, encadrés de code en texte sélectionnable,
pagination complète, 15 signets de sections et trois liens de navigation en
couverture. Les chapitres restent groupés ; le générateur refuse une réduction
excessive du texte et exige alors de revoir la pagination.

Lors d'une nouvelle édition, aligner la date et le numéro d'édition dans le guide,
l'exemple et le générateur. Vérifier le contrat contre `webphone/src/embed/`, les
types téléphoniques et la politique d'administration réellement publiée. Rendre
le PDF avec Poppler et relire toutes ses pages avant de livrer les deux sorties.

## Vérifications de l'édition 1.0

- 20 tests SDK/session ciblés réussis dans le projet webphone.
- Syntaxe JavaScript de l'exemple vérifiée ; banc sans réseau avec SDK simulé :
  montage unique, disponibilité, préparation sur action seulement, verrou pendant
  une demande, erreurs, texte non interprété, déduplication, limite de 100 appels,
  réduction sans démontage et effacement à la fermeture de session.
- Refonte visuelle demandée : 15 pages PDF rendues et relues, contenu technique
  intégralement conservé, logo original vérifié, signets et liens contrôlés,
  texte dans les limites des pages et archive contenant le PDF courant.

Ces vérifications portent sur le kit documentaire. Elles ne sont pas de nouveaux
appels réels et ne remplacent pas la recette sur le domaine et le matériel client.
La release frontend courante est `20261023-conference-pilot`, backend
`20261023-embed-api` inchangé. Voir OPERATIONS et VICIDIAL_PILOT pour la recette
réelle et ses limites.

## Édition 1.1 et captures

Chapitres 13 et 14 : `setContact`, huit rubriques bornées, corrélation et mode
conférence expérimental. PDF de 17 pages rendu et contrôlé, 14 signets et ZIP
contenant le PDF courant. [Captures avec légendes](captures/README.md) disponibles
séparément pour la documentation, les manuels et le site ; aucune publication
automatique de ces visuels dans les manuels existants ou le site commercial.

## Édition 1.2 : VICIdial par équipe

Chapitre 15 : raccordement à la session native, activation administrable à la
prochaine connexion, poste/droits conservés, expiration et recette client. Capture
d’administration incluse dans le PDF et le ZIP ; le SDK externe conserve son
contrat. 19 pages et 15 signets. La source détaillée est `VICIDIAL_PILOT.md` ;
les recettes du premier pilote synthétique restent identifiées comme historiques.

## Édition 1.3 : API serveur et webhooks

Demande de Franck du 10 décembre 2026. Chapitre 16 : lecture des appels de
l'équipe et téléchargement des enregistrements par le serveur du client, avec
une clé `apxk_`. Chapitre 17 : webhooks `call.started`, `call.answered`,
`call.ended`, `recording.available`, signature HMAC et règles de livraison.
Les passages qui disaient les webhooks et les enregistrements hors contrat
renvoient à ces chapitres. Le contrat du SDK, l'exemple et les captures sont
inchangés. 24 pages et 17 signets ; pages 19 à 24 rendues avec Poppler et relues.
Source technique et état de publication : dépôt de gestion,
`docs/API_SERVEUR_CRM.md` et `supervision/ops/HERMES.md`.

## Édition 1.4 : connexion automatique

Demande de Franck du 10 décembre 2026 (« publies et refais la doc »). Chapitre 18 :
ticket à usage unique demandé par le serveur du client (`POST /api/v1/phone-sessions`),
méthode `signIn(ticket)` du SDK, codes de résultat et règles. L'option est éteinte
par défaut et activée CRM par CRM par APISNIX. Passages des chapitres 2, 6 et 7
ajustés. 25 pages et 18 signets ; page 25 rendue avec Poppler et relue.
