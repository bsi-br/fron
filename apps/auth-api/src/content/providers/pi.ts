import type { ProviderPage } from "./provider-page";

const REPO = "https://github.com/earendil-works/pi";

export const PI_PROVIDER: ProviderPage = {
  provider: "pi",
  name: "Pi",
  answer:
    "O FronBot executa o Pi como um agente de uma equipe, no macOS, no Windows ou no Linux, com os provedores nos quais você entra no Pi. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Pi, e o FronBot baixa e fixa uma cópia própria do Pi. Para entrar, execute `/login` no Pi no computador que executa o FronBot, conecte uma assinatura ou uma chave de API e feche o Pi. Logo depois, o FronBot mostra o Pi como conectado.",
  adds: [
    {
      icon: "cpu",
      title: "Os modelos nos quais você entra",
      text: "Um agente Pi usa os modelos que o Pi lista para os provedores que você conectou com /login.",
    },
    {
      icon: "contact",
      title: "Oriente-o enquanto ele trabalha",
      text: "Envie uma mensagem enquanto um agente Pi trabalha, e a mensagem muda o rumo do turno atual.",
    },
  ],
  vendor: "Earendil",
  officialApps: [
    {
      name: "Pi no terminal",
      platforms: "macOS, Linux, Windows. No Windows nativo, usa o Git Bash",
      note: "O agente de terminal.",
    },
    {
      name: "Pi SDK",
      platforms: "TypeScript",
      note: "O Pi no seu próprio programa.",
    },
  ],
  comparisons: ["melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Existe uma interface gráfica para o Pi?",
      answer:
        "O Pi não tem app oficial de desktop nem web: ele funciona no terminal. O FronBot é um app de desktop que executa o Pi como um agente de uma equipe, com agentes de outros provedores e um app no celular.",
    },
    {
      question: "Como entro no Pi pelo FronBot?",
      answer:
        "Execute /login no Pi no computador que executa o FronBot e conecte uma assinatura ou uma chave de API. Depois feche o Pi, e o FronBot mostra o Pi como conectado.",
    },
    {
      question: "O Pi é grátis?",
      answer:
        "O Pi é código aberto sob a licença MIT, e o FronBot o baixa para você. Você paga aos provedores nos quais entra.",
    },
    {
      question: "O Pi executa os modelos Mercury da Inception?",
      answer:
        "Sim. No FronBot, a Inception roda na cópia do Pi que o FronBot baixa, com uma chave de API da Inception que o FronBot guarda criptografada. As configurações do próprio Pi não mudam.",
    },
  ],
  sources: [
    { label: "Pi", url: "https://pi.dev" },
    { label: "Documentação do Pi", url: "https://pi.dev/docs/latest" },
    { label: "Pi no GitHub", url: REPO },
    { label: "Pi no Windows", url: `${REPO}/blob/main/packages/coding-agent/docs/windows.md` },
    { label: "Earendil: Pi 1.0", url: "https://earendil.com/posts/pi-1-0/" },
  ],
  checkedAt: "2026-10-24",
};
