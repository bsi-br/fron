import type { PluginGuide } from "./plugin-guide";

export const CANVA_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Criar um rascunho de design a partir de texto",
      text: "O servidor MCP do Canva pode gerar designs a partir de texto. As ferramentas generate-design e create-design-from-candidate criam um novo design, e generate-image cria uma imagem. Algumas dessas ações de IA usam os seus créditos mensais de IA do Canva.",
    },
    {
      title: "Editar um design existente",
      text: "O agente abre uma transação de edição com start-editing-transaction e faz as alterações com perform-editing-operations. Depois, commit-editing-transaction salva as alterações, ou cancel-editing-transaction as descarta. A ferramenta get-design-thumbnail mostra o resultado. O agente só pode editar os designs que a sua conta pode editar.",
    },
    {
      title: "Redimensionar e exportar para um canal",
      text: "A ferramenta resize-design redimensiona um design para outro canal. A ferramenta get-export-formats lista os formatos de um design, e export-design o exporta, também como vídeo. Os planos gratuitos têm qualidade de exportação padrão, e redimensionar exige o Canva Pro ou superior, com um teste limitado no plano Gratuito.",
    },
    {
      title: "Organizar a biblioteca de designs",
      text: "As ferramentas search-designs e search-folders encontram o seu trabalho. As ferramentas create-folder e move-item-to-folder organizam os designs. A ferramenta upload-asset-from-url adiciona um recurso, e as ferramentas comment-on-design e reply-to-comment deixam feedback em um design.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Canva é oficial?",
      answer:
        "Sim. O Canva hospeda um servidor MCP remoto que dá a um assistente de IA acesso às APIs de design do Canva. A listagem do FronBot conecta a este servidor. Ele não é o servidor MCP Canva Dev, que ajuda desenvolvedores a criar apps do Canva.",
    },
    {
      question: "Como o plugin do Canva faz o login?",
      answer:
        "O Canva exige que cada usuário entre individualmente com OAuth. O FronBot faz o login por conta própria, guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. Você não precisa de uma chave de API. O agente só pode fazer o que a sua conta do Canva pode fazer.",
    },
    {
      question: "Qual plano do Canva o plugin exige?",
      answer:
        "O Canva diz que o conector de IA está disponível para todas as contas do Canva, incluindo o Canva Gratuito e o Canva para Educação. Redimensionar, preenchimento automático, kits de marca e modelos de marca exigem o Canva Pro ou superior. Em uma equipe do Canva, um administrador pode precisar ativar o conector antes.",
    },
    {
      question: "Tem algum custo?",
      answer:
        "Instalar o plugin é grátis. Algumas ações de IA usam os seus créditos mensais de IA do Canva, e podem pausar até os créditos serem renovados. O Canva também limita as requisições a 300 por minuto por usuário, somando todos os clientes MCP, com limites menores para algumas ferramentas.",
    },
  ],
  sources: [
    { label: "Canva: Model Context Protocol (MCP)", url: "https://canva.dev/docs/mcp/" },
    { label: "Canva MCP: ferramentas e limites de requisições", url: "https://canva.dev/docs/apps/mcp/tools/" },
    { label: "Canva MCP: acesso e permissões", url: "https://canva.dev/docs/apps/mcp/access/" },
    {
      label: "Ajuda do Canva: configurar o conector de IA do Canva",
      url: "https://www.canva.com/help/mcp-agent-setup/",
    },
  ],
  checkedAt: "2026-10-23",
};
