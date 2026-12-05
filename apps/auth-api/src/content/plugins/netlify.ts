import type { PluginGuide } from "./plugin-guide";

export const NETLIFY_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Conferir projetos e deploys",
      text: "A ferramenta netlify-project-services-reader lê seus projetos e os formulários deles. A ferramenta netlify-deploy-services-reader lê um deploy ou os deploys de um projeto. O agente pode dizer qual deploy está no ar e qual falhou.",
    },
    {
      title: "Fazer deploy de um projeto",
      text: "A ferramenta netlify-deploy-services-updater faz o deploy de código em um projeto existente do Netlify. Ela fornece um comando que o agente executa na pasta do projeto. O comando envia o código e executa um build no Netlify. A ferramenta netlify-project-services-updater também pode criar um projeto novo.",
    },
    {
      title: "Encontrar erros nos logs de requisições",
      text: "A ferramenta netlify-observability-services-reader conta e ordena as requisições de borda de um projeto e lista entradas individuais do log de requisições. O agente pode descobrir quais URLs retornaram erros de servidor e quando começou uma rajada de erros.",
    },
    {
      title: "Gerenciar configurações e extensões",
      text: "A ferramenta netlify-project-services-updater lê e altera variáveis de ambiente, liga ou desliga o Netlify Forms e define o acesso de visitantes com senha ou login de equipe. A ferramenta netlify-extension-services-updater instala ou remove extensões de uma equipe.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Netlify é oficial?",
      answer:
        "Sim. O Netlify o chama de servidor MCP oficial e recomenda o servidor remoto em netlify-mcp.netlify.app. O código-fonte é público no GitHub.",
    },
    {
      question: "O plugin do Netlify precisa de uma chave de API?",
      answer:
        "Não. Você entra com a sua própria conta do Netlify no navegador. O FronBot faz o login sozinho, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O que o agente pode alterar no Netlify?",
      answer:
        "O agente tem o mesmo acesso da sua conta do Netlify. Ele pode criar projetos, fazer deploy de código, renomear projetos e alterar variáveis de ambiente, formulários e acesso de visitantes. Ele pode instalar ou remover extensões. Ele também pode apagar envios de formulários e variáveis de ambiente, e o Netlify não consegue desfazer essas exclusões. O Netlify recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "Até quando o agente consegue ler os logs de requisições?",
      answer:
        "Depende do plano da sua equipe no Netlify. A descrição da ferramenta indica limites típicos: 24 horas no plano gratuito, 7 dias no Pro e no Business e 30 dias no Enterprise.",
    },
  ],
  sources: [
    {
      label: "Netlify: MCP server support",
      url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/agent-setup-overview/#mcp-server-support",
    },
    {
      label: "Netlify: Use Netlify with ChatGPT",
      url: "https://docs.netlify.com/build/build-with-ai/agent-setup-guides/use-netlify-with-chatgpt/",
    },
    { label: "Netlify: netlify-mcp repository", url: "https://github.com/netlify/netlify-mcp" },
  ],
  checkedAt: "2026-10-26",
};
