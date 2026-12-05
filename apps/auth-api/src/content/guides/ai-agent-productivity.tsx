import { Link } from "@tanstack/solid-router";

export function AIAgentProductivity() {
  return (
    <>
      <p>
        Você pede a um agente que prepare uma atualização para um cliente. Ele acerta quase todos os fatos, mas você
        gasta tempo explicando o formato, corrigindo o nome de um projeto e lembrando quais trabalhos ainda aguardam
        aprovação.
      </p>

      <p>
        Na semana seguinte, essas mesmas explicações podem voltar a fazer parte do trabalho. Um agente persistente do
        FronBot oferece um lugar para guardar as instruções e os arquivos do projeto para a próxima atualização. Se isso
        melhora a produtividade depende de como ele usa esse material e de quanta conferência o resultado ainda exige.
      </p>

      <h2>Uma atualização semanal para o cliente</h2>

      <p>
        Imagine que você envia toda sexta-feira uma atualização curta do projeto. O cliente quer o trabalho concluído,
        os bloqueios atuais e o próximo passo combinado. Ele prefere alguns parágrafos simples.
      </p>

      <p>
        Dê essa responsabilidade a um agente do FronBot. Peça que ele salve o formato, o resumo atual do projeto e a
        última atualização que você aceitou. Mantenha links para as anotações ou tarefas do projeto que ele deve usar
        para obter informações recentes.
      </p>

      <p>Na próxima atualização, seu pedido pode apontar para esses arquivos:</p>

      <blockquote>
        <p>
          Leia o resumo do projeto e a atualização aprovada da semana passada. Confira as anotações atuais do projeto.
          Redija a atualização desta semana no mesmo formato. Sinalize qualquer status que você não consiga confirmar e
          salve o texto como um novo arquivo datado para eu revisar.
        </p>
      </blockquote>

      <p>
        O agente tem um ponto de partida claro. Você pode usar sua revisão para conferir os fatos desta semana e ver se
        a mensagem está pronta para o cliente.
      </p>

      <h2>Faça uma correção valer na próxima vez</h2>

      <p>
        Se o agente usar o nome errado do projeto, peça que ele corrija o resumo e também o rascunho. Se o cliente
        quiser outro formato, atualize as instruções usadas nos relatórios futuros.
      </p>

      <p>
        Guarde os fatos que mudam junto com suas fontes e datas. Um prazo, um preço ou o status de um projeto pode
        precisar de nova conferência na semana seguinte. Preferências estáveis, como a redação preferida pelo cliente,
        podem ficar nas instruções ou nas memórias salvas do agente.
      </p>

      <p>
        Depois de fazer uma correção, confira o próximo resultado. Uma instrução salva só ajuda quando o agente a usa.
      </p>

      <h2>Verifique se você está trabalhando menos</h2>

      <p>
        Compare algumas atualizações parecidas. Mantenha as fontes e o padrão esperado consistentes e anote quanto tempo
        você gasta preparando o pedido, conferindo os fatos e fazendo correções.
      </p>

      <p>
        Procure diferenças concretas. Você precisou explicar o formato de novo? O agente usou o nome atual do projeto?
        Ele levou um bloqueio antigo para o rascunho desta semana depois que o problema já estava resolvido?
      </p>

      <p>
        Inclua o tempo gasto para preparar os arquivos do projeto. Se você gastar mais esforço mantendo-os do que eles
        economizam, simplifique as instruções ou escolha uma tarefa que se repita com mais frequência.
      </p>

      <p>
        Um relatório que chega rápido, mas exige muita reescrita, ainda dá trabalho. Conte o resultado que você se sente
        à vontade para compartilhar.
      </p>

      <h2>Deixe as informações atuais fáceis de encontrar</h2>

      <p>
        O FronBot mantém os arquivos do espaço de trabalho de um agente e as conversas armazenadas após
        reinicializações. Você pode voltar ao mesmo agente na próxima atualização e apontar os arquivos que importam.
      </p>

      <p>
        Salvar um projeto não significa que todos os detalhes entram em todas as respostas. Diga ao agente para ler o
        resumo atual e a última atualização aceita. Confira os fatos recentes nas anotações atuais.
      </p>

      <p>
        Se você iniciar um novo chat com o mesmo agente, dê a ele esse ponto de partida de novo. As mensagens anteriores
        podem ser recuperadas e os arquivos de trabalho continuam disponíveis, mas o novo chat não contém
        automaticamente todas as trocas anteriores.
      </p>

      <h2>Adicione um segundo agente por um motivo claro</h2>

      <p>
        Um pesquisador pode verificar um fato contestado ou reunir novidades das fontes que você indicar. Um revisor
        pode comparar o rascunho com o resumo e as anotações das fontes.
      </p>

      <p>
        Dê a esse agente os arquivos e o contexto de que ele precisa. Agentes no mesmo computador ou servidor do FronBot
        podem usar a pasta compartilhada ou enviar arquivos em uma mensagem. Um repasse não inclui automaticamente a
        conversa privada nem as memórias do primeiro agente.
      </p>

      <p>
        Deixe um agente responsável por atualizar o rascunho final. Assim você lê uma única versão e decide quais
        correções aceitar.
      </p>

      <h2>Mantenha o projeto quando trocar de modelo</h2>

      <p>
        Trocar o provedor de IA de um agente do FronBot mantém o agente e os arquivos do espaço de trabalho. A conversa
        salva dele também continua disponível. O novo provedor recebe partes selecionadas desse histórico e pode
        recuperar mais quando precisar.
      </p>

      <p>
        Peça que ele leia o resumo e o relatório atuais antes de continuar. Isso dá à próxima sessão uma tarefa clara,
        mesmo quando nem todos os detalhes do trabalho do provedor anterior foram transferidos.
      </p>

      <p>
        Comece com um trabalho recorrente, mantenha os registros simples e avalie a configuração pelo trabalho que você
        realmente consegue aproveitar.
      </p>

      <p>
        Leia mais sobre{" "}
        <Link to="/guides/$slug" params={{ slug: "espaco-de-trabalho-de-ia-vs-chat" }}>
          o que fica em um espaço de trabalho e o que fica no histórico do chat
        </Link>{" "}
        e{" "}
        <Link to="/guides/$slug" params={{ slug: "colegas-de-ia-vs-chatbots-de-ia" }}>
          quando um segundo agente pode ajudar
        </Link>
        .
      </p>
    </>
  );
}
