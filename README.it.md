<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenGIF

Crea GIF fluide e di piccole dimensioni dai tuoi video, direttamente sul tuo computer. Per Windows e Linux.

- **Apri** un video (MP4, MOV, MKV, WebM, AVI…) o una GIF, un WebP animato o un APNG esistente (selezionalo, trascinalo o incollalo) per tagliarlo, ritagliarlo, velocizzarlo, ridimensionarlo o comprimerlo. Nulla viene caricato da nessuna parte.
- **Taglia e ritaglia:** il video viene riprodotto con una barra di taglio (trascina l'inizio e la fine, impostali sull'frame corrente, sposta l'frame per frame) e una casella di ritaglio (Libero, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Trova il loop** cerca dove la parte selezionata si ripete, per una GIF senza salti.
- **Crea:** GIF (con **gifski** quando è presente sul tuo computer, le GIF dall'aspetto migliore, fino a 50 fps; altrimenti con ffmpeg), WebP animato, MP4 (con o senza audio) o APNG. Opzioni: frame rate, larghezza, velocità (0.25×–4×), normale, inverso o boomerang, qualità, un cursore "file più piccolo", **adatta sotto N MB** (lo riduce finché non ci sta, ad esempio 10 MB per Discord), una didascalia, specchio, **Loop infinito** (disattivato all'inizio: attivalo per una GIF che si ripete), leviga la giunzione di un loop.
- **Salva** lo mette in C:\Users\<you>\aGolden\aGoldenGIF\Files (o nella cartella che scegli in Impostazioni → Salvataggio).
- **Crea GIF da link** (opzionale, disattivato: Impostazioni → Link): una casella dove incolli il link di un video (YouTube, Reddit, X, TikTok…), eventualmente solo una parte di esso; **yt-dlp** scarica quel video sul tuo computer. Alcuni siti non consentono il download: usalo solo dove consentito.
- **✨ Claude** (opzionale, disattivato: Impostazioni → Claude, con la tua chiave API Claude): **Dillo** ("GIF fluida sotto i 10 MB per Discord") imposta le opzioni per te; **Idee per la didascalia** suggerisce didascalie per l'frame sullo schermo. Paghi Anthropic per questo, per richiesta.
- **L'AI rimane fuori dalla vista finché non vuoi tu.** Impostazioni → **Mostra funzionalità AI** inizia disattivato: finché non lo attivi, nulla sull'AI appare da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Niente è attivato all'inizio.** Ogni interruttore nelle Impostazioni e ogni opzione on/off per la GIF (Loop infinito, Specchio, Mantieni l'audio) inizia disattivato.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o suonare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Crea"></a><br><b>Crea</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato, percorsi inventati)"></a><br><b>Impostazioni (tutto disattivato, percorsi inventati)</b></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app creata da questo codice (la piccola etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono stati scattati). I percorsi mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra nuovamente. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che il pulsante X e Uscita richiedano una conferma.

## Gli strumenti

Le GIF sono create con strumenti gratuiti sul tuo computer. **Impostazioni → Strumenti** elenca ciascuno di essi, se è stato trovato e a cosa serve:

- **ffmpeg** (necessario): legge il video e crea WebP, MP4 e APNG (e GIF quando gifski non è presente).
- **gifski** (opzionale): le GIF dall'aspetto migliore.
- **yt-dlp** (solo con Crea GIF da link attivo).
- **ImageMagick** (opzionale): solo per aprire file WebP animati.

Uno strumento non trovato ha un pulsante **Ottienilo** (ffmpeg e ImageMagick: Windows; gifski e yt-dlp: Windows e Linux).
Solo quando lo premi, e solo dopo aver specificato il file, le dimensioni e la provenienza, scarica il file ufficiale di quello strumento dai suoi rilasci GitHub: ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) e
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Il file viene verificato rispetto all'SHA-256 fornito da GitHub
prima di qualsiasi altra operazione, quindi viene inserito nella cartella degli strumenti aGolden condivisa (ImageMagick: si apre il suo installer). I download vanno in
una cartella .downloads all'interno della cartella degli strumenti aGolden condivisa (svuotata dopo ogni download). yt-dlp, una volta ottenuto in questo modo, ha anche **Ottieni l'ultima versione** (i siti cambiano e
yt-dlp li segue). Su Linux, ffmpeg e ImageMagick vengono installati con il comando mostrato nell'elenco (ad esempio
`sudo apt install ffmpeg`). Ogni strumento ha anche un pulsante **Il suo sito web**.

Gli strumenti ottenuti con **Ottienilo** vengono conservati in una cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden utilizzano la stessa cartella, quindi uno strumento ottenuto in una di esse viene trovato anche dalle altre: ottienilo una sola volta. Viene cercato prima in questa cartella, poi nel file scelto, nelle cartelle di installazione abituali e in PATH.

Hai già uno strumento da qualche altra parte? L'app lo trova anche nelle sue solite cartelle di installazione (versione più recente per prima), nelle cartelle di winget, Chocolatey e Scoop, e in PATH. Oppure premi **Scegli un file…** per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla). Non cerca mai nelle cartelle di altre app. Quando ffmpeg manca, l'app lo segnala non appena si apre.

## Install

Scarica l'ultimo file da [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (non richiede installazione).
- **Linux:** `aGoldenGIF.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app controlla gli aggiornamenti solo quando richiesto (Impostazioni → Controlla aggiornamenti), oppure ogni volta che si apre se hai attivato questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che tu non attivi **Installa subito quando premo Controlla aggiornamenti** (Impostazioni → Aggiornamenti, disattivata per impostazione predefinita).

Il file .exe e l'AppImage possono essere eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: i dati dell'app vengono salvati nella sua cartella (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad esso.

## Cosa invia su internet

Di per sé: niente. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). I tuoi video vengono
trasformati in GIF sul tuo computer e non lo lasciano mai.

- **Crea GIF da link** (solo se lo attivi e solo quando premi Acquisisci): yt-dlp scarica quel video dal suo
  sito, che vede il tuo indirizzo IP come per qualsiasi download.
- **✨ Claude** (solo se lo attivi, aggiungi la tua chiave e premi Configura o Idee per didascalie): Dice che invia le tue parole,
  le dimensioni del video, la lunghezza del clip e le opzioni correnti; Idee per didascalie invia una piccola immagine del fotogramma sullo
  schermo. Vengono inviati all'API di Anthropic con la tua chiave. Mai il video.
- **Scarica / Ottieni l'ultima versione** (solo quando lo premi e dici di sì): chiede alla pagina delle release GitHub di questo strumento
  (api.github.com) l'ultima versione, quindi scarica quel file.
- **Controlla aggiornamenti:** chiede alla pagina delle release di questo repository l'ultima versione.
- **Il suo sito web:** apre il sito web dello strumento nel tuo browser, solo quando ci clicchi sopra.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (le sue impostazioni, dove sono gli strumenti che hai scelto, la tua chiave API di Claude se ne aggiungi una), `Files` (le tue GIF, a meno che tu non scelga un'altra cartella in Impostazioni → Salvataggio) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenGIF`.
- **L'eseguibile (.exe o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella dei file utilizzata da una versione precedente che contiene ancora
  file continua ad essere utilizzata (nulla si sposta da solo).
- **Le chiavi (la tua chiave API di Claude) sono salvate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta).
  Una chiave di una versione precedente memorizzata in testo semplice viene crittografata la prima volta che viene letta.

**Impostazioni → Salvataggio → Modifica…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare i dati già salvati: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altro contenuto in quella cartella rimane, e se non contiene dati propri, non viene chiesto nulla. Impostazioni → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, controlla circa due volte al secondo la presenza di due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Chiudi forzatamente** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (si porta in primo piano). L'app elimina la nota e non legge nulla al suo interno; elimina anche eventuali file residui all'avvio. Nulla viene inviato online.

Le GIF che salvi, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; oppure la cartella che hai scelto); mentre lavori, una cartella temporanea di sua proprietà
(anteprime, fotogrammi, la GIF in creazione), eliminata quando l'app si chiude; nella sua cartella `Settings`: le sue impostazioni,
la tua chiave API di Claude (solo se ne aggiungi una, crittografata) e dove sono gli strumenti che hai scelto con Scegli un file…; i download degli strumenti in
una cartella .downloads all'interno della cartella degli strumenti aGolden condivisi (svuotata dopo ogni download).

## Licenze

Gli strumenti non fanno parte dell'app: li ottieni tu stesso, dai rispettivi creatori, sotto le loro licenze (ffmpeg:
GPL nelle build di BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: la sua licenza). Il file di licenza di uno strumento viene conservato
accanto ad esso nella cartella dell'app quando il download ne include uno.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude da solo), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica autonoma

- **Il codice:** tutto il codice eseguito dall'app si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release è generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'SHA-256 di ogni file e collega la scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **Compilalo tu stesso:** clona il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuover l'app

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano le impostazioni, la tua chiave API di Claude e gli strumenti che hai indicato. **I file salvati rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede di nuovo e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti, eliminalo tu stesso).
  **Le GIF salvate rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata all'inizio). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudila (anche dalla barra delle applicazioni) ed elimina `aGoldenGIF.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenGIF`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima. Gli strumenti che hai ottenuto con *Ottienilo* si trovano in `%LOCALAPPDATA%\aGolden tools` (anche altre app aGolden li usano: eliminali solo se nessuno ne ha bisogno).

**Linux:** Chiudila (anche dalla barra delle applicazioni) ed elimina `aGoldenGIF.AppImage`, quindi `~/aGolden/aGoldenGIF`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop. Gli strumenti si trovano in `~/.local/share/aGolden tools`.

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licenza

MIT, vedi [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto personale, fornito così com'è, senza garanzie.
