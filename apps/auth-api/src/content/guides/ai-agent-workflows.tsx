import { Link } from "@tanstack/solid-router";

export function AIAgentWorkflows() {
  return (
    <>
      <p>
        Seu produto recebe uma atualização. Agora alguém precisa conferir o que mudou, atualizar o guia de ajuda,
        preparar uma mensagem para os clientes e revisar tudo antes de publicar.
      </p>

      <p>
        No FronBot, você pode montar uma pequena equipe de agentes para ajudar com esses trabalhos. Um confere os fatos,
        outro escreve e um terceiro revisa o resultado. Você pode continuar usando essa equipe em novas tarefas e pedir
        que ela reaproveite a pesquisa que você já aprovou.
      </p>

      <p>
        Os doze fluxos de trabalho de agentes de IA abaixo mostram como isso pode ser no dia a dia. Aqui, um fluxo de
        trabalho é simplesmente um conjunto de etapas que você pode reutilizar em uma tarefa semelhante.
      </p>

      <h2>Monte sua equipe</h2>

      <h3>Dê um trabalho a cada agente</h3>

      <p>
        Uma configuração possível usa quatro agentes, todos no mesmo computador ou servidor do FronBot. Escolha um nome
        para cada um e descreva o trabalho dele nas instruções:
      </p>

      <ul>
        <li>
          <strong>Coordenador</strong> recebe seu pedido, entrega a cada agente a sua tarefa e traz o trabalho pronto de
          volta para você.
        </li>
        <li>
          <strong>Pesquisador</strong> confere as fontes que você fornece, salva fatos úteis com links e aponta tudo o
          que não consegue confirmar.
        </li>
        <li>
          <strong>Redator</strong> transforma seu pedido e a pesquisa em um rascunho e depois faz as alterações que você
          aprovar.
        </li>
        <li>
          <strong>Revisor</strong> confere o rascunho com o seu pedido e as fontes e depois lista correções ou
          perguntas.
        </li>
      </ul>

      <p>
        Esses nomes são sugestões para agentes que você mesmo cria. Você pode começar com um agente em uma tarefa
        simples e adicionar os outros quando precisar dividir o trabalho.
      </p>

      <p>
        Para tarefas de programação, você também pode adicionar um <strong>Engenheiro</strong> com acesso ao seu código
        e às ferramentas de que ele precisa. Os outros agentes podem ajudar a explicar as mudanças e atualizar os
        documentos.
      </p>

      <h3>Reúna todos em um canal</h3>

      <p>
        Crie um canal de projeto: uma conversa em que você e seus agentes trabalham juntos. Adicione seus agentes e
        depois escolha <strong>Tornar líder do canal</strong> para o Coordenador nas configurações de membros do canal.
      </p>

      <p>
        Quando quiser que o Coordenador gerencie uma tarefa inteira, chame-o pelo nome e peça que ele atribua aos outros
        agentes as respectivas partes. Definir um líder do canal, por si só, não diz a ele quais trabalhos atribuir.
      </p>

      <h3>Mantenha os arquivos do projeto juntos</h3>

      <p>
        Peça ao Coordenador que crie uma pasta de projeto na pasta compartilhada do FronBot naquele computador ou
        servidor. Use-a para a descrição da tarefa, a pesquisa, o rascunho e as anotações da revisão.
      </p>

      <p>
        Ao atribuir trabalho, peça ao Coordenador que diga a cada agente onde fica essa pasta e quais arquivos usar. Os
        agentes têm chats e memórias privados e separados, então explique o que o próximo agente precisa saber.
      </p>

      <p>
        Deixe o Redator atualizar o rascunho principal. Peça ao Revisor que coloque seus comentários em um arquivo
        separado, para você distinguir o rascunho da revisão.
      </p>

      <h3>Experimente uma tarefa completa</h3>

      <p>Envie um pedido como este no canal:</p>

      <blockquote>
        <p>
          @Coordenador, ajude-me a atualizar nosso guia de integração usando as notas de versão oficiais. Peça ao
          Pesquisador que confira o que mudou, ao Redator que atualize o guia e ao Revisor que confira o rascunho com as
          fontes. Dê a cada agente a pasta compartilhada do projeto e os arquivos de que ele precisa. Se o Revisor
          encontrar erros, peça ao Redator que os corrija. Envie-me o rascunho revisado e as perguntas sem resposta
          antes de publicar qualquer coisa.
        </p>
      </blockquote>

      <p>
        Quando isso funcionar, use a mesma equipe em outros trabalhos. Você não precisa de todos os agentes em toda
        tarefa.
      </p>

      <h2>1. Confira mudanças na documentação</h2>

      <p>
        Peça ao Pesquisador que compare a documentação oficial com as suas anotações anteriores. Ele salva um resumo
        datado e os links das fontes. O Redator pode transformar as mudanças confirmadas em uma atualização interna, e o
        Revisor confere os trechos que importam.
      </p>

      <h2>2. Atualize a comparação de ferramentas</h2>

      <p>
        O Pesquisador confere de novo as páginas oficiais de preços e recursos. O Redator atualiza sua comparação e
        lista o que mudou. O Revisor confere nomes de planos, preços e detalhes pendentes antes de o Coordenador
        devolver a tabela a você.
      </p>

      <h2>3. Atualize as respostas às perguntas frequentes</h2>

      <p>
        Dê à equipe seu FAQ atual, as regras da empresa e as perguntas que as pessoas não param de fazer. O Pesquisador
        encontra as informações relevantes, o Redator propõe respostas e o Revisor as confere. A pessoa responsável por
        essas regras aprova a redação final.
      </p>

      <h2>4. Planeje seu próximo artigo</h2>

      <p>
        Diga à equipe para quem é o artigo e o que ele deve ajudar essas pessoas a fazer. Inclua os termos de busca que
        você quer cobrir. O Pesquisador reúne fontes e dúvidas dos leitores, o Redator prepara um esboço e o Revisor
        confere se ele repete um artigo existente ou deixa de fora uma pergunta importante.
      </p>

      <h2>5. Procure dados desatualizados em um artigo publicado</h2>

      <p>
        O Pesquisador compara o artigo com as fontes oficiais atuais e as notas de versão. O Redator atualiza os trechos
        desatualizados, e o Revisor confere o novo texto com as fontes. O Coordenador envia a você o rascunho revisado
        para aprovação.
      </p>

      <h2>6. Transforme um artigo em rascunhos para redes sociais</h2>

      <p>
        Dê ao Redator um artigo aprovado e os limites de cada publicação. Ele escreve rascunhos de posts com base em
        exemplos específicos do artigo. O Revisor confere o sentido, os links e a contagem de caracteres antes de os
        posts voltarem para você.
      </p>

      <h2>7. Investigue uma issue do GitHub</h2>

      <p>
        Para um problema de software relatado no GitHub, dê ao Engenheiro acesso ao código do projeto, ao relato e às
        mensagens de erro. Peça que ele tente reproduzir o problema e registre o que tentou. O Coordenador pode resumir
        as conclusões e sugerir o próximo passo.
      </p>

      <h2>8. Revise um pull request</h2>

      <p>
        Um pull request é uma proposta de alteração de código. Dê ao Engenheiro a alteração, o que ela deve alcançar e
        as instruções do projeto. Peça que ele inspecione o código e execute as verificações relevantes quando possível.
        O Redator pode resumir as conclusões; as pessoas responsáveis pelo código decidem se aceitam a alteração.
      </p>

      <h2>9. Escreva notas de versão</h2>

      <p>
        O Engenheiro ou o Pesquisador identifica as mudanças incluídas na versão. O Redator explica o que elas
        significam para os usuários. O Revisor confere se as notas descrevem o que realmente foi lançado e se as
        instruções de configuração estão corretas. Você aprova as notas antes da publicação.
      </p>

      <h2>10. Redija uma atualização semanal do projeto</h2>

      <p>
        O Pesquisador reúne as mudanças a partir das anotações ou tarefas do projeto que você indicar. O Redator resume
        o que está pronto, o que está parado e o que vem a seguir. O Revisor compara o rascunho com as fontes, e os
        responsáveis pelo projeto confirmam o status.
      </p>

      <h2>11. Confira uma exportação em CSV</h2>

      <p>
        Dê ao Pesquisador um arquivo CSV, como uma lista de contatos exportada, e explique o que conferir. Ele pode
        procurar contatos repetidos, campos ausentes e formatação inconsistente. O Revisor confere as conclusões e os
        totais. Guarde o original quando pedir uma cópia limpa.
      </p>

      <h2>12. Redija uma resposta de suporte</h2>

      <p>
        Dê à equipe a pergunta do cliente e as páginas de ajuda relevantes. O Pesquisador encontra a orientação, o
        Redator escreve a resposta e o Revisor sinaliza dados da conta que precisam de conferência. Uma pessoa do
        suporte revisa e envia a resposta.
      </p>

      <h2>Una trabalhos relacionados em um só processo</h2>

      <p>
        Uma atualização de produto pode começar com a conferência da documentação do fluxo 1. Peça à equipe que use
        essas anotações de pesquisa para atualizar um artigo no fluxo 5. Depois que você aprovar o artigo atualizado, o
        Redator pode usá-lo para os rascunhos de redes sociais do fluxo 6. Os mesmos agentes e as mesmas anotações de
        fontes sustentam os três trabalhos.
      </p>

      <p>
        Para uma correção de software, o Engenheiro pode investigar uma issue no fluxo 7 e revisar o pull request
        resultante no fluxo 8. Quando a correção for lançada, a equipe pode usar o fluxo 9 para preparar as notas de
        versão e depois atualizar o FAQ ou redigir respostas de suporte com os fluxos 3 e 12.
      </p>

      <p>
        Diga ao Coordenador quais trabalhos devem vir um depois do outro e quando você quer revisar o resultado. Por
        exemplo: conferir os fatos, atualizar o guia, esperar sua aprovação e só então redigir os posts.
      </p>

      <h2>Execute o processo de novo</h2>

      <p>
        Comece com uma tarefa real no canal. Verifique se cada agente consegue abrir as fontes e os arquivos de que
        precisa e se o Coordenador entrega a você um rascunho final claro para revisar.
      </p>

      <p>
        Quando estiver satisfeito com o processo, você pode configurá-lo na página Fluxos de trabalho do FronBot.
        Escolha qual agente cuida de cada etapa, passe o resultado dela para a etapa seguinte e adicione uma etapa de{" "}
        <strong>Aprovação</strong> onde quiser que o processo espere pela sua decisão. Um fluxo de trabalho pode ser
        executado em um horário programado. Para uma única tarefa repetida por um agente, use uma rotina agendada.
      </p>

      <p>
        Teste o processo completo com seus próprios arquivos e contas antes de agendá-lo. O computador ou servidor que
        executa o FronBot precisa estar disponível quando o trabalho for executado.
      </p>

      <p>
        Leia mais sobre{" "}
        <Link to="/guides/$slug" params={{ slug: "fluxo-de-trabalho-com-agente-de-ia" }}>
          uma única tarefa, do briefing ao resultado final
        </Link>{" "}
        e{" "}
        <Link to="/guides/$slug" params={{ slug: "colegas-de-ia-vs-chatbots-de-ia" }}>
          quando dividir o trabalho entre agentes
        </Link>
        .
      </p>
    </>
  );
}
