<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

비디오를 내 컴퓨터에서 부드럽고 작은 GIF로 변환합니다. Windows와 Linux용입니다.

- **Open** 비디오(MP4, MOV, MKV, WebM, AVI…) 또는 기존 GIF, 애니메이션 WebP 또는 APNG를 선택하여(선택, 드롭, 또는 붙여넣기) 자르기, 크롭, 속도 변경, 크기 조정 또는 축소합니다. 어디에도 업로드되지 않습니다.
- **Trim and crop:** 비디오가 트리밍 바(시작과 끝을 드래그, 현재 프레임에 설정, 프레임 단위 이동)와 크롭 박스(Free, 1:1, 4:3, 16:9, 9:16, 4:5)와 함께 재생됩니다. **🔁 반복 구간 찾기**는 선택된 부분이 반복되는 위치를 찾아 점프 없는 GIF를 만듭니다.
- **Make:** GIF(컴퓨터에 **gifski**가 있으면 가장 잘 보이는 GIF, 최대 50 fps; 없으면 ffmpeg 사용), 애니메이션 WebP, MP4(소리 포함 또는 제외) 또는 APNG. 옵션: 프레임 속도, 너비, 속도(0.25×–4×), 정상, 역방향 또는 부메랑, 품질, "작은 파일" 슬라이더, **fit under N MB**(맞추기까지 축소, 예: Discord용 10 MB), 캡션, 미러, **무한 반복**(처음에는 끔: 반복되는 GIF를 위해 켜기), 루프 이음새 부드럽게 하기, **colour look**(흑백, 세피아, 웜, 쿨, 생생한, 페이드; 편집기에서 비디오가 GIF 만들기 전에 미리보기).
- **Save**는 C:\Users\<you>\aGolden\aGoldenGIF\Files(또는 설정 → 저장 중에서 선택한 폴더)에 저장합니다. 만든 GIF의 미리보기를 눌러 더 크게 보기.
- **On a wide computer window**(너비 1200 이상): 비디오가 열려 있지 않으면 창 중앙에 큰 드롭 영역 하나, 아래에 만든 것 스트립. 비디오가 열려 있으면 비디오가 창을 채우며: 재생, 프레임 단위, 타임라인, 트리밍, 크롭 모양 및 **GIF 만들기**가 아래 패널에, **Options**가 위 패널에 모든 다른 설정을 엽니다. 더 좁은 창은 기존 레이아웃을 유지합니다.
- **Make GIFs from links**(선택 사항, 끔: 설정 → 링크, 그리고 설정 → AI/인터넷에서 인터넷 켜기): 비디오 링크를 붙여넣는 상자(YouTube, Reddit, X, TikTok…), 선택적으로 일부만; **yt-dlp**가 컴퓨터에서 해당 비디오를 다운로드합니다. 일부 사이트의 약관은 다운로드를 허용하지 않습니다: 허용되는 곳에서만 사용하세요. 링크가 꺼져 있으면 창에 드롭한 링크는 다운로드되지 않습니다: 앱은 링크가 꺼져 있다고 표시합니다.
- **✨ AI**(선택 사항, 끔: 설정 → AI/인터넷에서 누가 응답하는지 선택, 처음에는 끔, 그 아래에서 **✨ AI** 켜기): **Say it**("Discord용 10 MB 이하 부드러운 GIF")가 옵션을 설정해 줍니다; **Caption ideas**는 화면의 프레임에 대한 캡션을 제안합니다. 누가 응답하는지는 선택 사항입니다: **Claude**(자체 키, `api.anthropic.com`), **OpenRouter**(자체 키, `openrouter.ai`), **Other service**(입력하는 OpenAI 호환 주소와 키), 세 가지 모두 인터넷 켜진 경우에만, 또는 **On this PC**(`127.0.0.1:11434`의 Ollama: 컴퓨터에서 나가지 않음). 여러 개를 체크할 수 있습니다: 각 ✨는 누가 응답하는지 묻습니다. 유료 서비스의 경우 요청별로 지불합니다.
- **Backup (optional, off):** 설정 옆의 저장 아이콘. 선택한 위치에 이 앱의 설정 복사본: 폴더(OneDrive, Google Drive 및 Dropbox 폴더도 작동), USB 키, 또는 WebDAV / Nextcloud(입력하는 주소). 키는 비밀번호로 잠글 때만 복사본에 포함됩니다(AES-256-GCM).
- **Settings → Logs:** 앱은 이 컴퓨터에서만 자체 오류의 짧은 목록을 유지합니다(`Settings\logs\errors.txt`, 최대 512 KB); 아무것도 전송되지 않습니다. **Export my logs**는 사용자 이름, 이 컴퓨터의 이름, 홈 폴더, 이메일 및 인터넷 주소와 키를 제거한 복사본을 저장하고 저장 전에 표시합니다.
- **AI starts at Off and Internet starts off.** 설정 → AI/인터넷에서 AI를 선택할 때까지 앱 어디에도 ✨ 버튼이 표시되지 않으며 아무것도 AI로 전송되지 않습니다. 인터넷이 꺼져 있으면 업데이트 확인(자체 스위치)을 제외하고 앱의 아무것도 온라인으로 가지 않습니다.
- **Nothing is switched on at first.** 설정의 모든 스위치와 GIF의 모든 켜기/끄기 옵션(무한 반복, Mirror, Keep the sound)은 처음에 꺼져 있습니다.

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. 영어를 제외한 모든 언어는 로컬 AI 모델로 번역된 후
검수되었습니다: 일부 줄은 영어로 남아 있거나 약간 딱딱하게 읽힐 수 있습니다. 수정 제안 환영합니다 (이슈를 열어 주세요).

앱은 기기의 언어가 지원되는 경우 해당 언어로, 그렇지 않은 경우 영어로 열립니다. **설정 → Language**를 통해 언제든지 변경할 수 있습니다: 접을 수 있는 메뉴로, 검색 상자가 있으며 각 언어는 해당 언어의 고유 명칭으로 표시됩니다. 모든 텍스트는 앱 자체(`web/lang/`)에 포함되어 있으며: 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 두뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="만들기"></a><br><b>만들기</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="설정 (모두 끔, 가상의 경로)"></a><br><b>설정 (모두 끔, 가상의 경로)</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만든 앱 자체의 인터페이스입니다(이름 옆의 작은 *Web* 라벨은 캡처가 수행된 미리보기 모드입니다). 표시된 경로는 가상의 것입니다(`C:\Users\You\…`).</sub>

## 첫 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **Start setup**이 모든 설정을 화면별로 하나씩 안내합니다. 변경하지 않는 한 아무것도 바뀌지 않으며, **Skip the start setup**을 선택하면 모든 것이 그대로 유지되고, 설정 → Start setup → **Run the start setup again**을 통해 다시 표시할 수 있습니다. **Ask before quitting**(설정, 끔)은 X와 Quit을 클릭할 때 먼저 확인하도록 합니다.

컴퓨터에서는 단계가 상단에 가로로 배치된 경로이며(어떤 단계든 클릭하면 바로 이동합니다), 각 단계는 변경 사항별로 **What you changed**와 **Undo**가 포함된 패널로, 설정이 큰 카드 형태로 나란히 표시되며 Back과 Next는 항상 보입니다. 중간에 닫으면 같은 단계에서 다시 열립니다. Welcome은 이 컴퓨터의 **다른 aGolden 앱에서 설정 가져오기**를 지원할 수 있습니다(테마, 언어, aGoldenHub 바 및 Window 전환): 처음에는 끔으로 설정되며, 다른 aGolden 앱이 이를 저장한 경우에만 표시되고, 아무것도 컴퓨터를 벗어나지 않습니다.

## 도구

GIF는 컴퓨터의 무료 도구로 만들어집니다. **설정 → 도구** 목록에는 각 도구, 해당 도구가 발견되었는지 여부, 그리고 용도가 표시됩니다:

- **ffmpeg** (필수): 비디오를 읽고 WebP, MP4 및 APNG를 생성합니다 (gifski가 없는 경우 GIF도 생성).
- **gifski** (선택): 가장 좋은 품질의 GIF.
- **yt-dlp** (링크에서 GIF 만들기 켜져 있을 때만).
- **ImageMagick** (선택): 애니메이션 WebP 파일을 여는 용도로만 사용.

발견되지 않은 도구는 **받기** 버튼이 있습니다 (ffmpeg 및 ImageMagick: Windows; gifski 및 yt-dlp: Windows 및 Linux;
설정 → AI/인터넷에서 인터넷 연결이 필요합니다). 버튼을 누른 후에만, 그리고 어떤 파일인지, 크기가 얼마인지, 어디서 가져오는지 확인한 후에만 해당 도구의 공식
파일을 해당 도구의 GitHub 릴리스에서 다운로드합니다: ffmpeg는 [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds)에서,
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) 및
[ImageMagick](https://github.com/ImageMagick/ImageMagick)에서. 파일은 다른 모든 작업 전에 GitHub에서 제공하는 SHA-256 값과 대조하여 확인된 후, 공유 aGolden 도구 폴더에 저장됩니다 (ImageMagick: 자체 설치 프로그램이 실행됨). 다운로드된 파일은
공유 aGolden 도구 폴더 안의 .downloads 폴더에 저장됩니다 (각 다운로드 후 비움). 이 방식으로 설치한 yt-dlp에는 **최신 버전 받기**도 있습니다 (사이트가 변경되고
yt-dlp가 이를 따르기 때문). Linux에서는 ffmpeg와 ImageMagick이 목록에 표시된 명령어로 설치됩니다 (예:
`sudo apt install ffmpeg`). 모든 도구에는 **웹사이트** 버튼도 있습니다.

**받기**로 설치한 도구는 하나의 폴더, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`)에 보관됩니다. 다른 aGolden 앱도 동일한 폴더를 사용하므로, 한 앱에서 설치한 도구는 다른 앱에서도 발견됩니다: 한 번만 설치하면 됩니다. **파일 선택…**으로 선택한 파일은 먼저 확인되고, 그 다음 해당 폴더, 일반적인 설치 폴더 및 PATH가 확인됩니다.

이미 다른 위치에 도구가 있습니까? 앱은 일반적인 설치 폴더(최신 버전 우선), winget, Chocolatey 및 Scoop 폴더, 그리고 PATH에서도 찾습니다. 또는 **파일 선택…**을 눌러 복사본을 지정할 수 있습니다 (이 장치에서만 기억됨; **선택 내용 잊기**로 취소 가능). 다른 앱의 자체 폴더는 절대 검색하지 않습니다. ffmpeg가 없으면, 앱이 열리자마자 이를 알려줍니다.

## 설정

모든 스위치는 기본적으로 꺼져 있습니다: 링크에서 GIF 만들기, ✨ AI, 시스템 트레이로 최소화 및 닫기, Windows 시작 시 실행 (Linux: 로그인 시 시작), 종료 전 확인, 앱 실행 시 업데이트 확인, 업데이트 확인을 누르면 즉시 설치, 앱 하단에 aGoldenHub 바 표시. 테마는 사용자가 직접 선택할 때까지 시스템의 라이트 또는 다크 설정을 따릅니다. **설정 → AI/인터넷:** **인터넷**은 기본적으로 꺼져 있습니다(꺼져 있을 때 업데이트 확인(개별 스위치 보유)을 제외하고 앱 내 어떤 기능도 온라인에 연결되지 않으며, 링크에서 GIF 만들기와 받기는 인터넷이 켜져 있어야 합니다) 그리고 **✨ 응답 대상**은 **끔**으로 시작합니다(어디에도 ✨ 버튼이 없고, AI에 아무것도 전송되지 않습니다). **백업**은 꺼져 있습니다. 로그는 이 컴퓨터에만 저장됩니다.

- **넓은 창에서** 모든 그룹은 2열 또는 3열로 구성된 카드이며, 상단에 검색 기능이 하나 있습니다(유사한 항목도 찾음), 하단에는 업데이트와 위험 구역이 가로로 배치됩니다. **앱 위치**는 .exe(AppImage)를 **보기**와 **이동…** 버튼과 함께 표시합니다(Windows 시작 시 실행 및 단축키는 해당 위치를 따름).
- **백업 (선택 사항, 끔):** 설정 옆의 저장 아이콘. 앱 설정의 복사본(키만 비밀번호로 잠긴 복사본에 포함)을 사용자가 선택한 위치에 저장합니다: **폴더**(OneDrive, Google Drive 또는 Dropbox 폴더도 사용 가능), **USB 키**(연결 시 복사) 또는 **WebDAV / Nextcloud**(인터넷이 켜져 있을 때만), 각 변경 사항마다, 하루에 한 번 또는 사용자가 누를 때만. **비밀번호로 잠금**은 복사본을 암호화합니다(AES-256-GCM, scrypt를 사용하여 비밀번호에서 키 생성); **다시 가져오기**는 먼저 사본이 변경할 내용을 보여 준 다음 복원합니다. 복사본은 `C:\Users\<you>\aGolden\aGoldenGIF\Backups`(Linux `~/aGolden/aGoldenGIF/Backups`)와 사용자가 선택한 위치에 보관됩니다.
- **로그:** 앱은 이 컴퓨터에만 자체 오류의 짧은 목록을 유지합니다(`Settings\logs\errors.txt`, 최대 512 KB, 이전 파일 1개 유지; 초기화 시 비움). 아무것도 전송되지 않습니다. **내 로그 내보내기**는 개인 정보(사용자 이름, 이 컴퓨터 이름, 홈 폴더, 이메일 및 인터넷 주소, 키)를 먼저 제거한 복사본을 저장하고 저장 전에 표시합니다.
- **큰 텍스트:** 텍스트 크기는 창 실제 확대/축소입니다; 레이아웃 선택 시 150% 및 200% 텍스트는 더 좁은 창으로 간주되며, 상단 행은 한 줄로 유지됩니다(필요 시 업데이트 확인과 설정은 아이콘으로 변경됨), 팝업은 창 내부에 유지됩니다.
- **터치 스크린:** 왼쪽 또는 오른쪽으로 스와이프하여 탭을 변경합니다.

## 설치

[Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenGIF.exe` (설치할 필요 없음).
- **Linux:** `aGoldenGIF.AppImage`: 프로그램으로 실행하도록 허용(`chmod +x`)한 후 시작하세요.

앱은 요청할 때만(설정 → 업데이트 확인) 또는 해당 기능을 켜면 열릴 때마다 업데이트를 확인합니다. 발견된 새 버전은 **업데이트** 버튼을 누를 때만 설치되며, **업데이트 확인 시 즉시 설치** (설정 → 업데이트, 초기값: 끔)를 켜지 않는 한 마찬가지입니다.

.exe와 AppImage는 어떤 폴더에 두어도 실행할 수 있으며, 언제든 이동할 수 있습니다: 앱이 유지하는 데이터는
해당 폴더 자체에 저장됩니다(자세한 내용은 [저장 위치](#where-it-keeps-things) 참조), 앱 파일 옆에는 저장되지 않습니다. **설정 → 앱 위치 →
이동…**을 사용하면 자동으로 처리됩니다: 선택한 폴더로 앱을 복사하고, Windows 시작 시 실행 및 단축키가 따라가며,
새 위치에서 다시 시작하고 기존 파일은 삭제됩니다.

## 인터넷으로 전송되는 내용

혼자서: 아무것도 없습니다. 열릴 때 인터넷에서 아무것도 로드되지 않습니다(철자 검사기는 끔 상태입니다). 비디오는 컴퓨터에서 GIF로 변환되며 절대 컴퓨터를 떠나지 않습니다. **인터넷**(설정 → AI/인터넷)은 기본적으로 꺼져 있습니다: 꺼져 있는 동안, 업데이트 확인(각자의 스위치)을 제외하고 앱의 어떤 것도 온라인으로 연결되지 않으며, 앱이 시작하는 도구(yt-dlp, ffmpeg)는 오프라인으로 시작됩니다.

- **링크에서 GIF 만들기** (켜고 인터넷이 켜져 있을 때만, 그리고 추출을 누를 때만): yt-dlp가 해당 사이트에서 그
  비디오를 다운로드하며, 이는 모든 다운로드와 마찬가지로 IP 주소를 확인합니다.
- **✨ AI** (답변할 대상을 선택하고, ✨ AI를 켜고, 설정하기 또는 캡션 아이디어를 누를 때만): 텍스트는 사용자의 단어,
  비디오 크기, 클립 길이 및 현재 옵션을 전송합니다. 캡션 아이디어는 화면에 있는 프레임의 작은 이미지 하나를 전송합니다.
  비디오는 절대 전송되지 않습니다. 선택한 AI로, 사용자의 키와 함께 전송됩니다: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; 무료 모델은 사용자가 전송한 내용을 저장할 수 있는 제공업체에서 실행되며, 카드에 그렇게 명시되어 있음), 사용자가
  입력한 주소 (다른 서비스), 인터넷이 켜져 있을 때만 세 가지 모두, 또는 이 컴퓨터 밖으로 어디에도 전송되지 않음 (이 PC, `127.0.0.1:11434`).
  **새로고침**은 해당 서비스에 모델 목록을 요청합니다.
- **WebDAV / Nextcloud에 백업** (해당 장소를 추가하고, 인터넷이 켜져 있는 동안에만): 설정 복본은 사용자가 입력한 주소로,
  제공한 사용자 이름과 앱 비밀번호와 함께 전송됩니다.
- **받기 / 최신 버전 받기** (인터넷이 켜져 있을 때만, 누르고 확인을 말할 때): 해당 도구의 GitHub 릴리스 페이지
  (api.github.com)에 최신 버전을 요청한 후, 해당 파일 하나를 다운로드합니다.
- **업데이트 확인:** 이 저장소의 릴리스 페이지에 최신 버전을 요청합니다.
- **웹사이트:** 브라우저에서 도구의 웹사이트를 열며, 클릭할 때만 열립니다.
- **aGoldenHub 카드와 바** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 링크와 함께
  표시합니다; **앱 하단에 aGoldenHub 바 표시** (처음에는 끔)는 그것들을 순환하는 바를 추가합니다. 둘 다 단순한 링크입니다:
  하나를 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

## 데이터 보관 위치

- **Windows:** 앱이 유지하는 모든 내용은 Windows 계정 내의 한 폴더, `C:\Users\<you>\aGolden\aGoldenGIF`에 있습니다:
  `Settings` (앱 설정, 선택한 도구의 위치, 추가한 AI 키가 있다면 암호화된 형태로, 자체 오류를 담은 `logs`), `Files` (설정 → 저장 중에서 다른 폴더를 선택하지 않는 한 GIF 파일), `Backups` (백업이 이 컴퓨터에서 한 번 생성된 후의 백업 사본) 그리고 앱이 보조 프로그램이 필요한 경우 `bin` (모든 시작 전에 SHA-256으로 검증; 임시 폴더에서 실행되지 않음). 계정만 열 수 있으므로 공유 PC의 각 계정은 각각 독립적으로 관리됩니다.
- **Linux:** `~/aGolden/aGoldenGIF`에 동일하게 저장됩니다.
- **.exe (또는 AppImage)는 어떤 폴더에나 둘 수 있으며** 언제든 이동할 수 있습니다: 위치에는 의존하지 않습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 넘어오는 경우:** 설정은 `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`)에서 한 번만 여기로 이동됩니다;
  복사본이 확인된 후에만 기존 폴더가 삭제됩니다. 이전 버전이 사용했던 파일 폴더에 여전히 파일이 남아 있다면 계속 사용됩니다 (스스로 이동하지 않음).
- **키와 비밀번호 (AI 키, WebDAV 및 백업 비밀번호)는 암호화되어 저장됩니다:** Windows에서는 계정 보호 기능(DPAPI)을 사용하고, Linux에서는 시스템 키링을 사용합니다 (키링이 없으면: 앱 실행 중에만 유지되므로 다음에 다시 입력해야 함).
  이전 버전이 평문으로 저장한 항목은 처음 읽을 때 암호화됩니다.
- **AI는 끔으로 시작하며 인터넷도 꺼져 있습니다.** 설정 → AI/인터넷에서 AI를 선택할 때까지 앱 어디에도 ✨ 버튼이 표시되지 않으며 AI로 아무것도 전송되지 않습니다.

**설정 → 저장 중 → 변경…**으로 다른 폴더를 선택할 수 있고, **기본값 사용**으로 되돌릴 수 있습니다. 변경 시 이미 저장된 내용을 이동할지 묻습니다: 사용자가 선택한 폴더에서는 아무것도 이동하지 않습니다 (자체 Files 폴더에서만 이동); 해당 폴더의 다른 내용은 그대로 유지되며, 자체 파일이 없으면 묻지 않습니다. 설정 → **이 앱의 폴더** → **열기**는 모든 내용을 저장하는 폴더를 열고, **앱 위치**는 .exe (AppImage) 자체를 표시하며 **표시** 및 **이동…** 옵션이 있습니다.

## 컴퓨터에 기록하는 내용

앱이 실행되는 동안, 앱은 자체 `설정` 폴더 내의 두 개의 작은 메모 파일을 약 2초에 한 번씩 확인합니다. `quit.txt`는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 앱을 업데이트하거나, 제거하거나, 닫기 전에 남기거나, **강제 종료**를 선택할 때 두 번째 앱 복사본이 남기는 파일입니다(이 경우 열려 있는 앱은 정상적인 방식으로 종료됩니다). `raise.txt`는 aGoldenHub에서 이미 열려 있는 앱을 클릭할 때 aGoldenHub가 남기는 파일입니다(앱이 앞으로 올라옵니다). 앱은 메모를 삭제할 뿐 그 내용에서 아무것도 읽지 않으며, 시작 시에도 남은 메모를 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다.

저장하는 GIF는 C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; 또는 사용자가 선택한 폴더)에 저장됩니다. 작업 중에는 앱이 자체 임시 폴더(미리보기, 프레임, 생성 중인 GIF)를 사용하며, 앱이 닫힐 때 삭제됩니다. `설정` 폴더에는: 앱 설정,
사용자의 AI 키(추가한 경우에만, 암호화됨), 오류 목록(`logs\errors.txt`), 백업의 선택 사항(`backup.json`), 다른 aGolden 앱의 시작 설정에 대한 외관
(`look.json`: 테마, 언어, aGoldenHub 바 및 창 전환), 그리고 **파일 선택…**으로 선택한 도구의 위치가 저장됩니다. 백업의 사본은 `Backups` 및 사용자가 선택한 위치에 저장됩니다(백업이 생성할 때만). 도구 다운로드 파일은 공유 aGolden 도구 폴더 내의 .downloads 폴더에 저장되며(각 다운로드 후 비워짐).

시작 설정의 **다른 aGolden 앱에서 설정 가져오기**는 이 컴퓨터의
`C:\Users\<you>\aGolden` (Linux `~/aGolden`)에 있는 다른 aGolden 앱의 `look.json` 파일만 읽습니다.

**시작 메뉴 항목:** 앱이 처음 알림을 표시할 때 Windows에 이 앱의 항목이 하나 만들어집니다. 앱은 시작할 때마다 이 항목(및 작업 표시줄에 고정된 사본)이 보관 중인 `.exe`를 여는지 확인하므로 업데이트 후에도 아이콘과 항목이 제대로 작동합니다. 시작 메뉴의 다른 것은 건드리지 않습니다.

## Licences

도구는 앱의 일부가 아닙니다: 각 도구는 해당 제작자로부터 자체 라이선스에 따라 직접 가져오게 됩니다 (ffmpeg: BtbN 빌드의 경우 GPL; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: 자체 라이선스). 다운로드 시 라이선스 파일이 포함된 경우, 해당 도구의 라이선스 파일은 앱 폴더 내 해당 도구 옆에 보관됩니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업이며, 고유한 스타일로 표시됩니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 이를 알리고 해당 창이 수행하는 작업을 설명합니다: 업데이트가 설치되는 동안(**Update to v…**, **Force update**, 또는 **Install right away when I press Check for updates**: Windows 자체의 명령 프롬프트가 앱이 닫힐 때까지 대기한 후, 기존 .exe 대신 새 버전을 배치하고 앱을 다시 열며 스스로 닫힘)과 Danger zone의 **Reset the app** / **Uninstall** 실행 시(앱이 닫힌 후 작업을 완료).

**Force close**(이미 하나 열려 있는 상태에서 두 번째 사본을 열 때 제안됨): 열려 있는 사본이 관리자로 실행 중이고 Windows가 닫기를 거부하는 경우, 팝업이 이를 알려주고 먼저 확인을 요청합니다. **Yes**를 선택한 후에만 앱이 Windows PowerShell을 창 없이 한 번 실행하여 Windows에 관리자 권한을 요청(Windows가 자체 질문을 표시)하고 해당 사본을 닫습니다; 그 외에는 아무것도 실행되지 않습니다. **No**를 선택하면 모든 것이 그대로 유지됩니다.

창이 오랫동안 응답하지 않는 경우(큰 GIF 생성 중 등), 창은 절대 자동으로 다시 로드되지 않습니다: 1분 후 팝업이 **Keep waiting** 또는 **Reload**(다시 로드하면 작업 중인 GIF가 손실됨)를 묻습니다.

업데이트가 실패하면, 업데이트 화면에 실패 원인을 단계별 코드로 표시하고, **Copy the details**(및 **Save as a file…**)를 제공합니다. 이때 사용자 이름, 컴퓨터 이름, 이메일, 키 및 IP 주소는 비워져 있습니다. 아무것도 전송되지 않습니다.

**Quit …?** 질문(**Ask before quitting**이 켜져 있을 때 표시됨)에는 **Don't ask again** 상자가 있습니다: 이 상자를 체크하고 **Quit**을 누르면 **Ask before quitting**이 꺼지고, 설정에서는 다시 켜집니다. 다른 팝업에는 이러한 상자가 없으며, Danger zone과 파일 이동 또는 삭제 관련 작업은 매번 확인을 요청합니다.

## 직접 확인하기

- **코드:** 앱 실행에 사용되는 모든 코드는 이 저장소(`desktop/` 및 `web/`)에 있습니다.
- **GitHub에서 빌드:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))를 기반으로 GitHub Actions가 GitHub의 자체 머신(Windows 및 Linux)에서 생성합니다. 수동 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드로 링크합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하여:

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 and VirusTotal:** 모든 릴리스에는 각 파일의 SHA-256과 VirusTotal 스캔 링크(약 70개의 안티바이러스 엔진)가 포함되어 있습니다.
- **로그 서버 없음:** 앱에는 로그나 보고서를 전송할 주소가 없습니다.
- **직접 빌드하기:** 저장소를 포크한 후 *Build apps* 워크플로를 실행하거나, PC에서(Node.js 22) 실행하세요:

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화**와 **설치 제거**는 되돌릴 수 없습니다: 설정, AI 키, 오류 로그 및 연결한 도구가 삭제됩니다. 아래 상자를 체크하지 않는 한 **저장한 파일은 유지**되며, 백업의 사본(`Backups` 및 사용자가 선택한 위치)도 유지됩니다: 원하지 않는 경우 직접 삭제하세요.

**앱에서:** 설정 → **위험 구역**(어두운 빨간색, 열기까지 접혀 있음). 버튼을 3회 누르면 앱이
한 번 더 확인하고 정확히 무엇이 삭제되고 무엇이 유지되는지 표시합니다; 사용자가 확인하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **설치 제거**는 `Settings`와 `bin`, 바로가기 및 Windows 시작 시 실행(Linux: 로그인 시)을 제거한 후
  .exe 위치를 알려줍니다(앱 폴더 안에 있을 경우에만 함께 삭제되며, 그렇지 않으면 직접 삭제해야 합니다).
  **저장한 GIF는 유지**되지만, **저장한 파일도 삭제(N개 파일, X MB)**를 체크하는 경우 제외(처음에는 체크되지 않음).
  사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 남아 있지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 닫기(트레이에서도)하고 `aGoldenGIF.exe`를 배치한 위치에서 삭제한 후 `C:\Users\<you>\aGolden\aGoldenGIF`를
삭제합니다(그 안의 `Files` 폴더에는 저장한 내용이, `Backups`에는 백업의 사본이 있습니다: 원하면 유지하세요). *Windows 시작 시 실행*을 켰다면 먼저 끄세요. *받기*로 받은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다(다른 aGolden 앱도 이를 사용하므로: 아무 앱도 사용하지 않을 경우에만 삭제하세요).

**Linux:** 닫기(트레이에서도)하고 `aGoldenGIF.AppImage`를 삭제한 후 `~/aGolden/aGoldenGIF`를
삭제합니다. *로그인 시 실행*을 켰다면 먼저 끄세요(또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱의 키링 앱으로
제거할 때까지 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 라이선스

MIT, [LICENSE](LICENSE) 참조. 사용하는 무료 도구들은 각각 자체 라이선스가 있습니다(위 참조). 취미 프로젝트로, 있는 그대로 제공되며 보증이 없습니다.
