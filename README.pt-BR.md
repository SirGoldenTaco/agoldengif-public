<!-- source-sha256: 38fd0cc7293b5d43c03a35c154da6eda6010a14b6beb987ad0166d98037db426 -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenGIF

Cria GIFs suaves e pequenos a partir de seus vídeos, no seu próprio computador. Para Windows e Linux.

- **Abrir** um vídeo (MP4, MOV, MKV, WebM, AVI…) ou um GIF, WebP animado ou APNG existente (escolha, arraste ou cole), para aparar, cortar, acelerar, redimensionar ou reduzir o tamanho. Nada é enviado para lugar nenhum.
- **Aparar e cortar:** o vídeo é reproduzido com uma barra de corte (arraste o início e o fim, defina-os no quadro atual, avance quadro a quadro) e uma caixa de corte (Livre, 1:1, 4:3, 16:9, 9:16, 4:5). **🔁 Encontre o loop** procura onde a parte selecionada se repete, para um GIF sem saltos.
- **Criar:** GIF (com **gifski** quando estiver no seu computador, os GIFs com melhor aparência, até 50 fps; caso contrário, com ffmpeg), WebP animado, MP4 (com ou sem som) ou APNG. Opções: taxa de quadros, largura, velocidade (0,25×–4×), normal, reverso ou bumerangue, qualidade, um controle deslizante de "arquivo menor", **ajustar para N MB** (ele o reduz até que caiba, por exemplo, 10 MB para Discord), uma legenda, espelhar, **Repetir para sempre** (desligado por padrão: ative-o para um GIF que se repete), suavizando a emenda de um loop.
- **Salvar** coloca-o em C:\Users\<você>\aGolden\aGoldenGIF\Files (ou a pasta que você escolher em Configurações → Salvando).
- **Criar GIFs a partir de links** (opcional, desligado: Configurações → Links): uma caixa onde você cola o link de um vídeo (YouTube, Reddit, X, TikTok…), opcionalmente apenas uma parte dele; **yt-dlp** baixa esse vídeo no seu computador. Os termos de alguns sites não permitem o download: use-o apenas onde for permitido.
- **✨ Claude** (opcional, desligado: Configurações → Claude, com sua própria chave de API Claude): **Diga isso** ("GIF suave com menos de 10 MB para Discord") define as opções para você; **Ideias de legenda** sugere legendas para o quadro na tela. Você paga à Anthropic por isso, por solicitação.
- **A IA permanece fora de vista até que você queira.** Configurações → **Mostrar recursos de IA** começa desligado: até que você o ative, nada sobre IA aparece em lugar nenhum no aplicativo, todas as configurações de IA estão desligadas e nada é enviado para uma IA.
- **Nada é ligado por padrão.** Cada interruptor em Configurações e cada opção de ligar/desligar para o GIF (Repetir para sempre, Espelhar, Manter o som) começa desligado.

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então
verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a
qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/gif-make-dark.png"><img src="docs/screenshots/gif-make-dark.png" width="420" alt="Make"></a><br><b>Make</b></td><td align="center" valign="top"><a href="docs/screenshots/gif-settings-dark.png"><img src="docs/screenshots/gif-settings-dark.png" width="420" alt="Configurações (tudo desligado, caminhos inventados)"></a><br><b>Configurações (tudo desligado, caminhos inventados)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo, criadas a partir deste código (o pequeno rótulo *Web* ao lado do nome indica o modo de visualização em que foram tiradas). Os caminhos mostrados são inventados (`C:\Users\You\…`).</sub>

## Primeira inicialização

Na primeira vez que você abrir o app (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## As ferramentas

GIFs são criados por ferramentas gratuitas no seu computador. **Configurações → Ferramentas** lista cada uma, se foi encontrada e para que serve:

- **ffmpeg** (necessário): lê o vídeo e cria WebP, MP4 e APNG (e GIFs quando gifski não estiver presente).
- **gifski** (opcional): GIFs com a melhor aparência.
- **yt-dlp** (somente com Criar GIFs a partir de links ativado).
- **ImageMagick** (opcional): apenas para abrir arquivos WebP animados.

Uma ferramenta que não foi encontrada tem um botão **Obter** (ffmpeg e ImageMagick: Windows; gifski e yt-dlp: Windows e Linux).
Só quando você o pressiona, e somente após indicar qual arquivo, o tamanho e de onde, ele baixa o arquivo oficial dessa ferramenta de seus próprios lançamentos no GitHub: ffmpeg de [BtbN's FFmpeg builds](https://github.com/BtbN/FFmpeg-Builds),
[gifski](https://github.com/ImageOptim/gifski), [yt-dlp](https://github.com/yt-dlp/yt-dlp) e
[ImageMagick](https://github.com/ImageMagick/ImageMagick). O arquivo é verificado com o SHA-256 fornecido pelo GitHub antes de qualquer outra coisa, e então colocado na pasta de ferramentas aGolden compartilhada (ImageMagick: seu instalador é aberto). Os downloads vão para uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada (esvaziada após cada um). yt-dlp, depois de obtido desta forma, também tem **Obter a versão mais recente** (sites mudam, e yt-dlp acompanha). No Linux, ffmpeg e ImageMagick são instalados com o comando que a lista mostra (por exemplo, `sudo apt install ffmpeg`). Cada ferramenta também tem um botão **Seu site**.

Ferramentas que você obtém com **Obter** são mantidas em uma pasta, `%LOCALAPPDATA%\aGolden tools` (Linux: `~/.local/share/aGolden tools`). Outros aplicativos aGolden usam a mesma pasta, então uma ferramenta que você obteve em um deles é encontrada pelos outros: obtenha-a apenas uma vez. É procurado primeiro, depois o arquivo que você escolheu, as pastas de instalação usuais e o PATH.

Já tem uma ferramenta em outro lugar? O aplicativo também a encontra em suas pastas de instalação usuais (versão mais recente primeiro), nas pastas do winget, Chocolatey e Scoop, e no seu PATH. Ou pressione **Escolher arquivo…** para apontar para sua cópia (lembrado apenas neste dispositivo; **Desfazer minha escolha** desfaz isso). Ele nunca procura nas pastas de outros aplicativos. Quando o ffmpeg está faltando, o aplicativo informa isso assim que é aberto.

## Install

Baixe o arquivo mais recente em [Releases](https://github.com/SirGoldenTaco/agoldengif-public/releases):

- **Windows:** `aGoldenGIF.exe` (não requer instalação).
- **Linux:** `aGoldenGIF.AppImage`: permita que ele seja executado como um programa (`chmod +x`), então inicie-o.

O app verifica atualizações apenas quando você solicita (Configurações → Verificar atualizações), ou a cada vez que ele é aberto se você ativar essa opção. Uma nova versão encontrada é instalada somente quando você pressiona Atualizar, a menos que você ative **Instalar imediatamente quando eu pressionar Verificar atualizações** (Configurações → Atualizações, desativado por padrão).

O .exe e o AppImage são executados de qualquer pasta que você os coloque, e você pode movê-los a qualquer momento: o que o app armazena fica em sua própria pasta (veja [Where it keeps things](#where-it-keeps-things)), nunca ao lado dele.

## O que ele envia pela internet

Por si só: nada. Nada é carregado da internet quando ele abre (o corretor ortográfico está desligado). Seus vídeos são
transformados em GIFs no seu computador e nunca o deixam.

- **Criar GIFs a partir de links** (apenas se você ativar e pressionar Capturar): yt-dlp baixa esse vídeo do site, que vê seu endereço IP como qualquer download.
- **✨ Claude** (apenas se você ativar, adicionar sua chave e pressionar Configurar ou Ideias de legenda): Diz que envia suas palavras,
  o tamanho do vídeo, a duração do clipe e as opções atuais; Ideias de legenda envia uma pequena imagem do quadro na
  tela. Eles vão para a API da Anthropic com sua chave. Nunca o vídeo.
- **Obter / Obter o mais recente** (apenas quando você pressiona e diz sim): pergunta à página de lançamentos do GitHub dessa ferramenta
  (api.github.com) pela versão mais recente, então baixa esse arquivo.
- **Verificar atualizações:** pergunta à página de Lançamentos deste repositório pela versão mais recente.
- **Seu site:** abre o site da ferramenta no seu navegador, apenas quando você clica nele.
- **O card e a barra aGoldenHub** (Configurações → aGoldenHub): o card mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda está em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenGIF`:
  `Settings` (suas configurações, onde as ferramentas escolhidas estão, sua chave de API do Claude se você adicionar uma), `Files` (seus GIFs, a menos que você escolha outra pasta em Configurações → Salvando) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenGIF`.
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenGIF` (Linux `~/.config/aGoldenGIF`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave de API do Claude) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  anel de chaves do sistema (sem um anel de chaves: apenas enquanto o app está em execução, então você a insere novamente na próxima vez).
  Uma chave de uma versão anterior mantida em texto simples é criptografada na primeira vez que é lida.

**Configurações → Salvando → Alterar…** escolhe outra pasta; **Usar o padrão** retorna. Quando você a altera, o app pergunta se deve mover o que já foi salvo: nada é movido de uma pasta que você escolheu (apenas de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada de sua própria, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que é escrito no seu computador

Enquanto o app está rodando, ele verifica aproximadamente duas vezes por segundo por dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe **Forçar fechamento** (a cópia aberta então fecha da maneira normal), e `raise.txt`, deixado por aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online.

Os GIFs que você salva, em C:\Users\<you>\aGolden\aGoldenGIF\Files (Linux: ~/aGolden/aGoldenGIF/Files; ou sua pasta escolhida); enquanto você trabalha, uma pasta temporária própria
(pré-visualizações, frames, o GIF sendo criado), excluída quando o app fecha; em sua pasta `Settings`: suas configurações,
sua chave de API Claude (apenas se você adicionar uma, criptografada) e onde as ferramentas que você escolheu com Escolher um arquivo… estão; downloads de ferramentas em
uma pasta .downloads dentro da pasta de ferramentas aGolden compartilhada (esvaziada após cada um).

## Licenças

As ferramentas não fazem parte do aplicativo: você as obtém por conta própria, de seus respectivos criadores, sob suas respectivas licenças (ffmpeg: GPL nas compilações do BtbN; gifski: AGPL-3.0; yt-dlp: Unlicense; ImageMagick: sua própria licença). O arquivo de licença de uma ferramenta é mantido ao lado dela na pasta do aplicativo quando o download incluir um.

## Pop-ups e janelas de comando

Toda pergunta e mensagem é uma pop-up própria do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e uma pop-up interna avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows aguarda o fechamento do app, coloca a nova versão no lugar do .exe antigo, abre o app novamente e se fecha), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app for fechado).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, uma pop-up informa e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (exibida quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhuma outra pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/`).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub (Windows e Linux); nada é enviado manualmente. Cada lançamento nomeia o commit e vincula à construção exata.
- **Declarações assinadas:** o GitHub assina um registro de qual construção gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenGIF.exe -R SirGoldenTaco/agoldengif-public
  gh attestation verify aGoldenGIF.AppImage -R SirGoldenTaco/agoldengif-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a análise do VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem suas configurações, sua chave de API Claude e as ferramentas que você apontou para ele. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que permanece; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e ao iniciar com o Windows (Linux: no login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **GIFs que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcado por padrão). Uma pasta que
  você escolheu permanece sempre. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenGIF.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenGIF`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro. Ferramentas que você obteve com *Obtenha-o* estão em `%LOCALAPPDATA%\aGolden tools` (outros apps aGolden também os usam: exclua-o apenas se nenhum precisar deles).

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenGIF.AppImage`, então `~/aGolden/aGoldenGIF`. Se você ativou *Iniciar quando eu fizer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida no seu gerenciador de chaves do sistema permanece lá até que você a remova
com o app de gerenciamento de chaves da sua área de trabalho. Ferramentas estão em `~/.local/share/aGolden tools`.

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md).

## Licença

MIT, veja [LICENSE](LICENSE). As ferramentas gratuitas que ele usa têm suas próprias licenças (veja acima). Um projeto hobby, fornecido como está, sem garantia.
