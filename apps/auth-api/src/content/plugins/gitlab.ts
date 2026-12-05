import type { PluginGuide } from "./plugin-guide";

export const GITLAB_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Revisar merge requests",
      text: "O agente lista merge requests com list_merge_requests e lê um com get_merge_request. Ele pode deixar uma revisão com save_merge_request_review, abrir ou atualizar um merge request com save_merge_request, e fazer o merge dele com accept_merge_request.",
    },
    {
      title: "Trabalhar com issues",
      text: "O GitLab guarda as issues como itens de trabalho. O agente as encontra com list_work_items, lê uma com get_work_item, e cria ou atualiza uma com save_work_item. Ele adiciona um comentário com save_note.",
    },
    {
      title: "Ler o código",
      text: "O agente lê um arquivo com get_repository_file, percorre a árvore com list_repository_tree, e lê o histórico com list_commits e get_commit. Ele também pode criar uma branch e adicionar um commit.",
    },
    {
      title: "Verificar os pipelines de CI",
      text: "O agente lista pipelines com list_pipelines, lê um com get_pipeline, e lê um job com get_job. Use isso para descobrir por que o último pipeline falhou.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do GitLab é oficial?",
      answer:
        "Sim. O GitLab embute o servidor no próprio GitLab, em /api/v4/mcp. Ele está disponível em geral nos níveis Free, Premium e Ultimate, no GitLab.com, no GitLab Self-Managed e no GitLab Dedicated.",
    },
    {
      question: "O plugin do GitLab precisa de um token de acesso pessoal?",
      answer:
        "Não. Cada usuário entra na própria conta do GitLab pelo navegador. O FronBot se registra no GitLab, faz o login, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "Funciona com um GitLab hospedado por mim?",
      answer:
        "Sim, mas não por esta listagem, que conecta ao GitLab.com. Adicione um servidor MCP com o endereço do seu GitLab seguido de /api/v4/mcp nas configurações de servidores MCP, e entre por lá. No GitLab Self-Managed, um administrador precisa permitir o acesso ao servidor MCP para a instância.",
    },
    {
      question: "O que o GitLab recebe?",
      answer:
        "Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot. O GitLab recebe as solicitações que o agente envia, como uma consulta de busca ou a atualização de um merge request. As ferramentas atuam nos grupos e projetos que a sua conta do GitLab pode acessar.",
    },
  ],
  sources: [
    { label: "GitLab: servidor MCP", url: "https://docs.gitlab.com/user/model_context_protocol/mcp_server/" },
    {
      label: "GitLab: ferramentas do servidor MCP",
      url: "https://docs.gitlab.com/user/model_context_protocol/mcp_server_tools/",
    },
  ],
  checkedAt: "2026-11-06",
};
