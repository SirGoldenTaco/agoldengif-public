<!-- source-sha256: fbd7c684af028ec7d00fcc6ea6682f488a21d411165943896c682ac6a57c861d -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenGIF" width="100%"></p>

# aGoldenGIF

Cria GIFs suaves e compactos a partir dos seus vídeos, no seu próprio computador. Para Windows e Linux.

- **Abrir** um vídeo (MP4, MOV, MKV, WebM, AVI…) ou um GIF existente, WebP animado ou APNG (escolha-o, arraste-o para dentro ou cole-o), para aparar, recortar, acelerar, redimensionar ou reduzir. Nada é enviado para lugar nenhum.
- **Aparar e recortar:** o vídeo reproduz com uma barra de aparar (arraste o início e o final, defina-os no quadro atual, avance quadro a quadro) e uma caixa de recorte (Grátis, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Encontrar a repetição** procura onde a parte selecionada se repete, para um GIF sem salto.
- **Criar:** GIF (com **gifski** quando estiver no seu computador, os GIFs com melhor aparência, até 50 fps; caso contrário, com ffmpeg), WebP animado, MP4 (com ou sem som) ou APNG. Opções: taxa de quadros, largura, velocidade (0,25×–4×), normal, reverso ou boomerang, qualidade, um controle deslizante de "arquivo menor", **ajustar para menos de N MB** (ele reduz até caber, por exemplo, 10 MB para o Discord), uma legenda, espelhar, **Repetir infinitamente** (desligado no início: ative para um GIF que se repete), suavizar a emenda de uma repetição e uma **aparência de cor** (preto e branco, sépia, quente, fria, vibrante, desbotada; o vídeo no editor mostra antes de você criar o GIF).
- **Salvar** coloca em C:\Users\<you>\aGolden\aGoldenGIF\Files (ou a pasta que você escolher em Configurações → Salvando). Pressione a pré-visualização de um GIF que você criou para vê-lo maior.
- **Em uma janela de computador larga** (1200 de largura ou mais): sem nenhum vídeo aberto, uma grande área de arrastar e soltar no meio da janela, e o que você criou como uma faixa abaixo dela. Com um vídeo aberto, o vídeo preenche a janela: reproduzir, quadro a quadro, a linha do tempo, aparar, forma de recorte e **Criar GIF** ficam em um painel abaixo, e **Opções** abre todas as outras configurações em um painel acima. Janelas mais estreitas mantêm o layout que tinham.
- **Criar GIFs a partir de links** (opcional, desligado: Configurações → Links, e Internet ligado em Configurações → AI/Internet): uma caixa onde você cola o link de um vídeo (YouTube, Reddit, X, TikTok…), opcionalmente apenas uma parte dele; **yt-dlp** baixa esse vídeo no seu computador. Os termos de alguns sites não permitem download: use apenas onde for permitido. Com Links desligado, um link que você soltar na janela não é baixado: o app diz que Links estão desligados.
- **✨ IA** (opcional, desligado: escolha quem responde em Configurações → AI/Internet, que começa em Desligado, e depois ative **✨ IA** abaixo): **Diga** ("GIF suave abaixo de 10 MB para o Discord") define as opções para você; **Ideias de legenda** sugere legendas para o quadro na tela. Quem responde é sua escolha: **Claude** (sua própria chave, `api.anthropic.com`), **OpenRouter** (sua própria chave, `openrouter.ai`), **Outro serviço** (qualquer endereço e chave compatíveis com OpenAI que você digitar), todos os três apenas com Internet ligada, ou **Neste PC** (Ollama em `127.0.0.1:11434`: nada sai do seu computador). Vários podem ser marcados: cada ✨ então pergunta qual deles responde. Com um serviço pago, você paga a ele, por solicitação.
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Cópias das configurações deste app nos lugares que você escolher: uma pasta (pastas do OneDrive, Google Drive e Dropbox também funcionam), uma chave USB, ou WebDAV / Nextcloud (um endereço que você digita). Suas chaves vão para uma cópia apenas quando você a trava com uma senha (AES-256-GCM).
- **Configurações → Logs:** o app mantém uma lista curta de seus próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB); nada é enviado. **Exportar meus logs** salva uma cópia com seu nome de usuário, o nome deste computador, sua pasta inicial, e com e-mail e endereços de internet e chaves removidos, e mostra antes de você salvar.
- **IA começa em Desligado e Internet começa desligada.** Até que você escolha uma IA em Configurações → AI/Internet, nenhum botão ✨ aparece em lugar nenhum do app e nada é enviado para uma IA. Enquanto a Internet está desligada, nada no app vai para a internet, exceto verificações de atualização (seus próprios interruptores).
- **Nada é ligado no início.** Cada interruptor em Configurações, e cada opção ligar/desligar para o GIF (Repetir infinitamente, Espelhar, Manter o som), começa desligado.

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** altera isso a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Criar"></a><br><b>Criar</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Configurações (tudo desligado, caminhos fictícios)"></a><br><b>Configurações (tudo desligado, caminhos fictícios)</b></td></tr>
</table>

<sub>As capturas de tela são da própria interface do aplicativo, criada a partir deste código (o pequeno rótulo *Web* ao lado do nome é o modo de pré-visualização em que foram capturadas). Os caminhos exibidos são fictícios (`C:\Users\You\…`).</sub>

## Primeiro início

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Iniciar configuração** percorre cada configuração, uma tela de cada vez. Nada muda a menos que você mude; **Pular a configuração inicial** deixa tudo como está, e Configurações → Iniciar configuração → **Executar a configuração inicial novamente** mostra novamente. **Perguntar antes de sair** (Configurações, desligado) faz com que o X e Sair perguntem primeiro.

Em um computador, as etapas são um caminho no topo (clique em qualquer etapa para ir diretamente a ela); cada etapa é um painel com **O que você alterou** e **Desfazer** em cada alteração, ao lado de suas configurações como cartões grandes, com Voltar e Próximo sempre visíveis. Se fechado pela metade, ele abre novamente na mesma etapa. Boas-vindas pode **trazer configurações de outro aplicativo aGolden** neste computador (seu tema, idioma, barra aGoldenHub e alternadores de Janela): desligado no início, mostrado apenas quando outro aplicativo aGolden os salvou, e nada sai do computador.

## As ferramentas

GIFs são criados por ferramentas gratuitas no seu computador. **Configurações → Ferramentas** lista cada uma, se foi encontrada e para que serve:

- **ffmpeg** (necessário): lê o vídeo e cria WebP, MP4 e APNG (e GIFs quando o gifski não está presente).
- **gifski** (opcional): os GIFs com melhor aparência.
- **yt-dlp** (apenas com Criar GIFs a partir de links ativado).
- **ImageMagick** (opcional): apenas para abrir arquivos WebP animados.

Uma ferramenta que não é encontrada tem um botão **Obter** (ffmpeg e ImageMagick: Windows; gifski e yt-dlp: Windows e Linux;
é necessário ter Internet ativado em Configurações → AI/Internet). Apenas quando você o pressiona, e apenas após indicar qual arquivo, o tamanho e de onde, ele baixa o arquivo oficial
daquela ferramenta de seus próprios releases no GitHub: ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) e
[ImageMagick](https://github.com/ImageMagick/ImageMagick). O arquivo é verificado contra o SHA-256 fornecido pelo GitHub para ele
antes de qualquer outra coisa, e então colocado na pasta de ferramentas aGolden compartilhada (ImageMagick: seu próprio instalador abre). Os downloads vão para
uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada (esvaziada após cada um). yt-dlp, uma vez obtido desta forma, também tem **Obter o mais novo** (sites mudam, e
yt-dlp acompanha). No Linux, ffmpeg e ImageMagick são instalados com o comando que a lista mostra (por exemplo
`sudo apt install ffmpeg`). Cada ferramenta também tem um botão **Site**.

Ferramentas obtidas com **Obter** são mantidas em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta obtida em um deles é encontrada pelos outros: obtenha uma vez. O arquivo que você escolheu com **Escolher arquivo…** é verificado primeiro, depois aquela pasta, as pastas de instalação habituais e o PATH.

Já tem uma ferramenta em outro lugar? O aplicativo também a encontra em suas pastas de instalação habituais (versão mais nova primeiro), nas pastas de winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Esquecer minha escolha** desfaz isso). Ele nunca procura nas pastas próprias de outros aplicativos. Quando o ffmpeg está ausente, o aplicativo informa assim que abre.

## Configurações

Todas as alternâncias começam desligadas: Criar GIFs a partir de links, ✨ IA, Minimizar e Fechar para a bandeja do sistema, Iniciar com o Windows (Linux: Iniciar quando eu fizer login), Perguntar antes de sair, Verificar atualizações ao abrir o aplicativo, Instalar imediatamente quando eu pressionar Verificar atualizações e Mostrar a barra do aGoldenHub na parte inferior do aplicativo. O tema segue a configuração de claro ou escuro do seu sistema até que você escolha um. **Configurações → IA/Internet:** **Internet** começa desligado (enquanto está desligado, nada no aplicativo vai para a internet, exceto as verificações de atualização, que têm suas próprias alternâncias; Criar GIFs a partir de links e Obter precisam que esteja ligado) e **Quem responde ✨** começa em **Desligado** (nenhum botão ✨ em lugar nenhum, nada é enviado para uma IA). **Backup** está desligado. Os logs são mantidos apenas neste computador.

- **Em uma janela larga**, cada grupo é um cartão, em 2 ou 3 colunas, com uma busca no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo na parte inferior. **Onde o aplicativo está** mostra o .exe (AppImage) com **Mostrar** e **Mover…** (Iniciar com o Windows e os atalhos o seguem).
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do aplicativo (suas chaves apenas em uma cópia bloqueada com uma senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando está conectada) ou **WebDAV / Nextcloud** (apenas enquanto Internet está ligado), a cada alteração, uma vez por dia ou apenas quando você pressionar. **Bloquear com uma senha** criptografa a cópia (AES-256-GCM, chave a partir da sua senha com scrypt); **Restaurar** mostra primeiro o que uma cópia mudaria e depois a restaura. As cópias são mantidas em `C:\Users\<you>\aGolden\aGoldenGIF\Backups` (Linux `~/aGolden/aGoldenGIF/Backups`) e nos lugares que você escolheu.
- **Logs:** o aplicativo mantém uma lista curta dos próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com os detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, endereços de e-mail e internet, chaves) e a mostra antes de você salvá-la.
- **Texto grande:** o tamanho do texto é o zoom real da janela; texto de 150% e 200% conta como uma janela mais estreita quando o layout é escolhido, a linha do topo permanece uma linha (Verificar atualizações e Configurações se tornam ícones quando necessário) e as janelas pop-up permanecem dentro da janela.
- **Telas de toque:** deslize para a esquerda ou para a direita para mudar de abas.

## Instalação

Baixe o arquivo mais recente de [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (nada a instalar).
- **Linux:** `aGoldenGIF.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

O aplicativo verifica atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou toda vez que é aberto, se você ativar essa opção. Uma nova versão encontrada é instalada apenas quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desligado inicialmente).

O .exe e o AppImage são executados de qualquer pasta em que você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela. **Configurações → Onde o aplicativo está →
Mover…** faz isso por você: ele copia o aplicativo para a pasta que você escolher, Iniciar com o Windows e seus atalhos o seguem, ele
reinicia a partir de lá e o arquivo antigo é excluído.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Seus vídeos são
transformados em GIFs no seu computador e nunca saem dele. **Internet** (Configurações → AI/Internet) começa desligado: enquanto está desligado,
nada no app vai para a online, exceto verificações de atualização (seus próprios interruptores), e as ferramentas que ele inicia (yt-dlp, ffmpeg) são
iniciadas offline.

- **Criar GIFs a partir de links** (apenas se você ativá-lo e a Internet, e apenas quando você pressionar Capturar): o yt-dlp baixa aquele
  vídeo do seu site, que vê seu endereço IP como em qualquer download.
- **✨ AI** (apenas se você escolher quem responde, ativar ✨ AI e pressionar Set it up ou Caption ideas): Say envia suas palavras,
  o tamanho do vídeo, a duração do clipe e as opções atuais; Caption ideas envia uma pequena imagem do quadro na
  tela. Nunca o vídeo. Eles vão para a IA que você escolheu, com sua chave: `api.anthropic.com` (Claude), `openrouter.ai`
  (OpenRouter; modelos gratuitos são executados por provedores que podem reter o que você envia, e o cartão diz isso), o endereço que
  você digitou (Other service), todos os três apenas com Internet ativada, ou em nenhum lugar fora deste computador (On this PC, `127.0.0.1:11434`).
  **Refresh** pede a esse serviço sua lista de modelos.
- **Backup para WebDAV / Nextcloud** (apenas se você adicionar esse local, e apenas enquanto a Internet estiver ativada): a cópia das configurações vai
  para o endereço que você digitou, com o nome de usuário e a senha do app que você forneceu.
- **Obter / Obter o mais novo** (apenas com Internet ativada, quando você pressioná-lo e disser sim): pede à página de lançamentos do GitHub daquela ferramenta
  (api.github.com) pela versão mais nova, e então baixa aquele arquivo.
- **Verificar atualizações:** pede à página de Lançamentos deste repositório pela versão mais nova.
- **Site:** abre o site da ferramenta no seu navegador, apenas quando você clicar nele.
- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros apps públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do app** (desligada no início) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma única pasta da sua própria conta do Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (as configurações dele, onde ficam as ferramentas que você escolheu, suas chaves de IA, se você adicionar alguma, criptografadas, e `logs` com os próprios erros), `Files` (seus GIFs, a menos que você escolha outra pasta em Configurações → Salvando), `Backups` (cópias do Backup neste computador, uma vez que ele crie uma) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenGIF`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** as configurações dele são movidas para cá uma vez de `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Teclas e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a própria proteção do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem um cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez).
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.
- **A IA começa em Desligado e a Internet começa desligada.** Até que você escolha uma IA em Configurações → AI/Internet, nenhum botão ✨ aparece em lugar nenhum do app e nada é enviado para uma IA.

**Configurações → Salvando → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você altera, o app pergunta se deve mover o que já foi salvo: nada é movido de uma pasta que você escolheu (apenas da própria pasta Files dele); qualquer outra coisa nessa pasta permanece, e se não houver nada dele, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** abre a pasta onde ele guarda tudo, e **Onde o app está** mostra o próprio .exe (AppImage), com **Mostrar** e **Mover…**.

## O que ele grava no seu computador

Enquanto o app está em execução, ele verifica, aproximadamente duas vezes por segundo, dois pequenos arquivos de anotação na própria pasta `Configurações`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe seu **Force close** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a anotação e não lê nada dela; ele também exclui uma anotação restante quando inicia. Nada vai para a internet.

Os GIFs que você salva, em C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; ou sua pasta escolhida); enquanto você trabalha, uma pasta temporária própria
(pré-visualizações, quadros, o GIF sendo feito), excluída quando o app fecha; na sua pasta `Configurações`: suas configurações,
suas chaves de IA (apenas se você adicionar alguma, criptografadas), sua lista de erros (`logs\errors.txt`), as escolhas do Backup (`backup.json`), sua aparência
para a configuração inicial de outros apps aGolden (`look.json`: tema, idioma, barra do aGoldenHub e alternadores de Janela), e onde estão as ferramentas
que você escolheu com Escolher arquivo…; as cópias do Backup em `Backups` e nos locais que você escolheu (apenas quando o Backup cria uma); downloads de ferramentas em
uma pasta .downloads dentro da pasta compartilhada de ferramentas aGolden (esvaziada após cada um).

A configuração inicial **trazer configurações de outro app aGolden** lê apenas os arquivos `look.json` dos outros apps aGolden em
`C:\Users\<you>\aGolden` (Linux `~/aGolden`), neste computador.

**Entrada no menu Iniciar:** O Windows recebe uma para o aplicativo na primeira vez que ele mostra um aviso. A cada início, o aplicativo verifica se essa entrada (e uma cópia fixada na barra de tarefas) abre o `.exe` que você guarda, para que o ícone e a entrada continuem funcionando depois de uma atualização. Nada mais no menu Iniciar é alterado.

## Licenças

As ferramentas não fazem parte do aplicativo: você as obtém por conta própria, dos seus próprios criadores, sob suas próprias licenças (ffmpeg:
GPL nas builds da BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: sua própria licença). O arquivo de licença de uma ferramenta é mantido
ao lado dela na pasta do aplicativo quando seu download inclui um.

## Pop-ups e janelas de comando

Todas as perguntas e mensagens são pop-ups próprios do aplicativo, com sua própria aparência. Uma janela de comando só aparece em dois casos, e um pop-up dentro do aplicativo avisa isso antes, explicando o que ele faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar imediatamente quando eu pressionar Verificar atualizações**: o próprio prompt de comando do Windows espera o aplicativo fechar, coloca a nova versão no lugar do antigo .exe, abre o aplicativo novamente e fecha-se) e para **Redefinir o aplicativo** / **Desinstalar** na Zona de Perigo (ele conclui o trabalho depois que o aplicativo tiver fechado).

**Forçar encerramento** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a encerrá-la, uma janela pop-up informará isso e fará a pergunta primeiro. Somente após **Sim** o aplicativo inicia o Windows PowerShell uma vez, sem uma janela, para solicitar ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e encerrar aquela cópia; nada mais é executado. **Não** deixa tudo como está.

Se a janela parar de responder por muito tempo (um GIF grande sendo criado), ela nunca é recarregada automaticamente: após um minuto, uma janela pop-up pergunta **Continuar aguardando** ou **Recarregar** (recarregar faz você perder o GIF em que está trabalhando).

Quando uma atualização dá errado, a tela de atualização indica o que deu errado, com um código para cada etapa, e **Copiar os detalhes** (e
**Salvar como arquivo…**) com seu nome de usuário, o nome do computador, e-mails, chaves e endereços IP ocultos. Nada é enviado.

A pergunta **Sair …?** (exibida quando **Perguntar antes de sair** está ativado) tem uma caixa **Não perguntar novamente**: marcá-la e pressionar **Sair** desliga **Perguntar antes de sair**, e Configurações o religa. Nenhum outro pop-up tem tal caixa; a Zona de perigo e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada release é feita pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada release nomeia o commit e faz link para o build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com a [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 and VirusTotal:** cada release lista o SHA-256 de cada arquivo e vincula seu scan no VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo-o

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles apagam as configurações, suas chaves de IA, o log de erros e as ferramentas para as quais você o apontou. **Os arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, assim como as cópias do Backup (`Backups`, e os locais que você escolheu): exclua-os você mesmo se quiser que desapareçam.

**Do aplicativo:** Configurações → **Danger zone** (vermelho escuro, recolhido até você abri-lo). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e o início com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando está dentro da pasta do aplicativo; caso contrário, exclua-o você mesmo).
  **GIFs que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo é removida apenas se nada restar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenGIF.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenGIF`
(sua pasta `Files` contém o que você salvou, e `Backups` as cópias do Backup: mantenha-os se quiser). Se você ativou *Start with Windows*, desative-o primeiro. As ferramentas obtidas com *Obter* estão em `%LOCALAPPDATA%\aGolden tools` (outros aplicativos aGolden também as usam: exclua apenas se nenhum precisar delas).

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenGIF.AppImage`, depois `~/aGolden/aGoldenGIF`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu cofre de chaves do sistema permanece lá até você removê-la
com o aplicativo de cofre de chaves do seu desktop. As ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## Licença

MIT, veja [LICENSE](LICENSE). As ferramentas gratuitas que utiliza possuem suas próprias licenças (veja acima). Um projeto de hobby, fornecido como está, sem garantia.
