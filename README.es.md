<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenGIF

Crea GIFs fluidos y pequeños a partir de tus vídeos, en tu propio ordenador. Para Windows y Linux.

- **Abrir** un vídeo (MP4, MOV, MKV, WebM, AVI…) o un GIF, WebP animado o APNG existente (elige, arrástralo o pégalo) para recortar, recortar, acelerar, cambiar el tamaño o reducirlo. Nada se sube a ninguna parte.
- **Recortar y recortar:** el vídeo se reproduce con una barra de recorte (arrastra el inicio y el final, configúralos en el fotograma actual, avanza fotograma a fotograma) y un cuadro de recorte (Libre, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Encuentra el bucle** busca dónde se repite la parte seleccionada, para un GIF sin saltos.
- **Crear:** GIF (con **gifski** cuando esté en tu ordenador, los GIFs de mejor aspecto, hasta 50 fps; de lo contrario con ffmpeg), WebP animado, MP4 (con o sin sonido) o APNG. Opciones: velocidad de fotogramas, ancho, velocidad (0.25×–4×), normal, inverso o bumerán, calidad, un control deslizante de "archivo más pequeño", **ajustar a N MB** (lo reduce hasta que encaje, por ejemplo, 10 MB para Discord), un título, espejo, **Bucle infinito** (desactivado al principio: actívalo para un GIF que se repita), suavizar la unión de un bucle.
- **Guardar** lo coloca en C:\Users\<you>\aGolden\aGoldenGIF\Files (o la carpeta que elijas en Configuración → Guardar).
- **Crear GIFs a partir de enlaces** (opcional, desactivado: Configuración → Enlaces): una caja donde pegas el enlace de un vídeo (YouTube, Reddit, X, TikTok…), opcionalmente solo una parte de él; **yt-dlp** descarga ese vídeo en tu ordenador. Las condiciones de algunos sitios no permiten la descarga: úsalo solo donde puedas.
- **✨ Claude** (opcional, desactivado: Configuración → Claude, con tu propia clave API de Claude): **Dilo** ("GIF fluido de menos de 10 MB para Discord") establece las opciones por ti; **Ideas para el título** sugiere títulos para el fotograma en pantalla. Pagas a Anthropic por ello, por solicitud.
- **La IA permanece fuera de la vista hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA aparece en ninguna parte de la aplicación, todas las configuraciones de IA están desactivadas y nada se envía nunca a una IA.
- **Nada está activado al principio.** Cada interruptor en Configuración, y cada opción de encendido/apagado para el GIF (Bucle infinito, Espejo, Mantener el sonido), comienza desactivado.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en
cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Cada texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Crear"></a><br><b>Crear</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ajustes (todo desactivado, rutas inventadas)"></a><br><b>Ajustes (todo desactivado, rutas inventadas)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son inventadas (`C:\Users\You\…`).</sub>

## Primera ejecución

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de inicio** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de inicio** deja todo como está, y Configuración → Asistente de inicio → **Ejecutar el asistente de inicio de nuevo** lo muestra de nuevo. **Preguntar antes de salir** (Configuración, desactivado) hace que el botón de cerrar y Salir pregunten primero.

## Las herramientas

Los GIFs se crean con herramientas gratuitas en tu computadora. **Settings → Tools** lista cada una, si se encontró y para qué sirve:

- **ffmpeg** (necesario): lee el video y crea WebP, MP4 y APNG (y GIFs cuando gifski no está presente).
- **gifski** (opcional): los GIFs de mejor calidad.
- **yt-dlp** (solo con Hacer GIFs desde enlaces activado).
- **ImageMagick** (opcional): solo para abrir archivos WebP animados.

Una herramienta que no se encuentra tiene un botón **Obtenerla** (ffmpeg e ImageMagick: Windows; gifski y yt-dlp: Windows y Linux).
Solo cuando lo presionas, y solo después de indicar qué archivo, qué tamaño y de dónde, descarga el archivo oficial de esa herramienta desde sus propias versiones de GitHub: ffmpeg desde [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) y
[ImageMagick](https://github.com/ImageMagick/ImageMagick). El archivo se verifica con el SHA-256 que GitHub proporciona para él
antes de cualquier otra cosa, y luego se coloca en la carpeta de herramientas de aGolden compartida (ImageMagick: su propio instalador se abre). Las descargas van a una carpeta .downloads dentro de la carpeta de herramientas de aGolden compartida (vaciada después de cada una). yt-dlp, una vez que lo obtienes de esta manera, también tiene **Obtener la más reciente** (los sitios cambian y yt-dlp los sigue). En Linux, ffmpeg e ImageMagick se instalan con el comando que muestra la lista (por ejemplo,
`sudo apt install ffmpeg`). Cada herramienta también tiene un botón **Su sitio web**.

Las herramientas que obtienes con **Obtenerla** se guardan en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones de aGolden usan la misma carpeta, por lo que una herramienta que obtuviste en una de ellas es encontrada por las otras: obténla una vez. Se busca primero en ella, luego en el archivo que elegiste, las carpetas de instalación habituales y PATH.

¿Ya tienes una herramienta en otro lugar? La aplicación también la encuentra en sus carpetas de instalación habituales (la versión más reciente primero), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O presiona **Elegir archivo…** para apuntar a tu copia (recordada solo en este dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras aplicaciones. Cuando falta ffmpeg, la aplicación lo indica tan pronto como se abre.

## Install

Descarga el archivo más reciente desde [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (no requiere instalación).
- **Linux:** `aGoldenGIF.AppImage`: permite que se ejecute como un programa (`chmod +x`), luego inícialo.

La app solo comprueba si hay actualizaciones cuando se lo pides (Configuración → Buscar actualizaciones), o cada vez que se abre si activas esa opción. Una nueva versión que encuentre solo se instala cuando presionas Actualizar, a menos que actives **Instalar inmediatamente cuando presione Buscar actualizaciones** (Configuración → Actualizaciones, desactivado por defecto).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los pongas, y puedes moverlos en cualquier momento: lo que la app guarda está en su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca al lado.

## Lo que envía a través de internet

Por sí solo: nada. Nada se carga de internet cuando se abre (el corrector ortográfico está desactivado). Tus videos se
convierten en GIFs en tu computadora y nunca la abandonan.

- **Crear GIFs a partir de enlaces** (solo si lo activas, y solo cuando presionas Obtener): yt-dlp descarga ese video de su
  sitio, que ve tu dirección IP como cualquier descarga.
- **✨ Claude** (solo si lo activas, agregas tu clave y presionas Configurar o Ideas para el título): Dice que envía tus palabras,
  el tamaño del video, la duración del clip y las opciones actuales; Ideas para el título envía una pequeña imagen del fotograma en
  pantalla. Van a la API de Anthropic con tu clave. Nunca el video.
- **Obtener / Obtener la versión más reciente** (solo cuando lo presionas y dices que sí): pregunta a la página de lanzamientos de GitHub de esa herramienta
  (api.github.com) por la versión más reciente, y luego descarga ese archivo.
- **Buscar actualizaciones:** pregunta a la página de Lanzamientos de este repositorio por la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando haces clic en él.
- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada por defecto) agrega una barra que recorre todas ellas. Ambos son
  simples enlaces: nada se carga ni se envía hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que guarda la app está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (su configuración, donde están las herramientas que elegiste, tu clave API de Claude si añades una), `Files` (tus GIFs, a menos que elijas otra carpeta en Settings → Saving) y, si la app necesita un programa auxiliar, `bin` (comprobado con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenGIF`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que usaba una versión anterior y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, por lo que tendrás que volver a introducirla la próxima vez).
  Una clave de una versión anterior que se guardaba en texto plano se encripta la primera vez que se lee.

**Settings → Saving → Change…** elige otra carpeta; **Use the default** vuelve a la predeterminada. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve de una carpeta que hayas elegido (solo de su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** → **Open** muestra dónde está la propia app.

## Lo que escribe en tu computadora

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzadamente** (la copia abierta entonces se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (se abre en primer plano). La app borra la nota y no lee nada de ella; también borra uno sobrante al iniciarse. Nada se envía en línea.

Los GIFs que guardas, en C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; o la carpeta que hayas elegido); mientras trabajas, una carpeta temporal propia
(previsualizaciones, fotogramas, el GIF que se está creando), borrada cuando la app se cierra; en su carpeta `Settings`: su configuración,
tu clave API de Claude (solo si agregas una, encriptada), y dónde están las herramientas que elegiste con Elegir archivo…; descargas de herramientas en
una carpeta .downloads dentro de la carpeta de herramientas aGolden compartida (vaciada después de cada una).

## Licencias

Las herramientas no forman parte de la app: las obtienes tú mismo, de sus creadores, bajo sus propias licencias (ffmpeg: GPL en las compilaciones de BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: su propia licencia). El archivo de licencia de una herramienta se guarda junto a ella en la carpeta de la app cuando su descarga lo incluye.

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el propio indicador de comandos de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir de…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobarlo por ti mismo

- **El código:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminándolo

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran su configuración, tu clave API de Claude y las herramientas que le hayas indicado. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, bórralo tú mismo).
  **Los GIFs que guardaste permanecen**, a menos que marques **También borrar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste tú siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenGIF.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenGIF`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero. Las herramientas que obtuviste con *Obtenerlo* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden también las usan: bórrala solo si ninguna las necesita).

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenGIF.AppImage`, luego `~/aGolden/aGoldenGIF`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la app de llavero de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## ¿Qué cambió

Consulta [CHANGELOG.md](CHANGELOG.md).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto personal, proporcionado tal cual, sin garantía.
