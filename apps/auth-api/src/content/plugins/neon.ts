import type { PluginGuide } from "./plugin-guide";

export const NEON_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Explorar projetos e schemas",
      text: "As ferramentas list_projects e list_branches mostram seus projetos do Neon e as branches deles. As ferramentas get_database_tables e describe_table_schema leem as tabelas, colunas e restrições de um banco de dados. A ferramenta run_sql executa um comando SQL, então o agente pode responder a uma pergunta sobre os seus dados.",
    },
    {
      title: "Testar uma mudança de schema em uma branch",
      text: "A ferramenta prepare_database_migration aplica uma mudança de schema em uma branch temporária. O agente testa a mudança lá com run_sql. Depois, complete_database_migration aplica a mudança ou a descarta e apaga a branch temporária. O Neon orienta os agentes a perguntar a você antes de aplicá-la.",
    },
    {
      title: "Encontrar consultas lentas",
      text: "A ferramenta list_slow_queries lê o pg_stat_statements e lista as consultas por tempo de execução. A ferramenta explain_sql_statement mostra o plano de execução de um comando. A ferramenta prepare_query_tuning analisa uma consulta lenta em uma branch temporária, onde o agente pode testar uma correção antes de você aceitá-la.",
    },
    {
      title: "Buscar na documentação do Neon",
      text: "A ferramenta search_docs busca na documentação, na referência da API, nos guias e no changelog do Neon. A ferramenta get_doc então lê uma página em Markdown. O agente pode descobrir como conectar um framework ou configurar um recurso antes de escrever código.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Neon é oficial?",
      answer:
        "Sim. O Neon hospeda o servidor MCP remoto em mcp.neon.tech e o documenta na documentação do Neon. O servidor aceita login por OAuth. O Neon publica a lista completa de ferramentas em mcp.neon.tech.",
    },
    {
      question: "O plugin do Neon precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do Neon no navegador. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar no Neon?",
      answer:
        "Com acesso total, o agente pode executar SQL que altera ou apaga dados e criar, redefinir ou apagar branches, bancos de dados e projetos. Ao autorizar, você pode escolher acesso somente leitura. Então o agente só pode executar consultas de leitura e inspecionar schemas. O Neon recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "Posso usar o plugin do Neon com um banco de produção?",
      answer:
        "O Neon recomenda o servidor MCP dele apenas para desenvolvimento e testes. O Neon orienta a não conectar agentes a bancos de produção e a revisar cada ação antes de ela ser executada. Use uma branch de desenvolvimento ou um projeto sem dados de produção.",
    },
  ],
  sources: [
    { label: "Neon: Neon MCP Server", url: "https://neon.com/docs/ai/neon-mcp-server" },
    { label: "Neon MCP: tool list", url: "https://mcp.neon.tech/api/list-tools" },
  ],
  checkedAt: "2026-10-26",
};
