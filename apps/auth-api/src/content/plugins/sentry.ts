import type { PluginGuide } from "./plugin-guide";

export const SENTRY_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar novos erros",
      text: "O agente busca issues agrupadas com search_issues e eventos de erro com search_errors. Também pode buscar logs, traces, métricas, perfis e replays de sessão. Cada ferramenta de busca cobre um conjunto de dados, então uma busca de logs não retorna spans.",
    },
    {
      title: "Explicar uma falha",
      text: "O agente lê uma issue com get_issue_details e o stack trace completo com get_event_stacktrace. Também pode ler breadcrumbs e valores de tags. Depois, pode pedir ao Seer uma análise da causa raiz e uma correção de código com analyze_issue_with_seer.",
    },
    {
      title: "Conferir uma release",
      text: "O agente encontra releases recentes com find_releases e lê uma versão com get_release_details. Use isso para ver qual versão foi publicada por último antes de olhar os novos erros após um deploy.",
    },
    {
      title: "Triar e atribuir issues",
      text: "Com a skill Triage Issues, o agente resolve, reabre, atribui ou ignora uma issue com update_issue. Ele adiciona um comentário à atividade da issue com add_issue_note. Também pode vincular um ticket do Jira ou um pull request do GitHub à issue.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Sentry é oficial?",
      answer:
        "Sim. A Sentry cria e hospeda o servidor. O código-fonte está no repositório getsentry/toolkit da Sentry no GitHub, junto da CLI da Sentry. A Sentry diz que o servidor é feito principalmente para agentes de programação que trabalham com uma pessoa no processo.",
    },
    {
      question: "O plugin da Sentry precisa de uma chave de API?",
      answer:
        "Não. Cada usuário entra na própria conta da Sentry pelo navegador. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que um agente de IA pode fazer com a Sentry?",
      answer:
        "A Sentry organiza as ferramentas MCP em skills: Inspect Issues & Events, Seer, Documentation, Triage Issues e Manage Projects & Teams. Com elas, um agente busca erros e logs, lê traces e replays, obtém a causa raiz do Seer, atualiza issues e cria projetos, equipes, DSNs e monitores.",
    },
    {
      question: "Quais dados a Sentry recebe?",
      answer:
        "Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot. A Sentry recebe as solicitações que o agente envia, como uma consulta de busca ou uma atualização de issue. As ferramentas atuam nas organizações e nos projetos que a sua conta da Sentry pode acessar.",
    },
  ],
  sources: [
    { label: "Sentry: repositório getsentry/toolkit", url: "https://github.com/getsentry/toolkit" },
    {
      label: "Sentry MCP: definições das ferramentas",
      url: "https://github.com/getsentry/toolkit/blob/main/packages/mcp-core/src/toolDefinitions.json",
    },
    {
      label: "Sentry MCP: skills",
      url: "https://github.com/getsentry/toolkit/blob/main/packages/mcp-core/src/skills.ts",
    },
    {
      label: "Changelog da Sentry: ferramentas de busca por conjunto de dados",
      url: "https://sentry.io/changelog/sentry-mcp-2026-10-01-to-2026-10-19/",
    },
  ],
  checkedAt: "2026-10-23",
};
