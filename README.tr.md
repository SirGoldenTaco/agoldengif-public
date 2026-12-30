<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Videolarınızdan kendi bilgisayarınızda akıcı ve küçük GIF'ler oluşturur. Windows ve Linux için.

- **Aç** bir video (MP4, MOV, MKV, WebM, AVI…) veya mevcut bir GIF, animasyonlu WebP veya APNG (seçin, sürükleyip bırakın veya yapıştırın), kırpma, kırpma, hızlandırma, yeniden boyutlandırma veya küçültme için. Hiçbir şey hiçbir yere yüklenmez.
- **Kırp ve kes:** video, bir kırpma çubuğuyla (başlangıcı ve sonu sürükleyin, mevcut karede ayarlayın, kare kare ilerleyin) ve bir kırpma kutusuyla (Ücretsiz, 1:1, 4:3, 16:9, 9:16, 4:5) oynatılır. **🔁 Döngüyü bul**, seçilen kısmın nerede tekrar ettiğini, sıçrama olmadan bir GIF için arar.
- **Oluştur:** GIF (bilgisayarınızda **gifski** varsa, en iyi görünen GIF'ler, en fazla 50 fps; yoksa ffmpeg ile), animasyonlu WebP, MP4 (sesli veya sessiz) veya APNG. Seçenekler: kare hızı, genişlik, hız (0.25×–4×), normal, geriye veya boomerang, kalite, "daha küçük dosya" kaydırıcısı, **N MB altında sığdır** (sığana kadar küçültür, örn. Discord için 10 MB), bir açıklama, ayna, **Sonsuza dek döngü** (başlangıçta kapalı: tekrar eden bir GIF için açın), bir döngünün dikişini yumuşatma ve bir **renk görünümü** (siyah beyaz, sepya, sıcak, soğuk, canlı, soluk; editördeki video, GIF'i oluşturmadan önce bunu gösterir).
- **Kaydet**, dosyayı C:\Users\<you>\aGolden\aGoldenGIF\Files (veya Ayarlar → Kaydediliyor'da seçtiğiniz klasör) konumuna koyar. Oluşturduğunuz bir GIF'in önizlemesine basarak daha büyük görünmesini sağlayın.
- **Geniş bir bilgisayar penceresinde** (1200 genişlik veya daha fazla): açık bir video yoksa, pencerenin ortasında büyük bir bırakma alanı ve oluşturduklarınızın altında bir şerit. Açık bir video varsa, video pencereyi doldurur: oynat, kare kare, zaman çizelgesi, kırpma, kırpma şekli ve **GIF Oluştur** altında bir panelde yer alır ve **Seçenekler** diğer tüm ayarları üstünde bir panelde açar. Daha dar pencereler mevcut düzenlerini korur.
- **Bağlantılardan GIF'ler oluşturun** (isteğe bağlı, kapalı: Ayarlar → Bağlantılar ve Ayarlar → AI/İnternet'te İnternet açık): bir videonun bağlantısını yapıştırdığınız bir kutu (YouTube, Reddit, X, TikTok…), isteğe bağlı olarak sadece bir kısmı; **yt-dlp** bu videoyu bilgisayarınızda indirir. Bazı sitelerin koşulları indirmeye izin vermez: sadece izin verilen yerlerde kullanın. Bağlantılar kapalıyken, pencereye sürüklediğiniz bir bağlantı indirilmez: uygulama Bağlantılar kapalıdır der.
- **✨ AI** (isteğe bağlı, kapalı: Ayarlar → AI/İnternet'te kimin yanıt vereceğini seçin, başlangıçta Kapalı, ardından altındaki **✨ AI**'ı açın): **Söyle** ("Discord için 10 MB altında pürüzsüz GIF") seçenekleri sizin için ayarlar; **Açıklama fikirleri** ekrandaki kare için açıklamalar önerir. Kimin yanıt vereceği sizin seçiminizdir: **Claude** (kendi anahtarınız, `api.anthropic.com`), **OpenRouter** (kendi anahtarınız, `openrouter.ai`), **Diğer hizmet** (girdiğiniz herhangi bir OpenAI uyumlu adres ve anahtar), üçünün de sadece İnternet açıkken, veya **Bu PC'de** (Ollama `127.0.0.1:11434`'te: hiçbir şey bilgisayarınızdan çıkmaz). Birden fazla işaretlenebilir: her ✨ o zaman hangisinin yanıt vereceğini sorar. Ücretli bir hizmetle, istek başına ona ödersiniz.
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Bu uygulamanın ayarlarının kopyaları, seçtiğiniz yerlerde: bir klasör (OneDrive, Google Drive ve Dropbox klasörleri de çalışır), bir USB anahtar veya WebDAV / Nextcloud (girdiğiniz bir adres). Anahtarlarınız, bir şifreyle kilitlediğinizde yalnızca bir kopyaya gider (AES-256-GCM).
- **Ayarlar → Kayıtlar:** uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB); hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar**, kullanıcı adınızla, bu bilgisayarın adıyla, ana dizininizle, e-posta ve internet adreslerinizle ve anahtarlarınız çıkarılmış bir kopyayı kaydeder ve kaydetmeden önce gösterir.
- **AI başlangıçta Kapalı ve İnternet başlangıçta kapalıdır.** Ayarlar → AI/İnternet'te bir AI seçene kadar, uygulamanın hiçbir yerinde ✨ düğmesi görünmez ve hiçbir şey bir AI'ya gönderilmez. İnternet kapalıyken, güncelleme kontrolleri (kendi anahtarları) dışında uygulamada hiçbir şey çevrimiçi değildir.
- **Başlangıçta hiçbir şey açılmaz.** Ayarlar'daki her anahtar ve GIF için her açık/kapalı seçenek (Sonsuza dek döngü, Ayna, Sesi koru) kapalı başlar.

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildikten sonra
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir sorun açın).

Uygulama, cihazınızın diline sahipse o dilde, değilse İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisindedir (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Oluştur"></a><br><b>Oluştur</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı, uydurma yollar)"></a><br><b>Ayarlar (her şey kapalı, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* etiketi, görüntülerin alındığı önizleme modudur). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Kurulumu başlat** işlemi her ayarı tek tek, ekran ekran gözden geçirir. Değiştirmedikçe hiçbir şey değişmez; **Kurulumu başlatı atla** her şeyi olduğu gibi bırakır ve Ayarlar → Kurulumu başlat → **Kurulumu başlatı tekrar çalıştır** bunu tekrar gösterir. **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'a önce sormayı sağlar.

Bir bilgisayarda, adımlar üstte bir yoldur (doğrudan bir adıma gitmek için herhangi bir adıma tıklayın); her adım, ayarlarının yanında büyük kartlar halinde, her değişiklikte **Değiştirdikleriniz** ve **Geri al** içeren bir paneldir, Geri ve İleri her zaman görünürde kalır. Yarıda kapatılırsa, aynı adımda tekrar açılır. Hoş geldiniz ekranı, bu bilgisayar üzerindeki **başka bir aGolden uygulamasından ayarları getirebilir** (teması, dili, aGoldenHub çubuğu ve Pencere anahtarları): ilk olarak kapalıdır, yalnızca başka bir aGolden uygulaması bunları kaydettiğinde gösterilir ve hiçbir şey bilgisayardan dışarı çıkmaz.

## Araçlar

GIF'ler bilgisayarınızdaki ücretsiz araçlarla oluşturulur. **Ayarlar → Araçlar** her birini, bulunup bulunmadığını ve ne işe yaradığını listeler:

- **ffmpeg** (gerekli): videoyu okur ve WebP, MP4 ve APNG oluşturur (gifski yoksa GIF'leri de oluşturur).
- **gifski** (isteğe bağlı): en iyi görünümlü GIF'ler.
- **yt-dlp** (yalnızca Bağlantılardan GIF Oluştur açıkken).
- **ImageMagick** (isteğe bağlı): yalnızca animasyonlu WebP dosyalarını açmak için.

Bulunamayan bir aracın yanında **Hemen al** düğmesi vardır (ffmpeg ve ImageMagick: Windows; gifski ve yt-dlp: Windows ve Linux;
Ayarlar → Yapay Zeka/İnternet'te İnternetin açık olması gerekir). Yalnızca düğmeye bastığınızda ve yalnızca hangi dosya, ne kadar büyük ve nereden olduğu belirtildikten sonra, o aracın resmi
dosyası kendi GitHub sürümlerinden indirilir: ffmpeg [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds) adresinden,
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) ve
[ImageMagick](https://github.com/ImageMagick/ImageMagick) adreslerinden. Dosya, başka her şeyden önce GitHub'ın sağladığı SHA-256 ile kontrol edilir,
ardından paylaşılan aGolden araçlar klasörüne konur (ImageMagick: kendi kurucusu açılır). İndirmeler
paylaşılan aGolden araçlar klasörünün içindeki bir .downloads klasörüne yapılır (her indirmeden sonra boşaltılır). Bu şekilde edindiğiniz yt-dlp'nin yanında ayrıca **En yenisini al** düğmesi de vardır (siteler değişir ve
yt-dlp bunları takip eder). Linux'ta ffmpeg ve ImageMagick, listede gösterilen komutla kurulur (örneğin
`sudo apt install ffmpeg`). Her aracın yanında ayrıca bir **Web sitesi** düğmesi de vardır.

**Hemen al** ile edindiğiniz araçlar tek bir klasörde saklanır: `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle birinde edindiğiniz araç diğerleri tarafından bulunur: bir kez edinmeniz yeterlidir. **Dosya seç…** ile seçtiğiniz dosya önce incelenir, ardından o klasör, standart kurulum klasörleri ve PATH kontrol edilir.

Zaten başka bir yerde bir aracınız var mı? Uygulama onu standart kurulum klasörlerinde de (en yeni sürüm öncelikli), winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde bulur. Veya kopyanızı göstermek için **Dosya seç…** düğmesine basın (yalnızca bu cihazda hatırlanır; **Seçimi unut** bunu geri alır). Asla diğer uygulamaların kendi klasörlerine bakmaz. ffmpeg eksikse, uygulama açılır açılmaz bunu belirtir.

## Ayarlar

Her anahtar kapalı olarak başlar: Bağlantılardan GIF oluştur, ✨ AI, Sistem tepsisine küçült ve kapat, Windows ile başlat (Linux: Giriş yaptığımda başlat), Kapatmadan önce sor, Uygulama açıldığında güncellemeleri kontrol et, Güncellemeleri kontrol et'e bastığımda hemen yükle ve Uygulamanın alt kısmında aGoldenHub çubuğunu göster. Tema, siz bir seçim yapana kadar sisteminizin açık veya koyu ayarını takip eder. **Ayarlar → AI/İnternet:** **İnternet** kapalı olarak başlar (kapalıyken, kendi anahtarlarına sahip güncelleme kontrolleri dışında uygulamada hiçbir şey çevrimiçi olmaz; Bağlantılardan GIF oluştur ve Hemen al bunun açık olmasını gerektirir) ve **✨ Kim yanıtlar** **Kapalı** olarak başlar (hiçbir yerde ✨ düğmesi yok, hiçbir şey bir yapay zekaya gönderilmez). **Yedekleme** kapalıdır. Kayıtlar yalnızca bu bilgisayarda tutulur.

- **Geniş bir pencerede** her grup, üstte tek bir arama kutusuyla (yakın eşleşmeleri de bulur) 2 veya 3 sütun halinde kart olarak görünür ve Güncellemeler ile Tehlike bölgesi altta tam genişlikte yer alır. **Uygulamanın konumu**, .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir (Windows ile başlat ve kısayollar buna uyar).
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de işe yarar), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yalnızca İnternet açıkken), her değişiklikte, günde bir kez veya yalnızca siz bastığınızda. **Şifreyle kilitle** kopyayı şifreler (AES-256-GCM, anahtar şifrenizden scrypt ile türetilir); **Geri getir** önce bir kopyanın neyi değiştireceğini gösterir, sonra onu geri yükler. Kopyalar `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) ve seçtiğiniz yerlerde tutulur.
- **Kayıtlar:** uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla bunu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar**, önce kişisel ayrıntıları (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) çıkararak bir kopya kaydeder ve kaydetmeden önce gösterir.
- **Büyük metin:** metin boyutu pencerenin gerçek yakınlaştırmasıdır; 150% ve 200% metin, yerleşim seçilirken daha dar bir pencere sayılır, üst satır tek satır olarak kalır (Gerekirse Güncellemeleri kontrol et ve Ayarlar simgeye dönüşür) ve açılır pencereler pencere içinde kalır.
- **Dokunmatik ekranlar:** sekmeler arasında geçiş yapmak için sola veya sağa kaydırın.

## Kurulum

En yeni dosyayı [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) adresinden indirin:

- **Windows:** `aGoldenGIF.exe` (kurulacak bir şey yok).
- **Linux:** `aGoldenGIF.AppImage`: program olarak çalıştırılmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, güncellemeleri yalnızca siz istediğinizde (Ayarlar → Check for updates) veya bu özelliği açtıysanız her açılışta kontrol eder. Bulduğu yeni sürüm, **Install right away when I press Check for updates** seçeneğini (Ayarlar → Updates, başlangıçta kapalı) açmadığınız sürece yalnızca Güncelle düğmesine bastığınızda kurulur.

.exe ve AppImage dosyalarını herhangi bir klasöre koyduğunuzda oradan çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Where it keeps things](#where-it-keeps-things)), asla yanındaki klasörde değil. **Ayarlar → Where the app is →
Move…** bunu sizin için yapar: uygulamayı seçtiğiniz klasöre kopyalar, Windows ile Başlat ve kısayollarınız onu takip eder, oradan yeniden başlar ve eski dosya silinir.

## İnternetten ne gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Videolarınız
bilgisayarınızda GIF olarak oluşturulur ve asla oradan çıkmaz. **İnternet** (Ayarlar → AI/İnternet) başlangıçta kapalıdır: kapalıyken,
uygulamadaki hiçbir şey güncelleme kontrolleri (kendi anahtarları) dışında çevrimiçi olmaz ve başlattığı araçlar (yt-dlp, ffmpeg)
çevrimdışı olarak başlatılır.

- **Bağlantılardan GIF oluştur** (yalnızca bunu ve İnternet'i açarsanız ve Yakala'ya basarsanız): yt-dlp o
  videoyu sitesinden indirir, bu da herhangi bir indirmede olduğu gibi IP adresinizi görür.
- **✨ AI** (yalnızca kimin yanıt vereceğini seçerseniz, ✨ AI'ı açarsanız ve Set it up veya Caption ideas'a basarsanız): Şunu gönderir: sözlerinizi,
  videonun boyutunu, kliğin uzunluğunu ve mevcut seçenekleri; Caption ideas, ekrandaki
  karenin küçük bir resmini gönderir. Asla videoyu değil. Bunlar, anahtarınızla birlikte seçtiğiniz yapay zekaya gider: `api.anthropic.com`
  (Claude), `openrouter.ai`
  (OpenRouter; ücretsiz modeller, gönderdiklerinizi saklayabilecek sağlayıcılar tarafından çalıştırılır ve kartta da belirtildiği gibi),
  yazdığınız adres (Other service), hepsi yalnızca İnternet açıkken, ya da bu bilgisayardan başka hiçbir yere değil (On this PC, `127.0.0.1:11434`).
  **Refresh**, o servisten model listesini ister.
- **WebDAV / Nextcloud'a yedekleme** (yalnızca o yeri eklerseniz ve yalnızca İnternet açıkken): ayarlar kopyası
  yazdığınız adrese, verdiğiniz kullanıcı adı ve uygulama parolasıyla gider.
- **Hemen al / En yenisini al** (yalnızca İnternet açıkken, basıp evet derseniz): o aracın GitHub sürüm sayfasından
  (api.github.com) en yeni sürümü ister, ardından o tek dosyayı indirir.
- **Güncellemeleri kontrol et:** bu depoyun Sürümler sayfasından en yeni sürümü ister.
- **Web sitesi:** aracın web sitesini tarayıcınızda açar, yalnızca tıkladığınızda.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) onları gezen bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

## Verilerini nerede tutar

- **Windows:** uygulamanın tuttuğu her şey, kendi Windows hesabınızın tek bir klasöründe, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (ayarları, seçtiğiniz araçların konumu, eklerseniz şifrelenmiş yapay zeka anahtarlarınız ve kendi hatalarını içeren `logs`), `Files` (GIF'leriniz, Ayarlar → Kaydediliyor içinde başka bir klasör seçmediyseniz), `Backups` (Yedekleme bu bilgisayarda bir kopya oluşturduğunda bu bilgisayar üzerindeki kopyaları) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendi klasörü vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenGIF` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuyla ilgili değildir. Kendiliğinden asla taşınmaz.
- **Önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`) buraya taşınır;
  eski klasör yalnızca kopya kontrol edildikten sonra silinir. Önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz).
- **Kısayollar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir).
  Önceki bir sürümün düz metin olarak tuttuğu bir anahtar, ilk okunduğunda şifrelenir.
- **Yapay zeka Kapalı olarak başlar ve İnternet kapalı olarak başlar.** Ayarlar → AI/Internet içinde bir yapay zeka seçene kadar, uygulamanın hiçbir yerinde ✨ düğmesi görünmez ve hiçbir şey bir yapay zekaya gönderilmez.

**Ayarlar → Kaydediliyor → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınmasını isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki başka her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç**, her şeyi tuttuğu klasörü açar ve **Uygulamanın konumu** .exe'yi (AppImage) kendisi gösterir, **Göster** ve **Taşı…** ile.

## Bilgisayarınıza ne yazar

Uygulama çalışırken, kendi `Ayarlar` klasöründeki iki küçük not dosyasını yaklaşık iki saniyede bir arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulama kapatmadan önce bırakılır ya da **Zorla kapat** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılır (açık kopya o zaman normal şekilde kapanır) ve `raise.txt`, aGoldenHub tarafından uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda bırakılır (ön plana gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; ayrıca başlangıçta kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez.

Kaydettiğiniz GIF'ler, C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; veya seçtiğiniz klasör); çalışırken, kendi geçici klasörü
(önizlemeler, kareler, oluşturulan GIF), uygulama kapandığında silinir; `Ayarlar` klasöründe: ayarları,
yapay zeka anahtarlarınız (sadece ekleme yaparsanız, şifreli), hata listesi (`logs\errors.txt`), Yedekleme'nin seçenekleri (`backup.json`), görünümü
diğer aGolden uygulamalarının başlangıç ayarları için (`look.json`: tema, dil, aGoldenHub çubuğu ve Pencere anahtarları) ve Dosya seç… ile seçtiğiniz araçların nerede olduğu; Yedekleme'nin kopyaları `Backups` içinde ve seçtiğiniz yerlerde (sadece Yedekleme bir tane oluşturduğunda); araç indirmeleri
paylaşılan aGolden araçlar klasörünün içindeki .downloads klasöründe (her birinden sonra boşaltılır).

Başlangıç ayarlarının **diğer bir aGolden uygulamasından ayarları getir** özelliği, yalnızca bu bilgisayardaki diğer aGolden uygulamalarının `look.json` dosyalarını okur
`C:\Users\<you>\aGolden` (Linux `~/aGolden`).

**Başlat menüsü girdisi:** Uygulama ilk kez bir bildirim gösterdiğinde Windows'ta onun için bir girdi oluşur. Uygulama her açılışta bu girdinin (ve görev çubuğuna sabitlenmiş kopyasının) sakladığınız `.exe` dosyasını açtığını denetler; böylece simgesi ve girdi güncellemeden sonra da çalışır. Başlat menüsünde başka hiçbir şeye dokunulmaz.

## Lisanslar

Araçlar uygulamanın bir parçası değildir: bunları kendi geliştiricilerinden, kendi lisansları altında kendiniz edersiniz (ffmpeg: BtbN derlemelerinde GPL; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: kendi lisansı). Bir aracın indirme paketi lisans dosyası içeriyorsa, bu dosya uygulama klasöründe aracın yanına yerleştirilir.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümüne sahip olan uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve bir uygulama içi açılır pencere, ne yaptığını belirterek bunu önceden söyler: bir güncelleme yüklenirken (**Update to v…**, **Force update** veya **Install right away when I press Check for updates**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı tekrar açar ve kendini kapatır) ve Tehlike bölgesindeki **Reset the app** / **Uninstall** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Force close** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu belirtir ve önce sorar. Yalnızca **Yes** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **No** her şeyi olduğu gibi bırakır.

Pencere uzun süre yanıt vermezse (büyük bir GIF oluşturuluyorsa), asla kendiliğinden yeniden yüklenmez: bir dakika sonra bir açılır pencere **Keep waiting** veya **Reload** (yeniden yükleme, üzerinde çalıştığınız GIF'i kaybeder) diye sorar.

Bir güncelleme yanlış giderse, güncelleme ekranı neyin yanlış gittiğini, her adım için bir kodla belirtir ve **Copy the details** (ve **Save as a file…**) kullanılarak kullanıcı adınız, bilgisayarın adı, e-posta adresleri, anahtarlar ve IP adresleri boş bırakılır. Hiçbir şey gönderilmez.

**Quit …?** sorusu (**Ask before quitting** açıkken gösterilir) bir **Don't ask again** kutusu içerir: bunu işaretleyip **Quit** tuşuna basmak **Ask before quitting**'i kapalı yapar ve Ayarlar bunu tekrar açık yapar. Başka hiçbir açılır pencere böyle bir kutuya sahip değildir; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan GitHub Actions tarafından oluşturulur ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux); hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Günlük sunucusu yok:** Uygulamanın, günlükleri veya raporları göndermek için bir adresi yoktur.
- **Kendiniz derleyin:** Depoyu çatallayın ve *Build apps* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, yapay zekâ anahtarlarını, hata günlüğünü ve yönlendirdiğin araçları siler. **Kaydettiğin dosyalar** aşağıdaki kutuyu işaretledikçe kalır, yedeklerin kopyaları da (`Backups` ve seçtiğin konumlar): istemiyorsan kendin sil.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlanmış durumda). Bir düğmeye 3 kez bas, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeden hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve tekrar açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulamanın klasörü içindeyse silinir; değilse kendin sil).
  **Kaydettiğin GIF'ler kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretledikçe (ilk açılışta işaretli değildir). Kendin
  seçtiğin bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde bir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapat (görev çubuğundan da) ve `aGoldenGIF.exe` dosyasını nereye koyduysan oradan sil, ardından `C:\Users\<you>\aGolden\aGoldenGIF`
( `Files` klasörü kaydettiklerini, `Backups` ise yedek kopyalarını içerir: istiyorsan sakla). *Windows ile başlat* özelliğini açtıysan, önce kapat. *Hemen al* ile edindiğin araçlar `%LOCALAPPDATA%\aGolden tools` konumundadır (diğer aGolden uygulamaları da bunları kullanır: yalnızca hiçbiri ihtiyaç duymuyorsa sil).

**Linux:** Kapat (görev çubuğundan da) ve `aGoldenGIF.AppImage` dosyasını sil, ardından `~/aGolden/aGoldenGIF`. *Oturum açtığımda başlat* özelliğini açtıysan,
önce kapat (veya `~/.config/autostart` içindeki dosyasını sil). Sistem anahtar halkanda saklanan bir anahtar, masaüstü ortamının anahtar halka uygulamasıyla
kaldırana kadar orada kalır. Araçlar `~/.local/share/aGolden tools` konumundadır.

## Neler değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Lisans

MIT, bkz. [LICENSE](LICENSE). Kullandığı ücretsiz araçların kendi lisansları vardır (bkz. yukarıda). Bir hobi projesidir, olduğu gibi sunulur, garanti verilmemektedir.
