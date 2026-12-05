import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";

export function OneAgentManyProviders() {
  return (
    <>
      <p>
        A maioria das ferramentas amarra o assistente ao modelo. Troque o modelo e você começa de novo: novo chat, novo
        diretório de trabalho, nada do histórico que tornou boa a resposta anterior. O modelo é uma configuração, então
        deveria se comportar como uma.
      </p>

      <h2>O que um agente mantém</h2>
      <p>
        No FronBot, um agente tem três coisas que duram mais que qualquer provedor em que ele rode: um workspace no
        disco, uma conversa com tudo o que ele já fez e uma identidade própria. Aponte o mesmo agente para o{" "}
        <a href={BSIBOT_LINKS.codex} target="_blank" rel={EXTERNAL_LINK_REL}>
          Codex
        </a>{" "}
        em vez do{" "}
        <a href={BSIBOT_LINKS.claude} target="_blank" rel={EXTERNAL_LINK_REL}>
          Claude Code
        </a>{" "}
        e ele continua sendo o mesmo agente, na mesma pasta, com o mesmo histórico por trás.
      </p>
      <p>
        Reiniciar o aplicativo também não o redefine. Um agente que estava no meio de uma tarefa continua no meio dela
        amanhã.
      </p>

      <h2>Por que foi feito assim</h2>
      <p>
        A alternativa é tentadora, e decidimos contra ela. Apagar um agente a cada troca de provedor tornaria o estado
        fácil de entender, porque quase não haveria estado. Também tornaria o recurso inútil: o único motivo para mover
        um agente entre provedores é manter o que ele já sabe e mudar como ele pensa.
      </p>
      <p>
        Por isso a sessão do provedor fica separada da conversa. A sessão é um estado privado de retomada que pertence a
        uma ferramenta de linha de comando. A conversa é sua, e é ela que sobrevive.
      </p>

      <h2>Para que isso serve</h2>
      <p>
        Use o modelo barato até o trabalho ficar difícil e então passe esse mesmo agente para um mais forte, sem
        explicar a tarefa de novo. Volte para o anterior quando a parte difícil terminar. Teste o mesmo trabalho em dois
        provedores e compare os resultados, não o esforço de configuração.
      </p>
    </>
  );
}
