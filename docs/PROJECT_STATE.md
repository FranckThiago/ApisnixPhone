# État du projet

## Usage des fonctions — 29 décembre 2026

En service (release **`20270101-annonces`**, source `5b7ed7a` : une annonce s'affiche une seule fois). Depuis `20261229-usage`, avec la Supervision du même nom : Sur la ligne réelle, le téléphone signale la première utilisation du jour de chaque fonction (`POST /api/phone-usage`, comme le
compteur d’attente) : carnet, contact enregistré, rappel, agenda, note d’appel, script, enregistrement ou message écouté, heure du
client, nom « Peut-être », micro coupé, clavier en appel, recherche rapide, dernier numéro, test du micro. Seul le nom de la fonction
part : ni numéro, ni nom, ni texte. La démonstration n’envoie rien. Pour une nouvelle fonction : ajouter son nom à `UsageFeature`
(`src/telephony/usageCounter.ts`), appeler `noteFeature`, et l’ajouter à `FEATURES` côté Supervision (`supervision/phone_usage.py`)
et à la lecture de Maud. **Publier la Supervision avant le téléphone**, sinon ces signalements sont refusés, sans gêne pour l’appel.

## Heure chez le client — 29 décembre 2026

En service depuis `20261229-heure-client` (source `9b9169e`, avec la Supervision du même nom). `ClientTime` affiche l’heure du client à côté du drapeau, à la saisie et en appel
(entrant ou sortant), en trois langues ; orange avant 8 h et à partir de 20 h, simple indication. Fuseau : `clientTimeZone`
(`src/domain/clientTime.ts`) ; heure et décalage : ceux de notre serveur (`src/app/serverClock.ts`), le navigateur seulement si le serveur ne répond pas.
Rien n’est affiché pour un numéro incomplet, interne, le 867 (quatre fuseaux) ou un préfixe à cheval non tranché. Limites : un
mobile garde l’heure de sa région d’origine ; un indicatif à cheval sur deux fuseaux prend le plus courant. Pas vu sur un appel réel.

## Déconnexion à distance par un superviseur — 21 décembre 2026

En service (depuis `20261221-telephone`, release actuelle **`20261222-dates`**, source `e56a655`). Depuis la fiche d'un poste, la Supervision peut demander la déconnexion : après l'appel ou tout de
suite. Le téléphone lit l'ordre de sa propre ligne toutes les 10 secondes (`/api/sign-out-order`, `src/connection/signOutOrder.ts`),
prévient la personne si un appel est en cours, l'exécute, le confirme, puis la page de connexion dit qui a déconnecté. À publier
**après** la Supervision qui porte `supervision/sign_out.py` ; sans elle, la lecture échoue en silence. Pas essayé sur une vraie ligne.

## Chapeau de Noël sur le logo — 21 décembre 2026

En service (dates de la release **`20261222-dates`**, source `0558dc2`). Du 1er décembre au 10 janvier inclus (date de l’ordinateur), un chapeau est posé
par-dessus le logo, sur la connexion et le menu ; il disparaît seul (`src/app/noel.ts`, `src/styles/noel.css`,
`public/chapeau-noel.svg`). Le logo n’est pas modifié. Pas de chapeau dans le téléphone intégré au CRM d’un client.
Du 28 décembre au 30 janvier (release **`20261228-voeux`**), « Bonne année 2027 » remplace la date de la barre du haut, la date reste au
survol, et s’affiche en grand à côté du logo de la connexion (`NewYearWish`, `Login.tsx`), jamais dans le téléphone intégré.
Même règle que `shared-ui/noel.js` du dépôt de gestion : changer les dates aux deux endroits.

## Barre de connexion pleine — 20 décembre 2026

En service (release **`20261220-connexion-pleine`**, source `32df8c6`). Dès que la ligne est prête, la barre du
bouton de connexion est pleine d’un coup ; aucune attente n’est ajoutée avant l’ouverture.

## Bouton de connexion en barre — 20 décembre 2026

En service (release **`20261220-connexion-barre`**, source `58b66c7`). Pendant la connexion, le bouton se remplit
comme une barre (teinte de la couleur de son texte, clair comme sombre) ; son texte suit l’étape, comme avant.

## Carte « Volume » — 19 décembre 2026

En service (release **`20261219-volume-libelle`**, source `4372e1b`). Le libellé est « Volume » (plus « Volume
d’écoute »), le casque jaune est retiré ; l’icône du haut-parleur et le mot « Volume » forment un seul bouton qui
coupe le son puis le rétablit.

## Volume muet au clic, logo de déconnexion — 19 décembre 2026

En service (release **`20261219-logo-deconnexion`**, source `0e5eca1`). Un clic sur le haut-parleur de la carte du
volume coupe le son, un second le rétablit (icône barrée, bouton rouge). La carte du volume reste juste sous le
clavier. Pendant « Déconnexion en cours… », le logo APISNIX est au centre d'un anneau moitié bleu, moitié jaune qui
tourne, à la place du rond de chargement.

## Rappels en jaune puis rouge, déconnexion centrée — 19 décembre 2026

En service (release **`20261219-rappels-couleurs`**, source `369c4d1`). La pastille du menu et de l’onglet Rappels est
jaune dans les 5 minutes avant l’heure d’un rappel, rouge une fois l’heure passée, et reste tant que le rappel n’est ni
fait ni déplacé (un appel manqué non vu garde la priorité) ; même règle que l’écran agent. L’écran « Déconnexion en
cours… » est une carte seule, centrée.

## Déconnexion et journal — 19 décembre 2026

À la déconnexion, un écran « Déconnexion en cours… » sans champ remplace le formulaire vide jusqu’au rechargement. À la
fin d’un appel, le journal de la ligne est relu 0,6 s puis 3 s après le raccroché, au lieu d’attendre la relecture de
la minute. Release **`20261219-deconnexion-journal`** (source `6556743`).

## Fiche de l’annuaire en carte — 19 décembre 2026

En service (release **`20261219-fiche-annuaire`**, source `1c9c064`). Pour un numéro sans contact enregistré que
l’annuaire APISNIX connaît, le bloc d’appel montre la pastille « Peut-être » au-dessus du nom, puis une carte : rue,
code postal et ville (les villes en capitales sont remises en forme), e-mail, mention « D’après l’annuaire APISNIX, à
vérifier ». Vu en démonstration locale ; pas encore sur un vrai appel.

## Compteur d’attente et de transfert — 18 décembre 2026

Sur la ligne réelle, le téléphone signale à la supervision chaque mise en attente, reprise, transfert direct,
« Attente puis appeler », transfert accompagné et conférence (`POST /api/phone-usage`, un simple compteur : poste,
équipe, geste, heure ; rien sur le correspondant). Un geste ne compte que s’il a eu lieu : attente quand la
conversation change vraiment de côté, transfert une fois accepté par le PBX. Un échec d’envoi est silencieux et ne
touche jamais l’appel ; la démonstration n’envoie rien. Code : `webphone/src/telephony/usageCounter.ts`, branché dans
`AppContext.tsx`. Côté serveur et bilan : dépôt de gestion, `docs/SUPERVISION_ACCES_ET_HEBERGEMENT.md`.
**En service sur Hermes depuis le 18 décembre 2026 à 15:06** (release `20261218-compteur`, `docs/OPERATIONS.md`).
Vérifié : typecheck, lint, tests ; pas encore essayé avec un vrai geste d’agent.

## Appels décrochés sans son : message et demande de rechargement — 18 décembre 2026

**En service sur Hermes depuis le 18 décembre à 16:18:43 Douala, release `20261218-sans-son` (source `884dcde`).** Le téléphone sait maintenant, sur **toutes les lignes** (plus
seulement celles qui ont un accès relais), si le chemin audio d’un appel s’est ouvert entre le
navigateur et le serveur. Un appel décroché qui se termine sans que ce chemin se soit ouvert
affiche « Appel coupé : le son n’a pas pu s’établir dans ce navigateur. » ; au deuxième de
suite, un bandeau demande de recharger la page et de se reconnecter, puis d’essayer un autre
navigateur, de couper le VPN ou de changer de réseau (bouton « Recharger la page », absent
pendant un appel). Un appel avec son efface le bandeau et remet le compteur à zéro. Les refus
opérateur avant décroché ne comptent jamais. Mesure seule : rien n’est raccroché, réinscrit
ni envoyé au serveur. Contrat et limites : [CALL_DIAGNOSTICS.md](CALL_DIAGNOSTICS.md).

## « À rappeler » retiré quand le numéro est rappelé — 18 décembre 2026

Dès qu’un appel vers un numéro est décroché, le statut « À rappeler » disparaît des appels
précédents de ce numéro dans le journal de l’appareil, qu’il vienne d’un rappel planifié ou d’un
choix à la main. Autres statuts et notes conservés ; un rappel sans réponse ne retire rien.
Release **`20261218-a-rappeler`** (source `83f95bc`).
Les statuts posés avant ce changement sont repris à l’ouverture : « À rappeler » quitte tout
appel suivi d’un appel décroché vers le même numéro (release **`20261218-rappeler-reprise`**, source `493559d`).

## Journal : un seul statut par appel, notes d’appel visibles — 14 décembre 2026

En service sur Hermes depuis **15:33:13 Douala**, release **20261214-statut-notes** (source `549bfe0`). Une seule qualification par appel
(fin d’appel et journal du téléphone) ; un rappel planifié ne remplace pas un statut choisi.
Le détail d’un appel montre « Notes d’appel » après « Conversation » : bouton pour afficher la
note de l’agent, vide s’il n’y en a pas. Dans l’onglet de la ligne, statut et note viennent de
l’appel enregistré par ce même téléphone (rapprochement prudent : sens, numéro, ±2 min).

## Motifs d’échec d’appel plus précis — 27 novembre 2026

En service depuis **21:00:45 Douala**, release **20261127-diagnostics**
(source `967eaab`, 388 tests). Messages FR/EN/ES distincts selon le code SIP, les motifs explicites et les
causes Q.850 ; un 480 générique peut être précisé en « occupé » ou « sans
réponse » par un rapprochement prudent avec le journal de la ligne autorisé.
Carte et journal observé restent cohérents, notes/qualifications/rappels
conservés. Aucun diagnostic de crédit ou numéro non attribué déduit d’un
403/404 seul. Publication : OPERATIONS ; contrat et limites :
[CALL_DIAGNOSTICS.md](CALL_DIAGNOSTICS.md).

## Journal, Audio et Contacts réglables par équipe — 27 novembre 2026

Le superviseur peut éteindre, pour son équipe ou agent par agent, le
**Journal**, l’**Audio** et les **Contacts** dans Supervision → Gestion →
Téléphone des agents (le téléphone reçoit le réglage déjà résolu pour sa ligne). Les trois
sont actifs par défaut et le restent tant que la politique d’équipe n’est pas
connue (chargement, hors ligne). Éteint : l’entrée du menu, la vue et les
commandes de la palette disparaissent ; une vue éteinte renvoie vers une vue
permise (`src/team/screens.ts`). Sans journal, l’entrée du menu ouvre les
Rappels, l’historique de ligne n’est plus demandé et la pastille d’appels
manqués n’apparaît plus. Le carnet de contacts n’est pas effacé. Le serveur de
supervision refuse lui-même le journal et l’audio à l’agent. Démonstration :
`?ecrans-off=journal,audio,contacts`. En service sur Hermes depuis le
27 novembre à 13:50:05 Douala (release `20261127-ecrans-equipe`), après la
supervision.

## Choix de l’affichage mobile ou ordinateur — 23 novembre 2026

Réglages › Apparence › **Affichage** : Automatique (par défaut, téléphone à
920 px de large ou moins, comme avant), Mobile ou Ordinateur. Le choix est
gardé par ce navigateur seulement (`apisnixphone.layout`) ; le téléphone intégré
au CRM et le module VICIdial restent toujours en Automatique. Ordinateur sur un
petit écran garde une largeur de 921 px et défile sur le côté, pour que Réglages
reste accessible. Un téléphone en mode « Version pour ordinateur » du navigateur
annonce environ 980 px : en Automatique il reçoit l’affichage ordinateur ; la
vraie correction reste de décocher ce mode. Release **`20261125-affichage`**
(source `44f7ef3`), en service depuis le 25 novembre.

## Rechargement après déconnexion — 20 novembre 2026

Depuis le 18 décembre 2026 : le rechargement est garanti en 6 secondes au plus, même si la ligne
ou le service ne répond pas, et la page neuve revient avec l'identifiant et le mot de passe de la
ligne fermée et le bouton « Se reconnecter » (passage par le `sessionStorage` de l'onglet, effacé
au chargement). Sur un poste partagé, fermer l'onglet pour vraiment quitter.

« Se déconnecter » ferme la ligne, la session de supervision et l'accès
silencieux, puis recharge la page : la connexion suivante repart d'une page
neuve et n'est pas prise pour un second appareil. Le téléphone intégré n'est pas
rechargé. Release **`20261120-deconnexion-recharge`** (source `fa935a0`).

## Détail d'appel et DID des entrants — 20 novembre 2026

Dans le journal, un bouton ⓘ sur chaque ligne ouvre le détail de l'appel
(numéro, sens, début, statut, durée). Pour un appel entrant de « Tous les appels
du poste », il indique « Reçu sur le DID » avec le numéro public qui a reçu
l'appel, fourni par la supervision ; « Non indiqué par le serveur » quand le PBX
n'en a pas (appel interne, ancien appel). Le libellé « Issue observée » devient
« Statut ». Release **`20261120-journal-did`** (source `db96c68`), puis
**`20261120-journal-sans-fleche`** (source `1a53945`) : la flèche des lignes est
retirée, le bouton ⓘ suffit.

## Cinq lignes pour tous et transfert plus clair — 15 novembre 2026

En service : tous les postes ApisnixPhone (téléphone autonome) ont jusqu'à cinq
lignes, « Attente puis appeler » et la conférence à trois ; le panneau de
transfert propose « Transfert direct » et « Attente puis appeler » en pleine
largeur, avec recherche de collègue. Dans Audio › Messagerie vocale, écouter un
message le marque lu et « Tout marquer comme lu » vide le badge. Le guide
client (FR/EN/ES, 10 pages) explique le transfert et la consultation.
[Publication](OPERATIONS.md#cinq-lignes-pour-tous-messages-lus-panneau-de-transfert--15-novembre-2026).

## Alerte de connexion assouplie — 15 novembre 2026

Version **`20261115-connection-tolerance` en service depuis 19:06:58 Douala**
sur Hermes (source `f46b2a9`) : audio > 600 ms ou
pertes > 5 % pendant 10 s ; HTTPS > 1 500 ms avec message serveur distinct.
Quatre incidents en 30 s ; récupération sous 500 ms et pertes ≤ 5 % pendant
10 s, anciens incidents effacés. Rouge inchangé. Moteur identique au CRM.
344 tests, typage/lint/build réussis ; simulations et chargement public vérifiés.
Seuls l'index et le bundle principal changent ; services conservés, aucune
migration ni manuel modifié. Actualiser hors appel. Détails et retour : OPERATIONS.


## Conférence à trois et messagerie vocale — 15 novembre 2026

En service depuis le 15 novembre à 16:09:36 Douala. Dans Audio, un second
onglet « Messagerie vocale » liste les messages de la boîte du poste connecté
(reçus depuis son attribution) : écoute, téléchargement, rappel, suppression ;
le menu garde cinq entrées. Pour les comptes multi-lignes (8522, test004), une
consultation décrochée peut devenir une conférence à trois mixée dans le
navigateur, puis « Quitter la conférence » relie les deux correspondants.
Conférence et suppression non encore validées sur des appels réels.
[Publication](OPERATIONS.md#conférence-à-trois-et-messagerie-vocale--15-novembre-2026).

## Cinq lignes et attente puis appeler — 15 novembre 2026

En service depuis le 15 novembre à 15:35:22 Douala pour les seuls comptes 8522
et test004 : jusqu'à cinq appels sur le poste, carte « Autres appels » avec
lignes qui clignotent et double bip, « Attente puis appeler » vers un collègue
connecté (appel interne), puis « Relier et quitter », « Raccrocher le tiers »
ou « Raccrocher les deux ». « Transfert direct » remplace « Confirmer le
transfert ». Pas encore validé sur des appels réels ; conférence à trois non
faite. [Fonctionnement](DOUBLE_APPEL_PILOTE.md) ·
[Publication](OPERATIONS.md#cinq-lignes-et-attente-puis-appeler--15-novembre-2026).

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

## Guide utilisateur V4 — 28 décembre 2026

Dernière édition du guide (FR/EN/ES) : `docs/ApisnixPhone-*.pdf`, sources `docs/GUIDE_UTILISATEUR*.md`.
Pas encore publiée sur Hermes.

## Durées en vert et suggestions sous le clavier — 12 novembre 2026

Durées de conversation (journal) et d'enregistrement (Audio) en vert ;
suggestions du composeur sous le bouton Appeler. Guide utilisateur **V3**
(transfert et aide, audios les plus longs) en FR/EN/ES. En service depuis le 12/11 à
12:43:41 Douala (release `20261112-guide-v3`).

## Fonctions d'équipe choisies par le superviseur — 11 novembre 2026

Le dock Équipe n'affiche que les fonctions activées dans Supervision →
Gestion → Téléphone des agents (en service depuis 14:45:25 Douala). La
supervision n'active par défaut que le transfert ; aide, consignes,
objections, rappels de groupe, objectifs, coaching et script restent masqués
jusqu'à activation (valeur par défaut publiée côté supervision séparément).
Guides FR/EN/ES : transfert et aide décrits comme conditionnels.
[Fonctionnement](TEAM_WORKSPACE.md).

## Équipe sous le clavier — 11 novembre 2026

En service depuis le 11 novembre à 13:56:17 Douala : plus de menu Équipe. Une
carte Équipe apparaît sous le clavier, et sous la carte d'appel pendant une
conversation, seulement si des fonctions de gestion sont activées : aide,
transfert vers un collègue choisi dans une liste, consignes, objections,
objectifs, évaluations et accès aux rappels de groupe. Badge des éléments à
consulter dans son en-tête. Bouton Effacer encadré, appui long pour tout
effacer. [Publication](OPERATIONS.md#équipe-sous-le-clavier--11-novembre-2026).

## Correctifs de l'espace Équipe — 11 novembre 2026

En service depuis le 11 novembre à 13:23:52 Douala : une action de l'espace
Équipe (consigne ou évaluation lue, rappel de groupe pris, terminé ou libéré)
met l'écran et le badge à jour immédiatement, même pendant le relevé
automatique. Double clic bloqué, pagination des rappels de groupe lisible par
les lecteurs d'écran. [Publication](OPERATIONS.md#correctifs-de-lespace-équipe--11-novembre-2026).

Depuis le 17 novembre 2026 (release `20261117-script-rappels`), la zone Rappels de groupe
de la page Rappels suit le style de la liste personnelle : recherche avec loupe,
onglets « À traiter / Terminés », lignes avec échéance, statut de prise en charge,
note et actions en icônes ; pagination affichée seulement au-delà d'une page.

## Recherche dans Audio — 9 novembre 2026

En service depuis le 9 novembre à 18:23:39 Douala : champ nom, numéro ou pays au-dessus des périodes,
effacement en un clic, recherche sur toute la période autorisée avant les pages
de 50. Attente de 300 ms après saisie, retour à la première page et réponses
obsolètes ignorées. La lecture continue pendant le filtrage. Les noms viennent
des contacts synchronisés ; un indicatif partagé peut couvrir plusieurs pays.
FR/EN/ES, démo et mobile vérifiés. [Publication](OPERATIONS.md#recherche-dans-audio--9-novembre-2026).

## Recherche du journal et lecteur audio — 9 novembre 2026

La recherche et les filtres de direction portent sur tout l'historique
disponible du poste, avec 50 résultats par page. Le lecteur d'enregistrement
reste en haut de la vue Audio pendant le défilement. Son bouton rond reprend
les vitesses de la supervision (×0,5, ×1,0, ×1,5 et ×2,0). La barre de lecture
prend la largeur disponible, sur sa propre ligne en affichage mobile.
[Publication](OPERATIONS.md#bouton-de-vitesse-du-lecteur--9-novembre-2026).

## Historique paginé du poste — 9 novembre 2026

Dans ApisnixPhone, le journal du poste et Audio parcourent les données
disponibles des trois derniers mois par pages de 50. Navigation numérotée
en bas à droite, dans les couleurs APISNIX. Audio propose « 3 derniers mois »
et demande uniquement les entrées avec fichier. Les cartes couvrent toujours
la journée du poste. [Publication et validation](OPERATIONS.md#historique-paginé-du-poste--9-novembre-2026).

## Statistiques quotidiennes du poste — 9 novembre 2026

Les cartes du journal « Tous les appels du poste » couvrent la journée
Africa/Douala du poste autorisé, indépendamment de la page de 50 appels.
La vue « Journal du téléphone » garde ses statistiques locales.
[Publication et validation](OPERATIONS.md#statistiques-quotidiennes-du-poste--9-novembre-2026).

## Motifs des refus SIP — 9 novembre 2026

ApisnixPhone en production reconnaît le refus explicite de limite d'appels
et les motifs opérateur documentés. Les statuts sans raison distinctive
gardent un message générique. [Publication et vérification](OPERATIONS.md#motifs-des-refus-sip--9-novembre-2026).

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
ou une mise en attente, ApisnixPhone affiche ce texte. Sur l’affichage ordinateur (écran ≥ 921 px ou choix Réglages),
depuis le 17 novembre 2026 (release `20261117-script-rappels`), il s'ouvre en grand panneau à
gauche du téléphone, par-dessus le journal ; « Fermer » le réduit en carte dans la
colonne du téléphone, « Afficher » le rouvre. Depuis le 18 novembre (release `20261118-script-reduit`), il
démarre réduit à chaque appel : l'agent l'ouvre avec « Afficher ». Sur
écran étroit et dans l'intégration sans zone principale, il reste au-dessus du
volume dans un panneau réductible et défilant. Un script par équipe, titre 120 caractères et texte
12 000 caractères maximum. Aperçu et sélection des postes côté supervision.
Les qualifications personnalisées se gèrent désormais dans Gestion → Qualifications.

294 tests, typage et lint réussis ; essai navigateur sur appel fictif et volume
accessible. En service **20261107-supervisor-management**, source `359c090`,
depuis **12:04:44 Douala** ; 270 fichiers conformes, page publique sans erreur.
Sauvegarde et retrait dans OPERATIONS. La conférence
VICIdial native utilise un build séparé et ne reçoit pas ce panneau.

## Alerte de connexion — 6 novembre 2026

Bandeau bas silencieux sur login et espace connecté, FR/EN/ES : trois mesures
> 400 ms pour avertir, trois < 350 ms pour masquer, minimum quatre secondes
entre première et troisième. Coupure confirmée en rouge, hors ligne immédiat.
RTT audio prioritaire, sonde HTTPS du PBX en repli ; aucune action sur les appels.
En service `20261106-connection-recovery350` depuis 13:20:58 Douala ; 270 fichiers
vérifiés et formulaire public chargé. Sauvegarde et retour dans OPERATIONS.
Qualifications, volume, données et manuels conservés.

## Qualifications du groupe — 5 novembre 2026

En service **20261105-qualifications** depuis 15:49:04 Douala. Le superviseur
ajoute ses options depuis Supervision SIP → Gestion → Qualifications. ApisnixPhone les récupère pour sa seule ligne après ouverture de la
session de données, chaque minute et au retour sur l'onglet. Fin d'appel et
journal du téléphone utilisent ce catalogue ; six options standard conservées,
24 personnalisées maximum par équipe. Les anciens tags restent lisibles.
Les qualifications sauvegardées sont maintenant visibles dans le journal et
le CSV de Supervision SIP pour les responsables autorisés ; notes et contacts
restent dans le profil privé. Rapprochement prudent, sans modifier le résultat
technique ni les qualifications VICIdial. Contrat et sauvegarde backend dans
le dépôt privé Gestion_CRM-APISNIX.

## Volume accessible pendant l’appel — 28 octobre 2026

Le volume d’écoute quitte le composant de numérotation pour rester dans le
panneau téléphone, y compris en sonnerie, conversation, attente, DTMF et fin
d’appel. Valeur, couleurs et commande audio existantes conservées. Typage/lint
et recette en démonstration ordinateur/mobile réussis (95 % conservé après
attente/reprise et raccrochage). En service `20261028-volume` depuis 18:03:49 Douala ; build live et contrôles
HTTPS/navigateur réussis. Détails et retour dans OPERATIONS.

## Réglages réorganisés — 27 octobre 2026

Deux colonnes indépendantes évitent les vides imposés par la hauteur Audio.
Une colonne sur mobile ; choix de densité retiré, espacement confortable unique.
Ancien champ de profil conservé sans effet pour compatibilité. 277 tests,
typage et lint réussis ; rendu ordinateur/mobile contrôlé en démonstration.
En service `20261027-reglages`, source `90701c6`, depuis 18:23:25 Douala.
Build live et contrôle HTTPS/navigateur réussis ; manuels inchangés.
Détail dans WEBPHONE_PLAN et OPERATIONS.


## Pays entrants France/Canada et crédit insuffisant — 26 octobre 2026

En service `20261026-pays-credit`, source `40cc59a`, depuis **10:52:01 Douala**.
Pour un entrant
sans indicatif : 9 chiffres → France, 10 avec zéro initial → France, 10 sans
zéro initial → Canada. Formats complets seulement ; extensions et indicatifs
explicites préservés. Règle métier provisoire limitée aux deux pays confirmés
par Franck ; numéros intacts et anciens appels recalculés à l’affichage.
Diagnostic `APX-CREDIT` pour les refus avec motif explicite de crédit/solde
insuffisant, en FR/EN/ES. Un 403 seul reste générique ; un 402 seul indique un
paiement requis. Limite : le motif doit parvenir au navigateur. Détails dans
ARCHITECTURE, WEBPHONE_PLAN et OPERATIONS ; manuels clients inchangés.

## Conférence VICIdial administrable — 23 octobre 2026

En production sur le PBX, activation volontaire par équipe dans Administration
→ ApisnixPhone API ; **aucune équipe cliente activée à la livraison**. La prochaine
connexion VICIdial reprend son poste WebRTC et ses droits, sans accès phone à
ressaisir ni autorisation d’origine commune à toutes les équipes. Le téléphone
natif est remplacé avant chargement. Appels clients et qualification restent natifs.
Manuel 138 s, automatique 63 s, mise en attente/reprise et pause serveur après
perte audio validés sur campagne isolée. Capture microphone navigateur ordinaire,
sans injection synthétique ; écoute humaine, transfert et supervision à recetter
sur le matériel et les campagnes clients. Détails : [VICIDIAL_PILOT](VICIDIAL_PILOT.md).
Build PBX dédié `npm run build:conference` ; Hermes reste inchangé. Guide technique
édition 1.2 avec captures ; manuels existants non modifiés.

## Première recette isolée VICIdial (historique) — 23 octobre 2026

[Pilote VICIdial](VICIDIAL_PILOT.md) : appel manuel de 65 s et automatique de
53 s qualifiés sur la même conférence réelle ; huit champs CRM affichés et
pause côté serveur après coupure audio. Source audio synthétique : micro physique,
transfert, écoute et prise en charge commerciale multiéquipes restent à valider.
Campagne isolée inactive et accès temporaires restaurés après les essais.
Frontend actif `20261023-conference-pilot`, backend `20261023-embed-api`.
SDK étendu avec `setContact` et mode conférence ; 266 tests frontend réussis.

## Documentation technique d’intégration client — 23 octobre 2026

[Guide et kit client](integration/README.md) : édition 1.2, fiche de huit champs,
contrat de corrélation, limites du mode conférence et captures séparées. Logo
APISNIX conservé. Les manuels existants ne sont pas remplacés par le guide technique.

## Intégration CRM par poste — 23 octobre 2026

**En service `20261023-embed-api` depuis 13:53:43 Douala.** Téléphone
intégrable, SDK navigateur et nom **ApisnixPhone API**. L’administrateur gère
les domaines HTTPS et équipes clientes dans Supervision → Administration →
Intégrations CRM : autoriser, modifier, suspendre et copier le code. Aucun
CRM client autorisé automatiquement. Vérification équipe/phone avant SIP,
session de 8 h en mémoire indépendante des cookies tiers, profil/journal/audio/
TURN limités à la ligne, CSP dynamique seulement sur `/embed`. Le CRM reçoit
les événements documentés ; aucun historique complet ou secret exporté.
Le mode autonome reste **ApisnixPhone Web**, cookie Strict inchangé.
[Contrat et limites](WEBPHONE_EMBED.md), publication/retour dans OPERATIONS.
258 tests frontend, typage/lint/build live ; 226 tests sur la release backend.
Manuels inchangés. Les essais HTTPS de la release sont consignés dans OPERATIONS.


## Badge du Journal alimenté par le serveur — 22 octobre 2026

**En service `20261022-badge-manques`, source `2ea29c4`, depuis 16:45:45 Douala.**
Les appels manqués récupérés à la connexion alimentent le
badge rouge de Journal sur ordinateur/mobile et le titre de l’onglet. Chargement
partagé avec le Journal, actif sur toutes les vues et relancé à la reconnexion.
Lecture acquittée seulement par une action explicite, jamais par le chargement
initial ni un échec réseau. Repère conservé dans le profil de la ligne, sans
addition des historiques serveur et local. Rappels toujours signalés séparément.
236 tests, typage/lint/build live ; rendu mobile et acquittement contrôlés en
démonstration. Sauvegarde et empreintes HTTPS vérifiées, retour dans OPERATIONS.
Architecture et plan alignés, manuels inchangés.


## Résultats des groupes de sonnerie dans le Journal — 16 novembre 2026

Publié en `20261116-groupes-sonnerie` (source `a16c00c`) le 16 novembre à
10:35:33 Douala ; inclus dans `20261117-script-rappels` puis dans la release active
**`20261118-script-reduit`** (source `2223e9f`, 18 novembre à 14:27:20 Douala).
« Tous les appels du poste » affiche « Répondu par un collègue » et « Appel de
groupe sans réponse » (FR/EN/ES) pour les issues serveur `ANSWERED_ELSEWHERE` et
`GROUP_UNATTRIBUTED`, en neutre, sans les compter comme manqués. Détail :
[ARCHITECTURE](ARCHITECTURE.md#journal-des-appels-reçus-hors-connexion).

## Appels reçus hors connexion — 22 octobre 2026

**En service `20261022-offline-missed`, source `402f04f`, depuis le 22 octobre
à 16:32:00 Douala.** Journal serveur à la reconnexion, entrants sans
réponse classés « Manqué », y compris indisponibilité, annulation et occupation.
La collecte du dépôt privé complète les tentatives vers les postes connus pour
lesquelles Asterisk n’a créé aucun canal destinataire, sans doubler les appels
réellement observés. Pas de reprise des anciennes tentatives absentes de la base.
Architecture et plan alignés ; 230 tests frontend, typage, lint et build live
réussis. 211 tests sur le backend publié et essai réel sur poste expérimental
hors ligne : une entrée entrante sans réponse, sans doublon. Sauvegardes et
retour dans OPERATIONS. Pas de migration ; manuels clients inchangés.

## Couleurs du détail d’appel — 22 octobre 2026

**En service `20261022-couleurs-detail`, source `3978b5a`, depuis le 22 octobre
à 13:52:06 Douala.** Issue en pastille : répondu vert, annulé et
autres échecs rouges, sans réponse/occupé jaune ambré, inconnu neutre. Accents
discrets sur numéro/date/durée. 229 tests, typage, lint, build live et rendu clair/sombre
à 375 px et sur ordinateur contrôlés ; données et manuels inchangés.
Sauvegarde, preuve HTTPS et retour dans OPERATIONS.

## Date, heure et calendrier dans la barre du haut — 30 novembre 2026

Entre la recherche et l’état de la ligne : date et heure de l’appareil, comme
l’écran agent (longue avec secondes, courte, ou icône seule selon la place). Un
clic ouvre le mois ; un point jaune marque les jours avec rappels personnels à
faire, rouge si l’un est en retard ; le jour choisi liste heure, nom, numéro et
note. « Nouveau rappel » : date, heure, numéro, nom et note saisis par l’agent,
personnel ou groupe si l’équipe l’a (`CallbackForm`) ; modification et
suppression des rappels personnels. Les rappels de groupe ne figurent pas dans
le calendrier : après enregistrement, la page Rappels s’ouvre. Un rappel reporté
ou modifié est annoncé à sa nouvelle heure.

## Rappels urgents en rouge et calendrier allégé — 27 novembre 2026

Un rappel dû dans 5 minutes ou moins, ou déjà en retard, a son bouton d’appel
entouré d’un contour rouge qui clignote ; le bouton reste vert, un bouton rouge
évoquant « raccrocher » (`isUrgentCallback`, `CALLBACK_URGENT_MS`) :
carte « Rappels » sous le clavier, page Rappels et rappels de groupe. Sans
animation si le système demande moins de mouvement (contour rouge fixe). Le
planificateur est réduit depuis le 11 décembre (release `20261211-nouveau-rappel`) : choix
rapides, un champ date, un champ heure, le motif — plus de grille du mois. La
page Rappels porte un bouton « Nouveau rappel » qui ouvre le formulaire du
calendrier de la barre du haut. Le planificateur se ferme par une croix en haut à droite
(rouge au survol) ; le lien « Annuler » du bas a disparu. Sur la page Rappels,
quand la liste fait moins de 960 px, les boutons passent sous le nom : l’heure
et « En retard » ne sont plus coupés. L’onglet Audio n’a plus de bouton « Fermer l’accès » :
l’accès se referme avec « Se déconnecter ».

## Planification des rappels plus lisible — 22 octobre 2026

**En service `20261022-planification`, source `dadcb14`, depuis le 22 octobre
à 13:22:32 Douala.** Le formulaire
partagé affiche un calendrier mensuel, un choix séparé des heures/minutes et
un récapitulatif avant « Planifier le rappel ». Les raccourcis sélectionnent un
créneau sans enregistrer immédiatement ; le motif peut être saisi avant validation.
Heure locale de l’appareil indiquée, jours passés désactivés et heure future
revérifiée à la confirmation. Textes FR/EN/ES. Contrôles : 229 tests, typage,
lint, build live isolé ; parcours dans le navigateur intégré à 375 et 1366 px,
thèmes sombre et clair, rappel fictif enregistré avec date/heure et motif exacts.
Publication et retour dans OPERATIONS. Pas de migration ni de changement SIP ;
manuels clients inchangés.

## Son de ligne coupée distinct — 20 octobre 2026

**En service `20261020-son-coupure`, source `d70ceaa`, depuis 13:37:57
Douala.** Quand la ligne se coupe, trois bips courts descendants (onde
triangle, ~0,55 s) façon batterie faible remplacent les deux notes de cloche,
trop proches du carillon de ligne prête, qui reste inchangé. Contient aussi
l’icône de sortie audio et le pilote double appel ci-dessous.

## Sortie audio en appel réduite à une icône — 20 octobre 2026

**Publié dans `20261020-sortie-icone`, source `2609686`, à 12:23:34
Douala ; repris par `20261020-son-coupure`.** Sur la carte d’appel, le choix Casque / sortie devient une icône
casque dans l’en-tête : menu des sorties réelles avec coche et Actualiser les
sorties. Page Audio inchangée. Contient tout le pilote double appel ci-dessous
(même liste `VITE_CALL_WAITING_LINES` au build). 227 tests, typage, lint,
build isolé. Liste à plusieurs sorties à observer sur une vraie ligne.

## Double appel : pilote par compte — 16 octobre 2026

**Publié dans `20261016-double-appel-pilote`, source `a689351`, le 16 octobre à
14:18:34 Douala ; repris par `20261020-sortie-icone`.** Pilote limité au compte autorisé, sans généralisation. Attente confirmée
avant réponse au second entrant, bascule, sorties et pistes indépendantes, retour
automatique à l’appel restant, deux journaux distincts. Le build autorise seulement
la liste explicite `VITE_CALL_WAITING_LINES`, vide par défaut. Autres lignes :
protection à une session conservée. 227 tests, typage, lint, build isolé ;
SIP.js/WebRTC natif local et deux appels internes synthétiques avec le vrai PBX
réussis (bascule dans les deux sens, limite de deux, reprise après raccrochage).
Validation physique iPhone encore à faire. [Architecture, tests et limites](DOUBLE_APPEL_PILOTE.md).

## Protection contre un deuxième appel entrant — 16 octobre 2026

**Socle à une session `20261016-protection-appel`, source `99bd261`, depuis 13:48:58 Douala.** Un nouvel INVITE reçu pendant
un appel est refusé en **486 Busy Here avant son admission dans SessionManager**.
Le contrôleur confirme aussi la disponibilité pendant la préparation média
sortante (avant création d’une session), la terminaison et les changements
de connexion. La session déjà présente, ses commandes et sa chaîne audio ne
sont pas remplacées ; une erreur du refus ne déclenche pas la fin du premier
appel. La réception redevient possible une fois la ligne libérée, même si la
fiche de fin d’appel reste affichée. Pas de sonnerie ni notification du refus
ajoutée dans ce socle. Exception contrôlée : le pilote double appel décrit ci-dessus.

Cinq tests ciblés utilisant le vrai SIP.js et un transport local : INVITE/486,
conservation du premier appel et réception après fin, états actif/en attente
simulés, préparation sortante, refus échoué, ancienne connexion. Les quatre
premiers cas ont échoué sur la version précédente ; le cinquième complète la
protection des connexions retirées. Ces tests ne sont pas une conversation
audio réelle. Manuels clients inchangés.


## Sortie audio accessible pendant l’appel — 16 octobre 2026

**En service `20261016-sortie-audio`, source `fcc737a`, depuis 13:37:43 Douala.** Le sélecteur des sorties réelles
est partagé entre Audio et la carte d’appel (conversation ou attente). Liste
actualisée aux changements de phase, de périphérique et au retour visible,
avec actualisation manuelle. Le libellé de la sortie système fourni par le
navigateur est conservé ; les autres sorties sans libellé ont un nom neutre.
Aucune route écouteur/haut-parleur inventée, aucun contournement iOS ni
modification du traitement sonore. Le navigateur et le système déterminent
les sorties disponibles : la bascule effective sur iPhone reste à tester.
Textes FR/EN/ES, manuels clients inchangés. Contrôles : 201 tests, typage,
lint et build ; affichage en appel simulé dans le navigateur intégré.


## Drapeaux du Journal sur mobile — 16 octobre 2026

**En service `20261016-drapeaux-mobile`, source `273fe65`, depuis le
16 octobre 2026 à 12:46:06 Douala.** En largeur réduite, les drapeaux des
pays connus sont affichés dans la ligne secondaire sous l'identité, au lieu
de disparaître avec la colonne pays. Libellés, détection du pays, numéros
composés et qualifications conservés. Vérifié à 375/390 px, clair et sombre,
et à 1366 px (un seul drapeau visible par ligne), sans débordement ; 201 tests,
typage et lint réussis. Plan aligné, manuels clients inchangés. Publication
et retour vers `20261016-journal-lisible` dans OPERATIONS.

## Guides actualisés sur demande — 16 octobre 2026

Les trois guides clients sont reconstruits (huit pages chacun), avec couverture
verte, journal au halo vert sans annonces, détail d'appel, rappels, audio et
apparence recadrés. Sources des captures et vérifications dans
[guide/README.md](guide/README.md). Cela complète les mises à jour visuelles
ci-dessous, qui avaient laissé les manuels inchangés. Aucun changement du
téléphone ni déploiement de l'application pour cette intervention.

## Qualifications lisibles dans un Journal étroit — 16 octobre 2026

**En service `20261016-journal-lisible`, source `3f62d61`, depuis le 16 octobre
2026 à 10:23:30 Douala.** Les qualifications passent sous
l'identité selon la largeur disponible dans le Journal ; elles ne sont plus
coupées ni masquées sur mobile. CSS uniquement, sans changement des données
ou des appels. Vérifié dans le navigateur intégré à 375, 1024, 1240, 1366,
1440 et 1920 px, en clair et sombre, avec une ou deux qualifications ; aucun
débordement des lignes contrôlées. 201 tests, typage et lint réussis. Plan
aligné, manuels clients inchangés. La release inclut aussi la carte verte
ci-dessous ; publication et retour vers `20261016-halos-verts` dans OPERATIONS.

## Carte du temps en conversation verte — 16 octobre 2026

**En service dans `20261016-journal-lisible`.** Le dégradé, le contour et l'horloge de la carte
« Temps en conversation » passent du jaune au vert. Rendu contrôlé en démo
locale dans le navigateur intégré, en clair et en sombre ; build et typage
réussis. Règle visuelle alignée dans `WEBPHONE_PLAN.md`. Manuels inchangés.

## Le vert d'ApisnixPhone dans toute l'application — 16 octobre 2026

**Dans le code, non publié.** Sur demande de Franck, le vert de l'écran de
connexion devient la couleur d'action de l'application : jetons `--green` dans
`tokens.css`, boutons principaux à texte et liseré verts, survols, menu actif,
sous-titre de la marque, libellés en capitales, anneaux de focus, interrupteurs,
halo de la carte d'appel, dégradés d'Appeler et Accepter ; le bleu reste la
marque et le jaune la signature (règle dans `WEBPHONE_PLAN.md` § 5). Depuis
le même jour, plus aucun halo jaune : anneau de l'avatar, lueur de la carte
d'appel, anneau du logo de connexion et du bouton Téléphone compact sont verts.
**Release `20261016-halos-verts` en service le 16 octobre 2026,
de 10:10:48 à 10:23:30 Douala, remplacée par `20261016-journal-lisible`** (source `b16f738`, 267 fichiers, archive SHA-256
`e19f0215cc4b6fa27ab784317524346ea960e53b9d580486fa023ebd5c911dd8`, preuves
dans `.work/releases/20261016-halos-verts/`) ; vérifications et retour dans
`OPERATIONS.md`, `20261016-vert-boutons` est la cible de retour. Vérifié
dans le navigateur intégré en démonstration (connexion, Journal, Contacts,
Réglages, appel entrant, en cours, fin d'appel ; clair et sombre). 201 tests,
typage et lint réussis. **Captures refaites à la demande de Franck** : guide
FR/EN/ES (`docs/guide/`) et les trois PDF reconstruits ; série haute résolution
pour le site dans `docs/site-captures/` (script : `GUIDE_SCALE`, `GUIDE_OUT`).
Les manuels de la gestion qui copient `02-journal`, `09-appel-entrant` et
`06-muet-attente` sont à rafraîchir depuis ces fichiers. **Release
`20261016-vert-boutons` en service du 16 octobre 2026, 09:56:55, au 16 octobre 10:10:48 Douala, remplacée par `20261016-halos-verts`** (source `29c6400`, 267 fichiers,
archive SHA-256
`fdd0e6b4137c1d4208aad53056524102ebc0bd11af6125160defd9d5499be5f4`,
preuves dans `.work/releases/20261016-vert-boutons/`) ; elle porte aussi les
boutons « supervision » et remplace `20261015-boutons-supervision`, jamais
publiée. Publiée sur Hermes avec l'accord explicite de Franck, empreintes HTTPS
conformes depuis Hermes et depuis le Mac ; procédure et retour ciblé vers
`20261016-connexion-verte` dans `OPERATIONS.md`.

## Écran de connexion vert — 16 octobre 2026

**En service depuis le 16 octobre 2026, 09:14:59 Douala.** L'écran de connexion (et la page
`/lien`) porte la couleur propre d'ApisnixPhone dans la famille APISNIX : vert
(`#10b981`, `#059669`, `#34d399`), trois halos qui dérivent lentement en
arrière-plan, carte de connexion en verre, bouton épuré et bombé à texte vert
foncé, thème sombre assorti ; règle dans `WEBPHONE_PLAN.md` § 5. Seule
`webphone/src/styles/app.css` change. Vérifié dans le navigateur intégré en
démonstration à 1366 et 375 px, thèmes clair et sombre, sans erreur console ;
201 tests, typage et lint réussis. Captures de connexion des trois guides
refaites sur l'écran vert par la session Manuels (`17afd31`).
**Release `20261016-connexion-verte` en service** (source `0235a64`,
267 fichiers, archive SHA-256 `6c9669542228fe61914347849272ea660b5ab756e72328307999fed539d1cf29`,
preuves dans `.work/releases/20261016-connexion-verte/`), publiée sur Hermes à
09:14:59 Douala avec l'accord de Franck ; vérifications et retour dans
`OPERATIONS.md`. `20261014-early-media-fix` est la cible de retour ;
`20261015-boutons-supervision`, jamais publiée, est contenue dans celle-ci.
Remplacée en service par `20261016-vert-boutons` à 09:56:55.

## Boutons importants au style de la supervision — 15 octobre 2026

**Dans le code, non publié.** Les boutons principaux, secondaires, la
déconnexion et les commandes de la carte d'appel suivent la recette des cartes
d'agents du temps réel (surface blanche posée, liseré, texte encré, icône
devant, rayon 12 px, ombre douce) ; règle dans `WEBPHONE_PLAN.md` § 5. Seule la
feuille `webphone/src/styles/app.css` change. Vérifié dans le navigateur
intégré en démonstration : connexion, Journal, Contacts, Réglages, appel
simulé entrant puis fin d'appel, thèmes clair et sombre. 201 tests, typage et
lint réussis. Manuels et captures non touchés. **Release
`20261015-boutons-supervision` préparée, jamais publiée, remplacée par
`20261016-vert-boutons`** (source `828c2f0`,
267 fichiers, archive SHA-256
`535dc9ec50c282d0fab5a77e19b9f389edbcfce4077cb8f89884865ef3cbaa0a`,
preuves dans `.work/releases/20261015-boutons-supervision/`) ; la publication
sur Hermes reste à lancer par Franck, procédure et retour dans `OPERATIONS.md`.
`20261014-early-media-fix` reste la release en service.

## Correction du chargement média et de la tonalité — 14 octobre 2026

**En service `20261014-early-media-fix`, source `ab1effc`, à 17:33:00 Douala.** Le client natif
charge désormais les réglages média et envoie les bilans sans erreur de contexte
`fetch`. La tonalité locale cesse aussi lorsque la piste distante était déjà
non muette avant le branchement de son écouteur. 201 tests, typage et lint
réussis ; test GET/POST avec le client réel et données fictives dans le navigateur.
Les trois nouveaux cas échouaient avant correction. Build live isolé et empreintes
HTTPS contrôlés. Rappel réel : Franck confirme le son immédiat puis précise un
écho très faible acceptable, avec micro coupé via le bouton du téléphone lors
de ses essais. Aucun défaut de double sortie confirmé, annulation d'écho conservée.
Un bilan média est désormais reçu sur un essai ultérieur de la même ligne.
**Early media avant décroché encore à valider** : les mesures de 17:37
restaient après réponse parce que la route PBX forçait une sonnerie sans SDP
anticipé (`Dial` option `r`). Depuis 19:34:45, cette route exécute un `Progress()`
pour le seul peer Fcadyn014 avant le `Dial` (dépôt privé : outil, sauvegarde,
retour). Prochain appel de 014 attendu avec son bilan média ; validation Android
et coupures longues encore à vérifier ; voir le rapport privé pour les essais.

## Early media choisi par le serveur — 14 octobre 2026

**En service `20261014-early-media`, source `d83fd71`, à 17:07:00 Douala**
(publication lancée par Franck, contrôles et retour dans OPERATIONS). Pour une ligne où
le serveur le demande, le client applique la réponse SDP du 183 et négocie
ICE/DTLS pendant la sonnerie au lieu d'après le décroché ; il accepte aussi
une ligne pilotée sans serveur TURN (chemin direct seul). La sonnerie locale
reste jouée jusqu'à la disponibilité de la piste distante, puis s'efface devant
elle ; un réglage de volume pendant la sonnerie ne la relance pas. Lignes sans
pilote : comportement inchangé. 198 tests, typage, lint et build réussis.
Côté serveur, Fcadyn014 est réglée en chemin direct + early media ; l'effet sur
une conversation Android reste à mesurer avec les rapports média, puis à
comparer avec le relais TURN. Manuels clients inchangés.

## Aide en cas d'échec de connexion — 14 octobre 2026

**En service `20261014-refresh-help`, source `11832f5`, à 15:56:55 Douala.**

Le message « Connexion au serveur impossible » conseille désormais de vérifier
le réseau puis, si Internet fonctionne à nouveau, d'actualiser la page et
réessayer : l'ancienne liaison peut rester bloquée. Texte aligné en français,
anglais et espagnol. Aucun changement des tentatives SIP, identifiants,
reconnexions, appels ou manuels clients. Publication et retour dans OPERATIONS.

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


## Annonces APISNIX dans le téléphone web — 13 octobre 2026

**En service `20261013-annonces`, source `1b7c03c`, 17:44:22 Douala.**
Les annonces rédigées dans l'administration du PBX (informations, astuces, factures, mises à jour, alertes) s'affichent en
cartes en tête du Journal et de ses onglets, sans toucher au panneau d'appel.
Lecture directe de la page publique du PBX
`https://apisnix-crm.com/agc/apisnix/annonces.json.php?cible=telephone`, une
seule fois à l'ouverture de l'espace, choix de Franck ; une annonce publiée
ensuite apparaît à la connexion suivante. Un échec réseau est silencieux. La croix masque
l'annonce pour ce navigateur (`localStorage`, même clé que l'écran agent et la
supervision) ; une annonce modifiée réapparaît ; une alerte ne se masque pas.
Dix annonces au plus, texte toujours affiché comme du texte, liens http(s)
seulement, ouverts dans un nouvel onglet. Libellés FR/EN/ES. La démonstration
montre deux cartes fictives sans réseau.

160 tests dont 12 nouveaux, typage et lint réussis ; démo contrôlée dans le
navigateur intégré en thèmes sombre et clair, à 375 px, masquage conservé
après reconnexion ; les deux annonces réelles du jour sont lues et parsées.
Publication HTTPS vérifiée, page publiée chargée sans erreur console, flux du
PBX lisible depuis l'origine publiée sous la CSP en service ; détails et
retour dans OPERATIONS. Non vérifié : les cartes elles-mêmes sur un compte
client (aucune connexion client effectuée). Manuels clients inchangés.

## Changement de réseau et reprise manuelle — 13 octobre 2026

**En service `20261013-network-reconnect`, source `f20ef8d`, 15:06:29 Douala.**
Inclut la correction des numéros opérateur `633` publiée en parallèle. Après 10 s de reprise
infructueuse, le bandeau commun propose **Se reconnecter**, sans déconnexion,
sans rechargement du profil et sans ressaisie des identifiants. Clics espacés
de 10 s ; bouton absent pendant un appel. Les essais automatiques utilisent
1, 2, 4, 8 puis 15 s maximum entre tentatives (hors durée des requêtes).
Une consultation PBX sans réponse utile après 8 s déclenche une connexion
neuve, même si l'ancienne socket paraît ouverte. Identité de contact conservée
en mémoire et garde de propriété maintenu : un autre appareil n'est pas repris
implicitement, une réponse inconnue ne permet pas d'enregistrer la ligne.
Événements de changement réseau écoutés quand le navigateur les fournit.

146 tests après intégration, typage, lint et build live isolé réussis.
HTTPS/empreintes et formulaire live contrôlés ; détails dans OPERATIONS. Navigateur intégré, scénario fictif : bandeau,
format mobile, clic désactivé pendant la tentative, retour au même espace.
Aucun test audio réel ni reproduction sur le réseau mobile du client ; onglets
gelés/fermés toujours hors garantie. Manuels clients inchangés.


## Journal, pays et rappels 633 — 13 octobre 2026

**En service `20261013-carrier-633`, 14:59:08 Douala**, pour tous les clients.
Le format exact `633` + neuf chiffres nationaux (premier 1–9), avec variantes
`+`/`00` et séparateurs visuels, est traité comme un numéro français `33…`.
Pays, journal, audio et rappels partagent la même normalisation. Les anciens
profils sont corrigés au chargement, sans perte des notes, tags, dates et IDs.
Le backend Hermes normalise également les entrées et les sauvegardes ;
628 appels centraux et deux appels d'un profil ont été corrigés. Aucun rappel
planifié stocké concerné. Le PBX conserve le 633 demandé par l'opérateur.

138 tests, typage, lint et build live réussis ; démo dans le navigateur intégré
(saisie 633, France, journal et rappel 33) et page live sans erreur console.
Actualiser hors appel ; aucun appel extérieur/audio réel testé. Déploiement,
sauvegardes et retour dans [OPERATIONS.md](OPERATIONS.md). Manuels inchangés.

## Reprise de connexion du téléphone web — 12 octobre 2026

**En service `20261012-connection-recovery`, source `0cfddbd`,
12 octobre à 14:19:10 Douala.** Publication HTTPS et formulaire vérifiés ;
les onglets déjà ouverts chargent la correction après actualisation hors appel.
Après une première connexion acceptée, les pertes de transport sont reprises
avec délais progressifs de 1 à 60 s, sans l'ancien abandon à 18 s. Contrôle
hors appel toutes les 45 s et au retour visible/événement online/resume : un
REGISTER de consultation distingue notre contact, un autre appareil, une
liaison absente et une réponse inconnue. Une liaison explicitement absente
est réenregistrée ; une réponse inconnue n'autorise pas à reprendre la ligne.
Refus définitif d'accès et déconnexion volontaire arrêtent les reprises.

L'enregistrement demandé dure 300 s, renouvelé à 50 % de l'expiration acceptée.
Transport WSS maintenu par double CRLF toutes les 24–30 s (SIP.js 0.21.2).
Le contrôleur pilote la reprise ; les tentatives propres à SessionManager sont
désactivées. Son garde d'enregistrement protège les reprises contre une ligne
ouverte ailleurs. Pas de rappel ni restauration automatique d'un appel coupé,
aucune reconnexion imposée pendant une conversation ni mot de passe persisté.

135 tests, dont essais avec SIP.js réel et réseau fictif : expiration du
contact sur socket ouvert, panne de 90 s, reprise, autre appareil, keep-alive,
renouvellement, réponses retardées pendant un appel et refus d'accès. Typage,
lint et build live validés. Cela ne prouve pas encore le résultat sur les
appareils clients ni leur audio. Aucun navigateur ne garantit l'exécution
pendant un gel système ou la fermeture de la page. Manuels inchangés.


## Volume coloré, blocs Audio et logo mobile — 8 octobre 2026

Demandes de Franck. **En service `20261008-volume-ampli`, source `aa1cfd9`,
22:29:44 Douala**, après `20261008-audio-blocs` (22:11:43, source `33be5fa`)
par-dessus `20261008-compteur-echecs`. **Volume d’écoute** : barre et icône du
haut-parleur colorées selon le niveau — rouge sous 40 %, orange de 40 à 69 %, vert
de 70 à 119 %, marron de 120 à 150 %, noir au-delà (risques de l’amplification) —
sous le pavé comme dans Réglages, avec l’indication en mots.
**Réglages → Audio** en trois blocs encadrés : Micro (autorisation, périphérique,
sensibilité, test, écho, bruit), Écoute (casque/sortie, volume), Sonnerie et sons.
**Téléphone et tablette** : le monogramme signe l’en-tête du composeur, au-dessus du
pavé. FR/EN/ES alignés ; typage, lint, 120 tests et build réussis ; vérifié dans le
navigateur intégré (démo) en clair et sombre, bureau, tablette et téléphone.
Manuels, captures et PDF inchangés.

## Compteur avant blocage de site — 8 octobre 2026

**En service `20261008-compteur-echecs`, source `ab77c88`, 11:19 Douala.** Après un
refus d'identifiants, le refus seul s'affiche jusqu'au cinquième échec compté par
le PBX, puis « Encore N échecs avant un blocage de X » d'après la page d'état
appelée avec `?echecs=1`. Les fonctions de `20261008-tabs-sound` sont incluses.
117 tests. Détails dans [OPERATIONS.md](OPERATIONS.md).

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

**En service `20261008-login-independent`, source `2a3c22e`, 10:26:43 Douala.**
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

## Messages de sauvegarde — 7 octobre 2026

**Frontend en service : `20261007-messages-reglages`, 13:58:13 Douala.**
L’état de sauvegarde et Réessayer restent uniquement dans Réglages → Données ;
le bandeau global est supprimé. Le message d’autre onglet demande d’actualiser
la page, en FR/EN/ES. Backend `20261007-line-controls` inchangé. Guides, captures
et PDF inchangés sur demande de Franck. Validation et retour dans OPERATIONS.

## Conservation et nouvelle attribution — 7 octobre 2026

**En service : `20261007-line-controls`, 13:31:06 Douala.**
Réglages : **Conserver mes données sur APISNIX**, activé par défaut ; désactiver
retire le profil sauvegardé et passe en mémoire pour la session. **Supprimer mes
données** efface contacts/notes/rappels/journal observé, garde les réglages.
Conditions FR/EN/ES : continuité non garantie après non-renouvellement/résiliation.
La supervision fournit la nouvelle attribution avec remise à zéro et fermeture
des sessions, borne journal/audio/export à 30 jours et au début d’attribution,
et permet à l’administrateur de couper un appel précis. Pas de référentiel CRM
supplémentaire. Import local automatique arrêté pour prévenir une restauration
ancienne. Le login dépend encore du service HTTP. Publication dans OPERATIONS.
Les sections suivantes sont les constats des versions antérieures.

## Audit de propriété des profils — 7 octobre 2026, correctif en attente

Le profil persistant actuellement lié à l'ID du poste n'isole pas deux clients
successifs lors d'une réutilisation. Le filtre habituel journal/audio sur 30 jours
n'est pas imposé par l'API ; les appels observés du profil restent bornés à 90 jours.
Le login dépend du chargement HTTP : une panne peut fermer un SIP déjà validé.
Risques reproduits sur bases fictives ; aucune exposition réelle établie par le
contrôle de production en lecture seule. Aucun nouveau déploiement effectué.
Recommandation à appliquer après décision : propriétaire et période d'attribution,
30 jours côté serveur sans purge d'archives, SIP indépendant des données.
Détails/procédure dans le dépôt privé, `docs/AUDIT_PROPRIETE_WEBPHONE_20261007.md`.

## Données du téléphone sur le serveur — 7 octobre 2026

**En service : `20261007-server-data`**, publiée sur Hermes à 12:18:52 Douala.
Contacts, notes/tags, rappels, journal du téléphone et réglages suivent la ligne
sur le serveur. Conservation automatique ; l'option « Conserver sur cet appareil »
et son effacement global retirés. Données IndexedDB existantes reprises une fois,
source conservée. Casque et permissions restent propres à l'appareil. Phrase
« Le + est adapté au format de la ligne… » retirée du pavé, numéro composé inchangé.

101 tests téléphone, typage, lint et build live ; 163 tests backend. Sauvegarde
SQLite cohérente et migration additive sur Hermes, HTTPS/empreintes servis et
collecteurs frais contrôlés. Aucun changement PBX, compte, groupe, DNS ou Caddy.
Guides FR/EN/ES, captures et PDF huit pages mis à jour. Aucun appel réel ni
changement d'appareil client testé pendant l'intervention ; le parcours de
restauration et les échecs sont couverts en tests. Chargement serveur requis au
login ; modifications non confirmées susceptibles d'être perdues si le navigateur
est tué. Détails et retour dans [OPERATIONS.md](OPERATIONS.md).

## Blocage du site affiché avec compte à rebours — 7 octobre 2026

**En service : `20261007-messages-courts`**, source `3c91e14`, 01:22 Douala (avertissement raccourci ; `20261007-blocage-site` à 00:58) : quand
le PBX refuse la connexion WSS, le webphone lit la page d'état du serveur web
du PBX et, si le site est bloqué, affiche « Téléphone bloqué » avec le temps
restant seconde par seconde, puis « Blocage levé ». Un refus d'identifiants
prévient qu'après dix refus en dix minutes le téléphone est bloqué pour le site pendant un moment.
Nouvel état `blocked`, `blockedUntil` dans l'instantané, `statusUrl` dans la
configuration (défaut sur le domaine SIP, `VITE_BLOCK_STATUS_URL` pour
changer). CSP Caddy élargie à `https://apisnix-crm.com`. 95 tests, typage,
lint et build live réussis ; `fetch` vérifié depuis la page réelle, compte à
rebours non provoqué en production. Détails dans [OPERATIONS.md](OPERATIONS.md).

## Départ de page et appels abandonnés — 6 octobre 2026

**En service : `20261006-call-lifecycle`**, source `bd386ae`, 23:40 Douala : le contrôleur global demande
le raccrochage lors de `pagehide`, après l’avertissement natif `beforeunload`.
Annuler le départ, changer de rubrique ou masquer l’onglet ne coupe pas l’appel.
Un retour depuis le cache de navigation recharge une session propre. Une perte
WSS demande aussi la terminaison de la session avant de perdre sa référence,
y compris une fermeture propre du transport ; aucun rappel automatique.

La remise du BYE/CANCEL reste une tentative : un navigateur tué ou une coupure
réseau exige aussi un garde-fou PBX, suivi dans le dépôt privé. Le code 480
n’accuse plus systématiquement le correspondant. 92 tests, typage, lint et
build live réussis. Les guides conseillent de raccrocher avant de quitter ;
leurs illustrations de navigation ne changent pas. Trois PDF huit pages relus.
Navigation réelle : appel interne libéré puis reconnexion réussie. Fermeture
forcée non garantie ; session timers serveur essayés puis retirés. Détails dans
[OPERATIONS.md](OPERATIONS.md).


## Numéros entrants et tonalités — 6 octobre 2026

**Version précédente : 20261006-incoming-identity**, source `6383a37`, publié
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


## Appeler ferme la carte de fin d'appel — 6 octobre 2026

**En service : 20261006-call-closes-wrapup**, source 0141698, le 6 octobre
à 17:00 Douala. Lancer un appel depuis le Journal, les Contacts, les Rappels ou la
palette alors qu'un appel terminé attend « Terminer » ferme la carte et passe
l'appel. Un appel en cours (sonnerie, conversation, attente) garde le refus
« Un appel est déjà en cours ». 81 tests, build live, HTTPS et navigateur vérifiés.
[Publication et retour](OPERATIONS.md#appeler-ferme-la-carte-de-fin-dappel--publié-le-6-octobre-2026).

## Poste connecté dans les Réglages — 6 octobre 2026

Release précédente `20261006-settings-identity`, source d7bc5c6, le 6 octobre
à 15:31 Douala, conservée pour retour. Les Réglages commencent par une carte « Poste connecté » : identifiant de la
ligne, serveur et pastille d'état, lisible sur téléphone où la barre latérale
masque le compte. Une capture de cet écran suffit au support pour identifier le
poste. La rubrique Compte indique aussi le serveur. Guide et captures à jour
dans les trois langues. 81 tests, build live, HTTPS et navigateur vérifiés.
[Publication et retour](OPERATIONS.md#poste-connecté-dans-les-réglages--publié-le-6-octobre-2026).

## Récupération de l’affichage — 6 octobre 2026

Release précédente `20261006-display-recovery`, source 4b671aa, le 6 octobre
à 15:17 Douala, conservée pour retour. 81 tests ; build live, HTTPS et formulaire manuel vérifiés.
Erreurs de rendu isolées par rubrique, écran de secours général et accès
`?connexion=manuelle` sans reconnexion automatique ni effacement de données.
Marqueur de récupération par onglet ; erreurs d’initialisation affichées au
formulaire. Cause du blocage Chrome initial non établie ; navigation privée
fonctionnelle confirmée par Franck. [Fonctionnement, limites et publication](OPERATIONS.md#récupération-de-laffichage--6-octobre-2026).


## Audio sur 30 jours et formats des numéros — 6 octobre 2026

Version précédente **20261006-audio-numbers**, source 2ff280d, retour dans
OPERATIONS : `month` couvre aujourd’hui
et les 29 jours précédents, selon le calendrier local (passages de mois/année).
L’API existante accepte 93 jours ; pas de changement du service ou de ses droits.
Les limites serveur restent actives, avec avertissement si la liste est tronquée.
Le `+` initial est adapté au PBX : +33 → 0033, autres indicatifs → chiffres sans +.
La saisie originale est conservée, la cible composée reste visible ; pas d’ajout
automatique d’un préfixe carrier. Les contacts/rappels comparent les deux formats.

Pour les entrants seulement, neuf chiffres valides comme numéro national
français une fois préfixés par 0 reçoivent France ; le numéro brut reste intact.
C’est une hypothèse du plan national PBX, pas une géolocalisation universelle.
Les numéros internationaux explicites et les numéros canadiens complets gardent
leur pays. Le préfixe sortant 90033 suivi de neuf chiffres affiche France.

76 tests, typage, lint et build réussis. Interface Audio et composition contrôlées
dans le navigateur intégré ; captures concernées FR/EN/ES et trois guides PDF
réactualisés (8 pages chacun). Aucun appel réel utilisé dans ces tests.


## Guide client : accès par l'accueil APISNIX — 3 octobre 2026

Demande de Franck : le guide ne disait pas comment arriver sur ApisnixPhone.
La section « Se connecter » commence désormais comme le manuel agent : ouvrir
https://apisnix-crm.com et choisir la carte **Connexion SIP** (encadrée en
rouge sur une capture de l'accueil public, une par langue), ou aller
directement sur https://phone.apisnix-crm.com. Les liens du PDF sont
cliquables. Pour rester à 8 pages, la capture de connexion se place à gauche
de son texte et le tableau des messages précède le paragraphe du carillon.
Capture refaite par `webphone/scripts/home-screenshot.mjs`. Trois PDF
reconstruits, 8 pages et sommaire inchangé. Aucun changement de l'application.

## Lien de connexion client et générateur — publiés le 30 septembre 2026

Demande de Franck : un lien qui connecte la ligne du client sans rien saisir,
`https://phone.apisnix-crm.com/#u=<identifiant>&p=<mot de passe>`. La page lit
le lien, l'efface aussitôt de la barre d'adresse, remplit le formulaire et
l'envoie comme à la main ; Chrome et Edge proposent ensuite d'enregistrer
l'accès. Collé dans un onglet ouvert, il connecte depuis l'écran de connexion
et il est ignoré si une ligne est déjà connectée ; une déconnexion reste
définitive. Le lien porte le mot de passe en clair, choix assumé par Franck
(comme les liens VICIdial, le client en est responsable ; changer le mot de
passe le coupe). Typage, lint et 75 tests réussis ; démonstration vérifiée dans
le navigateur (nouvel onglet, onglet ouvert, ligne déjà connectée,
déconnexion). Guide client complété dans les trois langues, PDF toujours de
8 pages. Générateur pour Franck sur `/lien` (identifiant, mot de passe, Copier
ou Partager), atteint aussi par un petit lien discret en bas de l'écran de
connexion ; calculé dans le navigateur, sans charger le téléphone ; lien
produit reconnecté en démonstration, affichage bureau et mobile, clair et
sombre contrôlé. **Release active : `20260930-sign-in-link`, source `258cfcc`**,
publiée sur Hermes à 18:02:28 Africa/Douala ; fichiers servis identiques au
build, écran de connexion live avec le lien discret et `/lien` vérifiés sans
erreur console, sans connexion de ligne. Un onglet ouvert avant doit être
actualisé hors appel. Essai d'un vrai lien client encore à faire.
[Preuves et retour](OPERATIONS.md#lien-de-connexion-et-générateur-publiés--30-septembre-2026).
Format et encodage : [OPERATIONS](OPERATIONS.md#lien-de-connexion-dun-client).
Limite : sur Safari et Firefox, la proposition d'enregistrer l'accès après un
lien n'a pas été vérifiée ; à défaut, le client reclique sur son lien après
une actualisation.

## Choix de la langue : français, anglais, espagnol — publié le 29 septembre 2026

Demande de Franck. ApisnixPhone Web s'affiche en **français par défaut** ; l'anglais
et l'espagnol se choisissent en haut de l'écran de connexion (chaque langue sous
son propre nom) ou dans Réglages → Apparence, et le navigateur retient le choix.
Tout suit la langue : textes, messages de la ligne et du service des
enregistrements, dates et heures, noms de pays, sonneries, données de
démonstration. Les tags d'appel restent enregistrés sous leur nom français et
s'affichent traduits : les données déjà conservées restent lisibles. Un message
d'erreur rédigé en français par le service des enregistrements est remplacé,
hors français, par une phrase traduite avec son code. Typage, lint, 69 tests
(dont la complétude des trois dictionnaires) et build réussis ; démonstration
vérifiée dans le navigateur en anglais et en espagnol, bascule et mémorisation
comprises. Guide client livré en trois éditions de 8 pages :
[français](GUIDE_UTILISATEUR.md), [anglais](GUIDE_UTILISATEUR.en.md),
[espagnol](GUIDE_UTILISATEUR.es.md), avec leurs PDF. Release
`20260929-languages`, source `0324bbc`, publiée sur Hermes à 17:28:03
Africa/Douala, remplacée le 30 septembre par `20260930-sign-in-link` qui la
contient ; fichiers servis identiques au build, connexion live vérifiée dans
les trois langues sans se connecter. [Preuves et retour](OPERATIONS.md#état-précédent--choix-de-la-langue-29-septembre-2026).
Usage en anglais ou en espagnol par un client non encore constaté. Limites : le champ date du
rappel suit la langue du navigateur, pas celle de l'application ; une note ou un
message déjà affiché garde la langue de son écriture.

## Carte d'appel qui suit le thème clair — publiée le 28 septembre 2026

Signalé par Franck : pendant et après un appel, la carte d'appel (clavier,
commandes, qualification, rappel) restait bleu nuit en thème clair. Elle suit
désormais le thème, comme le menu : blanche avec le halo bleu et l'anneau jaune
le jour, bleu nuit inchangé en thème sombre. Couleurs portées par les jetons
`--call-*` de `tokens.css` ; le statut (« Ça sonne… », « Appel terminé », « En
attente ») passe en ambre foncé en clair, le jaune étant illisible sur blanc.
Démonstration vérifiée dans le navigateur en clair et en sombre (appel,
clavier, muet/attente, fin d'appel, échec, rappel), captures et PDF du guide
régénérés. **Release active : `20260928-call-card-theme`, source `e05e2e0`**
(correctif micro compris), publiée sur Hermes à 16:36:54 Africa/Douala après
63 tests, typage, lint et build live ; fichiers servis identiques au build.
Un onglet ouvert avant doit être actualisé hors appel.
**Franck confirme ensuite le 28 septembre le bon rendu en thème clair en
service.**
[Preuves et retour](OPERATIONS.md#carte-dappel-en-thème-clair-publiée--28-septembre-2026).

## Micro des appels successifs — correctif du 28 septembre 2026

Défaut reproduit en test : avec une sensibilité différente de 100 %, SIP.js
arrête la piste Web Audio en fin d'appel ; `MicPipeline` conservait sa
destination et renvoyait cette piste terminée à l'appel suivant. Le test micro
séparé pouvait rester positif. La fermeture libère désormais aussi le gain et
la destination : chaque appel recrée sa sortie, sans fermer le contexte audio
partagé. Le trajet direct à 100 % reste inchangé. Tests de non-régression à
50, 150 et 200 %, trajet direct et nettoyage tardif de l'ancienne session.
Correction publiée à 16:18:11 sur Hermes (`20260928-mic-lifecycle`), build
ciblé de la base `06a8cc3` avec le correctif `e7cd2ab` ;
le thème clair non publié reste séparé. 63 tests, typage, lint et build live
réussis ; artefacts servis vérifiés. **Franck confirme le 28 septembre le
retour du son chez le client après publication : « top ca a marché ».**
Incident résolu selon ce retour humain ; le réglage exact de sensibilité
du poste et un nouvel enregistrement de mesures après correction n’ont pas
été relevés.


## Volume jusqu'à 200 % et autorisation du micro — publiés le 28 septembre 2026

Demandes de Franck. **Volume d'écoute** : 100 % par défaut (au lieu de 80 %),
réglable jusqu'à 200 % dans Réglages et sous le pavé. Jusqu'à 100 %, la voix du
correspondant suit exactement le chemin d'avant (élément audio). Au-delà, pendant
un appel, l'élément est rendu muet sans être arrêté et la voix est amplifiée par
Web Audio derrière un limiteur ; si cette chaîne ne peut pas tourner (sortie
endormie, casque choisi inaccessible à Web Audio), l'élément joue à pleine
puissance. Sonneries, tonalités et carillons passent par un limiteur commun pour
ne pas saturer. **Autorisation du micro** (Réglages → Audio) : état autorisé,
bloqué ou à demander, bouton qui redemande l'accès et, après un refus retenu par
le navigateur, étapes pour le lever (icône à gauche de l'adresse, Safari à
part). Typage, lint et 59 tests réussis ; démonstration vérifiée dans le
navigateur (bureau et mobile), captures et PDF du guide régénérés.
**Franck confirme le 28 septembre, sur la ligne réelle, que le volume et le
bouton d'autorisation du micro fonctionnent.** Release `20260928-volume-micro`,
source `06a8cc3`, publiée sur Hermes à 15:23:14 Africa/Douala, remplacée à
16:18:11 par `20260928-mic-lifecycle`, construite sur la même base avec le
correctif micro ci-dessus. [Preuves et retour](OPERATIONS.md#apisnixphone-web--construire-et-héberger).

## Pays des numéros internationaux sans `+` — publié le 28 septembre 2026

Le PBX compose l'international sans `+`, avec l'indicatif du pays en tête ; le
national commence par `0`. Le téléphone web lit donc un numéro de plus de
6 chiffres sans `+`, sans `00` et sans `0` initial avec son indicatif :
`41442201515` affiche la Suisse au lieu de « Numéro national ». Affichage seul,
les chiffres composés ne changent pas. Typage, lint et 54 tests réussis.
Release `20260928-country-code`, source `8890bb6`, publiée sur Hermes à
13:25:24 Africa/Douala, remplacée à 15:23:14 par `20260928-volume-micro` qui la
contient.
Fichiers servis identiques au build ; un onglet ouvert avant doit être
actualisé. Drapeau suisse confirmé par Franck sur le site en service le
28 septembre. [Preuves et retour](OPERATIONS.md#apisnixphone-web--construire-et-héberger).

## Sons du clavier — publiés le 25 septembre 2026

Chaque touche du pavé émet une courte tonalité, comme sur un téléphone
classique : la double fréquence DTMF propre à la touche, environ 150 ms, dès
l'appui, au volume d'écoute. Elle s'entend en composant, sur le pavé pendant un
appel et pour les chiffres tapés au clavier de l'ordinateur pendant un appel
(une seule fois si la touche reste enfoncée). Le son est local : ce qui part
vers le correspondant reste le DTMF de la ligne. Réglage **Sons du clavier**
(Réglages → Audio), activé par défaut. Typage, lint et 53 tests réussis ;
démonstration vérifiée dans le navigateur. Release `20260925-keypad-tones`,
source `bf357bd`, publiée sur Hermes à 23:23:49 Africa/Douala, remplacée le
28 septembre par `20260928-country-code` qui la contient ; elle inclut aussi le
Journal du poste ci-dessous.

## Journal du poste — 25 septembre 2026

Le Journal du téléphone réel lit par défaut les 30 derniers jours de la ligne
via l’accès agent existant à la supervision. Les appels reçus et émis restent
visibles après reconnexion ou changement d’appareil, même sans audio. La vue
**Cet appareil** conserve les appels locaux, notes et tags. Les résultats du
serveur sont en lecture seule ; rappel, ajout de contact et programmation d’un
rappel restent disponibles. Limite serveur de 500 résultats par requête,
signalée à l’écran. Aucun changement du PBX ni de la supervision.
Release `20260925-line-journal` publiée sur Hermes à 14:18:31
Africa/Douala, remplacée à 23:23:49 par `20260925-keypad-tones` qui la contient ; typage, lint, 51 tests, build live, HTTPS et écran de connexion
contrôlés. Un essai connecté avec `edu001` reste à faire.


## Bibliothèque de sonneries — publiée le 25 septembre 2026

Réglages → Audio propose huit sonneries d'appel entrant, en deux groupes :
**calmes** (Classique, Carillon, Marimba, Douce) et **bruyantes** (Rétro,
Trille, Alarme, Clairon). Choisir un son le joue environ trois secondes ; le
bouton ▶ l'écoute sans le choisir. Classique, la sonnerie d'origine, reste la
valeur par défaut. Les sons sont générés par Web Audio (aucun fichier), suivent
le volume d'écoute et s'arrêtent aussitôt au décroché ou au refus ; le choix est
une préférence locale (`ringtoneSound`). Après l'écoute de Franck, jugée trop
basse, toutes les sonneries utilisent presque toute la plage sans saturer
(+8 à +13 dB, les calmes comprises) et Clairon a été refait, plus aigu et
doublé d'une octave basse. Démonstration vérifiée dans le navigateur : l'appel
simulé sonne avec le son choisi et se tait au refus.
Typage, lint et 50 tests réussis ; guide et PDF mis à jour. **Release active :
`20260925-sonneries`, source `191caa9`**, publiée sur Hermes à 12:03:31
Africa/Douala ; fichiers servis identiques au build. Un onglet ouvert avant la
bascule doit être actualisé pour obtenir les sonneries, ce qui reconnecte la
ligne. [Preuves et retour](OPERATIONS.md#apisnixphone-web--construire-et-héberger).
Les applications Android et Windows ne sont pas concernées.

## Rappels dans le Journal — 24 septembre 2026

La navigation compacte contient cinq boutons : Journal, Contacts, Appel au
centre, Audio et Réglages. Les Rappels sont accessibles par l'onglet en haut du
Journal, ainsi que par la recherche et le téléphone. La pastille des rappels
apparaît désormais sur Journal. Release `20260924-journal-rappels` active sur
Hermes le 24 septembre, remplacée le 25 par `20260925-sonneries` ; typage,
lint, 43 tests, build, captures et PDF du guide vérifiés.
[Publication et retour](OPERATIONS.md#apisnixphone-web--construire-et-héberger).

## Correctif du menu Audio compact — 24 septembre 2026

La barre de navigation à 920 px et moins affiche maintenant **Audio** avec les
autres pages. La règle CSS le masquait alors que la version Audio était déjà
chargée ; la palette permettait néanmoins d'ouvrir la page. Le contrôle réel
avec un poste classé a ouvert sa session Audio et listé cinq enregistrements
des sept derniers jours ; l'écoute et le téléchargement n'ont pas été essayés.
Release précédente `20260924-audio-mobile-nav` sur Hermes. Typage, lint, 43 tests,
build live et capture du guide vérifiés ; la session ouverte avant publication
garde son ancien style jusqu'à sa prochaine actualisation. Détails et retour
dans [OPERATIONS.md](OPERATIONS.md#apisnixphone-web--construire-et-héberger).

## État courant — onglet Audio en service, 24 septembre 2026

ApisnixPhone Web remplace l'entrée de menu Favoris par **Audio** : les
enregistrements du poste de la personne, listés par période, à écouter dans la
page ou à télécharger ; un fichier encore en préparation est signalé et la
liste se rafraîchit seule chaque minute. Les favoris deviennent une bascule
**Tous / Favoris** dans Contacts (palette : « Ouvrir les favoris », « Ouvrir mes
enregistrements »). Source des fichiers : l'accès **agent** de la supervision
(dépôt privé de gestion), appelé sur `/api` de la même origine ; l'accès
s'ouvre **automatiquement avec la ligne** dès la connexion : la supervision
fait confirmer le mot de passe du poste par le PBX (passerelle en lecture
seule) et ouvre une session agent liée au poste, sans rien saisir ni stocker.
En démonstration, une source fictive locale.

Typage, lint, 43 tests et build live réussis. **Release active :
`20260924-audio-agent`, source `67775d0`** sur Hermes. Le relais Caddy `/api/*`
vers la supervision, son hôte de confiance, le rôle agent et la session par
ligne, ainsi que le mode `verify` et son droit SQL limité sur les deux PBX
sont en service. HTTPS et JS servi vérifiés, faux mot de passe refusé ; un
essai avec une ligne valide et l'écoute d'un enregistrement restent à faire
avec un pilote classé. Procédure et sauvegardes : dépôt privé,
`docs/DEPLOIEMENT_AUDIO_AGENT.md`. Les captures du guide et son PDF sont
régénérés, avec l'écran Audio de démonstration.

## État précédent — diagnostics SIP déployés le 22 septembre 2026

ApisnixPhone affiche à la fin de l'appel le code et l'explication des refus
SIP 403, 404, 480, 486, 488 et 503. Le même diagnostic reste dans le détail
du Journal local si l'appel y est conservé. `480` est classé comme échec
temporaire, tandis que `486` garde l'issue « Occupé ». Les codes proviennent de
la réponse reçue par le navigateur ; un appel réel produisant chacun de ces
refus n'a pas été provoqué. [Guide utilisateur](GUIDE_UTILISATEUR.md#5-à-la-fin-de-lappel).

**Release active : `20260922-sip-diagnostics-v2`, source `a794199`** sur Hermes.
SIP.js signale la fin d'un INVITE rejeté avant de fournir son code : le
contrôleur attend ce callback avant de clore et d'enregistrer l'appel. Build
isolé, 38 tests, typage et lint réussis ; artefact servi conforme au build,
HTTPS, cache et écran de connexion vérifiés. `20260922-tab-lock` est conservée
pour retour ciblé. [Preuves et procédure](OPERATIONS.md#apisnixphone-web--construire-et-héberger).

## État précédent — sons d'appel déployés le 22 septembre

Les appels sortants jouent désormais une tonalité locale « toup toup » dès la
progression SIP indiquant que le correspondant sonne, puis un bref « gling »
au décroché. La tonalité s'arrête immédiatement au décroché, au refus, à
l'annulation, à la fin d'appel et à la déconnexion. Les sons sont générés par
Web Audio, suivent le volume d'écoute et ne modifient ni le média RTP ni le PBX.
Le même parcours est disponible en démonstration.

**Release historique : `20260922-call-sounds`, source `a757eaf`**, basculée sur
Hermes à 11:12:30 Africa/Douala après contrôle de zéro appel web actif.
Typage, lint, 34 tests et build live isolé réussis. Le JS servi correspond au
build ; HTTPS, cache, en-têtes, repli SPA et écran de connexion contrôlés sans
erreur console. La release 2 précédente est intacte et sauvegardée pour retour.
Le rythme et le rendu sonore restent à confirmer par Franck sur un appel réel.

22 septembre, soir : la reconnexion immédiate après une déconnexion dans le
même onglet renvoyait à tort « ligne déjà ouverte dans un autre onglet » ; la
libération du verrou d'onglet est désormais attendue avant de passer hors
ligne, et le message indique d'actualiser la page dans ce cas. **Release
historique : `20260922-tab-lock`, source `b6be2a4`** (voir OPERATIONS).

## État précédent — déploiement finalisé, contrôle Asterisk du 21 septembre

**Release précédente : 20260921-webphone-2 (c3ecac7)** sur
https://phone.apisnix-crm.com/. Franck confirme **appels sortants et entrants réussis, son dans les deux
sens**, hors du navigateur intégré de Codex, après réactivation.

À **23:27:46 Africa/Douala (22:27:46 UTC)**, Asterisk confirme le pilote
inscrit en WSS avec ApisnixPhoneWeb, chiffrement/RTCP mux actifs et contexte
d'enregistrement conservé. Sur un appel de 1 min 19 : **3794 paquets reçus,
3488 envoyés, 0 % de pertes signalées dans les deux sens**. L'appel entrant
est classé décroché dans la supervision. La panne « zéro paquet reçu » n'est
plus présente sur cet essai. Ces compteurs prouvent le transport ; Franck confirme séparément
l'audio dans les deux sens ainsi que les appels sortants et entrants :
« les 2 et c'est top ». Le test A/B de ligne remplacée reste distinct. Aucun enregistrement audio de cet appel
confirmé à ce contrôle.

Contrôles finaux : manifeste identique, JS servi conforme, HTTPS 200,
redirection 308, index sans cache, assets immuables, en-têtes et repli SPA
conformes. Caddy et supervision actifs, collecteurs frais ; aucun changement
PBX, DNS ou Caddy pendant la réactivation et ces vérifications. Les 34 tests,
le typage, le lint et le build avaient réussi pour cet artefact inchangé.
Les échecs historiques dans le navigateur intégré ne permettent pas de
conclure à un défaut général ; leur cause exacte n'a pas été établie.

## Release 2 remise en ligne à la demande de Franck

Le 21 septembre à **23:23:45 Africa/Douala (22:23:45 UTC)**,
`20260921-webphone-2` (**c3ecac7**) est réactivée. Franck signale que la voix
fonctionne hors du navigateur intégré de Codex et demande de remettre cette
version pour réessayer. L'échec précédent concernait son essai dans ce
navigateur intégré ; il ne permet pas de conclure à un défaut dans tous les
navigateurs. La cause propre au navigateur intégré reste non établie.

Même release, manifeste SHA-256 revérifié, 34 tests déjà réussis ; aucune
recompilation ni modification de code. Aucun appel web au contrôle préalable.
Seul le lien current est basculé, sans recharger un onglet. Caddy, DNS, PBX et
supervision inchangés. Recharger dans le navigateur habituel pour prendre la
release 2 ; nouvel essai de cette version par Franck encore attendu.

Les paragraphes suivants conservent l'historique de publication et de retour.

## Publication HTTPS du 21 septembre 2026

**Historique : version servie après le premier retour : 20260921-webphone-1**, source **d9b9da4**, sur
https://phone.apisnix-crm.com/. La release 2 (c3ecac7) a été publiée à
23:12:20 Africa/Douala (22:12:20 UTC),
après contrôle de l'absence d'appel ApisnixPhoneWeb. 34 tests, typage, lint et
build live isolé réussis. Fichiers statiques et lien current seuls modifiés ;
Caddy, DNS, PBX et supervision inchangés. Les deux releases sont conservées.

Le premier essai de la release 1 avait révélé un défaut bloquant : le
correspondant n'entendait pas l'utilisateur, aucun RTP reçu côté Asterisk.
La release 2 transmet le micro directement à 100 %, n'active la chaîne de
sensibilité que si le réglage change et prévoit le repli vers le micro brut.
Micro/sensibilité modifiés pendant un appel : effet à l'appel suivant.
Elle contient aussi la consultation du contact SIP pour détecter une ligne
remplacée et l'alerte à cinq secondes si aucun paquet audio n'est émis.

HTTPS, redirection, cache index/assets, en-têtes, repli SPA, JS servi identique
au build et connexion live/logo sans erreur console/CSP contrôlés.
**Retour effectué à 23:17:20 Africa/Douala (22:17:20 UTC)** vers
`20260921-webphone-1` après échec de l'essai de voix de la release 2.
Franck n'est toujours pas entendu. Contrairement à la release 1, Asterisk a
bien reçu **6575 paquets** sur la release 2 en 2 min 53 (8349 envoyés), avec
**21,18 % de pertes signalées en réception**. Le navigateur utilisait bien
`index-5mH053Gu.js` et le bouton Muet était désactivé. Ces observations ne
prouvent pas que les paquets contenaient une voix audible et n'identifient pas
la cause restante. La voix dans les deux sens reste non validée.

**Ne pas diffuser aux clients** : la release 1 rétablie possède le défaut de
voix connu. Aucun onglet utilisateur rechargé ni appel coupé par ce retour ;
l'onglet resté ouvert peut encore exécuter la release 2 jusqu'au rechargement.
Les deux releases restent conservées. Aucun PBX, DNS ou Caddy modifié.

Procédure, empreinte et retour ciblé dans [OPERATIONS.md](OPERATIONS.md).
Les paragraphes historiques ci-dessous relatent les étapes précédentes.

Mis à jour le 21 septembre 2026.

Publication Git préparée le 21 septembre à la demande de Franck : plan web,
maquette et documentation de reprise. La nouvelle règle est de committer et
pousser les travaux validés sans reconfirmation, avec contrôle du périmètre
et des secrets. L'application web reste à développer ; cette publication
ne compile pas les clients natifs et ne déploie aucun service.

## Besoins confirmés

- Nom commercial choisi : **ApisnixPhone**, sous la marque APISNIX.
- Clients natifs : Windows prioritaire, Android ensuite ; les interfaces peuvent être différentes.
- Nouvelle direction PC du 18 septembre : application web indépendante,
  WebRTC existant, navigateur ouvert et PC éveillé acceptés ; voir le plan web.
- Appels SIP, principalement sortants. Pas de plateforme CRM à reconstruire.
- Serveur Asterisk `apisnix-crm.com`, comptes créés par Franck dans `phones`.
  Il s'agit des clients Asterisk directs, pas d'une intégration VICIdial spécifique.
- Identifiant et mot de passe suffisent à la connexion habituelle. Domaine
  prérempli, UDP par défaut ; TCP/TLS et les possibilités du moteur restent disponibles.
- Le code personnalisé peut rester open source. Les crédits techniques sont conservés.
- Franck fournira les identifiants de test après préparation des installateurs,
  et effectuera les essais sur le PC Windows et le téléphone de son frère.
- Réception Android en veille non prioritaire. Aucune permission de localisation
  ajoutée ; ce n'est pas une garantie de maintien des appels en arrière-plan.
- Dossier de logos reçu. Le monogramme bleu et jaune fourni est intégré aux
  icônes Android/Windows et aux principaux écrans d’accueil/connexion.
- Franck dispose d’un compte GitHub et choisit la compilation Windows en ligne.
  Le compte connecté est `FranckThiago`. Dépôt public `FranckThiago/ApisnixPhone` créé avec son accord explicite.
- Intérêt pour Mac et iPhone ; la réalisation initiale reste Windows/Android.

## Résultat réel

### Webphone PC — interface construite en mode démonstration

Le 21 septembre, à la demande de Franck (« la meilleure interface de
téléphonie », carte blanche, davantage de jaune APISNIX), les lots 1 à 3 du plan
sont réalisés dans `webphone/` : connexion, journal par jour avec filtres,
recherche, détail, notes et tags, contacts et fiche avec derniers échanges,
favoris, réglages, thème clair/sombre, palette de commandes (Ctrl/⌘ K),
raccourcis M/H/chiffres, panneau d'appel persistant (sortant, entrant, muet,
attente confirmée, DTMF, fin d'appel qualifiée), bandeau d'appel sur petit
écran. Le jaune du monogramme signe l'interface : soulignés, navigation active,
anneau d'appel, focus, favoris, tags.

Le même jour, lot 4 et retours de Franck : adaptateur SIP.js 0.21.2
(`SipPhoneController`), choisi par `VITE_APP_MODE=live` ; chaîne micro avec
**sensibilité réglable** (0–200 %) et changement de micro en cours d'appel,
volume d'écoute, choix de sortie si le navigateur le permet, test du micro avec
niveau et réécoute de sa voix (enregistrement de 10 s relu une fois, en ligne depuis le
7 décembre 2026), sonnerie générée, verrou d'un seul onglet par compte. **Rappels
planifiés** : depuis la fin d'appel, le journal ou une fiche ; vue Rappels,
carte sous le clavier, pastille, alerte à l'échéance, clôture automatique quand
le numéro a été joint. Affichage des pays selon ses règles : `0…` = France,
`1` + indicatif = Amérique du Nord, Canada distingué des États-Unis par sa liste
d'indicatifs ; `1001` reste un poste interne ; les chiffres composés ne changent
jamais. Thème « Système » par défaut, menu clair en thème clair, bouton
Téléphone vert central dans la barre mobile.

**Aucun appel réel n'a encore été passé.** L'adaptateur est vérifié par 11 tests
avec un faux gestionnaire SIP et par un essai du mode réel vers une adresse
locale inexistante (SIP.js chargé, échec de connexion clair et sans boucle, mot
de passe absent des stockages). Ne sont donc **pas prouvés** : enregistrement sur
le PBX, audio dans les deux sens, DTMF, attente/reprise, codes de refus réels,
traitement du `+` et du `#` par Asterisk, sensibilité et changement de micro sur
un vrai casque, comportement derrière un réseau client. La démonstration reste
le mode par défaut, avec données fictives et mention permanente. Aucun accès
serveur ni déploiement. Restent les lots 5 (pilote réel, compte et destination à
désigner) et 6 (hébergement HTTPS).

Lot 5 engagé le 21 septembre au soir : Franck désigne un compte de test et
autorise la préparation du serveur. `webphone/.env.local` (ignoré par Git,
sans mot de passe) pointe vers le WSS existant. Lecture seule du PBX : le poste
pilote est un poste SIP manuel, UDP seulement, sans chiffrement, avec son
contexte d'enregistrement ; **il ne peut donc pas encore s'enregistrer depuis un
navigateur**. La surcharge WebRTC à lui ajouter (lui seul, modèle, contexte,
limite d'appel et `is_webphone=N` conservés) est préparée, ses réglages actuels
sont sauvegardés sur le serveur, mais **l'écriture n'a pas été faite** : le
garde-fou de la session de l'agent l'a refusée. Détails dans le dépôt privé.
Aucun enregistrement SIP ni appel réel depuis l'application à ce jour. Le mot de
passe se saisit par Franck dans l'écran de connexion ; l'agent ne le saisit pas.
Franck a ensuite appliqué lui-même cette surcharge sur un second compte de test,
désormais pilote : contrôle en lecture seule conforme (WS/WSS, chiffrement, RTCP
mux, contexte et limite d'appel conservés). L'essai réel reste à faire.

**Premier essai réel le 21 septembre au soir**, par Franck sur le compte pilote,
observé côté Asterisk en lecture seule : enregistrement en WSS depuis le
navigateur (Safari, thème sombre), appel sortant vers un mobile décroché plus de
six minutes, numéro reçu identique à la saisie, routage d'origine respecté après
le contexte d'enregistrement, G.711 µ-law, MP3 de 388 s produit. Franck confirme
le micro muet. **Non essayés : attente/reprise, DTMF, appel entrant, réseau
client.** Relevé : environ 7 % de paquets perdus dans le sens navigateur →
serveur sur sa connexion, à surveiller. Défauts remontés et corrigés : aucun
message quand le micro est refusé (SIP.js termine l'appel sans le dire ; la
raison est maintenant captée, affichée dans la carte d'appel et en
notification), bouton de déconnexion invisible sous Safari (hauteur de page
corrigée, bouton ajouté dans la barre du haut et dans Réglages), clavier décalé
sous Safari. Deux appareils peuvent s'enregistrer sur un même compte et Asterisk
ne sert que le dernier : le poste qui a perdu la ligne l'apprend désormais en
constatant l'arrêt des contrôles périodiques du PBX et affiche une alerte rouge
avec « Reprendre la ligne ici » — mécanisme testé en simulation seulement. Deux
notes signalent la ligne prête ou perdue (désactivable). Hébergement : procédure
et nom conseillé dans OPERATIONS, rien de déployé.

Second essai réel de Franck, même soir : **appel entrant, attente/reprise et
clavier DTMF fonctionnent**. Défauts relevés : sonnerie muette, correspondant
inaudible au premier appel entrant (puis de façon intermittente) alors que lui
était entendu, carillon absent, bruit bref à la première reprise d'attente. Cause
commune des trois premiers : le navigateur ne laisse jouer un son que juste
après un clic, et SIP.js lance la voix distante sans clic récent, en taisant le
refus. Correctif : élément audio, carillon et sonnerie déverrouillés dès le clic
de connexion, réveil à chaque interaction, bouton « Activer le son » si la voix
reste bloquée. Pour le bruit : son distant coupé un instant pendant la
renégociation ; aucune erreur SRTP liée à ces appels dans les journaux Asterisk.
**Ces correctifs audio ne sont pas encore confirmés en réel.** Actualiser la
page déconnectait et obligeait à ressaisir : l'application ne stocke toujours
pas le mot de passe, mais propose de l'enregistrer dans le gestionnaire du
navigateur (Chrome, Edge), qui reconnecte après une actualisation ; ailleurs, le
remplissage automatique du formulaire fait l'affaire. Une déconnexion volontaire
désactive cette reconnexion. À noter : le PBX affiche ce poste en état UNKNOWN,
ses contrôles périodiques ne semblent donc pas aboutir au navigateur ; l'alerte
« ligne ouverte ailleurs », qui en dépend, ne se déclenchera probablement pas
en l'état — elle ne peut pas non plus donner de fausse alerte.

Troisième essai de Franck (Chrome et Safari sur le même compte) : **le son
passe bien** — sonnerie, voix du correspondant et carillon sont donc confirmés —
et **l'alerte « ligne ouverte ailleurs » s'est déclenchée en réel**, ce qui
prouve que les contrôles du PBX atteignent le navigateur (l'état UNKNOWN noté
plus haut n'était pas le signe redouté). Défauts observés et corrigés : les deux
navigateurs se reprenaient la ligne à tour de rôle à chaque renouvellement
d'inscription ; le poste qui perd la ligne **se met maintenant en pause sans se
désinscrire** (une désinscription couperait l'autre poste, Asterisk ne gardant
qu'un contact par compte) et n'y revient que sur « Reprendre la ligne ici »,
identifiants gardés en mémoire à cette seule fin ; jamais pendant une
conversation. La connexion du second navigateur a fait fermer le socket du
premier par Asterisk : l'appel décroché était classé « Échec », il reste
« Répondu » avec la mention de l'interruption. Attente restée sur « Patientez… »
une quinzaine de secondes sur un réseau instable : délai de garde de 8 s avec
message. Carte de fin d'appel qui débordait à droite en fenêtre moyenne.
**Ces derniers correctifs ne sont vérifiés qu'en simulation.**

Essais suivants de Franck, 22 h 30–22 h 50 : la mise en pause du poste remplacé
et « Reprendre la ligne ici » **fonctionnent en réel** et Asterisk ne montre plus
de va-et-vient. Mais le poste légitime s'est ensuite mis en pause à tort : le
PBX l'a déclaré injoignable quelques minutes (connexion instable), ses contrôles
périodiques ont cessé et la détection par silence a conclu à un remplacement.
**Mécanisme remplacé** : toutes les 45 s, le navigateur demande au PBX qui tient
le compte (REGISTER de consultation, sans Contact, qui ne modifie rien) et compare
le contact renvoyé au sien, qui porte un identifiant aléatoire. Deux réponses
négatives consécutives sont exigées ; une réponse absente ou illisible ne
déclenche jamais rien. **Non encore vérifié en réel** : que ce chan_sip répond
bien à cette consultation en listant le contact ; s'il ne le fait pas, il n'y
aura simplement plus d'alerte, sans fausse pause.

Application déployée le 21 septembre au soir sur `phone.apisnix-crm.com` par un
autre agent (détails dans le dépôt privé). Premier essai de Franck depuis ce
site : **voix non transmise** (0 paquet audio reçu par Asterisk), réception
correcte. Ce constat concerne la release 1. **Correctif c3ecac7 publié dans
20260921-webphone-2** ; réception RTP reçu confirmé, mais voix toujours inaudible selon Franck ; retour à la
release 1 exécuté (état courant en tête de ce document).

Corrections du même soir, après relecture du plan : la pastille des appels
manqués comptait tous ceux du jour et ne s'effaçait jamais ; elle compte
maintenant ceux non consultés et s'efface à l'ouverture du Journal. Toasts
fermables au clic. En ligne réelle, l'espace de travail reste affiché pendant
une reconnexion, avec un bandeau, et les données de session survivent à une
reconnexion du même compte. Un appel entrant amène le téléphone au premier
plan, change le titre de l'onglet et, si autorisé, notifie quand la page est
en arrière-plan. Sonnerie aussi en démonstration. Bouton « Activer le son » si
le navigateur bloque la lecture.

Vérifié : typage, lint, 28 tests (numéros, contrôleurs démo et SIP, stockage,
rappels), build,
et parcours dans le navigateur intégré à 1440, 1024 et 375 px, thèmes clair et
sombre, sans erreur console. Non vérifié : zoom 125/150 %, mesure des
contrastes, lecteur d'écran, persistance IndexedDB dans un vrai navigateur.

#### Préparation du 18 septembre

Franck choisit une véritable interface d'appels APISNIX, inspirée de
Ringover/Kavkom : espace de travail clair et coloré, journal, contacts, favoris,
drapeaux et panneau d'appel persistant. La référence complète est
[WEBPHONE_PLAN.md](WEBPHONE_PLAN.md), avec une
[maquette interactive locale](design/webphone-maquette.html), des données
fictives et un appel simulé. Recherche officielle SIP.js/API navigateur,
versions, écrans, fonctions, réglages, architecture, étapes et critères de
validation consignés. AGENTS.md oriente les nouvelles conversations vers ce plan.

Le code applicatif sera créé dans `webphone/` : React/TypeScript/Vite et SIP.js,
avec développement en démo avant raccordement. L'application n'est pas encore
construite, aucun appel réel n'a été testé depuis cette maquette. Son rendu et
les principales interactions ont été contrôlés dans le navigateur intégré.

La pile WebRTC actuellement utilisée par VICIdial est conservée. L'audit privé
du 18 septembre confirme TLS/WSS et Franck confirme les appels en production ;
aucun remplacement ou renouvellement de certificat n'est un préalable au
développement. Préserver les contextes, restrictions, enregistrements,
suspensions et le critère `is_webphone=N` des postes manuels supervisés.
L'audit et les détails serveur restent dans Gestion_CRM-APISNIX.

Le compte pilote, la destination d'essai et l'hébergement HTTPS sont à choisir
avant les essais réels et le déploiement ; ils ne bloquent pas l'interface.
Aucun accès ou changement serveur pendant la préparation du plan et de la
maquette, aucune migration, aucun commit ni push. Les clients natifs restent
disponibles dans leur état précédent.

### Extension de périmètre à l'étude : supervision

Les paragraphes suivants conservent l'historique initial de cette extension.
Son état actuel et son exploitation sur Hermes font désormais autorité dans
le dépôt privé Gestion_CRM-APISNIX, `docs/SUPERVISION_TECHNIQUE.md` ; ne pas
reprendre les mentions historiques « aucun service déployé » comme état courant.

Franck souhaite aussi superviser les postes SIP directs, y compris ceux créés
dans `phones` sur un serveur VICIdial : connexion, appels en cours, journal,
compteurs et enregistrements téléchargeables par équipe. Pas de suivi de
présence humaine. Condition explicite : préserver le VICIdial actif.
La [recherche documentation et forums](SUPERVISION_ASTERISK_VICIDIAL.md)
identifie la piste native `defaultlog` pour les enregistrements et un
collecteur séparé pour les états. Aucun collecteur de supervision déployé.

Inspection SSH en lecture seule ensuite autorisée et effectuée : contexte natif
et traitement MP3 présents ; rétention à trois mois non retrouvée. Aucun appel
de test ni changement serveur pendant cet audit. Détails opérationnels
conservés localement hors Git.

À la suite d'un essai signalé sans enregistrement, un modèle SIP imposant son
contexte restrictif a été identifié. Correctif autorisé et appliqué à un seul
poste pilote : enregistrement natif avant renvoi au routage original, sans
changer les restrictions. Sauvegardes serveur et contexte effectif vérifiés.
Aucun service de supervision déployé.

Le 16 septembre, les quatre variantes supplémentaires autorisées ont été
installées et chargées, avec sauvegarde et vérification des routes. Franck a
ensuite confirmé le bon fonctionnement des enregistrements du pilote ; des
MP3 non vides ont aussi été vérifiés sur le serveur. Sur sa demande, 26 postes
supplémentaires ont reçu leur contexte d'enregistrement par Conf Override.
Deux modèles de poste différents ont été remplacés par ceux de leur groupe
SIP classique, après confirmation. Le champ Phone Context est limité à
20 caractères : pour les noms trop longs, il conserve le routage restrictif
de repli et Conf Override porte le nom complet. Les 26 contextes effectifs et
l'attribution au compte ont été vérifiés dans Asterisk après rechargement SIP,
sans redémarrage. Cela ne remplace pas un essai réel sur chacun des 26 postes.
Le suivi programmé reste en pause ; la suite a été réalisée sur demande directe.

Franck a ensuite précisé que les modèles incompatibles servaient volontairement
à suspendre les clients impayés. Deux postes ont été remis en suspension sur
sa demande, sans changement de secrets ; disparition effective des peers
vérifiée après rechargement. Une configuration atypique ne doit donc jamais
être corrigée sans vérifier l'intention commerciale. Les références de comptes,
groupes, copies, suspensions et interventions sont maintenant documentées dans
le dépôt privé distinct `FranckThiago/Gestion_CRM-APISNIX`, dont l'entrée est
`docs/TABLEAU_DE_BORD.md`. AGENTS.md dirige les futures tâches serveur vers
cette mémoire portable ; `docs/production-privee/` reste une archive locale.
Une consultation des groupes clients et de leur source d'abonnements complète
désormais cette mémoire privée. Franck demande d'abord de comprendre l'existant,
puis de ranger pas à pas : aucun nettoyage automatique de comptes, droits,
affectations ou données. L'historique des identifiants réutilisés reste conservé.
La comparaison couvre maintenant les clients actifs, leurs offres et leurs
accès, avec les écarts et les explications métier consignés en privé. Les
identifiants en production priment sur les anciennes annotations du fichier
commercial ; les quantités et produits restent la référence de facturation.
La supervision des postes SIP directs reste la prochaine fonctionnalité demandée.
Un compte d'administration dédié, aux droits du compte de référence, a été
créé à la demande explicite de Franck ; droits comparés, secret hors Git.
L'historique reste conservé lors du recyclage des comptes, sur décision de
Franck ; une séparation éventuelle reste une évolution future. Les corrections
ciblées du fichier commercial et les règles de coupure ultérieures sont
documentées dans le dépôt de gestion, sans données client à publier ici.

### Softphone

La base Linphone a été adaptée dans deux sources officielles verrouillées.
Le nom, les identifiants applicatifs, la configuration serveur et le formulaire
simplifié sont en place. Le chat et les réunions sont masqués via les options
existantes. Les protocoles du moteur sont conservés.

### Android

- Client 6.2.7, moteur Liblinphone 5.5.21 fixé après résolution et compilation.
- APK `6.2.7-apisnix.3` de développement produit dans `dist/android/` (~127 Mio).
- Identifiant `com.apisnix.phone`, libellé ApisnixPhone, Android 9 minimum,
  architectures `armeabi-v7a` et `arm64-v8a` vérifiés dans le paquet.
- Compilation Kotlin/Java, ressources et assemblage réussis ; signature APK v2
  vérifiée. Une seconde exécution du script de construction a réussi.
- Configuration APISNIX/UDP et accès direct à la connexion vérifiés dans l'APK.
- Franck a essayé le pilote `.2` et signalé le remplacement d'un numéro
  national par un numéro préfixé `+237`. La détection automatique du pays a
  été retirée ; ajout d'indicatif désactivé à la création et migré une seule
  fois pour les comptes existants. Voir [NUMEROTATION_ANDROID.md](NUMEROTATION_ANDROID.md).
- Pilote `.3` compilé, signature v2 vérifiée et certificat identique à `.2` ;
  mise à jour possible sans supprimer le compte. Aucun téléphone ni émulateur
  connecté pour valider le correctif en appel réel ; essai de Franck attendu.

### Windows

- Sources du client Desktop 6.2.2 adaptées, formulaire réduit et paramètres
  avancés conservés. Nom et futur exécutable personnalisés.
- Syntaxe des QML modifiés vérifiée avec Qt 6.10.3 ; composants compacts
  rendus et signaux contrôlés sur le Mac, sans serveur SIP.
- Run `34985036963` réussi le 15 septembre 2026 : SDK et client compilés,
  installateur produit et artefact GitHub téléversé. Commit de construction
  `a3ae95be325337a0ddcc21777705f8e1e8a27bf5`.
- La normalisation des chemins Qt/Python corrige l'échec CMake précédent.
- SDK et 30 dépendances restent verrouillés aux commits d’origine. RNNoise
  temporairement désactivé sur Windows ; transports SIP conservés.
- Installateur `.exe` de test non signé produit pour Windows x64.
  Workflow validé avec Actionlint 1.7.12 et exécution complète réussie.
- Fichier récupéré dans `dist/windows/ApisnixPhone-6.2.2-win64.exe` ; empreinte
  SHA-256 identique à celle du runner et en-tête PE x64 vérifiés sur le Mac.
  Le binaire n’a pas été lancé sur le Mac ; Franck a ensuite confirmé son
  fonctionnement sur Windows. Voir les opérations pour le hash.
- Icône ICO multirésolution et cinq ressources SVG de marque décodées/rendues
  avec Qt. Les cas détaillés des interfaces Windows restent à tester.
- La machine de compilation Windows est fournie par GitHub Actions. Le poste
  prévu pour tester n’a besoin que de l’installateur.
- Retour du 16 septembre : Franck confirme que le premier pilote fonctionne
  sur son PC Windows. Aucun relevé détaillé des cas DTMF/reconnexion n'a été reçu.
- À sa demande, [format vertical 420 × 680](FENETRE_COMPACTE.md) ajouté aux
  sources : clavier, appel audio compact et connexion adaptée ; interface
  complète accessible. Le premier accueil Linphone est contourné quand la
  connexion SIP directe est configurée. Nouveau paquet : `6.2.2-apisnix.2`.
- Run `35115685999` réussi le 16 septembre, depuis le commit
  `a8c5171bb79d0acb2da0a95ce2541bc7dd530fb0` : SDK/client compilés,
  installateur récupéré et contrôlé (SHA-256 du runner identique, PE x64).
  Fichier : `dist/windows/ApisnixPhone-6.2.2-apisnix.2-win64.exe`.
  Premier installateur conservé ; nouvel essai réel de l’interface compacte
  encore requis. Le suivi de compilation est terminé.
- Le 17 septembre, un client signale SmartScreen (« éditeur inconnu ») et une
  alerte 360 sur `D3DCompiler_47.dll`. Inspection locale du paquet `.2` :
  installateur et application interne non signés ; DLL extraite contenant des
  certificats Microsoft. Cela ne valide pas la confiance Windows ni ne permet
  de conclure à un faux positif antivirus. Aucun scan Windows exécuté ici.
- Franck choisit la signature sous l'identité de son entreprise française
  APISNIX. Option proposée : Microsoft Artifact Signing Basic ; abonnement
  payant, validation d'identité et accès technique encore à organiser.
  Aucun certificat APISNIX ni paquet signé produit. Voir
  [diagnostic et procédure de signature](SIGNATURE_WINDOWS.md).
- Franck reporte ensuite ce chantier pour reprendre la supervision SIP.
  Signature Windows en attente ; aucun abonnement ni travail Apple relancé.

### Téléchargements depuis l'accueil APISNIX

Le 17 septembre, Franck demande de rendre les deux paquets actuels disponibles
aux clients pendant qu'il poursuit ses essais. Deux boutons Android (vert) et
Windows (bleu) sont publiés sous le formulaire de contact de
[l'accueil APISNIX CRM](https://apisnix-crm.com/#apisnix-downloads).
Les noms publics, liens et empreintes sont dans [OPERATIONS.md](OPERATIONS.md).

Android `.3` et Windows compact `.2` sont inchangés : signature de développement
Android, installateur Windows non signé. La mise à disposition ne remplace pas
les essais encore attendus. Un lien donne accès aux patches, versions verrouillées,
scripts et licences du dépôt public. Aucune compilation, migration ou modification
du moteur SIP dans cette publication. Les sauvegardes et procédures du site sont
maintenues dans le dépôt privé de gestion CRM.

### Mac et iPhone

Franck redemande une suite pour ces plateformes. Xcode 26.6 et les outils Apple
sont disponibles sur son Mac Apple Silicon ; le kit Qt C++ et les outils de
compilation Desktop manquent encore. Aucun build Mac lancé ni paquet produit.
Le client iOS officiel est une base distincte à adapter ; aucun checkout ou
paquet APISNIX iOS créé. Franck confirme ne pas avoir de compte Apple Developer
et demande de laisser les versions Apple en attente. Aucun achat ni lancement
de build Apple. Voir [PLATEFORMES_APPLE.md](PLATEFORMES_APPLE.md).

## Validations et distribution : points encore ouverts

1. Contrôler visuellement les écrans sur appareil : logos principaux intégrés,
   couleurs d’accent passées au bleu APISNIX. Les anciens écrans ou ressources
   inutilisés de Linphone n’ont pas tous été supprimés.
2. Terminer la revue des écrans secondaires : certains liens d'aide et de
   confidentialité restent ceux de Linphone. Ne pas présenter ces liens comme
   la politique APISNIX. Les mentions de licence et d'auteur doivent rester.
3. Tester les nouveaux pilotes Android `.3` et Windows compact sur les appareils
   de Franck. Le premier pilote Windows fonctionne selon son retour ; cela ne
   valide pas ces évolutions ni tous les cas détaillés ci-dessous.
4. Vérifier connexion Asterisk, audio bidirectionnel, DTMF, casques, erreurs et
   reconnexion réseau avec des comptes de test dédiés.
5. Préparer les signatures de diffusion finale, la livraison des sources
   correspondantes de tous les composants et la procédure de mise à jour.
   Les pilotes actuels sont téléchargeables sur le site à la demande de Franck ;
   cela ne crée pas de nouvelle signature ni de release GitHub.
6. Ne pas promettre la réception Android en veille : pas de service push APISNIX
   configuré. Les bibliothèques Firebase restent dans la base mais le projet
   Firebase de démonstration amont a été retiré.

## Environnement et traçabilité

- Softphone construit depuis macOS/GitHub. Des interventions Asterisk distinctes
  ont ensuite été autorisées : audit en lecture, activation d'un poste pilote,
  puis ajout de quatre contextes et affectation de 26 postes supplémentaires
  après validation du pilote. Voir l'étude de
  supervision ; détails et sauvegardes d'exploitation exclus du dépôt public.
- Racine initialisée en Git ; dépôt public créé :
  https://github.com/FranckThiago/ApisnixPhone. Publication et lancement Windows
  autorisés explicitement par Franck le 15 septembre 2026. `apps/android` et
  `apps/desktop` restent des checkouts Git locaux détachés, exclus du dépôt racine.
- Sources/reconstruction : [architecture](ARCHITECTURE.md) et
  [opérations](OPERATIONS.md). Patches exportés, contrôle inverse d'application
  et `git diff --check` réussis.
- Aucun identifiant SIP reçu ou enregistré. Aucune migration serveur.
  La migration locale du paramètre Android est décrite dans NUMEROTATION_ANDROID.md.

### Extension CRM du 23 octobre — fiche et conférence pilote

Le SDK embarqué propose `setContact` (huit rubriques, identifiant et notes
facultatifs), limité à l’affichage en mémoire et à l’appel courant. Voir le
[contrat client](integration/INTEGRATION_API_FR.md). Le mode conférence est
expérimental : VICIdial garde la numérotation client et les qualifications ;
le téléphone conserve la session audio, sans l’ajouter à son Journal. La
[recette isolée](VICIDIAL_PILOT.md) a validé manuel/auto avec audio synthétique ; aucune compatibilité
commerciale des appels automatiques n’est encore affirmée.
