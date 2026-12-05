import type { PluginGuide } from "./plugin-guide";

export const PAPER_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Transformar um frame em código",
      text: "Selecione um frame no Paper e o agente o examina com ferramentas do Paper somente de leitura. O Paper é construído sobre HTML e CSS, então o agente pode traduzir o design em componentes para o seu código. O Paper mostra um retorno visual enquanto o agente examina o frame.",
    },
    {
      title: "Criar layouts no Paper",
      text: "O servidor MCP do Paper também pode escrever no arquivo aberto. O agente pode gerar um layout, criar tokens de cor e uma paleta, ou adicionar breakpoints responsivos a partir dos frames que você selecionou. Revise cada escrita antes de aprovar, pois ela altera o arquivo.",
    },
    {
      title: "Trazer um design system do Figma",
      text: "Com o servidor MCP do Figma também conectado, o agente pode ler as cores e os estilos de texto do arquivo aberto do Figma. Depois ele cria no Paper uma folha de amostras do design system que combina com o arquivo do Figma. Antes, selecione um elemento do Figma que tenha uma variável ou um estilo.",
    },
    {
      title: "Preencher um design com conteúdo real",
      text: "O agente pode trazer conteúdo real para um design a partir de outro servidor MCP, como o Notion. Por exemplo, selecione um frame de depoimento no Paper. Depois peça ao agente que o sincronize com as entradas de um banco de dados do Notion. O FronBot também lista um plugin do Notion.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Paper precisa de uma chave de API?",
      answer:
        "Não. O Paper Desktop inicia o servidor MCP em segundo plano e instala a CLI do Paper. O FronBot inicia essa CLI como um relay local para o arquivo aberto. Instale o Paper Desktop, abra-o uma vez e abra um arquivo antes de começar.",
    },
    {
      question: "Qual arquivo do Paper o agente altera?",
      answer:
        "O servidor MCP do Paper trabalha no arquivo que está aberto no Paper Desktop. Se as mudanças não aparecerem, confirme que o arquivo correto está aberto. Para conferir, peça ao agente que chame a ferramenta get_basic_info, que mostra o arquivo que ele enxerga.",
    },
    {
      question: "O Paper tem algum custo?",
      answer:
        "O Paper tem um plano Free de US$ 0 com 100 chamadas de ferramentas MCP por semana. O plano Pro custa US$ 16 por editor por mês no pagamento anual e dá 1 milhão de chamadas de ferramentas MCP por semana. Cada leitura e cada escrita é uma chamada de ferramenta.",
    },
    {
      question: "O agente diz que não tem ferramentas do Paper. O que eu faço?",
      answer:
        "O Paper diz que sessões longas do agente são a causa mais comum de problemas. Inicie uma nova conversa para criar uma nova conexão MCP. Confirme também que o Paper Desktop está aberto com um arquivo.",
    },
  ],
  sources: [
    { label: "Paper: MCP server", url: "https://paper.design/docs/mcp" },
    { label: "Paper: support", url: "https://paper.design/docs/support" },
    { label: "Paper pricing", url: "https://paper.design/pricing" },
  ],
  checkedAt: "2026-10-23",
};
