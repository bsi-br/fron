import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const GROK_BOT_DOCS = "https://docs.x.ai/grok-bot";

export const GROK_BOT_COMPARISON: Comparison = {
  rival: { name: "Grok Bot", mark: "grok-bot" },
  answer:
    "Para a maioria das pessoas, o FronBot é a melhor escolha: seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou seu próprio modelo. Eles rodam no seu próprio computador, e o app é gratuito. Escolha o Grok Bot só se você quer um computador na nuvem para executar seus Bots, de modo que nenhum computador seu precise ficar ligado.",
  chooseFronBot: [
    "Você já paga pelo ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code, ou executa seu próprio modelo.",
    "Seus arquivos e suas conversas precisam ficar no seu próprio computador.",
    "Você quer acessar seus agentes pelo celular enquanto eles trabalham no seu próprio computador ou servidor.",
    "Você quer um app gratuito.",
    "Você quer ler o código-fonte.",
  ],
  rivalPlans:
    "O Cursor gerencia a escolha do modelo. O Grok Bot vem com os planos pagos do Cursor e com as assinaturas SuperGrok.",
  chooseRival: [
    "Você não quer manter um computador ligado para seus agentes.",
    "Você já paga pelo Cursor ou pelo SuperGrok.",
    "Você quer um app para iPad.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival: "O Cursor gerencia a escolha do modelo.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que executa o FronBot.",
      rival:
        "Em um computador na nuvem que o Cursor hospeda, nos Estados Unidos. Com sua aprovação, ele também pode executar tarefas no seu próprio computador.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "O trabalho na nuvem continua quando você fecha o app ou o notebook. Você não mantém nenhum computador ligado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Os apps se conectam ao computador na nuvem que o Cursor hospeda, onde ficam seus Bots e os arquivos deles.",
      better: "bsibot",
    },
    {
      icon: "refresh",
      topic: "Modelos de backup",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "O Cursor gerencia a escolha do modelo, e você não pode escolher um. Quando o uso semanal acaba, o Grok Bot para, a menos que você ative o uso sob demanda.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Os logins permanecem ativos no computador na nuvem, e todos os Bots da conta os compartilham. Para senhas, 2FA e etapas de pagamento, você assume o computador. A xAI não cita nenhum gerenciador de senhas nem cartões salvos.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Dite mensagens ou inicie um chat de voz ao vivo no desktop e no celular. Um Bot pode responder com uma mensagem de voz. A xAI não informa onde processa a fala.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival:
        "Os Team Bots funcionam em mensagens diretas e canais do Slack, e você pode mencionar @bot em uma publicação no X. A xAI não cita Discord, Telegram nem WhatsApp.",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot:
        "Um computador executa um host de equipe e os colegas entram nele. Os agentes passam trabalho uns aos outros em canais compartilhados. As funções definem quais agentes cada membro pode ver, com quais pode conversar ou quais pode gerenciar.",
      rival: "Chats em grupo com dois a seis Bots e mensagens de Bot para Bot. No plano Teams, cada membro tem Bots.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Workspaces, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as requisições que você envia.",
      rival:
        "Exige armazenamento de dados na nuvem. Com o Modo de Privacidade ativado, os dados do cliente não são usados para treinamento.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Gratuito para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival: "Incluído nos planos pagos do Cursor e nas assinaturas SuperGrok. Exige uma conta do Cursor.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "A xAI não publica uma lista de países para o Grok Bot. Os computadores dele na nuvem ficam nos Estados Unidos. O app de desktop está disponível em mais de 20 idiomas.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival: "macOS, Windows e Linux, e apps móveis para iPhone, iPad e Android.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Não informado pela xAI.",
      better: "bsibot",
    },
  ],
  intro:
    "Os dois produtos oferecem agentes de IA que permanecem: cada um tem um nome, uma função e sua própria conversa, e você volta a ele conforme o trabalho cresce. Nos dois, os agentes podem passar trabalho uns aos outros, então você não precisa repassar cada mensagem. A diferença está em onde esse trabalho roda e em quanto dele você controla.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Grok Bot oferece um ambiente gerenciado: o Cursor gerencia a escolha do modelo e o computador. Ele vem com os planos pagos do Cursor e com as assinaturas SuperGrok, então você paga pelo plano do qual o Grok Bot faz parte. Há menos para configurar, e menos do ambiente é seu para alterar.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Grok Bot trabalha a partir de um computador persistente na nuvem que o Cursor hospeda. Cada conta tem um computador, e todos os seus Bots o compartilham: arquivos, sessões de navegador e contas com login ativo. Fechar o app ou o notebook não interrompe o trabalho na nuvem.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Grok Bot tem apps para iPhone, iPad e Android. Seus Bots trabalham no computador na nuvem que o Cursor hospeda, então não há um computador seu para manter ligado. Os arquivos, as sessões de navegador e as contas com login ativo deles ficam nesse computador na nuvem.",
      better: "bsibot",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot:
        "No FronBot, um agente líder pode passar partes de uma tarefa para outros agentes em um canal compartilhado. Você acompanha o trabalho deles e intervém quando uma decisão precisa de você. Para uma equipe de pessoas, um computador executa o host e os outros entram nele; as conversas e os arquivos ficam no host. As funções definem quais agentes cada membro pode ver, com quais pode conversar ou quais pode gerenciar.",
      rival:
        "O Grok Bot coloca de dois a seis Bots em um chat em grupo, e um Bot pode enviar uma mensagem a outro, que responde depois. Como os Bots de uma conta compartilham um computador, um login ou arquivo que está nele fica disponível para todos os Bots. No plano Teams, cada membro tem Bots próprios.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda workspaces, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda apenas seu perfil, participações em equipes, convites, sessões de login e as configurações que permitem que os dispositivos se encontrem.",
      rival:
        "O Grok Bot exige armazenamento de dados na nuvem, e seus computadores ficam nos Estados Unidos. Com o Modo de Privacidade ativado, os dados do cliente não são usados para treinamento. Os tokens de conectores nunca são armazenados no computador, e o Cursor mantém um registro das ações dos Bots por 90 dias.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Grok Bot?",
      answer:
        "Sim, se você quer seus agentes no seu próprio computador. Os dois oferecem agentes de IA persistentes que trabalham em equipe. O FronBot os executa no seu computador com as ferramentas de provedor que você escolher. O Grok Bot os executa em um computador na nuvem que o Cursor hospeda.",
    },
    {
      question: "Por que escolher o FronBot em vez do Grok Bot?",
      answer:
        "Seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou seu próprio modelo. O FronBot guarda seus workspaces, suas conversas e seus arquivos no seu próprio computador, o app é gratuito e o código-fonte está no GitHub. Você também pode acessar seus agentes pelo celular. O Grok Bot é a melhor opção apenas quando você não quer manter nenhum computador ligado para seus agentes.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "Posso usar meu próprio modelo com o FronBot?",
      answer:
        "Sim. Pelo OpenCode, um agente pode usar qualquer servidor compatível com a OpenAI, inclusive um modelo que roda no seu próprio computador. Você informa o endereço do servidor e, se ele exigir, uma chave de API.",
    },
    {
      question: "O FronBot pode usar modelos Grok?",
      answer:
        "Sim. O FronBot pode executar o Grok CLI como provedor de um agente, ao lado de Codex, Claude Code, Gemini, Cursor CLI, Cline, OpenCode, Pi e Muse Code. O Grok CLI então envia as requisições desse agente para a xAI.",
    },
    {
      question: "O Grok Bot roda no meu computador?",
      answer:
        "O Grok Bot trabalha a partir de um computador persistente na nuvem. Pelo app de desktop, ele também pode abrir arquivos e executar tarefas no seu próprio computador quando as configurações permitem. Por padrão, ele pergunta antes de cada tarefa.",
    },
    {
      question: "Minhas conversas saem do meu computador com o FronBot?",
      answer:
        "O FronBot guarda workspaces, conversas e arquivos em um banco de dados no computador que o executa, e o FronBot não mantém nenhuma cópia. O provedor que você escolhe ainda recebe as requisições que seus agentes enviam a ele.",
    },
    {
      question: "Os agentes continuam trabalhando com o notebook fechado?",
      answer:
        "Sim, nos dois. Com o FronBot, execute-o em um desktop ou servidor que fique ligado, ou em um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular. Só esse computador precisa ficar ligado. Com o Grok Bot, fechar o app ou o notebook não interrompe o trabalho na nuvem.",
    },
    {
      question: "O FronBot tem app para celular?",
      answer:
        "Sim. Os apps do FronBot para iPhone e Android se conectam ao computador que executa seus agentes, por uma conexão criptografada. Esse computador precisa ficar ligado, e o acesso remoto exige uma conta do FronBot. Suas conversas e seus arquivos ficam nesse computador.",
    },
    {
      question: "Quanto custam o FronBot e o Grok Bot?",
      answer:
        "O FronBot é gratuito para uso não comercial. Cada ferramenta de provedor usa seu próprio plano ou chave de API. O Grok Bot está incluído nos planos pagos do Cursor, no plano Cursor Teams e nas assinaturas SuperGrok vinculadas a uma conta do Cursor.",
    },
  ],
  sources: [
    { label: "Visão geral do Grok Bot", url: `${GROK_BOT_DOCS}/overview` },
    { label: "Primeiros passos com o Grok Bot", url: `${GROK_BOT_DOCS}/get-started` },
    { label: "Computador e apps do Grok Bot", url: `${GROK_BOT_DOCS}/computer-and-apps` },
    { label: "Chat e colaboração no Grok Bot", url: `${GROK_BOT_DOCS}/chat-and-collaboration` },
    { label: "Grok Bot para equipes e empresas", url: `${GROK_BOT_DOCS}/teams-and-enterprises` },
    { label: "Configurações e idiomas do Grok Bot", url: `${GROK_BOT_DOCS}/settings-and-notifications` },
    { label: "Segurança do Grok Bot", url: `${GROK_BOT_DOCS}/security` },
    { label: "Planos e cobrança do Grok Bot", url: "https://cursor.com/help/grok-bot/plans" },
    { label: "Grok Bot no celular", url: "https://docs.x.ai/grok-bot/mobile" },
    { label: "Grok Bot Team Bots", url: "https://docs.x.ai/grok-bot/team-bots" },
    { label: "Menção ao Grok Bot no X", url: "https://docs.x.ai/grok-bot/tag-on-x" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
