import type { ProviderPage } from "./provider-page";

const DOCS = "https://dev.meta.ai/docs";

export const MUSE_CODE_PROVIDER: ProviderPage = {
  provider: "muse",
  name: "Muse Code",
  answer:
    "O FronBot executa o Muse Code, o agente de programação da Meta, como um agente de uma equipe, no macOS, no Windows ou no Linux, com a sua conta da Meta ou uma chave de API da Meta. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Escolha Muse, e o FronBot baixa e fixa uma cópia própria do Muse Code. Entre com a sua conta da Meta no navegador, ou salve uma chave de API da Meta.",
  adds: [
    {
      icon: "cpu",
      title: "Os modelos da Meta",
      text: "Um agente Muse Code usa os modelos da Meta que o Muse Code lista, como o Muse Spark 1.3.",
    },
    {
      icon: "contact",
      title: "Oriente-o enquanto ele trabalha",
      text: "Envie uma mensagem enquanto um agente Muse Code trabalha, e a mensagem muda o rumo do turno atual.",
    },
  ],
  vendor: "Meta",
  officialApps: [
    {
      name: "Muse Code no terminal",
      platforms: "macOS, Linux, Windows",
      note: "O agente de terminal. `muse exec` o executa sem interface, e `muse serve` o executa como servidor.",
    },
    {
      name: "Muse Code SDK",
      platforms: "TypeScript. Em prévia para desenvolvedores",
      note: "O motor por trás do CLI, para o seu próprio programa.",
    },
  ],
  comparisons: ["muse"],
  faq: [
    {
      question: "O Muse Code é o mesmo que o app Muse?",
      answer:
        "Não. O Muse Code é o agente de programação da Meta para o terminal. O app Muse é o agente pessoal da Meta em um computador na nuvem. O FronBot executa o Muse Code, e a página FronBot vs Muse compara o FronBot com o app.",
    },
    {
      question: "Existe uma interface gráfica para o Muse Code?",
      answer:
        "A Meta lança o Muse Code para o terminal e como SDK, sem app de desktop. O FronBot é um app de desktop que executa o Muse Code como um agente de uma equipe, com agentes de outros provedores e um app no celular.",
    },
    {
      question: "Quanto custa o Muse Code?",
      answer:
        "Os planos da Meta custam US$ 5, US$ 15, US$ 50 e US$ 200 por mês, e cada um dá mais uso. Por padrão, um plano fica no modo Contributor: você ganha mais uso, e a Meta pode treinar com o seu conteúdo. Você também pode pagar por token com uma chave de API da Meta. Os preços podem ser diferentes na sua região.",
    },
  ],
  sources: [
    { label: "Meta: Muse Code", url: "https://dev.meta.ai/products/muse-code/" },
    { label: "Documentação do Muse Code", url: `${DOCS}/muse-code/` },
    { label: "Login do Muse Code", url: `${DOCS}/muse-code/auth` },
    { label: "Assinaturas do Muse Code", url: `${DOCS}/muse-code/subscriptions` },
    { label: "Preços e limites de uso da Meta Model API", url: `${DOCS}/pricing-rate-limits` },
    {
      label: "Meta: planos e recursos do Muse Code",
      url: "https://dev.meta.ai/resources/blog/muse-code-new-plans-and-features",
    },
  ],
  checkedAt: "2026-10-24",
};
