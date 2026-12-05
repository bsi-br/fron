import type { PluginGuide } from "./plugin-guide";

export const POSTIZ_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver os seus canais",
      text: "A ferramenta integrationList lista os canais de redes sociais conectados ao seu workspace do Postiz, e groupList lista os seus grupos de clientes. A ferramenta integrationSchema informa as regras de publicação, os limites de caracteres e as configurações de cada plataforma.",
    },
    {
      title: "Criar rascunhos, agendar e publicar posts",
      text: "A ferramenta schedulePostTool cria um rascunho, agenda um post para uma data ou o publica agora. A ferramenta postsListTool lista os posts entre duas datas, e postSettingsTool altera as configurações de um post que ainda não foi publicado.",
    },
    {
      title: "Adicionar mídia",
      text: "A ferramenta uploadFromUrlTool coloca uma imagem ou um vídeo público na sua biblioteca de mídia, e mediaListTool lista a mídia que está lá. As ferramentas generateImageTool e generateVideoTool criam imagens e vídeos com IA para um post.",
    },
    {
      title: "Cortar vídeos do YouTube",
      text: "A ferramenta clippingTool cria clipes curtos a partir de um vídeo do YouTube. Ela cria apenas rascunhos de posts e não agenda nem publica nada. A ferramenta clippingStatusTool mostra o andamento.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Postiz é oficial?",
      answer:
        "Sim. O Postiz executa o servidor MCP em mcp.postiz.com e o documenta em docs.postiz.com. O Postiz é de código aberto, sob a licença AGPL-3.0. Um Postiz auto-hospedado tem o mesmo servidor no endereço do seu backend, seguido de /mcp.",
    },
    {
      question: "Como conecto o Postiz?",
      answer:
        "Entre na sua conta do Postiz pelo navegador. O FronBot guarda o token em armazenamento criptografado. Você também pode digitar, na janela de conexão, a chave de API de Settings › Developers no Postiz. O FronBot a envia como bearer token no cabeçalho Authorization. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O servidor MCP do Postiz tem algum custo?",
      answer:
        "O servidor MCP está incluído em todos os planos em nuvem do Postiz, a partir do Standard, por US$ 29 por mês. O Postiz não tem plano gratuito, mas a maioria das organizações novas recebe um teste de 7 dias. Um Postiz auto-hospedado o inclui em toda instalação.",
    },
    {
      question: "Um agente pode publicar sem perguntar?",
      answer:
        "A ferramenta schedulePostTool pode publicar um post imediatamente. Se o agente pergunta antes depende do modo de permissão dele no FronBot, então revise cada post antes de aprovar.",
    },
    {
      question: "Quais dados o Postiz recebe?",
      answer:
        "O Postiz recebe as requisições que o agente envia: o texto e a mídia dos seus posts e as perguntas sobre os seus canais. O Postiz armazena os seus posts e a mídia e registra as chamadas de API em log. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "Postiz: MCP setup", url: "https://docs.postiz.com/mcp/setup" },
    { label: "Postiz: MCP tools", url: "https://docs.postiz.com/mcp/tools" },
    {
      label: "Postiz: MCP server source",
      url: "https://github.com/gitroomhq/postiz-app/blob/main/libraries/nestjs-libraries/src/chat/start.mcp.ts",
    },
    { label: "Postiz: Developers settings", url: "https://docs.postiz.com/general/settings/developers" },
    { label: "Postiz: Plans", url: "https://docs.postiz.com/cloud/plans" },
    { label: "Postiz: Privacy policy", url: "https://postiz.com/privacy" },
  ],
  checkedAt: "2026-11-10",
};
