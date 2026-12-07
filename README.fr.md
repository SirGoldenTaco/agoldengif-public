<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenGIF

Crée des GIFs fluides et de petite taille à partir de vos vidéos, sur votre propre ordinateur. Pour Windows et Linux.

- **Ouvrir** une vidéo (MP4, MOV, MKV, WebM, AVI…) ou un GIF, un WebP animé ou un APNG existant (sélectionnez-le, déposez-le ou collez-le) pour le rogner, le recadrer, accélérer, redimensionner ou le compresser. Rien n'est téléchargé nulle part.
- **Rogner et recadrer :** la vidéo est lue avec une barre de découpage (faites glisser le début et la fin, définissez-les à l'image actuelle, avancez image par image) et une zone de recadrage (Libre, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Trouver la boucle** recherche l'endroit où la partie sélectionnée se répète, pour un GIF sans saut.
- **Créer :** GIF (avec **gifski** lorsqu'il est sur votre ordinateur, les GIFs les plus beaux, jusqu'à 50 ips ; sinon avec ffmpeg), WebP animé, MP4 (avec ou sans son) ou APNG. Options : fréquence d'images, largeur, vitesse (0,25×–4×), normal, inversé ou boomerang, qualité, un curseur "fichier plus petit", **adapter à N Mo** (il le réduit jusqu'à ce qu'il corresponde, par exemple 10 Mo pour Discord), une légende, miroir, **boucle infinie** (désactivée au début : activez-la pour un GIF qui se répète), lissage de la jonction d'une boucle.
- **Enregistrer** le place dans C:\Users\<you>\aGolden\aGoldenGIF\Files (ou le dossier que vous choisissez dans Paramètres → Enregistrement).
- **Créer des GIFs à partir de liens** (facultatif, désactivé : Paramètres → Liens) : une zone où vous collez un lien vidéo (YouTube, Reddit, X, TikTok…) et éventuellement seulement une partie de celle-ci ; **yt-dlp** télécharge cette vidéo sur votre ordinateur. Les conditions d'utilisation de certains sites n'autorisent pas le téléchargement : utilisez-le uniquement lorsque cela est autorisé.
- **✨ Claude** (facultatif, désactivé : Paramètres → Claude, avec votre propre clé API Claude) : **Dites-le** ("GIF fluide de moins de 10 Mo pour Discord") définit les options pour vous ; **Idées de légendes** suggère des légendes pour l'image affichée. Vous payez Anthropic pour cela, par requête.
- **L'IA reste invisible jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités de l'IA** est désactivé au départ : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, chaque paramètre d'IA est désactivé et rien n'est jamais envoyé à une IA.
- **Rien n'est activé au départ.** Chaque interrupteur dans les Paramètres, et chaque option on/off pour le GIF (Boucle infinie, Miroir, Conserver le son), est désactivé au départ.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes, à l'exception de l'anglais, ont été traduites avec un modèle d'IA local puis vérifiées : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Settings → Language** permet de la modifier à tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue étant écrite dans son propre nom. Chaque texte est contenu dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Créer"></a><br><b>Créer</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Paramètres (tout désactivé, chemins inventés)"></a><br><b>Paramètres (tout désactivé, chemins inventés)</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, générées à partir de ce code (le petit label *Web* à côté de son nom indique le mode prévisualisation dans lequel elles ont été prises). Les chemins affichés sont inventés (`C:\Users\You\…`).</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton Fermer demande une confirmation.

## Les outils

Les GIFs sont créés par des outils gratuits sur votre ordinateur. **Settings → Tools** liste chacun d'eux, s'il est trouvé, et à quoi il sert :

- **ffmpeg** (requis) : lit la vidéo et crée WebP, MP4 et APNG (et des GIFs quand gifski n'est pas présent).
- **gifski** (facultatif) : les GIFs avec le meilleur rendu visuel.
- **yt-dlp** (uniquement avec Créer des GIFs à partir de liens activé).
- **ImageMagick** (facultatif) : uniquement pour ouvrir les fichiers WebP animés.

Un outil non trouvé a un bouton **Obtenir** (ffmpeg et ImageMagick : Windows ; gifski et yt-dlp : Windows et Linux).
Seulement lorsque vous appuyez dessus, et seulement après avoir indiqué quel fichier, sa taille et sa source, il télécharge le fichier officiel de cet outil à partir de ses propres publications GitHub : ffmpeg depuis [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) et
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Le fichier est vérifié par rapport au SHA-256 fourni par GitHub
avant toute autre chose, puis placé dans le dossier d'outils aGolden partagé (ImageMagick : son propre programme d'installation s'ouvre). Les téléchargements se font dans
un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chaque téléchargement). yt-dlp, une fois que vous l'avez obtenu de cette manière, a également **Obtenir la dernière version** (les sites changent, et
yt-dlp les suit). Sur Linux, ffmpeg et ImageMagick sont installés avec la commande indiquée dans la liste (par exemple
`sudo apt install ffmpeg`). Chaque outil a également un bouton **Son site web**.

Les outils que vous obtenez avec **Obtenir** sont conservés dans un seul dossier, `%LOCALAPPDATA%\aGolden tools` (Linux : `~/.local/share/aGolden tools`). Les autres applications aGolden utilisent le même dossier, donc un outil que vous avez obtenu dans l'une d'elles est trouvé par les autres : obtenez-le une seule fois. Il est recherché en premier, puis le fichier que vous avez choisi, les dossiers d'installation habituels et PATH.

Vous avez déjà un outil ailleurs ? L'application le trouve également dans ses dossiers d'installation habituels (dernière version en premier), dans les dossiers de winget, Chocolatey et Scoop, et sur votre PATH. Ou appuyez sur **Choisir un fichier…** pour pointer vers votre copie (mémorisé sur cet appareil uniquement ; **Oublier mon choix** annule cela). Elle ne recherche jamais dans les dossiers propres des autres applications. Lorsque ffmpeg est manquant, l'application le signale dès son ouverture.

## Install

Téléchargez le dernier fichier depuis [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) :

- **Windows:** `aGoldenGIF.exe` (aucune installation nécessaire).
- **Linux:** `aGoldenGIF.AppImage` : autorisez son exécution en tant que programme (`chmod +x`), puis lancez-le.

L'application vérifie les mises à jour uniquement lorsque vous le demandez (Paramètres → Vérifier les mises à jour), ou à chaque ouverture si vous activez cette option. Une nouvelle version trouvée n'est installée que lorsque vous appuyez sur Mettre à jour, sauf si vous activez **Installer immédiatement lorsque je vérifie les mises à jour** (Paramètres → Mises à jour, désactivé par défaut).

Le fichier .exe et le fichier AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : les données de l'application sont stockées dans son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Ce qu'il envoie sur Internet

Par défaut : rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Vos vidéos sont
transformées en GIFs sur votre ordinateur et n'en sortent jamais.

- **Créer des GIFs à partir de liens** (uniquement si vous l'activez, et seulement lorsque vous appuyez sur Récupérer) : yt-dlp télécharge cette vidéo depuis son
  site, qui voit votre adresse IP comme pour tout téléchargement.
- **✨ Claude** (uniquement si vous l'activez, ajoutez votre clé, et appuyez sur Configurer ou Idées de légendes) : Il envoie vos mots,
  la taille de la vidéo, la durée du clip et les options actuelles ; Idées de légendes envoie une petite image de l'image à l'écran. Ils sont envoyés à l'API d'Anthropic avec votre clé. Jamais la vidéo.
- **Obtenir / Obtenir la dernière version** (uniquement lorsque vous appuyez dessus et dites oui) : demande à la page des versions de ce outil sur GitHub
  (api.github.com) la dernière version, puis télécharge ce fichier.
- **Vérifier les mises à jour** : demande à la page des versions de ce dépôt la dernière version.
- **Son site web** : ouvre le site web de l'outil dans votre navigateur, uniquement lorsque vous cliquez dessus.
- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenGIF` :
  `Settings` (ses paramètres, où se trouvent les outils que vous avez choisis, votre clé API Claude si vous en ajoutez une), `Files` (vos GIFs, sauf si vous choisissez un autre dossier dans Paramètres → Enregistrement) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est la même chose, dans `~/aGolden/aGoldenGIF`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Migration depuis une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (votre clé API Claude) sont stockées de manière chiffrée:** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois).
  Une clé d'une version antérieure stockée en texte clair est chiffrée la première fois qu'elle est lue.

**Settings → Saving → Change…** permet de choisir un autre dossier ; **Use the default** permet de revenir en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce qui est écrit sur votre ordinateur

Pendant l'exécution de l'application, elle vérifie environ deux fois par seconde l'existence de deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde instance de cette application lorsque vous choisissez **Forcer la fermeture** (l'instance ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et n'en lit rien ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne.

Les GIFs que vous enregistrez, dans C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux : ~/aGolden/aGoldenGIF/Files ; ou le dossier que vous avez choisi) ; pendant que vous travaillez, un dossier temporaire lui est propre
(aperçus, images, le GIF en cours de création), supprimé lorsque l'application se ferme ; dans son dossier `Settings` : ses paramètres
votre clé API Claude (uniquement si vous en ajoutez une, chiffrée), et l'emplacement des outils que vous avez choisis avec Choisir un fichier… ; les téléchargements d'outils dans
un dossier .downloads à l'intérieur du dossier d'outils aGolden partagé (vidé après chaque téléchargement).

## Licences

Les outils ne font pas partie de l'application : vous les obtenez vous-même, auprès de leurs créateurs respectifs, sous leurs propres licences (ffmpeg :
GPL dans les builds de BtbN ; gifski : AGPL-3.0 ; yt-dlp : Unlicense ; ImageMagick : sa propre licence). Le fichier de licence d'un outil est conservé
à côté de celui-ci dans le dossier de l'application lorsque son téléchargement en contient un.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : pendant l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle n'a une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[interface de ligne de commande GitHub](https://cli.github.com) :

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **Compilez-la vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres, votre clé API Claude et les outils que vous lui avez indiqués. **Les fichiers que vous avez sauvegardés restent** sauf si vous cochez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une fois de plus et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage de Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les GIFs que vous avez sauvegardés restent**, sauf si vous cochez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non cochée par défaut). Un dossier que vous
  avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il n'y a plus rien dedans.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenGIF.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenGIF`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord. Les outils que vous avez obtenus avec *Obtenir* se trouvent dans `%LOCALAPPDATA%\aGolden tools` (d'autres applications aGolden les utilisent également : ne le supprimez que si aucune n'en a besoin).

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenGIF.AppImage`, puis `~/aGolden/aGoldenGIF`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau. Les outils se trouvent dans `~/.local/share/aGolden tools`.

## Ce qui a changé

Consultez le [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, voir [LICENSE](LICENSE). Les outils gratuits qu'il utilise ont leurs propres licences (voir ci-dessus). Projet personnel, fourni tel quel, sans garantie.
