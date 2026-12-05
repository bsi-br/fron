import { Link } from "@tanstack/solid-router";

export function WtfIsFronBot() {
  return (
    <>
      <p>
        À primeira vista, o FronBot pode parecer mais um app para conversar com IA. Mas ele não é um modelo nem um
        chatbot por si só. É um espaço de trabalho que reúne em um só lugar os modelos e os agentes que você já usa,
        junto com seus arquivos, conversas e contexto.
      </p>
      <p>Para entender como ele funciona, ajuda separar essas peças primeiro.</p>

      <h2>O FronBot não é um modelo</h2>
      <p>
        O FronBot não cria o seu próprio modelo de IA. Ele também não substitui ferramentas como Codex, Claude Code,
        Grok CLI, OpenCode, nem modelos que você hospeda por conta própria.
      </p>
      <p>
        O modelo é a parte que gera a resposta. O resultado dele depende do treinamento, das instruções que recebe, do
        contexto em torno da tarefa e das ferramentas ou arquivos que ele pode acessar.
      </p>
      <p>
        Codex, Claude Code, Grok CLI, OpenCode e ferramentas parecidas funcionam como integrações de provedor ou
        runtimes. Elas conectam o FronBot a um modelo e cuidam da comunicação, da autenticação e das partes do processo
        que são específicas de cada provedor.
      </p>
      <p>
        O FronBot é o espaço de trabalho em torno desse processo. Ele dá aos agentes uma função, um espaço de trabalho,
        uma conversa, uma fila e um jeito de manter o contexto, trocar arquivos e trabalhar com outros agentes.
      </p>

      <h2>Modelo, provedor, agente: qual é a diferença?</h2>
      <p>Um modelo gera a resposta.</p>
      <p>
        Uma integração de provedor, ou runtime, conecta esse modelo ao FronBot. Pode ser o Codex, o Claude Code, o Grok
        CLI, o OpenCode ou outro runtime configurado.
      </p>
      <p>
        Um agente é a configuração persistente construída em torno dessa conexão. Ele tem a própria função, instruções,
        espaço de trabalho, conversa, fila e contexto.
      </p>
      <p>
        Isso significa que o modelo e o agente não precisam ser a mesma coisa. Você pode mover um agente de uma
        integração de provedor para outra e manter no lugar o trabalho em torno dele.
      </p>
      <p>
        Por exemplo, um agente de pesquisa pode usar o Claude para uma tarefa e o Codex para outra. O modelo pode mudar,
        mas a função, os arquivos e a conversa do agente podem continuar os mesmos.
      </p>
      <p>
        É isso que diferencia um agente de um prompt salvo. Ele carrega o trabalho em torno da tarefa, e não apenas as
        instruções para respondê-la.
      </p>

      <h2>O que um agente realmente possui</h2>
      <p>
        Um agente no FronBot é mais do que um nome ligado a um modelo. É uma configuração persistente para um tipo
        específico de trabalho.
      </p>
      <p>
        Ele tem a própria identidade, instruções, espaço de trabalho, conversa, fila e sessão de provedor. O espaço de
        trabalho é onde ele lida com os arquivos, enquanto a conversa guarda o registro do que já aconteceu.
      </p>
      <p>
        Mesmo quando você troca o provedor, o agente pode continuar trabalhando com os mesmos arquivos, a mesma conversa
        e o mesmo contexto.
      </p>
      <p>
        Essa configuração fica mais útil quando o trabalho continua ao longo do tempo ou precisa passar por várias
        etapas.
      </p>

      <h2>Onde o trabalho acontece</h2>
      <p>
        O FronBot roda no seu computador, então o espaço de trabalho de um agente é uma pasta local, e não uma conversa
        que desaparece quando você fecha uma aba do navegador. As conversas, filas, anexos e outros dados do app ficam
        com o app para desktop e com a máquina que o hospeda.
      </p>
      <p>
        Isso não significa que todas as partes do processo ficam locais. Quando um agente usa o Codex, o Claude, o Grok
        ou outro provedor, prompts, arquivos e resultados de ferramentas podem ser enviados a esse provedor. O navegador
        embutido também usa a rede.
      </p>
      <p>
        Local primeiro descreve onde o FronBot guarda o seu projeto e o estado dos agentes. Não significa que toda a
        configuração precise funcionar offline.
      </p>
      <p>
        Você também pode deixar o FronBot rodando em um computador, como um Mac mini, e se conectar a ele de outros
        dispositivos. O host continua sendo o lugar onde os agentes e seus espaços de trabalho ficam, enquanto os outros
        dispositivos dão a você um jeito de acompanhar o trabalho.
      </p>

      <h2>Uma tarefa do começo ao fim</h2>
      <p>Imagine pedir a um agente de pesquisa que prepare um relatório curto.</p>
      <p>
        Você passa a tarefa na conversa dele, e o FronBot a executa com as instruções, o espaço de trabalho, o contexto
        e o provedor selecionado do agente. O agente pode inspecionar arquivos locais, usar o navegador embutido, salvar
        anotações e devolver o resultado na mesma conversa.
      </p>
      <p>
        Quando a primeira parte termina, você pode passar o trabalho para outro agente. Um agente de redação pode usar
        os arquivos da pesquisa, enquanto um agente de revisão confere o resultado e aponta o que precisa mudar.
      </p>
      <p>
        Cada agente pode manter a própria função e conversa, enquanto o projeto fica em um só lugar. Você pode
        acompanhar o trabalho enquanto ele acontece, enviar outra instrução, pausar uma tarefa ou redirecioná-la quando
        o plano mudar.
      </p>
      <p>
        Os modelos continuam fazendo o trabalho de fato. O FronBot mantém conectados as tarefas, os arquivos, as
        conversas e as passagens de trabalho.
      </p>

      <h2>Por que usar mais de um agente?</h2>
      <p>
        Um agente consegue cuidar de muito trabalho, mas uma única configuração nem sempre é a melhor para todas as
        tarefas. Pesquisa, programação, redação e revisão costumam precisar de instruções, ferramentas e jeitos de
        trabalhar diferentes.
      </p>
      <p>
        Em vez de pedir a um assistente que troque de função o tempo todo, você pode dar a cada agente um trabalho mais
        focado.
      </p>
      <p>
        O FronBot permite que os agentes troquem mensagens e arquivos, passem trabalho entre as suas conversas e
        trabalhem juntos em canais compartilhados. Um agente de pesquisa pode reunir informações, um agente de redação
        pode transformá-las em um rascunho e um agente de revisão pode conferir o resultado.
      </p>
      <p>
        Mais agentes não deixam uma tarefa melhor automaticamente. Para uma pergunta rápida, um agente pode bastar. Uma
        configuração maior fica útil quando o trabalho tem etapas claras, precisa de perspectivas diferentes ou tem de
        continuar ao longo do tempo.
      </p>

      <h2>Para quem o FronBot é feito, na prática?</h2>
      <p>
        O FronBot é para quem quer que o trabalho com IA continue além de uma única resposta. Faz mais sentido quando
        uma tarefa envolve arquivos, contexto contínuo, etapas repetidas ou mais de uma função.
      </p>
      <p>
        Uma pessoa desenvolvedora pode manter um agente de programação ao lado de um agente de pesquisa ou de revisão.
        Uma equipe de conteúdo pode usar um agente para pesquisa, outro para rascunhos e outro para feedback.
      </p>
      <p>
        Uma pessoa pode manter um agente executando tarefas recorrentes em vez de montar a mesma configuração toda vez.
      </p>
      <p>
        Se você só precisa de uma resposta rápida, um chatbot comum pode ser mais rápido. O FronBot fica útil quando o
        trabalho começa a parecer mais um projeto do que uma conversa.
      </p>
      <p>
        Vale lembrar também que os agentes trabalham com acesso completo. Eles podem acessar arquivos, executar
        comandos, usar a rede e controlar o navegador, então dê a eles apenas tarefas em que você confia e mantenha
        backups do trabalho importante.
      </p>

      <h2>Mais do que uma janela de chat</h2>
      <p>
        O FronBot não é um modelo e não é só mais um app de chat. É um espaço de trabalho local primeiro que mantém
        conectados agentes, modelos, arquivos, conversas e tarefas.
      </p>
      <p>
        O modelo dá as respostas. A integração de provedor o conecta ao FronBot. O agente guarda o trabalho em torno da
        tarefa. O FronBot reúne essas peças para você continuar trabalhando em vez de começar de um chat em branco a
        cada vez.
      </p>
      <p>
        Essa é a ideia por trás do FronBot: transformar ferramentas de IA separadas em colegas persistentes para
        trabalho de verdade.
      </p>
      <p>
        Se você quer ver como ele funciona na prática, comece por{" "}
        <Link to="/guides/$slug" params={{ slug: "bsibot-101" }}>
          Como usar o FronBot
        </Link>
        . Para ver como ele se diferencia de um app de agentes que roda na nuvem, leia{" "}
        <Link to="/compare/$slug" params={{ slug: "grok-bot" }}>
          FronBot vs Grok Bot
        </Link>
        .
      </p>
    </>
  );
}
