<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Crea GIFs suaves y pequeños a partir de tus videos, en tu propio equipo. Para Windows y Linux.

- **Abrir** un vídeo (MP4, MOV, MKV, WebM, AVI…) o un GIF existente, WebP animado o APNG (seleccionarlo, arrastrarlo o pegarlo), para recortarlo, recortar su encuadre, acelerarlo, redimensionarlo o reducirlo. No se sube nada a ningún lugar.
- **Recortar y recortar el encuadre:** el vídeo se reproduce con una barra de recorte (arrastrar el inicio y el fin, establecerlos en el fotograma actual, avanzar fotograma a fotograma) y una caja de recorte (Gratis, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Encuentra la repetición** busca dónde se repite la parte seleccionada, para un GIF sin salto.
- **Crear:** GIF (con **gifski** si está en tu ordenador, los GIF con mejor aspecto, hasta 50 fps; de lo contrario con ffmpeg), WebP animado, MP4 (con o sin sonido) o APNG. Opciones: tasa de fotogramas, ancho, velocidad (0.25×–4×), normal, inverso o boomerang, calidad, un control deslizante de "archivo más pequeño", **ajustar a menos de N MB** (lo reduce hasta que quepa, p. ej. 10 MB para Discord), una leyenda, espejo, **Repetir infinitamente** (desactivado al principio: actívalo para un GIF que se repita), suavizar la costura de una repetición, y un **aspecto de color** (blanco y negro, sepia, cálido, frío, vívido, desvaído; el vídeo en el editor lo muestra antes de que crees el GIF).
- **Guardar** lo coloca en C:\Users\<tú>\aGolden\aGoldenGIF\Files (o la carpeta que elijas en Ajustes → Guardando). Pulsa la vista previa de un GIF que hayas creado para verlo más grande.
- **En una ventana de ordenador ancha** (1200 de ancho o más): sin ningún vídeo abierto, un área de arrastre grande en el centro de la ventana, y lo que hayas creado como una tira debajo. Con un vídeo abierto, el vídeo llena la ventana: reproducir, fotograma a fotograma, la línea de tiempo, recortar, forma de recorte y **Crear GIF** están en un panel debajo, y **Opciones** abre cada otra configuración en un panel encima. Las ventanas más estrechas mantienen el diseño que tenían.
- **Crear GIF desde enlaces** (opcional, desactivado: Ajustes → Enlaces, e Internet activado en Ajustes → IA/Internet): una caja donde pegas el enlace de un vídeo (YouTube, Reddit, X, TikTok…), opcionalmente solo una parte de él; **yt-dlp** descarga ese vídeo en tu ordenador. Los términos de algunos sitios no permiten la descarga: úsalo solo donde puedas. Con Enlaces desactivado, un enlace que sueltes en la ventana no se descarga: la aplicación indica que Enlaces está desactivado.
- **✨ IA** (opcional, desactivado: elige quién responde en Ajustes → IA/Internet, que empieza en Apagado, y luego activa **✨ IA** debajo): **Dilo** ("GIF suave de menos de 10 MB para Discord") configura las opciones por ti; **Ideas de leyenda** sugiere leyendas para el fotograma en pantalla. Quién responde es tu elección: **Claude** (tu propia clave, `api.anthropic.com`), **OpenRouter** (tu propia clave, `openrouter.ai`), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas), los tres solo con Internet activado, o **En este PC** (Ollama en `127.0.0.1:11434`: nada sale de tu ordenador). Se pueden marcar varios: cada ✨ luego pregunta cuál responde. Con un servicio de pago, le pagas a él, por solicitud.
- **Copia de seguridad (opcional, desactivado):** el icono de guardar junto a Ajustes. Copias de los ajustes de esta aplicación en los lugares que elijas: una carpeta (las carpetas de OneDrive, Google Drive y Dropbox también funcionan), una memoria USB, o WebDAV / Nextcloud (una dirección que escribas). Tus claves van en una copia solo cuando la bloqueas con una contraseña (AES-256-GCM).
- **Ajustes → Registros:** la aplicación mantiene una lista breve de sus propios errores solo en este ordenador (`Settings\logs\errors.txt`, como máximo 512 KB); no se envía nada. **Exportar mis registros** guarda una copia con tu nombre de usuario, el nombre de este ordenador, tu carpeta de inicio, correo electrónico y direcciones de internet y claves eliminadas, y la muestra antes de que la guardes.
- **La IA empieza en Apagado e Internet empieza desactivado.** Hasta que elijas una IA en Ajustes → IA/Internet, ningún botón ✨ aparece en ninguna parte de la aplicación y nada se envía nunca a una IA. Mientras Internet está desactivado, nada en la aplicación se conecta a internet, excepto las comprobaciones de actualización (sus propios interruptores).
- **Nada está activado al principio.** Cada interruptor en Ajustes, y cada opción de activar/desactivar para el GIF (Repetir infinitamente, Espejo, Mantener el sonido), empieza desactivado.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos, excepto el inglés, fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La aplicación se abre en el idioma de tu dispositivo si lo tiene, o en inglés en caso contrario. **Ajustes → Language** lo cambia en cualquier momento: un menú que puedes plegar, con un cuadro de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia aplicación (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Crear"></a><br><b>Crear</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Ajustes (todo desactivado, rutas ficticias)"></a><br><b>Ajustes (todo desactivado, rutas ficticias)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). Las rutas mostradas son ficticias (`C:\Users\You\…`).</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste, una pantalla a la vez. Nada cambia a menos que lo cambies; **Omitir la configuración inicial** deja todo como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** la muestra de nuevo. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

En un ordenador, los pasos son un recorrido a lo largo de la parte superior (haz clic en cualquier paso para ir directamente a él); cada paso es un panel con **Lo que cambiaste** y **Deshacer** en cada cambio, junto a sus ajustes como tarjetas grandes, con Atrás y Siguiente siempre a la vista. Si se cierra a mitad, se vuelve a abrir en el mismo paso. Bienvenida puede **traer ajustes de otra aplicación aGolden** en este ordenador (su tema, idioma, barra aGoldenHub e interruptores de Ventana): desactivado al principio, mostrado solo cuando otra aplicación aGolden los ha guardado, y nada sale del ordenador.

## Las herramientas

Los GIF se crean con herramientas gratuitas en tu equipo. **Ajustes → Herramientas** lista cada una, si se encuentra y para qué sirve:

- **ffmpeg** (necesaria): lee el video y crea WebP, MP4 y APNG (y GIFs cuando gifski no está presente).
- **gifski** (opcional): los GIFs con mejor aspecto.
- **yt-dlp** (solo con Crear GIFs desde enlaces activado).
- **ImageMagick** (opcional): solo para abrir archivos WebP animados.

Una herramienta que no se encuentra tiene un botón **Obtenerlo** (ffmpeg e ImageMagick: Windows; gifski y yt-dlp: Windows y Linux;
necesita Internet activado en Ajustes → IA/Internet). Solo cuando lo presionas, y solo después de indicar qué archivo, su tamaño y de dónde viene, descarga el archivo oficial
de esa herramienta desde sus propias publicaciones de GitHub: ffmpeg de [compilaciones de FFmpeg de BtbN](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) y
[ImageMagick](https://github.com/ImageMagick/ImageMagick). El archivo se verifica contra el SHA-256 que GitHub proporciona para él
antes de cualquier otra cosa, y luego se coloca en la carpeta de herramientas compartida de aGolden (ImageMagick: su propio instalador se abre). Las descargas van a
una carpeta .downloads dentro de la carpeta de herramientas compartida de aGolden (vacía después de cada una). yt-dlp, una vez que lo obtuviste de esta manera, también tiene **Obtener el más reciente** (los sitios cambian, y
yt-dlp se actualiza). En Linux, ffmpeg e ImageMagick se instalan con el comando que muestra la lista (por ejemplo
`sudo apt install ffmpeg`). Cada herramienta también tiene un botón **Su sitio web**.

Las herramientas que obtienes con **Obtenerlo** se guardan en una carpeta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Otras aplicaciones de aGolden usan la misma carpeta, por lo que una herramienta que obtuviste en una de ellas la encuentran las otras: obténla una vez. El archivo que elegiste con **Elegir archivo…** se busca primero, luego esa carpeta, las carpetas de instalación habituales y PATH.

¿Ya tienes una herramienta en otro lugar? La aplicación también la encuentra en sus carpetas de instalación habituales (versión más reciente primero), en las carpetas de winget, Chocolatey y Scoop, y en tu PATH. O presiona **Elegir archivo…** para apuntar a tu copia (recordado solo en este dispositivo; **Olvidar mi elección** lo deshace). Nunca busca en las carpetas propias de otras aplicaciones. Cuando ffmpeg falta, la aplicación lo indica en cuanto se abre.

## Ajustes

Cada interruptor comienza desactivado: Crear GIFs desde enlaces, ✨ IA, Minimizar y Cerrar a la bandeja del sistema, Iniciar con Windows (Linux: Iniciar cuando me conecte), Preguntar antes de salir, Buscar actualizaciones al abrir la aplicación, Instalar de inmediato cuando presione Buscar actualizaciones y Mostrar la barra de aGoldenHub en la parte inferior de la aplicación. El tema sigue la configuración de claro u oscuro de su sistema hasta que elija uno. **Ajustes → IA/Internet:** **Internet** comienza desactivado (mientras está desactivado, nada en la aplicación se conecta a internet, excepto las comprobaciones de actualización, que tienen sus propios interruptores; Crear GIFs desde enlaces y Obtenerlo lo necesitan activado) y **Quién responde ✨** comienza en **Apagado** (sin botón ✨ en ninguna parte, nada se envía nunca a una IA). **Copia de seguridad** está desactivado. Los registros se conservan solo en esta computadora.

- **En una ventana ancha** cada grupo es una tarjeta, en 2 o 3 columnas, con una búsqueda en la parte superior (también encuentra coincidencias cercanas), y Actualizaciones y la Zona de peligro en la parte inferior. **Dónde está la aplicación** muestra el .exe (AppImage) con **Mostrar** y **Mover…** (Iniciar con Windows y los accesos directos lo siguen).
- **Copia de seguridad (opcional, desactivado):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la aplicación (sus claves solo en una copia bloqueada con contraseña) se envía a los lugares que elija: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una llave USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (solo mientras Internet está activado), cada cambio, una vez al día o solo cuando presione. **Bloquear con contraseña** cifra la copia (AES-256-GCM, clave derivada de su contraseña con scrypt); **Restaurar** muestra primero qué cambiaría una copia y luego la recupera. Las copias se conservan en `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) y en los lugares que eligió.
- **Registros:** la aplicación mantiene una lista breve de sus propios errores solo en esta computadora (`Settings\logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Restablecer lo vacía). No se envía nada. **Exportar mis registros** guarda una copia con los detalles personales eliminados primero (su nombre de usuario, el nombre de esta computadora, su carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de guardarla.
- **Texto grande:** el tamaño del texto es el zoom real de la ventana; el texto al 150% y 200% cuenta como una ventana más estrecha al elegir el diseño, la fila superior permanece como una sola fila (Buscar actualizaciones y Ajustes se convierten en iconos cuando es necesario) y las ventanas emergentes permanecen dentro de la ventana.
- **Pantallas táctiles:** deslice a la izquierda o a la derecha para cambiar de pestañas.

## Install

Descarga el archivo más reciente de [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nada que instalar).
- **Linux:** `aGoldenGIF.AppImage`: permítele ejecutarse como programa (`chmod +x`) y luego inícialo.

La aplicación busca actualizaciones solo cuando lo solicitas (Ajustes → Check for updates) o cada vez que se abre si activas esa opción. Una nueva versión que encuentre se instala solo cuando presionas Actualizar, a menos que actives **Install right away when I press Check for updates** (Ajustes → Updates, desactivado al inicio).

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ella. **Ajustes → Where the app is →
Move…** lo hace por ti: copia la aplicación a la carpeta que elijas, Start with Windows y tus accesos directos la siguen,
se reinicia desde allí y el archivo antiguo se elimina.

## Lo que envía por internet

Por sí solo: nada. No se carga nada desde internet al abrirlo (el corrector ortográfico está desactivado). Tus videos se
convierten en GIFs en tu computadora y nunca salen de ella. **Internet** (Ajustes → AI/Internet) empieza desactivado: mientras está
desactivado, nada en la app sale a internet, excepto las comprobaciones de actualización (con sus propios interruptores), y las herramientas que inicia (yt-dlp, ffmpeg) se
inician sin conexión.

- **Make GIFs from links** (solo si lo activas y activas Internet, y solo cuando presionas Capturar): yt-dlp descarga ese
  video de su sitio, que ve tu dirección IP como en cualquier descarga.
- **✨ AI** (solo si eliges quién responde, activas ✨ AI y presionas Set it up o Caption ideas): Say envía tus palabras,
  el tamaño del video, la duración del clip y las opciones actuales; Caption ideas envía una pequeña imagen del cuadro en
  pantalla. Nunca el video. Vayan a la IA que elegiste, con tu clave: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; los modelos gratuitos son ejecutados por proveedores que pueden conservar lo que envías, y la tarjeta lo indica), la dirección que
  escribiste (Other service), las tres solo con Internet activado, o en ninguna parte fuera de esta computadora (On this PC, `127.0.0.1:11434`).
  **Refresh** le pide a ese servicio su lista de modelos.
- **Backup to WebDAV / Nextcloud** (solo si agregas ese lugar, y solo mientras Internet está activado): la copia de los
  ajustes va a la dirección que escribiste, con el nombre de usuario y la contraseña de app que proporcionaste.
- **Obtenerlo / Get the newest** (solo con Internet activado, cuando lo presiones y digas sí): le pide a la página de lanzamientos de GitHub de esa herramienta
  (api.github.com) la versión más reciente, y luego descarga ese archivo.
- **Check for updates:** le pide a la página de Releases de este repositorio la versión más reciente.
- **Su sitio web:** abre el sitio web de la herramienta en tu navegador, solo cuando haces clic en él.
- **The aGoldenHub card and bar** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras apps públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (desactivado al principio) agrega una barra que recorre las apps. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (sus ajustes, dónde están las herramientas que elegiste, tus teclas de IA si agregas alguna, cifradas, y `logs` con sus propios errores), `Files` (tus GIFs, a menos que elijas otra carpeta en Ajustes → Guardando), `Backups` (las copias de Backup en este equipo, una vez que crea una) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenGIF`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo).
- **Las teclas y contraseñas (tus teclas de IA, y las contraseñas de WebDAV y Backup) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la vuelves a ingresar la próxima vez).
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.
- **La IA comienza en Apagado y el Internet comienza desactivado.** Hasta que elijas una IA en Ajustes → AI/Internet, ningún botón ✨ aparece en ninguna parte de la app y nada se envía nunca a una IA.

**Ajustes → Guardando → Cambiar…** elige otra carpeta; **Usar la predeterminada** vuelve atrás. Cuando lo cambies, la app pregunta si se debe mover lo que ya está guardado: nada se mueve desde una carpeta que elegiste (solo desde su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Ajustes → **Carpeta de esta app** → **Abrir** abre la carpeta donde guarda todo, y **Dónde está la app** muestra el .exe (AppImage) en sí, con **Mostrar** y **Mover…**.

## Lo que escribe en tu equipo

Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Ajustes`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Forzar cierre** (la copia abierta luego se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (pasa al frente). La app elimina la nota y no lee nada de ella; también elimina una residual al iniciar. Nada se envía a internet.

Los GIF que guardas, en C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; o la carpeta que elijas); mientras trabajas, una carpeta temporal propia
(vistas previas, fotogramas, el GIF en proceso), eliminada al cerrar la app; en su carpeta `Ajustes`: sus ajustes,
tus claves de IA (solo si agregas alguna, cifradas), su lista de errores (`logs\errors.txt`), las opciones de Backup (`backup.json`), su apariencia
para la configuración inicial de otras apps de aGolden (`look.json`: tema, idioma, barra de aGoldenHub e interruptores de Ventana), y dónde están las herramientas
que elegiste con Elegir archivo…; las copias de Backup en `Backups` y los lugares que elegiste (solo cuando Backup crea una); las descargas de herramientas en
una carpeta .downloads dentro de la carpeta compartida de herramientas de aGolden (vacía después de cada una).

La configuración inicial de **traer ajustes de otra app de aGolden** lee solo los archivos `look.json` de las otras apps de aGolden en
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), en este equipo.

**Entrada del menú Inicio:** Windows recibe una para la aplicación la primera vez que muestra un aviso. En cada inicio la aplicación comprueba que esa entrada (y una copia anclada a la barra de tareas) abra el `.exe` que usted conserva, para que su icono y la entrada sigan funcionando después de una actualización. No se toca nada más del menú Inicio.

## Licencias

Las herramientas no forman parte de la aplicación: las obtienes tú mismo, de sus propios creadores, bajo sus propias licencias (ffmpeg:
GPL en las compilaciones de BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: su propia licencia). El archivo de licencia de una herramienta se conserva
junto a ella en la carpeta de la aplicación cuando su descarga lo incluye.

## Ventanas emergentes y ventanas de comandos

Cada pregunta y mensaje es una ventana emergente propia de la aplicación, con su propio diseño. Una ventana de comandos solo se muestra en dos casos, y una ventana emergente de la aplicación lo indica primero, junto con lo que hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización** o
**Instalar de inmediato al pulsar Buscar actualizaciones**: el símbolo del sistema propio de Windows espera a que la aplicación se cierre, coloca la nueva versión en lugar del antiguo .exe, vuelve a abrir la aplicación y se cierra a sí misma), y para **Restablecer la aplicación** / **Desinstalar**
en la Zona de peligro (finaliza la tarea una vez que la aplicación se ha cerrado).

**Forzar cierre** (ofrecido cuando se abre una segunda copia mientras ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

Si la ventana deja de responder durante mucho tiempo (al crear un GIF grande), nunca se recarga por sí sola: después de un minuto, una
ventana emergente pregunta **Seguir esperando** o **Recargar** (recargar hace perder el GIF en el que estás trabajando).

Cuando una actualización falla, la pantalla de actualización indica qué falló, con un código por paso, y **Copiar los detalles** (y
**Guardar como archivo…**) con tu nombre de usuario, el nombre del equipo, correos electrónicos, claves y direcciones IP en blanco. No se envía nada.

La pregunta **Salir …?** (mostrada cuando **Preguntar antes de salir** está activado) tiene una casilla de **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Ajustes lo vuelve a activar. Ninguna otra ventana emergente tiene tal casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se crea mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 y VirusTotal:** cada versión incluye el SHA-256 de cada archivo y un enlace a su análisis en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan sus ajustes, tus claves de IA, su registro de errores y las herramientas a las que lo apuntaste. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, al igual que las copias de Backup (`Backups`, y los lugares que elegiste): elimínalas tú mismo si quieres que desaparezcan.

**Desde la app:** Ajustes → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué se queda; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), luego te dice
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los GIFs que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenGIF.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenGIF`
(su carpeta `Files` contiene lo que guardaste, y `Backups` las copias de Backup: guárdalas si las quieres). Si activaste *Start with Windows*, desactívalo primero. Las herramientas que obtuviste con *Obtenerlo* están en `%LOCALAPPDATA%\aGolden tools` (otras apps de aGolden las usan también: elimínalas solo si ninguna las necesita).

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenGIF.AppImage`, luego `~/aGolden/aGoldenGIF`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu anillo de claves del sistema permanece allí hasta que la elimines
con la app de anillo de claves de tu escritorio. Las herramientas están en `~/.local/share/aGolden tools`.

## Qué ha cambiado

Ver [CHANGELOG.md](CHANGELOG.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Licencia

MIT, ver [LICENSE](LICENSE). Las herramientas gratuitas que utiliza tienen sus propias licencias (ver arriba). Un proyecto de afición, proporcionado tal cual, sin garantía.
