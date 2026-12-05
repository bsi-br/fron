import type { PluginGuide } from "./plugin-guide";

export const TODOIST_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver o que vence",
      text: "A ferramenta find-tasks-by-date obtém as tarefas de um intervalo de datas, e o intervalo que começa hoje também inclui as tarefas atrasadas. A ferramenta find-tasks encontra tarefas por texto, projeto, etiqueta ou um filtro do Todoist. A ferramenta get-overview mostra as tarefas de um projeto, agrupadas por seção.",
    },
    {
      title: "Adicionar e planejar tarefas",
      text: "A ferramenta add-tasks adiciona tarefas a um projeto, a uma seção ou a uma tarefa pai, até 25 tarefas em uma só chamada. A ferramenta reschedule-tasks move tarefas para novas datas e mantém as recorrências delas. Use-a, e não uma mudança de data, para tarefas recorrentes.",
    },
    {
      title: "Organizar projetos",
      text: "As ferramentas add-projects e add-sections criam novos projetos e seções. As ferramentas add-labels, add-comments e add-reminders adicionam etiquetas, comentários e lembretes. O agente pode transformar a anotação de uma reunião em um projeto com seções e tarefas.",
    },
    {
      title: "Concluir e limpar",
      text: "A ferramenta complete-tasks conclui tarefas, e uncomplete-tasks as reabre. A ferramenta delete-object exclui um projeto, seção, tarefa, comentário, etiqueta, filtro ou lembrete pelo ID. Confira as alterações que o agente propõe antes de aprová-las.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Todoist é oficial?",
      answer:
        "Sim. A Doist, empresa que faz o Todoist, hospeda o servidor MCP em ai.todoist.net. O código-fonte está no repositório todoist-mcp da Doist no GitHub. A central de ajuda do Todoist explica como conectá-lo a um assistente de IA.",
    },
    {
      question: "O plugin do Todoist precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do Todoist pelo navegador e autoriza o acesso. O assistente recebe um token, não a sua senha. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. Você pode revogar o acesso no Todoist em Configurações > Integrações.",
    },
    {
      question: "O que o agente pode ver e alterar no Todoist?",
      answer:
        "A conexão pede acesso de leitura e escrita. O agente pode ler, adicionar, alterar, concluir e excluir suas tarefas, projetos, seções, etiquetas, comentários e lembretes. O Todoist recebe as solicitações que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O meu plano do Todoist muda o que o agente pode fazer?",
      answer:
        "O Todoist inclui a conexão MCP nos planos Iniciante, Pro e Business. No plano Iniciante, o histórico de atividades volta só 7 dias, então o agente pode encontrar menos tarefas recorrentes concluídas. Os planos Pro e Business mantêm o histórico completo.",
    },
  ],
  sources: [
    {
      label: "Todoist: conectar o Todoist a um assistente de IA",
      url: "https://www.todoist.com/help/todoist/todoist-and-ai/connect-todoist-to-an-ai-assistant-xMSzFfHng",
    },
    {
      label: "Todoist: usar o Todoist no Claude Code",
      url: "https://www.todoist.com/help/todoist/todoist-and-ai/use-todoist-in-claude-code-b1USJ4HB3",
    },
    { label: "Doist: repositório todoist-mcp", url: "https://github.com/Doist/todoist-mcp" },
  ],
  checkedAt: "2026-10-26",
};
