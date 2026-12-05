import type { PluginGuide } from "./plugin-guide";

export const REVENUECAT_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Configurar produtos e offerings",
      text: "O agente lê e altera apps, produtos, entitlements, offerings e pacotes no seu projeto da RevenueCat. Ele pode associar produtos a entitlements e pacotes, e inspecionar preços, disponibilidade e metadados de revisão dos produtos no App Store Connect e no Google Play Console.",
    },
    {
      title: "Consultar clientes",
      text: "O agente encontra um cliente por e-mail, ID de usuário do app ou ID de transação. Ele lê as assinaturas, as compras únicas, os entitlements e o histórico de eventos do cliente, e assim pode explicar por que um cliente tem ou não tem acesso.",
    },
    {
      title: "Ler receita e experimentos",
      text: "O agente lê as métricas gerais dos últimos 28 dias, a receita de um intervalo de datas, os dados de série temporal de cada gráfico e as comparações com benchmarks. Também lê os resultados dos experimentos por variante e, com uma chave de escrita, pode iniciar, pausar e encerrar experimentos.",
    },
    {
      title: "Trabalhar com paywalls",
      text: "O agente lista seus paywalls, lê as configurações deles e gera uma captura de tela de um paywall. Com uma chave de escrita, pede ao editor de IA da RevenueCat para criar ou alterar um paywall, associa offerings e publica ou despublica paywalls.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da RevenueCat é oficial?",
      answer:
        "Sim. A RevenueCat hospeda o servidor MCP em mcp.revenuecat.ai e o documenta como parte do seu AI Toolkit.",
    },
    {
      question: "Qual chave o plugin da RevenueCat precisa?",
      answer:
        "Uma chave de API secreta para a REST API v2. A chave começa com sk_ e dá acesso a um projeto. Os administradores do projeto criam chaves secretas em API keys, no painel da RevenueCat. Digite a chave na janela de conexão do FronBot. O FronBot a envia como um token bearer no cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode ver e alterar na RevenueCat?",
      answer:
        "O servidor MCP mostra apenas as ferramentas que a sua chave permite. Com uma chave somente leitura, o agente só pode ler. Com uma chave de escrita, ele pode criar apps e produtos, enviar produtos para revisão na App Store, publicar paywalls, conceder entitlements a clientes e excluir pacotes e webhooks. Para interromper o acesso, revogue a chave no painel da RevenueCat.",
    },
    {
      question: "Por que o FronBot não entra na RevenueCat pelo navegador?",
      answer:
        "A RevenueCat oferece OAuth para o servidor MCP, mas não deixa os clientes se registrarem sozinhos. O suporte da RevenueCat precisa adicionar cada cliente OAuth a uma lista de permissões. Até a RevenueCat adicionar o FronBot, uma entrada pelo navegador termina com uma mensagem de que o servidor de login não aceita o FronBot. Conecte com uma chave de API secreta.",
    },
  ],
  sources: [
    {
      label: "RevenueCat: servidor MCP",
      url: "https://www.revenuecat.com/docs/tools/mcp",
    },
    {
      label: "RevenueCat: referência das ferramentas MCP",
      url: "https://www.revenuecat.com/docs/tools/mcp/tools-reference",
    },
    {
      label: "RevenueCat: boas práticas e solução de problemas do MCP",
      url: "https://www.revenuecat.com/docs/tools/mcp/best-practices-and-troubleshooting",
    },
    {
      label: "RevenueCat: chaves de API",
      url: "https://www.revenuecat.com/docs/projects/authentication",
    },
  ],
  checkedAt: "2026-11-04",
};
