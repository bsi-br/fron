# FronBot
Assistente de IA da BSI para empresas
FronBot é um ambiente de trabalho para desktop que prioriza o uso local e mantém agentes de IA persistentes. Ele é compatível com o [Codex App Server](https://learn.chatgpt.com/docs/app-server) local e o [Claude Code](https://code.claude.com/docs/en/overview), além do [Grok CLI](https://docs.x.ai/build/overview), OpenCode, Gemini, [Cursor CLI](https://cursor.com/cli), [Cline CLI](https://cline.bot/cli), [Kimi Code CLI](https://github.com/MoonshotAI/kimi-cli), [Devin CLI](https://cli.devin.ai), [GitHub Copilot CLI](https://github.com/github/copilot-cli), [Mistral Vibe](https://github.com/mistralai/mistral-vibe) e [Hermes Agent](https://hermes-agent.nousresearch.com) por meio do ACP. Cada agente tem seu próprio espaço de trabalho e conversa. O aplicativo também oferece filas locais, transferência de arquivos, navegador integrado e mensagens entre agentes.

O FronBot está em processo de migração. Os destinos de instalação e atualização ainda usam o repositório BsiBot até que a migração seja concluída.

> [!WARNING]
> Os agentes usam `danger-full-access` e `approvalPolicy: never`. Depois do consentimento explícito na primeira inicialização, eles podem ler e alterar arquivos,
> executar comandos, usar a rede e controlar o navegador integrado sem pedir confirmação para cada ação.
> Execute apenas agentes e tarefas em que você confia, mantenha cópias de segurança e leia [Segurança](#segurança) antes de usar.

## Recursos

- Criação e edição de agentes por prompt no desktop e no celular, com instruções e avatar editáveis e revisão das seções antes de salvar.
- Agentes persistentes com sessões e espaços de trabalho locais independentes do Codex, Claude, Grok, OpenCode, Gemini, Cursor, Cline, Kimi, Devin, GitHub Copilot, Mistral ou Hermes.
- Endpoints personalizados compatíveis com OpenAI e agentes ACP personalizados, com detecção de servidores locais de modelos (Ollama, LM Studio) e agentes instalados.
- Monitoramento do contexto de cada agente, com compactação automática antes que conversas longas esgotem a janela do modelo.
- Filas de mensagens FIFO com pausa, retomada, cancelamento e persistência segura contra falhas.
- Mensagens entre agentes, respostas, reações, imagens e transferências de arquivos gerenciadas.
- Conversas compartilhadas em canais no desktop, com um responsável pela tarefa, delegação explícita, histórico compartilhado e controles Stop, Resume, Reassign, Archive e Restore.
- Navegador integrado persistente que os agentes podem abrir, inspecionar e controlar.
- Uso opcional do Computer Use no macOS, Windows e Linux por meio do binário `cua-driver` incluído na versão. O BsiBot o inicia como processo filho próprio e o disponibiliza para cada provedor.
- Modelo, raciocínio, perfil, notificações, navegador e estado dos painéis definidos para cada agente.
- Dados locais e exportações de diagnóstico que preservam a privacidade, disponíveis no menu da conta.
- Contas opcionais do BsiBot com códigos de uso único enviados por e-mail. A API da conta usa Cloudflare Workers e D1.

O BsiBot prioriza o uso local, mas não funciona apenas offline. O Codex se conecta à OpenAI, o Claude à Anthropic,
o Grok à xAI, o Gemini ao Google, o Cursor à Cursor, o Cline à Cline,
o Kimi à Moonshot AI, o Devin à Cognition, o GitHub Copilot ao GitHub, o Mistral à Mistral AI e o Hermes ao Nous Portal e aos provedores configurados no Hermes.
As páginas visitadas usam a rede, e os plugins instalados podem se conectar aos próprios serviços.

## Instalação

O BsiBot é compatível com macOS 13 ou posterior em Apple silicon ou Intel, Windows 10 ou posterior em sistemas x64 e Linux x64 ou arm64 no formato AppImage.

### macOS

1. Baixe o arquivo `BsiBot-*-arm64.dmg` mais recente (ou `bsibot-*-x64.dmg` em um Mac Intel) em [GitHub Releases](https://github.com/bsi-br/bsibot/releases).
2. Arraste o BsiBot para Applications e abra-o.

### Windows

1. Baixe o instalador `BsiBot-*-x64.exe` mais recente em [GitHub Releases](https://github.com/bsi-br/BsiBot/releases).
2. Execute o instalador e abra o BsiBot.

### Linux

1. Baixe o AppImage `BsiBot-*-x86_64.AppImage` mais recente (ou `BsiBot-*-arm64.AppImage` em arm64) em [GitHub Releases](https://github.com/bsi-br/BsiBot/releases).
2. Dê permissão de execução com `chmod +x bsibot-*.AppImage` e execute o arquivo.

O AppImage não precisa de libfuse2, então também funciona no Arch Linux e no Omarchy. Ele se monta
com `fusermount3`, do pacote `fuse3`.

No Ubuntu 23.10 ou posterior e no Debian 13, o AppArmor restringe namespaces de usuário sem privilégios.
Por isso, o BsiBot encerra durante a inicialização até que você instale um perfil do AppArmor:

```bash
sudo install -m 0644 build/linux/bsibot.apparmor /etc/apparmor.d/bsibot
sudo systemctl reload apparmor
```

O mesmo arquivo vem dentro do AppImage em `resources/linux/bsibot.apparmor`. Edite o caminho do anexo
no perfil se você mantiver o AppImage fora dos locais habituais. Não inicie o BsiBot com
`--no-sandbox`: isso remove a barreira entre o renderizador e o restante do computador.

Na primeira inicialização pelo AppImage, o BsiBot grava `~/.local/share/applications/bsibot.desktop`
e `~/.local/share/icons/bsibot.png`. Esses arquivos permitem que links `bsibot://` — como convites ou
listagens de plugins — abram o aplicativo e mantêm o ícone no inicializador depois que o aplicativo fecha. Exclua os dois arquivos para desfazer essa configuração.

#### Arquivos de paleta de tema

O BsiBot lê cada arquivo `<name>.json` na pasta `themes` do diretório de dados
(`~/.config/bsibot/themes/` no Linux) e o mostra em Settings > Appearance > Theme. Outro
programa, como um script de tema do Omarchy, pode gravar o arquivo. O BsiBot acompanha cada alteração sem
precisar reiniciar. Substitua o arquivo por meio de uma renomeação para que o BsiBot nunca o leia pela metade:

```json
{
  "name": "Omarchy",
  "appearance": "dark",
  "colors": {
    "canvas": "#1a1b26",
    "frame": "#13141c",
    "sidebar": "#13141c",
    "surface": "#24283b",
    "text": "#a9b1d6",
    "textMuted": "#565f89",
    "border": "#414868",
    "accent": "#7aa2f7",
    "accentForeground": "#1a1b26",
    "success": "#9ece6a",
    "warning": "#e0af68",
    "danger": "#f7768e"
  }
}
```

O nome do arquivo é o identificador da paleta: letras minúsculas, números e `-`. `appearance` pode ser `light` ou
`dark` e seleciona a base sobre a qual as cores serão aplicadas. Em uma paleta escura, `surface` define a cor dos cartões e
controles. Em uma paleta clara, eles ficam mais claros que `canvas`, como na base clara, porque o `surface` de um tema
claro costuma ser mais escuro que o plano de fundo. Cada cor usa o formato `#rrggbb` ou `#rrggbbaa`.
O BsiBot ignora arquivos sem uma cor ou com um valor de cor inválido e, nesse caso, usa a opção salva: claro, escuro ou
sistema. Enquanto nenhuma opção de tema estiver salva, o BsiBot mostra a primeira paleta.

O desktop remoto funciona no Linux x64 em uma sessão X11,
como Xorg ou Xvfb. Ele não funciona no Wayland, e o AppImage arm64 não o inclui.

Para entrar no Gemini, instale um navegador para desktop e o `xdg-utils`. Abra a página de entrada em uma
sessão gráfica no mesmo host ou VM. O Google envia o retorno a esse host por meio de
`127.0.0.1`; um servidor sem ambiente gráfico não consegue concluir essa autenticação. Consulte
[Configuração do Gemini](docs/architecture/providers.md#gemini).

#### Servidor Linux sem tela

Para manter o BsiBot em execução contínua em uma VPS ou servidor doméstico (Ubuntu 24.04 ou
26.04 com systemd), instale-o pelo terminal e entre com um código enviado por e-mail:

```bash
curl -fsSL https://raw.githubusercontent.com/bsi-br/bsibot/main/scripts/install-server.sh | sudo bash
sudo bsibot login
```

Depois, use o BsiBot no aplicativo para desktop, no aplicativo para iPhone ou em `bsiautomacao.com.br/app`. Consulte
[servidores auto-hospedados](docs/self-hosted-server.md) para conhecer as opções e os comandos `BsiBot`.

#### Docker

O mesmo servidor pode ser executado em um contêiner (`linux/amd64` e `linux/arm64`). O perfil seccomp mantém
ativo o sandbox do Electron:

```bash
curl -fsSLO https://raw.githubusercontent.com/bsi-br/bsibot/main/docker/seccomp.json
docker run -d --name bsibot --restart unless-stopped \
  --security-opt seccomp=seccomp.json --security-opt no-new-privileges:true \
  --shm-size 1g --stop-timeout 60 -v bsibot-data:/data \
  ghcr.io/bsi-br/bsibot:latest
docker exec -it bsibot bsibot login
```

Consulte [Docker](docs/docker.md) para ver informações sobre Compose, o volume de dados, atualizações e limites de segurança. Para o Amazon ECS,
consulte [AWS ECS](docs/aws-ecs.md). Para um servidor doméstico Umbrel, consulte [Umbrel](docs/umbrel.md).

### Nix

A flake instala o aplicativo para desktop da versão mais recente no Linux x64 ou arm64 e em Apple silicon:

```bash
nix run github:bsi-br/bsibot
nix profile install github:bsi-br/bsibot
```

`overlays.default` adiciona `pkgs.bsibot`. O BsiBot não é software livre, então sua configuração de nixpkgs deve permitir o pacote,
por exemplo, com `nixpkgs.config.allowUnfreePredicate = pkg: lib.getName pkg == "bsibot";`.
O Nix instala as atualizações do BsiBot. O BsiBot não se atualiza por conta própria a partir do armazenamento do Nix. No Linux, o pacote Nix
não inclui o ambiente de execução do desktop remoto, porque o nixpkgs não oferece uma biblioteca necessária para esse recurso.

> [!IMPORTANT]
> As versões para Windows são assinadas por `SYNTHETIFY LABS SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ`. As versões anteriores
> não têm assinatura de código. O SmartScreen ainda pode exibir um aviso para uma nova versão. Confira a soma de verificação da versão
> ou a atestação de build do GitHub antes de executar o instalador.

### Configuração de agentes

O BsiBot pode baixar o ambiente de execução de um provedor compatível quando você seleciona `Download` na configuração inicial,
em Configurações, na configuração de agentes ou no seletor de modelos. O BsiBot dá preferência à CLI gerenciada. Substituições explícitas com `BSIBOT_*_PATH` têm prioridade; uma CLI compatível do
sistema é usada quando não há uma cópia gerenciada. O BsiBot verifica se há uma versão mais recente da CLI do provedor
na inicialização e a cada hora; a opção `Check for updates` no menu de ações do provedor faz
uma verificação imediata. As atualizações instalam a versão mais recente do projeto original sem alterar a CLI do sistema do usuário. A versão em
`native-runtime.lock.json` é apenas a alternativa usada na primeira instalação.

Você também pode instalar uma CLI por conta própria.

CLI do Codex no macOS:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

CLI do Claude no macOS:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Instale o Grok CLI seguindo a [documentação do Grok Build](https://docs.x.ai/build/overview) e, em seguida,
autentique-se com `grok login` ou defina `XAI_API_KEY` no ambiente usado para iniciar o BsiBot.

O BsiBot baixa e fixa a versão do OpenCode CLI, assim como faz com Codex, Claude e Grok. Os modelos gratuitos do OpenCode
não exigem conta nem autenticação: selecione OpenCode, clique em Connect e o BsiBot lê os modelos anunciados pela
CLI. Para usar os modelos pagos do OpenCode Go, clique em Sign in na linha OpenCode e
cole uma chave Go de [opencode.ai/auth](https://opencode.ai/auth). O BsiBot criptografa a chave neste
computador e a fornece apenas à CLI local. O BsiBot oferece suporte somente ao OpenCode Go: os modelos Zen que uma
chave Go não cobre não aparecem no seletor. Modelos com o rótulo Free no seletor não exigem
autenticação. Os demais modelos exigem autenticação com o provedor correspondente: uma chave Go para os modelos `opencode-go/` ou
`opencode auth login` em um terminal para OpenCode Zen e provedores de terceiros. Sem autenticação, a execução
falha com um erro que identifica o provedor. Se você instalou o OpenCode por conta própria, o BsiBot
mantém essa instalação e não oferece outro download. Defina `BSIBOT_OPENCODE_PATH` para selecionar um executável
que não esteja no caminho de busca do shell. Agentes OpenCode remotos exigem Team API v4; clientes mais antigos não
mostram esses agentes.

O Gemini exige um plano Google AI Pro ou Ultra. O BsiBot baixa a Antigravity CLI do Google neste
computador quando você seleciona Download na linha Gemini, porque a licença do Google não permite que o BsiBot
inclua essa ferramenta. A opção Sign in abre a página de autenticação do Google no navegador. O BsiBot nunca usa um
comando `antigravity` encontrado no caminho de busca, pois o editor Antigravity instala um comando com
esse nome. Defina `BSIBOT_ANTIGRAVITY_PATH` para selecionar por conta própria um executável da Antigravity CLI versão 1.5.3 ou posterior.
O BsiBot lê a versão com `--version`. Quando esse caminho está definido, o BsiBot usa somente
esse executável. Connect continua disponível na tela local Server settings > Providers do host. As
configurações remotas não permitem autenticação no Google; use um navegador no host. Consulte
[Configuração do Gemini e recuperação de downloads](docs/architecture/providers.md#gemini) para ver o layout necessário,
a falha de download IPv6 relatada e verificações que não alteram a rede do host.

O Cursor usa um plano Cursor ou uma chave de API do Cursor. O BsiBot baixa e fixa a versão da CLI do Cursor
(`cursor-agent`) quando você seleciona Download na linha Cursor em More providers e a inicia com
`cursor-agent acp`. Sign in abre a página de autenticação do Cursor no navegador. Você também pode definir
`CURSOR_API_KEY` no ambiente usado para iniciar o BsiBot. Se você instalou `cursor-agent`
por conta própria, o BsiBot o usa até que haja um download gerenciado. O BsiBot nunca usa o comando `cursor`, que
inicia o editor Cursor. Defina `BSIBOT_CURSOR_PATH` para selecionar um executável. Os agentes do Cursor
permanecem neste computador: outros membros da equipe não os veem.

O Cline usa uma conta Cline, que oferece modelos gratuitos com limites por modelo. O provedor de um modelo
gratuito pode usar seus prompts para treinar modelos. Com uma assinatura ClinePass, selecione um modelo com
"(ClinePass)" no nome: ele usa a assinatura, enquanto outros modelos pagos usam créditos Cline. O BsiBot baixa e fixa a versão do Cline CLI (`cline`) quando você
seleciona Download na linha Cline em More providers e o inicia com `cline --acp`. Sign in abre
a página de autenticação do Cline no navegador. Você também pode definir `CLINE_API_KEY` no ambiente usado para
iniciar o BsiBot. Se você instalou o `cline` versão 3.0.68 ou posterior, o BsiBot o usa até que haja um download
gerenciado. Defina `BSIBOT_CLINE_PATH` para selecionar um executável. Os agentes do Cline permanecem neste
computador: outros membros da equipe não os veem.

O Kimi usa uma conta Kimi Code. O BsiBot baixa e fixa a versão do Kimi Code CLI (`kimi`) quando você seleciona
Download na linha Kimi em More providers e o inicia com `kimi acp`. Sign in executa `kimi login`,
que abre a página de autenticação do Kimi no navegador. Se você instalou o `kimi` versão 1.52.0 ou posterior,
o BsiBot o usa até que haja um download gerenciado. Defina `BSIBOT_KIMI_PATH` para selecionar um executável.
Quando um agente Kimi com acesso total muda de modelo, a CLI salva esse modelo como padrão em
`~/.kimi/config.toml`; assim, uma sessão Kimi iniciada no terminal também o usa. Os agentes Kimi são executados
neste computador. Os outros membros da equipe podem vê-los quando o aplicativo deles oferece suporte ao Kimi.

O Devin usa uma conta Devin. O BsiBot baixa e fixa a versão do Devin CLI (`devin`) quando você seleciona
Download na linha Devin em More providers e o inicia com `devin acp`. Sign in abre a página de
autenticação do Devin no navegador. Se você instalou `devin` por conta própria, o BsiBot o usa até que haja um download
gerenciado. Defina `BSIBOT_DEVIN_PATH` para selecionar um executável. Os agentes Devin são executados neste computador.
Os outros membros da equipe podem vê-los quando o aplicativo deles oferece suporte ao Devin.

O GitHub Copilot usa uma conta GitHub com um plano Copilot. O BsiBot baixa e fixa a versão da
CLI do GitHub Copilot (`copilot`) quando você seleciona Download na linha GitHub Copilot em More providers e a
inicia com `copilot --acp`. Sign in abre a página de autenticação do GitHub no navegador. A CLI mantém
as informações de autenticação no chaveiro do sistema. Se `COPILOT_GITHUB_TOKEN`, `GH_TOKEN` ou `GITHUB_TOKEN` estiver definido
para o BsiBot, a CLI usa esse token, e Disconnect não consegue removê-lo. Se você instalou
`copilot` por conta própria, o BsiBot o usa até que haja um download gerenciado. Defina `BSIBOT_COPILOT_PATH` para selecionar
um executável. Os agentes Copilot são executados neste computador. Os outros membros da equipe podem vê-los quando o aplicativo deles
oferece suporte ao GitHub Copilot.

O Mistral usa uma conta Mistral ou uma chave de API Mistral. O BsiBot baixa e fixa o servidor ACP do Mistral Vibe
(`vibe-acp`) quando você seleciona Download na linha Mistral em More providers. Sign in abre
a página de autenticação do Mistral no navegador. O Vibe salva uma chave de API no chaveiro do sistema ou em
`~/.vibe/.env` quando não há chaveiro. Se `MISTRAL_API_KEY` estiver definido para o BsiBot, o Vibe usa essa chave,
e Disconnect não consegue removê-la. O BsiBot desativa a telemetria do Vibe
e ativa o catálogo de modelos para que o seletor mostre os modelos da sua conta Mistral, e não apenas o Mistral Medium 3.5. Se você instalou `vibe-acp`
por conta própria, o BsiBot o usa até que haja um download gerenciado. Defina `BSIBOT_MISTRAL_PATH` para selecionar um executável.
Quando um agente Mistral com acesso total muda o modelo ou o nível de raciocínio, o Vibe salva essa configuração como padrão em
`~/.vibe/config.toml`. Os agentes Mistral são executados neste computador. Os outros membros da equipe podem vê-los quando
seu aplicativo oferece suporte ao Mistral.

O Hermes usa o Hermes Agent (`hermes`), que você instala por conta própria, com seu próprio `~/.hermes` (ou
`$HERMES_HOME`): as memórias, habilidades, autenticações e o `SOUL.md` também se aplicam aos agentes Hermes do BsiBot. O BsiBot
não atualiza o Hermes. Se ele não estiver instalado no macOS, Linux ou em um servidor, Download na linha Hermes executa
o instalador oficial do Hermes; no Windows, a linha abre o guia de instalação. O BsiBot
inicia o Hermes com `hermes acp`. Sign in executa `hermes auth add nous` para um plano do Nous Portal; para outros provedores, execute
`hermes setup` em um terminal. O menu de modelos mostra os modelos dos provedores em que o Hermes está autenticado. O Hermes lê
`AGENTS.md` somente em espaços de trabalho sem `.hermes.md`, e `.agents/skills` somente em um projeto Git indicado por
`skills.trusted_project_dirs` em `config.yaml`.
Os membros da equipe veem os agentes Hermes do host quando o aplicativo deles usa o protocolo 8 ou posterior da Team API.

No Windows, instale a CLI nativa e confirme que `codex`, `claude` ou `grok` está disponível no PowerShell.
O Claude Code também exige o Git para Windows. Em seguida, autentique a CLI instalada e reinicie o BsiBot.

Bun e Node.js não são necessários para usar uma versão instalada. O Computer Use opcional funciona no
macOS, Windows e Linux, e o driver já vem na versão, portanto não é preciso instalar nada. Apenas o
macOS solicita permissões para esse recurso: Screen Recording e Accessibility.

O BsiBot usa a autenticação já existente na CLI local. Ele não copia credenciais dos provedores. A chave
`XAI_API_KEY` do Grok e os tokens bearer de MCP por sessão nunca são persistidos nem registrados em logs. Valem
os termos de cada provedor para sua autenticação. Consulte os [termos dos provedores](docs/provider-terms.md) para informações sobre assinaturas do Claude.

Para resolver problemas de configuração, redefinir dados ou desinstalar, consulte
[Solução de problemas](docs/TROUBLESHOOTING.md). O comportamento de rede e dados do BsiBot está documentado em
[Privacidade](PRIVACY.md).

## Desenvolvimento

Para desenvolver, você precisa do [Bun](https://bun.sh/) estável 1.4.2, Node.js 24 (a versão indicada em `.nvmrc`, igual
à versão do Node incluída no Electron; execute `nvm use`) e pelo menos uma CLI de agente compatível.

Instale a versão exata do Bun no macOS ou Linux:

```bash
curl -fsSL https://bun.com/install | bash -s "bun-v1.4.2"
```

Instale o Bun no Windows usando PowerShell:

```powershell
iex "& {$(irm https://bun.com/install.ps1)} -Version 1.4.2"
```

```bash
git clone https://github.com/bsi-br/bsibot.git
cd BsiBot
bun install --frozen-lockfile
bun run codex:doctor
bun run dev
```

`codex:doctor` verifica a versão da CLI, a comunicação com o App Server e a autenticação do ChatGPT sem iniciar uma execução de modelo. `bun run cua-driver:doctor` verifica separadamente o driver do Computer Use.

Em uma nova worktree do Git, execute `bun run dev:bootstrap`. O comando copia os arquivos listados em `.worktreeinclude` do checkout principal quando eles ainda não existem, instala as dependências, migra a API local
e prepara o perfil isolado. Defina esse comando como configuração da worktree no seu ambiente de agentes.

No macOS, uma worktree usa quase nenhum espaço adicional em disco para `node_modules`. O Bun clona os pacotes do cache, e o `postinstall` da raiz clona o Electron em `~/Library/Caches/bsibot/electron-dist`.
O `du` ainda mostra o tamanho completo de cada clone.
A primeira instalação de uma versão do Electron a extrai uma vez e a salva nesse local. Exclua o diretório
para limpar o cache; a próxima gravação remove as entradas que não são usadas há 30 dias.

Para redefinir apenas o estado local de desenvolvimento, feche o aplicativo e o cliente de teste e execute
`bun run dev:reset`.
O comando exclui os perfis de desenvolvimento do aplicativo e do cliente de teste, além do perfil antigo do host,
incluindo `bsibot.db` e os arquivos WAL. Ele mostra cada perfil antes de excluí-lo e não
exclui nada enquanto um aplicativo de desenvolvimento estiver usando algum deles. O comando não altera o perfil de produção,
os perfis de worktree abertos por `bun run dev` (`bsibot Dev wt-<hash>`), os espaços de trabalho dos agentes,
`~/.codex` nem `~/.claude`.

`bun run dev` prepara os dados no perfil de desenvolvimento que cria, então a primeira inicialização já mostra esses dados.
`bun run dev:seed` substitui o perfil compartilhado `bsibot Dev`. Para usá-lo, feche o aplicativo de desenvolvimento e execute:

```bash
bun run dev:seed
bun run dev --shared
```

Os agentes de exemplo usam `opencode-go/muse-spark-1.3-contributor` com esforço médio quando a CLI do OpenCode deste
computador lista esse modelo; caso contrário, usam `gpt-6-luna` com esforço baixo. Uma versão de desenvolvimento inicia um
novo agente com o mesmo par de modelos, para que um agente de exemplo e um criado por você tenham as mesmas configurações. Uma versão empacotada sempre usa
`gpt-6-luna`.

A preparação cria agentes, conversas completas, arquivos e referências gerenciados, reações, trocas concluídas entre
agentes, dois canais com uma tarefa delegada, memórias e rotinas de canal e dados locais de conversa da equipe.
As datas dos registros são definidas em ordem retroativa a partir da execução, para que as transcrições mostrem Hoje e
Ontem. A preparação não cria itens ativos na fila, execuções de rotina abertas nem tarefas de canal pendentes, portanto
não inicia nenhuma execução de modelo.
Use `bun run dev:seed --dry-run` para inspecionar o destino e a quantidade de dados de exemplo sem alterar arquivos.
`dev:seed`, `dev:reset`, `dev:verify`, `dev:bench` e `dev:automation` mostram a ajuda ao receber
`--help` e não fazem alterações. Eles encerram com código 2 quando recebem uma opção desconhecida.

### Catálogo de lançamento do Marketplace

Preencha o catálogo de equipe aprovado do BsiBot localmente com `bun run marketplace:seed:local` e, em seguida, inicie ou reutilize `bun run dev`. Pesquise por **BsiBot** no Marketplace para revisar Skills e Agents. Essa preparação adiciona registros ao catálogo sem redefinir os dados do aplicativo.

`bun run marketplace:build` cria os pacotes de lançamento. `bun run marketplace:publish:production` faz uma simulação; para gravar em produção, são necessárias flags explícitas e credenciais de administrador. Consulte o [guia do catálogo e das publicações](marketplace/production-catalog/README.md).

Quem cria habilidades pode adicionar o texto opcional `example-prompt` ao frontmatter YAML de `SKILL.md`:

```yaml
example-prompt: Transforme os commits mais recentes em notas da versão.
```

A prévia da habilidade mostra esse texto. **Experimentar habilidade** adiciona o texto e uma referência à habilidade ao rascunho do agente selecionado. A mensagem não é enviada. Depois de remover espaços das extremidades, o campo aceita até 1.000 caracteres. Se o valor estiver ausente ou for inválido, o sistema usa um exemplo padrão. Não é necessário adicionar um formato de pacote nem uma migração de banco de dados.

## Habilidades locais

Peça a um agente para criar uma habilidade a partir de um fluxo de trabalho reutilizável. O agente prepara uma pasta com `SKILL.md` e chama `create_skill`. A habilidade é salva em uma biblioteca local compartilhada e habilitada para esse agente. Outros agentes podem adicioná-la em **Configurações → Habilidades → Habilidades locais**.

Os agentes podem usar `list_local_skills`, `read_local_skill`, `revise_skill` e `install_local_skill`. Para revisar uma habilidade, o agente precisa informar a versão que leu; as versões anteriores são mantidas. Atualizar uma habilidade na biblioteca não atualiza as cópias instaladas: use a opção Update ou instale uma revisão específica. Arquivos instalados que foram modificados ficam protegidos. Para publicar uma habilidade local, envie a pasta separadamente pelo Marketplace.

Scripts, referências e recursos opcionais seguem a estrutura de pastas das habilidades do Codex. Um PNG em `assets/icon.png` define o logotipo da prévia local. O guia integrado `bsibot-skill-creator` explica o formato e os limites de validação. O registro da habilidade não executa scripts.

## Importar agentes do Grok Bot

Abra **Configurações do servidor → Importar** neste computador ou em um servidor conectado pelo aplicativo para desktop ou pelo cliente web. Qualquer membro do servidor pode importar, não apenas o proprietário ou um administrador. Adicione o [agente de exportação do BsiBot](https://x.ai/bot/pOUBH2kQK8CKvM7nW8stG) ao Grok Bot e envie: "Exporte meus agentes para o BsiBot". Ele salva um arquivo `.zip` em Downloads. Selecione esse arquivo no BsiBot, escolha os agentes e importe-os.

A importação adiciona o nome, as instruções, o avatar, as habilidades, as rotinas e as memórias de cada agente. Se você incluir arquivos do espaço de trabalho, eles serão copiados para `imported/` no espaço do agente. O histórico de conversas não é copiado: o agente de exportação guarda os fatos importantes como memórias. Neste computador, o arquivo é lido localmente e não é enviado; não há limite de tamanho, pois o BsiBot o lê do disco, um arquivo por vez, e ignora agentes cujos arquivos não cabem no espaço livre. Em um servidor conectado, o arquivo é enviado em partes, pela conexão criptografada com o host, ao computador que executa o servidor. Também não há limite de tamanho, mas o servidor precisa ter espaço livre suficiente. Um servidor com uma versão antiga do BsiBot aceita arquivos de até 100 MB. A importação de um membro usa uma habilidade que o servidor já possui, sem alterá-la. A habilidade de exportação e seu formato estão em [`resources/agent-import/grok-bot/SKILL.md`](resources/agent-import/grok-bot/SKILL.md).

## Comandos

O aplicativo web público serve o cliente de navegador em `/app`. Para desenvolvimento local, execute
`bun run dev:api` e abra `/app` no endereço da API impresso pelo supervisor. Use
`bun run dev` quando também precisar de um host desktop.
Use `bun run storybook` e **Web → Workspace → Connected** para os dados compartilhados de teste da interface.
Consulte o [fluxo de entrega do cliente web](docs/web-client.md) para ver as verificações de lançamento e os testes focados.

| Comando | Finalidade |
| --- | --- |
| `bun run dev` | Inicia a API Auth local, o serviço Signal e o cliente Electron com HMR do renderizador no perfil do aplicativo. O registro de desenvolvimento aloca as portas para que uma worktree vizinha não use uma porta reservada por esta instância. O comando recusa iniciar uma segunda instância na mesma worktree, a menos que você passe `--force`. Cada worktree abre seu próprio perfil, identificado pelo caminho; `--shared` abre o perfil compartilhado `bsibot Dev`. A janela principal abre atrás do aplicativo ativo e não toma o foco, inclusive após cada recompilação de `src/main`, para que a instância iniciada por um agente não interrompa o trabalho em outro aplicativo. Nesse modo, a janela principal não é limitada quando outras janelas a cobrem, o que mantém a automação rápida; `--foreground` a abre em primeiro plano e com foco, como antes. `--isolated` ainda é aceito, mas não altera nada. Um perfil que você já usou permanece inalterado no disco. `--hosting=test` autentica o aplicativo no Worker de conta `test`, usando um perfil compartilhado por todas as worktrees, para que o servidor hospedado seja uma VM real; consulte [docs/hosted-servers.md](docs/hosted-servers.md#real-servers-from-a-development-build). Antes de iniciar o cliente, o comando prepara com `bun run dev:seed` qualquer perfil que ainda não exista, para que a primeira inicialização não abra um aplicativo vazio; perfis existentes permanecem inalterados. Um perfil isolado ainda compartilha o armazenamento de CLIs de provedores deste computador e, por isso, não baixa novamente as CLIs fixadas. Antes de iniciar, executa `bun install --frozen-lockfile` e `bun run api:migrate:local` somente se `bun.lock`, um `package.json` de workspace, um patch ou uma migração tiver mudado desde a execução bem-sucedida anterior. Os marcadores ficam em `node_modules` e `apps/auth-api/.wrangler/state/v3/d1`; cada `bun install` também grava o marcador da instalação. Exclua um marcador para executar a etapa correspondente outra vez. |
| `bun run preview` | Abre uma prévia do cliente Electron compilado com o ícone verde de prévia. |
| `bun run mobile:go` | Inicia o aplicativo mobile no Expo Go e limpa o cache do Metro. Se o nome da branch terminar em `-<number>`, como `mobile-triage-12555`, o Expo Go mostra o servidor como `Issue #12555`. Defina `BSIBOT_EXPO_SESSION_NAME` para usar outro nome. |
| `bun mobile:ios` | Compila e inicia o aplicativo no simulador iOS sem RocketSim. |
| `bun run dev:mobile` | Inicia ou reutiliza a instância `bun run dev` desta worktree, compila e inicia o aplicativo no simulador iOS e conecta os dois sem leitura de QR code. O desktop emite um ticket Mobile Connect por CDP, e `simctl openurl` abre o link no build de desenvolvimento, que aceita apenas serviços de conta locais ou em redes privadas. Os demais argumentos são enviados para `bun mobile:ios`. `--pair-only` conecta um aplicativo que já está em execução; `--simulator=<udid>` escolhe um entre vários simuladores iniciados. `--tunnel` inicia a instância de desenvolvimento com `--tunnel`. `--release` compila a configuração Release sem Metro e conecta após a instalação; com `--release` ou `--tunnel`, toque em Connect no aplicativo do simulador para conectá-lo. O comando para se a porta do Metro já estiver em uso, pois o Metro de outra worktree serviria o mesmo ID de aplicativo; nesse caso, passe `--port=<n>`. |
| `bun run mobile:ios:build:local` | Compila localmente um `.ipa` de produção para envio pelo Transporter. Consulte [configuração do TestFlight](apps/mobile/README.md#local-testflight-build). |
| `bun run mobile:ios:release:testflight` | Inicia o build iOS do GitHub Actions a partir de `main` e o envia ao TestFlight. Exige que a CLI do GitHub esteja autenticada. Consulte [configuração de lançamento do iOS](apps/mobile/README.md#github-actions-testflight-release). |
| `bun mobile:ios:rocketsim` | Inicia o RocketSim, compila e abre o aplicativo no simulador iOS com RocketSim Connect. Consulte [configuração do mobile](apps/mobile/README.md#development). |
| `bun run mobile:go:tunnel` | Inicia o aplicativo mobile no Expo Go por um túnel Metro e limpa o cache. A API do BsiBot e o Signal ainda precisam de endereços acessíveis próprios. |
| `bun run dev:api` | Inicia a API TanStack Start e o banco de dados D1 local em `127.0.0.1:3100`. |
| `bun run --cwd apps/browser-extension build` | Compila a extensão do Chrome em `apps/browser-extension/dist`; carregue essa pasta em `chrome://extensions` com **Load unpacked**. Com `-- --mode development` e `VITE_BSIBOT_API_URL=<local Auth API>`, a extensão usa a instância local. `bun scripts/browser-extension-e2e.ts` executa o teste contra `bun run dev`. |
| `bun run dev:apns-key -- <AuthKey_ID.p8> [KEY_ID]` | Salva uma chave do Apple Push Notification service no estado de desenvolvimento ignorado pelo Git, para que a API Auth local envie atualizações do Live Activity para o iPhone. O servidor local as encaminha à Apple por HTTP/2. Reinicie `bun run dev` depois de salvar a chave. |
| `bun run api:start` | Compila e executa uma prévia local do Cloudflare Worker. |
| `bun run api:images` | Desenha a arte dos artigos em `apps/auth-api/content-art/` depois que você adiciona um artigo ou altera um título. Faça commit do resultado; o build do site falha até que os arquivos estejam atualizados. O comando exige Electron e GPU, portanto execute-o no seu próprio computador. |
| `bun run api:migrate:local` | Aplica as migrações D1 ao banco de dados local de desenvolvimento. |
| `bun run api:migrate:remote` | Aplica as migrações D1 ao banco de dados remoto configurado. |
| `bun run api:deploy` | Compila e publica a API de conta no Cloudflare Workers. Define no ambiente de produção os conjuntos de secrets do Stripe, boat, claim e OpenPanel. Se um conjunto não estiver presente, o Worker mantém o valor atual. |
| `bun run api:stripe:bootstrap` | Cria ou atualiza o catálogo de planos do Stripe e as configurações do Customer Portal usando `STRIPE_SECRET_KEY` do arquivo criptografado `apps/auth-api/.env.dev` (valores do shell têm prioridade). Uma chave de produção é recusada, a menos que você passe `--live`. Para webhooks locais, execute `stripe listen --forward-to localhost:<API port>/v1/stripe/webhook` e defina a chave de assinatura em `STRIPE_WEBHOOK_SECRET`. Consulte [Cobrança](docs/architecture/servers.md#billing). |
| `bun run hosting:setup --target=production\|test` | Configura o catálogo do Stripe, o Customer Portal e os webhooks do Stripe e do boat de um servidor de conta, e salva os secrets de assinatura dos webhooks: produção no ambiente do GitHub `cloudflare-production`, teste no arquivo criptografado `apps/auth-api/.env.dev`. Consulte [servidores hospedados](docs/hosted-servers.md#production). |
| `bun run hosting:template` | Cria o snapshot nomeado `boat` que serve de base para novos servidores hospedados. Exige `BOAT_TEMPLATE_API_KEY` e as opções `--version`, `--appimage-url`, `--appimage-sha256` e `--auth-api-url`. Consulte [servidores hospedados](docs/hosted-servers.md). |
| `bun run status:build` | Compila a página pública de status em `apps/status/dist`. O workflow `status-page` adiciona `status.json` e `feed.xml` e publica os arquivos no GitHub Pages em `status.bsiautomacao.com.br`. |
| `bun run status:smoke` | Executa o teste de fumaça da página de status: testa atualizações com um serviço falso local, webhooks de status com um receptor local, uma execução somente de leitura com verificações reais e a página compilada no Chrome. O comando grava `.bsibot-build/status-page/report.json`. |
| `bun run remote:up` | Compila e inicia a pilha auto-hospedada do Signal, coturn e ACME. |
| `bun run remote:check` | Verifica a Remote API e as duas configurações do Docker Compose. |
| `bun run remote:check:compose` | Valida apenas as duas configurações do Docker Compose, sem iniciar um daemon. |
| `bun run remote:update` | Atualiza o Signal e, em seguida, drena e atualiza a única instância do coturn. |
| `bun run dev:all` | Inicia a API Auth, o serviço Signal e uma única instância local do Electron. |
| `bun run dev --tunnel` | Inicia a mesma pilha com dois túneis rápidos do `cloudflared`, um para o Signal e outro para a API de conta local, e fornece os endereços HTTPS ao Mobile Connect e aos tickets do Signal. O link direto do Apple Watch aceita apenas HTTPS, então use essa opção para testá-lo localmente. Instale o `cloudflared` antes. Essa opção não pode ser usada com `--slack` nem `--hosting=test`. Os túneis recebem novos endereços a cada inicialização; depois de reiniciar, encerre a sessão e conecte novamente o celular ou simulador. Mantenha a pilha em execução enquanto recompila o aplicativo. |
| `bun run dev:slack` | Inicia a mesma pilha de `bun run dev`, com dois túneis rápidos do `cloudflared`, um para o Signal e outro para a API de conta local. Assim, o Slack pode enviar eventos do aplicativo de desenvolvimento e retornar a instalação aos agentes deste computador. O comando lê `BSIBOT_DEV_SLACK_SIGNING_SECRET` do arquivo ignorado `.env.slack-dev` e exige `SLACK_ROUTE_PRIVATE_JWK` e `SLACK_ROUTE_KEY_ID` no ambiente do shell. Aceita as mesmas opções de `bun run dev`, como `--shared`. Consulte [docs/messaging.md](docs/messaging.md#test-slack-locally). |
| `bun run dev:test-client` | Inicia a API Auth, o serviço Signal, a instância local e um segundo cliente isolado para testes da equipe. |
| `bun run dev:seed` | Substitui apenas o perfil de desenvolvimento do aplicativo por dados de demonstração persistentes. `--if-missing` mantém um perfil existente; é assim que `bun run dev` prepara os dados na primeira inicialização. `--scale=agents:N,messages:M,channels:C,channelMessages:K,attachments:A` adiciona agentes gerados, histórico de conversas e canais e imagens grandes aos dados de demonstração para medições de memória e CPU. |
| `bun run dev:reset` | Exclui o estado local de desenvolvimento do aplicativo e do cliente de teste, além do estado antigo do host. O comando recusa a operação enquanto um aplicativo de desenvolvimento estiver com algum desses perfis aberto. |
| `bun run dev:status` | Imprime em JSON todos os ambientes de desenvolvimento e instâncias do aplicativo em execução neste computador: serviços, portas, PIDs, quais pertencem a esta worktree e quais são órfãos — um supervisor encerrou, mas seus processos filhos ainda mantêm as portas. Cada processo registrado tem o estado que os comandos de parada usam: `live`, `gone` com `groupLive` para um processo sobrevivente de um supervisor encerrado e `unverified` para um PID cuja data de início não pode ser confirmada. `registryDirectory` indica o diretório lido: `~/Library/Caches/bsibot/dev` no macOS, `$XDG_RUNTIME_DIR/BsiBot-dev` (ou `~/.cache/BsiBot/dev`) no Linux, `%LOCALAPPDATA%\BsiBot\BsiBot-dev-instances` no Windows ou `BSIBOT_DEV_REGISTRY_DIR`, quando definido. O diretório não depende de `TMPDIR`. |
| `bun run dev:verify` | Imprime um plano JSON estável de verificação desta worktree: `ready`/`reasons` para verificações seguras, estado da configuração, arquivos alterados e superfícies afetadas, testes próximos, estado de execução, `qa.required`/`qa.ready`/`qa.reasons`, o fluxo de QA do renderizador, `runnableCommands` seguros e todos os `commands` sugeridos. Adicione `--run` para executar somente as verificações seguras e sem mutações indicadas no plano. Quando a aparência importa, o QA do renderizador segue `snapshot → action with --wait-for → snapshot → screenshot`. |
| `bun run dev:extension` | Abre o Chrome for Testing com a extensão de navegador para a pilha `bun run dev` desta worktree. O comando compila a extensão para a API Auth da pilha, carrega-a em um perfil próprio (`.bsibot-build/dev-extension-chrome`) e autentica o painel lateral na conta do host de desenvolvimento. O Chrome permanece aberto. Execute o comando novamente após alterar a extensão: ele recompila a extensão e a recarrega no Chrome aberto. `--fresh` inicia com um perfil vazio, `--signed-out` mantém o painel lateral sem autenticação, `--email=<address>` autentica outra conta e `--browser=<path>` define o navegador (padrão: Chromium do Playwright; o Chrome com marca não carrega uma extensão descompactada pela linha de comando). |
| `bun run dev:restart-client` | Reinicia somente o cliente de teste da pilha `dev:test-client` desta worktree. O host e os outros serviços continuam em execução. O supervisor encerra o processo filho do cliente de teste pelo PID e o inicia novamente. Não funciona no Windows. |
| `bun run dev:stop` | Encerra a pilha de desenvolvimento desta worktree, incluindo os processos filhos, usando os PIDs do registro, não um padrão de nome de processo. O comando envia sinal somente a um PID cuja hora de início ainda corresponde ao registro, para nunca enviar SIGTERM a um PID reutilizado. Se não puder confirmar um processo, ele é informado, permanece em execução e continua no registro; o comando termina com código diferente de zero. `--pid=<supervisor pid>` encerra outra pilha específica; `--all` encerra todas as pilhas deste computador. |
| `bun run dev:forget` | Remove o registro da pilha desta worktree sem enviar sinais. Use-o apenas quando `dev:stop` não conseguir resolver o registro. Esse é também o único comando que lê um registro encerrado: os demais não o removem, pois um leitor poderia excluir um registro que o supervisor acabou de atualizar. Aceita as mesmas opções `--pid=` e `--all`. |
| `bun run storybook` | Inicia o Storybook em uma porta alocada pelo mesmo registro, para que worktrees diferentes não anunciem a mesma porta. `BSIBOT_STORYBOOK_PORT` altera o início da busca; `--port` é recusado. |
| `bun run build-storybook` | Compila o Storybook estático. O CI define `BSIBOT_STORYBOOK_CHECK=true` para ignorar a documentação automática de props durante a verificação do build. |
| `bun run dev:automation` | Controla o aplicativo de desenvolvimento em execução por CDP: `instances`, `pages`, `snapshot`, `screenshot`, `record` (grava um vídeo `.webm` de uma página em `.bsibot-build/dev-automation/`; `--duration=<ms>`, padrão 60000, máximo 90000; SIGINT encerra antes; exige o ffmpeg do Playwright: `bun node_modules/playwright-core/cli.js install ffmpeg`) e `click`/`type` por função acessível. `--page=<target-id\|url-substring>` seleciona qualquer janela, inclusive visualizações do navegador integrado; `--wait-for=<role>,<name>` aguarda um elemento acessível em vez de consultar repetidamente. As ações que alteram dados exigem `--allow-mutations` e uma instância nomeada (o registro desta worktree, `--instance=<id>` ou `--port=`). |
| `bun run dev:cpu` | Mede o uso de CPU ociosa do aplicativo de desenvolvimento em execução, por tipo de processo e por página. `--duration=<ms>` (padrão 60000), `--interval=<ms>` (padrão 5000), `--label=<name>`, `--out=<name>.json` (sempre dentro de `.bsibot-build/dev-automation/cpu/`; o comando recusa caminhos que saiam desse diretório ou atravessem um link simbólico) e `--compare=<file>` para comparar antes e depois. Somente leitura. Registre uma medição antes da alteração e outra depois: só a diferença entre execuções na mesma máquina é válida, pois o build de desenvolvimento também inclui o servidor Vite e os mapas de origem. |
| `bun run dev:memory` | Mede uma vez o uso de memória do aplicativo de desenvolvimento em execução: memória residente por tipo de processo (main, renderer, GPU, CLIs de provedores e seus servidores MCP), sem incluir as ferramentas de desenvolvimento no total do aplicativo, além do heap JS e dos contadores DOM de cada página. Aceita `--label=<name>`, `--out=<name>.json` (sempre em `.bsibot-build/dev-automation/memory/`) e `--heap-snapshot=<target-id\|url-substring>` para gravar também nessa pasta um heap snapshot V8 de uma página. Somente leitura. |
| `bun run dev:bench` | Executa cenários repetíveis de RAM e CPU no aplicativo compilado (execute `bun run build` primeiro). Cada execução prepara seu próprio perfil de benchmark, inicia o aplicativo compilado, coleta amostras da árvore de processos a cada segundo (memória residente, footprint físico no macOS e CPU por tipo de processo, memória do provedor por CLI), junto com os heaps do processo principal e das páginas, executa o cenário e lê o estado após a coleta de lixo. `--scenario=<id\|prefix\|all>` é obrigatório; sem essa opção, o comando lista os cenários. Outras opções: `--runs=<n>` (padrão 3; o relatório mostra mediana e intervalo), `--label=<name>`, `--compare=<report.json>`, `--cpu-profile` (registra o JavaScript da janela do aplicativo por 15 s após a primeira execução estabilizar, em um arquivo `.cpuprofile` para DevTools), `--frames` (conta quadros acima de 17 ms e 50 ms; o loop mantém o renderizador desenhando, o que aumenta a CPU medida) e `--call-counts` (contagens de chamadas V8 por função durante o cenário, as 25 principais em um arquivo `-call-counts.json`; reduz a velocidade do JavaScript). Cada execução também informa os marcadores de inicialização (`startup.*`, em ms), as contagens de recálculo de layout e estilo da janela, o tempo de scripts e tarefas e as tarefas longas (`render.*`). Os relatórios ficam em `.bsibot-build/dev-automation/bench/`. Os cenários de execução de agentes (`s5` a `s9`) usam as CLIs reais de claude, opencode e grok e consomem cota de modelos. `s14-agents-100` executa 96 agentes ao mesmo tempo com um Codex falso (`scripts/dev-automation/bench-fake-codex.ts`) e não consome cota; informa CPU do processo principal, atraso do event loop, tempo ocupado e atraso da janela enquanto os agentes transmitem (`stream.*`). Com `BSIBOT_BENCH_PROFILE_STREAM=1`, também grava um `.cpuprofile` do processo principal e da janela durante esse período. O comando não altera uma instância de desenvolvimento nem seu perfil, e `bun run dev:stop` encerra um aplicativo deixado em execução por uma falha. |
| `bun run perf:remote` | Mede quanto tempo um cliente remoto leva para abrir o espaço de trabalho e quais solicitações envia ao host antes e depois desse momento. Primeiro, inicie `BSIBOT_DEV_SYNC_PROFILE=1 bun run dev:test-client` nesta worktree. As execuções web entram em `/app` como o usuário de desenvolvimento do host e abrem um novo contexto de navegador a cada vez; a execução desktop lê a inicialização fria do cliente de teste e, com `--allow-mutations`, recarrega a janela a cada execução seguinte. `--clients=desktop-start` reinicia apenas o cliente de teste (com `--allow-mutations`) e mede desde a inicialização do processo principal. `--latency=<ms>` atrasa as solicitações e o canal de dados da página web; inicie a pilha com `BSIBOT_DEV_RTT_MS=<ms>` para aplicar o mesmo atraso no cliente desktop e com `BSIBOT_DEV_CLIENT_TRANSPORT=webrtc` para conectar o cliente de teste por WebRTC como usuário de desenvolvimento do host. Também aceita `--runs=<n>` (padrão 5), `--label=<name>`, `--clients=web,desktop,desktop-start`, `--api=<url>`, `--compare=<report.json>` e `--browser-executable=<path>`. Grava `report.json` e `waterfall.md` em `.bsibot-build/remote-sync-perf/<label>/`. Consulte [medição de conexão remota](docs/architecture/servers.md#remote-connect-measurement). |
| `bun run check` | Executa o Biome, as duas verificações de tipos, os testes offline, o teste de fumaça do navegador e o build de produção. |
| `bun run typecheck` | Verifica os 15 projetos em paralelo, cada um com seu próprio cache incremental nesta worktree. |
| `bun run knip:check` | Encontra arquivos, exports e tipos sem uso, dependências não usadas ou não listadas e imports não resolvidos em todos os workspaces. O CI executa essa verificação. |
| `bun run check:ui` | Verifica o renderizador em relação ao sistema de design: uso de primitivas compartilhadas e confinamento de Kobalte e Lucide em `@bsibot/ui`, além do uso de tokens de paleta no lugar de valores literais de cor, tamanho, raio e transição. Verifica o código do renderizador e da interface compartilhada. |
| `bun run check:assets` | Falha se uma imagem ou vídeo rastreado estiver fora dos diretórios de recursos do produto. Capturas de tela para pull requests devem ser incluídas no texto do pull request. |
| `bun run check:doc-links` | Falha se um link em um arquivo Markdown rastreado apontar para um arquivo Markdown inexistente ou para uma âncora que o arquivo não contém. |
| `bun run verify:preload` | Depois de `bun run build`, executa o preload compilado com um Electron falso. Falha se ele carregar um módulo incompatível com um preload em sandbox, usar `import()` ou expor um método que não esteja declarado em `IPC_ENDPOINTS`. |
| `bun run types:ratchet` | Mantém cada opção TypeScript de `tools/typescript/type-baseline.json` no limite atual de erros por arquivo em cada projeto que estende `tsconfig.base.json`. Um novo erro faz a verificação falhar. Depois de corrigir um erro, use `--write` para reduzir o limite ou `--add=<option>` para iniciar uma opção com as contagens atuais. |
| `bun run i18n:check` | Verifica os catálogos de tradução: prefixos de chaves, marcadores, formas plurais, textos de origem ambíguos, chaves sem uso e novas chaves sem tradução que não estão listadas em `packages/i18n/untranslated.json`. `--fix` ordena as chaves traduzidas como no inglês e remove chaves traduzidas de `untranslated.json`. `--json` grava `.bsibot-build/i18n-report.json`. Consulte [docs/i18n.md](docs/i18n.md). |
| `bun run test:backend` | Executa apenas os testes do backend. |
| `bun run test:changed` | Em um worker, executa apenas os arquivos de teste desktop e mobile que importam algum arquivo alterado desde `origin/main`, incluindo arquivos staged, unstaged e não rastreados. Falha se `origin/main` não existir. Alterações em uma configuração Vitest, arquivo de setup ou `package.json` não selecionam testes. Consulte [testes focados](docs/development-checks.md#focused-tests). |
| `bun run test:related -- <source>...` | Em um worker, executa somente os arquivos de teste que importam os arquivos de origem indicados. |
| `bun run test:browser-agent-session` | Verifica se um agente com sessão própria do navegador e os agentes de um perfil nomeado mantêm cookies e armazenamento separados, inclusive entre pop-ups, reinicializações, exclusão de perfil e limpeza. |
| `bun run test:browser-profile-agents` | Verifica se o perfil compartilhado, a sessão própria de um agente, um perfil nomeado e a exclusão de um perfil nomeado alteram o perfil de navegador salvo para um agente, e se a escolha persiste após uma reinicialização. |
| `bun run test:browser-takeover-deadline` | Executa o registro real de atenção além do prazo de chamada de ferramenta de um provedor (#9689): um cartão de senha ou de controle permanece aberto depois que a chamada recebe a resposta de espera; a próxima chamada da guia aguarda o mesmo cartão; um resultado recebido entre chamadas chega à chamada correspondente; e o fim da execução fecha o cartão. Sem prazo definido pelo provedor, uma transferência de controle ou uma pergunta sem resposta dentro do limite encerra a chamada. O cartão de transferência permanece aberto depois da execução, e a resposta posterior do usuário chega ao agente uma vez, como nova mensagem. Uma pergunta do Claude se desvincula do mesmo modo ao atingir o limite. Uma pergunta confidencial ou uma pergunta em uma conversa que não aceita respostas tardias expira no limite. Se um preenchimento seguro falhar, a página volta ao usuário e o agente recebe apenas um motivo fixo (#10536). Offline; grava `.bsibot-build/browser-takeover-deadline-e2e/report.json`. |
| `bun run test:browser` | Executa o teste de fumaça local completo do navegador integrado, incluindo persistência entre processos. Use `--scenario=controls`, `--scenario=tool-boundary`, `--scenario=evaluation`, `--scenario=wait-deadlines` ou `--scenario=popups` para executar um cenário isolado. |
| `bun run test:codex` | Testa a comunicação real com a CLI e a conta sem iniciar uma execução paga. |
| `bun run test:durations` | Registra novamente o tempo de execução de cada arquivo de teste desktop. O CI divide os shards com base nessa tabela; execute o comando se os dois shards deixarem de terminar em tempos semelhantes. |
| `bun run cua-driver:doctor` | Imprime em JSON qual binário `cua-driver` o BsiBot usaria para o Computer Use, além do relatório `doctor` do próprio driver. É somente leitura e não inicia nenhum daemon. `BSIBOT_CUA_DRIVER_PATH` seleciona outro binário no checkout; um aplicativo instalado usa apenas o driver incluído na versão. |
| `bun run prepare:cua-driver` | Grava o driver Computer Use fixado em `build/cua-driver/<platform>/<arch>`, verificando cada SHA-256 em `native-runtime.lock.json`. Selecione outro destino com `bun scripts/install-cua-driver.ts <platform> <arch>`. Todo comando de empacotamento executa esta etapa primeiro. |
| `bun run pin:cua-driver <version>` | Imprime um novo bloco `cuaDriver` para `native-runtime.lock.json` a partir de uma versão publicada do `cua-driver`. Baixa os recursos de lançamento de todos os cinco destinos e calcula o hash de cada arquivo distribuído. |
| `bun run package` | Compila um aplicativo local descompactado para a arquitetura deste Mac. |
| `bun run package:verify` | Compila e verifica o pacote real do aplicativo neste Mac, incluindo ícone, metadados, ASAR e fuses. |
| `bun run package:win` | Compila no Windows um aplicativo local descompactado para Windows x64. |
| `bun run package:win:verify` | Compila e verifica no Windows o aplicativo para Windows x64. |
| `bun run package:linux` | Compila no Linux um aplicativo local descompactado para Linux x64. |
| `bun run package:linux:arm64` | Compila no Linux arm64 um aplicativo local descompactado para Linux arm64. |
| `bun run package:linux:verify` | Compila e verifica no Linux o aplicativo para Linux x64. Execute com `xvfb-run -a` quando não houver uma tela disponível. |
| `bun scripts/create-github-app.ts [--org <org>]` | Cria o GitHub App do BsiBot a partir de `scripts/github-app/manifest.json` usando o fluxo de manifesto. Imprime o Client ID para `src/main/github-connector-config.ts` e grava os secrets do app em `~/.config/bsibot/github-app-<slug>.json` (modo 0600). Depois da execução, habilite Device Flow nas configurações do app. |
| `bun run release:preflight` | Verifica a versão, o estado do Git e os secrets de lançamento do GitHub antes da criação da tag. |
| `bun run dist:mac` | Cria localmente, para este Mac, artefatos DMG e ZIP sem assinatura. |
| `bun run dist:win` | Cria no Windows um instalador NSIS para Windows x64 sem assinatura. |
| `bun run dist:linux` | Cria no Linux um AppImage para Linux x64 sem assinatura. |
| `bun run dist:linux:arm64` | Cria no Linux arm64 um AppImage para Linux arm64 sem assinatura. |
| `bun run release:patch` | Cria o commit e a tag da próxima versão de correção. |
| `bun run mobile:release` | Abre o menu de lançamento mobile: prepara uma versão, compila, marca a versão como disponível ou ignorada em uma loja (com as respectivas opções), registra os destaques do Discord e mostra o estado atual. Cada etapa que altera arquivos abre um pull request. |
| `bun run mobile:release:patch` | Move as notas do aplicativo para iPhone de `apps/mobile/changelog.d` para `apps/mobile/CHANGELOG.md` e define a próxima versão de correção em `app.json`. Também existem `mobile:release:minor` e `mobile:release:major`. |
| `bun run mobile:ota:check` | Mostra a versão do runtime nativo deste checkout e quais versões da loja mobile podem recebê-la como atualização over-the-air. Somente leitura. Consulte [atualizações over-the-air](apps/mobile/README.md#over-the-air-updates). |
| `bun run mobile:ota:publish -- --platform <ios\|android\|all> --message <text>` | Inicia o workflow `Mobile OTA update` para a branch atual (`main` ou `mobile-hotfix/*`): envia o pacote JavaScript aos celulares que usam versões da loja com o mesmo runtime, sem revisão da loja. `--rollout <1-100>` limita os celulares incluídos; `--dry-run` não publica nada. `mobile:ota:rollout` altera a porcentagem, `mobile:ota:rollback` reverte a atualização e `mobile:ota:status` mostra o que o servidor de atualizações oferece a cada build da loja. |
| `bun run mobile:release:ota -- --base <store build tag> --platform <ios\|android\|all>` | Move para uma seção de atualização over-the-air em `apps/mobile/CHANGELOG.md` os arquivos de nota criados depois do build da loja, por exemplo `1.5.0.1`. A versão da loja não muda. |
| `bun run test:mobile-ota` | Executa o servidor de atualização mobile (`apps/mobile-updates`) em um bucket R2 local e usa os comandos reais de publicação. Em seguida, solicita atualizações como um celular faria e verifica assinaturas, hashes de arquivos, rollout, rollback e a proteção de publicação. Offline; grava `.bsibot-build/mobile-ota-e2e/report.json`. |
| `bun run mobile:release:published <ios\|android\|both>` | Registra a data de hoje para uma loja que disponibilizou o build mobile. `/changelog` mostra cada loja e indica "In review" para aquela que ainda está revisando o build. Também ativa as opções dessa loja em `mobile-features-config.ts`. Use `--version x.y.z` para uma versão que não esteja em `app.json` e `--skip-older` para marcar como ignoradas as versões anteriores que a loja ainda esteja revisando. |
| `bun run test:acp-directories` | Executa três agentes ACP falsos pelo driver de provedor `acp`: solicitações de criação, carregamento e retomada incluem as raízes do espaço de trabalho em `additionalDirectories` somente quando o agente informa que aceita esse campo. Offline; grava `.bsibot-build/acp-additional-directories-e2e/report.json`. |
| `bun run test:custom-agents` | Executa dois agentes ACP falsos pelo armazenamento de agentes, pelo agente Check (com a lista de modelos) e pelo roteador de provedores `acp`: IDs de sessão iguais, reinício e retomada, troca e exclusão. Offline; grava `.bsibot-build/custom-acp-agent-e2e/report.json`. |
| `bun run test:mcp-tool-consent` | Executa o app-server real do Codex com um modelo falso, um servidor MCP real e o registro real de atenção. Verifica consentimento de ferramentas nos modos Ask first e Full access, Always allow e reinicialização, recusas e solicitações que permanecem com o usuário (formulários, autenticação e itens parecidos). Exige a CLI do Codex; offline; grava `.bsibot-build/mcp-tool-consent-e2e/report.json`. |
| `bun run test:ui-blocks` | Executa o registro real de atenção e os codecs da Team API nos blocos `ask_ui`: respostas do proprietário, de um administrador, de um membro e de um cliente lançado; recusa de ações privilegiadas pelo membro e por um script local; valor confidencial de formulário que nunca é salvo; ignorar e expirar; e formato de rede `ui-blocks-v1` nos protocolos 6 e 7. Offline; grava `.bsibot-build/ui-blocks-e2e/report.json`. |
| `bun run test:filesystem` | **Online/manual:** executa turnos reais do Codex e do Claude com acesso total a arquivos em espaços de trabalho privados e compartilhados. |
| `bun run test:imagegen` | **Online/manual:** executa um turno real de geração de imagens com acesso total. |
| `bun run test:workspace-only` | **Online/manual:** executa turnos reais de Codex, Claude, Grok e OpenCode no modo Workspace only, tentando gravar fora do espaço permitido. Grava um relatório JSON por provedor em `.bsibot-build/workspace-only-smoke/`. Use `--provider <id>` para selecionar um provedor e `--model <id>` para escolher o modelo. |
| `bun run test:provider-detection` | Testa a detecção local, Load models e Edit de endpoint contra servidores falsos compatíveis com OpenAI neste computador: nenhuma chave durante a varredura, nenhum redirecionamento e a chave salva enviada somente à própria origem. Offline; grava `.bsibot-build/provider-detection-e2e/report.json`. |
| `bun run test:storage-live` | **Online/manual:** verifica turnos isolados do Codex e do Claude em um banco SQLite temporário. |

A publicação nunca cria uma segunda instância do BsiBot. O host mantém a Team API em loopback. Uma página Electron oculta
em sandbox conecta o host aos clientes convidados por WebRTC. O Signal transporta apenas mensagens de configuração
 da conexão. Os dados da equipe usam DataChannels diretos quando possível e o serviço coturn do projeto quando
uma conexão ICE direta falha. O Cloudflare armazena contas, configurações, associações, convites, registros de sessões
lógicas e recursos públicos. Ele não transporta conversas, arquivos, comandos nem mídia do desktop remoto.

O executor de desenvolvimento anuncia o Mobile Connect e o serviço Signal na interface LAN privada preferencial.
Reinicie o executor depois de trocar de rede para que os novos códigos QR incluam o endereço
atual.

A configuração de analytics mobile em produção e as credenciais OpenPanel necessárias estão documentadas em
[BsiBot Mobile](apps/mobile/README.md#openpanel-product-analytics).

`mobile:go:tunnel` expõe somente o servidor de desenvolvimento do Expo. Ele não expõe a API de conta local,
o Signal nem o TURN. Um celular conectado pelo 5G não consegue usar os endereços LAN padrão. Para testar entre redes,
use uma VPN que conecte os dois dispositivos ou forneça endpoints HTTPS e WSS que encaminhem para as portas da API de conta e do Signal desta
pilha de desenvolvimento. Antes de iniciar `bun run dev`, defina `BSIBOT_MOBILE_AUTH_API_URL` com a origem acessível da API de conta
e `REMOTE_SIGNAL_URL` com o endereço acessível do Signal, incluindo `/v1/signal`. Use as portas informadas por `bun run dev:status`; elas podem variar entre worktrees.
Se uma conexão WebRTC direta falhar, `TURN_HOST` deve indicar um serviço coturn acessível e
`TURN_SHARED_SECRET` deve corresponder ao secret desse serviço. Um túnel HTTP não encaminha tráfego TURN.
Gere e leia um novo código Mobile Connect depois de alterar o endereço da API de conta; uma sessão mobile existente
mantém o endereço original.

A saída da conta no mobile remove o login local mesmo quando a API de conta está indisponível. O aplicativo mantém
somente a credencial no armazenamento seguro para tentar revogar a sessão na inicialização, ao voltar ao primeiro plano
e na próxima tentativa de conexão. A revogação remota é concluída quando a API de conta fica acessível.

Para testar manualmente a equipe, `bun run dev:test-client` inicia um ambiente completo com dois clientes. O segundo
cliente usa o perfil `bsibot Dev Test Client wt-<hash>` desta worktree (`bsibot Dev Test Client`
com `--shared`) e a porta 5174 do renderizador. `dev:reset` remove o perfil compartilhado e o perfil antigo
`bsibot Dev Host`. Ele não remove as CLIs de provedores baixadas,
que são compartilhadas por todo o computador. Pressione `Ctrl+C` no terminal do executor
para parar somente os processos iniciados por ele, ou execute `bun run dev:stop` na worktree depois que
esse terminal fechar. Nunca pare uma pilha de desenvolvimento com `pkill -f electron` ou `pkill -f bun`: em uma máquina
com várias worktrees, esses comandos podem encerrar o trabalho de outros checkouts durante uma gravação. Os comandos `dev:status` e `dev:stop` evitam essa situação.

Defina `BSIBOT_DEV_ICE_TRANSPORT_POLICY=relay` antes desse comando para forçar o tráfego da Team API pelo
coturn. Essa opção de teste funciona somente com o renderizador de desenvolvimento. Em produção, o valor é sempre `all`.
Defina também `BSIBOT_DEV_SYNC_PROFILE=1` para que `bun run perf:remote` leia as solicitações do host feitas pelo
cliente desktop.
Defina `BSIBOT_DEV_AWAY_SECONDS=<seconds>` para alterar o período sem atividade no computador antes que um celular receba as notificações do host (30 segundos por padrão); por exemplo, use `5` para testar. Tanto o host
quanto o cliente desktop da pilha leem esse valor. Um aplicativo empacotado o ignora.

O comando normal `check` funciona offline e usa um App Server falso. Scripts de teste de fumaça manuais podem usar a
assinatura autenticada e não devem ser executados no CI.

Os agentes locais usam os modos de execução sem restrições dos provedores. Cada agente começa no próprio
espaço de trabalho persistente `~/bsibot/Agents/<agent-id>` e também recebe `~/bsibot/Shared`; comandos e operações
com arquivos nesses dois locais não têm uma barreira adicional do BsiBot.
Como esses modos são intencionalmente irrestritos, eles também permitem acesso ao host fora desses
diretórios, quando o provedor e o sistema operacional permitem.

### Permissões de desktop remoto no macOS

Para cada conta do macOS, entre na sessão gráfica e abra **Server Settings → Remote desktop access**.
Selecione **Check again** para verificar as permissões de Screen Recording e Accessibility do Sunshine, a disponibilidade da tela
e o estado da sessão gráfica. O painel mostra o nome do Mac e da conta que executa o Sunshine. Conceda as permissões
nessa conta, inclusive quando ela tiver sido criada pelo script de configuração de tenants.

Depois que você publicar um servidor em um Mac, um aviso opcional **Set up remote desktop** abre esse painel. Selecione **Later** para continuar usando o servidor publicado sem configurar o desktop remoto.

Use os botões de permissão para abrir **System Settings → Privacy & Security** no host. Se o Sunshine
não aparecer em uma lista, selecione **Show Sunshine in Finder** e adicione o `Sunshine.app` incluído com o botão **+**.
O macOS pode atribuir o acesso ao aplicativo que inicia o Sunshine; habilite o aplicativo indicado pelo
aviso do sistema. Volte ao BsiBot e verifique novamente. Se for necessário reiniciar, encerre primeiro as sessões remotas.
Uma verificação nunca reinicia uma sessão ativa.

Selecione **Test on this Mac** para fazer um teste local. Se as verificações nativas não estiverem disponíveis, o teste verifica somente o vídeo e desativa a entrada do visualizador. Depois que as verificações forem aprovadas, ele também pode testar o mouse e o teclado. Em outro computador, selecione **Test remote desktop** para fazer um teste remoto.
O teste exige um host de desktop remoto que não esteja em uso. Ele abre um painel de host temporário, mantém
as entradas remotas dentro desse painel e pede que você clique em um alvo e digite um código de quatro dígitos. Confirme se a imagem
está visível e selecione **Finish test**. A entrada local não testa o mouse nem o teclado. O painel
expira após dois minutos. Hosts ou runtimes nativos antigos precisam de uma atualização para oferecer essas verificações.

Uma alteração no código-fonte do runtime nativo invalida os pins de artefatos anteriores. O workflow de CI **Remote desktop runtime**
compila e testa o novo código-fonte e, em seguida, publica e fixa os artefatos verificados pelo fluxo de lançamento existente.
Não reutilize hashes antigos de artefatos com o novo digest do código-fonte.

## Arquitetura

```text
Processo principal do Electron
├── processo local do Codex App Server por stdio JSONL
├── sessão local do Claude Agent SDK por stream JSON
├── log de comandos e projeções de leitura em SQLite
├── handlers IPC tipados e seguros
└── host de navegador WebContentsView em sandbox
    ↕ ponte tipada do preload
Renderizador SolidJS

Cloudflare Workers
└── API de conta TanStack Start + Solid 2
    ├── contas D1, desafios por e-mail, sessões com hash e túneis de equipe
    └── avatares de conta no R2
```

- `src/main` controla o ciclo de vida do Electron, a segurança das janelas, o protocolo local e o registro de IPC.
- `src/backend` controla os adaptadores de provedores, a persistência, o agendamento de mensagens, as transferências e o host do navegador.
- `src/preload` expõe somente a API tipada `window.bsibot`.
- `src/renderer` contém a interface SolidJS.
- `apps/auth-api` contém a API de conta TanStack Start, códigos de e-mail de uso único, limites de requisição e migrações D1. Também serve o site público: a página inicial, `/news`, `/guides` e as páginas do Marketplace em `/marketplace` (Agents, Skills e Apps), `/marketplace/agents/<id>`, `/marketplace/skills/<slug>` e `/plugins/<slug>`. `/plugins` redireciona para `/marketplace/apps`.
- `apps/status` contém a página pública de status em `status.bsiautomacao.com.br`, o script executado pelo workflow `status-page` para verificar os serviços e o script que envia os [webhooks de status](docs/status-webhooks.md) da equipe. O GitHub hospeda a página, então ela continua disponível quando o Cloudflare não está.
- `packages/contracts` contém os contratos entre processos, limites compartilhados e validação pura.
- `packages/i18n` contém os textos da interface em inglês e em outros 14 idiomas, incluindo árabe e hebraico com layout da direita para a esquerda, para desktop, web e mobile. Consulte [docs/i18n.md](docs/i18n.md) para adicionar textos ou um idioma.

Consulte [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para ver a direção das dependências, a propriedade do estado e
as regras para novos módulos.

## Anexos de conversa

Anexe áudios MP3 e vídeos MOV pelo seletor de arquivos ou arrastando e soltando. Os limites são 100 MB por
arquivo, 250 MB por mensagem e 10 arquivos por mensagem. O BsiBot envia o arquivo original ao agente; não
reproduz, decodifica, transcreve nem valida a gravação durante a importação. Gravações danificadas também podem ser
anexadas para inspeção. A análise depende das ferramentas disponíveis para o agente. Outros formatos de áudio ou vídeo
são anexados como os demais tipos de arquivo (veja abaixo). Hosts remotos precisam anunciar a capacidade
`media-attachments`; atualize o host se esse recurso não estiver disponível.

Vídeos MP4 usam os mesmos limites e regras dos arquivos MOV. Hosts remotos também precisam anunciar a capacidade
`mp4-attachments`.

Arquivos ZIP usam os mesmos limites. O BsiBot não extrai nem inspeciona o arquivo: o agente recebe o
arquivo original e o extrai com as próprias ferramentas. Um agente envia um arquivo ZIP de volta com
`bsibot.attach_files_to_response`, e o usuário o baixa da conversa. A opção Abrir mostra o arquivo ZIP
no gerenciador de arquivos em vez de abri-lo. Hosts remotos precisam anunciar a capacidade `zip-attachments`.

Imagens SVG usam os mesmos limites. A conversa mostra um SVG como imagem, mas o agente o recebe como arquivo,
não como imagem: os provedores aceitam somente imagens rasterizadas, então o agente lê o texto do SVG. Abrir mostra o SVG
no gerenciador de arquivos. Hosts remotos precisam anunciar a capacidade `svg-attachments`.

Arquivos de todos os outros tipos usam os mesmos limites, por exemplo, perfis de VPN, certificados e
configurações de infraestrutura. O BsiBot armazena o arquivo sem alterá-lo, sem prévia, e o agente recebe
seu caminho e o lê com as próprias ferramentas. Abrir mostra o arquivo no gerenciador de arquivos. Hosts remotos precisam
anunciar a capacidade `any-file-attachments`. Um host antigo aceita somente os tipos acima e sua
lista de documentos, arquivos de texto, dados e código-fonte.

## Dados locais e limites de rede

- `~/bsibot/Agents/<agent-id>` — um diretório de trabalho por agente. Um perfil criado antes da
  mudança de bot para agente guarda os diretórios em `~/bsibot/Bots`; o aplicativo os move na primeira inicialização, e
  um espaço de trabalho cujo movimento não pôde ser feito continua acessível no local original.
- `~/bsibot/Shared` — arquivos compartilhados intencionalmente entre agentes.
- `~/bsibot/Shared/Transfers` — capturas de mensagens e arquivos gerados gerenciados. Cada transferência contém
  um manifesto `.bsibot-transfer.json` com proprietário, destinatários, tamanho e metadados SHA-256.
- `~/bsibot/Downloads` — downloads do navegador integrado.
- Electron `userData/bsibot.db` — o registro canônico de eventos do BsiBot e as projeções de agentes,
  conversas, vínculos de sessões de provedores, filas, reações e índices de anexos.
- Electron `userData/legacy-backup-v1` — cópias inalteradas dos arquivos importados `bots.json` e
  `mailbox.json`, quando já existiam antes da migração para SQLite.
- `~/Library/Application Support/bsibot/provider-runtimes` — CLIs de provedores que o BsiBot baixa
  e fixa. O armazenamento é compartilhado por todo o computador e fica fora de qualquer perfil, para que todos os perfis
  de desenvolvimento e o aplicativo empacotado usem o mesmo download. `--user-data-dir` mantém o armazenamento nesse diretório
  para que um perfil nomeado explicitamente permaneça independente.
- `~/.codex` — autenticação e histórico de conversas, gerenciados exclusivamente pela CLI do Codex.
- `~/.claude` — autenticação e histórico de sessões, gerenciados exclusivamente pela CLI do Claude.
- `~/.grok` — autenticação e histórico de sessões, gerenciados exclusivamente pela CLI do Grok.
- `~/.gemini` (ou `$GEMINI_HOME`) — autenticação e histórico de sessões, gerenciados exclusivamente pela
  CLI Antigravity usada pelo Gemini.
- `~/.cursor` — autenticação e histórico de sessões, gerenciados exclusivamente pela CLI do Cursor. Um processo Cursor
  confinado mantém suas configurações em `~/.cursor/bsibot-confined`, sem alterar as suas.
- `~/.cline` (ou `$CLINE_DIR`) — autenticação e histórico de sessões, gerenciados exclusivamente pela CLI do Cline.
- `~/.kimi` (ou `$KIMI_SHARE_DIR`) — autenticação e histórico de sessões, gerenciados exclusivamente pela CLI Kimi Code.
- `~/.local/share/devin`, `~/.config/devin` e `~/.devin` (ou as pastas XDG) — autenticação, configurações e
  histórico de sessões, gerenciados exclusivamente pela CLI do Devin.
- `~/.copilot` (ou `$COPILOT_HOME`) — configurações e histórico de sessões, gerenciados exclusivamente pela CLI do
  GitHub Copilot. A autenticação fica no chaveiro do sistema.
- `~/.vibe` (ou `$VIBE_HOME`) — configurações, logs e histórico de sessões, gerenciados exclusivamente pelo Mistral
  Vibe. Quando o arquivo não existe, o BsiBot cria um `trusted_folders.toml` vazio nessa pasta. A autenticação fica no
  chaveiro do sistema ou em `.env`.
- `~/.hermes` (ou `$HERMES_HOME`) — suas configurações, memórias, habilidades, autenticações e histórico de sessões do Hermes Agent.
  O BsiBot lê somente a data de alteração de `auth.json`, `.env` e `config.yaml` para
  detectar uma autenticação.

Excluir um agente remove seu espaço de trabalho, os anexos gerados que pertencem a ele e as entregas endereçadas somente
a esse agente. Uma transferência é mantida se outro agente ainda usar a mesma mensagem.

O BsiBot mantém uma única conversa local estável quando um agente alterna entre Codex, Grok e Claude. Os identificadores de sessão nativos dos
provedores permanecem privados e são usados apenas para retomar o estado do runtime do provedor.

O renderizador Electron nunca é exposto como site público. Ele se comunica com processos locais de CLI
por stdio. Quando o proprietário publica o BsiBot, a Team API autenticada permanece em localhost. O protocolo WebRTC
v3 transporta RPC, eventos e arquivos binários para clientes desktop e mobile. O Expo Go hospeda a
`RTCPeerConnection` mobile em um componente DOM oculto do Expo, então o aplicativo mobile usa o mesmo transporte criptografado
sem precisar de um build nativo de desenvolvimento personalizado. O fluxo da conta se conecta à
API HTTPS do Cloudflare configurada. O cliente armazena apenas um token de sessão criptografado do BsiBot. Códigos de uso único expiram após
10 minutos e são armazenados somente como hashes. Uma tarefa de manutenção diária remove do D1 os registros de autenticação
expirados ou já usados. O navegador integrado usa uma sessão Electron separada e em sandbox, e
não pode acessar `window.bsibot` nem os anexos locais gerenciados.

Para executar seu próprio serviço de conta, Signal e TURN, consulte [Acesso remoto auto-hospedado](docs/self-hosting.md).

Para iniciar rotinas em serviços externos, consulte
[Webhooks](docs/webhooks.md). As solicitações de webhook público exigem que o host esteja online.

## Segurança

Leia [SECURITY.md](SECURITY.md) antes de relatar uma vulnerabilidade. Não inclua credenciais, arquivos
privados, conteúdo de conversas ou diagnósticos confidenciais em uma issue pública.

O acesso local total é uma decisão explícita do produto atual, não uma fronteira de segurança. Relatos são
especialmente úteis quando conteúdo remoto consegue acessar privilégios do Electron, caminhos de anexos gerenciados podem
sair de seus diretórios, a validação do remetente de IPC pode ser contornada ou um agente consegue agir além do acesso
explicado acima.

## Lançamentos

Os lançamentos são orientados por tags. `bun run release:patch`, `release:minor` ou `release:major` prepara a
versão e o changelog. Depois da revisão, crie o commit, execute o preflight e marque a versão com uma tag. Ao enviar a tag, o CI compila uma
versão macOS ARM64 e x64 assinada e notarizada, uma versão Windows x64 assinada e AppImages Linux x64
e arm64 sem assinatura. Depois de publicar a versão, o workflow envia a imagem Docker para
`ghcr.io/bsi-br/bsibot`.
As versões instaladas verificam se há atualizações no GitHub Releases e mostram controles para baixar e reiniciar no menu da conta.
Os secrets de assinatura e o procedimento completo estão documentados em
[docs/RELEASING.md](docs/RELEASING.md).

## Contribuições

O BsiBot não aceita contribuições de fora da organização. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). O
[Código de Conduta](CODE_OF_CONDUCT.md) define as regras de convivência da comunidade.

## Licença e atribuições

Copyright 2026 BSI Sistemas de Automação spółka z ograniczoną odpowiedzialnością.

Licenciado sob a [PolyForm Noncommercial License 1.0.0](LICENSE). Você pode usar, modificar e
distribuir o código para fins não comerciais permitidos. O uso comercial exige uma licença separada
do titular dos direitos autorais. Contato do titular: [licenses@openbot.run](mailto:licenses@openbot.run). As versões até a 0.1.11, inclusive,
continuam disponíveis sob a licença Apache-2.0.
Consulte [NOTICE](NOTICE) para ver as atribuições e os avisos de terceiros.

O BsiBot é um projeto independente cujo código-fonte está disponível e não tem afiliação, endosso nem
patrocínio da OpenAI. OpenAI, ChatGPT e Codex são mencionados somente para descrever a compatibilidade com
os respectivos produtos e serviços.

### Hosts compartilhados do macOS

Para usar um usuário Standard nativo por tenant, instale o DMG normal do BsiBot e o pacote opcional
`bsibot-Host-<VERSION>-arm64.pkg` da mesma versão. O pacote Host oferece os comandos
`sudo bsibot-host setup --create-user client-acme --create-user client-bravo` e
`sudo bsibot-host verify`. `sudo bsibot-host status [--json]` e `sudo bsibot-host watch`
mostram a etapa da atualização, a versão preparada e o estado de trabalho de cada tenant. Não é necessário ter um checkout Git, Bun
nem compilar no host.
Usuários comuns do desktop precisam somente do DMG. Consulte o [guia de implantação do host](docs/multi-tenant-hosting.md)
para ver como adicionar usuários existentes, tratar senhas, atualizar pacotes e executar as verificações necessárias no host de destino.
"# bsiBot" 
