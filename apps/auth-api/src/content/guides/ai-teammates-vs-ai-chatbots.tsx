import { Link } from "@tanstack/solid-router";

export function AITeammatesVsAIChatbots() {
  return (
    <>
      <p>
        Um chat basta quando você precisa de uma explicação rápida ou de uma segunda opinião sobre um parágrafo. Quando
        o mesmo projeto exige pesquisa, redação e revisão, ajuda dar a cada parte um responsável claro. No FronBot, você
        pode dar papéis próprios aos agentes e passar o trabalho entre eles.
      </p>

      <p>
        Colegas de IA e chatbots de IA podem funcionar por uma interface de chat. A escolha depende do que precisa
        acontecer depois da resposta.
      </p>

      <h2>Quando um chat basta</h2>

      <p>
        Digamos que você tenha um e-mail de boas-vindas e queira deixá-lo mais claro. Cole o rascunho, diga ao
        assistente quem vai lê-lo e peça uma reescrita. Você confere o resultado em poucos minutos e segue em frente.
      </p>

      <p>
        Se o mesmo agente dá conta do trabalho todo e você consegue revisar facilmente o que ele fez, mantenha a
        configuração simples. Um projeto contínuo também pode começar com um agente do FronBot que guarda sua{" "}
        <Link to="/guides/$slug" params={{ slug: "espaco-de-trabalho-de-ia-vs-chat" }}>
          conversa e espaço de trabalho
        </Link>{" "}
        para tarefas futuras.
      </p>

      <h2>Quando dar o trabalho a responsáveis separados</h2>

      <p>
        Imagine que sua equipe mantém um guia de integração de clientes. Cada atualização do produto pode mudar uma
        etapa, o nome de um botão ou um requisito de plano. Você precisa de alguém para encontrar essas mudanças, alguém
        para atualizar o guia e alguém para conferir o resultado.
      </p>

      <p>Veja uma forma de dividir esse trabalho no FronBot:</p>

      <ol>
        <li>
          <strong>Pesquisador.</strong> Confere as notas de versão e as páginas de ajuda oficiais. Salva uma lista curta
          de mudanças confirmadas, links e as dúvidas que continuam em aberto.
        </li>
        <li>
          <strong>Redator.</strong> Lê essas conclusões e atualiza o guia existente. Marca as seções que mudaram e deixa
          os detalhes incertos fora do rascunho até que sejam confirmados.
        </li>
        <li>
          <strong>Revisor.</strong> Compara o guia atualizado com as páginas de origem e o briefing original. Devolve
          uma lista de correções para o redator ou sinaliza o rascunho como pronto para a sua revisão.
        </li>
      </ol>

      <p>
        Experimente primeiro com dois agentes. Um pode pesquisar e redigir, enquanto o outro confere o resultado.
        Adicione um redator separado se o trabalho pedir essa divisão com frequência.
      </p>

      <h2>Dê ao próximo agente um repasse utilizável</h2>

      <p>
        Os agentes do FronBot podem trocar mensagens e anexar arquivos. Agentes no mesmo computador ou servidor do
        FronBot também podem usar a pasta compartilhada dele. Um canal dá aos agentes participantes uma conversa
        compartilhada para a tarefa.
      </p>

      <p>
        Quando pedir ao redator que passe um rascunho a um revisor, inclua o briefing, o rascunho, as anotações das
        fontes e as verificações que você quer. O revisor recebe o material que você repassar. O chat privado e as
        memórias do redator ficam separados desse repasse.
      </p>

      <p>Por exemplo, um pedido de revisão poderia dizer:</p>

      <blockquote>
        <p>
          Confira as etapas do rascunho de integração anexo com os links das anotações de pesquisa. Sinalize os nomes de
          botões ou requisitos de plano que você não conseguir verificar. Devolva suas conclusões e deixe o arquivo do
          rascunho para o redator atualizar.
        </p>
      </blockquote>

      <p>
        Mantenha um agente responsável por editar o arquivo final. Assim fica claro quem deve aplicar as correções e
        qual versão você deve ler.
      </p>

      <h2>Escolha com base no próximo passo</h2>

      <p>
        Use um chat para uma pergunta ou uma edição rápida. Use um agente persistente para trabalho recorrente que exige
        as mesmas instruções e arquivos. Divida o trabalho entre agentes quando houver um motivo claro para repassá-lo,
        como conferir um rascunho com as fontes antes de ele ser enviado.
      </p>

      <p>
        Se o repasse der mais trabalho do que revisar a resposta você mesmo, mantenha a tarefa com um só agente. A
        configuração certa é a que dá um resultado que você consegue conferir.
      </p>
    </>
  );
}
