import type { PluginGuide } from "./plugin-guide";

export const OMNISEND_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ler os resultados das campanhas",
      text: "O agente lê relatórios de campanhas por data de envio ou por data de evento, e relatórios de formulários e de testes A/B de formulários. Use-o para comparar campanhas ou para encontrar o formulário que traz mais contatos.",
    },
    {
      title: "Trabalhar com contatos e segmentos",
      text: "O agente encontra contatos, lê um contato e cria ou atualiza contatos. Ele adiciona e remove tags em lote. Ele lista segmentos, lê as estatísticas deles e cria ou altera um segmento.",
    },
    {
      title: "Preparar campanhas e automações",
      text: "O agente cria, copia e edita campanhas, conteúdo de e-mail e modelos, e envia um e-mail de teste. Ele também cria, ativa e desativa automações. Quando a chave permite, o agente pode enviar uma campanha, então peça a ele um rascunho quando quiser conferir a campanha antes.",
    },
    {
      title: "Manter o catálogo de produtos atualizado",
      text: "O agente lista, cria, atualiza e apaga produtos e categorias de produtos e envia imagens. Assim, campanhas e automações podem usar os produtos atuais.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Omnisend é oficial?",
      answer: "Sim. O Omnisend hospeda o servidor em https://mcp.omnisend.com/mcp. Ele usa Streamable HTTP.",
    },
    {
      question: "O plugin do Omnisend precisa de uma chave de API?",
      answer:
        "Sim. Crie uma chave de API no Omnisend em app.omnisend.com/integrations/api-keys e digite-a ao conectar o app. O FronBot guarda a chave em armazenamento criptografado e a envia no cabeçalho X-Api-Key. O catálogo de plugins não guarda nenhum segredo. O login pelo navegador do Omnisend ainda não aceita o FronBot.",
    },
    {
      question: "O que o agente pode fazer com a chave?",
      answer:
        "O agente pode fazer o que a chave de API permite no Omnisend, o que pode incluir enviar campanhas e apagar dados. Para encerrar o acesso, apague a chave no Omnisend.",
    },
    {
      question: "Funciona com mais de uma marca?",
      answer:
        "Uma chave funciona em uma marca. O Omnisend recomenda uma conexão separada para cada marca, para que o agente não altere a marca errada. Adicione cada marca extra como um servidor MCP próprio nas configurações de servidores MCP, com a chave de API dessa marca.",
    },
    {
      question: "Quais dados o Omnisend recebe?",
      answer:
        "Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot. O Omnisend recebe as requisições que o agente envia, como uma consulta de relatório ou uma atualização de campanha. As ferramentas trabalham na marca da chave de API.",
    },
  ],
  sources: [
    { label: "Omnisend: MCP server", url: "https://api-docs.omnisend.com/reference/mcp-server" },
    { label: "Omnisend: API authentication", url: "https://api-docs.omnisend.com/v3/reference/authentication" },
    {
      label: "Omnisend: Connect Omnisend MCP to AI tools",
      url: "https://support.omnisend.com/en/articles/15096086-connect-omnisend-mcp-to-ai-tools",
    },
  ],
  checkedAt: "2026-11-16",
};
