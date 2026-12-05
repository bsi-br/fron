import { Link } from "@tanstack/solid-router";

export function AgenticAIDefinition() {
  return (
    <>
      <p>
        IA agêntica é uma IA que consegue trabalhar em direção a um objetivo ao longo de várias etapas. Ela pode usar
        uma ferramenta, olhar o resultado e decidir o que fazer em seguida. Um chatbot costuma ser diferente: você faz
        uma pergunta, recebe uma resposta e decide sozinho qual será a próxima pergunta.
      </p>
      <p>
        A forma mais fácil de ver a diferença é comparar uma conversa avulsa com um agente de IA no FronBot. No FronBot,
        você cria um agente com nome, dá instruções a ele e atribui trabalhos que podem envolver um navegador, arquivos
        ou outro agente.
      </p>

      <h2>O mesmo pedido, duas formas de trabalhar</h2>
      <p>Imagine que você precisa de um artigo curto sobre a última atualização do seu produto.</p>
      <p>
        Em uma conversa típica com um chatbot, você cola alguns links e pede um resumo. Depois pede que ele transforme o
        resumo em um rascunho. Se uma afirmação parece duvidosa, você faz outra pergunta, encontra a fonte e leva o
        texto para o seu documento. Na semana seguinte, talvez precise explicar o trabalho de novo.
      </p>
      <p>
        No FronBot, você pode dar a um agente de pesquisa uma tarefa clara: “Leia estas notas de versão, confira cada
        afirmação importante na fonte e salve um resumo curto com links. Sinalize tudo o que você não conseguir
        confirmar.” O agente pode abrir páginas no navegador integrado do FronBot e trabalhar com arquivos. Depois você
        pode passar o resumo para um agente de redação ou pedir que o mesmo agente escreva o artigo.
      </p>
      <p>
        Você ainda lê o resultado e decide se ele está pronto para publicar. A diferença é que o agente pode executar
        mais das etapas entre o seu pedido e essa revisão.
      </p>

      <h2>O que torna o agente do FronBot útil?</h2>
      <p>
        <strong>Ele mantém um lugar para o trabalho contínuo.</strong> Cada agente do FronBot tem suas próprias
        instruções, conversa e espaço de trabalho. Se você voltar a uma tarefa mais tarde, a conversa e os arquivos
        continuam no computador que executa o FronBot. Você não precisa recriar o mesmo agente toda vez.
      </p>
      <p>
        <strong>Ele pode deixar uma entrega concreta.</strong> Uma resposta no chat pode ajudar, mas um resumo ou
        rascunho salvo é mais fácil de revisar, editar e repassar. Um agente do FronBot pode usar arquivos e um
        navegador integrado como parte do trabalho.
      </p>
      <p>
        <strong>Ele pode trabalhar com outro agente.</strong> Um agente de pesquisa pode compartilhar suas anotações com
        um agente de redação. Um revisor pode conferir o rascunho antes que ele chegue a você. O FronBot oferece
        mensagens, compartilhamento de arquivos e repasse de tarefas entre agentes. Comece com um agente e adicione
        outro quando os papéis forem realmente diferentes.
      </p>
      <p>
        <strong>Você pode escolher o serviço de IA.</strong> O FronBot pode executar agentes com provedores como Codex,
        Claude Code, Gemini e Grok. O FronBot organiza o trabalho; o serviço de IA conectado ajuda o agente a
        realizá-lo.
      </p>
      <p>
        Essas são vantagens práticas para um trabalho repetido e de várias etapas. Elas não fazem todas as respostas do
        agente estarem corretas. Uma fonte ausente deve ser marcada como ausente, e não transformada em uma frase
        confiante.
      </p>

      <h2>Um chatbot é sempre menos capaz?</h2>
      <p>
        Não. “Chatbot” descreve como você conversa com um produto. Alguns chatbots também navegam, usam ferramentas,
        guardam informações ou executam agentes. A comparação útil é entre uma conversa simples e avulsa e um agente a
        quem você pode dar um trabalho contínuo.
      </p>
      <p>
        Para uma definição rápida, uma ideia inicial ou uma reescrita curta, o chat pode bastar. Para pesquisar,
        redigir, conferir fontes e repassar trabalho entre pessoas ou agentes, o FronBot dá ao trabalho um lugar para
        continuar. Para uma introdução mais ampla, leia{" "}
        <Link to="/guides/$slug" params={{ slug: "o-que-sao-agentes-de-ia" }}>
          O que são agentes de IA?
        </Link>
      </p>

      <h2>Comece com uma tarefa pequena</h2>
      <p>
        Crie um agente do FronBot para um trabalho específico. Por exemplo: “Confira estas três páginas aprovadas e
        salve um resumo de uma página com links. Avise quando algum fato não puder ser verificado. Não publique nada.”
        Leia o resumo, confira as fontes e ajuste as instruções antes de dar ao agente uma tarefa maior.
      </p>
      <p>
        Os agentes do FronBot podem ler e alterar arquivos e usar a rede. Por isso, dê a eles tarefas em que você confia
        e revise os resultados importantes. O provedor de IA que você conecta pode receber os prompts enviados a ele,
        embora o FronBot mantenha o espaço de trabalho e os arquivos no computador que executa o aplicativo.
      </p>

      <h2>Perguntas frequentes</h2>
      <h3>O que é um agente de IA no FronBot?</h3>
      <p>
        Um colega de IA salvo, com instruções e um lugar próprio para conversas e arquivos. Você pode dar uma tarefa a
        ele e revisar o que ele produz.
      </p>
      <h3>IA agêntica significa publicar sem aprovação?</h3>
      <p>
        Não. O agente pode fazer trabalho entre as etapas, e você decide se um rascunho está pronto para publicação.
      </p>
      <h3>Preciso de vários agentes?</h3>
      <p>
        Não. Um agente pode pesquisar e redigir. Adicione um segundo quando um papel separado de revisão ou redação
        deixar o resultado mais fácil de gerenciar.
      </p>
    </>
  );
}
