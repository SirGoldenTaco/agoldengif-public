<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

在您自己的電腦上，從影片製作流暢且體積小的 GIF。支援 Windows 和 Linux。

- **開啟** 影片（MP4、MOV、MKV、WebM、AVI…）或現有的 GIF、動態 WebP 或 APNG（選擇它、拖曳放入，或貼上），以進行修剪、裁切、加速、調整大小或縮小。任何內容都不會上傳到任何地方。
- **修剪與裁切：** 影片會搭配修剪列播放（拖曳起點和終點、將它們設為目前畫面、逐格前進）以及裁切框（免費、1:1、4:3、16:9、9:16、4:5）。**🔁 尋找循環點** 會尋找選取部分重複的位置，以製作沒有跳躍的 GIF。
- **製作：** GIF（如果您的電腦上有 **gifski**，則使用它，可製作外觀最佳的 GIF，最高 50 fps；否則使用 ffmpeg）、動態 WebP、MP4（有或無聲音）或 APNG。選項：幀率、寬度、速度（0.25×–4×）、正常、反向或彈簧、品質、「較小檔案」滑桿、**限制在 N MB 以下**（它會縮小直到符合，例如 Discord 的 10 MB）、標題、鏡像、**無限迴圈**（初始為關閉：開啟它以製作重複的 GIF）、平滑循環接縫，以及**色彩外觀**（黑白、棕褐色、暖色、冷色、鮮豔、褪色；編輯器中的影片會在您製作 GIF 前顯示它）。
- **儲存** 會將其放入 C:\Users\<you>\aGolden\aGoldenGIF\Files（或在 設定 → 儲存中 選擇的資料夾）。按一下您製作的 GIF 預覽以放大查看。
- **在寬電腦視窗**（寬度 1200 或以上）：未開啟影片時，視窗中央有一個大的拖放區域，以及您在下方製作的條帶。開啟影片時，影片會填滿視窗：播放、逐格、時間軸、修剪、裁切形狀和 **製作 GIF** 位於下方的面板中，而 **選項** 會在上方面板中開啟所有其他設定。較窄的視窗會保持原有的佈局。
- **從連結製作 GIF**（選填，關閉：設定 → 連結，並在 設定 → AI/網路 中開啟網路）：一個您可以貼上影片連結（YouTube、Reddit、X、TikTok…）的框，選擇性地僅貼上其中一部分；**yt-dlp** 會在您的電腦上下載該影片。某些網站的條款不允許下載：請僅在允許的地方使用。當連結功能關閉時，拖放到視窗的連結不會被下載：應用程式會顯示連結已關閉。
- **✨ AI**（選填，關閉：在 設定 → AI/網路 中選擇誰來回答，初始為關閉，然後在其下方開啟 **✨ AI**）：**說出來**（「Discord 用的 10 MB 以下平滑 GIF」）會為您設定選項；**標題建議** 會為螢幕上的畫面建議標題。誰來回答由您選擇：**Claude**（您自己的金鑰，`api.anthropic.com`）、**OpenRouter**（您自己的金鑰，`openrouter.ai`）、**其他服務**（您輸入的任何 OpenAI 相容位址和金鑰），這三者都僅在網路開啟時可用，或 **在此 PC 上**（Ollama 位於 `127.0.0.1:11434`：任何內容都不會離開您的電腦）。可以勾選多個：每個 ✨ 然後會詢問哪一個來回答。使用付費服務時，您需按請求付費。
- **備份（選填，關閉）：** 設定旁邊的儲存圖示。將此應用程式設定的副本複製到您選擇的位置：資料夾（OneDrive、Google Drive 和 Dropbox 資料夾也可用）、USB 隨身碟，或 WebDAV / Nextcloud（您輸入的位址）。您的金鑰僅在您使用密碼鎖定時才會包含在副本中（AES-256-GCM）。
- **設定 → 記錄：** 應用程式僅在此電腦上保留其自身錯誤的簡短列表（`Settings\logs\errors.txt`，最多 512 KB）；不會發送任何內容。**匯出我的記錄** 會儲存一份副本，包含您的使用者名稱、此電腦的名稱、您的主資料夾，並移除電子郵件和網路位址及金鑰，並在您儲存前顯示它。
- **AI 初始為關閉，網路初始為關閉。** 直到您在 設定 → AI/網路 中選擇一個 AI 之前，應用程式任何地方都不會顯示 ✨ 按鈕，也永遠不會向 AI 發送任何內容。當網路關閉時，應用程式中除了更新檢查（它們自己的開關）外，沒有任何內容會連線到網路。
- **初始沒有任何功能被開啟。** 設定中的每個開關，以及 GIF 的每個開/關選項（無限迴圈、鏡像、保留聲音），初始都是關閉的。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。除 English 外，其餘語言均由本地 AI 模型翻譯並經過檢查：少數行可能仍保留為 English 或讀起來略顯生硬。歡迎提出修正（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言可用），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人類大腦，測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦，測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦，測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦，測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="製作"></a><br><b>製作</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="設定 （全部關閉，虛構路徑）"></a><br><b>設定 （全部關閉，虛構路徑）</b></td></tr>
</table>

<sub>截圖為使用此程式碼建立的應用程式自身介面（名稱旁邊的小 *Web* 標籤為拍攝時所使用的預覽模式）。顯示的路徑為虛構內容（`C:\Users\You\…`）。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的 **Start setup** 會逐一檢查每個設定，一次顯示一個畫面。除非您進行變更，否則不會有任何改變；**Skip the start setup** 會保持所有設定不變，而 設定 → Start setup → **Run the start setup again** 可再次顯示該流程。**Ask before quitting**（設定，關閉）會讓 X 和 Quit 在結束前先行詢問。

在電腦上，這些步驟是頂部的一條路徑（點擊任何步驟可直接前往）；每個步驟都是一個面板，針對每項變更提供 **What you changed** 和 **Undo**，並將其設定以大型卡片形式顯示在旁邊，Back 和 Next 始終可見。若中途關閉，重新開啟時會從相同的步驟繼續。Welcome 可以 **bring settings from another aGolden app** 來自同一台電腦上的其他 aGolden 應用程式（其主題、語言、aGoldenHub 列和 Window 開關）：預設為關閉，僅當其他 aGolden 應用程式已儲存這些設定時才會顯示，且所有資料都不會離開該電腦。

## 工具

GIF 是由您電腦上的免費工具製成的。**設定 → 工具** 會列出每個工具、是否找到，以及其用途：

- **ffmpeg**（必要）：讀取影片並製作 WebP、MP4 和 APNG（當 gifski 不存在時，也會製作 GIF）。
- **gifski**（選填）：外觀最佳的 GIF。
- **yt-dlp**（僅在開啟「從連結製作 GIF」時需要）。
- **ImageMagick**（選填）：僅用於開啟動態 WebP 檔案。

未找到的工具會有一個 **取得** 按鈕（ffmpeg 和 ImageMagick：Windows；gifski 和 yt-dlp：Windows 和 Linux；
需要在 設定 → AI/網路 中開啟網路連線）。只有當您按下該按鈕，且在說明哪個檔案、多大、來自哪裡之後，它才會從該工具自己的 GitHub releases 下載其官方
檔案：ffmpeg 來自 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)，
[gifski](https://github.com/ImageOptim/gifski)、[yt-dlp](https://github.com/yt-dlp/yt-dlp) 和
[ImageMagick](https://github.com/ImageMagick/ImageMagick)。檔案會先與 GitHub 提供的 SHA-256 校驗值進行比對，然後放入共用的 aGolden 工具資料夾（ImageMagick：會開啟其自己的安裝程式）。下載內容會進入
共用 aGolden 工具資料夾內的 .downloads 資料夾（每次下載後會清空）。透過此方式取得 yt-dlp 後，它也會有 **取得最新版**（因為網站會變動，而
yt-dlp 會跟隨更新）。在 Linux 上，ffmpeg 和 ImageMagick 是透過清單顯示的命令安裝的（例如
`sudo apt install ffmpeg`）。每個工具也有一個 **其網站** 按鈕。

透過 **取得** 獲得的工具會儲存在同一個資料夾中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 應用程式使用相同的資料夾，因此在其中一個應用程式中取得的工具會被其他應用程式找到：只需取得一次。您使用 **選擇檔案…** 選擇的檔案會優先檢查，然後是該資料夾、常見的安裝資料夾和 PATH。

已經在其他地方有工具了嗎？應用程式也會在其常見的安裝資料夾中（優先最新版本）、winget、Chocolatey 和 Scoop 的資料夾中，以及您的 PATH 上找到它。或者按下 **選擇檔案…** 指向您的副本（僅在此裝置上記住；**忘記我的選擇** 會取消它）。它永遠不會查看其他應用程式自己的資料夾。當缺少 ffmpeg 時，應用程式會在開啟時立即說明。

## 設定

每個開關預設為關閉：從連結製作 GIF、✨ AI、最小化並關閉至系統匣、隨 Windows 啟動（Linux：登入時啟動）、結束前詢問、應用程式啟動時檢查更新、按下檢查更新時立即安裝，以及在應用程式底部顯示 aGoldenHub 列。主題會遵循系統的光色或深色設定，直到您自行選擇為止。**設定 → AI/網際網路：** **網際網路** 預設為關閉（關閉時，應用程式內除更新檢查外不會連線至網路，更新檢查有各自的開關；從連結製作 GIF 和 取得 需要開啟此功能），而 **誰來回答 ✨** 預設為 **關閉**（任何地方都沒有 ✨ 按鈕，也不會將任何內容傳送至 AI）。**備份** 為關閉。日誌僅保存在此電腦上。

- **在寬視窗中** 每個群組都是一張卡片，分為 2 或 3 欄，頂部有一個搜尋框（也能找到近似匹配），底部橫跨更新和危險區域。**應用程式位置** 會顯示 .exe（AppImage），並提供 **顯示** 和 **移動…**（隨 Windows 啟動和捷徑會跟著移動）。
- **備份（選填，預設關閉）：** 設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰僅存在於以密碼鎖定的副本中）會傳送至您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可用）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（僅在網際網路開啟時），每次變更、每天一次或僅在您按下時執行。**以密碼鎖定** 會加密副本（AES-256-GCM，金鑰由您的密碼透過 scrypt 產生）；**恢復** 會先顯示副本將帶來的變更，然後再還原。副本保存在 `C:\Users\<you>\aGolden\aGoldenGIF\Backups`（Linux `~/aGolden/aGoldenGIF/Backups`）以及您選擇的位置。
- **日誌：** 應用程式僅在此電腦上保存自身錯誤的簡短清單（`Settings\logs\errors.txt`，最多 512 KB，保留一個較舊的檔案；重設會清空它）。不會傳送任何內容。**匯出我的日誌** 會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網際網路位址、金鑰）後保存副本，並在您儲存前顯示它。
- **大文字：** 文字大小是視窗的實際縮放比例；當選擇版面配置時，150% 和 200% 的文字會被視為較窄的視窗，頂部列保持為一行（必要時 檢查更新 和 設定 會變成圖示），且彈出視窗保持在視窗內。
- **觸控螢幕：** 向左或向右滑動以切換分頁。

## 安裝

從 [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) 下載最新的檔案：

- **Windows:** `aGoldenGIF.exe`（無需安裝）。
- **Linux:** `aGoldenGIF.AppImage`：允許其作為程式執行（`chmod +x`），然後啟動它。

應用程式僅在您要求時（設定 → Check for updates）或每次開啟時（若您開啟該選項）才會檢查更新。找到的新版本僅在您按下「更新」時才會安裝，除非您開啟 **Install right away when I press Check for updates**（設定 → Updates，預設為關閉）。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的內容位於
其自身的資料夾中（請參閱 [Where it keeps things](#where-it-keeps-things)），絕不會位於其旁邊。**設定 → Where the app is →
Move…** 可為您執行此操作：它會將應用程式複製到您選擇的資料夾，Start with Windows 和您的捷徑會隨之移動，它
會從那裡重新啟動，並刪除舊檔案。

## 它透過網路傳送什麼

單獨使用時：什麼都沒有。開啟時不會從網路載入任何內容（拼字檢查器是關閉的）。您的影片是在您的電腦上製作成 GIF，且絕不會離開您的電腦。**Internet**（設定 → AI/Internet）預設為關閉：當它關閉時，應用程式中除了更新檢查（它們有自己的開關）外，沒有任何內容會連線到網路，且它啟動的工具（yt-dlp, ffmpeg）也是離線啟動的。

- **Make GIFs from links**（僅當您開啟此功能及 Internet，且僅當您按下 Grab 時）：yt-dlp 會從該網站下載該影片，該網站會像任何下載一樣看到您的 IP 位址。
- **✨ AI**（僅當您選擇誰來回答、開啟 ✨ AI，並按下 Set it up 或 Caption ideas 時）：Say 會傳送您的文字、影片的解析度、片段的長度以及目前的選項；Caption ideas 會傳送螢幕上畫面的一張小圖片。絕不會傳送影片。它們會傳送到您選擇的 AI，並附上您的金鑰：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter；免費模型由可能保留您傳送內容的供應商執行，且卡片上如此說明）、您輸入的位址（Other service），這三者僅在 Internet 開啟時生效，或在此電腦上無處可去（On this PC, `127.0.0.1:11434`）。**Refresh** 會向該服務請求其模型列表。
- **Backup to WebDAV / Nextcloud**（僅當您添加該位置，且僅在 Internet 開啟時）：設定副本會傳送到您輸入的位址，並附上您提供的使用者名稱和應用程式密碼。
- **Get it / Get the newest**（僅在 Internet 開啟時，當您按下它並說「是」時）：向該工具的 GitHub release 頁面（api.github.com）請求最新版本，然後下載該單一檔案。
- **Check for updates:** 向此儲存庫的 Releases 頁面請求最新版本。
- **Its website:** 在您的瀏覽器中開啟該工具的網站，僅當您點擊它時。
- **The aGoldenHub card and bar**（設定 → aGoldenHub）：卡片顯示其他公開的 aGolden 應用程式之一，並附有連結至 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**Show the aGoldenHub bar at the bottom of the app**（預設為關閉）會添加一個可瀏覽它們的列。兩者都是純連結：在您點擊其中一個之前，不會載入或傳送任何內容。

## 資料存放位置

- **Windows:** 應用程式保留的所有內容都位於您 Windows 帳戶中的一個資料夾內：`C:\Users\<you>\aGolden\aGoldenGIF`：
  `Settings`（其設定、您選擇的工具位置、如果您添加的任何 AI 金鑰（已加密），以及包含其自身錯誤的 `logs`）、`Files`（您的 GIF，除非您在 設定 → 儲存中 選擇了其他資料夾）、`Backups`（一旦建立備份，此電腦上備份的副本）以及，如果應用程式需要輔助程式，`bin`（每次啟動前都會與其 SHA-256 進行比對；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用 PC 上的每個帳戶都有自己獨立的資料夾。
- **Linux:** 相同，位於 `~/aGolden/aGoldenGIF`。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何內容依賴於其位置。它從不會自行移動。
- **來自較早版本：** 其設定會從 `%APPDATA%\aGoldenGIF`（Linux `~/.config/aGoldenGIF`）一次性移動到此處；只有在副本經過檢查後，才會刪除舊資料夾。如果較早版本使用且仍包含檔案的檔案資料夾，將繼續被使用（沒有任何內容會自行移動）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）以加密方式保存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護（DPAPI），在 Linux 上使用系統金鑰環（沒有金鑰環時：僅在應用程式運行期間，因此您下次需要重新輸入）。較早版本以純文字保存的金鑰會在首次讀取時被加密。
- **AI 預設為 關閉，網路預設為 關閉。** 直到您在 設定 → AI/Internet 中選擇一個 AI 之前，應用程式的任何地方都不會顯示 ✨ 按鈕，也不會向 AI 發送任何內容。

**設定 → 儲存中 → 變更…** 選擇另一個資料夾；**使用預設** 返回。當您變更時，應用程式會詢問是否移動已保存的內容：從您選擇的資料夾中不會移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他內容保持不變，如果沒有其自身的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 開啟保存所有內容的資料夾，而 **應用程式位置** 顯示 .exe（AppImage）本身，並帶有 **顯示** 和 **移動…**。

## 它會寫入您電腦的內容

當應用程式執行時，它大約每秒檢查兩次，查看其自身 `設定` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或由此應用程式的第二個副本在您選擇其 **強制關閉** 時留下（已開啟的副本則以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）時留下（它會切換到前景）。應用程式會刪除該備註，但不從中讀取任何內容；它也會在啟動時刪除任何殘留的備註。沒有任何資料會傳送到線上。

您儲存的 GIF 檔案位於 C:\Users\<you>\aGolden\aGoldenGIF\Files（Linux：~/aGolden/aGoldenGIF/Files；或您選擇的資料夾）；在您工作期間，它會使用自己的臨時資料夾
（預覽圖、影格、正在製作的 GIF），並在應用程式關閉時刪除；在其 `設定` 資料夾中：其設定、
您的 AI 金鑰（僅在您添加任何金鑰時，且經過加密）、其錯誤清單（`logs\errors.txt`）、備份的選項（`backup.json`）、其外觀
用於其他 aGolden 應用程式的啟動設定（`look.json`：主題、語言、aGoldenHub 列與視窗開關），以及您使用 選擇檔案… 選擇的工具位置；備份的副本位於 `Backups` 和您選擇的位置（僅在備份建立時）；工具下載位於
共享的 aGolden 工具資料夾內的 .downloads 資料夾中（每次下載後清空）。

啟動設定的 **從其他 aGolden 應用程式導入設定** 僅讀取此電腦上其他 aGolden 應用程式位於
`C:\Users\<you>\aGolden`（Linux `~/aGolden`）中的 `look.json` 檔案。

**開始功能表項目：** 應用程式第一次顯示通知時，Windows 會為它建立一個開始功能表項目。應用程式每次啟動時都會檢查該項目（以及釘選到工作列的副本）是否開啟您保留的 `.exe`，這樣更新後圖示和該項目仍然有效。開始功能表中的其他內容不會被更動。

## 授權條款

這些工具並非應用程式的一部分：您需自行從其開發者處取得，並遵循各自的授權條款（ffmpeg：BtbN 的建置版本採用 GPL；gifski：AGPL-3.0；yt-dlp：Unlicense；ImageMagick：其專屬授權條款）。若工具的下載包中包含授權檔案，該檔案將與工具一同儲存在應用程式的資料夾中。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式自身的彈出視窗，擁有獨立的樣式。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當更新正在安裝時（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成作業）。

**Force close**（當已開啟一份副本時再開啟第二份副本時提供）：如果已開啟的副本以管理員身份執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持現狀。

如果視窗長時間無回應（例如正在製作大型 GIF），它絕不會自行重新載入：一分鐘後，彈出視窗會詢問 **Keep waiting** 或 **Reload**（重新載入會導致您正在處理的 GIF 遺失）。

當更新出錯時，更新畫面會說明錯誤原因，並為每個步驟提供代碼，以及 **Copy the details**（和 **Save as a file…**），其中您的使用者名稱、電腦名稱、電子郵件、金鑰和 IP 位址都會被遮蔽。不會發送任何資料。

**Quit …?** 問題（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會將 **Ask before quitting** 關閉，而設定會將其重新開啟。其他彈出視窗沒有此方框；危險區域以及任何移動或刪除檔案的操作每次都會詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從這些程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 和 Linux）建置而成；沒有任何手動上傳。每個版本都會標註 commit 並連結到確切的建置。
- **簽名證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 應用程式沒有用於傳送日誌或報告的地址。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上執行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **Reset the app** 和 **Uninstall** 無法復原：它們會刪除其設定、您的 AI 金鑰、其錯誤日誌以及您指向的工具。除非您勾選下方的方框，否則**您儲存的檔案會保留**，Backup 的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** Settings → **Danger zone**（深紅色，摺疊狀態直到您開啟它）。按下一個按鈕 3 次，然後應用程式
會再次詢問並顯示精確地說明哪些會被移除、哪些會保留；除非您說 Yes，否則不會發生任何事情。

- **Reset the app** 會清空其 `Settings` 資料夾並再次開啟它。
- **Uninstall** 會移除其 `Settings` 和 `bin`、其捷徑以及 Windows 的開機啟動（Linux：登入時啟動），然後告訴您
  .exe 的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  除非您勾選 **Also delete my saved files (N files, X MB)**（初始為未勾選），否則**您儲存的 GIF 會保留**。您自行選擇的資料夾
  永遠會保留。只有當應用程式資料夾內沒有剩餘內容時，該資料夾才會被移除。

**手動操作：**

**Windows：** 關閉它（也從系統匣關閉），然後刪除您放置的 `aGoldenGIF.exe`，接著刪除 `C:\Users\<you>\aGolden\aGoldenGIF`
（其 `Files` 資料夾包含您儲存的內容，而 `Backups` 包含 Backup 的副本：如果您希望保留它們，請保留）。如果您啟用了 *Start with Windows*，請先將其關閉。透過 *Get it* 取得的工具位於 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 應用程式也會使用它們：只有當沒有應用程式需要它們時才刪除）。

**Linux：** 關閉它（也從系統匣關閉），然後刪除 `aGoldenGIF.AppImage`，接著刪除 `~/aGolden/aGoldenGIF`。如果您啟用了 *Start when I sign in*，
請先將其關閉（或刪除 `~/.config/autostart` 中的檔案）。儲存在系統金鑰環中的金鑰會一直保留，直到您使用桌面環境的金鑰環應用程式將其移除為止。工具位於 `~/.local/share/aGolden tools`。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 授權

MIT，請參閱 [LICENSE](LICENSE)。其所使用的免費工具各有其授權條款（詳見上文）。此為業餘專案，現狀提供，不附任何保證。
