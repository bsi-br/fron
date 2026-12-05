import type { PluginGuide } from "./plugin-guide";

export const AIRTABLE_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Encontrar registros em uma base",
      text: "A ferramenta list_bases mostra as bases que você pode acessar, com o seu nível de permissão. As ferramentas list_tables e describe_table mostram as tabelas e os campos delas. A ferramenta list_records filtra registros com uma fórmula, e search_records encontra registros que contêm um texto.",
    },
    {
      title: "Manter os registros atualizados",
      text: "A ferramenta update_records edita um ou mais registros em uma só chamada. A ferramenta create_record adiciona um novo registro a uma tabela, e delete_records remove registros. A ferramenta get_record lê um registro pelo ID, e assim o agente pode conferir uma alteração.",
    },
    {
      title: "Alterar a estrutura de uma tabela",
      text: "A ferramenta create_table adiciona uma nova tabela a uma base. A ferramenta create_field adiciona um campo a uma tabela. As ferramentas update_table e update_field alteram o nome ou a descrição de uma tabela ou de um campo. Essas ferramentas precisam do escopo schema.bases:write.",
    },
    {
      title: "Discutir um registro",
      text: "A ferramenta create_comment adiciona um comentário a um registro, ou uma resposta em thread a um comentário. A ferramenta list_comments lista os comentários de um registro, do mais novo para o mais antigo. Essas ferramentas precisam dos escopos data.recordComments:read e data.recordComments:write no seu token.",
    },
  ],
  faq: [
    {
      question: "Este servidor MCP do Airtable é oficial?",
      answer:
        "Não. A listagem executa o airtable-mcp-server, um pacote de código aberto com licença MIT, do usuário do GitHub domdomegg. Ele roda como um servidor local. O Airtable também tem o próprio servidor MCP hospedado, mas esta listagem não o usa.",
    },
    {
      question: "O plugin do Airtable precisa de uma chave de API?",
      answer:
        "Sim. Crie um token de acesso pessoal no painel de tokens do Airtable. Dê a ele os escopos schema.bases:read e data.records:read, e adicione escopos de escrita só se o agente precisar alterar dados. Digite o token na caixa de conexão do FronBot. O FronBot o entrega ao servidor local como AIRTABLE_API_KEY.",
    },
    {
      question: "O que um agente de IA pode alterar no Airtable?",
      answer:
        "O seu token define o limite. Um token de acesso pessoal só pode ler e gravar dados nas bases e nos workspaces que você adicionar a ele. Os escopos dele controlam quais endpoints da API ele pode usar. Para manter o agente somente leitura, não dê escopos de escrita ao token.",
    },
    {
      question: "Tem algum custo?",
      answer:
        "Instalar o plugin é grátis, e o pacote é de código aberto. Valem os limites da API do Airtable: 5 requisições por segundo por base, e 50 requisições por segundo para todo o tráfego de tokens de acesso pessoal de um usuário. O Airtable diz que pode alterar esses limites, e que os limites podem depender do plano.",
    },
  ],
  sources: [
    { label: "airtable-mcp-server no GitHub", url: "https://github.com/domdomegg/airtable-mcp-server" },
    {
      label: "Airtable: tokens de acesso pessoal",
      url: "https://airtable.com/developers/web/guides/personal-access-tokens",
    },
    { label: "Airtable: limites de requisições", url: "https://airtable.com/developers/web/api/rate-limits" },
    {
      label: "Airtable: visão geral do servidor MCP",
      url: "https://airtable.com/developers/agents/mcp/getting-started",
    },
  ],
  checkedAt: "2026-10-23",
};
