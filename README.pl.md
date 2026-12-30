<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Tworzy płynne, małe GIF-y z Twoich filmów, na własnym komputerze. Dla Windows i Linux.

- **Otwórz** wideo (MP4, MOV, MKV, WebM, AVI…) lub istniejący GIF, animowany WebP lub APNG (wybierz go, upuść go lub wklej
  go), aby go przyciąć, kadrować, przyspieszyć, zmienić rozmiar lub zmniejszyć. Nic nie jest nigdzie wysyłane.
- **Przycinanie i kadrowanie:** wideo odtwarza się z paskiem przycinania (przeciągnij początek i koniec, ustaw je na bieżącej klatce, krok po
  klatce) i ramką kadrowania (Darmowe, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Znajdź pętlę** szuka miejsca, w którym wybrana część
  się powtarza, aby GIF nie miał skoku.
- **Stwórz:** GIF (z **gifski**, jeśli jest na Twoim komputerze, najlepiej wyglądające GIF-y, do 50 fps; w przeciwnym razie z ffmpeg),
  animowany WebP, MP4 (z dźwiękiem lub bez) lub APNG. Opcje: liczba klatek na sekundę, szerokość, prędkość (0.25×–4×), normalna, wstecz lub
  boomerang, jakość, suwak „mniejszy plik”, **zmieść pod N MB** (zmniejsza go, aż się zmieści, np. 10 MB dla Discorda),
  napis, lustrzane odbicie, **Zapętlaj w nieskończoność** (domyślnie wyłączone: włącz dla powtarzającego się GIF-a), wygładzanie szwu pętli,
  oraz **wygląd kolorów** (czarno-biały, sepii, ciepły, chłodny, żywy, wyblakły; wideo w edytorze pokazuje go, zanim
  stworzysz GIF-a).
- **Zapisz** umieszcza go w C:\Users\<you>\aGolden\aGoldenGIF\Files (lub w folderze wybranym w Ustawienia → Zapisywanie). Naciśnij
  podgląd stworzonego GIF-a, aby zobaczyć go w większym rozmiarze.
- **Na szerokim oknie komputera** (szerokość 1200 lub więcej): bez otwartego wideo, jeden duży obszar upuszczania w środku okna,
  i to, co stworzyłeś, jako pasek pod nim. Z otwartym wideo, wideo wypełnia okno: odtwarzanie, klatka po klatce,
  oś czasu, przycinanie, kształt kadrowania i **Stwórz GIF-a** znajdują się w panelu pod nim, a **Opcje** otwiera wszystkie inne ustawienia w
  panelu nad nim. Węższe okna zachowują swój dotychczasowy układ.
- **Stwórz GIF-y z linków** (opcjonalnie, wyłączone: Ustawienia → Linki, oraz Internet włączony w Ustawienia → AI/Internet): pole, w którym
  wklejasz link do wideo (YouTube, Reddit, X, TikTok…), opcjonalnie tylko jego część; **yt-dlp** pobiera to wideo na
  Twoim komputerze. Warunki niektórych stron nie pozwalają na pobieranie: używaj tylko tam, gdzie możesz. Przy wyłączonych Linkach, link upuszczony
  na oknie nie jest pobierany: aplikacja informuje, że Linki są wyłączone.
- **✨ AI** (opcjonalnie, wyłączone: wybierz, kto odpowiada, w Ustawienia → AI/Internet, co zaczyna się od Wyłączone, a następnie włącz **✨ AI** pod
  nim): **Powiedz to** („gładki GIF pod 10 MB dla Discorda”) ustawia opcje za Ciebie; **Pomysły na napisy** sugeruje napisy
  dla klatki na ekranie. Kto odpowiada, to Twoja decyzja: **Claude** (Twoje własne klucze, `api.anthropic.com`), **OpenRouter** (Twoje
  własne klucze, `openrouter.ai`), **Inna usługa** (dowolny adres i klucz zgodny z OpenAI, które wpiszesz), wszystkie trzy tylko z
  włączonym Internetem, lub **Na tym PC** (Ollama na `127.0.0.1:11434`: nic nie opuszcza Twojego komputera). Można zaznaczyć kilka: każdy
  ✨ pyta wtedy, który odpowiada. Za płatną usługę płacisz jej, za każde żądanie.
- **Kopia zapasowa (opcjonalnie, wyłączone):** ikona zapisu obok Ustawień. Kopie ustawień tej aplikacji w miejscach, które wybierzesz:
  folder (działają też foldery OneDrive, Google Drive i Dropbox), klucz USB, lub WebDAV / Nextcloud (adres, który wpiszesz).
  Twoje klucze trafiają do kopii tylko wtedy, gdy ją zabezpieczysz hasłem (AES-256-GCM).
- **Ustawienia → Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`,
  maksymalnie 512 KB); nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z Twoim nazwiskiem użytkownika, nazwą tego komputera, Twoim
  folderem domowym, adresem e-mail i adresami internetowymi oraz kluczami usuniętymi, i pokazuje ją przed zapisaniem.
- **AI zaczyna się od Wyłączonego, a Internet zaczyna się od wyłączonego.** Dopóki nie wybierzesz AI w Ustawienia → AI/Internet, żadna przycisk ✨ nie
  pojawia się nigdzie w aplikacji i nic nigdy nie jest wysyłane do AI. Podczas gdy Internet jest wyłączony, nic w aplikacji nie łączy się z internetem, z wyjątkiem
  sprawdzania aktualizacji (ich własne przełączniki).
- **Nic nie jest włączone na początku.** Każdy przełącznik w Ustawieniach, oraz każda opcja włącz/wyłącz dla GIF-a (Zapętlaj w nieskończoność,
  Lustrzane odbicie, Zachowaj dźwięk), zaczyna się od wyłączonego.

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linijek może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** umożliwia zmianę w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Stwórz"></a><br><b>Stwórz</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone, wymyślone ścieżki)"></a><br><b>Ustawienia (wszystko wyłączone, wymyślone ścieżki)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własny interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok jej nazwy to tryb podglądu, w którym zostały wykonane). Pokazane ścieżki są wymyślone (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Przy pierwszym uruchomieniu (oraz po aktualizacji) krótki **Start setup** przeprowadza przez każde ustawienie, po jednym ekranie na raz. Nic się nie zmienia, jeśli tego nie zmienisz; **Pomiń start setup** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetla go ponownie. **Pytaj przed wyjściem** (Ustawienia, wyłączone) sprawia, że X i Wyjdź najpierw pytają.

Na komputerze kroki to ścieżka u góry (kliknij dowolny krok, aby przejść bezpośrednio do niego); każdy krok to panel z **Co zmieniłeś** i **Cofnij** przy każdej zmianie, obok jego ustawień jako duże karty, z Z powrotem i Dalej zawsze widocznymi. Zamknięty w połowie, otwiera się ponownie na tym samym kroku. Witaj może **przenieść ustawienia z innej aplikacji aGolden** na tym komputerze (jej motyw, język, pasek aGoldenHub i przełączniki Okna): wyłączone na początku, wyświetlane tylko wtedy, gdy inna aplikacja aGolden je zapisała, i nic nie opuszcza komputera.

## Narzędzia

GIF-y są tworzone przez darmowe narzędzia na Twoim komputerze. **Ustawienia → Narzędzia** zawiera listę każdego z nich, wskazując, czy zostało znalezione, oraz do czego służy:

- **ffmpeg** (wymagany): odczytuje wideo i tworzy WebP, MP4 oraz APNG (oraz GIF-y, gdy gifski nie jest dostępny).
- **gifski** (opcjonalny): GIF-y o najlepszej jakości wizualnej.
- **yt-dlp** (tylko gdy włączona jest opcja Tworzenie GIF-ów z linków).
- **ImageMagick** (opcjonalny): służy wyłącznie do otwierania animowanych plików WebP.

Narzędzie, które nie zostanie znalezione, ma przycisk **Pobierz** (ffmpeg i ImageMagick: Windows; gifski i yt-dlp: Windows i Linux;
wymaga włączonego Internetu w Ustawienia → AI/Internet). Dopiero po naciśnięciu tego przycisku i po podaniu informacji, który plik, jakiej wielkości i skąd, pobiera on oficjalny
plik tego narzędzia z jego własnych wydań na GitHubie: ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) oraz
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Plik jest najpierw weryfikowany pod kątem zgodności z sumą kontrolną SHA-256 podaną przez GitHub,
a następnie umieszczany w wspólnym folderze narzędzi aGolden (ImageMagick: otwiera się jego własny instalator). Pobrania trafiają do
folderu .downloads wewnątrz wspólnego folderu narzędzi aGolden (pustego po każdym pobraniu). yt-dlp, po pobraniu w ten sposób, ma również przycisk **Pobierz najnowszy** (strony się zmieniają, a
yt-dlp podąża za nimi). Na Linuxie ffmpeg i ImageMagick są instalowane za pomocą polecenia wyświetlanego na liście (na przykład
`sudo apt install ffmpeg`). Każde narzędzie ma również przycisk **Jej strona internetowa**.

Narzędzia pobrane za pomocą **Pobierz** są przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich zostanie znalezione przez pozostałe: pobierz je tylko raz. Plik wybrany za pomocą **Wybierz plik…** jest sprawdzany w pierwszej kolejności, następnie ten folder, standardowe foldery instalacyjne oraz PATH.

Masz już narzędzie w innym miejscu? Aplikacja znajdzie je również w standardowych folderach instalacyjnych (najnowsza wersja na początku), w folderach winget, Chocolatey i Scoop oraz na Twoim PATH. Albo naciśnij **Wybierz plik…**, aby wskazać swoją kopię (zapamiętywane tylko na tym urządzeniu; **Zapomnij mój wybór** cofa to). Aplikacja nigdy nie szuka w folderach innych aplikacji. Gdy ffmpeg jest brakujący, aplikacja informuje o tym natychmiast po otwarciu.

## Ustawienia

Każdy przełącznik jest początkowo wyłączony: Stwórz GIF-y z linków, ✨ AI, Minimalizuj i zamykaj do zasobnika systemowego, Uruchamiaj z Windows (Linux: Uruchamiaj przy logowaniu), Pytaj przed zamknięciem, Sprawdzaj dostępność aktualizacji przy uruchomieniu aplikacji, Instaluj od razu po naciśnięciu Sprawdź dostępność aktualizacji oraz Pokazuj pasek aGoldenHub na dole aplikacji. Motyw podąża za ustawieniem jasnym lub ciemnym systemu, dopóki nie wybierzesz innego. **Ustawienia → AI/Internet:** **Internet** jest początkowo wyłączony (gdy jest wyłączony, nic w aplikacji nie łączy się z internetem, z wyjątkiem sprawdzania aktualizacji, które mają własne przełączniki; Stwórz GIF-y z linków i Pobierz wymagają włączenia) oraz **Kto odpowiada ✨** jest początkowo ustawione na **Wyłączone** (brak przycisku ✨ w żadnym miejscu, nic nie jest wysyłane do AI). **Kopia zapasowa** jest wyłączona. Dzienniki są przechowywane wyłącznie na tym komputerze.

- **W szerokim oknie** każda grupa jest kartą, w 2 lub 3 kolumnach, z jednym polem wyszukiwania na górze (znajduje też podobne dopasowania), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z przyciskami **Pokaż** i **Przenieś…** (Uruchamiaj z Windows i skróty podążają za nią).
- **Kopia zapasowa (opcjonalna, wyłączona):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (klucze tylko w kopii zabezpieczonej hasłem) jest wysyłana do wybranych przez Ciebie miejsc: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowane przy podłączeniu) lub **WebDAV / Nextcloud** (tylko gdy Internet jest włączony), przy każdej zmianie, raz dziennie lub tylko po naciśnięciu. **Zabezpiecz hasłem** szyfruje kopię (AES-256-GCM, klucz z hasła za pomocą scrypt); **Przywróć** najpierw pokazuje, co zmieni kopia, a potem ją przywraca. Kopie są przechowywane w `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) oraz w wybranych przez Ciebie miejscach.
- **Dzienniki:** aplikacja przechowuje krótką listę własnych błędów wyłącznie na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset czyści go). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (nazwa użytkownika, nazwa tego komputera, folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.
- **Duży tekst:** rozmiar tekstu to rzeczywisty zoom okna; tekst 150% i 200% jest traktowany jako węższe okno przy wyborze układu, górny wiersz pozostaje jednym wierszem (Sprawdzaj dostępność aktualizacji i Ustawienia stają się ikonami, gdy to konieczne), a okna wyskakujące pozostają wewnątrz okna.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki.

## Instalacja

Pobierz najnowszy plik z [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenGIF.AppImage`: zezwól na uruchomienie jako programu (`chmod +x`), a następnie go uruchom.

Aplikacja sprawdza aktualizacje tylko na żądanie (Ustawienia → Sprawdź aktualizacje) lub za każdym razem przy uruchomieniu, jeśli ta opcja jest włączona. Znaleźiona nowa wersja jest instalowana dopiero po naciśnięciu Aktualizuj, chyba że włączysz opcję **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączone).

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i można je przenosić w dowolnym momencie: dane aplikacji są przechowywane
w jej własnym folderze (patrz [Gdzie aplikacja przechowuje dane](#where-it-keeps-things)), nigdy obok niego. Opcja **Ustawienia → Gdzie znajduje się aplikacja →
Przenieś…** wykonuje to za Ciebie: kopiuje aplikację do wybranego folderu, opcja Uruchamiaj z Windows i skróty podążają za nią, aplikacja
ponownie się uruchamia z nowego miejsca, a stary plik jest usuwany.

## Co wysyła przez internet

Samo z siebie: nic. Nic nie jest pobierane z internetu przy otwieraniu (sprawdzanie pisowni jest wyłączone). Twoje filmy są
tworzone jako GIFy na Twoim komputerze i nigdy z niego nie wychodzą. **Internet** (Ustawienia → AI/Internet) jest początkowo
wyłączony: podczas gdy jest wyłączony, nic w aplikacji nie łączy się z internetem, z wyjątkiem sprawdzania aktualizacji (ich
własne przełączniki), a narzędzia, które uruchamia (yt-dlp, ffmpeg), są uruchamiane offline.

- **Stwórz GIFy z linków** (tylko jeśli włączysz to i Internet, i tylko gdy naciśniesz Zapisz): yt-dlp pobiera ten
  film z jego strony, która widzi Twój adres IP tak jak przy dowolnym pobieraniu.
- **✨ AI** (tylko jeśli wybierzesz, kto odpowiada, włączysz ✨ AI i naciśniesz Ustaw to lub Propozycje napisów): Say wysyła Twoje słowa,
  rozmiar filmu, długość klipu i bieżące opcje; Propozycje napisów wysyła jeden mały obrazek klatki
  na ekranie. Nigdy film. Idą do wybranego przez Ciebie AI, z Twoim kluczem: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; darmowe modele są uruchamiane przez dostawców, którzy mogą przechowywać to, co wysyłasz, i karta to
  wskazuje), adres, który
  wpisałeś (Inna usługa), wszystkie trzy tylko z włączonym Internetem, lub nigdzie poza tym komputerem (Na tym PC, `127.0.0.1:11434`).
  **Odśwież** prosi tę usługę o listę modeli.
- **Kopia zapasowa do WebDAV / Nextcloud** (tylko jeśli dodasz to miejsce i tylko gdy Internet jest włączony): kopia ustawień idzie
  na adres, który wpisałeś, z nazwą użytkownika i hasłem aplikacji, które podałeś.
- **Pobierz / Pobierz najnowsze** (tylko z włączonym Internetem, gdy naciśniesz to i powiesz tak): pyta stronę wydań GitHub tego narzędzia
  (api.github.com) o najnowszy wersję, a następnie pobiera ten jeden plik.
- **Sprawdź aktualizacje:** pyta stronę wydań tego repozytorium o najnowszy wersję.
- **Jej strona internetowa:** otwiera stronę internetową narzędzia w Twojej przeglądarce, tylko gdy na nią klikniesz.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta pokazuje jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (początkowo wyłączone) dodaje pasek, który przechodzi przez nie. Oba są
  zwykłymi linkami: nic nie jest pobierane ani wysyłane, dopóki nie klikniesz jednego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (jej ustawienia, lokalizacja wybranych narzędzi, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, oraz `logs` z jej własnymi błędami), `Files` (Twoje GIF-y, chyba że wybierzesz inny folder w Ustawienia → Zapisywanie), `Backups` (kopie zapasowe na tym komputerze, gdy tylko aplikacja je utworzy) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem zgodności z
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym PC ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenGIF`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam.
- **Przechodzisz z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, jest nadal używany (nic nie przesuwa się sam).
- **Klawisze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną konta Windows (DPAPI), na Linux w
  systemowym schowku kluczy (bez schowka kluczy: tylko podczas działania aplikacji, więc ponownie je wpiszesz przy następnym uruchomieniu).
  Ten, który wcześniejsza wersja przechowywała w postaci jawnej, jest szyfrowany przy pierwszym odczycie.
- **AI zaczyna od Wyłączone, a Internet od wyłączonego.** Dopóki nie wybierzesz AI w Ustawienia → AI/Internet, nigdzie w aplikacji nie pojawi się przycisk ✨ i nic nie zostanie wysłane do AI.

**Ustawienia → Zapisywanie → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy go zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie zadaje pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** otwiera folder, w którym przechowuje wszystko, a **Lokalizacja aplikacji** pokazuje sam plik .exe (AppImage), z opcjami **Pokaż** i **Przenieś…**.

## Co zapisuje na Twoim komputerze

Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek w swoim folderze `Ustawienia`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, albo przez drugą kopię tej aplikacji, gdy wybierzesz jej **Force close** (otwarta kopia zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci.

Zapisywane GIF-y w C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; lub wybrany przez Ciebie folder); podczas pracy własny folder tymczasowy
(podglądy, klatki, tworzony GIF), usuwany przy zamknięciu aplikacji; w folderze `Ustawienia`: jej ustawienia,
Twoje klucze AI (tylko jeśli je dodasz, zaszyfrowane), jej lista błędów (`logs\errors.txt`), wybory Backup (`backup.json`), jej wygląd
dla początkowej konfiguracji innych aplikacji aGolden (`look.json`: motyw, język, pasek aGoldenHub i przełączniki okna) oraz lokalizacja narzędzi,
które wybrałeś za pomocą Wybierz plik…; kopie Backup w `Backups` i w wybranych przez Ciebie miejscach (tylko gdy Backup je tworzy); pobrania narzędzi w
folderze .downloads wewnątrz wspólnego folderu narzędzi aGolden (opróżniany po każdym).

**bring settings from another aGolden app** w konfiguracji startowej odczytuje wyłącznie pliki `look.json` innych aplikacji aGolden w
`C:\Users\<you>\aGolden` (Linux `~/aGolden`) na tym komputerze.

**Wpis w menu Start:** Windows otrzymuje wpis dla aplikacji, gdy po raz pierwszy pokaże ona powiadomienie. Przy każdym uruchomieniu aplikacja sprawdza, czy ten wpis (i kopia przypięta do paska zadań) otwiera zachowany przez Ciebie plik `.exe`, aby ikona i wpis działały także po aktualizacji. Nic innego w menu Start nie jest zmieniane.

## Licencje

Narzędzia nie są częścią aplikacji: pobierasz je samodzielnie, od ich twórców, na podstawie ich własnych licencji (ffmpeg:
GPL w buildach BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: własna licencja). Plik licencji narzędzia jest przechowywany
obok niego w folderze aplikacji, jeśli jego pobieranie go zawiera.

## Okna dialogowe i okna poleceń

Każde pytanie i komunikat to własne okno dialogowe aplikacji, w jej charakterystycznym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a wcześniej okno dialogowe aplikacji informuje o tym, co się stanie: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnę Sprawdź aktualizacje**: własny wiersz poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego pliku .exe, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w Strefie zagrożenia (zadanie kończy się po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator i Windows odmawia jego zamknięcia, okno dialogowe informuje o tym i najpierw pyta. Dopiero po **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć ten egzemplarz; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Jeśli okno przestaje odpowiadać przez dłuższy czas (np. podczas tworzenia dużego GIF-a), nigdy nie jest przeładowywane automatycznie: po minucie okno dialogowe pyta **Czekać dalej** lub **Przeładuj** (przeładowanie powoduje utratę GIF-a, nad którym pracujesz).

Gdy aktualizacja przebiegnie nieprawidłowo, ekran aktualizacji informuje, co poszło nie tak, z kodem dla każdego kroku, oraz oferuje **Kopiuj szczegóły** (i **Zapisz jako plik…**) z nazwą użytkownika, nazwą komputera, adresami e-mail, kluczami i adresami IP zamazanymi. Nic nie jest wysyłane.

Pytanie **Wyjść…?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno dialogowe nie ma takiego pola; Strefa zagrożenia oraz wszystko, co przesuwa lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest wgrywane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane atestacje:** GitHub podpisuje rekord, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę plików z ich sumami kontrolnymi SHA-256 oraz linkami do skanów VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby logi lub raporty.
- **Zbuduj to samodzielnie:** forkuj repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają ustawienia, Twoje klucze AI, dziennik błędów oraz narzędzia, do których je skierowano. **Zapisane pliki pozostają**, chyba że zaznaczysz pole poniżej, tak jak kopie Backup (`Backups` oraz wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz, aby zniknęły.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, aż ją rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
poprosi ponownie i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie z systemem (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane GIF-y pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenGIF.exe` w miejscu, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenGIF`
(folder `Files` zawiera zapisane pliki, a `Backups` kopie Backup: zachowaj je, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz. Narzędzia pobrane przez *Get it* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również ich używają: usuń ten folder tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenGIF.AppImage`, a następnie `~/aGolden/aGoldenGIF`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym skarpety kluczy pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania kluczami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Licencja

MIT, patrz [LICENCJA](LICENSE). Darmowe narzędzia, z których korzysta, mają własne licencje (patrz wyżej). Projekt hobbystyczny, dostarczany w stanie, w jakim jest, bez gwarancji.
