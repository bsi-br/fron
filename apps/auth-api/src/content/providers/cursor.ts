import type { ProviderPage } from "./provider-page";

const DOCS = "https://cursor.com/docs";

export const CURSOR_PROVIDER: ProviderPage = {
  provider: "cursor",
  name: "Cursor",
  answer:
    "O FronBot executa o agente do Cursor fora do editor Cursor, no macOS, no Windows ou no Linux, com o seu plano do Cursor ou uma chave de API do Cursor. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Cursor, e o FronBot baixa e fixa uma cópia própria do Cursor CLI, ou usa a que você instalou. Depois entre com o Cursor no navegador, ou defina `CURSOR_API_KEY`.",
  adds: [
    {
      icon: "laptop",
      title: "O agente do Cursor sem o editor",
      text: "O Cursor CLI roda no terminal. O FronBot dá a ele um app de desktop com conversas e arquivos, para você usar os modelos do Cursor sem o editor aberto.",
    },
  ],
  vendor: "Cursor",
  officialApps: [
    {
      name: "Editor Cursor",
      platforms: "macOS, Windows, Linux, em x64 e arm64",
      note: "Um editor criado a partir do VS Code, com agentes integrados.",
    },
    {
      name: "Cursor CLI",
      platforms: "macOS, Linux, Windows, WSL",
      note: "O agente no terminal, como `agent`. Ele também fala o Agent Client Protocol.",
    },
  ],
  comparisons: ["cursor-vs-claude-code", "melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe uma interface gráfica para o Cursor CLI?",
      answer:
        "O editor Cursor é o app gráfico do próprio Cursor. O Cursor CLI também roda em editores que falam o Agent Client Protocol, como o Zed e as IDEs da JetBrains. O FronBot é um app de desktop que o executa como um agente de uma equipe.",
    },
    {
      question: "Qual plano do Cursor o FronBot exige?",
      answer:
        "O seu plano do Cursor, ou uma chave de API do Cursor, obtida no painel do Cursor. O Hobby é gratuito; o Pro custa US$ 20 por mês, o Pro Plus US$ 60 e o Ultra US$ 200. O uso além do plano é cobrado pelos preços da API.",
    },
    {
      question: "Preciso do editor Cursor para usar o Cursor no FronBot?",
      answer:
        "Não. O FronBot executa o Cursor CLI, que é um programa separado. O editor não precisa estar instalado nem aberto.",
    },
    {
      question: "O Cursor e o Claude Code podem trabalhar juntos no FronBot?",
      answer:
        "Sim. Cada agente tem o próprio provedor. Um agente Cursor e um agente Claude Code podem trabalhar no mesmo canal e passar tarefas um ao outro.",
    },
  ],
  sources: [
    { label: "Cursor: download", url: "https://cursor.com/download" },
    { label: "Cursor CLI: instalação", url: `${DOCS}/cli/installation` },
    { label: "Cursor CLI: Agent Client Protocol", url: `${DOCS}/cli/acp` },
    { label: "Cursor CLI: autenticação", url: `${DOCS}/cli/reference/authentication` },
    { label: "Cursor: planos e uso", url: `${DOCS}/account/pricing` },
    { label: "Preços do Cursor", url: "https://cursor.com/pricing" },
  ],
  checkedAt: "2026-10-03",
};
