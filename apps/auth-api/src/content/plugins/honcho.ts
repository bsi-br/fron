import type { PluginGuide } from "./plugin-guide";

export const HONCHO_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Perguntar o que o Honcho sabe sobre você",
      text: "A ferramenta chat responde a uma pergunta sobre um peer com base no que o Honcho aprendeu nas conversas dele. A ferramenta workspace_chat pergunta sobre todos os peers. As duas aceitam um reasoning_level de minimal a max; o padrão é low. Use minimal para consultas rápidas e high ou max quando a profundidade importar.",
    },
    {
      title: "Registrar uma conversa",
      text: "A ferramenta create_session cria uma sessão para uma conversa, e create_peer cria um peer: qualquer participante, humano ou IA. A ferramenta add_peers_to_session adiciona peers e define quais deles o Honcho observa. A ferramenta add_messages_to_session registra os dois lados de cada troca.",
    },
    {
      title: "Ler a memória guardada rapidamente",
      text: "As ferramentas search, get_representation, get_peer_context e list_conclusions leem o que o Honcho já tem, sem novo raciocínio. Elas são mais rápidas que chat quando o agente precisa apenas dos fatos guardados.",
    },
    {
      title: "Manter a memória em ordem",
      text: "A ferramenta set_peer_card define manualmente o cartão biográfico curto de um peer. A ferramenta schedule_dream inicia uma consolidação da memória em segundo plano. As ferramentas list_workspaces e create_workspace encontram ou criam o workspace que guarda a memória.",
    },
  ],
  faq: [
    {
      question: "O plugin do Honcho precisa de uma chave de API?",
      answer:
        "Não. Selecione Conectar e entre com a sua conta do Honcho no navegador. Para usar uma chave, selecione Usar uma chave de API e digite uma chave de app.honcho.dev. As chaves hospedadas começam com hch-. O FronBot envia a chave no cabeçalho Authorization e a guarda em armazenamento criptografado.",
    },
    {
      question: "Qual workspace o agente usa?",
      answer:
        "Cada ferramenta do Honcho que trabalha em um workspace aceita um workspace_id. O agente indica o workspace em cada chamada e pode usar list_workspaces para encontrá-lo. Para manter um só workspace, diga o nome dele ao agente, por exemplo nas instruções.",
    },
    {
      question: "Como o Honcho é diferente da memória de um agente do FronBot?",
      answer:
        "Cada agente do FronBot tem a sua própria memória, que fica no computador que executa o FronBot. O Honcho é uma memória que outras ferramentas de IA conectadas à mesma conta podem compartilhar. Seus workspaces, conversas e arquivos do FronBot ficam no computador que executa o FronBot. Só as mensagens e perguntas que um agente envia às ferramentas do Honcho vão para o Honcho.",
    },
    {
      question: "Posso executar o Honcho no meu próprio computador?",
      answer:
        "Sim, mas não por esta listagem, que se conecta ao servidor hospedado. O Honcho pode rodar localmente com Docker. O servidor MCP dele é o pacote mcp do repositório do Honcho, apontado para a sua própria instância com HONCHO_API_URL. Por HTTP, ele usa a porta 3000 e serve o MCP em /mcp. Adicione-o nas configurações de servidores MCP.",
    },
  ],
  sources: [
    { label: "Honcho", url: "https://honcho.dev/" },
    { label: "Honcho: MCP integration", url: "https://honcho.dev/docs/v3/guides/integrations/mcp" },
    {
      label: "Honcho: MCP server instructions",
      url: "https://github.com/plastic-labs/honcho/blob/main/mcp/instructions.md",
    },
  ],
  checkedAt: "2026-11-10",
};
