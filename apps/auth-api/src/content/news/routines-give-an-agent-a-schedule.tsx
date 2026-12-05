export function RoutinesGiveAnAgentASchedule() {
  return (
    <>
      <p>
        A maior parte do que você pede a um agente duas vezes, você vai pedir cem. Ler o log da compilação da noite.
        Resumir o que mudou no repositório desde ontem. Verificar se aquilo que você corrigiu na sexta continua
        corrigido. Nada disso é difícil; tudo depende de você lembrar de pedir.
      </p>

      <h2>Uma rotina é uma instrução em um relógio</h2>
      <p>
        Uma rotina pertence a um agente. Ela guarda a instrução e os horários para executá-la, e nada mais. Quando
        dispara, o agente faz o trabalho no próprio workspace e na própria conversa, exatamente como se você tivesse
        digitado a instrução.
      </p>
      <p>
        Essa última parte importa mais do que parece. O resultado cai na conversa que você já lê, ao lado do contexto
        que o explica. Não há uma segunda caixa de entrada para conferir.
      </p>

      <h2>Mantenha-as pequenas</h2>
      <p>
        Uma rotina que diz "revise o repositório" produz um paredão de texto que você vai parar de ler na quarta-feira.
        Uma rotina que diz "liste os testes que começaram a falhar desde a última execução, e nada mais" produz algo em
        que você pode agir.
      </p>
      <p>
        O teste que usamos é simples: se a resposta de costume é "nada a relatar", a rotina provavelmente tem o tamanho
        certo.
      </p>

      <h2>Elas não são um agendador</h2>
      <p>
        Uma rotina é uma instrução para um agente, não um executor de tarefas para a sua máquina. Ela não tem política
        de nova tentativa nem grafo de dependências, e é a ferramenta errada para qualquer coisa que precise acontecer
        exatamente uma vez em um único horário. Use-a para ler e perceber, e deixe o deploy no sistema de deploy.
      </p>
    </>
  );
}
