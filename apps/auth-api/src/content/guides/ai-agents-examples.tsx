import { Link } from "@tanstack/solid-router";

export function AIAgentsExamples() {
  return (
    <>
      <p>
        Os melhores exemplos de agentes de IA começam com uma tarefa que você já faz e terminam com um resultado que
        você pode conferir. Pode ser um resumo de pesquisa, um rascunho de e-mail, uma proposta de alteração de código
        ou uma planilha limpa. Você não precisa entregar o negócio inteiro a um agente para ele ser útil.
      </p>

      <p>
        No FronBot, você pode dar instruções a um agente, deixá-lo trabalhar com arquivos e páginas da web aprovadas e
        voltar à mesma conversa mais tarde. Você também pode passar o trabalho para outro agente quando um revisor ou
        redator separado ajudar. Os 20 exemplos abaixo são tarefas para experimentar, não estudos de caso de clientes
        nem promessas de que todo resultado estará correto.
      </p>

      <h2>Pesquisa e conhecimento</h2>

      <ol>
        <li>
          <strong>Compare fornecedores.</strong> Peça a um agente de pesquisa que leia três páginas oficiais de preços e
          salve uma tabela com preços, limites e links. Confira as datas e os termos pouco claros antes de escolher um
          plano.
        </li>
        <li>
          <strong>Acompanhe mudanças na documentação.</strong> Dê a um agente a documentação salva no mês passado e as
          páginas atuais. Peça uma lista curta de adições, remoções e instruções alteradas, com links que você possa
          abrir.
        </li>
        <li>
          <strong>Prepare-se para uma reunião.</strong> Forneça a pauta e suas anotações. Peça ao agente um resumo de
          uma página com as perguntas em aberto. Verifique se ele identifica palpites como palpites.
        </li>
        <li>
          <strong>Responda a uma pergunta com base em arquivos aprovados.</strong> Dê ao agente uma política ou um guia
          de produto e peça que ele indique o trecho por trás de cada resposta. Se os arquivos discordarem, o resultado
          deve mostrar o conflito.
        </li>
        <li>
          <strong>Monte um resumo de fontes.</strong> Peça ao agente que reúna afirmações, datas e links de fontes sobre
          um tema. Um redator pode então usar o resumo salvo sem depender de um resumo sem comprovação.
        </li>
      </ol>

      <h2>Conteúdo e marketing</h2>

      <ol start={6}>
        <li>
          <strong>Crie um briefing de conteúdo.</strong> Informe o público, o tema e a lista de palavras-chave aprovada.
          Peça um esboço, as perguntas dos leitores e um plano de fontes. Não deixe o agente inventar números de volume
          de busca.
        </li>
        <li>
          <strong>Atualize um artigo antigo.</strong> Dê ao agente o artigo e as notas de versão atuais. Peça que ele
          proponha apenas os parágrafos que precisam de atualização e liste os fatos que você deve conferir.
        </li>
        <li>
          <strong>Transforme um artigo aprovado em outros rascunhos.</strong> Peça uma introdução para a newsletter e
          dois posts para redes sociais. Leia antes de publicar; versões curtas podem perder uma ressalva importante.
        </li>
        <li>
          <strong>Confira a linguagem da marca.</strong> Salve seu guia de estilo no espaço de trabalho do agente. Peça
          que ele sinalize termos que não seguem o guia e sugira edições exatas, não uma nota vaga.
        </li>
        <li>
          <strong>Resuma uma exportação de campanha.</strong> Dê ao agente um arquivo CSV aprovado e defina as métricas
          de que você precisa. Peça um relatório curto com os cálculos e depois compare os totais dele com o arquivo.
        </li>
      </ol>

      <h2>Software e produto</h2>

      <ol start={11}>
        <li>
          <strong>Investigue um bug.</strong> Dê a um agente de programação a issue e o acesso ao repositório relevante.
          Peça que ele reproduza o problema e salve suas conclusões antes de alterar o código.
        </li>
        <li>
          <strong>Revise uma proposta de alteração de código.</strong> Peça a outro agente que inspecione um pull
          request e relate problemas específicos, com a localização nos arquivos e um cenário de falha. Uma pessoa ainda
          decide quais comentários são válidos.
        </li>
        <li>
          <strong>Atualize as instruções após uma alteração de código.</strong> Peça ao agente que compare uma alteração
          já integrada com a documentação de instalação e proponha um patch de documentação. Execute você mesmo as
          etapas alteradas antes de publicá-las.
        </li>
        <li>
          <strong>Redija notas de versão.</strong> Dê ao agente as alterações integradas e o seu estilo de escrita. Peça
          notas que separem o que já foi lançado do que ainda está planejado.
        </li>
        <li>
          <strong>Planeje a atualização de uma dependência.</strong> Peça ao agente que leia o guia oficial de migração,
          encontre o código afetado e liste os testes prováveis. Revise o plano antes que ele instale ou altere qualquer
          coisa.
        </li>
      </ol>

      <h2>Operações do dia a dia</h2>

      <ol start={16}>
        <li>
          <strong>Redija uma resposta de suporte.</strong> Forneça a pergunta do cliente e o material de ajuda aprovado.
          Peça um rascunho de resposta com os dados de conta que faltam claramente marcados. Um responsável pelo suporte
          confere antes de enviar.
        </li>
        <li>
          <strong>Encontre possíveis contatos duplicados.</strong> Dê ao agente uma exportação do CRM, não acesso de
          escrita ao CRM em uso. Peça uma lista de IDs de registros que podem coincidir e o motivo de cada sugestão.
          Você decide quais registros mesclar.
        </li>
        <li>
          <strong>Escreva uma atualização semanal do projeto.</strong> Forneça exportações de issues e documentos. Peça
          ao agente que separe o trabalho concluído, o trabalho em aberto e os itens que ele não conseguiu verificar.
        </li>
        <li>
          <strong>Confira um arquivo de dados.</strong> Peça ao agente que encontre valores ausentes, linhas duplicadas
          e datas em formato errado. Guarde o arquivo original e revise a cópia limpa proposta.
        </li>
        <li>
          <strong>Relate mudanças incomuns.</strong> Dê ao agente os números desta semana e uma referência aceita. Peça
          que ele mostre as maiores diferenças e diga “sem mudança significativa” quando esse for o resultado honesto.
        </li>
      </ol>

      <h2>Qual exemplo você deve experimentar primeiro?</h2>

      <p>
        Escolha uma tarefa cuja resposta você consiga conferir em alguns minutos. Pesquisa de fornecedores, atualização
        de um artigo ou um relatório a partir de uma exportação pequena são bons começos. Dê ao agente do FronBot a
        entrada, o resultado que você quer, as fontes que ele pode usar e as ações que ele deve deixar para você. Peça
        que ele salve um arquivo e marque tudo o que não conseguir confirmar.
      </p>

      <p>
        Comece com um agente. Se mais tarde precisar de uma segunda opinião, outro agente do FronBot pode revisar o
        arquivo salvo ou assumir uma tarefa de redação separada. A sua revisão continua sendo a etapa final para fatos
        importantes, mensagens, alterações de código e publicações.
      </p>

      <p>
        Se você ainda não criou um agente, comece com{" "}
        <Link to="/guides/$slug" params={{ slug: "bsibot-101" }}>
          Como usar o FronBot
        </Link>
        .
      </p>

      <h2>Perguntas frequentes</h2>

      <h3>Preciso de 20 agentes para essas tarefas?</h3>
      <p>
        Não. Um agente pode cuidar de várias tarefas relacionadas. Adicione um especialista quando o papel dele
        facilitar a conferência do trabalho.
      </p>

      <h3>Um agente pode fazer tudo isso sem a minha revisão?</h3>
      <p>
        Ele pode executar muitas etapas, mas resultados importantes ainda exigem que uma pessoa confira os fatos e
        aprove ações como enviar, integrar ou publicar.
      </p>

      <h3>Como saber se uma tarefa ajudou?</h3>
      <p>
        Veja o resultado aceito, quanto você precisou corrigir e se o agente mostrou suas fontes e incertezas. Um longo
        registro de atividade não é o mesmo que trabalho útil.
      </p>
    </>
  );
}
