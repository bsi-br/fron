import type { PluginGuide } from "./plugin-guide";

export const COMPOSIO_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar a ação certa de um app",
      text: "A Composio não lista todas as ferramentas dos apps de uma vez. O agente usa COMPOSIO_SEARCH_TOOLS para encontrar as ferramentas que combinam com uma tarefa. Depois, usa COMPOSIO_GET_TOOL_SCHEMAS para ler as entradas que essas ferramentas precisam.",
    },
    {
      title: "Trabalhar com vários apps",
      text: "A ferramenta COMPOSIO_MULTI_EXECUTE_TOOL executa uma ou mais ferramentas nos seus apps conectados em uma só chamada. Por exemplo, um agente pode ler novas mensagens do Gmail, verificar um repositório do GitHub e publicar um resumo no Slack.",
    },
    {
      title: "Conectar um app quando for preciso",
      text: "Na primeira vez que um agente precisa de um app, a Composio cria um link OAuth que você aprova no navegador. A ferramenta COMPOSIO_MANAGE_CONNECTIONS cria, lista, renomeia e remove conexões. A ferramenta COMPOSIO_WAIT_FOR_CONNECTIONS espera até você terminar o login.",
    },
    {
      title: "Executar código em um sandbox",
      text: "A ferramenta COMPOSIO_REMOTE_WORKBENCH executa Python em um sandbox remoto, e COMPOSIO_REMOTE_BASH_TOOL executa bash nele. O agente pode usá-las para ordenar, filtrar ou converter os dados que outras ferramentas da Composio retornam.",
    },
  ],
  faq: [
    {
      question: "O plugin da Composio precisa de uma chave de API?",
      answer:
        "Não. Selecione Conectar e entre com a sua conta da Composio no navegador: a Composio inicia o próprio login para os clientes MCP que aceitam autenticação. Para usar uma chave, selecione Usar uma chave de API e digite a chave de API de consumidor da sua conta da Composio, em Settings > Sessions & API Key. O FronBot envia a chave no cabeçalho x-consumer-api-key. Se você gerar a chave de novo, a Composio desativa a chave antiga na hora, então digite a nova chave no FronBot.",
    },
    {
      question: "Quais apps o servidor MCP da Composio alcança?",
      answer:
        "A Composio diz que uma conexão dá acesso a mais de 1.000 apps. As contas que você conectou no painel do desenvolvedor não estão disponíveis aqui. Conecte-as de novo pelo fluxo de consumidor. Uma conta conectada pertence à pessoa que a autorizou.",
    },
    {
      question: "O servidor MCP da Composio é oficial?",
      answer:
        "Sim. A Composio executa este servidor para clientes MCP de consumidor. Ele oferece sete metaferramentas que buscam, conectam e executam as ferramentas dos seus apps, e não lista cada ferramenta de app diretamente.",
    },
    {
      question: "O que a Composio recebe?",
      answer:
        "A Composio recebe as chamadas de ferramenta que o agente envia, com as entradas delas, e as executa nos apps que você conectou. As conexões dos seus apps ficam na sua conta da Composio. Seus workspaces, conversas e arquivos do FronBot ficam no computador que executa o FronBot. Valem os limites do próprio plano da Composio.",
    },
  ],
  sources: [
    {
      label: "Composio: conectar um cliente MCP",
      url: "https://docs.composio.dev/docs/composio-connect",
    },
    {
      label: "Composio: limites do projeto de consumidor e escolha da autenticação",
      url: "https://docs.composio.dev/kb/guide/consumer-project-boundaries-and-auth-selection",
    },
    { label: "Composio: Platform ou For You", url: "https://docs.composio.dev/docs" },
  ],
  checkedAt: "2026-11-08",
};
