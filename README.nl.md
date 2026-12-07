<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenGIF

Maakt vloeiende, kleine GIFs van je video's, op je eigen computer. Voor Windows en Linux.

- **Open** een video (MP4, MOV, MKV, WebM, AVI…) of een bestaande GIF, geanimeerde WebP of APNG (kies het, sleep het erin, of plak het), om het te knippen, bij te snijden, te versnellen, te vergroten of te verkleinen. Niets wordt ergens geüpload.
- **Knip en bijsnijd:** de video speelt af met een knipbalk (sleep het begin en einde, stel ze in op het huidige frame, ga frame voor frame verder) en een bijsnijdkader (Vrij, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Zoek de lus** zoekt naar waar het geselecteerde deel zich herhaalt, voor een GIF zonder sprong.
- **Maak:** GIF (met **gifski** als het op je computer staat, de best uitziende GIFs, tot 50 fps; anders met ffmpeg), geanimeerde WebP, MP4 (met of zonder geluid) of APNG. Opties: framesnelheid, breedte, snelheid (0.25×–4×), normaal, omgekeerd of boomerang, kwaliteit, een "kleiner bestand"-schuifregelaar, **past onder N MB** (het verkleint het totdat het past, bijvoorbeeld 10 MB voor Discord), een bijschrift, spiegelen, **Eindeloos herhalen** (uitgeschakeld: zet het aan voor een GIF die zich herhaalt), de naad van een lus gladstrijken.
- **Opslaan** plaatst het in C:\Users\<you>\aGolden\aGoldenGIF\Files (of de map die je kiest in Instellingen → Opslaan).
- **Maak GIFs van links** (optioneel, uit: Instellingen → Links): een vak waar je een videolink plakt (YouTube, Reddit, X, TikTok…), eventueel slechts een deel ervan; **yt-dlp** downloadt die video op je computer. De voorwaarden van sommige sites staan het downloaden niet toe: gebruik het alleen waar je dat mag.
- **✨ Claude** (optioneel, uit: Instellingen → Claude, met je eigen Claude API-sleutel): **Zeg het** ("vloeiende GIF onder 10 MB voor Discord") stelt de opties voor je in; **Bijschriftideeën** stelt bijschriften voor voor het frame op het scherm. Je betaalt Anthropic hiervoor, per verzoek.
- **AI blijft uit het zicht totdat je het wilt.** Instellingen → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, verschijnt er nergens in de app iets over AI, zijn alle AI-instellingen uitgeschakeld en wordt er nooit iets naar een AI gestuurd.
- **Niets staat standaard aan.** Elke schakelaar in Instellingen, en elke aan/uit-optie voor de GIF (Eindeloos herhalen, Spiegelen, Houd het geluid), staat standaard uit.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): hersenen, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): hersenen, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): hersenen, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): hersenen, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Make"></a><br><b>Make</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Instellingen (alles uit, verzonnen paden)"></a><br><b>Instellingen (alles uit, verzonnen paden)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). De weergegeven paden zijn verzonnen (`C:\Users\You\…`).</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## De hulpprogramma's

GIFs worden gemaakt met gratis tools op je computer. **Settings → Tools** toont er elk, of hij gevonden is, en waarvoor hij dient:

- **ffmpeg** (vereist): leest de video en maakt WebP, MP4 en APNG (en GIFs als gifski er niet is).
- **gifski** (optioneel): de GIFs die er het beste uitzien.
- **yt-dlp** (alleen als "Make GIFs from links" aan staat).
- **ImageMagick** (optioneel): alleen om geanimeerde WebP-bestanden te openen.

Een tool die niet gevonden is, heeft een **Downloaden** knop (ffmpeg en ImageMagick: Windows; gifski en yt-dlp: Windows en Linux).
Pas wanneer je erop drukt, en nadat je het bestand, de grootte en de bron hebt aangegeven, downloadt het het officiële
bestand van de tool van zijn eigen GitHub releases: ffmpeg van [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) en
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Het bestand wordt gecontroleerd aan de hand van de SHA-256 die GitHub ervoor geeft
voordat er iets anders gebeurt, en vervolgens in de gedeelde aGolden tools map geplaatst (ImageMagick: zijn eigen installatieprogramma wordt geopend). De downloads gaan naar een
.downloads map binnen de gedeelde aGolden tools map (geleegd na elke download). yt-dlp heeft, zodra je het op deze manier hebt gekregen, ook **Nieuwste versie ophalen** (sites veranderen, en
yt-dlp volgt dat). Op Linux worden ffmpeg en ImageMagick geïnstalleerd met het commando dat in de lijst staat (bijvoorbeeld
`sudo apt install ffmpeg`). Elke tool heeft ook een **Naar de website** knop.

Tools die je met **Downloaden** krijgt, worden in één map bewaard, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden apps gebruiken dezelfde map, dus een tool die je in één van hen hebt gekregen, wordt door de anderen gevonden: download het één keer. Er wordt eerst in deze map gekeken, dan in het bestand dat je hebt gekozen, de gebruikelijke installatiemappen en PATH.

Heb je een tool al ergens anders? De app vindt het ook in de gebruikelijke installatiemappen (nieuwste versie eerst), in de mappen van winget, Chocolatey en Scoop, en op je PATH. Of druk op **Bestand kiezen…** om naar je kopie te wijzen (alleen op dit apparaat onthouden; **Mijn keuze ongedaan maken** heft het op). Het kijkt nooit in de mappen van andere apps. Wanneer ffmpeg ontbreekt, laat de app dat meteen zien zodra hij opent.

## Install

Download het nieuwste bestand van [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (niets te installeren).
- **Linux:** `aGoldenGIF.AppImage`: sta toe dat het als een programma wordt uitgevoerd (`chmod +x`), en start het vervolgens.

De app controleert alleen op updates wanneer je erom vraagt (Instellingen → Controleer op updates), of elke keer dat je het opent als je dat inschakelt. Een nieuwe versie die het vindt wordt alleen geïnstalleerd wanneer je op Bijwerken drukt, tenzij je **Direct installeren wanneer ik op Controleer op updates druk** (Instellingen → Updates, standaard uitgeschakeld) inschakelt.

De .exe en de AppImage kunnen vanuit elke map worden uitgevoerd waar je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Wat het via het internet verstuurt

Op zichzelf: niets. Er wordt niets van het internet geladen wanneer het opent (de spellingscontrole staat uit). Je video's worden
op je computer omgezet in GIF's en verlaten deze nooit.

- **GIF's maken van links** (alleen als je het inschakelt, en alleen wanneer je op Pakken drukt): yt-dlp downloadt die video van de
  website, die je IP-adres ziet zoals bij elke download.
- **✨ Claude** (alleen als je het inschakelt, je sleutel toevoegt en op Instellen of Ideeën voor bijschriften drukt): Het verstuurt je woorden,
  de grootte van de video, de lengte van de clip en de huidige opties; Ideeën voor bijschriften stuurt één kleine afbeelding van het frame op
  scherm. Deze gaan naar de API van Anthropic met jouw sleutel. Nooit de video.
- **Downloaden / Nieuwste versie ophalen** (alleen wanneer je erop drukt en 'ja' zegt): vraagt de GitHub release pagina van dat hulpmiddel
  (api.github.com) om de nieuwste versie, en downloadt dat ene bestand.
- **Controleren op updates:** vraagt de Releases pagina van deze repository om de nieuwste versie.
- **De website:** opent de website van het hulpmiddel in je browser, alleen wanneer je erop klikt.
- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderin de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewoon links: er wordt niets geladen of verstuurd totdat je op een klikt.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (de instellingen, waar de gekozen tools staan, je Claude API-sleutel als je die toevoegt), `Files` (je GIF's, tenzij je een andere map kiest in Instellingen → Opslaan) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenGIF`.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: er hangt niets af van waar het staat. Het verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets zelf verplaatst).
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat deze wordt gelezen versleuteld.

**Instellingen → Opslaan → Wijzigen…** kiest een andere map; **Standaard gebruiken** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van zijn eigen is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** laat zien waar de app zelf staat.

## Wat er op je computer geschreven staat

Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven bestand bij het opstarten. Er gaat niets online.

De GIFs die je opslaat, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; of je gekozen map); tijdens het werken een tijdelijke map van zichzelf
(voorbeelden, frames, de GIF die wordt gemaakt), verwijderd wanneer de app sluit; in zijn `Settings` map: zijn instellingen
je Claude API sleutel (alleen als je er een toevoegt, versleuteld), en waar de tools die je koos met Kies een bestand… staan; tool downloads in
een .downloads map binnen de gedeelde aGolden tools map (geleegd na elke download).

## Licenties

De tools maken geen deel uit van de app: je haalt ze zelf op bij de oorspronkelijke makers, onder hun eigen licenties (ffmpeg:
GPL in BtbN's builds; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: de eigen licentie). Het licentiebestand van een tool wordt bewaard
naast het betreffende tool in de app-map, indien de download er een bevat.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is de app's eigen pop-up, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**): de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator draait en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 en VirusTotal:** bij elke release worden de SHA-256-hashes van alle bestanden vermeld en een link naar de VirusTotal-scan (ongeveer 70 antivirusprogramma's).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen de instellingen, je Claude API-sleutel en de tools die je eraan gekoppeld hebt. **Bestanden die je hebt opgeslagen blijven bestaan** tenzij je de onderstaande vakje aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app nog een keer en toont precies wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (die wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **GIF's die je hebt opgeslagen blijven bestaan**, tenzij je **Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd bestaan. De map van de app verdwijnt alleen als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenGIF.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenGIF`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel het dan eerst uit. Tools die je met *Downloaden* hebt gekregen, staan in `%LOCALAPPDATA%\aGolden tools` (andere aGolden apps gebruiken ze ook: verwijder het alleen als niets het nodig heeft).

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenGIF.AppImage`, en vervolgens `~/aGolden/aGoldenGIF`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel het dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar staan totdat je hem verwijdert met de keyring-app van je desktop. Tools staan in `~/.local/share/aGolden tools`.

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, bekijk [LICENSE](LICENSE). De gratis tools die het gebruikt hebben hun eigen licenties (zie hierboven). Een hobbyproject, geleverd zoals het is, zonder garantie.
