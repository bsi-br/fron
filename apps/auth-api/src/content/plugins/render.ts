import type { PluginGuide } from "./plugin-guide";

export const RENDER_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver workspaces e serviços",
      text: "As ferramentas list_workspaces e select_workspace escolhem o workspace que o agente usa. As ferramentas list_services e get_service listam os serviços dele e mostram seus detalhes. O agente pode dizer o que roda onde antes de você mudar algo.",
    },
    {
      title: "Descobrir por que um deploy ou um serviço falhou",
      text: "As ferramentas list_deploys e get_deploy leem o histórico de deploys de um serviço. A ferramenta list_events mostra builds, reinícios e falhas, com o motivo da queda de um serviço, como uma morte por falta de memória ou uma verificação de integridade que falhou. A ferramenta list_logs lê os logs que combinam com um filtro.",
    },
    {
      title: "Conferir métricas e dados",
      text: "A ferramenta get_metrics lê o uso de CPU e memória, o número de instâncias, a contagem de respostas e a largura de banda. A ferramenta query_render_postgres executa uma consulta SQL somente de leitura em um banco de dados Render Postgres.",
    },
    {
      title: "Criar serviços e disparar deploys",
      text: "O agente pode criar web services, sites estáticos, cron jobs, bancos de dados Postgres e instâncias Key Value. A ferramenta trigger_deploy inicia um deploy, e a ferramenta update_environment_variables substitui as variáveis de ambiente de um serviço.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Render é oficial?",
      answer:
        "Sim. O Render hospeda o servidor MCP em mcp.render.com e o documenta em render.com. O código-fonte está na organização render-oss do Render no GitHub. Este plugin usa o servidor hospedado.",
    },
    {
      question: "Qual chave o plugin do Render precisa?",
      answer:
        "Uma chave de API do Render, que você cria nas configurações da sua conta do Render. Digite a chave na janela de conexão do FronBot. O FronBot a envia como bearer token no cabeçalho Authorization. A chave dá acesso a todos os workspaces da sua conta do Render. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar no Render?",
      answer:
        "O agente pode criar serviços, bancos de dados e instâncias Key Value, disparar deploys e substituir as variáveis de ambiente de um serviço. O servidor não pode apagar um recurso e não pode alterar o escalonamento nem a maioria das configurações de um serviço. O Render avisa que uma mudança nas variáveis de ambiente pode ser destrutiva, então confira o que o agente altera.",
    },
    {
      question: "Quais dados o Render recebe?",
      answer:
        "O Render recebe as requisições que o agente envia, e os resultados voltam para o agente. O Render não garante que segredos, como strings de conexão de bancos de dados, fiquem fora do contexto do agente. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "Render: MCP server", url: "https://render.com/docs/mcp-server" },
    {
      label: "Render MCP server on GitHub",
      url: "https://github.com/render-oss/render-mcp-server",
    },
    { label: "Render: API keys", url: "https://render.com/docs/api#1-create-an-api-key" },
  ],
  checkedAt: "2026-10-27",
};
