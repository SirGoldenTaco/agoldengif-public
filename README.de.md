<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenGIF

Erstellt flüssige, kleine GIFs aus Ihren Videos, auf Ihrem eigenen Computer. Für Windows und Linux.

- **Öffnen** Sie ein Video (MP4, MOV, MKV, WebM, AVI…) oder ein vorhandenes GIF, animiertes WebP oder APNG (auswählen, hineinziehen oder einfügen), um es zu trimmen, zuzuschneiden, zu beschleunigen, zu verkleinern oder zu komprimieren. Nichts wird irgendwo hochgeladen.
- **Trimmen und Zuschneiden:** Das Video wird mit einer Trimmleiste (Start- und Endpunkt ziehen, am aktuellen Frame festlegen, Frame für Frame vorwärts/rückwärts bewegen) und einem Zuschneidekasten (Frei, 1:1, 4:3, 16:9, 9:16, 4:5) wiedergegeben. **🔁 Finde die Schleife** sucht nach der Stelle, an der der ausgewählte Teil sich wiederholt, für ein GIF ohne Sprung.
- **Erstellen:** GIF (mit **gifski**, wenn es auf Ihrem Computer installiert ist, die am besten aussehenden GIFs, bis zu 50 fps; andernfalls mit ffmpeg), animiertes WebP, MP4 (mit oder ohne Ton) oder APNG. Optionen: Bildrate, Breite, Geschwindigkeit (0,25×–4×), normal, umgekehrt oder Bumerang, Qualität, ein Schieberegler für „kleinere Datei“, **unter N MB anpassen** (es wird verkleinert, bis es passt, z. B. 10 MB für Discord), eine Bildunterschrift, Spiegeln, **Endlos wiederholen** (standardmäßig deaktiviert: einschalten für ein sich wiederholendes GIF), Glätten der Naht einer Schleife.
- **Speichern** legt es unter C:\Users\<you>\aGolden\aGoldenGIF\Files ab (oder in dem von Ihnen in Einstellungen → Speichern gewählten Ordner).
- **GIFs aus Links erstellen** (optional, deaktiviert: Einstellungen → Links): ein Feld, in das Sie einen Videolink (YouTube, Reddit, X, TikTok…) einfügen und optional nur einen Teil davon auswählen; **yt-dlp** lädt dieses Video auf Ihren Computer herunter. Die Nutzungsbedingungen einiger Seiten erlauben keine Downloads: Verwenden Sie es nur dort, wo dies zulässig ist.
- **✨ Claude** (optional, deaktiviert: Einstellungen → Claude, mit Ihrem eigenen Claude API-Schlüssel): **Sage es** („flüssiges GIF unter 10 MB für Discord“) setzt die Optionen für Sie; **Bildunterschrift-Ideen** schlägt Bildunterschriften für den angezeigten Frame vor. Sie zahlen Anthropic dafür, pro Anfrage.
- **KI bleibt unsichtbar, bis Sie sie wünschen.** Einstellungen → **KI-Funktionen anzeigen** ist standardmäßig deaktiviert: Bis Sie es einschalten, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Nichts ist standardmäßig aktiviert.** Jeder Schalter in den Einstellungen und jede Ein-/Ausschaltoption für das GIF (Endlos wiederholen, Spiegeln, Ton beibehalten) ist standardmäßig deaktiviert.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls vorhanden, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Erstellen"></a><br><b>Erstellen</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert, erfundene Pfade)"></a><br><b>Einstellungen (alles deaktiviert, erfundene Pfade)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, die mit diesem Code erstellt wurde (die kleine *Web*-Beschriftung neben dem Namen kennzeichnet den Vorschaumodus, in dem sie aufgenommen wurden). Die angezeigten Pfade sind erfunden (`C:\Users\You\…`).</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt ein kurzer **Ersteinrichtungsprozess** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Die Werkzeuge

GIFs werden mit kostenlosen Tools auf Ihrem Computer erstellt. **Einstellungen → Werkzeuge** listet jedes Tool auf, ob es gefunden wurde und wofür es dient:

- **ffmpeg** (erforderlich): liest das Video und erstellt WebP, MP4 und APNG (und GIFs, wenn gifski nicht vorhanden ist).
- **gifski** (optional): die am besten aussehenden GIFs.
- **yt-dlp** (nur bei aktiviertem "GIFs aus Links erstellen").
- **ImageMagick** (optional): nur zum Öffnen animierter WebP-Dateien.

Ein nicht gefundenes Tool hat einen **Herunterladen** Button (ffmpeg und ImageMagick: Windows; gifski und yt-dlp: Windows und Linux).
Erst wenn Sie darauf drücken und erst nachdem Sie Datei, Größe und Quelle angegeben haben, wird die offizielle
Datei des Tools von dessen eigenen GitHub Releases heruntergeladen: ffmpeg von [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) und
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Die Datei wird anhand des SHA-256-Werts überprüft, den GitHub dafür angibt,
bevor irgendetwas anderes geschieht, und dann in den gemeinsamen aGolden-Tools-Ordner gelegt (ImageMagick: dessen eigener Installer wird geöffnet). Die Downloads gehen in einen .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (wird nach jedem Download geleert). yt-dlp hat, sobald Sie es auf diese Weise erhalten haben, auch **Neueste Version herunterladen** (Websites ändern sich, und
yt-dlp folgt diesen Änderungen). Unter Linux werden ffmpeg und ImageMagick mit dem in der Liste angezeigten Befehl installiert (z. B.
`sudo apt install ffmpeg`). Jedes Tool hat außerdem einen **Zur Webseite** Button.

Tools, die Sie mit **Herunterladen** erhalten, werden in einem Ordner gespeichert: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Andere aGolden-Apps verwenden denselben Ordner, sodass ein Tool, das Sie in einer davon erhalten haben, von den anderen gefunden wird: einmal herunterladen, für alle nutzen. Es wird zuerst dort gesucht, dann in der von Ihnen gewählten Datei, den üblichen Installationsordnern und in der PATH-Variable.

Haben Sie ein Tool bereits an einem anderen Ort? Die App findet es auch in den üblichen Installationsordnern (neueste Version zuerst), in den Ordnern von winget, Chocolatey und Scoop sowie in Ihrer PATH-Variable. Oder drücken Sie **Datei auswählen…**, um auf Ihre Kopie zu verweisen (wird nur auf diesem Gerät gespeichert; **Meine Wahl vergessen** macht es rückgängig). Es wird niemals in den eigenen Ordnern anderer Apps gesucht. Wenn ffmpeg fehlt, teilt die App dies sofort beim Öffnen mit.

## Install

Lade die neueste Datei von [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) herunter:

- **Windows:** `aGoldenGIF.exe` (keine Installation erforderlich).
- **Linux:** `aGoldenGIF.AppImage`: Erlaube die Ausführung als Programm (`chmod +x`), starte es dann.

Die App sucht nur auf Anfrage (Einstellungen → Nach Updates suchen) oder jedes Mal beim Öffnen (wenn du das aktivierst) nach Updates. Eine neue gefundene Version wird nur installiert, wenn du auf "Aktualisieren" drückst, es sei denn, du aktivierst **Automatisch installieren, wenn ich nach Updates suche** (Einstellungen → Updates, standardmäßig deaktiviert).

Die .exe- und die AppImage-Datei können von jedem Ordner aus ausgeführt und jederzeit verschoben werden: Die App speichert ihre Daten in ihrem eigenen Ordner (siehe [Where it keeps things](#where-it-keeps-things)), niemals neben der Datei selbst.

## Was es über das Internet sendet

Von selbst: nichts. Beim Öffnen wird nichts aus dem Internet geladen (die Rechtschreibprüfung ist deaktiviert). Ihre Videos werden
auf Ihrem Computer in GIFs umgewandelt und verlassen diesen nicht.

- **GIFs aus Links erstellen** (nur wenn Sie es aktivieren und beim Drücken von "Herunterladen"): yt-dlp lädt dieses Video von der
  entsprechenden Website herunter, wodurch Ihre IP-Adresse wie bei jedem Download sichtbar wird.
- **✨ Claude** (nur wenn Sie es aktivieren, Ihren Schlüssel hinzufügen und "Einrichten" oder "Bildunterschriften-Ideen" drücken): Es sendet Ihre Worte,
  die Videogröße, die Länge des Clips und die aktuellen Optionen. "Bildunterschriften-Ideen" sendet ein kleines Bild des aktuellen Bildschirms an
  Anthropic's API mit Ihrem Schlüssel. Niemals das Video.
- **Herunterladen / Neueste Version abrufen** (nur wenn Sie darauf drücken und mit "Ja" bestätigen): fragt die GitHub-Release-Seite dieses Tools
  (api.github.com) nach der neuesten Version und lädt dann diese eine Datei herunter.
- **Auf Updates prüfen:** fragt die Releases-Seite dieses Repositorys nach der neuesten Version.
- **Die Website:** öffnet die Website des Tools in Ihrem Browser, nur wenn Sie darauf klicken.
- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps führt. Beides sind
  einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

## Wo es Dinge speichert

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (seine Einstellungen, wo die von Ihnen gewählten Tools und Ihr Claude API-Schlüssel (falls Sie einen hinzufügen) gespeichert sind), `Files` (Ihre GIFs, es sei denn, Sie wählen in Einstellungen → Speichern einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC ein eigenes hat.
- **Linux:** Das Gleiche, in `~/aGolden/aGoldenGIF`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: Nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** Seine Einstellungen werden einmal von `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Speichern → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: Nichts wird aus einem Ordner verschoben, den Sie ausgewählt haben (nur aus ihrem eigenen Ordner "Files"); alles andere in diesem Ordner bleibt erhalten, und wenn sich nichts Eigenes darin befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was auf Ihrem Computer geschrieben wird

Während die App ausgeführt wird, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App oder von einer zweiten Kopie dieser App hinterlassen wird, wenn Sie dort **Erzwungenes Schließen** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online gesendet.

Die GIFs, die Sie speichern, befinden sich unter C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; oder Ihrem gewählten Ordner); während der Arbeit ein temporärer Ordner (Vorschauen, Einzelbilder, das erstellte GIF), der beim Schließen der App gelöscht wird; in ihrem `Settings`-Ordner: ihre Einstellungen,
Ihr Claude API-Schlüssel (nur wenn Sie einen hinzufügen, verschlüsselt) und wo die von Ihnen mit „Datei auswählen…“ gewählten Tools gespeichert sind; Tool-Downloads in
einem .downloads-Ordner innerhalb des gemeinsamen aGolden-Tools-Ordners (nach jedem Download geleert).

## Licences

Die Tools sind nicht Teil der App: Sie beschaffen Sie selbst von den jeweiligen Herstellern unter deren jeweiligen Lizenzen (ffmpeg:
GPL in BtbN's Builds; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: dessen eigene Lizenz). Die Lizenzdatei eines Tools wird neben ihm im App-Ordner aufbewahrt, falls der Download eine solche Datei enthält.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke**): die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst. Und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwingen Sie das Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während eine bereits geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt eine eigene Abfrage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) hat eine Kontrollkästke **Nicht erneut fragen**: Wenn Sie diese aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können sie wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über eine solche Kontrollkästke; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Selber bauen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen ihre Einstellungen, Ihren Claude API-Schlüssel und die Tools, auf die Sie sie verwiesen haben. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was erhalten bleibt; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **GIFs, die Sie gespeichert haben, bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenGIF.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenGIF`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Start mit Windows* aktiviert haben, deaktivieren Sie es zuerst. Tools, die Sie mit *Holen Sie es sich* erhalten haben, befinden sich in `%LOCALAPPDATA%\aGolden tools` (auch andere aGolden-Apps verwenden sie: löschen Sie sie nur, wenn keine sie benötigt).

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenGIF.AppImage`, dann `~/aGolden/aGoldenGIF`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen. Tools befinden sich in `~/.local/share/aGolden tools`.

## Was hat sich geändert

Siehe [CHANGELOG.md](CHANGELOG.md).

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die kostenlosen Tools, die es verwendet, haben eigene Lizenzen (siehe oben). Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie.
