<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Erstellt flüssige, kleine GIFs aus deinen Videos, direkt auf deinem eigenen Computer. Für Windows und Linux.

- **Öffnen** Sie ein Video (MP4, MOV, MKV, WebM, AVI…) oder eine vorhandene GIF, animierte WebP oder APNG (wählen Sie es aus, ziehen Sie es hinein oder fügen Sie es ein), um es zu kürzen, zu beschneiden, zu beschleunigen, zu skalieren oder zu verkleinern. Nichts wird irgendwo hochgeladen.
- **Kürzen und beschneiden:** Das Video wird mit einer Trimmbalken (ziehen Sie den Start- und Endpunkt, setzen Sie sie auf den aktuellen Frame, schalten Sie Frame für Frame) und einer Beschnittbox (Kostenlos, 1:1, 4:3, 16:9, 9:16, 4:5) abgespielt. **🔁 Schleife finden** sucht nach dem Punkt, an dem der ausgewählte Teil sich wiederholt, für eine GIF ohne Sprung.
- **Erstellen:** GIF (mit **gifski**, wenn es auf Ihrem Computer ist, die bestaussehenden GIFs, bis zu 50 fps; andernfalls mit ffmpeg), animierte WebP, MP4 (mit oder ohne Ton) oder APNG. Optionen: Bildrate, Breite, Geschwindigkeit (0,25×–4×), normal, rückwärts oder Boomerang, Qualität, ein „kleinere Datei“-Regler, **unter N MB halten** (es wird verkleinert, bis es passt, z. B. 10 MB für Discord), eine Beschriftung, spiegeln, **Endlos wiederholen** (anfangs aus: aktivieren Sie es für eine sich wiederholende GIF), Glätten der Naht einer Schleife und ein **Farblook** (Schwarz-Weiß, Sepia, warm, kühl, lebendig, verblasst; das Video im Editor zeigt es an, bevor Sie die GIF erstellen).
- **Speichern** legt es in C:\Users\<Sie>\aGolden\aGoldenGIF\Files ab (oder den Ordner, den Sie in Einstellungen → Wird gespeichert wählen). Drücken Sie die Vorschau einer erstellten GIF, um sie größer zu sehen.
- **In einem breiten Computerfenster** (1200 breit oder mehr): Ohne geöffnetes Video gibt es eine große Ablegefläche in der Mitte des Fensters und das, was Sie erstellt haben, als Streifen darunter. Mit geöffnetem Video füllt das Video das Fenster: Abspielen, Frame für Frame, die Zeitleiste, Kürzen, Beschnittform und **GIF erstellen** befinden sich in einem Panel darunter, und **Optionen** öffnet alle anderen Einstellungen in einem Panel darüber. Schmalere Fenster behalten ihr bisheriges Layout bei.
- **GIFs aus Links erstellen** (optional, aus: Einstellungen → Links, und Internet in Einstellungen → KI/Internet an): Ein Feld, in das Sie den Link eines Videos einfügen (YouTube, Reddit, X, TikTok…), optional nur einen Teil davon; **yt-dlp** lädt dieses Video auf Ihrem Computer herunter. Die Nutzungsbedingungen einiger Seiten erlauben kein Herunterladen: Verwenden Sie es nur dort, wo es erlaubt ist. Wenn Links aus ist, wird ein Link, den Sie in das Fenster ziehen, nicht heruntergeladen: Die App meldet, dass Links aus sind.
- **✨ KI** (optional, aus: Wählen Sie in Einstellungen → KI/Internet, wer antwortet, was anfangs auf Aus steht, und aktivieren Sie dann **✨ KI** darunter): **Sagen Sie es** („glatte GIF unter 10 MB für Discord“) setzt die Optionen für Sie; **Beschriftungsideen** schlägt Beschriftungen für den Frame auf dem Bildschirm vor. Wer antwortet, ist Ihre Wahl: **Claude** (Ihr eigener Schlüssel, `api.anthropic.com`), **OpenRouter** (Ihr eigener Schlüssel, `openrouter.ai`), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den Sie eingeben), alle drei nur mit Internet an, oder **Auf diesem PC** (Ollama unter `127.0.0.1:11434`: nichts verlässt Ihren Computer). Mehrere können ausgewählt werden: Jeder ✨ fragt dann, welcher antwortet. Bei einem kostenpflichtigen Dienst zahlen Sie ihn pro Anfrage.
- **Sicherung (optional, aus):** Das Speichersymbol neben Einstellungen. Kopien der Einstellungen dieser App an den Orten, die Sie wählen: ein Ordner (Ordner von OneDrive, Google Drive und Dropbox funktionieren auch), ein USB-Stick oder WebDAV / Nextcloud (eine Adresse, die Sie eingeben). Ihre Schlüssel werden nur in eine Kopie aufgenommen, wenn Sie sie mit einem Passwort sichern (AES-256-GCM).
- **Einstellungen → Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB); nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie mit Ihrem Benutzernamen, dem Namen dieses Computers, Ihrem Home-Ordner, E-Mail- und Internetadressen sowie Schlüsseln, die entfernt wurden, und zeigt sie an, bevor Sie sie speichern.
- **KI startet auf Aus und Internet startet aus.** Bis Sie eine KI in Einstellungen → KI/Internet auswählen, wird nirgendwo in der App ein ✨-Button angezeigt und nichts wird jemals an eine KI gesendet. Während Internet aus ist, geht nichts in der App online, außer Update-Prüfungen (deren eigene Schalter).
- **Nichts ist anfangs eingeschaltet.** Jeder Schalter in Einstellungen und jede Ein-/Aus-Option für die GIF (Endlos wiederholen, Spiegeln, Ton beibehalten) startet aus.

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrer eigenen Bezeichnung angezeigt wird. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Erstellen"></a><br><b>Erstellen</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Einstellungen (Alles aus, erfundene Pfade)"></a><br><b>Einstellungen (Alles aus, erfundene Pfade)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, erstellt aus diesem Code (das kleine *Web*-Label neben ihrem Namen ist der Vorschau-Modus, in dem sie aufgenommen wurden). Die angezeigten Pfade sind frei erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch jede Einstellung, ein Bildschirm nach dem anderen. Es ändert sich nichts, es sei denn, Sie ändern es; **Start setup überspringen** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. **Vor Beenden fragen** (Einstellungen, aus) lässt das X und Beenden zuerst fragen.

Auf einem Computer sind die Schritte ein Pfad über der oberen Leiste (klicken Sie auf jeden Schritt, um direkt dorthin zu gehen); jeder Schritt ist ein Panel mit **Was Sie geändert haben** und **Rückgängig** bei jeder Änderung, neben seinen Einstellungen als große Karten, mit Zurück und Weiter immer im Blick. Wird es in der Mitte geschlossen, öffnet es sich wieder beim gleichen Schritt. Willkommen kann **Einstellungen aus einer anderen aGolden-App** auf diesem Computer übernehmen (deren Theme, Sprache, aGoldenHub-Leiste und Fenster-Schalter): zunächst aus, nur angezeigt, wenn eine andere aGolden-App sie gespeichert hat, und nichts verlässt den Computer.

## Die Werkzeuge

GIFs werden mit kostenlosen Tools auf Ihrem Computer erstellt. **Einstellungen → Werkzeuge** listet jedes einzelne auf, ob es gefunden wurde und wofür es dient:

- **ffmpeg** (erforderlich): liest das Video und erstellt WebP, MP4 und APNG (und GIFs, wenn gifski nicht vorhanden ist).
- **gifski** (optional): die am besten aussehenden GIFs.
- **yt-dlp** (nur bei aktiviertem „GIFs aus Links erstellen“).
- **ImageMagick** (optional): nur zum Öffnen animierter WebP-Dateien.

Für ein Tool, das nicht gefunden wurde, gibt es einen **Holen**-Button (ffmpeg und ImageMagick: Windows; gifski und yt-dlp: Windows und Linux;
dafür muss in Einstellungen → KI/Internet das Internet aktiviert sein). Erst wenn Sie darauf klicken und erst nachdem angezeigt wurde, welche Datei, wie groß sie ist und woher sie stammt, wird die offizielle
Datei dieses Tools aus dessen eigenen GitHub-Releases heruntergeladen: ffmpeg von [BtbNs FFmpeg-Builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) und
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Die Datei wird vor allem anderen zunächst anhand des von GitHub bereitgestellten SHA-256-Werts geprüft und dann in den gemeinsamen aGolden-Tools-Ordner gelegt (ImageMagick: dessen eigener Installer öffnet sich). Die Downloads landen in
einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (wird nach jedem Download geleert). yt-dlp hat, sobald Sie es auf diese Weise erhalten haben, auch **Neueste Version holen** (Websites ändern sich, und
yt-dlp folgt ihnen). Auf Linux werden ffmpeg und ImageMagick mit dem Befehl installiert, den die Liste anzeigt (zum Beispiel
`sudo apt install ffmpeg`). Jedes Tool hat auch einen **Die Webseite**-Button.

Tools, die Sie mit **Holen** beziehen, werden in einem Ordner gespeichert, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ein Tool, das Sie in einer von ihnen bezogen haben, von den anderen gefunden wird: holen Sie es nur einmal. Die Datei, die Sie mit **Datei auswählen…** gewählt haben, wird zuerst geprüft, dann dieser Ordner, die üblichen Installationsordner und der PATH.

Haben Sie ein Tool bereits woanders? Die App findet es auch in seinen üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie auf Ihrem PATH. Oder drücken Sie **Datei auswählen…**, um auf Ihre Kopie zu zeigen (wird nur auf diesem Gerät gespeichert; **Auswahl vergessen** hebt sie auf). Es wird niemals in den eigenen Ordnern anderer Apps gesucht. Wenn ffmpeg fehlt, teilt die App das mit, sobald sie geöffnet wird.

## Einstellungen

Jeder Schalter startet aus: GIFs aus Links erstellen, ✨ KI, Minimieren und Schließen in den Systembereich, Mit Windows starten (Linux: Beim Anmelden starten), Vor dem Beenden fragen, Beim Starten der App nach Updates suchen, Sofort installieren, wenn ich Nach Updates suchen drücke, und aGoldenHub-Leiste unten in der App anzeigen. Das Thema folgt der hellen oder dunklen Einstellung Ihres Systems, bis Sie eine auswählen. **Einstellungen → KI/Internet:** **Internet** startet aus (während es aus ist, geht nichts in der App online, außer Update-Prüfungen, die eigene Schalter haben; GIFs aus Links erstellen und Holen benötigen es eingeschaltet) und **Wer antwortet ✨** startet auf **Aus** (kein ✨-Button irgendwo, nichts wird jemals an eine KI gesendet). **Sicherung** ist aus. Protokolle werden nur auf diesem Computer gespeichert.

- **In einem breiten Fenster** ist jede Gruppe eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…** (Mit Windows starten und die Shortcuts folgen ihr).
- **Sicherung (optional, aus):** das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (Ihre Schlüssel nur in einer kopierten, mit einem Passwort gesperrten Version) geht an die Orte, die Sie wählen: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (nur während Internet eingeschaltet ist), bei jeder Änderung, einmal am Tag oder nur, wenn Sie drücken. **Mit einem Passwort sperren** verschlüsselt die Kopie (AES-256-GCM, Schlüssel aus Ihrem Passwort mit scrypt); **Wiederherstellen** zeigt zuerst, was eine Kopie ändern würde, und stellt sie dann wieder her. Kopien werden in `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) und den Orten, die Sie gewählt haben, gespeichert.
- **Protokolle:** die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei wird behalten; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (Ihr Benutzername, der Name dieses Computers, Ihr Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor Sie sie speichern.
- **Großer Text:** die Textgröße ist der echte Zoom des Fensters; 150 % und 200 % Text gelten als schmaleres Fenster, wenn das Layout gewählt wird, die oberste Zeile bleibt eine Zeile (Nach Updates suchen und Einstellungen werden bei Bedarf zu Icons), und Pop-ups bleiben innerhalb des Fensters.
- **Touchscreens:** wischen Sie nach links oder rechts, um Tabs zu wechseln.

## Installation

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) herunter:

- **Windows:** `aGoldenGIF.exe` (nichts zu installieren).
- **Linux:** `aGoldenGIF.AppImage`: Erlaube es, als Programm ausgeführt zu werden (`chmod +x`), und starte es dann.

Die App prüft nur dann auf Updates, wenn du es anforderst (Einstellungen → Auf Updates prüfen), oder jedes Mal beim Öffnen, wenn du diese Option aktivierst. Eine gefundene neue Version wird nur installiert, wenn du auf Aktualisieren drückst, es sei denn, du aktivierst **Sofort installieren, wenn ich auf Auf Updates prüfe drücke** (Einstellungen → Updates, standardmäßig aus).

Die .exe und das AppImage werden aus jedem beliebigen Ordner ausgeführt, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
ihrem eigenen Ordner (siehe [Wo die App Dinge speichert](#where-it-keeps-things)), nie daneben. **Einstellungen → Wo die App ist →
Verschieben…** erledigt das für dich: Es kopiert die App in den Ordner, den du wählst, „Beim Starten von Windows starten“ und deine Verknüpfungen folgen ihr, sie
startet erneut von dort und die alte Datei wird gelöscht.

## Was es über das Internet sendet

Von allein: nichts. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Deine Videos werden
auf deinem Computer zu GIFs erstellt und verlassen ihn nie. **Internet** (Einstellungen → KI/Internet) ist standardmäßig aus:
solange es aus ist, geht nichts in der App online, außer Update-Prüfungen (mit ihren eigenen Schaltern), und die Tools, die
es startet (yt-dlp, ffmpeg), werden offline gestartet.

- **GIFs aus Links erstellen** (nur wenn du es und Internet einschaltest und nur, wenn du auf Ausschneiden drückst): yt-dlp lädt
  dieses Video von seiner Seite herunter, wobei deine IP-Adresse wie bei jedem Download sichtbar ist.
- **✨ KI** (nur wenn du auswählst, wer antwortet, ✨ KI einschaltest und auf Einrichten oder Beschriftungsideen drückst): Es
  sendet deine Wörter, die Größe des Videos, die Länge des Clips und die aktuellen Optionen; Beschriftungsideen sendet ein
  kleines Bild des aktuellen Bildschirms. Nie das Video. Sie gehen an die KI, die du ausgewählt hast, mit deinem Schlüssel:
  `api.anthropic.com` (Claude), `openrouter.ai` (OpenRouter; kostenlose Modelle werden von Anbietern ausgeführt, die das
  Gesendete möglicherweise speichern, und die Karte sagt das auch), die Adresse, die du eingegeben hast (Anderer Dienst), alle
  drei nur mit Internet an, oder nirgendwo außer auf diesem Computer (Auf diesem PC, `127.0.0.1:11434`).
  **Aktualisieren** fragt diesen Dienst nach seiner Modellliste.
- **Sicherung auf WebDAV / Nextcloud** (nur wenn du diesen Ort hinzufügst und nur, solange Internet an ist): Die Kopie der
  Einstellungen geht an die Adresse, die du eingegeben hast, mit dem Benutzernamen und App-Passwort, die du angegeben hast.
- **Holen / Neueste Version holen** (nur mit Internet an, wenn du darauf drückst und ja sagst): Fragt die GitHub-Release-Seite
  dieses Tools (api.github.com) nach der neuesten Version und lädt dann diese eine Datei herunter.
- **Auf Updates prüfen:** Fragt die Releases-Seite dieses Repositories nach der neuesten Version.
- **Die Webseite:** Öffnet die Webseite des Tools in deinem Browser, nur wenn du darauf klickst.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps
  mit einem Link zu [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste unten in der App anzeigen** (anfangs aus) fügt eine Leiste hinzu, die
  sie durchläuft. Beide sind einfache Links: Es wird nichts geladen oder gesendet, bis du auf einen klickst.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner deines eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (deren Einstellungen, wo sich die von dir gewählten Tools befinden, deine KI-Schlüssel, falls du welche hinzufügst, verschlüsselt, sowie `logs` mit deren eigenen Fehlern), `Files` (deine GIFs, sofern du in Einstellungen → Saving keinen anderen Ordner wählst), `Backups` (Kopien von Backup auf diesem Computer, sobald es eine erstellt) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start gegen dessen
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur dein Konto kann es öffnen, daher hat jedes Konto
  auf einem geteilten PC sein eigenes.
- **Linux:** dasselbe, in `~/aGolden/aGoldenGIF`.
- **Die .exe (oder AppImage) kann sich in jedem Ordner befinden** und du kannst sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie verschiebt sich nie von selbst.
- **Kommen aus einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`) hierher verschoben;
  der alte Ordner wird erst entfernt, nachdem die Kopie geprüft wurde. Ein Dateien-Ordner, den eine frühere Version verwendet hat und der noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Tasten und Passwörter (deine KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz deines Kontos (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur während die App läuft, sodass du es beim nächsten Mal erneut eingibst).
  Eine, die eine frühere Version im Klartext gespeichert hatte, wird beim ersten Lesen verschlüsselt.
- **KI startet auf Aus und Internet startet aus.** Bis du in Einstellungen → AI/Internet eine KI wählst, wird nirgendwo in der App ein ✨-Button angezeigt und nichts wird jemals an eine KI gesendet.

**Einstellungen → Saving → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn du es änderst, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von dir gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt, und falls es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** öffnet den Ordner, in dem alles gespeichert wird, und **Ort der App** zeigt die .exe (AppImage) selbst, mit **Anzeigen** und **Verschieben…**.

## Was es auf Ihrem Computer schreibt

Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Einstellungen`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn Sie dort **Force close** wählen (die offene Kopie wird dann auf die übliche Weise beendet), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet.

Die GIFs, die Sie speichern, unter C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; oder Ihr gewählter Ordner); während Sie arbeiten, ein eigener temporärer Ordner
(Vorschauen, Frames, das erstellte GIF), der beim Schließen der App gelöscht wird; in ihrem `Einstellungen`-Ordner: ihre Einstellungen,
Ihre KI-Schlüssel (nur wenn Sie welche hinzufügen, verschlüsselt), ihre Fehlerliste (`logs\errors.txt`), die Auswahlmöglichkeiten von Backup (`backup.json`), ihr Aussehen
für die Starteinstellungen anderer aGolden-Apps (`look.json`: Theme, Sprache, aGoldenHub-Leiste und Fenster-Schalter) und wo die Tools
sind, die Sie mit Datei auswählen… gewählt haben; die Kopien von Backup in `Backups` und den von Ihnen gewählten Orten (nur wenn Backup eine erstellt); Tool-Downloads in
einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (nach jedem Download geleert).

Die Starteinstellung **bring settings from another aGolden app** liest nur die `look.json`-Dateien der anderen aGolden-Apps in
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), auf diesem Computer.

**Startmenü-Eintrag:** Windows bekommt einen für die App, wenn sie zum ersten Mal eine Meldung zeigt. Bei jedem Start prüft die App, ob dieser Eintrag (und eine an die Taskleiste angeheftete Kopie) die `.exe` öffnet, die Sie behalten, damit Symbol und Eintrag auch nach einem Update funktionieren. Sonst wird im Startmenü nichts angefasst.

## Lizenzen

Die Tools sind nicht Teil der App: Du erhältst sie selbst, von ihren jeweiligen Entwicklern, unter deren eigenen Lizenzen (ffmpeg:
GPL in BtbN's Builds; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: eigene Lizenz). Die Lizenzdatei eines Tools wird
im App-Ordner neben dem Tool abgelegt, wenn der Download eine solche enthält.

## Pop-ups und Befehlsfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up in der App kündigt dies zuvor an und erklärt, was es tut: während eine Aktualisierung installiert wird (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, ersetzt die alte .exe durch die neue Version, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Bereich Danger zone (es beendet den Vorgang, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Falls die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Kopie zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Wenn das Fenster für längere Zeit nicht mehr reagiert (z. B. bei der Erstellung eines großen GIFs), wird es nie automatisch neu geladen: Nach einer Minute erscheint ein Pop-up, das zwischen **Weiter warten** und **Neu laden** (beim Neuladen geht das GIF verloren, an dem Sie arbeiten) fragt.

Wenn ein Update fehlschlägt, zeigt der Update-Bildschirm an, was schiefgelaufen ist, mit einem Code pro Schritt, sowie **Details kopieren** (und
**Als Datei speichern…**) mit Ihrem Benutzernamen, dem Computernamen, E-Mails, Schlüsseln und IP-Adressen unkenntlich gemacht. Es wird nichts gesendet.

Die Frage **Beenden …?** (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn dieses aktiviert und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub (Windows und Linux); nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 und VirusTotal:** Jede Version enthält die SHA-256-Prüfsumme jeder Datei und verlinkt deren VirusTotal-Scan (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden.
- **Selbst bauen:** Fork das Repository und führe den *Build apps*-Workflow aus, oder auf deinem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen die Einstellungen, deine AI-Keys, das Fehlerprotokoll und die Werkzeuge, auf die du sie verwiesen hast. **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten, und auch die Kopien von Backup (`Backups` und die Orte, die du ausgewählt hast): Lösche sie selbst, wenn du sie loswerden möchtest.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis du sie öffnest). Drücke einen Button 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, solange du nicht Ja sagst.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und zeigt dir dann an, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls löschst du sie selbst).
  **Von dir gespeicherte GIFs bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den du selbst ausgewählt hast, bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließe die App (auch aus dem Tray) und lösche `aGoldenGIF.exe`, wo auch immer du sie abgelegt hast, dann `C:\Users\<you>\aGolden\aGoldenGIF`
(der `Files`-Ordner enthält deine gespeicherten Dateien, und `Backups` die Kopien von Backup: Behalte sie, wenn du sie brauchst). Wenn du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst. Werkzeuge, die du mit *Holen* erhalten hast, befinden sich in `%LOCALAPPDATA%\aGolden tools` (andere aGolden-Apps nutzen sie ebenfalls: Lösche den Ordner nur, wenn keine App sie mehr benötigt).

**Linux:** Schließe die App (auch aus dem Tray) und lösche `aGoldenGIF.AppImage`, dann `~/aGolden/aGoldenGIF`. Wenn du *Beim Anmelden starten* aktiviert hast,
deaktiviere es zuerst (oder lösche die entsprechende Datei in `~/.config/autostart`). Ein Schlüssel, der in deinem System-Schlüsselbund gespeichert ist, bleibt dort, bis du ihn mit der Schlüsselbund-App deines Desktops entfernst. Werkzeuge befinden sich in `~/.local/share/aGolden tools`.

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die kostenlosen Tools, die es verwendet, haben eigene Lizenzen (siehe oben). Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
