import type { PluginGuide } from "./plugin-guide";

export const NOTION_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Buscar no workspace",
      text: "A ferramenta notion-search encontra páginas, bancos de dados e usuários do workspace, com até 50 resultados. A ferramenta notion-fetch então lê uma página, um banco de dados ou uma visualização pela URL ou pelo ID. O agente pode encontrar uma especificação e dizer quais são as dúvidas em aberto.",
    },
    {
      title: "Escrever e organizar páginas",
      text: "A ferramenta notion-create-pages cria páginas novas, inclusive a partir de modelos de bancos de dados. A ferramenta notion-update-page altera as propriedades e o conteúdo de uma página. O agente pode mover páginas para um novo pai com notion-move-pages ou fazer uma cópia com notion-duplicate-page.",
    },
    {
      title: "Consultar e criar bancos de dados",
      text: "A ferramenta notion-query-data-sources lê as linhas de um banco de dados ou de uma visualização salva, ou executa SQL nele. As ferramentas notion-create-database e notion-create-view criam um banco de dados e suas visualizações, com filtros e ordenações. Use-as para manter uma lista de tarefas ou um acompanhamento de lançamentos.",
    },
    {
      title: "Responder a comentários em uma página",
      text: "A ferramenta notion-get-comments lista os comentários e as discussões de uma página. A ferramenta notion-create-comment adiciona um comentário a uma página ou a um bloco, ou uma resposta a uma discussão. O agente pode reunir as notas de revisão e responder a cada uma.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Notion é oficial?",
      answer:
        "Sim. O Notion MCP é um servidor MCP remoto hospedado pelo Notion. Você autoriza a conexão com OAuth antes de o agente poder usar as ferramentas. O Notion lista cada ferramenta e os limites dela na documentação para desenvolvedores.",
    },
    {
      question: "O plugin do Notion precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do Notion no navegador. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode ver no Notion?",
      answer:
        "O agente pode ler e atualizar o conteúdo ao qual você tem acesso no Notion. Os donos do workspace podem gerenciar quais clientes se conectam e, no plano Enterprise, podem limitá-los. O Notion recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "Todas as ferramentas do Notion MCP funcionam em qualquer plano?",
      answer:
        "Não. A busca em fontes conectadas, como Slack ou Google Drive, exige um plano Business ou Enterprise com o Notion AI. As ferramentas para editar, apagar e resolver comentários exigem um plano Business ou Enterprise. Cada chamada de ferramenta também conta para os limites padrão de requisições da API do Notion.",
    },
  ],
  sources: [
    { label: "Notion: Notion MCP", url: "https://developers.notion.com/docs/mcp" },
    {
      label: "Notion: supported MCP tools",
      url: "https://developers.notion.com/docs/mcp-supported-tools",
    },
  ],
  checkedAt: "2026-10-23",
};
