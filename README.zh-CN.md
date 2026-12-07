<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenGIF

在您的电脑上，从您的视频制作流畅、小巧的 GIF。适用于 Windows 和 Linux。

- **打开** 视频 (MP4, MOV, MKV, WebM, AVI…) 或现有的 GIF、动态 WebP 或 APNG（选择它、拖放或粘贴），以修剪、裁剪、加速、调整大小或缩小它。没有任何内容会被上传到任何地方。
- **修剪和裁剪：** 视频会显示一个修剪条（拖动开始和结束位置，将其设置为当前帧，逐帧前进）和一个裁剪框（自由、1:1、4:3、16:9、9:16、4:5）。**🔁 查找循环** 查找所选部分重复的位置，以创建一个没有跳跃的 GIF。
- **制作：** GIF（当您的电脑上安装了 **gifski** 时，制作外观最佳的 GIF，最高可达 50 fps；否则使用 ffmpeg）、动态 WebP、MP4（带或不带声音）或 APNG。选项：帧速率、宽度、速度（0.25×–4×）、正常、反向或回旋镖、质量、一个“更小文件”滑块、**小于 N MB**（它会缩小文件大小直到符合条件，例如为 Discord 设置 10 MB）、一个标题、镜像、**无限循环**（默认关闭：打开它以创建一个重复的 GIF）、平滑循环的接缝。
- **保存** 将其保存在 C:\Users\<you>\aGolden\aGoldenGIF\Files（或您在设置 → 保存 中选择的文件夹）。
- **从链接制作 GIF**（可选，默认关闭：设置 → 链接）：一个您可以粘贴视频链接（YouTube, Reddit, X, TikTok…）的框，可以选择仅其中的一部分；**yt-dlp** 会将该视频下载到您的电脑上。某些网站的条款不允许下载：仅在允许的情况下使用。
- **✨ Claude**（可选，默认关闭：设置 → Claude，使用您自己的 Claude API 密钥）：**说出您的需求**（“适用于 Discord 的 10 MB 以下的流畅 GIF”）会为您设置选项；**标题建议** 会为屏幕上的帧建议标题。您需要为每次请求向 Anthropic 付费。
- **人工智能在您需要时才出现。** 设置 → **显示人工智能功能** 默认关闭：直到您打开它，应用程序中的任何地方都不会显示任何关于人工智能的内容，每个人工智能设置都已关闭，并且任何内容都不会发送到人工智能。
- **一开始没有任何内容被启用。** 设置中的每个开关，以及 GIF 的每个启用/禁用选项（无限循环、镜像、保留声音），默认情况下都是关闭的。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。 除英语外，所有语言均使用本地 AI 模型进行翻译，然后
进行检查：少数行可能仍然是英文或读起来有些生硬。 欢迎更正（打开 issue）。

该应用会以您的设备的语言打开（如果设备有），否则以英语打开。 **设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。 所有文本都在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="制作"></a><br><b>制作</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="设置（全部关闭，虚构路径）"></a><br><b>设置（全部关闭，虚构路径）</b></td></tr>
</table>

<sub>截图是使用此代码制作的应用程序自身的界面（其名称旁边的 *Web* 标签是拍摄时的预览模式）。显示的路径是虚构的（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 将逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会使关闭按钮和退出选项首先询问。

## 工具

GIF 制作使用您电脑上的免费工具。**设置 → 工具** 列出了每个工具，包括是否找到以及用途：

- **ffmpeg**（必需）：读取视频并制作 WebP、MP4 和 APNG（在没有 gifski 的情况下制作 GIF）。
- **gifski**（可选）：制作外观最佳的 GIF。
- **yt-dlp**（仅在启用从链接制作 GIF 时）：
- **ImageMagick**（可选）：仅用于打开动画 WebP 文件。

未找到的工具会有一个 **获取它** 按钮（ffmpeg 和 ImageMagick：Windows；gifski 和 yt-dlp：Windows 和 Linux）。
只有在您按下它，并且在选择文件、大小和来源后，它才会从其自身的 GitHub 发布页面下载该工具的官方文件：ffmpeg 来自 [BtbN 的 FFmpeg 构建](https://github.com/BtbN/FFmpeg-Builds)，
[gifski](https://github.com/ImageOptim/gifski)，[yt-dlp](https://github.com/yt-dlp/yt-dlp) 和
[ImageMagick](https://github.com/ImageMagick/ImageMagick)。 在执行任何操作之前，会先检查文件与 GitHub 提供的 SHA-256 是否匹配，然后将其放入共享的 aGolden 工具文件夹（ImageMagick：其安装程序会打开）。 下载内容会进入
共享 aGolden 工具文件夹内的 .downloads 文件夹（每次下载后清空）。 通过这种方式获取 yt-dlp 后，它还会有一个 **获取最新版本** 按钮（站点会更改，而 yt-dlp 会跟随）。 在 Linux 上，ffmpeg 和 ImageMagick 使用列表显示的命令安装（例如
`sudo apt install ffmpeg`）。 每个工具还有一个 **它的网站** 按钮。

通过 **获取它** 获取的工具保存在一个文件夹中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。 其他 aGolden 应用程序使用相同的文件夹，因此在一个应用程序中获取的工具会被其他应用程序找到：只需获取一次。 它首先在其中查找，然后是您选择的文件、常规安装文件夹和 PATH。

已经有其他地方的工具了吗？ 该应用程序还会在其常规安装文件夹中找到它（首先查找最新版本），在 winget、Chocolatey 和 Scoop 的文件夹中，以及在您的 PATH 中。 或者按 **选择文件…** 按钮指向您的副本（仅在此设备上记住；**忘记我的选择** 会撤销它）。 它绝不会在其他应用程序的文件夹中查找。 如果 ffmpeg 缺失，应用程序会在打开时立即告知您。

## Install

从 [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) 下载最新文件：

- **Windows:** `aGoldenGIF.exe`（无需安装）。
- **Linux:** `aGoldenGIF.AppImage`：允许它作为程序运行（`chmod +x`），然后启动它。

该应用仅在你要求时（设置 → 检查更新），或如果你开启此选项时每次打开时检查更新。它找到的新版本仅在你按下“更新”时安装，除非你开启 **立即安装当我按下检查更新时**（设置 → 更新，默认关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保存的数据在其自己的文件夹中（参见 [Where it keeps things](#where-it-keeps-things)），绝不会保存在其旁边。

## 它通过互联网发送的内容

本身：什么都不发送。打开时不会从互联网加载任何内容（关闭了拼写检查器）。您的视频会在您的计算机上制作成 GIF，并且永远不会离开它。

- **从链接制作 GIF**（仅在您启用它并按下“获取”时）：yt-dlp 从其网站下载该视频，该网站会像任何下载一样看到您的 IP 地址。
- **✨ Claude**（仅在您启用它、添加您的密钥并按下“设置”或“字幕创意”时）：它会发送您的文字、视频大小、片段长度和当前选项；“字幕创意”会发送屏幕上一张小图片。它们会通过您的密钥发送到 Anthropic 的 API。绝不会发送视频。
- **获取它 / 获取最新版本**（仅在您按下它并确认时）：会请求该工具的 GitHub 发布页面 (api.github.com) 的最新版本，然后下载该文件。
- **检查更新：** 会请求此存储库的发布页面以获取最新版本。
- **它的网站：** 在您点击它时，会在您的浏览器中打开该工具的网站。
- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示其他公共 aGolden 应用程序之一，并链接到 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用程序底部显示 aGoldenHub 栏**（最初关闭）会添加一个遍历它们的栏。两者都是纯链接：在您点击其中一个链接之前，不会加载或发送任何内容。

## 它将内容存储于此处

- **Windows:** 应用存储的所有内容都在您 Windows 帐户的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenGIF`：
  `Settings`（其设置，您选择的工具，如果您添加了 API 密钥，则为您的 Claude API 密钥）、`Files`（您的 GIF，除非您在“设置”→“保存”中选择另一个文件夹），以及如果应用需要辅助程序，则为 `bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有您的帐户可以打开它，因此共享 PC 上的每个帐户都有自己的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenGIF`。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何内容依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移而来：** 它的设置将从 `%APPDATA%\aGoldenGIF`（Linux `~/.config/aGoldenGIF`）移动到此处；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何内容自行移动）。
- **密钥（您的 Claude API 密钥）以加密方式保存：** 在 Windows 上，使用 Windows 帐户的保护（DPAPI），在 Linux 上，使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此您下次需要重新输入）。
  早期版本中以纯文本保存的密钥将在首次读取时进行加密。

**设置 → 保存 → 更改…** 选择另一个文件夹；**使用默认值** 返回。当您更改它时，应用会询问是否要移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的“Files”文件夹移动）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问任何内容。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上写入的内容

当应用运行时，它大约每秒检查两次其自身 `Settings` 文件夹中的两个小提示文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当您选择其 **强制关闭** 时，第二个副本留下（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在您单击其上的应用时留下，而该应用已经打开（它会显示在最前面）。该应用会删除该提示并从中读取任何内容；它也会在启动时删除残留的文件。没有任何内容会上传到网络。

您保存的 GIF 文件位于 C:\Users\<you>\aGolden\aGoldenGIF\Files（Linux：~/aGolden/aGoldenGIF/Files；或您选择的文件夹）；在您工作时，它会创建一个临时的文件夹（预览、帧、正在制作的 GIF），在应用关闭时删除；在它的 `Settings` 文件夹中：它的设置、您的 Claude API 密钥（仅当您添加一个时，会被加密），以及您使用“选择文件…”选择的工具的位置；工具下载位于共享的 aGolden 工具文件夹内的 .downloads 文件夹中（每次下载后清空）。

## Licences

这些工具不是应用程序的一部分：您需要从各自的开发者处获取它们，并遵守各自的许可协议 (ffmpeg: BtbN 构建版本为 GPL；gifski: AGPL-3.0；yt-dlp: Unlicense；ImageMagick: 遵循其自身许可协议)。当工具的下载包含许可文件时，该文件会保存在应用程序文件夹中与工具相邻的位置。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。 命令窗口仅在两种情况下显示，并且应用内的弹出窗口会先说明它会做什么：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本放置在旧的 .exe 文件位置，再次打开应用并关闭自身），以及在危险区域中执行 **重置应用** / **卸载** 操作（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。 只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示自己的问题）并关闭该副本；不会运行其他任何程序。 **否** 会保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。 没有其他弹出窗口具有这样的复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自行检查

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每个发布版本都是由 GitHub Actions 从此代码 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 在 GitHub 自己的机器 (Windows 和 Linux) 上构建的；没有任何文件是手动上传的。每个发布版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，表明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（大约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、您的 Claude API 密钥以及您指向它的工具。**您保存的文件会保留**，除非您勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会
再次询问并显示将删除和保留的内容；除非您说“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式，以及在 Windows 启动时（Linux：登录时）启动的设置，然后会告诉您
  .exe 文件在哪里（它也只有当它位于应用的文件夹内时才会被删除；否则您需要手动删除）。
  **您保存的 GIF 文件会保留**，除非您勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认情况下未勾选）。您自己选择的文件夹始终会保留。应用的文件夹只有在其内部没有任何内容时才会删除。

**手动移除：**

**Windows：** 关闭它（包括托盘中的图标），然后删除您放置 `aGoldenGIF.exe` 的位置，再删除 `C:\Users\<you>\aGolden\aGoldenGIF`
（其 `Files` 文件夹包含您保存的内容：如果您想保留它，请保留它）。如果您启用了 *开机启动*，请先将其关闭。通过 *获取它* 获取的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：只有在没有应用需要它们时才删除它）。

**Linux：** 关闭它（包括托盘中的图标），然后删除 `aGoldenGIF.AppImage`，再删除 `~/aGolden/aGoldenGIF`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥会一直保留在那里，直到您使用桌面密钥环应用将其删除。工具位于 `~/.local/share/aGolden tools`。

## 变更内容

查看 [CHANGELOG.md](CHANGELOG.md)。

## 许可

MIT，请参阅 [LICENSE](LICENSE)。它使用的免费工具拥有各自的许可协议（见上方）。这是一个业余项目，按原样提供，不提供任何担保。
