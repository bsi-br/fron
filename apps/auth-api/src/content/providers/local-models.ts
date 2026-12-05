import type { ProviderPage } from "./provider-page";

export const LOCAL_MODELS_PROVIDER: ProviderPage = {
  provider: "custom",
  name: "Ollama e LM Studio",
  answer:
    "O FronBot executa um agente de programação em um modelo do Ollama ou do LM Studio, no macOS, no Windows ou no Linux. O modelo, seus arquivos e seus chats ficam no seu computador, e seus agentes trabalham em equipe, com um app no celular.",
  connect:
    "Inicie o Ollama ou o LM Studio. O FronBot olha os endereços usuais deles, 127.0.0.1:11434 e 127.0.0.1:1234, e mostra o servidor em Encontrados neste computador, na integração inicial e nas Configurações. Pressione Adicionar, e o OpenCode executa seus agentes nos modelos dele.",
  adds: [
    {
      icon: "laptop",
      title: "As solicitações ao modelo ficam no seu computador",
      text: "Com um modelo local, as solicitações vão para um servidor no seu computador, não para um provedor. Qualquer outro servidor compatível com a OpenAI também funciona.",
    },
    {
      icon: "cloud",
      title: "Modelos locais e hospedados em uma só equipe",
      text: "Dê as tarefas simples a um modelo local e as difíceis ao Claude Code ou ao Codex, no mesmo canal.",
    },
  ],
  vendor: "Ollama e LM Studio",
  officialApps: [
    {
      name: "Ollama",
      platforms: "macOS 14+, Windows 10 22H2+, Linux",
      note: "Um servidor de modelos com app de chat no macOS e no Windows. A API compatível com a OpenAI dele aceita ferramentas.",
    },
    {
      name: "LM Studio",
      platforms: "macOS 14+ com Apple silicon, Windows x64 e Arm, Linux x64 e arm64",
      note: "Um app de desktop para baixar modelos e conversar com eles, com um servidor local. Grátis em casa e no trabalho.",
    },
  ],
  comparisons: ["melhores-apps-de-agentes-de-ia"],
  faq: [
    {
      question: "Posso usar o Ollama ou o LM Studio com um agente de programação?",
      answer:
        "Sim. No FronBot, o OpenCode executa o agente no servidor compatível com a OpenAI do Ollama ou do LM Studio. Escolha um modelo que aceite chamadas de ferramentas: modelos menores e modelos não treinados para ferramentas podem enviar chamadas de ferramentas no formato errado.",
    },
    {
      question: "De quanto contexto um modelo local precisa?",
      answer:
        "De mais que o padrão. O Ollama diz que agentes e ferramentas de programação precisam de pelo menos 64.000 tokens de contexto, e o padrão dele pode ser de 4.000 tokens em uma placa de vídeo menor. Defina um valor maior no Ollama antes de começar.",
    },
    {
      question: "Um modelo local precisa de uma conta?",
      answer: "Não. O Ollama e o LM Studio não exigem conta para modelos locais.",
    },
    {
      question: "Posso usar um servidor de modelos em outro computador?",
      answer:
        "Sim. Adicione o endereço de qualquer servidor compatível com a OpenAI nas configurações do FronBot, com uma chave se o servidor exigir.",
    },
  ],
  sources: [
    { label: "Ollama: download", url: "https://ollama.com/download" },
    { label: "Ollama: macOS", url: "https://docs.ollama.com/macos" },
    { label: "Ollama: Windows", url: "https://docs.ollama.com/windows" },
    { label: "Ollama: compatibilidade com a OpenAI", url: "https://docs.ollama.com/api/openai-compatibility" },
    { label: "Ollama: tamanho do contexto", url: "https://docs.ollama.com/context-length" },
    { label: "Ollama: o novo app", url: "https://ollama.com/blog/new-app" },
    { label: "LM Studio: requisitos do sistema", url: "https://lmstudio.ai/docs/app/system-requirements" },
    { label: "LM Studio: compatibilidade com a OpenAI", url: "https://lmstudio.ai/docs/developer/openai-compat" },
    { label: "LM Studio: uso de ferramentas", url: "https://lmstudio.ai/docs/developer/openai-compat/tools" },
    { label: "LM Studio: grátis para o trabalho", url: "https://lmstudio.ai/blog/free-for-work" },
  ],
  checkedAt: "2026-10-03",
};
