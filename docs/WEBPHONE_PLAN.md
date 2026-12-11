# ApisnixPhone Web — plan de réalisation et de reprise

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

## Alerte de connexion — 15 novembre 2026

Bandeau passif commun login/espace connecté : orange si audio > 600 ms ou pertes
> 5 % pendant 10 s, ou quatre incidents en 30 s. Sans mesure audio, seuil HTTPS
> 1 500 ms pendant 10 s et message distinct « Réponse du serveur lente ».
Retour sous 500 ms et pertes ≤ 5 % pendant 10 s, anciens incidents effacés.
Rouge après trois échecs sur au moins 4 s, hors ligne immédiat. Contrôles toutes
les 2 s après la réponse, timeout 4 s ; texte FR/EN/ES sans compteur technique.
Aucune action automatique sur les appels. Contrat : ARCHITECTURE ; publication :
OPERATIONS. Les builds conférence restent séparés.

## Première intégration dans un CRM — 23 octobre 2026

Version administrable publiée : connexion par phone dans un panneau intégré,
préparation du numéro depuis une fiche CRM, événements d’appel et nom de
supervision ApisnixPhone API. Domaines HTTPS et équipes gérés dans Administration
→ Intégrations CRM, sans rebuild. Session sans cookies tiers, autorisation
équipe/phone avant SIP, pas d’export automatique du profil ni des historiques.
Pilote HTTPS entre sites validé avec appels internes et média synthétique ;
matériel audio/mobile à valider chez le client. Pas de SSO, provisioning ou appel
automatique. [Parcours et périmètre détaillés](WEBPHONE_EMBED.md).


## Badge des appels manqués récupérés — 22 octobre 2026

Le badge rouge de Journal indique les appels manqués serveur non consultés,
même à la reconnexion et depuis les autres vues. Il reste visible après le
chargement automatique ; un clic sur Journal/Appels ou Manqués acquitte les
appels chargés. Les rappels conservent leur badge jaune, secondaire lorsqu’il
y a des manqués. [Flux partagé et règles de consultation](ARCHITECTURE.md#badge-des-appels-manqués-récupérés--22-octobre-2026).


## Journal après reconnexion — 22 octobre 2026

Dans « Tous les appels du poste », les entrants terminés sans réponse confirmée
s’affichent « Manqué », qu’ils aient sonné dans le navigateur ou échoué parce que
le poste était déconnecté. Chargement à la connexion puis actualisation chaque
minute ; filtre Manqués et compteurs du Journal utilisent ces mêmes entrées.
Un appel répondu ou une observation incomplète ne devient pas un manqué.
Depuis le 16 novembre 2026, un appel de groupe de sonnerie décroché par un
collègue (« Répondu par un collègue ») ou resté sans réponse et attribué ailleurs
(« Appel de groupe sans réponse ») s’affiche en neutre, jamais en manqué.
Le journal local du téléphone reste propre à cet appareil. Pas de récupération
des tentatives anciennes que le serveur n’avait jamais collectées.

## Annonces APISNIX — 13 octobre 2026

Les annonces rédigées dans l'administration du PBX s'affichent en cartes en
tête du Journal, comme dans l'administration, sous la connexion agent et dans
la supervision : icône par type, titre, texte, lien, croix « Masquer »
mémorisée par navigateur, alertes permanentes, lecture unique à l'ouverture de
l'espace (choix de Franck), démonstration fictive. ARCHITECTURE décrit la lecture directe du
flux public et ses garde-fous, PROJECT_STATE l'état en service ; publiée le
13 octobre (`20261013-annonces`), preuves et retour dans OPERATIONS.

## Connexion corrigée — 8 octobre 2026

Un SIP accepté ouvre aussi l’espace lorsque les données HTTP sont indisponibles,
en mémoire protégée sans écrasement du profil. Le formulaire empêche les tentatives
concurrentes jusqu’à la fin de l’ouverture. ARCHITECTURE décrit les garanties et
PROJECT_STATE les validations ; droits d’accès et classements serveur inchangés.

## Choix de conservation — 7 octobre 2026

Le stockage réel est sur APISNIX, facultatif dans Réglages ; désactivation et
bouton d’effacement explicites. Conditions de continuité après non-renouvellement
et guides FR/EN/ES alignés. Import automatique local arrêté. Nouvelle attribution
avec remise à zéro, 30 jours côté serveur et coupure d’appel admin dans le service
privé. ARCHITECTURE et PROJECT_STATE décrivent le fonctionnement courant ; les
choix V1 ci-dessous restent historiques.

**Référence produit et technique préparée le 18 septembre 2026.**
Début de réalisation envisagé le 19 septembre, sur demande de Franck.
Statut au 21 septembre : **lots 1 à 4 réalisés dans `webphone/`** (interface
complète, démonstration par défaut, adaptateur SIP.js testé en simulation) ;
lots 5 et 6 à faire — **aucun appel réel n'a encore été passé**.

## Récupération de l’affichage — 6 octobre 2026

Erreurs de rendu isolées par rubrique, écran de secours général et accès
`?connexion=manuelle` sans reconnexion automatique ni effacement de données.
Marqueur de récupération par onglet ; erreurs d’initialisation affichées au
formulaire. Cause du blocage Chrome initial non établie ; navigation privée
fonctionnelle confirmée par Franck. [Fonctionnement, limites et publication](OPERATIONS.md#récupération-de-laffichage--6-octobre-2026).


## 1. Reprendre dans une nouvelle conversation

Lire dans cet ordre :

1. `AGENTS.md`, puis ce document, qui porte le périmètre web courant.
2. [État du projet](PROJECT_STATE.md), pour distinguer les versions natives déjà
   produites de cette nouvelle application.
3. [Maquette navigable](design/webphone-maquette.html) : direction visuelle avec
   données fictives, sans microphone, connexion SIP ni appel réel.
4. Pour tout raccordement serveur : dépôt **privé** `FranckThiago/Gestion_CRM-APISNIX`,
   son `AGENTS.md`, `docs/TABLEAU_DE_BORD.md`, puis
   `docs/AUDIT_WEBRTC_20260918.md`. Clone Mac :
   `/Users/franckabouna/Projets_Claude/Gestion_CRM-APISNIX`.

Le dépôt courant est public : aucun compte client, mot de passe, clé, sauvegarde
ou journal de production ici. Les références détaillées du serveur restent dans
le dépôt privé. L'audit est daté ; vérifier l'état réel avant une future mutation.

**Action de reprise par défaut :** inspecter Git, développer l'application dans
`webphone/`, commencer en mode démonstration indépendant du PBX, vérifier le
rendu et les tests, puis préparer le pilote réel. Ne pas relancer une étude
EXE/MSI, de nouveaux certificats, un remplacement de PBX ou un CRM complet.

Le code web existe dans `webphone/` et les commandes de la section 13
fonctionnent. La prochaine étape est le lot 5 : créer `webphone/.env.local`
(ignoré par Git) avec `VITE_APP_MODE=live`, `VITE_SIP_DOMAIN` et
`VITE_SIP_WSS_URL` pris dans la fiche privée, puis dérouler la section 14 avec
le compte et la destination autorisés. Points à regarder en premier : le `+` et
le `#` dans l'URI (`#` est envoyé `%23`, le reste tel quel), les codes de refus
réellement renvoyés, et la chaîne micro Web Audio sur un vrai casque.

## 2. Demande confirmée et choix retenus

| Sujet | Décision / statut |
| --- | --- |
| Produit | Application web d'appels sous la marque APISNIX ; nom affiché ApisnixPhone |
| Public | Utilisateurs de postes SIP manuels sur PC ; appels sortants prioritaires |
| Motif | Éviter l'installation Windows et les demandes administrateur ; améliorer fortement l'interface |
| Téléphonie | Réutiliser le WebRTC fonctionnel du serveur ; conserver VICIdial en production |
| Design demandé | Belle application complète, colorée, inspirée de Ringover et Kavkom, avec drapeaux des pays appelés |
| Format | Espace de travail large avec journal/contacts et panneau d'appel persistant |
| Navigateur | Chrome et Edge sur PC prioritaires ; autres navigateurs selon essais et capacités détectées |
| Veille/mobile | Navigateur ouvert et PC éveillé acceptés ; réception mobile en veille hors périmètre |
| Certificats | Aucun achat, remplacement ou renouvellement imposé par ce projet ; HTTPS/WSS actuel valide à l'audit |
| Numérotation | Conserver le numéro voulu ; aucune insertion silencieuse de +237 ou d'un autre préfixe |
| Natif | Conserver les pilotes Windows/Android existants ; aucune suppression ou migration automatique |
| Aujourd'hui | Recherche, plan, maquette et documentation ; aucun déploiement ni intervention serveur |

Les détails d'interface, de stockage et d'outillage ci-dessous sont des **choix
d'implémentation proposés pour démarrer**, pas des fonctionnalités déjà livrées
ni des préférences personnellement validées une par une par Franck.

## 3. Résultat de la recherche et références

### Inspiration visuelle

Captures examinées dans Google Images puis sur les sites officiels le 18 septembre.

- [Ringover : passer et recevoir des appels](https://support.ringover.com/hc/fr/articles/13831637642257-Comment-passer-et-recevoir-des-appels) :
  espace clair, navigation et recherche, clavier accessible pendant le travail,
  drapeau près du numéro, contexte du contact et commandes visibles.
- [Kavkom : webphone](https://kavkom.com/informations-utiles/webphone-app/) :
  carte d'appel avec interlocuteur, commandes micro/clavier/attente/audio,
  intégration dans un espace de travail plus large que le clavier.

En tirer une hiérarchie lisible et un parcours fluide, avec logo, palette,
composants et contenus propres à APISNIX. Les captures tierces ne sont pas des
assets à intégrer dans le produit. Les fonctions affichées chez ces éditeurs
ne prouvent pas leur disponibilité sur notre PBX.

### Base téléphonique

L'interface existante utilise SIP.js 0.20.1. Pour la nouvelle application isolée,
**retenir SIP.js 0.21.2**, dernière release publiée affichée au contrôle, sous MIT.
La date de publication ancienne ne constitue pas une garantie de maintenance.
La version doit être figée et l'interopérabilité vérifiée sur le pilote.
Ne pas remplacer la bibliothèque servie au webphone VICIdial.

La [release officielle](https://github.com/onsip/SIP.js/releases/tag/0.21.2),
les [changements 0.21.1](https://github.com/onsip/SIP.js/releases/tag/0.21.1) et le
[guide de migration](https://github.com/onsip/SIP.js/blob/main/docs/migration-0.20-0.21.md)
expliquent les évolutions d'API, notamment le DTMF RTP et la suppression
d'anciennes options. Les déclarations TypeScript et le code du paquet npm
0.21.2 ont été inspectés localement : `SessionManager` expose les appels,
l'attente/reprise, le micro, le DTMF et le transfert. C'est une preuve d'API,
pas un test d'appel. Ne pas recopier les options de l'ancien script sans examen.

### Contraintes du navigateur vérifiées

- [Microphone](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) :
  HTTPS, permission utilisateur, erreurs distinctes pour refus, périphérique
  absent ou indisponible. La demande peut rester sans réponse ; prévoir cet état.
- [Sortie audio](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/setSinkId) :
  sélectionner un casque dépend de l'API, des permissions et du navigateur.
  Repli explicite sur la sortie système si le choix n'est pas disponible.
- [Lecture audio automatique](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay) :
  le son peut être bloqué. Traiter le rejet de `play()` et proposer « Activer le
  son », sans annoncer un casque fonctionnel avant lecture réussie.
- Multi-onglets (décision du 8 octobre 2026) : aucun verrou local à la connexion.
  Le contact PBX détermine le poste actif ; bannière jaune compacte et bouton
  « Reprendre ici » sur le poste déplacé, sans demander d’actualiser.
- [Pays et numéros](https://github.com/catamphetamine/libphonenumber-js) :
  métadonnées utilisables pour l'affichage ; éviter une validation trop stricte
  qui bloquerait des extensions ou préfixes autorisés par le PBX.

## 4. Architecture cible

```mermaid
flowchart LR
    A[Interface ApisnixPhone Web] --> B[Contrôleur téléphone persistant]
    B --> C[SIP.js et WebRTC du navigateur]
    C -->|WSS : signalisation| P[PBX existant]
    C -->|DTLS-SRTP : audio| P
    A --> L[Données locales de ce navigateur]
    H[Hébergement HTTPS séparé] -->|HTML CSS JS| A
    A -. évolution avec authentification dédiée .-> S[Journal central / supervision]
```

L'hébergement de l'interface sert les fichiers ; il ne transporte pas les appels.
Le média rejoint le PBX directement ou un relais TURN si un besoin est démontré.
Pas de proxy SIP maison, moteur audio réécrit, accès SQL/AMI depuis le navigateur
ou service Node permanent nécessaire pour la première version.

**Choix du socle :** React + TypeScript + Vite, CSS avec variables et composants
propres, SIP.js, libphonenumber-js, icônes Lucide et drapeaux SVG locaux. Une SPA
statique est suffisante ; pas de Next.js/SSR, Redux, CRM, Docker ou base serveur
ajoutés sans besoin concret. Le contrôleur SIP doit survivre à la navigation
entre Journal, Contacts et Réglages.

### Versions relevées dans le registre npm le 18 septembre

| Paquet / outil | Version de référence | Rôle |
| --- | --- | --- |
| Node local | 22.23.2 | Compatible avec les engines annoncés de Vite/Vitest |
| npm local | 10.9.8 | Gestion des dépendances et lockfile |
| react / react-dom | 19.3.0 | Interface |
| typescript | 6.0.3 | Typage ; version retenue pour la compatibilité du lint |
| vite | 8.3.0 | Développement et build statique |
| @vitejs/plugin-react | 6.1.1 | Intégration React ; plugins de compilation avancée optionnels, inutiles au départ |
| sip.js | 0.21.2 | SIP/WebRTC ; MIT |
| libphonenumber-js | 1.13.13 | Métadonnées des numéros ; MIT |
| lucide-react | 1.47.0 | Icônes cohérentes ; ISC |
| country-flag-icons | 1.6.20 | Drapeaux SVG ; MIT |
| vitest | 5.0.1 | Tests métier et contrôleur simulé |
| @playwright/test | 1.63.0 | Parcours automatisés isolés, sans connexion PBX |
| eslint / typescript-eslint | 10.10.0 / 8.70.0 | Lint ; TypeScript supporté de 4.8.4 à strictement moins de 6.1 |
| eslint-plugin-react-hooks / eslint-plugin-react-refresh | 7.1.1 / 0.5.7 | Règles React, compatibilité ESLint 10 déclarée |

Versions contrôlées comme publiées ; la combinaison complète n'a pas encore été
installée ou compilée. À l'initialisation, vérifier la résolution et les types,
figer les versions exactes et le lockfile, puis utiliser `npm ci`. Pas de mise
à jour arbitraire de SIP.js pendant le pilote. Types React vérifiés en 19.3.0.
TypeScript 7.0.2 est également publié, mais n'est pas retenu : la version
vérifiée de typescript-eslint annonce `<6.1.0`. Éviter cette incompatibilité dès
l'initialisation ; ne pas masquer un conflit avec `--force` ou `--legacy-peer-deps`.

## 5. Design et navigation

Voir la [maquette locale](design/webphone-maquette.html). Elle couvre le Journal,
les Contacts, les Favoris, les Réglages et un appel simulé. Ses chiffres et noms
sont fictifs. Elle n'est ni une application connectée ni un engagement à conserver
chaque détail pixel pour pixel après les essais.

### Disposition desktop

```text
┌──────────────────┬─────────────────────────────────┬──────────────────────┐
│ APISNIX          │ Journal d'appels      Recherche  │ Compte / état        │
│ ApisnixPhone     │ Vue et filtres                   │                      │
│                  │                                 │ Composer             │
│ Journal          │ Appels du navigateur             │ Pays + numéro        │
│ Contacts         │ Résultat · pays · heure · durée  │ Clavier / appeler    │
│ Rappels          │                                 │                      │
│ Audio            │ Détail / notes du contact        │ Appel en cours       │
│ Réglages         │                                 │ Identité · durée     │
│ Aide / profil    │                                 │ Micro / attente / fin│
└──────────────────┴─────────────────────────────────┴──────────────────────┘
```

- À 1440 px : navigation 200 px, centre flexible, panneau d'appel 330–360 px.
- À 1280/1366 px : navigation compacte 176 px, panneau 310–330 px ; aucun
  chevauchement du bouton Raccrocher, des numéros ou des titres.
- Entre 900 et 1100 px : rail d'icônes étiquetées au focus, centre simplifié.
- En dessous : panneau d'appel accessible via une vue dédiée ; bandeau d'appel
  persistant. Ne pas cacher une action essentielle dans un défilement horizontal.
- L'appel reste monté quand une vue change. Les fenêtres secondaires ne prennent
  jamais le focus au détriment du raccrochage.

### Boutons importants

Depuis le 15 octobre 2026, les boutons importants reprennent le style des
cartes d'agents du temps réel de supervision (bouton « Écouter », tuile
« sortie ») que Franck trouve beau et épuré : surface blanche posée, liseré
fin, texte encré en gras, icône devant, rayon 12 px, ombre très douce. L'action
principale (`.primary` : Se connecter, Nouveau contact, Enregistrer, Réessayer)
se distingue par un liseré et un texte vert foncé et une lueur verte (le vert
de l'écran de connexion, depuis le 16 octobre), jamais par un aplat. La déconnexion est une tuile carrée blanche à icône
rouge qui se teinte de rouge au survol. Dans la carte d'appel, Muet, Attente,
Clavier, Rappeler et Planifier sont des tuiles posées sur la carte ; Appeler
reste vert et Raccrocher rouge, Terminer reste jaune.

### Écran de connexion

Depuis le 16 octobre 2026, chaque produit APISNIX se reconnaît à la couleur de
son écran d'authentification (et de la couverture de son manuel) :
administration bleu ciel, écran agent bleu électrique et jaune, supervision
violet et indigo. ApisnixPhone est le vert de cette famille (`#10b981`,
`#059669`, `#34d399`). L'écran de connexion et la page `/lien` posent trois
halos flous en dégradé radial qui dérivent lentement en arrière-plan (32 à
40 s, aller-retour, immobiles sous `prefers-reduced-motion`), une carte de
connexion en verre (blanc à 88 % avec `backdrop-filter`) et le bouton
« Se connecter » épuré et bombé : fond blanc, liseré presque invisible, texte
vert foncé, rayon 10 px, ombre douce, survol vert pâle. Le logo garde son
liseré jaune et le trait jaune signe toujours l'accroche : le jaune reste
l'accent APISNIX, le vert dit « téléphone ». Le thème sombre garde les mêmes
halos sur un fond vert profond.

**Le vert entre dans l'application** (demande de Franck, 16 octobre : le vert de
la connexion « plus présent dans ApisnixPhone »). Jetons `--green` (`#059669`,
foncé `#047857`, vif `#10b981`, pâle `#ecfdf5` ; sombre `#34d399`) et
`--success` aligné sur la même famille. Le vert porte désormais toute action :
boutons principaux, survol des boutons secondaires et des tuiles d'appel,
entrée active du menu et sous-titre « ApisnixPhone » de la marque, libellés en
petites capitales (`.eyebrow`), anneaux de focus des champs, de la recherche et
du composeur, interrupteurs, survol du pavé, halo de la carte d'appel et
dégradés d'Appeler, Accepter et du bouton Téléphone compact. Le bleu reste la
marque APISNIX (logo, annonces, sélections, sens sortant, lettres de l'annuaire),
le jaune la signature (onglets, focus clavier, Terminer, trait d'accroche).
Les halos sont verts, jamais jaunes (Franck, 16 octobre) : anneau de l'avatar
et lueur de la carte d'appel, anneau du logo de connexion, anneau du bouton
Téléphone compact en appel. La carte « Temps en conversation » du Journal
utilise aussi un dégradé, un liseré et une horloge verts, en clair comme en sombre.

Dans le Journal, les qualifications restent lisibles à toutes les largeurs :
elles passent sous l'identité lorsque la ligne dispose de 800 px ou moins,
selon sa largeur réelle à côté du composeur. Les pastilles reviennent à la
ligne au besoin ; elles ne sont ni coupées ni masquées sur mobile. Le résumé
garde au plus deux qualifications, les autres restant dans le détail.
Quand la colonne pays est masquée (ligne de 580 px ou moins), le drapeau
du pays connu apparaît dans la ligne secondaire sous l'identité, à côté du
numéro pour un contact nommé ou du pays pour un numéro sans nom. Le repli national
France/Canada ci-dessous s'applique aux entrants ; aucun drapeau si le pays reste inconnu.

### Identité et tokens proposés

Le [logo original](../branding/apisnix-mark.png) est réutilisé intact ; sur téléphone et tablette, où le menu devient une barre basse sans marque, il signe l'en-tête du composeur au-dessus du pavé (demande de Franck, 8 octobre). Le bleu
historique APISNIX reste présent ; le jaune devient un accent mesuré.

| Token | Valeur proposée | Usage |
| --- | --- | --- |
| brand | `#1010FF` | Marque APISNIX : logo, annonces, sélections (actions en vert depuis le 16 octobre) |
| green | `#059669` / `#047857` / `#10b981` | Couleur propre d'ApisnixPhone : actions, menu actif, focus, Appeler |
| brand-soft | `#EEEEFF` | Fond discret de sélection |
| navy | `#111A35` | Navigation et panneau d'appel en thème sombre ; en thème clair, tous deux suivent la page (demandes de Franck, lot 4 puis 28 septembre) |
| yellow | `#F4C543` | Identité et accent ; texte sombre par-dessus |
| canvas | `#F5F7FB` | Fond principal |
| surface | `#FFFFFF` | Surfaces de travail |
| text | `#16213B` | Texte principal |
| muted | `#65718A` | Texte secondaire |
| border | `#E3E8F1` | Séparations légères |
| success | `#087B61` | Connecté / appel établi |
| danger | `#C6384B` | Raccrochage, manqué et erreur |
| warning | `#956300` | Attente et action requise |

Police système lisible pour éviter une requête externe ; Inter auto-hébergée
possible plus tard. Corps 14–16 px, titres 24–30 px, petit texte au moins 12 px.
Espacement sur base 4/8 px ; angles 10–18 px, pas de capsules partout.
Icônes 18–22 px, cibles tactiles 44 px, transitions 120–180 ms avec prise en
compte de la réduction des animations. Contraste à mesurer dans les écrans réels
(objectif texte courant 4,5:1). Couleur toujours doublée d'un libellé ou symbole.

### Écrans et états à réaliser

| Écran | Contenu et comportement |
| --- | --- |
| Connexion | Logo, identifiant et mot de passe ; domaine préconfiguré ; erreur lisible ; pas de jargon SIP en premier plan. Lien de connexion `#u=…&p=…` qui remplit et envoie le formulaire, puis s'efface de l'adresse, et générateur pour l'administrateur sur `/lien` (demande de Franck, 30 septembre ; format dans OPERATIONS) |
| Préparation audio | Choisir micro/casque, vérifier le niveau micro, écouter un son local sur clic ; état de permission explicite |
| Journal | Onglets Appels / Rappels ; liste d’appels recherchable, Tous/Sortants/Entrants/Manqués, date/durée/pays/résultat ; rappel depuis chaque ligne. Sur écran compact, cinq boutons de navigation gardent Appel au centre |
| Détail d'appel | Numéro réellement composé, dates, durée de conversation, issue observée, contact et note locale facultative. Issue en pastille : répondu vert, annulé/manqué/échec/refusé rouge, sans réponse/occupé jaune ambré, inconnu et résultats de groupe de sonnerie neutres ; icônes discrètes pour numéro/date/durée |
| Contacts | Création/modification/suppression locale, recherche, plusieurs numéros libellés ; pas d'import système automatique. Bascule **Tous / Favoris** dans la page : les favoris n'ont plus d'entrée de menu |
| Favoris | Vue de Contacts : cartes des raccourcis, action Appeler distincte pour éviter les appels accidentels |
| Audio | Enregistrements du poste de la personne, périodes Aujourd’hui / Hier / 7 / 30 derniers jours / 3 derniers mois, recherche nom/numéro/pays sur toute la période avant pagination par 50, effacement en un clic, servis par l'accès agent de la supervision : période, écoute en streaming, téléchargement, fichiers « en traitement » signalés ; ouverture automatique avec la ligne (`POST /api/line-session`, vérification du mot de passe par le PBX en lecture seule), session de service, jamais de lien public |
| Disponible | Panneau de composition, état connecté, saisie et collage ; bouton désactivé tant qu'un prérequis manque |
| Appel sortant | Identité, pays, étapes connexion/sonnerie, Annuler ; le temps de conversation commence au décroché |
| Appel entrant | Identité/numéro, Accepter/Refuser ; aucune réponse automatique héritée de VICIdial |
| Appel actif | Durée, micro, attente/reprise, clavier DTMF, volume, raccrochage ; écran utilisable au clavier |
| Appel en attente | État textuel, reprendre ; modifier l'UI après confirmation de la mise en attente |
| Fin d'appel | Résultat, durée, rappel volontaire, ajout au contact ; pas de rappel automatique |
| Réglages | Audio, affichage, comportement, données locales, informations du compte |
| Hors connexion | Message et bouton Réessayer ; aucune pastille Connecté si seul le WebSocket est ouvert |

## 6. Fonctionnalités et critères de livraison

**V1** signifie inclus dans l'application à construire. **Pilote** signifie
que l'interface peut être codée, mais que son usage réel doit être testé. **Suite**
reste une évolution séparée ; ne pas faire apparaître des boutons factices.

| Fonction | Niveau | Critère observable |
| --- | --- | --- |
| Connexion/déconnexion SIP | V1 + pilote | Enregistrement confirmé ; erreur terminale sans boucle de mot de passe |
| Appel sortant / annuler / raccrocher | V1 + pilote | Bon numéro, un seul appel par clic, nettoyage de session |
| Réponse/refus entrant | V1 + pilote | Réponse volontaire ; identité non interprétée comme du HTML |
| Micro muet / actif | V1 + pilote | Piste locale désactivée/réactivée et retour visuel exact |
| Attente / reprise | V1 + pilote | Re-INVITE accepté, audio réellement repris ; échec affiché |
| DTMF | V1 + pilote | RFC2833/telephone-event via WebRTC et serveur vocal testé |
| Choix micro et sortie | V1 + pilote | Permissions gérées, repli système, débranchement géré |
| Volume et sonnerie | V1 | Contrôle du son local ; ne pas confondre volume distant et gain microphone |
| Drapeaux et pays | V1 | Métadonnées d'affichage, ambiguïtés explicites, chiffres intacts |
| Journal du navigateur | V1 | Appels réellement observés, filtre et rappel, portée indiquée |
| Contacts/favoris/notes | V1 | Stockage local selon choix utilisateur, modification durable si activée |
| Recherche | V1 | Noms, numéros et pays affichés ; recherche insensible aux accents pour les noms |
| États réseau et messages utiles | V1 | Reconnexion progressive après connexion acceptée, aucune garantie de reprise d'un appel coupé |
| Raccourcis clavier | V1 | Entrée pour appeler seulement depuis la saisie prête ; Échap ferme un panneau, ne raccroche pas par surprise |
| Plusieurs onglets autorisés | V1 révisée le 8 octobre | Connexion autorisée ; ancien poste en pause avec bannière jaune et reprise explicite |
| Notifications système | Option V1 | Sur demande explicite, facultatives ; interface utilisable si refus |
| Statistiques personnelles | V1 limité | Calculées sur la vue du Journal choisie, portée affichée |
| Transfert simple | Pilote complémentaire | SIP REFER supporté par la bibliothèque ; droits et routage vérifiés avant activation |
| Double appel entrant | Pilote par compte | Attente confirmée avant réponse, bascule, isolation média ; [recette](DOUBLE_APPEL_PILOTE.md) avant extension |
| Transfert accompagné | Suite | Non activé |
| Journal central / enregistrements | Livrés (24–25 septembre) | Onglets Journal et Audio du webphone sur l'accès agent de la supervision : session de service par compte, poste isolé côté serveur, `/api` sur la même origine via le reverse proxy ; pas de lien public vers les audios. Journal du poste limité à 30 jours et 500 entrées par requête |
| Campagnes, robot d'appel, SMS, IA, CRM complet | Hors V1 | Pas de faux module pour imiter les concurrents |
| Vidéo, caméra, géolocalisation, partage écran | Hors périmètre | Aucune demande de permission correspondante |

Un appel simultané par défaut : `maxSimultaneousSessions: 1`. Le pilote explicite
`VITE_CALL_WAITING_LINES` permet deux appels ; détails dans [DOUBLE_APPEL_PILOTE](DOUBLE_APPEL_PILOTE.md). Depuis le
16 octobre, une admission explicite avant SessionManager refuse en 486 tout
nouvel entrant quand une session ou une préparation sortante occupe la ligne. Le transfert
accompagné ne peut pas être promis avec cette limite ou avec les limites PBX
actuelles. Afficher seulement les fonctions dont la capacité est activée et
vérifiée. L'interface doit rester complète pour les usages validés.

## 7. Réglages et valeurs initiales

Les réglages occupent deux colonnes indépendantes sur ordinateur : Audio à
gauche, Apparence → Appels → Données → Compte à droite, avec 16 px entre
les cartes. Sous le seuil mobile existant, elles s'empilent dans cet ordre,
Audio en premier. Les petites cartes n'attendent plus la hauteur du bloc Audio.
Le choix de densité est supprimé : il ne réduisait que la hauteur minimale
de certaines listes (62 à 50 px), sans agir sur les réglages. L'espacement
confortable devient unique ; l'ancien champ de profil `density` reste accepté
pour compatibilité, sans effet visuel et sans migration.

| Réglage utilisateur | Valeur initiale / règle |
| --- | --- |
| Langue | Français par défaut ; anglais et espagnol au choix sur l'écran de connexion et dans Réglages → Apparence (demande de Franck, 29 septembre), retenus par le navigateur |
| Apparence | Système par défaut (demande de Franck) ; clair et sombre au choix |
| Espacement | Affichage confortable unique ; sélecteur de densité retiré le 27 octobre 2026 |
| Affichage | Automatique (mobile à 920 px et moins), Mobile ou Ordinateur, choisi dans Réglages › Apparence et gardé par navigateur (Franck, 23 novembre 2026) ; `<html data-layout>` porte l’affichage effectif lu par le CSS (`src/app/layout.ts`) ; téléphone intégré toujours automatique |
| Blocs Audio | Réglages → Audio en trois blocs encadrés (demande de Franck, 8 octobre) : Micro (autorisation, périphérique, niveau fixe à 100 %, test, annulation d'écho, réduction de bruit), Écoute (casque/sortie, volume d'écoute), Sonnerie et sons (sonnerie, bibliothèque, sons de ligne, sons du clavier) |
| Micro | Périphérique système ; choix explicite possible |
| Autorisation du micro | Ligne dédiée dans Réglages → Audio (demande de Franck, 28 septembre) : état lu par l'API Permissions quand elle existe, bouton qui redemande l'accès, étapes de déblocage quand le navigateur a retenu un refus — aucune page ne peut alors le forcer à redemander |
| Sortie / casque | Sortie système ; choix seulement si API et permission disponibles |
| Volume d'écoute | 100 %, réglable jusqu'à 200 % (demande de Franck, 28 septembre) ; jamais assimilé au volume système. Barre et icône du haut-parleur colorées selon le niveau, dans une carte persistante sous le pavé ou la carte d’appel (sonnerie, conversation, attente, DTMF et fin d’appel), comme dans Réglages : rouge sous 40 %, orange de 40 à 69 %, vert de 70 à 119 %, marron de 120 à 150 %, noir au-delà de 150 % parce que l'amplification comporte des risques (écho chez le correspondant, saturation), avec l'indication en mots (demandes de Franck, 8 octobre). Jusqu'à 100 %, la voix passe par l'élément audio comme avant ; au-delà, pendant l'appel, par une amplification Web Audio avec limiteur (`RemoteVoice`), l'élément à pleine puissance servant de repli. Sonneries et sons générés passent par un limiteur commun |
| Sonnerie | Activée après interaction utilisateur ; choix simple de sons locaux |
| Sons du clavier | Activés ; tonalité DTMF locale sous chaque touche du pavé, jamais transmise |
| Annulation d'écho | Préférence activée si navigateur compatible |
| Réduction de bruit / gain automatique | Préférences activées ; ne pas garantir leur prise en compte par tous les matériels |
| Réponse automatique | Désactivée |
| Notifications système | Non demandées au chargement ; activation volontaire |
| Reconnexion réseau | Persistante après connexion acceptée, cadence plafonnée ; arrêt après rejet définitif ou départ volontaire |
| Pays par défaut | Aucun préfixe ajouté automatiquement |
| Historique persistant | Choix explicite « Conserver sur cet appareil », désactivé sur la première visite |
| Mot de passe mémorisé | Aucun stockage applicatif ; depuis le 21 septembre, enregistrement **proposé par le navigateur** dans son propre gestionnaire (Chrome, Edge) pour reconnecter après une actualisation, désactivé par une déconnexion volontaire |
| Journaux techniques | Désactivés par défaut ; diagnostic expurgé sur action utilisateur |
| Transfert | Masqué tant que non validé pour le pilote |

Un changement de micro pendant l'appel demande un remplacement de piste
contrôlé : conserver l'ancienne jusqu'au succès ; en cas d'échec expliquer et
revenir à la piste précédente. La préécoute/test micro ne doit jamais persister
en arrière-plan après fermeture du test. Pas de téléchargement automatique
d'un enregistrement audio de test.

### Paramètres de déploiement, hors écran utilisateur courant

Valeurs à récupérer dans la fiche privée, jamais dans un message client :

- `VITE_SIP_DOMAIN` et `VITE_SIP_WSS_URL` : informations publiques de connexion,
  aucune clé ni mot de passe dans une variable `VITE_*`.
- `VITE_APP_MODE=demo|live`, préférence demo pour tout développement/QA automatisé.
- `VITE_ENABLE_TRANSFER=false`, capacité après validation réelle.
- Configuration STUN/TURN : conserver la stratégie connue pour le pilote ;
  ne jamais incorporer un secret TURN durable dans un bundle public.
- `VITE_HISTORY_API_URL` : absent en V1 locale ; renseigner uniquement avec une
  authentification indépendante et un contrat d'accès approuvé.

Prévoir `.env.example` sans secret. Ne pas écraser un `.env` existant. Un écran
d'information peut montrer la version et l'état de connexion ; aucun formulaire
libre d'administration PBX, port réseau, secret AMI ou requête SQL.

## 8. Comportement téléphonique à implémenter

### Contrôleur persistant

Adapter `Web.SessionManager` derrière un `PhoneController` indépendant des vues.
Un `DemoPhoneController` expose les mêmes événements sans réseau. Le choix est
explicite ; une démo ne doit jamais créer de `WebSocket`, demander le micro ou
envoyer une requête vers le PBX. Elle affiche « Démonstration » en permanence.

API interne proposée : `connect`, `disconnect`, `call`, `answer`, `decline`,
`hangup`, `setMuted`, `setHeld`, `sendDtmf`, `setInputDevice`, `setOutputDevice`.
Abonnement d'état unique via React Context/useSyncExternalStore ou équivalent
simple. Protéger l'initialisation contre les doubles effets de développement.

Options SIP.js dont le nom a été vérifié dans le paquet 0.21.2 :

| Élément | Choix / raison |
| --- | --- |
| `aor` | Identité SIP du compte ; distincte de l'identité utilisateur VICIdial |
| `maxSimultaneousSessions` | `1` pour le premier pilote |
| `media.constraints` | `{ audio: true, video: false }` |
| `media.remote.audio` | Élément audio stable, hors vue qui se démonte |
| `userAgentOptions.authorizationUsername` / `authorizationPassword` | Saisie en mémoire uniquement |
| `userAgentOptions.contactParams` | `{ transport: 'wss' }`, conforme au parcours observé |
| `userAgentOptions.logConfiguration` / `logBuiltinEnabled` | `false` ; pas de trace SIP détaillée en production |
| `registrationRetry` | `false` : pas de boucle de REGISTER après refus |
| `reconnectionAttempts` | `0` : reprise gérée par le contrôleur, délais de 1 à 15 s après connexion acceptée (hors durée des requêtes) |
| `registererOptions` | `expires=300`, `refreshFrequency=50` : marge avant expiration négociée |
| `userAgentOptions.transportOptions` | URL WSS explicite, keep-alive 30 s (réel 24–30 s), trace SIP désactivée |
| `registerGuard` | Après connexion acceptée, interdit une reprise si contact différent ou inconnu |
| `optionsPingInterval` | Non défini au départ ; aucun ping agressif ajouté au PBX |
| `sendDTMFUsingSessionDescriptionHandler` | `true` pour le mode RTP correspondant au parcours existant |

Attente/reprise : `hold` / `unhold`, état confirmé par `onCallHold`.
Le succès de la promesse d'envoi n'est pas la confirmation distante.
Transfert : `transfer(session, target)` après validation ; suivre le résultat
réel avant de quitter l'appel ou d'afficher « Transféré ».

Codecs : commencer avec l'audio G.711 µ-law compatible avec l'existant. Ne pas
inventer une option `preferredCodec` de SIP.js : utiliser les capacités WebRTC
supportées si un ordre doit être imposé, puis vérifier l'offre/réponse. Éviter
les modifications SDP par expressions régulières. Préserver telephone-event
pour les DTMF. Ne pas activer de transcodage ou installer un codec serveur.

### Reprise après changement réseau — 13 octobre 2026

Après 10 s sans rétablissement, proposer « Se reconnecter » dans le bandeau
visible sur toutes les vues, hors appel. Reprise sans ressaisie ni fermeture
du profil, cadence manuelle limitée à 10 s. Une socket silencieuse est remplacée
en conservant le contact de cette session et le contrôle de propriété du PBX ;
jamais de reprise automatique d'une autre session ou d'un appel coupé.
Le navigateur est recontrôlé sur les changements réseau qu'il signale.
Détails et limites : ARCHITECTURE et OPERATIONS.

### États distincts

Connexion : `offline → connecting → registering → ready`, avec variantes
`auth-error`, `network-error`, `reconnecting`, `other-tab-active`.

Appel : `idle → dialing/ringing-in → ringing-out/connecting → active → held
→ ending → ended`, avec chemins d'échec/refus/annulation.

- WebSocket ouvert ≠ compte enregistré ; compte enregistré ≠ appel établi.
- Ne démarrer la durée de conversation qu'après `onCallAnswered`.
- Le média précoce/sonnerie ne doit pas être compté comme une conversation.
- Double clic Appeler verrouillé immédiatement ; DTMF sérialisé.
- Un 401/407 initial peut être un challenge normal traité par la bibliothèque ;
  ne pas l'afficher immédiatement comme mauvais mot de passe. Arrêter après
  un échec d'authentification terminal, un 403 ou un refus équivalent.
- En cas de perte réseau, ne pas rappeler ni reprendre un appel terminé
  automatiquement. Distinguer fin distante connue et interruption observée.
- Libérer pistes, sons et timers à la déconnexion. Une fermeture brutale
  de navigateur ne garantit pas l'envoi d'un BYE ; le serveur conserve ses règles.
- Aucun Web Lock. Vérifier le contact PBX toutes les 45 s ; deux réponses certaines
  indiquant un autre poste le mettent en pause, jamais en plein appel. Bannière
  jaune avec reprise explicite ; pas de bataille de réenregistrements automatiques.
  À la déconnexion, vérifier le contact avant tout désenregistrement ; si inconnu
  ou déplacé, fermer silencieusement. Le contrôle peut être retardé en arrière-plan.

## 9. Numéros, pays et drapeaux

Stocker séparément `rawInput`, `dialTarget` et les métadonnées d'affichage.

1. Conserver le contenu saisi pour l'affichage et le diagnostic local.
2. Nettoyer uniquement les séparateurs visuels explicitement permis
   (espaces, parenthèses, tirets). Depuis le 6 octobre, adapter le `+` initial :
   `+33` → `0033`, autres indicatifs → chiffres sans `+`. Ne pas ajouter un
   préfixe de carrier ; conserver les numéros nationaux, codes et zéros.
3. Montrer le numéro qui sera composé avant Appeler ; ne pas convertir
   silencieusement `00` en `+`, ni un numéro national en international.
4. Utiliser libphonenumber-js pour **afficher** pays/indicatif ; ne pas remplacer
   `dialTarget` par sa propriété normalisée `.number` lors de la composition.
   La récupération concordante d’une identité entrante ci-dessous est distincte.
5. Règles d'affichage demandées par Franck le 21 septembre, sans effet sur les
   chiffres composés : un numéro commençant par `0` (hors `00`) est lu comme
   national **France** (`NATIONAL_COUNTRY` dans `numbers.ts`) ; `1` suivi d'un
   indicatif régional (2–9) est lu comme Amérique du Nord, avec ou sans `+`.
   Le **Canada** est reconnu par la liste d'indicatifs fournie par Franck
   (`CANADIAN_AREA_CODES`, qui inclut à sa demande 600 et 888) ; les autres
   indicatifs donnent les États-Unis, sauf pays du plan +1 connu des métadonnées
   (Caraïbes). Avant trois chiffres d'indicatif : Canada. Précisé par Franck le
   28 septembre : le PBX compose l'international **sans `+`**, indicatif pays en
   tête (`41442201515` = Suisse). Tout numéro de plus de 6 chiffres sans `+`, sans
   `00` et sans `0` initial est donc lu avec son indicatif. `1001` et les numéros
   de 6 chiffres au plus restent « Numéro interne » ; indicatif inconnu : globe
   et « Pays non déterminé ».
   Règle entrante révisée le 26 octobre : Franck confirme que les numéros
   reçus sans indicatif proviennent actuellement de France ou du Canada.
   Neuf chiffres sans zéro initial → France ; dix chiffres commençant par
   01–09 → France ; dix chiffres sans zéro initial → Canada. Les séparateurs
   visuels sont ignorés pour ce classement seulement. Les autres formats
   nationaux restent inconnus. C'est une hypothèse métier à réviser si de
   nouveaux pays arrivent, pas une validation universelle. Les
   internationaux explicites +/00 et les formats internationaux complets de
   11–15 chiffres sans zéro initial sont validés par les métadonnées avant
   d’afficher un pays ; un indicatif incomplet ne suffit plus. Les extensions
   numériques de six chiffres au plus restent internes.
   À réception, `incomingNumber` accepte une identité SIP P-Asserted-Identity
   ou un nom purement numérique portant un international valide uniquement
   si le numéro national correspond exactement (ou avec son préfixe national),
   sans conflit entre les candidats. Privacy interdit cette récupération,
   les anonymes et extensions sont exclus. Un numéro déjà explicite est conservé.
   Le numéro reçu reste dans `rawInput` et `receivedNumber` du journal local ;
   le numéro complet récupéré sert à la carte, au rappel et au contact.
   Cette identité n’est pas une preuve d’authenticité de l’appelant. Si le PBX
   ne transmet pas l’indicatif, l’application ne peut pas le reconstruire.
   Le journal central et les anciens appels sans ces métadonnées gardent leur
   numéro brut ; leur pays ambigu est recalculé comme inconnu, sans migration.
   Le préfixe carrier `90033` suivi de neuf chiffres affiche France en sortie.
6. Un choix explicite dans un sélecteur d'indicatif peut insérer ce préfixe en
   le montrant ; le simple changement de langue/région ne modifie jamais la saisie.
7. Filtrer les caractères de contrôle et les URL SIP arbitraires ; construire
   une URI par l'API, avec test du traitement de `#`, `*` et du +. Pas de collage
   de texte libre dans des en-têtes SIP ou de HTML depuis l'identité distante.

Les drapeaux représentent le plan de numérotation, pas la position physique
du correspondant. Utiliser des SVG locaux, nom du pays accessible et repli
neutre ; les emoji de drapeaux ne sont pas un rendu fiable sur tous les Windows.

## 10. Données, confidentialité et sécurité de l'application

### Conservation sur le serveur — décision du 7 octobre 2026

La ligne réelle conserve automatiquement contacts, notes/tags, rappels, journal
du téléphone et réglages dans la base Hermes du service existant de supervision,
via `/api/webphone-profile`. L'option de conservation facultative sur l'appareil
et l'effacement global de la copie locale disparaissent des Réglages. La
déconnexion ferme les données en mémoire, sans supprimer celles du serveur.
Le chargement doit réussir avant l'ouverture du téléphone ; aucun repli vide
silencieux si le service est inaccessible. Erreurs de sauvegarde visibles et
réessai, attente des écritures au logout, confirmation d'un abandon non sauvegardé.
Depuis le 5 novembre, les qualifications seules sont reprises dans le journal
Supervision SIP des responsables autorisés ; options personnalisées par groupe,
rafraîchies sous une minute. Notes et contacts ne sont pas exposés.

Le profil suit le poste, sans accès superviseur via cette API ; le secret SIP
n'est pas conservé. Une révision refuse les écrasements concurrents.

Le Journal réel garde ses deux sources : **Cette ligne**, les appels PBX sur 30
jours, et **Journal du téléphone**, les appels observés par ApisnixPhone, notes et
tags compris, désormais conservés sur le serveur (1 000 appels ou 90 jours).
La supervision borne le journal central à 500 activités par réponse ; ses limites
et son état de synchronisation restent montrés. La démonstration reste fictive,
en mémoire, sans API. Statistiques sur la vue affichée, aucune facturation inventée.

Les anciennes données IndexedDB présentes sur cet appareil sont importées une
fois, sans effacer leur source : fusion par ID, priorité serveur ; préférences
locales reprises uniquement pour un profil serveur encore neuf. Le marqueur local
est posé après sauvegarde. Les données de session déjà disparues sont irrécupérables.
Langue, thème, volumes et options audio suivent la ligne ; casque, identifiants de
périphériques et autorisations du navigateur restent propres à l'appareil.
Ne pas enregistrer de mot de passe SIP dans localStorage, IndexedDB,
sessionStorage, URL, crash report ou télémétrie.

L'authentification SIP ne vaut pas un jeton de supervision. La session HTTP
agent ouverte par `/api/line-session`, les droits courants du poste et CSRF sont
vérifiés avant accès. Aucun compte superviseur ni URL publique d'enregistrement
n'est utilisé pour les données privées. Détails : ARCHITECTURE et dépôt privé.

### Frontend livré

- Dépendances et assets servis localement, pas de CDN d'exécution ni d'analytics
  tiers dans la première version. Conserver notices de licences.
- CSP adaptée aux assets et à l'endpoint WSS réellement choisi ; éviter
  `unsafe-eval`, liste de connexions bornée. Tester les sons `blob:` si utilisés.
- Politique de permissions : microphone de l'origine, caméra/géolocalisation
  interdites ; sélection des haut-parleurs selon besoin. Pas d'iframe par défaut.
- Pas de journal brut de SDP, SIP Authorization ou numéros clients dans Git.
  Export diagnostic volontaire : version, état, erreurs expurgées, sans secret.
- Les secrets TURN éphémères éventuels demandent un service de délivrance
  authentifié ; pas de secret permanent inséré dans le JavaScript public.

## 11. Protection de la production et déploiement prévu

L'audit du 18 septembre a validé TLS/WSS et observé le service existant, sans
enregistrement SIP ni test audio. Franck confirme le fonctionnement courant.
**Aucun chantier de certificat ou remplacement du webphone VICIdial à lancer
pour développer l'interface.** Les observations de maintenance restent séparées.

Pour un poste manuel, préserver le contexte d'appel, les restrictions, les
enregistrements, le groupe et toute suspension commerciale. Le critère de
supervision `is_webphone=N` reste conservé : utiliser un navigateur ne justifie
pas de modifier ce champ. Pas de changement collectif de modèle.

Développer sur localhost en démo. Hébergement statique HTTPS séparé du PBX
recommandé ; Hermes peut être étudié via ses procédures existantes, sans supposer
un accès libre ni déployer dans la supervision. Une URL telle que
`phone.apisnix-crm.com` est une **proposition**, pas un DNS autorisé ou créé.

Préparer un dossier de release versionné, assets hachés, index HTML non mis en
cache longtemps. Pas de service worker/offline en V1 : éviter une interface
périmée pendant les appels. Aucune mise à jour forcée pendant un appel actif.
Retour : réactiver uniquement la release frontend précédente. Une éventuelle
adaptation de compte aura son propre snapshot et retour ciblé dans le dépôt privé.

Pas de restart/reload Asterisk, modification DNS/pare-feu, modèle partagé,
certificat ou compte client sans périmètre d'intervention concret autorisé.
La demande du plan ne les autorise pas. Le build local n'en a pas besoin.

## 12. Organisation du code à créer

Créer **`webphone/` à la racine**, pas `apps/web`, car `apps/` est ignoré et
réservé aux checkouts natifs. Ne pas modifier l'exclusion globale `apps/` pour
ce nouveau produit. Ajouter des exclusions ciblées pour node_modules, coverage
et sorties générées seulement au moment de la réalisation.

```text
webphone/
  package.json, package-lock.json, index.html
  tsconfig.json, vite.config.ts, eslint.config.*
  .env.example
  public/                         logo, sons locaux, config non secrète
  src/
    app/                          shell, navigation, fournisseurs d'état
    components/                   boutons, listes, filtres, dialogue, drapeau
    features/
      auth/                       connexion et préparation audio
      calls/                      panneau et états d'appel
      history/                    journal et détail
      contacts/                   contacts, favoris, notes
      settings/                   préférences et données locales
    telephony/                    contrat, contrôleur SIP.js, contrôleur démo
    domain/                       numéros, appels, types métier
    storage/                      adaptateurs mémoire / IndexedDB
    styles/                       tokens et composants
  tests/                          métier / contrôleur / parcours simulés
```

Garder les couches minces : pas de framework de plugins, bus global complexe,
abstraction SIP multilibrairie ou bibliothèque de composants entière si quelques
composants suffisent. Aucun secret ou client réel dans les fixtures.

## 13. Ordre de réalisation et commandes attendues

| Lot | Travail concret | Livrable / condition de sortie |
| --- | --- | --- |
| 0 | Lire les références, inspecter Git, choisir un emplacement isolé | Changements préexistants préservés ; aucun accès prod implicite |
| 1 | Initialiser React/TS/Vite et scripts ; tokens, logo et shell | Build et typage passent ; mode demo explicite |
| 2 | Journal, Contacts, Favoris, Réglages et panneau d'appel | Écrans complets, états vides/erreurs, maquette traduite en vrais composants |
| 3 | Domaine numéros, stockage, contrôleur démo et transitions | Tests ciblés ; aucune communication PBX pendant la QA |
| 4 | Adaptateur SIP.js et gestion audio | Enregistrement et appels prêts à être essayés, secrets en mémoire |
| 5 | Pilote autorisé et disponible | Audio, DTMF, attente, règles métier et enregistrements réellement vérifiés |
| 6 | Release HTTPS et validation finale | Publiée le 21 septembre : `20260921-webphone-2` réactivée à la demande de Franck ; fonctionnement hors navigateur intégré signalé, WSS et RTP bidirectionnels sans perte vérifiés ; appels entrants/sortants et audio confirmés par Franck ; test A/B distinct ; reprise dans OPERATIONS.md |

Les lots 1–4 peuvent démarrer sans connaître le compte pilote ni l'URL publique.
Ne pas laisser ces deux choix bloquer le travail d'interface. Ne pas annoncer
le lot 5 réussi à partir d'un contrôleur démo ou d'une négociation WSS seule.

Scripts à fournir dans `webphone/package.json` :

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run typecheck
npm run lint
npm run test -- --run
npm run build
npm run preview -- --host 127.0.0.1
```

À exécuter depuis `webphone/` **après sa création**, avec le Node identifié.
Sur ce Mac, `/usr/bin/git` a rencontré une licence Xcode non acceptée lors des
travaux précédents ; une alternative Git fonctionne dans
`~/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/fallback/git`.
Ne pas accepter la licence Xcode ou changer la configuration système pour une
simple opération Git. Sur une autre machine, découvrir l'outil disponible.

Le navigateur intégré sert à vérifier l'interface locale. Les tests automatisés
de téléphonie utilisent uniquement le contrôleur simulé et des destinations
fictives ; aucun appel externe automatique lors d'un build ou d'une CI.

## 14. Vérifications et critères d'acceptation

### Tests métier et parcours simulés indispensables

- Préservation exacte des chiffres, zéros, + et extensions ; aucun préfixe
  implicite après saisie, collage, sélection de contact ou rappel historique.
- Pays +33/+237, indicatif partagé +1, numéro local, incomplet et numéro interne.
- Un clic/un appel ; refus d'un deuxième appel ; navigation sans perte de session.
- Sonnerie/183/décroché/fin : durée et issue correctes, aucun appel manqué sortant.
- Attente refusée, micro muté, permission ignorée/refusée, casque absent ou retiré.
- Erreur terminale d'authentification sans retry agressif ; réseau perdu sans
  rappel automatique ; deuxième onglet autorisé, ancien poste en pause hors appel et reprise explicite par bannière jaune.
- Identité distante ou note contenant du HTML rendue comme texte.
- Aucun secret dans stockage persistant, logs, URL ou export ; profils locaux
  séparés et mode demo distinct des données d'un compte réel.

### Contrôle visuel réel

Examiner à 1440×900, 1366×768 et 1024×768, plus une largeur étroite de repli.
Tester zoom 125/150 %, longues identités, clavier, focus, états vides,
permissions refusées et message réseau. Mesurer les contrastes ; aucun bouton
coupé, aucune colonne inutilisable. Les nombres fictifs restent propres au mode
démo ; aucune fausse statistique dans une session live.

### Pilote sur PC avec casque — distinct des tests précédents

1. Sélectionner le compte et la destination de test autorisés ; vérifier qu'ils
   ne sont pas en usage concurrent. Lire les règles du dépôt privé.
2. Vérifier l'enregistrement, l'audio bidirectionnel, le bon numéro et le codec.
3. Vérifier DTMF sur serveur vocal, micro, attente/reprise, raccrochage des deux côtés.
4. Contrôler routage, limitations et enregistrements du seul pilote.
5. Tester déconnexion/reconnexion, changement de casque et un réseau client réel.
6. Activer un transfert seulement après son essai et celui des limites de ligne.

Documenter ce qui est réellement prouvé. Un test de build n'est pas un test
audio ; une connexion WSS n'est pas une autorisation d'appeler toutes les routes.

## 15. Points restant à choisir, sans bloquer le développement

| Point | Défaut de travail / moment nécessaire |
| --- | --- |
| Compte pilote disponible | À désigner avant connexion réelle ; aucune copie de compte active automatique |
| Destination et créneau d'essai | Avant le premier appel ; pas de numéro client pris au hasard |
| URL et hébergement | https://phone.apisnix-crm.com, hébergement statique Hermes publié le 21 septembre |
| Historique central, audios et données du téléphone | Journal/audio via session agent ; profil conservé sur Hermes depuis le 7 octobre |
| Transfert / double appel | Transfert masqué ; double appel limité au pilote explicite, recette terrain avant généralisation |
| TURN | Aucun achat/déploiement préventif ; décision selon échec réseau identifié |

Le choix d'un contexte pilote et de l'hébergement n'a pas été demandé à nouveau
pendant la recherche : ils ne sont pas requis pour construire et montrer
l'interface. Pas de renouvellement de certificat exigé comme préalable.

### Planifier un rappel (formulaire revu le 22 octobre 2026)

Depuis le journal, une fiche contact, la fin d’appel ou la page Rappels avec
un numéro saisi. Réduit le 11 décembre 2026 (comme « Quand rappeler ? » de l’écran
agent) : un champ date, un champ heure, motif facultatif ; la grille du mois, les
listes heures/minutes et le récapitulatif sont retirés. Les raccourcis (15 minutes, une heure, demain…) sélectionnent
le créneau ; seul « Planifier le rappel » l’enregistre. Les jours passés sont
refusés et la date/heure doit encore être future au moment de confirmer.
Textes et dates suivent la langue FR/EN/ES. La page Rappels a aussi un bouton
« Nouveau rappel » (formulaire du calendrier de la barre du haut).
État de publication : voir PROJECT_STATE.

## 16. Livraison et reprise après chaque lot

**Lot 4 livré le 21 septembre**, avec les retours de Franck : adaptateur SIP.js,
sensibilité du micro, rappels planifiés (non prévus au plan initial), règles de
pays ci-dessus, thème Système par défaut, menu qui suit le thème, bouton
Téléphone central sur mobile. Non fait : transfert (`VITE_ENABLE_TRANSFER` sans
effet), tonalité de retour d'appel locale, export de diagnostic, Playwright.

**Lots 1 à 3 livrés le 21 septembre** dans `webphone/`. Écarts assumés par
rapport à ce plan : thème sombre et palette de commandes ajoutés (carte blanche
de Franck) ; bouton Appeler vert et Raccrocher rouge, le bleu restant la couleur
d'action générale ; jaune `#FFD21F` plus proche du logo que le `#F4C543` proposé ;
tests Playwright et `@playwright/test` non installés, parcours vérifiés à la main
dans le navigateur intégré ; préparation audio réelle, notifications réelles,
Web Lock et statistiques étendues reportés au lot 4, car ils n'ont de sens
qu'avec une vraie ligne. Détail des vérifications : PROJECT_STATE.

**Préparation livrée le 18 septembre :** ce plan et la maquette HTML autonome.
Rendu examiné à 1280×720, 1024×768 et 390×844 dans le navigateur intégré ;
navigation pendant un appel simulé, micro, attente, clavier, fin d'appel,
recherche/filtres, favoris et ajout d'un contact fictif contrôlés.
Syntaxe JavaScript valide et aucune erreur console observée pendant
ces parcours. Ce contrôle ne valide ni SIP ni l'audio d'un casque. Les lots
de code, leurs tests et le pilote de la section 13 restent à réaliser.

Mettre à jour ce plan (état des lots), PROJECT_STATE, ARCHITECTURE/OPERATIONS
si leur description change, puis AI_CHANGELOG. Les détails de toute intervention
serveur restent dans le dépôt privé. Après validation, committer le code et sa
documentation puis pousser dans le dépôt approprié selon AGENTS.md, sans
redemander de confirmation sauf consigne contraire.

Phrase utilisable dans une nouvelle conversation :

> Reprends ApisnixPhone Web depuis AGENTS.md et docs/WEBPHONE_PLAN.md. Développe
> l'interface prévue dans webphone/, en partant de la maquette locale, avec le
> WebRTC existant comme cible. Commence en mode démo, préserve les travaux
> présents et la production, puis prépare le pilote réel suivant les règles
> et l'audit du dépôt privé Gestion_CRM-APISNIX.

Les fichiers locaux permettent la reprise sur ce Mac. Sur une autre machine,
récupérer la branche publiée du dépôt ; les changements non committés ne sont
pas synchronisés automatiquement et ne font pas partie de la mémoire distante.

### Capture micro directe — 14 octobre 2026

Le réglage de sensibilité est retiré. La piste originale est toujours envoyée
à 100 %, y compris avec un ancien profil à un autre niveau. Le test micro
utilise un analyseur séparé, sans transformation de la piste envoyée.
L’ancienne chaîne décrite ci-dessous est supprimée ; le volume d’écoute et
les traitements natifs écho/bruit restent réglables. La sonnerie ne programme
plus de notes tant que le contexte audio est suspendu. Les onglets mobiles
gelés/fermés ne sont toujours pas réveillés par ce correctif.

### Historique : correctif du cycle de vie micro — 28 septembre 2026

La chaîne de sensibilité du micro possède une destination par appel. Au
raccrochage, `MicPipeline.close()` libère entrée, gain et destination ; le
contexte audio partagé reste ouvert. SIP.js arrêtant les pistes envoyées,
réutiliser une destination entre deux appels rendait les suivants muets quand
la sensibilité différait de 100 %. Régression couverte à 50/150/200 %, avec
contrôle distinct du trajet direct à 100 %. Aucun changement visible du guide.


### Notifications après premier appel — 14 octobre 2026

Proposition Activer / Plus tard, une seule fois par navigateur, après le
premier appel sortant terminé (y compris échec) ou entrant répondu puis terminé.
Pas sur un simple appel manqué, pas en démo ni pendant un appel. Autorisation
native demandée uniquement au clic ; refus respecté, choix local conservé,
activation manuelle dans Réglages toujours disponible. Sur mobile, affichage
par worker de notifications dédié, sans push ni cache ; page ouverte et
réception SIP nécessaires. Ce réglage ne change ni le micro ni la qualité audio.

## Choix de sortie en appel — 16 octobre 2026

Le choix Audio → Casque / sortie est aussi disponible sur la carte d’une
conversation active ou en attente. Même liste de périphériques réels, mise
à jour après capture, branchement/débranchement et retour dans la page ;
bouton Actualiser les sorties. Depuis le 20 octobre 2026, sur la carte
d’appel, ce choix tient dans une seule icône casque en haut à droite, à la
manière de l’iPhone : un appui ouvre un petit menu avec les sorties (coche
sur la sortie active) et Actualiser les sorties ; clic extérieur ou Échap le
ferme. La page Audio garde la liste déroulante complète. Le nom système reste celui fourni par le
navigateur, sans supposer qu’il s’agit de l’écouteur. Si aucune autre sortie
n’est exposée ou si la sélection n’est pas supportée, afficher la limite et
orienter vers les écouteurs/contrôles système. Aucun faux bouton forçant un
écouteur inexistant. Les manuels clients restent inchangés.

## Double appel envisagé — 16 octobre 2026

Franck demande la faisabilité de mettre A en attente pour répondre à B.
Possible comme évolution distincte, non activée : proposer Répondre en mettant
en attente / Refuser, attendre la confirmation de mise en attente de A avant
acceptation de B, reprendre A si B échoue, afficher clairement la conversation
qui reçoit le micro. Séparer sessions, sorties, mute, DTMF, raccrochage,
chronomètres, notes et historique. Adapter les limites PBX uniquement sur un
pilote autorisé. Risques à tester : voix envoyée au mauvais correspondant,
double lecture, reprise muette après renégociation, raccrochage du mauvais
appel et confusion des journaux. Couvrir appels quasi simultanés, annulation,
perte réseau, retour au premier appel et navigateur mobile. La protection
à une conversation demeure le comportement livré.
