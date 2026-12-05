import type { PluginGuide } from "./plugin-guide";

export const PRISMA_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Gerenciar bancos de dados Prisma Postgres",
      text: "A ferramenta list_prisma_postgres_databases lista os bancos de dados do seu workspace. A ferramenta create_prisma_postgres_database cria um banco de dados novo e um projeto novo. A ferramenta introspect_database_schema lê a estrutura de um banco de dados, e execute_sql_query executa SQL nele.",
    },
    {
      title: "Restaurar a partir de um backup",
      text: "A ferramenta list_prisma_postgres_backups lista os backups automáticos de um banco de dados. A ferramenta create_prisma_postgres_recovery restaura um backup em um banco de dados novo. O banco de dados original não muda.",
    },
    {
      title: "Conferir apps do Compute",
      text: "A ferramenta list_prisma_compute_builds lista os builds, do mais novo para o mais antigo, com filtros de projeto, branch e estado. A ferramenta get_prisma_compute_deployment_logs lê os logs de execução de um deployment. O agente pode descobrir por que um build ou um deployment falhou.",
    },
    {
      title: "Buscar na documentação do Prisma",
      text: "A ferramenta search_prisma_documentation responde a uma pergunta com uma resposta citada, tirada da documentação oficial do Prisma. O agente pode descobrir como fazer deploy no Prisma Compute antes de alterar o seu projeto.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Prisma é oficial?",
      answer:
        "Sim. O Prisma documenta um servidor MCP remoto em mcp.prisma.io. Ele funciona no workspace que você seleciona, e o Prisma lista cada ferramenta na documentação dele.",
    },
    {
      question: "O plugin do Prisma precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do Prisma no navegador, seleciona um workspace e aprova o acesso. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar no Prisma?",
      answer:
        "O agente tem acesso total ao workspace que você seleciona. Ele pode executar SQL que altera ou apaga dados, atualizar schemas e apagar bancos de dados, strings de conexão, buckets e chaves de acesso. Ele também pode iniciar, parar, reverter ou apagar deployments do Compute e definir variáveis de ambiente. O Prisma avisa que essas ferramentas podem causar perda de dados ou interromper o tráfego em produção. O Prisma recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "Prisma: MCP server", url: "https://www.prisma.io/docs/ai/tools/mcp-server" },
    { label: "Prisma: MCP tools", url: "https://www.prisma.io/docs/ai/mcp-tools" },
  ],
  checkedAt: "2026-10-26",
};
