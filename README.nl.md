<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Maakt soepele, kleine GIF's van je video's, op je eigen computer. Voor Windows en Linux.

- **Open** een video (MP4, MOV, MKV, WebM, AVI…) of een bestaande GIF, geanimeerde WebP of APNG (kies hem, sleep hem erin, of plak
  hem), om hem te bijsnijden, te croppen, te versnellen, te verkleinen of te comprimeren. Er wordt niets ergens geüpload.
- **Bijsnijden en croppen:** de video speelt af met een bijsnijd-balk (sleep het begin en het eind, stel ze in op de huidige frame, stap frame
  voor frame) en een crop-kader (Gratis, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Zoek de lus** zoekt waar het geselecteerde deel
  zich herhaalt, voor een GIF zonder sprong.
- **Maak:** GIF (met **gifski** als die op je computer staat, de best uitziende GIFs, tot 50 fps; anders met ffmpeg),
  geanimeerde WebP, MP4 (met of zonder geluid) of APNG. Opties: framerate, breedte, snelheid (0,25×–4×), normaal, omgekeerd of
  boomerang, kwaliteit, een "kleiner bestand"-schuifregelaar, **fit under N MB** (het comprimeert het totdat het past, bijv. 10 MB voor Discord),
  een onderschrift, spiegelen, **Eindeloos herhalen** (standaard uit: zet het aan voor een GIF die zich herhaalt), het naadloos maken van een lus,
  en een **kleurlook** (zwart-wit, sepia, warm, koel, levendig, vervaagd; de video in de editor toont dit voordat je
  de GIF maakt).
- **Opslaan** plaatst het in C:\Users\<you>\aGolden\aGoldenGIF\Files (of de map die je kiest in Instellingen → Opslaan). Druk op de
  voorbeeldweergave van een GIF die je hebt gemaakt om hem groter te zien.
- **Op een breed computerscherm** (1200 breed of meer): zonder geopende video, één grote dropzone in het midden van het venster,
  en wat je hebt gemaakt als een strip eronder. Met een geopende video, vult de video het venster: afspelen, frame voor frame, de
  tijdlijn, bijsnijden, cropvorm en **GIF maken** zitten in een paneel eronder, en **Opties** opent alle andere instellingen in een
  paneel erboven. Smalle vensters houden hun oorspronkelijke indeling.
- **GIFs maken vanuit links** (optioneel, uit: Instellingen → Links, en Internet aan in Instellingen → AI/Internet): een vakje waar je
  de link van een video plakt (YouTube, Reddit, X, TikTok…), optioneel alleen een deel ervan; **yt-dlp** downloadt die video op
  je computer. De voorwaarden van sommige sites staan downloaden niet toe: gebruik het alleen waar je mag. Met Links uit, wordt een link die je
  op het venster sleept niet gedownload: de app zegt Links zijn uit.
- **✨ AI** (optioneel, uit: kies wie antwoordt in Instellingen → AI/Internet, wat begint op Uit, en zet daarna **✨ AI** aan
  eronder): **Zeg het** ("vlotte GIF onder 10 MB voor Discord") stelt de opties voor je in; **Onderschriftideeën** suggereert onderschriften
  voor de frame op het scherm. Wie antwoordt is jouw keuze: **Claude** (jouw eigen sleutel, `api.anthropic.com`), **OpenRouter** (jouw
  eigen sleutel, `openrouter.ai`), **Andere dienst** (elk OpenAI-compatibel adres en sleutel dat je typt), alle drie alleen met
  Internet aan, of **Op deze PC** (Ollama op `127.0.0.1:11434`: niets verlaat je computer). Meerdere kunnen worden aangevinkt: elke
  ✨ vraagt dan welke antwoordt. Met een betaalde dienst betaal je die, per verzoek.
- **Back-up (optioneel, uit):** het opslagsymbool naast Instellingen. Kopieën van de instellingen van deze app op de plekken die je kiest: een
  map (OneDrive, Google Drive en Dropbox mappen werken ook), een USB-stick, of WebDAV / Nextcloud (een adres dat je typt).
  Je sleutels gaan in een kopie alleen als je die vergrendelt met een wachtwoord (AES-256-GCM).
- **Instellingen → Logs:** de app houdt een korte lijst bij van zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`,
  maximaal 512 KB); er wordt niets verzonden. **Exporteer mijn logs** bewaart een kopie met je gebruikersnaam, de naam van deze computer, je
  thuismap, e-mail en internetadressen en sleutels eruit gehaald, en toont deze voordat je hem opslaat.
- **AI begint op Uit en Internet begint uit.** Totdat je een AI kiest in Instellingen → AI/Internet, verschijnt er geen ✨ knop
  ergens in de app en wordt er nooit iets naar een AI verzonden. Terwijl Internet uit is, gaat niets in de app online behalve
  updatecontroles (hun eigen schakelaars).
- **Niets staat aan in het begin.** Elke schakelaar in Instellingen, en elke aan/uit-optie voor de GIF (Eindeloos herhalen,
  Spiegelen, Geluid behouden), begint uit.

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve English zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in English blijven of wat stijf overkomen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in de eigen naam is geschreven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Maak"></a><br><b>Maak</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Instellingen Alles uit"></a><br><b>Instellingen Alles uit</b></td></tr>
</table>

<sub>De schermafbeeldingen tonen de eigen interface van de app, gemaakt met deze code (het kleine *Web*-label naast de naam is de voorschouwmodus waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), gaat een korte **Start setup** door alle instellingen, één scherm tegelijk. Er verandert niets tenzij jij iets wijzigt; **Start setup overslaan** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat het X-icoon en Afsluiten eerst vragen.

Op een computer zijn de stappen een pad bovenaan (klik op een stap om direct daar naartoe te gaan); elke stap is een paneel met **Wat je hebt gewijzigd** en **Ongedaan maken** bij elke wijziging, naast de instellingen als grote kaarten, met Vorige en Volgende altijd zichtbaar. Als je het halverwege sluit, opent het opnieuw bij dezelfde stap. Welkom kan **instellingen overnemen van een andere aGolden-app** op deze computer (diens thema, taal, aGoldenHub-balk en vensterschakelaars): standaard uit, alleen getoond als een andere aGolden-app ze heeft opgeslagen, en niets verlaat de computer.

## De hulpprogramma's

GIFs worden gemaakt met gratis tools op je computer. **Instellingen → Tools** toont elk van deze tools, of deze is gevonden, en waarvoor deze dient:

- **ffmpeg** (nodig): leest de video en maakt WebP, MP4 en APNG (en GIFs als gifski er niet is).
- **gifski** (optioneel): de best uitziende GIFs.
- **yt-dlp** (alleen met GIFs maken vanuit links aan).
- **ImageMagick** (optioneel): alleen om geanimeerde WebP-bestanden te openen.

Een tool die niet is gevonden, heeft een **Downloaden** knop (ffmpeg en ImageMagick: Windows; gifski en yt-dlp: Windows en Linux;
hiervoor moet Internet in Instellingen → AI/Internet aan staan). Alleen als je deze knop indrukt, en alleen nadat is aangegeven welk bestand, hoe groot het is en waar het vandaan komt, wordt het officiële
bestand van die tool gedownload vanuit de eigen GitHub releases: ffmpeg van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) en
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Het bestand wordt eerst gecontroleerd tegen de SHA-256 die GitHub hiervoor geeft,
voordat er iets anders gebeurt, en daarna geplaatst in de gedeelde aGolden tools map (ImageMagick: de eigen installer wordt geopend). De downloads gaan naar
een .downloads map binnen de gedeelde aGolden tools map (verleegd na elk bestand). yt-dlp heeft, zodra je deze op deze manier hebt, ook **Nieuwste versie downloaden** (sites veranderen, en
yt-dlp houdt zich daar aan). Op Linux worden ffmpeg en ImageMagick geïnstalleerd met het commando dat de lijst toont (bijvoorbeeld
`sudo apt install ffmpeg`). Elke tool heeft ook een **De website** knop.

Tools die je met **Downloaden** krijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus een tool die je in één van deze apps hebt gedownload, wordt door de anderen gevonden: download hem maar één keer. Het bestand dat je met **Kies een bestand…** hebt gekozen, wordt eerst bekeken, dan die map, de gebruikelijke installatiemappen en PATH.

Heb je al een tool ergens anders? De app vindt deze ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Kies een bestand…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Mijn keuze vergeten** ongedaan maakt dit). Het kijkt nooit in de eigen mappen van andere apps. Als ffmpeg ontbreekt, zegt de app dit zodra deze wordt geopend.

## Instellingen

Elke schakelaar begint uit: GIF's maken uit links, ✨ AI, Minimaliseren en Sluiten naar het systeemvak, Start met Windows (Linux: Start wanneer ik inlog), Vragen voordat ik afsluit, Controleer op updates bij het openen van de app, Direct installeren wanneer ik op Controleer op updates druk, en Toon de aGoldenHub-balk onderaan de app. Het thema volgt de lichte of donkere instelling van je systeem totdat je er zelf een kiest. **Instellingen → AI/Internet:** **Internet** begint uit (terwijl het uit staat, gaat niets in de app online behalve updatecontroles, die hun eigen schakelaars hebben; GIF's maken uit links en Downloaden hebben het aan nodig) en **Wie antwoordt ✨** begint op **Uit** (geen ✨-knop ergens, niets wordt ooit naar een AI gestuurd). **Back-up** is uit. Logs worden alleen op deze computer bewaard.

- **In een breed venster** is elke groep een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (die ook nabije matches vindt), en Updates en het Gevaarzone-gedeelte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Toon** en **Verplaatsen…** (Start met Windows en de snelkoppelingen volgen hiermee mee).
- **Back-up (optioneel, uit):** het bewaaricon naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de locaties die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (alleen terwijl Internet aan is), bij elke wijziging, eenmaal per dag of alleen wanneer je op de knop drukt. **Vergrendelen met een wachtwoord** versleutelt de kopie (AES-256-GCM, sleutel afgeleid van je wachtwoord met scrypt); **Terugzetten** toont eerst wat een kopie zou wijzigen en zet die daarna terug. Kopieën worden bewaard in `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) en de locaties die je hebt gekozen.
- **Logs:** de app houdt een korte lijst bij van zijn eigen fouten, alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand wordt bewaard; Reset leegt het). Er wordt niets verstuurd. **Mijn logs exporteren** bewaart een kopie waarbij eerst persoonlijke gegevens zijn verwijderd (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je hem opslaat.
- **Grote tekst:** tekstgrootte is de echte zoom van het venster; 150% en 200% tekst tellen als een smaller venster wanneer de lay-out wordt gekozen, de bovenste rij blijft één rij (Controleer op updates en Instellingen worden iconen indien nodig), en pop-ups blijven binnen het venster.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (niets te installeren).
- **Linux:** `aGoldenGIF.AppImage`: geef het toestemming om als programma te draaien (`chmod +x`), en start het daarna.

De app controleert op updates alleen wanneer u dat vraagt (Instellingen → Check for updates), of elke keer dat deze opent als u dat inschakelt. Een nieuwe versie die deze vindt, wordt alleen geïnstalleerd wanneer u op Bijwerken drukt, tenzij u **Install right away when I press Check for updates** inschakelt (Instellingen → Updates, standaard uit).

Het .exe-bestand en de AppImage draaien vanuit elke map waarin u ze plaatst, en u kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Where it keeps things](#where-it-keeps-things)), nooit ernaast. **Instellingen → Where the app is →
Move…** doet het voor u: het kopieert de app naar de map die u kiest, Start with Windows en uw snelkoppelingen volgen hem, het
start opnieuw vanaf daar en het oude bestand wordt verwijderd.

## Wat het via internet verstuurt

Op zichzelf: niets. Er wordt niets van het internet geladen wanneer het opent (de spellingscontrole is uit). Je video's worden
op je computer omgezet in GIF's en verlaten deze nooit. **Internet** (Instellingen → AI/Internet) start uit: terwijl het uit is,
gaat niets in de app online, behalve updatecontroles (hun eigen schakelaars), en de tools die het start (yt-dlp, ffmpeg) worden
offline gestart.

- **Maak GIF's van links** (alleen als je het en Internet aanzet, en alleen wanneer je op Selecteren drukt): yt-dlp downloadt die
  video van de site, die je IP-adres ziet zoals bij elke download.
- **✨ AI** (alleen als je kiest wie antwoordt, ✨ AI aanzet, en op Set it up of Caption ideas drukt): Say stuurt je woorden,
  de grootte van de video, de lengte van de clip en de huidige opties; Caption ideas stuurt één klein beeldje van het frame op
  het scherm. Nooit de video. Ze gaan naar de AI die je hebt gekozen, met je sleutel: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; gratis modellen worden uitgevoerd door aanbieders die wat je stuurt mogelijk bewaren, en de kaart zegt dat), het adres dat je
  hebt ingetikt (Other service), alle drie alleen met Internet aan, of nergens buiten deze computer (On this PC, `127.0.0.1:11434`).
  **Refresh** vraagt die service om zijn lijst met modellen.
- **Backup to WebDAV / Nextcloud** (alleen als je die plek toevoegt, en alleen terwijl Internet aan is): de kopie van de instellingen gaat
  naar het adres dat je hebt ingetikt, met de gebruikersnaam en app-wachtwoord die je hebt gegeven.
- **Downloaden / Get the newest** (alleen met Internet aan, wanneer je erop drukt en ja zegt): vraagt de GitHub release-pagina van dat tool
  (api.github.com) om de nieuwste versie, en downloadt daarna dat ene bestand.
- **Check for updates:** vraagt de Releases-pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het tool in je browser, alleen wanneer je erop klikt.
- **De aGoldenHub-kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (uit in het begin) voegt een balk toe die door ze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (de instellingen ervan, waar de tools die je hebt gekozen staan, je AI-sleutels als je er welke toevoegt, versleuteld, en `logs` met de eigen fouten), `Files` (je GIF's, tenzij je in Instellingen → Opslaan een andere map kiest), `Backups` (de kopieën van Backup op deze computer, zodra er één wordt gemaakt) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenGIF`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en die nog bestanden bevat, blijft in gebruik (niets wordt vanzelf verplaatst).
- **Sneltoetsen en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het volgende keer opnieuw in).
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat het wordt gelezen.
- **AI begint op Uit en Internet begint uit.** Tot je in Instellingen → AI/Internet een AI kiest, wordt er nergens in de app een ✨-knop getoond en wordt er nooit iets naar een AI gestuurd.

**Instellingen → Opslaan → Wijzig…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je het wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: niets wordt verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** opent de map waar alles wordt bewaard, en **Waar de app staat** toont de .exe (AppImage) zelf, met **Weergeven** en **Verplaatsen…**.

## Wat het op je computer schrijft

Terwijl de app draait, zoekt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Instellingen`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert het notitiebestand en leest niets uit; het verwijdert ook een overgebleven bestand bij het opstarten. Er gaat niets online.

De GIF's die je opslaat, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; of de map die je hebt gekozen); terwijl je werkt, een tijdelijke map van zichzelf
(voorbeelden, frames, de GIF die wordt gemaakt), verwijderd wanneer de app sluit; in de eigen `Instellingen`-map: de instellingen,
je AI-sleutels (alleen als je er enige toevoegt, versleuteld), de foutenlijst (`logs\errors.txt`), de keuzes van Backup (`backup.json`), het uiterlijk
voor de startopstelling van andere aGolden-apps (`look.json`: thema, taal, aGoldenHub-balk en vensterschakelaars), en waar de tools
die je hebt gekozen met Kies een bestand… zich bevinden; de kopieën van Backup in `Backups` en de locaties die je hebt gekozen (alleen wanneer Backup er een maakt); tooldownloads in
een .downloads-map binnen de gedeelde aGolden-toolsmap (geleegd na elk bestand).

De **instellingen overnemen van een andere aGolden-app** in de startopstelling leest alleen de `look.json`-bestanden van
andere aGolden-apps in `C:\Users\<you>\aGolden` (Linux `~/aGolden`), op deze computer.

**Item in het menu Start:** Windows krijgt er een voor de app zodra die voor het eerst een melding toont. Bij elke start controleert de app of dit item (en een kopie die aan de taakbalk is vastgemaakt) de `.exe` opent die u bewaart, zodat het pictogram en het item ook na een update blijven werken. Verder wordt niets in het menu Start aangeraakt.

## Licenties

De tools maken geen deel uit van de app: je verkrijgt ze zelf, van hun eigen makers, onder hun eigen licenties (ffmpeg:
GPL in de builds van BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: hun eigen licentie). Het licentiebestand van een tool wordt
naast de tool bewaard in de map van de app als de download er een bevat.

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, in de eigen stijl. Een commandoregister wordt alleen in twee gevallen getoond, en een pop-up in de app geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Bijwerken naar v…**, **Forceren van update**, of **Direct installeren wanneer ik op Controleer op updates druk**: het eigen commandoregister van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in het Gevaarzone (het voltooit het werk nadat de app is gesloten).

**Force close** (biedt zich aan wanneer u een tweede exemplaar opent terwijl er al één open is): als het open exemplaar als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt er een pop-up met die melding en vraagt het eerst om bevestiging. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont hierbij zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

Als het venster lang niet meer reageert (bij het maken van een grote GIF), wordt het nooit automatisch herladen: na een minuut verschijnt een pop-up met de vraag **Verder wachten** of **Herladen** (bij het herladen gaat de GIF die je aan het maken bent verloren).

Als een update misgaat, toont het updatescherm wat er misging, met een code per stap, en **Kopieer de details** (en
**Sla op als bestand…**) met uw gebruikersnaam, de computernaam, e-mailadressen, sleutels en IP-adressen gemaskeerd. Er wordt niets verzonden.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) bevat een **Niet opnieuw vragen**-vakje: als u dit vakje aanvinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en in Instellingen kunt u het weer inschakelen. Geen ander pop-upvenster heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert, vraagt elke keer opnieuw.

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 en VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirusmotoren).
- **Geen logserver:** de app heeft geen adres waar logs of rapporten naar worden verzonden.
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Verwijderen

> ⚠️ **Reset the app** en **Uninstall** zijn onomkeerbaar: ze verwijderen de instellingen, je AI-sleutels, de foutlog en de tools die je hebt gekozen. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup blijven behouden (`Backups`, en de locaties die je hebt gekozen): verwijder ze zelf als je ze niet meer wilt.

**Via de app:** Instellingen → **Danger zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, daarna
vraagt de app nogmaals om bevestiging en toont precies wat er wordt verwijderd en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings`-map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings`- en `bin`-mappen, de snelkoppelingen en het opstarten met Windows (Linux: bij aanmelden), en geeft daarna aan
  waar de .exe staat (deze wordt alleen ook verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **GIF's die je hebt opgeslagen blijven behouden**, tenzij je **Also delete my saved files (N files, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in staat.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenGIF.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenGIF`
(de `Files`-map bevat wat je hebt opgeslagen, en `Backups` bevat de kopieën van Backup: bewaar ze als je ze wilt). Als je *Start with Windows* hebt ingeschakeld, schakel je dit eerst uit. Tools die je hebt verkregen via *Get it* staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-apps gebruiken ze ook: verwijder deze map alleen als geen van hen ze nodig heeft).

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenGIF.AppImage`, daarna `~/aGolden/aGoldenGIF`. Als je *Start when I sign in* hebt ingeschakeld,
schakel je dit eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring staat, blijft daar staan tot je deze verwijdert
met de keyring-app van je desktop. Tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Licentie

MIT, zie [LICENSE](LICENSE). De gratis tools die het gebruikt, hebben hun eigen licenties (zie hierboven). Een hobbyproject, verstrekt zoals het is, zonder garantie.
