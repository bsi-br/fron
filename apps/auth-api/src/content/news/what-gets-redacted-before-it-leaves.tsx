export function WhatGetsRedactedBeforeItLeaves() {
  return (
    <>
      <p>
        Um app de desktop que conversa com vários provedores de modelos acumula segredos: chaves de API, tokens, o
        conteúdo do ambiente com que foi iniciado. Uma linha de log é a forma mais fácil do mundo de vazar um deles, e
        um pacote de diagnóstico é a forma mais fácil de vazar todos de uma vez.
      </p>

      <h2>Oculte na saída, não no ponto da chamada</h2>
      <p>
        Ocultar onde o segredo é registrado só funciona até alguém adicionar uma linha de log e esquecer. A regra que
        adotamos é outra: todo caminho de saída do app oculta os segredos: logs, diagnósticos exportados, relatórios de
        falha, analytics. Se bytes podem sair, eles passam antes por algo que remove os segredos.
      </p>
      <p>
        É um projeto mais sem graça do que um auxiliar engenhoso em cada ponto de chamada, e ele falha na direção certa.
        Uma nova linha de log escrita por alguém que nunca leu este artigo continua coberta.
      </p>

      <h2>O que o analytics pode saber</h2>
      <p>
        O site conta páginas e cliques em links. O app não envia seus prompts, seus arquivos nem o tráfego com seus
        provedores a lugar nenhum, e não existe nele um caminho que fizesse isso. O que não conseguimos coletar por
        acidente é o tipo de coisa que preferimos não ter de prometer.
      </p>

      <h2>Confira você mesmo</h2>
      <p>
        O código-fonte é público e o documento de privacidade o acompanha. Se você encontrar um caminho que registra
        algo que não deveria, isso é um bug que vale a pena relatar, e preferimos saber por você a não saber.
      </p>
    </>
  );
}
