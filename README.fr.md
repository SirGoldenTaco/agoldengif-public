<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Crée des GIF fluides et compacts à partir de vos vidéos, sur votre propre ordinateur. Pour Windows et Linux.

- **Ouvrir** une vidéo (MP4, MOV, MKV, WebM, AVI…) ou un GIF existant, un WebP animé ou un APNG (choisissez-le, déposez-le ou collez-le), pour le rogné, le recadrer, l’accélérer, le redimensionner ou le réduire. Rien n’est envoyé nulle part.
- **Rogner et recadrer :** la vidéo se lit avec une barre de rognage (faites glisser le début et la fin, définissez-les sur l’image actuelle, avancez image par image) et une boîte de recadrage (Gratuit, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Trouver la boucle** cherche où la partie sélectionnée se répète, pour un GIF sans saut.
- **Créer :** GIF (avec **gifski** s’il est sur votre ordinateur, les GIF les plus beaux, jusqu’à 50 ips ; sinon avec ffmpeg), WebP animé, MP4 (avec ou sans son) ou APNG. Options : taux d’images par seconde, largeur, vitesse (0,25×–4×), normal, inversé ou boomerang, qualité, un curseur « fichier plus petit », **tenir sous N Mo** (il le réduit jusqu’à ce qu’il tienne, par exemple 10 Mo pour Discord), une légende, miroir, **Boucler indéfiniment** (désactivé au départ : activez-le pour un GIF qui se répète), lissage de la couture d’une boucle, et un **rendu couleur** (noir et blanc, sépia, chaud, froid, vif, délavé ; la vidéo dans l’éditeur l’affiche avant que vous ne créiez le GIF).
- **Enregistrer** le place dans C:\Users\<vous>\aGolden\aGoldenGIF\Files (ou le dossier que vous choisissez dans Paramètres → Enregistrement). Appuyez sur l’aperçu d’un GIF que vous avez créé pour le voir en plus grand.
- **Sur une fenêtre d’ordinateur large** (1200 de large ou plus) : sans vidéo ouverte, une grande zone de dépôt au centre de la fenêtre, et ce que vous avez créé en bandeau en dessous. Avec une vidéo ouverte, la vidéo remplit la fenêtre : lecture, image par image, la chronologie, le rognage, la forme de recadrage et **Créer un GIF** sont dans un panneau en dessous, et **Options** ouvre tous les autres réglages dans un panneau au-dessus. Les fenêtres plus étroites conservent leur disposition.
- **Créer des GIF depuis des liens** (facultatif, désactivé : Paramètres → Liens, et Internet activé dans Paramètres → IA/Internet) : une zone où vous collez le lien d’une vidéo (YouTube, Reddit, X, TikTok…), éventuellement seulement une partie ; **yt-dlp** télécharge cette vidéo sur votre ordinateur. Les conditions d’utilisation de certains sites n’autorisent pas le téléchargement : utilisez-le uniquement là où c’est permis. Avec Liens désactivé, un lien déposé sur la fenêtre n’est pas téléchargé : l’application indique que les Liens sont désactivés.
- **✨ IA** (facultatif, désactivé : choisissez qui répond dans Paramètres → IA/Internet, qui commence à Désactivé, puis activez **✨ IA** en dessous) : **Dites-le** (« GIF fluide sous 10 Mo pour Discord ») définit les options pour vous ; **Idées de légendes** suggère des légendes pour l’image à l’écran. Qui répond est votre choix : **Claude** (votre propre clé, `api.anthropic.com`), **OpenRouter** (votre propre clé, `openrouter.ai`), **Autre service** (toute adresse et clé compatibles OpenAI que vous saisissez), les trois uniquement avec Internet activé, ou **Sur cet ordinateur** (Ollama à `127.0.0.1:11434` : rien ne quitte votre ordinateur). Plusieurs peuvent être cochés : chaque ✨ demande alors lequel répond. Avec un service payant, vous le payez, par requête.
- **Sauvegarde (facultatif, désactivé) :** l’icône de sauvegarde à côté de Paramètres. Des copies des réglages de cette application dans les endroits que vous choisissez : un dossier (les dossiers OneDrive, Google Drive et Dropbox fonctionnent aussi), une clé USB, ou WebDAV / Nextcloud (une adresse que vous saisissez). Vos clés sont incluses dans une copie uniquement lorsque vous la verrouillez avec un mot de passe (AES-256-GCM).
- **Paramètres → Journaux :** l’application conserve une courte liste de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko) ; rien n’est envoyé. **Exporter mes journaux** sauvegarde une copie avec votre nom d’utilisateur, le nom de cet ordinateur, votre dossier personnel, vos adresses e-mail et Internet et vos clés retirées, et l’affiche avant que vous ne l’enregistriez.
- **L’IA commence à Désactivé et Internet commence désactivé.** Jusqu’à ce que vous choisissiez une IA dans Paramètres → IA/Internet, aucun bouton ✨ n’apparaît nulle part dans l’application et rien n’est jamais envoyé à une IA. Tant que Internet est désactivé, rien dans l’application ne passe en ligne, sauf les vérifications de mise à jour (leurs propres interrupteurs).
- **Rien n’est activé au départ.** Chaque interrupteur dans Paramètres, et chaque option activé/désactivé pour le GIF (Boucler indéfiniment, Miroir, Conserver le son), commence désactivé.

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Créer"></a><br><b>Créer</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Paramètres (tout désactivé, chemins fictifs)"></a><br><b>Paramètres (tout désactivé, chemins fictifs)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application créée à partir de ce code (le petit libellé *Web* à côté de son nom est le mode d'aperçu dans lequel elles ont été prises). Les chemins affichés sont fictifs (`C:\Users\You\…`).</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt chaque paramètre, un écran à la fois. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** le redémarre. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent confirmation avant de fermer.

Sur un ordinateur, les étapes forment un chemin en haut de l'écran (cliquez sur n'importe quelle étape pour y accéder directement) ; chaque étape est un panneau avec **What you changed** et **Undo** pour chaque modification, à côté de ses paramètres présentés sous forme de grandes cartes, avec Back et Next toujours visibles. Si vous fermez en cours de route, il rouvre à la même étape. Welcome peut **bring settings from another aGolden app** sur cet ordinateur (son thème, sa langue, sa barre aGoldenHub et ses bascules Window) : désactivé au départ, affiché uniquement si une autre application aGolden les a enregistrés, et rien ne quitte l'ordinateur.

## Les outils

Les GIF sont créés par des outils gratuits sur votre ordinateur. **Paramètres → Outils** liste chacun d'eux, s'il est trouvé, et à quoi il sert :

- **ffmpeg** (nécessaire) : lit la vidéo et crée des fichiers WebP, MP4 et APNG (et des GIF si gifski n'est pas présent).
- **gifski** (facultatif) : les GIF les plus beaux.
- **yt-dlp** (uniquement avec « Créer des GIF à partir de liens » activé).
- **ImageMagick** (facultatif) : uniquement pour ouvrir les fichiers WebP animés.

Un outil non trouvé a un bouton **Obtenir** (ffmpeg et ImageMagick : Windows ; gifski et yt-dlp : Windows et Linux ;
il faut que Internet soit activé dans Paramètres → IA/Internet). Uniquement lorsque vous l'appuyez, et uniquement après avoir indiqué quel fichier, quelle taille, et d'où, il télécharge le fichier officiel de cet outil depuis ses propres publications GitHub : ffmpeg depuis [les builds FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) et
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Le fichier est vérifié par rapport à la SHA-256 fournie par GitHub pour lui
avant toute autre chose, puis placé dans le dossier d'outils aGolden partagé (ImageMagick : son propre installateur s'ouvre). Les téléchargements vont dans
un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chacun d'eux). yt-dlp, une fois obtenu de cette manière, a aussi **Obtenir la dernière version** (les sites changent, et
yt-dlp suit). Sur Linux, ffmpeg et ImageMagick sont installés avec la commande affichée dans la liste (par exemple
`sudo apt install ffmpeg`). Chaque outil a aussi un bouton **Son site web**.

Les outils obtenus avec **Obtenir** sont conservés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, donc un outil obtenu dans l'une d'elles est trouvé par les autres : obtenez-le une seule fois. Le fichier choisi avec **Choisir un fichier…** est examiné en premier, puis ce dossier, les dossiers d'installation habituels et le PATH.

Vous avez déjà un outil ailleurs ? L'application le trouve aussi dans ses dossiers d'installation habituels (version la plus récente en premier), dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** pour pointer vers votre copie (mémorisée uniquement sur cet appareil ; **Oublier mon choix** l'annule). Il ne cherche jamais dans les dossiers propres aux autres applications. Lorsque ffmpeg est manquant, l'application le dit dès son ouverture.

## Paramètres

Chaque interrupteur commence à l'état **désactivé** : Créer des GIF à partir de liens, ✨ IA, Minimiser et Fermer dans la zone de notification, Démarrer avec Windows (Linux : Démarrer lorsque je me connecte), Demander avant de quitter, Rechercher les mises à jour au démarrage de l'application, Installer immédiatement lorsque j'appuie sur Rechercher les mises à jour, et Afficher la barre aGoldenHub en bas de l'application. Le thème suit le réglage clair ou sombre de votre système jusqu'à ce que vous en choisissiez un. **Paramètres → IA/Internet :** **Internet** commence à l'état **désactivé** (tant qu'il est désactivé, rien dans l'application ne passe en ligne, sauf les vérifications de mises à jour, qui ont leurs propres interrupteurs ; Créer des GIF à partir de liens et Obtenir nécessitent qu'il soit activé) et **Qui répond ✨** commence à **Désactivé** (aucun bouton ✨ nulle part, rien n'est envoyé à une IA). **Sauvegarde** est désactivé. Les journaux sont conservés uniquement sur cet ordinateur.

- **Sur une fenêtre large**, chaque groupe est une carte, en 2 ou 3 colonnes, avec une recherche en haut (elle trouve aussi les correspondances proches), et Mises à jour et la Zone de danger en travers du bas. **Emplacement de l'application** affiche le .exe (AppImage) avec **Afficher** et **Déplacer…** (Démarrer avec Windows et les raccourcis le suivent).
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée par mot de passe) est envoyée aux emplacements que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (uniquement lorsque Internet est activé), à chaque modification, une fois par jour ou uniquement lorsque vous appuyez. **Verrouiller avec un mot de passe** chiffre la copie (AES-256-GCM, clé dérivée de votre mot de passe avec scrypt) ; **Récupérer** montre d'abord ce qu'une copie changerait, puis la rétablit. Les copies sont conservées dans `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) et aux emplacements que vous avez choisis.
- **Journaux :** l'application conserve une liste courte de ses propres erreurs uniquement sur cet ordinateur (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide). Rien n'est envoyé. **Exporter mes journaux** enregistre une copie après avoir retiré d'abord les détails personnels (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriez.
- **Grand texte :** la taille du texte est le zoom réel de la fenêtre ; 150 % et 200 % de texte comptent comme une fenêtre plus étroite lorsque la mise en page est choisie, la rangée du haut reste une seule rangée (Rechercher les mises à jour et Paramètres deviennent des icônes si nécessaire), et les fenêtres contextuelles restent à l'intérieur de la fenêtre.
- **Écrans tactiles :** balayez vers la gauche ou vers la droite pour changer d'onglets.

## Installation

Téléchargez le fichier le plus récent depuis [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) :

- **Windows :** `aGoldenGIF.exe` (rien à installer).
- **Linux :** `aGoldenGIF.AppImage` : autorisez-le à s'exécuter en tant que programme (`chmod +x`), puis lancez-le.

L'application vérifie les mises à jour uniquement lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les choses](#where-it-keeps-things)), jamais à côté. **Paramètres → Emplacement de l'application →
Déplacer…** le fait pour vous : il copie l'application dans le dossier que vous choisissez, Démarrer avec Windows et vos raccourcis le suivent, il
redémarre depuis là et l'ancien fichier est supprimé.

## Ce qu'il envoie sur Internet

De lui-même : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos vidéos sont
transformées en GIF sur votre ordinateur et ne le quittent jamais. **Internet** (Paramètres → AI/Internet) est désactivé par défaut : tant qu'il est
désactivé, rien dans l'application ne passe en ligne, à l'exception des vérifications de mise à jour (leurs propres interrupteurs), et les outils qu'il lance (yt-dlp, ffmpeg) sont
lancés hors ligne.

- **Créer des GIF à partir de liens** (uniquement si vous l'activez ainsi que Internet, et uniquement lorsque vous appuyez sur Capturer) : yt-dlp télécharge cette
  vidéo depuis son site, qui voit votre adresse IP comme pour tout téléchargement.
- **✨ AI** (uniquement si vous choisissez qui répond, activez ✨ AI, et appuyez sur Set it up ou Caption ideas) : Say envoie vos mots,
  la taille de la vidéo, la durée du clip et les options actuelles ; Caption ideas envoie une petite image de l'image
  à l'écran. Jamais la vidéo. Ils sont envoyés à l'IA que vous avez choisie, avec votre clé : `api.anthropic.com`
  (Claude), `openrouter.ai`
  (OpenRouter ; les modèles gratuits sont exécutés par des fournisseurs qui peuvent conserver ce que vous envoyez, et la carte l'indique), l'adresse que
  vous avez saisie (Other service), les trois uniquement avec Internet activé, ou nulle part hors de cet ordinateur (On this PC, `127.0.0.1:11434`).
  **Refresh** demande à ce service sa liste de modèles.
- **Sauvegarde vers WebDAV / Nextcloud** (uniquement si vous ajoutez cet emplacement, et uniquement tant que Internet est activé) : la copie des paramètres va
  à l'adresse que vous avez saisie, avec le nom d'utilisateur et le mot de passe d'application que vous avez fournis.
- **Obtenir / Obtenir la dernière** (uniquement avec Internet activé, lorsque vous appuyez dessus et répondez oui) : demande à la page de publication GitHub de cet outil
  (api.github.com) la dernière version, puis télécharge ce fichier unique.
- **Vérifier les mises à jour :** demande à la page Releases de ce dépôt la dernière version.
- **Son site web :** ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivé au départ) ajoute une barre qui les parcourt. Les deux sont
  des liens simples : rien n'est chargé ni envoyé tant que vous ne cliquez pas sur l'un d'eux.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenGIF` :
  `Settings` (ses paramètres, l'emplacement des outils que vous avez choisis, vos clés IA si vous en ajoutez, chiffrées, et `logs` avec ses propres erreurs), `Files` (vos GIF, sauf si vous choisissez un autre dossier dans Paramètres → Enregistrement), `Backups` (les copies de Backup sur cet ordinateur, une fois qu'il en crée une) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seul votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenGIF`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les Raccourcis et mots de passe (vos clés IA, ainsi que les mots de passe WebDAV et Backup) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau : uniquement pendant l'exécution de l'app, vous devez donc les saisir à nouveau la prochaine fois).
  Celui qu'une version antérieure conservait en texte clair est chiffré la première fois qu'il est lu.
- **L'IA démarre sur Désactivé et Internet est désactivé.** Jusqu'à ce que vous choisissiez une IA dans Paramètres → AI/Internet, aucun bouton ✨ n'apparaît nulle part dans l'app et rien n'est jamais envoyé à une IA.

**Paramètres → Enregistrement → Modifier…** choisit un autre dossier ; **Utiliser le défaut** revient en arrière. Lorsque vous le modifiez, l'app demande si vous souhaitez déplacer ce qui est déjà enregistré : rien ne se déplace depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **Dossier de cette app** → **Ouvrir** ouvre le dossier où elle conserve tout, et **Emplacement de l'app** affiche le .exe (AppImage) lui-même, avec **Afficher** et **Déplacer…**.

## Ce qu'il écrit sur votre ordinateur

Pendant que l'application s'exécute, elle recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Paramètres` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte quitte alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'en lit rien ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne.

Les GIF que vous enregistrez, dans C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux : ~/aGolden/aGoldenGIF/Files ; ou votre dossier choisi) ; pendant que vous travaillez, un dossier temporaire qui lui est propre
(aperçus, images, le GIF en cours de création), supprimé lorsque l'application se ferme ; dans son dossier `Paramètres` : ses paramètres,
vos clés IA (uniquement si vous en ajoutez, chiffrées), sa liste d'erreurs (`logs\errors.txt`), les choix de Backup (`backup.json`), son apparence
pour la configuration de démarrage des autres applications aGolden (`look.json` : thème, langue, barre aGoldenHub et bascules de fenêtre), et l'emplacement des outils
que vous avez choisis avec Choisir un fichier… ; les copies de Backup dans `Backups` et les emplacements que vous avez choisis (uniquement lorsque Backup en crée une) ; les téléchargements d'outils dans
un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chacun d'eux).

La configuration de démarrage **bring settings from another aGolden app** ne lit que les fichiers `look.json` des autres applications aGolden dans
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), sur cet ordinateur.

**Entrée du menu Démarrer :** Windows en reçoit une pour l'application la première fois qu'elle affiche un avis. À chaque démarrage, l'application vérifie que cette entrée (et une copie épinglée à la barre des tâches) ouvre le `.exe` que vous gardez, pour que son icône et l'entrée fonctionnent encore après une mise à jour. Rien d'autre dans le menu Démarrer n'est touché.

## Licences

Les outils ne font pas partie de l'application : vous les obtenez vous-même, de leurs créateurs respectifs, sous leurs propres licences (ffmpeg :
GPL dans les builds de BtbN ; gifski : AGPL-3.0 ; yt-dlp : Unlicense ; ImageMagick : sa propre licence). Le fichier de licence d'un outil est conservé
à côté de lui dans le dossier de l'application lorsque son téléchargement en contient un.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une seconde copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

Si la fenêtre cesse de répondre pendant longtemps (une grande GIF en cours de création), elle n'est jamais rechargée d'elle-même : après une minute, une fenêtre contextuelle demande **Continuer d'attendre** ou **Recharger** (le rechargement fait perdre la GIF sur laquelle vous travaillez).

Lorsqu'une mise à jour échoue, l'écran de mise à jour indique ce qui a mal tourné, avec un code par étape, et **Copier les détails** (et **Enregistrer dans un fichier…**) avec votre nom d'utilisateur, le nom de l'ordinateur, les e-mails, les clés et les adresses IP masqués. Rien n'est envoyé.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque publication est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque publication indique le commit et fournit un lien vers la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a généré chaque fichier. Avec le [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 and VirusTotal :** chaque version liste le SHA-256 de chaque fichier et lie son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a aucune adresse à laquelle envoyer des journaux ou des rapports.
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres, vos clés IA, son journal d'erreurs et les outils que vous lui avez indiqués. **Les fichiers que vous avez enregistrés restent** à moins de cocher la case ci-dessous, tout comme les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous voulez qu'ils disparaissent.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et montre exactement ce qui part et ce qui reste ; rien ne se passe à moins que vous ne disiez Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les GIF que vous avez enregistrés restent**, à moins de cocher **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non cochée au départ). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application ne part que s'il ne reste rien dedans.

**Manuellement :**

**Windows :** Fermez-le (aussi depuis la zone de notification) et supprimez `aGoldenGIF.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenGIF`
(son dossier `Files` contient ce que vous avez enregistré, et `Backups` les copies de Sauvegarde : gardez-les si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent aussi : ne supprimez ce dossier que si aucune application n'en a besoin).

**Linux :** Fermez-le (aussi depuis la zone de notification) et supprimez `aGoldenGIF.AppImage`, puis `~/aGolden/aGoldenGIF`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Licence

MIT, voir [LICENSE](LICENSE). Les outils gratuits qu'il utilise ont leurs propres licences (voir ci-dessus). Un projet de loisir, fourni en l'état, sans garantie.
