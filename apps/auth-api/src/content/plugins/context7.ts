import type { PluginGuide } from "./plugin-guide";

export const CONTEXT7_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar a API atual de uma biblioteca",
      text: "A ferramenta resolve-library-id transforma o nome de uma biblioteca em um ID do Context7, como /vercel/next.js. Depois, a ferramenta query-docs obtém a documentação e os exemplos de código dessa biblioteca que combinam com a pergunta.",
    },
    {
      title: "Conferir a atualização de uma versão",
      text: "O Context7 dá documentação específica de cada versão, vinda da fonte de cada biblioteca. Antes de alterar o código para uma nova versão principal, o agente pode consultar a documentação dessa versão e encontrar as APIs que mudaram.",
    },
    {
      title: "Obter exemplos na sua linguagem",
      text: "A ferramenta query-docs tem uma entrada de linguagem. Quando o agente informa a linguagem de programação do projeto, o Context7 coloca primeiro os exemplos de código nessa linguagem. Isso ajuda com bibliotecas que têm SDKs para várias linguagens.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Context7 precisa de uma chave de API?",
      answer:
        "Não. A listagem do FronBot usa o Context7 sem conta e sem chave. O Context7 diz que as requisições sem chave têm limites de taxa baixos. Quando um agente passa do limite, o Context7 retorna um erro e informa quando tentar de novo.",
    },
    {
      question: "O que o Context7 recebe?",
      answer:
        "O Context7 recebe uma consulta de busca, o nome ou o ID da biblioteca, o nome e a versão do cliente MCP, e o endereço IP para os limites de taxa. O Context7 diz que o seu prompt completo, o seu código-fonte e o histórico da conversa nunca são enviados. Ele guarda as consultas de forma anônima para melhorar os resultados.",
    },
    {
      question: "Quem faz o servidor MCP do Context7?",
      answer:
        "A Upstash faz o Context7. O código-fonte do servidor MCP está no repositório context7 da Upstash no GitHub, com a licença MIT. A API, o parser e o crawler que montam o índice de documentação são privados.",
    },
    {
      question: "O Context7 tem algum custo?",
      answer:
        "O Context7 tem um plano grátis com 1.000 chamadas de API por mês. O plano Pro custa US$ 10 por assento por mês e adiciona repositórios privados. A listagem do FronBot não usa chave, então valem os limites das requisições sem chave.",
    },
  ],
  sources: [
    { label: "Context7", url: "https://context7.com/" },
    { label: "Context7: introdução", url: "https://context7.com/docs" },
    { label: "Context7: guia da API", url: "https://context7.com/docs/api-guide" },
    { label: "Context7: privacidade dos dados", url: "https://context7.com/docs/security/data-privacy" },
    { label: "Context7: planos", url: "https://context7.com/plans" },
    { label: "Upstash: repositório context7", url: "https://github.com/upstash/context7" },
  ],
  checkedAt: "2026-10-23",
};
