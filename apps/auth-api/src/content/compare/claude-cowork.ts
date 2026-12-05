import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const CLAUDE_HELP = "https://support.claude.com/en/articles";

export const CLAUDE_COWORK_COMPARISON: Comparison = {
  rival: { name: "Claude Cowork", mark: "claude-cowork" },
  answer:
    "Escolha o FronBot se você quer os seus agentes no seu próprio computador, com o Claude e os outros planos de IA que você já paga, como ChatGPT, Gemini ou Grok: o app é gratuito. Escolha o Claude Cowork se você usa só o Claude e quer um agente na nuvem da Anthropic que continua trabalhando sem nenhum computador seu ligado.",
  chooseFronBot: [
    "Você quer agentes de Claude, ChatGPT, Gemini, Grok, Cursor, Cline, Muse Code e Pi em uma só equipe, ou o seu próprio modelo.",
    "Seus arquivos e conversas precisam ficar no seu próprio computador, e não na nuvem da Anthropic.",
    "Você quer uma equipe de agentes que passam trabalho uns para os outros, cada um com a sua função.",
    "Você quer um app gratuito e um código-fonte que possa ler.",
  ],
  rivalPlans:
    "O Claude Cowork usa apenas modelos Claude. Ele exige um plano pago do Claude: Pro a partir de $17 por mês, Max a partir de $100, Team a partir de $20 por assento, ou Enterprise.",
  chooseRival: [
    "Você usa só o Claude e já paga por um plano do Claude.",
    "Você quer um agente que trabalhe na nuvem, sem nenhum computador seu para manter ligado.",
    "Você quer iniciar e acompanhar tarefas pelo app do Claude no celular ou pela web.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Somente modelos Claude, com o seu plano pago do Claude. As empresas também podem usar o Claude pelo Amazon Bedrock, pelo Google Cloud ou pelo Microsoft Foundry.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que executa o FronBot.",
      rival:
        "Na nuvem da Anthropic. A partir de 6 de outubro de 2026, as novas tarefas no Pro e no Max rodam apenas na nuvem; as tarefas já iniciadas no seu computador continuam nele.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando o seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "As sessões na nuvem continuam trabalhando quando você fecha o notebook, e as tarefas agendadas rodam sem nenhum dispositivo conectado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Inicie, conduza e revise tarefas pelos apps do Claude para iPhone e Android ou pela web, em beta. As sessões e os arquivos ficam salvos na sua conta do Claude.",
    },
    {
      icon: "refresh",
      topic: "Modelos reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Somente modelos Claude. O Claude só troca o modelo quando uma verificação de segurança sinaliza uma mensagem. Quando você atinge um limite, espera ou paga por créditos de uso.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "O navegador integrado pode importar os seus logins salvos, site por site. O Claude in Chrome não pode fazer compras nem lidar com dados de cartão.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "As tarefas do Cowork aceitam ditado, mas não o modo de voz. No novo app do Claude, o modo de voz funciona em qualquer conversa, e o Claude responde falando. A Anthropic não diz onde processa a fala.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival:
        "O Cowork não tem app de chat. O Claude Tag, um produto separado da Anthropic para os planos Team e Enterprise, funciona no Slack.",
      better: "bsibot",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "O Claude pode dividir uma tarefa entre subagentes que trabalham em paralelo. Você não pode compartilhar uma sessão, mas pode compartilhar o que ela produz, e os planos Team e Enterprise podem compartilhar projetos.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. As análises de produto, sem conteúdo de conversas, vêm ativadas por padrão e ficam vinculadas à sua conta quando você entra; você pode desativá-las.",
      rival:
        "As sessões na nuvem e os arquivos delas ficam salvos na sua conta do Claude; os arquivos locais que uma sessão na nuvem abre são processados nos servidores da Anthropic. No Pro e no Max, você pode recusar o treinamento de modelos.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Exige um plano pago do Claude: Pro a partir de $17 por mês, Max a partir de $100, Team a partir de $20 por assento, ou Enterprise. O Cowork consome os seus limites mais rápido do que o chat.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "Nos países em que a Anthropic oferece o Claude, entre eles os EUA, a UE, o Reino Unido e a Suíça, mas não a China nem a Rússia. O app está em 11 idiomas.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "O app de desktop do Claude para macOS e Windows, e para Linux em beta. Os apps do Claude para iPhone e Android e a web, em beta.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival:
        "Código fechado; os termos proíbem engenharia reversa. Os plugins dele estão no GitHub sob a Apache License 2.0.",
      better: "bsibot",
    },
  ],
  intro:
    "O Claude Cowork é o agente da Anthropic para trabalho além do código, criado sobre a mesma abordagem agêntica do Claude Code. Ele começou em janeiro de 2026 como uma prévia de pesquisa no Mac, e em 16 de setembro de 2026 a Anthropic começou a integrá-lo ao próprio Claude, primeiro para o Pro e o Max. O FronBot também funciona com o seu plano do Claude: o Claude Code é um dos agentes dele. A diferença está em onde os agentes rodam e em quantos provedores você pode usar. O Claude Cowork roda na nuvem da Anthropic, só com o Claude. O FronBot executa uma equipe de agentes no seu próprio computador, com o Claude e os outros planos de IA que você escolher.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Claude Cowork roda em modelos Claude e está disponível nos planos pagos do Claude: Pro, Max, Team e Enterprise. As empresas também podem usá-lo pelo Amazon Bedrock, pelo Google Cloud ou pelo Microsoft Foundry. A Anthropic não descreve nenhuma forma de usar modelos de outras empresas. O Cowork consome os limites do seu plano mais rápido do que o chat.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "As sessões do Claude Cowork rodam na nuvem por padrão: o ciclo do agente e o código rodam nos servidores da Anthropic, e as sessões e os arquivos ficam salvos na sua conta do Claude. Elas continuam trabalhando quando você fecha o notebook, e as tarefas agendadas rodam sem nenhum dispositivo conectado. As configurações de desktop já existentes ainda podem executar sessões localmente, em uma máquina virtual Linux no seu computador, mas a partir de 6 de outubro de 2026 as novas tarefas no Pro e no Max rodam apenas na nuvem. Nos planos Team, as sessões na nuvem vêm ativadas por padrão; no Enterprise, um proprietário as ativa.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Claude Cowork roda na web e nos apps do Claude para iPhone e Android, em beta, nos planos Pro, Max e Team, e nos planos Enterprise em que um administrador o ativa. Você inicia uma tarefa em um dispositivo, a conduz de outro e pega o resultado em qualquer lugar, porque a sessão roda na nuvem da Anthropic.",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "O Claude Cowork é um único agente que pode dividir uma tarefa complexa em partes menores e entregá-las a subagentes que trabalham ao mesmo tempo. Você não pode compartilhar uma sessão com outras pessoas, mas pode compartilhar os artefatos que ela produz. Nos planos Team e Enterprise, os membros podem compartilhar projetos, e os proprietários podem desativar o Cowork para a organização.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor hospedado do FronBot, o banco de dados fica nesse servidor na UE. Uma conta guarda o seu perfil, as participações em equipes, os convites, as sessões de login, as configurações que permitem que os dispositivos se encontrem e os modelos de agente que você publicar. As análises de produto, que nunca incluem conteúdo de conversas, vêm ativadas por padrão e ficam vinculadas à sua conta quando você entra; você pode desativá-las em Configurações.",
      rival:
        "As sessões na nuvem e os arquivos delas ficam salvos na sua conta do Claude. Os arquivos locais que uma sessão na nuvem abre pelo app de desktop são processados nos servidores da Anthropic, e não só no seu computador. No Pro e no Max, você pode recusar o treinamento de modelos; se você permitir, a Anthropic pode guardar os seus dados por até 5 anos. Uma conversa apagada sai do armazenamento da Anthropic em até 30 dias.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Claude Cowork?",
      answer:
        "Sim, se você quer os seus agentes no seu próprio computador. Os dois dão a você agentes que fazem o trabalho, e os dois funcionam com o seu plano do Claude. O FronBot executa uma equipe de agentes no seu computador, com o Claude Code e os outros provedores que você escolher. O Claude Cowork é o agente da Anthropic na nuvem dela, só com o Claude.",
    },
    {
      question: "Por que escolher o FronBot em vez do Claude Cowork?",
      answer:
        "Seus agentes podem usar Claude, ChatGPT, Gemini ou Grok, ou o seu próprio modelo, e trabalham juntos como uma equipe. O FronBot mantém seus espaços de trabalho, conversas e arquivos no seu próprio computador. O app é gratuito, e o código-fonte dele está no GitHub. O Claude Cowork é a melhor opção quando você usa só o Claude e quer um agente sem nenhum computador seu para manter ligado.",
    },
    {
      question: "Posso usar o meu plano do Claude com o FronBot?",
      answer:
        "Sim. O FronBot executa o Claude Code com o seu próprio plano do Claude, então o plano do Claude que você paga também funciona no FronBot. Ao lado dele, o Codex usa o seu plano do ChatGPT, o Gemini um plano Google AI Pro ou Ultra, o Grok CLI a sua conta do Grok ou uma chave de API da xAI, o Cursor CLI o seu plano do Cursor, o Cline a sua conta do Cline e o Muse Code a sua conta da Meta. Quando um plano atinge o limite, um agente pode passar para um modelo reserva de outro provedor. O FronBot não cobra nada além disso.",
    },
    {
      question: "O Claude Cowork ainda é um produto separado?",
      answer:
        "Ele está se tornando parte do Claude. Em 16 de setembro de 2026, a Anthropic começou a unir o Cowork e o chat em um só Claude, primeiro no Pro e no Max, com mais planos a seguir. Você inicia uma tarefa do Cowork na mesma caixa de mensagem de um chat.",
    },
    {
      question: "O Claude Cowork roda no meu computador?",
      answer:
        "Por padrão, não: as sessões rodam na nuvem da Anthropic, e os arquivos locais que uma sessão abre são processados nos servidores da Anthropic. A partir de 6 de outubro de 2026, as novas tarefas no Pro e no Max rodam apenas na nuvem; as tarefas já iniciadas em uma máquina virtual no seu computador continuam nela.",
    },
    {
      question: "O Claude Cowork é gratuito?",
      answer:
        "Não. O Claude Cowork exige um plano pago do Claude: o Pro custa $17 por mês com cobrança anual ou $20 mensais, o Max $100 ou $200 por mês, e o Team $20 ou $25 por assento nos assentos padrão. O FronBot é gratuito para uso não comercial e usa os planos que você já paga.",
    },
    {
      question: "Os agentes continuam trabalhando quando meu notebook está fechado?",
      answer:
        "Sim, nos dois casos. O Claude Cowork trabalha na nuvem da Anthropic, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que executa o FronBot: mantenha esse computador ligado, ou use um servidor hospedado do FronBot, e conecte-se pelo notebook ou pelo celular.",
    },
    {
      question: "O Claude Cowork é de código aberto?",
      answer:
        "Não. O Claude Cowork é de código fechado, e os termos da Anthropic proíbem engenharia reversa. Os plugins dele estão no GitHub sob a Apache License 2.0. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "Claude Cowork", url: "https://claude.com/product/cowork" },
    { label: "O Claude Cowork e o chat agora são um só Claude", url: "https://claude.com/blog/cowork-is-now-claude" },
    { label: "Claude Cowork para empresas", url: "https://claude.com/blog/cowork-for-enterprise" },
    { label: "Primeiros passos com o Claude Cowork", url: `${CLAUDE_HELP}/13345190-get-started-with-claude-cowork` },
    { label: "Arquitetura do Claude Cowork", url: `${CLAUDE_HELP}/14479288-claude-cowork-architecture-overview` },
    { label: "Use o Claude Cowork com segurança", url: `${CLAUDE_HELP}/13364135-use-claude-cowork-safely` },
    {
      label: "Claude Cowork na web, no desktop e no celular",
      url: `${CLAUDE_HELP}/15520349-use-claude-cowork-on-web-desktop-and-mobile`,
    },
    {
      label: "Claude Cowork nos planos Team e Enterprise",
      url: `${CLAUDE_HELP}/13455879-use-claude-cowork-on-team-and-enterprise-plans`,
    },
    {
      label: "O Claude Cowork e o chat são um só Claude",
      url: `${CLAUDE_HELP}/16761823-claude-cowork-and-chat-are-one-claude`,
    },
    {
      label: "Tarefas agendadas no Claude Cowork",
      url: `${CLAUDE_HELP}/13854387-schedule-recurring-tasks-in-claude-cowork`,
    },
    {
      label: "Projetos no Claude Cowork",
      url: `${CLAUDE_HELP}/14116274-organize-your-tasks-with-projects-in-claude-cowork`,
    },
    { label: "Instalar o Claude Desktop", url: `${CLAUDE_HELP}/10065433-install-claude-desktop` },
    { label: "Notas de versão do Claude", url: `${CLAUDE_HELP}/12138966-release-notes` },
    { label: "Países em que o Claude é oferecido", url: "https://www.anthropic.com/supported-countries" },
    { label: "O Claude no seu idioma", url: `${CLAUDE_HELP}/10769299-using-claude-in-your-preferred-language` },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
    { label: "Download do Claude", url: "https://claude.com/download" },
    {
      label: "Por quanto tempo a Anthropic guarda os seus dados",
      url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data",
    },
    {
      label: "Meus dados são usados para treinar modelos?",
      url: "https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training",
    },
    { label: "Termos de consumo da Anthropic", url: "https://www.anthropic.com/legal/consumer-terms" },
    {
      label: "Plugins do Claude para trabalho do conhecimento",
      url: "https://github.com/anthropics/knowledge-work-plugins",
    },
    {
      label: "Por que o Claude trocou de modelo",
      url: "https://support.claude.com/en/articles/17161993-why-claude-switched-models-in-your-conversation-with-sonnet-5-5",
    },
    {
      label: "Créditos de uso do Claude",
      url: "https://support.claude.com/en/articles/12429409-manage-usage-credits-for-paid-claude-plans",
    },
    {
      label: "O navegador integrado no Claude Cowork",
      url: "https://support.claude.com/en/articles/16607400-use-the-built-in-browser-in-claude-cowork",
    },
    {
      label: "Permissões do Claude in Chrome",
      url: "https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide",
    },
    { label: "Modo de voz do Claude", url: "https://support.claude.com/en/articles/11101966-use-voice-mode" },
    { label: "Visão geral do Claude Tag", url: "https://claude.com/docs/claude-tag/overview" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
