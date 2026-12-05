import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const OPENCLAW_DOCS = "https://docs.openclaw.ai";

export const OPENCLAW_COMPARISON: Comparison = {
  rival: { name: "OpenClaw", mark: "openclaw" },
  answer:
    "FronBot e OpenClaw são parecidos: os dois rodam agentes de IA no seu próprio computador, usam os planos de IA que você já paga e têm apps para desktop, iPhone e Android. Escolha o FronBot se você quer que Codex, Claude Code, Gemini e Grok CLI trabalhem como uma equipe de agentes separados, e acessá-los pelo celular de qualquer lugar, sem VPN. Escolha o OpenClaw se você quer um único assistente pessoal que conversa com você no WhatsApp, Signal ou iMessage, sob a licença MIT.",
  chooseFronBot: [
    "Você quer Codex, Claude Code, Gemini, Grok CLI, Cursor CLI, Cline, Pi e Muse Code como agentes separados em uma equipe, cada um com sua função.",
    "Você quer que o celular acesse seus agentes de qualquer lugar, sem VPN, túnel ou endereço público para configurar.",
    "Você paga pelo Google AI Pro ou Ultra e quer que seus agentes usem esse plano.",
    "Você quer seus agentes trabalhando 24 horas por dia, 7 dias por semana, sem configurar uma VPS: use um servidor FronBot hospedado.",
  ],
  rivalPlans:
    "O OpenClaw entra com ChatGPT ou Codex, um login do Claude Code, SuperGrok ou X Premium e GitHub Copilot, ou usa chaves de API e modelos locais. O Gemini exige uma chave de API ou o Vertex AI: o OpenClaw não oferece um novo login do Google.",
  chooseRival: [
    "Você quer conversar com seu assistente no WhatsApp, Signal ou iMessage.",
    "Você precisa da licença MIT, por exemplo para uso comercial.",
    "Você quer muitos plugins e skills de uma grande comunidade de código aberto.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Entre com ChatGPT, um login do Claude Code, SuperGrok ou X Premium, ou GitHub Copilot. Ou use chaves de API e modelos locais. O Gemini exige uma chave de API ou o Vertex AI; um plano Gemini para consumidores não funciona.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot.",
      rival:
        "No computador que roda o OpenClaw Gateway: seu próprio computador, um servidor doméstico ou uma VPS que você aluga.",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "As tarefas agendadas rodam no computador que roda o Gateway. Em um notebook, a suspensão e as reinicializações o interrompem. O OpenClaw não tem nível hospedado: para trabalho 24 horas por dia, 7 dias por semana, ele recomenda uma VPS que você aluga, configura e atualiza por SSH.",
      better: "bsibot",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Os apps para iPhone e Android se conectam ao Gateway pela sua rede local, uma tailnet como o Tailscale, um túnel SSH ou um endereço HTTPS público que você configura. Apps de mensagens como WhatsApp e Telegram também funcionam, e carregam as suas mensagens.",
      better: "bsibot",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Depois de limites de uso, erros de cobrança e timeouts, o OpenClaw tenta suas outras contas no mesmo provedor e depois os modelos de reserva que você listar. Um modelo que você escolheu à mão para uma sessão não muda.",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "O OpenClaw recomenda que você mesmo entre nos sites no navegador dele. Em um Mac, ele pode entrar com o 1Password: você confirma cada uso, e a senha nunca chega ao modelo. O OpenClaw não informa cartões de pagamento.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "O modo Talk no Mac, iPhone e Android escuta, responde em voz alta e para quando você fala. Um modelo local pode ler as respostas em um Mac, mas o reconhecimento de fala pode usar o serviço online da Apple.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival: "WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Microsoft Teams, Matrix e mais de 20 outros.",
      better: "rival",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "Vários agentes isolados em um só Gateway, cada um com seu espaço de trabalho, e subagentes para trabalho em paralelo. Os agentes podem rodar pelo Codex, Claude Code ou Gemini CLI. Uma equipe pode compartilhar um Gateway, com sessões compartilhadas e funções.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia.",
      rival: "Sessões, memória e configurações ficam em ~/.openclaw no computador que roda o Gateway.",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Grátis sob a licença MIT, inclusive para uso comercial. Sem assinatura e sem nível hospedado. Você paga ao seu provedor de modelo e, se alugar uma, a uma VPS.",
      better: "rival",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival: "Em qualquer lugar: você mesmo o executa, e não há versão hospedada. A Control UI está em 21 idiomas.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival: "macOS, Windows e Linux, apps para iPhone e Android, uma Control UI web e uma linha de comando.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "No GitHub, sob a MIT License.",
    },
  ],
  intro:
    "O OpenClaw começou como Warelay, um gateway de WhatsApp, depois se chamou Clawdbot e Moltbot, e recebeu seu nome atual em janeiro de 2026. Como o FronBot, ele roda agentes de IA em um computador que você escolhe, guarda seus dados ali, funciona com os planos de IA que você paga e tem apps para desktop e celular. A diferença está em como os agentes são organizados e em como você chega até eles. No FronBot, a ferramenta de programação de cada provedor é um agente próprio em uma equipe, e o seu celular se conecta de qualquer lugar. O OpenClaw é um assistente pessoal que roda em um Gateway: ele pode executar seus turnos pelo Codex, Claude Code ou Gemini CLI, e conversa com você por apps de mensagens.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O OpenClaw entra com uma conta do ChatGPT ou um login do Codex, reaproveita um login do Claude Code no mesmo computador e recomenda o login do Grok com uma assinatura SuperGrok ou X Premium. Ele também funciona com o GitHub Copilot, chaves de API de muitos provedores e modelos locais por meio do Ollama, LM Studio, vLLM ou llama.cpp. O Gemini exige uma chave de API do Google ou o Vertex AI: o OpenClaw não oferece um novo login do Gemini CLI ou do Antigravity, porque o Google encerrou esse login para o Gemini CLI de consumidores e os termos do Antigravity proíbem ferramentas de terceiros.",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O OpenClaw roda em um Gateway no computador que você escolhe. Os apps de desktop instalam o Gateway para você; você também pode rodá-lo em um servidor doméstico, no Docker ou em uma VPS. As tarefas agendadas e um heartbeat regular rodam no Gateway. Em um notebook, a suspensão, as quedas de rede e as reinicializações o desconectam, então o OpenClaw recomenda uma VPS para trabalho 24 horas por dia, 7 dias por semana.",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "Os apps do OpenClaw para iPhone e Android se conectam ao Gateway pela sua rede local ou por uma tailnet. Por padrão, o Gateway escuta apenas no próprio computador; para acessá-lo de fora, o OpenClaw recomenda o Tailscale, um túnel SSH ou um endereço HTTPS público que você configura. Você também pode conversar com o OpenClaw no WhatsApp, Telegram, Slack, Discord, Signal, iMessage e muitos outros; suas mensagens passam então pelo serviço de mensagens que você escolher.",
      better: "bsibot",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "Um Gateway do OpenClaw pode rodar vários agentes isolados, cada um com seu espaço de trabalho e histórico de sessões, e as mensagens vão para o agente certo por regras. Um agente pode executar seus turnos pelo Codex, Claude Code ou Gemini CLI, e pode iniciar subagentes, 5 ativos em cada sessão por padrão. Pelo ACP, ele também pode delegar trabalho ao Claude Code, Codex, Cursor, Gemini CLI e outros. Uma equipe pode compartilhar um Gateway, com sessões compartilhadas e funções; o OpenClaw diz que um Gateway é um único domínio de confiança, para pessoas que já confiam umas nas outras.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados de navegação em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, participações em equipes, convites, sessões de login, as configurações que permitem aos dispositivos se encontrarem e quaisquer modelos de agente que você publicar. A análise de uso do produto, que nunca inclui conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "O OpenClaw guarda configurações, sessões e memória em ~/.openclaw no computador que roda o Gateway, com o histórico de sessões em SQLite e a memória em arquivos Markdown. Uma verificação diária de atualização vem ativada por padrão e envia a versão do app e detalhes do sistema; as estatísticas anônimas de uso de recursos ficam desativadas até você ativá-las. O OpenClaw diz que skills de terceiros e mensagens recebidas são entrada não confiável.",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao OpenClaw?",
      answer:
        "Sim. Os dois rodam agentes de IA no seu próprio computador e mantêm seus dados lá. O FronBot roda como equipe as ferramentas de programação dos provedores que você paga, como Codex e Claude Code, e o seu celular as acessa de qualquer lugar. O OpenClaw é um assistente pessoal que roda em um Gateway e conversa com você em apps de mensagens.",
    },
    {
      question: "O OpenClaw é o mesmo que Clawdbot ou ClawBot?",
      answer:
        "O OpenClaw começou como Warelay e depois se chamou Clawdbot. Virou Moltbot em janeiro de 2026 e OpenClaw poucos dias depois. O ClawBot, da Ipsion AI, é um produto diferente e hospedado, e diz que não faz parte do projeto OpenClaw.",
    },
    {
      question: "Qual é a principal diferença entre o FronBot e o OpenClaw?",
      answer:
        "Como os agentes são organizados e como você chega até eles. No FronBot, a ferramenta de programação de cada provedor, como o Codex com seu plano do ChatGPT ou o Claude Code com seu plano do Claude, é um agente próprio, e os agentes trabalham como equipe. O OpenClaw é um único assistente que pode executar seus turnos pelo Codex, Claude Code ou Gemini CLI, e você o acessa por apps de mensagens ou pelos apps dele na sua rede.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "Posso usar minha assinatura do Claude ou do Gemini com o OpenClaw?",
      answer:
        "Claude, sim: o OpenClaw pode reaproveitar um login do Claude Code no mesmo computador, e esse uso conta nos limites do seu plano. Gemini, não: o OpenClaw exige uma chave de API do Google ou o Vertex AI, e não oferece um novo login com conta do Google.",
    },
    {
      question: "Posso acessar meus agentes pelo celular?",
      answer:
        "Sim, nos dois. Os apps do FronBot se conectam de qualquer lugar por uma conexão criptografada entre seus dispositivos, sem VPN. Os apps do OpenClaw se conectam pela sua rede local, uma tailnet, um túnel SSH ou um endereço HTTPS público que você configura, e você também pode conversar com o OpenClaw em apps de mensagens como WhatsApp ou Telegram.",
    },
    {
      question: "O OpenClaw é de código aberto?",
      answer:
        "Sim. O OpenClaw está no GitHub sob a MIT License, que também permite uso comercial. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
    {
      question: "Minhas conversas saem do meu computador?",
      answer:
        "Nos dois, suas conversas ficam no computador que roda o app, e o provedor de modelo que você escolhe recebe as solicitações. No OpenClaw, um app de mensagens que você conecta também carrega essas mensagens.",
    },
    {
      question: "Os agentes continuam trabalhando com meu notebook fechado?",
      answer:
        "Sim, nos dois, quando rodam em um computador que fica ligado. No FronBot, rode-o em um desktop, um servidor ou um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular. O OpenClaw recomenda uma VPS ou um servidor doméstico para o seu Gateway.",
    },
    {
      question: "Quanto custam o FronBot e o OpenClaw?",
      answer:
        "Os dois apps são grátis. O FronBot é grátis para uso não comercial. O OpenClaw é grátis sob a MIT License, sem assinatura e sem nível hospedado. Nos dois, você paga ao seu provedor de modelo.",
    },
  ],
  sources: [
    { label: "OpenClaw no GitHub", url: "https://github.com/openclaw/openclaw" },
    { label: "OpenClaw", url: "https://openclaw.ai" },
    { label: "Apresentando o OpenClaw", url: "https://openclaw.ai/blog/introducing-openclaw" },
    { label: "A história do OpenClaw", url: `${OPENCLAW_DOCS}/start/lore` },
    { label: "Provedor Anthropic do OpenClaw", url: `${OPENCLAW_DOCS}/providers/anthropic` },
    { label: "Provedor Google do OpenClaw", url: `${OPENCLAW_DOCS}/providers/google` },
    { label: "Provedor xAI do OpenClaw", url: `${OPENCLAW_DOCS}/providers/xai` },
    { label: "Autenticação OpenAI do OpenClaw", url: `${OPENCLAW_DOCS}/providers/openai/authentication` },
    { label: "App OpenClaw para iOS", url: `${OPENCLAW_DOCS}/platforms/ios` },
    { label: "App OpenClaw para Android", url: `${OPENCLAW_DOCS}/platforms/android` },
    { label: "Acesso remoto do OpenClaw", url: `${OPENCLAW_DOCS}/gateway/remote` },
    { label: "Runtimes de agentes do OpenClaw", url: `${OPENCLAW_DOCS}/concepts/agent-runtimes` },
    { label: "Agentes ACP do OpenClaw", url: `${OPENCLAW_DOCS}/tools/acp-agents` },
    { label: "Subagentes do OpenClaw", url: `${OPENCLAW_DOCS}/tools/subagents/operations` },
    { label: "Canais do OpenClaw", url: `${OPENCLAW_DOCS}/channels` },
    { label: "Tarefas agendadas do OpenClaw", url: `${OPENCLAW_DOCS}/automation/cron-jobs` },
    { label: "Arquivos em disco do OpenClaw", url: `${OPENCLAW_DOCS}/help/faq/where-things-live-on-disk` },
    { label: "Roteamento multiagente do OpenClaw", url: `${OPENCLAW_DOCS}/concepts/multi-agent` },
    { label: "OpenClaw para equipes", url: `${OPENCLAW_DOCS}/start/teams` },
    { label: "Telemetria do OpenClaw", url: `${OPENCLAW_DOCS}/gateway/telemetry` },
    { label: "FAQ de hospedagem do OpenClaw", url: `${OPENCLAW_DOCS}/help/faq-first-run/providers-and-hosting` },
    { label: "ClawBot, da Ipsion AI", url: "https://clawbot-ai.app" },
    { label: "Configurações da Control UI do OpenClaw", url: "https://docs.openclaw.ai/web/control-ui/settings" },
    { label: "Failover de modelos do OpenClaw", url: "https://docs.openclaw.ai/concepts/model-failover" },
    { label: "Login no navegador do OpenClaw", url: "https://docs.openclaw.ai/tools/browser-login" },
    { label: "OpenClaw com 1Password", url: "https://docs.openclaw.ai/gateway/1password" },
    { label: "Modo Talk do OpenClaw", url: "https://docs.openclaw.ai/nodes/talk" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
