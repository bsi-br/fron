import type { PluginGuide } from "./plugin-guide";

export const LINEAR_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar e filtrar issues",
      text: "A ferramenta list_issues encontra issues em todo o workspace. Ela filtra por time, responsável, projeto, label, status, prioridade ou ciclo. A ferramenta get_issue lê uma issue por inteiro, então o agente pode listar trabalho parado ou issues sem responsável.",
    },
    {
      title: "Criar e atualizar issues",
      text: "A ferramenta save_issue cria uma issue nova ou altera uma existente. Ela define o título, o time, o responsável e outros campos. O agente também pode adicionar e remover relações entre issues, como vínculos de bloqueio, relacionada e duplicada.",
    },
    {
      title: "Acompanhar o andamento dos projetos",
      text: "As ferramentas list_projects e get_project leem projetos com seus marcos e membros. A ferramenta get_status_updates lê as últimas atualizações de status de um projeto ou de uma iniciativa. Assim o agente pode escrever um relatório curto do que avançou e do que está atrasado.",
    },
    {
      title: "Escrever documentos de projeto",
      text: "As ferramentas create_document e update_document escrevem documentos em um projeto. O agente também pode criar e editar atualizações de projeto, marcos de projeto e atualizações de iniciativa. Use isso para manter uma especificação ou uma atualização semanal junto das issues que ela descreve.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Linear é oficial?",
      answer:
        "Sim. O Linear hospeda e gerencia o servidor de forma centralizada e o documenta em linear.app. As ferramentas dele encontram, criam e atualizam objetos no Linear, como issues, projetos e comentários. O Linear adiciona ferramentas com o tempo e lista as mudanças no changelog dele.",
    },
    {
      question: "O plugin do Linear precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do Linear no navegador. O servidor do Linear usa OAuth 2.1 com registro dinâmico de cliente. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "Quais dados o Linear recebe?",
      answer:
        "O Linear recebe as requisições que o agente envia, como buscas de issues, o texto de issues novas e mudanças de status. O agente trabalha com o acesso da conta que fez login. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O servidor MCP do Linear tem algum custo?",
      answer:
        "A documentação de MCP do Linear não informa um preço separado para o servidor. O servidor funciona pela sua conta do Linear, então valem o seu plano do Linear e os limites dele.",
    },
  ],
  sources: [
    { label: "Linear: MCP server", url: "https://linear.app/docs/mcp" },
    { label: "Linear: Slack integration, MCP tools", url: "https://linear.app/integrations/slack" },
    { label: "Linear changelog", url: "https://linear.app/changelog/page/3" },
  ],
  checkedAt: "2026-10-23",
};
