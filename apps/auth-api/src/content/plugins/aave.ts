import type { PluginGuide } from "./plugin-guide";

export const AAVE_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Comparar taxas de empréstimo",
      text: "A ferramenta get_markets lista as reservas de uma rede, com taxas, limites e a liquidez que sobra. A ferramenta get_apy_history dá o APY de depósito ou de empréstimo de uma reserva em uma janela de tempo. O agente pode comparar esses números entre o Aave V3 e o V4.",
    },
    {
      title: "Verificar a saúde de uma carteira",
      text: "A ferramenta get_user_positions retorna os depósitos e os empréstimos de uma carteira. A ferramenta get_user_summary dá a posição agregada e o fator de saúde. A ferramenta get_user_activity lista o histórico de transações, e get_user_rewards mostra as recompensas disponíveis para resgate em todas as redes compatíveis.",
    },
    {
      title: "Simular antes de assinar",
      text: "A ferramenta preview_action simula um depósito, um empréstimo, um saque ou um pagamento sobre a posição de uma carteira. Ela informa o fator de saúde resultante e não confirma nada. Depois, prepare_action monta a transação. A transação volta sem assinatura, e você a assina na sua própria carteira.",
    },
    {
      title: "Acompanhar a governança da DAO",
      text: "A ferramenta search_governance_proposals lista as propostas da DAO da Aave por estado, ou busca no texto delas. A ferramenta get_governance_proposal dá uma proposta completa, com as condições de quórum. A ferramenta get_proposal_votes lista os votantes por poder de voto, e get_user_vote mostra como uma carteira votou.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Aave é oficial?",
      answer:
        "Sim. A Aave anunciou o servidor MCP oficial da Aave em seu blog. O servidor cobre os mercados, as posições, a governança e a preparação de transações do Aave V3 e do V4. A listagem do FronBot conecta a este servidor.",
    },
    {
      question: "O plugin da Aave precisa de uma chave de API?",
      answer:
        "Não. A documentação da Aave diz que hoje o endpoint não precisa de chave. A Aave chama o servidor de serviço compartilhado. Por isso, o agente não deve consultá-lo com muita frequência, e ele pode receber respostas de limite de requisições.",
    },
    {
      question: "Um agente de IA pode movimentar meus fundos pela Aave?",
      answer:
        "Não. A Aave diz que o servidor não guarda chaves privadas e não pode movimentar fundos. Toda transação que o servidor monta volta sem assinatura. Você a assina na sua própria carteira, e a sua carteira é a última barreira antes de qualquer coisa chegar a uma rede.",
    },
    {
      question: "O que a Aave recebe?",
      answer:
        "A Aave recebe as solicitações que o agente envia, por exemplo um endereço de carteira ou uma proposta para consultar. Seus workspaces, conversas e arquivos do FronBot ficam no computador que executa o FronBot. Instalar o plugin é grátis.",
    },
  ],
  sources: [
    { label: "Aave: apresentando o servidor MCP da Aave", url: "https://aave.com/blog/introducing-aave-mcp-server" },
    { label: "Aave MCP: primeiros passos", url: "https://aave.com/docs/mcp/getting-started" },
    { label: "Aave MCP: segurança", url: "https://aave.com/docs/mcp/safety" },
    { label: "Aave MCP: ferramentas", url: "https://aave.com/docs/mcp/tools" },
  ],
  checkedAt: "2026-10-23",
};
