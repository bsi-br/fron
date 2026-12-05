export function EveryAgentGetsAWorkspace() {
  return (
    <>
      <p>
        Cada agente mantém um diretório próprio no disco. É nele que o agente guarda os próprios arquivos e onde eles
        ficam entre uma execução e outra. Quando você quer saber no que um agente tem trabalhado, esse diretório é o
        primeiro lugar para olhar.
      </p>

      <h2>Um diretório por agente</h2>
      <p>
        O workspace dura mais que a conversa. Feche o app, abra de novo uma semana depois, e o agente está onde você o
        deixou, com os arquivos onde ele os deixou.
      </p>

      <h2>Um diretório compartilhado para passagens de trabalho</h2>
      <p>
        Ao lado dos diretórios próprios dos agentes existe um diretório compartilhado que todos os agentes podem usar.
        Um agente mantém o próprio trabalho no seu workspace e coloca no diretório compartilhado os arquivos de que
        outro agente precisa. Um arquivo ali está ali porque um agente o colocou para outro, então uma passagem de
        trabalho continua sendo algo que você consegue ver.
      </p>

      <h2>O que um workspace não é</h2>
      <p>
        Um workspace organiza o trabalho. Ele não limita o que um agente pode tocar. Os agentes rodam com acesso total
        aos seus arquivos, aos seus programas e à rede, então um agente pode ler ou alterar um arquivo fora do seu
        diretório, inclusive um que esteja no workspace de outro agente.
      </p>
      <p>
        Diga nas instruções de um agente onde o trabalho dele deve ficar, e mantenha backups ou controle de versão de
        tudo o que você não pode se dar ao luxo de perder.
      </p>
    </>
  );
}
