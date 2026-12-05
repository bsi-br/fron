import type { ProviderPage } from "./provider-page";

const DOCS = "https://docs.inceptionlabs.ai/get-started";

export const INCEPTION_PROVIDER: ProviderPage = {
  provider: "inception",
  name: "Inception",
  answer:
    "O FronBot executa os modelos Mercury, da Inception, como um agente de uma equipe, no macOS, no Windows ou no Linux, com uma chave de API da Inception. Você ganha canais compartilhados com agentes de outros provedores.",
  connect:
    "Baixe primeiro o Pi no FronBot: o Mercury roda na cópia do Pi do FronBot. Depois selecione Conectar na linha da Inception e cole uma chave de API da Inception. O FronBot guarda a chave criptografada e não altera as configurações do próprio Pi.",
  adds: [
    {
      icon: "cpu",
      title: "Três modelos Mercury",
      text: "Escolha o Mercury 3, com contexto de 1 milhão de tokens, ou o Mercury 2.5 ou o Mercury 2.",
    },
    {
      icon: "lock",
      title: "Sua chave fica no FronBot",
      text: "O FronBot guarda a chave de API da Inception no seu armazenamento criptografado, não nos arquivos de configuração do Pi.",
    },
  ],
  vendor: "Inception",
  officialApps: [
    {
      name: "Mercury Chat",
      platforms: "Seu navegador",
      note: "Um chat com os modelos Mercury.",
    },
    {
      name: "Inception API Platform",
      platforms: "Seu navegador e qualquer cliente compatível com a OpenAI",
      note: "Chaves de API e uso dos modelos Mercury.",
    },
  ],
  comparisons: ["melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "O que é o Mercury?",
      answer:
        "O Mercury é a família de modelos de linguagem de difusão da Inception. Eles geram tokens em paralelo, a mais de 1.000 tokens por segundo, segundo a Inception. O Mercury 3 foi lançado em 19 de outubro de 2026, com contexto de 1 milhão de tokens.",
    },
    {
      question: "Quanto custa o Mercury?",
      answer:
        "Para cada milhão de tokens, o Mercury 3 custa US$ 0,10 de entrada e US$ 0,35 de saída, com 50% de desconto no lançamento. O Mercury 2.5 custa US$ 0,20 e US$ 0,75, e o Mercury 2 custa US$ 0,25 e US$ 0,75. Contas novas ganham 100 milhões de tokens grátis.",
    },
    {
      question: "Por que a Inception precisa do Pi?",
      answer:
        "O FronBot executa o Mercury na própria cópia do Pi. Baixe o Pi uma vez no FronBot, e os agentes da Inception passam a usá-lo com a sua chave de API da Inception.",
    },
    {
      question: "Posso usar agentes da Inception no celular ou compartilhá-los com uma equipe?",
      answer:
        "Sim. Um agente da Inception roda no computador que tem a sua chave de API da Inception, e você o usa pelo celular ou o compartilha com a equipe como qualquer outro agente. Em um servidor, um proprietário ou administrador salva a chave nas configurações de provedores do servidor.",
    },
  ],
  sources: [
    { label: "Inception", url: "https://inceptionlabs.ai" },
    { label: "Inception: modelos e preços", url: `${DOCS}/models` },
    { label: "Inception: primeiros passos", url: `${DOCS}/get-started` },
    { label: "Inception: apresentando o Mercury 3", url: "https://www.inceptionlabs.ai/blog/introducing-mercury-3" },
  ],
  checkedAt: "2026-10-24",
};
