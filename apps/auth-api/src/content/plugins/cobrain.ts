import type { PluginGuide } from "./plugin-guide";

export const COBRAIN_PLUGIN_GUIDE: PluginGuide = {
  uses: [
    {
      title: "Começar o trabalho com um briefing",
      text: "A ferramenta start_session dá um briefing de uma unidade, como um cliente ou um projeto. Ele traz as regras, a ficha de índice, as instruções, as lições, as decisões mais recentes, as subunidades abertas e as últimas quinze alterações. A ferramenta load_context carrega uma pasta ou uma tag inteira em uma só chamada.",
    },
    {
      title: "Encontrar decisões passadas",
      text: "A ferramenta search encontra texto no seu cérebro e nos cérebros que outras pessoas compartilham com você. Nos planos Pro e Team, ela também encontra notas com o mesmo sentido em outras palavras. A ferramenta find_notes encontra uma nota pelo nome ou pelo caminho, e resolve um [[wikilink]].",
    },
    {
      title: "Salvar o que o agente aprendeu",
      text: "A ferramenta append_file adiciona texto ao fim de uma nota. A ferramenta patch_file substitui uma passagem exata. A ferramenta write_file substitui uma nota inteira, mas não troca uma nota longa por uma muito mais curta enquanto você não confirmar.",
    },
    {
      title: "Manter o cérebro em ordem",
      text: "A ferramenta create_unit cria uma unidade a partir de um modelo, com uma ficha de índice e um registro de decisões. A ferramenta move_file renomeia ou move notas e pastas. A ferramenta dream_tidy_up encontra duplicatas, registros de decisões longos e links quebrados, e ajuda o agente a corrigi-los com você.",
    },
  ],
  faq: [
    {
      question: "O servidor MCP do Cobrain precisa de uma chave de API?",
      answer:
        "Não. Você entra com a sua conta do Cobrain. O Cobrain mostra o que o FronBot pode ler e gravar antes de você aprovar, e depois concede uma autorização OAuth que expira e se renova sozinha. O FronBot guarda os tokens em armazenamento criptografado. Você pode revogar a conexão na página Conexões do Cobrain.",
    },
    {
      question: "O que um agente pode fazer no meu cérebro do Cobrain?",
      answer:
        "Um agente conectado tem as mesmas permissões que você. Ele pode ler o que você pode ler e gravar onde você pode gravar. O Cobrain registra cada alteração que uma IA faz e guarda as versões anteriores. Uma nota excluída vai para a lixeira por 30 dias, e a IA não vê a lixeira.",
    },
    {
      question: "Onde o Cobrain guarda as minhas notas?",
      answer:
        "O Cobrain criptografa o texto das notas, as versões e os anexos com uma chave para cada cérebro, mantida no AWS KMS. Os dados ficam na Irlanda. Nomes, caminhos, tags e datas continuam legíveis. O Cobrain diz que isso não é criptografia de ponta a ponta. Seus workspaces, conversas e arquivos do FronBot ficam no computador que executa o FronBot.",
    },
    {
      question: "O Cobrain tem algum custo?",
      answer:
        "O Cobrain tem um plano grátis com até 1.000 notas e sem cartão. O Pro custa US$ 9 por mês e adiciona notas ilimitadas e busca por sentido. O Team custa US$ 7 por assento por mês e dá um cérebro da empresa, separado do seu cérebro pessoal.",
    },
  ],
  sources: [
    { label: "Cobrain", url: "https://cobrain.space/" },
    { label: "Cobrain: ferramentas para a sua IA", url: "https://cobrain.space/guides/tools" },
    {
      label: "Cobrain: permissões e privacidade",
      url: "https://cobrain.space/shared-memory/permissions-and-privacy",
    },
    { label: "Cobrain: preços", url: "https://cobrain.space/pricing" },
  ],
  checkedAt: "2026-10-23",
};
