import { Link } from "@tanstack/solid-router";
import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";

export function WhatAreAIAgents() {
  return (
    <>
      <p>
        Agentes de IA são sistemas de software que usam um modelo de IA para trabalhar em direção a um objetivo.
        Dependendo de como são construídos, eles podem executar várias etapas, usar ferramentas conectadas e ajustar o
        que fazem conforme o que acontece. Este guia explica como os agentes de IA funcionam, para que servem e quando
        um chatbot ou uma automação comum pode bastar.
      </p>

      <h2>O que é um agente de IA?</h2>
      <p>
        O termo é usado de várias formas, mas em geral um agente de IA usa um modelo para executar uma tarefa em uma ou
        mais etapas. O modelo gera respostas e, em algumas configurações, ajuda a decidir o que fazer a seguir. As
        instruções definem a função e os limites do agente, o contexto dá a ele informações sobre a tarefa, e as
        ferramentas conectadas permitem que ele interaja com arquivos ou apps.
      </p>
      <p>
        Nem todo agente tem a mesma configuração. Alguns seguem um processo quase fixo; outros decidem quais etapas
        seguir ao longo do caminho. Recursos como memória persistente, um espaço de trabalho próprio ou uma equipe de
        agentes dependem do produto — não são requisitos de todo agente de IA.
      </p>

      <h2>Como os agentes de IA funcionam?</h2>
      <p>
        Digamos que você peça a um agente para comparar três ferramentas de gestão de projetos para uma equipe pequena.
        Se ele tiver acesso ao navegador, pode conferir os preços e as integrações de cada ferramenta, colocar os
        detalhes em uma tabela e linkar as páginas que usou. Se faltar algum detalhe, ele deve sinalizar isso em vez de
        preencher a lacuna com um palpite.
      </p>
      <p>
        O agente usa o resultado de cada etapa para decidir se continua, tenta outra abordagem, termina ou pede ajuda a
        você. As ferramentas que ele recebeu determinam o que ele realmente consegue ver e fazer; um agente não tem
        acesso automático aos seus arquivos ou apps.
      </p>

      <h2>Agentes de IA vs. chatbots e automação</h2>
      <p>
        Um chatbot descreve como você interage com um sistema: por meio de uma conversa. Um agente descreve o que o
        sistema consegue fazer. Uma interface de chat pode ser o jeito de passar instruções a um agente.
      </p>
      <p>
        Uma automação tradicional segue etapas definidas com antecedência. Um agente pode escolher ou ajustar a próxima
        etapa com base na tarefa e no que encontra. Muitos sistemas combinam os dois.
      </p>
      <p>
        A terminologia varia, mas a{" "}
        <a href={BSIBOT_LINKS.anthropicAgents} target="_blank" rel={EXTERNAL_LINK_REL}>
          Anthropic descreve agentes
        </a>{" "}
        como sistemas que “dynamically direct their own processes and tool usage” (dirigem dinamicamente os próprios
        processos e o uso de ferramentas), em contraste com fluxos de trabalho que seguem caminhos predefinidos.
      </p>

      <h2>Para que servem os agentes de IA?</h2>
      <p>
        Com as ferramentas e permissões certas, um agente pode ajudar em trabalhos que envolvem várias etapas. Por
        exemplo, ele pode:
      </p>
      <ul>
        <li>
          comparar planos de fornecedores usando as páginas de preços e listar as diferenças com links das fontes;
        </li>
        <li>
          ler uma issue de código, inspecionar os arquivos relevantes, fazer uma alteração e informar quais testes
          executou;
        </li>
        <li>reunir números semanais de apps conectados e preparar uma atualização para revisão.</li>
      </ul>
      <p>O que um agente consegue fazer depende do modelo, das ferramentas, das instruções e das permissões dele.</p>

      <h2>Quando usar um agente de IA?</h2>
      <p>
        Um agente é útil quando você sabe o resultado que quer, mas as etapas podem depender do que acontece pelo
        caminho. Pesquisa, alterações de código e relatórios baseados em várias fontes podem envolver decisões durante a
        tarefa.
      </p>
      <p>
        Para uma pergunta rápida, um chatbot pode bastar. Se as mesmas etapas previsíveis precisam rodar sempre, uma
        automação comum pode ser mais adequada. Um agente é mais útil quando consegue levar o trabalho adiante por
        várias etapas sem precisar de uma nova instrução depois de cada uma.
      </p>

      <h2>Quais são as limitações dos agentes de IA?</h2>
      <p>
        Um agente pode entender mal um pedido, usar informações incompletas ou desatualizadas ou fazer uma escolha ruim
        sobre o que fazer a seguir. Os erros também podem se acumular em uma tarefa mais longa, então confira fatos,
        fontes e alterações importantes antes de confiar no resultado.{" "}
        <a href={BSIBOT_LINKS.anthropicAgents} target="_blank" rel={EXTERNAL_LINK_REL}>
          A Anthropic também observa
        </a>{" "}
        que mais autonomia pode trazer custos maiores e erros que se acumulam em alguns sistemas.
      </p>
      <p>
        O acesso também importa. Um agente só pode trabalhar com os arquivos, apps e ações que recebeu permissão para
        usar. Para ações como enviar uma mensagem, alterar um registro ou publicar algo, defina limites claros e exija
        aprovação quando necessário.
      </p>

      <h2>Como obter resultados úteis de um agente de IA</h2>
      <p>
        Dê ao agente um resultado claro, o contexto de que ele precisa e um jeito de saber quando a tarefa terminou.
        Diga quais ferramentas ele pode usar e quais ações precisam da sua aprovação. Em tarefas de pesquisa, peça que
        ele linke as fontes e sinalize tudo o que não conseguiu verificar.
      </p>
      <p>
        Por exemplo, em vez de pedir uma comparação geral, peça uma tabela baseada em três páginas oficiais de preços,
        com links e os detalhes ausentes claramente marcados. Revise o resultado antes de deixar o agente tomar qualquer
        ação importante.
      </p>

      <h2>Agentes de IA no FronBot</h2>
      <p>
        O FronBot dá a cada agente uma função, um espaço de trabalho e uma conversa. Os agentes podem passar trabalho e
        arquivos uns aos outros enquanto o projeto fica junto. O FronBot organiza o trabalho em torno do provedor
        conectado; esse provedor continua cuidando das solicitações ao modelo.
      </p>
      <p>
        O FronBot é local primeiro, mas isso não significa necessariamente que o modelo roda no seu computador. O espaço
        de trabalho pode ser local enquanto um provedor conectado cuida das solicitações. Para ver com mais detalhes,
        leia{" "}
        <Link to="/guides/$slug" params={{ slug: "bsibot-101" }}>
          Como usar o FronBot
        </Link>
        . Para ver como isso difere de um app de agentes que roda na nuvem, leia{" "}
        <Link to="/compare/$slug" params={{ slug: "grok-bot" }}>
          FronBot vs Grok Bot
        </Link>
        .
      </p>
    </>
  );
}
