import { BENCHMARK_SOURCES, type MatchupComparison } from "./comparison";

const CURSOR_DOCS = "https://cursor.com/docs";
const CLAUDE_CODE_DOCS = "https://code.claude.com/docs/en";

export const CURSOR_VS_CLAUDE_CODE: MatchupComparison = {
  kind: "matchup",
  products: [
    { name: "Cursor", mark: "cursor", provider: "cursor" },
    { name: "Claude Code", mark: "claude-code", provider: "claude" },
  ],
  answer:
    "Escolha o Cursor se você quer um editor com agentes integrados e modelos de vários laboratórios na mesma fatura. Escolha o Claude Code se você quer o agente do Claude no terminal e no editor que você já usa. Os dois começam em $20 por mês e os dois executam agentes no seu computador ou na nuvem.",
  chooseA: [
    "Você quer um editor completo, baseado no VS Code, com agentes, completions e revisão em um só lugar.",
    "Ter Grok, Claude, GPT, Gemini e os modelos do próprio Cursor em um único plano parece bom para você.",
    "Você quer que o Bugbot revise seus pull requests no GitHub, GitLab, Bitbucket ou Azure DevOps.",
  ],
  chooseB: [
    "Você já paga pelo Claude.",
    "Você está satisfeito com seu terminal e seu editor, VS Code ou JetBrains, e não quer trocar.",
    "Sua empresa compra o Claude pelo Amazon Bedrock, Google Cloud ou Microsoft Foundry.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Modelos",
      a: "Modelos do próprio Cursor, como Grok 4.7 e Composer 2.5, e modelos da Anthropic, OpenAI, Google e Meta.",
      b: "Modelos Claude: o Opus 5.5 é o padrão, além dos modelos Sonnet, Haiku e Fable.",
      better: "a",
    },
    {
      icon: "laptop",
      topic: "Onde os agentes trabalham",
      a: "No seu computador, no editor ou na linha de comando, ou em máquinas virtuais na nuvem. Os agentes na nuvem também podem rodar em máquinas que você hospeda.",
      b: "No seu computador, em sessões na nuvem executadas em máquinas virtuais que a Anthropic gerencia, ou no seu próprio ambiente.",
    },
    {
      icon: "tag",
      topic: "Planos e preço",
      a: "O Hobby é grátis. Pro $20 por mês, Pro+ $60 e Ultra $200. Teams $40 ou $120 por usuário. O uso além do plano é cobrado pelos preços da API.",
      b: "Pro $20 por mês, ou $17 com cobrança anual. Max $100 ou $200, e assentos Team a $25, ou $20 com cobrança anual. O plano gratuito não inclui o Claude Code.",
    },
    {
      icon: "puzzle",
      topic: "Chave de API própria",
      a: "Chaves da OpenAI, Anthropic, Google, Azure OpenAI e Amazon Bedrock, apenas para modelos de chat. A linha de comando também aceita uma chave de API do Cursor.",
      b: "Uma chave de API da Anthropic funciona, assim como Amazon Bedrock, Google Cloud e Microsoft Foundry.",
    },
    {
      icon: "users",
      topic: "Trabalho em paralelo",
      a: "Agentes em paralelo na Agents Window, worktrees do Git e quantos agentes na nuvem você quiser. O Projects, em beta, permite que um agente coordene outros.",
      b: "Subagentes, sessões em segundo plano, worktrees do Git e muitas sessões na nuvem. As equipes de agentes são experimentais e vêm desativadas por padrão.",
    },
    {
      icon: "phone",
      topic: "Pelo celular",
      a: "Cursor para iPhone e iPad, no iOS 26 ou posterior, para agentes na nuvem. O Android está planejado; até lá, um app web.",
      b: "O app Claude para iPhone e Android acompanha as sessões na nuvem e controla as sessões no seu computador.",
      better: "b",
    },
    {
      icon: "folder",
      topic: "Seus dados",
      a: "Com o Modo de Privacidade ativado, o Cursor não treina com seus dados. Com ele desativado, o Cursor pode usar seu código e seus prompts para treinar. O Cursor não informa o padrão para planos pessoais.",
      b: "No Pro e no Max, a Anthropic só treina com suas conversas quando você ativa a configuração. Team, Enterprise e a API: sem treinamento por padrão.",
    },
    {
      icon: "devices",
      topic: "Apps",
      a: "O editor Cursor para macOS, Windows e Linux, uma linha de comando, a web e um app para iPhone. Integrações com IDEs JetBrains e com o Xcode.",
      b: "Uma linha de comando para macOS, Linux e Windows. Um app de desktop para macOS e Windows, com Linux em beta. Extensões para o VS Code, seus forks e IDEs JetBrains.",
    },
    {
      icon: "code",
      topic: "Código-fonte",
      a: "Proprietário. O editor é um fork do VS Code.",
      b: "Proprietário.",
    },
  ],
  intro:
    "O Cursor é um editor de código com IA da Anysphere, que a SpaceX comprou em agosto de 2026. O Claude Code é o agente de programação da Anthropic para o terminal, a IDE, o desktop e a web. Os dois executam agentes que editam arquivos e rodam comandos, localmente ou na nuvem, e os dois leem regras no estilo AGENTS.md, servidores MCP, hooks e skills. A diferença está no formato da ferramenta. O Cursor é o editor, com muitos modelos. O Claude Code se encaixa nas ferramentas que você já tem, com os modelos do Claude.",
  bothInFronBot:
    "O FronBot executa o Cursor CLI e o Claude Code no seu computador, cada um conectado com o seu próprio plano: o Cursor CLI com seu plano do Cursor ou uma chave de API do Cursor, o Claude Code com o Claude. Dê uma função a cada um. Eles passam trabalho um para o outro em um canal compartilhado, e você acompanha pelo celular. Quando um plano atinge o limite, o agente pode passar para um modelo de backup do outro. Mude um agente de um para o outro e ele mantém sua função, seu workspace e sua conversa.",
  sections: [
    {
      title: "Modelos e os planos que você paga",
      a: "O pool próprio do Cursor tem Grok 4.7, 4.6 e 4.5 e Composer 2.5, e o Cursor chama o Grok 4.7 de seu modelo principal. Modelos Claude, GPT, Gemini e Muse também estão lá, pelos preços da API. O Hobby é grátis, o Pro custa $20 por mês, o Pro+ $60 e o Ultra $200, e o Teams custa $40 ou $120 por usuário. Cada plano inclui algum uso, e o que passar disso é cobrado pelos preços da API. Suas próprias chaves da OpenAI, Anthropic, Google, Azure OpenAI e Amazon Bedrock funcionam para modelos de chat. Se você quer trocar de modelo livremente, o Cursor leva a melhor.",
      b: "O Claude Code é feito para os modelos do Claude, com o Opus 5.5 como padrão nos planos pagos. O Pro custa $20 por mês ($17 com cobrança anual), o Max custa $100 ou $200, e os assentos Team custam $25 ($20 no plano anual). O plano gratuito do Claude não inclui o Claude Code. Os limites são renovados a cada cinco horas, e os planos pagos também têm limites semanais. Ele também funciona com uma chave de API da Anthropic, Amazon Bedrock, Google Cloud e Microsoft Foundry.",
      better: "a",
    },
    {
      title: "Editor ou agente",
      a: "O Cursor é um editor de código, um fork do VS Code, com extensões do Open VSX. A Agents Window executa agentes ao lado do editor: localmente, em worktrees, por SSH ou na nuvem. O Cursor CLI, `agent`, executa o mesmo agente em um terminal e pode passar uma tarefa para um agente na nuvem.",
      b: "O Claude Code nasceu no terminal e não substitui seu editor. Sua extensão funciona no VS Code e em seus forks, incluindo o Cursor, e seu plugin funciona nas IDEs JetBrains. O app de desktop executa sessões em paralelo, localmente, na nuvem ou por SSH, e o app web fica em claude.ai/code.",
    },
    {
      title: "Trabalho em paralelo e equipes",
      a: "A Agents Window executa agentes em paralelo, cada um no seu próprio worktree do Git, se você quiser. Os agentes na nuvem rodam em VMs isoladas, quantos você quiser ao mesmo tempo, e você pode iniciá-los pelo Slack, Microsoft Teams, Linear, Jira ou um comentário no GitHub. O Projects, em beta desde setembro de 2026, permite que um agente coordenador passe trabalho para outros.",
      b: "O Claude Code tem subagentes com contexto próprio e sessões em segundo plano por meio de `claude agents`. Os worktrees mantêm o trabalho paralelo separado, e cada sessão na nuvem roda por conta própria. As equipes de agentes, em que várias sessões trabalham juntas, ainda são experimentais e vêm desativadas por padrão. Você pode iniciar trabalho pelo GitHub com @claude, ou pelo Slack.",
    },
    {
      title: "Dados e privacidade",
      a: "Com o Modo de Privacidade ativado, o Cursor não treina com seus dados e tem acordos de retenção zero de dados com seus provedores de modelos. Com ele desativado, o Cursor pode armazenar seu código e seus prompts e treinar com eles. O Modo de Privacidade vem ativado por padrão para equipes Enterprise. Para planos pessoais, o Cursor não informa. As requisições passam pelos servidores do Cursor, mesmo com sua própria chave de API. Os agentes na nuvem são o único recurso que armazena seu código, e o Cursor o apaga quando o agente termina.",
      b: "No Free, no Pro e no Max, a Anthropic só treina com seus dados se você ativar a configuração. Com ela ativada, os dados são mantidos por 5 anos. Com ela desativada, por 30 dias. Team, Enterprise e a API não são usados para treinamento, a menos que você aceite, e a retenção padrão é de 30 dias. Aqui, pelo menos, você sabe qual é o padrão.",
    },
  ],
  faq: [
    {
      question: "Qual é melhor para programar, Cursor ou Claude Code?",
      answer:
        "Depende de como você trabalha. O Cursor é um editor completo com agentes e modelos de muitos laboratórios. O Claude Code é um agente que vive no seu terminal e se encaixa no editor que você já usa, com os modelos do Claude. Os dois executam agentes localmente e na nuvem.",
    },
    {
      question: "Existe um benchmark para Cursor e Claude Code?",
      answer:
        "Nenhum que inclua os dois. O Artificial Analysis Coding Agent Index testa o Claude Code, que chega a 68 pontos com o Sonnet 5.5 em esforço máximo, mas não incluía o Cursor quando verificamos em 3 de outubro de 2026.",
    },
    {
      question: "Posso usar o Claude Code no Cursor?",
      answer:
        "Sim. A extensão do Claude Code se instala no Cursor como em qualquer fork do VS Code e traz sua própria cópia da linha de comando do Claude Code. Você também pode escolher modelos Claude dentro do próprio Cursor, cobrados pelo seu plano do Cursor.",
    },
    {
      question: "Posso usar o Cursor e o Claude Code juntos?",
      answer:
        "Sim. No FronBot, o Cursor CLI e o Claude Code são agentes de uma mesma equipe, cada um conectado com o seu plano do Cursor ou do Claude. Eles passam trabalho um para o outro em um canal compartilhado no seu computador, e você os acompanha pelo app do FronBot no celular.",
    },
    {
      question: "Quanto custam o Cursor e o Claude Code?",
      answer:
        "Os dois começam em $20 por mês: Cursor Pro e Claude Pro para o Claude Code. O Claude Pro cai para $17 por mês se você pagar anualmente. O Cursor também tem um plano Hobby gratuito, Pro+ a $60 e Ultra a $200. O Claude Max custa $100 ou $200. O plano gratuito do Claude não inclui o Claude Code.",
    },
    {
      question: "Quem é dono do Cursor?",
      answer:
        "A SpaceX. O blog do Cursor diz que a SpaceX o adquiriu em 14 de agosto de 2026. O Cursor agora chama o Grok 4.7 de seu modelo principal.",
    },
    {
      question: "O Cursor e o Claude Code treinam com o meu código?",
      answer:
        "No Cursor, tudo depende do Modo de Privacidade: ativado significa sem treinamento, desativado significa que o Cursor pode treinar com seu código e seus prompts. Nos planos pessoais do Claude, a Anthropic só treina se você ativar a configuração. Nos planos empresariais, o Modo de Privacidade vem ativado por padrão para equipes Enterprise, e a Anthropic não treina por padrão.",
    },
  ],
  sources: [
    { label: "Preços do Cursor", url: "https://cursor.com/pricing" },
    { label: "Modelos e preços do Cursor", url: `${CURSOR_DOCS}/account/pricing` },
    { label: "Modelos disponíveis no Cursor", url: "https://cursor.com/help/models-and-usage/available-models" },
    { label: "Chaves de API do Cursor", url: "https://cursor.com/help/models-and-usage/api-keys" },
    { label: "Agents Window do Cursor", url: `${CURSOR_DOCS}/agent/agents-window` },
    { label: "Agentes na nuvem do Cursor", url: `${CURSOR_DOCS}/cloud-agents` },
    { label: "Cursor no celular", url: `${CURSOR_DOCS}/cloud-agents/mobile` },
    { label: "Cursor CLI", url: `${CURSOR_DOCS}/cli/overview` },
    { label: "Cursor Bugbot", url: `${CURSOR_DOCS}/bugbot` },
    { label: "Downloads do Cursor", url: "https://cursor.com/downloads" },
    { label: "Uso de dados do Cursor", url: "https://cursor.com/data-use" },
    { label: "Privacidade do Cursor", url: "https://cursor.com/help/security-and-privacy/privacy" },
    {
      label: "Privacidade e governança de dados do Cursor",
      url: `${CURSOR_DOCS}/enterprise/privacy-and-data-governance`,
    },
    { label: "Cursor 3", url: "https://cursor.com/blog/cursor-3" },
    { label: "Cursor se une à SpaceX", url: "https://cursor.com/blog/joining-spacex" },
    { label: "Cursor changelog", url: "https://cursor.com/changelog" },
    { label: "Termos de serviço do Cursor", url: "https://cursor.com/terms-of-service" },
    { label: "Visão geral do Claude Code", url: `${CLAUDE_CODE_DOCS}/overview` },
    { label: "Configuração do Claude Code", url: `${CLAUDE_CODE_DOCS}/setup` },
    { label: "Claude Code no VS Code", url: `${CLAUDE_CODE_DOCS}/vs-code` },
    { label: "Configuração de modelos do Claude Code", url: `${CLAUDE_CODE_DOCS}/model-config` },
    { label: "Claude Code na web", url: `${CLAUDE_CODE_DOCS}/claude-code-on-the-web` },
    { label: "Equipes de agentes do Claude Code", url: `${CLAUDE_CODE_DOCS}/agent-teams` },
    { label: "Claude Code no celular", url: `${CLAUDE_CODE_DOCS}/mobile` },
    { label: "Claude Code para desktop", url: `${CLAUDE_CODE_DOCS}/desktop` },
    { label: "Uso de dados do Claude Code", url: `${CLAUDE_CODE_DOCS}/data-usage` },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
    { label: "Licença do Claude Code", url: "https://github.com/anthropics/claude-code/blob/main/LICENSE.md" },
    ...BENCHMARK_SOURCES,
  ],
  checkedAt: "2026-10-03",
};
