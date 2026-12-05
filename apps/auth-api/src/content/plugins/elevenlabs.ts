import type { PluginGuide } from "./plugin-guide";

export const ELEVENLABS_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Transformar texto em fala",
      text: "O agente gera fala a partir de texto com uma voz da ElevenLabs. O áudio volta como um link de download de curta duração.",
    },
    {
      title: "Criar e alterar agentes de voz",
      text: "O agente cria, atualiza, compara e duplica agentes de voz da ElevenLabs, e altera o prompt de sistema, a voz, o idioma e a primeira mensagem deles. Uma alteração feita pelo servidor MCP é publicada na hora; ela não vai para um rascunho.",
    },
    {
      title: "Revisar conversas e testes",
      text: "O agente lê conversas e transcrições dos seus agentes de voz, e cria, executa e revisa os testes deles.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP da ElevenLabs é oficial?",
      answer:
        "Sim. A ElevenLabs hospeda o servidor MCP em api.elevenlabs.io/v1/mcp. A ElevenLabs descontinuou o servidor MCP local e arquivou o repositório dele.",
    },
    {
      question: "O plugin da ElevenLabs precisa de uma chave de API?",
      answer:
        "Não. Você entra na sua própria conta da ElevenLabs no navegador e autoriza o acesso. O FronBot guarda os tokens em armazenamento criptografado e adiciona o cabeçalho Authorization. O agente não vê a sua senha.",
    },
    {
      question: "Tem algum custo?",
      answer: "Instalar o plugin é grátis. A fala e as outras gerações usam créditos da sua conta da ElevenLabs.",
    },
    {
      question: "O que a ElevenLabs recebe?",
      answer:
        "A ElevenLabs recebe o texto e as solicitações que o agente envia a ela. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
  ],
  sources: [
    {
      label: "ElevenLabs: servidor MCP hospedado",
      url: "https://elevenlabs.io/docs/eleven-agents/operate/hosted-mcp",
    },
    {
      label: "ElevenLabs: changelog, servidor MCP local descontinuado",
      url: "https://elevenlabs.io/docs/changelog/2026/8/22",
    },
  ],
  checkedAt: "2026-11-06",
};
