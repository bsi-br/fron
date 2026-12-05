import type { PluginGuide } from "./plugin-guide";

export const STRIPE_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Investigar um pagamento que falhou",
      text: "O agente lê PaymentIntents, cobranças e métodos de pagamento com stripe_api_read. Também pode listar as disputas, os reembolsos e os eventos do mesmo pagamento. Depois, conta o que aconteceu com o pagamento e quando.",
    },
    {
      title: "Revisar a cobrança de um cliente",
      text: "O agente lista as faturas, as assinaturas, as notas de crédito e as transações de saldo de um cliente. Com stripe_api_write, também pode criar, finalizar ou anular uma fatura, e atualizar ou cancelar uma assinatura, quando as suas permissões deixam.",
    },
    {
      title: "Configurar produtos e links",
      text: "O agente cria produtos, preços, cupons e códigos promocionais. Depois, faz um link de pagamento ou uma Checkout Session para eles. Teste a configuração primeiro em um sandbox e só depois use no modo ativo.",
    },
    {
      title: "Buscar na documentação da Stripe",
      text: "O agente busca na documentação e nos artigos de suporte da Stripe com search_stripe_documentation. Ele encontra métodos da API com stripe_api_search e lê os parâmetros deles com stripe_api_details. Isso ajuda o agente a usar os parâmetros corretos antes de fazer uma chamada.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Stripe é oficial?",
      answer:
        "Sim. A Stripe documenta e executa o próprio servidor MCP. As ferramentas dele leem e gravam dados pela API da Stripe. Elas também buscam na base de conhecimento da Stripe, que inclui a documentação e os artigos de suporte.",
    },
    {
      question: "O plugin da Stripe precisa de uma chave de API?",
      answer:
        "Não. Cada usuário entra na própria conta da Stripe pelo navegador. Na página de consentimento da Stripe, você escolhe as contas em modo ativo ou os sandboxes que o agente pode usar e define as permissões de cada um. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization por conta própria.",
    },
    {
      question: "O agente pode reembolsar um pagamento sozinho?",
      answer:
        "Não. A Stripe pede que uma pessoa confirme algumas ações de escrita, como reembolsos e pagamentos de saída. O agente entrega a você uma URL. Abra-a, leia a solicitação e aprove. Depois, peça ao agente para tentar de novo. Se você não aprovar em 24 horas, a solicitação expira.",
    },
    {
      question: "Como removo o acesso do agente à Stripe?",
      answer:
        "Abra as configurações de usuário da Stripe e encontre o cliente na lista de sessões OAuth. Selecione Revogar acesso. Um administrador da Stripe também pode desativar o acesso MCP para a equipe toda, com uma configuração para o modo ativo e outra para os sandboxes.",
    },
  ],
  sources: [{ label: "Stripe: Model Context Protocol (MCP)", url: "https://docs.stripe.com/mcp" }],
  checkedAt: "2026-10-23",
};
