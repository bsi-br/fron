import { Link } from "@tanstack/solid-router";

export function AIAgentWorkflow() {
  return (
    <>
      <p>
        Um fluxo de trabalho de{" "}
        <Link to="/guides/$slug" params={{ slug: "o-que-sao-agentes-de-ia" }}>
          agente de IA
        </Link>{" "}
        é a sequência que leva um pedido até um resultado utilizável. Para o primeiro fluxo de trabalho no FronBot,
        escolha uma tarefa e defina o que você quer receber. Um resumo curto de uma versão, com fontes, é um bom
        exemplo.
      </p>

      <p>
        Imagine que uma ferramenta usada pela sua equipe acabou de lançar uma atualização. Você quer saber o que mudou,
        quem precisa ser avisado e o que ainda precisa ser conferido antes de divulgar a novidade internamente.
      </p>

      <h2>1. Dê ao agente um briefing claro</h2>

      <p>
        Indique a ferramenta e a versão. Diga para quem é o resumo, o que ele deve abordar e onde salvá-lo. Se você
        tiver a página oficial da versão ou o resumo da semana passada, passe esses links ou arquivos ao agente.
      </p>

      <p>Veja um prompt que você pode adaptar:</p>

      <blockquote>
        <p>
          Leia as notas de versão oficiais de [ferramenta e versão]. Escolha até três mudanças relevantes para a nossa
          equipe de suporte. Para cada uma, explique quem ela afeta e coloque o link da fonte. Sinalize tudo o que você
          não conseguir confirmar. Salve o rascunho como release-brief.md no seu espaço de trabalho e me mostre o
          arquivo para revisão.
        </p>
      </blockquote>

      <p>
        Agora você tem como conferir o resultado. O arquivo deve existir, as mudanças devem ser relevantes para o
        suporte e os links devem sustentar o que o resumo diz.
      </p>

      <h2>2. Confira o que o agente encontrou</h2>

      <p>
        Comece pelas notas de versão. Para detalhes como disponibilidade por plano ou etapas de configuração, peça que o
        agente confira também a página de ajuda oficial correspondente. Se as fontes discordarem ou faltar algum
        detalhe, mantenha esse item em aberto para revisão.
      </p>

      <p>
        Se o agente não conseguir acessar uma página, dê a ele o texto oficial ou outra fonte que ele consiga acessar.
        Uma fonte ausente é motivo para sinalizar a afirmação para revisão.
      </p>

      <h2>3. Revise o arquivo</h2>

      <p>
        Abra o resumo e confira a afirmação mais importante na fonte. Verifique se a versão está certa e se o texto diz
        quem é afetado. Se ele mencionar um recurso novo, veja se a fonte diz que o recurso está disponível para todos
        ou limitado a um plano específico.
      </p>

      <p>
        Uma resposta no chat ajuda a ver o que o agente fez. Abra o arquivo de verdade para confirmar que o resumo foi
        salvo e está pronto para compartilhar. Se a tarefa ainda estiver na fila, confira de novo quando o agente
        terminar.
      </p>

      <h2>4. Guarde o que você vai precisar da próxima vez</h2>

      <p>
        Salve o resumo revisado com a versão ou a data da release. Na próxima atualização, você pode pedir ao mesmo
        agente do FronBot que o leia para seguir o formato e confira as novas notas de versão para obter os fatos.
      </p>

      <p>
        Um resumo anterior é um bom modelo. Confira suas afirmações de novo antes de reutilizá-las em uma nova versão.
      </p>

      <h2>Quando levar a tarefa para os Fluxos de trabalho do FronBot</h2>

      <p>
        Comece executando a tarefa pelo chat. Quando as etapas estiverem claras e você precisar repeti-las, pode criar
        um fluxo de trabalho na página Fluxos de trabalho do FronBot. Um fluxo de trabalho pode incluir etapas de agente
        e uma etapa de aprovação que espera por você.
      </p>

      <p>
        Por exemplo, configure a etapa do agente para preparar o resumo e conecte-a a uma etapa de Aprovação. Abra o
        resumo salvo antes de escolher Aprovar ou Rejeitar. Conecte a etapa que compartilha o resultado depois da
        Aprovação, para que ela só execute depois que você aprovar. Execute o fluxo de trabalho uma vez e verifique se
        você consegue encontrar o resumo e revisá-lo antes que qualquer coisa seja compartilhada.
      </p>

      <p>Para um único resumo de versão, um prompt claro, um arquivo salvo e a sua revisão são suficientes.</p>
    </>
  );
}
