import { BENCHMARK_SOURCES, type MatchupComparison } from "./comparison";

const CLAUDE_CODE_DOCS = "https://code.claude.com/docs/en";
const ANTIGRAVITY_DOCS = "https://antigravity.google/docs";

export const CLAUDE_CODE_VS_ANTIGRAVITY: MatchupComparison = {
  kind: "matchup",
  products: [
    { name: "Claude Code", mark: "claude-code", provider: "claude" },
    { name: "Antigravity", mark: "antigravity", provider: "antigravity" },
  ],
  answer:
    "Escolha o Claude Code se você paga pelo Claude e quer o agente mais forte hoje. Escolha o Antigravity se você quer o Gemini, um plano gratuito para começar e modelos Claude de bônus no Google AI Pro ou Ultra. A melhor pontuação do Antigravity vem de um modelo Gemini que ainda não é público.",
  chooseA: [
    "Você já paga pelo Claude.",
    "Você quer a maior pontuação do índice da Artificial Analysis: 68, com o Sonnet 5.5 em esforço máximo.",
    "Parte do trabalho deve rodar na nuvem da Anthropic enquanto o seu computador está desligado.",
    "Você quer um app de celular de verdade, para iPhone e Android, para acompanhar as sessões.",
  ],
  chooseB: [
    "Você paga pelo Google AI Pro ou Ultra, ou quer começar de graça.",
    "O Gemini é o seu padrão, mas você ainda gostaria de ter o Claude Sonnet 5.5 e o Opus 5.5 no Pro e no Ultra.",
    "Você quer um app de desktop criado para agentes, com um agente de navegador que controla o Chrome.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos",
      a: "Modelos Claude: o Opus 5.5 é o padrão, com modelos Sonnet, Haiku e Fable.",
      b: "O Gemini 3.8 Flash é o padrão, com outros modelos Gemini. Claude Sonnet 5.5 e Opus 5.5 no Pro e no Ultra.",
      better: "b",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      a: "No seu computador, ou em sessões na nuvem que rodam em máquinas virtuais gerenciadas pela Anthropic.",
      b: "No seu computador. O Remote Control conecta um navegador a ele. Um agente na nuvem é um produto separado da API do Gemini.",
    },
    {
      icon: "lock",
      topic: "Sandbox",
      a: "O sandbox do sistema operacional vem desativado por padrão. Ative com /sandbox. Não está disponível no Windows nativo.",
      b: "O sandbox do terminal vem ativado por padrão no macOS e no Linux. O Windows ainda não tem.",
      better: "b",
    },
    {
      icon: "tag",
      topic: "Planos e preço",
      a: "Pro $20 por mês, ou $17 com cobrança anual. Max $100 ou $200, e assentos Team a $25, ou $20 com cobrança anual. O plano gratuito não inclui o Claude Code.",
      b: "Um plano gratuito com limites semanais. Google AI Pro $19.99 por mês, e AI Ultra $99.99 ou $199.99. Enterprise pelo Google Cloud.",
      better: "b",
    },
    {
      icon: "puzzle",
      topic: "Chave de API própria",
      a: "Uma chave de API da Anthropic funciona, e o Amazon Bedrock, o Google Cloud e o Microsoft Foundry também.",
      b: "Sem chave ou endpoint próprio para ter mais limites. As extensões de IDE podem entrar com uma chave de API do Gemini.",
      better: "a",
    },
    {
      icon: "users",
      topic: "Trabalho em paralelo",
      a: "Subagentes, sessões em segundo plano, Git worktrees e muitas sessões na nuvem. As equipes de agentes são experimentais e vêm desativadas por padrão.",
      b: "Subagentes locais em paralelo, vários espaços de trabalho e Git worktrees, e tarefas agendadas.",
    },
    {
      icon: "phone",
      topic: "Pelo celular",
      a: "O app Claude para iPhone e Android acompanha sessões na nuvem e controla sessões no seu computador.",
      b: "O Remote Control em qualquer navegador web. Você pode adicioná-lo à tela inicial do celular. Nenhum app nativo é mencionado.",
      better: "a",
    },
    {
      icon: "folder",
      topic: "Seus dados",
      a: "No Pro e no Max, a Anthropic só treina com as suas conversas quando você ativa a configuração. Team, Enterprise e a API: sem treinamento por padrão.",
      b: "Nos planos pessoais, o Google pode usar suas interações para melhorar seus produtos, e pessoas podem revisá-las. Você pode recusar. Enterprise: sem treinamento.",
      better: "a",
    },
    {
      icon: "devices",
      topic: "Apps",
      a: "Uma linha de comando para macOS, Linux e Windows. Um app de desktop para macOS e Windows, com o Linux em beta. Extensões para o VS Code e as IDEs da JetBrains, e a web.",
      b: "O app de desktop e a linha de comando do Antigravity 2.0 para macOS, Windows e Linux, e a IDE Antigravity. Extensões para o VS Code, o Visual Studio, as IDEs da JetBrains, o Zed e o Xcode.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      a: "Proprietário.",
      b: "Proprietário. O Gemini CLI, que ele substitui nos planos pessoais, continua de código aberto.",
    },
  ],
  intro:
    "O Claude Code é o agente de programação da Anthropic. O Antigravity é a plataforma de agentes do Google. Os dois leem o seu código, editam arquivos e executam comandos no seu computador, trabalham em paralelo e leem regras, skills, hooks e servidores MCP do seu projeto. Por que o Antigravity e não o Gemini CLI? Em 18 de junho de 2026, o Gemini CLI deixou de atender usuários do Google AI Pro, do Ultra e do plano gratuito, e o Google os levou para o Antigravity CLI. Em um plano pessoal do Google, o Antigravity é o agente que você realmente usaria.",
  bothInFronBot:
    "O FronBot executa o Claude Code e o Gemini no seu computador, cada um conectado com o seu próprio plano: o Claude Code com o Claude, o Gemini com o Google AI Pro ou Ultra pelo Antigravity CLI do Google. Dê uma função a cada um. Eles passam trabalho um para o outro em um canal compartilhado, e você pode acompanhar pelo celular. Quando um plano atinge o limite, o agente pode passar para um modelo reserva do outro. Mude um agente de um para o outro e ele mantém a função, o espaço de trabalho e a conversa.",
  benchmark: {
    takeaway:
      "O Claude Code lidera com 68. O melhor resultado do Antigravity é 64, mas usa o Gemini 4 Argon, que você ainda não pode usar. O Gemini 3.8 Flash, o modelo padrão do Antigravity, marca 42 por $2.47 e 12 minutos a tarefa. A Artificial Analysis o testou pelo Antigravity SDK, e não pelo CLI, então leia essa linha com cuidado.",
    rows: [
      {
        agent: "claude-code",
        name: "Claude Code",
        model: "Sonnet 5.5 (max)",
        score: 68,
        costUsd: 14.19,
        minutes: 87.4,
      },
      { agent: "claude-code", name: "Claude Code", model: "Opus 5.5 (max)", score: 66, costUsd: 13.04, minutes: 64.5 },
      { agent: "claude-code", name: "Claude Code", model: "Sonnet 5.5 (xhigh)", score: 63, costUsd: 3.33, minutes: 27 },
      {
        agent: "antigravity",
        name: "Antigravity CLI",
        model: "Gemini 4 Argon (high)",
        score: 64,
        costUsd: 5.84,
        minutes: 34.5,
        note: "Ainda não é público",
      },
      {
        agent: "antigravity",
        name: "Antigravity SDK",
        model: "Gemini 3.8 Flash (high)",
        score: 42,
        costUsd: 2.47,
        minutes: 11.7,
        note: "Testado com o SDK, não com o CLI",
      },
    ],
    checkedAt: "2026-10-03",
  },
  sections: [
    {
      title: "Modelos e os planos que você paga",
      a: "O Claude Code foi criado para os modelos da Claude, com o Opus 5.5 como padrão nos planos pagos. O Pro custa $20 por mês ($17 com cobrança anual), o Max custa $100 ou $200, e os assentos Team custam $25 ($20 no plano anual). O plano gratuito do Claude não inclui o Claude Code. Ele também funciona com uma chave de API da Anthropic, o Amazon Bedrock, o Google Cloud e o Microsoft Foundry.",
      b: "O Antigravity usa o Gemini 3.8 Flash por padrão nos agentes locais. O Gemini 3.7 Flash, o 3.6 Flash e o 3.1 Pro estão em todos os planos, e o Claude Sonnet 5.5 e o Opus 5.5 vêm com o Pro e o Ultra pagos. O plano gratuito tem limites semanais. O Google AI Pro custa $19.99 por mês e o AI Ultra custa $99.99 ou $199.99 nos EUA. Os limites são renovados a cada cinco horas, até um teto semanal, e a sua própria chave de API não consegue aumentá-los. Duas famílias de modelos por um só preço é difícil de superar.",
      better: "b",
    },
    {
      title: "Onde o trabalho acontece",
      a: "O Claude Code roda no seu computador por padrão. O sandbox dele fica desativado até você ativar, e o Windows nativo não tem um. As sessões na nuvem rodam em uma VM isolada gerenciada pela Anthropic. Pelo app de celular do Claude, você acompanha as sessões na nuvem e controla as que estão no seu computador.",
      b: "O Antigravity executa os agentes no seu computador, em um sandbox de terminal que vem ativado por padrão no macOS e no Linux. O Remote Control permite controlar uma sessão por qualquer navegador web, mas o agente continua rodando na sua máquina. A única versão na nuvem do Google é o Managed Agents, um produto separado da API do Gemini.",
    },
    {
      title: "Trabalho em paralelo e equipes",
      a: "O Claude Code tem subagentes com contexto próprio e sessões em segundo plano por meio de `claude agents`. As worktrees mantêm o trabalho em paralelo separado, e cada sessão na nuvem roda por conta própria. As equipes de agentes ainda são experimentais e vêm desativadas por padrão. Você pode iniciar o trabalho a partir do GitHub com @claude, ou do Slack.",
      b: "O Antigravity 2.0 funciona em vários espaços de trabalho e Git worktrees e divide uma tarefa entre subagentes locais em paralelo. Ele pode executar tarefas em um horário programado. Na linha de comando, /agents mostra os subagentes trabalhando em segundo plano.",
    },
    {
      title: "Dados e privacidade",
      a: "No Free, no Pro e no Max, a Anthropic só treina com os seus dados se você ativar a configuração. Com ela ativada, os dados são guardados por 5 anos. Com ela desativada, por 30 dias. Team, Enterprise e a API não são usados para treinamento, a menos que você aceite.",
      b: "Nos planos pessoais, o Google registra as suas interações, usa-as para melhorar seus produtos e o aprendizado de máquina, e permite que revisores humanos as leiam. Você pode recusar nas configurações. No Enterprise, o Google nunca treina seus modelos de base com o seu código, seus prompts ou suas transcrições, e você pode manter os dados nos EUA ou na UE. O Google não informa um período de retenção. Aceitar por escolha vence recusar depois, então o Claude Code leva esta.",
      better: "a",
    },
  ],
  faq: [
    {
      question: "O Antigravity é o mesmo que o Gemini CLI?",
      answer:
        "Não. O Gemini CLI é a linha de comando de código aberto do Google. O Antigravity é a plataforma de agentes do Google: um app de desktop, o Antigravity CLI, uma IDE e extensões de IDE. Em 18 de junho de 2026, o Gemini CLI deixou de atender usuários do Google AI Pro, do Ultra e do plano gratuito, e o Google os direcionou para o Antigravity CLI. Chaves de API pagas e licenças do Gemini Code Assist ainda funcionam com o Gemini CLI.",
    },
    {
      question: "Qual é melhor para programar, o Claude Code ou o Antigravity?",
      answer:
        "No Artificial Analysis Coding Agent Index, o Claude Code marca 68 com o Sonnet 5.5 em esforço máximo. O Antigravity só chega a 64 com o Gemini 4 Argon, que ainda não é público. O Antigravity é o melhor negócio se você quer um plano gratuito, ou o Gemini e o Claude em uma única assinatura.",
    },
    {
      question: "Posso usar o Claude Code e o Antigravity juntos?",
      answer:
        "Sim. No FronBot, o Claude Code e o Gemini são agentes de uma mesma equipe, cada um conectado com o seu próprio plano do Claude ou do Google AI. O FronBot executa o Gemini pelo Antigravity CLI do Google. Eles passam trabalho um para o outro em um canal compartilhado no seu computador.",
    },
    {
      question: "Posso usar modelos Claude no Antigravity?",
      answer:
        "Sim, nos planos pagos. O Claude Sonnet 5.5 e o Opus 5.5 vêm com o Google AI Pro (não o teste) e o Ultra. Eles não estão no plano gratuito nem no Enterprise.",
    },
    {
      question: "Quanto custam o Claude Code e o Antigravity?",
      answer:
        "O Claude Code exige um plano pago do Claude: o Pro custa $20 por mês ($17 com cobrança anual), e o Max custa $100 ou $200. O Antigravity tem um plano gratuito com limites semanais. O Google AI Pro custa $19.99 por mês nos EUA, e o AI Ultra custa $99.99 ou $199.99.",
    },
    {
      question: "O Claude Code e o Antigravity treinam com o meu código?",
      answer:
        "Nos planos pessoais, a Anthropic só treina com os seus dados se você ativar. O Google pode usar suas interações com o Antigravity para melhorar seus produtos, a menos que você recuse. Nos planos empresariais, nenhum dos dois treina com os seus dados por padrão.",
    },
  ],
  sources: [
    { label: "Visão geral do Claude Code", url: `${CLAUDE_CODE_DOCS}/overview` },
    { label: "Instalação do Claude Code", url: `${CLAUDE_CODE_DOCS}/setup` },
    { label: "Configuração de modelos do Claude Code", url: `${CLAUDE_CODE_DOCS}/model-config` },
    { label: "Sandbox do Claude Code", url: `${CLAUDE_CODE_DOCS}/sandboxing` },
    { label: "Claude Code na web", url: `${CLAUDE_CODE_DOCS}/claude-code-on-the-web` },
    { label: "Equipes de agentes do Claude Code", url: `${CLAUDE_CODE_DOCS}/agent-teams` },
    { label: "Claude Code no celular", url: `${CLAUDE_CODE_DOCS}/mobile` },
    { label: "Claude Code para desktop", url: `${CLAUDE_CODE_DOCS}/desktop` },
    { label: "Uso de dados do Claude Code", url: `${CLAUDE_CODE_DOCS}/data-usage` },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
    { label: "Licença do Claude Code", url: "https://github.com/anthropics/claude-code/blob/main/LICENSE.md" },
    { label: "Antigravity", url: "https://antigravity.google/" },
    { label: "Documentação do Antigravity", url: `${ANTIGRAVITY_DOCS}/home/` },
    { label: "Visão geral do Antigravity", url: `${ANTIGRAVITY_DOCS}/overview/` },
    { label: "Modelos do Antigravity", url: `${ANTIGRAVITY_DOCS}/models/` },
    { label: "Planos do Antigravity", url: `${ANTIGRAVITY_DOCS}/plans/` },
    { label: "Preços do Antigravity", url: "https://antigravity.google/pricing" },
    { label: "Sandbox do Antigravity", url: `${ANTIGRAVITY_DOCS}/sandbox/` },
    { label: "Remote Control do Antigravity", url: `${ANTIGRAVITY_DOCS}/remote-control/` },
    { label: "Referência do Antigravity CLI", url: `${ANTIGRAVITY_DOCS}/cli/reference/` },
    { label: "Antigravity para empresas", url: `${ANTIGRAVITY_DOCS}/enterprise/` },
    { label: "Perguntas frequentes do Antigravity", url: `${ANTIGRAVITY_DOCS}/faq/` },
    { label: "Termos do Antigravity", url: "https://antigravity.google/terms" },
    { label: "Download do Antigravity", url: "https://antigravity.google/download" },
    { label: "Assinaturas de IA do Google", url: "https://gemini.google/subscriptions/?hl=en" },
    {
      label: "Transição do Gemini CLI para o Antigravity CLI",
      url: "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/",
    },
    {
      label: "Antigravity no registro do ACP",
      url: "https://github.com/agentclientprotocol/registry/tree/main/antigravity-acp",
    },
    { label: "Agentes gerenciados da API do Gemini", url: "https://ai.google.dev/gemini-api/docs/antigravity-agent" },
    ...BENCHMARK_SOURCES,
  ],
  checkedAt: "2026-10-03",
};
