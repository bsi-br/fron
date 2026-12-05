import type { ProviderPage } from "./provider-page";

export const GEMINI_PROVIDER: ProviderPage = {
  provider: "antigravity",
  name: "Gemini",
  answer:
    "O FronBot executa o Gemini como um agente de uma equipe, no macOS, no Windows ou no Linux, pelo agente Antigravity do Google e pelo seu plano Google AI Pro ou Ultra. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Gemini, e o FronBot baixa e fixa uma cópia própria do servidor do agente Antigravity do Google. Depois entre com a conta do Google que tem o seu plano Google AI Pro ou Ultra.",
  adds: [
    {
      icon: "puzzle",
      title: "O Gemini ao lado de outros provedores",
      text: "O Antigravity executa os agentes do Google. No FronBot, um agente Gemini trabalha no mesmo canal que agentes Claude Code, Codex ou Grok.",
    },
  ],
  vendor: "Google",
  officialApps: [
    {
      name: "Antigravity 2.0",
      platforms: "macOS 12+, Windows 10+, Linux, em x64 e arm64",
      note: "Um app de desktop que gerencia vários agentes locais ao mesmo tempo.",
    },
    {
      name: "Antigravity IDE",
      platforms: "macOS 12+, Windows 10+, Linux, em x64 e arm64",
      note: "Um editor com agentes integrados.",
    },
    {
      name: "Linha de comando do Antigravity",
      platforms: "macOS, Windows, Linux",
      note: "O agente de terminal, `agy`.",
    },
    {
      name: "App de desktop do Gemini",
      platforms: "macOS 15+ com Apple silicon, Windows 10+",
      note: "Chat com o Gemini. Não é um agente de programação.",
    },
  ],
  comparisons: ["claude-code-vs-antigravity", "melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe um app de desktop de agente do Gemini?",
      answer:
        "Sim. O Antigravity 2.0, do Google, é um app de desktop para agentes de programação no macOS, no Windows e no Linux. O FronBot é outro app de desktop: ele executa o Gemini como um agente de uma equipe, com agentes de outros provedores e um app no celular.",
    },
    {
      question: "Qual plano do Google o Gemini no FronBot exige?",
      answer:
        "Google AI Pro ou Ultra. O Google dá ao plano Pro limites de uso iniciais para agentes no Antigravity, que se renovam a cada cinco horas até um limite semanal. O Ultra tem cinco ou vinte vezes o uso do Pro.",
    },
    {
      question: "O FronBot usa o Gemini CLI?",
      answer:
        "Não. Em 18 de junho de 2026, o Gemini CLI deixou de atender as contas Google AI Pro, Ultra e gratuitas. O FronBot executa o Gemini pelo servidor do agente Antigravity do Google, que esses planos usam agora.",
    },
    {
      question: "O Gemini e o Claude Code podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Gemini e um agente Claude Code podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Google Antigravity", url: "https://antigravity.google/" },
    { label: "Antigravity: download", url: "https://antigravity.google/download" },
    {
      label: "Antigravity: primeiros passos com a linha de comando",
      url: "https://antigravity.google/docs/getting-started?tab=cli",
    },
    { label: "Antigravity: planos", url: "https://antigravity.google/docs/plans" },
    {
      label: "Gemini CLI: a mudança para o Antigravity",
      url: "https://github.com/google-gemini/gemini-cli/discussions/27274",
    },
    { label: "Planos Google AI", url: "https://gemini.google/us/subscriptions/?hl=en" },
    { label: "Gemini para desktop", url: "https://gemini.google/desktop/" },
  ],
  checkedAt: "2026-10-03",
};
