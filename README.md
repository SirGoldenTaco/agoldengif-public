# aGoldenGIF

Makes smooth, small GIFs from your videos, on your own computer. For Windows and Linux.

- **Open** a video (MP4, MOV, MKV, WebM, AVI…) or an existing GIF, animated WebP or APNG (pick it, drop it in, or paste
  it), to trim, crop, speed up, resize or shrink it. Nothing is uploaded anywhere.
- **Trim and crop:** the video plays with a trim bar (drag the start and end, set them at the current frame, step frame
  by frame) and a crop box (Free, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Find the loop** looks for where the selected part
  repeats, for a GIF with no jump.
- **Make:** GIF (with **gifski** when it's on your computer, the best-looking GIFs, up to 50 fps; otherwise with ffmpeg),
  animated WebP, MP4 (with or without sound) or APNG. Options: frame rate, width, speed (0.25×–4×), normal, reverse or
  boomerang, quality, a "smaller file" slider, **fit under N MB** (it shrinks it until it fits, e.g. 10 MB for Discord),
  a caption, mirror, **Loop forever** (off at first: turn it on for a GIF that repeats), smoothing the seam of a loop.
- **Save** puts it in C:\Users\<you>\aGolden\aGoldenGIF\Files (or the folder you choose in Settings → Saving).
- **Make GIFs from links** (optional, off: Settings → Links): a box where you paste a video's link (YouTube, Reddit, X,
  TikTok…), optionally only a part of it; **yt-dlp** downloads that video on your computer. Some sites' terms don't
  allow downloading: use it only where you may.
- **✨ Claude** (optional, off: Settings → Claude, with your own Claude API key): **Say it** ("smooth GIF under 10 MB for
  Discord") sets the options for you; **Caption ideas** suggests captions for the frame on screen. You pay Anthropic for
  it, per request.
- **AI stays out of sight until you want it.** Settings → **Show AI features** starts off: until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off, and nothing is ever sent to an AI.
- **Nothing is switched on at first.** Every switch in Settings, and every on/off option for the GIF (Loop forever,
  Mirror, Keep the sound), starts off.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Make"></a><br><b>Make</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Settings (everything off, made-up paths)"></a><br><b>Settings (everything off, made-up paths)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* label next to its name is the preview mode they were taken in). Paths shown are made up (`C:\Users\You\…`).</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## The tools

GIFs are made by free tools on your computer. **Settings → Tools** lists each one, whether it's found, and what it's for:

- **ffmpeg** (needed): reads the video and makes WebP, MP4 and APNG (and GIFs when gifski isn't there).
- **gifski** (optional): the best-looking GIFs.
- **yt-dlp** (only with Make GIFs from links on).
- **ImageMagick** (optional): only to open animated WebP files.

A tool that isn't found has a **Get it** button (ffmpeg and ImageMagick: Windows; gifski and yt-dlp: Windows and Linux).
Only when you press it, and only after saying which file, how big, and from where, it downloads that tool's official
file from its own GitHub releases: ffmpeg from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) and
[ImageMagick](https://github.com/ImageMagick/ImageMagick). The file is checked against the SHA-256 GitHub gives for it
before anything else, then put in the shared aGolden tools folder (ImageMagick: its own installer opens). The downloads go into
a .downloads folder inside the shared aGolden tools folder (emptied after each one). yt-dlp, once you got it this way, also has **Get the newest** (sites change, and
yt-dlp follows). On Linux, ffmpeg and ImageMagick are installed with the command the list shows (for example
`sudo apt install ffmpeg`). Every tool also has an **Its website** button.

Tools you get with **Get it** are kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so a tool you got in one of them is found by the others: get it once. It is looked in first, then the file you chose, the usual install folders and PATH.

Already have a tool somewhere else? The app also finds it in its usual install folders (newest version first), in the folders of winget, Chocolatey and Scoop, and on your PATH. Or press **Choose a file…** to point at your copy (remembered on this device only; **Forget my choice** undoes it). It never looks in other apps' own folders. When ffmpeg is missing, the app says so as soon as it opens.

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nothing to install).
- **Linux:** `aGoldenGIF.AppImage`: allow it to run as a program (`chmod +x`), then start it.

The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your videos are
made into GIFs on your computer and never leave it.

- **Make GIFs from links** (only if you turn it on, and only when you press Grab): yt-dlp downloads that video from its
  site, which sees your IP address as for any download.
- **✨ Claude** (only if you turn it on, add your key, and press Set it up or Caption ideas): Say it sends your words,
  the video's size, the clip's length and the current options; Caption ideas sends one small picture of the frame on
  screen. They go to Anthropic's API with your key. Never the video.
- **Get it / Get the newest** (only when you press it and say yes): asks that tool's GitHub release page
  (api.github.com) for the newest version, then downloads that one file.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (its settings, where the tools you chose are, your Claude API key if you add one), `Files` (your GIFs, unless you pick another folder in Settings → Saving) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenGIF`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys (your Claude API key) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Saving → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

The GIFs you save, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; or your chosen folder); while you work, a temporary folder of its own
(previews, frames, the GIF being made), deleted when the app closes; in its `Settings` folder: its settings
your Claude API key (only if you add one, encrypted), and where the tools you chose with Choose a file… are; tool downloads in
a .downloads folder inside the shared aGolden tools folder (emptied after each one).

## Licences

The tools aren't part of the app: you get them yourself, from their own makers, under their own licences (ffmpeg:
GPL in BtbN's builds; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: its own licence). A tool's licence file is kept
next to it in the app's folder when its download has one.

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself


- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, your Claude API key and the tools you pointed it to. **Files you saved stay** unless you tick the box below.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **GIFs you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenGIF.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenGIF`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenGIF.AppImage`, then `~/aGolden/aGoldenGIF`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
