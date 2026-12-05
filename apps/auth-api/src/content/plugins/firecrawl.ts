import type { PluginGuide } from "./plugin-guide";

export const FIRECRAWL_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Transformar uma página em dados",
      text: "A ferramenta firecrawl_scrape lê um URL e o retorna como Markdown ou como JSON estruturado. Depois, o agente pode colocar preços, especificações ou dados de contato em uma tabela. A ferramenta firecrawl_parse lê PDFs e outros documentos da mesma forma.",
    },
    {
      title: "Pesquisar na web com fontes",
      text: "A ferramenta firecrawl_search pesquisa na web e pode retornar o conteúdo da página com cada resultado. O agente pode comparar as páginas e informar o endereço de cada afirmação. A ferramenta firecrawl_map lista os URLs de um site e não busca o conteúdo deles.",
    },
    {
      title: "Rastrear um site de documentação",
      text: "A ferramenta firecrawl_crawl lê muitas páginas de um site e retorna os dados delas. Em um trabalho longo, o agente usa firecrawl_check_crawl_status com o ID do trabalho. Use-a para reunir um conjunto completo de documentação antes de o agente escrever um resumo ou um plano de migração.",
    },
    {
      title: "Vigiar mudanças em uma página",
      text: "As ferramentas firecrawl_monitor criam monitores recorrentes para uma página. Cada monitor executa verificações e guarda as diferenças entre as versões. O agente pode ler essas diferenças e dizer o que mudou em uma página de preços, em uma página de status ou em uma página de notas de versão.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Firecrawl é oficial?",
      answer:
        "Sim. O Firecrawl publica o pacote firecrawl-mcp na própria organização do GitHub, e o repositório o chama de servidor MCP oficial do Firecrawl. Ele tem a licença MIT. O FronBot inicia este pacote no computador que executa o FronBot.",
    },
    {
      question: "O plugin do Firecrawl precisa de uma chave de API?",
      answer:
        "Sim. Crie uma chave de API no painel do Firecrawl e digite-a na caixa de conexão do FronBot. O FronBot entrega a chave ao servidor local como a variável de ambiente FIRECRAWL_API_KEY. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O Firecrawl tem algum custo?",
      answer:
        "O Firecrawl tem um plano grátis com 1.000 créditos por mês e sem cartão de crédito. Uma extração custa 1 crédito por página. Uma busca custa 2 créditos a cada 10 resultados. A ferramenta firecrawl_credit_usage diz ao agente quantos créditos ainda restam no seu plano.",
    },
    {
      question: "O que o Firecrawl recebe?",
      answer:
        "O Firecrawl recebe as solicitações que o agente envia, como URLs, consultas de busca e esquemas de extração. O servidor local as envia à API do Firecrawl com a sua chave. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "Servidor MCP do Firecrawl", url: "https://docs.firecrawl.dev/mcp-server" },
    {
      label: "Repositório do servidor MCP do Firecrawl",
      url: "https://github.com/firecrawl/firecrawl-mcp-server",
    },
    { label: "Preços do Firecrawl", url: "https://www.firecrawl.dev/pricing" },
  ],
  checkedAt: "2026-10-23",
};
