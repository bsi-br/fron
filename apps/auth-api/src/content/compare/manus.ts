import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const MANUS_HELP = "https://help.manus.im/en/articles";

export const MANUS_COMPARISON: Comparison = {
  rival: { name: "Manus", mark: "manus" },
  answer:
    "Escolha o FronBot se você quer seus agentes no seu próprio computador, com os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok: o app é grátis. Escolha o Manus se você quer um agente geral que trabalha em um computador próprio na nuvem, continua trabalhando sem nenhum computador seu ligado e escolhe o modelo por você.",
  chooseFronBot: [
    "Você já paga por ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code, ou roda seu próprio modelo.",
    "Seus arquivos e conversas precisam ficar no seu próprio computador, e não em uma nuvem nos EUA ou em Singapura.",
    "Você quer uma equipe de agentes de programação que delegam trabalho entre si, cada um com sua função.",
    "Você quer um app de desktop para Linux, ou um app gratuito.",
  ],
  rivalPlans:
    "O Manus escolhe o modelo de cada tarefa; você escolhe apenas entre Manus 2.0 Lite, Manus 2.0 e Manus 2.0 Max. Você paga ao Manus em créditos: 300 créditos grátis por dia, ou planos Pro a partir de $20 por mês.",
  chooseRival: [
    "Você quer um agente que trabalha em um computador na nuvem, sem precisar manter um computador seu ligado.",
    "Você quer pesquisas, sites e slides a partir de um único prompt, com vários agentes em paralelo.",
    "Você quer passar tarefas pelo LINE ou por e-mail.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "O Manus escolhe o modelo de cada tarefa. Você escolhe entre Manus 2.0 Lite, Manus 2.0 ou Manus 2.0 Max. O Manus não informa nenhuma forma de usar seu próprio plano de IA, chave de API ou modelo.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot.",
      rival:
        "Por padrão, em um sandbox na nuvem que o Manus opera. Com o app de desktop, o Manus também pode executar comandos nas pastas que você permitir no seu Mac ou PC com Windows.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "As tarefas na nuvem continuam depois que você fecha o app, e as tarefas agendadas rodam com você offline. As tarefas no seu próprio computador exigem que ele esteja ligado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Apps para iPhone e Android e um app web. Você também pode passar tarefas pelo Telegram, WhatsApp Business, LINE, Slack ou e-mail. As tarefas e seus arquivos ficam na nuvem do Manus.",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "O Manus escolhe o modelo de cada tarefa. Com o Manus Flex, você pode usar sua própria chave de API. O Manus não informa troca para um modelo de reserva.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Você mesmo entra nos sites no navegador na nuvem do Manus, e o Manus guarda a sessão, mas não a sua senha. Você assume o navegador para códigos e CAPTCHAs. O Manus não informa gerenciador de senhas nem cartões salvos.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Você pode dar um comando de voz no app do celular, e o Manus transcreve as mensagens de voz que você envia nos apps de chat. O Manus não informa leitura das respostas em voz alta.",
      better: "bsibot",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival: "Slack, Telegram, LINE e e-mail. O Cue, seu app de agentes pessoais, também se conecta ao iMessage.",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "O Wide Research roda muitos agentes em paralelo em uma tarefa. Até 50 pessoas podem trabalhar em uma mesma tarefa, e o plano Team reúne os créditos entre os assentos.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. A análise de uso do produto, sem conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la.",
      rival:
        "Tarefas, arquivos e os comandos que o agente executa ficam armazenados na nuvem do Manus, nos EUA e em Singapura. Os termos do Manus lhe dão uma licença permanente para usar seu conteúdo, de forma agregada, para melhorar o serviço.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Grátis com 300 créditos por dia. Planos Pro de $20 a $200 por mês, e o plano Team a partir de $20 por assento. Exige uma conta e é para pessoas com 18 anos ou mais.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "No mundo todo, exceto países sob embargo dos EUA, para pessoas com 18 anos ou mais. Seus dados ficam armazenados nos EUA e em Singapura. O site está em 17 idiomas.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "macOS e Windows, apps para iPhone e Android e a web. Um app de desktop para Linux: não informado pelo Manus.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Código fechado. Os termos do Manus proíbem engenharia reversa.",
      better: "bsibot",
    },
  ],
  intro:
    "O Manus é um agente de IA geral da Butterfly Effect, uma empresa de Singapura. A Meta adquiriu o Manus em dezembro de 2025, e o Manus voltou a operar de forma independente em 1º de setembro de 2026. Os dois produtos dão a você agentes que fazem o trabalho, e não apenas respostas. A diferença está em onde os agentes rodam e em qual modelo faz o raciocínio. O Manus trabalha em um computador próprio na nuvem e escolhe o modelo por você. O FronBot roda uma equipe de agentes no seu próprio computador, com os planos de IA que você escolher.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Manus diz ser agnóstico quanto ao LLM: ele escolhe o modelo certo para cada tarefa, então você não precisa escolher. Ele não informa quais são os modelos. Você escolhe apenas entre os níveis do próprio Manus: o plano gratuito recebe o Manus 2.0 Lite no modo Agent, e os planos pagos recebem também o Manus 2.0 e o Manus 2.0 Max. Você paga ao Manus em créditos, e um plano que você já paga em outra empresa de IA não vale aqui.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "Por padrão, cada tarefa do Manus roda em um sandbox temporário: um computador virtual com acesso à internet na nuvem do Manus. Um Cloud Computer que fica sempre ligado custa $30 ou $50 a mais por mês. As tarefas na nuvem e as tarefas agendadas continuam rodando com você offline. Desde março de 2026, o app de desktop para macOS e Windows também pode deixar o Manus executar comandos nas pastas que você permitir no seu próprio computador; essas tarefas exigem que esse computador esteja ligado.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Manus tem apps para iPhone e Android e um app web. Você também pode passar tarefas pelo Telegram, WhatsApp Business, LINE ou Slack, ou por e-mail; um app de mensagens por vez em cada espaço de trabalho. O trabalho em si acontece na nuvem do Manus, ou no seu computador quando você usa o app de desktop.",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "O Manus é um único agente que pode dividir uma tarefa grande: o Wide Research inicia centenas de agentes independentes que trabalham em paralelo. Os planos pagos rodam até 20 tarefas ao mesmo tempo. Até 50 pessoas podem trabalhar em uma mesma tarefa, e só o dono da tarefa paga os créditos. O plano Team reúne os créditos e adiciona login único; o dono de uma equipe pode ver todos os dados de sessão dos seus membros.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados de navegação em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, participações em equipes, convites, sessões de login, as configurações que permitem aos dispositivos se encontrarem e quaisquer modelos de agente que você publicar. A análise de uso do produto, que nunca inclui conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "O Manus armazena seus dados nos EUA e em Singapura. Sua política de privacidade diz que ele coleta os arquivos de cada tarefa, os comandos de shell que o agente executa e sua saída, e o código. O Manus diz que seus provedores de modelos não treinam com seus dados. Para os planos individuais, ele não informa opção de recusar o treinamento, e seus termos lhe dão uma licença permanente para usar seu conteúdo, de forma agregada, para melhorar o serviço. O plano Team diz que o Manus não treina modelos com seus dados.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Manus?",
      answer:
        "Sim, se você quer seus agentes no seu próprio computador. Os dois dão a você agentes de IA que fazem o trabalho. O FronBot roda uma equipe de agentes no seu computador com os planos de IA que você escolher. O Manus é um agente geral que trabalha em um computador na nuvem operado pelo Manus, com modelos que o Manus escolhe.",
    },
    {
      question: "Por que escolher o FronBot em vez do Manus?",
      answer:
        "Seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou o seu próprio modelo. O FronBot guarda seus espaços de trabalho, conversas e arquivos no seu próprio computador, roda uma equipe de agentes de programação e tem apps de desktop para macOS, Windows e Linux. O app é grátis, e o código-fonte está no GitHub. O Manus é a melhor opção quando você quer um agente sem nenhum computador seu para manter ligado.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "Posso usar meu próprio plano ou modelo de IA com o Manus?",
      answer:
        "O Manus não informa nenhuma forma de fazer isso. Ele escolhe o modelo de cada tarefa, e você paga ao Manus em créditos. Você pode escolher apenas entre Manus 2.0 Lite, Manus 2.0 e Manus 2.0 Max.",
    },
    {
      question: "O Manus pertence à Meta?",
      answer:
        "Agora não. A Meta adquiriu o Manus em dezembro de 2025. Em agosto de 2026, o Manus disse que estava se separando da Meta para cumprir exigências regulatórias, e voltou a operar de forma independente em 1º de setembro de 2026, liderado por sua equipe fundadora.",
    },
    {
      question: "O OpenManus é o mesmo que o Manus?",
      answer:
        "Não. O OpenManus é um projeto de código aberto separado, sob a MIT License. O Manus em si é de código fechado, e seus termos proíbem engenharia reversa.",
    },
    {
      question: "O Manus funciona no meu computador?",
      answer:
        "Em parte. Por padrão, o Manus trabalha em um sandbox na nuvem. O app de desktop para macOS e Windows pode deixá-lo executar comandos nas pastas que você permitir no seu computador, enquanto o app estiver aberto. Suas tarefas e os dados delas continuam armazenados na nuvem do Manus.",
    },
    {
      question: "Os agentes continuam trabalhando com meu notebook fechado?",
      answer:
        "Sim, nos dois. O Manus trabalha na nuvem, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que roda o FronBot: mantenha esse computador ligado, ou use um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular.",
    },
    {
      question: "Quanto custam o FronBot e o Manus?",
      answer:
        "O FronBot é grátis para uso não comercial, e seus agentes usam os planos que você já paga. O Manus é grátis com 300 créditos por dia; os planos Pro custam de $20 a $200 por mês e o plano Team começa em $20 por assento. Os pagamentos do Manus não são reembolsáveis.",
    },
  ],
  sources: [
    { label: "Manus", url: "https://manus.im" },
    { label: "Apresentando o Manus 2.0", url: "https://manus.im/blog/introducing-manus-2-0" },
    { label: "Preços do Manus", url: "https://manus.im/pricing" },
    {
      label: "Preços dos planos do Manus",
      url: `${MANUS_HELP}/11711111-what-is-the-current-membership-pricing-for-manus`,
    },
    { label: "Plano Team do Manus", url: "https://manus.im/team" },
    { label: "Manus: um aviso aos nossos usuários", url: "https://manus.im/blog/a-note-to-our-users" },
    {
      label: "O Manus volta a operar de forma independente",
      url: "https://manus.im/blog/manus-resumes-independent-operations",
    },
    { label: "O Manus se une à Meta", url: "https://manus.im/blog/manus-joins-meta-for-next-era-of-innovation" },
    { label: "Documentação do Manus: boas-vindas", url: "https://manus.im/docs/introduction/welcome" },
    { label: "Documentação do Manus: desktop", url: "https://manus.im/docs/features/desktop" },
    { label: "Documentação do Manus: Wide Research", url: "https://manus.im/docs/features/wide-research" },
    { label: "Documentação do Manus: tarefas agendadas", url: "https://manus.im/docs/features/scheduled-tasks" },
    { label: "Manus My Computer", url: "https://manus.im/blog/manus-my-computer-desktop" },
    {
      label: "Download do app de desktop do Manus",
      url: `${MANUS_HELP}/14089011-how-to-download-the-manus-desktop-app`,
    },
    { label: "Cloud Computer do Manus", url: `${MANUS_HELP}/15392111-what-is-the-cloud-computer` },
    {
      label: "Planos do Cloud Computer do Manus",
      url: `${MANUS_HELP}/15392078-understanding-cloud-computer-plans-and-billing`,
    },
    { label: "Manus Collab", url: `${MANUS_HELP}/12135428-how-can-i-use-manus-collab` },
    { label: "O Manus no Telegram", url: "https://manus.im/blog/manus-agents-telegram" },
    {
      label: "Um agente de mensagens por vez",
      url: `${MANUS_HELP}/14178640-can-i-connect-multiple-messaging-agents-at-once`,
    },
    { label: "Mail Manus", url: `${MANUS_HELP}/12059745-how-can-i-use-mail-manus` },
    { label: "FAQ do Trust Center do Manus", url: "https://trust.manus.im/faq" },
    { label: "Política de privacidade do Manus", url: "https://manus.im/privacy" },
    { label: "Termos de uso do Manus", url: "https://manus.im/terms" },
    { label: "Download do Manus", url: "https://manus.im/download" },
    { label: "OpenManus no GitHub", url: "https://github.com/FoundationAgents/OpenManus" },
    { label: "Apresentando o Manus Flex", url: "https://manus.im/blog/introducing-manus-flex" },
    { label: "Navegador na nuvem do Manus", url: "https://manus.im/docs/features/cloud-browser" },
    { label: "Novidades do Manus 2.0", url: "https://help.manus.im/en/articles/17190150-what-is-new-in-manus-2-0" },
    {
      label: "O Manus no LINE",
      url: "https://help.manus.im/en/articles/14495248-sending-and-receiving-messages-on-line",
    },
    {
      label: "O Manus no Slack",
      url: "https://help.manus.im/en/articles/14432468-how-do-i-set-up-connect-and-use-manus-agents-in-slack",
    },
    {
      label: "Apps de mensagens do Cue",
      url: "https://help.manus.im/en/articles/14178640-can-i-connect-multiple-messaging-agents-at-once-in-cue",
    },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
