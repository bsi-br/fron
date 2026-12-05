import type { PluginGuide } from "./plugin-guide";

export const RESEND_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Enviar e agendar e-mails",
      text: "O agente envia um e-mail ou um lote de e-mails pela Resend, com anexos quando você precisar. Ele também pode agendar um e-mail para mais tarde. Antes do envio, pode mudar esse horário ou cancelar o e-mail.",
    },
    {
      title: "Conferir uma entrega",
      text: 'O agente encontra um e-mail enviado e lê os detalhes dele. O campo last_event mostra o status mais recente, por exemplo "delivered". Para ter mais detalhes, o agente lista e inspeciona os logs de solicitações da API, com o corpo completo de cada solicitação e resposta.',
    },
    {
      title: "Fazer um broadcast",
      text: "O agente cria, atualiza e envia campanhas de broadcast. Ele também adiciona, atualiza e remove contatos, e gerencia propriedades de contatos, segmentos e tópicos. Use para preparar uma campanha e conferir os contatos antes de enviar.",
    },
    {
      title: "Configurar domínios e e-mails recebidos",
      text: "O agente adiciona um domínio de remetente à Resend e inicia a verificação dele. Ele cria webhooks que avisam seu app sobre eventos de e-mail. Também lista e lê e-mails recebidos, e baixa os anexos deles.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da Resend é oficial?",
      answer:
        "Sim. A Resend o chama de servidor MCP oficial. O código é aberto e está no npm como resend-mcp. A listagem do FronBot executa esse pacote como um servidor local. A Resend também hospeda um servidor remoto que executa o mesmo código.",
    },
    {
      question: "O plugin da Resend precisa de uma chave de API?",
      answer:
        "Sim. Crie uma chave de API no painel da Resend e digite-a na janela de conexão do FronBot. O FronBot entrega a chave ao servidor local como a variável de ambiente RESEND_API_KEY. O catálogo de plugins não guarda nenhum segredo. A Resend também recomenda que você verifique o seu domínio antes de usar o servidor local.",
    },
    {
      question: "Quais dados a Resend recebe?",
      answer:
        "Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot. A Resend recebe as solicitações que o agente envia, por exemplo o texto de um e-mail, um contato a adicionar ou um domínio a verificar. Essas solicitações usam a sua conta da Resend e a sua chave de API.",
    },
    {
      question: "O plugin da Resend tem algum custo?",
      answer:
        "Instalar o plugin no FronBot é grátis. A Resend tem um plano transacional gratuito com 3.000 e-mails por mês e um limite de 100 e-mails por dia. Os planos pagos são Pro, Scale e Enterprise. Os limites do seu plano da Resend valem para os e-mails que o agente envia.",
    },
  ],
  sources: [
    { label: "Resend: servidor MCP", url: "https://resend.com/docs/mcp-server" },
    { label: "Changelog da Resend: servidor MCP oficial da Resend", url: "https://resend.com/changelog/mcp" },
    { label: "Resend: repositório resend-mcp", url: "https://github.com/resend/resend-mcp" },
    {
      label: "API da Resend: recuperar e-mail",
      url: "https://resend.com/docs/api-reference/emails/retrieve-email",
    },
    { label: "Resend: preços", url: "https://resend.com/pricing" },
  ],
  checkedAt: "2026-10-23",
};
