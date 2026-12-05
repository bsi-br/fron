import type { PluginGuide } from "./plugin-guide";

export const TICKTICK_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver o que vence",
      text: "O agente lista as suas tarefas não concluídas de hoje, de amanhã ou dos próximos 7 dias, ou de um intervalo de datas de até 14 dias. Ele encontra tarefas por palavra-chave e as filtra por data, lista, prioridade, tag e status. Também lê as tarefas que você concluiu em uma lista.",
    },
    {
      title: "Adicionar e alterar tarefas",
      text: "O agente adiciona uma tarefa ou várias tarefas em uma só chamada, com título, descrição, data, prioridade, lista e tags. Ele altera tarefas, move para outra lista, conclui tarefas e conclui itens de checklist. Pode concluir até 20 tarefas de uma lista em uma só chamada.",
    },
    {
      title: "Organizar listas",
      text: "O agente cria e altera listas, seções, pastas e tags, e adiciona comentários às tarefas. Em uma lista compartilhada, pode atribuir uma tarefa a um membro da lista.",
    },
    {
      title: "Acompanhar hábitos e foco",
      text: "O agente lê e altera hábitos, e adiciona check-ins de hábitos dos últimos 90 dias. Ele lê e adiciona registros de foco, de até um mês por vez. Também lê eventos dos calendários que você conectou ao TickTick, e as suas contagens regressivas.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do TickTick é oficial?",
      answer:
        "Sim. O TickTick hospeda o servidor MCP em mcp.ticktick.com e explica como conectá-lo na central de ajuda. O servidor usa o transporte Streamable HTTP.",
    },
    {
      question: "O plugin do TickTick precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta do TickTick pelo navegador e autoriza o acesso. O assistente recebe um token, não a sua senha. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. Quando o token expira ou você revoga o acesso, você entra de novo.",
    },
    {
      question: "O que o agente pode ver e alterar no TickTick?",
      answer:
        "A conexão pede acesso de leitura e escrita às suas tarefas. O agente pode ler, adicionar, alterar, concluir, mover e excluir tarefas. Uma tarefa excluída vai para a Lixeira. O agente também pode excluir comentários, tags e registros de foco, e desagrupar uma pasta: as listas dela permanecem. O TickTick recebe as solicitações que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O servidor MCP do TickTick aceita todos os recursos do TickTick?",
      answer:
        "Não. O TickTick diz que o servidor aceita operações básicas de tarefas, listas, hábitos, registros de foco e contagens regressivas. Os outros recursos avançados ainda não estão disponíveis para o agente.",
    },
  ],
  sources: [
    {
      label: "TickTick: TickTick MCP",
      url: "https://help.ticktick.com/articles/7438129581631995904",
    },
  ],
  checkedAt: "2026-11-04",
};
