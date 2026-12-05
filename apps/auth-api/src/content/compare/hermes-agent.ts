import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const HERMES_DOCS = "https://hermes-agent.nousresearch.com/docs";

export const HERMES_AGENT_COMPARISON: Comparison = {
  rival: { name: "Hermes Agent", mark: "hermes-agent" },
  answer:
    "Os dois apps executam agentes de IA no seu próprio computador. Escolha o FronBot se você quer que Codex, Claude Code, Gemini e Grok CLI trabalhem em equipe com os planos que você já paga, incluindo Claude Pro ou Max e Google AI Pro, e acessá-los por apps para iPhone e Android. Escolha o Hermes Agent se você quer um agente de código aberto sob a licença MIT que aprende skills ao longo do tempo e conversa com você em apps de mensagens como WhatsApp ou Signal.",
  chooseFronBot: [
    "Você paga pelo Claude Pro ou Max, ou pelo Google AI Pro ou Ultra, e quer que seus agentes usem esse plano.",
    "Você quer Codex, Claude Code, Gemini, Grok CLI, Cursor CLI, Cline, Pi e Muse Code como agentes em uma só equipe, cada um com sua própria função.",
    "Você quer apps para iPhone e Android que se conectam ao seu próprio computador.",
    "Colegas precisam participar dos seus agentes em um único host de equipe, com canais e arquivos compartilhados.",
  ],
  rivalPlans:
    "O Hermes Agent usa chaves de API de muitos provedores e entra com ChatGPT, SuperGrok ou GitHub Copilot. Como modelo dele, um plano do Claude só funciona no Max com créditos de uso extra, e um plano Gemini para consumidores não funciona.",
  chooseRival: [
    "Você quer um agente que cria suas próprias skills e pesquisa suas conversas anteriores.",
    "Você quer conversar com ele no WhatsApp, no Signal ou por e-mail.",
    "Você precisa da licença MIT, por exemplo para uso comercial.",
    "Você quer que a Nous Research o hospede para você no Hermes Cloud.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Chaves de API de muitos provedores, OpenRouter e modelos locais. Entre com ChatGPT, SuperGrok ou GitHub Copilot. Como modelo dele, um plano do Claude só funciona no Max com créditos de uso extra; um plano Gemini para consumidores não funciona.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que executa o FronBot.",
      rival:
        "No seu computador, em um servidor ou no Docker. O Hermes Cloud, que a Nous Research hospeda, custa um valor diário mais os modelos que você usa.",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "As tarefas agendadas rodam no servidor ou no computador na nuvem que executa o Hermes. Em um notebook, elas param enquanto o Hermes está parado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Apps de mensagens como Telegram, WhatsApp, Signal e Slack, que transportam suas mensagens. Nenhum app nativo para iPhone ou Android é informado.",
      better: "bsibot",
    },
    {
      icon: "refresh",
      topic: "Modelos de backup",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Quando um provedor tem limites de uso ou erros de servidor, o Hermes Agent passa sozinho para modelos de backup de outros provedores, na ordem que você definir.",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Um cofre criptografado no seu computador guarda logins, cartões de pagamento e endereços. Senhas e números de cartão vão só para a página, e o Hermes pergunta a você antes de cada preenchimento de cartão. Ele também usa 1Password ou Bitwarden.",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Push-to-talk no terminal e respostas faladas no Telegram e no Discord. O reconhecimento de fala pode rodar no seu computador, sem chave de API.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival: "Telegram, Discord, Slack, WhatsApp, Signal, SMS, e-mail, Matrix e cerca de 20 outros.",
      better: "rival",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "10 subagentes ao mesmo tempo por padrão, e você pode definir mais. Bots com funções próprias conversam em chats em grupo de até seis. Várias pessoas podem usar uma instância do Hermes por apps de mensagens, com uma lista de permissões.",
      better: "bsibot",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Workspaces, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as requisições que você envia.",
      rival:
        "Conversas, memória e skills ficam em ~/.hermes no seu computador, sem telemetria. O provedor que você escolhe recebe as requisições que você envia.",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Gratuito para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Gratuito sob a licença MIT, inclusive para uso comercial. Não é necessária conta. Você paga ao seu provedor de modelos e ao Hermes Cloud, se usá-lo.",
      better: "rival",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "Em qualquer lugar: você mesmo o executa. O Hermes Cloud usa o mais próximo de 14 locais na Europa, América do Norte, Ásia e Austrália. A interface está em 17 idiomas.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "Uma linha de comando, uma interface de terminal, um painel web e o Hermes Desktop para macOS, Windows e Linux. A linha de comando também roda no Android, no Termux. Nenhum app para iPhone ou Android é informado.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "No GitHub, sob a Licença MIT.",
    },
  ],
  intro:
    "O FronBot e o Hermes Agent são parecidos: os dois executam agentes de IA no computador que você escolher, mantêm suas conversas lá e publicam seu código-fonte. A diferença está no que é um agente. No FronBot, cada agente é uma ferramenta de programação do provedor cujo plano você paga, e os agentes trabalham em equipe. O Hermes Agent é um agente próprio que chama um modelo por uma API, aprende skills enquanto trabalha e pode executar vários Bots com nome.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Hermes Agent chama um modelo por uma API. Ele funciona com muitos provedores, OpenRouter e Nous Portal, e com modelos locais em qualquer servidor compatível com a OpenAI, como Ollama ou vLLM. Ele pode entrar com uma conta do ChatGPT, uma assinatura SuperGrok ou X Premium+, ou o GitHub Copilot. Como modelo dele, um plano do Claude só funciona no Max, e nesse caso ele usa apenas os créditos de uso extra que você compra; com o Claude Pro, você precisa de uma chave de API. Não há como usar um plano Gemini para consumidores: o Gemini exige uma chave de API do Google.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Hermes Agent roda no seu computador, em um servidor ou no Docker. Seus comandos podem rodar nesse computador, no Docker, por SSH ou em sandboxes na nuvem como Modal e Daytona. O Hermes Cloud o executa em um computador que a Nous Research hospeda, por um valor diário, e os modelos e as ferramentas que ele usa custam à parte. Em um notebook, as tarefas param enquanto o Hermes está parado.",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Hermes Agent chega ao seu celular por apps de mensagens: Telegram, WhatsApp, Signal, Slack, SMS, e-mail, iMessage pelo BlueBubbles e muitos outros. Suas mensagens passam então pelo serviço de mensagens que você escolher. O Hermes Desktop também pode se conectar a um backend do Hermes em outro computador. A documentação não informa nenhum app nativo para iPhone ou Android.",
      better: "bsibot",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "O Hermes Agent inicia até 10 subagentes ao mesmo tempo por padrão, e você pode definir um limite maior. No Bot Mode, cada Bot tem sua própria função, modelo, memória e skills; os Bots conversam em chats em grupo de até seis e enviam mensagens uns aos outros. Skills incluídas podem passar trabalho de programação para o Claude Code, o Codex ou o OpenCode. Várias pessoas podem usar uma instância do Hermes por apps de mensagens como Slack ou Telegram, e uma lista de permissões controla quem pode conversar com ela.",
      better: "bsibot",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda workspaces, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda apenas seu perfil, participações em equipes, convites, sessões de login e as configurações que permitem que os dispositivos se encontrem.",
      rival:
        "O Hermes Agent guarda conversas, memória e skills em ~/.hermes no computador que o executa, com suas sessões em SQLite. A Nous Research diz que o Hermes Agent não coleta telemetria, dados de uso nem análises, e que as chamadas de API vão apenas para o provedor que você configurou.",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Hermes Agent?",
      answer:
        "Sim. Os dois executam agentes de IA no seu próprio computador e mantêm suas conversas lá. O FronBot executa em equipe as ferramentas de programação dos provedores que você paga, como Codex e Claude Code. O Hermes Agent é um loop de agente próprio que chama um modelo por uma API.",
    },
    {
      question: "Qual é a principal diferença entre o FronBot e o Hermes Agent?",
      answer:
        "O que é um agente. Um agente do FronBot é a própria ferramenta de programação de um provedor, como o Codex com seu plano do ChatGPT ou o Claude Code com seu plano do Claude, e vários agentes trabalham em equipe. O Hermes Agent é um loop de agente próprio sobre muitos provedores de modelos. Ele aprende skills enquanto trabalha e conversa com você em apps de mensagens.",
    },
    {
      question: "Posso usar minha assinatura do Claude com o Hermes Agent?",
      answer:
        "Como modelo do próprio Hermes Agent, só no Claude Max, e nesse caso ele usa apenas os créditos de uso extra que você compra, não o uso do próprio plano. Com o Claude Pro, você precisa de uma chave de API. A skill do Claude Code que acompanha o Hermes também pode passar trabalho de programação para o Claude Code com seu plano Pro ou Max. No FronBot, o Claude Code é o próprio agente e usa seu plano do Claude.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "Posso usar modelos locais?",
      answer:
        "Sim, nos dois. No FronBot, um agente pode usar qualquer servidor compatível com a OpenAI pelo OpenCode, inclusive um modelo no seu próprio computador. O Hermes Agent funciona com qualquer servidor compatível com a OpenAI, como Ollama, vLLM ou llama.cpp.",
    },
    {
      question: "O Hermes Agent é de código aberto?",
      answer:
        "Sim. O Hermes Agent está no GitHub sob a Licença MIT, que também permite uso comercial. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
    {
      question: "O Hermes Agent tem app para celular?",
      answer:
        "A documentação não informa nenhum app nativo para iPhone ou Android. Você acessa o Hermes Agent pelo celular por apps de mensagens como Telegram, WhatsApp ou Signal. O FronBot tem apps para iPhone e Android que se conectam ao seu próprio computador por uma conexão criptografada.",
    },
    {
      question: "Minhas conversas saem do meu computador?",
      answer:
        "Nos dois, suas conversas ficam no computador que executa o app, e o provedor de modelos que você escolhe recebe as requisições. No Hermes Agent, um app de mensagens que você conecta também transporta essas mensagens.",
    },
    {
      question: "Os agentes continuam trabalhando com o notebook fechado?",
      answer:
        "Sim, nos dois, quando rodam em um computador que fica ligado. Com o FronBot, execute-o em um desktop, em um servidor ou em um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular. O Hermes Agent pode rodar em um servidor ou no Hermes Cloud por um valor diário.",
    },
    {
      question: "Quanto custam o FronBot e o Hermes Agent?",
      answer:
        "Os dois apps são gratuitos. O FronBot é gratuito para uso não comercial. O Hermes Agent é gratuito sob a Licença MIT. Nos dois, você paga ao seu provedor de modelos. O Hermes Cloud custa a partir de $0.56 por dia por uma instância Medium em execução, mais os modelos e as ferramentas que ela usa.",
    },
  ],
  sources: [
    { label: "Hermes Agent no GitHub", url: "https://github.com/NousResearch/hermes-agent" },
    { label: "Provedores de IA do Hermes Agent", url: `${HERMES_DOCS}/integrations/providers` },
    { label: "Perguntas frequentes do Hermes Agent", url: `${HERMES_DOCS}/reference/faq` },
    { label: "Plataformas compatíveis com o Hermes Agent", url: `${HERMES_DOCS}/getting-started/platform-support` },
    { label: "Hermes Desktop", url: `${HERMES_DOCS}/user-guide/desktop` },
    { label: "Mensagens do Hermes Agent", url: `${HERMES_DOCS}/user-guide/messaging/` },
    { label: "Subagentes do Hermes Agent", url: `${HERMES_DOCS}/user-guide/features/delegation` },
    { label: "Hermes Agent Bot Mode", url: `${HERMES_DOCS}/user-guide/bot-mode` },
    {
      label: "Skill do Claude Code no Hermes Agent",
      url: `${HERMES_DOCS}/user-guide/skills/bundled/autonomous-ai-agents/autonomous-ai-agents-claude-code`,
    },
    { label: "Hermes Cloud", url: "https://portal.nousresearch.com/cloud" },
    {
      label: "Pacotes de idiomas do Hermes Agent",
      url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/language-packs",
    },
    {
      label: "Provedores de backup do Hermes Agent",
      url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/fallback-providers",
    },
    {
      label: "Cofre de credenciais do Hermes Agent",
      url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/credential-vault",
    },
    {
      label: "Modo de voz do Hermes Agent",
      url: "https://hermes-agent.nousresearch.com/docs/user-guide/features/voice-mode",
    },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
