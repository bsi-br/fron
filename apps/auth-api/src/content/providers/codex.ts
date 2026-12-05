import type { ProviderPage } from "./provider-page";

const DOCS = "https://learn.chatgpt.com/docs";

export const CODEX_PROVIDER: ProviderPage = {
  provider: "codex",
  name: "Codex",
  answer:
    "O FronBot executa o OpenAI Codex como um agente de uma equipe, no macOS, no Windows ou no Linux, com o plano do ChatGPT que você já paga. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha ChatGPT, e o FronBot baixa e fixa uma cópia própria do Codex, ou usa a que você instalou. Depois entre com o ChatGPT no navegador, ou com um código em um computador sem navegador.",
  adds: [
    {
      icon: "devices",
      title: "O mesmo app em todo desktop",
      text: "O FronBot executa o Codex no macOS com Apple silicon e Intel, no Windows 10 ou superior e no Linux x64 ou arm64, em qualquer distribuição que execute um AppImage.",
    },
  ],
  vendor: "OpenAI",
  officialApps: [
    {
      name: "App de desktop do ChatGPT, modo Codex",
      platforms: "macOS com Apple silicon, Windows. Linux em prévia",
      note: "O Codex com interface gráfica. Nativo no Windows, sem WSL.",
    },
    {
      name: "Linha de comando do Codex",
      platforms: "macOS, Linux, Windows",
      note: "O agente de terminal. O Windows 11 é recomendado; o Windows 10 funciona sem garantias.",
    },
    {
      name: "Extensão para IDE",
      platforms: "VS Code, Cursor, Windsurf, IDEs da JetBrains",
      note: "O Codex no editor que você já usa.",
    },
    {
      name: "Codex no ChatGPT",
      platforms: "Web e os apps do ChatGPT para celular",
      note: "Tarefas na nuvem que rodam nos servidores da OpenAI.",
    },
  ],
  comparisons: ["codex-vs-claude-code", "melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe um app de desktop do Codex para Windows e Linux?",
      answer:
        "Sim. O app de desktop do ChatGPT, da OpenAI, tem um modo Codex no Windows, e no Linux em prévia. O FronBot é outro app de desktop: ele executa o Codex no macOS, no Windows e no Linux, como um agente de uma equipe.",
    },
    {
      question: "O Codex no FronBot precisa de uma chave de API da OpenAI?",
      answer:
        "Não. Você entra com o ChatGPT, então o seu plano do ChatGPT paga pelo trabalho. A OpenAI inclui o Codex nos planos Free, Go, Plus, Pro, Business, Edu e Enterprise, com limites para cada plano.",
    },
    {
      question: "O Codex precisa de WSL no Windows?",
      answer:
        "Não. O Codex da OpenAI roda nativamente no Windows com um sandbox do Windows, e o WSL é opcional. O FronBot executa o Codex no Windows 10 ou superior, em x64.",
    },
    {
      question: "O Codex e o Claude Code podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Codex e um agente Claude Code podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Codex: o app de desktop", url: `${DOCS}/app` },
    { label: "Codex: o app para Windows", url: `${DOCS}/windows/windows-app` },
    { label: "Codex: o sandbox do Windows", url: `${DOCS}/windows/windows-sandbox` },
    { label: "Codex: o app para Linux", url: `${DOCS}/linux/linux-app` },
    { label: "Codex: linha de comando", url: `${DOCS}/codex/cli` },
    { label: "Codex: extensão para IDE", url: `${DOCS}/codex/ide` },
    { label: "Preços do Codex", url: `${DOCS}/pricing` },
  ],
  checkedAt: "2026-10-03",
};
