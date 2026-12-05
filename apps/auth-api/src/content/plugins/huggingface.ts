import type { PluginGuide } from "./plugin-guide";

export const HUGGINGFACE_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar modelos, datasets e Spaces",
      text: "A ferramenta hub_repo_search busca modelos, datasets e Spaces no Hugging Face Hub, de um tipo ou de todos em uma só chamada. A ferramenta hf_fs também pode filtrar por tag do Hub, por exemplo para encontrar os fine-tunes ou as versões quantizadas de um modelo base.",
    },
    {
      title: "Inspecionar um repositório ou um dataset",
      text: "A ferramenta hub_repo_details obtém os detalhes de um modelo, dataset ou Space. Para um dataset, ela mostra as configs, os splits, os tamanhos e o schema, além de uma prévia das linhas. A ferramenta hf_fs lê arquivos de um repositório, como o model card.",
    },
    {
      title: "Acompanhar artigos e tendências",
      text: "A ferramenta hf_fs lista modelos, datasets, Spaces e artigos em alta, e os artigos diários mais recentes. Ela lê o texto e os metadados de um artigo pelo ID do arXiv. O agente pode dizer quais artigos novos se relacionam com a sua tarefa.",
    },
    {
      title: "Buscar na documentação",
      text: "A ferramenta hf_fs busca na documentação do Hugging Face com uma consulta em linguagem natural. Pergunte, por exemplo, como usar adaptadores LoRA com o PEFT, e o agente obtém as páginas correspondentes.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Hugging Face é oficial?",
      answer:
        "Sim. O Hugging Face hospeda o servidor MCP em huggingface.co/mcp e o documenta na documentação do Hub. O código-fonte está no repositório hf-mcp-server do Hugging Face no GitHub.",
    },
    {
      question: "O plugin do Hugging Face precisa de uma conta ou de uma chave?",
      answer:
        "Não. A listagem do FronBot se conecta sem login. O Hugging Face responde a pedidos sem token com o conjunto anônimo de ferramentas. O servidor avisa o agente de que o uso anônimo tem limites de requisições. Uma conta do Hugging Face dá limites maiores.",
    },
    {
      question: "O que o agente pode ver e alterar no Hugging Face?",
      answer:
        "O agente lê dados públicos do Hub: modelos, datasets, Spaces, coleções, artigos e documentação. As ferramentas anônimas só leem, então o agente não pode alterar nada no Hub. O Hugging Face recebe as requisições que o agente envia. Seus workspaces, conversas e arquivos ficam no computador que executa o FronBot.",
    },
    {
      question: "O agente pode criar repositórios ou executar jobs?",
      answer:
        "Não com esta listagem. O Hugging Face informa que a criação de repositórios, os Jobs, os Spaces dinâmicos e as ferramentas de sandbox exigem autenticação no Hugging Face. Você ativa essas ferramentas na sua página de configurações de MCP no Hugging Face.",
    },
  ],
  sources: [
    { label: "Hugging Face: Hugging Face MCP Server", url: "https://huggingface.co/docs/hub/agents-mcp" },
    { label: "Hugging Face: hf-mcp-server repository", url: "https://github.com/huggingface/hf-mcp-server" },
  ],
  checkedAt: "2026-10-26",
};
