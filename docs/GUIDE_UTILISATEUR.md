# ApisnixPhone — guide d'utilisation

ApisnixPhone est votre téléphone professionnel dans le navigateur : rien à
installer, vous ouvrez la page, vous vous connectez, vous appelez.

Les captures de ce guide viennent de la démonstration : noms et numéros sont
fictifs. Version décrite : ApisnixPhone Web 0.1.0.

<!-- Mise en page du PDF (webphone/scripts/build-guide-pdf.mjs) : une image
titrée "gauche" ou "droite" se place sur ce côté, avec à côté d'elle le texte
qui la suit jusqu'au prochain titre, à la prochaine image ou au prochain
tableau. Plusieurs images
sur une même ligne s'affichent côte à côte, légendées par leur texte
alternatif. Une hauteur dans le titre ("gauche 90mm", "60mm") remplace la
taille par défaut ; l'ajuster pour éviter les blancs en bas de page.
Versions anglaise et espagnole : GUIDE_UTILISATEUR.en.md et .es.md, captures
dans guide/en et guide/es ; les garder alignées sur ce texte. La capture
00-accueil vient de l'accueil public apisnix-crm.com, pas de la démonstration :
la refaire avec webphone/scripts/home-screenshot.mjs. -->

## Avant de commencer

- Un ordinateur avec **Chrome ou Edge** à jour, et une connexion stable. Safari
  fonctionne pour appeler, mais il est déconseillé : les sons d'annonce n'y sont
  pas fiables.
- Un **casque avec micro** : c'est lui qui fait la qualité de vos appels.
- Votre **identifiant** et votre **mot de passe**, ou un **lien de connexion**,
  remis par votre administrateur.
- Gardez l'onglet ouvert et l'ordinateur éveillé : si la page est fermée ou le
  PC en veille, vous ne recevez plus d'appels.

## 1. Se connecter

Ouvrez [https://apisnix-crm.com](https://apisnix-crm.com) et choisissez la carte
**ApisnixPhone**, ou allez directement sur
[https://phone.apisnix-crm.com](https://phone.apisnix-crm.com).

![Page d'accueil](guide/00-accueil.png)

![Écran de connexion](guide/01-connexion.png "gauche 55mm")

En haut du formulaire, choisissez votre **langue** : Français, English ou
Español. Le navigateur la retient ; elle se change aussi dans Réglages →
Apparence. Saisissez ensuite votre identifiant et votre mot de passe, puis
**Se connecter**.
ApisnixPhone n'enregistre jamais votre mot de passe. Votre navigateur peut vous
proposer de le retenir : si vous acceptez, une actualisation de la page vous
reconnecte toute seule (Chrome, Edge) ou préremplit le formulaire (Safari).
**Refusez sur un ordinateur partagé.**
Vous avez reçu un **lien de connexion** ? Cliquez dessus : la ligne se connecte
toute seule, sans rien saisir. Il contient votre mot de passe : ne le partagez pas.

| Message | Que faire |
| --- | --- |
| Identifiant ou mot de passe refusé | Vérifiez la saisie (majuscules, zéros). L'application ne réessaie pas toute seule. |
| Connexion au serveur impossible | Vérifiez votre réseau, puis réessayez. |
| Cette ligne est déjà ouverte dans un autre onglet | Fermez l'autre onglet ApisnixPhone. Si vous venez de vous déconnecter dans cet onglet, actualisez la page. |

Après une déconnexion, vos identifiants restent prêts : cliquez sur **Se reconnecter**.

Un carillon retentit et la pastille verte **Ligne prête** apparaît : vous pouvez
appeler. Au premier appel, le navigateur demande l'accès au **microphone** :
choisissez **Autoriser**. Refusé par erreur ? Réglages → Audio → **Autoriser le
micro** le redemande, ou indique comment le débloquer si le navigateur a retenu
le refus.

## 2. L'écran principal

![Journal d'appels](guide/02-journal.png "88mm")

- **À gauche**, le menu : Journal, Contacts, Audio, Réglages. Les Rappels se
  trouvent dans le Journal, sous l’onglet **Rappels**. Votre
  compte et le bouton rouge **Se déconnecter** sont en bas ; le même bouton se
  trouve en haut à droite.
- **Au centre**, la page choisie.
- **À droite**, le téléphone, son **volume** et vos prochains rappels. Ils restent là quelle que soit la page : vous pouvez consulter vos rappels ou vos enregistrements sans quitter votre appel.
- **En haut**, la recherche, la **date et l'heure** et l'état de la ligne. Un clic sur la date ouvre le calendrier de vos rappels et **Nouveau rappel**.
- **Selon les messages en cours**, les **Annonces APISNIX** : astuces, factures, nouveautés.
  Chaque annonce s'affiche une seule fois, à votre première connexion ; la croix la ferme avant.

## 3. Passer un appel

![Composer un numéro](guide/03-composer.png "gauche")

Tapez le numéro au clavier de l'ordinateur ou sur le pavé, puis **Appeler** ou
la touche **Entrée**. Vous pouvez aussi taper un **nom** : les contacts
correspondants sont proposés.

> ☎️ Pour joindre un **numéro français**, trois façons d'écrire le numéro :
> - **0** puis le numéro : 06 12 34 56 78
> - **33** puis le numéro sans le 0 : 33 6 12 34 56 78
> - **0033** puis le numéro sans le 0 : 0033 6 12 34 56 78
> Les trois formes fonctionnent, avec ou sans le **+** devant (+33 6 12 34 56 78).

**Volume**, sous le clavier, règle le son que vous entendez, même pendant l'appel. Un clic sur le haut-parleur coupe le son, un autre le rétablit. La tonalité des touches se coupe dans Réglages → Audio, **Sons du clavier**.

**« Peut-être »** : si le numéro n'est pas dans vos contacts, un nom peut s'afficher avec cette étiquette. Il vient de l'annuaire APISNIX : faites-le toujours confirmer.

Une tonalité « toup toup » accompagne la sonnerie, puis un bref « gling »
confirme le décroché. Le chronomètre démarre alors, jamais pendant l'attente ;
avant, le bouton rouge indique **Annuler**.

## 4. Pendant l'appel

![Appel qui sonne](guide/04-sonnerie.png "62mm") ![Appel en cours](guide/05-en-appel.png) ![Micro coupé, appel en attente](guide/06-muet-attente.png)

- **Muet** (touche `M`) coupe votre micro : le correspondant ne vous entend
  plus. Une étiquette jaune « Micro coupé » le rappelle.
- **Attente** (`H`) met le correspondant en attente ; un compteur indique depuis combien de temps il patiente. **Reprendre** le récupère.
- **Clavier** (`K`, ou les chiffres) envoie des touches à un serveur vocal
  (« tapez 1… »).
- **Raccrocher** termine l'appel.

![Outils d'équipe pendant l'appel](guide/20-equipe.png "droite 62mm")

**Transfert et aide** (si votre superviseur les a activés) : la zone **Équipe** apparaît sous l'appel.

- **Transférer** : choisissez un collègue connecté de votre groupe. **Transfert direct** : son téléphone sonne et l'appel vous quitte dès qu'il décroche ; s'il ne répond pas, vous gardez votre client. **Attente puis appeler** : votre client patiente en musique pendant que vous parlez d'abord à votre collègue.
- **Demander de l'aide** : écrivez un court message. Votre superviseur est prévenu et sa réponse s'affiche ici.

![Choix du transfert](guide/22-transfert.png "58mm") ![Pendant que vous parlez à votre collègue](guide/24-consultation-commandes.png "58mm")

Après **Attente puis appeler**, une fois votre collègue en ligne :

- **Conférence à trois** : le client revient, vous parlez tous les trois ; **Quitter la conférence** les laisse ensemble.
- **Relier et quitter** : le client et votre collègue sont mis en relation, vous êtes libre.
- **Raccrocher le tiers** termine l'appel du collègue et vous rend votre client ; **Raccrocher les deux** termine tout.

Raccourcis inactifs pendant la saisie ; Échap ne raccroche jamais.

## 5. À la fin de l'appel

![Fin d'appel](guide/07-fin-appel.png "gauche 120mm")

L'application indique l'issue et la durée. Vous pouvez, en quelques secondes :

- **qualifier** l'appel avec un ou plusieurs tags (Intéressé, À rappeler,
  Rendez-vous…) ;
- écrire une **note** ;
- **planifier un rappel** : « Dans 15 min », « Dans 1 h », « Demain 9 h »,
  « Lundi 9 h » ou une date précise, avec un motif facultatif ;
- **Rappeler** tout de suite, **Ajouter** le numéro à vos contacts, ou
  **Terminer**. Appeler quelqu'un d'autre depuis le Journal, les Contacts ou
  les Rappels ferme aussi cette carte : rien n'est perdu, tags et note sont
  déjà enregistrés.

Si un appel échoue, à cause du micro ou d'un refus du serveur, un encadré rouge
en donne la cause. Si cela se répète, transmettez le code affiché à votre
administrateur : il reste visible dans le détail de l'appel du **Journal**.

## 6. Recevoir un appel

![Appel entrant](guide/09-appel-entrant.png "droite 94mm")

Le téléphone sonne avec la sonnerie choisie dans les Réglages, passe au premier
plan et le titre de l'onglet affiche « Appel entrant… ».

Choisissez **Accepter** ou **Refuser** : l'application ne répond jamais à votre
place.

Un appel laissé sans réponse devient **Manqué** et une pastille rouge apparaît
sur le Journal ; elle s'efface quand vous l'ouvrez.

## 7. Le journal d'appels

![Détail d'un appel](guide/08-journal-detail.png "gauche")

Les appels sont regroupés par jour. Filtrez par **Tous / Sortants / Entrants /
Manqués** ou cherchez un nom, un numéro ou un pays. Le bouton de rappel relance
l'appel ; un clic sur la ligne ouvre son détail.

- **Tous les appels du poste** : les 3 derniers mois, y compris les appels
  passés depuis un autre appareil. Actualisé chaque minute.
- **Journal du téléphone** : les appels vus par ApisnixPhone, avec vos tags et notes, sauvegardés sur votre ligne.

## 8. Les rappels

![Rappels](guide/12-rappels.png "droite")

Ouvrez **Journal**, puis **Rappels**. Vos rappels sont classés **À faire
maintenant**, **Plus tard aujourd'hui** et **À venir**. **Nouveau rappel** en crée un sans attendre un appel.

Cinq minutes avant l'heure, le repère devient **jaune** ; l'heure passée, il devient **rouge**, avec « En retard ». Il est visible depuis toutes les pages, à côté du clavier.

**Rappels de groupe** : si votre superviseur les utilise, **Prendre et appeler** réserve le rappel pour vous et lance l'appel.

Pour chaque rappel : **Appeler**, reporter d'une heure, marquer comme fait ou
supprimer. **Un rappel se clôt tout seul dès que vous avez joint la personne.**

## 9. Vos enregistrements

![Enregistrements de la ligne](guide/18-audio.png "gauche")

La page **Audio** rassemble les enregistrements des appels de votre poste. Ils
apparaissent **quelques minutes après la fin de l'appel** (« En traitement » en
attendant).

Choisissez Aujourd’hui, Hier, 7 jours, 30 jours ou **3 derniers mois**, puis **Écouter** dans la page ou **Télécharger** le
fichier. Vous ne voyez que les enregistrements de votre poste.

L'onglet **Messagerie vocale**, à côté d'**Enregistrements**, contient les messages laissés sur votre boîte vocale, si votre poste en a une.

Rien à saisir : l'accès s'ouvre avec votre ligne. En cas d'échec, **Réessayer** ; sinon, contactez APISNIX.

## 10. Retrouver les audios les plus longs

![Audios classés du plus long au plus court](guide/21-audio-longs.png "droite")

Les appels les plus longs sont souvent les meilleurs exemples pour travailler et former.

- **1.** Ouvrez **Audio** dans le menu.
- **2.** Choisissez la période, par exemple **30 derniers jours**.
- **3.** En haut à droite, choisissez **Plus longs d'abord**.

La liste est alors classée du plus long au plus court, avec la date de chaque appel et sa durée en vert. **Écouter** ou **Télécharger** pour réutiliser l'exemple.

## 11. Réglages

![Réglages](guide/13-reglages.png "droite")

- **Poste connecté** : identifiant, serveur et état de la ligne. Une capture
  de cet écran aide le support.
- **Audio** : autorisation et choix du micro et du casque, sensibilité,
  **Tester le micro**, réduction de bruit et sons. **Enregistrer 10 s et m'écouter** vous fait entendre ce que votre correspondant entend ; rien n'est conservé.
- **Volume d'écoute** : 100 % par défaut, jusqu'à **200 %**. Préférez un
  casque au-delà de 100 %.
- **Apparence** : langue, thème Clair, Sombre ou Système, affichage Automatique, Mobile ou Ordinateur.
- **Appels** : notifications du système.

![Choix de la sonnerie](guide/19-sonneries.png "gauche 48mm")

- **Sonnerie** : huit sons, calmes ou bruyants. Touchez un son pour le choisir ;
  ▶ permet de l’écouter sans le choisir.
- **Données de la ligne** : **Conserver mes données sur APISNIX** permet de les
  retrouver ailleurs. Désactiver retire la sauvegarde ; **Supprimer mes données**
  efface contacts, notes, rappels et journal du téléphone. Attendez la confirmation.
  Données indisponibles : la ligne fonctionne, les ajouts restent dans la session.
  Hors appel, reconnectez-vous ou contactez votre administrateur.
- **Conservation** : sans renouvellement ou après résiliation, la continuité des
  données n’est pas garantie. Une réattribution peut les supprimer définitivement.
  Appels et audios consultables sur 3 mois.
- **Compte** : votre identifiant, la version, **Se déconnecter**.

## 12. Sur téléphone ou petite fenêtre

![Journal sur mobile](guide/16-mobile-journal.png "gauche 42mm") ![Téléphone sur mobile](guide/17-mobile-telephone.png)

Le menu passe en bas de l'écran, avec le bouton vert **Téléphone** et l'accès
**Audio** toujours visibles.

Pendant un appel, un bandeau reste visible sur toutes les pages, avec son
bouton **Raccrocher**.

## En cas de problème

| Ce que vous voyez | Que faire |
| --- | --- |
| « Cette ligne est ouverte sur un autre appareil » | **Un compte = un seul appareil à la fois** : ce poste se met en pause. **Reprendre la ligne ici** la récupère. Si ce n'est pas vous, prévenez votre administrateur. |
| « Connexion perdue », « Appel interrompu » ou deux notes descendantes | Le réseau a coupé. Patientez quelques secondes, vérifiez votre réseau et rappelez : un appel n'est **jamais** rappelé automatiquement. |
| « Votre superviseur vous a déconnecté » | Votre superviseur a fermé votre ligne, tout de suite ou après votre appel. Quand vous pouvez reprendre, cliquez sur **Se reconnecter**. |
| Affichage bloqué | Hors appel, ouvrez [la connexion manuelle](https://phone.apisnix-crm.com/?connexion=manuelle). Vos données sont conservées. |
| « Le microphone est bloqué » | Réglages → Audio → **Autorisation du micro**, ou icône à gauche de l'adresse → Microphone → Autoriser. |
| « Aucun microphone trouvé » | Rebranchez le casque, puis vérifiez Réglages → Audio. |
| Bouton « Activer le son » | Cliquez dessus : le navigateur avait bloqué le son. |
| On vous entend mal, voix hachée | Souvent le Wi-Fi : rapprochez-vous de la borne ou passez en filaire. |

## Bon à savoir

- **Raccrochez avant de fermer ou recharger la page.** Une protection tente
  de terminer l’appel au départ ; une coupure brutale peut retarder sa libération.
- Le drapeau indique le pays du **numéro**, pas l'endroit où se trouve la
  personne. Pour un appel reçu sans indicatif fiable, le pays reste indéterminé.
- Pour toute question sur votre compte ou vos droits d'appel, contactez votre
  administrateur APISNIX.
