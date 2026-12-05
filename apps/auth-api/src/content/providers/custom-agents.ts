import type { ProviderPage } from "./provider-page";

const ACP = "https://agentclientprotocol.com/get-started";

export const CUSTOM_AGENTS_PROVIDER: ProviderPage = {
  provider: "acp",
  name: "Goose, Qwen Code ou Oh My Pi",
  answer:
    "O FronBot executa qualquer agente que fale o Agent Client Protocol como um agente de uma equipe, como o Goose, o Qwen Code ou o Oh My Pi. Você ganha canais compartilhados com agentes de outros provedores e um app no celular.",
  connect:
    "Adicione um agente personalizado e digite o comando que o inicia, ou escolha um agente que o FronBot encontra no seu computador ou no registro ACP. Verificar agente executa o comando uma vez para garantir que o agente responde. Cada agente entra com o próprio comando.",
  adds: [
    {
      icon: "puzzle",
      title: "Predefinições para agentes conhecidos",
      text: "As predefinições preenchem o comando de início do Goose, do Qwen Code e do Oh My Pi.",
    },
    {
      icon: "download",
      title: "O registro ACP",
      text: "Busque, instale, atualize e remova agentes do registro ACP no computador que executa o FronBot.",
    },
    {
      icon: "lock",
      title: "Configurações criptografadas",
      text: "O FronBot guarda criptografadas as variáveis de ambiente de cada agente, como uma chave de API.",
    },
  ],
  vendor: "seus criadores",
  officialApps: [
    {
      name: "Goose",
      platforms: "macOS, Linux, Windows",
      note: "Um agente de código aberto com app de desktop e CLI. Apache 2.0.",
    },
    {
      name: "Qwen Code",
      platforms: "Terminal",
      note: "O agente de programação da Qwen. O plano gratuito dele terminou em 2026-04-15.",
    },
    {
      name: "Oh My Pi",
      platforms: "Terminal",
      note: "Um fork do Pi. Licença MIT.",
    },
  ],
  comparisons: [],
  faq: [
    {
      question: "O que é o Agent Client Protocol?",
      answer:
        "O Agent Client Protocol (ACP) é um protocolo aberto entre apps e agentes de programação. Um agente local fala JSON-RPC pela entrada e saída padrão. Zed e JetBrains o governam.",
    },
    {
      question: "Quais agentes funcionam no FronBot?",
      answer:
        "Qualquer agente que fale ACP pela entrada e saída padrão. O FronBot tem predefinições para Goose, Qwen Code e Oh My Pi, e encontra mais agentes no registro ACP.",
    },
    {
      question: "Posso enviar uma mensagem enquanto um agente personalizado trabalha?",
      answer:
        "Sim. A mensagem espera até o fim do turno atual, e então o agente a recebe. Um agente personalizado trabalha em um turno por vez.",
    },
    {
      question: "Posso usar o GitHub Copilot?",
      answer:
        "Sim. O GitHub Copilot é um provedor integrado do FronBot, não um agente personalizado. Conecte-o em Configurações > Provedores.",
    },
  ],
  sources: [
    { label: "Agent Client Protocol: introdução", url: `${ACP}/introduction` },
    { label: "Agent Client Protocol: agentes", url: `${ACP}/agents` },
    { label: "Agent Client Protocol: registro", url: `${ACP}/registry` },
    { label: "Agent Client Protocol: governança", url: "https://agentclientprotocol.com/community/governance" },
    { label: "Goose", url: "https://goose-docs.ai/" },
    { label: "Login do Qwen Code", url: "https://qwenlm.github.io/qwen-code-docs/en/users/configuration/auth/" },
    { label: "Oh My Pi no GitHub", url: "https://github.com/can1357/oh-my-pi" },
  ],
  checkedAt: "2026-10-24",
};
