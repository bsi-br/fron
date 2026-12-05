import type { ProviderPage } from "./provider-page";

export const GROK_PROVIDER: ProviderPage = {
  provider: "grok",
  name: "Grok",
  answer:
    "O FronBot dá ao agente de programação Grok, da xAI, um app de desktop no macOS, no Windows ou no Linux, com a sua conta do Grok ou uma chave de API da xAI. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Grok, e o FronBot baixa e fixa uma cópia própria do Grok CLI, ou usa a que você instalou. Depois entre com a sua conta do Grok, ou defina `XAI_API_KEY`.",
  adds: [
    {
      icon: "laptop",
      title: "Uma janela para um agente de terminal",
      text: "O Grok Build roda no terminal, ou em um editor que fala o Agent Client Protocol. O FronBot dá a ele um app de desktop com conversas, arquivos e um seletor de modelo.",
    },
  ],
  vendor: "xAI",
  officialApps: [
    {
      name: "Grok Build",
      platforms: "macOS, Linux, Windows",
      note: "O agente de programação, no terminal ou sem interface. Ele também fala o Agent Client Protocol.",
    },
    {
      name: "Grok Bot",
      platforms: "macOS, Windows, Linux",
      note: "Um agente de desktop para tarefas gerais, não para programar. Exige um plano pago do Cursor ou um plano SuperGrok vinculado ao Cursor.",
    },
  ],
  comparisons: ["grok-bot", "melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe uma interface gráfica para o Grok CLI?",
      answer:
        "A xAI não documenta nenhum app gráfico para o Grok Build: ele roda no terminal, em scripts ou em um editor pelo Agent Client Protocol. O FronBot o executa em um app de desktop no macOS, no Windows e no Linux.",
    },
    {
      question: "Qual plano o Grok no FronBot exige?",
      answer:
        "A xAI diz que você pode testar o Grok Build de graça. O SuperGrok, a US$ 30 por mês, tem limites maiores, e o SuperGrok Plus, a US$ 100, tem muito mais uso do Grok Build. Uma chave de API da xAI também funciona, com preços de API.",
    },
    {
      question: "O Grok Bot é o mesmo que o Grok Build?",
      answer:
        "Não. O Grok Bot é o agente de desktop da xAI para tarefas gerais no seu computador. O Grok Build é o agente de programação da xAI, e é ele que o FronBot executa.",
    },
    {
      question: "O Grok e o Claude Code podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Grok e um agente Claude Code podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Grok Build: visão geral", url: "https://docs.x.ai/build/overview" },
    { label: "Grok Build", url: "https://x.ai/build" },
    { label: "xAI: Grok Build CLI", url: "https://x.ai/news/grok-build-cli" },
    { label: "Preços da xAI", url: "https://x.ai/pricing" },
    { label: "Grok Bot: primeiros passos", url: "https://docs.x.ai/grok-bot/get-started" },
  ],
  checkedAt: "2026-10-03",
};
