import { BENCHMARK_SOURCES, type MatchupComparison } from "./comparison";

const CODEX_DOCS = "https://learn.chatgpt.com/docs";
const CLAUDE_CODE_DOCS = "https://code.claude.com/docs/en";

export const CODEX_VS_CLAUDE_CODE: MatchupComparison = {
  kind: "matchup",
  products: [
    { name: "Codex", mark: "codex", provider: "codex" },
    { name: "Claude Code", mark: "claude-code", provider: "claude" },
  ],
  answer:
    "Codex vs Claude Code: escolha o Claude Code pela pontuação maior, 58 no índice da Artificial Analysis com o Fable 5.2, contra 53 do Codex com o GPT-6.2 Astra. Escolha o Codex pelo custo menor: 53 por $3.20 a tarefa, ou 50 por $0.90 com o padrão GPT-6.2 Sol, contra $7.51 do resultado mais barato do Claude Code que marca 58. Os dois começam em $20 por mês, com o ChatGPT Plus ou o Claude Pro, e os dois rodam no seu computador ou na nuvem. Em geral, o plano que você já paga decide.",
  chooseA: [
    "Você já paga pelo ChatGPT.",
    "O custo por tarefa importa: o GPT-6.2 Sol, o padrão, marca 50 no índice da Artificial Analysis por $0.90 a tarefa.",
    "O sandbox deve ficar ativo desde a primeira execução, sem rede.",
    "Você quer ler o código-fonte. A linha de comando é Apache-2.0.",
  ],
  chooseB: [
    "Você já paga pelo Claude.",
    "Você quer a pontuação maior do índice: 58, com o Fable 5.2 ou o Opus 5.5.",
    "Sua empresa compra o Claude pelo Amazon Bedrock, pelo Google Cloud ou pelo Microsoft Foundry.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos",
      a: "Modelos da OpenAI: GPT-6.2 Astra, GPT-6.2 Sol, GPT-6 Astra, GPT-6.1 Sol, GPT-6.1 Terra e GPT-6 Luna.",
      b: "Modelos Claude: o Opus 5.5 é o padrão, com modelos Sonnet, Haiku e Fable.",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      a: "No seu computador, ou em tarefas na nuvem que rodam em máquinas virtuais gerenciadas pela OpenAI.",
      b: "No seu computador, ou em sessões na nuvem que rodam em máquinas virtuais gerenciadas pela Anthropic.",
    },
    {
      icon: "lock",
      topic: "Sandbox",
      a: "Um sandbox do sistema operacional vem ativado por padrão: sem rede, e gravações apenas no espaço de trabalho.",
      b: "O sandbox do sistema operacional vem desativado por padrão. Ative com /sandbox. Não está disponível no Windows nativo.",
      better: "a",
    },
    {
      icon: "tag",
      topic: "Planos e preço",
      a: "Plus $20 por mês, Pro $100, $200 ou $500, e Business $20 por usuário com cobrança anual, ou $25 mensais. O Free e o Go recebem o GPT-6 Luna no app de desktop, conforme o lançamento avança. Uma chave de API também funciona, sem os recursos na nuvem.",
      b: "Pro $20 por mês, ou $17 com cobrança anual. Max $100, Ultra $200, e assentos Team a $25, ou $20 com cobrança anual. O plano gratuito não inclui o Claude Code. Uma chave de API também funciona.",
    },
    {
      icon: "users",
      topic: "Trabalho em paralelo",
      a: "Subagentes, Git worktrees para conversas em paralelo e muitas tarefas na nuvem ao mesmo tempo.",
      b: "Subagentes, sessões em segundo plano, Git worktrees e muitas sessões na nuvem. As equipes de agentes são experimentais e vêm desativadas por padrão.",
    },
    {
      icon: "phone",
      topic: "Pelo celular",
      a: "O app do ChatGPT para iPhone controla tarefas no seu Mac ou PC com Windows.",
      b: "O app Claude para iPhone e Android acompanha sessões na nuvem e controla sessões no seu computador.",
    },
    {
      icon: "folder",
      topic: "Seus dados",
      a: "No Plus e no Pro, a OpenAI pode usar suas conversas para melhorar seus modelos, a menos que você desative o treinamento. Business, Enterprise e a API: sem treinamento por padrão.",
      b: "No Pro, no Max e no Ultra, a Anthropic só treina com as suas conversas quando você ativa a configuração. Team, Enterprise e a API: sem treinamento por padrão.",
      better: "b",
    },
    {
      icon: "devices",
      topic: "Apps",
      a: "Uma linha de comando para macOS, Linux e Windows. O Codex no app de desktop do ChatGPT para macOS e Windows, com o Linux em prévia. Extensões para o VS Code, o Cursor e o Windsurf.",
      b: "Uma linha de comando para macOS, Linux e Windows. Um app de desktop para macOS e Windows, com o Linux em beta. Extensões para o VS Code e as IDEs da JetBrains, e a web.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      a: "A linha de comando é de código aberto sob a Apache-2.0. A extensão de IDE e a nuvem não são.",
      b: "Proprietário. O repositório do GitHub tem plugins, exemplos e issues, não o código-fonte.",
      better: "a",
    },
  ],
  intro:
    "O Codex é o agente de programação da OpenAI: uma linha de comando, extensões de IDE e o Codex no app de desktop do ChatGPT para Mac e Windows. O Claude Code é o da Anthropic, com uma linha de comando, extensões de IDE e um app de desktop próprio. Eles fazem o mesmo trabalho: ler o seu código, editar arquivos e executar comandos, no seu computador ou na nuvem de quem os criou. Os dois leem regras do seu repositório, usam servidores MCP, skills e hooks, e revisam pull requests no GitHub. As diferenças reais estão em de quem são os modelos que você recebe, quanto custa cada tarefa e qual assinatura você já tem.",
  bothInFronBot:
    "O FronBot executa os dois no seu computador, cada um conectado com o seu próprio plano: o Codex com o ChatGPT, o Claude Code com o Claude. Dê uma função a cada um. Eles passam trabalho um para o outro em um canal compartilhado, e você pode acompanhar pelo celular. Mude um agente de um para o outro e ele mantém a função, o espaço de trabalho e a conversa. Quando um plano atinge o limite, o agente pode passar para um modelo reserva do outro.",
  benchmark: {
    takeaway:
      "O Claude Code marca mais: 58 com o Fable 5.2 em xhigh ou high, e com o Opus 5.5 em max. O Fable 5.2 em high é o mais barato desses resultados, $7.51 e 31 minutos a tarefa. O Codex chega a 53 com o GPT-6.2 Astra, por $3.20 e 17 minutos em xhigh. O padrão dele, o GPT-6.2 Sol em xhigh, marca 50 por $0.90 a tarefa. Desde novembro de 2026, o índice está na versão 2.1, com novos testes e um novo método de custo, então todas as pontuações ficaram menores do que em outubro.",
    rows: [
      {
        agent: "claude-code",
        name: "Claude Code",
        model: "Fable 5.2 (xhigh)",
        score: 58,
        costUsd: 15.47,
        minutes: 53.3,
      },
      { agent: "claude-code", name: "Claude Code", model: "Fable 5.2 (high)", score: 58, costUsd: 7.51, minutes: 31.3 },
      { agent: "claude-code", name: "Claude Code", model: "Opus 5.5 (max)", score: 58, costUsd: 12.61, minutes: 65.3 },
      { agent: "codex", name: "Codex", model: "GPT-6.2 Astra (max)", score: 53, costUsd: 5.12, minutes: 25.1 },
      { agent: "codex", name: "Codex", model: "GPT-6.2 Astra (xhigh)", score: 53, costUsd: 3.2, minutes: 16.5 },
      { agent: "codex", name: "Codex", model: "GPT-6.2 Sol (xhigh)", score: 50, costUsd: 0.9, minutes: 12.6 },
    ],
    checkedAt: "2026-11-27",
  },
  sections: [
    {
      title: "Modelos e os planos que você paga",
      a: "O Codex foi criado para os modelos da OpenAI: GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Sol e GPT-6 Luna. O GPT-6.2 Sol é a escolha do dia a dia, e a OpenAI recomenda o GPT-6.2 Astra para o trabalho completo mais difícil. O Plus custa $20 por mês, o Pro custa $100, $200 ou $500, e o Business custa $20 por assento com cobrança anual. O Free e o Go recebem o GPT-6 Luna no app de desktop conforme o lançamento avança, mas não têm tarefas na nuvem. Os limites são renovados a cada cinco horas, o Pro não tem limite de cinco horas por enquanto, e podem valer tetos semanais. Uma chave de API também funciona, a preços de API, mas você perde recursos da nuvem como a revisão no GitHub.",
      b: "O Claude Code foi criado para os modelos da Claude, com o Opus 5.5 como padrão nos planos pagos. O Pro custa $20 por mês ($17 com cobrança anual), o Max custa $100, o Ultra custa $200, e os assentos Team custam $25 ($20 no plano anual). O plano gratuito do Claude não inclui o Claude Code. Os limites são renovados a cada cinco horas, e os planos pagos têm um teto semanal que o Claude e o Claude Code compartilham. Ele também funciona com uma chave de API da Anthropic, o Amazon Bedrock, o Google Cloud e o Microsoft Foundry.",
    },
    {
      title: "Onde o trabalho acontece",
      a: "O Codex isola o trabalho local em sandbox desde a primeira execução: Seatbelt no macOS, bubblewrap no Linux e um sandbox nativo no Windows. A rede fica desligada e as gravações ficam no espaço de trabalho. As tarefas na nuvem rodam em VMs gerenciadas pela OpenAI e continuam enquanto o seu notebook está em repouso. Dos dois, este é o padrão mais seguro.",
      b: "O Claude Code roda no seu computador por padrão. O sandbox dele (Seatbelt no macOS, bubblewrap no Linux) fica desativado até você ativar, e o Windows nativo não tem um. As sessões na nuvem rodam em uma VM isolada gerenciada pela Anthropic, ou no seu próprio ambiente. Suas credenciais do GitHub nunca entram nessa VM.",
      better: "a",
    },
    {
      title: "Trabalho em paralelo e equipes",
      a: "O Codex executa subagentes em paralelo, e o modo de raciocínio Ultra dele se apoia neles. As Git worktrees permitem executar várias conversas em um projeto, e cada tarefa na nuvem recebe o próprio espaço de trabalho. Você pode iniciar o trabalho a partir do GitHub, do Slack e do Linear. O GitLab está em beta.",
      b: "O Claude Code tem subagentes com contexto próprio e sessões em segundo plano por meio de `claude agents`. As worktrees mantêm o trabalho em paralelo separado, e cada sessão na nuvem roda por conta própria. As equipes de agentes, em que várias sessões trabalham juntas, ainda são experimentais e vêm desativadas por padrão. Você pode iniciar o trabalho a partir do GitHub com @claude, ou do Slack.",
    },
    {
      title: "Dados e privacidade",
      a: "No Plus e no Pro, a OpenAI pode treinar com as suas conversas, a menos que você desative isso nos controles de dados do ChatGPT, que valem também para o Codex. Business, Enterprise, Edu e a API não são usados para treinamento por padrão. Enterprise e Edu também têm controles de retenção e de residência de dados.",
      b: "No Free, no Pro, no Max e no Ultra, a Anthropic só treina com os seus dados se você ativar a configuração. Com ela ativada, os dados são guardados por 5 anos. Com ela desativada, por 30 dias. Team, Enterprise e a API não são usados para treinamento, a menos que você aceite, e o Enterprise pode ter retenção zero de dados. Aceitar por escolha vence recusar depois, então o Claude Code leva esta.",
      better: "b",
    },
  ],
  faq: [
    {
      question: "Qual é melhor para programar, o Codex ou o Claude Code?",
      answer:
        "No Artificial Analysis Coding Agent Index, o Claude Code marca mais: 58 com o Fable 5.2 ou o Opus 5.5, contra 53 do Codex com o GPT-6.2 Astra. O Codex custa menos: 53 por $3.20 a tarefa, e 50 por $0.90 com o GPT-6.2 Sol, contra $7.51 a $15.47 dos resultados do Claude Code que marcam 58. Além dos números, o plano que você já paga costuma decidir.",
    },
    {
      question: "Posso usar o Codex e o Claude Code juntos?",
      answer:
        "Sim. No FronBot, cada um é um agente com a própria função, conectado com o seu próprio plano do ChatGPT ou do Claude. Eles passam trabalho um para o outro em um canal compartilhado no seu computador, e você os acompanha pelo app do FronBot no celular.",
    },
    {
      question: "Quanto custam o Codex e o Claude Code?",
      answer:
        "Os dois começam em $20 por mês: o ChatGPT Plus para o Codex, o Claude Pro para o Claude Code. O Claude Pro cai para $17 por mês se você paga anualmente. Para limites maiores, o Claude Max custa $100 e o Claude Ultra $200 por mês, e o ChatGPT Pro custa $100, $200 ou $500. O custo por tarefa difere mais: no índice da Artificial Analysis, o resultado padrão do Codex custa $0.90 a tarefa, e os resultados do Claude Code que marcam 58 custam de $7.51 a $15.47. O ChatGPT Free e o Go recebem o GPT-6 Luna no app de desktop conforme o lançamento avança. O plano gratuito do Claude não inclui o Claude Code.",
    },
    {
      question: "Existe um app de desktop do Codex para Mac?",
      answer:
        "Sim. O Codex está no app de desktop do ChatGPT para macOS e Windows, e um app para Linux está em prévia para Ubuntu, Debian, Fedora e Arch. A linha de comando do Codex também roda no macOS, no Linux e no Windows. O Claude Code tem um app de desktop próprio para macOS e Windows, com o Linux em beta.",
    },
    {
      question: "O Codex é de código aberto? E o Claude Code?",
      answer:
        "A linha de comando do Codex é, sob a Apache-2.0, em openai/codex no GitHub. A extensão de IDE e o Codex Cloud não são. O Claude Code é proprietário. O repositório dele no GitHub tem plugins, exemplos e issues, não o código-fonte.",
    },
    {
      question: "O Codex e o Claude Code treinam com o meu código?",
      answer:
        "Nos planos pessoais, tudo se resume a uma configuração. O ChatGPT Plus e o Pro treinam com as suas conversas, a menos que você desative. O Claude Pro, o Max e o Ultra só treinam se você ativar. Nos planos empresariais e na API, nenhum dos dois treina com os seus dados por padrão.",
    },
    {
      question: "Posso usar uma chave de API em vez de um plano?",
      answer:
        "Sim, nos dois. O Codex aceita uma chave de API da OpenAI na linha de comando, no SDK e na extensão de IDE, a preços de API, mas as tarefas na nuvem exigem login no ChatGPT. O Claude Code aceita uma chave de API da Anthropic e também roda pelo Amazon Bedrock, pelo Google Cloud e pelo Microsoft Foundry.",
    },
  ],
  sources: [
    { label: "Documentação do Codex", url: CODEX_DOCS },
    { label: "Preços do Codex", url: `${CODEX_DOCS}/pricing` },
    { label: "Modelos do Codex", url: `${CODEX_DOCS}/models` },
    { label: "Sandbox do Codex", url: `${CODEX_DOCS}/sandboxing` },
    { label: "Ambientes na nuvem do Codex", url: `${CODEX_DOCS}/environments/cloud-environments` },
    { label: "Subagentes do Codex", url: `${CODEX_DOCS}/agent-configuration/subagents` },
    { label: "Git worktrees do Codex", url: `${CODEX_DOCS}/environments/git-worktrees` },
    { label: "Codex remoto", url: `${CODEX_DOCS}/remote` },
    { label: "Codex no celular", url: `${CODEX_DOCS}/mobile` },
    { label: "App do Codex", url: `${CODEX_DOCS}/app` },
    { label: "Codex para Linux", url: `${CODEX_DOCS}/linux/linux-app` },
    { label: "Extensão de IDE do Codex", url: `${CODEX_DOCS}/codex/ide` },
    { label: "Codex de código aberto", url: `${CODEX_DOCS}/open-source` },
    { label: "Autenticação do Codex", url: `${CODEX_DOCS}/auth` },
    { label: "Novidades do Codex", url: `${CODEX_DOCS}/whats-new` },
    {
      label: "Usando o Codex com o seu plano do ChatGPT",
      url: "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan",
    },
    { label: "openai/codex no GitHub", url: "https://github.com/openai/codex" },
    { label: "Visão geral do Claude Code", url: `${CLAUDE_CODE_DOCS}/overview` },
    { label: "Instalação do Claude Code", url: `${CLAUDE_CODE_DOCS}/setup` },
    { label: "Configuração de modelos do Claude Code", url: `${CLAUDE_CODE_DOCS}/model-config` },
    { label: "Sandbox do Claude Code", url: `${CLAUDE_CODE_DOCS}/sandboxing` },
    { label: "Claude Code na web", url: `${CLAUDE_CODE_DOCS}/claude-code-on-the-web` },
    { label: "Equipes de agentes do Claude Code", url: `${CLAUDE_CODE_DOCS}/agent-teams` },
    { label: "Worktrees do Claude Code", url: `${CLAUDE_CODE_DOCS}/worktrees` },
    { label: "Claude Code no celular", url: `${CLAUDE_CODE_DOCS}/mobile` },
    { label: "Claude Code para desktop", url: `${CLAUDE_CODE_DOCS}/desktop` },
    { label: "Uso de dados do Claude Code", url: `${CLAUDE_CODE_DOCS}/data-usage` },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
    {
      label: "Use o Claude Code com o seu plano Team ou Enterprise",
      url: "https://support.claude.com/en/articles/11845131-use-claude-code-with-your-team-or-enterprise-plan",
    },
    { label: "Licença do Claude Code", url: "https://github.com/anthropics/claude-code/blob/main/LICENSE.md" },
    ...BENCHMARK_SOURCES,
  ],
  checkedAt: "2026-11-27",
};
