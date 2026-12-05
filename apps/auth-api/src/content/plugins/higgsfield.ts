import type { PluginGuide } from "./plugin-guide";

export const HIGGSFIELD_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Gerar imagens e vídeos",
      text: "O agente gera imagens e vídeos com modelos da Higgsfield, como Seedance, Kling, Veo e MiniMax Hailuo. Os resultados aparecem no chat e são salvos nos seus Assets da Higgsfield.",
    },
    {
      title: "Personagens, áudio e edições de vídeo",
      text: "O agente trabalha com personagens Soul e com o Higgsfield Audio. Ele também pode usar o Marketing Studio, o Ad Multiplier e o Genjutsu, que faz Motion Transfer, Object Swap e Restyle em um vídeo.",
    },
    {
      title: "Consultar créditos e assets",
      text: "O agente lê o seu saldo de créditos antes de começar um trabalho grande e navega pela sua Asset Library para encontrar resultados anteriores.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Higgsfield é oficial?",
      answer:
        "Sim. A Higgsfield hospeda o servidor MCP em mcp.higgsfield.ai/mcp. Ele não é a API da Higgsfield, que é um produto de desenvolvedor separado, com chaves de API.",
    },
    {
      question: "O plugin da Higgsfield precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta da Higgsfield no navegador e autoriza o acesso. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O agente não vê a sua senha.",
    },
    {
      question: "Tem algum custo?",
      answer:
        "Instalar o plugin é grátis, mas você precisa de uma assinatura da Higgsfield. Toda geração por MCP usa créditos da sua conta, nas tarifas padrão, mesmo em um plano com modelos ilimitados. Gerações grátis e modelos ilimitados funcionam apenas em higgsfield.ai. A conexão não tem limite de gastos, então confira o seu saldo de créditos antes de um trabalho grande.",
    },
    {
      question: "O que a Higgsfield recebe?",
      answer:
        "A Higgsfield recebe os prompts, as imagens e os vídeos que o agente envia a ela. Você é responsável pelo que um agente gera pela sua conta. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    {
      label: "Higgsfield: What Is Higgsfield MCP",
      url: "https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp",
    },
    {
      label: "Higgsfield: Generate AI videos in Claude with the Higgsfield MCP connector",
      url: "https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP",
    },
  ],
  checkedAt: "2026-11-05",
};
