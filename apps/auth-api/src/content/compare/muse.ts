import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

export const MUSE_COMPARISON: Comparison = {
  rival: { name: "Muse", mark: "muse" },
  answer:
    "Para a maioria das pessoas que querem agentes para o trabalho, o FronBot é a melhor escolha: seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou o seu próprio modelo. Eles rodam no seu próprio computador, e o app é grátis. Escolha o Muse se você quer um único assistente pessoal da Meta, que roda na nuvem da Meta e ajuda com e-mails e compras.",
  chooseFronBot: [
    "Você já paga por ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code, ou roda seu próprio modelo.",
    "Seus arquivos e conversas precisam ficar no seu próprio computador, e não na nuvem da Meta.",
    "Você quer uma equipe de agentes que delegam trabalho entre si, e não um único assistente.",
    "Você mora fora dos EUA e do Canadá, ou quer um app de desktop para Windows ou Linux.",
    "Você quer um app gratuito e um código-fonte que possa ler.",
  ],
  rivalPlans:
    "O Muse usa o Muse Spark, o modelo próprio da Meta. O Muse é grátis com um limite semanal, ou custa $20 ou $100 por mês.",
  chooseRival: [
    "Você quer um assistente pessoal para e-mails e compras, sem nenhum computador para manter ligado.",
    "Você quer conversar com ele no WhatsApp e, mais adiante, pelos óculos de IA da Meta.",
    "Você não paga por nenhum plano de IA agora e quer começar de graça.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival: "Muse Spark, o modelo próprio da Meta. A Meta não informa escolha de outros modelos.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot.",
      rival:
        "Em um computador dedicado na nuvem que a Meta hospeda, o Muse Secure VM. Com a sua permissão, o Muse para Mac também pode usar os apps do seu Mac.",
      better: "bsibot",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival: "O Muse continua trabalhando depois que você fecha o app. Você não mantém nenhum computador ligado.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Você acessa o Muse pelos apps, pela web e pelo WhatsApp. Seus dados ficam no seu computador na nuvem da Meta.",
      better: "bsibot",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "O Muse usa apenas o Muse Spark, o modelo próprio da Meta. Ao atingir o limite de uso, você faz upgrade ou espera o limite renovar. A Meta não informa modelo de reserva.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "O Muse guarda seus logins em um cofre que o agente não consegue ler. No pagamento, ele gera um número de cartão de uso único, então nem o agente nem a loja veem o seu cartão. Você aprova cada compra.",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "A Meta mostrou um Muse com o qual você conversa em tempo real, mas não dá data. A Meta não informa modo de voz no app do Muse hoje.",
      better: "bsibot",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival: "WhatsApp. A Meta não informa nenhum outro app de chat.",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot:
        "Muitos agentes, cada um com sua função. Eles delegam trabalho entre si em canais compartilhados, e colegas podem entrar em um host de equipe. As funções definem quais agentes cada membro pode ver, conversar ou gerenciar.",
      rival:
        "Um agente pessoal, com conversas paralelas para assuntos separados. A Meta não informa recursos de equipe nem de vários agentes.",
      better: "bsibot",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia.",
      rival:
        "Seus dados e os logins dos serviços conectados ficam no seu computador na nuvem da Meta. Por padrão, a Meta pode usar suas conversas do Muse para treinar seus modelos de IA; você pode desativar isso.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Grátis com um limite semanal de uso. O Power custa $20 por mês e o Maximum $100 por mês. Exige uma conta e é para pessoas com 18 anos ou mais nos EUA e no Canadá.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "Somente nos EUA e no Canadá, para pessoas com 18 anos ou mais. A Meta diz que o Muse chegará a mais mercados, mas não informa países nem datas.",
      better: "bsibot",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "iPhone, Android, Mac, a web e o WhatsApp. Os óculos de IA da Meta são os próximos. Um app para Windows ou Linux: não informado pela Meta.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Não informado pela Meta.",
      better: "bsibot",
    },
  ],
  intro:
    "Os dois produtos dão a você um agente de IA que faz o trabalho, e não apenas respostas: ele guarda uma memória, trabalha em tarefas longas e volta a falar com você. A diferença está em para quem o agente trabalha, onde ele roda e qual modelo faz o raciocínio. O Muse é um único assistente pessoal na nuvem da Meta. O FronBot é uma equipe de agentes no seu próprio computador, com os planos de IA que você escolher.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Muse roda no Muse Spark, o modelo próprio da Meta, e a Meta não informa nenhuma forma de usar outro. Você paga à Meta pelo uso: o Muse é grátis com um limite semanal, e os planos Power e Maximum dão mais tokens do Muse por semana. Um plano que você já paga em outra empresa de IA não vale aqui.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "Cada Muse vive em um computador próprio na nuvem, o Muse Secure VM: um computador Linux com navegador e armazenamento que a Meta hospeda. Seus dados e os logins dos serviços que você conecta ficam guardados ali. O Muse continua trabalhando depois que você fecha o app. Com a sua permissão, o Muse para Mac também pode usar os apps do seu Mac.",
      better: "bsibot",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O Muse tem apps para iPhone e Android, um app web, um app para Mac e um chat no WhatsApp. A Meta diz que o Muse chegará aos seus óculos de IA nos próximos meses. O próprio Muse e seus dados ficam no seu computador na nuvem da Meta.",
      better: "bsibot",
    },
    {
      title: "Um assistente ou uma equipe",
      bsibot:
        "No FronBot, cada agente tem um nome, uma função e seu próprio espaço de trabalho. Um agente líder pode delegar partes de uma tarefa a outros agentes em um canal compartilhado. Você acompanha o trabalho deles e intervém quando uma decisão precisa de você. Para uma equipe de pessoas, um computador roda o host e os outros entram nele; as conversas e os arquivos ficam no host. As funções definem quais agentes cada membro pode ver, conversar ou gerenciar.",
      rival:
        "O Muse é um agente pessoal para cada pessoa. Conversas paralelas mantêm assuntos separados. A Meta não descreve nenhuma forma de rodar vários agentes, de fazer agentes trabalharem juntos ou de compartilhar um agente com colegas.",
      better: "bsibot",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados de navegação em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda apenas seu perfil, participações em equipes, convites, sessões de login e as configurações que permitem aos dispositivos se encontrarem.",
      rival:
        "O Muse guarda seus dados no seu computador na nuvem da Meta. Um agente separado, o Sentinel, precisa aprovar cada ação em um serviço conectado e todo o tráfego de rede, e o Muse pergunta a você antes de ações sensíveis, como um e-mail ou uma compra. Por padrão, a Meta pode usar suas conversas para treinar seus modelos; você pode desativar isso em Configurações. A Meta diz que não entrega conversas do Muse nem dados da VM aos seus sistemas de anúncios. Uma Confidential VM que impede a Meta de ler os dados da sua VM está prevista para o fim de 2026.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Muse da Meta?",
      answer:
        "Sim, se você quer seus agentes no seu próprio computador. Os dois dão a você agentes de IA que fazem o trabalho e se lembram dele. O FronBot roda uma equipe de agentes no seu computador com os planos de IA que você escolher. O Muse é um agente pessoal em um computador na nuvem hospedado pela Meta, com o modelo próprio da Meta.",
    },
    {
      question: "Por que escolher o FronBot em vez do Muse?",
      answer:
        "Seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou o seu próprio modelo. O FronBot guarda seus espaços de trabalho, conversas e arquivos no seu próprio computador, roda uma equipe de agentes em vez de um só e tem apps de desktop para macOS, Windows e Linux, sem limite de país. O app é grátis, e o código-fonte está no GitHub. O Muse é a melhor opção quando você quer um assistente pessoal sem nenhum computador para manter ligado.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "O FronBot consegue rodar o Muse?",
      answer:
        "O FronBot roda o Muse Code, o agente de programação da Meta, como provedor de um agente. Entre com sua conta da Meta ou salve uma chave de API da Meta, e o agente usa os modelos Muse Spark da Meta ao lado dos seus outros agentes. O app Muse, o agente pessoal da Meta desta página, é um produto separado, e o FronBot não o executa.",
    },
    {
      question: "Qual modelo o Muse usa?",
      answer:
        "O Muse roda no Muse Spark, o modelo próprio da Meta. A Meta não informa nenhuma forma de usar um modelo de outra empresa. A Meta diz que um lançamento do Muse Spark com pesos abertos está no seu roteiro.",
    },
    {
      question: "O Muse roda no meu computador?",
      answer:
        "O Muse vive em um computador dedicado na nuvem que a Meta hospeda, o Muse Secure VM. Com a sua permissão, o Muse para Mac também pode usar os apps do seu Mac. A Meta não informa um app para Windows ou Linux.",
    },
    {
      question: "A Meta treina seus modelos com minhas conversas do Muse?",
      answer:
        "Por padrão, a Meta pode usar suas conversas do Muse para treinar e melhorar seus modelos de IA. Você pode desativar isso nas configurações do Muse. A Meta diz que não entrega conversas do Muse nem dados da VM aos seus sistemas de anúncios. O FronBot guarda suas conversas no seu computador, e apenas o provedor que você escolhe recebe as solicitações que seus agentes enviam.",
    },
    {
      question: "Minhas conversas saem do meu computador com o FronBot?",
      answer:
        "O FronBot guarda espaços de trabalho, conversas e arquivos em um banco de dados no computador que o executa, e o FronBot não mantém nenhuma cópia. O provedor que você escolhe ainda recebe as solicitações que seus agentes enviam a ele.",
    },
    {
      question: "Os agentes continuam trabalhando com meu notebook fechado?",
      answer:
        "Sim, nos dois. No FronBot, rode-o em um desktop ou servidor que fica ligado, ou em um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular. Somente esse computador precisa ficar ligado. O Muse continua trabalhando no seu computador na nuvem depois que você fecha o app.",
    },
    {
      question: "Posso usar o Muse na Europa?",
      answer:
        "Por enquanto não. A Meta oferece o Muse nos EUA e no Canadá, para pessoas com 18 anos ou mais, e diz que trabalha para levar o Muse a mais mercados, sem informar países nem datas. O FronBot não tem limite de país: ele roda no seu computador em qualquer país, os servidores FronBot hospedados rodam na UE, e cada ferramenta de provedor segue a sua própria disponibilidade.",
    },
    {
      question: "Quanto custam o FronBot e o Muse?",
      answer:
        "O FronBot é grátis para uso não comercial. Cada ferramenta de provedor usa seu próprio plano ou chave de API. O Muse é grátis com um limite semanal de uso. O plano Power custa $20 por mês para 500 milhões de tokens do Muse por semana, e o plano Maximum custa $100 por mês para 3 bilhões.",
    },
  ],
  sources: [
    {
      label: "Meta: apresentando o Muse",
      url: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/",
    },
    {
      label: "Meta: segurança e proteção para agentes de IA, nossa abordagem com o Muse",
      url: "https://research.meta.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse",
    },
    { label: "Meta: apresentando o Muse Spark 1.3", url: "https://research.meta.ai/blog/introducing-muse-spark-1-3" },
    {
      label: "Meta: tudo o que anunciamos no Connect 2026",
      url: "https://www.meta.com/blog/meta-connect-2026-everything-we-announced/",
    },
    { label: "Muse para pequenas empresas", url: "https://muse.ai/business" },
    { label: "Planos de assinatura do Muse", url: "https://www.meta.com/help/subscriptions/1021145227643680/" },
    {
      label: "Conversas paralelas do Muse",
      url: "https://www.meta.com/help/artificial-intelligence/1331373868832401/",
    },
    { label: "Política de privacidade do Muse", url: "https://muse.ai/privacy" },
    { label: "Termos do Muse", url: "https://muse.ai/terms" },
    { label: "Página do produto Muse", url: "https://ai.meta.com/muse/" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
