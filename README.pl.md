<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenGIF

Tworzy płynne, małe GIF-y z Twoich filmów, na Twoim komputerze. Działa na Windows i Linux.

- **Otwórz** film (MP4, MOV, MKV, WebM, AVI…) lub istniejący GIF, animowany WebP lub APNG (wybierz, upuść lub wklej), aby go przyciąć, wykadrować, przyspieszyć, zmienić rozmiar lub zmniejszyć. Nic nie jest nigdzie przesyłane.
- **Przycinaj i kadruj:** film odtwarza się z paskiem przycinania (przeciągnij początek i koniec, ustaw je na bieżącej klatce, przejdź klatkę po klatce) i polem kadrowania (Wolne, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Znajdź pętlę** szuka miejsca, w którym wybrany fragment się powtarza, aby uzyskać GIF bez skoków.
- **Utwórz:** GIF (z **gifski**, jeśli jest zainstalowany na Twoim komputerze, najlepsze GIF-y, do 50 klatek na sekundę; w przeciwnym razie z ffmpeg), animowany WebP, MP4 (z dźwiękiem lub bez) lub APNG. Opcje: liczba klatek na sekundę, szerokość, prędkość (0,25×–4×), normalna, odwrócona lub buumerang, jakość, suwak "mniejszy plik", **dopasuj do N MB** (zmniejsza rozmiar, aż zmieści się, np. 10 MB dla Discorda), podpis, lustrzane odbicie, **Pętla w nieskończoność** (wyłączona na początku: włącz ją, aby GIF się powtarzał), wygładzanie łączenia pętli.
- **Zapisz** umieszcza plik w C:\Users\<you>\aGolden\aGoldenGIF\Files (lub w folderze, który wybierzesz w Ustawienia → Zapisywanie).
- **Twórz GIF-y z linków** (opcjonalne, wyłączone: Ustawienia → Linki): pole, w którym wklejasz link do filmu (YouTube, Reddit, X, TikTok…), opcjonalnie tylko jego część; **yt-dlp** pobiera ten film na Twój komputer. Warunki użytkowania niektórych stron nie zezwalają na pobieranie: używaj go tylko tam, gdzie jest to dozwolone.
- **✨ Claude** (opcjonalne, wyłączone: Ustawienia → Claude, z własnym kluczem API Claude): **Powiedz to** ("płynny GIF poniżej 10 MB dla Discorda") ustawia opcje za Ciebie; **Pomysły na podpisy** sugeruje podpisy do klatki na ekranie. Płacisz Anthropic za to, za każde żądanie.
- **Sztuczna inteligencja pozostaje niewidoczna, dopóki jej nie włączysz.** Ustawienia → **Pokaż funkcje AI** domyślnie wyłączone: dopóki jej nie włączysz, nigdzie w aplikacji nie pojawiają się informacje o AI, wszystkie ustawienia AI są wyłączone i nic nigdy nie jest wysyłane do AI.
- **Nic nie jest włączone na początku.** Każdy przełącznik w Ustawieniach i każda opcja włączania/wyłączania dla GIF-a (Pętla w nieskończoność, Lustrzane odbicie, Zachowaj dźwięk) jest domyślnie wyłączona.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala zmienić go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testowanie i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testowanie i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testowanie i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testowanie i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Tworzenie"></a><br><b>Tworzenie</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone, przykładowe ścieżki)"></a><br><b>Ustawienia (wszystko wyłączone, przykładowe ścieżki)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji utworzony z tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Ścieżki wyświetlane są fikcyjne (`C:\Users\You\…`).</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, po jednym ekranie na raz. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Narzędzia

Gify tworzone są za pomocą darmowych narzędzi na twoim komputerze. **Ustawienia → Narzędzia** wyświetla listę każdego z nich, czy został znaleziony, i do czego służy:

- **ffmpeg** (wymagane): odczytuje wideo i tworzy WebP, MP4 i APNG (oraz gify, gdy gifski nie jest zainstalowane).
- **gifski** (opcjonalne): tworzy gify o najlepszej jakości.
- **yt-dlp** (tylko gdy włączona jest opcja Twórz gify z linków).
- **ImageMagick** (opcjonalne): tylko do otwierania animowanych plików WebP.

Narzędzie, którego nie znaleziono, ma przycisk **Pobierz** (ffmpeg i ImageMagick: Windows; gifski i yt-dlp: Windows i Linux).
Dopiero po naciśnięciu tego przycisku i podaniu, jaki plik, jak duży i skąd, pobiera oficjalny
plik tego narzędzia z jego oficjalnych wydań na GitHub: ffmpeg z [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) i
[ImageMagick](https://github.com/ImageMagick/ImageMagick). Plik jest sprawdzany pod kątem SHA-256 podanego przez GitHub
zanim cokolwiek innego, a następnie umieszczany w wspólnym folderze narzędzi aGolden (ImageMagick: otwiera się jego własny instalator). Pliki pobierane są do
folderu .downloads wewnątrz wspólnego folderu narzędzi aGolden (czyszczonego po każdym pobraniu). yt-dlp, po pobraniu w ten sposób, ma również **Pobierz najnowszą wersję** (strony się zmieniają, a
yt-dlp podąża za tymi zmianami). Na Linuksie ffmpeg i ImageMagick są instalowane za pomocą polecenia wyświetlanego na liście (np.
`sudo apt install ffmpeg`). Każde narzędzie ma również przycisk **Strona internetowa**.

Narzędzia pobrane za pomocą **Pobierz** są przechowywane w jednym folderze, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Inne aplikacje aGolden używają tego samego folderu, więc narzędzie pobrane w jednej z nich jest znajdowane przez inne: pobierz je tylko raz. Najpierw szuka w nim, następnie w wybranym przez ciebie pliku, w standardowych folderach instalacyjnych i w PATH.

Masz już narzędzie gdzie indziej? Aplikacja znajduje je również w standardowych folderach instalacyjnych (najnowsza wersja na pierwszym miejscu), w folderach winget, Chocolatey i Scoop oraz w PATH. Możesz też nacisnąć **Wybierz plik…**, aby wskazać swoją kopię (zapamiętana tylko na tym urządzeniu; **Zapomnij mój wybór** cofa to). Nigdy nie szuka w folderach innych aplikacji. Gdy ffmpeg jest brakujące, aplikacja informuje o tym zaraz po otwarciu.

## Install

Pobierz najnowszy plik z [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nie wymaga instalacji).
- **Linux:** `aGoldenGIF.AppImage`: zezwól na uruchomienie jako program (`chmod +x`), a następnie uruchom go.

Aplikacja sprawdza dostępność aktualizacji tylko wtedy, gdy poprosisz (Ustawienia → Sprawdź aktualizacje) lub za każdym razem, gdy się otwiera, jeśli włączysz tę opcję. Nowa wersja, którą znajdzie, jest instalowana tylko po naciśnięciu Aktualizuj, chyba że włączysz **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje** (Ustawienia → Aktualizacje, domyślnie wyłączone).

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Where it keeps things](#where-it-keeps-things)), nigdy obok niego.

## Co wysyła przez internet

Samo w sobie: nic. Nic nie jest ładowane z internetu po uruchomieniu (wyłączony jest sprawdzacz pisowni). Twoje filmy są
przekształcane w GIF-y na Twoim komputerze i nigdy go nie opuszczają.

- **Twórz GIF-y z linków** (tylko jeśli włączysz tę opcję i naciśniesz Pobierz): yt-dlp pobiera ten film z jego
  strony, która widzi Twój adres IP, tak jak w przypadku każdego pobierania.
- **✨ Claude** (tylko jeśli włączysz tę opcję, dodasz swój klucz i naciśniesz Skonfiguruj lub Pomysły na podpisy): Wysyła Twoje słowa,
  rozmiar filmu, długość klipu i aktualne opcje; Pomysły na podpisy wysyłają jeden mały obrazek klatki na
  ekranie. Są one wysyłane do API Anthropic z Twoim kluczem. Nigdy samego filmu.
- **Pobierz / Pobierz najnowszą wersję** (tylko po naciśnięciu i potwierdzeniu): sprawdza stronę wydań tego narzędzia na GitHub
  (api.github.com) w poszukiwaniu najnowszej wersji, a następnie pobiera ten jeden plik.
- **Sprawdź aktualizacje:** sprawdza stronę Wydań tego repozytorium w poszukiwaniu najnowszej wersji.
- **Jego strona internetowa:** otwiera stronę internetową narzędzia w Twojej przeglądarce, tylko po kliknięciu.
- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta pokazuje jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (jej ustawienia, w tym wybrane narzędzia i klucz API Claude, jeśli go dodasz), `Files` (Twoje GIF-y, chyba że wybierzesz inny folder w Ustawienia → Zapisywanie) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenGIF`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Migracja ze starszej wersji:** ustawienia są przenoszone stąd raz z `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami używany przez starszą wersję, który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samodzielnie).
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie przy następnym uruchomieniu).
  Klucz ze starszej wersji przechowywany w postaci jawnej jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Zapisywanie → Zmień…** pozwala wybrać inny folder; **Użyj domyślnego** wraca do ustawień początkowych. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z własnego folderu Pliki); wszystko inne w tym folderze pozostaje na miejscu, a jeśli nie ma tam nic własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co zapisuje na twoim komputerze

Podczas działania aplikacja sprawdza około dwa razy na sekundę obecność dwóch małych plików notatek w swoim folderze `Settings`: `quit.txt`, pozostawianego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Force close** (otwarta kopia zamyka się wtedy normalnie), oraz `raise.txt`, pozostawianego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałe pliki podczas uruchamiania. Nic nie jest wysyłane online.

Pliki GIF, które zapisujesz, znajdują się w C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; lub wybrany przez Ciebie folder); podczas pracy, tymczasowy folder (podglądy, klatki, tworzony GIF), usuwany po zamknięciu aplikacji; w folderze `Settings`: jego ustawienia,
twój klucz API Claude (tylko jeśli go dodasz, zaszyfrowany) oraz miejsce, w którym znajdują się narzędzia wybrane za pomocą Wybierz plik…; pobrane narzędzia w
folderze .downloads wewnątrz współdzielonego folderu narzędzi aGolden (oczyszczanego po każdym pobraniu).

## Licencje

Narzędzia nie są częścią aplikacji: pobierasz je samodzielnie od ich twórców, na zasadach ich własnych licencji (ffmpeg: GPL w kompilacjach BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: jego własna licencja). Plik licencji narzędzia jest przechowywany obok niego w folderze aplikacji, jeśli pobranie go zawiera taki plik.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: wiersz poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją o tym i prosi o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Skompiluj samodzielnie:** rozwidl repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają jej ustawienia, klucz API Claude oraz narzędzia, które wskazałeś. **Zapisane pliki pozostają** chyba że zaznaczysz pole poniżej.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta do momentu otwarcia). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje jeszcze jedno pytanie i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windowsem (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane GIF-y pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenGIF.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenGIF`
(folder `Files` zawiera zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchamiaj z Windowsem*, wyłącz go najpierw. Narzędzia pobrane za pomocą *Pobierz* znajdują się w `%LOCALAPPDATA%\aGolden tools` (inne aplikacje aGolden również z nich korzystają: usuń go tylko wtedy, gdy żadna z nich ich nie potrzebuje).

**Linux:** Zamknij aplikację (również z zasobnika systemowego) i usuń `aGoldenGIF.AppImage`, a następnie `~/aGolden/aGoldenGIF`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze haseł systemu pozostaje tam do momentu usunięcia
go za pomocą aplikacji do zarządzania hasłami pulpitu. Narzędzia znajdują się w `~/.local/share/aGolden tools`.

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md).

## Licencja

MIT, zobacz [LICENSE](LICENSE). Darmowe narzędzia, z których korzysta, mają własne licencje (zobacz powyżej). Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
