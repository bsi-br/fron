import type { PluginGuide } from "./plugin-guide";

export const FIGMA_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Montar uma tela a partir de um frame",
      text: "A ferramenta get_design_context obtém o contexto de design e o código de uma camada ou de uma seleção. Para uma seleção grande, a ferramenta get_metadata dá primeiro um resumo curto em XML. Depois, o agente pode pedir as partes de que precisa e escrever a tela no seu projeto.",
    },
    {
      title: "Ler os tokens de design",
      text: "A ferramenta get_variable_defs lista as variáveis e os estilos que uma seleção usa, como cores, espaçamento e tipografia. A ferramenta get_code_connect_map retorna os mapeamentos do Code Connect, e assim o agente usa os componentes de código que você já tem.",
    },
    {
      title: "Conferir o resultado visualmente",
      text: "A ferramenta get_screenshot tira uma captura de tela de uma seleção. O agente pode comparar o design com a tela que ele montou, e encontrar diferenças de layout ou de cor antes de você revisar a alteração.",
    },
    {
      title: "Usar o FigJam e o movimento",
      text: "A ferramenta get_figjam converte um diagrama do FigJam em XML, e assim um agente pode ler um fluxo ou um esboço de arquitetura. A ferramenta get_motion_context obtém dados de animação por keyframes e trechos de código de uma camada animada.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Figma precisa de uma chave de API?",
      answer:
        "Não. O FronBot conecta ao servidor MCP desktop do app desktop do Figma, no seu computador. Entre no app, abra um arquivo de design e ative o servidor MCP desktop. Mantenha o Figma aberto enquanto os agentes o usam.",
    },
    {
      question: "Qual plano do Figma o plugin exige?",
      answer:
        "O servidor desktop exige um assento Dev ou Full em um plano Professional, Education, Organization, Government ou Enterprise. O Figma limita as chamadas de ferramenta por assento e por plano. Por exemplo, um assento Dev ou Full no plano Professional tem até 200 chamadas por dia e 10 por minuto.",
    },
    {
      question: "Um agente pode editar os meus designs do Figma?",
      answer:
        "Não com este plugin. O Figma diz que o servidor desktop não aceita escrever no canvas. Escrever no canvas só funciona com o servidor remoto do Figma. A listagem do FronBot lê layout, contexto de código, variáveis e capturas de tela.",
    },
    {
      question: "O servidor MCP do Figma é oficial?",
      answer:
        "Sim. O Figma faz o servidor MCP. O servidor desktop roda localmente no app desktop do Figma. O Figma também tem um servidor remoto, que ele recomenda para a maioria dos usuários, mas esta listagem do FronBot usa o servidor desktop.",
    },
  ],
  sources: [
    { label: "Servidor MCP do Figma", url: "https://developers.figma.com/docs/figma-mcp-server/" },
    {
      label: "Servidor MCP do Figma: ferramentas e prompts",
      url: "https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/",
    },
    {
      label: "Servidor MCP do Figma: instalação do servidor desktop",
      url: "https://developers.figma.com/docs/figma-mcp-server/local-server-installation/",
    },
    {
      label: "Servidor MCP do Figma: planos, acesso e limites de requisições",
      url: "https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/",
    },
  ],
  checkedAt: "2026-10-23",
};
