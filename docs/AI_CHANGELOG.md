# Journal des changements

## 1er janvier 2027 — Guide V6 : France et Canada (Claude)

Demande de Franck. L'encadré bleu donne France (0, ou 33 sans le 0) et Canada (1 puis le numéro) ; la forme 0033 n'y figure
plus, l'application l'accepte toujours. `mise-en-page.mjs` : une phrase qui annonce une liste ne finit plus une page. Trois langues.

## 1er janvier 2027 — Guide V5 sans grands vides ; annonces une seule fois (Claude, publié à 16:38)

Demandes de Franck. Guide : trois façons d'écrire un numéro français en encadré bleu, à la place du bloc sur le « + » ;
`scripts/mise-en-page.mjs` (copie de celui des manuels du CRM) remplit les pages. Application : une annonce s'affiche à la
première connexion seulement (`takeUnseen`), sauf alerte ou modification. 465 tests, typage.

## 1er janvier 2027 — Guide ApisnixPhone V4 : net dans l'Aperçu du Mac (Claude)

Demande de Franck. Les ombres floues et les dégradés transparents s'affichaient en bandes grises sur Mac : couleurs pleines
dans `build-guide-pdf.mjs`, vert de couverture un peu plus soutenu. Trois langues refaites, texte identique, mêmes dix pages.

## Usage des fonctions du téléphone — 29 décembre 2026 (publié à 17:25, release `20261229-usage`)

Demande de Franck (« Oui, prépare-le ») : savoir si les agents se servent des fonctions, pour le bilan mensuel de Maud. Quinze
fonctions signalées une fois par jour et par poste, par leur seul nom. 464 tests, typage, build ; gestes essayés en démonstration,
sauf le test du micro.

## Heure chez le client — 29 décembre 2026 (publié à 12:10, release `20261229-heure-client`)

Demande de Franck (« Oui, ajoute »). À côté du drapeau, pendant la saisie et pendant l’appel : « 09:42 chez le client », calculé
d’après le préfixe ; orange avant 8 h et à partir de 20 h, aucun appel n’est bloqué. Idée de Franck reprise : l’heure et le
décalage de chaque région viennent de notre serveur (Supervision, `/api/client-time`), pas de l’ordinateur. Table de préfixes générée (`scripts/build-timezones.mjs`), croisée le 29 décembre avec la liste
officielle nord-américaine. Seize indicatifs canadiens en service, affichés jusque-là avec le drapeau américain (873, 807, 942…),
ont maintenant le bon drapeau. Le numéro exactement composé passe sur la ligne du titre, pour que le clavier ne bouge pas.

## Guide V4, en trois langues — 28 décembre 2026 (pas publié sur le site)

Guide utilisateur **V4** (constante `GUIDE_EDITION`) avec captures refaites en FR/EN/ES : date et calendrier en haut,
volume sous le clavier, « Peut-être », compteur d’attente, Nouveau rappel et couleurs des rappels, rappels de groupe,
3 derniers mois, messagerie vocale, enregistrement de 10 s pour s’écouter, déconnexion par le superviseur.
`guide-screenshots.mjs` accepte `GUIDE_DAYS_BACK` et `GUIDE_CDP_PORT`. Aucune modification de l’application.

## Volume : un clic sur le haut-parleur coupe le son, un second le rétablit — 19 décembre 2026 (pas encore publié)

Demande de Franck (même geste que sur l’écran agent). Le haut-parleur de la barre de volume (sous le clavier et dans
Réglages › Audio) devient un bouton, au trait plus épais : un clic met le volume d’écoute à 0 (bouton rouge,
haut-parleur barré), un second remet le niveau d’avant, amplification comprise ; 100 % si le curseur avait été amené à
zéro à la main. Règle pure `toggledVolume` dans `domain/types.ts`, testée. Vu en démonstration locale.
La carte du volume reste juste sous le clavier (ou sous la carte d’appel), avant Rappels, script et Équipe.

## Rappels : jaune à 5 minutes, rouge une fois l’heure passée ; déconnexion centrée — 19 décembre 2026 (publié à 21:48, release `20261219-rappels-couleurs`)

Demandes de Franck. Rappels : même règle que l’écran agent (`callbackAlert`, `callbackAlerts`). La pastille du menu et
de l’onglet « Rappels » est jaune quand un rappel tombe dans les 5 minutes, rouge dès qu’une heure est passée, et reste
tant que le rappel n’est ni fait ni déplacé (avant : pastille jaune pour les seuls rappels échus depuis la dernière
visite de l’onglet). Le bord du bouton d’appel est jaune fixe dans les 5 minutes, rouge clignotant après l’heure
(avant : rouge clignotant dès 5 minutes, décision du 27 novembre remplacée). Le groupe « En retard » passe au rouge.
Un appel manqué non vu garde la priorité sur la pastille du menu. Seuil toujours à 5 minutes
(`CALLBACK_URGENT_MS`) ; Franck hésite avec 15. Déconnexion : l’écran « Déconnexion en cours… » est une carte seule,
centrée (`login-solo`). Vu en démonstration locale (pastille rouge, carte centrée par mesure) ; 437 tests, typage, lint.

## Journal : l’appel terminé apparaît tout de suite — 19 décembre 2026 (publié à 16:38, release `20261219-deconnexion-journal`)

Question de Franck : après un appel, la ligne mettait 5 à 10 secondes (parfois plus) à paraître dans le journal.
Cause : le journal de la ligne vient du serveur, qui écrit l’appel au raccroché, mais le téléphone ne le relisait
qu’une fois par minute ou au retour sur l’onglet ; rien ne le relançait à la fin d’un appel. `useRefreshAfterCall`
relit maintenant la première page 0,6 s puis 3 s après le raccroché. Non mesuré sur un vrai appel. 435 tests,
typage, lint.

## Déconnexion : « Déconnexion en cours… » au lieu du formulaire vide — 19 décembre 2026 (publié à 16:38, release `20261219-deconnexion-journal`)

Remarque de Franck : avec une connexion moyenne, la déconnexion montrait d’abord la page de connexion ordinaire,
vide, puis la page préremplie « Se reconnecter ». Cause : la session se ferme tout de suite, mais le rechargement
attend la fermeture de la ligne et de la session des enregistrements (jusqu’à 5,5 s sur une liaison lente) ; pendant
ce temps, le formulaire vide s’affichait. Un état `signingOut` affiche maintenant un écran sans champ,
« Déconnexion en cours… », jusqu’au rechargement (téléphone autonome seulement, pas le téléphone intégré). Trois
langues. Vérifié en démonstration locale par relevé du contenu affiché entre le clic et le rechargement (un seul
écran, aucun champ) ; pas vu à l’œil ni sur une liaison lente réelle. 435 tests, typage, lint.

## Fiche de l’annuaire en carte — 19 décembre 2026 (publié à 16:22, release `20261219-fiche-annuaire`)

Demande de Franck après son premier essai réel (« arranges l'ui d'affichages de fiches ») : la ligne unique « code
postal VILLE · e-mail » devient une carte dans le bloc d’appel — pastille « Peut-être » au-dessus du nom, puis adresse
sur deux lignes (rue en gras, code postal et ville), e-mail, et la mention « D’après l’annuaire APISNIX, à vérifier ».
Les villes écrites en capitales dans les fichiers sont rendues lisibles (`readableCity` : « CALUIRE ET CUIRE » →
« Caluire et Cuire »). `DirectoryEntry` porte `street` et `place`. Vu en démonstration locale, clair et sombre.
435 tests, typage, lint.

## « À rappeler » : reprise des statuts déjà posés — 18 décembre 2026 (publié à 22:02, release `20261218-rappeler-reprise`)

Franck voyait encore « À rappeler » sur un appel du 14 décembre alors qu’il avait rappelé et
joint le numéro à 15 h 14, avant la publication de 16 h 44 : le retrait ne jouait qu’au moment
d’un appel décroché. À l’ouverture des données, le statut quitte maintenant tout appel suivi d’un
appel décroché vers le même numéro (`sweepCallbackTags` dans `DataStore.open`). Un statut posé
après le dernier appel décroché, ou un numéro jamais joint depuis, le garde. Non vu sur les
données réelles de Franck. Tests : `tests/callbackTag.test.ts` ; 435 tests, typage, lint.

## « À rappeler » retiré quand le numéro est rappelé — 18 décembre 2026 (publié à 16:44, release `20261218-a-rappeler`)

Question de Franck : un appel du journal gardait « À rappeler » alors que le numéro avait été
rappelé. Cause : le statut est porté par l’ancien appel ; un appel abouti clôturait bien le
rappel planifié, mais rien ne retirait le statut. Désormais, dès qu’un appel vers ce numéro est
décroché, « À rappeler » disparaît des appels précédents du même numéro (`clearCallbackTagsFor`,
même comparaison de numéros que les rappels : `0033…` et `+33…` se valent), que le statut vienne
d’un rappel planifié ou d’un choix à la main. Les autres statuts et les notes restent ; l’appel
qui vient de finir garde le statut que l’agent lui donne. Un rappel sans réponse ne retire rien.
Les statuts déjà posés avant ce changement ne sont pas repris : ils partiront au prochain appel
décroché vers le numéro, ou d’un clic. Vu en démonstration locale. Tests :
`tests/callbackTag.test.ts` ; 434 tests, typage, lint.

## Déconnexion : page neuve préremplie, « Se reconnecter » ; barre de volume — 18 décembre 2026 (publié à 16:33, release `20261218-reconnexion`)

Demandes de Franck. La déconnexion rechargeait déjà la page (20 novembre) et `index.html` est
servi en `no-cache`, mais le rechargement attendait la fermeture de la ligne et de la session,
sans limite : sur un téléphone bloqué, il pouvait ne jamais venir. Il est maintenant garanti
(3 s pour la ligne, 2,5 s pour la session, 6 s au plus dans tous les cas). Franck veut aussi que
l’agent n’ait qu’à cliquer : l’accès de la ligne fermée traverse le rechargement
(`sessionStorage` de l’onglet, écrit juste avant, lu et effacé au chargement, jamais dans
l’adresse), le formulaire revient rempli avec le bouton « Se reconnecter » et un message ;
rien n’est envoyé sans ce clic, et la connexion automatique par le coffre du navigateur n’est
pas tentée dans ce cas. Pas pour le téléphone intégré. **Conséquence assumée : sur un poste
partagé, la personne suivante peut se reconnecter d’un clic tant que l’onglet reste ouvert**
(comme la page de sortie de l’écran agent). Carte « Volume d’écoute » : la barre occupe la
largeur laissée par le titre au lieu de 84 px fixes. Vu en démonstration locale (page neuve,
champs remplis, stockage vidé, reconnexion d’un clic). Tests : `tests/reconnect.test.ts` ;
433 tests, typage, lint.

## Clavier : touches plus hautes — 18 décembre 2026 (publié à 16:24, release `20261218-clavier3`)

Franck, après le clavier au style de l’écran agent : « fais-le un peu plus long (vertical) ».
Hauteur des touches 56 → 66 px (`clamp(44px, (100dvh − 330px) / 4, 66px)`), chiffre 20 → 22 px
(`a1afa06`). Publié sur son accord par-dessus `20261218-sans-son` : build depuis `main`, script
identique à celui en service. Leçon : vérifier la release active juste avant la bascule — une
autre session avait publié entre la construction et la publication, et le garde-fou l’a vu.

## Publication de l’alerte appels sans son — 18 décembre 2026

Sur « Publie-la » de Franck, release `20261218-sans-son` basculée à **16:18:43 Douala** sur Hermes.
Build fixe `884dcde` : `20261218-clavier2` plus `7dd6ba2`, sans commits postérieurs. Seuls `index.html` et
`assets/main-CCG8XMyR.js` changent ; CSS identique, anciens fichiers conservés. 432 tests dans 48 fichiers,
typage/build réussis, lint sans erreur (un avertissement préexistant). Les 270 fichiers du build servis en HTTPS
sont identiques, textes d’alerte présents. Sauvegarde et rollback vers `20261218-clavier2` documentés dans
OPERATIONS ; PROJECT_STATE et CALL_DIAGNOSTICS indiquent la publication. Aucun appel réel ni navigateur
réellement bloqué testé, aucun redémarrage ni modification PBX, supervision, TURN ou manuel.

## Clavier au style de l’écran agent — 18 décembre 2026 (publié à 16:09, release `20261218-clavier2`)

Retour de Franck sur le clavier agrandi publié à 16:00 : « c’est moche, regarde celui de l’agent,
c’est beau ». Les grandes touches (jusqu’à 150 × 70, lettres dessous) sont abandonnées. Le clavier
reprend celui de l’écran agent : touches larges et basses (56 px, 44 sur une fenêtre basse), un
chiffre en gras de 20 px, plus de lettres, touches blanches en relief le jour (bordure et ombre
portée de 2 px), plates et bleu nuit le soir, étoile et dièse violets (`key-sym`). Colonne du
téléphone : `clamp(340px, 28vw, 460px)`. Mesuré en démonstration : 1440 × 900 → 104 × 56 ;
1965 × 1160 → proche des touches de l’agent ; 1024 × 500 → 83 × 44, Appeler visible ; pas de
défilement horizontal. Clair et sombre regardés. Mobile non regardé. 432 tests, typage, lint.
Publié sur « Oui, publie » de Franck.

## Clavier agrandi, selon la fenêtre — 18 décembre 2026 (publié à 16:00, release `20261218-clavier`)

Demande de Franck : un clavier aussi grand que celui de l’écran agent, qui suit la taille de la
fenêtre. `styles/app.css` : la colonne du téléphone passe de 372 px fixes à
`clamp(340px, 32vw, 540px)` (`--dock-w`) ; hauteur des touches
`clamp(46px, (100dvh − 350px) / 4, 70px)`, chiffres de 21 à 27 px en gras 700, numéro saisi de
23 à 28 px ; clavier pendant l’appel de 44 à 58 px. Mesuré en démonstration : 1440 × 900 →
touches 123 × 70 (avant 94 × 58) ; 1920 × 1080 → 150 × 70 ; 1366 × 620 → 115 × 68 ; 1024 × 500 →
83 × 46, bouton Appeler toujours visible ; pas de défilement horizontal. Clavier en mise en page
mobile non regardé. 432 tests, typage, lint.

## Annuaire « Peut-être » relié et publié — 18 décembre 2026

« Oui, relie-le » de Franck. La demande à `/api/directory` porte maintenant le jeton de session
(`X-CSRF-Token`, lu sur `/api/me`), sans quoi la supervision la refuse. Route et passerelle
faites dans le dépôt de gestion. Release `20261218-annuaire` publiée à 15:55 (voir
`docs/OPERATIONS.md`) : build isolé, sans `7dd6ba2` ni le clavier agrandi. Non vu avec un vrai
appel. Tests : `tests/directory.test.ts`.

## Annuaire « Peut-être » pendant un appel — 18 décembre 2026 (pas encore relié)

Demande de Franck : montrer aussi dans ApisnixPhone le nom que l’annuaire APISNIX du dialer
connaît pour un numéro (décisions et table : dépôt de gestion, `docs/ANNUAIRE_20261218.md`).
`directory/client.ts` : `HttpDirectorySource` (POST `/api/directory`, numéro dans le corps,
jamais dans l’adresse ; tout échec = rien d’affiché), `DemoDirectorySource` (un numéro fictif
connu, 01 42 53 86 97) et `useDirectoryEntry`. `PhoneDock` : sans contact enregistré, le nom
de l’annuaire prend la place du nom avec la pastille jaune « Peut-être » (« Possibly »,
« Posiblemente »), adresse et e-mail sous le numéro. Un contact enregistré passe toujours
devant. **La route `/api/directory` n’existe pas encore côté supervision** : en ligne réelle
rien ne s’affiche tant qu’elle n’est pas faite. Vu en démonstration locale seulement.
Tests : `tests/directory.test.ts`.

## Appels décrochés sans son : message, puis demande de rechargement — 18 décembre 2026

Demande de Franck, après un poste dont tous les appels décrochés coupaient à 0 s sans son,
réglé seulement en changeant de navigateur. Le relevé du jour montrait la distinction : les
fins venues de l’opérateur avaient toutes un son établi, les appels sans son finissaient tous
côté poste. Le téléphone ne mesurait le chemin audio que sur les lignes à accès relais ; un
suivi minimal (ouvert ou non) existe maintenant sur toutes (`mediaConnected`). Le contrôleur
affiche `sip.noAudio` pour un appel décroché sans chemin audio et lève `audioStuck` au
deuxième de suite ; `App.tsx` montre alors un bandeau avec « Recharger la page ». Le bouton
recharge au lieu de réinscrire : une nouvelle inscription SIP ne répare pas un WebRTC bloqué,
et « Se reconnecter » n’agit que ligne décrochée. Textes FR/EN/ES. Tests ajoutés dans
`tests/sipController.test.ts` et `tests/sipEnvironment.test.ts` ; 425 tests, typecheck, lint
et build réussis. Non publié ; manuels non modifiés. Contrat et limites : CALL_DIAGNOSTICS.

## Journal : un seul statut par appel et ligne « Notes d’appel » — 14 décembre 2026

Demande de Franck. Les qualifications (Intéressé, À rappeler, Rendez-vous…) se choisissent
désormais une seule à la fois, en fin d’appel comme dans le journal : en choisir une remplace
la précédente, la retoucher la retire (`chooseTag`). Planifier un rappel ne met « À rappeler »
que si aucun statut n’est déjà choisi (`callbackTags`). Les appels enregistrés avec plusieurs
tags restent lisibles.

Le détail d’un appel du journal affiche, après « Conversation », une ligne **Notes d’appel** :
bouton « Voir la note » (qui l’affiche ou la masque) si l’agent a écrit une note, vide sinon.
Dans l’onglet de la ligne, statut et note viennent de l’appel enregistré par ce même téléphone
(même sens, mêmes 9 derniers chiffres, début à moins de 2 minutes : `matchLocalCall`) ; un
appel passé depuis un autre appareil n’a donc pas de note ici. Textes FR/EN/ES. Tests :
`tests/callStatus.test.ts`, 419 tests, typecheck, lint et build réussis ; vérifié dans la
démo. Publié sur Hermes le 14 décembre à 15:33:13 (release `20261214-statut-notes`, voir OPERATIONS). Le guide utilisateur parle encore de « un ou plusieurs tags » :
non modifié sans demande de Franck.

## Drapeau français pour les numéros à 9 chiffres — 11 décembre 2026

Demande de Franck. Sur les DID français nationaux, l’appelant arrive en 9 chiffres, sans 0
ni 33 (relevé de l’historique des DID du dialer). `describeNumber` le lisait déjà comme
français pour un appel entrant, mais pas quand le même numéro revenait sans sens d’appel :
rappel planifié, contact, clavier, palette. Un numéro de 9 chiffres qui n’est pas un numéro
international valide et qui est un numéro français valide reçoit maintenant le drapeau
français partout. Affichage seulement : les chiffres composés ne changent pas
(`webphone/src/domain/numbers.ts`, tests ajustés).

## Rappels : bouton « Nouveau rappel » et planificateur réduit — 11 décembre 2026

Demande de Franck. La page **Rappels** porte un bouton **Nouveau rappel** : il ouvre le
calendrier de la barre du haut directement sur son formulaire (numéro, nom, date, heure,
note), sans passer par la fin d’un appel (`NEW_CALLBACK_EVENT`, `TopbarCalendar.tsx`,
`Callbacks.tsx`). Le planificateur « Planifier un rappel » (journal, fiche, carte d’appel,
page Rappels) est réduit comme « Quand rappeler ? » de l’écran agent : choix rapides, un
champ date, un champ heure, le motif ; la grille du mois, les deux listes heures/minutes
et le résumé vert sont retirés (`CallbackScheduler.tsx`, 432 px de haut dans l’aperçu).
Vérifié en démonstration locale (typecheck, lint, tests). Publié le même jour sur
phone.apisnix-crm.com (release `20261211-nouveau-rappel`, voir OPERATIONS) ; guides clients non modifiés (captures du planificateur à refaire
sur demande).

## Réglages Audio : enregistrer 10 s et s’écouter — 7 décembre 2026

Demande de Franck. Sous « Tester le micro » (barre de niveau, déjà en place avec le
choix du micro et de la sortie), un bouton **Enregistrer 10 s et m’écouter** : le micro
choisi est enregistré dix secondes (ou moins : « Écouter maintenant »), relâché, puis
relu une fois sur la sortie choisie. Choix de Franck : pas de retour de voix en direct
(larsen sans casque, rien à oublier d’allumé). Rien n’est conservé ni envoyé. Bouton
inactif pendant un appel ; un appel qui démarre coupe l’enregistrement ou la lecture.
Moteur `webphone/src/telephony/voiceEcho.ts`, interface dans `AudioSettings.tsx`,
textes fr/en/es, aperçu local `webphone/tests/browser/micTest.html` (la démonstration
masque le test du micro). 410 tests, typage, lint, build ; parcours complet vérifié en
local avec un son de synthèse, le navigateur intégré bloquant le micro : **pas encore
essayé avec un vrai micro**. Publié le 7 décembre à 14:05:50 Douala, release
`20261207-reecoute`, sur accord de Franck. Manuels non modifiés.

## Calendrier : jour choisi plein, aujourd’hui encadré — 4 décembre 2026

Demande de Franck (modèle : calendrier du CRM commercial) : dans le calendrier de
la barre du haut, le jour choisi devient plein et foncé, et aujourd’hui n’est plus
qu’encadré d’un liseré ambre (`--today-ring`, #f5a300) ; même liseré dans le
planificateur de rappel. CSS seulement (`webphone/src/styles/app.css`). 406 tests,
lint, build ; vérifié en démonstration locale, thème sombre. Publié le 4 décembre à
14:49:09 Douala, release `20261204-calendrier-encadre`. Manuels non modifiés.

## Bouton téléphone entier sur mobile, halo vert du calendrier — 30 novembre 2026

Demande de Franck (capture, aussi sur iPhone) : la page se dessinait par-dessus le
haut du bouton téléphone de la barre du bas ; la barre passe devant (`z-index`),
reproduit puis corrigé. Calendrier : halo vert, largeur bornée en affichage mobile
forcé, sans légende ni badge décalé. 406 tests, typage, lint, build ; vérifié à 375 et
1139 px. Pas essayé sur un iPhone. Publié le 30 novembre à 13:23:08
Douala, release `20261130-calendrier-vert`. Manuels non modifiés.

## Calendrier ApisnixPhone au style d’Agent CRM — 30 novembre 2026

Demande de Franck : grand titre, « ‹ Aujourd’hui › », six semaines avec les jours
voisins (`calendarGrid`, testé), jour courant bleu, fond blanc et jaune (nuit :
bleu marine). Points et rappels inchangés. 406 tests, typage, lint, build ;
vérifié en démonstration (clair, sombre, 375 px). Publié le 30 novembre à 13:23:08
Douala, release `20261130-calendrier-vert`. Manuels non modifiés.

## Rappels saisis à la main dans le calendrier — 30 novembre 2026

Demande de Franck : `CallbackForm` dans le calendrier du haut (date, heure,
numéro, nom, note ; personnel ou groupe), modification et suppression. L’alerte
d’un rappel suit désormais son heure : reporté ou modifié, il est annoncé de
nouveau. Pas de changement serveur. 405 tests, typage, lint, build ; parcours
vérifié en démonstration (1440 et 375 px). Publié le 30 novembre à 12:33:22 Douala,
release `20261130-calendrier`. Manuels non modifiés.

## Date, heure et calendrier dans la barre du haut — 30 novembre 2026

Demande de Franck : `TopbarCalendar` entre la recherche et la ligne, cliquable,
avec les rappels personnels à faire par jour (`callbacksByDay`, testé). FR/EN/ES.
405 tests, typage, lint, build ; vérifié en démonstration à 375, 768, 1024 et
1440 px, clair et sombre. Publié le 30 novembre à 12:33:22 Douala,
release `20261130-calendrier`. Manuels clients non modifiés.

## Messages d’échec courts dans ApisnixPhone — 30 novembre 2026

Demande de Franck : comme Agent CRM, une phrase, « Réessayez. », puis « Code :
SIP … » sur sa ligne, en FR/EN/ES (carte d’appel et détail du journal, `pre-line`).
Refus d’horaires sans « Réessayez », APX-CREDIT inchangé ; messages de connexion
non modifiés. 404 tests, typage, lint, build ; vérifié sur le banc de
diagnostics. Publié le 30 novembre à 11:59:30 Douala, release
`20261130-textes-courts`. Manuels clients non modifiés.

## Causes Q.850 déduites ignorées dans ApisnixPhone — 30 novembre 2026

Demande de Franck. L’activation de Q.850 sur le PBX faisait afficher comme un
fait des causes qu’Asterisk déduit du code SIP : 404 « non attribué », et 480/19
qui ne consultait plus le journal (occupé / sans réponse). Ces paires sont
ignorées ; 403/21 garde « rejeté par le réseau ou le destinataire » mais n’est
plus compté comme refusé par la personne. 402 tests (13 échouaient avant),
typage, lint, build. Publié le 30 novembre à 11:40:56 Douala, release
`20261130-causes-deduites`. Manuels clients non modifiés.

## Icônes des statistiques du journal en couleur — 27 novembre 2026

Demande de Franck : dans le journal, l’icône « Sortants aboutis » est verte et
celle de « Manqués » rouge (même à zéro), en thèmes clair et sombre. Classes
`reached`/`missed` sur les cartes ; CSS seul. Vérifié en démonstration.
Publié le 27 novembre à 22:31:19 Douala, release `20261127-journal-icones`.

## Erreurs Asterisk analysées, cause Q.850 activée sur le PBX — 27 novembre 2026

Demande de Franck : inventaire des erreurs Asterisk des 7 derniers jours sur les
postes ApisnixPhone (135 postes, 63 actifs). 2 630 échecs vus par les agents :
404 (~1 280), 480 (~650), 403 (~400), 486 (~210), 488 (~83). Le PBX n’envoyait
pas la cause Q.850 ; `use_q850_reason=yes` est activé (sauvegarde et retour
dans le dépôt de gestion, `docs/Q850_REASON_20261127.md`). Aucune modification
du code du téléphone. Manuels clients non modifiés.

## 27 novembre — Diagnostic des appels occupés et autres refus

Sur demande de Franck, interprétation commune des réponses SIP et Q.850,
messages plus précis FR/EN/ES et repli prudent pour les codes génériques.
Un 480 peut être rapproché du journal autorisé de la ligne pour confirmer
occupé/sans réponse ; aucun rapprochement ambigu, actif, répondu ou hors
périmètre. Carte, multi-lignes et journal observé cohérents, notes/tags/rappels
préservés. Tests contrôleur, causes contradictoires, corrélation et données ;
banc React avec SIP simulé, sans appel externe. Contrat CALL_DIAGNOSTICS,
architecture et état mis à jour dans le même commit. Pas de migration,
backend/PBX ni manuels modifiés. En ligne à 21:00:45 Douala, source `967eaab`,
release `20261127-diagnostics` ; 388 tests et banc navigateur réussis,
paramètres live et empreintes HTTPS vérifiés, page publique sans erreur.
Sauvegarde ciblée et retrait dans OPERATIONS.

## « En retard » n’est plus coupé sur la page Rappels — 27 novembre 2026

Retour de Franck : sur ordinateur à largeur moyenne, la pastille « En retard »
d’un rappel personnel était coupée par les boutons. La ligne a besoin d’environ
960 px (les actions seules ~380 px) et débordait de ~200 px dans une liste de
551 px. Nouvelle requête `@container callback-list (max-width: 960px)` : nom et
heure sur la première ligne, motif puis actions dessous ; sous 480 px, l’heure
passe sous le nom. Au-delà de 960 px et en affichage mobile, rien ne change.
Vérifié en démonstration à 375, 800 et 1700 px (aucun débordement).
Publié le 27 novembre à 16:27:34 Douala, release `20261127-rappels-en-retard`.

## Rappel urgent : bouton vert, seul le contour rouge clignote — 27 novembre 2026

Retour de Franck : un bouton d’appel rouge se lit comme « raccrocher ». Le
bouton d’un rappel imminent ou en retard garde son vert ; seul un contour rouge
(anneau de 2 px détaché du bouton) clignote, et reste fixe en mouvement réduit.
CSS seul (`.mini-call.urgent`, `.row-call.urgent`). Vérifié en démonstration.
Publié avec la croix « Fermer » le 27 novembre à 16:12:51 Douala, release
`20261127-contour-rappel`.

## Croix « Fermer » sur le planificateur de rappel — 27 novembre 2026

Demande de Franck (capture) : une croix en haut à droite du planificateur ferme
le formulaire et rougit au survol ou au focus clavier (`scheduler-close`, clé
existante `action.close`) ; le lien « Annuler » du bas est retiré. 348 tests,
typage, lint ; vérifié en démonstration (ouverture, survol, fermeture).
Manuels clients non modifiés.

## Rappels urgents en rouge, calendrier lisible, Audio sans « Fermer l’accès » — 27 novembre 2026

Demande de Franck (capture du planificateur). 1) Onglet Audio : bouton
« Fermer l’accès » et clé `rec.closeAccess` (FR/EN/ES) retirés. 2) Calendrier
du rappel : semaines entièrement passées masquées, jours choisissables en cases
bordées (14 px, gras), jours passés estompés, aujourd’hui cerclé de vert,
en-têtes de jours en capitales. 3) Bouton d’appel d’un rappel à ≤ 5 min ou en
retard : rouge, bord clignotant (`urgent-edge`), anneau fixe en mouvement
réduit ; appliqué à la carte Rappels du clavier, à la page Rappels et aux
rappels de groupe. Nouveau `isUrgentCallback` dans `domain/callbacks.ts`, testé.
348 tests, typage, build ; vérifié en démonstration (thèmes sombre et clair).
Publié le 27 novembre à 15:13:18 Douala, release `20261127-rappels-urgents`.
Manuels clients non modifiés.

## Numéros lisibles dans le journal sur téléphone — 27 novembre 2026

Demande de Franck (captures iPhone) : des numéros étaient coupés (« 14184… »),
surtout à côté de « Issue inconnue ». Nouvelle requête `@container journal-row
(max-width: 440px)` : l’avatar (souvent une silhouette vide) disparaît, les
écarts se resserrent, le résultat est limité à 76 px et le bouton ⓘ s’affine.
Le nom passe de ~60 px à 120–160 px à 375 px de large : « 14184769701 » +
« Issue inconnue » et « 00339703812345 » s’affichent en entier. Au-dessus de
440 px, rien ne change. 346 tests, typage, lint, build ; vérifié en
démonstration à 375 px. Publié le 27 novembre à 11:33:45 Douala, release
`20261127-journal-numeros`, puis contrôlé en ligne. Manuels clients non modifiés.

## Actualiser les micros en icône — 25 novembre 2026

Demande de Franck : même style que la sortie. Dans Réglages › Audio › Micro, une
icône ↻ (`icon-button`, `.output-pick`) à droite de la liste Microphone relit les
micros disponibles (`useDevices`). Libellé `audio.refreshMics` (fr/en/es) en
infobulle et pour les lecteurs d’écran. 346 tests, typage, lint, build ; vérifié
en démonstration (icône alignée, clic sans erreur). Publié le 25 novembre à
14:10:45 Douala, release `20261125-micro-icone`, puis contrôlé en ligne.
Manuels clients non modifiés.

## Actualiser les sorties en icône — 25 novembre 2026

Demande de Franck : dans Réglages › Audio › Écoute, le bouton « Actualiser les
sorties » devient une simple icône ↻ (`icon-button`) à droite de la liste
Casque / sortie (`.output-pick`). Le libellé reste en infobulle et pour les
lecteurs d’écran. Le menu de sortie pendant un appel ne change pas. 346 tests,
typage, lint, build ; vérifié en démonstration (clic, aucune erreur). Publié le
25 novembre à 13:46:08 Douala, release `20261125-sortie-icone`, puis contrôlé en ligne.
Manuels clients non modifiés.

## Réglage Affichage : Automatique, Mobile, Ordinateur — 23 novembre 2026

Demande de Franck : un client voyait l’affichage ordinateur sur son téléphone.
Cause probable : le mode « Version pour ordinateur » du navigateur, qui annonce
environ 980 px. Nouveau `src/app/layout.ts` : il pose l’affichage effectif sur
`<html data-layout>` (Mobile forcé, Ordinateur forcé, ou largeur ≤ 920 px en
Automatique) et mémorise un choix forcé dans `apisnixphone.layout`. Les quatre
blocs `@media` 920/921 px de `app.css` deviennent des règles
`:where(:root[data-layout=…])`, sans changer la spécificité ni l’ordre ;
`CallScriptCard` lit le même état au lieu de sa propre requête de largeur.
`main.tsx` applique le choix enregistré au téléphone autonome seulement (intégré,
pilote et `native-main.tsx` restent automatiques). Ordinateur forcé impose
921 px minimum au `.shell` pour ne pas écraser la colonne centrale sur petit
écran. Textes fr/en/es ajoutés. 346 tests, typage, lint et build réussis ;
vérifié en démonstration à 1100/1400 px (Mobile), 420 px (Ordinateur puis
Automatique), rechargement et `/embed` avec un choix enregistré. Publié le
25 novembre à 12:30:38 Douala, release `20261125-affichage`, puis contrôlé en ligne.
Manuels clients non modifiés.

## Logo de la connexion vers l'accueil — 18 novembre 2026

Demande de Franck : des clients ouvrent la mauvaise page de connexion et n'ont
aucun retour. Sur la page de connexion autonome, les deux logos (grand panneau et
version mobile) sont un lien vers `https://apisnix-crm.com/`, avec infobulle
`login.home` (fr/en/es) et survol visible. Le téléphone intégré (`embedded`) garde
un logo simple, sans lien. 345 tests, typage et lint réussis ; pas vérifié à
l'écran avant publication. Publié le 18 novembre à 14:45:59 Douala, release
`20261118-logo-accueil`, puis contrôlé en ligne. Manuels clients non modifiés.

## Page rechargée après une déconnexion — 20 novembre 2026

Demande de Franck : une reconnexion juste après une déconnexion échouait
parfois. `logout()` attend l'oubli de l'accès silencieux et la fermeture de la
session de supervision, puis recharge la page (hors téléphone intégré) : aucun
état SIP.js, socket ou session de ligne ne survit, et la connexion suivante
n'est pas prise pour un second appareil. Le lien de connexion étant retiré de
l'adresse dès sa lecture, le rechargement ne reconnecte personne. 346 tests ;
vérifié en démonstration (déconnexion, rechargement, reconnexion). Publié à
11:41:07 Douala, release `20261120-deconnexion-recharge`.

## Flèche retirée des lignes du journal — 20 novembre 2026

Demande de Franck : le ⓘ fait déjà la même chose. `ChevronDown` et la colonne
de 18 px retirés de `.call-summary` (trois gabarits). Un clic sur la ligne ouvre
toujours le détail. 346 tests ; vérifié en démonstration. Publié à 11:18:11
Douala, release `20261120-journal-sans-fleche`.

## Bouton ⓘ et DID des appels entrants — 20 novembre 2026

Demande de Franck (8522 reçoit plusieurs DID). `LineCall.did` et
`CallRecord.did` (entrant, chiffres seulement) ; bouton `.row-info` qui ouvre le
détail existant ; détail enrichi du sens, du DID et du « Statut ». Démo : DID
fictifs sur les entrants. Côté serveur : dépôt de gestion `6ab3912` (relais PBX
et supervision). 346 tests, typage, lint, build ; vérifié en démonstration
(1 440 px et mobile). Publié le 20 novembre à 10:57:16 Douala, release
`20261120-journal-did`. Manuels clients non modifiés.

## Script réduit au décroché sur PC — 18 novembre 2026

Demande de Franck : le grand panneau ne s'ouvre plus seul. Sur écran large,
`CallScriptCard` démarre réduit (carte « Afficher » dans le dock) ; sur écran
étroit, la carte reste ouverte sous l'appel comme avant. 345 tests, typage et
lint réussis ; vérifié en démonstration (PC réduit puis ouvert, mobile ouvert,
console sans erreur). Publié le 18 novembre à 14:27:20 Douala, release
`20261118-script-reduit`. Manuels clients non modifiés.

## Rappels de groupe remis en forme — 17 novembre 2026

Demande de Franck. `GroupCallbacks` reprend le style de la liste personnelle :
en-tête avec icône, compteur et actualisation en icône ; recherche avec loupe
(Entrée, vidage = liste complète) ; onglets « À traiter / Terminés » au lieu
d’une case ; lignes avatar, nom, échéance avec « En retard », actions
« Prendre et appeler » ou « Appeler » + icônes reporter/terminé/libérer ;
statut et note sur une seconde ligne ; pagination seulement au-delà d’une page.
Mise en page sur deux lignes sous 1 240 px et empilée sur mobile. Libellés
FR/EN/ES ; API et règles de prise en charge inchangées. 345 tests, typage, lint,
build ; vérifié en démonstration (1 024, 1 440 px, mobile, prise en charge).
Publié avec le script, release `20261117-script-rappels`. Manuels clients
non modifiés.

## Grand panneau du script d’appel sur PC — 17 novembre 2026

Demande de Franck : sur PC, le script occupe une grande zone. `CallScriptCard`
rend, au-delà de 921 px et quand `.main-stage` existe, un panneau par portail
au-dessus du journal (fond opaque), avec « Fermer » qui le réduit en carte dans
le dock et « Afficher » qui le rouvre ; ouvert à chaque nouvel appel. `App.tsx`
entoure `.content` de `.main-stage`. Mobile et intégration inchangés (carte
réductible). Libellés FR/EN/ES. 345 tests, typage, lint et build réussis ;
vérifié en démonstration (ouverture, fermeture, réouverture, largeur mobile,
console sans erreur). Publié le 17 novembre à 23:59:03 Douala, release
`20261117-script-rappels`. Manuels clients non modifiés.

## Résultats des groupes de sonnerie dans le Journal — 16 novembre 2026

Demande de Franck après la publication des groupes de sonnerie dans la
Supervision. `toLineCalls` traduit `ANSWERED_ELSEWHERE` et `GROUP_UNATTRIBUTED`
en `answered-elsewhere` et `group-unanswered` au lieu de « Issue inconnue » ;
libellés FR/EN/ES, icône et texte neutres, jamais comptés ni filtrés comme
manqués. Liste d’issues du journal local côté serveur inchangée (valeurs jamais
renvoyées par le téléphone). 345 tests, typage et lint réussis ; rendu vérifié
en démonstration locale. Publié sur Hermes à 10:35:33 Douala sur accord de
Franck, release `20261116-groupes-sonnerie` ; retour vers
`20261115-transfert-ui` (voir OPERATIONS). Manuels clients non modifiés.

## Cinq lignes pour tous, messages lus, transfert et guide — 15 novembre 2026

Demandes de Franck. `callWaitingLines` accepte `*` (hors téléphone intégré) ;
`VoicemailSource.markRead` et bouton « Tout marquer comme lu » ; panneau de
transfert en choix pleine largeur avec icônes, recherche de collègue au-delà de
cinq, tuiles « Raccrocher le tiers / les deux » ; pair de démonstration renommé
« Camille Bernard ». Guide client FR/EN/ES : transfert direct, attente puis
appeler, conférence, deux captures (`22-transfert`, `24-consultation-commandes`),
PDF reconstruits, 10 pages ; `guide-screenshots.mjs` accepte `GUIDE_ONLY`.
344 tests. Releases `20261115-tous-postes` puis `20261115-transfert-ui`.

## 2026-11-15 — Alerte de connexion moins sensible

Seuils approuvés : audio > 600 ms ou pertes > 5 % pendant 10 s ; quatre
incidents en 30 s ; retour sous 500 ms et pertes ≤ 5 % pendant 10 s avec
oubli des incidents. HTTPS > 1 500 ms pendant 10 s, texte serveur FR/EN/ES.
Moteur synchronisé avec le CRM ; coupures rouges et timeout inchangés.
344 tests, typage, lint et build réussis. En service sur Hermes à 19:06:58 Douala,
release `20261115-connection-tolerance`, source `f46b2a9`. 270 fichiers vérifiés,
seuls index/bundle principal changés, anciennes ressources conservées. Simulations
et chargement public validés, services actifs ; aucun appel réel. Sauvegarde et
retour ciblé détaillés dans OPERATIONS. Architecture, plan et état alignés ;
pas de migration ni de modification de manuel.


## Conférence à trois et messagerie vocale — 15 novembre 2026

Demande de Franck. Conférence à trois mixée dans le navigateur (`setConference`
dans `sipEnvironment.ts`, `startConference` dans le contrôleur multi-lignes) :
le correspondant en attente revient, les deux appels reçoivent le micro et
l'autre conversation ; « Quitter la conférence » relie les deux correspondants
(REFER/Replaces). Onglet « Messagerie vocale » dans Audio (`voicemail/client.ts`,
`features/recordings/Voicemail.tsx`, `AudioView.tsx`) : liste, écoute,
téléchargement, rappel, suppression ; cinq entrées de menu conservées. API
`/api/voicemail` de la supervision (dépôt de gestion). 337 tests, typage, lint,
builds, recette démo. Détail : `DOUBLE_APPEL_PILOTE.md`, `ARCHITECTURE.md`.
Publié sur Hermes à 16:09:36 Douala, release `20261115-conference-messagerie`.

## Cinq lignes, attente puis appeler — 15 novembre 2026

Demande de Franck. Le contrôleur du double appel passe de deux à cinq lignes
par compte listé, accepte un second appel sortant interne et le transfert
accompagné (REFER/Replaces). Interface : carte « Autres appels » avec lignes
qui clignotent et double bip, boutons « Transfert direct » (ancien « Confirmer
le transfert ») et « Attente puis appeler » dans la carte Équipe, puis « Relier
et quitter », « Raccrocher le tiers », « Raccrocher les deux ». Démonstration
multi-lignes. 330 tests, typage, lint, builds ; recette démo bureau et mobile.
Publié sur Hermes à 15:35:22 Douala, release `20261115-cinq-lignes`, pour 8522
et test004 dont la limite PBX passe à 5. Détail : `docs/DOUBLE_APPEL_PILOTE.md`.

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

## Durées en vert, suggestions sous le clavier, guide V3 — 12 novembre 2026

Demandes de Franck. Journal : la durée d'un appel répondu est en vert
(`.result-answered`, `--success`), « Sans réponse » reste jaune. Audio : durée
de chaque enregistrement en vert. Composeur : les suggestions de contacts
s'affichent sous le bouton Appeler, pour que le clavier ne bouge plus pendant
la saisie. Guide **V3** (constante `GUIDE_EDITION`, affichée sur la
couverture, diffusé sous « ApisnixPhone - V3.pdf ») : transfert et aide en
bref avec capture `20-equipe`, nouvelle section « Retrouver les audios les plus
longs » (`21-audio-longs`), FR/EN/ES, 9 pages. Script de captures réparé
(boutons de rappel `.scheduler-presets`). 313 tests, typage et lint OK.
Publié le 12/11 (release `20261112-guide-v3`, 12:43:41 Douala).

## Équipe sous le clavier et bouton Effacer — 11 novembre 2026

Le menu latéral Équipe et sa page sont supprimés. `team/TeamDock.tsx`
remplace `CallTeamTools` : une carte du dock affichée seulement si des fonctions
de gestion sont activées, avec Aide et Transférer en tuiles, puis consignes,
objections, objectifs, évaluations et rappels de groupe en lignes dépliables.
Le badge passe du menu à l'en-tête de la carte. Transfert par liste de
collègues (avatar, nom, poste) au lieu d'un menu déroulant. `TeamWorkspace.tsx`
devient `GroupCallbacks.tsx` (vue Rappels inchangée). Bouton Effacer du
numéroteur encadré, appui long de 550 ms pour tout effacer, idée reprise de la
session du dépôt de gestion après coordination. Libellés FR/EN/ES. 309 tests,
typage, lint, build ; recette démo bureau/mobile, thèmes clair/sombre,
consigne lue, effacement simple et long, transfert confirmé. Publié sur Hermes
à 13:56:17 Douala, release `20261111-team-dock`, source `e25d996`.

## Zone Équipe pendant l'appel — 11 novembre 2026

La zone affichée sous la carte d'appel quand les outils partagés sont activés
devient une carte du dock, comme le script d'appel et le volume : en-tête
« Équipe · Outils pendant l'appel », boutons Aide et Transférer avec icônes,
transfert dans un encart avec Annuler, objections en accordéon avec compteur
et défilement interne. Comportement inchangé. Nouveau libellé FR/EN/ES.
309 tests, typage, lint, build ; recette démo bureau et mobile 375 px, thèmes
clair et sombre, transfert confirmé. Non publié sur Hermes.

## Fusion dans main — 11 novembre 2026

`main` était resté au 13 octobre (`b74d46c`) pendant que le travail avançait sur
une chaîne linéaire de branches `codex/*` et `claude/*`. Toutes les branches
locales et distantes étant déjà contenues dans la release en service
(`20261111-team-refresh`), `main` a été avancé en avance rapide, sans commit de
fusion ni conflit : il porte désormais exactement le code publié sur Hermes.
Les anciennes branches et worktrees sont conservés.

## Revue du travail du 22 octobre au 9 novembre — 11 novembre 2026

Revue des 40 commits de `dadcb14` à `58dcbc5` (release `20261109-audio-search`) :
typage, lint, 307 tests et les deux builds réussis ; aucun secret dans le diff.
Corrections dans l'espace Équipe : une action enregistrée (consigne lue, rappel
pris, évaluation lue) attend désormais un relevé frais au lieu d'être ignorée
quand le relevé périodique tourne déjà ; double clic bloqué avant le rendu ;
identifiants de rappels et d'évaluations encodés dans toutes les URL ; flèches
de pagination des rappels de groupe nommées pour les lecteurs d'écran. Code
`team/` et transfert remis au style du dépôt, sans changement de comportement.
309 tests (file de relevé testée), typage, lint, builds et parcours démo
consigne → rappel de groupe → appel → transfert vérifiés. Publié sur Hermes à
13:23:52 Douala, release `20261111-team-refresh`, source `2bf84dc` ; sauvegarde
et retour vers `20261109-audio-search` documentés dans OPERATIONS.

## Recherche dans Audio — 9 novembre 2026

Champ de recherche et bouton d'effacement dans Recordings, traductions FR/EN/ES,
transmission de la recherche et des indicatifs à `/api/dashboard` via
`line_audio=1&recorded=1`, démo raccordée aux contacts fictifs. Période et pages
conservées, retour page 1 après saisie, délai de 300 ms, anciennes réponses
ignorées. Le lecteur n'est pas remonté à chaque filtre. 307 tests, typage,
lint, build et recette ordinateur/mobile réussis. Aucun secret ni migration.
État, contrat d'API, périmètre et procédure de publication actualisés.
Publié sur Hermes à 18:23:39 Douala, source `d194f7c`, release
`20261109-audio-search`. 270 fichiers, ressources HTTPS, page publique et
collecteurs vérifiés. Sauvegarde et rollback protégés, aucune migration.

## Bouton de vitesse du lecteur — 9 novembre 2026

Le bouton rond reprend les quatre vitesses de la supervision. La barre de
lecture s'étend dans le lecteur Audio et passe sur une ligne dédiée sur mobile.

## Recherche du journal et lecteur audio — 9 novembre 2026

Le journal du poste recherche avant pagination. Nouveau lecteur dans
la vue Audio avec commandes et progression visibles pendant le défilement.
305 tests, typage, lint, parcours navigateur et publication HTTPS vérifiés.

## Historique paginé du poste — 9 novembre 2026

Journal et Audio paginés par 50, accès direct à la première et dernière page.
La fenêtre de trois mois utilise l'API déjà en service. Les compteurs du jour
restent indépendants et les pages anciennes se chargent à la demande.
305 tests, navigation navigateur et publication HTTPS vérifiés.

## Statistiques quotidiennes du poste — 9 novembre 2026

Les cartes utilisent les totaux du serveur pour la journée, y compris les
appels absents de la page du journal. Le calcul local reste réservé au
journal du téléphone. 304 tests, typage, lint et publication live vérifiés.

## Motifs des refus SIP — 9 novembre 2026

Messages FR/EN/ES pour la limite locale, les tarifs, les routes, le filtrage
et le consentement explicites. Détection de crédit et motifs génériques
conservés. 304 tests et publication live vérifiés sur Hermes, sans migration.

## Outils d’équipe — 7 novembre 2026

Menu Équipe, rappels personnels/de groupe et promotion, consignes avec lecture,
objections pendant l’appel, aide, évaluations et objectifs. Transfert direct vers
un agent connecté du même groupe si le superviseur l’active ; Freelancer exclu.
Raccord serveur interne à usage unique. Visibilité superviseur limitée aux rappels ;
contacts et notes d’appels privés préservés. En service **20261107-team-tools**,
source `572c489`, depuis **13:07:02 Douala**, après le backend à 13:05:27.
299 tests, typage/lint et builds réussis ; 270 fichiers et ressources HTTPS
vérifiés, formulaire public intact. Aucun groupe réel activé ni appel provoqué.
[Contrat et limites](TEAM_WORKSPACE.md), sauvegarde et retrait dans OPERATIONS.


## Script d'appel par équipe — 7 novembre 2026

Le superviseur prépare un script dans Supervision → Gestion → Script d'appel,
puis choisit explicitement les postes qui doivent le voir. Pendant une conversation
ou une mise en attente, ApisnixPhone affiche ce texte au-dessus du volume, dans un
panneau réductible et défilant. Un script par équipe, titre 120 caractères et texte
12 000 caractères maximum. Aperçu et sélection des postes côté supervision.
Les qualifications personnalisées se gèrent désormais dans Gestion → Qualifications.

294 tests, typage et lint réussis ; essai navigateur sur appel fictif et volume
accessible. En service **20261107-supervisor-management**, source `359c090`,
depuis **12:04:44 Douala** ; 270 fichiers conformes, page publique sans erreur.
Sauvegarde et retrait dans OPERATIONS. La conférence
VICIdial native utilise un build séparé et ne reçoit pas ce panneau.

## 2026-11-06 — Retour à la normale sous 350 ms

Le seuil de retrait de l’alerte passe de 300 à 350 ms à la demande de Franck,
après trois mesures consécutives et au moins quatre secondes. Avertissement
> 400 ms et coupure conservés. Moteur identique à la copie CRM, tests adaptés
aux limites 349/350 ms pour les alertes orange et rouge. État et plan alignés,
290 tests, typage/lint/build live réussis. Publication
`20261106-connection-recovery350` à 13:20:58 Douala : 270 fichiers conformes,
page publique chargée sans erreur ; sauvegarde complète et retour dans OPERATIONS.
Aucun changement de données, dépendance, service ou manuel.

## 2026-11-06 — Alerte de connexion temporisée

Bandeau commun login/espace, moteur passif 400/300 ms, rouge en coupure,
traductions FR/EN/ES et espace réservé sur mobile. Lecture RTT du seul appel
courant via le contrôleur (y compris sélection double appel), repli HTTPS du PBX,
aucune commande SIP ni télémétrie. Modules, styles, tests et documents courants
actualisés ensemble. Typage/lint/build et tests validés localement, recette
navigateur ; version `20261106-connection-alert` publiée à 11:04:52 Douala,
270 fichiers conformes, page publique vérifiée, sauvegarde complète et retour
atomique consignés dans OPERATIONS. Pas de migration, compte,
manuel, dépendance ou build conférence modifié.

## Qualifications du groupe — 5 novembre 2026

En service **20261105-qualifications** depuis 15:49:04 Douala. Le superviseur
ajoute ses options depuis le Journal de Supervision SIP → Qualifications du
groupe. ApisnixPhone les récupère pour sa seule ligne après ouverture de la
session de données, chaque minute et au retour sur l'onglet. Fin d'appel et
journal du téléphone utilisent ce catalogue ; six options standard conservées,
24 personnalisées maximum par équipe. Les anciens tags restent lisibles.
Les qualifications sauvegardées sont maintenant visibles dans le journal et
le CSV de Supervision SIP pour les responsables autorisés ; notes et contacts
restent dans le profil privé. Rapprochement prudent, sans modifier le résultat
technique ni les qualifications VICIdial. Contrat et sauvegarde backend dans
le dépôt privé Gestion_CRM-APISNIX.

## 28 octobre 2026 — Conserver le volume pendant l’appel

Le volume était enfant du pavé, démonté à chaque appel. `PhoneDock.tsx`
place désormais la même carte sous la vue repos ou appel, avec la préférence
existante ; aucun changement de chaîne audio, de traduction ni de données.
Plan et état alignés. Typage/lint et parcours démo : lancement, conversation,
volume 100→95 %, attente/reprise, DTMF, mobile 390 px sans débordement,
fin d’appel conservant 95 %, aucune erreur console. Aucun appel réel provoqué.
Manuels inchangés, aucune migration ; publication consignée dans OPERATIONS.

## 27 octobre 2026 — Réglages rangés et retrait de la densité

Settings.tsx et app.css : Audio à gauche, autres cartes empilées à droite,
espacements réguliers ; empilement mobile conservé. Retrait du sélecteur,
de ses trois traductions et de la règle CSS compacte ; App.tsx ne pose plus
data-density. Champ historique dans Preferences conservé pour le serveur
et les anciennes versions, sans migration ni perte des réglages. Plan et
état alignés ; manuels inchangés. 277 tests, typage/lint/build live et recette
navigateur. Publié `20261027-reglages` à 18:23:25 Douala ; sauvegarde, preuves
et retour ciblé dans OPERATIONS.


## 26 octobre 2026 — Pays entrants et diagnostic crédit

- Demande : afficher France/Canada pour les entrants sans indicatif et un
  diagnostic spécifique quand le serveur signale un crédit épuisé.
- `numbers.ts` : repli national d'affichage 9 chiffres → FR, 10 avec 0 → FR,
  10 sans 0 → CA ; formats courts/anonymes/internationaux préservés, numéros
  et rappels inchangés. Applicable à l'historique déjà présent.
- `SipPhoneController.ts` : motif explicite de solde/crédit insuffisant dans
  phrase SIP ou Reason → APX-CREDIT ; statut conservé, pas de faux diagnostic
  pour 403/marge ; 402 générique traduit séparément ; refus tardifs ignorés.
  Textes FR/EN/ES ; aucun texte serveur brut sauvegardé.
- 277 tests au total (suite complète puis contrôleur enrichi), typage/lint/build
  live isolé ; publication `20261026-pays-credit` à 10:52:01 Douala, source
  `40cc59a`, retour protégé et contrôles HTTPS/navigateur dans OPERATIONS. Pas de migration, recharge ou changement PBX.
- Sources de vérité alignées : PROJECT_STATE, WEBPHONE_PLAN, ARCHITECTURE,
  OPERATIONS. Manuels clients inchangés. La transmission réelle du motif
  opérateur jusqu'au navigateur reste à constater lors d'un refus réel.

## 2026-10-23 — Conférence VICIdial liée à la session et pilotable par équipe

Build PBX dédié, authentification via session native et sélection exclusive du
poste ; le SDK client externe conserve son contrat. Administration par groupe,
watchdog et garde serveur privés, reprise explicite après perte audio. Capture
micro ordinaire et appels isolés manuel/auto validés ; limites matérielles et
fonctions non recettées documentées. Publication PBX sans bascule automatique de
clients, aucun changement Hermes. Documentation architecture/exploitation/état,
guide technique 1.2 et captures actualisés dans le même ensemble que le code.

## 2026-10-23 — Banc VICIdial avec session audio persistante

À la demande de Franck, conservation de l’écran agent APISNIX et préparation
d’un pilote local simulé. Ajout de `src/vicidial/`, route de développement fermée
dans les builds, panneau FR/EN/ES, protocole de démonstration indépendant du SDK,
contrôle origine/source/canal et perte de heartbeat. Le banc privé réutilise
agent.js/agent.css et distingue session audio, clients et qualification. Tests
du cycle, du canal, de la garde et des transitions ; documentation du lancement,
des limites et du futur raccordement CRM. Aucun compte, campagne, secret,
migration ou déploiement modifié ; SDK et manuels clients inchangés.

## 2026-10-23 — Présentation et logo du guide d'intégration client

Refonte du PDF à la demande de Franck : couverture APISNIX bleu/jaune, logo
original inchangé en couverture et en-têtes, hiérarchie des sections, tableaux
contrastés et encadrés de code sélectionnable. 15 pages avec 12 signets et trois
liens de navigation en couverture ; pagination adaptée pour éviter les fins de
chapitre isolées. Générateur et kit ZIP actualisés, README de maintenance, état
et référence du kit alignés. Contrôle visuel de toutes les pages, présence du
logo, conservation intégrale du contenu technique, coordonnées du texte, liens,
archive et reproductibilité vérifiés. Aucun changement fonctionnel, migration
ou déploiement ; manuels d'utilisation existants inchangés.

## 2026-10-23 — Kit technique d'intégration destiné aux clients

Ajout du guide français complet dans `docs/integration/`, PDF de 13 pages et
archive client sous `output/`, avec exemple HTML/JavaScript/CSS sans secrets.
Contrat vérifié contre le SDK publié : options, états, appels, résultats,
sessions, portée des données, limites et recette. Générateur ReportLab
reproductible dans `scripts/build-integration-guide.py`. README de maintenance,
PROJECT_STATE et WEBPHONE_EMBED relient les livrables. 20 tests SDK/session,
syntaxe et banc de comportement de l'exemple, contrôle visuel des 13 pages et
archive vérifiés. Aucun envoi client ni déploiement/migration ; manuels existants
préservés. La recette réseau, matériel et domaine du client reste nécessaire.

## 2026-10-23 — Intégration CRM administrable publiée

Origines HTTPS associées aux équipes dans la supervision, sessions par phone
sans cookies tiers et autorisation avant SIP. Journal/profil/TURN/audio utilisent
un transport commun avec jeton mémoire ; audio par blob. CSP dynamique limitée
à /embed, SDK statique partageable, nom ApisnixPhone API. 258 tests frontend,
typage/lint/build live ; 226 tests backend release, appels HTTPS entrants et
sortants avec audio synthétique, API/isolation/révocation contrôlées. Deux tables
additives côté serveur. Publication `20261023-embed-api` à 13:53:43 Douala,
rollback de la première tentative et reprise documentés. Banc temporaire retiré,
aucun domaine client ouvert par défaut. État, architecture, plan, contrat et
exploitation alignés ; manuels inchangés.


## 2026-10-23 — Identité ApisnixPhone API dans la supervision

Mode encadré transmis à la configuration SIP, marqueur API dans le User-Agent
et distinction API/Web préparée côté supervision dans le dépôt privé. Préfixe
Web conservé pour le garde-fou existant. 252 tests, typage/lint/build ; contrôles
de reconnaissance des noms et compatibilité du garde-fou réussis. Contrat, état
et architecture alignés ; aucun déploiement, migration ou changement de droits.


## 2026-10-23 — Review et pilote SIP réel du module intégré

Appels internes entrants/sortants et audio bidirectionnel mesurés sur le vrai
PBX ; vérification des événements SDK et de l’isolation de l’API par ligne.
Ajout de l’autorisation loopback explicite pour le serveur de développement
avec SIP live, sans ouverture du build de production ; test de régression.
251 tests, typage, lint et build réussis. WEBPHONE_EMBED, PROJECT_STATE et
OPERATIONS précisent le périmètre validé et les blocages CSP/cookies entre
sites. Pas de nouvelle release, migration ni modification des manuels ;
opération du poste pilote consignée dans le dépôt privé.

## 2026-10-23 — Première version intégrable par phone et démo CRM

Ajout de `src/embed/` : SDK ES, protocole borné, barrière d’origine et panneau
réutilisant l’application. Connexion manuelle individuelle, préparation d’appel
avec validation utilisateur, remontée des états de ligne/appel ; aucune commande
d’accès ni export de secrets. Atelier CRM fictif consomme le même module, ouvre
la fiche à l’appel entrant et conserve la ligne lorsque le panneau est réduit.
Adaptations ciblées App/AppContext/Login, textes FR/EN/ES, entrée SDK au build.
Documentation d’intégration et sources de vérité alignées. Aucune migration,
création de compte, publication en production ni modification des manuels.
Validation : 250 tests (31 fichiers), typage/lint, builds démo et live isolé.
Navigateur intégré : appel sortant puis entrant simulés avec événements CRM,
fiche entrante sélectionnée, réduction sans coupure, déconnexion et poste 1002,
affichage à 1366 et 390 px sans débordement horizontal. Depuis une autre origine,
refus par défaut ; avec autorisation explicite, le SDK compilé ouvre le formulaire
et retourne `not-connected` à une préparation avant connexion. Pas de validation
audio/SIP réelle entre sites. Avertissement de taille du bundle Vite conservé.
Preuves locales et sorties de contrôles dans `.work/embed-demo/`.



## 2026-10-22 — Badge des manqués après reconnexion

Le compteur de navigation utilisait seulement les appels locaux et les marquait
lus dès l’ouverture automatique du Journal. `App`, `Journal` et `useLineHistory`
partagent maintenant le flux serveur `watchLineHistory`. La connexion seule ne
remet plus le badge à zéro ; acquittement explicite des données chargées, avec
l’heure de fin pour ne pas acquitter un appel encore en sonnerie. Rappels jaunes
conservés, priorité aux manqués rouges. Libellé FR/EN/ES, données de consultation
dans le profil existant, aucune migration. 236 tests dont chargement différé,
retour réseau/page, erreur API, réponse après déconnexion et isolation de ligne.
Publié à 16:45:45 Douala : `20261022-badge-manques`, source `2ea29c4`. Build live,
sauvegarde, HTTPS et rendu mobile contrôlés ; état et retour dans OPERATIONS.


## 2026-10-22 — Journal des entrants hors connexion

Les issues entrantes terminées et sans réponse sont classées « Manqué » au
chargement de l’historique serveur. Les sortants, répondus et observations
incomplètes gardent leur sens. Collecte complémentaire des tentatives sans canal
destinataire dans le dépôt privé ; API de reconnexion et absence de doublons
testées. Architecture et plan décrivent le périmètre et les limites.
Publié à 16:32:00 Douala dans `20261022-offline-missed`, source `402f04f`.
230 tests frontend, 211 tests backend, essai interne hors ligne, contrôles HTTPS
et sauvegardes vérifiés. Aucun historique ancien inventé ; manuels inchangés.

## 2026-10-22 — Couleurs du détail d’appel publiées

Pastilles d’issue vertes, rouges et jaunes selon le résultat, accents discrets
sur numéro/date/durée. Publication demandée après validation du rendu :
`20261022-couleurs-detail`, source `3978b5a`, à 13:52:06 Douala. 229 tests,
typage/lint/build live, configuration conservée, sauvegarde et contrôles HTTPS
réussis ; formulaire live chargé. État et retour dans PROJECT_STATE/OPERATIONS,
rendu décrit dans WEBPHONE_PLAN. Aucune migration ; manuels inchangés.

## 2026-10-22 — Calendrier et heure de rappel explicites

Le champ date/heure compact de CallbackScheduler est remplacé par un calendrier
mensuel et deux sélecteurs heures/minutes. Les raccourcis préremplissent le choix,
puis un récapitulatif et une confirmation explicite évitent l’enregistrement
involontaire. Motif placé avant la validation, heure locale indiquée, moments
passés ou invalides refusés. Styles communs au journal, aux contacts et à la carte
d’appel ; traductions FR/EN/ES. Helpers de calendrier et de validation locale
couverts par les tests (années bissextiles, six semaines, limites de date/heure).
229 tests, typage, lint et build démo réussis ; navigateur intégré à 375/1366 px,
thèmes sombre/clair, choix rapide, navigation mensuelle, horaire passé bloqué,
confirmation et motif enregistrés en démo. PROJECT_STATE et WEBPHONE_PLAN alignés.
Publié sur demande explicite le 22 octobre à 13:22:32 Douala dans
`20261022-planification` ; sauvegarde vérifiée, contrôles HTTPS et retour dans
OPERATIONS. Aucune dépendance ni migration ; manuels inchangés.

## 2026-10-20 — Son de ligne coupée distinct

Franck trouvait le son de coupure trop proche du carillon de ligne prête (même
timbre de cloche). La coupure joue désormais trois bips courts descendants, en
onde triangle légèrement glissée, comme une alerte de batterie faible (~0,55 s).
Carillon « prête » inchangé ; aide des réglages FR/EN/ES ajustée. Manuels
clients inchangés. Contrôles : 227 tests, typage, lint. Publié le 20 octobre
à 13:37 Douala (`20261020-son-coupure`, voir OPERATIONS).

## 2026-10-20 — Sortie audio en appel réduite à une icône

À la demande de Franck, le bloc Casque / sortie de la carte d’appel (titre,
liste déroulante, bouton) devient une icône casque discrète dans l’en-tête,
comme sur iPhone. Un appui ouvre un menu : sorties réelles avec coche, puis
Actualiser les sorties. Même logique et mêmes textes FR/EN/ES ; page Audio
inchangée ; manuels clients inchangés. Contrôles : 227 tests, typage, lint,
build ; menu vérifié en appel simulé, thèmes clair et sombre. Publié le
20 octobre à 12:23 Douala (`20261020-sortie-icone`, voir OPERATIONS).

## 2026-10-16 — Pilote double appel entrant

Deux conversations isolées sur inscription SIP unique, attente confirmée avant
réponse, bascule et retour automatique ; activation par compte via variable de
build vide par défaut. Journal de chaque appel, commandes FR/EN/ES, tests des
échecs et annulations et banc natif SIP.js/WebRTC local. Généralisation exclue.
Sources de vérité : DOUBLE_APPEL_PILOTE, ARCHITECTURE, PROJECT_STATE et WEBPHONE_PLAN.
Manuels clients inchangés. Publication et preuve serveur dans OPERATIONS et dépôt privé.


## Protection des appels publiée — 16 octobre 2026

Release `20261016-protection-appel`, source `99bd261`, en service à 13:48:58
Douala. 206 tests réussis, dont cinq ciblés avec SIP.js réel et transport local ;
quatre cas échouaient avant correction. Typage, lint et build réussis.
Publication avec copie précédente vérifiée, bascule atomique et comparaison
HTTPS depuis Hermes et le Mac. Retour vers `20261016-sortie-audio` ; manuels,
PBX, TURN et base inchangés. Aucune conversation client provoquée. État,
architecture, plan et exploitation documentés ; double appel non activé.


## Protection contre un deuxième appel entrant — 16 octobre 2026

**Code validé, publication en préparation.** Un nouvel INVITE reçu pendant
un appel est refusé en **486 Busy Here avant son admission dans SessionManager**.
Le contrôleur confirme aussi la disponibilité pendant la préparation média
sortante (avant création d’une session), la terminaison et les changements
de connexion. La session déjà présente, ses commandes et sa chaîne audio ne
sont pas remplacées ; une erreur du refus ne déclenche pas la fin du premier
appel. La réception redevient possible une fois la ligne libérée, même si la
fiche de fin d’appel reste affichée. Pas de sonnerie ni notification du refus
ajoutée, pas de deuxième conversation, aucun changement des limites PBX.

Cinq tests ciblés utilisant le vrai SIP.js et un transport local : INVITE/486,
conservation du premier appel et réception après fin, états actif/en attente
simulés, préparation sortante, refus échoué, ancienne connexion. Les quatre
premiers cas ont échoué sur la version précédente ; le cinquième complète la
protection des connexions retirées. Ces tests ne sont pas une conversation
audio réelle. Manuels clients inchangés.


## Sortie audio en appel publiée — 16 octobre 2026

Release `20261016-sortie-audio`, source `fcc737a`, en service à 13:37:43 Douala.
267 fichiers construits depuis le commit isolé, sauvegarde précédente vérifiée,
bascule atomique, empreintes HTTPS contrôlées depuis Hermes et le Mac avec
validation TLS. Page publique chargée dans le navigateur intégré sans connexion
SIP. 201 tests, typage, lint sans avertissement, build réussi (avertissement
de taille du bundle préexistant). Aucun appel réel provoqué, aucune mutation
PBX/base/TURN ; bascule physique vers l’écouteur iPhone non vérifiée. Manuels
inchangés. Exploitation et état alignés.


## Sortie audio accessible pendant l’appel — 16 octobre 2026

**Dans le code, publication en préparation.** Le sélecteur des sorties réelles
est partagé entre Audio et la carte d’appel (conversation ou attente). Liste
actualisée aux changements de phase, de périphérique et au retour visible,
avec actualisation manuelle. Le libellé de la sortie système fourni par le
navigateur est conservé ; les autres sorties sans libellé ont un nom neutre.
Aucune route écouteur/haut-parleur inventée, aucun contournement iOS ni
modification du traitement sonore. Le navigateur et le système déterminent
les sorties disponibles : la bascule effective sur iPhone reste à tester.
Textes FR/EN/ES, manuels clients inchangés. Contrôles : 201 tests, typage,
lint et build ; affichage en appel simulé dans le navigateur intégré.


## Drapeaux mobiles publiés — 16 octobre 2026

Release `20261016-drapeaux-mobile` (source `273fe65`, 267 fichiers), publiée
sur Hermes à 12:46:06 Douala sur demande de Franck. Sauvegarde protégée et
vérifiée de `20261016-journal-lisible`, bascule atomique, fichiers HTTPS
conformes depuis Hermes et le Mac, formulaire public sans erreur. Aucun
appel lancé ni changement PBX/backend/base ; manuels inchangés. État et
exploitation actualisés, retour ciblé documenté dans OPERATIONS.

## Drapeaux du Journal conservés sur mobile — 16 octobre 2026

`Journal.tsx` et `app.css` affichent le drapeau d'un pays connu dans la ligne
secondaire lorsque la colonne pays est masquée. Le drapeau reste fixe et le
texte peut être abrégé ; les qualifications restent lisibles. Aucun changement
de détection du pays, de numéro ou de données. Contrôle en démo à 375/390 px,
clair/sombre et à 1366 px ; 201 tests, typage et lint réussis. Plan et état
alignés ; publication explicitement demandée, manuels inchangés.

## Guides actualisés sur demande — 16 octobre 2026

Les trois guides clients sont reconstruits (huit pages chacun), avec couverture
verte, journal au halo vert sans annonces, détail d'appel, rappels, audio et
apparence recadrés. Sources des captures et vérifications dans
[guide/README.md](guide/README.md). Cela complète les mises à jour visuelles
ci-dessous, qui avaient laissé les manuels inchangés. Aucun changement du
téléphone ni déploiement de l'application pour cette intervention.

## Journal lisible et carte verte publiés — 16 octobre 2026

Release `20261016-journal-lisible` (source `3f62d61`, 267 fichiers) publiée
sur Hermes à 10:23:30 Douala à la demande de Franck. Sauvegarde intégrale
protégée et vérifiée de `20261016-halos-verts`, bascule atomique, empreintes
HTTPS conformes depuis Hermes et le Mac, formulaire public chargé sans erreur.
Aucun appel ou changement PBX/backend/base ; manuels inchangés. État et
exploitation actualisés, retour ciblé documenté dans OPERATIONS.

## Qualifications lisibles en largeur réduite — 16 octobre 2026

`app.css` adapte les lignes du Journal à leur propre largeur : qualifications
sous l'identité en espace réduit, retour à la ligne des pastilles et maintien
sur mobile. L'ancien masquage et la découpe des libellés sont retirés ; deux
qualifications maximum dans le résumé restent la règle. Vérification locale
de 375 à 1920 px, clair/sombre, une et deux qualifications, sans débordement
des lignes contrôlées ni erreur console ; 201 tests, typage et lint réussis.
Plan et état mis à jour ; publication avec la carte verte demandée par Franck.

## Temps en conversation vert — 16 octobre 2026

Le halo de la carte « Temps en conversation », son liseré et son horloge
utilisent les jetons verts existants dans `app.css`. Vérification visuelle
locale en clair et sombre, build et typage réussis. Plan et état du projet
mis à jour ; aucun déploiement ni changement des manuels.

## Halos verts publiés — 16 octobre 2026

Release `20261016-halos-verts` préparée depuis `b16f738` (build live isolé,
typage, lint, 201 tests, 267 fichiers, archive bsdtar vérifiée) et publiée sur
Hermes à 10:10:48 Douala à la demande de Franck : sauvegarde protégée de
`20261016-vert-boutons`, 267 fichiers contrôlés, bascule atomique, empreintes
HTTPS vérifiées depuis Hermes puis depuis le Mac, page publique chargée sans
erreur, aucun appel. Exploitation et état mis à jour, retour ciblé documenté.

## Halos verts sur la carte d'appel et le logo de connexion — 16 octobre 2026

Franck ne veut plus de halo jaune : l'anneau de l'avatar et son onde à la
sonnerie, la lueur en bas à droite de la carte d'appel (clair et sombre),
l'anneau du logo de l'écran de connexion et celui du bouton Téléphone compact
en appel passent au vert. Seuls `app.css` et `tokens.css` changent ; le trait
d'accroche et le reste de la signature jaune restent. Vérifié en démonstration
(connexion, appel entrant, en cours ; clair et sombre), 201 tests, typage,
lint. Règle ajoutée au plan § 5.

## Release vert étendu et boutons supervision publiée — 16 octobre 2026

Release `20261016-vert-boutons` publiée sur Hermes à 09:56:55 Douala avec l'accord
explicite de Franck, par le script préparé : sauvegarde protégée de
`20261016-connexion-verte`, 267 fichiers contrôlés, bascule atomique, empreintes
HTTPS vérifiées depuis Hermes puis depuis le Mac, Caddy et supervision actifs.
La copie vers Hermes avait été refusée dans la session de préparation ; passée
sous la forme autorisée depuis la session principale. Aucun code modifié ;
exploitation et état mis à jour, retour ciblé documenté.

## Release vert étendu et boutons supervision préparée — 16 octobre 2026

Release `20261016-vert-boutons` préparée depuis `29c6400` selon `OPERATIONS.md` :
build live isolé, typage, lint, 201 tests, 267 fichiers, archive bsdtar
vérifiée sans AppleDouble, manifeste, script de publication calqué sur
`20261016-connexion-verte`, capture du démarrage local, le tout déposé dans
`.work/releases/20261016-vert-boutons/`. Elle remplace
`20261015-boutons-supervision` (source `828c2f0`, jamais publiée, dépassée) en
portant à la fois les boutons supervision et le vert étendu. Aucun code
modifié, rien publié : la bascule sur Hermes reste à lancer par Franck. État et
exploitation mis à jour.

## Le vert de la connexion dans toute l'application — 16 octobre 2026

Franck veut le vert de l'écran de connexion « plus présent » dans ApisnixPhone.
Jetons `--green` ajoutés (clair et sombre), `--success` aligné ; le vert
remplace le bleu sur les actions : boutons principaux et survols, menu actif,
sous-titre de la marque, libellés, focus, interrupteurs, halo de la carte
d'appel, dégradés verts unifiés (`#10b981` → `#047857`). Rendu contrôlé en
clair et sombre, 201 tests, typage, lint. À sa demande, captures du guide
FR/EN/ES et PDF refaits, plus une série densité 2 pour le site
(`docs/site-captures/`, options `GUIDE_SCALE` et `GUIDE_OUT` du script).
Plan § 5, état et AGENTS mis à jour ; non publié.

## Écran de connexion vert publié — 16 octobre 2026

Release `20261016-connexion-verte` publiée sur Hermes à 09:14:59 Douala avec l'accord
explicite de Franck, par le script préparé : sauvegarde protégée de
`20261014-early-media-fix`, 267 fichiers contrôlés, bascule atomique, empreintes HTTPS
vérifiées depuis Hermes puis depuis le Mac, page publique chargée sans erreur,
aucun appel. Aucun code modifié ; exploitation et état mis à jour, retour ciblé
documenté.

## Release de l'écran de connexion vert préparée — 16 octobre 2026

Release `20261016-connexion-verte` préparée depuis `0235a64` selon `OPERATIONS.md` :
build live isolé, typage, lint, 201 tests, 267 fichiers, archive `tarfile`
sans AppleDouble, manifeste, script de publication calqué sur la release
précédente, captures du bundle construit. Aucun code modifié, rien publié : la
bascule sur Hermes attend l'accord explicite de Franck. Elle remplace
`20261015-boutons-supervision`, jamais publiée. État et exploitation mis à jour.

## Écran de connexion vert — 16 octobre 2026

Franck veut reconnaître chaque produit APISNIX à la couleur de son écran
d'authentification : administration bleu ciel, écran agent bleu et jaune,
supervision violet et indigo, ApisnixPhone vert. Seule
`webphone/src/styles/app.css` change, bloc « Login » : fond vert pâle avec
trois halos flous (`#10b981`, `#059669`, `#34d399`) qui dérivent en 32, 38 et
40 s en aller-retour et s'immobilisent sous `prefers-reduced-motion`,
formulaire en carte de verre (blanc à 88 %, `backdrop-filter`), bouton
« Se connecter » épuré et bombé (fond blanc, liseré presque invisible, texte
vert foncé, rayon 10 px, survol vert pâle), panneau de marque sur fond
transparent à texte encré, variantes du thème sombre. `overflow: clip` sur
l'écran : en `hidden`, le focus automatique du champ Identifiant faisait
défiler la page de 25 px vers les halos qui débordent. La page `/lien` partage
ces styles. Vérifié dans le navigateur intégré en démonstration (1366 px,
375 px, thème sombre), sans erreur console ; 201 tests, typage et lint.
Manuels et captures non touchés ; règle consignée dans `WEBPHONE_PLAN.md` § 5.

## Guide ApisnixPhone refait, couverture verte — 16 octobre 2026

Demande de Franck : refaire les manuels avec les nouvelles captures, chacun
reconnaissable à la couleur de sa couverture ; ApisnixPhone est vert (agent bleu
électrique, administration bleu ciel, supervision violet dans le dépôt de
gestion). Captures des trois langues refaites depuis la démo : le bandeau jaune
« DÉMONSTRATION », l'aide de démonstration de la connexion et les mentions
« Démo » / « données fictives » sont retirés de l'image par
`guide-screenshots.mjs` (le guide montre l'écran d'un client). Accueil capturé
sur la source locale de l'accueil (`HOME_URL`), où la carte « Connexion SIP »
s'appelle désormais **ApisnixPhone** (pas encore publiée) ; textes du guide
alignés. Puce « Annonces APISNIX » ajoutée à l'écran principal, journal réduit à
88 mm pour garder huit pages. PDF régénérés (FR, EN, ES, 8 pages chacun).
Capture de connexion refaite ensuite sur l'écran vert (`0235a64`), le même jour ;
il est en production sur Hermes depuis 09:14:59 (release
`20261016-connexion-verte`) : le guide montre ce que voient les clients.

## Release des boutons supervision préparée — 15 octobre 2026

Release `20261015-boutons-supervision` préparée depuis `828c2f0` selon
`OPERATIONS.md` : build live isolé, typage, lint, 201 tests, 267 fichiers,
archive bsdtar vérifiée sans AppleDouble, manifeste, script de publication
calqué sur la release précédente et capture du démarrage local, le tout déposé
dans `.work/releases/20261015-boutons-supervision/`. Aucun code modifié, rien
publié : la bascule sur Hermes reste à lancer par Franck. État et exploitation
mis à jour.

## Boutons importants au style de la supervision — 15 octobre 2026

Franck veut les boutons importants d'ApisnixPhone comme le bouton « Écouter »
et la tuile « sortie » des cartes d'agents du temps réel. Recette appliquée dans
`app.css` seulement : `.primary` passe de l'aplat bleu dégradé à la surface
blanche à liseré et texte de marque ; `.ghost`, la déconnexion, `.control`,
`.ghost-call` et `.done` adoptent la même géométrie (38 px, rayon 12 px,
liseré, ombre douce). Rendu contrôlé en clair et en sombre dans la démo ;
201 tests, typage et lint. Plan § 5 et état mis à jour ; non publié.

## Route PBX : Progress() pour Fcadyn014 — 14 octobre 2026

La vérification réelle avait montré que l'option `r` du `Dial` France retenait
le 183 avec SDP : l'early media client ne pouvait pas agir. Franck a appliqué à
19:34:45 un `Progress()` limité au peer Fcadyn014 avec l'outil du dépôt privé
(sauvegarde protégée, rechargement sans perte d'appel). Aucun changement client ;
architecture, état et exploitation précisent la nouvelle condition serveur.

## 2026-10-14 — Corriger les deux défauts early media

Fetch natif enveloppé pour préserver son contexte (réglages + rapports) ;
traitement immédiat des pistes déjà non muettes et nettoyage des écouteurs.
Trois régressions reproduites puis corrigées, 201 tests/typecheck/lint OK,
GET/POST du client réel vérifiés dans le navigateur avec données fictives.
Publication `20261014-early-media-fix` 17:33:00, empreintes HTTPS conformes.
Son immédiat et écho résiduel acceptable au rappel ; early media avant décroché
non validé, route PBX forçant la sonnerie identifiée, non modifiée.
Architecture, état et procédure de publication alignés ; écho Mac/téléphone
à vérifier en conditions acoustiques séparées, pas de modification AEC.


## Early media choisi par le serveur — 14 octobre 2026

Après la comparaison chiffrée PortSIP/web (dépôt privé) : les 4 à 8 s de silence
après décroché de Fcadyn014 venaient d'une négociation ICE/DTLS lancée au 200 OK
sur un réseau à 1,5 s d'aller-retour. Le contrôleur passe `earlyMedia` à
l'invitation quand la préparation média l'indique ; `mediaPath.ts` lit ce choix
et accepte une liste de serveurs vide ; la sonnerie locale ne s'arrête qu'à
l'`unmute` d'une piste distante. Tests du contrôleur, du chemin média et de
l'environnement SIP ajoutés : 198 tests, typage, lint et build. Release
`20261014-early-media` / `d83fd71` construite et déposée sur Hermes, publiée par
Franck à 17:07:00 Douala (le mode automatique de l'agent refusait le script),
empreintes HTTPS et services contrôlés ensuite ; état, architecture et retour consignés.

## Aide d'actualisation après échec de connexion — 14 octobre 2026

Sur demande de Franck après le signalement Fcadyn006, le message d'échec
d'ouverture de la liaison conseille d'actualiser la page si Internet fonctionne
à nouveau : une ancienne liaison peut rester bloquée. Trois dictionnaires
FR/EN/ES alignés ; comportement SIP et manuels inchangés. État courant mis à jour.
Publication `20261014-refresh-help` / `11832f5` à 15:56:55 Douala, sauvegarde
et HTTPS vérifiés. 192 tests, typage/lint/build et affichage local validés ;
formulaire public sans erreur console. Procédure et retour dans OPERATIONS.

## Relais média ciblé et maintien des appels visibles — 14 octobre 2026

**En service `20261014-media-relay`, source `09fb87f`, à 14:54:32 Douala.**
Le client charge `/api/webphone-ice`
avec sa session HTTP ; seules les lignes choisies côté serveur reçoivent des
identifiants TURN temporaires, conservés en mémoire. Requête bornée à 1,8 s.
Paramètres appliqués à la création du PeerConnection.
Sans configuration accessible, trajet direct existant conservé. Un contrôle
préalable borné à 1,8 s vérifie le relais pour le mode relay. En cas
d'échec, le nouvel appel conserve les candidats directs ; aucun changement de
configuration sur une connexion existante, rappel ou renégociation automatique.

Mesures agrégées pour les seules lignes pilotes : étapes ICE/connexion, premiers
paquets, compteurs audio/pertes/gigue et type de trajet ; aucun SDP, adresse,
numéro, secret ou contenu vocal envoyé. Échantillonnage 500 ms, rapport à la fin.
Maintien de l'écran éveillé pendant un appel visible lorsque l'API est disponible,
libération au raccrochage/masquage ; aucune protection contre verrouillage manuel.
Reprise de lecture au retour visible d'un appel actif, sans reprendre la ligne SIP.
192 tests, typage, lint et build réussis ; relais UDP/TCP et secours avant appel
contrôlés dans le navigateur. La qualité sur Android doit encore être validée par une conversation réelle.
Manuels clients inchangés. Exploitation et secrets restent dans le dépôt privé.


## Notifications après premier appel et message 480 — 14 octobre 2026

**En service `20261014-notification-offer`, source `15c0ffe`, 14:07:02 Douala.**
Après le premier
appel sortant terminé ou entrant décroché puis terminé, proposition unique
par navigateur **Activer / Plus tard**. La permission système n'est demandée
qu'au clic ; aucune demande en démo, en appel, si déjà accordée/refusée ou
après rejet de la proposition. Choix local, jamais propagé à un autre appareil.
Réactivation possible dans Réglages. Les notifications autorisées reviennent
après reconnexion, sauf désactivation explicite sur cet appareil.

Notifications mobiles via `ServiceWorkerRegistration.showNotification`,
repli constructeur seulement sans support Service Worker et erreurs absorbées.
Le worker ne cache aucune page, n'intercepte aucun fetch et ne reçoit aucun
push : il affiche les événements reçus par la page et ramène vers celle-ci au
clic. Aucun réveil d'une ligne SIP gelée/fermée garanti. Message 480 neutralisé
car le code seul ne distingue pas un refus opérateur d'une ligne occupée.
181 tests, typage, lint et build live isolé réussis. Proposition affichée après
appel entièrement simulé, vérifiée à 390 px et fermée par Plus tard ; aucune
permission native accordée pendant le test. Index/assets/worker vérifiés en
HTTPS, formulaire publié sans erreur console. Essai Android réel non effectué.
Documentation technique mise à jour ; manuels clients inchangés.


## Micro direct et reprise de sonnerie — 14 octobre 2026

**En service `20261014-audio-direct`, source `5c6b523`, à 13:50:31 Douala.**
Sensibilité retirée ; micro fixé à 100 % à la lecture et à l’écriture des
préférences, piste brute envoyée même pour les anciens profils. Analyseur
séparé pour le test, acquisition tardive annulée après fermeture. Sonnerie
programmée seulement lorsque le contexte audio fonctionne, avec garde contre
une reprise après raccrochage ; réveil également sur clic tactile.
173 tests, typage, lint et build live isolé réussis. Curseur retiré et aperçu
de sonnerie contrôlés en démonstration ; HTTPS/empreintes vérifiés, formulaire
publié sans erreur console. Aucun essai vocal réel après publication.
Aucun changement PBX ou de route
média ; le délai de négociation ICE et les coupures réseau observés en
production ne sont pas considérés résolus par ce changement. Les détails
clients restent dans le dépôt privé de gestion. Manuels clients inchangés.


## 2026-10-13 — Annonces APISNIX dans le téléphone web

Demande de Franck : afficher dans ApisnixPhone les annonces rédigées dans
l'administration du PBX (page « Annonces », niveau 9), déjà visibles dans
l'administration, sous la connexion agent et dans la supervision. Lecture
directe de la page publique `annonces.json.php?cible=telephone`, une seule fois
à l'ouverture de l'espace (choix de Franck : pas d'actualisation répétée ;
nouvelle lecture à la connexion suivante) ; échec silencieux, rien d'affiché. Cartes en tête du Journal
et de ses onglets, hors panneau d'appel : icône par type, titre, texte brut
avec retours à la ligne, bouton de lien en nouvel onglet, croix « Masquer »
mémorisée par `apisnix-annonce-vue-<id>` = date de modification, alertes non
masquables, dix annonces au plus, champs bornés comme le relais supervision.
Démonstration : deux cartes fictives, sans réseau. Nouveaux
`webphone/src/announcements/client.ts` et `features/announcements/`, textes
FR/EN/ES, styles, variable facultative `VITE_ANNOUNCEMENTS_URL`. 160 tests
dont 12 nouveaux (flux réel, données invalides, masquage, chargement, rendu
échappé), typage et lint ; démo vérifiée dans le navigateur intégré (sombre,
clair, 375 px, masquage conservé après reconnexion) ; les deux annonces réelles
du jour sont lues et parsées. Publication `20261013-annonces`,
source `1b7c03c`, à 17:44:22 Douala sur accord de Franck : sauvegarde
protégée, HTTPS, navigateur et flux depuis l'origine publiée vérifiés ;
première archive refaite sans métadonnées Apple avant la bascule. Retour vers
`20261013-network-reconnect` dans OPERATIONS. Manuels clients inchangés.

## 2026-10-13 — Reconnexion après bascule de réseau

Retour utilisateur : état jaune prolongé sans action possible après passage
mobile/Wi-Fi. Bouton de reprise à 10 s, compte et espace conservés, cadence
automatique plafonnée à 15 s, remplacement des sockets sans réponse et écoute
du changement réseau quand disponible. Protection des contacts d'autres
appareils, des appels actifs et des réponses retardées ; identifiants mémoire
seulement. Contrôleur, adaptateur SIP.js, cycle de page, App et textes FR/EN/ES
modifiés ; tests de régression et documentation d'état/architecture/plan/
exploitation alignés. 143 tests du correctif, puis 146 après intégration de
la correction 633 publiée en parallèle ; typage/lint/build live isolé validés.
Publication `20261013-network-reconnect`, source combinée `f20ef8d`, à
15:06:29 Douala ; sauvegarde protégée et HTTPS/navigateur vérifiés. Aucun
manuel, backend, compte, routage ou migration modifié par cette publication.
Retour vers `20261013-carrier-633` et limites dans OPERATIONS.


## 2026-10-13 — Séparer le préfixe opérateur 633 du numéro client

Demande de Franck étendue à tous les clients : conserver 633 vers l'opérateur,
afficher la France et rappeler 33, anciens appels compris. Normalisation dans
numbers, DataStore et les adaptateurs journal/audio ; tests des formats,
non-régression des autres numéros et préservation des annotations/rappels.
138 tests, typage/lint/build, démo visuelle et publication HTTPS vérifiés.
Release `20261013-carrier-633` à 14:59:08 Douala ; backend associé et migration
628 appels + deux entrées d'un profil dans Gestion_CRM-APISNIX. ARCHITECTURE,
PROJECT_STATE et OPERATIONS actualisés. Aucun manuel ni routage PBX modifié.

## 2026-10-12 — Réparer les pertes de connexion du webphone

Demande de Franck après comparaison avec Zoiper. Reprise progressive persistante
après une connexion acceptée ; réparation des bindings absents sur WSS ouvert,
contrôle au retour de l'onglet/réseau, renouvellement anticipé et keep-alive.
Protection du contact détenu ailleurs, des refus définitifs, des appels et de la
déconnexion volontaire. 135 tests dont intégration avec SIP.js réel/réseau fictif,
typage, lint et build live ; périmètre frontend seul. ARCHITECTURE, WEBPHONE_PLAN,
PROJECT_STATE et OPERATIONS actualisés ; aucun manuel ni backend modifié.


Publication `20261012-connection-recovery`, source `0cfddbd`, 14:19:10 Douala :
build isolé, sauvegarde protégée, manifeste et HTTPS identiques, page sans
erreur console ; contrôles et retour dans OPERATIONS. Validation sur les
appareils clients après actualisation encore nécessaire.

## 2026-10-08 — Marron et noir pour l’amplification

Demande de Franck. Le volume d’écoute prend deux couleurs de plus au-delà de
100 % : marron de 120 à 150 %, noir au-delà de 150 % jusqu’à 200 %, parce que
l’amplification comporte des risques (écho chez le correspondant, saturation).
L’échelle complète : rouge sous 40 %, orange de 40 à 69 %, vert de 70 à 119 %,
marron, puis noir. En thème sombre, le noir garde un fin liseré clair pour rester
visible. L’indication en mots suit (« fortement amplifié », « amplification
maximale ») en FR/EN/ES. Typage, lint, 122 tests ; rendu vérifié dans la démo en
clair et sombre à 130 % et 170 %. Release `20261008-volume-ampli` publiée sur Hermes
à 22:29:44 Douala par-dessus `20261008-audio-blocs`, servie identique au build
isolé (archive SHA-256 `4c2492c3…94a37`, JS `index-BJb4fe9a.js`). Manuels,
captures et PDF inchangés.

## 2026-10-08 — Volume coloré, blocs Audio et logo mobile

Demandes de Franck. **Volume d’écoute** : la barre et l’icône du haut-parleur
prennent la couleur du niveau — vert à partir de 70 %, orange de 40 à 69 %, rouge
en dessous — sous le pavé comme dans Réglages ; l’indication en mots suit
(« modéré », « faible »). **Réglages → Audio** en trois blocs encadrés pour ne plus
confondre micro et volume d’écoute : Micro (autorisation, périphérique, sensibilité,
test, annulation d’écho, réduction de bruit), Écoute (casque/sortie, volume),
Sonnerie et sons (sonnerie, bibliothèque, sons de ligne, sons du clavier).
**Téléphone et tablette** : le monogramme APISNIX signe l’en-tête du composeur,
au-dessus du pavé, puisque la barre basse n’affiche plus la marque. FR/EN/ES alignés.
Typage, lint, 120 tests et build réussis ; vérifié dans le navigateur intégré (démo)
en clair et sombre, à 40 % orange, 30 % rouge et 100 % vert, en formats bureau,
tablette et téléphone. Release `20261008-audio-blocs` publiée sur Hermes à 22:11:43
Douala par-dessus `20261008-compteur-echecs`, servie identique au build isolé
(archive SHA-256 `7b9796e5…16e7ac`, JS `index-BQJyZauF.js`). Manuels, captures
et PDF inchangés.

## 2026-10-08 — Échecs restants avant blocage

Après un refus, le webphone lit le compteur du PBX et, à partir du sixième
échec compté, annonce les échecs restants et la durée du blocage suivant ;
plus d'avertissement générique. Release `20261008-compteur-echecs` publiée à
11:19 Douala par-dessus `20261008-tabs-sound`. Guides inchangés.

## Multi-onglets et confirmation sonore — 8 octobre 2026

**En service `20261008-tabs-sound`, source `5b5f691`, 11:04:56 Douala.** Aucun verrou de navigateur
ne bloque la connexion. Le poste déplacé affiche une petite bannière jaune
« Ligne active ailleurs » et « Reprendre ici ». Détection par le contact PBX
(45 s, deux réponses certaines, hors appel ; arrière-plan potentiellement retardé).
Pas de reprise automatique ; déconnexion silencieuse si le contact appartient
à un autre poste ou reste inconnu. Aucun contrôle supplémentaire après refus SIP.

Le carillon attend le montage effectif de l’espace et une ligne encore prête,
avec annulation si elle se déconnecte ou si l’espace disparaît. Les refus 403/404
ne sont plus présentés comme un mot de passe forcément incorrect. FR/EN/ES alignés.
116 tests, typage, lint et build live réussis ; scénario fictif navigateur à deux onglets,
refus HTTP et carillon instrumenté. Aucun appel réel ni compte client connecté
pour ces essais. Manuels, captures des guides et PDF inchangés sur instruction.
Aucune migration ni modification PBX/backend pour cette publication.

## Connexion indépendante des données — 8 octobre 2026

Publié sur Hermes : `20261008-login-independent`, source `2a3c22e`, 10:26:43 Douala.
Après REGISTER accepté, un refus ou une panne HTTP ne ferme
plus la ligne SIP. L’ouverture du formulaire est verrouillée sur toute la tentative
(SIP puis données) et le carillon initial attend l’ouverture de l’espace. Identifiant
normalisé de la même façon pour SIP et HTTP ; délai HTTP limité à 15 s par requête.

Si le profil n’a pas pu être chargé, session mémoire sans aucune écriture serveur,
aucun import ni fusion automatique. Avertissement dans Réglages → Données ;
conservation/effacement désactivés. Se reconnecter hors appel pour retenter le
chargement ; les ajouts temporaires ne sont pas sauvegardés et un départ avertit.
Si le profil est chargé mais sa première sauvegarde échoue, son contenu est conservé
et le réessai normal reste disponible. Refus SIP et droits HTTP inchangés.

107 tests, typage, lint et build réussis ; scénario navigateur fictif avec refus
HTTP retardé : ouverture, ligne prête et protections des réglages vérifiées.
Aucune migration, aucun compte/groupe ou réglage PBX modifié. Publication et retour
dans OPERATIONS ; validation réelle de connexion par le client attendue.


## 2026-10-07 — Messages discrets de sauvegarde

Retrait du bandeau global de sauvegarde indisponible ; état et Réessayer conservés
dans Réglages → Données. Le message de ligne ouverte dans un autre onglet demande
d’actualiser la page, en FR/EN/ES. 102 tests, typage, lint et build live réussis.
Guides, captures et PDF laissés inchangés sur demande explicite de Franck.
Publication et retour ciblé dans OPERATIONS.

## 2026-10-07 — Choix de conservation et remise à zéro

Réglages FR/EN/ES : activer/désactiver la sauvegarde et effacer les données du
profil ; conditions après non-renouvellement/résiliation. Les réattributions ne
peuvent plus recevoir un ancien profil en mémoire ni un import local automatique.
Journal observé ramené à 30 jours. Guides, captures et PDF alignés ; tests de
persistance et génération, typage/lint/build. Backend et exploitation dans le
dépôt privé ; état de publication dans OPERATIONS.

## 2026-10-07 — Limites de propriété et disponibilité vérifiées

Audit sans changement de production : profil attaché à l'ID technique,
réutilisation non isolée, filtre journal/audio 30 jours seulement dans l'interface,
profil observé 90 jours et login SIP dépendant du service HTTP. Reproductions sur
bases fictives ; aucune fuite réelle établie. État et architecture signalent ces
limites, détail dans le dépôt privé. Recommandation : propriétaire/période
d'attribution et fenêtre serveur de 30 jours, archives préservées ; correction
fonctionnelle pas encore appliquée.

## 2026-10-07 — Conservation serveur et pavé simplifié

Retrait de la phrase du +. Profil réel automatiquement sauvegardé dans l'API
agent existante : contacts, notes/tags, rappels, journal du téléphone et réglages.
Import non destructif de l'ancien IndexedDB ; erreurs visibles, réessai, protection
contre les écritures concurrentes et attente au logout. Casques/autorisations
locaux. Documentation d'architecture, plan, état, exploitation et guides FR/EN/ES
mis à jour dans ce commit. 101 tests, typage/lint/build live ; 163 tests backend.
Frontend `20261007-server-data` et backend `20261007-webphone-data` publiés avec
sauvegarde intègre et retour ciblé ; aucune mutation PBX, compte ou réseau.

## 2026-10-07 — Avertissement raccourci

Phrase après un refus d'identifiants ramenée à une seule, sans détail de
l'escalade, dans les trois langues ; release `20261007-messages-courts`
publiée à 01:22 Douala. Compte à rebours vu en réel par Franck.

## 2026-10-07 — Compte à rebours du blocage de site

Le webphone demande au PBX si le site est bloqué quand la connexion WSS est
refusée, affiche le temps restant puis la levée, et prévient après un refus
d'identifiants (dix refus en dix minutes). Trois langues, quatre tests,
`VITE_BLOCK_STATUS_URL` facultatif. Release `20261007-blocage-site` publiée
à 00:58 Douala avec la CSP Caddy élargie ; archive nettoyée des fichiers
AppleDouble après bascule. Guides inchangés.

## 2026-10-06 — Terminer les sessions au départ de page

Correctif du cycle de vie de la page et de la perte WSS, sans interrompre
les navigations internes. Message 480 prudent dans les trois langues.
92 tests, typage et lint réussis ; build live produit. Architecture, état,
exploitation et guides synchronisés ; publication suivie dans OPERATIONS.
Aucune migration ni dépendance ajoutée. Release publiée à 23:40 Douala,
HTTPS et test interne de navigation puis reconnexion vérifiés. Fermeture forcée
non garantie ; essai serveur retiré. Bref 404 de droits racine corrigé et
contrôle préalable de lecture Caddy ajouté à la procédure.

## Numéros entrants et tonalités — 6 octobre 2026

**En service : 20261006-incoming-identity**, source `6383a37`, publié
à 17:18 Douala. Plus de déduction France/Pérou à partir d’un entrant
national ambigu. Les numéros internationaux complets restent identifiés ;
identité SIP ou nom numérique concordant utilisable pour retrouver l’indicatif,
sinon « Pays non déterminé ». Numéro brut conservé dans le journal local.
Rappel et contact utilisent le numéro complet quand récupéré. L’historique
central sans indicatif ne peut pas être enrichi rétrospectivement.

Retour d’appel local renforcé (gain 0,13 → 0,21) et signal de décroché ×1,6,
avec volume utilisateur, silence et limiteur conservés. Sonnerie entrante,
voix, micro et sons du clavier inchangés. Aucun changement PBX/opérateur.
86 tests, typage, lint et build réussis ; fixture navigateur, HTTPS et formulaire
live vérifiés. Guides FR/EN/ES et PDF huit pages alignés. Aucun appel opérateur
de validation. [Publication et retour](OPERATIONS.md#numéros-entrants-et-sons--publié-le-6-octobre-2026).


## 2026-10-06 — Un nouvel appel ferme la carte de fin d'appel

Demande de Franck : des clients appelaient depuis le Journal alors que la carte
de fin d'appel attendait encore « Terminer », surtout sur mobile où le
téléphone et le Journal sont deux onglets différents, et recevaient « Un appel
est déjà en cours ». Appeler depuis le Journal, les Contacts, les Rappels ou
la palette ferme désormais cette carte comme « Terminer » ; tags et note sont
déjà enregistrés au fil de la saisie. Un appel réellement en cours garde le
refus. Guide aligné en trois langues, sans nouvelle capture. Typage, lint et
81 tests ; vérifié en démo. Publiée sur Hermes : **20261006-call-closes-wrapup**,
source 0141698, 17:00:37 Douala ; empreintes, HTTPS et navigateur vérifiés.
[Détails et retour](OPERATIONS.md#appeler-ferme-la-carte-de-fin-dappel--publié-le-6-octobre-2026).

## 2026-10-06 — Poste connecté visible dans les Réglages

Demande de Franck : sur téléphone ou fenêtre réduite, la barre latérale masque
le compte, et une capture envoyée par un client ne disait pas à quel poste il
était connecté. Les Réglages s'ouvrent désormais sur une carte « Poste
connecté » : identifiant, serveur et pastille d'état de la ligne ; la rubrique
Compte affiche aussi le serveur. Textes dans les trois langues, guide et
captures mis à jour. Typage, lint et 81 tests réussis ; vérifié en démo à 375
px et 1 400 px. Aucune migration ni changement serveur.
Publiée sur Hermes : **20261006-settings-identity**, source d7bc5c6, 15:31:00
Douala ; empreintes, HTTPS et navigateur vérifiés. [Détails et retour](OPERATIONS.md#poste-connecté-dans-les-réglages--publié-le-6-octobre-2026).

## Récupération de l’affichage — 6 octobre 2026

Publié sur Hermes : **20261006-display-recovery**, source 4b671aa,
15:17 Douala. 81 tests, typage, lint, build, HTTPS et navigateur ; trois PDF
huit pages. Aucun changement PBX/API ni migration.
Erreurs de rendu isolées par rubrique, écran de secours général et accès
`?connexion=manuelle` sans reconnexion automatique ni effacement de données.
Marqueur de récupération par onglet ; erreurs d’initialisation affichées au
formulaire. Cause du blocage Chrome initial non établie ; navigation privée
fonctionnelle confirmée par Franck. [Fonctionnement, limites et publication](OPERATIONS.md#récupération-de-laffichage--6-octobre-2026).


## 2026-10-06 — Audio 30 jours et numérotation

Période de 30 jours calendaires, avertissement de liste tronquée, +33 adapté en
0033 et autres + retirés ; correspondance contacts/rappels conservée. Pays des
entrants nationaux français de neuf chiffres et des sortants 90033 corrigés
pour l’affichage seul. 76 tests, typage, lint, build, captures intégrées en trois
langues et guides PDF de huit pages contrôlés. Pas de migration de données.
Publiée à 12:48:50 Douala, release 20261006-audio-numbers (source 2ff280d),
HTTPS et nouveau JS vérifiés, API anonyme 401. Retour : OPERATIONS.md.

## 2026-10-03 — Guide client : arriver sur ApisnixPhone depuis l'accueil

- Demande de Franck, en s'inspirant du manuel agent : « Se connecter » indique
  d'ouvrir https://apisnix-crm.com et de choisir la carte Connexion SIP, ou
  d'aller sur https://phone.apisnix-crm.com, dans les trois éditions.
- `webphone/scripts/home-screenshot.mjs` capture la rangée de cartes de
  l'accueil public (`?lang=fr|en|es`), carte ApisnixPhone encadrée en rouge,
  vers `docs/guide/00-accueil.png`, `en/`, `es/`. Lecture seule, sans connexion.
- `build-guide-pdf.mjs` : liens Markdown rendus cliquables, en bleu et sans
  coupure (même règle que le générateur des manuels du dépôt de gestion) ; un
  tableau termine le texte placé à côté d'une image.
- Section 1 réordonnée (capture de connexion à gauche du texte, tableau, puis
  carillon) et journal à 100 mm : trois PDF de 8 pages, sommaire inchangé.

## 2026-09-30 — Lien de connexion et générateur publiés sur Hermes

- À la demande de Franck, release `20260930-sign-in-link` (source `258cfcc`)
  publiée à 18:02:28 Africa/Douala. Build isolé : `npm ci` sans
  vulnérabilité, typage, lint, 75 tests, build live ; archive SHA-256
  `083a56677e1a1c634122586bababb94b1d344ac3b309702d34f942f37d38b55f`.
- Sauvegarde protégée, manifeste contrôlé, bascule atomique depuis
  `20260929-languages` sans rechargement Caddy ; fichiers publics identiques
  au build, `/lien` servi par le repli SPA, `/api/me` anonyme 401, écran de
  connexion et générateur live vérifiés sans erreur console.
- Aucun lien ouvert ni connexion SIP pendant le contrôle ; essai d'un vrai
  lien client encore à faire. Retour ciblé dans OPERATIONS.

## 2026-09-30 — Lien de connexion client

- Demande de Franck : connecter la ligne d'un client par un simple lien
  `#u=<identifiant>&p=<mot de passe>`. Mot de passe en clair dans le lien
  accepté par Franck (même exposition que les liens VICIdial, client
  responsable, changement de mot de passe pour couper).
- `webphone/src/features/auth/credentials.ts` : `parseSignInLink` (décodage
  pourcent, `+` conservé), lecture au chargement puis effacement du fragment par
  `history.replaceState`, et relais d'un lien collé dans un onglet ouvert
  (`hashchange`). `Login.tsx` remplit le formulaire et l'envoie par
  `requestSubmit` : même chemin que la saisie manuelle (contrôles, proposition
  d'enregistrement du navigateur) ; un lien passe avant l'accès enregistré, et
  il n'est utilisé qu'une fois pour qu'une déconnexion reste définitive.
- Tests `tests/signInLink.test.ts` (73 au total), typage, lint ; démonstration
  vérifiée dans le navigateur intégré. Guides FR/EN/ES et PDF (8 pages)
  complétés, format documenté dans OPERATIONS. Non publié sur Hermes.
- Puis, à la demande de Franck, générateur de liens : page `/lien`
  (`LinkGenerator.tsx`, `buildSignInLink`), rendue par `main.tsx` sans
  `AppProvider` ni téléphone ; copie par le presse-papiers avec repli
  `execCommand`, partage natif quand le navigateur l'offre ; champs en texte
  sans autocomplétion pour que le navigateur ne retienne pas le mot de passe du
  client. Textes dans les trois langues ; 75 tests, lien produit vérifié en
  démonstration, bureau et mobile.
- Enfin, à la demande de Franck, petit lien discret « Créer un lien de
  connexion » sous l'aide de l'écran de connexion, et retour vers la connexion
  sur `/lien`. Seules les trois captures de connexion du guide sont refaites ;
  PDF toujours de 8 pages.

## 2026-09-29 — Choix de la langue publié sur Hermes

- À la demande de Franck, release `20260929-languages` (source `0324bbc`)
  publiée à 17:28:03 Africa/Douala. Build isolé : `npm ci` sans
  vulnérabilité, typage, lint, 69 tests, build live ; archive SHA-256
  `196a1207068e32703063d4f7b16d65c608945873ee7dd6604ad95dfcfc41f7e1`.
- Sauvegarde protégée, manifeste contrôlé, bascule atomique depuis
  `20260928-call-card-theme` sans rechargement Caddy ; fichiers publics
  identiques au build, `/api/me` anonyme 401, écran de connexion live en
  français par défaut puis en anglais et en espagnol, sans erreur console.
- Aucune connexion SIP ni appel lancé pendant le contrôle ; usage réel en
  anglais ou en espagnol non encore constaté. Retour ciblé dans OPERATIONS.

## 2026-09-29 — Choix de la langue et guides anglais et espagnol

- Demande de Franck : ApisnixPhone Web avec choix de la langue à l'entrée,
  français par défaut, anglais et espagnol ajoutés, et le manuel dans ces deux
  langues.
- `webphone/src/i18n/` : 478 textes en français de référence, traductions
  anglaise (britannique, heure sur 24 h) et espagnole typées sur les mêmes
  clés ; `t`, `tp` (pluriels par `Intl.PluralRules`), `rich` et `useI18n`.
  Sélecteur « Français · English · Español » en haut de la connexion, rappelé
  dans Réglages → Apparence et dans la recherche ; choix dans `localStorage`,
  attribut `lang` de la page tenu à jour.
- Tous les écrans, les messages des contrôleurs SIP et démo, du service des
  enregistrements et du micro, les dates, les pays (`Intl.DisplayNames`), les
  sonneries et la démonstration passent par les dictionnaires. Tags conservés
  sous leur nom français (compatibilité des données), affichés traduits.
  Réglages : une commande trop large passe sous son libellé au lieu d'être
  coupée.
- Nouveau `tests/i18n.test.ts` (clés et variables identiques dans les trois
  langues, bascule, pluriels, dates, pays, tags, refus du service) ; typage,
  lint, 69 tests et build réussis. Bundle principal : environ 67 Ko de plus.
- Guides `GUIDE_UTILISATEUR.en.md` et `.es.md`, captures `docs/guide/en|es`,
  PDF `ApisnixPhone-User-guide.pdf` et `ApisnixPhone-Guia-de-uso.pdf` (8 pages
  chacun, sommaire paginé). Le script de captures désigne les éléments par leur
  structure, plus par leur texte, et prend `GUIDE_LANG` ; le script PDF produit
  les trois éditions. Captures françaises régénérées ; celles des contacts,
  favoris, recherche et thème sombre, plus citées, retirées.
- Non publié sur Hermes ; aucun changement serveur, PBX ou dépendance.

## 2026-09-29 — Guide client raccourci à 8 pages

- Demande de Franck : le PDF de 19 pages ne serait pas lu. `GUIDE_UTILISATEUR.md`
  retire l'explication des codes SIP, Contacts et favoris et « Tout trouver en
  un geste » (captures `10`, `11`, `14` et `15` conservées mais plus citées) ;
  Journal, Rappels, Audio, Réglages, dépannage et « Bon à savoir » condensés.
  Pages 2 et 3, jugées bonnes, conservées.
- `build-guide-pdf.mjs` : image titrée `"gauche"`/`"droite"` avec son texte à
  côté, plusieurs images d'une ligne côte à côte avec légende, hauteur réglable
  dans le titre (`"gauche 90mm"`), taille par défaut selon la forme de la
  capture, sommaire cliquable en couverture avec numéros de page relevés par
  `pdftotext` (sans numéros si poppler manque), espaces insécables français.
- PDF régénéré : 8 pages, contrôlées visuellement page par page. Captures non
  régénérées (déjà à jour), aucun changement applicatif ni publication.

## 2026-09-28 — Carte d'appel en thème clair publiée sur Hermes

- À la demande de Franck, release `20260928-call-card-theme` (source
  `e05e2e0`) publiée à 16:36:54 Africa/Douala. Build isolé : `npm ci` sans
  vulnérabilité, typage, lint, 63 tests, build live ; archive SHA-256
  `2888b705811a72486fd596d0ee9cb56bad18e1046e8e8bf07b383bac06ce73de`.
- Sauvegarde protégée, manifeste contrôlé, bascule atomique depuis
  `20260928-mic-lifecycle` sans rechargement Caddy ; fichiers publics
  identiques au build, `/api/me` anonyme 401, écran de connexion sans erreur.
- Publication faite depuis Claude Code après ajout, à la demande de Franck,
  d'une règle locale non versionnée autorisant `ssh hermes` et `scp` vers
  `hermes` dans ce projet. Rendu chez un client en thème clair non vérifié.

## 2026-09-28 — Piste micro neuve pour chaque appel

Correction du cycle de vie de `MicPipeline` (`webphone/src/telephony/audio.ts`) :
la destination Web Audio arrêtée par SIP.js n'est plus réutilisée après
raccrochage. Nouveau test `webphone/tests/micPipeline.test.ts`, reproduisant
l'échec avant correction, avec sensibilité 50/150/200 % et contrôle du trajet
100 %. Aucun changement d'interface, dépendance, migration ou réglage PBX.
Publication ciblée à 16:18:11 : base `06a8cc3` et correctif `e7cd2ab`,
63 tests/typage/lint/build live réussis, artefacts HTTPS vérifiés. État et
limites dans PROJECT_STATE ; sauvegarde et retour dans OPERATIONS.
Franck confirme ensuite le retour du son chez le client (« top ca a marché ») ;
incident résolu selon son retour, sans nouvelle mesure serveur.


## 2026-09-28 — Carte d'appel en thème clair

- Signalé par Franck : pendant et après l'appel, la zone du clavier restait
  bleu nuit en thème clair. Cause : la carte d'appel avait des couleurs fixes
  (fond navy, textes et remplissages blancs translucides), conçues pour le
  « panneau d'appel contrasté » du plan.
- `tokens.css` : jetons `--call-*` (fond, halo en attente, textes, accent du
  statut, remplissages, bordures), clairs par défaut et reprenant à
  l'identique les valeurs navy sous `data-theme='dark'`. `app.css` : la carte,
  les commandes, le clavier compact, la qualification, la note et le
  planificateur les utilisent ; issues et message d'échec prennent les
  couleurs sémantiques (`--success-soft`, `--danger-soft`…).
- Renommages pour des noms justes dans les deux thèmes : `ghost-light` →
  `ghost-call`, `scheduler-dark` → `scheduler-call`, `tone` du planificateur
  `'light' | 'dark'` → `'page' | 'call'`.
- Typage, lint, 59 tests, build ; démonstration vérifiée en clair et en sombre.
  Captures et PDF du guide régénérés. Non publié sur Hermes.

## 2026-09-28 — Volume et autorisation du micro publiés sur Hermes

- À la demande de Franck, release `20260928-volume-micro` (source `06a8cc3`)
  publiée à 15:23:14 Africa/Douala. Build isolé : `npm ci` sans vulnérabilité,
  typage, lint, 59 tests, build live ; archive SHA-256
  `6c10867edeaf428eda30ad1b10dfa5fa52400aad743779bc68373e5997b72edd`.
- Comparée à `20260928-country-code` alors en ligne : `index.html`, JS
  principal, CSS et module SIP.js changent. Sauvegarde protégée, manifeste
  contrôlé, bascule atomique sans rechargement Caddy ; fichiers publics
  identiques au build, `/api/me` anonyme 401, écran de connexion sans erreur.
- Appels web en cours non contrôlés sur le PBX. Amplification au-delà de 100 %
  et bouton d'autorisation confirmés ensuite par Franck sur la ligne réelle.

## 2026-09-28 — Volume jusqu'à 200 % et autorisation du micro

- Demandes de Franck : un bouton dans les réglages pour redemander le micro à
  qui l'a refusé par erreur, et un volume global plus fort.
- `AudioSettings.tsx` : ligne « Autorisation du micro » (API Permissions si
  disponible, suivie en direct), bouton « Autoriser le micro » qui appelle
  `getUserMedia` puis libère aussitôt le micro ; après un refus retenu, étapes
  de déblocage et « Réessayer ». Le message « microphone bloqué » y renvoie.
- `audio.ts` : `RemoteVoice` gère la voix distante (niveau 0–2, silence de
  renégociation, casque) ; au-delà de 100 %, amplification Web Audio avec
  limiteur pendant l'appel, repli sur l'élément à pleine puissance. Les sons
  générés passent par un limiteur partagé (`soundOutput`).
- Volume par défaut 100 % (`DEFAULT_PREFERENCES`, contrôleurs réel et démo),
  curseurs jusqu'à `MAX_VOLUME` = 200 %.
- Tests : `remoteVoice.test.ts` (5 cas), limiteur des tonalités, attentes de
  volume par défaut. Typage, lint, 59 tests. Guide, captures et PDF mis à jour.
- Limites : amplification et bouton non essayés sur une ligne réelle ; au-delà
  de 100 %, l'annulation d'écho du navigateur peut ne pas couvrir la voix
  amplifiée sur haut-parleurs.

## 2026-09-28 — Pays des numéros sans `+` publié sur Hermes

- À la demande de Franck, release `20260928-country-code` (source `8890bb6`)
  publiée à 13:25:24 Africa/Douala. Build isolé : `npm ci` sans vulnérabilité,
  typage, lint, 54 tests, build live ; archive SHA-256
  `f97f1cc50e75bf96fc0b057386a9e0d2e08f6cf5df1566278b9f691979b4ef7d`.
- Comparée à `20260925-keypad-tones` alors en ligne : seuls `index.html`, le JS
  principal et le module SIP.js changent. Sauvegarde protégée, manifeste
  contrôlé, bascule atomique sans rechargement Caddy ; fichiers publics
  identiques au build, `/api/me` anonyme 401, écran de connexion sans erreur.
- Une coupure réseau pendant le premier transfert a interrompu la commande
  après l'envoi ; fichiers revérifiés par SHA-256 avant extraction.
- Appels web en cours non contrôlés sur le PBX ; la bascule ne coupe aucun appel.

## 2026-09-28 — Pays lu sur les numéros internationaux sans `+`

- Signalement de Franck : sur son serveur, l'international se compose sans `+`
  (`41442201515`) et le national commence par `0` ; sans le `+`, le téléphone
  web perdait le pays et affichait « Numéro national ».
- `describeNumber` (`domain/numbers.ts`) : nouvelle fonction `withCountryCode`,
  qui lit avec son indicatif tout numéro de plus de 6 chiffres
  (`INTERNAL_MAX_LENGTH`) sans `+`, sans `00` et sans `0` initial, en plus de
  `+`, `00` et `1` + indicatif nord-américain. Les numéros plus courts restent
  des postes internes. Affichage seul : `dialTarget` inchangé.
- Tests : Suisse, France et Cameroun sans `+`, national `0…`, poste de
  6 chiffres ; l'ancien cas `699000102` « national sans pays » est remplacé par
  un indicatif inconnu. Typage, lint et 54 tests réussis. Non publié.

## 2026-09-25 — Sons du clavier publiés sur Hermes

- À la demande de Franck, release `20260925-keypad-tones` (source `bf357bd`,
  qui contient aussi le Journal du poste de `bb0a5d2`) publiée à 23:23:49
  Africa/Douala. Build isolé : `npm ci` sans vulnérabilité, typage, lint,
  53 tests, build live ; archive SHA-256
  `576888b9a64468b1ac5558b83bf56995ea8dada76652bcfb6df75d48810ae7db`.
- Comparée à `20260925-line-journal` alors en ligne : seuls `index.html`, le JS
  principal et le module SIP.js changent. Sauvegarde protégée, manifeste
  contrôlé, bascule atomique sans rechargement Caddy ; fichiers publics
  identiques au build, `/api/me` anonyme 401, écran de connexion sans erreur.
- Correction : l'entrée « Sons du clavier » de l'état du projet donnait
  `20260925-sonneries` comme release active alors que `20260925-line-journal`
  était déjà publiée.
- Contrôle des appels web en cours non fait (lecture PBX refusée par les
  permissions de la session) ; la bascule ne coupe aucun appel.

## 2026-09-25 — Tonalité sous chaque touche du pavé

- Demande de Franck : un petit son à chaque touche en composant, comme sur les
  téléphones classiques.
- `keypadTone` (`telephony/audio.ts`) joue la double fréquence DTMF de la
  touche (697–941 Hz × 1209–1477 Hz) pendant environ 150 ms, au volume
  d'écoute. Jouée à l'appui sur le pavé (pointeur, ou Entrée/Espace sur une
  touche), sur le pavé d'appel et pour les chiffres tapés pendant un appel.
  Purement local : l'envoi DTMF de la ligne est inchangé.
- Préférence `keypadTones` (activée par défaut), réglage « Sons du clavier ».
- Faux objets Web Audio partagés dans `tests/fakeAudio.ts` ; 2 tests ajoutés
  (53). Typage, lint réussis ; démonstration vérifiée (composition, réglage
  coupé, pavé et clavier pendant un appel). Guide et PDF mis à jour, plan des
  réglages complété. Non publié sur Hermes.

## 2026-09-25 — AGENTS.md aligné sur le téléphone web en service

- À la demande de Franck, `AGENTS.md` ne dit plus que le téléphone web n'a
  « jamais été essayé sur le PBX » : il est en service sur Hermes, avec appels
  réels confirmés le 21 septembre. Il renvoie à `docs/OPERATIONS.md` pour la
  release active et la publication, sans nom de release qui vieillirait.

## 2026-09-25 — Sonneries publiées sur Hermes

- À la demande de Franck, release `20260925-sonneries` (source `191caa9`)
  publiée à 12:03:31 Africa/Douala. Build isolé depuis Git : `npm ci` sans
  vulnérabilité, typage, lint, 50 tests, build live ; 266 fichiers sans
  fichier caché, `.env` ni source map. Archive SHA-256
  `c7b9bebd1451408b51c5b631df0fce67f40c2febce92e8742a5255cfa4076a6b`.
- Hermes vérifié, sauvegarde protégée, extraction contrôlée par manifeste,
  bascule atomique de `current` depuis `20260924-journal-rappels`, sans
  rechargement Caddy ni changement PBX, DNS ou supervision. Fichiers publics
  identiques au build ; en-têtes, repli SPA et écran de connexion contrôlés.
- Limite : le contrôle des appels web en cours sur le PBX a été refusé par
  les permissions de la session ; il n'a pas été contourné. La bascule ne
  coupe aucun appel ; un onglet ouvert avant elle doit être actualisé.

## 2026-09-25 — Sonneries plus fortes, Clairon refait

- Retour de Franck après écoute : le volume est trop bas partout, les calmes
  sont douces mais trop faibles et Clairon n'est pas assez fort.
- Niveaux relevés pour les huit sonneries, avec un maximum entre 0,84 et 0,94
  à plein volume, sous le seuil de saturation (+8 à +13 dB selon le son).
  Les calmes gardent leurs ondes douces.
- Clairon : fanfare une octave plus haut (sol 5 à sol 6), dents de scie
  doublées d'une onde carrée une octave plus bas, notes tenues, motif plus
  long. Il passe du son le plus faible (-16,6 dB efficaces) à -6,3 dB.
- Test ajouté au garde-fou : chaque sonnerie doit dépasser 0,8 de crête sans
  atteindre 1. 50 tests, typage et lint réussis ; lecture vérifiée en
  démonstration. Capture `19-sonneries.png` et PDF du guide régénérés.
  Non publié sur Hermes.

## 2026-09-25 — Bibliothèque de sonneries du téléphone web

- Demande de Franck : une petite bibliothèque de sonneries dans ApisnixPhone,
  avec des sons bruyants et d'autres plus calmes.
- `telephony/ringtones.ts` décrit huit sonneries comme des partitions de notes
  jouées par Web Audio : quatre calmes (ondes sinus et triangle) et quatre
  bruyantes (ondes carrées et en dents de scie, plus perçantes). Pas de fichier
  audio à livrer ni de licence à gérer. `Ringer` joue le son choisi et coupe
  désormais sa sortie à l'arrêt, au lieu de laisser finir la note en cours.
- Préférence `ringtoneSound` (défaut Classique, identique à l'ancienne
  sonnerie ; identifiant inconnu ramené à Classique), transmise aux
  contrôleurs réel et de démonstration. `RingtonePicker` dans Réglages → Audio :
  choix avec écoute, grisé quand la sonnerie est coupée.
- 7 tests ajoutés (50) : bibliothèque, absence de saturation à plein volume,
  durée d'écoute, planification et arrêt. Typage, lint réussis ; essai en
  démonstration dans le navigateur intégré (appel simulé, refus, mobile).
- Guide : § 6 et § 11, nouvelle capture `19-sonneries.png`, capture Réglages et
  PDF régénérés. Non publié sur Hermes.

## 2026-09-24 — Audio visible dans le menu compact

- Le CSS masquait le bouton Audio à 920 px et moins. Le bouton reste visible
  dans la barre du bas, avec une largeur de Téléphone adaptée aux petits écrans.
- Session Audio réelle d'un poste classé ouverte dans le navigateur intégré ;
  cinq fichiers listés sur sept jours. La lecture et le téléchargement ne sont
  pas encore vérifiés.
- Captures mobiles et PDF du guide actualisés. Typage, lint, 43 tests et build
  live réussis ; release `20260924-audio-mobile-nav` publiée sur Hermes.
  Sauvegarde ciblée, contrôle HTTPS et retour dans OPERATIONS.

## 2026-09-24 — Audio publié et guide client régénéré

- Release web `20260924-audio-agent` en service sur Hermes après build live,
  43 tests, typage et lint. Les 266 fichiers servis incluent l'onglet Audio ;
  le JS public correspond au build. La supervision et les deux passerelles PBX
  portent le rôle agent et la vérification de la ligne (fiche détaillée dans
  le dépôt privé). API HTTPS 200 et faux mot de passe refusé ; essai audio
  avec une ligne valide encore à faire.
- Guide client : capture de l'onglet Audio ajoutée ; toutes les captures et le
  PDF ont été régénérés. Le script de captures utilise désormais la bascule
  Favoris de Contacts.

## 2026-09-24 — Onglet Audio : l'agent écoute et télécharge ses enregistrements

- Demande de Franck : dans l'interface d'appel, remplacer Favoris par Audio,
  où l'agent retrouve ses propres enregistrements, en streaming ou en
  téléchargement, quelques minutes après l'appel ; les favoris passent dans
  Contacts.
- Webphone : vue `features/recordings/Recordings.tsx`, client
  `recordings/client.ts` (source HTTP vers l'accès agent de la supervision,
  source de démonstration hors ligne), bascule Tous / Favoris dans Contacts,
  palette enrichie, `VITE_RECORDINGS_URL` (vide = `/api` même origine).
  5 tests ajoutés (43), lint, typage et build réussis.
- Prérequis serveur documentés dans OPERATIONS (relais Caddy `/api/*`,
  `trusted_hosts`) ; rôle agent livré dans le dépôt de gestion (`53a1e2f`).
  Guide utilisateur : § 8 bis. Captures non régénérées (script absent).
- Même jour, à la demande de Franck : plus rien à saisir. Le téléphone ouvre
  l'accès avec les identifiants de la ligne (`POST /api/line-session`), que la
  supervision fait confirmer par le PBX en lecture seule ; formulaire retiré,
  bouton Réessayer en cas d'échec, identifiants gardés en mémoire de session
  seulement. Déploiement demandé mais bloqué par les permissions de la session
  (voir PROJECT_STATE).

## 2026-09-23 — Protection Fail2ban du WSS documentée

- Sur le PBX, une jail Fail2ban bloque désormais le WSS 8089 après des échecs
  répétés ; auparavant, une IP bannie gardait le WSS. `OPERATIONS.md` signale ce
  blocage possible du téléphone web. Seuils, sauvegarde et retour documentés
  dans le dépôt privé de gestion (`9b64f76`).

## 2026-09-22 — Ordre réel des callbacks SIP.js corrigé

- SIP.js termine la session avant d'appeler le callback contenant le code de
  refus de l'INVITE. La clôture d'un appel sortant non répondu attend maintenant
  la microtâche suivante pour conserver ce code dans la fiche et le Journal.
- Les tests reproduisent cet ordre pour les six refus, vérifient l'appel
  suivant et la fin sans code SIP ; typage, lint et 38 tests réussis.
  Release `20260922-sip-diagnostics-v2` (`a794199`) publiée sur Hermes :
  archive ustar SHA-256
  `77da467bfabbf3c08ea369d3ef16a64d28aaaae93fa00e1794d6c348fdfb40f5`,
  sauvegarde `/root/apisnix-phone-backups/20260922-sip-diagnostics-v2/`.
  JS public et navigateur intégrés contrôlés ; aucun retour ni appel de test.

## 2026-09-22 — Diagnostics des refus SIP en appel sortant

- Les réponses SIP 403, 404, 480, 486, 488 et 503 reçues pendant un appel
  sortant affichent leur code, leur libellé et une explication française dans
  la fiche de fin d'appel. Le diagnostic est conservé dans le Journal local.
  `480` désigne désormais un échec temporaire et `486` reste « Occupé ».
- La cause SIP est effacée au prochain appel. Deux tests couvrent les six
  réponses et l'absence de report d'une erreur sur l'appel suivant ; typage,
  lint et suite complète réussis. Aucun refus réel n'a été provoqué sur le PBX.
- Guide utilisateur et PDF actualisés. Release `20260922-sip-diagnostics`
  (`dff2b26`) publiée sur Hermes depuis une archive Git isolée, avec sauvegarde
  `/root/apisnix-phone-backups/20260922-sip-diagnostics/`. Bascule du lien
  `current` seule ; HTTPS, JS servi, cache et écran de connexion contrôlés,
  sans appel de test ni modification PBX/Caddy. Retour non effectué.

## 2026-09-22 — Reconnexion immédiate après déconnexion dans le même onglet

- Franck signale que se déconnecter puis se reconnecter aussitôt affiche
  « Cette ligne est déjà ouverte dans un autre onglet » ; une actualisation
  suffisait. Cause : la déconnexion résolvait la promesse qui tenait le verrou
  Web Locks sans attendre que le navigateur l'ait effectivement rendu, donc la
  connexion suivante, lancée dans la foulée, trouvait encore son propre verrou.
- `sipEnvironment.acquireLine` renvoie une fonction de libération qui attend
  la fin réelle de `navigator.locks.request` ; le contrôleur l'attend dans
  `teardown` avant de passer hors ligne. Nouveau test : `disconnect()` ne se
  termine pas tant que le verrou n'est pas rendu (35 tests).
- Message de la page de connexion et guide utilisateur complétés : si l'on
  vient de se déconnecter dans cet onglet, actualiser la page. Guide PDF
  reconstruit.
- Release `20260922-tab-lock` (`b6be2a4`) basculée sur Hermes ; aucun poste
  web enregistré au moment de la bascule, JS servi et cache contrôlés.

## 2026-09-22 — Tonalité d'appel sortant et confirmation de décroché

- Pendant la sonnerie distante d'un appel sortant, le navigateur génère deux
  impulsions téléphoniques « toup toup » ; un bref son de cloche « gling » joue
  quand le correspondant décroche. Aucun fichier audio ni changement PBX.
- La tonalité démarre seulement après la progression SIP et s'arrête au
  décroché, refus, raccrochage, échec ou déconnexion. Elle suit le volume
  d'écoute ; le parcours de démonstration reproduit le même comportement.
- Le contrôleur accepte un lecteur de sons substituable afin de vérifier par
  test le démarrage, l'arrêt et le gling sans dépendre de l'audio du poste.
- Typage, lint, 34 tests, build live isolé et démonstration réussis. Guide PDF
  reconstruit et ses 16 pages contrôlées visuellement.
- Release `20260922-call-sounds` (`a757eaf`) basculée à 11:12:30 Douala après
  contrôle de zéro appel web actif. Archive SHA-256
  `5c4db9f09610d8ebdf5b41cb23f5c8102883fb8bae0f12f30d247ab500dae09f`.
  JS HTTPS identique au build, cache/en-têtes/SPA et navigateur sans erreur.
  Release 2 sauvegardée ; aucun PBX, Caddy ou DNS modifié. Essai sonore réel
  par Franck encore requis pour juger le rythme et le timbre.

## 21 septembre 2026 — Clôture du déploiement et contrôle RTP réel

- Release 2 c3ecac7 maintenue. Asterisk en lecture seule à 23:27:46 Douala :
  WSS/ApisnixPhoneWeb, contexte conservé, 3794 paquets reçus et 3488 envoyés
  en 1 min 19, zéro perte signalée. Appel entrant décroché dans la supervision.
- HTTPS/cache/JS/en-têtes/SPA et manifeste revérifiés ; Caddy/supervision actifs,
  collecteurs frais. Aucun changement PBX/DNS/Caddy, aucun appel par l'agent.
- Franck confirme les appels entrants et sortants avec audio dans les deux
  sens hors navigateur intégré. Le test A/B reste distinct.
  Le transport RTP ne prouve pas seul le contenu audible. Documentation de
  l'état courant et limites actualisée ; historique des essais conservé.

## 21 septembre 2026 — Réactivation c3ecac7 pour essai hors navigateur intégré

- Franck signale que la voix fonctionne hors du navigateur intégré Codex et
  demande explicitement de remettre c3ecac7. Release 2 réactivée à 23:23:45
  Douala ; manifeste intact et zéro appel web au contrôle 23:23:38.
- Même artefact déjà validé par 34 tests ; seul current change, sans reload
  Caddy ni onglet, sans mutation PBX/DNS/supervision. HTTPS, JS et cache validés.
- L'échec précédent est contextualisé au navigateur intégré ; sa cause reste
  indéterminée. Nouvel essai de Franck dans son navigateur habituel attendu.
  Sources de vérité actualisées ; historique du retour conservé.

## 2026-09-21 — Release 2 publiée pour rétablir l'émission de voix

- Source c3ecac7, release `20260921-webphone-2`, bascule 23:12:20 Douala.
  34 tests, typage, lint, build live isolé réussis ; contrôles d'archive sans
  secret ni donnée pilote. Aucun appel web au contrôle préalable.
- Seuls fichiers statiques et lien current changés. Version 1 intacte,
  Caddy/DNS/PBX/supervision inchangés, aucun reload. Contrôles HTTPS,
  cache, en-têtes, SPA, JS servi et navigateur intégrés réussis.
- Micro direct à 100 %, chaîne optionnelle avec repli, contrôle d'émission
  audio et consultation du contact SIP inclus. Essai réel échoué : Franck n'est
  toujours pas entendu malgré 6575 paquets reçus en 2 min 53 (21,18 % de pertes
  signalées), bonne version chargée et micro non muet dans l'interface.
- Retour prescrit vers release 1 à 23:17:20 Douala, sans recharger l'onglet
  utilisateur ni couper l'appel. Cette version conserve son défaut connu :
  ne pas diffuser aux clients. Cause restante non établie, test A/B reporté.
  OPERATIONS/PROJECT_STATE/lot 6 actualisés.

## 2026-09-21 — ApisnixPhone Web : chaîne de sensibilité du micro activée seulement sur demande

- Franck propose de retirer le réglage s'il pose problème. Choix retenu : à
  100 %, le micro est transmis directement, sans chaîne Web Audio ; la chaîne ne
  sert qu'à ceux qui déplacent le réglage, avec repli sur le micro brut si elle
  ne démarre pas. Contrepartie assumée : un changement de sensibilité ou de micro
  pendant un appel s'applique à l'appel suivant. 34 tests. À inclure dans la
  release 20260921-webphone-2.

## 2026-09-21 — ApisnixPhone Web : voix non transmise sur le site déployé

- Premier essai de Franck sur phone.apisnix-crm.com (déployé par l'autre agent) :
  il entend son correspondant, qui ne l'entend pas. Asterisk, en lecture seule :
  0 paquet RTP reçu du navigateur en 2 min 24, 7 068 envoyés. La chaîne de
  sensibilité du micro créait sa propre sortie audio sans clic récent ; restée
  endormie, elle ne produisait aucune trame, donc aucun paquet.
- Correctif : la chaîne réutilise la sortie déverrouillée à la connexion ; si
  elle ne tourne pas, le micro brut est envoyé (la sensibilité est sacrifiée,
  pas la voix). Contrôle 5 s après le décroché : si aucun paquet audio n'est
  parti, un message le dit. 34 tests. **À redéployer et à confirmer en réel.**

## 2026-09-21 — Publication HTTPS d'ApisnixPhone Web

- Release `20260921-webphone-1`, source `d9b9da4`, publiée en mode réel sur
  https://phone.apisnix-crm.com. Build isolé depuis Git : 33 tests, typage,
  lint, compilation réussis ; aucune donnée de compte dans la release.
- DNS dédié et bloc Caddy ajouté sans modifier les sites existants. Correction
  du bloc de référence : ordre `route` explicite pour appliquer `no-cache`
  après le repli vers index.html. HTTPS, redirection, cache et en-têtes validés.
- Navigateur intégré : logo, connexion réelle, aucune erreur console/CSP.
  Nouvelle origine WSS acceptée en 101 sans inscription ni appel.
- Aucun changement PBX, compte, pare-feu ou lien d'accueil. Aucun rollback.
  Essai utilisateur depuis l'URL publique attendu. OPERATIONS, PROJECT_STATE
  et lot 6 du WEBPHONE_PLAN actualisés ; détails privés dans le dépôt de gestion.

## 2026-09-21 — ApisnixPhone Web : qui tient la ligne, demandé au PBX plutôt que deviné

- Essai de Franck : pause et reprise de ligne confirmées en réel, puis fausse
  pause du poste légitime. Journal Asterisk (lecture seule) : poste déclaré
  UNREACHABLE alors qu'il tenait l'inscription ; l'arrêt des OPTIONS n'est donc
  pas un signal fiable de remplacement.
- Détection par silence supprimée. Consultation de l'inscription par REGISTER
  sans Contact toutes les 45 s, comparaison exacte du contact, deux réponses
  négatives de suite, jamais pendant un appel, rien sur réponse inconnue.
  33 tests. À confirmer en réel par Franck.

## 2026-09-21 — ApisnixPhone Web : l'interrogation reçue avant la confirmation n'est plus oubliée

- Essai de Franck : deux navigateurs, aucun bandeau après six minutes. Asterisk
  interroge le poste à l'inscription, souvent juste avant de la confirmer ; la
  confirmation remettait le repère à zéro et le poste remplacé croyait n'avoir
  jamais été interrogé. La confirmation vaut désormais preuve de tenue de
  ligne, et le rythme ne se mesure qu'entre deux vraies interrogations.
- Safari : carillon toujours muet ; Franck déconseille ce navigateur à ses
  clients et demande de ne pas insister. Guide mis à jour.
- Alerte de partage d'identifiants préparée dans la supervision (dépôt privé),
  sans blocage, à sa demande. 33 tests ici, 90 côté supervision.

## 2026-09-21 — ApisnixPhone Web : détection de ligne prise dès la première interrogation

- Essai de Franck : deux navigateurs connectés à 17 s d'intervalle, aucun ne se
  met en pause après 4 minutes. Journal Asterisk (lecture seule) : le second
  tient la ligne. Cause : la détection exigeait deux interrogations du PBX pour
  en connaître le rythme ; un poste remplacé aussitôt n'en voit qu'une. Une
  seule suffit désormais, avec le rythme chan_sip par défaut de 60 s, et la
  pause intervient après environ deux minutes de silence.
- Franck précise l'intention : empêcher le partage d'identifiants entre
  plusieurs personnes ; la coupure du poste remplacé est donc voulue.
- Carillon non entendu sous Safari : la sortie audio y passe aussi par l'état
  « interrupted » ; réveil sur tout état non actif et notes programmées
  seulement une fois la sortie active. À confirmer par Franck. 33 tests.

## 2026-09-21 — ApisnixPhone Web : un compte sur deux appareils, sans va-et-vient

- Essai de Franck avec deux navigateurs sur le même compte : son confirmé bon,
  alerte de ligne prise confirmée en réel, mais reprise de ligne alternée toutes
  les quelques minutes, appel décroché classé en échec à la coupure du socket,
  attente bloquée sur réseau instable, carte de fin d'appel débordante.
- Le poste qui perd la ligne se met en pause : socket fermé avant l'arrêt de
  SIP.js pour qu'aucune désinscription ne parte (vérifié dans le code de la
  bibliothèque : `stop()` désinscrit si le transport est ouvert). Reprise sur
  demande seulement. Issue réelle conservée pour un appel interrompu, délai de
  garde sur l'attente, grille de la carte d'appel corrigée.
- 33 tests, lint, typage, build ; guide et PDF mis à jour. Non vérifié en réel.

## 2026-09-21 — ApisnixPhone Web : son des appels entrants et reconnexion après actualisation

- Essai réel de Franck : entrant, attente et DTMF validés ; sonnerie muette,
  premier correspondant inaudible, carillon absent, bruit à la reprise d'attente.
  Diagnostic dans le code de SIP.js : lecture du son distant hors clic, refus
  silencieux. Déverrouillage audio au clic de connexion, réveil sur interaction,
  filet « Activer le son », coupure brève pendant la renégociation d'attente.
  Journaux Asterisk consultés en lecture seule : rien de lié à ces appels.
- Actualisation de page : reconnexion par le gestionnaire de mots de passe du
  navigateur (Credential Management), sans stockage applicatif du secret ;
  écart assumé et documenté par rapport à « mémoire de session uniquement ».
- Franck a proposé que l'agent saisisse le mot de passe : refusé, règle non
  négociable de l'agent ; les essais restent faits par lui. 31 tests, lint,
  typage, build. Correctifs audio à confirmer en réel.

## 2026-09-21 — ApisnixPhone Web : guide PDF, carillon en ligne réelle, raccourci K

- Franck demande un PDF du guide à envoyer aux clients :
  `docs/ApisnixPhone-Guide-utilisateur.pdf` (17 pages, couverture APISNIX),
  produit par `webphone/scripts/build-guide-pdf.mjs` depuis le Markdown et les
  captures ; le relire page par page après chaque régénération.
- Il n'entendait pas le carillon en ligne réelle alors qu'il sonnait en
  démonstration : l'enregistrement réel dure quelques secondes et le navigateur
  ne permet un son que juste après un clic. L'audio est maintenant déverrouillé
  dès le clic sur Se connecter, avec un contexte audio partagé par le carillon
  et la sonnerie. **Non réentendu par l'agent : à confirmer par Franck.**
- Pastille d'état qui pouvait être coupée sur mobile : la barre du haut ne
  rétrécit plus que le champ de recherche. Vérifié à 375 px.
- Oubli repéré en écrivant le guide : le raccourci K affiché sur le bouton
  Clavier n'était pas branché. Il l'est. Franck indique que la connexion en un
  clic fonctionnait déjà chez lui ; la correction d'attente est conservée, car
  le défaut dépend de la vitesse de réponse du PBX.

## 2026-09-21 — ApisnixPhone Web : connexion en un clic, carillon et guide illustré

- Bug signalé par Franck : il fallait cliquer deux fois sur Se connecter. En
  ligne réelle, `connect()` rend la main dès que le socket est ouvert ;
  l'ouverture de session n'attendait pas l'acceptation de l'enregistrement.
  Elle attend maintenant l'état final. La démonstration masquait le défaut.
- À sa demande : carillon d'annonce de type aéroport (trois notes de cloche
  générées, environ 2,5 s) pour la ligne prête ; bouton de déconnexion rouge et
  pied de menu sans retour à la ligne ; libellé « Ce navigateur », qu'il ne
  comprenait pas, remplacé par « Appels de cet appareil uniquement » avec
  explication ; nom `phone.apisnix-crm.com` validé, rien de déployé.
- Guide d'utilisation client `docs/GUIDE_UTILISATEUR.md` avec 17 captures
  produites par `webphone/scripts/guide-screenshots.mjs` (Chrome sans interface,
  démonstration, données fictives). 31 tests, lint, typage et build réussis.

## 2026-09-21 — ApisnixPhone Web : premier appel réel et corrections de l'essai

- Franck se connecte avec le compte pilote et appelle un mobile ; contrôles
  Asterisk en lecture seule conformes (WSS, numéro exact, routage, µ-law, MP3).
  Résultats et ce qui reste à essayer dans PROJECT_STATE ; détails serveur dans
  le dépôt privé.
- Corrigé d'après ses retours : raison d'un échec micro affichée, déconnexion
  toujours accessible, mise en page Safari (clavier, hauteur), alerte rouge quand
  la ligne est ouverte sur un autre appareil — il avait choisi l'avertissement
  plutôt qu'une coupure ; le poste averti est celui qui ne reçoit plus les
  appels, seul cas détectable depuis un navigateur. Sons de ligne prête/perdue,
  qu'il comparait à l'annonce de VICIdial. Agent utilisateur `ApisnixPhoneWeb`.
- 30 tests, lint, typage, build. Procédure d'hébergement et avis sur le
  sous-domaine ajoutés à OPERATIONS ; aucun déploiement.

## 2026-09-21 — ApisnixPhone Web : pastille des rappels et poste pilote prêt

- Retour de Franck : la pastille des Rappels était rouge. La règle jaune était
  déclarée avant la règle générale et perdait ; corrigée. Elle suit maintenant
  la même logique que les appels manqués : elle annonce les rappels arrivés à
  échéance depuis la dernière ouverture de la vue (`callbacksSeenAt`), la carte
  sous le clavier continuant de montrer ce qui reste à faire.
- Collecte ICE bornée à 2 s pour ne pas retarder l'envoi des appels.
- Franck a appliqué lui-même la surcharge WebRTC sur un autre compte de test ;
  contrôle en lecture seule : WS/WSS autorisés, chiffrement et RTCP mux actifs,
  contexte d'enregistrement et limite d'appel conservés. Détails dans le dépôt
  privé. **Aucun enregistrement ni appel réel depuis l'application à ce stade** :
  la connexion se fait par Franck, l'agent ne saisit pas de mot de passe.

## 2026-09-21 — ApisnixPhone Web : préparation du pilote et corrections d'interface

- Franck fournit un compte de test et demande le lot 5. Configuration locale du
  mode réel créée hors Git. Audit en lecture seule du poste pilote : pas encore
  compatible navigateur (UDP, sans chiffrement). Sauvegarde de ses réglages sur
  le serveur ; **l'ajout des capacités WebRTC n'a pas été appliqué**, l'écriture
  en production ayant été refusée par le garde-fou de la session. Aucun secret
  écrit dans un fichier ; l'agent ne saisit pas le mot de passe à la place de Franck.
- Bug signalé par Franck : pastille des appels manqués qui ne s'effaçait pas.
  Corrigée, avec `missedSeenAt` dans les préférences. Toasts fermables.
- Relecture du plan demandée par Franck : espace de travail conservé pendant une
  reconnexion, données de session préservées, appel entrant mis au premier
  plan, titre d'onglet, notification d'appel entrant, sonnerie en démo, bouton
  « Activer le son ». 28 tests, lint, typage et build réussis ; pastille et appel
  entrant vérifiés dans le navigateur en démonstration.
- Restent non faits : transfert, tonalité de retour d'appel locale, export de
  diagnostic, Playwright, zoom 125/150 % et contrastes mesurés.

## 2026-09-21 — ApisnixPhone Web : adaptateur SIP.js, rappels et retours de Franck

- Lot 4 demandé par Franck : `SipPhoneController` sur `Web.SessionManager` de
  SIP.js 0.21.2 (dépendance figée), liaison navigateur chargée à la demande,
  Web Lock par compte, contrôleur choisi par `VITE_APP_MODE`. Chaîne micro Web
  Audio pour la **sensibilité du micro** qu'il a demandée, test du micro,
  périphériques réels, sonnerie générée.
- **Rappels planifiés**, qu'il signalait comme oubliés : domaine, stockage
  (données anciennes sans rappels acceptées), vue, planificateur, alertes.
- Règles de pays à l'affichage selon ses consignes (0 = France, 1 = Amérique du
  Nord, liste d'indicatifs canadiens fournie) ; chiffres composés inchangés.
- Interface : thème Système par défaut, menu clair en thème clair (il restait
  sombre), bouton Téléphone vert central sur mobile, Favoris accessible depuis
  Contacts sur petit écran.
- Vérifications : typecheck, lint, 27 tests dont 11 sur l'adaptateur avec un faux
  gestionnaire, build, parcours visuel, essai du mode réel vers une adresse
  locale inexistante. **Aucun appel réel, aucun accès au PBX, aucun déploiement** :
  ce qui reste à prouver est listé dans PROJECT_STATE. Suite : lot 5, pilote.

## 2026-09-21 — ApisnixPhone Web : interface construite en mode démonstration

- Demande de Franck : la meilleure interface de téléphonie à partir du plan et
  de la maquette, avec davantage de jaune APISNIX, carte blanche. Références
  consultées : Aircall (actions en appel, notes, tags, raccourcis), OpenPhone/Quo,
  Dialpad, Ringover et Kavkom déjà cités dans le plan.
- `webphone/` créé : React 19, TypeScript 6, Vite 8, lucide-react,
  libphonenumber-js, country-flag-icons, Vitest ; versions du plan installées et
  figées avec lockfile, `@eslint/js` 10.0.1 ajouté car requis par la configuration.
- Couches : contrat `PhoneController` et contrôleur de démonstration sans réseau,
  domaine des numéros (chiffres jamais réécrits), stockage mémoire avec IndexedDB
  sur choix explicite, contexte applicatif à contrôleur unique, écrans Journal,
  Contacts, Favoris, Réglages, Connexion, panneau d'appel et palette de commandes.
- Vérifications : typecheck, lint, 13 tests, build, parcours visuel à trois
  largeurs et deux thèmes. Logo copié intact depuis `branding/`, favicons depuis
  le dossier de Franck. `.gitignore` : `webphone/node_modules/`, `.claude/`.
- **Aucun appel réel, WebSocket, micro, accès serveur ni déploiement.** Suite :
  lot 4, adaptateur SIP.js. État et limites dans PROJECT_STATE et le plan.

## 2026-09-21 — Publication de la préparation web et nouvelle règle Git

- Franck demande de retirer la règle de confirmation des commits/push et de
  publier les travaux. Instructions globales et AGENTS du projet actualisés ;
  le plan reprend le workflow de publication après validation.
- Plan, maquette et documents de reprise regroupés dans le dépôt softphone
  public. La supervision et les détails d'exploitation restent dans le dépôt
  privé Gestion_CRM-APISNIX ; archives locales et secrets restent exclus.
- Contrôle des liens, syntaxe de la maquette et contenu destiné à Git.
  Aucun build natif, changement serveur, migration ou déploiement dans cette
  publication documentaire. Authentification Git reliée au compte CLI existant.

## 2026-09-18 — Plan et maquette du webphone PC

- Recherche demandée par Franck pour démarrer le développement dans une
  nouvelle conversation : références Ringover/Kavkom, API navigateur,
  SIP.js 0.21.2 et contraintes de réutilisation du WebRTC existant.
- WEBPHONE_PLAN devient la référence produit/technique : écrans, tokens,
  fonctions et réglages, données locales, numérotation préservée, architecture,
  versions, lots de réalisation, pilote et critères d'acceptation.
- Maquette HTML autonome ajoutée : journal, contacts, favoris, réglages et
  appel simulé. Rendu contrôlé à 1280, 1024 et 390 px, navigation pendant
  l'appel, commandes simulées et syntaxe JavaScript vérifiés. Aucun appel réel.
- README, AGENTS, état et architecture reliés au plan. Détails d'exploitation
  conservés dans le dépôt privé ; aucun secret ou journal client ajouté ici.
- Application web à développer dans webphone/. Pas d'accès ou modification
  serveur pendant cette préparation, migration, déploiement, commit ou push.

## 2026-09-17 — Signature Windows reportée

- Franck demande de garder le chantier de signature pour plus tard et de
  revenir à la supervision SIP. État, opérations et fiche de signature
  actualisés pour la reprise ; aucune activation Azure ou dépense.
- Le pilote de supervision répond toujours sur le Mac, page de connexion
  vérifiée dans le navigateur intégré. Son exploitation reste documentée
  dans le dépôt privé Gestion_CRM-APISNIX. Aucun changement de production.

## 2026-09-17 — Diagnostic des alertes Windows et préparation de la signature

- Après signalement SmartScreen et 360, contrôle du SHA-256 du paquet `.2`,
  lecture des tables de certificats PE et extraction sans exécution de
  l'application et de la DLL graphique. Installateur/application non signés ;
  certificats Microsoft présents dans la DLL. Aucune conclusion de faux positif
  ni validation antivirus/Windows tirée de cette seule inspection.
- Choix de Franck : signature APISNIX, entreprise française. Proposition
  Microsoft Artifact Signing Basic, conditions et tarif officiels vérifiés.
  Accord sur l'abonnement et validation d'identité restent à obtenir.
- Fiche SIGNATURE_WINDOWS ajoutée, état et opérations actualisés avec limites,
  procédure OIDC proposée, ordre de signature/packaging et contrôles à réaliser.
  Aucun code de signature activé, achat, build, certificat créé ou paquet publié.
  Aucun accès production ni migration. Documentation conservée localement,
  sans commit ni push.

## 2026-09-17 — Téléchargements sur l'accueil APISNIX CRM

- À la demande de Franck, APK Android `.3` et Windows compact `.2` publiés
  derrière deux boutons sombres sous le formulaire de contact de l'accueil.
  Fichiers identiques aux builds existants ; signature de développement Android
  et installateur Windows non signé conservés. Nouveaux essais toujours attendus.
- Tailles et SHA-256 des fichiers publics contrôlés. Android téléchargé depuis
  le bouton et empreinte cliente vérifiée ; Windows servi en HTTP 200 avec sa
  taille complète, sans comparaison d'une copie locale par ce navigateur.
  Rendu des boutons vérifié sur ordinateur et mobile.
- README, état et opérations actualisés avec les liens et les limites.
  Sources du fragment web, sauvegardes et procédure de retrait maintenues dans
  le dépôt privé Gestion_CRM-APISNIX. Aucune compilation, migration, modification
  du moteur SIP ou redémarrage Asterisk. Aucun commit ni push.

## 2026-09-16 — Installateur Windows compact disponible

- Run `35115685999` réussi sur le commit `a8c5171` : SDK, client et paquet
  `6.2.2-apisnix.2` construits. Artefact récupéré, SHA-256 identique au runner
  et en-tête PE x64 vérifiés ; ancien installateur et son hash conservés.
- README, état, opérations et fiche du mode compact actualisés. Le premier
  pilote a été testé par Franck ; le nouvel écran reste à essayer sur PC.
- Aucun changement de production ni nouvelle migration. Suivi de compilation
  terminé ; versions Apple toujours en attente à la demande de Franck.

## 2026-09-16 — Versions Apple en attente

- Franck confirme ne pas posséder de compte Apple Developer et reporte les
  versions Apple. README, état et fiche Apple actualisés ; aucun achat ou
  build Apple lancé. Le nouveau Windows compact compile encore dans le run
  35115685999 ; seul le premier installateur reste disponible localement.

## 2026-09-16 — Correction de l’indicatif Android et état Apple

- Signalement de Franck : Android remplace un numéro national par `+237…`.
  Cause retrouvée dans la détection du pays réseau de l'assistant SIP tiers
  et l'option de formatage activée par défaut dans le moteur.
- Pilote `6.2.7-apisnix.3`, code `602008` : détection retirée, option désactivée
  pour les nouveaux comptes et migration unique des comptes enregistrés.
  Identifiants, transport et historique conservés ; aucun changement Asterisk.
- Compilation Kotlin/Java et APK réussis, signature v2 valide, certificat égal
  au pilote `.2`, manifeste et ARM 32/64 vérifiés. Patch exporté et contrôle
  inverse d'application réussi. Pas d'appareil Android pour un nouvel appel.
- README, architecture, état, opérations et NUMEROTATION_ANDROID mis à jour.
  PLATEFORMES_APPLE consigne l'environnement vérifié, les bases et prérequis :
  aucun paquet Apple produit ; compte développeur demandé à Franck.

## 2026-09-16 — Téléphone Windows vertical

- Premier pilote Windows confirmé fonctionnel par Franck ; demande explicite
  d'un petit format vertical. Numérotation et appel audio compacts ajoutés,
  connexion réorganisée en largeur réduite, retour à l'interface complète
  pour les fonctions avancées. Aucun changement du moteur SIP ni du serveur.
- Accès SIP direct prioritaire sur l'accueil Linphone du premier lancement.
  Le signalement précis des deux écrans de démarrage reste à confirmer.
- Quatre composants QML ajoutés, exportés dans le patch Desktop. Version du
  prochain paquet : 6.2.2-apisnix.2. Sources de vérité et procédure mises à jour.
- Contrôles Qt sans serveur : création/rendu, numéro vide ou hors connexion,
  appel, anti-double-clic, clavier, effacement, retour à l'appel et DTMF.
  Syntaxe des QML et application inverse du patch contrôlées. La compilation
  Windows et le test réel de cette nouvelle interface restent à effectuer.

## 2026-09-16 — Séparation du référentiel de gestion CRM

- À la demande de Franck, mémoire d'exploitation transférée dans le dépôt
  privé distinct `FranckThiago/Gestion_CRM-APISNIX`, pour reprise Mac/Hermes.
- AGENTS.md et les sources d'état/exploitation renvoient à ce référentiel.
  L'ancienne mémoire privée locale reste une archive, sans publication ici.
- Les corrections commerciales et règles de comptes sont détaillées dans
  le dépôt privé. Aucun changement du code softphone, aucun commit ni push
  de ce dépôt public pendant cette séparation.

## 2026-09-16 — Compréhension des clients et abonnements, sans correction

- Consultation en lecture seule de six groupes VICIdial et de la source
  commerciale dans Google Sheets. Nombres de lignes, offres, comptes et
  exceptions documentés exclusivement dans la mémoire privée hors Git.
- Consigne précisée : comprendre l'existant avant de ranger avec Franck.
  Correction d'affectations précédemment autorisée mise en attente avant
  toute écriture. Historique des comptes réutilisés conservé sur sa décision.
- Index, modèles, procédure de réaffectation, état et journal actualisés.
  Aucun changement serveur, de facturation ou du classeur, aucune migration.
- Après explications du propriétaire, comparaison étendue aux clients actifs.
  Précédence des sources, anciens parcs, identifiants réutilisés, exceptions
  commerciales et questions restantes documentés en privé. Supervision SIP
  conservée comme suite du projet ; aucun déploiement pendant cette lecture.

## 2026-09-16 — Mémoire d'exploitation et suspensions commerciales

- Demande de Franck : mémoire durable pour les futurs agents. Références de
  phones/users, groupe de supervision, workflow SQL et mécanismes de copie
  vérifiés en base et dans le code installé, puis documentés en privé sous
  docs/production-privee/. Index de lecture ajouté à AGENTS.md et exclusion Git.
- Une incompatibilité de modèle peut être une suspension commerciale volontaire.
  Deux phones suspendus sur demande explicite ; mots de passe conservés,
  sauvegarde protégée, exactement deux sections SIP modifiées, peers absents
  après prise en compte du rechargement. Pas de changement du modèle partagé,
  du dialplan ou de Fail2ban. Le filtre actif peut aussi bannir un peer inconnu.
- Compte administrateur dédié créé sur demande avec les droits du compte de
  référence : 127 champs comparés, affectations de campagnes/groupes entrants
  reprises, identité et secret propres. Accès protégé local hors Git ; aucun
  nouveau phone et aucun secret dans les reçus/documentations. Connexion web
  non validée dans le navigateur intégré.
- Droits étendus de superviseur, héritages de groupes entrants et risque de
  visibilité de l'ancien historique identifiés ; aucun changement de ces
  règles sans choix métier. Pas de purge, migration ou redémarrage Asterisk.
- État et opérations actualisés. La mémoire privée est accessible aux nouvelles
  conversations de ce projet ; hors projet son chemin doit être fourni.

## 2026-09-16 — Affectation de 26 postes après validation des enregistrements

- Franck a confirmé les appels/enregistrements du pilote ; présence de MP3
  non vides vérifiée sur le serveur. Affectation des 26 postes demandés aux
  contextes adaptés à leurs routes, par surcharge individuelle.
- Deux postes avaient un modèle PJSIP incompatible avec leur protocole SIP.
  Modèles remplacés par ceux de leur groupe après confirmation explicite.
- Phone Context limité à 20 caractères : correction des valeurs tronquées
  vers des contextes restrictifs de repli, noms complets dans Conf Override.
  Aucune migration de schéma ni modification des modèles partagés.
- Sauvegardes protégées, génération VICIdial native et rechargement SIP sans
  redémarrage. Exactement 26 sections générées modifiées ; 26 contextes et
  attributions au compte vérifiés dans Asterisk. Dialplan inchangé.
- État, opérations, étude et guide local actualisés ; note privée et retour
  arrière conservés hors dépôt public. Aucun nettoyage audio ni collecteur
  de supervision ajouté. Les appels réels de chacun des postes restent à
  éprouver ; le contrôle de configuration ne remplace pas ces essais.

## 2026-09-16 — Installation des quatre variantes d'enregistrement

- Intervention programmée et autorisée : sauvegarde protégée, ajout des quatre
  contextes et rechargement du dialplan. Pas de redémarrage ni nouvel accès.
- Treize vérifications de résolution des routes réussies ; contextes originaux,
  premier pilote, configuration SIP et fichier principal inchangés.
- Aucun appel du pilote depuis son activation retrouvé dans les journaux ciblés.
  Aucun nouveau poste affecté avant validation du MP3 réel ; test utilisateur
  demandé et suivi automatique mis en pause pour éviter les répétitions.
- État, étude, opérations et guide local actualisés. Note d'intervention hors
  Git ; sauvegardes et enregistrements non copiés localement. Diff contrôlé.
- Aucune suppression audio, migration, modification réseau ou plateforme déployée.

## 2026-09-15 — Guide pour reproduire l'enregistrement par contexte

- Demande de Franck : comprendre et reproduire le correctif sur quatre autres
  contextes existants. Inspection en lecture seule de leurs règles réelles.
- Guide et fragment de quatre contextes préparés localement hors Git, avec
  correspondances, activation par Conf Override, contrôles et retour arrière.
  Motifs autorisés, refus et messagerie préservés ; journal adapté aux branches.
- Étude actualisée, diff documentaire contrôlé. Aucune modification serveur
  pendant cette préparation ; variantes non chargées, appels non testés.

## 2026-09-15 — Correctif d'enregistrement appliqué au poste pilote

- Accord explicite de Franck pour un poste. Sauvegardes protégées côté serveur,
  ajout d'un contexte dédié et surcharge propre au poste ; modèle partagé et
  routage restrictif d'origine conservés.
- Génération native VICIdial, contrôle des sections SIP puis rechargement SIP.
  Une seule section modifiée ; contexte effectif et état connecté vérifiés.
  Pas de redémarrage, d'appel lancé, de nettoyage ou de compte supplémentaire.
- Étude et état mis à jour. Détails opérationnels et retour arrière conservés
  hors Git ; aucune sauvegarde sensible copiée localement. Diff contrôlé.
- Validation restante : appel utilisateur, journal, MP3 et affichage dans les
  statistiques. Aucun déploiement de la plateforme de supervision.

## 2026-09-15 — Diagnostic d'enregistrements absents sur le poste pilote

- Comparaison en lecture seule de la fiche, du modèle SIP, du contexte chargé,
  des journaux en base et du filtre de la page de statistiques.
- Cause identifiée : le modèle impose un contexte restrictif sans enregistrement,
  malgré `defaultlog` dans la fiche. Préparation locale d'un correctif isolé
  préservant les restrictions, avec procédure de validation et retour arrière.
- Détails et configuration proposée sous `.work/recording-pilot/`, exclus de Git.
  Étude mise à jour. Aucune modification de production ni appel lancé.

## 2026-09-15 — Audit serveur en lecture seule

- SSH autorisé par Franck. Configuration réelle du contexte d'enregistrement,
  scripts audio, tâches de nettoyage et interface de supervision inspectés.
- Chaîne native disponible ; absence de règle à trois mois dans les emplacements
  examinés et présence de MP3 anciens. Aucun nettoyage ou compte ajouté.
- Note détaillée locale dans `.work/audits/`, hors dépôt public ; étude et état
  actualisés. Aucun secret ni fichier audio conservé, aucun appel lancé.
- Diff documentaire contrôlé. Ni migration, ni rechargement, ni installation,
  ni changement de configuration serveur ; validation par un pilote à faire.

## 2026-09-15 — Recherche sur la supervision des postes SIP

- Besoin précisé : état technique des postes, appels, statistiques et fichiers
  audio ; préserver le VICIdial actif, sans suivi de présence humaine.
- Lecture des forums VICIdial et de la documentation Asterisk dans le navigateur
  intégré. Piste `defaultlog` décrite par l'équipe VICIdial et exemple
  communautaire de liste des postes identifiés, avec leurs limites.
- Ajout de `SUPERVISION_ASTERISK_VICIDIAL.md` et mise à jour de l'état du projet.
  Proposition seulement : aucune modification applicative, migration ou action
  serveur. Aucun test téléphonique réalisé. Documentation relue et diff contrôlé.

## 2026-09-15 — Cadrage du softphone APISNIX

- Objectif : identifier une base pour un softphone Windows/Android sous la marque
  APISNIX, dédié aux appels SIP UDP avec TCP éventuel.
- Décision utilisateur enregistrée : le code du client personnalisé peut rester
  open source.
- Ajout du comparatif sourcé, du périmètre proposé et du plan de validation ;
  recommandation Linphone à confirmer par des essais d'interopérabilité.
- Fichiers : `README.md`, `docs/PROJECT_STATE.md`, `docs/ETUDE_SOFTPHONE.md`, ce
  journal. Aucune architecture implémentée ou dépendance installée.
- Vérifications : dossier inspecté, absence de Git/code confirmée ; sites et
  dépôts officiels consultés ; liens locaux et cohérence documentaire relus.
- Tests d'appels et compilation : non réalisés, étude uniquement.
- Migration, impact production, achat, publication et push Git : aucun.
- Suivi : identifier le serveur de test, les appareils et la stratégie de
  réception des appels Android en veille.

## 2026-09-15 — Première adaptation native ApisnixPhone

- Besoins confirmés : nom ApisnixPhone, Asterisk `apisnix-crm.com`, identifiant et
  mot de passe, Windows prioritaire, UDP par défaut et autres transports conservés.
- Sources officielles verrouillées : Android 6.2.7/SDK 5.5.21, Desktop 6.2.2.
- Identités applicatives, connexion simplifiée, fonctions chat/réunions masquées ;
  configuration de services et signature amont retirées pour Android. Mot de passe
  Android conservé exactement, sans suppression d'espaces.
- Ajout de `sources.lock.json`, `patches/`, scripts de préparation/export/build,
  exclusions locales et documentation d'architecture/opérations. Sources de
  travail dans `apps/`. Aucun commit ou push.
- Vérifications : build Android debug réussi, puis script de build rejoué avec
  succès ; signature APK v2, libellé, identifiant, architectures, niveau Android
  et paramètres APISNIX intégrés vérifiés. Aucun droit de localisation dans le
  manifeste final. Syntaxe QML, Python et shell vérifiée, patches contrôlés en
  sens inverse et diff sans erreurs d'espacement.
- Limites : logos attendus ; liens d'aide/confidentialité et écrans secondaires
  à revoir ; pas d'appel réel ou d'essai sur appareil. Windows non compilé,
  procédure PowerShell non exécutée. Aucun installateur Mac/iPhone.
- Environnement : uniquement Mac local ; ni accès SIP fourni, ni migration,
  changement de production, achat ou publication.
- Sources de vérité actualisées : README, PROJECT_STATE, ARCHITECTURE, OPERATIONS ;
  étude conservée comme historique avec renvoi vers l'état actuel.

## 2026-09-15 — Logos APISNIX et préparation de la compilation GitHub

- Logo reçu : monogramme bleu/jaune du dossier fourni, copié sans modifier
  l’original dans `branding/`. Export reproductible des ressources natives.
- Android : icône adaptative avec marge, splashscreen, accueil, connexion/tablette
  et silhouette de notification ; suppression du wordmark Linphone du splash,
  boutons bleus. Nouveau pilote `6.2.7-apisnix.2` compilé et signature vérifiée.
- Desktop : ICO de 16 à 256 pixels, icônes PNG, SVG avec PNG original incorporé,
  accents bleus ; ancienne bannière Linphone retirée du packaging NSIS.
- GitHub choisi par Franck. Workflow manuel Windows 2022/Qt 6.10.0 préparé,
  actions fixées par commit et installateur conservé comme artefact 14 jours.
  Aucune création de dépôt, publication ou compilation Windows effectuée.
- Vérifications : build Android réussi, marque présente dans l’APK, SHA-256,
  fidélité de la copie du logo, rendu Qt de cinq SVG et décodage ICO, syntaxe
  QML/Python, Actionlint 1.7.12, patches et diff contrôlés.
- Documentation : README, PROJECT_STATE, ARCHITECTURE, OPERATIONS, identité et
  attributions/licence mis à jour. Tests sur appareils et appels toujours à faire.
- Migration, modification de production, achat, commit ou push : aucun.

## 2026-09-15 — Publication autorisée sur GitHub

- Franck autorise explicitement la création du dépôt public, l’envoi des sources
  et le lancement de la compilation Windows.
- Dépôt créé : `FranckThiago/ApisnixPhone`. Initialisation Git locale avec liste
  explicite des fichiers ; sources de travail, binaires et secrets exclus.
- Contrôles : fichiers publiables inspectés, absence de motifs de jetons et clés
  privées vérifiée, Actionlint réussi. Première compilation Windows à lancer.
- Aucune modification du PBX, donnée client ou infrastructure de production.

## 2026-09-15 — Correction du premier essai Windows

- Run GitHub `34979644374` : sources personnalisées et Qt installés ; arrêt
  avant compilation car `mingw-w64-x86_64-python-pystache` est introuvable.
- Installation de Pystache 0.6.8 via pip dans le Python MSYS2 ; autres paquets
  conservés. Actionlint vérifié, nouvelle compilation à lancer.
- Aucun changement applicatif, migration ou impact production.

## 2026-09-15 — Sources SDK accessibles pour le build Windows

- Run `34980016908` : outils et Pystache installés ; échec de connexion au
  GitLab Linphone pendant le clonage du SDK, avant compilation C++.
- Ajout d’un verrou des sources SDK et de leur préparation contrôlée. SDK
  sur miroir officiel GitHub ; 30 dépendances disponibles aux commits
  d’origine, certaines sur miroir communautaire. Pas de remplacement par
  une branche ou une version différente.
- RNNoise désactivé pour le pilote Windows : le commit requis est inaccessible.
  Transports conservés et SDK Android inchangé. Python CMake sélectionné
  explicitement pour utiliser les modules installés dans MSYS2.
- Préparation complète du SDK exécutée localement avec succès : SDK et
  30 dépendances vérifiés contre les gitlinks officiels. Syntaxe Python,
  Actionlint et diff contrôlés. Documentation
  d’architecture, opérations et état mise à jour dans le même commit.
- Aucun accès téléphonique, changement de production ou migration.

## 2026-09-15 — Chemins Windows compatibles avec CMake

- Run `34983081292` : récupération SDK réussie ; configuration arrêtée par
  un antislash du chemin Qt interprété comme échappement dans `try_compile`.
- Normalisation des chemins Qt, Qt6_DIR, QT_ROOT_DIR et Python vers des slashs
  dans le script Windows. Aucun changement du code applicatif ou du SDK.
- Diff contrôlé ; validation effective par la prochaine exécution Windows.
  État et procédure mis à jour avec le correctif. Aucun impact production.

## 2026-09-15 — Installateur Windows de test disponible

- Run `34985036963` réussi : SDK, application et packaging Windows x64 compilés
  depuis `a3ae95be325337a0ddcc21777705f8e1e8a27bf5`.
- Artefact récupéré dans `dist/windows/` : `ApisnixPhone-6.2.2-win64.exe`,
  156 770 423 octets. SHA-256 identique au manifeste du runner et en-tête PE x64
  vérifiés localement. Aucun binaire ajouté aux sources Git.
- README, état, architecture et opérations actualisés avec la procédure de
  test. Contrôle du diff documentaire. Aucune modification du code applicatif.
- Limites : pilote non signé pour diffusion ; installation, interface sur PC,
  audio et appels SIP non testés. Identifiants de test attendus de Franck.
- Aucune migration ou modification du PBX. Suivi automatique à mettre en pause
  lors de la remise de l'installateur.

## 23 octobre 2026 — Fiche CRM et recette conférence VICIdial

Huit champs CRM bornés et corrélés via `setContact`, mode conférence persistant
et commande manuelle dans le banc local. Adaptateur natif limité au pilote dans
le dépôt privé ; appel manuel, automatique, qualification et pause sur perte audio
contrôlés avec média synthétique. 266 tests frontend, 5 tests du banc privé,
typage/lint/build réussis. Frontend publié sans migration ; réglages temporaires
retirés après recette. Guide client 1.1, captures et sources de vérité alignés.
Limites d’audio physique et de déploiement multiéquipes : VICIDIAL_PILOT.md.
