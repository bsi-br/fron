import type { PluginGuide } from "./plugin-guide";

export const ATLASSIAN_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar itens de trabalho e páginas",
      text: "A ferramenta search faz uma busca semântica no Jira, no Confluence e em apps conectados; a Atlassian a chama de beta. A ferramenta searchJiraIssuesUsingJql busca itens de trabalho com JQL, e a ferramenta searchConfluence busca conteúdo do Confluence com CQL. O agente pode encontrar o trabalho em aberto de uma versão e as páginas sobre ela.",
    },
    {
      title: "Criar e atualizar itens de trabalho do Jira",
      text: "A ferramenta createJiraIssue cria um novo item de trabalho, e a ferramenta editJiraIssue o altera. A ferramenta transitionJiraIssue move um item de trabalho para um novo status, uma sprint ou o backlog. A ferramenta addOrEditJiraIssueComment adiciona um comentário. O agente pode registrar um bug com os passos para reproduzi-lo.",
    },
    {
      title: "Escrever páginas do Confluence",
      text: "A ferramenta getConfluenceContent lê uma página. A ferramenta createConfluenceContent cria uma página, um post de blog, um documento ao vivo, um quadro branco, um banco de dados ou uma pasta. A ferramenta updateConfluenceContent altera uma página, e a ferramenta createConfluenceComment adiciona um comentário. O agente pode transformar notas de reunião em uma página.",
    },
    {
      title: "Revisar pull requests do Bitbucket",
      text: "A ferramenta getBitbucketRepoPullRequestDiff lê as alterações de um pull request. A ferramenta addBitbucketRepoPullRequestComment adiciona um comentário de revisão, e a ferramenta mergeBitbucketRepoPullRequest faz o merge dele. O workspace do Bitbucket precisa estar vinculado a uma organização da Atlassian.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Atlassian é oficial?",
      answer:
        "Sim. A Atlassian hospeda o servidor MCP da Atlassian, também chamado de servidor MCP do Rovo, em mcp.atlassian.com. Este plugin usa a versão 2 do servidor. O login usa OAuth 2.1, e as ações respeitam os controles de acesso e as permissões que o usuário tem.",
    },
    {
      question: "O plugin da Atlassian precisa de um token de API?",
      answer:
        "Não. Cada usuário entra na própria conta da Atlassian pelo navegador e aprova o acesso em uma tela de consentimento. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode ver e alterar na Atlassian?",
      answer:
        "O agente tem as mesmas permissões que a sua conta da Atlassian. Ele encontra uma ferramenta com a ferramenta discover, e depois a executa com executeRead, executeWrite ou executeDestructive. As ferramentas de escrita alteram itens de trabalho, páginas, permissões de páginas e links públicos, e fazem merge de pull requests. As ferramentas que excluem dados do Jira ou gerenciam projetos do Jira ficam desativadas até um administrador da organização ativá-las. A Atlassian recebe as solicitações que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O que um administrador da Atlassian pode controlar, e quanto custa?",
      answer:
        "Os administradores da organização controlam o servidor na Administração da Atlassian. Por padrão, a Atlassian permite os domínios que ela aceita, e a lista inclui localhost e 127.0.0.1, que o FronBot usa para o login. As listas de IPs permitidos também valem para as chamadas de ferramenta. Cada chamada de ferramenta usa créditos do Rovo do pool da organização. Os planos Standard, Premium e Enterprise do Jira e do Confluence incluem uma cota mensal de créditos para cada usuário.",
    },
  ],
  sources: [
    {
      label: "Atlassian: primeiros passos com o servidor MCP da Atlassian",
      url: "https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/",
    },
    {
      label: "Atlassian: atualizar do Atlassian MCP v1 para o v2",
      url: "https://support.atlassian.com/atlassian-ai-gateway/docs/how-to-upgrade-from-atlassian-mcp-v1-to-atlassian-mcp-v2/",
    },
    {
      label: "Atlassian: configurar o OAuth 2.1",
      url: "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-oauth-2-1/",
    },
    {
      label: "Atlassian Developer: ferramentas compatíveis",
      url: "https://developer.atlassian.com/cloud/rovo-mcp/guides/supported-tools/",
    },
    {
      label: "Atlassian: entender o servidor MCP da Atlassian",
      url: "https://support.atlassian.com/security-and-access-policies/docs/understand-atlassian-mcp-server/",
    },
    {
      label: "Atlassian: controlar as configurações do servidor MCP da Atlassian",
      url: "https://support.atlassian.com/security-and-access-policies/docs/control-atlassian-mcp-server-settings/",
    },
    {
      label: "Atlassian: domínios disponíveis do servidor MCP da Atlassian",
      url: "https://support.atlassian.com/security-and-access-policies/docs/available-atlassian-mcp-server-domains/",
    },
    { label: "Atlassian: limites de uso do Rovo", url: "https://support.atlassian.com/rovo/docs/rovo-usage-limits/" },
  ],
  checkedAt: "2026-10-26",
};
