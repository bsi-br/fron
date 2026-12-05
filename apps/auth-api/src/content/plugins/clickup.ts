import type { PluginGuide } from "./plugin-guide";

export const CLICKUP_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar trabalho e respostas",
      text: "A ferramenta clickup_search busca tarefas, Docs, chats e mais. A ferramenta clickup_filter_tasks encontra tarefas por Lista, Pasta, Espaço, status, responsável, tag, data ou campo personalizado. O agente pode dizer quais tarefas vencem esta semana, ou encontrar a resposta de uma pergunta nos comentários e nos Docs.",
    },
    {
      title: "Criar e atualizar tarefas",
      text: "O agente cria tarefas, altera os campos delas, move para outra Lista e adiciona tags, dependências e vínculos entre tarefas. Ele também pode criar Listas e Pastas, e transformar notas de reunião em tarefas com responsáveis, prioridades e prazos.",
    },
    {
      title: "Escrever Docs e comentários",
      text: "O agente lê páginas de Docs, cria Docs e páginas, e edita páginas. Ele publica comentários e respostas em tarefas, Listas e visualizações, e lê, envia e edita mensagens de chat em canais e em mensagens diretas.",
    },
    {
      title: "Registrar o tempo",
      text: "O agente inicia e para o seu cronômetro em uma tarefa, registra lançamentos de tempo, e lê os lançamentos de tempo e o tempo que uma tarefa passou em cada status. Ele pode usar esses dados para escrever um relatório de andamento.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do ClickUp é oficial?",
      answer:
        "Sim. O ClickUp hospeda o servidor MCP em mcp.clickup.com e o documenta no seu site para desenvolvedores. O ClickUp diz que o servidor MCP está disponível em todos os planos.",
    },
    {
      question: "O plugin do ClickUp precisa de uma chave de API?",
      answer:
        "Não. O ClickUp aceita só OAuth nas conexões MCP, não chaves de API nem tokens de acesso. Você entra na sua própria conta do ClickUp no navegador. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode ver e alterar no ClickUp?",
      answer:
        "Toda ferramenta age como você, com as suas permissões do ClickUp. O agente pode criar e alterar tarefas, Docs, comentários e mensagens de chat. Ele pode mover tarefas e as subtarefas delas para a lixeira, mesclar tarefas e excluir comentários. A ferramenta não consegue desfazer uma mesclagem nem um comentário excluído. Para encerrar o acesso, desconecte o ClickUp.",
    },
    {
      question: "Existem limites de uso?",
      answer:
        "Sim. O ClickUp limita o número de chamadas de ferramenta por dia para cada workspace e cada cliente, e o limite depende do seu plano. No plano Free Forever, o limite é de 100 chamadas em 24 horas. As requisições initialize e tools/list não contam. As chamadas de ferramenta não usam créditos de IA.",
    },
  ],
  sources: [
    {
      label: "ClickUp: conecte um assistente de IA ao servidor MCP do ClickUp",
      url: "https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server",
    },
    {
      label: "ClickUp: ferramentas MCP",
      url: "https://developer.clickup.com/docs/mcp-tools",
    },
  ],
  checkedAt: "2026-11-02",
};
