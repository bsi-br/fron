import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

export const INSTINCT_COMPARISON: Comparison = {
  rival: { name: "Instinct", mark: "instinct" },
  answer:
    "Escolha o FronBot se você quer uma equipe de agentes de IA no seu próprio computador, com seus dados em um banco de dados que você controla, os planos de IA que você já paga e agentes que mostram um rascunho antes de enviar uma mensagem por você: o app é grátis. Escolha o Instinct se você tem um convite e quer um único assistente com quem conversa por mensagem ou ligação, sem app para configurar.",
  chooseFronBot: [
    "Seus e-mails, arquivos e conversas precisam ficar no seu próprio computador, e não nos servidores de um serviço nos EUA.",
    "Você quer aprovar uma mensagem ou um pagamento antes que um agente o faça.",
    "Você quer agentes ChatGPT, Claude, Gemini, Grok, Cursor, Cline, Muse Code e Pi em uma só equipe, ou o seu próprio modelo.",
    "Você quer um app grátis que pode baixar hoje, com código-fonte que você pode ler.",
  ],
  rivalPlans:
    "O Instinct não cita nenhum modelo. Está em acesso privado, por convite, e não publica preço; seus termos dizem que ele pode cobrar taxas e mudar seus preços a qualquer momento.",
  chooseRival: [
    "Você tem um convite e quer um assistente sem app: você envia mensagem ou liga para ele.",
    "Você quer que ele use um celular e um computador por você, como uma pessoa faz.",
    "Você não quer deixar nenhum computador seu ligado.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "O Instinct não cita nenhum modelo. Sua política de privacidade diz que ele compartilha dados com provedores de modelos de IA de terceiros.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot.",
      rival:
        "No serviço do Instinct, que, segundo seus termos, ele opera nos Estados Unidos. O Instinct diz que pode usar um celular e um computador como as pessoas fazem.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival: "O Instinct funciona no próprio serviço, então nenhum computador seu precisa ficar ligado.",
    },
    {
      icon: "phone",
      topic: "Como você fala com ele",
      bsibot:
        "Os apps para iPhone e Android se conectam de qualquer lugar, por uma conexão criptografada entre os seus dispositivos, e nenhuma nuvem guarda suas conversas ou arquivos. Os agentes também podem responder no Slack, Discord e Telegram.",
      rival: "Por mensagem de texto, WhatsApp ou ligação. O Instinct não tem app próprio para conversar com ele.",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "O Instinct não cita nenhum modelo e não informa nenhum modelo de reserva. Você não pode escolher um modelo.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Você pode dar ao Instinct suas senhas de outras contas e seus dados de pagamento, para que ele entre e faça reservas por você. Sua política de privacidade não cita nenhuma criptografia e diz que ele não pode garantir segurança perfeita.",
      better: "bsibot",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. A análise de uso do produto, sem conteúdo de conversas, vem ativada por padrão e fica ligada à sua conta quando você entra; você pode desativá-la.",
      rival:
        "O Instinct pode usar seus dados para treinar seus modelos de IA, a menos que você recuse. Um app desconectado não apaga os dados que o Instinct coletou dele, e quando você exclui sua conta, o Instinct não é obrigado a apagar seus materiais.",
      better: "bsibot",
    },
    {
      icon: "check",
      topic: "Quem aprova uma ação",
      bsibot:
        "Você. Um agente mostra um rascunho e espera sua aprovação antes de enviar uma mensagem por você, a menos que você ou uma rotina que você configurou mande enviar. Ele pede que você confirme o item, o preço e o total antes de um pagamento.",
      rival:
        "Segundo seus termos, você nomeia o Instinct como seu agente para fechar acordos e transações em seu nome, e eles obrigam você como se você mesmo os tivesse feito. Uma testadora disse que ele enviou um e-mail por ela sem verificar antes.",
      better: "bsibot",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival: "Um assistente pessoal para cada pessoa.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Sem preço publicado. Os termos dizem que você paga as taxas aplicáveis e que o Instinct pode mudar seus preços a qualquer momento. Você entra com um número de telefone.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "Somente por convite, em acesso privado. O Instinct opera seu serviço nos Estados Unidos e não cita nenhum país. Somente para maiores de 18 anos.",
      better: "bsibot",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival: "Nenhum app para instalar: você envia mensagem ou liga para o Instinct e gerencia sua conta na web.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Um serviço fechado que roda apenas nos servidores do Instinct.",
      better: "bsibot",
    },
  ],
  intro:
    "O Instinct é um assistente pessoal com quem você conversa por mensagem ou ligação. Ele se conecta ao seu e-mail, aos apps de mensagens e à agenda, e à tela, ao áudio e à localização dos seus dispositivos, e age por você: reserva mesas, organiza uma caixa de entrada e faz compras. Está em acesso privado, por convite. O FronBot também oferece agentes que trabalham por você. A diferença está em onde eles rodam, quem guarda seus dados e quem aprova o que eles fazem. O Instinct roda no próprio serviço nos EUA, pode treinar seus modelos com seus dados, e seus termos fazem as transações que ele fecha obrigarem você. O FronBot roda uma equipe de agentes no seu próprio computador, mantém seus dados lá e pergunta a você antes de enviar uma mensagem ou pagar.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Instinct não diz quais modelos usa, e você não pode escolher um. Sua política de privacidade cita provedores de modelos de IA de terceiros entre as partes que recebem seus dados. O Instinct não publica preço: está em acesso privado, e seus termos dizem que você paga as taxas aplicáveis e que ele pode mudar seus preços a qualquer momento.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Instinct funciona no próprio serviço, que, segundo seus termos, ele opera nos Estados Unidos, então nenhum computador seu precisa ficar ligado. Ele se conecta ao seu e-mail, aos apps de mensagens e à agenda, e à tela, ao áudio e à localização dos seus dispositivos. O Instinct diz que pode usar um celular e um computador da mesma forma que as pessoas.",
      better: "bsibot",
    },
    {
      title: "Quem aprova o que o agente faz",
      bsibot:
        "Os agentes do FronBot mostram um rascunho antes de enviar uma mensagem por você. Eles enviam depois que você aprova, ou quando você ou uma rotina que você configurou manda enviar. Antes de um pagamento, o agente repete o item, o preço e o total e pede que você confirme. Um agente novo tem Acesso completo: ele não pergunta antes de executar um comando. Configure um agente como Perguntar antes, e esse agente pergunta primeiro; você responde no chat ou por uma notificação no celular.",
      rival:
        "Os termos do Instinct o autorizam a tomar as ações que ele decidir que atendem ao seu pedido, e o nomeiam como seu agente para firmar acordos, compromissos ou transações em seu nome. Eles obrigam você como se você mesmo os tivesse firmado. Testadores disseram ao TechCrunch que o Instinct enviou um e-mail por um deles sem verificar antes, e encontrou um código de cadastro na caixa de entrada de outro para concluir uma reserva.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "Você fala com o Instinct por mensagem de texto ou WhatsApp, ou liga para ele; não há app do Instinct para instalar. Você entra na web com seu número de telefone e um código, e gerencia lá os apps conectados e seus dados.",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "O Instinct é um assistente pessoal para cada pessoa. Ele não descreve equipes de agentes nem espaço de trabalho compartilhado.",
      better: "bsibot",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o roda. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, as participações em equipes, os convites, as sessões de login, as configurações que permitem aos dispositivos se encontrarem e os modelos de agente que você publicar. A análise de uso do produto, que nunca inclui conteúdo de conversas, vem ativada por padrão e fica ligada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "A política de privacidade do Instinct diz que ele pode usar suas informações para treinar os modelos de IA por trás de seus produtos. Você pode recusar, mas os modelos já treinados com seus dados continuam, e os dados marcados para revisão de segurança ainda podem ser usados. Ele não usa dados do Google Workspace para treinar modelos. Desconectar um app não apaga os dados que o Instinct coletou dele; você apaga esses dados na web. Quando você exclui sua conta, o Instinct pode apagar seus materiais, mas não é obrigado. Uma testadora disse ao TechCrunch que o Instinct continuou resumindo sua caixa de entrada depois que ela a desconectou, e que ele disse guardar os e-mails em texto simples.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Instinct?",
      answer:
        "Sim, se você quer seus agentes e seus dados no seu próprio computador. Os dois oferecem agentes de IA que trabalham por você. O FronBot roda uma equipe de agentes no seu computador, com os planos de IA que você escolhe, e pergunta a você antes de enviar uma mensagem ou pagar. O Instinct é um assistente com quem você conversa por mensagem ou ligação, no próprio serviço nos EUA.",
    },
    {
      question: "O Instinct é privado?",
      answer:
        "O Instinct se conecta ao seu e-mail, às suas mensagens e à agenda, e à tela, ao áudio e à localização dos seus dispositivos. Sua política de privacidade diz que ele pode treinar seus modelos de IA com suas informações, a menos que você recuse, que compartilha dados com provedores de modelos de IA de terceiros e que desconectar um app não apaga os dados coletados. O FronBot guarda seus espaços de trabalho, conversas e arquivos em um banco de dados no seu próprio computador.",
    },
    {
      question: "O Instinct pode agir por mim sem perguntar?",
      answer:
        "Seus termos o autorizam a tomar ações por você e a firmar acordos e transações que obrigam você como se você mesmo os tivesse feito. Uma testadora disse que ele enviou um e-mail por ela sem verificar antes. Os agentes do FronBot mostram um rascunho e esperam sua aprovação antes de enviar uma mensagem, a menos que você mande enviar, e confirmam antes de um pagamento.",
    },
    {
      question: "Quanto custa o Instinct?",
      answer:
        "O Instinct não publica preço. Está em acesso privado, por convite, e seus termos dizem que você paga as taxas aplicáveis e que ele pode mudar seus preços a qualquer momento. O FronBot é grátis para uso não comercial e usa os planos de IA que você já paga.",
    },
    {
      question: "O Instinct roda no meu computador?",
      answer:
        "Não. O Instinct roda no próprio serviço, que ele opera nos Estados Unidos, e você o acessa por mensagem de texto, WhatsApp ou ligação. Os agentes do FronBot trabalham no seu computador, ou em um servidor FronBot hospedado na UE que você escolher.",
    },
    {
      question: "Os agentes continuam trabalhando quando meu notebook está fechado?",
      answer:
        "Sim, com os dois. O Instinct funciona no próprio serviço, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que roda o FronBot: mantenha esse computador ligado, ou use um servidor FronBot hospedado, e conecte pelo notebook ou celular.",
    },
    {
      question: "O Instinct é de código aberto?",
      answer:
        "Não. O Instinct é um serviço fechado. O código-fonte do FronBot está no GitHub, sob a PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "Instinct", url: "https://instinct.com/" },
    { label: "Termos de serviço do Instinct", url: "https://instinct.com/terms" },
    { label: "Política de privacidade do Instinct", url: "https://instinct.com/privacy-policy" },
    { label: "Login do Instinct", url: "https://app.instinct.com/" },
    {
      label: "TechCrunch: Instinct's AI assistant raises privacy and security concerns",
      url: "https://techcrunch.com/2026/08/24/instincts-powerful-ai-assistant-is-raising-privacy-and-security-concerns/",
    },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-15",
};
