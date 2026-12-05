import type { PluginGuide } from "./plugin-guide";

export const ROBINHOOD_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Revisar suas contas",
      text: "O agente tem acesso de leitura a todas as suas contas, posições, saldos e histórico de transações na Robinhood. Ele pode resumir seus ativos, explicar uma variação de valor ou encontrar uma transação antiga.",
    },
    {
      title: "Acompanhar o mercado",
      text: "As ferramentas de dados de mercado e de watchlist deixam o agente ler preços e as suas watchlists. Ele pode dizer como as ações de uma watchlist se moveram, ou comparar duas empresas.",
    },
    {
      title: "Operar na conta Agentic",
      text: "O agente pode fazer ordens de compra de ações, opções e criptomoedas na sua conta Robinhood Agentic: ordens a mercado por cotas ou por dólares, ordens limitadas, stop limit e stop market. Ele não pode fazer ordens de opções com várias pernas, e não pode transferir, fazer staking nem emprestar criptomoedas.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Robinhood é oficial?",
      answer:
        "Sim. A Robinhood hospeda o servidor MCP de negociação em agent.robinhood.com e o cita nos artigos de suporte sobre negociação com agentes. A Robinhood chama o Agentic Trading de beta.",
    },
    {
      question: "Em qual conta o agente pode operar?",
      answer:
        "Somente em uma conta Robinhood Agentic separada. Antes, você precisa ter uma conta individual de investimentos principal da Robinhood aberta. Na primeira vez que você entrar, a Robinhood pede que você abra a conta Agentic. O agente não pode operar nas suas outras contas da Robinhood.",
    },
    {
      question: "O agente pergunta antes de fazer uma ordem?",
      answer:
        "Não por padrão. Para agentes externos, a Robinhood desativa por padrão as aprovações de operações, então o agente pode fazer ordens elegíveis sem a sua confirmação de cada uma. Ative as aprovações de operações nas configurações do Agent, no app da Robinhood: o agente passa a propor ordens, e você mesmo as faz no app.",
    },
    {
      question: "O plugin da Robinhood precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta da Robinhood pelo navegador. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo. Para interromper o acesso, desconecte a Robinhood no FronBot ou no app da Robinhood.",
    },
  ],
  sources: [
    {
      label: "Robinhood: conectar um agente externo",
      url: "https://robinhood.com/us/en/support/articles/onboarding-an-external-agent/",
    },
    {
      label: "Robinhood: configurar um agente",
      url: "https://robinhood.com/us/en/support/articles/setting-up-an-agent/",
    },
    {
      label: "Robinhood: negociar com o seu agente",
      url: "https://robinhood.com/us/en/support/articles/trading-with-your-agent/",
    },
  ],
  checkedAt: "2026-11-04",
};
