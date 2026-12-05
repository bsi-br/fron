import type { PluginGuide } from "./plugin-guide";

export const SUNRA_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Gerar imagens",
      text: "O agente cria imagens com modelos como Nano Banana Pro, GPT Image 2, Seedream 5.0 Pro, FLUX 3, Ideogram 4.5 e Midjourney V8.1. Ele pode ler o esquema de entrada de um modelo antes de começar.",
    },
    {
      title: "Criar vídeos, áudio e modelos 3D",
      text: "O agente cria vídeos com modelos como Seedance 2.0, Kling 4.0, Veo 3.1 e Wan 3.0, e também cria áudio e modelos 3D. Os modelos de vídeo exigem um plano ativo da Sunra.",
    },
    {
      title: "Conferir créditos, projetos e resultados",
      text: "O agente lê o seu saldo de créditos, cria e lista projetos da Sunra, e lê o status e os resultados de cada tarefa.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Sunra é oficial?",
      answer: "Sim. A Sunra hospeda o servidor MCP em mcp.sunra.ai.",
    },
    {
      question: "O plugin da Sunra precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta da Sunra pelo navegador e autoriza o acesso. O servidor usa OAuth 2.1 com PKCE. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O agente não vê a sua senha.",
    },
    {
      question: "Tem algum custo?",
      answer:
        "Instalar o plugin é grátis. As gerações usam créditos da Sunra. A Sunra dá créditos diários gratuitos, e os planos da web são Basic (1.200 créditos por mês), Pro (a partir de 3.500) e Creator (a partir de 17.000). Só assinantes podem comprar recargas. Os modelos de vídeo exigem um plano ativo. Veja os preços atuais em sunra.ai/pricing.",
    },
    {
      question: "Quando os créditos são gastos?",
      answer:
        "Quando o agente pede uma geração, a Sunra primeiro prepara o trabalho e devolve uma cotação com os créditos estimados. Os créditos só são gastos quando o agente confirma essa cotação, ou quando ele pede à Sunra para confirmar na hora. Peça ao agente para informar o custo antes.",
    },
    {
      question: "Qual workspace da Sunra paga?",
      answer:
        "A conexão paga pelo workspace que você escolheu ao conectá-la: Pessoal ou uma Equipe. Para mudar, peça ao agente para selecionar outro workspace. O agente não muda isso por conta própria.",
    },
    {
      question: "O que a Sunra recebe?",
      answer:
        "A Sunra recebe os prompts, as imagens e os outros arquivos que o agente envia a ela. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "Sunra", url: "https://sunra.ai" },
    { label: "Sunra: preços", url: "https://sunra.ai/pricing" },
    {
      label: "Servidor MCP da Sunra: metadados do servidor de autorização OAuth",
      url: "https://mcp.sunra.ai/.well-known/oauth-authorization-server",
    },
  ],
  checkedAt: "2026-11-12",
};
