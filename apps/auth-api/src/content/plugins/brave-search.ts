import type { PluginGuide } from "./plugin-guide";

export const BRAVE_SEARCH_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Pesquisar com fontes citadas",
      text: "A ferramenta brave_web_search retorna resultados da web com tipos de resultado ricos e filtros. A ferramenta brave_llm_context retorna conteúdo que a Brave extrai das páginas para fundamentar as respostas. Todo resultado vem do índice independente da própria Brave, e assim o agente pode citar as páginas que leu.",
    },
    {
      title: "Acompanhar as notícias atuais",
      text: "A ferramenta brave_news_search encontra notícias recentes. Os controles de atualidade limitam os resultados a um período recente. Depois, o agente pode comparar o que cada artigo diz sobre um produto ou um evento.",
    },
    {
      title: "Encontrar lugares próximos",
      text: "A ferramenta brave_local_search encontra negócios e lugares locais, com avaliações, horários e descrições. A ferramenta brave_place_search encontra pontos de interesse em uma área geográfica. O servidor MCP da Brave volta para a busca na web quando a busca local completa não está disponível no seu plano.",
    },
    {
      title: "Encontrar imagens e vídeos",
      text: "A ferramenta brave_image_search encontra imagens, com os URLs e as dimensões delas. A ferramenta brave_video_search encontra vídeos, com metadados e miniaturas. O agente pode reunir esses resultados para um slide, um relatório ou uma lista de referências.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Brave Search é oficial?",
      answer:
        "Sim. A Brave tem um link para o servidor MCP na página da sua API de busca. O código está na organização da Brave no GitHub e tem licença MIT. A listagem do FronBot executa este pacote como um servidor local.",
    },
    {
      question: "O plugin do Brave Search precisa de uma chave de API?",
      answer:
        "Sim. Cadastre-se na API do Brave Search e crie uma chave no painel dela. Digite a chave na caixa de conexão do FronBot. O FronBot a entrega ao servidor local como BRAVE_API_KEY. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O Brave Search tem algum custo?",
      answer:
        "Instalar o plugin é grátis. A Brave usa créditos pré-pagos, não assinaturas, e pede um cartão de crédito para evitar abuso. O plano Search custa US$ 5 por 1.000 requisições e inclui créditos grátis todo mês.",
    },
    {
      question: "O que a Brave recebe?",
      answer:
        "A Brave recebe as consultas de busca que o agente envia. A Brave diz que nunca compartilha as consultas nem treina modelos com elas, e que cada consulta fica na infraestrutura que a Brave opera. Seus workspaces, conversas e arquivos do FronBot ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "API do Brave Search", url: "https://brave.com/search/api/" },
    { label: "Servidor MCP do Brave Search no GitHub", url: "https://github.com/brave/brave-search-mcp-server" },
  ],
  checkedAt: "2026-10-23",
};
