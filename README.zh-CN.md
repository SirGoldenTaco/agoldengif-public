<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

在您自己的电脑上，将视频转换为流畅、体积小的 GIF。支持 Windows 和 Linux。

- **打开** 视频（MP4、MOV、MKV、WebM、AVI…）或现有的 GIF、动画 WebP 或 APNG（选择它、拖入它，或粘贴它），以便修剪、裁剪、加速、调整大小或缩小它。任何内容都不会上传到任何地方。
- **修剪和裁剪：** 视频播放时带有修剪条（拖动开始和结束，将它们设置在当前帧，逐帧步进）和裁剪框（Free、1:1、4:3、16:9、9:16、4:5）。**🔁 查找循环点** 会查找所选部分重复的位置，以便制作没有跳跃的 GIF。
- **制作：** GIF（如果计算机上有 **gifski**，则使用它，效果最好的 GIF，最高 50 fps；否则使用 ffmpeg）、动画 WebP、MP4（带或不带声音）或 APNG。选项：帧率、宽度、速度（0.25×–4×）、正常、反向或弹跳、质量、“更小文件”滑块、**fit under N MB**（它会缩小直到符合，例如 Discord 的 10 MB）、标题、镜像、**无限循环**（初始为关闭：开启以制作重复的 GIF）、平滑循环接缝，以及 **colour look**（黑白、棕褐色、暖色、冷色、鲜艳、褪色；编辑器中的视频会在你制作 GIF 之前显示它）。
- **保存** 将其放入 C:\Users\<you>\aGolden\aGoldenGIF\Files（或在 设置 → 保存中 选择的文件夹）。按你制作的 GIF 的预览以查看更大版本。
- **在宽计算机窗口**（1200 宽或更宽）：没有打开视频时，窗口中间有一个大的拖放区域，你制作的内容作为其下方的条带。打开视频时，视频填满窗口：播放、逐帧、时间线、修剪、裁剪形状和 **制作 GIF** 位于其下方的面板中，**Options** 在其上方的面板中打开所有其他设置。较窄的窗口保持其原有的布局。
- **从链接制作 GIF**（可选，关闭：设置 → 链接，并在 设置 → AI/Internet 中开启互联网）：一个粘贴视频链接（YouTube、Reddit、X、TikTok…）的框，可选地仅其中一部分；**yt-dlp** 在你的计算机上下载该视频。某些网站的使用条款不允许下载：仅在允许的地方使用它。当链接关闭时，你拖到窗口上的链接不会被下载：应用会说链接已关闭。
- **✨ AI**（可选，关闭：在 设置 → AI/Internet 中选择谁回答，初始为关闭，然后在其下开启 **✨ AI**）：**Say it**（“Discord 用 10 MB 以下的平滑 GIF”）为你设置选项；**Caption ideas** 为屏幕上的帧建议标题。谁回答由你选择：**Claude**（你自己的密钥，`api.anthropic.com`）、**OpenRouter**（你自己的密钥，`openrouter.ai`）、**Other service**（你输入的任何 OpenAI 兼容地址和密钥），三者都仅在互联网开启时可用，或 **On this PC**（Ollama 在 `127.0.0.1:11434`：没有任何内容离开你的计算机）。可以勾选多个：每个 ✨ 然后询问哪一个回答。使用付费服务时，你按请求付费。
- **备份（可选，关闭）：** 设置旁边的保存图标。此应用设置的副本在你选择的位置：一个文件夹（OneDrive、Google Drive 和 Dropbox 文件夹也可用）、USB 键，或 WebDAV / Nextcloud（你输入的地址）。你的密钥仅在你用密码锁定副本时才会包含在内（AES-256-GCM）。
- **设置 → 日志：** 应用仅在此计算机上保留其自身错误的简短列表（`Settings\logs\errors.txt`，最多 512 KB）；没有任何内容被发送。**Export my logs** 保存一份副本，包含你的用户名、此计算机的名称、你的主文件夹，并移除电子邮件和互联网地址及密钥，并在你保存之前显示它。
- **AI 初始为关闭，互联网初始为关闭。** 直到你在 设置 → AI/Internet 中选择 AI，应用任何地方都不显示 ✨ 按钮，并且永远不会向 AI 发送任何内容。当互联网关闭时，应用中没有任何内容上线，除了更新检查（它们自己的开关）。
- **初始没有任何内容开启。** 设置中的每个开关，以及 GIF 的每个开/关选项（无限循环、镜像、保留声音），初始均为关闭。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外，其余语言均由本地 AI 模型翻译并经过人工校对：部分行可能仍保留为 English 或读起来略显生硬。欢迎提出修正建议（请提交 issue）。

应用启动时会使用设备语言（如果支持），否则使用英语。**设置 → 语言**可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言都以该语言自身的名称显示。所有文本都位于应用内部（`web/lang/`）：不会在线翻译，也不会下载任何内容。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="制作"></a><br><b>制作</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="设置 （全部关闭，虚构路径）"></a><br><b>设置 （全部关闭，虚构路径）</b></td></tr>
</table>

<sub>截图是该应用基于此代码生成的自身界面（其名称旁的小 *Web* 标签表示截图时所使用的预览模式）。图中显示的路径为虚构内容（`C:\Users\You\…`）。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会逐一检查每项设置，每次显示一个屏幕。除非您主动更改，否则不会有任何变化；**跳过开始设置**将保持所有设置不变，而 设置 → 开始设置 → **再次运行开始设置** 可重新显示该流程。**退出前询问**（设置，关闭）会在点击 X 或退出时先进行确认。

在电脑上，这些步骤是顶部的一条路径（点击任意步骤可直接跳转）；每个步骤是一个面板，包含**您所做的更改**和**撤销**选项，针对每项更改，旁边以大型卡片形式显示其设置，且“返回”和“下一步”始终可见。若中途关闭，再次打开时会恢复到相同的步骤。欢迎界面可以**从这台电脑上的另一个 aGolden 应用导入设置**（其主题、语言、aGoldenHub 栏和窗口开关）：初始为关闭状态，仅当另一个 aGolden 应用已保存这些设置时才会显示，且数据不会离开该电脑。

## 工具

GIF 由您电脑上的免费工具生成。**设置 → 工具** 会列出每个工具、是否已找到以及其用途：

- **ffmpeg**（必需）：读取视频并生成 WebP、MP4 和 APNG（当 gifski 不存在时生成 GIF）。
- **gifski**（可选）：生成视觉效果最佳的 GIF。
- **yt-dlp**（仅在启用“从链接制作 GIF”时需要）。
- **ImageMagick**（可选）：仅用于打开动画 WebP 文件。

未找到的工具会有一个 **获取** 按钮（ffmpeg 和 ImageMagick：Windows；gifski 和 yt-dlp：Windows 和 Linux；
需要在 设置 → AI/互联网 中开启互联网连接）。只有当您按下该按钮，并且仅在告知具体文件、大小及来源后，它才会从该工具自己的 GitHub releases 下载其官方
文件：ffmpeg 来自 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)，
[gifski](https://github.com/ImageOptim/gifski)、[yt-dlp](https://github.com/yt-dlp/yt-dlp) 和
[ImageMagick](https://github.com/ImageMagick/ImageMagick)。在任何其他操作之前，文件都会先与 GitHub 提供的 SHA-256 校验值进行核对，然后放入共享的 aGolden 工具文件夹（ImageMagick：其自带的安装程序会打开）。下载内容会进入
共享 aGolden 工具文件夹内的 .downloads 文件夹（每次下载后清空）。通过此方式获取 yt-dlp 后，它还会有 **获取最新版** 功能（网站会变化，
而 yt-dlp 会随之更新）。在 Linux 上，ffmpeg 和 ImageMagick 通过列表显示的命令安装（例如
`sudo apt install ffmpeg`）。每个工具还有一个 **其网站** 按钮。

通过 **获取** 获得的工具会保存在一个文件夹中，`%LOCALAPPDATA%\aGolden tools`（Linux：`~/.local/share/aGolden tools`）。其他 aGolden 应用使用相同的文件夹，因此在一个应用中获取的工具会被其他应用找到：只需获取一次。您使用 **选择文件…** 选择的文件会首先被查看，然后是该文件夹、常规安装文件夹和 PATH。

已经在其他地方拥有某个工具？应用也会在常规安装文件夹（优先最新版本）、winget、Chocolatey 和 Scoop 的文件夹以及您的 PATH 中找到它。或者按下 **选择文件…** 指向您的副本（仅在此设备上记住；**忘记我的选择** 可撤销此操作）。它从不查看其他应用自己的文件夹。当缺少 ffmpeg 时，应用会在打开时立即提示。

## 设置

每个开关默认均为关闭状态：从链接制作 GIF、✨ AI、最小化并关闭到系统托盘、随 Windows 启动（Linux：登录时启动）、退出前询问、应用启动时检查更新、按下检查更新后立即安装，以及在应用底部显示 aGoldenHub 栏。主题会跟随系统的浅色或深色设置，直到您手动选择为止。**设置 → AI/互联网：** **互联网** 默认关闭（关闭时，除更新检查外，应用内任何功能均不联网，更新检查有独立的开关；从链接制作 GIF 和获取 需要开启互联网），**谁回答 ✨** 默认为 **关闭**（任何地方都没有 ✨ 按钮，任何内容都不会发送给 AI）。**备份** 处于关闭状态。日志仅保存在此计算机上。

- **在宽窗口中** 每个分组都是一张卡片，排列为 2 或 3 列，顶部有一个搜索框（也能找到近似匹配项），底部横跨显示 更新 和 危险区域。**应用位置** 显示 .exe（AppImage），并提供 **显示** 和 **移动…**（随 Windows 启动 和快捷方式会随之移动）。
- **备份（可选，默认关闭）：** 位于 设置 旁边的保存图标。应用设置的一份副本（您的密钥仅存在于用密码锁定的副本中）会发送到您选择的位置：**一个文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可用）、**一个 USB 驱动器**（插入时复制）或 **WebDAV / Nextcloud**（仅在互联网开启时可用），每次更改、每天一次或仅在您按下时执行。**用密码锁定** 会对副本进行加密（AES-256-GCM，密钥由您的密码通过 scrypt 生成）；**恢复** 先显示副本会带来哪些更改，然后再恢复。副本保存在 `C:\Users\<you>\aGolden\aGoldenGIF\Backups`（Linux 为 `~/aGolden/aGoldenGIF/Backups`）以及您选择的位置。
- **日志：** 应用仅在此计算机上保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最大 512 KB，保留一个较旧的文件；重置会清空它）。不会发送任何内容。**导出我的日志** 会先移除个人详细信息（您的用户名、此计算机的名称、您的主文件夹、电子邮件和互联网地址、密钥）后保存一份副本，并在您保存前显示该副本。
- **大文本：** 文本大小即窗口的实际缩放比例；当选择布局时，150% 和 200% 的文本被视为较窄的窗口，顶部行保持为一行（必要时 检查更新 和 设置 会变为图标），并且弹出窗口保持在窗口内部。
- **触摸屏：** 向左或向右滑动以切换标签页。

## 安装

从 [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases) 下载最新文件：

- **Windows:** `aGoldenGIF.exe`（无需安装）。
- **Linux:** `aGoldenGIF.AppImage`：允许其作为程序运行（`chmod +x`），然后启动它。

该应用仅在你请求时（设置 → 检查更新）或每次打开时（如果你开启了该选项）检查更新。找到的新版本仅在你按下“更新”时才会安装，除非你开启了**当我按下“检查更新”时立即安装**（设置 → 更新，初始为关闭）。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保留的内容位于其自身文件夹中（参见 [它在哪里保存内容](#where-it-keeps-things)），而不是在其旁边。**设置 → 应用所在位置 →
移动…** 可以为你完成此操作：它将应用复制到你选择的文件夹，Windows 启动项和你的快捷方式会随之移动，它会从新位置重新启动，并且旧文件会被删除。

## 它通过互联网发送的内容

本身：无。打开时不会从互联网加载任何内容（拼写检查器处于关闭状态）。您的视频在您的电脑上被制作成 GIF，并且永远不会离开该设备。**Internet**（设置 → AI/Internet）初始为关闭状态：在关闭期间，除了更新检查（它们有各自的开关）之外，应用中的任何内容都不会联网，并且它启动的工具（yt-dlp, ffmpeg）也是离线启动的。

- **Make GIFs from links**（仅当您开启此功能且 Internet 开启，并且仅当您按下 Grab 时）：yt-dlp 从该视频的网站下载该视频，网站会看到您的 IP 地址，这与任何下载一样。
- **✨ AI**（仅当您选择回答者、开启 ✨ AI 并按下 Set it up 或 Caption ideas 时）：Say 会发送您的文字、视频大小、片段长度和当前选项；Caption ideas 会发送屏幕上帧的一张小图片。绝不会发送视频。它们会发送给您选择的 AI，并附带您的密钥：`api.anthropic.com`（Claude）、`openrouter.ai`（OpenRouter；免费模型由可能保留您发送内容的提供商运行，卡片上也有说明）、您输入的地址（Other service），这三种情况仅在 Internet 开启时有效，或者在此计算机之外无处发送（On this PC, `127.0.0.1:11434`）。**Refresh** 会向该服务请求其模型列表。
- **Backup to WebDAV / Nextcloud**（仅当您添加该位置，且仅在 Internet 开启期间）：设置副本会发送给您输入的地址，并附带您提供的用户名和应用密码。
- **Get it / Get the newest**（仅在 Internet 开启时，当您按下它并确认时）：向该工具的 GitHub 发布页面（api.github.com）请求最新版本，然后下载该单个文件。
- **Check for updates:** 向此仓库的 Releases 页面请求最新版本。
- **Its website:** 仅在您点击时，在您的浏览器中打开该工具的其网站。
- **The aGoldenHub card and bar**（设置 → aGoldenHub）：卡片显示其他公开的 aGolden 应用之一，并带有指向 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**Show the aGoldenHub bar at the bottom of the app**（初始为关闭）会添加一个可以浏览它们的栏。两者都是纯链接：在您点击之前，不会加载或发送任何内容。

## 数据存放位置

- **Windows:** 该应用保留的所有内容都位于您 Windows 账户中的一个文件夹内：`C:\Users\<you>\aGolden\aGoldenGIF`：
  `Settings`（其设置、您选择工具的位置、如果您添加的任何 AI 密钥（已加密）以及包含其自身错误的 `logs`）、`Files`（您的 GIF，除非您在 设置 → 保存中 选择了其他文件夹）、`Backups`（一旦创建备份，此计算机上备份的副本）以及，如果应用需要辅助程序，`bin`（每次启动前都会根据其 SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己独立的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenGIF`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。
- **来自更早版本：** 其设置会从 `%APPDATA%\aGoldenGIF`（Linux 为 `~/.config/aGoldenGIF`）一次性迁移到这里；只有在副本经过校验后，旧文件夹才会被删除。如果早期版本使用的文件文件夹中仍包含文件，该文件夹将继续被使用（没有任何内容会自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和备份密码）以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。早期版本以纯文本保存的密钥在首次读取时会被加密。
- **AI 初始状态为 关闭，Internet 初始状态为 关闭。** 直到您在 设置 → AI/Internet 中选择 AI 之前，应用中任何地方都不会显示 ✨ 按钮，也永远不会向 AI 发送任何内容。

**设置 → 保存中 → 更改…** 选择另一个文件夹；**使用默认** 返回。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的 Files 文件夹移动）；该文件夹中的其他内容保持不变，如果其中没有属于应用自身的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 打开应用保留所有内容的文件夹，而 **应用所在位置** 显示 .exe（AppImage）本身，并带有 **显示** 和 **移动…**。

## 它在您的计算机上写入的内容

在应用运行期间，它大约每秒两次检查其自身 `Settings` 文件夹中的两个小笔记文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当您在第二个此应用副本中选择 **Force close** 时由该副本留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在您点击该应用（当它已经打开时）时留下（它会切换到前台）。应用会删除该笔记，但不读取其中的任何内容；启动时也会删除遗留的笔记。没有任何内容会上传到网络。

您保存的 GIF 文件位于 C:\Users\<you>\aGolden\aGoldenGIF\Files（Linux：~/aGolden/aGoldenGIF/Files；或您选择的文件夹）；在工作过程中，它使用自己的临时文件夹（预览、帧、正在制作的 GIF），在应用关闭时删除；在其 `Settings` 文件夹中：其设置、您的 AI 密钥（仅当您添加时，已加密）、其错误列表（`logs\errors.txt`）、Backup 的选择（`backup.json`）、用于其他 aGolden 应用启动设置的界面（`look.json`：主题、语言、aGoldenHub 栏和窗口开关），以及您使用 选择文件… 选择的工具的位置；Backup 的副本位于 `Backups` 和您选择的位置（仅在 Backup 创建时）；工具下载位于共享 aGolden 工具文件夹内的 .downloads 文件夹中（每次下载后清空）。

启动设置的 **bring settings from another aGolden app** 仅读取此计算机上其他 aGolden 应用位于 `C:\Users\<you>\aGolden`（Linux `~/aGolden`）中的 `look.json` 文件。

**开始菜单项：** 应用第一次显示通知时，Windows 会为它建立一个开始菜单项。应用每次启动时都会检查该项（以及固定到任务栏的副本）是否打开您保留的 `.exe`，这样更新后图标和该项仍然有效。开始菜单中的其他内容不会被改动。

## 许可证

这些工具不属于应用程序的一部分：您需要自行从各自的开发者处获取，并遵循其各自的许可证（ffmpeg：BtbN 构建版本采用 GPL 许可证；gifski：AGPL-3.0；yt-dlp：Unlicense；ImageMagick：其自身许可证）。如果工具的下载包含许可证文件，该文件将保留在应用程序文件夹中该工具旁边。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，且应用内的弹窗会先说明情况及其作用：在安装更新时（**Update to v…**、**Force update**，或 **Install right away when I press Check for updates**：Windows 自带的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域执行 **Reset the app** / **Uninstall** 时（应用关闭后完成操作）。

**Force close**（当已有一个实例正在运行，而你尝试打开第二个实例时提供）：如果正在运行的实例以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明情况并先询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该实例；不会运行其他任何内容。**No** 则保持现状。

如果窗口长时间无响应（例如正在生成大型 GIF），它永远不会自动重新加载：一分钟后，弹窗会询问 **Keep waiting** 或 **Reload**（重新加载会丢失你正在处理的 GIF）。

当更新出错时，更新屏幕会显示错误原因，并为每个步骤提供代码，以及 **Copy the details**（和 **Save as a file…**），其中你的用户名、计算机名称、电子邮件、密钥和 IP 地址会被隐藏。不会发送任何数据。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而设置会将其重新开启。其他弹窗没有这样的复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在此仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）构建；没有任何内容是通过手动上传的。每个版本都会注明提交并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建进行签名记录。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值，并提供其 VirusTotal 扫描链接（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的 PC 上运行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、您的 AI 密钥、其错误日志以及您为其指定的工具。除非您勾选下方的复选框，否则**您保存的文件会保留**，备份的副本（`Backups`，以及您选择的位置）也会保留：如果您希望它们消失，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。按 3 次按钮，然后应用
会再次询问并准确显示哪些内容会被删除、哪些会保留；除非您点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会移除其 `Settings` 和 `bin`、其快捷方式以及 Windows 上的开机启动项（Linux：登录时启动），然后告诉您
  .exe 的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  除非您勾选 **同时删除我保存的文件（N 个文件，X MB）**（默认未勾选），否则**您保存的 GIF 会保留**。您自行选择的文件夹始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭它（包括从系统托盘关闭），然后删除您放置的 `aGoldenGIF.exe`，接着删除 `C:\Users\<you>\aGolden\aGoldenGIF`
（其 `Files` 文件夹包含您保存的内容，`Backups` 包含备份的副本：如果您想保留它们，请保留）。如果您开启了 *随 Windows 启动*，请先将其关闭。通过 *获取* 获得的工具位于 `%LOCALAPPDATA%\aGolden tools`（其他 aGolden 应用也使用它们：仅当没有其他应用需要时才删除）。

**Linux：** 关闭它（包括从系统托盘关闭），然后删除 `aGoldenGIF.AppImage`，接着删除 `~/aGolden/aGoldenGIF`。如果您开启了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥会一直保留，直到您使用桌面的密钥环应用将其移除。工具位于 `~/.local/share/aGolden tools`。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 许可证

MIT，参见 [LICENSE](LICENSE)。其使用的免费工具拥有各自的许可证（见上文）。这是一个业余项目，按原样提供，不作任何担保。
