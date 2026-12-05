import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const PAPERCLIP_REPO = "https://github.com/paperclipai/paperclip";
const PAPERCLIP_DOCS = "https://docs.paperclip.ing";

export const PAPERCLIP_COMPARISON: Comparison = {
  rival: { name: "Paperclip", mark: "paperclip" },
  answer:
    "Escolha o FronBot se você quer um app que baixa e abre, agentes com quem conversa como uma equipe e apps para iPhone e Android que os acessam de qualquer lugar, sem VPN: o app é grátis. Escolha o Paperclip se você quer rodar agentes como uma empresa, com organograma, metas, orçamentos e etapas de aprovação, em um servidor Node.js que você configura, sob a licença MIT.",
  chooseFronBot: [
    "Você quer um app de desktop para macOS, Windows ou Linux, sem servidor, Node.js ou banco de dados para configurar.",
    "Você quer apps para iPhone e Android que acessam seus agentes de qualquer lugar, sem Tailscale, VPN ou endereço público.",
    "Você quer conversar com seus agentes e vê-los delegar trabalho entre si em canais compartilhados.",
    "Você não quer manter um computador ligado e quer um servidor hospedado disponível hoje.",
  ],
  rivalPlans:
    "O Paperclip roda as ferramentas de agente que você mesmo instala e em que entra, como Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Pi, Hermes Agent, Grok Build, Kimi Code e OpenClaw, ou qualquer processo ou serviço HTTP que possa receber um heartbeat. O Paperclip em si é grátis sob a licença MIT.",
  chooseRival: [
    "Você quer organograma, metas, orçamentos para cada agente e etapas de aprovação, como em uma empresa.",
    "Você precisa da licença MIT, por exemplo para uso comercial.",
    "Você roda várias empresas, cada uma com seus próprios agentes e dados, em uma só implantação.",
    "Você quer conectar muitas ferramentas de agente, ou seus próprios scripts e serviços HTTP, como agentes.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Traga suas próprias ferramentas de agente: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Pi, Hermes Agent, Grok Build, Kimi Code, OpenClaw, ou um script ou serviço HTTP. Você instala cada uma e entra nela.",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot.",
      rival:
        "No computador que roda o servidor Paperclip, ou em sandboxes remotos e agentes na nuvem que você conecta a ele. O servidor Paperclip roda no seu notebook, em um servidor, no Docker ou em um host na nuvem que você configura.",
    },
    {
      icon: "contact",
      topic: "Como você trabalha com os agentes",
      bsibot:
        "Você conversa com eles. Os agentes delegam trabalho entre si em canais compartilhados, e você intervém quando uma decisão precisa de você. Eles também podem responder no Slack, Discord e Telegram.",
      rival:
        "Por meio de tickets em um painel. Os agentes acordam em um horário agendado ou quando uma tarefa chega até eles. O Agent Chat e os conectores de chat são experimentais, e você os ativa nas configurações da instância.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "O servidor Paperclip precisa ficar ligado para iniciar seus agentes. O Paperclip Cloud tem apenas uma lista de espera, sem data nem preço; até ele abrir, você configura e roda seu próprio servidor.",
      better: "bsibot",
    },
    {
      icon: "phone",
      topic: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Não há app para iPhone ou Android: você abre a interface web em um navegador. Por padrão, ela escuta apenas no próprio computador; para acessá-la pelo celular, você configura o Tailscale, uma VPN, sua rede local ou um endereço público.",
      better: "bsibot",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Você escolhe a ferramenta de agente e o modelo de cada agente. Quando um plano do Claude atinge o limite, o agente espera até o limite renovar. Ele não troca para outro modelo ou provedor.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "O Paperclip guarda chaves de API e tokens criptografados no computador que o executa, e os entrega ao agente quando ele inicia. O agente pode ler cada segredo que recebe. O Paperclip não tem gerenciador de senhas e não preenche logins nem cartões de pagamento.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "A documentação não informa modo de voz. O código tem uma conexão de voz experimental por meio do Speko, um serviço hospedado que processa o áudio.",
      better: "bsibot",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "Os agentes têm um chefe, um cargo e uma função em um organograma, com orçamentos e etapas de aprovação. Outras pessoas podem entrar depois que você ativa o login pelo shell do servidor.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. A análise de uso do produto, sem conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la.",
      rival:
        "Por padrão, tarefas, agentes e arquivos ficam em um banco de dados Postgres e em arquivos no computador que roda o Paperclip. A telemetria de uso, sem prompts nem saída de modelos, vem ativada por padrão; você pode desativá-la.",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Grátis sob a licença MIT, inclusive para uso comercial, sem conta no Paperclip. Você paga pelas ferramentas de agente e, se alugar um, por um servidor.",
      better: "rival",
    },
    {
      icon: "download",
      topic: "Apps e configuração",
      bsibot: "Baixe o app para macOS, Windows ou Linux e abra. Apps móveis para iPhone e Android.",
      rival:
        "Um servidor Node.js com uma interface web. Você instala o Node.js 24.11 ou posterior e o inicia em um terminal com npx.",
      better: "bsibot",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "No GitHub, sob a MIT License.",
    },
  ],
  intro:
    'O Paperclip diz: "If OpenClaw is an employee, Paperclip is the company." Ele é um servidor Node.js com uma interface web que roda ferramentas de agente como Claude Code e Codex como uma empresa: organograma, metas, tickets, orçamentos e etapas de aprovação. O FronBot também roda uma equipe de agentes, em um computador que você escolhe, com os planos de IA que você já paga. A diferença está em como você configura e em como trabalha com os agentes. O Paperclip é um servidor que você inicia em um terminal e acessa em um navegador, e você gerencia tickets. O FronBot é um app que você baixa. Você conversa com seus agentes, e o seu celular os acessa de qualquer lugar.',
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Paperclip não roda modelos por conta própria: ele roda ferramentas de agente por meio de adaptadores. Ele lista Claude Code, Codex, Cursor e Cursor Cloud, Gemini CLI, OpenCode, Pi, Hermes Agent, Grok Build, Kimi Code e OpenClaw, e também roda seus próprios processos, serviços HTTP e pacotes de adaptadores. O Paperclip não instala nenhuma ferramenta de agente para você, a menos que você use a imagem Docker ou de sandbox dele: você instala cada uma e entra com a conta ou a chave de API dela. Você escolhe a ferramenta e o modelo de cada agente.",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Paperclip roda como um único processo Node.js no computador que você escolhe, com um banco de dados Postgres embutido e arquivos nesse computador. Você também pode usar seu próprio Postgres, rodá-lo no Docker ou implantá-lo em um servidor ou host na nuvem. Os agentes também podem trabalhar em sandboxes remotos, como Daytona ou e2b, mas o servidor precisa ficar ligado para iniciá-los. Os agentes acordam em um horário agendado ou quando uma tarefa chega até eles. O Paperclip Cloud tem uma lista de espera, sem data nem preço divulgados.",
      better: "bsibot",
    },
    {
      title: "Configuração",
      bsibot:
        "Baixe o FronBot para macOS, Windows ou Linux, abra e entre nas ferramentas de provedor que quiser usar. O FronBot baixa e fixa sua própria cópia de cada ferramenta de provedor, ou usa a que você instalou. Você não configura servidor, runtime nem banco de dados: o app guarda seus dados em um banco SQLite no seu computador.",
      rival:
        "Você instala o Node.js 24.11 ou posterior e roda npx paperclipai onboard em um terminal. O Paperclip passa a rodar como um servidor local, e você abre a interface web dele em um navegador. Por padrão, ele fica no modo local confiável: sem login, e escutando apenas no próprio computador. Para outras pessoas ou dispositivos, você muda o modo de implantação no servidor e assume a propriedade com um link de uso único do log do servidor.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Paperclip diz que você pode gerenciar seus agentes pelo celular, na interface web dele; ele não lista nenhum app para iPhone ou Android. Para acessar o servidor de outro dispositivo, você o muda para o modo autenticado e depois usa o Tailscale, uma VPN ou sua rede local, ou uma implantação pública com URL pública própria.",
      better: "bsibot",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot:
        "No FronBot, cada agente é um agente de programação completo: Codex, Claude Code, Gemini, Grok CLI, Cursor CLI, Cline, OpenCode, Pi, Muse Code ou um agente seu, cada um com sua função e seu espaço de trabalho. Um agente líder pode delegar partes de uma tarefa a outros agentes em um canal compartilhado. Você conversa com eles, acompanha o trabalho e intervém quando uma decisão precisa de você. Para uma equipe de pessoas, um computador roda o host e os outros entram nele; as conversas e os arquivos ficam no host. As funções definem quais agentes cada membro pode ver, conversar ou gerenciar.",
      rival:
        "O Paperclip organiza os agentes como uma empresa. Cada agente tem um chefe, um cargo e uma função em um organograma, e o trabalho fica em tickets ligados às metas da empresa. Os agentes acordam em um horário agendado ou quando uma tarefa chega até eles, e repassam trabalho para cima e para baixo no organograma. Você aprova novos agentes e define um orçamento para cada um; ao atingir o limite, o Paperclip pausa o agente. Uma implantação pode rodar várias empresas, cada uma com seus próprios agentes e dados. O Agent Chat é experimental.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados de navegação em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, participações em equipes, convites, sessões de login, as configurações que permitem aos dispositivos se encontrarem e quaisquer modelos de agente que você publicar. A análise de uso do produto, que nunca inclui conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "O Paperclip guarda tarefas, agentes, comentários e arquivos em um banco de dados Postgres e em arquivos no computador que o executa, e não exige conta no Paperclip. A telemetria de uso vem ativada por padrão; suas regras excluem prompts, saída de modelos, segredos e caminhos privados. Você a desativa com PAPERCLIP_TELEMETRY_DISABLED=1, DO_NOT_TRACK=1 ou o arquivo de configuração dele.",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Paperclip?",
      answer:
        "Sim. Os dois rodam uma equipe de agentes de IA em um computador que você escolhe, com ferramentas de agente como Codex e Claude Code. O FronBot é um app que você baixa. Você conversa com seus agentes, e o seu celular os acessa de qualquer lugar. O Paperclip é um servidor com uma interface web, e você gerencia seus agentes por meio de tickets, organograma e orçamentos.",
    },
    {
      question: "Qual é a principal diferença entre o FronBot e o Paperclip?",
      answer:
        "Como você trabalha com os agentes. No FronBot, você conversa com uma equipe de agentes, e eles delegam trabalho entre si em canais compartilhados. No Paperclip, você roda os agentes como uma empresa: define metas, aprova novos agentes e orçamentos e acompanha o trabalho deles em tickets.",
    },
    {
      question: "O Paperclip tem app para iPhone ou Android?",
      answer:
        "O Paperclip não lista nenhum app para iPhone ou Android. A interface web dele funciona no navegador do celular, quando o seu celular consegue acessar o servidor. O FronBot tem apps para iPhone e Android que se conectam de qualquer lugar.",
    },
    {
      question: "Preciso do Tailscale ou de uma VPN para acessar meus agentes pelo celular?",
      answer:
        "No FronBot, não: os apps se conectam por uma conexão criptografada entre seus dispositivos, sem VPN nem túnel. No Paperclip, o servidor escuta apenas no próprio computador por padrão; você o muda para o modo autenticado e o acessa pelo Tailscale, uma VPN, sua rede local ou uma implantação pública.",
    },
    {
      question: "Existe uma nuvem do Paperclip?",
      answer:
        "O Paperclip Cloud tem uma lista de espera, sem data nem preço divulgados. Até lá, você roda o Paperclip no seu próprio computador ou servidor. Se você não quer manter um computador ligado para o FronBot, um servidor FronBot hospedado na UE está disponível hoje, a partir de €30 ou $36 por mês.",
    },
    {
      question: "Os agentes continuam trabalhando com meu notebook fechado?",
      answer:
        "Sim, nos dois, quando rodam em um computador que fica ligado. No FronBot, rode-o em um desktop, um servidor ou um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular. No Paperclip, rode o servidor em um computador ou host na nuvem que fique ligado.",
    },
    {
      question: "Quanto custam o FronBot e o Paperclip?",
      answer:
        "Os dois são grátis. O FronBot é grátis para uso não comercial. O Paperclip é grátis sob a MIT License. Nos dois, você paga pelas ferramentas de agente ou pelo provedor de modelo e, se alugar um, por um servidor.",
    },
    {
      question: "O Paperclip é de código aberto?",
      answer:
        "Sim. O Paperclip está no GitHub sob a MIT License, que também permite uso comercial. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "Paperclip", url: "https://paperclip.ing/" },
    { label: "Paperclip no GitHub", url: PAPERCLIP_REPO },
    { label: "Licença do Paperclip", url: `${PAPERCLIP_REPO}/blob/master/LICENSE` },
    { label: "Paperclip para assistentes de IA (llms.txt)", url: "https://paperclip.ing/llms.txt" },
    { label: "Documentação do Paperclip", url: PAPERCLIP_DOCS },
    { label: "Paperclip: ativar login para vários usuários", url: `${PAPERCLIP_DOCS}/how-to/enable-multi-user-login/` },
    { label: "Paperclip: modos de implantação", url: `${PAPERCLIP_REPO}/blob/master/docs/deploy/deployment-modes.md` },
    {
      label: "Paperclip: acesso privado com Tailscale",
      url: `${PAPERCLIP_REPO}/blob/master/docs/deploy/tailscale-private-access.md`,
    },
    {
      label: "Configurações de telemetria do Paperclip",
      url: `${PAPERCLIP_REPO}/blob/master/packages/shared/src/telemetry/config.ts`,
    },
    {
      label: "Regras de telemetria do Paperclip",
      url: `${PAPERCLIP_REPO}/blob/master/packages/shared/src/telemetry/README.md`,
    },
    { label: "Lista de espera do Paperclip Cloud", url: "https://paperclip.ing/waitlist/" },
    { label: "Adaptador Claude do Paperclip", url: "https://docs.paperclip.ing/adapters/claude-local" },
    { label: "Segredos do Paperclip", url: "https://docs.paperclip.ing/deploy/secrets" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-23",
};
