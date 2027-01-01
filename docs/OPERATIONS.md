# Construction et validation

## Annonces une seule fois — 1er janvier 2027

Release active **`20270101-annonces`**, depuis **16:38 Douala** sur Hermes, sur demande de Franck (« Oui, publie »). Source : **`main` à
`5b7ed7a`**. Même procédure, 465 tests, 271 fichiers vérifiés par manifeste, `main-ceFCA7QK.js` servi identique au build (feuille
inchangée) ; la release précédente, reconstruite pour contrôle, est identique octet pour octet. Archive SHA-256
`8b27ce67516a5c79a9052e84585bbad267f952b4940a5b339b054ced3fe10047`. Retour (vers `20261229-usage`, refuse si une autre release est
active) : `/root/apisnix-phone-backups/20270101-annonces/rollback.sh`.

## Usage des fonctions — 29 décembre 2026

Release **`20261229-usage`** (remplacée le 1er janvier à 16:38), depuis **17:25 Douala** sur Hermes, sur demande de Franck (« okay publies »). Source : **`main` à
`d3e0678`**. Même procédure, 464 tests, 271 fichiers vérifiés par manifeste, `main-CA7uwZ-i.js` servi identique au build (feuille
inchangée). Archive SHA-256 `51ac394510e593f865b4b73b2de46e161c90d640ad507dece4d3e2ccb1d6aa2a`. Demande la Supervision
`20261229-usage`. Retour (vers `20261229-heure-client`, refuse si une autre release est active) :
`/root/apisnix-phone-backups/20261229-usage/rollback.sh`.

## Heure chez le client — 29 décembre 2026

Release **`20261229-heure-client`** (remplacée le 29 décembre à 17:25), depuis **12:10 Douala** sur Hermes, sur demande de Franck (« Oui, publie tout »). Source :
**`main` à `9b9169e`**. Même procédure, 462 tests, 271 fichiers vérifiés par manifeste, `main-BwBS-hXP.js` et `main-Du0qcbpR.css`
servis identiques au build. Archive SHA-256 `3014893fb3376c03ee114c6ca5c3848cdb8418e88345abf63ab530a2cb410db2`. Demande la Supervision
`20261229-heure-client` (`/api/client-time`), sinon secours du navigateur. Page de connexion vue en ligne, pas de vrai appel. Retour (vers
`20261228-voeux`, refuse si une autre release est active) : `/root/apisnix-phone-backups/20261229-heure-client/rollback.sh`.

## « Bonne année 2027 » dès le 28 décembre — 28 décembre 2026

Release **`20261228-voeux`** (remplacée le 29 décembre à 12:10), depuis **14:26 Douala** sur Hermes, sur demande de Franck (« oui publies »). Source : **`main` à
`8b88413`**. Même procédure, 453 tests, 271 fichiers vérifiés par manifeste, `main-Dr0l5n79.js` et `main-CW-kraWH.css` servis identiques
au build. Archive SHA-256 `46ca2c5cac769f613f665a4e8e3d06e68581ec793ec5dbb63ed66ee03ac2eb28`. Retour (vers `20261222-volume`, refuse si
une autre release est active) : `/root/apisnix-phone-backups/20261228-voeux/rollback.sh`.

## Volume d'écoute signalé — 22 décembre 2026

Release **`20261222-volume`** (remplacée le 28 décembre à 14:26), depuis **15:20:13 Douala** sur Hermes, sur demande de Franck (« Oui, publie »). Source :
**`main` à `55dcfcb`**. Même procédure, 453 tests, 271 fichiers vérifiés par manifeste, `main-HOGyTx9g.js` servi identique au
build (feuille inchangée). Archive SHA-256 `cccaa4cee084cdd90d67dfde19e188d44fa405f78cd574422c2e71d970c3d53c`. Demande la
Supervision `20261222-volume`. Retour (vers `20261222-dates`, refuse si une autre release est active) :
`/root/apisnix-phone-backups/20261222-volume/rollback.sh`.

## Dates du chapeau de Noël et de « Bonne année » — 22 décembre 2026

Release **`20261222-dates`** (remplacée le 22 décembre à 15:20), depuis **09:49:25 Douala** sur Hermes, sur demande de Franck (« Et publies »). Source :
**`main` à `0558dc2`**. Même procédure, 452 tests, 271 fichiers vérifiés par manifeste, `main-keveclBc.js` servi identique au
build (feuille inchangée). Archive SHA-256 `c6c5a8f63d49749a9d8d9060ddaa5001711ab4e6cadf2e1d31761b37e2dff05d`. Retour (vers
`20261221-telephone`, refuse si une autre release est active) : `/root/apisnix-phone-backups/20261222-dates/rollback.sh`.

## Déconnexion à distance — 21 décembre 2026

Release **`20261221-telephone`** (remplacée le 22 décembre à 09:49), depuis **16:42:35 Douala** sur Hermes, sur demande de Franck (« Oui, publie »). Source :
**`main` à `e56a655`**. Build live isolé avec `VITE_CALL_WAITING_LINES=*`, mêmes adresses que le script remplacé, 452 tests, 271
fichiers vérifiés par manifeste, anciens fichiers conservés ; index et `main-BGj3igg0.js` servis identiques au build (feuille
inchangée). Archive SHA-256 `e9ee588425a7fd8edf26bce34187774a8d919024f98489c11b26ee840bd72f60`. Page de connexion vue en ligne ;
**pas essayé sur une vraie ligne**. Une page ouverte avant ne lit pas l'ordre : la recharger. Retour (vers `20261221-noel`, refuse si
une autre release est active) : `/root/apisnix-phone-backups/20261221-telephone/rollback.sh`.

## Chapeau de Noël et « Bonne année » — 21 décembre 2026

Release **`20261221-noel`** (remplacée le 21 décembre à 16:42), depuis **11:05:44 Douala** sur Hermes, sur demande de Franck (« publies tout le
reste »). Source : **`main` à `94d8a26`**. Build live isolé (`git archive`, `npm ci`) avec `VITE_CALL_WAITING_LINES=*`,
mêmes adresses que le script remplacé, 443 tests, 271 fichiers vérifiés par manifeste (nouveau : `chapeau-noel.svg`),
anciens fichiers conservés ; index, `main-C4OAxd8f.js` et `main-C95WlrPs.css` servis identiques au build. Archive SHA-256
`bc339e7d04d8bfc5d10df7660889e921f2d1db90cf0fc35bbf5747b67d2cf573`. Page de connexion vue en ligne, pas de vraie ligne
connectée. Retour (vers `20261220-connexion-pleine`, refuse si une autre release est active) :
`/root/apisnix-phone-backups/20261221-noel/rollback.sh`.

## Barre de connexion pleine — 20 décembre 2026

Release **`20261220-connexion-pleine`** (remplacée le 21 décembre à 11:05), depuis **00:59:27 Douala** sur Hermes, sur demande de Franck (« Oui,
publie »). Source : **`main` à `32df8c6`**. Même procédure, 441 tests, 270 fichiers vérifiés par manifeste,
`main-x2x92Spk.js` et `main-BxxIpwl6.css` servis identiques au build. Archive SHA-256
`ab256074264969d7b839385bd9e745669a677d810969f8cc7e354816f87da0db`. Pas vu en connexion réelle. Retour (vers
`20261220-connexion-barre`) : `/root/apisnix-phone-backups/20261220-connexion-pleine/rollback.sh`.

## Bouton de connexion en barre — 20 décembre 2026

Release active **`20261220-connexion-barre`**, depuis **00:11:38 Douala** sur Hermes, sur demande de Franck (« oui
publies tout »). Source : **`main` à `58b66c7`**. Même procédure, 441 tests, 270 fichiers vérifiés par manifeste,
`main-DO5AoS77.js` et `main-DT1XyE_9.css` servis identiques au build. Archive SHA-256
`43fd508df821e9971b89558a6cdbfba860785710877a96e0f4ef9ec715600537`. Vu en démo locale seulement. Retour (vers
`20261219-volume-libelle`) : `/root/apisnix-phone-backups/20261220-connexion-barre/rollback.sh`.

## Carte « Volume » — 19 décembre 2026

Release active **`20261219-volume-libelle`**, depuis **23:42:14 Douala** sur Hermes, sur demande de Franck (« oui tu
publies tout »). Source : **`main` à `4372e1b`**, soit `20261219-logo-deconnexion` plus ce commit. Même procédure, 441
tests, 270 fichiers vérifiés par manifeste, script et feuille servis identiques au build. Archive SHA-256
`28114bbeda4ed82c90be30e75cb0ae43f738bcb8932e11829c80bd317f394945`. Vu en démo locale seulement. Retour (vers
`20261219-logo-deconnexion`) : `/root/apisnix-phone-backups/20261219-volume-libelle/rollback.sh`.

## Volume muet au clic, volume sous le clavier, logo de déconnexion — 19 décembre 2026

Release active **`20261219-logo-deconnexion`**, depuis **23:11:50 Douala** sur Hermes, sur demande de Franck
(« publies TOUT », puis « mets le logo entouré de bleu et jaune et publies »). Source : **`main` à `0e5eca1`**. Elle
suit `20261219-volume-muet` (23:08:20, source `277b464` : muet au clic sur le haut-parleur, carte du volume sous le
clavier). Même procédure : build live isolé avec `VITE_CALL_WAITING_LINES=*`, mêmes adresses, 441 tests, 270 fichiers
vérifiés par manifeste, anciens fichiers conservés, script et feuille servis identiques au build en HTTPS. Archive
SHA-256 `74a18853397fd29def379f2cecec0a9ac5f62f71d3f04155f90ce258c943a3fb`. **L'anneau a été vu en démo locale, pas
pendant une vraie déconnexion en ligne.** Retour (vers `20261219-volume-muet`, puis de là vers
`20261219-rappels-couleurs`) : `/root/apisnix-phone-backups/20261219-logo-deconnexion/rollback.sh`.

## Rappels en jaune puis rouge, déconnexion centrée — 19 décembre 2026

Release active **`20261219-rappels-couleurs`**, depuis **21:48:25 Douala** sur Hermes, sur demande de Franck (« Oui,
publie »). Source : **`main` à `369c4d1`**, c’est-à-dire `20261219-deconnexion-journal` plus ce seul commit de code.
Build live isolé (`git archive`, `npm ci`) avec `VITE_CALL_WAITING_LINES=*` ; mêmes adresses que le script en service ;
`index.html` identique hors noms ; changent `index.html`, `main-CISuWGLQ.js` et `main-d1GlJNta.css`, anciens fichiers
conservés. Archive sans `._*`, SHA-256 `80993c53e69749838971316dbb04f9d9ef6ffac5a560913b955b7fa5f6b74f4f`. 437 tests ;
270 fichiers vérifiés par manifeste avant la bascule ; index, script et feuille servis vérifiés en HTTPS (empreintes
identiques au build). **Vu dans les tests seulement : ni la pastille sur un vrai rappel, ni la déconnexion, n’ont été
regardées sur la version en ligne.** Retour (`rollback.sh`, vers `20261219-deconnexion-journal`, refuse si une autre
release est active) : `/root/apisnix-phone-backups/20261219-rappels-couleurs/`.

## Déconnexion sans formulaire vide, journal relu au raccroché — 19 décembre 2026

Release **`20261219-deconnexion-journal`** (remplacée le 19 décembre à 21:48), depuis **16:38:21 Douala** sur Hermes, sur demande de Franck (« Oui,
publie »). Source : **`main` à `6556743`**, c’est-à-dire `20261219-fiche-annuaire` plus deux commits (`8ff319b`
écran « Déconnexion en cours… », `6556743` relecture du journal 0,6 s et 3 s après le raccroché). Build live isolé
(`git archive`, `npm ci`) avec `VITE_CALL_WAITING_LINES=*` ; mêmes adresses que le script en service ; `index.html`
identique hors noms ; seuls `index.html` et `main-CRwkFZL1.js` changent (CSS inchangé), anciens fichiers conservés.
Archive sans `._*`, SHA-256 `5a3c249b630476f4ea08bb5e549308f70730f878ffc19574379aa7bdd3a50b93`. 435 tests ; 270
fichiers vérifiés par manifeste avant la bascule ; index, script et feuille servis vérifiés en HTTPS (empreintes
identiques au build). **Déconnexion vérifiée en démonstration locale par relevé du contenu affiché ; délai du journal
non mesuré sur un vrai appel.** Retour (`rollback.sh`, vers `20261219-fiche-annuaire`, refuse si une autre release
est active) : `/root/apisnix-phone-backups/20261219-deconnexion-journal/`.

## Fiche de l’annuaire en carte — 19 décembre 2026

Release **`20261219-fiche-annuaire`** (remplacée le 19 décembre à 16:38), depuis **16:22:24 Douala** sur Hermes, sur demande de Franck (« publies
tout », après les captures). Source : **`main` à `1c9c064`**, c’est-à-dire `20261218-rappeler-reprise` plus ce seul
commit de code. Build live isolé (worktree détaché) avec `VITE_CALL_WAITING_LINES=*` ; mêmes adresses et même WSS que
le script en service ; `index.html` identique hors noms ; changent `index.html`, `main-cABmEsnk.js` et
`main-C6NikkgQ.css`, anciens fichiers conservés. Archive sans `._*`, SHA-256
`dd06b451f82a73c65b1e20a86629dd25821a429d7d71663f13cf5f678cb73b02`. 435 tests ; index, script et feuille servis
vérifiés en HTTPS (empreintes identiques au build). **Vu en démonstration locale seulement, pas sur un vrai appel.**
Retour (`rollback.sh`, vers `20261218-rappeler-reprise`, refuse si une autre release est active) :
`/root/apisnix-phone-backups/20261219-fiche-annuaire/`.

## « À rappeler » : reprise des statuts déjà posés — 18 décembre 2026

Release **`20261218-rappeler-reprise`** (remplacée le 19 décembre à 16:22), depuis **22:02:37 Douala** sur Hermes, sur demande de Franck (« Oui,
publie », après sa capture d’un appel du 14 décembre encore marqué). Source : **`main` à `493559d`**, c’est-à-dire
`20261218-a-rappeler` plus ce seul commit. Build live isolé (`git archive`, `npm ci`) avec `VITE_CALL_WAITING_LINES=*` ;
mêmes adresses que le script en service ; `index.html` identique hors noms ; seuls `index.html` et `main-DhhdX6Om.js`
changent (CSS inchangé), anciens fichiers conservés. Archive sans `._*`, SHA-256
`61a4696c7453fe90f33cda2edb40712f8ee816b8f57b0e7abdf5237877306815`. 435 tests ; 270 fichiers vérifiés par manifeste
avant la bascule ; index, script et feuille servis vérifiés en HTTPS (empreintes identiques au build). **Vu dans les
tests seulement, pas sur les données réelles de Franck.** Retour (`rollback.sh`, vers `20261218-a-rappeler`, refuse si
une autre release est active) : `/root/apisnix-phone-backups/20261218-rappeler-reprise/`.

## « À rappeler » retiré quand le numéro est rappelé — 18 décembre 2026

Release **`20261218-a-rappeler`** (remplacée le 18 décembre à 22:02), depuis **16:44:31 Douala** sur Hermes, sur demande de Franck (« Oui,
publie », après la capture). Source : **`main` à `83f95bc`**, c’est-à-dire `20261218-reconnexion` plus ce seul commit.
Build live avec `VITE_CALL_WAITING_LINES=*`, mode, domaine et WSS identiques ; `index.html` identique hors noms ; seuls
`index.html` et `main-CuxwyXG6.js` changent (CSS inchangé), anciens fichiers conservés. Archive sans `._*`, SHA-256
`7aca9d73f3ec155c1f756a9d9d28b251162d79a017b5e82d45963d1a9efecf75`. 434 tests ; fichiers servis vérifiés en HTTPS
(empreintes identiques au build). **Vu en démonstration locale seulement.** Retour (`rollback.sh`, vers
`20261218-reconnexion`) : `/root/apisnix-phone-backups/20261218-a-rappeler/`.

## Déconnexion préremplie et barre de volume — 18 décembre 2026

Release **`20261218-reconnexion`** (remplacée le 18 décembre à 16:44), depuis **16:33:36 Douala** sur Hermes, sur demande de Franck (« Oui,
publie », après les captures) : rechargement garanti après la déconnexion (6 s au plus), page neuve préremplie avec
« Se reconnecter », barre de volume sur toute la largeur libre (`6debc40`). Source : **`main` à `6debc40`**,
c’est-à-dire `20261218-clavier3` plus ce seul commit. Build live avec `VITE_CALL_WAITING_LINES=*`, mode, domaine et WSS
identiques ; `index.html` identique hors noms ; seuls `index.html`, `main-D0ntZeGv.js` et `main-OfNzX6wU.css` changent,
anciens fichiers conservés. Archive sans `._*`, SHA-256
`525b27bdbe5936d1141df679cd5556af355e973b9b61cec5eae325979fadbc65`. 433 tests ; fichiers servis vérifiés en HTTPS
(empreintes identiques au build). **Vu en démonstration locale seulement : pas de déconnexion essayée sur une vraie
ligne.** Retour (`rollback.sh`, vers `20261218-clavier3`) : `/root/apisnix-phone-backups/20261218-reconnexion/`.

## Clavier : touches plus hautes — 18 décembre 2026

Release **`20261218-clavier3`** (remplacée le 18 décembre à 16:33), depuis **16:24:40 Douala** sur Hermes, sur demande de Franck (« fais-le un peu
plus long (vertical) », puis « Oui, publie » après la capture) : touches de 66 px au lieu de 56, chiffre de 22 px
(`a1afa06`) ; elles redescendent à 44 px sur une fenêtre basse. Source : **`main` à `52cbba6`**, c’est-à-dire
`20261218-sans-son` plus ce seul commit ; `main` et la production sont de nouveau alignés. Build live avec
`VITE_CALL_WAITING_LINES=*` ; le script (`main-7_m4NyHB.js`) est identique octet pour octet à celui qui était en
service (`main-CCG8XMyR.js`), seuls son nom, `index.html` et la feuille `main-Dg3saN2W.css` changent ; anciens fichiers
conservés. Archive sans `._*`, SHA-256 `da6827d983baa110c9a436b53ae11fd78022db0fe670a435ac5fd1f9e7da249a`. 432 tests ;
fichiers servis vérifiés en HTTPS (empreintes identiques au build). Vu en démonstration locale (1440 × 900,
1366 × 620, 1024 × 500 : Appeler toujours visible) ; **pas en session réelle, mobile non regardé.** Une première
tentative à 16:20, préparée sur `20261218-clavier2`, s’est arrêtée d’elle-même parce que `20261218-sans-son` venait
d’être publiée par une autre session : rien n’avait été modifié. Retour (`rollback.sh`, vers `20261218-sans-son`) :
`/root/apisnix-phone-backups/20261218-clavier3/`.

## Appels décrochés sans son — 18 décembre 2026

Release **`20261218-sans-son`** (remplacée le 18 décembre à 16:24), depuis **16:18:43 Douala** sur Hermes, sur demande de Franck (« Publie-la »).
Source fixe **`884dcde`** : `20261218-clavier2` (clavier `e19abef` déjà publié) plus l’alerte **`7dd6ba2`** seulement.
Les commits postérieurs, notamment `a1afa06`, sont exclus ; un prochain build depuis `main` les embarquerait.
Un appel décroché terminé sans chemin audio affiche un message ; deux de suite demandent de recharger la page.
Build live isolé : mode `live`, domaine `apisnix-crm.com`, WSS `wss://apisnix-crm.com:8089/ws`,
`VITE_CALL_WAITING_LINES=*`, identiques au JS actif. Par rapport à `20261218-clavier2`, seuls **`index.html`** et
**`assets/main-CCG8XMyR.js`** changent ; CSS identique en contenu et nom, tous les anciens fichiers conservés.
Archive sans `._*`, SHA-256 **`a6820e72eb8b65601413c6196c83bd56e56e8775673680131001de02ca025e59`**.
`npm ci`, **48 fichiers / 432 tests réussis**, typage et build réussis ; lint : zéro erreur, avertissement
préexistant `AudioSettings.tsx:111`. Les **270 fichiers** du build ont été relus en HTTPS, empreintes identiques ;
les textes du message et du bandeau sont présents dans le JS servi. Aucun redémarrage de service.
Sauvegarde protégée : **`/root/apisnix-phone-backups/20261218-sans-son/`** (`previous.tar.gz`, archive du build,
`previous.txt`, heure de bascule et `rollback.sh`). Retour vers **`20261218-clavier2`** :
`ssh hermes-admin /root/apisnix-phone-backups/20261218-sans-son/rollback.sh` (refuse si une autre release est active).
**L’alerte n’a jamais été vue sur un navigateur réellement bloqué ; aucun appel réel ni session connectée testé
pour cette publication.** Les tests automatisés et les empreintes HTTPS ne valident pas ce parcours réel.

## Clavier au style de l’écran agent — 18 décembre 2026

Release **`20261218-clavier2`** (remplacée le 18 décembre à 16:18:43), depuis **16:09:54 Douala** sur Hermes, sur demande de Franck (« Oui, publie »,
après les captures clair et sombre) : le clavier reprend celui de l’écran agent (`e19abef`) et remplace les grandes
touches de `20261218-clavier`, que Franck a trouvées laides. Source : la release précédente **plus ce seul commit** —
« appels décrochés sans son » (`7dd6ba2`) n’est toujours pas dans ce build. Build live isolé avec
`VITE_CALL_WAITING_LINES=*`, mode, domaine et WSS identiques au fichier en service ; `index.html` identique hors noms ;
seuls `index.html`, `main-D2T0DMCy.js` et `main-ySkYoCni.css` changent, anciens fichiers conservés. Archive sans `._*`,
SHA-256 `918d02697e3e166a990fa8f1074ac51ae43565465a15c7d532b330352aac51ad`. 426 tests, typage ; fichiers servis vérifiés
en HTTPS (empreintes identiques au build). **Vu en démonstration locale seulement ; mise en page mobile non regardée.**
Sauvegarde et retour (`rollback.sh`, vers `20261218-clavier`) : `/root/apisnix-phone-backups/20261218-clavier2/` ; pour
revenir au clavier d’avant 16:00, pointer `current` sur `20261218-annuaire`. **Le prochain build depuis `main`
embarquera aussi `7dd6ba2`.**

## Clavier agrandi — 18 décembre 2026

Release **`20261218-clavier`** (remplacée le 18 décembre à 16:09), depuis **16:00:09 Douala** sur Hermes, sur demande de Franck (« Oui, publie »,
après les captures avant/après) : colonne du téléphone et touches du clavier selon la taille de la fenêtre (`5e0d143`).
Source : la release précédente (`cecf954`, compteur, annuaire) **plus le clavier seul** — « appels décrochés sans son »
(`7dd6ba2`), non demandé, n’est toujours pas dans ce build. Build live isolé avec `VITE_CALL_WAITING_LINES=*`, mode,
domaine et WSS identiques au fichier en service ; `index.html` identique hors noms ; seuls `index.html`,
`main-bCnqBblY.js` (contenu identique au précédent, nom changé) et `main-BZGLRyrc.css` changent, anciens fichiers
conservés. Archive sans `._*`, SHA-256 `7daae5f631abacfc5739403e04fde28b0b35b466cdab50e89e56e7e0e98ac74a`. 426 tests,
typage ; fichiers servis vérifiés en HTTPS (empreintes identiques au build). **Vu en démonstration locale seulement,
pas dans une session réelle ; clavier en mise en page mobile non regardé.** Sauvegarde et retour (`rollback.sh`, vers
`20261218-annuaire`) : `/root/apisnix-phone-backups/20261218-clavier/`. **Le prochain build depuis `main` embarquera
aussi `7dd6ba2`.**

## Annuaire « Peut-être » — 18 décembre 2026

Release **`20261218-annuaire`** (remplacée le 18 décembre à 16:00), depuis **15:55:43 Douala** sur Hermes, sur demande de Franck (« Oui, relie-le ») :
pendant un appel sans contact enregistré, le téléphone demande à la supervision ce que l’annuaire APISNIX connaît du
numéro (`POST /api/directory`, publié juste avant côté Supervision) et l’affiche avec « Peut-être ». Source : la release
précédente (`cecf954` plus le compteur) **plus l’annuaire seul** (`de17b67` et le jeton de session du commit suivant) —
ni « appels décrochés sans son » (`7dd6ba2`), ni le clavier agrandi, non publiés. Build live isolé avec
`VITE_CALL_WAITING_LINES=*`, mode, domaine et WSS comparés au fichier en service : identiques ; `index.html` identique
hors noms de fichiers ; seuls `index.html`, `main-DJH-OkDL.js` et `main-cNvn-BMv.css` changent, anciens fichiers
conservés. Archive sans `._*`, SHA-256 `a603b2155e91a3bfbb17ee43023f5c47dba7daf98fb635361bbeb267fae7ade2`. 426 tests,
typage ; fichiers servis vérifiés en HTTPS (empreinte du script identique au build). **Pas essayé avec un vrai appel ;
l’annuaire de production se remplit la nuit du 18 au 19.** Sauvegarde et retour (`rollback.sh`, vers
`20261218-compteur`) : `/root/apisnix-phone-backups/20261218-annuaire/`. **Le prochain build depuis `main` embarquera
aussi `7dd6ba2` et le clavier agrandi.**

## Compteur d’attente et de transfert — 18 décembre 2026

Release **`20261218-compteur`** (remplacée le 18 décembre à 15:55), depuis **15:06 Douala** sur Hermes, sur demande de Franck (« publies ») : le
téléphone signale à la supervision chaque attente, reprise, transfert, consultation et conférence
(`POST /api/phone-usage`, publié juste avant côté Supervision). Source : la release précédente `cecf954` **plus le seul
compteur** de `243d504` (`usageCounter.ts`, son test, `AppContext.tsx`) — la nouveauté « appels décrochés sans son »
(`7dd6ba2`), non demandée, n’est pas dans ce build. Build live isolé avec `VITE_CALL_WAITING_LINES=*`, WSS identique ;
270 fichiers, seuls `index.html` et `main-DqsRbWrZ.js` changent, anciens fichiers conservés. Archive sans `._*`, SHA-256
`db4c9db23aae0857c31a725106cfccefba3300b0a426b7c61c76b2f09682b664`. 423 tests, typage ; fichiers servis vérifiés en
HTTPS. **Pas essayé avec un vrai geste d’agent.** Sauvegarde et retour (`rollback.sh`, vers `20261217-halos`) :
`/root/apisnix-phone-backups/20261218-compteur/`. **Le prochain build depuis `main` embarquera aussi `7dd6ba2`.**

## Halos de connexion limités — 17 décembre 2026

Release **`20261217-halos`** (remplacée le 18 décembre à 15:06), source `cecf954`, depuis **20:21 Douala** sur Hermes, sur
demande de Franck (« Oui, publie ») : les halos de la page de connexion font un aller-retour puis
s'arrêtent (sans carte graphique, ils occupaient un cœur entier) ; le contour d'un rappel urgent
clignote par paliers, l'onglet Téléphone mobile en appel ne pulse que cinq fois. Build live isolé du
commit avec `VITE_CALL_WAITING_LINES=*` ; seuls `index.html`, `main-BC23l9xN.js` (contenu identique au
précédent, nom changé) et `main-ai8Hzl04.css` changent, anciens fichiers conservés. Archive SHA-256
`71624fa5edf1da935aa45d9d6c07f947a42ec9683be3b3e8e04ad62759e77145`. 419 tests, typage ; fichiers
servis vérifiés en HTTPS, page de connexion vue. Sauvegarde et retour (`rollback.sh`, vers
`20261214-statut-notes`) : `/root/apisnix-phone-backups/20261217-halos/`.

## Un seul statut par appel et « Notes d’appel » — 14 décembre 2026

Release **`20261214-statut-notes`** (remplacée le 17 décembre à 20:21), source `549bfe0`, depuis **15:33:13 Douala** sur
Hermes, sur demande de Franck (« Oui, publie ») : une seule qualification par appel, ligne
« Notes d’appel » (bouton si l’agent a écrit une note, vide sinon) dans le détail du journal.
Build live isolé du commit avec `VITE_CALL_WAITING_LINES=*` (mode, WSS et lignes identiques
au bundle précédent) ; 270 fichiers, seuls `index.html`, `main-BHqsvjD6.js` et
`main-ChmrYWns.css` changent, anciens fichiers conservés. Archive sans `._*`, SHA-256
`3b80dddb8331101f558c22029e6944c518fb283cd19e49ece82e4e53c286cd52`. 419 tests, typage,
lint ; fichiers servis vérifiés en HTTPS. **Pas regardé dans une session connectée en
production.** Sauvegarde : `/root/apisnix-phone-backups/20261214-statut-notes/`. Retour :
repointer `current` sur **20261211-drapeau-9-chiffres**.

## Drapeau français pour les numéros à 9 chiffres — 11 décembre 2026

Release **`20261211-drapeau-9-chiffres`** (remplacée le 14 décembre à 15:33:13), source `3f9e028`, depuis
**16:26:04 Douala** sur Hermes, sur demande de Franck (« gère ça aussi et publies ») :
un numéro de 9 chiffres (appelant d’un DID français national) porte le drapeau français
aussi hors appel entrant. Build live isolé du commit avec `VITE_CALL_WAITING_LINES=*` ;
270 fichiers, seuls `index.html` et `main-Lv413Ien.js` changent, anciens fichiers
conservés. Archive sans `._*`, SHA-256
`37399da2557d7df8d5f3845050a36418a86f3774fc7ba31eb0b49b8c26462998`. 415 tests,
typage, lint ; fichiers servis vérifiés en HTTPS. **Pas regardé dans une session
connectée en production.** Sauvegarde :
`/root/apisnix-phone-backups/20261211-drapeau-9-chiffres/`. Retour : repointer
`current` sur **20261211-nouveau-rappel**.

## Rappels : « Nouveau rappel » et planificateur réduit — 11 décembre 2026

Release **`20261211-nouveau-rappel`** (remplacée le même jour à 16:26:04), source `9a053eb`, depuis
**15:45:46 Douala** sur Hermes, sur demande de Franck (« publies tout ») : bouton
« Nouveau rappel » sur la page Rappels, planificateur réduit à date, heure et motif.
Build live isolé du commit avec `VITE_CALL_WAITING_LINES=*`, réglages comparés au
bundle précédent (mode, WSS, lignes : identiques) ; 270 fichiers, seuls `index.html`,
`main-DcjE9Mkd.js` et `main-DC5FkDUL.css` changent, anciens fichiers conservés pour
les onglets ouverts. Archive sans `._*`, SHA-256
`44868215c4e7bb37d7b72ac8bd9f833b11be0da60f84d93083f2911f20ecda3e`.
413 tests, typage, lint ; fichiers servis vérifiés en HTTPS. **Pas regardé dans une
session connectée en production.** Sauvegarde :
`/root/apisnix-phone-backups/20261211-nouveau-rappel/`. Retour : repointer
`current` sur **20261210-connexion-auto**.

## Connexion automatique par ticket (intégrations CRM) — 10 décembre 2026

Release **`20261210-connexion-auto`** (remplacée le 11 décembre à 15:45:46), source `16d26bd`, depuis
**13:22:35 Douala** sur Hermes, sur demande de Franck (« publies ») : le SDK
gagne `signIn(ticket)` et le panneau embarqué échange le ticket puis se connecte
par le parcours habituel. Sans ticket, rien ne change pour les agents ; l'option
est éteinte par défaut côté service (dépôt de gestion, `docs/API_SERVEUR_CRM.md`).
Build live avec `VITE_CALL_WAITING_LINES=*`, réglages comparés au bundle
précédent (domaine, WSS, contrôle de blocage identiques) ; 270 fichiers, seuls
`index.html`, `apisnix-embed.js`, `client-DbKo4spx.js` et `main-CqIhc6Cx.js`
changent, anciens fichiers conservés pour les onglets ouverts. Archive SHA-256
`ce23653d300383c36d1ad4e07a2eb756b804ee41722ceb4a3ce19e914fe819d4`.
416 tests, typage, lint ; fichiers servis vérifiés en HTTPS. **Non essayé avec
un vrai CRM ni une vraie ligne** : aucune intégration cliente n'existe.
Sauvegarde : `/root/apisnix-phone-backups/20261210-connexion-auto/`. Retour :
repointer `current` sur **20261207-reecoute**.

## Réglages Audio : enregistrer 10 s et s’écouter — 7 décembre 2026

Release active **`20261207-reecoute`**, source `e196b21`, depuis
**14:05:50 Douala** sur Hermes, sur accord explicite de Franck : bouton
« Enregistrer 10 s et m’écouter » sous le test du micro. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-GgKm8xqr.js` et `main-BR9ri_wb.css` changent. Archive sans `._*`, SHA-256
`b75a8a54c6c84bce049c1528f52dda344e72e640ea43693f14197cb492a41f52`.
410 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS. Pas essayé
avec un vrai micro ni dans une session connectée en production. Sauvegarde :
`/root/apisnix-phone-backups/20261207-reecoute/`. Retour : repointer
`current` sur **20261204-calendrier-encadre**.

## Calendrier : jour choisi plein, aujourd’hui encadré — 4 décembre 2026

Release **`20261204-calendrier-encadre`** (remplacée le 7 décembre à 14:05:50), source `93d4e5e`, depuis
**14:49:09 Douala** sur Hermes, sur accord explicite de Franck : jour choisi
plein et foncé, aujourd’hui encadré d’un liseré ambre. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`, le nom de
`main-BdFhpMTQ.js` (contenu identique au précédent, même SHA-256) et
`main-DIAHCZp8.css` changent. Archive sans `._*`, SHA-256
`71b8b6a52de4371db4d5171f385d4431fbb438a499f0b89117872a6abffbfd4f`.
406 tests, lint, build ; fichiers servis vérifiés en HTTPS. Pas regardé dans
une session connectée en production. Sauvegarde :
`/root/apisnix-phone-backups/20261204-calendrier-encadre/`. Retour : repointer
`current` sur **20261130-calendrier-vert**.

## Calendrier vert et bouton téléphone entier — 30 novembre 2026

Release **`20261130-calendrier-vert`** (remplacée le 4 décembre à 14:49:09), source `360a4a8`, depuis
**13:23:08 Douala** sur Hermes, sur accord explicite de Franck : calendrier au
style d’Agent CRM avec halo vert, barre mobile devant la page. Build live isolé
avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-BbzIWJZs.js` et `main-1jQ4zhYT.css` changent. Archive sans `._*`, SHA-256
`5f06e241b6b56e9ed821380ea15214abad6e9eecf333632dd45b701539323985`.
406 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS, page publique
sans erreur console. Pas essayé sur un iPhone. Sauvegarde :
`/root/apisnix-phone-backups/20261130-calendrier-vert/`. Retour : repointer
`current` sur **20261130-calendrier**.

## Date, calendrier et rappels manuels — 30 novembre 2026

Release **`20261130-calendrier`** (remplacée le 30 novembre à 13:23:08), source `6ec49a0`, depuis
**12:33:22 Douala** sur Hermes, sur accord explicite de Franck : date et heure
dans la barre du haut, calendrier des rappels, saisie par l’agent. Build live
isolé avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-z5Y-bKyJ.js` et `main-B_60dhvS.css` changent. Archive sans `._*`, SHA-256
`b7ad9676f2b2b3aa74b7daef173ae1ed0f74913e1c36702ad3c31edf5fe25ecd`.
405 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS, page publique
sans erreur console. Pas essayé sur une ligne réelle. Sauvegarde :
`/root/apisnix-phone-backups/20261130-calendrier/`. Retour : repointer
`current` sur **20261130-textes-courts**.

## Messages d’échec courts — 30 novembre 2026

Release **`20261130-textes-courts`** (remplacée le 30 novembre à 12:33:22), source `fd30d1d`, depuis
**11:59:30 Douala** sur Hermes, sur accord explicite de Franck : une phrase,
« Réessayez. », puis le code SIP. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-C9QsDXO_.js` et `main-C7P6QKO9.css` changent. Archive sans `._*`, SHA-256
`a4f050ff835ddde687e92577c04e81dc3442c70f0dc0320596195489c3ef28be`.
404 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS. Pas essayé
sur un appel réel. Sauvegarde :
`/root/apisnix-phone-backups/20261130-textes-courts/`. Retour : repointer
`current` sur **20261130-causes-deduites**.

## Causes Q.850 déduites ignorées — 30 novembre 2026

Release **`20261130-causes-deduites`** (remplacée le 30 novembre à 11:59:30), source `d8d2da1`, depuis
**11:40:56 Douala** sur Hermes, sur accord explicite de Franck : 404 prudent,
403/21 neutre, 480/19 de nouveau rapproché du journal. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html` et
`main-ChllT1xY.js` changent. Archive sans `._*`, SHA-256
`df90f07c233c5c651948da167ca18c76dac16328e7bb4c30cc21f869fd97fa0a`.
402 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS. Pas essayé
sur un appel réel. Sauvegarde :
`/root/apisnix-phone-backups/20261130-causes-deduites/`. Retour : repointer
`current` sur **20261127-journal-icones**.

## Icônes des statistiques du journal en couleur — 27 novembre 2026

Release **`20261127-journal-icones`** (remplacée le 30 novembre à 11:40:56), source `677d2af`, depuis
**22:31:19 Douala** sur Hermes, sur accord explicite de Franck : icône
« Sortants aboutis » verte, « Manqués » rouge. Contient aussi les diagnostics
d’appel de `20261127-diagnostics`. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-lwdQJYyl.js` et `main-CsYj1-SP.css` changent. Archive sans `._*`, SHA-256
`c50169392edfca21ce45e3c721202a38201af206d9f0bd107a7d344c17d601dc`.
388 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS par le script,
CSS en ligne contrôlé. Sauvegarde :
`/root/apisnix-phone-backups/20261127-journal-icones/`. Retour : repointer
`current` sur **20261127-diagnostics**.

## Motifs d’échec plus précis — 27 novembre 2026

Release **`20261127-diagnostics`** (remplacée le 27 novembre à 22:31:19), source `967eaab`, depuis
**21:00:45 Douala** sur Hermes : diagnostic FR/EN/ES par code, motif explicite
et cause Q.850. Un 480 générique peut être confirmé occupé/sans réponse par le
journal autorisé de la ligne, avec correspondance prudente des numéros et des
horodatages. Carte, multi-lignes et journal observé restent cohérents ; notes,
qualifications et rappels conservés. Contrat et limites : CALL_DIAGNOSTICS.md.

388 tests, typecheck, lint, build live isolé ; banc React testé dans le navigateur
intégré : 480 puis classement serveur occupé, 404 prudent, crédit explicite,
sans réponse et limite en FR/EN/ES, sans erreur console. Aucun appel externe
ni connexion de compte client. Le formulaire de production charge bien le
nouveau bundle sans erreur console.

Paramètres Vite comparés au bundle précédent (mode live, domaine, WSS, cinq
lignes `*`, réglages optionnels absents conservés). 270 fichiers vérifiés ;
seuls l’index et le nouveau JS `main-DOaZENp1.js` changent, CSS
`main-cxNVBTL4.css` et autres ressources identiques. Anciens assets conservés
pour les onglets ouverts. Archive SHA-256 :
`4a899db9a45817e93ed186914103cff565614243022d1aa557bc65175fc4efa3`.

Sauvegarde complète protégée et manifeste comparé avant bascule atomique :
`/root/apisnix-phone-backups/20261127-diagnostics/`, reçu avec source et heure.
Empreintes HTTPS de l’index, assets, bibliothèque SIP, SDK et service worker
conformes ; Caddy et supervision actifs, sans redémarrage. Aucun changement
PBX, route, backend, permission, base ou manuel. Actualiser hors appel.

Retour ciblé : vérifier que `current` pointe toujours sur
`/srv/apisnixphone/releases/20261127-diagnostics`, puis remplacer atomiquement
ce seul lien par `/srv/apisnixphone/releases/20261127-rappels-en-retard`.
Ne pas restaurer de base. Preuves locales ignorées :
`.work/diagnostics-20261127/` ; script de publication et reçu protégés sur Hermes.

## « En retard » lisible sur la page Rappels — 27 novembre 2026

Release **`20261127-rappels-en-retard`** (remplacée le 27 novembre à 21:00:45), source `cf0666d`, depuis
**16:27:34 Douala** sur Hermes, sur accord explicite de Franck : sous 960 px de
liste, les actions d’un rappel passent sous le nom et la pastille « En retard »
n’est plus coupée. Build live isolé avec `VITE_CALL_WAITING_LINES=*` ;
270 fichiers, seuls `index.html`, `main-B7MJswLR.js` et `main-cxNVBTL4.css`
changent. Archive sans `._*`, SHA-256
`30f16587e49f852330232d525e4586f20f0494b29ef55662b139dde1b58b8324`.
348 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS par le script,
CSS en ligne contrôlé. Sauvegarde :
`/root/apisnix-phone-backups/20261127-rappels-en-retard/`. Retour : repointer
`current` sur **20261127-contour-rappel**.

## Contour rouge des rappels urgents et croix « Fermer » du planificateur — 27 novembre 2026

Release **`20261127-contour-rappel`** (remplacée le 27 novembre à 16:27:34), source `f9601b9`, depuis
**16:12:51 Douala** sur Hermes, sur accord explicite de Franck : le bouton
d’appel d’un rappel urgent reste vert avec un contour rouge clignotant, et le
planificateur se ferme par une croix en haut (« Annuler » retiré). Build live
isolé avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-Du7P27uh.js` et `main-VsoxnP5T.css` changent. Archive sans `._*`, SHA-256
`de57fdf628b1f7309a1e1ce12f4cfaaa9f35ddaea204bb26e833c50cee93b8ce`.
348 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS par le script,
CSS en ligne contrôlé. Sauvegarde :
`/root/apisnix-phone-backups/20261127-contour-rappel/`. Retour : repointer
`current` sur **20261127-rappels-urgents**.

## Rappels urgents en rouge, calendrier allégé, Audio sans « Fermer l’accès » — 27 novembre 2026

Release **`20261127-rappels-urgents`** (remplacée le 27 novembre à 16:12:51), source `e013e59`, depuis
**15:13:18 Douala** sur Hermes, sur accord explicite de Franck. Build live isolé
avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main---cbHood.js` et `main-Kc53z6q6.css` changent par rapport à
`20261127-ecrans-equipe`. Archive sans `._*`, SHA-256
`8e8319ef744fa5a265c5e260454b22684926f4aa5bdc89b4a1e4c6d1524992e0`.
348 tests, typage, lint, build ; fichiers servis vérifiés en HTTPS par le script,
CSS en ligne contrôlé (`urgent-edge` présent). Sauvegarde :
`/root/apisnix-phone-backups/20261127-rappels-urgents/`. Retour : repointer
`current` sur **20261127-ecrans-equipe**.

## Journal, Audio et Contacts réglables par équipe — 27 novembre 2026

Release **`20261127-ecrans-equipe`** (remplacée le 27 novembre à 15:13:18), source `5f5ed64`, depuis
**13:50:05 Douala** sur Hermes, sur accord explicite de Franck : le Journal,
l’Audio et les Contacts disparaissent du téléphone quand le superviseur les
éteint pour l’équipe ou pour l’agent (Supervision `20261127-ecrans`, publiée
juste avant à 13:49:03). Build live isolé avec `VITE_CALL_WAITING_LINES=*` ;
270 fichiers, seuls `index.html` et `main-CarAIhZ2.js` changent (CSS
`main-dF3nXaP_.css` inchangé, adresses de service identiques dans le bundle).
Archive sans `._*`, SHA-256 `69c32040077b3947f9e7399667c28cb2ed940f1cedef73850978b62d49f52fa8`.
346 tests, typage, lint, build ; index public identique au build, scripts
servis identiques, anciens scripts conservés, repli SPA 200, page publique sans
erreur console, Caddy et supervision actifs. Non essayé sur une ligne réelle
avec un écran éteint. Sauvegarde :
`/root/apisnix-phone-backups/20261127-ecrans-equipe/`. Retour : repointer
`current` sur **20261127-journal-numeros**.

## Numéros lisibles dans le journal sur téléphone — 27 novembre 2026

Release **`20261127-journal-numeros`** (remplacée le 27 novembre à 13:50:05), source `0d2d13d`, depuis
**11:33:45 Douala** sur Hermes, sur accord explicite de Franck : sur une ligne
de journal de 440 px ou moins, l’avatar disparaît et la ligne se resserre pour
afficher les numéros en entier. Build live isolé avec `VITE_CALL_WAITING_LINES=*` ;
270 fichiers, seuls `index.html`, `main-FHT8WsfH.js` (contenu identique, renommé)
et `main-dF3nXaP_.css` changent. Archive sans `._*`, SHA-256
`899b5cda7b8b5a94ba35451a96c8f145ca9a93073da58c8aa1c6d9fb45dff537`. 346 tests,
typage, lint, build ; HTTPS et empreintes validés par le script, règle présente
dans le CSS public, page sans erreur console, Caddy et supervision actifs.
Sauvegarde : `/root/apisnix-phone-backups/20261127-journal-numeros/`. Retour :
repointer `current` sur **20261125-micro-icone**.

## Actualiser les micros en icône — 25 novembre 2026

Release **`20261125-micro-icone`** (remplacée le 27 novembre à 11:33:45), source `460f89e`, depuis **14:10:45
Douala** sur Hermes, sur accord explicite de Franck : dans Réglages › Audio ›
Micro, une icône ↻ à côté de la liste Microphone relit les micros. Build live
isolé avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html` et
`main-CxBoD5Iv.js` changent (CSS `main-aqva0Yow.css` inchangé). Archive sans
`._*`, SHA-256 `1eb759f23b27a0e81bee6e2c918d3b293bc78555e3abb5cf8b17687625ec63bf`.
346 tests, typage, lint, build ; HTTPS et empreintes validés par le script, page
publique sans erreur console, Caddy et supervision actifs. Sauvegarde :
`/root/apisnix-phone-backups/20261125-micro-icone/`. Retour : repointer
`current` sur **20261125-sortie-icone**.

## Actualiser les sorties en icône — 25 novembre 2026

Release **`20261125-sortie-icone`** (remplacée à 14:10:45), source `ecccfac`, depuis **13:46:08
Douala** sur Hermes, sur accord explicite de Franck : dans Réglages › Audio ›
Écoute, « Actualiser les sorties » devient une icône ↻ à côté de la liste.
Build live isolé avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls
`index.html`, `main-CdTJks_t.js` et `main-aqva0Yow.css` changent. Archive sans
`._*`, SHA-256 `209afb49f493a5094bf55c9a8f547fa29a1a9748ab1f68e863fed746b9bcf372`.
346 tests, typage, lint, build ; HTTPS et empreintes validés par le script, page
publique sans erreur console, Caddy et supervision actifs. Sauvegarde :
`/root/apisnix-phone-backups/20261125-sortie-icone/`. Retour : repointer
`current` sur **20261125-affichage**.

## Réglage Affichage — 25 novembre 2026

Release **`20261125-affichage`** (remplacée à 13:46:08), source `44f7ef3`, depuis **12:30:38
Douala** sur Hermes, sur accord explicite de Franck : Réglages › Apparence ›
Affichage (Automatique, Mobile, Ordinateur). Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-YacZbCJz.js` et `main-DiSS1sVg.css` changent. Archive sans `._*`, SHA-256
`fada85f3d35676c73a81d0c16378fa68271826c1c9af9366a6b2a829a443fe52`. 346 tests,
typage, lint, build ; HTTPS et empreintes validés par le script, page publique
sans erreur console, Caddy et supervision actifs. Sauvegarde :
`/root/apisnix-phone-backups/20261125-affichage/`. Retour : repointer `current`
sur **20261120-deconnexion-recharge**.

## Rechargement après déconnexion — 20 novembre 2026

Release **`20261120-deconnexion-recharge`** (remplacée le 25 novembre à 12:30:38), source `fa935a0`, depuis
**11:41:07 Douala** sur Hermes, sur accord explicite de Franck : après « Se
déconnecter », la page se recharge une fois les sessions fermées (hors
téléphone intégré). 270 fichiers ; seuls `index.html` et `main-CiitoxfS.js`
changent. Archive sans `._*`, SHA-256
`be403cd5fb304a07b701575e5531658d99859f70587c989cc0c20e2472b4c12b`. 346 tests,
typage, lint, build ; HTTPS et empreintes validés. Sauvegarde :
`/root/apisnix-phone-backups/20261120-deconnexion-recharge/`. Retour : repointer
`current` sur **20261120-journal-sans-fleche**.

## Journal sans flèche — 20 novembre 2026

Release **`20261120-journal-sans-fleche`** (remplacée à 11:41:07), source `1a53945`, depuis
**11:18:11 Douala** sur Hermes, sur demande de Franck : la flèche des lignes du
journal disparaît, le bouton ⓘ ouvre le détail (un clic sur la ligne aussi).
Build live isolé avec `VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls
`index.html`, `main-BwoTi10p.js` et `main-DAKG7fSr.css` changent. Archive sans
`._*`, SHA-256 `6daa8a959945acaf16ec76f969e1763267230255e153092df46adca7090ce8b5`.
346 tests, typage, lint, build. HTTPS et empreintes validés, page publique
sans erreur. Sauvegarde : `/root/apisnix-phone-backups/20261120-journal-sans-fleche/`.
Retour : repointer `current` sur **20261120-journal-did**.

## Bouton ⓘ et DID des appels entrants — 20 novembre 2026

Release **`20261120-journal-did`** (remplacée à 11:18:11), source `db96c68`, depuis
**10:57:16 Douala** sur Hermes, sur accord explicite de Franck ; précédente
**`20261118-logo-accueil`** (publiée par une autre session, source `c03a5b3`,
incluse). Chaque ligne du journal a un bouton ⓘ qui ouvre le détail : sens,
« Reçu sur le DID » pour un entrant, statut, durée.

Le DID vient de la supervision (release `20261120-did-entrant`, colonne
`calls.did`) et du relais PBX mis à jour le même matin : voir
`supervision/ops/HERMES.md` du dépôt de gestion. Build live isolé avec
`VITE_CALL_WAITING_LINES=*` ; 270 fichiers, seuls `index.html`,
`main-PY68wk5-.js` et `main-OboOmw10.css` changent. Archive sans `._*`, SHA-256
`6cbe1af3c05944eb5aaa5840a0bf1119a0da8664c155e6e14db3387239002b09`. 346 tests,
typage, lint et build réussis. HTTPS et empreintes validés par le script, page
publique chargée sans erreur. Aucun compte client connecté ni appel réel.
Manuels inchangés.

Sauvegarde et reçu : `/root/apisnix-phone-backups/20261120-journal-did/`.
Retour : repointer atomiquement `current` sur **20261118-logo-accueil**, sans
redémarrage. Preuves locales : `.work/journal-did-20261120/`.

## Logo de la connexion vers l'accueil — 18 novembre 2026

Release active **`20261118-logo-accueil`**, source `c03a5b3`, depuis
**14:45:59 Douala** sur Hermes, sur accord explicite de Franck. Sur la page de
connexion autonome, le logo ramène à `https://apisnix-crm.com/` ; téléphone
intégré inchangé.

Build live isolé du commit avec les variables publiques habituelles, dont
`VITE_CALL_WAITING_LINES=*` (vérifié dans le bundle). 270 fichiers ; seuls
`index.html`, `main-De54GX3_.js` et `main-4aQ5Bsek.css` changent, anciennes
ressources conservées. Archive sans `._*`, SHA-256
`224b8c0f504fa953a1fd1821a69c9608b4f017ccdcd21b1b6ef243b933b77c5b`. 345 tests,
typage, lint et build réussis. Après bascule : HTTPS et empreintes validés par
le script, Caddy et supervision actifs, page publique chargée : lien, adresse et
infobulle contrôlés dans le navigateur. Aucun compte client connecté ni appel
réel. Aucune migration, aucun manuel modifié.

Sauvegarde et reçu : `/root/apisnix-phone-backups/20261118-logo-accueil/`
(0700). Retour : repointer atomiquement `current` sur
**20261118-script-reduit**, sans redémarrage. Preuves locales :
`.work/logo-accueil-20261118/`.

## Script réduit au décroché sur PC — 18 novembre 2026

Release **`20261118-script-reduit`** (remplacée à 14:45 le même jour), source `2223e9f`, depuis
**14:27:20 Douala** sur Hermes, sur accord explicite de Franck. Sur PC, le
script d'appel démarre réduit (carte « Afficher » dans le dock) ; mobile
inchangé.

Build live isolé du commit avec les variables publiques habituelles, dont
`VITE_CALL_WAITING_LINES=*` (vérifié dans le bundle). 270 fichiers ; seuls
`index.html` et `main-D20WOBvo.js` changent, anciennes ressources conservées.
Archive sans `._*`, SHA-256
`57c99424ed89eddfa2cf34f994fee79cf26d91b4d39d766012f1142299b87fbd`. 345 tests,
typage, lint et build réussis. Après bascule : HTTPS et empreintes validés par
le script, Caddy et supervision actifs, page publique chargée avec le nouveau
bundle sans erreur console. Aucun compte client connecté ni appel réel. Aucune
migration, aucun manuel modifié.

Sauvegarde et reçu : `/root/apisnix-phone-backups/20261118-script-reduit/`
(0700). Retour : repointer atomiquement `current` sur
**20261117-script-rappels**, sans redémarrage. Preuves locales :
`.work/script-reduit-20261118/`.

## Grand panneau du script et Rappels de groupe — 17 novembre 2026

Release **`20261117-script-rappels`** (remplacée le 18 novembre), source `22c4622` (contient aussi
`8cd35db`), depuis **23:59:03 Douala** sur Hermes, sur accord explicite de
Franck. Sur PC, le script d'appel s'ouvre en grand panneau à gauche du
téléphone (Fermer = réduire, Afficher = rouvrir) ; la zone Rappels de groupe est
remise en forme.

Build live isolé du commit avec les variables publiques habituelles, dont
`VITE_CALL_WAITING_LINES=*` (identique à la release précédente, vérifié dans le
bundle). 270 fichiers ; seuls `index.html`, `main-eUCMMm7h.js` et
`main-CkAF3rLN.css` changent, anciennes ressources conservées. Archive faite
avec `COPYFILE_DISABLE=1` et sans métadonnées macOS (aucun `._*`), SHA-256
`990405cacc79a99efef6df8bdf39579c3ab65a7a2f1b3336113a620d98cc8d91`. 345 tests,
typage, lint et build réussis.

Après bascule : HTTPS et empreintes validés par le script, Caddy et supervision
actifs, page publique chargée avec le nouveau bundle sans erreur console. Aucun
compte client connecté ni appel réel. Aucune migration, aucun manuel modifié.

Sauvegarde et reçu : `/root/apisnix-phone-backups/20261117-script-rappels/`
(0700). Retour : repointer atomiquement `current` sur
**20261116-groupes-sonnerie**, sans redémarrage. Preuves locales :
`.work/script-rappels-20261117/`.

## Résultats des groupes de sonnerie dans le Journal — 16 novembre 2026

Release **`20261116-groupes-sonnerie`** (remplacée le 17 novembre), source `a16c00c`, depuis
**10:35:33 Douala** sur Hermes, sur accord explicite de Franck. Le Journal du
poste affiche « Répondu par un collègue » et « Appel de groupe sans réponse »
en neutre, jamais en manqué.

Build live isolé du commit avec les variables publiques habituelles, dont
`VITE_CALL_WAITING_LINES=*` (présence vérifiée dans le bundle, identique à la
release précédente). 270 fichiers ; seuls `index.html`, `main-D-M_2rtA.js` et
`main-BrcqbM-R.css` changent, anciennes ressources conservées pour les onglets
ouverts. 345 tests, typage, lint et build réussis.

Première tentative arrêtée par le script avant la bascule : l'archive faite sur
macOS contenait des fichiers `._*`. Dossiers inachevés retirés, archive refaite
avec `COPYFILE_DISABLE=1 tar --no-xattrs --no-mac-metadata`, puis publication
réussie. **Créer toute archive future de cette façon.**

Après bascule : HTTPS et empreintes validés par le script, Caddy et supervision
actifs, page publique chargée avec le nouveau bundle sans erreur console. Aucun
compte client connecté ni appel réel ; l'historique d'un vrai poste membre d'un
groupe n'a pas été consulté. Aucune migration, aucun manuel modifié.

Sauvegarde et reçu : `/root/apisnix-phone-backups/20261116-groupes-sonnerie/`
(0700). Retour : repointer atomiquement `current` sur
**20261115-transfert-ui**, sans redémarrage. Preuves locales :
`.work/groupes-sonnerie-20261116/`.

## Cinq lignes pour tous, messages lus, panneau de transfert — 15 novembre 2026

Deux releases le même soir, sur demande de Franck :

- **20261115-tous-postes**, source `c9a8579`, à **17:47:32 Douala** : build avec
  `VITE_CALL_WAITING_LINES=*` (toutes les lignes du téléphone autonome ; un
  téléphone intégré à un CRM doit rester nommé), messages vocaux marqués lus à
  l'écoute et bouton « Tout marquer comme lu ».
- **20261115-transfert-ui**, source `e0335b0`, à **20:09:38 Douala**, release
  active jusqu'au 16 novembre : panneau de transfert refait (choix en pleine largeur avec icône et
  explication, recherche de collègue, tuiles de fin de consultation). Publiée
  par-dessus `20261115-connection-tolerance` d'une autre session, dont le code
  est sur `main` et donc inclus.

Côté PBX le même jour : `call-limit=5` / `busylevel=5` dans les neuf modèles
`SIP_*_WEB` (99 postes actifs), voir `docs/CINQ_LIGNES_20261115.md` du dépôt de
gestion. **Garder `VITE_CALL_WAITING_LINES=*` dans tout build suivant** : sans
cette variable, tous les postes reviennent à une seule ligne côté navigateur.

344 tests, typage, lint et build dans le dossier isolé ; recette démo du
panneau (aucun débordement à 375 px) ; après bascule, HTTPS et empreintes
vérifiés par le script. Aucun appel réel fait par l'agent.

Sauvegardes : `/root/apisnix-phone-backups/20261115-tous-postes/` et
`/root/apisnix-phone-backups/20261115-transfert-ui/`. Retour : repointer
`current` sur **20261115-connection-tolerance**. Preuves locales :
`.work/tous-postes-20261115/`, `.work/transfert-ui-20261115/`.

## Alerte de connexion assouplie — 15 novembre 2026

Release active **`20261115-connection-tolerance`**, source `f46b2a9`, depuis
**19:06:58 Douala** sur Hermes. Audio > 600 ms ou pertes > 5 % pendant 10 s ;
HTTPS > 1 500 ms avec message serveur distinct. Quatre incidents en 30 s ;
récupération sous 500 ms et pertes ≤ 5 % pendant 10 s, anciens incidents effacés.
Rouge et timeout inchangés. Moteur identique à celui du CRM publié à 19:06:39.

Build live isolé du commit, variables publiques conservées (`VITE_APP_MODE`,
`VITE_SIP_DOMAIN`, `VITE_SIP_WSS_URL`, `VITE_CALL_WAITING_LINES`). 270 fichiers
vérifiés ; seuls `index.html` et le JS principal `main-D6KKuTFK.js` changent.
Anciennes ressources conservées pour les onglets ouverts. 344 tests, typage,
lint et build réussis (avertissement habituel de taille du bundle).

Simulations dans le navigateur intégré : message serveur, coupure, disparition
après stabilité ; CRM audio/serveur également contrôlé. Page publique après
bascule : nouveau bundle chargé, bandeau monté et masqué, aucune erreur console.
HTTPS et empreintes validés par le script ; Caddy et supervision actifs.
Aucun compte client connecté ni appel réel ; aucune migration, aucun manuel
modifié. Recharger les pages hors appel, sans interrompre les sessions ouvertes.

Sauvegarde intégrale vérifiée et reçu :
`/root/apisnix-phone-backups/20261115-connection-tolerance/` (0700).
`rollback.py` contrôle IP, release active et empreintes puis repointe atomiquement
`current` vers **`20261115-tous-postes`**, sans redémarrage ni restauration DB.
Preuves locales : `.work/connection-tolerance-20261115/`.

## Conférence à trois et messagerie vocale — 15 novembre 2026

Release active **20261115-conference-messagerie**, source `8ec0cc2`, depuis
**16:09:36 Douala** sur Hermes. Build live isolé à partir du commit, trois
variables publiques plus `VITE_CALL_WAITING_LINES=8522,test004` ; 270 fichiers,
seuls `index.html`, le JS et le CSS principaux changent. Anciennes ressources
conservées pour les onglets ouverts.

Dépendances publiées juste avant, dépôt de gestion : supervision Hermes
`20261115-messagerie-poste` (routes `/api/voicemail`, 16:06) et passerelle du
PBX avec le mode `voicemail` (15:59). Sans elles, l'onglet Messagerie vocale
affiche « indisponible » ; le reste du téléphone n'en dépend pas.

337 tests, typage, lint et build réussis dans le dossier isolé. Recette démo :
onglets Audio, écoute, suppression, conférence à trois puis « Quitter la
conférence ». Après bascule : HTTPS et empreintes vérifiés par le script,
Caddy et supervision actifs, page publique chargée avec le nouveau bundle, sans
erreur console. Chaîne réelle vérifiée de Hermes au PBX pour la liste d'une
boîte (18 messages) ; **aucun appel réel, aucune conférence réelle et aucune
suppression réelle n'ont encore été faits**.

Sauvegarde et reçu dans `/root/apisnix-phone-backups/20261115-conference-messagerie/`.
Retour : repointer atomiquement `current` sur **20261115-cinq-lignes**, sans
redémarrage. Preuves locales : `.work/conference-messagerie-20261115/`.

## Cinq lignes et attente puis appeler — 15 novembre 2026

Release active **20261115-cinq-lignes**, source `167e230`, depuis **15:35:22
Douala** sur Hermes. Frontend seul. Build live isolé à partir du commit, trois
variables publiques habituelles plus `VITE_CALL_WAITING_LINES=8522,test004` ;
270 fichiers, seuls `index.html`, le JS et le CSS principaux changent. Anciennes
ressources conservées pour les onglets ouverts.

Côté PBX (OVH, un dimanche, aucun canal sur ces postes) : `call-limit=5` et
`busylevel=5` dans le `conf_override` des seuls phones 8522 et test004, détail
et retour dans `docs/CINQ_LIGNES_20261115.md` du dépôt de gestion. Les autres
comptes gardent une ligne : ils ne sont pas dans la liste du build.

330 tests, typage, lint et build réussis dans le dossier isolé. Recette démo
bureau et mobile : trois appels qui sonnent ensemble, répondre, refuser,
reprendre, attente puis appeler, raccrocher le tiers, relier et quitter. Après
bascule : HTTPS et empreintes vérifiés par le script, Caddy et supervision
actifs, page publique chargée avec le nouveau bundle, sans erreur console.
**Aucun appel réel n'a encore validé cette release.**

Sauvegarde intégrale et reçu dans `/root/apisnix-phone-backups/20261115-cinq-lignes/`.
Retour : repointer atomiquement `current` sur **20261112-rappel2**, sans
redémarrage. Preuves locales : `.work/cinq-lignes-20261115/`.

## Réafficher la dernière saisie, puis appeler — 12 novembre 2026

Release active **20261112-rappel2**, source `eb73759`, depuis **20:40:19
Douala** sur Hermes. Demande de Franck : champ vide, Appeler ou Entrée
réaffiche la dernière saisie sortante (préfixes de route compris) sans appeler ;
un second appui la compose. Bouton actif dès qu'une saisie est mémorisée, même
hors ligne. La saisie est conservée par ligne dans le navigateur
(`localStorage`, `app/lastDial.ts`) et survit au rechargement. Frontend seul ;
270 fichiers, seuls `index.html` et `main-B0WFG8io.js` changent. 321 tests,
typage, lint, build live ; démo navigateur ; HTTPS et empreintes vérifiés.
Aucun appel réel ; manuels inchangés. Sauvegarde
`/root/apisnix-phone-backups/20261112-rappel2/`. Retour : repointer `current`
sur **20261112-redial**, sans redémarrage.

## Rappel du dernier numéro à clavier vide — 12 novembre 2026 (remplacé à 20:40 par l’entrée ci-dessus)

Appeler, ou Entrée, avec le champ vide rappelle la saisie originale du dernier
appel sortant accepté de la session, préfixes de route et zéros conservés ;
une saisie présente reste prioritaire. Mémoire vive seulement (remise à zéro à
la connexion, à la déconnexion et au rechargement). `parseDialInput` ne retire
plus le sélecteur 633 : les préfixes choisissent le trunk côté PBX. Affichage,
pays, journal et rapprochement des contacts inchangés (`33…`).

Release active **20261112-redial**, source `17515ea`, depuis **19:52:30
Douala** sur Hermes. Frontend seul ; build live isolé depuis Git avec les trois
variables publiques ; 270 fichiers, seuls `index.html` et le JS principal
(`main-Dec1kig8.js`) changent. 318 tests, typage, lint ; démo navigateur (clic,
Entrée, saisie invalide, 00633 et 90033 rappelés) ; HTTPS et empreintes
vérifiés par le script, page live sans erreur console. Aucun appel réel testé ;
manuels inchangés. Sauvegarde `/root/apisnix-phone-backups/20261112-redial/`.
Retour : repointer `current` sur **20261112-guide-v3**, sans redémarrage.

## Guide V3, durées en vert et suggestions — 12 novembre 2026

Release active **20261112-guide-v3**, source `74a5230`, depuis
**12:43:41 Douala** sur Hermes (feu vert de Franck). Frontend seul : durées
répondues et durées d'enregistrement en vert, suggestions du composeur sous le
bouton Appeler. Build live isolé (`.work/guide-v3-20261112`, mêmes variables
publiques), 313 tests, typage, lint et build réussis ; 270 fichiers, seuls
`index.html`, le JS et le CSS principaux changent ; HTTPS et empreintes vérifiés
par le script. Sauvegarde dans `/root/apisnix-phone-backups/20261112-guide-v3/`.
Retour : repointer `current` sur **20261111-audio-mobile**, sans redémarrage.

## Audio sur téléphone — 11 novembre 2026

Release précédente **20261111-audio-mobile**, source `ac4fe50`, depuis
**15:25:01 Douala** sur Hermes. Frontend seul : en classement par durée, la
date de l'appel reste visible sous le nom sur téléphone, et les onglets de
période défilent sur une ligne. Vérifié à 375 px en démo. Build live isolé,
313 tests, typage, lint et build réussis ; 270 fichiers, `index.html`, JS et
CSS principaux changés ; HTTPS et empreintes vérifiés par le script.
Sauvegarde dans `/root/apisnix-phone-backups/20261111-audio-mobile/`.
Retour : repointer `current` sur **20261111-gestion-features**, sans redémarrage.

## Fonctions d'équipe activables, connexion et Audio — 11 novembre 2026

Release active **20261111-gestion-features**, source `f56f709`, depuis
**14:45:25 Douala** sur Hermes. Frontend seul ; les fonctions affichées
suivent `policy.features` de la supervision **20261111-gestion-lot** publiée
juste avant (14:41:50). Build live isolé à partir du commit, mêmes trois
variables publiques ; 270 fichiers, seuls `index.html`, le JS et le CSS
principaux changent. Anciennes ressources conservées pour les onglets ouverts.

Contenu : dock Équipe limité aux fonctions activées dans Gestion (aide,
transfert, consignes, réponses, rappels de groupe, objectifs, coaching),
alerte de connexion sur timeouts répétés et perte audio, bandeau vert
« Connexion rétablie » 3 s, notification du raccrochage par un administrateur,
tri des audios par durée. 313 tests, typage, lint et build réussis dans le
dossier isolé ; HTTPS et empreintes vérifiés par le script, Caddy et
supervision actifs. Aucun appel réel.

Sauvegarde intégrale et reçu dans `/root/apisnix-phone-backups/20261111-gestion-features/`.
Retour : repointer atomiquement `current` sur **20261111-team-dock**, sans
redémarrage (sans features, l'ancienne release affiche tout comme avant).

## Équipe sous le clavier — 11 novembre 2026

Release active **20261111-team-dock**, source `e25d996`, depuis **13:56:17
Douala** sur Hermes. Frontend seul : pas de backend, de migration ni de
changement SIP. Build live isolé à partir du commit, mêmes trois variables
publiques ; 270 fichiers, seuls `index.html`, le JS et le CSS principaux
changent par rapport à la release précédente. Anciennes ressources conservées
pour les onglets ouverts.

309 tests, typage, lint et build réussis dans le dossier isolé. Recette démo
bureau et mobile, thèmes clair et sombre : menu Équipe absent, carte Équipe
sous le clavier, consigne lue, effacement simple et appui long, transfert
confirmé par la liste des collègues. Après bascule : HTTPS et empreintes
vérifiés par le script, Caddy et supervision actifs, page publique chargée
avec le nouveau bundle, sans erreur ni ressource non HTTPS. Aucun appel réel.

Sauvegarde intégrale et reçu dans `/root/apisnix-phone-backups/20261111-team-dock/`.
Retour : repointer atomiquement `current` sur **20261111-team-refresh**, sans
redémarrage. Preuves locales : `.work/team-dock-20261111/`.

## Correctifs de l'espace Équipe — 11 novembre 2026

Release active **20261111-team-refresh**, source `2bf84dc`, depuis
**13:23:52 Douala** sur Hermes. Frontend seul : pas de backend, de migration
ni de changement SIP. Build live isolé à partir du commit, mêmes trois
variables publiques `VITE_APP_MODE`, `VITE_SIP_DOMAIN`, `VITE_SIP_WSS_URL` ;
270 fichiers, dont 268 identiques à la release précédente (seuls `index.html`
et le bundle principal changent). Anciennes ressources conservées pour les
onglets ouverts.

309 tests, typage, lint et build réussis dans le dossier isolé. Recette en
démonstration : consigne lue (badge effacé aussitôt), rappel de groupe pris
puis appelé, transfert confirmé, aucune erreur console. Après bascule : HTTPS
et empreintes vérifiés par le script, Caddy et supervision actifs, page
publique chargée avec le nouveau bundle, sans erreur ni ressource non HTTPS.
Aucun appel réel lancé pour cette recette.

Sauvegarde intégrale et reçu dans `/root/apisnix-phone-backups/20261111-team-refresh/`.
Retour : repointer atomiquement `current` sur **20261109-audio-search**, sans
redémarrage. Preuves locales : `.work/review-fixes-20261111/`.

## Recherche dans Audio — 9 novembre 2026

Release active **20261109-audio-search**, source `d194f7c`, depuis
**18:23:39 Douala** sur Hermes. Backend compatible publié à 18:23:11.
Build live isolé à partir du commit, mêmes trois variables publiques
`VITE_APP_MODE`, `VITE_SIP_DOMAIN`, `VITE_SIP_WSS_URL` ; 270 fichiers
vérifiés, anciennes ressources conservées pour les onglets ouverts.

307 tests, typage, lint et build réussis. Recette en démonstration : nom,
numéro, pays, période, effacement, absence de résultat, espaces de fin et
lecture conservée pendant le filtre ; écran 390 px sans débordement.
Page publique rechargée avec le nouveau module, aucune erreur console,
ressources HTTPS conformes. Aucun appel réel lancé pour cette recette.

Sauvegarde intégrale et reçus protégés dans
`/root/apisnix-phone-backups/20261109-audio-search/`. Le `rollback.py`
contrôle release et empreintes puis repointe sur **20261109-round-speed**,
sans redémarrage. Retirer le frontend avant le backend si nécessaire.
Pas de migration ni changement SIP ; seule la supervision a été redémarrée
pour publier l'API. Santé 200 et quatre collecteurs connectés après publication.
Preuves locales : `.work/audio-search/`, captures dans `proofs/`.

## Bouton de vitesse du lecteur — 9 novembre 2026

Release **20261109-round-speed** sur Hermes. Le bouton rond de la vue Audio
reprend le cycle de la supervision (×1,0 → ×1,5 → ×2,0 → ×0,5). La barre
de lecture prend l'espace disponible et occupe sa propre ligne sur mobile.

Typage, lint, 305 tests et build live validés. Le navigateur a vérifié les
vitesses de lecture et le déplacement dans un audio de test, avec une barre
de 478 px dans un lecteur de 792 px et de 228 px sur une fenêtre de 375 px.
Publication statique uniquement. Sauvegarde et reçu dans
`/root/apisnix-phone-backups/20261109-round-speed/`. Pour retirer cette
version, repointer `current` vers `20261109-search-player` si
`20261109-round-speed` est toujours active.

## Recherche du journal et lecteur audio — 9 novembre 2026

Release **20261109-search-player**, publiée à 13:03:16 Douala après
`20261109-agent-journal-search`. ApisnixPhone transmet la recherche et la
direction au serveur avant pagination. La recherche par nom utilise les
contacts synchronisés du poste. Les indicatifs partagés peuvent couvrir
plusieurs pays. L'onglet personnel conserve sa recherche locale. Le lecteur
Audio reste visible au défilement, avec pause, position, vitesse, volume
et fermeture. La liste reste paginée par 50.

305 tests, typage, lint, build live et ressources HTTPS vérifiés.
Navigateur testé sur un résultat ancien, changement de page, audio
synthétique démarré loin dans la liste, pause, vitesse et déplacement.
Sauvegarde et reçu dans `/root/apisnix-phone-backups/20261109-search-player/`.
Retour de `current` vers `20261109-agent-history` si cette release est
toujours active. Ce retour peut précéder le retour backend sans migration.

## Historique paginé du poste — 9 novembre 2026

Release **20261109-agent-history**, publiée à 12:48:52 Douala. Le journal du
poste demande une seule page sur la période de trois mois. Dans cette ancienne
release, les filtres et la recherche étaient limités à la page affichée. Audio conserve ses
périodes, ajoute « 3 derniers mois », et demande les appels avec audio avant
pagination. Le journal personnel reste distinct. L'accès demeure limité
au poste de la session agent et à son attribution actuelle.

305 tests, typage, lint et build live. Navigateur testé sur des données
fictives (50/50/7), retour au début, changement de période et compteurs
stables. Copie de production pour 1502 : 2 603 entrées accessibles sur 53
pages dans chaque vue, 3 entrées sur la dernière, poste voisin refusé.
270 fichiers et ressources HTTPS vérifiés. Sauvegarde et reçu dans
`/root/apisnix-phone-backups/20261109-agent-history/`. Retour atomique de
`current` vers `20261109-daily-stats` si cette release est toujours active.
Aucune migration, modification du backend ou coupure d'appel.

## Statistiques quotidiennes du poste — 9 novembre 2026

Release **20261109-daily-stats**, publiée à 12:34:32 Douala après le backend
`20261109-phone-daily-stats`. L'historique demande les compteurs du jour en
plus de la page du journal. Si le backend est ancien ou que le jour reçu
est écoulé, les cartes du poste affichent « — ».

304 tests, typage, lint, build live et empreintes HTTPS vérifiés. Le
navigateur intégré charge `main-COTnuEEw.js` sans connexion à une ligne.
Sauvegarde et reçu dans `/root/apisnix-phone-backups/20261109-daily-stats/`.
Si cette release est toujours active, retour atomique de `current` vers
`20261109-call-diagnostics`. Le frontend et le backend peuvent être retirés
séparément. Aucune migration ni restauration de données.

## Motifs des refus SIP — 9 novembre 2026

Release précédente **20261109-call-diagnostics**, publiée à 10:54:16 Douala. Motifs
explicites traduits dans les trois langues pour la limite locale d'appels,
le crédit insuffisant, l'absence de tarif ou de route, la règle de routage
et le consentement requis. Un code générique reste générique si le détail
ne traverse pas le PBX. Les libellés déjà enregistrés sont conservés.

304 tests, typecheck, lint, build live et ressources HTTPS vérifiés. Le
formulaire public a chargé `main-BCdXKrmy.js` dans le navigateur intégré,
sans connexion de ligne ni appel réel. Archive SHA-256
`cbb3a1f4c73c3b7f57632a1fd16b493f3d79298002ec6626ce96eeaf0e5ac67f`.
Sauvegarde et reçu dans `/root/apisnix-phone-backups/20261109-call-diagnostics/`.
Si cette release est toujours active, retour atomique de `current` vers
`20261107-team-tools`. Aucun redémarrage ni restauration de données.

## Équipe, rappels partagés et transferts — 7 novembre 2026

Release active **20261107-team-tools**, source `572c489`, depuis **13:07:02
Douala**. Backend du même nom depuis 13:05:27, raccord PBX depuis 13:11:52.
Menu Équipe, rappels personnels ou de groupe, promotion et réservation avant
appel, consignes, objections, aide, qualité et objectifs. Transferts activables
par le superviseur ; aucune équipe activée à la livraison et Freelancer exclu.
[Contrat et limites](TEAM_WORKSPACE.md).

299 tests, typage/lint, build live exporté de Git et build conférence séparé
réussis. Trois paramètres publics conservés, aucune dépendance ajoutée.
270 fichiers vérifiés, assets précédents conservés pour les onglets ouverts.
Archive SHA-256 :
`9e99b98a4e5568105de344ca82b07373212e8162a5bdd1e7ebf3c5b62d37d83a`.
Empreintes HTTPS conformes ; `main-D9EJDex8.js` chargé dans le navigateur
intégré, formulaire public intact et aucune erreur console. Recette locale :
consigne lue, rappel partagé créé et réservé, transfert simulé et qualification
de fin d’appel conservée. Pas de conversation/audio réels transférés pour cette
recette ; aucun compte client connecté ni appel provoqué.

Identité Hermes, cible précédente et fichiers comparés avant publication.
Sauvegarde intégrale, manifestes, archive, `receipt.json` et `rollback.py` dans
`/root/apisnix-phone-backups/20261107-team-tools/`. Retour atomique vers
`20261107-supervisor-management`, sans restart Caddy/SIP ni restauration de
données. Recharger hors appel. Preuves locales ignorées : `.work/team-tools/`.

En cas de retrait backend, utiliser la release compatible avec les marqueurs de
promotion, **20261107-team-tools-rollback-compatible**, puis conserver la base
courante. Un ancien profil ne doit pas recréer un rappel partagé ; les données
collectives restent stockées mais ne sont plus visibles dans l’ancienne interface.
Procédure et clés protégées documentées uniquement dans le dépôt CRM privé
(`docs/SUPERVISION_OUTILS_EQUIPE_20261107.md`). Aucun manuel modifié ; build
conférence compilé pour contrôle mais non publié ni fonctionnellement modifié.

## Scripts d'appel supervisés — 7 novembre 2026

Publication précédente **20261107-supervisor-management**, source `359c090`, à
**12:04:44 Douala**. Backend du même nom actif depuis 12:03:51 ; Gestion expose
qualifications, script commun par équipe et activation explicite par poste.
Le script apparaît au-dessus du volume en conversation/attente, peut être réduit,
et disparaît à la fin de l'appel. Aucun poste activé par cette livraison.

294 tests, typage/lint et build live depuis un export Git isolé réussis.
Trois paramètres publics live conservés ; 270 fichiers vérifiés, anciennes
ressources reprises pour les onglets ouverts. Archive SHA-256 :
`61cd6dbdad4238f8cee8a35f22cc01cbc9461a670ee58bbffde9c5c67ea07492`.
Ressources HTTPS conformes, `main-0wM_zs3T.js` chargé dans le navigateur intégré,
formulaire public intact et aucune erreur console. Essai fictif : script
réductible, volume accessible et script absent après raccrochage. Le conflit de
clés React détecté pendant le développement a été corrigé et vérifié.

Sauvegarde intégrale protégée et `rollback.py` :
`/root/apisnix-phone-backups/20261107-supervisor-management/`. Le script vérifie
la cible active puis repointe atomiquement vers `20261106-connection-recovery350`.
Aucun restart Caddy/SIP ni restauration de données. Backend : deux tables
additives, anciennes données conservées, retrait documenté dans le dépôt privé
CRM (`docs/SUPERVISION_GESTION_20261107.md`). Preuves locales ignorées :
`.work/supervisor-management/`. Recharger hors appel ; aucun appel réel, compte,
manuels ou build conférence native modifiés.

## Retour à la normale sous 350 ms — 6 novembre 2026

En service **20261106-connection-recovery350**, source `286c217`, depuis
**13:20:58 Douala**. Le seuil de retrait orange/rouge passe à < 350 ms après
trois mesures consécutives ; déclenchement > 400 ms et temporisation conservés.
290 tests, typage/lint et build live isolé depuis Git réussis ; 52 tests CRM.
Build avec les trois paramètres publics actifs, dépendances du npm ci vérifié :
270 fichiers conformes, seuls index.html et le bundle principal changent.
Archive SHA-256 `236eb738374c37e86b4d95801ed0c2dbb935a02d2472dbb65e7de8b5bfa777e0`.

Ancienne release `20261106-connection-alert` contrôlée, sauvegarde intégrale
vérifiée sous `/root/apisnix-phone-backups/20261106-connection-recovery350/`
(0700), anciennes ressources conservées et bascule atomique. `rollback.py`
y contrôle la release active puis repointe sur `20261106-connection-alert`.
Aucune restauration DB ni restart ; Caddy/supervision actifs. Ressources HTTPS
conformes, nouveau `main-CiKpXVxg.js` chargé dans le navigateur intégré,
bandeau masqué et aucune erreur console. Pas de session client ni appel réel.
Preuves : `.work/releases/20261106-connection-recovery350/`. Raccord CRM aligné,
manuels inchangés ; actualiser les onglets hors appel pour charger ce réglage.

## Publication initiale de l’alerte — 6 novembre 2026

En service `20261106-connection-alert`, source `ec65f48`, depuis
**11:04:52 Douala le 6 novembre 2026**. Base `08fe0e2` conforme à
`20261105-qualifications`, trois paramètres publics live conservés.
Build isolé depuis Git / npm ci ; 270 fichiers vérifiés et anciennes ressources
conservées avant bascule atomique. Archive SHA-256
`9120b6c35b702391cf2370a4d20f3d7d36023a27d2c9928facf5b9b46c2ad47b`.
Caddy et supervision actifs sans restart ; page publique chargée dans le
navigateur intégré avec `main-BcAsHDeh.js` et bandeau masqué en liaison normale,
aucune erreur publique observée. L’erreur React de rechargement à chaud observée
pendant les modifications du banc local a disparu après recharge complète.
290 tests (289 de suite puis test supplémentaire du résultat tardif), typage,
lint et build ; simulation login dans le navigateur intégré en FR/ES, mobile
390 px sans débordement, orange/rouge/rétablissement vérifiés. Aucun compte réel
connecté ni appel provoqué. Fixture locale `tests/browser/connectionAlert.html`,
servie par Vite live uniquement pour tester le login avec délais simulés, sans
soumettre le formulaire. Les fixtures ne font pas partie du build publié.

La sonde PBX `connection-check.php` a été publiée et vérifiée avant bascule (204,
Cache-Control no-store, CORS anonyme) ; sans elle, le repli affiche une alerte
serveur après trois échecs. Sauvegarde protégée complète vérifiée :
`/root/apisnix-phone-backups/20261106-connection-alert/` avec manifestes, reçu,
archive et `rollback.py`. Pour revenir : ce script compare current à cette
release puis repointe atomiquement sur `20261105-qualifications`, sans restaurer
la base. Preuves locales `.work/releases/20261106-connection-alert/` et captures
simulées `.work/connection-alert/`. Actualiser les onglets hors appel seulement. Aucun changement backend, base, configuration SIP ou
manuel ; ne pas redémarrer de service. Détail privé : ALERTE_CONNEXION.md.

## Qualifications par groupe — 5 novembre 2026

Frontend **20261105-qualifications** actif depuis **15:49:04 Douala** sur Hermes,
après backend de supervision 20261105-qualifications-calendar à 15:47:45.
Options chargées par GET /api/qualifications, choix du groupe exclusivement
côté serveur à partir de la session de ligne (cookie ou embed). Rafraîchissement
après ouverture, chaque minute et au focus ; repli sur les options déjà chargées
si service indisponible. Aucun changement de SIP, microphone ou conférence native.

Typage, lint, 279 tests et build live réussis ; les trois paramètres publics
live de la version précédente sont repris. Vérification HTTPS par empreinte de
270 fichiers, anciens assets conservés pour les onglets ouverts. Sauvegarde
protégée sur Hermes : `/root/apisnix-phone-backups/20261105-qualifications/`.
Retour : comparer la cible active au reçu puis repointer atomiquement current
vers `/srv/apisnixphone/releases/20261028-volume`. Aucun restart Caddy ni
restauration de données ; la version précédente conserve les qualifications
standard et continue de sauvegarder les tags. Actualiser le téléphone hors appel
pour charger les nouveaux contrôles. Manuels clients inchangés. Contrat des
qualifications et retrait backend décrits dans le dépôt privé de gestion.

## Volume d’écoute pendant l’appel — 28 octobre 2026

Frontend `20261028-volume`, source `cb8288a`, actif depuis **18:03:49 Douala**.
Carte volume commune au repos et à l’appel, conservée en sonnerie, conversation,
attente, DTMF et fin d’appel. Valeur, commande audio et couleurs inchangées.
Typage/lint et build live isolé réussis ; parcours démo ordinateur/mobile
390 px, réglage 100→95 %, attente/reprise/DTMF/raccrochage, sans débordement
ni erreur console. Aucun compte réel connecté ni appel réel provoqué.

Hermes/IP et ancienne cible vérifiés. Sauvegarde intégrale protégée et manifeste
comparé : `/root/apisnix-phone-backups/20261028-volume/`. 270 fichiers vérifiés,
anciens assets conservés et paramètres live repris du JS actif ; bascule atomique
et empreintes HTTPS index/JS/CSS/SIP/SDK/service worker conformes. Caddy et
supervision actifs sans redémarrage. Formulaire public chargé avec
`main-Db-VHx4o.js`, aucune erreur/alerte console. PBX, base, backend, conférence
native et manuels inchangés ; aucune migration.

Retour : contrôler current sur cette release puis repointer atomiquement vers
`/srv/apisnixphone/releases/20261027-reglages`, sans restauration de base.
Preuves Softphone `.work/releases/20261028-volume/`, capture de démonstration
`.work/volume-call/mobile.png`. Archive SHA-256
`feab08205675e50c2cd50c5a2f4b344c9e792cc9cdbf9f27974d5492a709440b`.
Actualiser hors appel pour charger le correctif.

## Réglages sans vides et densité retirée — 27 octobre 2026

Frontend `20261027-reglages`, source `90701c6`, actif depuis **18:23:25 Douala**.
Deux colonnes indépendantes, une sur mobile ; espacement confortable unique.
Ancien champ `density` ignoré par l'affichage et conservé dans les profils pour
compatibilité. Aucun changement du serveur, de la base, du SIP ou de la conférence
PBX ; aucune migration ni mise à jour des manuels.

277 tests, typage/lint et build live isolé (`git archive` / `npm ci`) réussis.
Recette démo : 1440/1024/390 px, thèmes clair/sombre, libellés FR/ES, intervalles
16 px, absence du sélecteur et absence de débordement. Une erreur de contexte
React pendant le remplacement à chaud des modules de développement disparaît
après rechargement complet ; connexion et page Réglages sans nouvelle erreur.
Formulaire public vérifié avec `main-B3XeNouB.js`, aucune erreur/alerte console.
Aucun compte réel connecté ni appel provoqué.

Hermes/IP et cible précédente identifiés. Copie intégrale et manifeste comparés
sous `/root/apisnix-phone-backups/20261027-reglages/` (0700). 270 fichiers vérifiés,
anciens assets conservés, paramètres live repris du bundle actif. Bascule atomique,
contrôles HTTPS index/JS/CSS/SIP/SDK/service worker réussis ; Caddy et supervision
actifs sans redémarrage. Preuves `.work/releases/20261027-reglages/` et aperçus
`.work/settings-layout/`. Archive SHA-256 `066e5af1e28db12c843ad034cd14bf3f169677c297d0eb40dad9a399f60be8e0`.
Retour : vérifier current sur cette release, puis repointer atomiquement vers
`/srv/apisnixphone/releases/20261026-pays-credit`. Ne pas restaurer la base.
Actualisation hors appel pour charger la nouvelle interface.


## Diagnostic crédit et pays entrants — 26 octobre 2026

Frontend **`20261026-pays-credit`**, source `40cc59a`, actif depuis
**10:52:01 Douala** sur Hermes. 276 tests complets réussis, puis un test
supplémentaire de refus tardif et les 58 tests du contrôleur réussis (277 au
total). Typage/lint, build live isolé `git archive` / `npm ci` réussis.
Les trois paramètres live ont été repris du JS effectivement chargé par
l'index précédent. Pas de liste `VITE_CALL_WAITING_LINES` dans cette entrée
active avant publication ; cette absence est conservée, sans réactiver de pilote.

Hermes et ancienne cible vérifiés. Copie intégrale/manifeste de l'ancienne
release sous `/root/apisnix-phone-backups/20261026-pays-credit/` (0700),
270 fichiers du nouveau build vérifiés avant bascule atomique ; anciennes
ressources à empreinte conservées pour les onglets déjà ouverts. Index,
JS/CSS, bibliothèque SIP, SDK et service worker conformes en HTTPS depuis
Hermes ; navigateur intégré : `main-CzZJGOoq.js`, formulaire live visible,
aucune erreur/alerte console. Aucun compte connecté ni appel réel provoqué.
Caddy et supervision actifs, sans redémarrage ; PBX, backend, base et build
conférence PBX inchangés. Aucune migration. Actualiser hors appel.

Retour ciblé : vérifier `current` encore sur cette release et le repointer
atomiquement vers `/srv/apisnixphone/releases/20261023-conference-pilot` ;
ne pas restaurer la base. Preuves `.work/releases/20261026-pays-credit/`,
archive SHA-256 `d79d34f69a6de22a04d8cd48b6c3a0c1a51c9ccbcde79b6b1b946f3196b8039c`.

`APX-CREDIT` identifie un refus d’appel avec motif explicite de solde/crédit
insuffisant (ex. `Insufficient Balance 19`), transmis dans la phrase SIP ou
le texte de `Reason`. Les variantes françaises sont également reconnues.
Le statut SIP reste visible ; un 403 générique ou un refus de marge/tarif
ne permet pas ce diagnostic. Un 402 seul affiche « paiement requis ».
Si le PBX masque le motif opérateur, le navigateur garde le refus générique :
il faut alors un diagnostic serveur ciblé, pas une recharge déduite du seul code.
Le message est traduit FR/EN/ES, conservé dans l’historique observé seulement ;
aucun rattrapage des anciens motifs ni enrichissement du journal central.
Le repli pays FR/CA recalcule aussi les anciens entrants à l’affichage, sans
migration ni modification des numéros. Manuels clients inchangés.

## Conférence native VICIdial par équipe — 23 octobre 2026

Publication PBX distincte de Hermes : sources privées `agent-skin/conference/`,
page `admin-skin/apisnix-phone-api.php` et bundle Softphone `dist-conference/`.
Construire depuis `webphone/` avec `npm run build:conference`, puis publier le
bundle complet sous `/agc/apisnix/conference-phone/`, à la même origine que le CRM.
Ne pas remplacer la release du téléphone autonome par ce build dédié.

Le dépôt privé documente installation, sauvegarde protégée, manifeste final et
retour ciblé dans `docs/VICIDIAL_CONFERENCE_PRODUCTION_20261023.md`. Le service
`apisnix-conference` surveille les sessions ; état SQLite hors racine web.
Aucune migration des tables VICIdial, aucun redémarrage Asterisk, aucune équipe
cliente activée. Activation/désactivation administrateur : prochaine connexion,
les sessions en cours continuent selon leur bail. Pour retirer le module, désactiver
les équipes, attendre la déconnexion des sessions et utiliser le retour contrôlé ;
ne pas restaurer une base ou une configuration PBX globale.

Vérifications : 266 tests frontend, typage/lint, builds ordinaire et conférence ;
38 assertions PHP ; appels isolés manuel 138 s et automatique 63 s, attente/reprise,
pause après perte audio et refus serveur d’une reprise/appel manuel sans audio.
Les ressources PBX et fichiers vendor sont comparés au manifeste. Les routes,
affectations et services temporaires de recette sont nettoyés. Les releases
Hermes restent celles des rubriques historiques suivantes.

## Extension fiche client et pilote conférence — 23 octobre 2026

Frontend actif `20261023-conference-pilot`, source `58d81a9`, backend inchangé
`20261023-embed-api`. Typage/lint/build live et 266 tests frontend passent.
Aucune migration ni modification de Caddy pour cette extension. Les anciens
assets à empreinte ont été conservés pour les onglets déjà ouverts.

Sauvegarde protégée Hermes : `/root/apisnix-supervision-backups/20261023-conference-pilot/`.
Avant bascule, sauvegarde SQLite cohérente et intégrité vérifiée. Manifest du build
comparé après publication et après retrait du diagnostic audio temporaire.
Origine CRM temporaire retirée, équipe du phone restaurée, sessions de test
révoquées avec version utilisateur monotone (aucun retour à une ancienne version
de jeton). Le script audio synthétique n’est plus servi dans la release.

Retour frontend : vérifier le lien courant, repointer atomiquement vers
`/srv/apisnixphone/releases/20261023-embed-api`, puis contrôler SDK et page publique.
Ne pas restaurer SQLite globalement : les réglages temporaires du pilote sont
déjà retirés. Recette et limites : [VICIDIAL_PILOT](VICIDIAL_PILOT.md).
Détails PBX, sauvegardes et retour ciblé dans le dépôt privé de gestion.

## Intégration CRM administrable — 23 octobre 2026

Frontend et backend **`20261023-embed-api`**, actifs depuis **13:53:43 Douala**.
258 tests frontend, typage, lint et build live (270 fichiers) ; 226 tests backend
sur Hermes. Liste pilote double appel conservée. Rubrique de configuration dans
la supervision, nom « ApisnixPhone API » et sessions sans cookies tiers.
[Contrat, réglages et frontières](WEBPHONE_EMBED.md). Migration additive : deux
tables et un index dans SQLite supervision ; aucune donnée existante supprimée.

Caddy relaie `/embed` et `/embed/` vers le backend pour une CSP dynamique ;
autres routes toujours non encadrables, CORS public seulement pour SDK/modules
statiques, aucune ouverture CORS des API. `webphone_root` pointe sur le lien
frontend courant. Pas de wildcard d’origine ; aucun client activé par défaut.

Sauvegarde protégée cohérente (intégrité SQLite ok), anciennes releases,
configuration, Caddy et manifests conservés sur Hermes sous
`/root/apisnix-supervision-backups/20261023-embed-api/`.
Première bascule annulée : remplacement du fichier config sans son propriétaire,
donc lecture refusée au service. Service rétabli puis publication réussie avec
UID/GID/mode conservés. Brève interruption de supervision ; Asterisk et les
appels n’ont pas été redémarrés, collecte continue non garantie durant ce créneau.

Retour ciblé : vérifier les cibles et comparer les empreintes, repointer le
frontend vers `20261022-badge-manques`, le backend vers `20261022-offline-missed` ;
restaurer uniquement les changements du bloc téléphone Caddy, valider/recharger,
redémarrer seulement la supervision. Conserver SQLite courant et les changements
concurrents ; tables additives compatibles avec la release précédente. Ne jamais
restaurer globalement la base pour retirer cette interface. Détails opérationnels
et contrôles du pilote dans `docs/INTEGRATIONS_CRM.md` du dépôt privé de gestion.


Validation HTTPS finale : entrant 32 s et sortant interne 30 s, paquets/énergie
bidirectionnels avec tonalité synthétique ; session, journal, profil, audio Range,
isolation et révocation contrôlés. Banc et origine temporaires retirés,
classement initial du phone rétabli. Détails/limites dans WEBPHONE_EMBED.

## Construire et essayer l’intégration CRM — 23 octobre 2026

**Développement local uniquement ; aucune nouvelle release de production.**
`npm run build` produit maintenant aussi `dist/apisnix-embed.js` et ses modules
associés dans `assets/`. Publier le répertoire complet lors d’une future release.
Lancer la démo avec `VITE_APP_MODE=demo npm run dev -- --port 5185` depuis
`webphone/`, puis ouvrir `/integration-demo` (forçage du mode pour ne pas hériter
d’un `.env.local` live). Pas de compte PBX ni microphone nécessaires.
`VITE_EMBED_ALLOWED_ORIGINS` est une configuration publique de build, vide par
défaut en live. Ne pas ouvrir globalement l’iframe ou les API :
[procédure d’activation future, prérequis et limites](WEBPHONE_EMBED.md).
Essais réels du 23 octobre : poste pilote réactivé sur instruction explicite,
sauvegardes protégées et restauration de son classement dans le dépôt privé.
Circuit d’écho temporaire en mémoire retiré ; aucun déploiement, migration,
changement d’en-têtes ou redémarrage. Voir la [review](WEBPHONE_EMBED.md#review-et-essais-réels-du-23-octobre-2026).
Pour un banc SIP live local, autoriser explicitement l’origine HTTP loopback dans
`VITE_EMBED_ALLOWED_ORIGINS` et utiliser `npm run dev` : cette exception ne passe
pas dans le build live. Ne pas copier d’accès réels dans les fixtures ou le build.



## Badge des manqués serveur — 22 octobre 2026

**20261022-badge-manques**, source `2ea29c45d87b10d4f897f348eb11cf023e371414`,
active à **16:45:45 Douala** sur Hermes. Le badge Journal et le titre de l’onglet
comptent les manqués du serveur en mode réel, sans addition des appels locaux.
Flux partagé avec le Journal, actif depuis toutes les vues ; lecture acquittée
par une action explicite après chargement, pas par la reconnexion automatique.
Le repère existant de consultation reste dans le profil ; aucune migration.

236 tests, typage/lint/build live isolé. Contrôle du badge et de son acquittement
à 390 px dans le navigateur intégré, en démo : deux manqués rouges, puis seul
le rappel jaune après consultation. API simulée : chargement différé, erreur,
retour réseau/page, absence de doublon et réponse tardive après déconnexion.
Manuels clients inchangés ; aucun changement du backend, du PBX ou des données.

Configuration live et pilote conservés. Ancienne release comparée au manifeste,
copie protégée vérifiée sous `/root/apisnix-phone-backups/20261022-badge-manques/`,
bascule atomique et 267 fichiers contrôlés ; index, JS/CSS, bibliothèque SIP et
service worker identiques en HTTPS depuis Hermes et le Mac. Page live chargée.
Archive SHA-256 `6ef7cf017a10ee700a709dce5007449469f5732ec6e7e6bfa1ec07fecb44b7bf`.
Preuves : `.work/releases/20261022-badge-manques/`, captures `.work/badge-missed/`.
Retour ciblé après contrôle de current : repointer atomiquement vers
`/srv/apisnixphone/releases/20261022-offline-missed`. Aucun redémarrage nécessaire.


## Appels manqués hors connexion — publication du 22 octobre 2026

Frontend **20261022-offline-missed**, source `402f04f572c85b6f141889e51c768dc5571aceb3`,
activé à **16:32:00 Douala** sur Hermes :
`/srv/apisnixphone/current` → `/srv/apisnixphone/releases/20261022-offline-missed`.
Les entrants terminés sans réponse sont affichés « Manqué » dans le journal
serveur récupéré après connexion ; sortants et observations incomplètes conservés.
Configuration live et périmètre du pilote double appel repris de la release
précédente, sans secrets dans les sources. 230 tests, typage, lint et build live
isolé réussis. 267 fichiers ; archive SHA-256
`8ea639d4d855ef573c79dd1639f5525ec8a2dcfcef3b03db2a857e00e83cea38`.

Collecte complémentaire publiée avant le frontend depuis le dépôt privé :
observation des tentatives vers un poste connu même sans canal destinataire.
211 tests réussis sur la release serveur ; appel interne synthétique vers un
poste expérimental déconnecté : une seule entrée entrante sans réponse confirmée.
La reconnexion et l’isolation par ligne sont couvertes par les tests API.
Aucun appel client initié, aucune migration ; Asterisk n’a pas été redémarré.
Détails, sauvegardes serveur et retour dans la fiche privée
`APPELS_MANQUES_HORS_CONNEXION_20261022.md`.

Publication statique : ancienne release copiée et empreintes vérifiées dans
`/root/apisnix-phone-backups/20261022-offline-missed/` (0700), comparaison du
manifeste extrait, droits 0755/0644 lisibles par Caddy, bascule atomique.
Index, JS/CSS, bibliothèque SIP et service worker servis en HTTPS avec les
empreintes attendues, services actifs, écran live chargé dans le navigateur.
Preuves locales exclues de Git : `.work/releases/20261022-offline-missed/`.

Retour frontend : vérifier la cible actuelle, puis repointer atomiquement
`current` vers `/srv/apisnixphone/releases/20261022-couleurs-detail`, conservée.
Recharger hors appel. Conserver la base et les appels nouvellement collectés.
Les anciennes tentatives jamais enregistrées ne sont pas reconstituées.

## Couleurs du détail d’appel — 22 octobre 2026

**Release `20261022-couleurs-detail`, source `3978b5a`, active depuis 13:52:06
Douala.** Issue en pastille : répondu vert, annulé/manqué/échec/refusé rouge,
sans réponse/occupé jaune ambré ; icônes et accents sobres pour numéro/date/durée.
Build isolé, quatre variables de la release précédente conservées, pilote double
appel inchangé. 229 tests, typage, lint et build live réussis ; 267 fichiers,
archive SHA-256 `5897a78c9080346f62e047c134a1ecabe46ad1f4331f41df3b1b75d094e85287`.

Ancienne release comparée au manifeste, copie protégée 0700 et vérifiée dans
`/root/apisnix-phone-backups/20261022-couleurs-detail/`. Bascule atomique avec
retour automatique sur échec HTTPS. Index, JS/CSS, module SIP et worker conformes
depuis Hermes et le Mac ; formulaire live chargé avec le nouveau bundle dans
le navigateur intégré. Caddy et supervision actifs, sans redémarrage ni appel
client. Aucun changement PBX/backend/base, configuration réseau ou manuel.
Preuves : `.work/releases/20261022-couleurs-detail/`.

Retour ciblé : vérifier current encore sur notre release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261022-planification`.
Actualisation volontaire hors appel.

## Planification des rappels — 22 octobre 2026

**Release `20261022-planification`, source `dadcb14`, active depuis 13:22:32
Douala.** Calendrier mensuel, heures/minutes séparées, récapitulatif et confirmation
explicite des rappels (FR/EN/ES). Build isolé, mêmes quatre variables de build que
`20261020-son-coupure`, pilote double appel conservé. 229 tests, typage, lint et
build live réussis ; 267 fichiers, archive SHA-256
`7b3252f6483230f8adb936bb928ff3c8df68f1a024f5bc628ab94847e1414f04`.

Hermes identifié ; ancienne release comparée à son manifeste, copie intégrale
protégée 0700 et vérifiée dans
`/root/apisnix-phone-backups/20261022-planification/`. Permissions et lecture
Caddy vérifiées avant bascule atomique ; retour automatique prévu si HTTPS échoue.
Index, JS/CSS, module SIP et worker conformes depuis Hermes et le Mac. Caddy et
supervision actifs, sans redémarrage. Formulaire live et nouveau bundle chargés
dans le navigateur intégré ; aucun compte client connecté ni appel provoqué.
Preuves : `.work/releases/20261022-planification/`.

Retour ciblé : vérifier `current` encore sur cette release puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261020-son-coupure`.
Actualisation volontaire hors appel. Aucun changement backend, PBX, base,
configuration réseau ou manuels clients.

## Son de ligne coupée — 20 octobre 2026

**Release `20261020-son-coupure`, source `d70ceaa`, active depuis 13:37:57
Douala.** Remplace `20261020-sortie-icone`. Seul changement : son joué quand la
ligne se coupe (trois bips descendants façon batterie faible) et aide des
réglages FR/EN/ES. Build isolé du commit, mêmes variables que la release
précédente, liste `VITE_CALL_WAITING_LINES` du pilote conservée. 267 fichiers,
archive SHA-256 `92c5a5e6268611e5a446c441bc763ee76d14b4f43c7ffbd397f877625377699d`,
sans entrée AppleDouble. 227 tests, typage et lint réussis.

Current contrôlé sur la release précédente, copie protégée 0700 et manifeste
comparé dans `/root/apisnix-phone-backups/20261020-son-coupure/`. Bascule
atomique avec retour automatique si HTTPS échoue ; index, JS/CSS, module SIP et
worker conformes depuis Hermes et le Mac ; Caddy et supervision actifs, sans
redémarrage. Formulaire live chargé dans le navigateur intégré avec le nouveau
bundle ; son non écouté en ligne réelle (aucun REGISTER ni appel lancé).
Preuves dans `.work/releases/20261020-son-coupure/`.

Retour : vérifier current encore sur cette release puis repointer atomiquement
vers `/srv/apisnixphone/releases/20261020-sortie-icone`. Actualiser hors appel.
Aucun changement backend, PBX, TURN, données ou manuels clients.

## Sortie audio en icône — 20 octobre 2026

**Release `20261020-sortie-icone`, source `2609686`, active depuis 12:23:34
Douala.** Remplace `20261016-double-appel-pilote`. Build isolé du commit avec
les trois variables publiques et la même liste `VITE_CALL_WAITING_LINES` que le
pilote (valeur dans le dépôt privé), présente dans le bundle. 267 fichiers,
archive SHA-256 `91bae1388bd813990b68c18b87b14dec95339f9dea59851e082ba7df1622edf8`,
sans entrée AppleDouble. 227 tests, typage et lint réussis.

Hermes identifié, current contrôlé sur la release précédente ; copie protégée
0700 et manifeste comparé dans `/root/apisnix-phone-backups/20261020-sortie-icone/`.
Empreintes et lecture Caddy contrôlées avant bascule atomique, retour automatique
si HTTPS échoue. Index, JS/CSS, module SIP et worker conformes depuis Hermes et le
Mac ; Caddy et supervision actifs, sans redémarrage. Formulaire live chargé dans
le navigateur intégré avec le nouveau bundle ; aucun REGISTER ni appel réel.
Preuves dans `.work/releases/20261020-sortie-icone/`.

Retour : vérifier current encore sur cette release puis repointer atomiquement
vers `/srv/apisnixphone/releases/20261016-double-appel-pilote`. Actualiser hors
appel. Aucun changement backend, PBX, TURN, données ou manuels clients.

## Double appel entrant : pilote — 16 octobre 2026

**Release `20261016-double-appel-pilote`, source `a689351`, active depuis
14:18:34 Douala.** Build isolé du commit, `VITE_CALL_WAITING_LINES` limité au
compte autorisé (identité et mutation PBX dans le dépôt privé). Aucun `.env`
local copié dans l’archive ; autres comptes à une session. 267 fichiers,
archive SHA-256 `18dc388cfe306efcac10634f88debd0eee8b2abed6d71cae6d8a3a578b608a77`.

Hermes identifié, cible précédente `20261016-protection-appel` vérifiée et
sauvegardée avec manifeste intégral comparé sous
`/root/apisnix-phone-backups/20261016-double-appel-pilote/`. Empreintes et accès
Caddy validés avant la bascule atomique, retour automatique sur échec des
contrôles HTTPS. Index, JS/CSS, module SIP et worker vérifiés en HTTPS depuis
Hermes et le Mac avec validation TLS. Services actifs, formulaire public chargé
dans le navigateur intégré. Aucun redémarrage, migration ni modification TURN.

227 tests, typage et lint réussis. Banc local avec SIP.js et WebRTC natifs :
10 assertions, voix synthétique présente sur la conversation sélectionnée et
silence de l’autre, bascule, muet, refus du troisième, survie de la piste restante.
Interface du composant vérifiée à 390 px. Recette additionnelle avec le vrai
PBX entre 14:21 et 14:23 : deux appels entrants internes vers le compte pilote,
attente/reprise dans les deux sens, RTP échangé, troisième tentative refusée
par la limite serveur, reprise automatique du second après fin du premier.
Aucun prospect appelé, aucun micro physique utilisé. Deux fins de conversations
exposées au journal ; la persistance du Journal dans l’application complète
reste à inclure dans la recette terrain. Session de recette déconnectée,
aucun canal du compte laissé actif. Pas de validation acoustique iPhone présumée.

Preuves locales dans `.work/double-call/` et
`.work/releases/20261016-double-appel-pilote/`. Le dépôt privé décrit la sauvegarde,
les valeurs effectives et l’absence de changement des autres sections PBX.
Retour frontend : vérifier current toujours sur cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261016-protection-appel` ; remettre
aussi la limite du seul compte pilote via le retour ciblé privé. Actualisation
hors appel nécessaire. [Fonctionnement et recette](DOUBLE_APPEL_PILOTE.md).
Manuels clients inchangés.

## Protection contre le deuxième appel — 16 octobre 2026

**Release `20261016-protection-appel`, source `99bd261`, active depuis
13:48:58 Douala.** Un entrant supplémentaire est refusé en 486 avant admission
SIP.js quand la ligne est occupée, y compris pendant une préparation média
sortante ou une mise en attente. Reprise des entrants après libération de la
ligne. Aucun changement visuel, de codec, de volume ou de traitement sonore.

206 tests, typage, lint et build isolé réussis. Cinq cas ciblés avec moteur
SIP.js réel et transport local ; quatre cas de régression échouaient avant
correction. États actif/en attente du contrôleur simulés sans audio : ce
contrôle ne constitue pas une conversation réelle ni un test acoustique.
Test du formulaire public dans le navigateur intégré, sans REGISTER/appel.

Hermes identifié ; current contrôlé sur `20261016-sortie-audio`. Copie
protégée 0700 et manifeste comparé dans
`/root/apisnix-phone-backups/20261016-protection-appel/`. Build live du commit,
267 fichiers ; archive SHA-256
`c9e9ed9d9cf97ccebd9b37fe0230faf796209dec315fa2e5ffad1beb540f9544`.
Empreintes et accès Caddy contrôlés avant bascule atomique, retour automatique
si les contrôles HTTPS échouent. Index, JS/CSS, module SIP et worker comparés
en HTTPS depuis Hermes et le Mac avec validation TLS. Services actifs, sans
redémarrage. Preuves dans `.work/releases/20261016-protection-appel/`.

Retour ciblé : vérifier current toujours sur cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261016-sortie-audio`. Ce retour
rétablirait aussi l’ancienne faiblesse : conserver les limites serveur.
Actualiser les onglets hors appel pour prendre la correction. Aucune migration
ni modification PBX, base, TURN ou manuels clients ; pas de double appel activé.


## Sortie audio en appel — 16 octobre 2026

**Release `20261016-sortie-audio`, source `fcc737a`, active depuis 13:37:43
Douala.** Remplace `20261016-drapeaux-mobile`. Sélecteur commun Audio/appel,
actualisation des routes selon capacités du navigateur, libellés FR/EN/ES.
Ni changement de signalisation SIP ni traitement audio ajouté. Essai rendu
en conversation simulée dans le navigateur intégré ; 201 tests, typage,
lint, build isolé depuis le commit. La sélection physique sur iPhone reste
à confirmer ; le support API ne prouve pas la route effectivement entendue.

Hermes identifié, ancienne cible contrôlée. Sauvegarde protégée 0700 de
la release précédente et manifeste intégral comparé dans
`/root/apisnix-phone-backups/20261016-sortie-audio/`. 267 fichiers, archive
SHA-256 `1f8e5c43398b4fa7c962144b7dc37dacfc118fe3693b82584e614fea828c31b5`.
Bascule atomique avec retour automatique si contrôle HTTPS échoue. Index,
JS/CSS et worker conformes depuis Hermes et le Mac (curl, validation TLS
système ; le Python local n’avait pas sa chaîne CA). Caddy et supervision
actifs, sans redémarrage. Page live vérifiée dans le navigateur intégré,
aucun REGISTER ni appel réel lancé. Preuves ignorées dans
`.work/releases/20261016-sortie-audio/`.

Retour : vérifier current encore sur cette release puis repointer atomiquement
vers `/srv/apisnixphone/releases/20261016-drapeaux-mobile`. Actualiser hors
appel. Aucun changement backend, PBX, TURN, données ou manuels clients.


## Drapeaux du Journal sur mobile — 16 octobre 2026

**Release `20261016-drapeaux-mobile`, source `273fe65`, en service depuis
12:46:06 Douala.** Publication demandée par Franck : quand la colonne pays
est masquée, le drapeau connu apparaît dans la ligne secondaire sous
l'identité. `Journal.tsx` et `app.css` seulement ; détection, numéros,
qualifications et données conservés. Manuels clients non modifiés.

201 tests, typage et lint réussis ; rendu démo à 375/390 px en clair/sombre,
pays connus avec et sans contact, numéro interne sans drapeau inventé,
absence de débordement ; à 1366 px, seul le drapeau de la colonne pays reste
visible. Build live isolé depuis le commit (`git archive`, `npm ci`, variables
publiques usuelles), 267 fichiers, archive ustar contrôlée sans AppleDouble.
SHA-256 `f04c7af10e28c8a1b46eeaf7a7e315f550d87d85a84fe8d73b6b1e387ce69605`.

Hermes identifié, cible précédente `20261016-journal-lisible` revérifiée.
Sauvegarde protégée 0700 et copie intégrale vérifiée par manifeste dans
`/root/apisnix-phone-backups/20261016-drapeaux-mobile/` : ancienne cible,
copie/manifeste, archive source, manifeste et reçu. Empreintes des 267 fichiers
et lecture Caddy vérifiées avant bascule atomique ; retour automatique en cas
d'échec HTTPS. Caddy et supervision actifs sans redémarrage. Index, JS, CSS,
module SIP, worker, logo et SVG France conformes depuis le Mac. Navigateur
intégré : `index-BDNBWsOl.js`, `index-CKJdEmZa.css`, formulaire live sans erreur.
Aucun REGISTER ni appel lancé ; rendu du Journal vérifié en démonstration.

Preuves dans `.work/releases/20261016-drapeaux-mobile/`. Retour ciblé : vérifier
`current` encore sur cette release, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261016-journal-lisible`. Actualisation hors appel.
Aucune migration, mutation PBX/backend/base ou interruption de service.

## Journal lisible et carte verte en service — 16 octobre 2026

**Release `20261016-journal-lisible`, source `3f62d61`, en service de
10:23:30 à 12:46:06 Douala, remplacée par `20261016-drapeaux-mobile`, dont
elle est la cible de retour.** Publication explicitement demandée par Franck, après
validation du halo vert et signalement des qualifications coupées. Seul
`webphone/src/styles/app.css` change depuis `20261016-halos-verts` : carte
du temps en conversation verte et qualifications visibles en largeur réduite.
Contrôles locaux : 201 tests, typage, lint, rendu de 375 à 1920 px, clair et
sombre, une/deux qualifications, aucun débordement des lignes contrôlées.
Build live isolé depuis le commit (`git archive`, `npm ci`, trois variables
publiques usuelles), 267 fichiers ; archive ustar sans AppleDouble, SHA-256
`47ec53c1e12ee9128fff6c645462c6befba885a5fea4da59a3d49a68e28da7e3`.

Hermes identifié et cible `current` vérifiée avant mutation. Sauvegarde 0700
`/root/apisnix-phone-backups/20261016-journal-lisible/` : copie complète de
l'ancienne release vérifiée par manifeste, ancienne cible, archive et
manifeste source, reçu. Extraction et 267 empreintes contrôlées, droits
0755/0644 et lecture Caddy vérifiés avant bascule atomique ; retour automatique
si les contrôles HTTPS échouent. Index, JS, module SIP, CSS, worker et logo
conformes depuis le Mac ; index `no-cache`, CSP/HSTS/Permissions-Policy
conservés. Caddy et supervision actifs, sans redémarrage. Navigateur intégré :
formulaire live avec `index-DbJmXBJt.js` et `index-D1Ap0eoK.css`, aucune erreur
console. Aucun REGISTER ni appel provoqué ; rendu du Journal vérifié en démo.

Preuves, source, journaux, archive, manifeste, script et reçu :
`.work/releases/20261016-journal-lisible/`. Retour ciblé : vérifier `current`
encore sur cette release, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261016-halos-verts`. Actualiser les onglets hors
appel. Aucun changement PBX, backend, base ou manuel client.

## Halos verts en service — 16 octobre 2026

**En service du 16 octobre 2026, 10:10:48 à 10:23:30 Douala ; source `b16f738`.
Remplacée par `20261016-journal-lisible`, dont elle est la cible de retour.**
Publiée sur Hermes à la demande de Franck (« publies »). Depuis
`20261016-vert-boutons`, seuls `webphone/src/styles/app.css` et `tokens.css`
changent côté code (halos verts : anneau et onde de l'avatar, lueur de la carte
d'appel, anneau du logo de connexion et du bouton Téléphone compact).
Construction live isolée depuis le commit (`git archive`, `npm ci`, typage,
lint, 201 tests, build avec les trois variables publiques usuelles) ;
267 fichiers, `index-C-2WUrXN.js`, `lib-D6GnlXuO.js`, `index-BsMbbKYL.css`.
Archive bsdtar sans entrée AppleDouble (propriétaire root, contrôlée par
`tarfile`), SHA-256
`e19f0215cc4b6fa27ab784317524346ea960e53b9d580486fa023ebd5c911dd8`.
Archive, empreintes, manifeste JSON, journaux, source du commit (sans
`node_modules`), script de publication, reçu et capture de la page publique
dans `.work/releases/20261016-halos-verts/`. Publication : `current`
revérifié sur `20261016-vert-boutons` et absence des cibles contrôlée,
`/tmp/apisnix-halos-verts/` créé en 0700, archive, manifeste et script
déposés par `scp` puis contrôlés sur place (même SHA-256, 267 fichiers, aucune
entrée AppleDouble) ; `publish.py` (celui de `20261016-vert-boutons` adapté)
lancé en root : sauvegarde 0700 `/root/apisnix-phone-backups/20261016-halos-verts/`
(ancienne cible, copie intégrale et manifeste de la release précédente,
archive, manifeste source, reçu), extraction, 267 empreintes identiques au
manifeste, droits root 0755/0644, lecture par caddy testée, bascule atomique
du lien, empreintes HTTPS vérifiées depuis Hermes, reçu écrit à 10:10:48.
Contrôles après bascule depuis le Mac : index, JS, module SIP, CSS, worker et
logo servis en HTTPS identiques au manifeste, index `no-cache`, assets
immuables, repli SPA 200 sur `/lien` et sur une route inconnue, CSP, HSTS et
Permissions-Policy présents ; Caddy et supervision actifs, Caddy non
redémarré ; page publique chargée dans le navigateur intégré avec les
nouveaux JS et CSS, anneau du logo vert, aucune erreur console, aucun
REGISTER ni appel (formulaire non soumis). Retour ciblé : vérifier `current`
sur `20261016-halos-verts`, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261016-vert-boutons`. Actualiser les pages hors
appel. Aucune mutation PBX, backend, TURN ni base. Manuels clients inchangés.

## Vert étendu et boutons supervision — 16 octobre 2026

**Release `20261016-vert-boutons` en service du 16 octobre 2026, 09:56:55, au 16 octobre 10:10:48 Douala ; source `29c6400`. Remplacée par `20261016-halos-verts`, dont elle est la cible de retour.**
Elle remplace `20261015-boutons-supervision` (préparée depuis `828c2f0`, jamais
publiée, désormais dépassée) : elle porte à la fois les boutons au style des
cartes de supervision (`828c2f0`) et le vert de la connexion étendu à toute
l'application (`29c6400`). Depuis la release en service `20261016-connexion-verte`,
seuls `webphone/src/styles/app.css` et `tokens.css` changent côté code.
Construction live isolée depuis le commit (`git archive`, `npm ci`, typage,
lint, 201 tests, build avec les trois variables publiques usuelles) ;
267 fichiers, `index-MDhmU4Av.js`, `lib-Bp8skobL.js`, `index-B9Zdk5w1.css`.
Archive bsdtar sans entrée AppleDouble (propriétaire root, contrôlée par
`tarfile`), SHA-256
`fdd0e6b4137c1d4208aad53056524102ebc0bd11af6125160defd9d5499be5f4`.
Archive, empreintes, manifeste JSON (`source`, `files`, `archive_sha256`),
journaux, source du commit (sans `node_modules`), script de publication et
capture du démarrage local dans `.work/releases/20261016-vert-boutons/`.
Bundle construit servi en local (`vite preview`) et ouvert dans le navigateur
intégré : écran de connexion vert affiché, JS et CSS chargés avec les noms du
manifeste, aucune erreur console, aucun REGISTER ni appel (formulaire non
soumis). Le script de publication est celui de `20261016-connexion-verte`
avec les cinq chemins adaptés : il exige `current` encore sur
`20261016-connexion-verte`, sauvegarde cette release et son manifeste dans
`/root/apisnix-phone-backups/20261016-vert-boutons/`, extrait l'archive,
contrôle tous les fichiers et leur lecture par Caddy, bascule atomiquement,
vérifie les empreintes HTTPS puis écrit le reçu ; échec = retour automatique.
**Publiée sur Hermes à 09:56:55 Douala** avec l'accord explicite de Franck
(« fais la release et publies ») : copie `scp` de l'archive, du manifeste et du
script dans `/tmp/apisnix-vert-boutons/` (le mode automatique de la session de
préparation refusait la copie ; la session principale l'a passée sous la forme
autorisée), empreinte et 267 fichiers recontrôlés sur Hermes (0 AppleDouble),
`current` encore sur `20261016-connexion-verte`, puis `publish.py` : sauvegarde,
extraction, droits, bascule atomique, empreintes HTTPS conformes, Caddy et
supervision actifs, reçu écrit. Index et assets revérifiés depuis le Mac par
`curl` (les certificats de Python 3.14 du Mac ne valident pas le site, `curl`
oui). Aucun appel en cours au moment de la bascule n'a été contrôlé : procédure
lancée dans la foulée de la demande. Retour ciblé : vérifier `current` sur
`20261016-vert-boutons`, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261016-connexion-verte`.
Actualiser les pages hors appel. Aucune mutation PBX, backend, TURN ni base.
Manuels clients inchangés.

## Écran de connexion vert — 16 octobre 2026

**En service `20261016-connexion-verte` depuis le 16 octobre 2026, 09:14:59 Douala ; source `0235a64`.**
Publiée sur Hermes avec l'accord explicite de Franck donné dans la conversation.
Seul `webphone/src/styles/app.css` change côté code (écran de connexion vert :
halos animés, carte en verre, bouton épuré et bombé, thème sombre) ; elle
contient aussi les boutons de `20261015-boutons-supervision`, jamais publiée,
qu'elle remplace. Construction live isolée depuis le commit (`git archive`,
`npm ci`, typage, lint, 201 tests, build avec les trois variables publiques
usuelles) ; 267 fichiers, `index-hC3WxFJp.js`, `lib-DPC09FVc.js`, `index-BMJLWQmP.css`. Archive ustar écrite
par `tarfile` (propriétaire root, 0644/0755, sans entrée AppleDouble), SHA-256
`6c9669542228fe61914347849272ea660b5ab756e72328307999fed539d1cf29`.
Archive, empreintes, manifeste JSON (`source`, `files`, `archive_sha256`),
journaux, source du commit (sans `node_modules`), script de publication et
captures (bundle construit servi par `vite preview` ; démo à 375 px et en thème
sombre) dans `.work/releases/20261016-connexion-verte/`. Aucune erreur console, aucun
REGISTER ni appel. Publication : `current` revérifié sur `20261014-early-media-fix` juste avant,
`/tmp/apisnix-connexion-verte/` créé en 0700 et archive, manifeste et script
déposés par `scp` puis contrôlés sur place (même SHA-256, 267 fichiers, aucune
entrée AppleDouble) ; `publish.py` (celui de `20261014-early-media-fix` adapté) lancé
en root à 09:14:54 : sauvegarde 0700
`/root/apisnix-phone-backups/20261016-connexion-verte/` (ancienne cible, copie
intégrale et manifeste de la release précédente, archive, manifeste source,
reçu), extraction, 267 empreintes identiques au manifeste, droits root
0755/0644, lecture par caddy testée et écriture refusée, bascule atomique du
lien, empreintes HTTPS vérifiées depuis Hermes, reçu écrit (`receipt.json`,
copie locale dans `.work/releases/20261016-connexion-verte/`). Contrôles après
bascule : depuis le Mac, index, JS, module SIP, CSS, worker et logo servis en
HTTPS identiques au manifeste, index `no-cache`, assets immuables, repli SPA
200 sur `/lien` et sur une route inconnue, CSP, HSTS et Permissions-Policy
inchangées ; Caddy et supervision actifs, Caddy non redémarré ; page publique
chargée dans le navigateur intégré avec les nouveaux JS et CSS, écran vert,
aucune erreur console, aucun REGISTER ni appel (formulaire non soumis). Retour
ciblé : vérifier `current` sur `20261016-connexion-verte`, puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261014-early-media-fix`. Actualiser
les pages hors appel. Aucune mutation PBX, backend, TURN ni base. Captures de
connexion des trois guides refaites sur l'écran vert par la session Manuels
(`17afd31`).

## Boutons au style de la supervision — 15 octobre 2026

**Release `20261015-boutons-supervision` préparée, jamais publiée ; source `828c2f0`. Remplacée par `20261016-vert-boutons`, ne plus la publier.**
Seul `webphone/src/styles/app.css` change côté code (boutons importants au
style des cartes d'agents du temps réel). Construction live isolée depuis le
commit (`git archive`, `npm ci`, typage, lint, 201 tests, build) ; 267 fichiers,
`index-BohODnyM.js`, `lib-C-zO-k_q.js`, `index-b2Iz_1no.css`. Archive bsdtar
sans entrée AppleDouble (contrôlée par `tarfile`), SHA-256
`535dc9ec50c282d0fab5a77e19b9f389edbcfce4077cb8f89884865ef3cbaa0a`.
Archive, empreintes, manifeste JSON (`source`, `files`, `archive_sha256`),
journaux, source du commit (sans `node_modules`), script de publication et
capture du démarrage local dans `.work/releases/20261015-boutons-supervision/`.
Bundle construit servi en local (`vite preview`) et ouvert dans le navigateur
intégré : formulaire de connexion affiché avec le nouveau bouton (rayon 12 px),
index, JS, CSS et logo chargés avec les noms du manifeste, aucune erreur console.
Aucun REGISTER ni appel. Le script de publication est le même que pour
`20261014-early-media-fix` : il exige `current` encore sur
`20261014-early-media-fix`, sauvegarde cette release et son manifeste dans
`/root/apisnix-phone-backups/20261015-boutons-supervision/`, extrait l'archive,
contrôle tous les fichiers et leur lecture par Caddy, bascule atomiquement,
vérifie les empreintes HTTPS puis écrit le reçu ; échec = retour automatique.
**Publication sur Hermes à lancer par Franck** après dépôt de l'archive, du
manifeste et du script dans `/tmp/apisnix-boutons-supervision/`. Retour ciblé
après publication : vérifier `current` sur `20261015-boutons-supervision`, puis
le repointer atomiquement vers `/srv/apisnixphone/releases/20261014-early-media-fix`.
Actualiser les pages hors appel. Aucune mutation PBX, backend, TURN ni base.
Manuels clients inchangés.

## Correctifs early media — 14 octobre 2026

**En service `20261014-early-media-fix`, source `ab1effc`, à 17:33:00 Douala.**
267 fichiers ; archive SHA-256
`1470408ee6076da0f56577d342c91e1a9516ff1a9e703197d4be18acaffd92d8`.
Reçu et manifeste dans `.work/releases/20261014-early-media-fix/`.
Correction : chargement HTTP natif et arrêt de
la tonalité si la piste distante est déjà disponible. 201 tests, typage et lint
réussis ; GET des réglages et POST du bilan vérifiés dans le navigateur réel
avec données fictives. Les tests reproduisaient les erreurs avant correction.
Publication frontend seule sur Hermes, sans mutation PBX, backend ni TURN.
Sauvegarde protégée vérifiée `/root/apisnix-phone-backups/20261014-early-media-fix/`.
Le script a exigé `current` encore sur `20261014-early-media`, sauvegarde son contenu,
contrôle tous les fichiers puis bascule atomiquement ; échec HTTPS = retour.
Retour ciblé : vérifier `current` sur `20261014-early-media-fix`, repointer vers
`/srv/apisnixphone/releases/20261014-early-media`, actualiser hors appel.
Ce retour réintroduit les deux défauts. Services actifs et empreintes HTTPS
(index, JS, CSS, bundle SIP, worker) vérifiés après bascule. Rappel réel : son
immédiat confirmé, écho résiduel très bas accepté. Bilan média reçu sur un essai
ultérieur ; ICE/DTLS restent après `answeredMs`. La route serveur forçait la
sonnerie avec `Dial` option `r`, qui interdit l’audio avant réponse et retient
le 183. Depuis 19:34:45, un `Progress()` limité au peer Fcadyn014 précède ce
`Dial` (appliqué par Franck avec `config/dialplan/early_media_014.py` du dépôt
privé, sauvegarde et retour `rollback` documentés là-bas). **L’early media
effectif reste à valider par un appel de 014 et son bilan média.** Aucun test
Android ne peut être remplacé par un appel depuis le Mac. Manuels clients inchangés.

## Early media par ligne — 14 octobre 2026

**En service `20261014-early-media`, source `d83fd71`, à 17:07:00 Douala**,
publication lancée par Franck avec le script préparé (refusé au mode automatique
de l'agent), puis contrôlée : `current` sur la release, 267 fichiers, empreintes
HTTPS d'index, JS, CSS, bundle SIP et worker conformes au manifeste, Caddy,
supervision et relais actifs, reçu dans `/root/apisnix-phone-backups/20261014-early-media/`
(copie et manifeste de `20261014-refresh-help`, archive, manifeste source).
Dossier temporaire de dépôt supprimé. Motif : sur le réseau lent de Fcadyn014, le client ignorait le SDP du 183 et
négociait ICE puis DTLS au 200 OK, soit 4 à 8 s de silence après décroché
(comparaison chiffrée dans le dépôt privé, `COMPARAISON_PORTSIP_WEB_FCADYN_20261014.md`).
Le serveur choisit désormais par ligne `earlyMedia` et peut ne délivrer aucun
serveur TURN ; la sonnerie locale cesse seulement quand l'audio distant du 183
est réellement reçu. Lignes hors pilote inchangées.

Construction live isolée depuis le commit, `npm ci` puis build ; 267 fichiers,
archive SHA-256 `45741068922f3fd7fa113f6f0997c04a7718689583f4b166bcbebbb33c97f3b9`,
sans entrée AppleDouble. 198 tests, typage, lint et build réussis. Archive,
manifeste, script et journaux locaux dans `.work/releases/20261014-early-media/` ;
copies déposées sur Hermes dans `/tmp/apisnix-early-media/` (archive vérifiée par
empreinte, script compilé). Bundle construit servi en local (`vite preview`) et
ouvert dans le navigateur intégré : formulaire de connexion affiché, index, JS,
CSS et logo chargés avec les noms du manifeste, aucune erreur console (le seul
404 relevé précède le démarrage du serveur local). Aucun REGISTER ni appel. Backend `20261014-early-media` déjà en service à
16:56:07 et réglage `turn.json` de 014 (`none` + early media) appliqué à 16:58 :
la revue ultérieure a toutefois identifié un fetch natif invalide : cette
release ne chargeait pas le choix dans le navigateur testé. Voir les correctifs ci-dessus.

Le script de publication (conservé dans `.work/releases/20261014-early-media/`)
a exigé `current` encore sur `20261014-refresh-help`, copié cette release avec son
manifeste dans la sauvegarde, extrait l'archive, vérifié le manifeste et la lecture
par Caddy, basculé atomiquement, contrôlé les empreintes HTTPS puis écrit le reçu ;
il aurait repointé l'ancienne release si un contrôle avait échoué. Retour ciblé :
vérifier `current` sur `20261014-early-media`, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261014-refresh-help`. Actualiser les pages hors appel.
Essai réel attendu sur 014 : lire dans les rapports média `iceConnectedMs` et
`dtlsConnectedMs` inférieurs à `answeredMs`, puis comparer avec la variante relais.
Manuels clients inchangés.

## Conseil d'actualisation à la connexion — 14 octobre 2026

**En service `20261014-refresh-help`, source `11832f5`, à 15:56:55 Douala.**
Message « Connexion au serveur impossible » précisé sur demande de Franck :
vérifier le réseau, puis actualiser la page si Internet fonctionne à nouveau,
car une ancienne liaison peut rester bloquée. Textes FR/EN/ES, aucune modification
des tentatives SIP ni des manuels. Diagnostic Fcadyn006 dans le dépôt privé :
connexion naturelle réussie, hypothèse de page ancienne après publication,
aucune cause navigateur certaine revendiquée.

Construction live isolée et source comparée au commit : 192 tests, typage,
lint et build réussis ; 267 fichiers. Échec de connexion entièrement local
avec identifiants fictifs vérifié dans le navigateur intégré, nouveau texte
visible ; capture `.work/releases/20261014-refresh-help/preview.jpg`.
Page publique chargée sans erreur console ; aucun REGISTER client ni appel.

Bascule atomique depuis `20261014-media-relay`, copie complète/manifeste de
l'ancienne release vérifiés. Sauvegarde protégée
`/root/apisnix-phone-backups/20261014-refresh-help/`, archive SHA-256
`dfdf3b2e638dcc9ab723d0b5f6920aa72ad8c43d8cf4ccd38e1bfd023f0fba19`.
Empreintes HTTPS index/JS/CSS/SIP/worker conformes, Caddy et supervision actifs.
Aucun redémarrage, migration DB, changement PBX, compte ou relais média.
Retour ciblé : vérifier current encore sur cette release, puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261014-media-relay`.
Actualiser volontairement les anciennes pages hors appel pour recevoir le texte.

## Relais WebRTC ciblé — 14 octobre 2026

**Frontend `20261014-media-relay`, source `09fb87f`, 14:54:32 Douala.**
Build live isolé depuis le commit, npm ci puis build ; 267 fichiers. Archive
SHA-256 `d87bc5f740cacdc5802207a8d28dffdcbc65505b7211c151bd2f17209d9caf6e`.
Typage, lint, 192 tests et build validés. Navigateur intégré : allocation TURN
UDP/TCP et détection d'un relais indisponible avant appel, sans micro ni SIP.
Sonde synthétique réseau vers le PBX réussie dans les deux transports, y compris
après restriction des sorties du relais. Formulaire live chargé sans connexion
cliente ; aucune conversation Android réelle de validation à cette étape.

Sur Hermes, copie complète/manifeste de la release précédente vérifiés avant
bascule atomique depuis `20261014-notification-offer`. Sauvegarde protégée :
`/root/apisnix-phone-backups/20261014-media-relay/` ; build/script/manifeste locaux
`.work/releases/20261014-media-relay/`. Index, JS, CSS, bundle SIP et worker
notifications servis en HTTPS avec les empreintes attendues. Caddy actif.

API `/api/webphone-ice` et `/api/webphone-media-report` livrées par la supervision,
avec sélection privée de lignes ; aucune credential TURN dans le frontend.
Le relais et son autorisation sont documentés dans Gestion_CRM-APISNIX,
`docs/TURN_WEBRTC_20261014.md`. Son installation ajoute un service distinct et
ses règles réseau ciblées sur Hermes ; aucune configuration PBX modifiée.
Le service HTTP de supervision a été brièvement redémarré, sans migration DB.

Retour frontend : vérifier current encore sur cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261014-notification-offer`.
Les paramètres du pilote peuvent être désactivés indépendamment côté serveur.
Ne pas arrêter le relais pendant une conversation qui l'utilise. Aucun retour
PBX/DB global. Actualiser les onglets hors appel pour recevoir la version.
La disparition des silences et coupures doit être confirmée par les utilisateurs.
Manuels clients inchangés.


## Notifications et message 480 — 14 octobre 2026

**En service `20261014-notification-offer`, source `15c0ffe`, à 14:07:02 Douala.**
Précédente cible vérifiée `20261014-audio-direct`. Build live isolé depuis le
commit, npm ci ; 267 fichiers. Archive SHA-256
`337dc4e35fb76da6e454ecdb03bab6f1f2c5d434b79ed50d3125f8f2da9cf3ac`.
Sauvegarde 0700, manifeste, archive et reçu sur Hermes dans
`/root/apisnix-phone-backups/20261014-notification-offer/`. Bascule atomique,
lecture Caddy testée ; empreintes HTTPS index/assets/SIP/worker conformes,
worker servi avec type JavaScript, services actifs sans redémarrage.
Formulaire publié sans erreur console ; offre validée en scénario entièrement
simulé à 390 px, fermeture Plus tard vérifiée. Aucun essai Android réel.
Sources/archives/reçu de construction locaux sous
`.work/releases/20261014-notification-offer/` ; capture fictive dans
`.work/notification-preview/notification-mobile.png`. Retour ciblé : vérifier
que current pointe encore cette release puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261014-audio-direct`.
Aucune mutation PBX, route, compte ou base.
Nouveau fichier `/notifications-sw.js`, servi par la même origine sous la CSP
existante `default-src 'self'`. Le worker n'a pas de fetch/cache ni de push.
Après rollback vers `20261014-audio-direct`, le worker peut rester enregistré
mais n'intercepte pas les pages ; les nouveaux clients n'envoient plus d'alertes
par ce mécanisme. Ne pas effacer globalement les préférences du navigateur.
La proposition dépend de l'état de permission du navigateur ; en cas de refus,
la réautorisation se fait dans les paramètres du site. Actualiser hors appel.
Aucun appel réel ni permission accordée sur un appareil client pendant les tests.


## Micro direct et sonnerie — 14 octobre 2026

**En service `20261014-audio-direct`, source `5c6b523`, à 13:50:31 Douala.**
Ancienne cible contrôlée sur Hermes `20261013-annonces`. Build live isolé
depuis le commit avec npm ci ; 266 fichiers. Archive SHA-256
`0509ab1691a925c283af2e6052290fc6f6e6c3385a4ccfc410d4c5ac2b623a60`.
Bascule atomique après copie protégée de la précédente release, manifeste
vérifié et lecture Caddy testée. Sauvegarde 0700 et reçu dans
`/root/apisnix-phone-backups/20261014-audio-direct/` ; archive, manifestes et
script de publication locaux dans `.work/releases/20261014-audio-direct/`.
Index et assets JS/CSS/SIP vérifiés par empreinte via HTTPS ; services Caddy
et supervision actifs. Formulaire live contrôlé dans le navigateur intégré,
sans erreur console. Curseur micro absent et aperçu de sonnerie fonctionnel
en démonstration ; la perception audio réelle et le délai après décroché
restent à valider lors d'un prochain appel autorisé.
Pas de migration serveur : les profils passent à `micGain: 100` lors de leur
chargement/sauvegarde par le nouveau client. Les onglets déjà ouverts doivent
être actualisés hors appel. Aucun redémarrage, changement PBX, ICE, DNS ou
pare-feu. Retour ciblé : vérifier que `current` vise la nouvelle release avant
de le repointer vers `20261013-annonces`, sans restauration globale des profils.

Pour entendre les appels : Réglages → Audio, activer Sonnerie et utiliser le
bouton Écouter d'une sonnerie pour autoriser/tester le son par un clic. Vérifier
le volume multimédia de l'appareil et l'absence de sourdine du site. La ligne
doit être prête et la page active ; la suspension ou fermeture du navigateur
Android peut empêcher la réception/sonnerie. Les notifications visuelles ne
remplacent pas l'autorisation audio. Références :
[Chrome autoplay](https://developer.chrome.com/blog/autoplay/),
[cycle de vie des pages](https://developer.chrome.com/docs/web-platform/page-lifecycle-api).


## Annonces APISNIX dans le téléphone web — 13 octobre 2026

**En service `20261013-annonces`, source `1b7c03c`, à 17:44:22 Douala.**
Ancienne cible vérifiée `20261013-network-reconnect` juste avant la bascule
atomique. Build live isolé depuis le commit, npm ci, typage, lint, 160 tests,
266 fichiers. Archive `phone.tar.gz` SHA-256
`3c40870f7b994e83a13804ec4c5200b83f4bf203a05416ad4c52e482e2c3a113`.
JS `index-mb3vJRQW.js`, module SIP `lib-c5PeqIeE.js`, CSS `index-GUAu2Rvv.css`.

Hermes 167.233.244.152. Sauvegarde protégée 0700
`/root/apisnix-phone-backups/20261013-annonces/` : ancienne cible, copie
intégrale et manifeste de la release précédente, archive, empreinte, manifeste
source, commit source et reçu. Première extraction annulée avant bascule : le
tar de macOS avait ajouté 268 fichiers AppleDouble `._*` ; archive refaite sans
métadonnées Apple (`COPYFILE_DISABLE=1`, `--no-mac-metadata --no-xattrs`),
dossier supprimé puis recréé, 266 fichiers vérifiés un à un contre le
manifeste. Répertoires 0755, fichiers 0644, root propriétaire, lecture par
caddy testée et écriture refusée. Après bascule : index 200 `no-cache`, assets
immuables, index/JS/CSS/SIP servis en HTTPS avec hashes identiques, CSP, HSTS
et Permissions-Policy inchangées, repli SPA 200, Caddy et supervision actifs
sans redémarrage. Page publiée chargée dans le navigateur intégré : nouveau JS
et CSS, aucune erreur console ; depuis cette origine, la page d'annonces du PBX
répond 200 sous la CSP en service avec les deux annonces du jour. Aucune
connexion client effectuée : les cartes elles-mêmes restent à voir sur un
compte autorisé.

Lecture unique à l'ouverture de l'espace, choix de Franck ; aucun relais ni
modification Caddy, PBX, compte, DNS, pare-feu, supervision, migration ou
manuel. Retour ciblé : vérifier que `current` vise encore cette release, puis
repointer atomiquement `/srv/apisnixphone/current` vers
`/srv/apisnixphone/releases/20261013-network-reconnect`, sans recharger Caddy
ni restaurer de base. Les onglets déjà ouverts reçoivent la version après
actualisation hors appel. Preuves locales (archive, manifestes, captures de la
démonstration) dans `.work/annonces-20261013/`, hors Git.

## Changement de réseau et bouton de reprise — 13 octobre 2026

**En service `20261013-network-reconnect`, source `f20ef8d`, à 15:06:29 Douala.**
L'état réel avant publication était `20261013-carrier-633`, publié pendant le
travail. Sa source `a9aab2f` a été intégrée au correctif `9ba80ce` par merge,
puis les validations relancées : les deux corrections sont conservées.
Build live isolé depuis le commit, npm ci, 266 fichiers. Archive SHA-256
`a79369ef8e7623b0b36210d99fcad3c8b1f7d2809777a692822c522f091b53ff`.
JS `index-CS18aJQd.js`, SIP `lib-BhiDZ92L.js`, CSS `index-DCTHujNE.css`.

Hermes 167.233.244.152 identifié, ancienne cible et empreintes revérifiées
juste avant la bascule atomique. Sauvegarde protégée 0700 :
`/root/apisnix-phone-backups/20261013-network-reconnect/` contient ancienne
cible, copie intégrale et manifeste de la précédente release, archive/source/
manifeste publiés et reçu. Répertoires 0755, fichiers 0644 et lecture des
266 fichiers par caddy contrôlés avant bascule. Index/JS/CSS et module SIP
servis en HTTPS avec hashes identiques ; formulaire live chargé dans le
navigateur intégré, nouveau JS confirmé, aucune erreur console. Caddy et
supervision actifs, aucun redémarrage. Aucun compte client connecté pour la QA.

Retour ciblé : vérifier que `current` vise encore cette release, puis repointer
atomiquement `/srv/apisnixphone/current` vers
`/srv/apisnixphone/releases/20261013-carrier-633`. Ne restaurer aucune base.
Les onglets déjà ouverts reçoivent le correctif après actualisation hors appel.

**Se reconnecter** apparaît après 10 s de reprise continue, conserve le compte,
le profil et les données en mémoire. Une liaison WSS ouverte mais sans réponse
utile au contrôle PBX est remplacée ; le contact aléatoire de cette session
reste identique. Les anciens callbacks sont ignorés et l'ancienne connexion
est arrêtée sans désenregistrer une autre session. Le garde de propriété reste
obligatoire sur la nouvelle connexion. Aucun mot de passe persisté.

Validation : 146 tests après intégration, typage et lint ; intégration SIP.js réel sur réseau
fictif (socket muette, fermeture bloquée, panne prolongée, reprise manuelle,
double clic, autre appareil, réponse inconnue) ; interface vérifiée dans le
navigateur intégré à 390 et 1366 px, retour au même espace après un clic.
Aucune migration, modification de compte, PBX, DNS, pare-feu ni manuel client.
La bascule données mobiles/Wi-Fi réelle et l'audio restent à confirmer après
actualisation hors appel. Délais de retry plafonnés à 15 s hors durée des
requêtes ; ce plafond n'est pas une promesse de rétablissement en 15 s.


## Correction globale du préfixe opérateur 633 — 13 octobre 2026

**En service `20261013-carrier-633`, 14:59:08 Douala**, depuis
`20261012-connection-recovery`. Hermes 167.233.244.152, liens
`/srv/apisnixphone/current` → `/srv/apisnixphone/releases/20261013-carrier-633`.
Le backend associé, dépôt Gestion_CRM-APISNIX, est en service dans
`/opt/apisnix-supervision/releases/20261013-carrier-633` depuis 14:58:35.
Aucune modification PBX ou Caddy ; seule la supervision a redémarré.

Règle demandée par Franck pour tous : `633` + neuf chiffres nationaux (1–9
au début) représente `6` + numéro français `33…`, pas une destination
Philippines. Le téléphone corrige pays, numérotation/rappel, égalité des numéros,
journaux/audio et données de profil en mémoire. Backend : ingestion et
lecture/sauvegarde de profils normalisées ; migration sauvegardée de 628
appels centraux et deux appels d'un profil, zéro restant. Aucun rappel
planifié stocké concerné. Notes, dates, IDs et enregistrements conservés.

138 tests, typage/lint et build live depuis le worktree isolé. Manifeste intégral
comparé sur Hermes, lecture caddy testée avant bascule atomique. JS
`index-CAkNRC7v.js`, SIP `lib-WzXKTqIt.js`, CSS `index-BDzVEMz8.css` : index et
assets servis en HTTPS identiques au build. Page live chargée sans erreur
console ; démo navigateur vérifiant saisie 633, pays France, journal et rappel
33 sans appel réel. Backend : 194 tests, santé HTTPS 200, accès privés 401,
quatre collecteurs connectés, SQLite intègre.

Sauvegarde protégée `/root/apisnix-phone-backups/20261013-carrier-633/` :
ancienne cible, ancienne release complète et `receipt.json` avec le manifeste.
Archive livrée dans `/root/apisnix-supervision-backups/20261013-carrier-633/phone.tar.gz`.
Sauvegarde des données et relevé avant/après backend : même dossier, sous
`data/before.sqlite` et `data/changes.json`. Ne pas copier ces données dans Git.

Retour frontend : vérifier l'absence de publication plus récente, repointer
atomiquement `current` vers `20261012-connection-recovery`. Retour backend :
vers `20261013-annonces`, puis redémarrer seulement la supervision. Conserver
la base courante ; pour un retrait des corrections, comparer les seules
valeurs visées au relevé et préserver toute modification ultérieure. Ne pas
restaurer la base entière. Les onglets ouverts reçoivent la nouvelle version
après actualisation hors appel ; aucun rechargement forcé. Manuels inchangés.

## Reprise de connexion — 12 octobre 2026

**En service `20261012-connection-recovery`, source `0cfddbd`, 14:19:10 Douala.**
Frontend statique seul sur Hermes 167.233.244.152, ancienne cible vérifiée
`20261008-volume-ampli`. 135 tests, dont intégration SIP.js réel/réseau fictif,
typage et lint. Build live isolé depuis le commit avec npm ci, 266 fichiers,
archive SHA-256 `14a37158a82238ae1478ad0b3c22c127614962832bfecf6cf5987034a57d14f6`.
JS `index-DcK_FC9x.js`, module SIP `lib-Bu8ABm24.js`, CSS `index-BDzVEMz8.css`.

Sauvegarde 0700 `/root/apisnix-phone-backups/20261012-connection-recovery/` :
ancienne cible, copie complète et manifeste de la version précédente,
archive, manifeste, source-commit.json et receipt.json. Empreintes et cible
revérifiées avant bascule atomique. Le premier contrôle HTTPS a trouvé une
403 (répertoire racine créé 0700 à cause du umask) et a automatiquement remis
l'ancienne cible. Répertoire corrigé 0755 et lecture par caddy testée avant
la seconde bascule ; fichiers 0644, root propriétaire. Index et trois assets
principaux reçus en HTTPS, hashes identiques au manifeste. Index no-cache,
assets immuables ; formulaire chargé dans le navigateur intégré avec le
nouveau JS, aucune erreur console, aucune connexion client initiée.

Aucun service redémarré, migration, changement PBX, compte, pare-feu ou manuel.
Caddy et supervision actifs après publication. Retour ciblé : vérifier current
encore sur cette release, puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20261008-volume-ampli`. Ne pas restaurer de base.
Les onglets ouverts gardent leur version jusqu'à actualisation hors appel.
La reprise sur les appareils concernés et la qualité audio restent à observer
après actualisation ; aucune garantie de maintien d'un onglet gelé/fermé.

## Marron et noir pour l'amplification — 8 octobre 2026

**En service `20261008-volume-ampli`, source `aa1cfd9`, 22:29:44 Douala.**
Frontend statique uniquement, ancienne cible vérifiée : `20261008-audio-blocs`
(ses fonctions sont incluses). Backend, PBX, comptes et groupes inchangés.
Volume d'écoute : marron de 120 à 150 %, noir au-delà de 150 %, en plus du
rouge, de l'orange et du vert ; liseré clair du noir en thème sombre ; indication
en mots FR/EN/ES. Archive SHA-256
`4c2492c33365fe7ee2c1c475eb7a09e74df6cf730e3ee03817c332b997094a37`, 266
fichiers, JS `index-BJb4fe9a.js`, bibliothèque `lib-C1OvzmKd.js`, CSS
`index-BDzVEMz8.css`, servis identiques au build isolé du commit (`npm ci`,
typage, lint, 122 tests, build live). Sauvegarde protégée
`/root/apisnix-phone-backups/20261008-volume-ampli/` (0700/0600) : ancienne
cible, copie et manifeste de la release précédente, archive, empreinte,
manifeste, `source-*.json`, heure de bascule. Empreinte et manifeste vérifiés
après extraction, droits root 755/644, cible inchangée contrôlée avant bascule
atomique. HTTPS vérifié : index `no-cache`, assets immuables, Permissions-Policy
inchangée ; page live chargée dans le navigateur intégré sans erreur console,
aucune connexion client ni appel réel. Caddy non rechargé. Retour : repointer
atomiquement `current` vers `/srv/apisnixphone/releases/20261008-audio-blocs`.
Manuels inchangés.

## Volume coloré, blocs Audio et logo mobile — 8 octobre 2026

**En service `20261008-audio-blocs`, source `33be5fa`, 22:11:43 Douala.**
Frontend statique uniquement, ancienne cible vérifiée : `20261008-compteur-echecs`
(ses fonctions sont incluses). Backend, PBX, comptes et groupes inchangés.
Volume d'écoute coloré selon le niveau (vert à partir de 70 %, orange de 40 à
69 %, rouge en dessous, icône assortie, sous le pavé et dans Réglages) ;
Réglages → Audio en trois blocs (Micro, Écoute, Sonnerie et sons) ; monogramme
en tête du composeur sur téléphone et tablette. Archive SHA-256
`7b9796e5e5af1ade0847858dc54b96fa1e92dedacb4e75ceecb26ab5ba16e7ac`, 266
fichiers, JS `index-BQJyZauF.js`, bibliothèque `lib-CrDvc0ul.js`, CSS
`index-DuMdUGUC.css`, servis identiques au build isolé du commit (`npm ci`,
typage, lint, 120 tests, build live). Sauvegarde protégée
`/root/apisnix-phone-backups/20261008-audio-blocs/` (0700/0600) : ancienne
cible (`current-avant.txt`), copie et manifeste de la release précédente,
archive, empreinte, manifeste, `source-*.json`, heure de bascule. Empreinte et
manifeste vérifiés après extraction, droits root 755/644 en lecture seule pour
Caddy, cible inchangée contrôlée avant bascule atomique. HTTPS vérifié : index
`no-cache`, assets immuables, CSP et Permissions-Policy inchangées ; page live
chargée dans le navigateur intégré sans erreur console, aucune connexion client
ni appel réel. Caddy non rechargé. Retour : repointer atomiquement `current`
vers `/srv/apisnixphone/releases/20261008-compteur-echecs`. Les postes ouverts
reçoivent la version après actualisation hors appel. Manuels inchangés.

## Compteur avant blocage de site — 8 octobre 2026

**En service `20261008-compteur-echecs`, source `ab77c88`, 11:19:05 Douala.**
Frontend statique uniquement, ancienne cible vérifiée : `20261008-tabs-sound`
(ses fonctions sont incluses). Règle de Franck : rien de plus que le refus pour
une ou deux erreurs ; à partir du sixième échec compté par le PBX, « Encore N
échecs avant un blocage de X » (singulier géré, trois langues). Le compteur
vient de la page d'état du PBX appelée avec `?echecs=1` après un refus ; sans
compteur ou page injoignable, le refus seul s'affiche. L'avertissement
générique « pendant un moment » disparaît. Archive SHA-256
`390faadaa9da8ac94e364890e9fc48341cc5edfc691f2c9a77d8e49134319737`, 266
fichiers, JS `index-9aS6BXRO.js`, sauvegarde
`/root/apisnix-phone-backups/20261008-compteur-echecs/`. 117 tests, typage,
lint, build live. CSP Caddy inchangée depuis le 7 octobre. Retour : repointer
`current` vers `20261008-tabs-sound`.

## Multi-onglets et confirmation sonore — 8 octobre 2026

**En service `20261008-tabs-sound`, source `5b5f691`, 11:04:56 Douala.**
Frontend statique uniquement, ancienne cible vérifiée : `20261008-login-independent`.
Backend `20261007-line-controls`, PBX, comptes et groupes inchangés.

Aucun Web Lock à la connexion ; ancien poste déplacé en pause hors appel,
bannière jaune compacte et bouton « Reprendre ici ». Détection par deux contrôles
successifs du contact PBX, espacés de 45 s (plus si navigateur ralenti en arrière-plan).
Un contact inconnu ne provoque pas de pause ; au départ, il impose une fermeture
silencieuse plutôt qu’un désenregistrement risquant de couper la nouvelle session.
Aucun contrôle du contact après refus d’authentification. Refus 403/404 formulé
comme un refus serveur, sans accuser systématiquement le mot de passe.
Carillon au montage réel de l’espace avec compte et ligne prêts, contrôlés au
prochain rendu ; annulation au démontage, volume/muet respectés.

Validation : 116 tests, typage, lint et build live ; deux onglets fictifs dans le navigateur
intégré, HTTP refusé et connexion sonore instrumentée. Reprise manuelle sans
rechargement ; aucune connexion client réelle ni appel provoqué. Manuels,
captures de guides et PDF inchangés. Publication vérifiée : archive 266 fichiers, SHA-256
`07d32838bdeba40f0c14e9568bf3db6f8416f4f6acdab9741f2b40380faa885e`.
Index, JS `index-DRVK_DyS.js`, bibliothèque `lib-ChL6Bewu.js` et CSS
`index-CubzrLH3.css` servis identiques au build isolé du commit. Formulaire live
chargé dans le navigateur intégré avec ce JS, sans erreur console.
Avertissement habituel du build : paquet principal minifié supérieur à 500 kB.

Cible précédente sauvegardée et archive relue sous
`/root/apisnix-phone-backups/20261008-tabs-sound/` (0700/0600, manifeste et reçu).
Droits Caddy lecture seule, empreintes et cible inchangée vérifiés avant bascule
atomique. Vérification HTTPS réussie ; le script aurait restauré automatiquement
`/srv/apisnixphone/releases/20261008-login-independent` en cas d’échec.
Retour manuel : vérifier que current vise encore cette nouvelle release avant
repointage atomique. Aucune restauration de base/service ni rechargement client.
Les onglets déjà ouverts recevront le correctif après actualisation hors appel.

## Connexion indépendante des données — 8 octobre 2026

**En service `20261008-login-independent`, source `2a3c22e`, 10:26:43 Douala.** Retour frontend
`20261007-messages-reglages` (cible revérifiée sur Hermes). Backend
`20261007-line-controls` conservé. Aucun service à redémarrer, aucune migration,
aucune modification de compte, groupe, PBX ou droits HTTP.

Un refus de `/api/line-session` ou un échec de chargement du profil ouvre une
session mémoire protégée après SIP accepté. Aucun PUT ni import dans ce mode,
conservation/effacement désactivés ; message dans Réglages → Données. Reconnexion
hors appel pour retenter le chargement, après avertissement d’abandon des ajouts
non sauvegardés. Un échec de sauvegarde après chargement conserve le profil et
son réessai. Le bouton reste occupé pendant toute l’ouverture ; carillon seulement
à l’entrée dans l’espace. Délai HTTP : 15 s par requête.

Diagnostic : vérifier séparément l’état SIP et les accès HTTP. Un poste dans
l’équipe de contrôle ADMIN est volontairement exclu des données et audios ;
ne pas changer son classement pour réparer la connexion téléphonique.

Validation : 107 tests, typage/lint/build ; navigateur intégré sur une copie
fictive sans PBX, avec refus HTTP retardé, espace ouvert et réglages protégés.
Guides FR/EN/ES et captures régénérés ; trois PDF huit pages, pages modifiées relues. Aucun nouvel
REGISTER ni appel client provoqué. Vérification finale réelle à faire par l’utilisateur.

Publication effectuée : cible précédente archivée sous
`/root/apisnix-phone-backups/20261008-login-independent/` ; les SHA-256,
les droits de lecture Caddy et la cible inchangée ont été vérifiés avant repointage atomique.
Retour : contrôler que `current` vise encore cette release, puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261007-messages-reglages`.
Ne pas restaurer de base ni recharger un onglet client en appel.

Archive de 266 fichiers, SHA-256
`c5688f7b5ffe76ce5c8cac32f1dd9091849caa31b19733fc5e5d53e3bc5fed0a`.
Index, JS `index-ByMDzQSp.js`, bibliothèque `lib-Cr0XlZvG.js` et CSS servis
par HTTPS identiques au build isolé. Formulaire live chargé dans le navigateur
intégré avec le nouveau JS, sans erreur console. Sauvegarde de l’ancienne version
vérifiée, manifeste et reçu protégés. Les onglets ouverts gardent leur version
jusqu’à une actualisation volontaire hors appel.

## Messages dans les réglages — publication du 7 octobre 2026

**Frontend actif `20261007-messages-reglages`, 13:58:13 Africa/Douala** ;
backend conservé sur `20261007-line-controls`. Le bandeau global de sauvegarde
indisponible est supprimé. État et Réessayer restent dans Réglages → Données.
Le message d’autre onglet ajoute « ACTUALISEZ la page svp » (FR/EN/ES).
Guides, captures et PDF inchangés à la demande explicite de Franck.

102 tests, typage, lint et build live réussis. Archive de 266 fichiers SHA-256
`1bdad80f7a65cf1029d4d71f42a4f4c93da580875817ccbcb2f491ddcc40e102` ;
JS `index-VIPiB8NC.js`, bibliothèque `lib-BjmX-dWB.js`, CSS `index-soO7B-ST.css`.
Index et JS/CSS HTTPS identiques au build, santé 200, accès anonyme `/api/me` 401.
Navigateur intégré : formulaire live, nouveau JS chargé, aucune erreur console.
Pas de connexion SIP ni de panne de sauvegarde provoquée en production.

Sauvegarde protégée `/root/apisnix-phone-backups/20261007-messages-reglages/` :
ancienne release archivée et index vérifié, ancienne cible, archive publiée,
manifeste et reçu. Lecture Caddy vérifiée avant bascule atomique. Aucun service
redémarré, aucune migration ni mutation des données. Retour ciblé : vérifier que
`/srv/apisnixphone/current` pointe toujours vers cette release, puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261007-line-controls`.
Recharger les onglets hors appel pour recevoir ces changements.

## Conservation et contrôle des lignes — publication du 7 octobre 2026

**Frontend et backend `20261007-line-controls`, actifs à 13:31:06 Africa/Douala**.
Réglages : conserver sur APISNIX ou retirer la sauvegarde, effacer le profil,
conditions de continuité après non-renouvellement/résiliation. Profil protégé par
version d’attribution et version de compte ; import local automatique arrêté.
Journal observé 30 jours. Backend : attribution avec remise à zéro, consultation
journal/audio/export bornée à 30 jours et à l’attribution, coupure admin ciblée.
La dépendance du login au service HTTP reste inchangée.

102 tests téléphone, typage/lint/build live ; 175 tests backend et 15 ciblés
après lecture atomique profil/attribution. Navigateur intégré : réglages, nouvelle
attribution et coupure fictive ; formulaire live et assets publiés contrôlés.
Guides/captures FR/EN/ES reconstruits, PDF de 8 pages relus. Archive frontend
SHA256 `99f54f40c6fbc700653543002adeb956fb8176ac19ac767a8c2885419dbf0456`,
JS `index-ek_Ezc3W.js` ; HTTPS identique, santé 200, accès profil anonyme 401.

Une première bascule a été automatiquement annulée : permissions du dossier de
release incompatibles avec le compte du service. Dossiers corrigés et lecture
vérifiée sous les comptes de service avant publication réussie. Sauvegardes
protégées et reçu sous `/root/apisnix-phone-backups/20261007-line-controls-retry/`
et l’équivalent supervision. Base conservée, migration additive de trois champs.
Le PBX accepte uniquement la nouvelle commande de coupure filtrée ; détail de la
permission AMI et du snapshot dans le dépôt privé, `docs/CONTROLES_LIGNE_20261007.md`.
Aucun compte réattribué ni appel client coupé pendant le déploiement.

**Recharger hors appel** : le contrat PUT ajoute `assignment_version` ; l’ancienne
page ne peut plus sauvegarder. Retour coordonné : frontend `20261007-server-data`,
backend `20261007-webphone-data`, base courante conservée. Ce retour retire les
restrictions d’attribution/30 jours ; réserver à un incident et ne pas réattribuer
pendant ce retour. Procédure PBX et limites dans le dépôt privé.


## Données du téléphone sur le serveur — publication du 7 octobre 2026

Frontend **`20261007-server-data`** activé à **12:18:52 Africa/Douala**,
backend Hermes **`20261007-webphone-data`** à **12:18:11**. Le relais `/api`
et la session agent existants servent maintenant `/api/webphone-profile`.
Contacts, notes/tags, rappels, journal du téléphone et préférences sont conservés
avec la ligne. Ancien IndexedDB importé une fois par appareil, sans effacer sa
copie ; données de session déjà disparues irrécupérables. Appareils audio et
autorisations restent locaux. Réglages affichant la sauvegarde, message du +
retiré du pavé, trois langues. Journal central et audios inchangés.

Validation : 101 tests frontend, typage/lint et build live ; 163 tests backend
sur une base fictive isolée dans le venv Hermes. Sources de supervision en service
comparées intégralement au HEAD local avant préparation : aucune divergence.
266 fichiers live, sans `.env`, source map ou métadonnées Apple ; archive SHA-256
`6e7c2af7eaa589b5ce91331c86854a60fe3317ac3914d2801b50b9c9d23f6045`,
JS `index-DhCMc5qI.js`. Index, JS, bibliothèque et CSS HTTPS identiques au build.
Téléphone et supervision : santé 200, `/api/me` et `/api/webphone-profile`
anonymes 401. Intégrité SQLite `ok`, quatre collecteurs connectés et frais (2–4 s).
Interface démonstration contrôlée dans le navigateur intégré ; pas de connexion
SIP ni d'appel réel de validation. Guides/captures FR/EN/ES et PDF huit pages alignés.

Sauvegardes protégées Hermes :
`/root/apisnix-supervision-backups/20261007-webphone-data/` (SQLite API backup
vérifiée, configuration, sources/tests, ancienne cible et reçu) et
`/root/apisnix-phone-backups/20261007-server-data/` (cible, archive, manifestes,
reçu). Une table additive seulement dans la base Hermes ; seule l'unité de
supervision arrêtée/reprise pour sa sauvegarde et son activation. Aucun changement
PBX, comptes, groupes, DNS, pare-feu ou configuration Caddy.

Retour ciblé : vérifier les deux cibles encore sur ces releases. Revenir d'abord
au frontend `/srv/apisnixphone/releases/20261007-messages-courts`, puis à
`/opt/apisnix-supervision/releases/20261005-did-native-audio` et redémarrer
uniquement `apisnix-supervision`. Garder la base courante : l'ancienne version
ignore la table additive, une restauration globale ferait perdre des données.
Le retour frontend retrouverait la conservation locale de l'ancienne version.
Procédure backend détaillée : dépôt privé, `docs/WEBPHONE_DONNEES.md`.

Recharger hors appel pour prendre la version publiée. Le chargement du profil
exige le service HTTP disponible : si son accès échoue, la connexion SIP est
fermée avant de revenir au formulaire, aucune sauvegarde vide. Une erreur de
sauvegarde garde les modifications en mémoire et propose Réessayer (aussi au
retour réseau). Un conflit de révision demande une reconnexion ; quitter avec
modifications non sauvegardées exige confirmation. Le navigateur peut perdre
les toutes dernières modifications s'il est tué brutalement.

## Blocage du site et compte à rebours — 7 octobre 2026

**En service : `20261007-messages-courts`**, source `3c91e14`, publiée le
7 octobre à 01:22:23 Africa/Douala : même contenu que `20261007-blocage-site`
(00:58:49, source `567f2c3`) avec l'avertissement raccourci voulu par Franck,
« Après dix refus en dix minutes, le téléphone est bloqué pour votre site
pendant un moment ». Archive SHA-256
`79aa74dad05f9cac95c5fe7f5e57735a306f85747daa40b34d307b300dabba54`, JS
`index-CVZbJqjX.js`, 266 fichiers, sans AppleDouble (`COPYFILE_DISABLE=1`,
extraction `--no-same-owner`), sauvegarde
`/root/apisnix-phone-backups/20261007-messages-courts/`. Franck a vu le compte
à rebours en réel sur le formulaire (« Nouvel essai possible dans 2 min 25 s »).
Retour vers `20261007-blocage-site`, puis `20261006-call-lifecycle`.
Demande de Franck : le webphone doit afficher le message et le compte à
rebours quand le PBX bloque le site, comme l'écran agent. Quand la connexion
WSS est refusée, le contrôleur interroge la page d'état du PBX
(`https://apisnix-crm.com/agc/apisnix/etat-telephonie.php`, réglable par
`VITE_BLOCK_STATUS_URL`) ; si l'adresse du site est bloquée, l'état
« Téléphone bloqué » remplace « Réseau indisponible » avec le temps restant,
seconde par seconde, puis « Blocage levé » ; une nouvelle tentative pendant le
blocage est ignorée. Après un refus d'identifiants, le message prévient : dix
refus en dix minutes bloquent le téléphone pour tout le site, 1 minute
d'abord, puis plus longtemps (1 min → 5 → 15 → 60 min → 24 h côté PBX).
Trois langues ; 95 tests (quatre nouveaux), typage, lint, build live.

Build isolé `git archive` / `npm ci`, 266 fichiers, archive SHA-256
`fc2987cf060b0d3588a4cbfbcd54dbfa3451fa3565cf572deab3df331cac9072`.
JS `index-DfoAF0VB.js`, CSS `index-soO7B-ST.css` inchangée. Sauvegarde
`/root/apisnix-phone-backups/20261007-blocage-site/` sur Hermes : ancienne
cible, Caddyfile d'avant, manifeste. L'archive créée sur le Mac contenait des
fichiers AppleDouble `._*` et un propriétaire inconnu : supprimés et remis à
root après la bascule, manifeste régénéré (266 lignes). Créer les prochaines
archives avec `COPYFILE_DISABLE=1` et extraire avec `--no-same-owner`.

**CSP Caddy modifiée** dans le seul bloc `phone.apisnix-crm.com` :
`connect-src 'self' wss://apisnix-crm.com:8089 https://apisnix-crm.com`, validée
puis rechargée gracieusement à 00:58:48. Côté PBX, la page d'état autorise
l'origine `https://phone.apisnix-crm.com` (CORS) et ne renvoie que l'état de
l'adresse appelante. Vérifications : HTTPS 200 avec la nouvelle CSP, JS servi
(620 436 octets) contenant l'adresse de la page d'état, `fetch` depuis la page
réelle accepté (JSON `bloque:false`), aucune erreur console. Le compte à
rebours à l'écran n'a pas été provoqué par une vraie tentative (aucun
identifiant saisi en production) ; il est couvert par les tests. Guides
inchangés : ils n'expliquent pas les messages d'erreur.

Retour : vérifier `current` encore sur cette release puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261006-call-lifecycle` ; la
ligne CSP peut rester. Pas de restauration DB/PBX.

## Raccrochage au départ de page — 6 octobre 2026

**En service : `20261006-call-lifecycle`**, source `bd386ae`, publiée le
6 octobre à 23:40:06 Africa/Douala. Retour vers `20261006-incoming-identity`. Correctif `pagehide` installé au niveau global,
avertissement avant départ conservé ; retour bfcache rechargé et terminaison
explicitement demandée à la perte WSS. Pas de coupure au simple changement de
rubrique ou de visibilité. Message 480 prudent FR/EN/ES. Tests de régression
sur les cinq chemins de navigation et la fermeture WSS propre : 92 tests au
total, typage, lint, build live réussis. Aucune migration, dépendance ni compte
modifié dans le frontend. Les garanties PBX sont documentées dans le dépôt
privé ; un envoi au départ n’est jamais garanti en cas de crash ou de coupure.

Build isolé git archive / npm ci, 266 fichiers, archive SHA-256
`64c75004688ae58589ad3510424637512a013734df76baf36722bf3ca3ae2cdc`.
Sauvegarde `/root/apisnix-phone-backups/20261006-call-lifecycle/` sur Hermes,
ancienne cible et manifestes protégés ; symlink atomique, pas de redémarrage.
JS `index-DfUM_rAy.js`, CSS `index-soO7B-ST.css`, HTTPS identique au build.
Le dossier racine créé sous umask 077 a causé un bref 404 initial ; corrigé
0755 et lecture Caddy contrôlée. Vérifier cette lecture **avant** toute future
bascule, y compris le dossier racine, pas seulement les sous-dossiers.

Test interne réel : changement de rubrique sans coupure, départ de page avec
libération du canal et compteur revenu à zéro, puis reconnexion Ligne prête.
Fermeture forcée de l’onglet par l’outil : libération non garantie, test nettoyé
manuellement. L’essai de session timers PBX a été retiré car insuffisant ;
aucun réglage serveur durable ajouté. La disparition brutale reste une limite.
Trois guides PDF reconstruits et relus : huit pages chacun.

Retour : vérifier current encore sur cette release puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20261006-incoming-identity`.
Pas de restauration DB/PBX. Recharger hors appel pour charger le nouveau JavaScript.
Les captures des guides ne montrent aucun des chemins techniques modifiés ;
les trois textes de fin de guide sont corrigés sans nouvelle mise en page.


## Numéros entrants et sons — publié le 6 octobre 2026

**En service : 20261006-incoming-identity**, source `6383a37`, bascule à
**17:18:03 Africa/Douala** (16:18:03 UTC). Entrants nationaux ambigus sans pays forcé, récupération
conditionnelle d’une identité internationale fournie par SIP P-Asserted-Identity
ou nom numérique concordant. Numéro initial conservé en local, rappel/contact
avec numéro récupéré. Le PBX doit transmettre l’identité complète : le client
ne peut pas récupérer un indicatif absent de toutes les informations reçues.
Aucun accès opérateur, DID, dialplan ou service de supervision modifié.
Le journal central reste fondé sur son numéro AMI brut ; sans préfixe fiable,
son pays devient indéterminé, sans modification des anciens enregistrements.

Retour d’appel local 0,13 → 0,21, chime de décroché ×1,6, mêmes fréquences et
durées ; volume zéro muet, limiteur conservé et somme des enveloppes du chime
inférieure à 1 même à 200 %. Le ressenti dépend du casque et du volume système.
Sonnerie entrante, volume voix, micro et clavier inchangés.

86 tests, typage, lint, build ; fixture navigateur avec numéros fictifs Canada,
France, Pérou, information absente/concordante et commandes des deux sons,
sans erreur console. Aucun appel réel ni onglet client rechargé. Guides FR/EN/ES
alignés sur la prudence d’affichage ; captures existantes non affectées par
ce correctif de métadonnées/son, trois PDF reconstruits.


Build live isolé depuis Git, npm ci et variables publiques usuelles ; archive
ustar 266 fichiers, SHA-256
`d0d24ac1883e08a7dad58757de97a0cff1d2e55dde68b3597ad8e6bf189e1fd7`.
Hermes 167.233.244.152 identifié ; ancien lien vérifié à deux reprises,
manifestes avant/après contrôlés, root 0755/0644, Caddy lit sans écrire.
Sauvegarde protégée `/root/apisnix-phone-backups/20261006-incoming-identity/` :
ancienne cible, deux manifestes, archive, empreinte, source et heure.
Bascule atomique, aucun rechargement de service. Index et assets HTTPS
identiques au build : JS `index-Cf4_ZASg.js`, CSS `index-soO7B-ST.css`.
Formulaire live ouvert dans le navigateur intégré, bon JS, aucune erreur
console. Les trois guides restent à huit pages ; page modifiée rendue et relue.
Pas de migration ni test d’appel opérateur. La récupération depuis les
identités SIP est validée par tests simulés, pas par un nouvel appel DIDWW.

Retour : contrôler que `current` pointe encore sur cette release puis le
rebasculer atomiquement sur `/srv/apisnixphone/releases/20261006-call-closes-wrapup`,
conservée intacte ; aucune restauration de base ou de configuration PBX.
Un onglet déjà ouvert doit être rechargé **hors appel** pour obtenir la correction.

## Appeler ferme la carte de fin d'appel — publié le 6 octobre 2026

**En service : 20261006-call-closes-wrapup**, source `0141698`, bascule le
6 octobre à **17:00:37 Africa/Douala** (16:00:37 UTC). Lancer un appel depuis
le Journal, les Contacts, les Rappels ou la palette alors qu'un appel terminé
attend « Terminer » ferme la carte et passe l'appel ; un appel en cours garde
le refus. Aucun changement SIP, PBX, API ni Caddy ; pas de migration.

Build live isolé depuis `git archive` du commit, npm ci, trois variables
publiques usuelles ; 266 fichiers, archive ustar SHA-256
`9b4a1abd46baef6bddc8b9c57b26391a3502d910d7b4e39c337014516d8e8261`.
Hôte Hermes vérifié ; cible de `current` contrôlée avant extraction et avant
bascule (`20261006-settings-identity`) ; 266 empreintes identiques entre le
build local et le dossier extrait ; droits root 0755/0644, lecture Caddy sans
écriture ; lien basculé atomiquement, sans rechargement Caddy. Sauvegarde
protégée `/root/apisnix-phone-backups/20261006-call-closes-wrapup/` :
ancienne cible, manifestes ancien et nouveau, archive, empreinte, source et
heure. Release précédente conservée.

HTTPS : index 200 no-cache, JS `index-D5GY42xK.js` et CSS `index-soO7B-ST.css`
200 immuables, JS servi identique au build ; `/api/me` anonyme 401. Navigateur
intégré : écran de connexion live, nouveau JS chargé, aucune erreur console.
Aucune connexion SIP ni appel lancé, aucun onglet client rechargé ; le
comportement s'applique au prochain chargement de page, hors appel.

Retour : vérifier que `current` vise encore cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261006-settings-identity`,
sans recharger Caddy ni restaurer de base.

## Poste connecté dans les Réglages — publié le 6 octobre 2026

**En service : 20261006-settings-identity**, source `d7bc5c6`, bascule le
6 octobre à **15:31:00 Africa/Douala** (14:31:00 UTC). Carte « Poste
connecté » en tête des Réglages (identifiant, serveur, état de la ligne) et
serveur dans la rubrique Compte, pour identifier un poste depuis une capture
téléphone. Aucun changement SIP, PBX, API ni Caddy ; pas de migration.

Build live isolé depuis `git archive` du commit, npm ci, trois variables
publiques usuelles ; 266 fichiers, archive ustar SHA-256
`ae6fad3eb8c9fdec05ea869f6a4010ab0737284ed76c1e1d2d76b2b36dcf0f80`.
Hôte et IP Hermes vérifiés ; cible de `current` relevée avant transfert
(`20261006-display-recovery`) ; 266 empreintes de fichiers identiques entre le
build local et le dossier extrait ; droits root 0755/0644, lecture Caddy sans
écriture ; lien basculé atomiquement, sans rechargement Caddy. Sauvegarde
protégée `/root/apisnix-phone-backups/20261006-settings-identity/` :
ancienne cible, manifestes ancien et nouveau, archive, empreinte, source et
heure. Release précédente conservée.

HTTPS : index 200 no-cache, JS `index-sQm09a3C.js` et CSS `index-soO7B-ST.css`
200 immuables, octets identiques au build ; `/api/me` anonyme 401. Navigateur
intégré : écran de connexion live, nouveau JS chargé, aucune erreur console.
Aucune connexion SIP ni appel lancé, aucun onglet client rechargé ; le nouvel
affichage apparaît au prochain chargement de page, hors appel.

Retour : vérifier que `current` vise encore cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20261006-display-recovery`,
sans recharger Caddy ni restaurer de base.

## Récupération de l’affichage — 6 octobre 2026

Protection des erreurs de rendu React : une rubrique défaillante est isolée
sans démonter les commandes du téléphone ; une erreur plus haute affiche un
écran de récupération. Aucun rechargement automatique. Revenir à la connexion
exige un second clic après avertissement d’interruption d’un éventuel appel.
Le lien `https://phone.apisnix-crm.com/?connexion=manuelle` ignore le coffre du
navigateur et les liens de connexion automatiques ; il conserve les données.
Un marqueur par onglet bloque aussi la reconnexion automatique après une erreur
de rendu, jusqu’à une connexion manuelle réussie. Une erreur d’initialisation
du profil referme la ligne et s’affiche sur le formulaire.

Les erreurs de scripts avant démarrage, extensions du navigateur et profils
locaux défectueux ne sont pas automatiquement réparés. L’incident signalé
fonctionne en navigation privée selon Franck ; sa cause exacte reste inconnue.
Aucun effacement de contacts, historique, réglages ou mots de passe. Aucun
changement SIP, PBX ou API. Pas de nouvelle dépendance. Guides FR/EN/ES alignés.
81 tests, typage et lint réussis. Test navigateur sur erreur synthétique :
isolation de rubrique, commandes voisines conservées, FR/EN/ES, annulation et
retour au formulaire manuel. Guides PDF régénérés, huit pages chacun.
**En service : 20261006-display-recovery**, source `4b671aa`, publication le
6 octobre à **15:17:18 Africa/Douala** (14:17:18 UTC). Build live isolé depuis
le commit, npm ci, variables publiques habituelles ; 266 fichiers. Archive
SHA-256 `04ca596b8109a314ee1b32fc147f5b103819652e7d56257464264c10b39e30e9`.
Hermes 167.233.244.152 vérifié, permissions root 0755/0644, manifeste et lecture
Caddy contrôlés. Sauvegarde protégée
`/root/apisnix-phone-backups/20261006-display-recovery/` : ancienne cible,
manifestes, archive, source et heure. Bascule atomique sans redémarrage.

Index public normal et manuel, JS `index-D1bJ0PrW.js` et CSS
`index-DR8OwYTZ.css` identiques au build. Formulaire manuel vérifié dans le
navigateur intégré, aucune erreur console. Aucun appel réel lancé et aucun
onglet client rechargé. Le nouveau code se charge au prochain chargement de
page, hors appel. Retour : après contrôle de la cible courante, repointer
atomiquement `/srv/apisnixphone/current` vers la release conservée
`/srv/apisnixphone/releases/20261006-audio-numbers`. Aucune restauration DB.


## Audio 30 jours et numéros — publiés le 6 octobre 2026

Release précédente **20261006-audio-numbers**, source **2ff280d**, à 12:48:50
Africa/Douala (11:48:50 UTC). Audio : Aujourd’hui / Hier / 7 / 30 jours,
message si résultats limités. Numérotation : +33 → 0033, autres + retirés,
préfixes carrier conservés. Pays d’un entrant national français de neuf chiffres
et du préfixe sortant 90033 ; numéros reçus bruts inchangés. Contacts/rappels
compatibles avec les numéros déjà enregistrés. Limites dans WEBPHONE_PLAN.

76 tests, typage, lint ; contrôle intégré en démo FR/EN/ES, captures utiles
et trois PDF huit pages refaits. PDF rendus depuis le HTML local du générateur,
sans piloter une session navigateur ; rendu et sommaires contrôlés.
Build live isolé depuis git archive, npm ci et trois variables publiques usuelles.
266 fichiers ; SHA-256 de l’archive ustar :
`caf83ec5a12c79aa2e0de7897205277edfeec43a80d29456c4de89a41d4923d2`.

Sauvegarde protégée `/root/apisnix-phone-backups/20261006-audio-numbers/` :
ancienne cible, manifeste précédent, nouvelle archive, manifeste, source et
heure de bascule. Ancienne release `20260930-sign-in-link` conservée.
Hôte/IP Hermes vérifiés ; empreintes contrôlées avant et après extraction,
droits root 0755/0644, lecture Caddy sans écriture, lien basculé atomiquement.
Pas de redémarrage Caddy ni du service Audio, pas de migration de données.

HTTPS : index 200 no-cache, JS `index-Cc4JAuZt.js` et CSS
`index-BL9yqqXC.css` 200 immuables, octets identiques au build ; API anonyme
401. Navigateur intégré : écran live, nouveau JS chargé, aucune erreur console.
Aucun onglet client rechargé, aucune connexion SIP ou conversation extérieure
lancée pendant ce contrôle. Le nouvel affichage est disponible au prochain
chargement, hors appel. La qualité audio doit être contrôlée par un appel réel.

Retour : vérifier que current vise encore cette release, puis repointer
atomiquement vers `/srv/apisnixphone/releases/20260930-sign-in-link`, sans
recharger Caddy ni restaurer une base. Les changements PBX de cette demande
(8502 et route Canada) sont indépendants et documentés dans le dépôt privé.


## Téléchargements publics — 17 septembre 2026

À la demande de Franck, deux boutons sous le formulaire de contact de
[l'accueil APISNIX CRM](https://apisnix-crm.com/#apisnix-downloads) distribuent
les paquets actuels :

| Plateforme | Lien direct | Taille |
| --- | --- | --- |
| Android `.3` | [APK](https://apisnix-crm.com/downloads/ApisnixPhone-Android-6.2.7-apisnix.3.apk) | 133 229 927 octets |
| Windows compact `.2` | [EXE x64](https://apisnix-crm.com/downloads/ApisnixPhone-Windows-6.2.2-apisnix.2-x64.exe) | 157 022 414 octets |

Les fichiers sont identiques aux paquets locaux décrits plus bas ; seules les
copies publiques ont des noms plus lisibles. Leurs SHA-256 figurent aussi dans
[SHA256SUMS.txt](https://apisnix-crm.com/downloads/SHA256SUMS.txt).
Signature Android de développement et absence de signature Windows conservées.
Les versions restent en cours d'essai ; aucun lancement automatique de logiciel
ni changement Asterisk n'est associé aux boutons.

Le lien « Code source et licences » pointe sur la révision publique
`2b31cd214ffd03deca0177fa2101a6e29eff6968`, contenant les adaptations des deux
versions et les scripts de reconstruction. Voir NOTICE.md pour la livraison
des sources correspondantes de tous les composants. L'exploitation de l'accueil,
ses sauvegardes et le retrait des boutons sont documentés exclusivement dans
`docs/TELECHARGEMENTS_SOFTPHONES.md` du dépôt privé Gestion_CRM-APISNIX.
Publier les prochaines versions sous de nouveaux noms avant de changer les liens.

## Recréer les sources

Depuis la racine, avec Python 3 et Git :

```sh
python3 scripts/prepare-sources.py android
python3 scripts/prepare-sources.py desktop
```

Ces commandes sont pour un environnement neuf : les dossiers existent déjà sur
le Mac de travail. Utiliser `--destination` avec un nouveau chemin pour un essai
séparé ; les scripts de build ci-dessous ciblent toujours `apps/`.

Les fichiers de configuration de service et de signature amont listés dans
`sources.lock.json` sont retirés sans recopier leurs valeurs dans les patches.
Ne jamais déposer d'accès SIP ou de clé de signature dans les sources.

Après modification des sources, inspecter les changements, puis exporter :

```sh
python3 scripts/export-patches.py
```

Le script refuse les fichiers non suivis. Une nouvelle ressource doit être prise
en compte délibérément dans le suivi local avant export, après vérification de
son contenu. Ne pas ajouter tout le checkout aveuglément.

## Android — procédure exécutée avec succès

Prérequis : JDK, Android SDK et accès aux dépôts Gradle/Maven. Le projet utilise
compileSdk/targetSdk 37 et minSdk 28. Le wrapper fournit Gradle 9.5.1 et sa
configuration provisionne la chaîne Java nécessaire.

Environnement vérifié sur ce Mac :

```sh
JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home \
ANDROID_HOME=/opt/homebrew/share/android-commandlinetools \
bash scripts/build-android.sh
```

Sur une autre machine, adapter les chemins à ses installations. Le moteur
résolu est fixé à 5.5.21. Le script place l'APK dans `dist/android/`.

### Pilote Android

APK actuel : `apisnixphone-android-debug-6.2.7-apisnix.3.apk`.
Il est signé avec une clé de développement locale. Le logo et les couleurs
APISNIX sont intégrés ; certains écrans secondaires restent à revoir.
Franck a essayé le pilote précédent et signalé un ajout erroné de `+237`.
Le correctif `.3` et sa migration doivent encore être essayés sur son téléphone.
Voir [NUMEROTATION_ANDROID.md](NUMEROTATION_ANDROID.md).

Pour le test, transférer le fichier au téléphone
Android 9 ou supérieur, l'ouvrir et autoriser cette source d'installation si
Android le demande. Saisir uniquement l'identifiant et le mot de passe de test.
Autoriser le microphone ; les autres permissions dépendent des fonctions utilisées.

L'APK inclut ARM 32 et 64 bits, pas de x86. La signature et le manifeste ont été
vérifiés ; cela ne valide ni l'interface ni les appels sur téléphone.

### Mise à jour Android `.3` — chiffres saisis conservés

- Fichier : `dist/android/apisnixphone-android-debug-6.2.7-apisnix.3.apk`.
- Taille : 133 229 927 octets (~127 Mio).
- SHA-256 : `c5fb9aac821e43ad9b1df248741a8f32aa1afd73ec41777953506c3c527f2488`.
- `versionCode=602008`, contre `602007` pour le pilote `.2` ; même application
  `com.apisnix.phone` et même certificat de développement, comparé et vérifié.
- Compilation Kotlin/Java et assemblage réussis le 16 septembre ; signature
  APK v2 valide, nom et architectures ARM 32/64 vérifiés dans le paquet.

Installer par-dessus l'ancien APK, sans désinstaller ni effacer les données.
La première ouverture désactive l'ajout automatique d'indicatif sur les comptes
existants. Retaper un numéro au clavier pour le test : les anciens appels déjà
stockés en `+237…` ne sont pas réécrits. Vérifier le numéro, l'audio et le
raccrochage avec une destination de test autorisée. Aucun changement du serveur.

Le pilote `.2` reste conservé pour comparaison. Son numéro de version étant
inférieur, une réinstallation directe par-dessus `.3` peut être refusée ; ne
pas désinstaller automatiquement et perdre les données pour forcer un retour.

### Signature de diffusion future

Configurer hors dépôt les variables suivantes avant de produire une release :

- `APISNIX_ANDROID_KEYSTORE` : chemin de la clé privée protégée ;
- `APISNIX_ANDROID_STORE_PASSWORD` ;
- `APISNIX_ANDROID_KEY_ALIAS` ;
- `APISNIX_ANDROID_KEY_PASSWORD`.

Aucune clé de diffusion APISNIX n'a été créée. Conserver et sauvegarder la future
clé dans un espace sûr : les mises à jour doivent garder la même identité de
signature. Une version finale signée autrement que le pilote debug pourra
nécessiter la désinstallation du pilote et une nouvelle saisie des accès.

## Windows — compilation et packaging exécutés avec succès

Machine Windows x64 avec Visual Studio 2022 (C++/Windows SDK), Qt 6.10 ou plus
récent avec kit MSVC x64, NetworkAuth et ShaderTools, CMake/CPack, NSIS, Git et
les dépendances MSYS2 du SDK. Le PDF, le gestionnaire de crash et RNNoise sont désactivés
pour ce build. Voir aussi `apps/desktop/README.md` pour les dépendances amont.

Depuis un environnement développeur Visual Studio, exemple à adapter :

```powershell
./scripts/build-windows.ps1 -QtRoot 'C:\Qt\6.10.0\msvc2022_64' -Jobs 4
```

Le script prépare le SDK avec `prepare-desktop-sdk.py`, compile, appelle
l’installation/packaging amont
et récupère les `.exe` dans `dist/windows/`. Les vérifications d'outils Windows
amont peuvent installer des dépendances MSYS2 manquantes. Utiliser une machine
de compilation dédiée. Cette procédure a réussi sur le runner GitHub Windows ;
Franck a confirmé le fonctionnement du premier pilote sur Windows.
Le nouvel installateur compact nécessite son propre essai sur PC.

### Compilation en ligne choisie : GitHub Actions

Le workflow `.github/workflows/build-windows.yml` est préparé et sa syntaxe
validée avec Actionlint. Il est exécuté dans le dépôt public
[FranckThiago/ApisnixPhone](https://github.com/FranckThiago/ApisnixPhone),
créé après autorisation explicite de Franck.

Il utilise `windows-2022`, Visual Studio 2022 du runner, Qt 6.10.0 et MSYS2.
Les actions sont fixées par commit. Pystache 0.6.8 est installé via pip dans
le Python MSYS2 : le paquet MSYS2 `python-pystache` est indisponible. Déclenchement manuel uniquement, droits du
workflow limités à la lecture du contenu ; aucune publication de release et
aucun accès Asterisk nécessaires. Le GitLab Linphone étant inaccessible depuis le runner, les sources du SDK
sont obtenues sur GitHub. `desktop-sdk.lock.json` conserve chaque URL et commit.
La préparation contrôle les commits d’origine inscrits dans Desktop/SDK, refuse
les révisions et changements locaux inattendus, puis vérifie les checkouts.
Le SDK utilise son miroir officiel ; plusieurs dépendances utilisent un miroir
communautaire au même commit Git. Ne pas suivre les branches de ces miroirs.
RNNoise est omis explicitement et désactivé dans CMake pour le pilote Windows.
Le Python utilisé par CMake est celui qui reçoit Pystache, pour éviter les
interférences avec le Python installé par l’action Qt. Les chemins Qt et Python
sont normalisés avec des slashs avant leur passage à CMake, car les antislashs
Windows peuvent devenir des échappements dans les projets de test générés.

Les dépendances système MSYS2 évoluent avec leur dépôt. La compilation a réussi
dans le run `34985036963` ; une reconstruction ultérieure reste à contrôler.

Après publication : onglet Actions → ApisnixPhone Windows installer → Run workflow.
Le résultat est l’archive `ApisnixPhone-Windows-x64-test`, conservée
14 jours, contenant le `.exe` non signé et son empreinte SHA-256. Télécharger
et extraire cette archive, puis installer le `.exe` sur le poste de test.

Les runners standard sont gratuits pour les dépôts publics. Un dépôt privé
consomme le quota du compte, puis peut être facturé. Source consultée le
15 septembre 2026 : [documentation GitHub](https://docs.github.com/en/actions/reference/runners/github-hosted-runners).
Aucun achat. Le dépôt public et le lancement de la compilation ont été
autorisés le 15 septembre 2026. Compilation et packaging validés ; le premier
pilote fonctionne selon Franck. Les nouveaux écrans et les cas détaillés
d’appel restent à tester sur le nouveau pilote.
Le poste de test n’a besoin que de l’installateur ; la signature Windows de
diffusion reste à organiser.

### Signature Windows et alertes de sécurité

Depuis le signalement du 17 septembre, suivre
[SIGNATURE_WINDOWS.md](SIGNATURE_WINDOWS.md) pour le diagnostic et la future
signature sous l'identité APISNIX. Les tables de certificats de l'installateur
`.2` et de l'application extraite sont vides. La DLL graphique signalée contient
des certificats Microsoft, sans validation complète de confiance effectuée ici.

Microsoft Artifact Signing Basic est proposé pour l'entreprise française ;
accord sur la dépense, abonnement et validation d'identité encore nécessaires.
Le workflow actuel produit toujours des pilotes non signés. La future chaîne
devra signer les binaires applicatifs avant packaging, puis l'installateur,
vérifier l'horodatage et calculer les nouveaux hashes avant publication.
Aucun fichier public n'a été remplacé pendant ce diagnostic.
Franck reporte ensuite le chantier de signature au profit de la supervision
SIP : procédure conservée pour plus tard, aucune activation Azure à poursuivre.

### Premier pilote Windows conservé

- Fichier : `dist/windows/ApisnixPhone-6.2.2-win64.exe`.
- Taille : 156 770 423 octets (environ 150 Mio).
- SHA-256 : `b296a10522e795e1cbc012d2f171962fe4c07a9a5609bbcc8c350b3cf0229260`.
- [Compilation réussie](https://github.com/FranckThiago/ApisnixPhone/actions/runs/34985036963),
  commit `a3ae95be325337a0ddcc21777705f8e1e8a27bf5`.
- Artefact `ApisnixPhone-Windows-x64-test` récupéré le 15 septembre 2026 ;
  empreinte comparée à `SHA256SUMS` du runner, en-tête PE x64 vérifié localement.
  Le binaire n'a pas été exécuté sur le Mac.

Transférer l'installateur au PC Windows x64, l'ouvrir puis lancer ApisnixPhone.
Le pilote n'est pas signé avec un certificat de diffusion : Windows peut
afficher un avertissement d'éditeur inconnu. Le domaine est préconfiguré ;
saisir l'identifiant et le mot de passe de test puis vérifier un appel avec
audio dans les deux sens. Ne pas distribuer ce pilote comme version client
validée avant les essais ci-dessous.

## Évolution Windows : téléphone compact

Franck confirme le bon fonctionnement du premier pilote le 16 septembre.
Le nouveau format vertical est décrit dans [FENETRE_COMPACTE.md](FENETRE_COMPACTE.md).
La commande de build distingue son paquet par la version `6.2.2-apisnix.2`.
Les composants ont été rendus et leurs signaux testés avec Qt sans serveur SIP.
La [compilation 35115685999](https://github.com/FranckThiago/ApisnixPhone/actions/runs/35115685999)
a réussi le 16 septembre pour le commit
`a8c5171bb79d0acb2da0a95ce2541bc7dd530fb0`, branche `codex/windows-compact`.

- Fichier : `dist/windows/ApisnixPhone-6.2.2-apisnix.2-win64.exe`.
- Taille : 157 022 414 octets (environ 150 Mio).
- SHA-256 : `98673a23b94363cd81ea730d91c1d893f1cf1c4247550ae065077406dc43831a`.
- Artefact `ApisnixPhone-Windows-x64-test` récupéré dans un nouveau dossier ;
  empreinte comparée au `SHA256SUMS` du runner, format PE x64 vérifié.
- Installateur de test non signé. Aucun lancement du nouvel exécutable sur
  Windows ni appel réel effectué par l’agent.

Fermer ApisnixPhone, installer le nouveau pilote puis vérifier connexion,
appel audio, micro, attente/reprise, DTMF et raccrochage. Vérifier également
l’accès aux réglages et le retour au petit format. Garder les comptes et
l’ancien installateur pour retour arrière ; ne pas effacer les données.
Le suivi de compilation est terminé. Aucun changement Asterisk ou migration
serveur lié à ce paquet.

## Mise à jour des logos

Le fichier original retenu est copié dans `branding/apisnix-mark.png`. Sur macOS :

```sh
python3 scripts/prepare-branding.py
python3 scripts/export-patches.py
```

Le script exporte les ressources d’image ; les couleurs et thèmes sont des
modifications de code conservées dans les patches. La compilation CI n’a pas
besoin de l’outil macOS ni du dossier Pictures de Franck.

## Validation d'appels à effectuer

Avec les comptes dédiés que Franck fournira après préparation des installateurs :

1. Installation et première ouverture ; nom/icône, français, seulement les deux
   champs de connexion visibles ; paramètres avancés accessibles.
2. Bon et mauvais mot de passe : connexion ou message compréhensible.
3. Appel sortant, décrochage, son dans les deux sens, raccrochage des deux côtés.
4. Micro coupé, haut-parleur/casque et touches DTMF sur un serveur vocal.
5. Mise en attente/transfert si disponibles et nécessaires au pilote.
6. Redémarrage de l'application et coupure/reprise du réseau.
7. Appel entrant avec l'application active ; veille Android à documenter séparément.

Noter modèle/OS, version de l'app et résultat, sans identifiant sensible, mot de
passe ou numéro de client dans le dépôt. Franck confirme le fonctionnement
général du premier pilote Windows ; les cas individuels de cette liste n'ont
pas été consignés. Android et le nouveau format compact restent à tester.

## Production et retour arrière

Pour une intervention serveur, commencer par
le dépôt privé `FranckThiago/Gestion_CRM-APISNIX`, son AGENTS.md puis
`docs/TABLEAU_DE_BORD.md`. Il décrit les modèles fonctionnels, les suspensions commerciales,
le workflow de réaffectation, les comptes d'administration et leurs mécanismes
d'accès protégés. L'ancien dossier `docs/production-privee/` est une archive
locale ; maintenir désormais les procédures dans le dépôt privé de gestion.
Les détails ne sont pas destinés au dépôt public. La copie
native d'un user ou d'une campagne peut reprendre des affectations et des
droits ; changer seulement le nom ne suffit pas à isoler un nouveau client.

La construction des softphones ne nécessite pas de modification du PBX.
Des interventions d'enregistrement séparées ont ensuite été autorisées : un
poste pilote activé, quatre contextes supplémentaires chargés, puis 26 postes
affectés après validation des enregistrements du pilote. Deux postes ont
ensuite été suspendus pour motif commercial sur demande de Franck ; leurs
modèles SIP fonctionnels sont conservés dans la procédure de réactivation. Voir
[l'état de la supervision](SUPERVISION_ASTERISK_VICIDIAL.md). Les sauvegardes
restent protégées sur le serveur et les procédures détaillées hors dépôt.
Pour les postes avec modèle SIP, Conf Override porte le contexte effectif.
Phone Context est limité à 20 caractères dans la base actuelle : conserver
un contexte restrictif de repli valide si le nom complet dépasse cette limite.
Toujours contrôler le résultat dans Asterisk après génération native et
rechargement SIP. Le retour arrière restaure les champs sauvegardés des seuls
postes concernés, y compris le modèle s'il a été modifié, puis suit la même
génération et vérification ; ne pas supprimer les enregistrements.
Aucun changement DNS/pare-feu ni migration de schéma. Les applications de test sont distinctes du Linphone standard par
leur identifiant. Pour arrêter le pilote, fermer/désinstaller ApisnixPhone et
réutiliser le softphone habituel avec les accès existants, sans changement du PBX.
Pour finaliser la distribution après ces pilotes : terminer l'identité,
l'aide/confidentialité, les essais, la signature, les sources correspondantes
et le canal de mise à jour. La demande de publication du 17 septembre porte
sur les fichiers actuels, sans présenter ces validations comme terminées.

## ApisnixPhone Web — construire et héberger

Application statique : l'hébergement sert des fichiers, il ne transporte ni la
signalisation ni l'audio, qui vont du navigateur au PBX (WSS 8089, RTP).

Fail2ban protège le WSS : des échecs d'identification répétés depuis une même
IP, tous postes du site confondus, bloquent le 8089. Depuis le 7 octobre 2026
le blocage est progressif et court d'abord (1 minute, puis plus long à chaque
récidive), et le webphone l'affiche avec le temps restant grâce à la page
d'état du PBX. Symptôme sans cette page : le téléphone web ne se connecte plus
depuis ce site mais fonctionne ailleurs. Seuils et levée ciblée : dépôt privé
de gestion, `docs/PARE_FEU_ET_FAIL2BAN.md` ; ne pas les publier ici.

```sh
cd webphone
npm ci
VITE_APP_MODE=live VITE_SIP_DOMAIN=apisnix-crm.com \
  VITE_SIP_WSS_URL=wss://apisnix-crm.com:8089/ws npm run build
```

Le dossier `webphone/dist/` est la release. Aucune de ces trois valeurs n'est un
secret ; ne jamais ajouter de mot de passe dans une variable `VITE_*`. Sans ces
variables, le build est une démonstration. `VITE_ANNOUNCEMENTS_URL`, facultative,
remplace la page d'annonces APISNIX déduite du domaine SIP
(`https://<domaine>/agc/apisnix/annonces.json.php?cible=telephone`) ; son
origine doit figurer dans `connect-src`, ce qui est déjà le cas pour
`https://apisnix-crm.com`.

Hébergement réalisé le 21 septembre : Hermes, derrière le Caddy existant, à côté
de la supervision et sans la modifier ; dossier versionné
`/srv/apisnixphone/releases/<version>/` et lien `current`. HTTPS est obligatoire :
hors `localhost`, un navigateur refuse le microphone sans lui. Nom validé :
`phone.apisnix-crm.com`, préféré à `sip.` — un nom `sip.*` désigne d'ordinaire un
serveur SIP, attire les robots qui sondent ces noms et laisserait croire que la
téléphonie passe par cette machine. Bloc Caddy de départ :

```
phone.apisnix-crm.com {
    bind 0.0.0.0
    root * /srv/apisnixphone/current
    encode zstd gzip
    route {
        try_files {path} /index.html
        @assets path /assets/*
        header @assets Cache-Control "public, max-age=31536000, immutable"
        header /index.html Cache-Control "no-cache"
        file_server
    }
    header {
        Strict-Transport-Security "max-age=31536000"
        X-Content-Type-Options "nosniff"
        Referrer-Policy "no-referrer"
        Permissions-Policy "microphone=(self), camera=(), geolocation=()"
        Content-Security-Policy "default-src 'self'; connect-src 'self' wss://apisnix-crm.com:8089 https://apisnix-crm.com; img-src 'self' data:; style-src 'self' 'unsafe-inline'; media-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'"
    }
}
```

Onglet **Audio** (24 septembre, en service) : le webphone appelle `/api/*` sur
sa propre origine (`VITE_RECORDINGS_URL` vide). Pour la mise en service, ajouter
avant `try_files`, dans le même bloc `route`, un relais vers la supervision de
Hermes, qui expose l'accès agent :

```
        @apisnix_api path /api/*
        reverse_proxy @apisnix_api 127.0.0.1:8766
```

Côté supervision, ajouter `phone.apisnix-crm.com` à `trusted_hosts` de la
configuration ; les cookies restent propres à chaque nom d'hôte. Aucune
modification de la CSP : `connect-src 'self'` et `media-src 'self'` couvrent le
relais. L'accès s'ouvre **avec la ligne elle-même** : à la connexion, le
téléphone envoie l'identifiant et le mot de passe SIP à `POST /api/line-session`
(HTTPS, même origine) ; la supervision demande au PBX, par la passerelle en
lecture seule (mode `verify`), si ce poste présente bien son mot de passe, puis
ouvre une session agent liée au poste. Rien n'est saisi ni stocké ; le poste
doit être classé dans une équipe et actif. Prérequis PBX et supervision :
dépôt privé de gestion, `docs/DEPLOIEMENT_AUDIO_AGENT.md`. Une autre origine
imposerait `VITE_RECORDINGS_URL`, CORS avec cookies et une CSP élargie : non
retenu.

`style-src 'unsafe-inline'` est requis par les styles calculés (avatars, niveau
du micro). Le bloc `route` garantit que `try_files` précède les règles de cache :
`/`, `/index.html` et les routes de repli portent `no-cache`, les assets
empreintés restent immuables. Ne pas retirer cet ordre explicite.

### Lien de connexion d'un client

En service depuis le 30 septembre 2026 (release `20260930-sign-in-link`) :

```
https://phone.apisnix-crm.com/#u=<identifiant>&p=<mot de passe>
```

- **Générateur : https://phone.apisnix-crm.com/lien.** Saisir l'identifiant et
  le mot de passe de la ligne, puis **Copier le lien** (ou **Partager** sur un
  téléphone). Tout se fait dans le navigateur : rien n'est envoyé ni enregistré,
  et le téléphone n'y est pas chargé. La page est ouverte sans connexion : elle
  ne fait que mettre en forme ce qu'on y tape. Un petit lien discret « Créer un
  lien de connexion », en bas de l'écran de connexion, y mène au cas où.
- Tout ce qui suit `#` reste dans le navigateur : ni Caddy ni un journal ne le
  voient. Ne jamais écrire `?u=` : ce serait envoyé au serveur.
- À la main, encoder dans le mot de passe `&` en `%26`, `#` en `%23`, `%` en
  `%25` et l'espace en `%20` ; `+` et `=` restent tels quels. Le générateur le
  fait seul.
- À l'ouverture, la page lit le lien, l'efface de la barre d'adresse, remplit le
  formulaire et l'envoie : mêmes contrôles qu'à la main, puis Chrome et Edge
  proposent d'enregistrer l'accès pour les actualisations suivantes. Collé dans
  un onglet déjà ouvert, il connecte depuis l'écran de connexion ; si une ligne
  est déjà connectée, il est effacé et ignoré.
- Le lien vaut le mot de passe, comme les liens VICIdial : qui le détient a la
  ligne, et le client en est responsable (choix de Franck). Changer le mot de
  passe SIP, notamment lors d'une suspension, le rend inutilisable.
- Un lien faux affiche « Identifiant ou mot de passe refusé » et chaque clic
  compte comme un échec pour Fail2ban : plusieurs clics depuis un même site
  peuvent bloquer tous ses postes (voir plus haut).

## Lien de connexion et générateur publiés — 30 septembre 2026

Release active **`20260930-sign-in-link`**, publiée à **18:02:28 Africa/Douala
(17:02:28 UTC)** à la demande de Franck. Source `258cfcc` : la release
précédente plus le lien de connexion `#u=…&p=…`, le générateur `/lien` et son
petit lien sur l'écran de connexion. Build isolé depuis `git archive` :
`npm ci` sans vulnérabilité, typage, lint, 75 tests, build live avec les trois
variables publiques. Mode live et WSS attendu dans le bundle ; ni source map ni
`.env`. Pas de migration ni changement PBX, Caddy, DNS, supervision ou compte.

Archive ustar de 266 fichiers, SHA-256
`083a56677e1a1c634122586bababb94b1d344ac3b309702d34f942f37d38b55f`.
Sauvegarde protégée `/root/apisnix-phone-backups/20260930-sign-in-link/` :
ancienne cible, manifeste antérieur, archive, manifeste, SHA256SUMS,
source.json et heure de bascule. Empreinte vérifiée avant extraction,
manifeste identique au build ; release root 0755/0644, lue par caddy sans
écriture. Bascule atomique après contrôle de la cible précédente, sans
rechargement Caddy.

Contrôles : HTTPS 200, HTTP 308, `/` et `/lien` 200 `no-cache` servant l'index
du build, JS `index-DRewTJMh.js`, `lib-DBcT_Opp.js` et CSS
`index-BL9yqqXC.css` identiques au build, assets immuables, CSP et en-têtes
inchangés, `/api/me` anonyme 401. Navigateur intégré : écran de connexion live
sans Démonstration, lien discret menant à `/lien`, lien produit sur
`https://phone.apisnix-crm.com/`, aucune erreur console. Aucun lien ouvert,
aucune connexion SIP ni appel : un faux mot de passe compterait pour Fail2ban.
Un onglet ouvert avant doit être actualisé **hors appel**.

Retour ciblé : vérifier que `current` vise cette release puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20260929-languages`, conservée
intacte. Ne pas restaurer de configuration globale.

## État précédent — choix de la langue, 29 septembre 2026

Release **`20260929-languages`**, remplacée le 30 septembre par
`20260930-sign-in-link` qui la contient, publiée à **17:28:03 Africa/Douala
(16:28:03 UTC)** à la demande de Franck. Source `0324bbc` : la release
précédente (thème clair, correctif micro, volume) plus le choix de la langue
français, anglais, espagnol. Build isolé depuis `git archive` : `npm ci` sans
vulnérabilité, typage, lint, 69 tests, build live avec les trois variables
publiques. Mode live et WSS attendu dans le bundle ; ni source map ni `.env`.
Pas de migration ni changement PBX, Caddy, DNS, supervision ou compte.

Archive ustar de 266 fichiers, SHA-256
`196a1207068e32703063d4f7b16d65c608945873ee7dd6604ad95dfcfc41f7e1`.
Sauvegarde protégée `/root/apisnix-phone-backups/20260929-languages/` :
ancienne cible, manifeste antérieur, archive, manifeste, SHA256SUMS,
source.json et heure de bascule. Empreinte vérifiée avant extraction,
manifeste identique au build ; release root 0755/0644, lue par caddy sans
écriture. Bascule atomique après contrôle de la cible précédente, sans
rechargement Caddy.

Contrôles : HTTPS 200, HTTP 308, index `no-cache` et identique au build, JS
`index-BYCFfM-u.js`, `lib-DDTI8ldE.js` et CSS `index-CYVI7wZm.css` servis
identiques au build, assets immuables, CSP inchangée, repli SPA 200,
`/api/me` anonyme 401. Écran de connexion live vérifié dans le navigateur
intégré : français par défaut, bascule anglais et espagnol, aucune erreur
console ; aucune connexion SIP ni appel lancé. Aucun onglet client rechargé à
distance : un onglet ouvert avant doit être actualisé **hors appel** pour
obtenir le choix de la langue.

Retour ciblé : vérifier que `current` vise cette release puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20260928-call-card-theme`,
conservée intacte. Ne pas restaurer de configuration globale.

## État précédent — carte d'appel en thème clair, 28 septembre 2026

Release **`20260928-call-card-theme`**, publiée à **16:36:54
Africa/Douala (15:36:54 UTC)** à la demande de Franck. Source `e05e2e0` : la
release précédente (volume, correctif micro) plus la carte d'appel qui suit le
thème clair. Build isolé depuis `git archive` : `npm ci` sans vulnérabilité,
typage, lint, 63 tests, build live avec les trois variables publiques. Mode
live et WSS attendu dans le bundle ; ni source map ni `.env`. Pas de migration
ni changement PBX, Caddy, DNS, supervision ou compte.

Archive ustar de 266 fichiers, SHA-256
`2888b705811a72486fd596d0ee9cb56bad18e1046e8e8bf07b383bac06ce73de`.
Sauvegarde protégée `/root/apisnix-phone-backups/20260928-call-card-theme/` :
ancienne cible, manifeste antérieur, archive, manifeste, SHA256SUMS,
source.json et heure de bascule. Empreinte et manifeste vérifiés après
extraction ; release root 0755/0644, lue par caddy sans écriture. Bascule
atomique après contrôle de la cible précédente, sans rechargement Caddy.

Contrôles : HTTPS 200, HTTP 308, index `no-cache`, `index.html`, JS
`index-GZv_vCIa.js` et CSS `index-DpADt8xd.css` servis identiques au build,
assets immuables, repli SPA 200, `/api/me` anonyme 401, supervision 200. Écran
de connexion live vérifié dans le navigateur intégré, sans erreur console ;
aucune connexion SIP ni appel lancé. Aucun onglet client rechargé à distance :
un onglet ouvert avant doit être actualisé **hors appel**.
Franck confirme ensuite le 28 septembre le bon rendu en thème clair en service.

Retour ciblé : vérifier que `current` vise cette release puis le repointer
atomiquement vers `/srv/apisnixphone/releases/20260928-mic-lifecycle`,
conservée intacte (correctif micro sans le thème clair). Ne pas restaurer de
configuration globale.

## État précédent — correctif micro, 28 septembre 2026

Release précédente **`20260928-mic-lifecycle`**, publiée à **16:18:11 Africa/Douala
(15:18:11 UTC)**. Build isolé de la base active `06a8cc3`, avec seulement
`webphone/src/telephony/audio.ts` et son test de régression issus de `e7cd2ab`.
Le thème clair de la carte d'appel n'y figurait pas. La piste amplifiée arrêtée
par SIP.js n'est plus réutilisée à l'appel suivant ; capture directe à 100 %
conservée. 63 tests, typage, lint et build live réussis. Régression reproduite
avant correction. Pas de migration ni changement PBX, Caddy, DNS ou compte.

Archive de 266 fichiers, SHA-256
`0f01bc019ed9acf6cebd49f74ab394fdea5cd4949a03bf965151024db7ec115f`.
Sauvegarde protégée `/root/apisnix-phone-backups/20260928-mic-lifecycle/` :
ancienne cible, manifeste antérieur, archive, SHA256SUMS, source.json et heure
de bascule. Manifeste extrait vérifié ; release root 0755/0644 lisible par
Caddy. Bascule atomique après contrôle de la cible précédente. HTTPS 200,
index no-cache, index/JS principal/CSS identiques au build ; écran de connexion
vérifié dans le navigateur intégré. Aucun onglet client rechargé à distance.

Un onglet déjà ouvert doit être actualisé **hors appel**. **Franck confirme
le 28 septembre que la correction a rétabli le son chez le client.** Cette
validation humaine complète les tests ; aucune nouvelle mesure serveur après
correction n’a été réalisée. Retour ciblé :
vérifier que `current` vise cette release puis le repointer atomiquement vers
`/srv/apisnixphone/releases/20260928-volume-micro`, conservée intacte ; cette
ancienne version conserve le défaut de piste amplifiée. Ne pas restaurer de
configuration globale.

Version précédente : `20260928-volume-micro`, source `06a8cc3`, publiée le
28 septembre à 15:23:14 Africa/Douala (14:23:14 UTC) : volume d'écoute de 100 %
par défaut, réglable jusqu'à 200 % (amplification Web Audio avec limiteur
au-delà de 100 %, repli sur l'élément audio), ligne « Autorisation du micro »
dans Réglages → Audio. Build isolé depuis `git archive` : `npm ci` sans
vulnérabilité, typage, lint, 59 tests et build live réussis. Archive ustar de
266 fichiers, SHA-256
`6c10867edeaf428eda30ad1b10dfa5fa52400aad743779bc68373e5997b72edd`, manifeste
contrôlé après extraction ; release root 0755/0644, lue par Caddy sans droit
d'écriture. Face à la release en ligne, `index.html`, le JS principal, le CSS
et le module SIP.js changent. Ancienne cible, manifestes, archive et reçu
protégés dans `/root/apisnix-phone-backups/20260928-volume-micro/`. Bascule
atomique de `current` depuis `20260928-country-code`, sans rechargement Caddy.
HTTPS 200, HTTP 308, index `no-cache` identique au build, assets immuables,
repli SPA 200, JS `index-Dqi51cEz.js`, CSS `index-zU-iFouS.css` et module
SIP.js servis identiques au build, `/api/me` anonyme 401, supervision 200 ;
écran de connexion live sans erreur console. Appels web en cours non contrôlés
sur le PBX ; un onglet ouvert avant doit être actualisé. Amplification et
bouton d'autorisation confirmés ensuite par Franck sur la ligne réelle. Retour ciblé :
après contrôle de la cible courante, repointer `current` vers
`20260928-country-code`.

Version précédente : `20260928-country-code`, source `8890bb6`, publiée le
28 septembre à 13:25:24 Africa/Douala (12:25:24 UTC) : pays affiché pour les
numéros internationaux composés sans `+`, comme le fait le PBX. Build isolé
depuis `git archive` : `npm ci` sans vulnérabilité, typage, lint, 54 tests et
build live réussis. Archive ustar de 266 fichiers, SHA-256
`f97f1cc50e75bf96fc0b057386a9e0d2e08f6cf5df1566278b9f691979b4ef7d`, manifeste
contrôlé après extraction ; release root 0755/0644, lue par Caddy sans droit
d'écriture. Face à la release en ligne, seuls `index.html`, le JS principal et
le module SIP.js changent. Ancienne cible, manifestes, archive et reçu protégés
dans `/root/apisnix-phone-backups/20260928-country-code/`. Bascule atomique de
`current` depuis `20260925-keypad-tones`, sans rechargement Caddy. HTTPS 200,
HTTP 308, index `no-cache` identique au build, assets immuables, repli SPA 200,
JS `index-DLOJX2SC.js`, CSS et module SIP.js servis identiques au build,
`/api/me` anonyme 401, supervision 200 ; écran de connexion live sans erreur
console. Appels web en cours non contrôlés sur le PBX : la bascule ne coupe
aucun appel, mais un onglet ouvert avant doit être actualisé pour voir le
changement. Franck confirme ensuite le drapeau suisse sur le site en service.
Retour ciblé : après contrôle de la cible courante, repointer
`current` vers `20260925-keypad-tones`.

Version précédente : `20260925-keypad-tones`, source `bf357bd`, publiée le
25 septembre à 23:23:49 Africa/Douala : tonalité DTMF locale sous chaque touche
du pavé, en plus du Journal du poste de `bb0a5d2`. Build isolé : `npm ci` sans
vulnérabilité, typage, lint, 53 tests et build live réussis. Archive ustar de
266 fichiers, SHA-256
`576888b9a64468b1ac5558b83bf56995ea8dada76652bcfb6df75d48810ae7db`, manifeste
contrôlé après extraction ; release root 0755/0644, lue par Caddy sans droit
d'écriture. Face à la release en ligne, seuls `index.html`, le JS principal et
le module SIP.js changent ; CSS et autres fichiers identiques. Ancienne cible,
manifestes, archive et reçu protégés dans
`/root/apisnix-phone-backups/20260925-keypad-tones/`. Bascule atomique de
`current` depuis `20260925-line-journal`, sans rechargement Caddy. HTTPS 200,
HTTP 308, index `no-cache` identique au build, assets immuables, repli SPA 200,
JS `index-DPUJlmWg.js`, CSS et module SIP.js servis identiques au build,
`/api/me` anonyme 401, supervision 200 ; écran de connexion live sans erreur
console. Contrôle des appels web en cours non fait (lecture PBX refusée par les
permissions de la session) : la bascule ne coupe aucun appel, mais un onglet
resté sur l'écran de connexion depuis avant la bascule doit être actualisé.
Retour ciblé : après contrôle de la cible courante, repointer `current` vers
`20260925-line-journal`.

Version précédente : `20260925-line-journal`, publiée le 25 septembre à
14:18:31 Africa/Douala. Le Journal réel lit par défaut les appels de la ligne
sur 30 jours via `/api/dashboard` et conserve une vue locale distincte pour
les notes et tags. Aucun changement du PBX, de la supervision ou de Caddy.
Typage, lint, 51 tests et build live réussis ; guide, captures et PDF
régénérés. Archive ustar de 268 entrées, SHA-256
`46054ed68d57b46280bf9353fd2a92e887c5c0a45ae40c2135b9f6718ad61a93`.
Ancienne cible et archive protégées dans
`/root/apisnix-phone-backups/20260925-line-journal/`. Bascule atomique de
`current` après vérification de la cible précédente. Caddy et supervision
actifs, HTTPS 200, index `no-cache` identique au build par SHA-256 et accès
anonyme `/api/me` refusé (401). L’écran de connexion s’ouvre dans le navigateur
intégré ; une session `edu001` connectée n’a pas été essayée, faute de mot de
passe dans cette session. Retour historique : repointer atomiquement `current`
vers `20260925-sonneries`.

Version précédente : `20260925-sonneries`, source `191caa9`, publiée le
25 septembre à 12:03:31 Africa/Douala pour la bibliothèque de huit sonneries
(calmes et bruyantes, niveaux relevés après écoute de Franck). Build isolé :
`npm ci` sans vulnérabilité, typage, lint, 50 tests et build live réussis.
Archive ustar de 266 fichiers, SHA-256
`c7b9bebd1451408b51c5b631df0fce67f40c2febce92e8742a5255cfa4076a6b`, manifeste
contrôlé après extraction ; release root 0755/0644, lue par Caddy sans droit
d'écriture. Ancienne cible, manifestes, archive et reçu de bascule protégés
dans `/root/apisnix-phone-backups/20260925-sonneries/`. Lien `current`
basculé atomiquement, sans rechargement Caddy. HTTPS 200, HTTP 308, index
`no-cache` identique au build, assets immuables, repli SPA 200 ; JS
`index-Iyuyyrmg.js`, CSS et module SIP.js servis identiques au build par
SHA-256 ; écran de connexion live sans erreur console. Le contrôle des appels
web en cours sur le PBX n'a pas pu être fait (lecture de production refusée
par les permissions de la session) : la bascule ne coupe aucun appel, mais un
onglet resté sur l'écran de connexion depuis avant la bascule doit être
actualisé avant de se connecter, car le module SIP.js a changé de nom.
Retour ciblé : après contrôle de la cible courante, repointer `current` vers
`20260924-journal-rappels`.

Version précédente : `20260924-journal-rappels`, publiée le 24 septembre pour
ramener la barre compacte à cinq boutons et placer Appel au centre. Rappels
reste accessible dans Journal, par la palette et depuis le téléphone. Build
live, typage, lint et 43 tests réussis ; captures et PDF du guide régénérés.
Archive ustar propre de 266 fichiers, SHA-256
`d28a4f11204154157589cde0b761a66dc5729256f8973674a87ebad1b0d2f112`.
Ancienne release et cible protégées dans
`/root/apisnix-phone-backups/20260924-journal-rappels/`. Lien `current`
basculé atomiquement ; Caddy actif, HTTPS 200. JS et CSS publics ont la même
empreinte SHA-256 que le build. Aucun rechargement Caddy, changement PBX ou
supervision. Retour historique : repointer `current` vers
`20260924-audio-mobile-nav`.

Version précédente : `20260924-audio-mobile-nav`, publiée le 24 septembre pour
afficher Audio dans la barre du bas à 920 px et moins. Le CSS public
`index-Bnz9I4Xn.css` correspond au build (SHA-256
`a9e473c089302876498fbec4f82f976791ab1e09738774e6c976959b0a00cda6`).
Archive ustar de 266 fichiers, SHA-256
`ce475e26db3e7f441a40c2146143f20c869a6a30b47c1d0695dd8cf06cb01341`.
Ancienne cible et copie protégée dans
`/root/apisnix-phone-backups/20260924-audio-mobile-nav/` (0700/0600).
Bascule atomique du lien `current`, sans recharger Caddy ni toucher au PBX ou
à la supervision. HTTPS 200, Caddy actif et nouveaux fichiers publics vérifiés.
Retour ciblé : repointer `current` sur `20260924-audio-agent` après contrôle de
la cible actuelle. La session ouverte avant publication conserve son ancien
style jusqu'à actualisation, qui déconnecte la ligne.

Version précédente : `20260924-audio-agent`, source `67775d0`, déployée le
24 septembre. Archive SHA-256
`7fcf867eb8e7d220f305924abd441253a30763951a9fea3cb09e297064f610b3` ;
les métadonnées Apple de l'archive macOS ont été retirées du dossier de
release avant activation (266 fichiers servis). Sauvegarde
`/root/apisnix-phone-backups/20260924-audio-agent/` avec l'ancienne cible.
Typage, lint, 43 tests et build live réussis ; HTTPS 200, API 200 JSON, refus
401 d'un faux mot de passe, JS servi identique au build (SHA-256
`0fe8de8febf48c7fa10b755dc2ec9ce911f3d2eb1fab25a2583598e59a670325`)
et écran de connexion contrôlés. Retour historique : repointer `current` vers
`20260922-sip-diagnostics-v2`. Une session avec ligne classée et cinq fichiers
listés a ensuite été validée ; lecture et téléchargement restent à essayer.
Détails PBX, supervision et Caddy dans le
dépôt privé, `docs/DEPLOIEMENT_AUDIO_AGENT.md`.

Version précédente : `20260922-sip-diagnostics-v2`, source `a794199`, déployée le
22 septembre. Elle attend le callback du code SIP après la fin de session
signalée par SIP.js, pour préserver le diagnostic dans la fiche et le Journal.
Build Git isolé : typage, lint, 38 tests et build live réussis ; 266 fichiers,
archive ustar SHA-256
`77da467bfabbf3c08ea369d3ef16a64d28aaaae93fa00e1794d6c348fdfb40f5`.
Sauvegarde `/root/apisnix-phone-backups/20260922-sip-diagnostics-v2/` avec la
release précédente ; bascule atomique du lien seule, sans rechargement Caddy.
HTTPS et nouvel asset 200, JS servi égal au build (SHA-256
`d215b6f6d5b3594eb377cf44b2b1140ad6104248653572a089e71eae946bae18`),
navigateur intégré sans erreur. Retour ciblé si nécessaire : repointer
`current` vers `20260922-tab-lock`, version fonctionnelle antérieure aux
diagnostics. Aucun refus réel n'a été provoqué.

Version transitoire : `20260922-sip-diagnostics`, source `dff2b26`, déployée le
22 septembre à 21:45 Africa/Douala. Les refus d'appel SIP 403, 404, 480, 486,
488 et 503 affichent le code et son explication en fin d'appel et dans le
Journal local. Build isolé depuis Git : typage, lint, 37 tests et build live
réussis ; 266 fichiers, aucun `.env`, source map ou fichier Apple dans la
release. Archive ustar SHA-256
`31bceec5fedd2576b93ec23a08453411281f2e8580369b2d40f71d12d3031d20`.
Sauvegarde protégée `/root/apisnix-phone-backups/20260922-sip-diagnostics/`
avec la release précédente et l'ancienne cible de `current`. Bascule atomique
du lien seule, sans rechargement Caddy. HTTPS 200, HTTP 308, JS servi égal au
build, cache et navigateur intégré sans erreur contrôlés. Retour : repointer
`current` vers `20260922-tab-lock`. Le contrôle de SIP.js a ensuite révélé que
la fin de session précédait le code de refus ; cette version pouvait donc ne
pas afficher les six diagnostics. Remplacée par la v2, sans retour effectué.

Version précédente : `20260922-tab-lock`, source `b6be2a4`, déployée le
22 septembre après-midi : la déconnexion attend la libération du verrou
d'onglet, ce qui permet une reconnexion immédiate dans le même onglet. Archive
SHA-256 `4c9b5f98b7338302d8f59365a42301977e0990dcd9602d656d73120ee7c9fc00`,
266 fichiers, 35 tests, typage, lint et build live isolés ; JS servi contenant
le nouveau message, index en `no-cache`, écran de connexion sans erreur
console. Sauvegarde `/root/apisnix-phone-backups/20260922-tab-lock/`
(archive et cible précédente de `current`). Retour : repointer `current` vers
`20260922-call-sounds`.

Version précédente : `20260922-call-sounds`, source `a757eaf`, déployée à
11:12:30 Douala le 22 septembre. Elle ajoute la tonalité locale d'appel
sortant puis le bref gling au décroché, sans fichier audio ni changement PBX.
Archive de release : SHA-256
`5c4db9f09610d8ebdf5b41cb23f5c8102883fb8bae0f12f30d247ab500dae09f`.
Installation sous `/srv/apisnixphone/releases/20260922-call-sounds/`, lien
`/srv/apisnixphone/current`, fichiers appartenant à root, lisibles mais non
inscriptibles par Caddy. Aucun service applicatif, base ou secret d'hébergement.
Les sauvegardes et détails d'infrastructure restent dans le dépôt privé.

Contrôlé sur la release `20260922-call-sounds` : 34 tests, typage, lint, build live ; WSS attendu dans le bundle,
aucun identifiant pilote ni fichier `.env`, `.local` ou source map dans la
release. HTTPS public 200, HTTP 308, en-têtes ci-dessus, assets immuables,
index et repli SPA 200 sans cache ; empreinte du JS servi identique au build.
Logo et connexion live visibles, console/CSP sans erreur. Zéro appel web actif
au contrôle préalable ; `current` seul a changé, sans rechargement Caddy.
Sauvegarde protégée :
`/root/apisnix-phone-backups/20260922-call-sounds/`. Le timbre et le rythme des
deux nouveaux sons restent à confirmer par Franck sur un appel réel.

La release 2 avait été retirée à 23:17:20 après un essai dans le navigateur
intégré de Codex (voix inaudible malgré réception de paquets RTP). Franck
signale ensuite un fonctionnement hors de ce navigateur et demande sa remise
en ligne. Réactivation du même artefact après contrôle du manifeste et absence
d'appel web ; nouveau JS et cache HTTP vérifiés. L'hypothèse d'un problème
propre au navigateur intégré reste à confirmer. Contrôle Asterisk après
réactivation : 3794 paquets reçus / 3488 envoyés en 1 min 19, aucune perte
signalée ; WSS et contexte conservés. Franck signale le fonctionnement hors
Codex et confirme les appels entrants/sortants avec audio dans les deux sens.
Le test A/B de cette version reste à réaliser séparément. Release 1 conservée pour retour ciblé.

### Publier une release suivante

1. Inspecter Git et choisir le commit validé ; construire dans un dossier
   isolé avec seulement les trois variables publiques ci-dessus, après
   `npm ci`, typage, lint et tests. Contrôler les fichiers et calculer le SHA-256.
2. Faire essayer la version avant publication pendant les heures d'appel.
   Une actualisation perd la ligne et tout appel en cours.
3. Relever la cible réelle de `current`. Transférer dans un nouveau dossier
   versionné, vérifier l'empreinte, les droits de lecture Caddy et l'absence
   d'écriture par Caddy ; basculer le lien atomiquement. Aucun rechargement
   Caddy requis si le bloc ne change pas.
4. Vérifier HTTPS, assets, cache, interface live et essai pilote. En cas de
   défaut, remettre atomiquement le lien sur la release précédente.

### Retour ciblé et retrait complet

Pour retirer seulement les sons d'appel, repointer atomiquement `current` vers
`/srv/apisnixphone/releases/20260921-webphone-2/`, sans recharger Caddy. Cette
release précédente conserve la voix validée et n'inclut pas les deux nouveaux
sons. La sauvegarde et les manifestes sont sous
`/root/apisnix-phone-backups/20260922-call-sounds/`.

Pour retirer ensuite la release 2 historique, repointer atomiquement `current` vers
`/srv/apisnixphone/releases/20260921-webphone-1/`, sans recharger Caddy.
Attention : cette release antérieure a le défaut de voix connu ; prévenir
Franck que le site n'est pas validé pour émettre et ne pas le diffuser aux
clients. Retour effectué à 23:17:20 Douala, puis release 2 réactivée à 23:23:45
sur demande de Franck après son constat hors navigateur intégré.

Pour un retrait complet de l'hébergement, enlever
uniquement le bloc entre `# APISNIX PHONE début` et `# APISNIX PHONE fin`,
valider puis recharger Caddy gracieusement. Garder les fichiers ; ne jamais
restaurer tout le Caddyfile ni toucher aux autres sites. Le DNS se retire
seulement sur demande et après contrôle de sa valeur. Aucun lien vers le
téléphone n'a été ajouté sur l'accueil CRM.
