<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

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
  a caption, mirror, **Loop forever** (off at first: turn it on for a GIF that repeats), smoothing the seam of a loop,
  and a **colour look** (black and white, sepia, warm, cool, vivid, faded; the video in the editor shows it before you
  make the GIF).
- **Save** puts it in C:\Users\<you>\aGolden\aGoldenGIF\Files (or the folder you choose in Settings → Saving). Press the
  preview of a GIF you made to see it bigger.
- **On a wide computer window** (1200 wide or more): with no video open, one big drop area in the middle of the window,
  and what you made as a strip under it. With a video open, the video fills the window: play, frame by frame, the
  timeline, trim, crop shape and **Make GIF** sit in a panel under it, and **Options** opens every other setting in a
  panel above it. Narrower windows keep the layout they had.
- **Make GIFs from links** (optional, off: Settings → Links, and Internet on in Settings → AI/Internet): a box where you
  paste a video's link (YouTube, Reddit, X, TikTok…), optionally only a part of it; **yt-dlp** downloads that video on
  your computer. Some sites' terms don't allow downloading: use it only where you may. With Links off, a link you drop
  on the window is not downloaded: the app says Links are off.
- **✨ AI** (optional, off: pick who answers in Settings → AI/Internet, which starts at Off, then turn on **✨ AI** under
  it): **Say it** ("smooth GIF under 10 MB for Discord") sets the options for you; **Caption ideas** suggests captions
  for the frame on screen. Who answers is your pick: **Claude** (your own key, `api.anthropic.com`), **OpenRouter** (your
  own key, `openrouter.ai`), **Other service** (any OpenAI-compatible address and key you type), all three only with
  Internet on, or **On this PC** (Ollama at `127.0.0.1:11434`: nothing leaves your computer). Several can be ticked: each
  ✨ then asks which one answers. With a paid service you pay it, per request.
- **Backup (optional, off):** the save icon next to Settings. Copies of this app's settings in the places you pick: a
  folder (OneDrive, Google Drive and Dropbox folders work too), a USB key, or WebDAV / Nextcloud (an address you type).
  Your keys go in a copy only when you lock it with a password (AES-256-GCM).
- **Settings → Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at
  most 512 KB); nothing is sent. **Export my logs** saves a copy with your user name, this computer's name, your home
  folder, email and internet addresses and keys taken out, and shows it before you save it.
- **AI starts at Off and Internet starts off.** Until you pick an AI in Settings → AI/Internet, no ✨ button shows
  anywhere in the app and nothing is ever sent to an AI. While Internet is off, nothing in the app goes online except
  update checks (their own switches).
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

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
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

On a computer, the steps are a path across the top (click any step to go straight to it); each step is a panel with **What you changed** and **Undo** on each change, beside its settings as large cards, with Back and Next always in view. Closed halfway, it opens again at the same step. Welcome can **bring settings from another aGolden app** on this computer (its theme, language, aGoldenHub bar and Window switches): off at first, shown only when another aGolden app has saved them, and nothing leaves the computer.

## The tools

GIFs are made by free tools on your computer. **Settings → Tools** lists each one, whether it's found, and what it's for:

- **ffmpeg** (needed): reads the video and makes WebP, MP4 and APNG (and GIFs when gifski isn't there).
- **gifski** (optional): the best-looking GIFs.
- **yt-dlp** (only with Make GIFs from links on).
- **ImageMagick** (optional): only to open animated WebP files.

A tool that isn't found has a **Get it** button (ffmpeg and ImageMagick: Windows; gifski and yt-dlp: Windows and Linux;
it needs Internet on in Settings → AI/Internet). Only when you press it, and only after saying which file, how big, and from where, it downloads that tool's official
file from its own GitHub releases: ffmpeg from [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) and
[ImageMagick](https://github.com/ImageMagick/ImageMagick). The file is checked against the SHA-256 GitHub gives for it
before anything else, then put in the shared aGolden tools folder (ImageMagick: its own installer opens). The downloads go into
a .downloads folder inside the shared aGolden tools folder (emptied after each one). yt-dlp, once you got it this way, also has **Get the newest** (sites change, and
yt-dlp follows). On Linux, ffmpeg and ImageMagick are installed with the command the list shows (for example
`sudo apt install ffmpeg`). Every tool also has an **Its website** button.

Tools you get with **Get it** are kept in one folder, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Other aGolden apps use the same folder, so a tool you got in one of them is found by the others: get it once. The file you chose with **Choose a file…** is looked at first, then that folder, the usual install folders and PATH.

Already have a tool somewhere else? The app also finds it in its usual install folders (newest version first), in the folders of winget, Chocolatey and Scoop, and on your PATH. Or press **Choose a file…** to point at your copy (remembered on this device only; **Forget my choice** undoes it). It never looks in other apps' own folders. When ffmpeg is missing, the app says so as soon as it opens.

## Settings

Every switch starts off: Make GIFs from links, ✨ AI, Minimize and Close to the system tray, Start with Windows (Linux: Start when I sign in), Ask before quitting, Check for updates when the app opens, Install right away when I press Check for updates, and Show the aGoldenHub bar at the bottom of the app. The theme follows your system's light or dark setting until you pick one. **Settings → AI/Internet:** **Internet** starts off (while it's off, nothing in the app goes online except update checks, which have their own switches; Make GIFs from links and Get it need it on) and **Who answers ✨** starts at **Off** (no ✨ button anywhere, nothing ever sent to an AI). **Backup** is off. Logs are kept on this computer only.

- **On a wide window** every group is a card, in 2 or 3 columns, with one search on top (it also finds near matches), and Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…** (Start with Windows and the shortcuts follow it).
- **Backup (optional, off):** the save icon next to Settings. A copy of the app's settings (your keys only in a copy locked with a password) goes to the places you pick: **a folder** (OneDrive, Google Drive or Dropbox folders work too), **a USB key** (copied when it's plugged in) or **WebDAV / Nextcloud** (only while Internet is on), each change, once a day or only when you press. **Lock with a password** encrypts the copy (AES-256-GCM, key from your password with scrypt); **Bring back** shows first what a copy would change, then restores it. Copies are kept in `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) and the places you picked.
- **Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it). Nothing is sent. **Export my logs** saves a copy with personal details taken out first (your user name, this computer's name, your home folder, e-mail and internet addresses, keys) and shows it before you save it.
- **Big text:** text size is the window's real zoom; 150% and 200% text count as a narrower window when the layout is picked, the top row stays one row (Check for updates and Settings become icons when needed), and pop-ups stay inside the window.
- **Touch screens:** swipe left or right to change tabs.

## Install

Download the newest file from [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nothing to install).
- **Linux:** `aGoldenGIF.AppImage`: allow it to run as a program (`chmod +x`), then start it.

The app checks for updates only when you ask (Settings → Check for updates), or each time it opens if you turn that on. A new version it finds is installed only when you press Update, unless you turn on **Install right away when I press Check for updates** (Settings → Updates, off at first).

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it. **Settings → Where the app is →
Move…** does it for you: it copies the app to the folder you pick, Start with Windows and your shortcuts follow it, it
starts again from there and the old file is deleted.

## What it sends over the internet

By itself: nothing. Nothing is loaded from the internet when it opens (the spell checker is off). Your videos are
made into GIFs on your computer and never leave it. **Internet** (Settings → AI/Internet) starts off: while it's off,
nothing in the app goes online except update checks (their own switches), and the tools it starts (yt-dlp, ffmpeg) are
started offline.

- **Make GIFs from links** (only if you turn it and Internet on, and only when you press Grab): yt-dlp downloads that
  video from its site, which sees your IP address as for any download.
- **✨ AI** (only if you pick who answers, turn on ✨ AI, and press Set it up or Caption ideas): Say it sends your words,
  the video's size, the clip's length and the current options; Caption ideas sends one small picture of the frame on
  screen. Never the video. They go to the AI you picked, with your key: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; free models are run by providers that may keep what you send, and the card says so), the address you
  typed (Other service), all three only with Internet on, or nowhere off this computer (On this PC, `127.0.0.1:11434`).
  **Refresh** asks that service for its list of models.
- **Backup to WebDAV / Nextcloud** (only if you add that place, and only while Internet is on): the settings copy goes
  to the address you typed, with the user name and app password you gave.
- **Get it / Get the newest** (only with Internet on, when you press it and say yes): asks that tool's GitHub release page
  (api.github.com) for the newest version, then downloads that one file.
- **Check for updates:** asks this repository's Releases page for the newest version.
- **Its website:** opens the tool's website in your browser, only when you click it.
- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (its settings, where the tools you chose are, your AI keys if you add any, encrypted, and `logs` with its own errors), `Files` (your GIFs, unless you pick another folder in Settings → Saving), `Backups` (Backup's copies on this computer, once it makes one) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenGIF`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.
- **AI starts at Off and Internet starts off.** Until you pick an AI in Settings → AI/Internet, no ✨ button shows anywhere in the app and nothing is ever sent to an AI.

**Settings → Saving → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** opens the folder where it keeps everything, and **Where the app is** shows the .exe (AppImage) itself, with **Show** and **Move…**.

## What it writes on your computer

While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online.

The GIFs you save, in C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; or your chosen folder); while you work, a temporary folder of its own
(previews, frames, the GIF being made), deleted when the app closes; in its `Settings` folder: its settings,
your AI keys (only if you add any, encrypted), its error list (`logs\errors.txt`), Backup's choices (`backup.json`), its look
for other aGolden apps' start setup (`look.json`: theme, language, aGoldenHub bar and Window switches), and where the tools
you chose with Choose a file… are; Backup's copies in `Backups` and the places you picked (only when Backup makes one); tool downloads in
a .downloads folder inside the shared aGolden tools folder (emptied after each one).

The start setup's **bring settings from another aGolden app** reads only the other aGolden apps' `look.json` files in
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), on this computer.

**Start menu entry:** Windows gets one for the app the first time it shows a notice. At each start the app checks that this entry (and a copy pinned to the taskbar) opens the `.exe` you keep, so its icon and the entry still work after an update. Nothing else in the Start menu is touched.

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

If the window stops answering for a long time (a big GIF being made), it is never reloaded by itself: after a minute a
pop-up asks **Keep waiting** or **Reload** (reloading loses the GIF you're working on).

When an update goes wrong, the update screen says what went wrong, with a code per step, and **Copy the details** (and
**Save as a file…**) with your user name, the computer's name, e-mails, keys and IP addresses blanked. Nothing is sent.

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

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, your AI keys, its error log and the tools you pointed it to. **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the places you picked): delete them yourself if you want them gone.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **GIFs you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenGIF.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenGIF`
(its `Files` folder holds what you saved, and `Backups` Backup's copies: keep them if you want them). If you turned on *Start with Windows*, turn it off first. Tools you got with *Get it* are in `%LOCALAPPDATA%\aGolden tools` (other aGolden apps use them too: delete it only if none needs them).

**Linux:** Close it (also from the tray) and delete `aGoldenGIF.AppImage`, then `~/aGolden/aGoldenGIF`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app. Tools are in `~/.local/share/aGolden tools`.

## What changed

See [CHANGELOG.md](CHANGELOG.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## Licence

MIT, see [LICENSE](LICENSE). The free tools it uses have their own licences (see above). A hobby project, provided as is, without warranty.
