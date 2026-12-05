import type { PluginGuide } from "./plugin-guide";

export const RAILWAY_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver projetos e serviços",
      text: "A ferramenta list-projects lista os projetos que o agente pode usar, e a ferramenta list-services lista os serviços de um projeto. A ferramenta whoami mostra a conta conectada. O agente pode dizer o que roda onde antes de você mudar algo.",
    },
    {
      title: "Refazer o deploy e publicar mudanças em staging",
      text: "A ferramenta redeploy faz o deploy de um serviço de novo. A ferramenta accept-deploy confirma as mudanças em staging de um projeto e faz o deploy delas. O Railway marca accept-deploy como destrutiva, para que um cliente possa perguntar a você antes de executá-la. A ferramenta create-project cria um projeto novo.",
    },
    {
      title: "Gerenciar feature flags",
      text: "As ferramentas list-feature-flags e get-feature-flag leem as feature flags de um projeto. A ferramenta set-feature-flag altera uma flag, e a ferramenta delete-feature-flag a remove. O Railway marca a exclusão como destrutiva.",
    },
    {
      title: "Passar trabalhos de várias etapas ao Railway Agent",
      text: "A ferramenta railway-agent envia um pedido em linguagem natural ao Railway Agent. Esse agente lê logs de build e de execução, descobre por que um deploy falhou, cria serviços, define variáveis, conecta bancos de dados e altera a rede e os limites de recursos. Pergunte a ele por que um serviço de backend quebra no deploy.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Railway é oficial?",
      answer:
        "Sim. O Railway hospeda o Remote MCP Server em mcp.railway.com, com login por OAuth. O Railway lista as ferramentas dele na documentação do Railway. O Railway também tem um servidor MCP local na CLI dele; este plugin usa o servidor remoto.",
    },
    {
      question: "O plugin do Railway precisa de uma chave de API?",
      answer:
        "Não. Cada usuário entra na sua própria conta do Railway pelo navegador e escolhe os workspaces e projetos que os agentes podem usar. O servidor não aceita tokens de projeto. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. Você pode revogar o acesso nas configurações da sua conta do Railway. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar no Railway?",
      answer:
        "Nos workspaces e projetos que você escolhe, o agente pode criar projetos, refazer o deploy de serviços, fazer o deploy de mudanças em staging e alterar ou apagar feature flags. Pelo Railway Agent, ele também pode alterar serviços, variáveis, bancos de dados e a rede. O Railway recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O plugin do Railway tem algum custo?",
      answer:
        "Instalar o plugin no FronBot é grátis. Você precisa de uma conta do Railway. O Railway cobra o trabalho do Railway Agent pelos tokens de LLM que ele usa, sem acréscimo.",
    },
  ],
  sources: [
    { label: "Railway: MCP server", url: "https://docs.railway.com/ai/mcp-server" },
    { label: "Railway: Railway Agent", url: "https://docs.railway.com/ai/railway-agent" },
    { label: "Railway: MCP", url: "https://railway.com/mcp" },
    {
      label: "Railway changelog: Remote MCP server",
      url: "https://railway.com/changelog/2026-04-17-remote-mcp",
    },
  ],
  checkedAt: "2026-10-26",
};
