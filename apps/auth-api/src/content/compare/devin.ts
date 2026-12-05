import { BSIBOT_LINKS } from "../../lib/landing-links";
import { BSIBOT_TEXT, type Comparison } from "./comparison";

const DEVIN_DOCS = "https://docs.devin.ai";

export const DEVIN_COMPARISON: Comparison = {
  rival: { name: "Devin", mark: "devin" },
  answer:
    "Escolha o FronBot se você quer agentes de programação no seu próprio computador que usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok: o app é gratuito. Escolha o Devin se você quer um engenheiro de software autônomo que trabalha na nuvem da Cognition, sem nenhum computador seu ligado, e começa pelo Slack, GitHub, Linear ou Jira.",
  chooseFronBot: [
    "Você já paga pelo ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code e quer que seus agentes usem esse plano.",
    "Seu código e suas conversas precisam ficar no seu próprio computador, não na nuvem da Cognition.",
    "Você não quer que nenhum fornecedor de app guarde seu código nem treine modelos com ele.",
    "Você quer apps nativos para iPhone e Android, ou um app gratuito.",
  ],
  rivalPlans:
    "O Devin escolhe entre modelos da Anthropic, OpenAI, Google, Cognition e laboratórios de código aberto, e você paga ao Devin pelo uso: Free com uma cota leve, Pro $20 por mês, Max $200 por mês. Ele não aceita suas próprias chaves de API, mas no Pro, no Max e no Teams um plano pessoal do ChatGPT pode pagar pelos modelos GPT.",
  chooseRival: [
    "Você quer agentes em máquinas virtuais na nuvem que continuam trabalhando com o notebook fechado.",
    "Você quer iniciar o trabalho pelo Slack, Microsoft Teams, GitHub, Linear ou Jira.",
    "Você quer muitas sessões do Devin em paralelo, cada uma na sua própria máquina virtual.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos e planos",
      bsibot: BSIBOT_TEXT.models,
      rival:
        "Modelos da Anthropic, OpenAI, Google, Cognition e laboratórios de código aberto, pagos pelo seu plano do Devin. Sem chaves de API próprias, mas um plano pessoal do ChatGPT pode pagar pelos modelos GPT no Pro, no Max e no Teams. Nos planos pagos, o Devin Desktop também pode executar agentes como o Codex CLI ou o Gemini CLI, cobrados pelo provedor deles.",
      better: "bsibot",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      bsibot: "No computador que executa o FronBot.",
      rival:
        "Em máquinas virtuais na nuvem da Cognition, ou no seu computador com o Devin Desktop ou o Devin CLI. O planejamento do agente sempre roda na nuvem da Cognition.",
    },
    {
      icon: "cloud",
      topic: "Quando seu computador está desligado",
      bsibot: BSIBOT_TEXT.offline,
      rival:
        "O Devin Cloud continua trabalhando quando você fecha o notebook. As automações iniciam sessões em um horário programado ou a partir de eventos.",
    },
    {
      icon: "phone",
      topic: "Acesso remoto",
      bsibot: BSIBOT_TEXT.remote,
      rival:
        "Um app web que você pode instalar no celular pelo navegador. Inicie sessões pelo Slack, Microsoft Teams, Linear, Jira ou um comentário no GitHub. Nenhum app para iPhone ou Android é listado.",
    },
    {
      icon: "refresh",
      topic: "Modelos de backup",
      bsibot: BSIBOT_TEXT.backupModels,
      rival:
        "Você escolhe entre modelos da Anthropic, OpenAI, Google, Cognition e modelos abertos, e o roteador Adaptive escolhe um para cada tarefa. A Cognition não descreve nenhuma troca quando um provedor está fora do ar. Quando seu plano do ChatGPT atinge o limite, uma sessão na nuvem faz uma pausa.",
      better: "bsibot",
    },
    {
      icon: "key",
      topic: "Logins e pagamentos",
      bsibot: BSIBOT_TEXT.logins,
      rival:
        "Você salva um usuário e senha, cookies de sites ou códigos 2FA como Secrets criptografados, e o Devin os digita no navegador dele. Você pode assumir o navegador dele para CAPTCHAs e 2FA. A Cognition não cita nenhum gerenciador de senhas nem cartões de pagamento.",
      better: "bsibot",
    },
    {
      icon: "mic",
      topic: "Voz",
      bsibot: BSIBOT_TEXT.voice,
      rival:
        "Chamadas de voz no app web, com um modelo de fala ao vivo, e você pode interromper o Devin enquanto ele fala. A Cognition não informa onde processa a fala.",
    },
    {
      icon: "contact",
      topic: "Apps de chat",
      bsibot: BSIBOT_TEXT.chatApps,
      rival:
        "Slack e Microsoft Teams: você menciona @Devin para iniciar uma sessão. A Cognition não cita Discord, Telegram nem WhatsApp.",
    },
    {
      icon: "users",
      topic: "Equipes",
      bsibot: BSIBOT_TEXT.teams,
      rival:
        "O Devin pode passar partes de uma tarefa para Devins gerenciados, cada um na sua própria máquina virtual. O plano Teams aceita até 200 usuários, sem limite de sessões em paralelo.",
    },
    {
      icon: "lock",
      topic: "Seus dados",
      bsibot:
        "Workspaces, conversas e arquivos ficam em um banco de dados no seu computador. O provedor que você escolhe recebe as requisições que você envia. A análise de produto, sem conteúdo de conversas, vem ativada por padrão e é vinculada à sua conta quando você entra; você pode desativá-la.",
      rival:
        "Código e sessões são processados na nuvem da Cognition. Por padrão, a Cognition pode usar seus dados para treinar modelos; só os planos pagos podem recusar.",
      better: "bsibot",
    },
    {
      icon: "tag",
      topic: "Preço e conta",
      bsibot: "Gratuito para uso não comercial. Seus agentes usam os planos que você já paga.",
      rival:
        "Gratuito com uma cota leve. Pro $20 por mês, Max $200 por mês e Teams $80 por mês mais $40 por assento completo. Todo app exige uma conta do Devin.",
      better: "bsibot",
    },
    {
      icon: "globe",
      topic: "Onde você pode usar",
      bsibot: BSIBOT_TEXT.regions,
      rival:
        "A Cognition não lista países; seus termos excluem países sob embargo dos EUA. O Devin funciona na nuvem da Cognition, e a Cognition não cita nenhuma região de dados na UE.",
    },
    {
      icon: "devices",
      topic: "Apps",
      bsibot: BSIBOT_TEXT.apps,
      rival:
        "Devin Desktop e Devin CLI para macOS, Windows e Linux, um app web e plugins para IDEs JetBrains. Nenhum app móvel nativo é listado.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      bsibot: "No GitHub, sob a PolyForm Noncommercial License 1.0.0.",
      rival: "Proprietário. Os termos da Cognition proíbem engenharia reversa.",
      better: "bsibot",
    },
  ],
  intro:
    "O Devin é o engenheiro de software autônomo com IA da Cognition: ele pode escrever, executar e testar código e abrir o pull request. Em 2025 a Cognition adquiriu a Windsurf, e em junho de 2026 a Windsurf virou o Devin Desktop. Hoje o Devin tem quatro partes: Devin Cloud, Devin Desktop, o Devin CLI e o Devin Review. Os agentes do FronBot também são agentes de programação. A diferença está em onde eles rodam e em qual plano paga por eles. O Devin trabalha principalmente na nuvem da Cognition, pago por um plano do Devin. O FronBot executa uma equipe de agentes no seu próprio computador, com os planos de IA que você escolher.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      bsibot: BSIBOT_TEXT.plansSection,
      rival:
        "O Devin é compatível com os modelos mais recentes da Anthropic, OpenAI, Google e Cognition, e com modelos de código aberto como DeepSeek, Kimi e GLM. Você escolhe um modelo no Devin Desktop e no CLI, e um modo no Devin Cloud. O modelo SWE-2, da própria Cognition, é pós-treinado a partir do Kimi K3. O Devin não aceita suas próprias chaves de API: você paga pelo seu plano do Devin, e o uso extra é cobrado pelos preços da API. No Pro, no Max e no Teams, você pode entrar com um plano pessoal ChatGPT Go, Plus ou Pro, e ele paga pelos modelos GPT; os outros modelos continuam na sua cota do Devin. No Pro, no Max e no Teams, o Devin Desktop também pode executar agentes de terceiros como Codex CLI, Claude Agent, OpenCode e Gemini CLI; o provedor deles cobra você diretamente.",
      better: "bsibot",
    },
    {
      title: "Onde o trabalho acontece",
      bsibot: BSIBOT_TEXT.workSection,
      rival:
        "O Devin Cloud trabalha em máquinas virtuais na nuvem da Cognition e continua trabalhando quando você fecha o notebook. As automações iniciam sessões a partir de um horário programado, do Slack, GitHub, Linear ou de um webhook. O Devin Desktop e o Devin CLI rodam no seu próprio computador. Com os Outposts, os comandos podem rodar em máquinas que você opera. Em todos os casos, o planejamento e a inferência do agente rodam na nuvem da Cognition; o Enterprise pode ter uma implantação dedicada.",
    },
    {
      title: "Celulares e acesso remoto",
      bsibot: BSIBOT_TEXT.phonesSection,
      rival:
        "O app web do Devin pode ser instalado no celular pelo navegador, como um Progressive Web App. Você também pode iniciar sessões pelo Slack, Microsoft Teams, Linear ou Jira, por um pull request do GitHub com um comentário /devin, ou pela API do Devin. As sessões em si rodam na nuvem da Cognition. Não encontramos nenhum app do Devin na App Store nem no Google Play.",
    },
    {
      title: "Como os agentes trabalham em equipe",
      bsibot: BSIBOT_TEXT.teamSection,
      rival:
        "O Devin pode dar partes de uma tarefa grande a uma equipe de Devins gerenciados que trabalham em paralelo, cada um na sua própria máquina virtual, e o Devin CLI tem subagentes. O Pro e o Max executam até 10 sessões ao mesmo tempo; o Teams e o Enterprise não têm limite. O plano Teams aceita até 200 usuários, com trabalho compartilhado e um painel de administração; o Enterprise acrescenta login único e uma implantação dedicada.",
    },
    {
      title: "Dados e privacidade",
      bsibot:
        "O FronBot guarda workspaces, conversas, anexos e dados do navegador em um banco de dados SQLite no computador que o executa. O FronBot não guarda nenhuma outra cópia. Em um servidor FronBot hospedado, o banco de dados fica nesse servidor, na UE. Uma conta guarda seu perfil, participações em equipes, convites, sessões de login, as configurações que permitem que os dispositivos se encontrem e os modelos de agente que você publicar. A análise de produto, que nunca inclui o conteúdo das conversas, vem ativada por padrão e é vinculada à sua conta quando você entra; você pode desativá-la em Configurações.",
      rival:
        "O Devin processa seu código e suas sessões na nuvem da Cognition, na AWS, e mantém os dados enquanto você for cliente. Por padrão, a Cognition pode usar seus dados para treinar modelos; em um plano pago você pode recusar, e no Enterprise ela só treina com seu consentimento por escrito. A Cognition tem certificação SOC 2 Tipo II. Uma implantação na sua própria nuvem é só para o Enterprise.",
      better: "bsibot",
    },
  ],
  faq: [
    {
      question: "O FronBot é uma alternativa ao Devin?",
      answer:
        "Sim, se você quer seus agentes de programação no seu próprio computador. Os dois oferecem agentes que escrevem, executam e testam código. O FronBot executa uma equipe de agentes no seu computador com os planos de IA que você escolher. O Devin é um engenheiro de software autônomo que trabalha principalmente na nuvem da Cognition, pago por um plano do Devin.",
    },
    {
      question: "Por que escolher o FronBot em vez do Devin?",
      answer:
        "Seus agentes usam os planos de IA que você já paga, como ChatGPT, Claude, Gemini ou Grok, ou seu próprio modelo. O FronBot guarda seu código, suas conversas e seus arquivos no seu próprio computador, e não treina modelos com eles. Ele tem apps nativos para iPhone e Android. O app é gratuito, e o código-fonte está no GitHub. O Devin é a melhor opção quando você quer agentes na nuvem que começam pelo Slack, GitHub ou Jira.",
    },
    {
      question: "Posso usar minha assinatura do ChatGPT, Claude ou Gemini com o FronBot?",
      answer: BSIBOT_TEXT.plansFaq,
    },
    {
      question: "Posso usar minha própria chave de API ou meu plano com o Devin?",
      answer:
        "Chave de API não: a Cognition diz que o Devin não aceita chaves de API de terceiros. Um plano, sim: no Pro, no Max e no Teams, um plano pessoal ChatGPT Go, Plus ou Pro pode pagar pelos modelos GPT, e os outros modelos usam sua cota do Devin. Também no Pro, no Max e no Teams, o Devin Desktop pode executar agentes de terceiros como o Codex CLI ou o Gemini CLI, e esses provedores cobram você diretamente.",
    },
    {
      question: "O Devin Desktop é o mesmo que a Windsurf?",
      answer:
        "Sim. A Cognition adquiriu a Windsurf em 2025 e, em junho de 2026, lançou a próxima versão da Windsurf como Devin Desktop. Seu agente Devin Local substitui o Cascade. O Devin Local roda no seu computador, mas o modelo dele ainda roda na nuvem da Cognition.",
    },
    {
      question: "O Devin treina com o meu código?",
      answer:
        "Pode. Os termos da Cognition dizem que ela pode usar dados de clientes para treinar modelos e que clientes de um plano pago podem recusar. No Enterprise, a Cognition só treina com seu consentimento por escrito. O FronBot não treina modelos; os termos do seu próprio provedor valem para as requisições que você envia a ele.",
    },
    {
      question: "Os agentes continuam trabalhando com o notebook fechado?",
      answer:
        "Sim, nos dois. O Devin Cloud trabalha na nuvem da Cognition, então nenhum computador seu precisa ficar ligado. Os agentes do FronBot trabalham no computador ou servidor que executa o FronBot: mantenha esse computador ligado, ou use um servidor FronBot hospedado, e conecte pelo notebook ou pelo celular.",
    },
    {
      question: "Quanto custam o FronBot e o Devin?",
      answer:
        "O FronBot é gratuito para uso não comercial, e seus agentes usam os planos que você já paga. O Devin tem um plano gratuito com uma cota leve; o Pro custa $20 por mês, o Max $200 por mês e o Teams $80 por mês mais $40 por assento completo. O uso extra é cobrado pelos preços da API.",
    },
  ],
  sources: [
    { label: "Devin", url: "https://devin.ai" },
    { label: "Preços do Devin", url: "https://devin.ai/pricing" },
    { label: "Devin Cloud", url: "https://devin.ai/cloud" },
    { label: "Download do Devin", url: "https://devin.ai/download" },
    { label: "A Windsurf agora é o Devin Desktop", url: "https://devin.ai/blog/windsurf-is-now-devin-desktop" },
    { label: "O próximo capítulo da Windsurf", url: "https://devin.ai/blog/windsurfs-next-chapter" },
    { label: "Devin Cloud no seu terminal", url: "https://devin.ai/blog/devin-cloud-in-your-terminal" },
    { label: "Apresentando o Devin 2.2", url: "https://cognition.com/blog/introducing-devin-2-2" },
    { label: "SWE-2", url: "https://cognition.com/blog/swe-2" },
    { label: "Apresentando o Devin", url: `${DEVIN_DOCS}/get-started/devin-intro` },
    { label: "Devin CLI", url: `${DEVIN_DOCS}/work-with-devin/devin-cli` },
    { label: "Modelos do Devin CLI", url: `${DEVIN_DOCS}/cli/models` },
    { label: "Primeiros passos com o Devin Desktop", url: `${DEVIN_DOCS}/desktop/getting-started` },
    { label: "Agentes de terceiros no Devin Desktop", url: `${DEVIN_DOCS}/desktop/acp` },
    { label: "Recursos avançados do Devin", url: `${DEVIN_DOCS}/work-with-devin/advanced-capabilities` },
    { label: "Automações do Devin", url: `${DEVIN_DOCS}/product-guides/automations` },
    { label: "Devin Outposts", url: `${DEVIN_DOCS}/cloud/outposts/overview` },
    { label: "Integrações do Devin", url: `${DEVIN_DOCS}/integrations/overview` },
    { label: "Notas de versão do Devin", url: `${DEVIN_DOCS}/release-notes/overview` },
    { label: "Implantação Enterprise do Devin", url: `${DEVIN_DOCS}/enterprise/deployment/overview` },
    { label: "Segurança na Cognition", url: `${DEVIN_DOCS}/admin/security` },
    {
      label: "Segurança Enterprise do Devin",
      url: `${DEVIN_DOCS}/enterprise/security-access/security/enterprise-security`,
    },
    { label: "Planos self-service do Devin", url: `${DEVIN_DOCS}/admin/billing/self-serve` },
    { label: "Termos da plataforma da Cognition", url: "https://cognition.com/legal/platform-terms-of-service" },
    { label: "Central de Confiança da Cognition", url: "https://trust.cognition.ai" },
    { label: "Devin Adaptive", url: "https://docs.devin.ai/cli/adaptive" },
    { label: "Devin com seu plano do ChatGPT", url: "https://docs.devin.ai/admin/billing/chatgpt" },
    { label: "Secrets e cookies de sites do Devin", url: "https://docs.devin.ai/product-guides/secrets" },
    { label: "Modo de voz do Devin", url: "https://docs.devin.ai/work-with-devin/voice-mode" },
    { label: "Notas de privacidade do FronBot", url: BSIBOT_LINKS.privacy },
    { label: "Código-fonte do FronBot", url: BSIBOT_LINKS.repository },
  ],
  checkedAt: "2026-10-02",
};
