<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenGIF

Videolarınızdan bilgisayarınızda sorunsuz, küçük GIF'ler oluşturur. Windows ve Linux için.

- **Aç** bir video (MP4, MOV, MKV, WebM, AVI…) veya mevcut bir GIF, animasyonlu WebP veya APNG (seç, sürükle veya yapıştır), kırpmak, yeniden boyutlandırmak, hızlandırmak veya küçültmek için. Hiçbir şey herhangi bir yere yüklenmez.
- **Kırp ve yeniden boyutlandır:** video, bir kırpma çubuğuyla (başlangıç ve bitişi sürükleyin, mevcut karede ayarlayın, kare kare ilerleyin) ve bir kırpma kutusuyla (Serbest, 1:1, 4:3, 16:9, 9:16, 4:5) oynatılır. **🔁 Döngüyü bul** seçilen kısmın tekrar ettiği yeri arar, böylece atlama olmayan bir GIF elde edilir.
- **Oluştur:** GIF (bilgisayarınızda **gifski** varsa en iyi görünümlü GIF'ler, 50 fps'ye kadar; aksi takdirde ffmpeg ile), animasyonlu WebP, MP4 (sesli veya sessiz) veya APNG. Seçenekler: kare hızı, genişlik, hız (0.25×–4×), normal, ters veya bumerang, kalite, "daha küçük dosya" kaydırıcısı, **N MB'nin altında sığdır** (örneğin, Discord için 10 MB), bir başlık, ayna, **Sonsuza dek Döngü** (başlangıçta kapalı: tekrar eden bir GIF için açın), bir döngünün dikişini yumuşatma.
- **Kaydet** C:\Users\<you>\aGolden\aGoldenGIF\Files (veya Ayarlar → Kaydetme bölümünde seçtiğiniz klasör) konumuna kaydeder.
- **Bağlantılardan GIF'ler oluştur** (isteğe bağlı, kapalı: Ayarlar → Bağlantılar): bir video bağlantısını (YouTube, Reddit, X, TikTok…) yapıştırdığınız bir kutu, isteğe bağlı olarak yalnızca bir kısmı; **yt-dlp** o videoyu bilgisayarınıza indirir. Bazı sitelerin kullanım koşulları indirmeye izin vermez: yalnızca izin verilen yerlerde kullanın.
- **✨ Claude** (isteğe bağlı, kapalı: Ayarlar → Claude, kendi Claude API anahtarınızla): **Söyle** ("Discord için 10 MB'nin altında sorunsuz GIF") seçenekleri sizin için ayarlar; **Başlık fikirleri** ekrandaki kare için başlık önerir. Bunu Anthropic'e istek başına ödersiniz.
- **AI, istediğinizde görüş alanınızdan çıkar.** Ayarlar → **AI özelliklerini göster** başlangıçta kapalıdır: açana kadar, uygulamanın herhangi bir yerinde AI ile ilgili hiçbir şey gösterilmez, her AI ayarı kapalıdır ve hiçbir şey asla bir AI'ye gönderilmez.
- **Başlangıçta hiçbir şey açık değildir.** Ayarlardaki her anahtar ve GIF için her açık/kapalı seçenek (Sonsuza dek Döngü, Ayna, Sesi koru) kapalı olarak başlar.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda mevcutsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz
zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir
(`web/lang/`): hiçbir şey çevrimiçi olarak çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Oluştur"></a><br><b>Oluştur</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı, uydurma yollar)"></a><br><b>Ayarlar (her şey kapalı, uydurma yollar)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* etiketi, çekildikleri önizleme modunu gösterir). Gösterilen yollar uydurmadır (`C:\Users\You\…`).</sub>

## İlk Başlatma

Uygulamayı ilk açışınızda (ve bir güncellemeden sonra), kısa bir **Başlangıç Ayarı** tüm ayarları tek tek ekranlarda gezerek yapar. Değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Sor** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Araçlar

GIF'ler bilgisayarınızdaki ücretsiz araçlarla oluşturulur. **Ayarlar → Araçlar**, her birinin bulunup bulunmadığını ve ne için kullanıldığını listeler:

- **ffmpeg** (gerekli): videoyu okur ve WebP, MP4 ve APNG (gifski yoksa GIF) oluşturur.
- **gifski** (isteğe bağlı): en iyi görünümlü GIF'ler.
- **yt-dlp** (yalnızca Bağlantılardan GIF Oluştur açık olduğunda).
- **ImageMagick** (isteğe bağlı): yalnızca animasyonlu WebP dosyalarını açmak için.

Bulunamayan bir aracın yanında **İndir** butonu bulunur (ffmpeg ve ImageMagick: Windows; gifski ve yt-dlp: Windows ve Linux).
Yalnızca ona bastığınızda ve dosya, boyut ve kaynaktan sonra, o aracın resmi dosyasını kendi GitHub sürümlerinden indirir: ffmpeg [BtbN'nin FFmpeg Derlemeleri](https://github.com/BtbN/FFmpeg-Builds), [gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) ve [ImageMagick](https://github.com/ImageMagick/ImageMagick). Dosya, başka bir şey yapmadan önce GitHub'in verdiği SHA-256'ya karşı kontrol edilir, ardından paylaşılan aGolden araçları klasörüne konur (ImageMagick: kendi kurulumu açılır). İndirmeler, paylaşılan aGolden araçları klasörünün içindeki bir .downloads klasörüne gider (her birinden sonra boşaltılır). yt-dlp'yi bu şekilde edindikten sonra, **En yenisini al** seçeneği de vardır (siteler değişir ve yt-dlp onu takip eder). Linux'ta, ffmpeg ve ImageMagick, listede gösterilen komutla kurulur (örneğin `sudo apt install ffmpeg`). Her aracın ayrıca **Web Sitesi** butonu vardır.

**İndir** ile edindiğiniz araçlar tek bir klasörde saklanır, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Diğer aGolden uygulamaları aynı klasörü kullanır, bu nedenle bir uygulamada edindiğiniz bir araç diğerleri tarafından bulunur: bir kez indirin. Önce orada, ardından seçtiğiniz dosya, normal kurulum klasörleri ve PATH içinde aranır.

Zaten başka bir yerde bir araca sahip misiniz? Uygulama, onu normal kurulum klasörlerinde, winget, Chocolatey ve Scoop klasörlerinde ve PATH'inizde de bulur. Veya kopyanızı belirtmek için **Bir dosya seç…** tuşuna basın (yalnızca bu cihazda hatırlanır; **Seçimimi unut** geri alır). Başka uygulamaların kendi klasörlerine asla bakmaz. ffmpeg eksikse, uygulama açılır açılmaz bunu bildirir.

## Install

[Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) adresinden en yeni dosyayı indirin:

- **Windows:** `aGoldenGIF.exe` (kurulum gerektirmez).
- **Linux:** `aGoldenGIF.AppImage`: bir program olarak çalışmasına izin verin (`chmod +x`), ardından başlatın.

Uygulama, yalnızca siz istediğinizde (Ayarlar → Güncellemeleri Kontrol Et) veya etkinleştirdiğinizde her açılışında güncelleme kontrolü yapar. Bulduğu yeni bir sürüm, yalnızca Güncelle'ye bastığınızda kurulur, aksi takdirde **Güncellemeleri Kontrol Et'e bastığımda hemen kur** (Ayarlar → Güncellemeler, başlangıçta kapalı) seçeneğini etkinleştirmeniz gerekir.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulama, kendi klasöründe saklar (bkz. [Nereye Kaydeder](#where-it-keeps-things)), asla yanında değil.

## İnternet Üzerinden Ne Gönderir

Kendi başına: hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Videolarınız
bilgisayarınızda GIF'lere dönüştürülür ve asla bilgisayarınızdan ayrılmaz.

- **Bağlantılardan GIF Oluştur** (yalnızca etkinleştirirseniz ve Yakala'ya bastığınızda): yt-dlp, o videoyu sitesinden indirir, bu da IP adresinizi herhangi bir indirme için görünür hale getirir.
- **✨ Claude** (yalnızca etkinleştirirseniz, anahtarınızı ekler ve Kurulumu Yap veya Altyazı Fikirleri'ne basarsanız): Kelimelerinizi, videonun boyutunu, klipsin uzunluğunu ve mevcut seçenekleri gönderdiğini söyleyebiliriz; Altyazı Fikirleri, ekrandaki bir karenin küçük bir resmini gönderir. Bunlar anahtarınızla birlikte Anthropic'in API'sine gider. Asla video değil.
- **Al / En Yenisini Al** (yalnızca bastığınızda ve evet dediğinizde): bu aracın GitHub sürüm sayfasından (api.github.com) en son sürümü ister ve ardından o tek dosyayı indirir.
- **Güncellemeleri Kontrol Et:** bu depodaki Sürümler sayfasından en son sürümü ister.
- **Web Sitesi:** aracı web sitesini yalnızca tıkladığınızda tarayıcınızda açar.
- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalıdır) bu çubuğu uygulamalara ekler. Her ikisi de
sadece bağlantıdır: herhangi bir şey yüklenmez veya gönderilmez, tıklayana kadar.

## Neleri Nerede Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Ayarlar` (ayarları, seçtiğiniz araçlar, bir tane eklerseniz Claude API anahtarınız), `Dosyalar` (GIF'leriniz, Ayarlar → Kaydetme bölümünde başka bir klasör seçmedikçe) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Yalnızca hesabınız bu klasörü açabilir, böylece paylaşımlı bir bilgisayardaki her hesabın kendi klasörü olur.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenGIF` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Daha eski bir sürümden geçiş:** Ayarları, `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`) konumundan buraya bir kez taşınır; eski klasör yalnızca kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılıyorsa, kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez).
- **Anahtarlar (Claude API anahtarınız) şifreli saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki sefer tekrar girersiniz). Daha eski bir sürümde düz metin olarak saklanan anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Kaydetme → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey hareket etmez (yalnızca kendi Dosyalar klasöründen); klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Ayarlar → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir. 🚀

## Bilgisayarınızda Ne Yazar

Uygulama çalışırken, kendi `Settings` klasöründe saniyede yaklaşık iki kez iki küçük not dosyası arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde kapanır) bırakılan ve `raise.txt`, aGoldenHub tarafından uygulamanın zaten açıkken orada tıkladığınızda (öne çıkar) bırakılan. Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir dosyayı da siler. Hiçbir şey çevrimiçi gitmez.

GIF'leriniz, C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; veya seçtiğiniz klasör); çalışırken, geçici bir klasör (önizlemeler, kareler, oluşturulan GIF), uygulama kapandığında silinir; `Settings` klasöründe: ayarlarınız,
Claude API anahtarınız (yalnızca bir tane eklerseniz, şifrelenmiş olarak) ve "Dosya Seç..." ile seçtiğiniz araçların nerede olduğunu; araç indirmeleri,
paylaşılan aGolden araçları klasörünün içindeki bir .downloads klasöründe (her birinden sonra boşaltılır).

## Lisanslar

Araçlar uygulamanın bir parçası değildir: bunları kendi üreticilerinden, kendi lisansları altında siz temin edersiniz (ffmpeg:
BtbN'nin derlemelerinde GPL; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: kendi lisansı). Bir aracın lisans dosyası, indirilebilir bir dosyası varsa uygulamanın klasöründe aracın yanında saklanır.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunu, ne yaptığıyla birlikte bildirir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e tıkladığımda hemen yükle**: Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet**'e tıkladıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka bir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: kutuyu işaretleyip **Çıkış Yap**'a tıkladığınızda **Çıkış Yapmadan Önce Sor** kapanır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunuyor.
- **GitHub Tarafından Oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturuluyor; hiçbir şey manuel olarak yüklenmiyor. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı Onaylar:** GitHub, her dosyayı oluşturan derlemeyi kaydediyor. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıları sağlar.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya PC'nizde (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: ayarlarınızı, Claude API anahtarınızı ve işaret ettiğiniz araçları silerler. **Kaydettiğiniz dosyalar kalır** ancak aşağıdaki kutuyu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve tekrar açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarınızı ve Windows ile birlikte başlatmayı (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörünün içinde oturuyorsa silinir; aksi takdirde kendiniz silin). **Kaydettiğiniz GIF'ler kalır**, **Ayrıca kayıtlı dosyalarımı sil (N dosya, X MB)** (başlangıçta işaretli değil) kutusunu işaretlemediğiniz sürece. Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenGIF.exe` dosyasını nereye koyduysanız silin, ardından `C:\Users\<you>\aGolden\aGoldenGIF` (içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın. *Get it* ile aldığınız araçlar `%LOCALAPPDATA%\aGolden tools` içinde bulunur (diğer aGolden uygulamaları da bunları kullanır: hiçbirinin ihtiyacı yoksa silin).

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenGIF.AppImage` dosyasını, ardından `~/aGolden/aGoldenGIF` dosyasını silin. *Oturum açtığımda başlatmayı* etkinleştirdiyseniz, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar orada kalır, masaüstü anahtar zinciri uygulamanızla silene kadar. Araçlar `~/.local/share/aGolden tools` içinde bulunur.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın.

## Lisans

MIT, [LICENSE](LICENSE) dosyasına bakın. Kullandığı ücretsiz araçların kendi lisansları vardır (yukarıya bakın). Bir hobi projesi olup, herhangi bir garanti olmaksızın "olduğu gibi" sağlanmaktadır.
