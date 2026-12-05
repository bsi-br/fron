import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_LANGUAGE_COUNT, BSIBOT_TEXT, type Comparison } from "./comparison";

export const VIKTOR_COMPARISON: Comparison = {
  rival: { name: "Viktor", mark: "viktor" },
  answer:
    "Escolha o FronBot se você quer uma equipe de agentes de IA no seu próprio computador, com seus dados em um banco de dados que você mantém e os planos de IA que você já paga: o app é grátis, e não há créditos para comprar. Escolha o Viktor se você quer um colega de IA no Slack ou no Microsoft Teams que roda na nuvem, se conecta a milhares de apps de negócios e vem com um relatório SOC 2.",
  chooseFronBot: [
    "Suas conversas, arquivos e dados da empresa precisam ficar no seu próprio computador, e não nos servidores de um serviço nos EUA.",
    "Você já paga por ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code, e não quer pagar de novo por cada tarefa em créditos.",
    "Você quer uma equipe de agentes, cada um com sua função e seu modelo, e não um único assistente para a empresa toda.",
    "Você quer um app gratuito que possa baixar hoje, com um código-fonte que possa ler.",
  ],
  rivalPlans:
    "Você escolhe entre os modelos que o Viktor oferece, da OpenAI, Anthropic, Google e xAI, ou conecta sua própria chave do OpenRouter. Um administrador define o modelo padrão do espaço de trabalho. Você paga em créditos: até $100 em créditos grátis para começar, depois um plano Team a partir de $50 por mês por 20.000 créditos.",
  chooseRival: [
    "Sua equipe trabalha no Slack ou no Microsoft Teams, e você quer um colega de IA que todos mencionam ali.",
    "Você precisa de uma conexão pronta com muitos apps de negócios, como Salesforce, HubSpot e Google Ads.",
    "Sua empresa precisa de um fornecedor com relatório SOC 2 Tipo 1, login único SAML e um DPA.",
    "Você não quer nenhum computador seu ligado.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Modelos da OpenAI, Anthropic, Google e xAI, ou sua própria chave do OpenRouter. Você não pode usar um plano do ChatGPT ou do Claude que já paga, e o Viktor cobra cada tarefa em créditos.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço",
      bsibot:
        "Grátis para uso não comercial. Seus agentes usam os planos que você já paga, então não há cobrança por tarefa.",
      rival:
        "Até $100 em créditos grátis, depois a partir de $50 por mês por 20.000 créditos. O Viktor diz que 40.000 créditos equivalem a cerca de 80 a 400 tarefas, e as tarefas agendadas também gastam créditos.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que roda o FronBot, ou em um servidor FronBot hospedado na UE.",
      rival: "No computador próprio do Viktor na nuvem para o seu espaço de trabalho, nos EUA.",
      better: "bsibot",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Espaços de trabalho, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as solicitações que você envia. A análise de uso do produto, sem conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la.",
      rival:
        "Armazenados nos EUA. O Viktor pode ler todas as mensagens dos canais do Slack em que entra, e não apenas as que o mencionam, e pode obter até cerca de 90 dias de histórico anterior. A residência de dados na UE existe apenas em contratos Enterprise.",
      better: "bsibot",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot:
        "Cada agente é um agente de programação completo, com sua própria função, modelo e espaço de trabalho. Eles delegam trabalho entre si em canais compartilhados, e colegas podem entrar em um host de equipe. As funções definem quais agentes cada membro pode ver, conversar ou gerenciar.",
      rival: "Um colega de IA compartilhado por todo o espaço de trabalho, com um único pool de créditos.",
      better: "bsibot",
    },
    {
      icon: "check",
      topic: "Quem aprova uma ação",
      bsibot:
        "Você. Um agente mostra um rascunho e espera a sua aprovação antes de enviar uma mensagem por você, a menos que você ou uma rotina que você configurou mande enviar. Ele pede que você confirme o item, o preço e o total antes de um pagamento.",
      rival:
        "Um administrador escolhe quais ferramentas exigem aprovação. Pelos termos do Viktor, você é responsável por cada mensagem e ação que ele envia ou executa por você.",
    },
    {
      icon: "puzzle",
      topic: "Integrações",
      bsibot:
        "Os agentes usam servidores MCP, plugins do catálogo do FronBot e as ferramentas de linha de comando do seu computador.",
      rival: "Mais de 9.800 apps, como Salesforce, HubSpot, Linear, Notion, Stripe e Google Ads.",
      better: "rival",
    },
    {
      icon: "phone",
      topic: "Como você conversa com ele",
      bsibot:
        "O app de desktop e apps para iPhone e Android por uma conexão criptografada entre seus dispositivos. Os agentes também podem responder no Slack, Discord e Telegram.",
      rival: "No Slack, no Microsoft Teams ou no Discord, ou no app web do Viktor.",
    },
    {
      icon: "refresh",
      topic: "Modelos de reserva",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Um administrador escolhe os modelos padrão, rápido e profundo. O Viktor informa uma reserva apenas para um segundo host de nuvem do Claude Fable 5. Quando os créditos acabam, o Viktor pausa.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "O Viktor guarda os tokens OAuth e as chaves de API dos seus apps em cofres criptografados e os adiciona nos servidores dele, então o modelo não os vê. Ele não informa senhas salvas, gerenciador de senhas nem cartões de pagamento para o navegador dele.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Você pode falar com o Viktor em uma chamada de voz ao vivo, e ele fala as respostas. Uma configuração o interrompe quando você fala por cima. ElevenLabs e Groq processam a fala na nuvem.",
    },
    {
      icon: "globe",
      topic: "Quem pode usar",
      bsibot: `Qualquer pessoa, em qualquer país: o FronBot não tem bloqueio por região. Cada provedor de IA define os países do seu próprio plano. O app de desktop está em ${BSIBOT_LANGUAGE_COUNT} idiomas, e os servidores hospedados rodam na UE.`,
      rival: "Somente empresas: os termos dele dizem que o serviço não é para consumidores.",
      better: "bsibot",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Um serviço fechado que roda apenas nos servidores do Viktor.",
      better: "bsibot",
    },
  ],
  intro:
    "O Viktor é um colega de IA que vive no Slack e no Microsoft Teams. Qualquer pessoa da equipe o menciona, e ele faz o trabalho no seu próprio computador na nuvem: relatórios, campanhas de anúncios, triagem de bugs, apps internos e faturas, com mais de 9.800 apps conectados. O FronBot também dá a você agentes de IA que fazem trabalho de verdade. A diferença está em onde eles rodam, quem guarda seus dados e como você paga. O Viktor roda nos EUA, pode ler os canais em que entra e cobra cada tarefa em créditos. O FronBot roda uma equipe de agentes no seu próprio computador, guarda seus dados ali e usa os planos de IA que você já paga.",
  sections: [
    {
      title: "Modelos e o que você paga",
      bsibot: `${BSIBOT_TEXT.plansList} O FronBot é grátis para uso não comercial, então um mês movimentado não custa mais.`,
      rival:
        "O Viktor oferece modelos da OpenAI, Anthropic, Google e xAI, e um administrador define o modelo padrão do espaço de trabalho. Você também pode conectar sua própria chave do OpenRouter; esses modelos são cobrados na sua conta do OpenRouter. Você não pode usar um plano do ChatGPT ou do Claude que já paga. Você paga em créditos, compartilhados por todo o espaço de trabalho. Você começa com até $100 em créditos grátis. O plano Team começa em $50 por mês por 20.000 créditos e vai até $50.000 por mês por 20 milhões de créditos; o Enterprise tem preços personalizados. O Viktor diz que uma pergunta rápida no Slack usa cerca de 50 a 100 créditos, um relatório de pesquisa profunda de 500 a 2.000 e um projeto completo de 2.000 a 5.000. As tarefas agendadas gastam créditos a cada execução, e os créditos não usados acumulam por apenas um mês.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Viktor tem seu próprio computador na nuvem, onde escreve e executa código. A página de segurança dele diz que ele é hospedado na AWS em us-east-1 e que cada espaço de trabalho roda em um sandbox. Nenhum computador seu precisa ficar ligado. Os dados ficam nos EUA por padrão; a residência de dados na UE existe apenas em contratos Enterprise.",
      better: "bsibot",
    },
    {
      title: "O que ele lê e quem guarda seus dados",
      bsibot:
        "O FronBot guarda espaços de trabalho, conversas, anexos e dados de navegação em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, participações em equipes, convites, sessões de login, as configurações que permitem aos dispositivos se encontrarem e quaisquer modelos de agente que você publicar. A análise de uso do produto, que nunca inclui conteúdo de conversas, vem ativada por padrão e fica vinculada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "A política de privacidade do Viktor diz que ele lê todas as mensagens dos canais do Slack em que entra, e não apenas as mensagens que o mencionam, e que pode obter até cerca de 90 dias de histórico anterior quando entra. Um usuário pode dar a ele um acesso de busca mais amplo, que pode incluir canais privados e mensagens diretas. Os dados são armazenados em provedores de nuvem em regiões dos EUA, e a política cita mais de 30 outros serviços que os processam. O Viktor diz que não treina modelos de base com seus dados, mas pode usar seus dados em pequenos modelos internos, como um que escolhe o modelo de uma tarefa.",
      better: "bsibot",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot:
        "No FronBot, cada agente é um agente de programação completo: Codex, Claude Code, Gemini, Grok CLI, Cursor CLI, Cline, OpenCode, Pi, Muse Code ou um agente seu, cada um com sua função, modelo e espaço de trabalho. Um agente líder pode delegar partes de uma tarefa a outros agentes em um canal compartilhado. Você acompanha o trabalho deles e intervém quando uma decisão precisa de você. Quando você move um agente para outro provedor, ele mantém sua função, espaço de trabalho e conversa. Para uma equipe de pessoas, um computador roda o host e os outros entram nele; as conversas e os arquivos ficam no host. As funções definem quais agentes cada membro pode ver, conversar ou gerenciar.",
      rival:
        "O Viktor é um colega de IA para todo o espaço de trabalho. Todos na equipe mencionam o mesmo Viktor, ele mantém uma memória compartilhada da equipe, e cada solicitação usa o mesmo pool de créditos.",
      better: "bsibot",
    },
    {
      title: "Aprovações e responsabilidade",
      bsibot:
        "Os agentes do FronBot mostram um rascunho antes de enviar uma mensagem por você. Eles a enviam depois que você aprova, ou quando você ou uma rotina que você configurou mandam enviar. Antes de um pagamento, o agente lê de volta o item, o preço e o total e pede que você confirme. Um agente novo tem acesso completo: ele não pergunta antes de executar um comando. Defina um agente como Perguntar antes, e esse agente pergunta a você primeiro; você responde no chat ou por uma notificação no celular.",
      rival:
        "Algumas ações integradas, como entrar em um canal do Slack, sempre exigem aprovação no Viktor. Para cada ferramenta de integração, um administrador escolhe se ela roda sozinha, exige aprovação ou nunca roda, e um usuário que pode editar essa ferramenta pode clicar em Always approve (não no Microsoft Teams). Os termos do Viktor tornam você responsável por todas as mensagens e ações enviadas ou executadas pela sua conta, e você deve defender o Viktor contra reivindicações de terceiros decorrentes de qualquer ação que ele execute em um app conectado com as permissões que você definiu.",
    },
    {
      title: "Integrações e controles da empresa",
      bsibot:
        "Os agentes do FronBot usam servidores MCP, plugins do catálogo do FronBot e as ferramentas do computador que os executa. Eles também podem responder no Slack, Discord e Telegram. O FronBot não tem relatório SOC 2. No seu próprio computador, os seus próprios controles de segurança se aplicam aos seus dados.",
      rival:
        "O Viktor se conecta a mais de 9.800 apps e cria uma integração personalizada para um que ele não tem. Ele tem um relatório SOC 2 Tipo 1; o SOC 2 Tipo 2 e a ISO 27001 estão em andamento. O Enterprise adiciona login único SAML, controle de acesso por função, logs de auditoria e um DPA.",
      better: "rival",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Viktor?",
      answer:
        "Sim, se você quer seus agentes e seus dados no seu próprio computador. Os dois dão a você agentes de IA que fazem trabalho para a sua equipe. O FronBot roda uma equipe de agentes no seu computador, com os planos de IA que você já paga. O Viktor é um colega de IA no Slack ou no Microsoft Teams que roda nos EUA e cobra cada tarefa em créditos.",
    },
    {
      question: "Quanto custa o Viktor?",
      answer:
        "O Viktor dá até $100 em créditos grátis. Depois, o plano Team começa em $50 por mês por 20.000 créditos; o Viktor diz que 40.000 créditos equivalem a cerca de 80 a 400 tarefas. O Enterprise tem preços personalizados. O FronBot é grátis para uso não comercial e usa os planos de IA que você já paga, sem créditos.",
    },
    {
      question: "Posso usar meu plano do ChatGPT ou do Claude com o Viktor?",
      answer:
        "Não. O Viktor cobra seus modelos em créditos, ou você conecta sua própria chave do OpenRouter. O FronBot roda o Codex com seu plano do ChatGPT, o Claude Code com seu plano do Claude, e Gemini, Grok, Cursor, Cline e Muse Code com suas próprias contas.",
    },
    {
      question: "O Viktor lê todas as minhas mensagens do Slack?",
      answer:
        "A política de privacidade do Viktor diz que ele lê todas as mensagens dos canais em que entra, e não apenas as que o mencionam, e até cerca de 90 dias de histórico anterior. Um usuário pode dar a ele um acesso mais amplo, que pode incluir canais privados e mensagens diretas. O FronBot guarda seus espaços de trabalho, conversas e arquivos em um banco de dados no seu próprio computador.",
    },
    {
      question: "Onde o Viktor armazena meus dados?",
      answer:
        "Nos EUA: o Viktor é hospedado na AWS em us-east-1, e a residência de dados na UE existe apenas em contratos Enterprise. O FronBot guarda seus dados no seu computador, ou em um servidor FronBot hospedado na UE que você escolhe.",
    },
    {
      question: "Os agentes continuam trabalhando com meu notebook fechado?",
      answer:
        "Sim, nos dois. O Viktor trabalha no seu próprio computador na nuvem, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que roda o FronBot: mantenha esse computador ligado, ou use um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular.",
    },
    {
      question: "O Viktor é de código aberto?",
      answer:
        "Não. O Viktor é um serviço fechado. O código-fonte do FronBot está no GitHub sob a PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "Viktor", url: "https://viktor.com/" },
    { label: "Preços do Viktor", url: "https://viktor.com/pricing" },
    { label: "Segurança do Viktor", url: "https://viktor.com/security" },
    { label: "Changelog do Viktor", url: "https://viktor.com/changelog" },
    { label: "Aprovações do Viktor", url: "https://viktor.com/docs/approvals" },
    { label: "Permissões de integração do Viktor", url: "https://viktor.com/docs/integration-permissions" },
    { label: "Comandos de chat do Viktor", url: "https://viktor.com/docs/chat-commands" },
    { label: "Viktor Enterprise", url: "https://viktor.com/enterprise" },
    { label: "Política de privacidade do Viktor", url: "https://viktor.com/legal/privacy" },
    { label: "Termos gerais do Viktor", url: "https://viktor.com/legal/general-terms" },
    { label: "Configurações do Viktor", url: "https://viktor.com/docs/settings-overview" },
    { label: "Viktor: quando os créditos acabam", url: "https://viktor.com/docs/running-out-of-credits" },
    { label: "Viktor: o que o Viktor pode fazer", url: "https://viktor.com/docs/what-viktor-can-do" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-23",
};
