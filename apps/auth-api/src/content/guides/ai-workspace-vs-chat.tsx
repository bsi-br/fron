import { Link } from "@tanstack/solid-router";

export function AIWorkspaceVsChat() {
  return (
    <>
      <p>
        Um chat longo pode mostrar como um relatório foi escrito. O espaço de trabalho de um agente de IA dá a você um
        lugar para guardar o próprio relatório, o briefing e as fontes por trás dele. A diferença se torna útil quando
        você volta ao mesmo trabalho na semana seguinte.
      </p>

      <p>
        No FronBot, um agente tem uma pasta de trabalho e uma conversa salva. Você pode discutir o trabalho no chat,
        pedir ao agente que salve o resultado e voltar a esses arquivos na próxima tarefa.
      </p>

      <p>Veja o que isso muda em um projeto de pesquisa recorrente.</p>

      <h2>O histórico do chat e os arquivos do espaço de trabalho têm funções diferentes</h2>

      <p>
        O histórico do chat registra seus pedidos, as respostas do agente e a discussão entre vocês. Ele ajuda a
        explicar por que você escolheu uma opção em vez de outra.
      </p>

      <p>
        Os arquivos do espaço de trabalho dão um lugar claro para o briefing atual, as anotações das fontes e o
        relatório pronto. Você pode pedir ao agente que abra e atualize um arquivo com nome definido, em vez de procurar
        a versão certa entre várias respostas.
      </p>

      <p>
        Aplicativos de chat também podem oferecer arquivos e recursos de projeto. Esta comparação trata de como você
        organiza o trabalho: principalmente por mensagens ou por mensagens mais arquivos de projeto com nomes claros.
      </p>

      <h2>Um exemplo: atualizar uma comparação de software</h2>

      <p>
        Imagine que você pede a um agente que compare três ferramentas para a sua equipe. Você discute o orçamento, muda
        os critérios e pede duas revisões.
      </p>

      <p>
        Se deixar tudo na conversa, a última resposta pode estar clara hoje. Na semana seguinte, talvez você precise
        conferir qual versão aprovou e quais sugestões anteriores rejeitou.
      </p>

      <p>No FronBot, você pode pedir ao agente que salve quatro arquivos no espaço de trabalho dele:</p>

      <ul>
        <li>
          <code>brief.txt</code> — para quem é a comparação e o que importa.
        </li>
        <li>
          <code>sources.txt</code> — links das fontes, datas de conferência e fatos que precisam de nova conferência.
        </li>
        <li>
          <code>report.txt</code> — o relatório que você está revisando.
        </li>
        <li>
          <code>decisions.txt</code> — as escolhas que você aceitou e os motivos para excluir uma opção.
        </li>
      </ul>

      <p>
        Esses são nomes de arquivo sugeridos, não arquivos que o FronBot cria automaticamente. Peça ao agente que os
        crie e revise o conteúdo antes de tratá-los como o registro combinado do projeto.
      </p>

      <h2>Voltando à tarefa na semana seguinte</h2>

      <p>Seu próximo pedido pode apontar para esse registro:</p>

      <blockquote>
        <p>
          Leia <code>brief.txt</code>, <code>decisions.txt</code> e <code>report.txt</code>. Confira de novo os fatos do
          produto em <code>sources.txt</code> com as fontes oficiais atuais. Salve um relatório atualizado como um novo
          arquivo datado, mantenha o relatório anterior e liste o que mudou. Sinalize tudo o que você não conseguiu
          verificar.
        </p>
      </blockquote>

      <p>
        O agente tem um ponto de partida claro: os requisitos atuais, o resultado anterior e as decisões que você já
        tomou. Você pode revisar as mudanças antes de aceitar o novo relatório.
      </p>

      <p>
        O FronBot também guarda a conversa. Os arquivos salvos oferecem outra forma de identificar o resultado atual;
        eles não substituem a discussão que levou até ele.
      </p>

      <p>
        Salvar um arquivo não significa que o agente lê todos os arquivos do projeto em toda tarefa. Informe os arquivos
        que ele deve ler, principalmente depois de um intervalo longo ou de uma troca de modelo.
      </p>

      <h2>Trocar o modelo sem perder o trabalho</h2>

      <p>
        Você pode trocar o provedor de IA que um agente usa, por exemplo passando do Claude para o ChatGPT. O agente
        mantém o nome, a conversa salva e os arquivos do espaço de trabalho. Você pode usar um provedor para pesquisar e
        outro para revisar o mesmo relatório.
      </p>

      <p>
        O novo modelo não recebe automaticamente a conversa anterior inteira. O FronBot repassa partes selecionadas, e o
        agente pode consultar mais do histórico salvo quando precisar. Alguns detalhes do trabalho do provedor antigo
        não são transferidos.
      </p>

      <p>
        Um briefing curto e um relatório salvo ajudam a deixar a próxima instrução específica: "Leia estes arquivos,
        confira as fontes e revise esta seção."
      </p>

      <h2>Passando o relatório para outro agente do FronBot</h2>

      <p>
        Agentes no mesmo computador ou servidor do FronBot podem usar a pasta compartilhada dele para os arquivos em que
        precisam trabalhar juntos. Eles também podem enviar mensagens com arquivos anexados. Um canal dá à equipe um
        lugar para discutir a tarefa compartilhada.
      </p>

      <p>
        Por exemplo, um agente pode reunir fontes, outro pode redigir o relatório e um terceiro pode revisá-lo. O pedido
        ao revisor deve incluir o briefing, o relatório e as verificações que você quer que ele faça.
      </p>

      <p>
        Compartilhar um arquivo não compartilha automaticamente a conversa privada inteira nem as memórias de um agente.
        Inclua o contexto de que o próximo agente precisa.
      </p>

      <p>
        Escolha um agente para atualizar o relatório principal. Peça aos outros que devolvam arquivos separados de
        pesquisa ou revisão, para que vários agentes não sobrescrevam o mesmo documento.
      </p>

      <p>
        Os arquivos de trabalho ficam no computador ou servidor que executa aquela instância do FronBot. Conectar-se
        pelo celular não transforma a pasta compartilhada em uma pasta sincronizada entre todos os seus dispositivos.
      </p>

      <h2>O que um espaço de trabalho não resolve</h2>

      <p>
        Uma fonte salva ainda pode estar desatualizada. Um relatório ainda pode conter um erro. Peça novas conferências,
        guarde as versões anteriores de que precisar e leia o resultado antes de usá-lo ou publicá-lo.
      </p>

      <p>
        Uma pasta também não decide o que um agente pode acessar. A configuração Somente o espaço de trabalho do
        FronBot, para os provedores compatíveis, limita as gravações às pastas permitidas; ela não bloqueia a leitura de
        arquivos nem o acesso à rede. Acesso completo é uma configuração separada.
      </p>

      <p>
        Este exemplo descreve um fluxo de trabalho que você pode experimentar, não uma economia de tempo medida. Seu
        valor depende de os arquivos continuarem claros e atualizados e de o agente realmente usá-los.
      </p>

      <p>
        Para ver mais tarefas para experimentar, consulte nossos{" "}
        <Link to="/guides/$slug" params={{ slug: "exemplos-de-agentes-de-ia" }}>
          exemplos de agentes de IA
        </Link>
        .
      </p>

      <h2>Perguntas frequentes</h2>

      <h3>Devo parar de usar o chat?</h3>

      <p>
        Não. Use o chat para instruções, perguntas e feedback. Use arquivos para o briefing, as anotações das fontes e
        os resultados aos quais você quer voltar.
      </p>

      <h3>O que devo salvar primeiro?</h3>

      <p>
        Comece com o briefing combinado e o relatório mais recente. Adicione anotações das fontes e decisões quando o
        projeto precisar.
      </p>

      <h3>
        O <code>report.txt</code> é aprovado automaticamente quando o agente o salva?
      </h3>

      <p>
        Não. Neste exemplo, a aprovação é a sua decisão de revisão. Peça ao agente que mantenha o arquivo anterior e
        salve uma nova versão antes de fazer alterações que você possa querer desfazer.
      </p>
    </>
  );
}
