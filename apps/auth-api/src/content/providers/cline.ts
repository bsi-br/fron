import type { ProviderPage } from "./provider-page";

export const CLINE_PROVIDER: ProviderPage = {
  provider: "cline",
  name: "Cline",
  answer:
    "O FronBot executa o agente Cline sem um editor, no macOS, no Windows ou no Linux, com a sua conta do Cline ou uma chave de API do Cline. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Cline, e o FronBot baixa e fixa uma cópia própria do Cline CLI, ou usa a que você instalou, na versão 3.0.68 ou superior. Depois entre com o Cline no navegador, ou defina `CLINE_API_KEY`.",
  adds: [
    {
      icon: "laptop",
      title: "Uma janela para o Cline CLI",
      text: "O Cline CLI roda no terminal. O FronBot dá a ele um app de desktop com conversas e arquivos, e nenhum editor é necessário.",
    },
  ],
  vendor: "Cline",
  officialApps: [
    {
      name: "Extensão do Cline",
      platforms: "VS Code, Cursor, Windsurf, VSCodium, IDEs da JetBrains",
      note: "O agente no editor que você já usa.",
    },
    {
      name: "Cline for Desktop",
      platforms: "macOS, Windows e Linux na página de download. Em beta",
      note: "O agente Cline como app de desktop, sem editor.",
    },
    {
      name: "Cline CLI",
      platforms: "Qualquer computador com Node.js 20 ou superior",
      note: "O agente no terminal. Ele também fala o Agent Client Protocol.",
    },
  ],
  comparisons: ["melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe um app de desktop do Cline?",
      answer:
        "Sim. O Cline for Desktop está em beta. A página de download dele lista macOS, Windows e Linux, mas a documentação do Cline cita só macOS e Windows. O FronBot é outro app de desktop: ele executa o Cline CLI como um agente de uma equipe.",
    },
    {
      question: "Quanto o Cline custa no FronBot?",
      answer:
        "O Cline é código aberto sob a licença Apache 2.0 e não tem assinatura: você paga pelo uso de IA. O ClinePass, a US$ 9,99 por mês, é opcional. O FronBot usa a sua conta do Cline ou uma chave de API do Cline.",
    },
    {
      question: "Preciso do VS Code para usar o Cline no FronBot?",
      answer: "Não. O FronBot executa o Cline CLI, que não precisa de editor.",
    },
    {
      question: "O Cline e o Claude Code podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Cline e um agente Claude Code podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Cline for Desktop", url: "https://cline.bot/desktop" },
    { label: "Cline: instalação", url: "https://docs.cline.bot/getting-started/installing-cline" },
    { label: "Cline CLI: visão geral", url: "https://docs.cline.bot/cline-cli/overview" },
    { label: "Cline: Agent Client Protocol", url: "https://docs.cline.bot/usage/acp" },
    { label: "ClinePass", url: "https://docs.cline.bot/getting-started/clinepass" },
    { label: "Preços do Cline", url: "https://cline.bot/pricing" },
    { label: "Cline no GitHub", url: "https://github.com/cline/cline" },
  ],
  checkedAt: "2026-10-03",
};
