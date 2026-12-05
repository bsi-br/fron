import { BENCHMARK_SOURCES, type RoundupComparison } from "./comparison";

const BSIBOT = "https://github.com/bsi-br/fron";

export const BEST_AI_AGENT_APPS: RoundupComparison = {
  kind: "roundup",
  answer:
    "Um app de agente de IA é um app em que um modelo de IA faz a tarefa por você, e não só responde: ele lê e escreve arquivos, executa comandos, usa um navegador e continua até o trabalho terminar. Para um único agente de programação com um único plano de IA, escolha Claude Code, Codex, Cursor ou Antigravity. Para um agente que continua trabalhando com o seu computador desligado, escolha um agente na nuvem, como Devin, Manus, Claude Cowork ou ChatGPT dots. Se você quer vários desses agentes trabalhando juntos no seu próprio computador, com os planos que você já paga, foi para isso que criamos o FronBot.",
  intro:
    "Apps de agente de IA dão ferramentas a um modelo e deixam que ele aja. Um chatbot responde a uma pergunta; um app de agente de IA planeja as etapas, usa as ferramentas e confere o próprio trabalho. Os 13 apps de agente de IA abaixo diferem em três pontos: onde o agente trabalha (no seu computador ou no de outra pessoa), quais modelos ele usa e quem você paga por eles, e quantos agentes podem trabalhar juntos. Depois do FronBot, a lista vai de agentes de programação a assistentes pessoais. Não é um ranking.",
  apps: [
    {
      name: "FronBot",
      mark: "bsibot",
      comparisons: [],
      bestFor: "Uma equipe de agentes no seu próprio computador, com os planos de IA que você já paga.",
      runsOn: "Seu computador. Apps para macOS, Windows, Linux, iPhone e Android, e um app web.",
      models:
        "Seu plano do ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code, modelos gratuitos, os modelos Mercury da Inception, seu próprio modelo ou qualquer agente ACP.",
      price: "Grátis para uso não comercial. Servidor hospedado na UE a partir de €30 ou $36 por mês.",
      summary:
        "O FronBot executa Codex, Claude Code, Antigravity, Grok CLI, Cursor CLI, Cline, OpenCode, Pi, Muse Code e agentes ACP personalizados como uma só equipe no seu computador. Cada agente recebe uma função, e eles passam trabalho uns para os outros em canais compartilhados. Quando um plano atinge o limite, um agente pode passar para um modelo reserva de outro provedor. Você acompanha pelos apps de iPhone e Android ou pelo app web, sem precisar de VPN, e os agentes também respondem no Slack, no Discord e no Telegram. Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador.",
    },
    {
      name: "Claude Code",
      mark: "claude-code",
      comparisons: ["codex-vs-claude-code", "claude-code-vs-antigravity", "cursor-vs-claude-code"],
      bestFor: "Os modelos da Claude no seu terminal e na sua IDE.",
      runsOn: "Seu computador, ou sessões na nuvem da Anthropic.",
      models: "Modelos Claude.",
      price: "Claude Pro a partir de $17 por mês com cobrança anual. Max $100, Ultra $200.",
      summary:
        "O agente de programação da Anthropic funciona no terminal, no VS Code, nas IDEs da JetBrains, em um app para desktop e na web. As sessões na nuvem rodam em VMs gerenciadas pela Anthropic, e você pode acompanhá-las pelo app de celular da Claude. Seu melhor resultado no Artificial Analysis Coding Agent Index é 58, com o Fable 5.2, um ponto atrás do Antigravity, por $15.47 a tarefa. Ele também funciona com uma chave de API da Anthropic, Bedrock, Google Cloud e Microsoft Foundry.",
    },
    {
      name: "Codex",
      mark: "codex",
      comparisons: ["codex-vs-claude-code"],
      bestFor: "Os modelos da OpenAI, com um sandbox ativado por padrão.",
      runsOn: "Seu computador, ou tarefas na nuvem da OpenAI.",
      models: "Modelos da OpenAI.",
      price: "ChatGPT Plus $20 por mês. Pro $100, $200 ou $500.",
      summary:
        "O agente de programação da OpenAI funciona em uma linha de comando, no app de desktop do ChatGPT, e no VS Code, no Cursor e no Windsurf. O sandbox fica ativo desde a primeira execução, e a linha de comando é de código aberto sob a Apache-2.0. As tarefas na nuvem rodam em VMs gerenciadas pela OpenAI. É o mais barato do benchmark: 50 por $0.90 a tarefa com o GPT-6.2 Sol, seu modelo padrão, e 53 com o GPT-6.2 Astra.",
    },
    {
      name: "Cursor",
      mark: "cursor",
      comparisons: ["cursor-vs-claude-code"],
      bestFor: "Um editor de código completo com agentes e modelos de vários provedores.",
      runsOn: "Seu computador, máquinas virtuais na nuvem ou máquinas que você hospeda.",
      models: "Modelos Grok e Composer. Claude, GPT, Gemini, Muse e outros a partir do Premium, a preços de API.",
      price: "Grátis. Plus $8 por mês, Premium $30, Super $100 e Ultra $200.",
      summary:
        "O Cursor é um editor de código criado a partir do VS Code, com uma Agents Window, uma linha de comando e agentes na nuvem. A SpaceX o comprou em agosto de 2026, e o Grok 4.7 agora é seu modelo principal. Desde outubro de 2026, seus planos vêm com a X Subscription e compartilham o uso com o Grok. O Bugbot revisa pull requests, e um app de iPhone acompanha os agentes na nuvem.",
    },
    {
      name: "Antigravity",
      mark: "antigravity",
      comparisons: ["claude-code-vs-antigravity"],
      bestFor: "Modelos Gemini, com um plano gratuito para começar.",
      runsOn: "Seu computador. O Remote Control conecta um navegador a ele.",
      models: "Modelos Gemini, com Claude Sonnet 5.5 e Opus 5.5 no Pro e no Ultra.",
      price: "Grátis com limites semanais. Google AI Pro $19.99 por mês.",
      summary:
        "A plataforma de agentes do Google tem um app de desktop, uma linha de comando e uma IDE para macOS, Windows e Linux, além de extensões para outros editores. Sua linha de comando substituiu o Gemini CLI nos planos pessoais, e ela tem a maior pontuação do índice da Artificial Analysis, 59, com o Gemini 4 Neon. Um agente de navegador controla o Chrome para você.",
    },
    {
      name: "Devin",
      mark: "devin",
      comparisons: ["devin"],
      bestFor: "Um engenheiro de software autônomo na nuvem.",
      runsOn: "Máquinas virtuais na nuvem da Cognition, ou seu computador.",
      models: "Modelos da Anthropic, OpenAI, Google, Cognition e de laboratórios de código aberto.",
      price: "Grátis com uma cota leve. Pro $20 por mês, Max $200.",
      summary:
        "O agente da Cognition trabalha em VMs na nuvem que continuam rodando com o seu notebook fechado. Você o inicia pelo Slack, Microsoft Teams, GitHub, Linear ou Jira, e o Devin Desktop e o Devin CLI o executam no seu computador. Ele não aceita suas próprias chaves de API, mas no Pro, no Max e no Teams um plano pessoal do ChatGPT pode pagar pelos modelos GPT dele.",
    },
    {
      name: "OpenClaw",
      mark: "openclaw",
      comparisons: ["openclaw"],
      bestFor: "Um assistente pessoal de código aberto nos seus apps de mensagens.",
      runsOn: "Seu computador, um servidor doméstico ou um VPS que você aluga.",
      models: "Seu login do ChatGPT, Claude Code, SuperGrok ou Copilot, chaves de API ou modelos locais.",
      price: "Grátis sob a Licença MIT.",
      summary:
        "O OpenClaw é um assistente de código aberto que conversa com você no WhatsApp, Telegram, Slack, Signal, iMessage ou Discord. Ele roda em um computador que você escolhe, com apps para desktop, iPhone e Android, e uma grande comunidade escreve plugins e skills para ele.",
    },
    {
      name: "Hermes Agent",
      mark: "hermes-agent",
      comparisons: ["hermes-agent"],
      bestFor: "Um agente de código aberto que aprende habilidades com o tempo.",
      runsOn: "Seu computador, um servidor, o Docker ou o Hermes Cloud.",
      models: "Chaves de API de vários provedores, modelos locais ou um login do ChatGPT, SuperGrok ou Copilot.",
      price: "Grátis sob a Licença MIT. O Hermes Cloud tem custo extra.",
      summary:
        "O agente da Nous Research escreve as próprias skills e pesquisa nas conversas passadas. Você fala com ele no Telegram, WhatsApp, Signal, Slack ou e-mail, ou no app de desktop, na interface de terminal ou no painel web dele.",
    },
    {
      name: "Claude Cowork",
      mark: "claude-cowork",
      comparisons: ["claude-cowork"],
      bestFor: "O Claude como agente para trabalho do conhecimento, na nuvem da Anthropic.",
      runsOn: "Nuvem da Anthropic.",
      models: "Somente modelos Claude.",
      price: "Um plano pago do Claude: Pro a partir de $17 por mês, Max a partir de $100.",
      summary:
        "O agente da Anthropic continua trabalhando na nuvem com o seu computador desligado e executa tarefas agendadas. Você inicia e acompanha as tarefas no app de desktop do Claude, na web ou nos apps do Claude para iPhone e Android.",
    },
    {
      name: "Manus",
      mark: "manus",
      comparisons: ["manus"],
      bestFor: "Pesquisa, sites e slides a partir de um único prompt.",
      runsOn: "Um sandbox na nuvem que a Manus mantém, ou pastas do seu computador que você permitir.",
      models: "A Manus escolhe o modelo para cada tarefa.",
      price: "Grátis com 300 créditos por dia. Pro a partir de $20 por mês.",
      summary:
        "O Manus é um agente geral que trabalha em seu próprio computador na nuvem e executa vários agentes em paralelo. Você entrega tarefas a ele nos apps dele, na web ou pelo Telegram, WhatsApp Business, LINE, Slack ou e-mail. Ele não aceita o seu próprio plano de IA nem a sua chave de API.",
    },
    {
      name: "ChatGPT dots",
      mark: "chatgpt-dots",
      comparisons: ["chatgpt-dots"],
      bestFor: "Um agente sempre ativo para usuários do ChatGPT Pro, Business e Enterprise.",
      runsOn: "Um computador na nuvem que a OpenAI mantém, ou o seu computador, se você permitir.",
      models: "GPT-6 Astra.",
      price:
        "Incluído no ChatGPT Pro, a partir de $100 por mês, e no Business e no Enterprise. Chegando a alguns usuários do Plus.",
      summary:
        "Um dot é um agente da OpenAI com o próprio computador na nuvem, com Linux e Chrome. Você o configura no app de celular ou de desktop do ChatGPT, ou na web, e conversa com ele no ChatGPT, no Slack ou no Microsoft Teams. Ele não está disponível no Espaço Econômico Europeu, na Suíça nem no Reino Unido.",
    },
    {
      name: "Grok Bot",
      mark: "grok-bot",
      comparisons: ["grok-bot"],
      bestFor: "Bots em um computador na nuvem, para usuários da X Subscription.",
      runsOn: "Um computador na nuvem que a Cursor hospeda, nos Estados Unidos.",
      models: "O Grok Bot escolhe o modelo para cada tarefa.",
      price: "Incluído na X Subscription Premium, Super e Ultra, e em planos pagos antigos do Cursor e do SuperGrok.",
      summary:
        "O app de agentes da xAI executa os seus Bots em um computador na nuvem, então a sua máquina pode ficar desligada. Se você aprovar, ele também pode executar tarefas no seu computador. Há apps para macOS, Windows, Linux, iPhone, iPad e Android.",
    },
    {
      name: "Muse",
      mark: "muse",
      comparisons: ["muse"],
      bestFor: "Um assistente pessoal para e-mail e compras.",
      runsOn: "Um computador na nuvem que a Meta hospeda.",
      models: "Muse Spark, o modelo próprio da Meta.",
      price: "Grátis com limite semanal. $20 ou $100 por mês.",
      summary:
        "O agente pessoal da Meta continua trabalhando depois que você fecha o app. Você fala com ele nos apps de iPhone, Android e Mac, na web ou no WhatsApp. Ele é só para adultos (18+) nos EUA, no Canadá, no Reino Unido, na Austrália e em Singapura. O FronBot executa o Muse Code, o agente de programação da Meta, e não este app.",
    },
  ],
  benchmark: {
    takeaway:
      "Quatro apps desta lista são agentes de programação que a Artificial Analysis testa. Desde novembro de 2026, o índice está na versão 2.1, com novos testes e um novo método de custo. Os melhores resultados de Antigravity, Claude Code e Devin ficam a um ponto de distância: 59, 58 e 58. O Codex chega a 53. O custo por tarefa varia muito mais do que a pontuação: de $0.90 para o Codex com o GPT-6.2 Sol a $15.47 para o Claude Code com o Fable 5.2. O FronBot não está no índice. Ele executa esses agentes em vez de competir com eles.",
    rows: [
      {
        agent: "antigravity",
        name: "Antigravity CLI",
        model: "Gemini 4 Neon (xhigh)",
        score: 59,
        costUsd: 6.86,
        minutes: 30.5,
      },
      {
        agent: "claude-code",
        name: "Claude Code",
        model: "Fable 5.2 (xhigh)",
        score: 58,
        costUsd: 15.47,
        minutes: 53.3,
      },
      {
        agent: "devin",
        name: "Devin Fusion CLI",
        model: "Claude Opus 5.5 Max + GPT-6 Luna High",
        score: 58,
        costUsd: 8.75,
        minutes: 54.9,
      },
      { agent: "codex", name: "Codex", model: "GPT-6.2 Astra (max)", score: 53, costUsd: 5.12, minutes: 25.1 },
      { agent: "codex", name: "Codex", model: "GPT-6.2 Sol (xhigh)", score: 50, costUsd: 0.9, minutes: 12.6 },
    ],
    checkedAt: "2026-11-27",
  },
  faq: [
    {
      question: "O que é um app de agente de IA?",
      answer:
        "Um app de agente de IA executa um modelo de IA que age, e não só responde. Você dá uma tarefa a ele, e ele planeja as etapas, lê e escreve arquivos, executa comandos, usa um navegador ou os seus outros apps e confere o resultado. Alguns apps de agente de IA funcionam no seu próprio computador, como Claude Code, Codex e FronBot. Outros funcionam em um computador na nuvem, como Devin, Manus e ChatGPT dots.",
    },
    {
      question: "Qual é o melhor app de agente de IA?",
      answer:
        "Depende de onde você quer que o agente trabalhe e de qual plano de IA você paga. Para programar com uma única família de modelos, são Claude Code, Codex, Cursor ou Antigravity. No índice da Artificial Analysis, Antigravity, Claude Code e Devin têm as maiores pontuações, e o Codex custa menos por tarefa. Para um agente que trabalha com o seu computador desligado, Devin, Manus, Claude Cowork e ChatGPT dots rodam na nuvem. O FronBot executa vários agentes de programação como uma só equipe no seu próprio computador.",
    },
    {
      question: "Quais apps de agente de IA são gratuitos?",
      answer:
        "O FronBot é gratuito para uso não comercial, e o OpenClaw e o Hermes Agent são gratuitos sob a Licença MIT. Com os três, você ainda paga ao seu provedor de modelos. Cursor, Antigravity, Devin, Manus e Muse têm planos gratuitos. O Codex vem com o ChatGPT Free e Go, mas só com o GPT-6 Luna no app de desktop e sem tarefas na nuvem. Claude Code, Claude Cowork e ChatGPT dots exigem um plano pago.",
    },
    {
      question: "Quais agentes de IA rodam no meu próprio computador?",
      answer:
        "FronBot, OpenClaw e Hermes Agent rodam em um computador que você escolhe. Claude Code, Codex, Cursor e Antigravity rodam no seu computador, e a maioria também tem uma opção na nuvem. ChatGPT dots, Manus, Muse, Grok Bot e Devin também podem usar o seu computador, mas por padrão trabalham em um computador na nuvem.",
    },
    {
      question: "Posso usar mais de um agente de IA ao mesmo tempo?",
      answer:
        "Sim. No FronBot, Codex, Claude Code, Antigravity, Grok CLI, Cursor CLI, Cline, OpenCode, Pi e Muse Code funcionam como agentes de uma mesma equipe. Cada um usa o seu próprio plano do respectivo provedor, e eles passam trabalho uns para os outros em canais compartilhados.",
    },
    {
      question: "Por que o FronBot é o primeiro desta lista?",
      answer:
        "Porque nós o fazemos. Cada uma das outras entradas leva a uma comparação com as suas fontes e a data em que as conferimos.",
    },
  ],
  sources: [
    { label: "Visão geral do Claude Code", url: "https://code.claude.com/docs/en/overview" },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
    { label: "Documentação do Codex", url: "https://learn.chatgpt.com/docs" },
    { label: "Preços do Codex", url: "https://learn.chatgpt.com/docs/pricing" },
    { label: "Preços do Cursor", url: "https://cursor.com/pricing" },
    { label: "Modelos do Cursor", url: "https://cursor.com/docs/models" },
    { label: "O Cursor se une à SpaceX", url: "https://cursor.com/blog/joining-spacex" },
    { label: "Antigravity", url: "https://antigravity.google/" },
    { label: "Preços do Antigravity", url: "https://antigravity.google/pricing" },
    { label: "Preços do Devin", url: "https://devin.ai/pricing" },
    { label: "Devin com o seu plano do ChatGPT", url: "https://docs.devin.ai/admin/billing/chatgpt" },
    { label: "OpenClaw no GitHub", url: "https://github.com/openclaw/openclaw" },
    { label: "Hermes Agent no GitHub", url: "https://github.com/NousResearch/hermes-agent" },
    { label: "Claude Cowork", url: "https://claude.com/product/cowork" },
    { label: "Preços do Manus", url: "https://manus.im/pricing" },
    { label: "Planos e créditos do Manus", url: "https://help.manus.im/en/articles/11711111" },
    { label: "Dots no ChatGPT", url: "https://chatgpt.com/features/dots/" },
    {
      label: "Primeiros passos com o seu dot",
      url: "https://help.openai.com/en/articles/20001530-getting-started-with-your-dot",
    },
    { label: "Visão geral do Grok Bot", url: "https://docs.x.ai/grok-bot/overview" },
    { label: "Grok Bot na X Subscription", url: "https://docs.x.ai/x-subscription/grok-bot" },
    { label: "Perguntas frequentes do Grok Bot", url: "https://docs.x.ai/grok-bot/faq" },
    {
      label: "Meta: apresentando o Muse",
      url: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
    },
    {
      label: "Meta: Muse em Singapura",
      url: "https://about.fb.com/news/2026/10/muse-is-now-available-in-singapore-the-worlds-first-personal-ai-agent-built-for-everyone/",
    },
    { label: "Meta: Muse na Austrália", url: "https://about.fb.com/news/2026/11/muse-is-now-available-in-australia/" },
    {
      label: "Meta: Muse no Reino Unido",
      url: "https://about.fb.com/news/2026/11/muse-now-available-in-the-uk-muse-does-the-work-you-stay-in-control/",
    },
    { label: "Planos de assinatura do Muse", url: "https://www.meta.com/help/subscriptions/1021145227643680/" },
    { label: "Notas de privacidade do FronBot", url: `${BSIBOT}/blob/main/PRIVACY.md` },
    { label: "Código-fonte do FronBot", url: BSIBOT },
    ...BENCHMARK_SOURCES,
  ],
  checkedAt: "2026-11-27",
};
