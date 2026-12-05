import type { ProviderPage } from "./provider-page";

const DOCS = "https://code.claude.com/docs/en";

export const CLAUDE_CODE_PROVIDER: ProviderPage = {
  provider: "claude",
  name: "Claude Code",
  answer:
    "O FronBot executa o Claude Code como um agente de uma equipe, no macOS, no Windows ou no Linux, com o plano do Claude que você já paga. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Claude, e o FronBot baixa e fixa uma cópia própria do Claude Code, ou usa a que você instalou. Depois entre com a sua conta do Claude. Se `claude` funciona no seu terminal, funciona no FronBot.",
  adds: [
    {
      icon: "laptop",
      title: "Um app de desktop completo no Linux",
      text: "O app de desktop da Anthropic está em beta no Linux, só para Ubuntu e Debian. O FronBot executa o Claude Code no Linux x64 e arm64, como AppImage.",
    },
  ],
  vendor: "Anthropic",
  officialApps: [
    {
      name: "App de desktop do Claude, aba Code",
      platforms: "macOS, Windows. Linux em beta, Ubuntu 22.04+ e Debian 12+",
      note: "O Claude Code com interface gráfica. Exige um plano pago do Claude.",
    },
    {
      name: "Linha de comando do Claude Code",
      platforms: "macOS 13+, Windows 10+, Ubuntu, Debian, Alpine",
      note: "O agente de terminal. Não é preciso WSL no Windows.",
    },
    {
      name: "Extensões para IDE",
      platforms: "VS Code e seus forks, IDEs da JetBrains",
      note: "O Claude Code no editor que você já usa.",
    },
    {
      name: "Claude Code na web",
      platforms: "Navegador e os apps do Claude para iPhone e Android",
      note: "Sessões na nuvem nos planos Pro, Max, Team e Enterprise.",
    },
  ],
  comparisons: ["codex-vs-claude-code", "cursor-vs-claude-code", "claude-code-vs-antigravity", "claude-cowork"],
  faq: [
    {
      question: "Existe uma interface gráfica para o Claude Code?",
      answer:
        "Sim. O app de desktop do Claude, da Anthropic, tem uma aba Code para macOS e Windows, e para Linux em beta. O FronBot é outro app de desktop: ele executa o Claude Code como um agente de uma equipe, com agentes de outros provedores e um app no celular.",
    },
    {
      question: "O FronBot precisa de uma chave de API da Anthropic para o Claude Code?",
      answer:
        "Não. O FronBot usa o login do Claude Code, então o seu plano Claude Pro ou Max funciona. O FronBot não copia suas credenciais. O plano gratuito do Claude não inclui o Claude Code.",
    },
    {
      question: "Posso executar o Claude Code no Linux com um app gráfico?",
      answer:
        "Sim. O app de desktop da Anthropic está em beta no Linux, para Ubuntu 22.04 ou superior e Debian 12 ou superior. O FronBot executa o Claude Code no Linux x64 e arm64 como AppImage, em qualquer distribuição que execute um AppImage.",
    },
    {
      question: "O Claude Code e o Codex podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Claude Code e um agente Codex podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Claude Code: app de desktop", url: `${DOCS}/desktop` },
    { label: "Claude Code: app de desktop no Linux", url: `${DOCS}/desktop-linux` },
    { label: "Claude Code: configuração", url: `${DOCS}/setup` },
    { label: "Claude Code: visão geral", url: `${DOCS}/overview` },
    { label: "Claude Code na web", url: `${DOCS}/claude-code-on-the-web` },
    { label: "Preços do Claude", url: "https://claude.com/pricing" },
  ],
  checkedAt: "2026-10-03",
};
