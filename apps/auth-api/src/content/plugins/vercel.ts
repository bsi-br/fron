import type { PluginGuide } from "./plugin-guide";

export const VERCEL_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Descobrir por que um build falhou",
      text: "O agente lista deployments com list_deployments e os filtra por estado, branch ou commit. Depois, lê a saída do build com get_deployment_build_logs. Essa ferramenta pode retornar só as linhas de erro do build.",
    },
    {
      title: "Conferir erros de execução",
      text: "O agente agrupa os erros de execução com get_runtime_errors e vê as rotas afetadas e as contagens, dos últimos sete dias no máximo. Depois, lê as linhas correspondentes com get_runtime_logs, filtradas por ambiente, nível, janela de tempo ou uma busca por texto.",
    },
    {
      title: "Conferir um deployment protegido",
      text: "O agente busca uma página de um deployment com web_fetch_vercel_url, também quando a Vercel Authentication a protege. Ele também pode criar um link temporário compartilhável com get_access_to_vercel_url, para que outra pessoa possa abrir o deployment.",
    },
    {
      title: "Gerenciar domínios e configurações",
      text: "O agente lê e edita as variáveis de ambiente do projeto, e lê e atualiza registros DNS. Ele confere se um domínio está disponível e quanto custa. Para comprar um domínio, primeiro obtém uma cotação, e você aprova o preço antes de ele confirmar o pedido.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Vercel é oficial?",
      answer:
        "Sim. A Vercel o chama de servidor MCP oficial. É um servidor remoto com login por OAuth. A Vercel documenta as ferramentas dele para projetos, deployments, logs, domínios, variáveis de ambiente e Web Analytics.",
    },
    {
      question: "O plugin da Vercel precisa de uma chave de API?",
      answer:
        "Não. Cada usuário entra na própria conta da Vercel pelo navegador e escolhe as equipes que os agentes podem usar. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar na Vercel?",
      answer:
        "Nas equipes que você escolhe, o agente tem o mesmo acesso da sua conta da Vercel. Ele pode alterar variáveis de ambiente, domínios, registros DNS e deployments, e comprar domínios. A Vercel recomenda confirmação humana, para que uma pessoa aprove cada alteração antes de ela ser executada.",
    },
    {
      question: "O MCP da Vercel tem algum custo?",
      answer:
        "Instalar o plugin no FronBot é grátis. O MCP da Vercel está disponível em todos os planos da Vercel, e os AI Product Terms da Vercel se aplicam ao uso dele. Os limites do seu plano da Vercel continuam valendo. A Vercel cobra a compra de um domínio da sua equipe pelo preço cotado.",
    },
  ],
  sources: [
    { label: "Vercel: usar o MCP da Vercel", url: "https://vercel.com/docs/agent-resources/vercel-mcp" },
    { label: "MCP da Vercel: ferramentas", url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools" },
    {
      label: "MCP da Vercel: ferramentas de deployments",
      url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools/deployments",
    },
    {
      label: "MCP da Vercel: ferramentas de observabilidade",
      url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools/observability",
    },
    {
      label: "MCP da Vercel: ferramentas de variáveis de ambiente",
      url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools/environment-variables",
    },
    {
      label: "MCP da Vercel: ferramentas de domínios e DNS",
      url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools/domains",
    },
    {
      label: "MCP da Vercel: ferramentas de cobrança e compras",
      url: "https://vercel.com/docs/agent-resources/vercel-mcp/tools/billing",
    },
  ],
  checkedAt: "2026-10-23",
};
