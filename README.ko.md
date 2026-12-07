<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenGIF

비디오에서 부드럽고 용량이 작은 GIF를 컴퓨터에서 직접 제작합니다. Windows 및 Linux용입니다.

- **열기**: 비디오(MP4, MOV, MKV, WebM, AVI…) 또는 기존 GIF, 애니메이션 WebP 또는 APNG(선택, 드래그 앤 드롭 또는 붙여넣기)를 열어 트리밍, 자르기, 속도 조절, 크기 조절 또는 압축합니다. 모든 것은 로컬에서 처리됩니다.
- **트림 및 자르기**: 비디오를 재생하면서 트림 막대(시작 및 끝 지점 드래그, 현재 프레임으로 설정, 프레임 단위로 이동)와 자르기 상자(자유, 1:1, 4:3, 16:9, 9:16, 4:5)를 사용할 수 있습니다. **🔁 반복 구간 찾기**는 선택한 부분이 반복되는 지점을 찾아 점프 없이 GIF를 만듭니다.
- **만들기**: GIF(컴퓨터에 **gifski**가 설치된 경우 가장 보기 좋은 GIF, 최대 50 fps; 그렇지 않은 경우 ffmpeg), 애니메이션 WebP, MP4(소리 포함 또는 제외) 또는 APNG를 제작합니다. 옵션: 프레임 속도, 너비, 속도(0.25×–4×), 일반, 역방향 또는 부메랑, 품질, "파일 크기 줄이기" 슬라이더, **N MB 이하로 맞추기** (예: Discord용 10 MB), 캡션, 미러링, **무한 반복** (기본적으로 꺼짐: 반복 GIF를 만들려면 켜기), 루프 심의 부드럽게 처리.
- **저장**: C:\Users\<you>\aGolden\aGoldenGIF\Files(또는 설정 → 저장에서 선택한 폴더)에 저장합니다.
- **링크에서 GIF 만들기** (선택 사항, 기본적으로 꺼짐: 설정 → 링크): 비디오 링크(YouTube, Reddit, X, TikTok…)를 붙여넣는 상자이며, 필요에 따라 비디오의 일부만 선택할 수 있습니다. **yt-dlp**가 해당 비디오를 컴퓨터에 다운로드합니다. 일부 사이트의 이용 약관은 다운로드를 허용하지 않으므로, 허용된 경우에만 사용하십시오.
- **✨ Claude** (선택 사항, 기본적으로 꺼짐: 설정 → Claude, 본인의 Claude API 키 필요): **말하기** ("Discord용 10MB 이하의 부드러운 GIF")는 옵션을 자동으로 설정하고, **캡션 아이디어**는 화면의 프레임에 대한 캡션을 제안합니다. 요청당 Anthropic에 비용을 지불합니다.
- **AI는 필요할 때까지 보이지 않습니다.** 설정 → **AI 기능 표시**를 끄면 앱 내 어디에도 AI 관련 내용이 표시되지 않고, 모든 AI 설정이 꺼지며, 어떠한 정보도 AI로 전송되지 않습니다.
- **처음에는 모든 기능이 꺼져 있습니다.** 설정의 모든 스위치와 GIF의 모든 켜기/끄기 옵션(무한 반복, 미러링, 소리 유지)은 기본적으로 꺼져 있습니다.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: 영어, 프랑스어, 스페인어, 독일어, 포르투갈어 (브라질), 이탈리아어, 네덜란드어, 폴란드어, 러시아어,
우크라이나어, 터키어, 일본어, 한국어, 간체 중국어 및 번체 중국어. 영어 외의 모든 언어는 로컬 AI 모델로 번역되었으며 이후 확인되었습니다. 몇몇 문장은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 검색 상자가 있는 접을 수 있는 메뉴이며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`web/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="만들기"></a><br><b>만들기</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="설정 (모든 항목 비활성화, 가상 경로)"></a><br><b>설정 (모든 항목 비활성화, 가상 경로)</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만들어진 앱 자체 인터페이스입니다 (이름 옆의 작은 *Web* 레이블은 스크린샷이 촬영된 미리보기 모드입니다). 표시된 경로는 가상 경로(`C:\Users\You\…`)입니다.</sub>

## 첫 실행

처음 실행할 때 (그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 한 번에 한 화면씩 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정 건너뛰기**는 모든 설정을 그대로 두고, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼과 종료 버튼을 누를 때 먼저 확인 창을 띄웁니다.

## 도구

GIF는 컴퓨터의 무료 도구를 사용하여 만들어집니다. **설정 → 도구**에는 각 도구가 있는지 여부와 용도가 나열되어 있습니다.

- **ffmpeg** (필수): 비디오를 읽고 WebP, MP4 및 APNG (gifski가 없는 경우 GIF)를 만듭니다.
- **gifski** (선택 사항): 가장 보기 좋은 GIF를 만듭니다.
- **yt-dlp** (링크에서 GIF 만들기 활성화된 경우에만):
- **ImageMagick** (선택 사항): 애니메이션 WebP 파일을 열기 위해서만 사용합니다.

찾을 수 없는 도구에는 **다운로드** 버튼이 있습니다 (ffmpeg 및 ImageMagick: Windows; gifski 및 yt-dlp: Windows 및 Linux).
버튼을 누르고 파일, 크기 및 출처를 지정하면 해당 도구의 공식 파일을 해당 GitHub 릴리스에서 다운로드합니다. ffmpeg는 [BtbN의 FFmpeg 빌드](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) 및
[ImageMagick](https://github.com/ImageMagick/ImageMagick)에서 다운로드합니다. 파일은 다운로드하기 전에 GitHub에서 제공하는 SHA-256과 비교 확인한 다음 공유 aGolden 도구 폴더에 배치합니다 (ImageMagick: 자체 설치 프로그램이 열립니다). 다운로드는 공유 aGolden 도구 폴더 내의 .downloads 폴더에 저장됩니다 (각 다운로드 후 비워짐). yt-dlp를 이 방법으로 다운로드한 후에는 **최신 버전 다운로드** 버튼이 표시됩니다 (사이트가 변경될 수 있으며 yt-dlp는 이를 따름). Linux에서는 ffmpeg 및 ImageMagick을 목록에 표시된 명령으로 설치할 수 있습니다 (예: `sudo apt install ffmpeg`). 각 도구에는 **웹사이트** 버튼도 있습니다.

**다운로드**를 통해 얻은 도구는 `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`) 폴더에 저장됩니다. 다른 aGolden 앱도 동일한 폴더를 사용하므로 다른 앱에서 다운로드한 도구는 다른 앱에서 찾을 수 있습니다. 한 번 다운로드하면 됩니다. 먼저 해당 폴더, 선택한 파일, 일반 설치 폴더 및 PATH에서 검색합니다.

이미 다른 곳에 도구가 있나요? 앱은 일반 설치 폴더, winget, Chocolatey 및 Scoop 폴더, 그리고 PATH에서도 찾습니다. 또는 **파일 선택…** 버튼을 눌러 직접 지정할 수 있습니다 (이 장치에서만 기억됨; **내 선택 잊기**를 누르면 취소됨). 다른 앱의 폴더는 검색하지 않습니다. ffmpeg가 없는 경우 앱은 시작 시 즉시 알려줍니다.

## Install

[Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases)에서 최신 파일을 다운로드하세요:

- **Windows:** `aGoldenGIF.exe` (설치 불필요).
- **Linux:** `aGoldenGIF.AppImage`: 실행 파일로 허용 (`chmod +x`)한 다음 실행합니다.

이 앱은 업데이트 확인을 요청할 때만 수행합니다 (설정 → 업데이트 확인). 또는 해당 옵션을 켜면 앱을 열 때마다 확인합니다. 새 버전이 발견되면 **업데이트 확인 시 즉시 설치** (설정 → 업데이트, 기본적으로 꺼짐)를 켜지 않는 한 업데이트 버튼을 눌러야만 설치됩니다.

.exe 파일과 AppImage 파일은 어느 폴더에 넣든 실행되며, 언제든지 이동할 수 있습니다. 앱이 데이터를 저장하는 위치는 자체 폴더 ( [저장 위치](#where-it-keeps-things) 참조)이며, 앱 파일 옆에 저장되지 않습니다.

## 인터넷으로 전송하는 내용

자체적으로: 아무것도 전송하지 않습니다. 실행 시 (맞춤법 검사 기능이 꺼진 상태) 인터넷에서 어떤 것도 로드되지 않습니다. 동영상은 컴퓨터에서 GIF로 만들어지며 컴퓨터를 벗어나지 않습니다.

- **링크에서 GIF 만들기** (기능을 켜고 '캡처'를 누를 때만): yt-dlp가 해당 사이트에서 동영상을 다운로드하며, 이는 모든 다운로드와 마찬가지로 IP 주소를 해당 사이트에 노출합니다.
- **✨ Claude** (기능을 켜고, 키를 추가하고, '설정' 또는 '캡션 아이디어'를 누를 때만): 사용자의 텍스트, 동영상 크기, 클립 길이 및 현재 옵션을 전송합니다. '캡션 아이디어'는 화면의 프레임 이미지 한 장을 전송합니다. 이 정보는 사용자의 키와 함께 Anthropic API로 전송됩니다. 동영상 자체는 절대 전송되지 않습니다.
- **다운로드 / 최신 버전 받기** (버튼을 누르고 '예'를 선택할 때만): 해당 도구의 GitHub 릴리스 페이지 (api.github.com)에서 최신 버전을 확인하고 해당 파일 하나를 다운로드합니다.
- **업데이트 확인:** 이 저장소의 릴리스 페이지에서 최신 버전을 확인합니다.
- **웹사이트:** 사용자가 클릭할 때만 브라우저에서 해당 도구의 웹사이트를 엽니다.
- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 링크를 제공합니다. **앱 하단에 aGoldenHub 막대 표시** (기본적으로 꺼짐)는 해당 앱들을 탐색할 수 있는 막대를 추가합니다. 둘 다 일반 링크이며, 클릭할 때까지 어떤 것도 로드되거나 전송되지 않습니다.

## 데이터를 저장하는 위치

- **Windows:** 앱이 저장하는 모든 데이터는 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenGIF`에 있습니다.
  `Settings` (설정, 선택한 도구, Claude API 키(추가한 경우)가 저장됨), `Files` (GIF, 설정 → 저장에서 다른 폴더를 선택하지 않는 한) 및 앱에 보조 프로그램이 필요한 경우 `bin` (시작할 때마다 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음)가 있습니다. 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** 동일하게 `~/aGolden/aGoldenGIF`에 저장됩니다.
- **.exe (또는 AppImage)는 어느 폴더에든 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 업그레이드하는 경우:** 설정이 한 번 `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`)에서 이곳으로 이동됩니다. 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더에 파일이 남아 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키 (Claude API 키)는 암호화되어 저장됩니다:** Windows에서는 계정에 대한 Windows 자체 보호(DPAPI)를 사용하고, Linux에서는 시스템 키링(키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함)을 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

**Settings → Saving → Change…**를 통해 다른 폴더를 선택하고, **Use the default**를 통해 기본 폴더로 돌아갈 수 있습니다. 폴더를 변경하면 앱에서 이미 저장된 데이터를 이동할지 묻습니다. 사용자가 선택한 폴더의 데이터는 이동되지 않으며 (앱 자체의 Files 폴더에서만 이동), 해당 폴더의 다른 데이터는 그대로 유지되고, 앱 자체의 데이터가 없으면 아무것도 묻지 않습니다. Settings → **This app's folder** → **Open**을 통해 앱 자체의 위치를 확인할 수 있습니다. 🚀

## 컴퓨터에 기록되는 내용

앱이 실행되는 동안, 자체 `Settings` 폴더에서 두 개의 작은 메모 파일을 초당 약 두 번씩 확인합니다: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 업데이트, 제거 또는 앱을 닫기 전, 또는 앱의 **강제 종료**를 선택했을 때 (열려 있는 복사본은 정상적으로 종료됨) 남기는 `quit.txt` 파일과, aGoldenHub에서 앱이 이미 열려 있는 상태에서 클릭했을 때 (전면으로 옴) 남기는 `raise.txt` 파일입니다. 앱은 메모를 삭제하고 그 안의 내용을 읽지 않습니다. 시작 시 남은 메모도 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다.

GIF 파일을 저장하는 위치는 C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; 또는 사용자가 선택한 폴더)이며, 작업하는 동안에는 자체 임시 폴더 (미리보기, 프레임, 생성 중인 GIF)를 사용합니다. 이 폴더는 앱이 닫힐 때 삭제됩니다. `Settings` 폴더에는 설정, 추가한 경우 암호화된 Claude API 키, 그리고 "파일 선택…"으로 선택한 도구의 위치가 저장됩니다. 도구 다운로드는 공유 aGolden 도구 폴더 내의 `.downloads` 폴더에 저장되며, 각 다운로드 후 비워집니다.

## Licences

도구들은 앱의 일부가 아닙니다. 사용자는 해당 제작자로부터 자체 라이선스에 따라 직접 구해야 합니다 (ffmpeg: BtbN 빌드에서 GPL; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: 자체 라이선스). 다운로드 시 라이선스 파일이 있는 도구는 앱 폴더 내에 해당 도구 옆에 보관됩니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 자체적인 모양을 가집니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 해당 작업 내용을 알려줍니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 기존 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 스스로 닫습니다), 그리고 위험 구역의 **앱 초기화** / **제거** 시 (앱이 닫힌 후 작업을 완료합니다).

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우, 팝업이 이를 알리고 먼저 확인합니다. **예**를 클릭하면 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청하고 (Windows는 자체 질문을 표시함) 해당 복사본을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (**종료 전 확인**이 켜져 있을 때 표시됨)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소 (`desktop/` 및 `web/`)에 있습니다.
- **GitHub에서 빌드:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))에서 GitHub Actions에 의해 만들어지며, GitHub 자체의 머신(Windows 및 Linux)에서 이루어집니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋 이름을 지정하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드를 기록합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스에는 모든 파일의 SHA-256이 나열되어 있으며, VirusTotal 검사 링크(약 70개의 백신 엔진)가 제공됩니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나, PC에서 (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다. 설정, Claude API 키, 그리고 지정한 도구를 삭제합니다. **저장한 파일은** 아래 확인란을 선택하지 않는 한 유지됩니다.

**앱 내:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누르면 앱이 한 번 더 확인하고 무엇이 삭제되고 무엇이 유지되는지 정확히 보여줍니다. '예'라고 응답해야만 실행됩니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin`, 바로 가기, 그리고 Windows 시작 시 (Linux: 로그인 시) 실행되는 것을 제거한 다음,
  .exe 파일의 위치를 알려줍니다 (앱 폴더 안에 있는 경우에만 삭제되고, 그렇지 않으면 직접 삭제해야 합니다).
  **저장한 GIF는** **저장된 파일도 삭제 (N개 파일, X MB)** (기본적으로 선택 해제됨) 확인란을 선택하지 않는 한 유지됩니다. 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 트레이에서도 닫고 `aGoldenGIF.exe`를 어디에 두었든 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenGIF`
(저장한 파일은 `Files` 폴더에 있습니다. 유지하고 싶다면 보관하세요). *Windows 시작 시 시작*을 켰다면 먼저 끄세요. *가져오기*로 얻은 도구는 `%LOCALAPPDATA%\aGolden tools`에 있습니다 (다른 aGolden 앱도 사용하므로 필요 없는 경우에만 삭제하세요).

**Linux:** 트레이에서도 닫고 `aGoldenGIF.AppImage`를 삭제한 다음 `~/aGolden/aGoldenGIF`를 삭제합니다. *로그인 시 시작*을 켰다면 먼저 끄세요 (또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 삭제할 때까지 유지됩니다. 도구는 `~/.local/share/aGolden tools`에 있습니다.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참고하세요.

## 라이선스

MIT, [LICENSE](LICENSE) 참고. 사용하는 무료 도구는 자체 라이선스를 가지고 있습니다 (위 참조). 보증 없이 제공되는 취미 프로젝트입니다.
