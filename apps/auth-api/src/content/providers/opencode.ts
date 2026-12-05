import type { ProviderPage } from "./provider-page";

const DOCS = "https://opencode.ai/docs";

export const OPENCODE_PROVIDER: ProviderPage = {
  provider: "opencode",
  name: "OpenCode",
  answer:
    "O FronBot executa o OpenCode como um agente de uma equipe, no macOS, no Windows ou no Linux, com os modelos gratuitos dele e sem conta. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha OpenCode, e o FronBot baixa e fixa uma cópia própria do OpenCode, ou usa a que você instalou. Os modelos gratuitos não exigem login. Para ter mais modelos, adicione uma chave do OpenCode Go.",
  adds: [
    {
      icon: "heart",
      title: "Grátis para começar",
      text: "Os modelos gratuitos do OpenCode não exigem conta nem chave, então um agente novo funciona assim que o OpenCode é baixado.",
    },
    {
      icon: "cpu",
      title: "Seus próprios modelos",
      text: "O FronBot também executa o OpenCode em qualquer servidor compatível com a OpenAI, como o Ollama ou o LM Studio no seu computador.",
    },
  ],
  vendor: "OpenCode",
  officialApps: [
    {
      name: "OpenCode no terminal",
      platforms: "macOS, Linux, Windows. O WSL é recomendado no Windows",
      note: "O agente de terminal. Ele também fala o Agent Client Protocol.",
    },
    {
      name: "App de desktop do OpenCode",
      platforms: "macOS, Windows x64, Linux. Em beta",
      note: "O OpenCode em uma janela.",
    },
    {
      name: "OpenCode web",
      platforms: "Seu navegador",
      note: "`opencode web` inicia um servidor local e o abre no navegador.",
    },
    {
      name: "Extensões para IDE",
      platforms: "VS Code, Cursor, Zed, Windsurf, VSCodium",
      note: "O OpenCode no editor que você já usa.",
    },
  ],
  comparisons: ["melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe uma interface gráfica para o OpenCode?",
      answer:
        "Sim. O OpenCode tem um app de desktop em beta e uma interface web que roda no seu computador. O FronBot é outro app de desktop: ele executa o OpenCode como um agente de uma equipe, com agentes de outros provedores e um app no celular.",
    },
    {
      question: "O OpenCode no FronBot é grátis?",
      answer:
        "Sim, com os modelos gratuitos do OpenCode: eles não exigem conta. O OpenCode Go, a US$ 10 por mês, e o Go Plus, a US$ 40, dão uso confiável de modelos abertos de programação. Os dois são opcionais.",
    },
    {
      question: "O OpenCode precisa de WSL no Windows?",
      answer:
        "O OpenCode recomenda o WSL para o próprio app de terminal no Windows. O FronBot baixa a versão nativa do OpenCode para Windows x64 e a executa para você, sem WSL.",
    },
    {
      question: "O OpenCode pode executar um modelo no meu computador?",
      answer:
        "Sim. No FronBot, o OpenCode executa qualquer servidor compatível com a OpenAI como provedor personalizado, como o Ollama ou o LM Studio no seu computador.",
    },
  ],
  sources: [
    { label: "OpenCode: introdução", url: `${DOCS}/` },
    { label: "OpenCode: download", url: "https://opencode.ai/download" },
    { label: "OpenCode: web", url: `${DOCS}/web/` },
    { label: "OpenCode: Agent Client Protocol", url: `${DOCS}/acp/` },
    { label: "OpenCode Zen", url: `${DOCS}/zen/` },
    { label: "OpenCode Go", url: `${DOCS}/go/` },
    { label: "OpenCode no GitHub", url: "https://github.com/anomalyco/opencode" },
  ],
  checkedAt: "2026-10-03",
};
