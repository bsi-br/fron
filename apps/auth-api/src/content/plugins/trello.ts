import type { PluginGuide } from "./plugin-guide";

export const TRELLO_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar cartões e quadros",
      text: "O agente busca cartões e quadros por palavra-chave, e lê quadros, listas, cartões, checklists, comentários e o histórico de atividades. Ele pode dizer o que está em andamento, o que está atrasado e quais cartões são atribuídos a você.",
    },
    {
      title: "Adicionar e atualizar cartões",
      text: "O agente cria cartões e checklists, atualiza, adiciona comentários, anexa links da web, e anexa ou remove etiquetas e membros dos cartões. Ele pode transformar anotações de reunião em cartões de um quadro.",
    },
    {
      title: "Fazer o trabalho avançar",
      text: "O agente move cartões e listas, marca cartões como concluídos e arquiva cartões e listas. Também pode criar um novo quadro.",
    },
    {
      title: "Planejar o seu dia",
      text: "O agente lê e adiciona cartões na sua Caixa de entrada do Trello, lê os seus eventos do Planner e vincula cartões a eventos. Os eventos do Planner podem vir de um calendário do Google ou do Outlook que você conectou ao Trello.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Trello é oficial?",
      answer:
        "Sim. A Atlassian hospeda o servidor MCP do Trello em mcp.trello.com e o documenta na central de ajuda do Trello. É um servidor separado do servidor MCP Atlassian Rovo. O Trello diz que o servidor está em desenvolvimento ativo, então mais ferramentas podem chegar depois.",
    },
    {
      question: "O plugin do Trello precisa de uma chave de API?",
      answer:
        "Não. O Trello não aceita tokens de API para conexões MCP. Você entra na sua própria conta do Trello pelo navegador, escolhe os workspaces na tela de consentimento e aprova o acesso de leitura, escrita e busca. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode ver e alterar no Trello?",
      answer:
        "O agente só pode usar os workspaces que você aprova, e tem neles as mesmas permissões da sua conta do Trello. Ele pode criar, alterar, mover e arquivar cartões e listas, mas não pode excluir nada de forma permanente. Ele não pode enviar arquivos locais: os anexos precisam ser links da web. Para mudar o acesso depois, desconecte o Trello e conecte de novo.",
    },
    {
      question: "Quais dados o Trello recebe, e o que um administrador pode controlar?",
      answer:
        "O Trello recebe as solicitações que o agente envia, e os resultados voltam para o agente. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot. O servidor funciona em todos os planos do Trello, mas algumas ferramentas exigem um plano pago: o tempo de foco no Planner exige Premium ou Enterprise. Os administradores do Enterprise podem desativar o acesso de leitura ou de escrita, ou bloquear a conexão, na Atlassian Administration.",
    },
  ],
  sources: [
    {
      label: "Trello: conectar o Trello a assistentes de IA com o Trello MCP",
      url: "https://support.atlassian.com/trello/docs/connect-trello-to-ai-assistants-with-trello-mcp/",
    },
    {
      label: "Atlassian: trello-mcp-server no GitHub",
      url: "https://github.com/atlassian/trello-mcp-server",
    },
  ],
  checkedAt: "2026-10-27",
};
