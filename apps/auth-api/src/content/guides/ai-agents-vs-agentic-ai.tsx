import { Link } from "@tanstack/solid-router";

export function AIAgentsVsAgenticAI() {
  return (
    <>
      <p>
        <strong>A resposta curta:</strong> um agente de IA é uma coisa, e IA agêntica é uma forma de trabalhar. Um{" "}
        <Link to="/guides/$slug" params={{ slug: "o-que-sao-agentes-de-ia" }}>
          agente de IA
        </Link>{" "}
        é um programa a que você dá um trabalho: ele tem um papel, instruções, ferramentas e um lugar para guardar o que
        produz.{" "}
        <Link to="/guides/$slug" params={{ slug: "definicao-de-ia-agentica" }}>
          IA agêntica
        </Link>{" "}
        descreve a IA que planeja os próprios passos rumo a um objetivo, usa ferramentas, confere o resultado e muda o
        passo seguinte quando algo não sai como esperado.
      </p>

      <p>
        A maioria dos agentes de IA usa IA agêntica, mas não no mesmo grau. E a IA agêntica também pode funcionar sem um
        agente com nome, por exemplo dentro de um único chat longo. Os termos são usados juntos porque descrevem dois
        lados da mesma tarefa: quem trabalha e como o trabalho é feito.
      </p>

      <h2>IA agêntica vs agentes de IA: as principais diferenças</h2>

      <table>
        <thead>
          <tr>
            <th>Tópico</th>
            <th>Agente de IA</th>
            <th>IA agêntica</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>O que é</td>
            <td>Quem trabalha: um programa com um papel e ferramentas.</td>
            <td>Uma característica: a capacidade de agir ao longo de várias etapas.</td>
          </tr>
          <tr>
            <td>Classe gramatical</td>
            <td>Um substantivo. Você pode nomeá-lo, iniciá-lo e pará-lo.</td>
            <td>Um adjetivo. Descreve como um sistema se comporta.</td>
          </tr>
          <tr>
            <td>Pergunta principal</td>
            <td>Quem faz o trabalho?</td>
            <td>Quanto ele decide sozinho?</td>
          </tr>
          <tr>
            <td>Escopo</td>
            <td>Um agente ou uma equipe de agentes com papéis separados.</td>
            <td>Qualquer sistema de IA que planeja, age e se corrige.</td>
          </tr>
          <tr>
            <td>Exemplo</td>
            <td>Um agente de pesquisa com instruções e uma pasta para suas anotações.</td>
            <td>O mesmo agente abre uma segunda fonte quando falta um fato na primeira página.</td>
          </tr>
          <tr>
            <td>O que conferir</td>
            <td>Seu papel, ferramentas, permissões e onde seu trabalho é salvo.</td>
            <td>Seu plano, as etapas que executou e as evidências de cada resultado.</td>
          </tr>
        </tbody>
      </table>

      <h2>Uma tarefa do FronBot, dois termos</h2>

      <p>
        Imagine que você quer comparar três ferramentas de gerenciamento de projetos para a sua equipe. Você pede a um
        agente de pesquisa do FronBot que confira as páginas oficiais delas e salve uma comparação curta com links.
      </p>

      <p>O agente de pesquisa é o agente de IA. Ele tem um papel, instruções e um lugar para guardar o seu trabalho.</p>

      <p>
        Agora imagine que uma página de preços não explica um limite por equipe. O agente abre a página de ajuda do
        fornecedor, confere o detalhe que faltava e marca tudo o que ainda não consegue confirmar. Escolher esse passo
        seguinte a partir do que encontrou é comportamento agêntico.
      </p>

      <p>
        Você ainda deve ler a comparação antes de fazer uma compra. A IA agêntica pode levar a pesquisa adiante; ela não
        torna todas as descobertas corretas.
      </p>

      <h2>Todo agente de IA é agêntico?</h2>

      <p>
        Não no mesmo grau. Um agente pode seguir uma sequência fixa: ler estas páginas, preencher esta tabela e parar.
        Outro pode decidir qual fonte conferir em seguida quando a primeira página está incompleta. Os dois podem ser
        chamados de agentes de IA, mas o segundo tem mais margem para se adaptar. Pense nisso como uma escala, de um
        roteiro fixo até um agente que planeja a maior parte dos próprios passos.
      </p>

      <p>
        O rótulo sozinho diz muito pouco. Pergunte o que o agente realmente consegue fazer: ele abre as fontes que você
        aprova? Salva um arquivo que você possa inspecionar? Mostra de onde veio uma afirmação e avisa quando não
        consegue verificá-la? Você pode revisar o resultado antes de qualquer envio ou publicação?
      </p>

      <p>
        No FronBot, o espaço de trabalho e a conversa do agente ficam no computador que executa o FronBot. Um provedor
        de IA conectado ainda pode receber os prompts necessários para executar a tarefa, e o navegador e outras
        ferramentas podem usar a rede. Esses detalhes importam mais do que um produto se dizer “agêntico”.
      </p>

      <h2>Como se comparam IA agêntica, agentes de IA e chatbots?</h2>

      <p>
        Um chatbot responde a uma mensagem por vez e espera por você. Um agente de IA tem um trabalho, ferramentas e
        memória do que fez antes. A IA agêntica é o que permite ao agente passar de uma etapa à outra sem um novo prompt
        a cada vez. Para ver com mais detalhes a diferença entre IA agêntica e um chatbot, leia a{" "}
        <Link to="/guides/$slug" params={{ slug: "definicao-de-ia-agentica" }}>
          definição de IA agêntica
        </Link>
        .
      </p>

      <h2>Você precisa de vários agentes?</h2>

      <p>
        Não. Um agente do FronBot pode pesquisar e salvar a comparação. Se o trabalho crescer, você pode pedir a um
        segundo agente que revise as evidências ou transforme as anotações aprovadas em um relatório. O FronBot oferece
        mensagens, arquivos compartilhados e repasses entre agentes, mas adicionar mais agentes não melhora a resposta
        automaticamente.
      </p>

      <p>
        Use agentes separados quando os trabalhos deles forem realmente diferentes. Mantenha um responsável claro pelo
        resultado final e deixe que uma pessoa revise as decisões importantes. Para ver exemplos de equipes que dividem
        o trabalho assim, leia{" "}
        <Link to="/guides/$slug" params={{ slug: "fluxos-de-trabalho-com-agentes-de-ia" }}>
          fluxos de trabalho de agentes de IA
        </Link>
        .
      </p>

      <h2>Uma tarefa pequena para experimentar</h2>

      <p>
        Faça um pedido específico a um agente do FronBot: “Compare estas três páginas de produto aprovadas. Salve uma
        tabela com o preço, o limite por equipe e um link para cada fato. Se faltar algum detalhe, marque-o como
        desconhecido. Não envie nem publique o resultado.”
      </p>

      <p>
        Depois leia o arquivo. Se o agente encontrou um detalhe que faltava e escolheu uma boa fonte seguinte, você viu
        o comportamento agêntico na prática. Se ele inventou, atualize as instruções e o processo de revisão antes de
        confiar a ele uma tarefa maior.
      </p>

      <h2>Perguntas frequentes</h2>

      <h3>Qual é a diferença entre agentes de IA e IA agêntica?</h3>
      <p>
        “Agente de IA” nomeia quem trabalha. “IA agêntica” descreve a capacidade de continuar trabalhando rumo a um
        objetivo ao longo de várias etapas. Um agente de IA é agêntico quando planeja, age e se corrige com pouca ajuda.
      </p>

      <h3>IA agêntica é um modelo especial?</h3>
      <p>
        Em geral, o termo descreve uma forma de trabalhar com um modelo, instruções e ferramentas. Ele não diz qual
        modelo o produto usa.
      </p>

      <h3>Um único agente pode ser agêntico?</h3>
      <p>
        Pode. Ele consegue escolher o próximo passo com base no que acontece. Uma equipe de agentes não é necessária.
      </p>

      <h3>IA agêntica é melhor do que um agente de IA?</h3>
      <p>
        Elas não são alternativas. Você usa um agente de IA, e a IA agêntica descreve quanto do trabalho ele consegue
        fazer sem você. Avalie ambos pelo resultado que você pode conferir, não pelo rótulo.
      </p>
    </>
  );
}
