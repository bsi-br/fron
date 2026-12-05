import type { PluginGuide } from "./plugin-guide";

export const POSTHOG_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Conferir funis e tendências",
      text: "As ferramentas query-funnel, query-trends e query-retention executam cada tipo de análise no seu projeto. As variantes actors, como query-funnel-actors, listam as pessoas por trás de um resultado. Para outras perguntas, a ferramenta execute-sql executa uma consulta SQL, e read-data-schema mostra os eventos e as propriedades.",
    },
    {
      title: "Inspecionar e testar feature flags",
      text: "As ferramentas feature-flag-get-all e feature-flag-get-definition-by-key leem as suas flags. A ferramenta feature-flags-test-evaluation-create testa como uma flag é avaliada. Com a sua aprovação, o agente também pode ativar, desativar ou liberar uma flag para todos.",
    },
    {
      title: "Fazer a triagem de erros em produção",
      text: "A ferramenta query-error-tracking-issues-list encontra issues do rastreamento de erros, e query-error-tracking-issue mostra uma issue em detalhe. O agente pode ordenar os principais erros, ler os stack traces e atualizar ou mesclar issues. Ele também pode criar regras de atribuição para novos erros.",
    },
    {
      title: "Ler os resultados de experimentos",
      text: "As ferramentas experiment-results-get e experiment-timeseries-results leem os resultados de um experimento. Outras ferramentas de experimento iniciam, pausam, retomam e encerram uma execução, ou publicam a variante vencedora. O agente pode comparar as variantes antes de você decidir.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do PostHog é oficial?",
      answer:
        "Sim. O PostHog executa o servidor MCP como um endpoint hospedado e o documenta em posthog.com. O código-fonte está no repositório do PostHog no GitHub. O servidor tem ferramentas para product analytics, feature flags, experimentos, rastreamento de erros, dashboards, pesquisas e mais.",
    },
    {
      question: "Qual chave o plugin do PostHog precisa?",
      answer:
        "Uma chave de API pessoal. O PostHog recomenda o preset MCP Server, que limita a chave a um projeto. Digite a chave na janela de conexão do FronBot. O FronBot a envia como bearer token no cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O servidor MCP do PostHog tem algum custo?",
      answer:
        "Conectar-se ao servidor e chamar as ferramentas dele é grátis. A cobrança padrão de uso do PostHog ainda vale para os dados que as suas consultas usam. Algumas ferramentas usam um LLM e podem ser cobradas como gasto de IA do PostHog. Essas ferramentas só funcionam quando o processamento de dados por IA está ativado na sua organização.",
    },
    {
      question: "Quais dados o PostHog recebe?",
      answer:
        "O PostHog recebe as requisições que o agente envia. O servidor é um proxy e não guarda os seus dados de analytics. As consultas são executadas no seu projeto do PostHog e os resultados voltam para o agente. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "PostHog: MCP server", url: "https://posthog.com/docs/model-context-protocol" },
    {
      label: "PostHog: MCP tools",
      url: "https://posthog.com/docs/model-context-protocol/tools",
    },
    { label: "PostHog: MCP FAQ", url: "https://posthog.com/docs/model-context-protocol/faq" },
  ],
  checkedAt: "2026-10-23",
};
