<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Crea GIF fluide e di piccole dimensioni dai tuoi video, sul tuo computer. Per Windows e Linux.

- **Apri** un video (MP4, MOV, MKV, WebM, AVI…) o una GIF esistente, un WebP animato o un APNG (selezionalo, trascinalo qui dentro o incollalo), per ritagliarlo, ritagliarne i bordi, accelerarlo, ridimensionarlo o ridurne le dimensioni. Nulla viene caricato da nessuna parte.
- **Ritaglio e ritaglio dei bordi:** il video viene riprodotto con una barra di ritaglio (trascina l'inizio e la fine, impostali sul fotogramma corrente, passa da un fotogramma all'altro) e una casella di ritaglio (Gratuito, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Trova l'inizio del loop** cerca dove si ripete la parte selezionata, per una GIF senza salti.
- **Crea:** GIF (con **gifski** se è presente sul tuo computer, le GIF dall'aspetto migliore, fino a 50 fps; altrimenti con ffmpeg), WebP animato, MP4 (con o senza audio) o APNG. Opzioni: frequenza dei fotogrammi, larghezza, velocità (0.25×–4×), normale, inverso o boomerang, qualità, un cursore "file più piccolo", **adatta sotto N MB** (la riduce finché non rientra, ad es. 10 MB per Discord), una didascalia, specchiatura, **Ripeti all'infinito** (inizialmente disattivato: attivalo per una GIF che si ripete), levigatura della giuntura di un loop e un **aspetto colore** (bianco e nero, seppia, caldo, freddo, vivido, sbiadito; il video nell'editor lo mostra prima che tu crei la GIF).
- **Salva** la mette in C:\Users\<you>\aGolden\aGoldenGIF\Files (o nella cartella che scegli in Impostazioni → Salvataggio). Premi l'anteprima di una GIF che hai creato per vederla più grande.
- **Su una finestra del computer larga** (1200 di larghezza o più): con nessun video aperto, una grande area di trascinamento al centro della finestra e ciò che hai creato come striscia sotto di essa. Con un video aperto, il video riempie la finestra: riproduzione, fotogramma per fotogramma, la timeline, il ritaglio, la forma del ritaglio e **Crea GIF** si trovano in un pannello sotto di essa, e **Opzioni** apre ogni altra impostazione in un pannello sopra di essa. Le finestre più strette mantengono il layout che avevano.
- **Crea GIF dai collegamenti** (facoltativo, disattivato: Collegamenti → Collegamenti, e Internet attivo in Impostazioni → AI/Internet): una casella dove incolli il collegamento di un video (YouTube, Reddit, X, TikTok…), opzionalmente solo una parte di esso; **yt-dlp** scarica quel video sul tuo computer. I termini di alcuni siti non consentono il download: usalo solo dove puoi. Con Collegamenti disattivato, un collegamento trascinato sulla finestra non viene scaricato: l'app dice che i Collegamenti sono disattivati.
- **✨ AI** (facoltativo, disattivato: scegli chi risponde in Impostazioni → AI/Internet, che inizia da Disattivato, poi attiva **✨ AI** sotto di essa): **Dillo** ("GIF fluida sotto i 10 MB per Discord") imposta le opzioni per te; **Idee per didascalie** suggerisce didascalie per il fotogramma sullo schermo. Chi risponde è a tua scelta: **Claude** (la tua chiave, `api.anthropic.com`), **OpenRouter** (la tua chiave, `openrouter.ai`), **Altro servizio** (qualsiasi indirizzo e chiave compatibile con OpenAI che digiti), tutti e tre solo con Internet attivo, o **Su questo PC** (Ollama su `127.0.0.1:11434`: nulla lascia il tuo computer). Più di uno può essere spuntato: ogni ✨ chiede poi quale risponde. Con un servizio a pagamento lo paghi, per richiesta.
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Copie delle impostazioni di questa app nei luoghi che scegli: una cartella (le cartelle di OneDrive, Google Drive e Dropbox funzionano anche), una chiavetta USB, o WebDAV / Nextcloud (un indirizzo che digiti). Le tue chiavi vanno in una copia solo quando la blocchi con una password (AES-256-GCM).
- **Impostazioni → Registri:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB); nulla viene inviato. **Esporta i miei registri** salva una copia con il tuo nome utente, il nome di questo computer, la tua cartella home, l'email e gli indirizzi internet e le chiavi rimossi, e la mostra prima che tu la salvi.
- **L'AI inizia da Disattivato e Internet inizia disattivato.** Finché non scegli un'AI in Impostazioni → AI/Internet, nessun pulsante ✨ appare da nessuna parte nell'app e nulla viene mai inviato a un'AI. Mentre Internet è disattivato, nulla nell'app va online tranne i controlli degli aggiornamenti (i loro interruttori).
- **Nulla è attivato all'inizio.** Ogni interruttore in Impostazioni, e ogni opzione on/off per la GIF (Ripeti all'infinito, Specchia, Mantieni l'audio), inizia disattivata.

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi piegare, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo è all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Crea"></a><br><b>Crea</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato, percorsi inventati)"></a><br><b>Impostazioni (tutto disattivato, percorsi inventati)</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata con questo codice (il piccolo etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). I percorsi mostrati sono inventati (`C:\Users\You\…`).</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione, uno schermo alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Chiedi prima di uscire chiedano prima.

Su un computer, i passaggi sono un percorso in alto (fai clic su qualsiasi passaggio per andare direttamente ad esso); ogni passaggio è un pannello con **Cosa hai modificato** e **Annulla** per ogni modifica, accanto alle sue impostazioni come grandi card, con Indietro e Avanti sempre visibili. Se chiuso a metà, si riapre allo stesso passaggio. Benvenuto può **portare le impostazioni da un'altra app aGolden** su questo computer (il suo tema, la lingua, la barra aGoldenHub e gli interruttori Finestra): disattivato all'inizio, mostrato solo quando un'altra app aGolden li ha salvati, e nulla lascia il computer.

## Gli strumenti

Le GIF vengono create da strumenti gratuiti sul tuo computer. **Impostazioni → Strumenti** elenca ciascuno di essi, se viene trovato e a cosa serve:

- **ffmpeg** (necessario): legge il video e crea WebP, MP4 e APNG (e GIF quando gifski non è presente).
- **gifski** (facoltativo): le GIF dall'aspetto migliore.
- **yt-dlp** (solo con Crea GIF da link attivo).
- **ImageMagick** (facoltativo): solo per aprire file WebP animati.

Uno strumento non trovato ha un pulsante **Ottienilo** (ffmpeg e ImageMagick: Windows; gifski e yt-dlp: Windows e Linux;
serve Internet attivo in Impostazioni → AI/Internet). Solo quando lo premi, e solo dopo aver indicato quale file, quanto è grande e da dove proviene, scarica il file ufficiale di quello strumento dalle sue release GitHub: ffmpeg da [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) e
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Il file viene verificato rispetto al SHA-256 fornito da GitHub per esso
prima di qualsiasi altra cosa, quindi posizionato nella cartella strumenti aGolden condivisa (ImageMagick: il suo installatore si apre). I download vanno in
una cartella .downloads all'interno della cartella strumenti aGolden condivisa (svuotata dopo ogni download). yt-dlp, una volta ottenuto in questo modo, ha anche **Ottieni l'ultimo** (i siti cambiano, e
yt-dlp li segue). Su Linux, ffmpeg e ImageMagick vengono installati con il comando mostrato dall'elenco (per esempio
`sudo apt install ffmpeg`). Ogni strumento ha anche un pulsante **Il suo sito web**.

Gli strumenti ottenuti con **Ottienilo** sono mantenuti in una sola cartella, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Altre app aGolden usano la stessa cartella, quindi uno strumento ottenuto in una di esse viene trovato dalle altre: ottienilo una volta. Il file scelto con **Scegli un file…** viene cercato per primo, quindi in quella cartella, nelle cartelle di installazione abituali e nel PATH.

Hai già uno strumento altrove? L'app lo trova anche nelle sue cartelle di installazione abituali (prima la versione più recente), nelle cartelle di winget, Chocolatey e Scoop, e nel tuo PATH. Oppure premi **Scegli un file…** per indicare la tua copia (ricordata solo su questo dispositivo; **Dimentica la mia scelta** annulla). Non cerca mai nelle cartelle proprie di altre app. Quando ffmpeg manca, l'app lo dice appena si apre.

## Impostazioni

Ogni interruttore inizia disattivato: Crea GIF da link, ✨ AI, Minimizza e Chiudi nella barra di sistema, Avvia con Windows (Linux: Avvia quando accedo), Chiedi prima di uscire, Controlla aggiornamenti all'avvio dell'app, Installa subito quando premo Controlla aggiornamenti e Mostra la barra aGoldenHub in basso nell'app. Il tema segue l'impostazione chiara o scura del sistema finché non ne scegli uno. **Impostazioni → AI/Internet:** **Internet** inizia disattivato (mentre è disattivato, nulla nell'app va online tranne i controlli degli aggiornamenti, che hanno i propri interruttori; Crea GIF da link e Ottienilo lo richiedono attivo) e **Chi risponde ✨** inizia su **Disattivato** (nessun pulsante ✨ da nessuna parte, nulla viene mai inviato a un'AI). **Backup** è disattivato. I log sono conservati solo su questo computer.

- **Su una finestra larga** ogni gruppo è una card, in 2 o 3 colonne, con una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Zona pericolosa in basso. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…** (Avvia con Windows e le scorciatoie lo seguono).
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con una password) viene inviata ai luoghi che scegli: **una cartella** (funzionano anche cartelle di OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (solo mentre Internet è attivo), a ogni modifica, una volta al giorno o solo quando premi. **Blocca con una password** crittografa la copia (AES-256-GCM, chiave derivata dalla tua password con scrypt); **Riporta indietro** mostra prima cosa cambierebbe una copia, poi la ripristina. Le copie sono conservate in `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) e nei luoghi che hai scelto.
- **Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.
- **Testo grande:** la dimensione del testo è lo zoom reale della finestra; testo al 150% e 200% conta come una finestra più stretta quando viene scelto il layout, la riga superiore resta una riga (Controlla aggiornamenti e Impostazioni diventano icone se necessario) e i pop-up restano dentro la finestra.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.

## Install

Scarica il file più recente da [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (niente da installare).
- **Linux:** `aGoldenGIF.AppImage`: consenti l'esecuzione come programma (`chmod +x`), quindi avvialo.

L'app verifica gli aggiornamenti solo quando lo richiedi (Impostazioni → Check for updates), oppure ogni volta che viene aperta se attivi questa opzione. Una nuova versione trovata viene installata solo quando premi Aggiorna, a meno che non attivi **Install right away when I press Check for updates** (Impostazioni → Updates, disattivato all'inizio).

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella
sua cartella (vedi [Where it keeps things](#where-it-keeps-things)), mai accanto ad essa. **Impostazioni → Where the app is →
Move…** lo fa per te: copia l'app nella cartella che scegli, Start with Windows e i tuoi collegamenti lo seguono, si
riavvia da lì e il file vecchio viene eliminato.

## Cosa invia su internet

Da solo: nulla. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). I tuoi video vengono
trasformati in GIF sul tuo computer e non lo lasciano mai. **Internet** (Impostazioni → AI/Internet) parte disattivato: mentre è disattivato,
nulla nell'app va online, ad eccezione dei controlli degli aggiornamenti (con i loro interruttori dedicati), e gli strumenti che avvia (yt-dlp, ffmpeg) vengono
avviati offline.

- **Crea GIF dai link** (solo se lo attivi e attivi Internet, e solo quando premi Acquisisci): yt-dlp scarica quel
  video dal suo sito, che vede il tuo indirizzo IP come per qualsiasi download.
- **✨ AI** (solo se scegli chi risponde, attivi ✨ AI e premi Set it up o Caption ideas): Say invia le tue parole,
  le dimensioni del video, la durata del clip e le opzioni correnti; Caption ideas invia una piccola immagine del frame
  sullo schermo. Mai il video. Vengono inviati all'AI che hai scelto, con la tua chiave: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; i modelli gratuiti sono eseguiti da provider che potrebbero conservare ciò che invii, e la scheda lo indica), l'indirizzo che
  hai digitato (Other service), tutti e tre solo con Internet attivo, o da nessuna parte fuori da questo computer (On this PC, `127.0.0.1:11434`).
  **Refresh** chiede a quel servizio la sua lista di modelli.
- **Backup su WebDAV / Nextcloud** (solo se aggiungi quella destinazione, e solo mentre Internet è attivo): la copia delle impostazioni va
  all'indirizzo che hai digitato, con il nome utente e la password dell'app che hai fornito.
- **Ottienilo / Ottieni l'ultimo** (solo con Internet attivo, quando lo premi e rispondi sì): chiede alla pagina di rilascio GitHub di quello strumento
  (api.github.com) l'ultima versione, poi scarica quel singolo file.
- **Check for updates:** chiede alla pagina Releases di questo repository l'ultima versione.
- **Il suo sito web:** apre il sito web dello strumento nel tuo browser, solo quando ci clicchi.
- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in fondo all'app** (disattivata all'inizio) aggiunge una barra che li elenca. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una sola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (le sue impostazioni, dove si trovano gli strumenti che hai scelto, le tue chiavi AI se ne aggiungi, cifrate, e `logs` con i suoi errori), `Files` (le tue GIF, a meno che tu non scelga un'altra cartella in Impostazioni → Salvataggio), `Backups` (le copie di Backup su questo computer, una volta che ne crea una) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenGIF`.
- **Il .exe (o AppImage) può stare in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file usata da una versione precedente che contiene ancora
  file continua a essere usata (nulla si sposta da solo).
- **Tasti e password (le tue chiavi AI, e le password di WebDAV e Backup) sono conservate cifrate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirlo la prossima volta).
  Una chiave che una versione precedente conservava in testo semplice viene cifrata la prima volta che viene letta.
- **L'AI parte da Disattivato e Internet parte disattivato.** Finché non scegli un'AI in Impostazioni → AI/Internet, nessun pulsante ✨ viene mostrato da nessuna parte nell'app e nulla viene mai inviato a un'AI.

**Impostazioni → Salvataggio → Cambia…** sceglie un'altra cartella; **Usa il predefinito** torna indietro. Quando la cambi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella resta, e se non c'è nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella di questa app** → **Apri** apre la cartella dove conserva tutto, e **Dove si trova l'app** mostra il .exe (AppImage) stesso, con **Mostra** e **Sposta…**.

## Cosa scrive sul tuo computer

Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Impostazioni`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Force close** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche una nota residua all'avvio. Nulla viene inviato online.

I GIF che salvi, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; o la cartella da te scelta); mentre lavori, una cartella temporanea sua
(anteprime, fotogrammi, il GIF in fase di creazione), eliminata quando l'app si chiude; nella sua cartella `Impostazioni`: le sue impostazioni,
le tue chiavi AI (solo se ne aggiungi, cifrate), la sua lista errori (`logs\errors.txt`), le scelte di Backup (`backup.json`), il suo aspetto
per la configurazione iniziale di altre app aGolden (`look.json`: tema, lingua, barra aGoldenHub e interruttori finestra), e dove si trovano gli strumenti
che hai scelto con Scegli un file…; le copie di Backup in `Backups` e nei luoghi da te scelti (solo quando Backup ne crea una); i download degli strumenti in
una cartella .downloads all'interno della cartella strumenti aGolden condivisa (svuotata dopo ogni download).

La configurazione iniziale **bring settings from another aGolden app** legge solo i file `look.json` delle altre app aGolden in
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), su questo computer.

**Voce del menu Start:** Windows ne riceve una per l'app la prima volta che mostra un avviso. A ogni avvio l'app controlla che questa voce (e una copia aggiunta alla barra delle applicazioni) apra il file `.exe` che conservi, così l'icona e la voce funzionano anche dopo un aggiornamento. Nient'altro nel menu Start viene toccato.

## Licenze

Gli strumenti non fanno parte dell'app: li ottieni tu, dai rispettivi sviluppatori, sotto le rispettive licenze (ffmpeg:
GPL nelle build di BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: la sua licenza). Il file di licenza di uno strumento viene conservato
accanto ad esso nella cartella dell'app quando il download ne include uno.

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il proprio aspetto. Una finestra di comando viene mostrata solo in due casi, e un pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona di pericolo (completa l'operazione una volta che l'app si è chiusa).

**Forza chiusura** (offerta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la propria domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

Se la finestra smette di rispondere per molto tempo (ad esempio durante la creazione di un grande GIF), non viene mai ricaricata da sola: dopo un minuto un pop-up chiede **Continua ad aspettare** o **Ricarica** (ricaricando si perde il GIF su cui si sta lavorando).

Quando un aggiornamento va a male, la schermata di aggiornamento indica cosa è andato storto, con un codice per ogni passaggio, e **Copia i dettagli** (e **Salva come file…**) con il nome utente, il nome del computer, le e-mail, le chiavi e gli indirizzi IP oscurati. Nulla viene inviato.

La domanda **Uscire…?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** si disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessun altro pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e collega alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha creato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 and VirusTotal:** ogni release elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.
- **Compila tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: eliminano le sue impostazioni, le tue chiavi AI, il suo registro degli errori e gli strumenti a cui l'hai puntato. **I file che hai salvato restano** a meno che non spunti la casella qui sotto, e così anche le copie di Backup (`Backups`, e i luoghi che hai scelto): eliminali tu stesso se vuoi che spariscano.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa va via e cosa resta; non succede nulla a meno che non tu dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche questo solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **Le GIF che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntata all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non resta nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenGIF.exe` ovunque l'abbia messo, poi `C:\Users\<you>\aGolden\aGoldenGIF`
(la sua cartella `Files` contiene ciò che hai salvato, e `Backups` le copie di Backup: tienile se le vuoi). Se hai attivato *Start with Windows*, disattivalo prima. Gli strumenti ottenuti con *Ottienilo* sono in `%LOCALAPPDATA%\aGolden tools` (le altre app aGolden li usano anche loro: eliminalo solo se nessuna ne ha bisogno).

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenGIF.AppImage`, poi `~/aGolden/aGoldenGIF`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop. Gli strumenti sono in `~/.local/share/aGolden tools`.

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Licenza

MIT, vedi [LICENSE](LICENSE). Gli strumenti gratuiti che utilizza hanno le proprie licenze (vedi sopra). Un progetto hobbistico, fornito così com'è, senza garanzie.
