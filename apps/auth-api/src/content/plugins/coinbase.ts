import type { PluginGuide } from "./plugin-guide";

export const COINBASE_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ler preços e mercados",
      text: "As ferramentas products_list e products_get listam os produtos negociáveis e dão os preços deles. A ferramenta products_book lê o livro de ofertas, e products_candles dá o histórico de preços em candles OHLCV. O agente pode comparar ativos ou dizer como um preço se moveu.",
    },
    {
      title: "Revisar saldos e ordens",
      text: "As ferramentas balance, portfolios_list e portfolios_get leem os seus saldos e portfólios. As ferramentas orders_list, orders_get e orders_fills leem as suas ordens e as execuções delas, e fees lê a sua faixa de taxas. O agente pode resumir o que você tem ou explicar uma ordem.",
    },
    {
      title: "Simular e enviar ordens",
      text: "A ferramenta orders_preview estima uma ordem e não envia nada. As ferramentas orders_create, orders_edit e orders_cancel enviam, alteram e cancelam ordens. As ferramentas convert_quote e convert_execute convertem um ativo em outro. Peça ao agente para simular primeiro quando quiser conferir uma ordem antes de ela usar fundos.",
    },
    {
      title: "Mover fundos entre portfólios",
      text: "A ferramenta transfer move fundos entre os seus próprios portfólios da Coinbase. O agente também pode criar, editar e excluir portfólios.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Coinbase é oficial?",
      answer:
        "Sim. A Coinbase hospeda o servidor MCP em agents.coinbase.com e o documenta como Coinbase for Agents no seu site para desenvolvedores. A Coinbase diz que aprova os clientes MCP por uma lista de permissão. Se a Coinbase recusar o login, o cliente ainda não está nessa lista.",
    },
    {
      question: "O plugin da Coinbase precisa de uma chave de API?",
      answer:
        "Não. O servidor MCP usa OAuth. Você entra na sua própria conta da Coinbase no navegador. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "Um agente pode gastar o meu dinheiro na Coinbase?",
      answer:
        "Sim. As ferramentas de ordem, de conversão e de pagamento x402 usam fundos reais. A Coinbase diz que você é responsável por revisar e autorizar cada negociação, transferência e alteração de conta que um agente fizer. Peça ao agente para simular uma ordem primeiro. Para encerrar o acesso, desconecte a Coinbase.",
    },
    {
      question: "Quais taxas e regras valem para as ordens?",
      answer:
        "A Coinbase diz que as taxas e os requisitos de elegibilidade do Advanced Trade valem para as ordens que um agente envia. Os derivativos dos EUA só são negociados no portfólio padrão. Os pagamentos x402 saem do saldo em USDC da sua conta da Coinbase.",
    },
  ],
  sources: [
    {
      label: "Coinbase Developer Platform: Coinbase MCP",
      url: "https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/coinbase-mcp",
    },
  ],
  checkedAt: "2026-11-04",
};
