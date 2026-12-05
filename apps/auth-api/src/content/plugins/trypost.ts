import type { PluginGuide } from "./plugin-guide";

export const TRYPOST_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Ver seus canais",
      text: "A ferramenta list-social-accounts-tool lista os canais de redes sociais conectados ao seu workspace do TryPost. A ferramenta list-content-types-tool informa os tipos de post e as regras de cada rede.",
    },
    {
      title: "Criar rascunhos, agendar e publicar posts",
      text: "A ferramenta create-post-tool cria um rascunho, agenda um post para uma data, o adiciona à fila do canal ou o publica agora. A ferramenta create-posts-tool cria um post para cada um de vários canais. A ferramenta preview-post-tool mostra o texto que a rede vai receber, antes de qualquer publicação.",
    },
    {
      title: "Gerenciar a fila",
      text: "As ferramentas get-posting-schedule-tool e update-posting-schedule-tool leem e definem os horários de publicação de um canal. A ferramenta list-free-slots-tool lista os horários livres da fila, e reorder-queue-tool muda a ordem da fila.",
    },
    {
      title: "Ler as análises",
      text: "A ferramenta get-analytics-report-tool entrega o relatório do workspace de um período, get-channel-insights-tool entrega os insights de um canal, e list-channel-publications-tool lista os melhores posts dele.",
    },
    {
      title: "Ideias e aprovações",
      text: "As ferramentas de ideias adicionam, alteram e movem ideias no quadro de ideias. As ferramentas approve-post-tool e reject-post-tool decidem sobre os posts que esperam aprovação.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do TryPost é oficial?",
      answer:
        "Sim. O TryPost executa o servidor MCP em app.trypost.it/mcp/trypost e o documenta em docs.trypost.it. O TryPost é de código aberto, com a licença AGPL-3.0. Um TryPost auto-hospedado tem o mesmo servidor no próprio endereço, seguido de /mcp/trypost.",
    },
    {
      question: "Como conecto o TryPost?",
      answer:
        "Entre na sua conta do TryPost pelo navegador e escolha o workspace que a conexão pode usar. O FronBot guarda o token em armazenamento criptografado. O catálogo de plugins não guarda nenhum segredo.",
    },
    {
      question: "O servidor MCP do TryPost tem algum custo?",
      answer:
        "No TryPost Cloud, o MCP exige uma assinatura ativa, a partir do plano Socials, por US$ 19 por mês. Um TryPost auto-hospedado não tem planos e inclui o MCP em toda instalação.",
    },
    {
      question: "Um agente pode publicar sem perguntar?",
      answer:
        "As ferramentas create-post-tool e publish-post-tool podem publicar um post na hora. Se o agente pergunta antes ou não, isso depende do modo de permissão dele no FronBot, então revise cada post antes de aprová-lo.",
    },
    {
      question: "Quais dados o TryPost recebe?",
      answer:
        "O TryPost recebe as solicitações que o agente envia: o texto e as mídias dos seus posts e as perguntas sobre os seus canais. O TryPost armazena seus posts e mídias. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    { label: "TryPost: introdução ao MCP", url: "https://docs.trypost.it/ai/introduction" },
    { label: "TryPost: referência das ferramentas MCP", url: "https://docs.trypost.it/ai/tools-reference" },
    { label: "TryPost: planos e cobrança", url: "https://docs.trypost.it/knowledge-base/settings/plans-and-billing" },
    { label: "TryPost: código-fonte", url: "https://github.com/trypostit/trypost" },
    { label: "TryPost: política de privacidade", url: "https://trypost.it/en/privacy" },
  ],
  checkedAt: "2026-11-12",
};
