import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_LANGUAGE_COUNT, BSIBOT_TEXT, type Comparison } from "./comparison";

const OPENAI_HELP = "https://help.openai.com/en/articles";

export const CHATGPT_DOTS_COMPARISON: Comparison = {
  rival: { name: "ChatGPT dots", mark: "chatgpt-dots" },
  answer:
    "Escolha o FronBot se você quer uma equipe de agentes no seu próprio computador, em qualquer país, com o seu plano do ChatGPT e os outros planos de IA que você já paga, como Claude, Gemini ou Grok: o app é gratuito. Escolha o ChatGPT dots se você paga pelo ChatGPT Pro ou pelo Business Premium e quer um único agente sempre ativo na nuvem da OpenAI.",
  chooseFronBot: [
    "Você mora no Espaço Econômico Europeu, na Suíça ou no Reino Unido, onde o ChatGPT Pro não inclui os dots.",
    "Você quer agentes de ChatGPT, Claude, Gemini, Grok, Cursor, Cline, Muse Code e Pi em uma só equipe, ou o seu próprio modelo.",
    "Seus arquivos e conversas precisam ficar no seu próprio computador, e não na nuvem da OpenAI.",
    "Você quer um app gratuito e um código-fonte que possa ler.",
  ],
  rivalPlans:
    "O ChatGPT dots roda no GPT-6 Astra, um modelo da OpenAI. Um dot vem com o ChatGPT Pro, a partir de $100 por mês, ou com o Business Premium, a partir de $100 por assento por mês. Os planos Enterprise recebem um beta.",
  chooseRival: [
    "Você já paga pelo ChatGPT Pro ou pelo Business Premium.",
    "Você quer um agente que trabalhe o dia todo na nuvem, sem nenhum computador seu para manter ligado.",
    "Você quer conversar com o seu agente no Slack, no Microsoft Teams ou nos apps do ChatGPT.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "GPT-6 Astra, um modelo da OpenAI. A OpenAI não descreve nenhuma forma de usar outros modelos ou o seu próprio modelo.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que executa o FronBot.",
      rival:
        "Em um computador na nuvem que a OpenAI mantém para cada dot, com Linux e Chrome. Se você permitir no app de desktop do ChatGPT, um dot também pode usar o seu computador.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando o seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "Um dot continua trabalhando no computador dele na nuvem enquanto você está fora e executa lembretes e tarefas recorrentes em um horário programado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Depois de criar um dot em um computador, converse com ele no app móvel do ChatGPT, onde o acesso móvel estiver disponível, ou no Slack e no Microsoft Teams. As conversas e os arquivos dele ficam na sua conta do ChatGPT.",
    },
    {
      icon: "refresh",
      topic: "Modelos reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Os dots rodam apenas no GPT-6 Astra. A OpenAI não descreve nenhum outro modelo, nem a troca para outro modelo quando você atinge um limite.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Nos logins compatíveis, você digita a senha em um formulário seguro que o modelo não vê, ou assume o controle do navegador. Um dot pode comprar com um cartão que você salvou no site de uma loja, depois que você aprova a compra.",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Você pode ligar para o seu dot no ChatGPT na web, no celular e no computador, e conversar com ele. A OpenAI não diz onde os dots processam a fala.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival:
        "Slack e Microsoft Teams. As mensagens de texto são um beta limitado para usuários do Pro nos EUA. A OpenAI não cita Discord, Telegram nem WhatsApp.",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "Um dot para cada pessoa hoje; a OpenAI planeja equipes de dots para mais tarde. Um dot trabalha em vários projetos ao mesmo tempo, pode passar trabalho para outros agentes e pode entrar em canais do Slack e do Teams.",
      better: "bsibot",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. As análises de produto, sem conteúdo de conversas, vêm ativadas por padrão e ficam vinculadas à sua conta quando você entra; você pode desativá-las.",
      rival:
        "A OpenAI guarda o que um dot aprende pelo tempo em que você mantiver o dot, e você não consegue ver nem apagar uma única memória. Nos planos pessoais, a configuração de treinamento de modelos também vale para o trabalho do dot.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Exige o ChatGPT Pro, a partir de $100 por mês, ou o Business Premium, a partir de $100 por assento por mês, para 2 assentos ou mais. O primeiro dot está incluído; a OpenAI não informa preço para mais dots.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "No Pro, nos países do ChatGPT, exceto o Espaço Econômico Europeu, a Suíça e o Reino Unido. No Business Premium, em todos os países do ChatGPT. Somente para maiores de 18 anos.",
      better: "bsibot",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "Crie um dot no app do ChatGPT para macOS ou Windows, ou na web em um computador. Depois, converse com ele no app móvel do ChatGPT, no Slack ou no Microsoft Teams.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival:
        "Um serviço fechado que roda apenas na nuvem da OpenAI. As regras de revisão automática que verificam as ações de um dot estão no repositório de código aberto do Codex.",
      better: "bsibot",
    },
  ],
  intro:
    "A OpenAI lançou os dots, seus agentes sempre ativos no ChatGPT, em 29 de setembro de 2026. Cada dot roda no GPT-6 Astra, tem o próprio computador na nuvem, aprende com o seu feedback e trabalha em direção aos seus objetivos o dia todo, com mais de 4.000 apps por meio de plugins. O FronBot também funciona com o seu plano do ChatGPT: o Codex é um dos agentes dele. A diferença está em onde os agentes rodam, em quantos trabalham juntos e em onde você pode usá-los. Um dot é um único agente na nuvem da OpenAI, e o ChatGPT Pro não o inclui no Espaço Econômico Europeu, na Suíça nem no Reino Unido. O FronBot executa uma equipe de agentes no seu próprio computador, em qualquer país, com o ChatGPT e os outros planos de IA que você escolher.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "Um dot roda no GPT-6 Astra, e a OpenAI não cita nenhum outro modelo para ele. O seu primeiro dot está incluído no ChatGPT Pro ou no Business Premium sem custo extra; a OpenAI diz que você poderá adicionar mais dots depois, mas não informa o preço. As conversas com um dot não contam para os seus limites do ChatGPT, mas as tarefas do Codex e do ChatGPT Work que ele inicia contam. Durante o primeiro mês após o lançamento, o uso de dots não conta para as franquias do plano.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "Cada dot tem o próprio computador na nuvem da OpenAI, com Linux e Chrome, onde navega, cria arquivos e executa ferramentas. Ele continua trabalhando ali enquanto você está fora e executa lembretes e tarefas recorrentes em um horário programado. O acesso ao seu próprio computador começa desativado: você o permite, e o revoga, no app de desktop do ChatGPT. Um dot também pode então usar o seu navegador local quando o navegador dele na nuvem é bloqueado.",
      better: "bsibot",
    },
    {
      title: "Onde você pode usar",
      bsibot: `O FronBot não tem bloqueio por região: baixe e execute em qualquer país. A interface está em ${BSIBOT_LANGUAGE_COUNT} idiomas. Os servidores hospedados do FronBot rodam na UE, e você pode pagar por eles em euros, dólares americanos ou złoty polonês. Cada provedor de IA decide onde o próprio plano funciona, então confira se o seu provedor está disponível no seu país.`,
      rival:
        "No ChatGPT Pro, os dots começaram nos mercados do ChatGPT, exceto o Espaço Econômico Europeu, a Suíça e o Reino Unido, e a OpenAI não informa data para eles. No Business Premium, os dots estão em todos os países onde o ChatGPT está disponível. Você precisa ter 18 anos ou mais, e o acesso pode levar vários dias para chegar à sua conta. Enviar mensagens de texto a um dot é um beta apenas para usuários do Pro nos EUA.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "Você cria um dot no app de desktop do ChatGPT ou na web em um computador, e não em um celular. Depois, conversa com ele no app móvel do ChatGPT, onde o acesso móvel estiver disponível, e no Slack e no Microsoft Teams. Os dots não funcionam na web móvel. Você também pode falar com um dot por voz.",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "Hoje, cada pessoa começa com um dot principal, e a OpenAI planeja equipes de dots que trabalham juntos para mais tarde. Um dot trabalha em vários projetos ao mesmo tempo e pode passar trabalho para outros agentes; as regras dele passam então a valer para esse trabalho também. Você pode levar um dot para canais do Slack e do Microsoft Teams. As empresas podem testar em prévia dots especialistas, cada um com a própria identidade.",
      better: "bsibot",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor hospedado do FronBot, o banco de dados fica nesse servidor na UE. Uma conta guarda o seu perfil, as participações em equipes, os convites, as sessões de login, as configurações que permitem que os dispositivos se encontrem e os modelos de agente que você publicar. As análises de produto, que nunca incluem conteúdo de conversas, vêm ativadas por padrão e ficam vinculadas à sua conta quando você entra; você pode desativá-las em Configurações.",
      rival:
        "Um dot guarda o que aprende com as conversas e os apps conectados pelo tempo em que você mantiver o dot. Você não consegue ver, alterar nem apagar uma única memória: só uma redefinição do dot as apaga, e os arquivos e conversas que ele criou permanecem. Um dot compartilha memória com o ChatGPT. Nos planos Business, Enterprise e Edu, a OpenAI não treina com os seus dados por padrão; nos planos pessoais, a configuração de treinamento também vale para o que um dot faz. Pessoas da OpenAI podem revisar o conteúdo mesmo com o treinamento desativado.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao ChatGPT dots?",
      answer:
        "Sim, se você quer os seus agentes no seu próprio computador. Os dois dão a você agentes que continuam trabalhando nos seus objetivos, e os dois funcionam com o seu plano do ChatGPT. O FronBot executa uma equipe de agentes no seu computador, com o Codex e os outros provedores que você escolher. Um dot é um único agente da OpenAI em um computador na nuvem da OpenAI.",
    },
    {
      question: "Posso usar o ChatGPT dots na UE ou no Reino Unido?",
      answer:
        "Não com o ChatGPT Pro, por enquanto. Os dots começaram para o Pro nos mercados do ChatGPT, exceto o Espaço Econômico Europeu, a Suíça e o Reino Unido, e a OpenAI não informa data para eles. O Business Premium inclui dots em todos os países do ChatGPT. O FronBot não tem bloqueio por região: ele roda no seu próprio computador em qualquer país, e os servidores hospedados do FronBot rodam na UE.",
    },
    {
      question: "Posso usar o meu plano do ChatGPT com o FronBot?",
      answer:
        "Sim. O FronBot executa o Codex com o seu próprio plano do ChatGPT, então o plano do ChatGPT que você paga também funciona no FronBot. Ao lado dele, o Claude Code usa o seu plano do Claude, o Gemini um plano Google AI Pro ou Ultra, o Grok CLI a sua conta do Grok ou uma chave de API da xAI, o Cursor CLI o seu plano do Cursor, o Cline a sua conta do Cline e o Muse Code a sua conta da Meta. Quando um plano atinge o limite, um agente pode passar para um modelo reserva de outro provedor. O FronBot não cobra nada além disso.",
    },
    {
      question: "Quanto custa o ChatGPT dots?",
      answer:
        "O seu primeiro dot está incluído no ChatGPT Pro, que custa $100, $200 ou $500 por mês, ou no Business Premium, que custa $125 por assento por mês, ou $100 com cobrança anual, para 2 assentos ou mais. A OpenAI diz que você poderá adicionar mais dots depois, mas não informa o preço. O FronBot é gratuito para uso não comercial e usa os planos que você já paga.",
    },
    {
      question: "Um dot roda no meu computador?",
      answer:
        "Não. Cada dot trabalha no próprio computador na nuvem da OpenAI. O acesso ao seu computador começa desativado; você pode permiti-lo no app de desktop do ChatGPT e revogá-lo ali. Os agentes do FronBot trabalham no seu computador, ou em um servidor hospedado do FronBot que você escolher.",
    },
    {
      question: "Os agentes continuam trabalhando quando meu notebook está fechado?",
      answer:
        "Sim, nos dois casos. Um dot trabalha no computador da OpenAI na nuvem, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que executa o FronBot: mantenha esse computador ligado, ou use um servidor hospedado do FronBot, e conecte-se pelo notebook ou pelo celular.",
    },
    {
      question: "O ChatGPT dots é de código aberto?",
      answer:
        "Não. Os dots são um serviço fechado que roda apenas na nuvem da OpenAI. As regras de revisão automática que verificam as ações de um dot estão no repositório de código aberto do Codex. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "Apresentando os dots", url: "https://openai.com/index/introducing-dots/" },
    {
      label: "Segurança, proteção e privacidade nos dots",
      url: "https://openai.com/index/how-we-build-safety-security-and-privacy-into-dots/",
    },
    { label: "Dots no ChatGPT", url: "https://chatgpt.com/features/dots/" },
    { label: "Primeiros passos com o seu dot", url: `${OPENAI_HELP}/20001530-getting-started-with-your-dot` },
    {
      label: "Perguntas frequentes sobre privacidade, segurança e proteção dos dots",
      url: `${OPENAI_HELP}/20001529-dots-privacy-security-and-safety-faqs`,
    },
    { label: "Notas de versão do ChatGPT", url: `${OPENAI_HELP}/6825453-chatgpt-release-notes` },
    { label: "Níveis do ChatGPT Pro", url: `${OPENAI_HELP}/9793128-about-chatgpt-pro-tiers` },
    { label: "ChatGPT Business", url: `${OPENAI_HELP}/8792828-chatgpt-business-overview` },
    { label: "Países com suporte ao ChatGPT", url: `${OPENAI_HELP}/7947663-chatgpt-supported-countries` },
    { label: "Resumo do DevDay 2026", url: "https://openai.com/index/devday-2026-recap/" },
    { label: "Revisão automática do Codex", url: "https://learn.chatgpt.com/docs/sandboxing/auto-review" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
