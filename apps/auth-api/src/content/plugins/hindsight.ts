import type { PluginGuide } from "./plugin-guide";

export const HINDSIGHT_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Reter o que o agente aprende",
      text: "A ferramenta retain guarda fatos e eventos de uma conversa em um banco de memória, e sync_retain espera até que eles sejam guardados. O Hindsight mantém o momento e as entidades de cada memória, então uma recuperação posterior pode encontrá-las por significado, por data ou por nome.",
    },
    {
      title: "Recuperar antes de começar o trabalho",
      text: "A ferramenta recall encontra as memórias que combinam com uma pergunta. As ferramentas list_memories e get_memory leem as memórias guardadas uma a uma, e clear_memories apaga todas elas.",
    },
    {
      title: "Refletir e manter modelos mentais",
      text: "A ferramenta reflect raciocina sobre as memórias de um banco para responder a uma pergunta. As ferramentas de modelo mental, como create_mental_model, get_mental_model e refresh_mental_model, criam, leem e atualizam os modelos mentais de um banco.",
    },
    {
      title: "Manter um banco para cada projeto",
      text: "Esta listagem se conecta ao endereço de vários bancos, então o agente também recebe list_banks, create_bank e get_bank_stats. Cada ferramenta aceita um bank_id opcional, e o agente pode manter um banco para cada projeto ou pessoa.",
    },
  ],
  faq: [
    {
      question: "O plugin do Hindsight precisa de uma chave de API?",
      answer:
        "Não. Selecione Conectar e entre no Hindsight Cloud pelo navegador. Você escolhe a organização que o FronBot pode usar, e só um Owner ou um Admin da organização pode aprovar. Para usar uma chave, selecione Usar uma chave de API e digite uma chave da página Connect do Hindsight Cloud. As chaves começam com hsk_. O FronBot guarda a chave em armazenamento criptografado.",
    },
    {
      question: "Qual banco de memória o agente usa?",
      answer:
        'O agente indica um banco em cada chamada e pode usar list_banks para encontrar um. Quando o agente não indica nenhum banco, o Hindsight usa o banco "default" e o cria no primeiro uso. As memórias do "default" não aparecem em outros bancos, então diga ao agente qual banco usar, por exemplo nas instruções dele.',
    },
    {
      question: "O Hindsight Cloud tem algum custo?",
      answer:
        "O Hindsight Cloud usa um saldo de créditos pré-pagos. Retain e recall são cobrados por token. Reflect e as ferramentas de modelo mental e de página são cobrados por chamada. Memórias guardadas por mais de 30 dias têm uma cobrança de armazenamento. A página Billing do Hindsight Cloud mostra as tarifas atuais.",
    },
    {
      question: "Posso executar o Hindsight no meu próprio computador?",
      answer:
        "Sim, mas não por esta listagem, que se conecta ao Hindsight Cloud. O Hindsight é de código aberto e o servidor auto-hospedado tem as mesmas ferramentas MCP em http://localhost:8888/mcp. Ele não precisa de chave, a menos que você ative chaves de API. Adicione-o nas configurações de servidores MCP. Assim, as memórias ficam no seu computador.",
    },
  ],
  sources: [
    { label: "Hindsight", url: "https://hindsight.vectorize.io/" },
    { label: "Hindsight on PyPI", url: "https://pypi.org/project/hindsight-api/" },
    { label: "Hindsight: MCP integration", url: "https://docs.hindsight.vectorize.io/mcp" },
    { label: "Hindsight: MCP server", url: "https://hindsight.vectorize.io/developer/mcp-server" },
    { label: "Hindsight Cloud", url: "https://hindsight.vectorize.io/cloud-enterprise/hindsight-cloud" },
    { label: "Hindsight: native MCP OAuth", url: "https://hindsight.vectorize.io/blog/2026/03/30/mcp-oauth-native" },
  ],
  checkedAt: "2026-11-10",
};
