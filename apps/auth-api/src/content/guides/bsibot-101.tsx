import { Link } from "@tanstack/solid-router";
import { ArticleImage } from "../../components/content/ArticleMedia";
import { BSIBOT_LINKS, EXTERNAL_LINK_REL } from "../../lib/landing-links";
import aChannel from "./media/bsibot-101/a-channel.webp";
import aRoutine from "./media/bsibot-101/a-routine.webp";
import agentCollaboration from "./media/bsibot-101/agent-collaboration.png";
import agentPermissions from "./media/bsibot-101/agent-permissions.png";
import providers from "./media/bsibot-101/providers.png";

export function FronBot101() {
  return (
    <>
      <p>
        Eu criei o FronBot porque queria colegas que mantivessem o trabalho entre uma tarefa e outra. Um agente mantém
        seu espaço de trabalho, suas conversas salvas e sua identidade depois de uma reinicialização e quando você troca
        o modelo ou o provedor dele.
      </p>
      <p>
        Esta é a página que eu enviaria a quem nunca abriu o aplicativo. Ela explica o que é o FronBot, o que um agente
        realmente possui e como colocar um agente para fazer um trabalho que você consiga conferir.
      </p>

      <h2>O que é o FronBot</h2>
      <p>
        O FronBot é um espaço de trabalho para agentes de IA que rodam no seu computador ou em um servidor ao qual você
        se conecta. Você pode usar provedores como{" "}
        <a href={BSIBOT_LINKS.codex} target="_blank" rel={EXTERNAL_LINK_REL}>
          ChatGPT pelo Codex
        </a>
        ,{" "}
        <a href={BSIBOT_LINKS.claude} target="_blank" rel={EXTERNAL_LINK_REL}>
          Claude Code
        </a>
        , Gemini, Grok e OpenCode, ou conectar um endpoint de API compatível. O FronBot cuida das ferramentas dos
        provedores nos bastidores. Cada agente tem seu próprio espaço de trabalho, conversas salvas e identidade.
      </p>
      <p>
        O FronBot salva conversas e registros do aplicativo em um banco de dados local chamado <code>bsibot.db</code>.
        Os arquivos que seus agentes criam ficam nas pastas de espaço de trabalho deles. O computador ou servidor que
        executa o FronBot guarda a cópia principal desse trabalho. Se você conectar o aplicativo móvel, seu celular
        também guarda uma cópia criptografada dos chats carregados recentemente.
      </p>
      <p>
        <strong>Local primeiro não é o mesmo que offline.</strong> O Codex ainda se comunica com a OpenAI, o Claude com
        a Anthropic, o Grok com a xAI. Para responder a você, o provedor selecionado recebe suas mensagens e o contexto
        de que precisa, que pode incluir trechos de trabalhos anteriores. As páginas no navegador integrado usam a rede,
        e os plugins podem enviar informações aos serviços a que se conectam.
      </p>

      <h2>Anatomia de um agente</h2>
      <p>
        Um agente tem seu próprio espaço de trabalho, conversas, identidade e uma sessão com o provedor selecionado:
      </p>
      <ul>
        <li>
          <strong>Um espaço de trabalho.</strong> Uma pasta para seus arquivos, por padrão em{" "}
          <code>~/FronBot/Agents/&lt;agent-id&gt;</code>. Agentes no mesmo computador ou servidor também podem trocar
          arquivos por meio de <code>~/FronBot/Shared</code>.
        </li>
        <li>
          <strong>Conversas salvas.</strong> Um chat principal e eventuais threads de tarefas separadas. Você pode
          voltar às mensagens anteriores e inspecionar a atividade disponível.
        </li>
        <li>
          <strong>Uma identidade.</strong> Um nome, um avatar, uma função curta e as instruções que você escreveu para
          ele.
        </li>
        <li>
          <strong>Uma sessão do provedor.</strong> A sessão usada pelo provedor selecionado. Ela é separada da sua
          conversa salva no FronBot e pode ser substituída quando o provedor ou a conta mudam.
        </li>
      </ul>
      <p>
        Mude um agente do Codex para o Claude e seus arquivos, conversas salvas e nome continuam no lugar. O FronBot dá
        à nova sessão o histórico de conversa relevante. O estado interno do provedor anterior não é transferido com
        ele, e o histórico salvo completo não é incluído automaticamente em cada solicitação.
      </p>

      <h2>Instale e depois conecte um provedor</h2>
      <p>
        O FronBot roda no macOS 13 ou mais recente em Apple silicon ou Intel, no Windows 10 ou mais recente em x64 e no
        Linux x64 ou arm64 como AppImage. Baixe o instalador em{" "}
        <a href={BSIBOT_LINKS.releases} target="_blank" rel={EXTERNAL_LINK_REL}>
          GitHub Releases
        </a>
        . O instalador do Windows tem assinatura de código, mas o SmartScreen ainda pode exibir um aviso para uma versão
        nova. Confira o checksum da versão antes de executá-lo. No Ubuntu 23.10 ou mais recente e no Debian 13, o
        AppImage precisa antes de um perfil do AppArmor.{" "}
        <a href={BSIBOT_LINKS.documentation} target="_blank" rel={EXTERNAL_LINK_REL}>
          O README
        </a>{" "}
        traz os dois comandos que o instalam.
      </p>
      <p>
        Depois escolha um provedor. Na configuração inicial, em Configurações ou no seletor de modelo, selecione um e
        pressione <strong>Baixar</strong> se ele precisar de uma ferramenta do provedor. O FronBot pode baixar e
        gerenciar essa ferramenta para você e verifica atualizações automaticamente. Ele também pode usar uma instalação
        compatível que já exista no computador que executa o agente. As configurações do provedor mostram qual versão
        está em execução.
      </p>
      <p>
        Siga as etapas de login do provedor no FronBot ou adicione uma chave de API, se o provedor usar uma. Alguns
        provedores podem reutilizar um login já existente no computador que executa o agente. Você não precisa de uma
        configuração de terminal existente para usar os provedores que o FronBot pode instalar para você.
      </p>
      <ArticleImage
        src={providers}
        alt="Configurações de Provedores do FronBot com o ChatGPT selecionado como provedor padrão e a lista Conectados abaixo."
        width={1415}
        height={1111}
        mountOn="Como usar o FronBot: configure seu primeiro agente de IA"
        caption="Abra Provedores em Configurações para ver quais provedores estão conectados e escolher o padrão para novos agentes."
      />

      <h2>Sua primeira tarefa</h2>
      <p>
        Crie um agente, dê um nome a ele e escolha um provedor conectado e um modelo. Use as instruções para descrever o
        trabalho em que ele deve ajudar. Depois dê a ele uma tarefa pequena cujo resultado você consiga conferir. Por
        exemplo, anexe um documento e peça: “Leia este documento, liste as três decisões que preciso tomar e salve um
        resumo no seu espaço de trabalho.”
      </p>
      <p>
        Depois olhe a atividade abaixo da resposta, e não apenas a resposta. A thread mostra os arquivos que o agente
        abriu e os comandos que executou. É assim que você percebe se ele fez o trabalho ou apenas o descreveu.
      </p>

      <h2>Escolha as permissões do seu agente</h2>
      <p>
        Abra <strong>Permissões</strong> nas configurações do agente para escolher <strong>Espaço de trabalho</strong>,{" "}
        <strong>Perguntar antes</strong> ou <strong>Acesso completo</strong>. Espaço de trabalho limita as alterações de
        arquivos ao espaço de trabalho do agente, à pasta compartilhada, às pastas temporárias e a quaisquer pastas
        extras que você tenha permitido. Ele não bloqueia toda leitura de arquivos nem o acesso à rede. As configurações
        explicam quais restrições o provedor selecionado e o sistema operacional comportam.
      </p>
      <p>
        Perguntar antes mantém visíveis as solicitações de aprovação das ferramentas do FronBot e da publicação de
        sites, junto com as solicitações do provedor. Acesso completo permite que o agente aja sem aprovações de rotina
        e altere arquivos que a sua conta do sistema operacional alcança. Perguntas, login e algumas etapas do navegador
        ainda podem precisar da sua intervenção. O Computer Use e o navegador do FronBot não se limitam ao espaço de
        trabalho; o Computer Use tem uma chave própria.
      </p>
      <p>
        O que o aplicativo envia, e o que ele nunca envia, está descrito no{" "}
        <a href={BSIBOT_LINKS.privacy} target="_blank" rel={EXTERNAL_LINK_REL}>
          documento de privacidade
        </a>
        .
      </p>
      <ArticleImage
        src={agentPermissions}
        alt="Permissões do agente com o menu Acesso aberto, mostrando Espaço de trabalho, Perguntar antes e Acesso completo."
        width={724}
        height={1184}
        mountOn="Como usar o FronBot: configure seu primeiro agente de IA"
        caption="O menu Acesso define as permissões deste agente. O Computer Use tem uma chave própria logo abaixo."
      />

      <h2>Canais: mais de um agente na mesma coisa</h2>
      <p>
        Um canal reúne vários agentes em uma só conversa. Você pode se dirigir a um agente, pedir a opinião de vários ou
        pedir a um coordenador que divida o trabalho e combine os resultados. Cada tarefa atribuída tem um responsável,
        e as atribuições e os resultados aparecem na conversa.
      </p>
      <p>
        Dê aos agentes trabalhos distintos: um redige, um confere as fontes e um coordena o trabalho. Peça ao
        coordenador que atribua cada parte e combine os resultados. Uma mensagem que menciona outro agente nem sempre é
        uma atribuição para iniciar o trabalho.
      </p>
      <p>
        Você pode interromper uma tarefa e depois escolher <strong>Continuar</strong>, <strong>Reatribuir</strong> ou{" "}
        <strong>Cancelar tarefa</strong> no cartão da tarefa interrompida. <strong>Excluir canal</strong> move um canal
        para <strong>Canais excluídos</strong>, onde você pode visualizá-lo ou escolher <strong>Restaurar canal</strong>
        .
      </p>
      <ArticleImage
        src={aChannel}
        alt="Um canal chamado Launch room. O Chief atribui a nota de versão ao Launch, o Research relata quais afirmações de desempenho conseguiu verificar e o Launch publica o rascunho final como um arquivo com link."
        width={2400}
        height={1090}
        mountOn="Como usar o FronBot: configure seu primeiro agente de IA"
        caption="Uma conversa mostra quem assumiu cada tarefa e os resultados que devolveu."
      />
      <p>
        Os agentes também podem trocar atualizações fora de um canal. No chat do Developer abaixo, o agente recebe uma
        atualização do Boss e relata o que alterou e o que ainda impede a publicação.
      </p>
      <ArticleImage
        src={agentCollaboration}
        alt="Chat do Developer mostrando uma mensagem do Boss, atualizações sobre uma página criada a partir de arquivos compartilhados e um relatório enviado ao Boss e ao Designer."
        width={1587}
        height={991}
        mountOn="Como usar o FronBot: configure seu primeiro agente de IA"
        caption="O chat do Developer mostra mensagens entre agentes, links para arquivos compartilhados e o status mais recente."
      />

      <h2>Rotinas: o trabalho que se repete</h2>
      <p>
        Uma rotina repete uma instrução em um horário programado. Ela pode ser executada no chat principal do agente ou
        em uma thread separada. Cada execução inicia uma nova sessão do provedor com o histórico recente de conversa
        selecionado. O resultado e o histórico de execuções continuam disponíveis para você conferir.
      </p>
      <p>
        Faça de “nada a relatar” um resultado aceitável quando não houver informação nova. O computador ou servidor que
        executa o FronBot precisa estar disponível quando a rotina for executada.
      </p>
      <ArticleImage
        src={aRoutine}
        alt="Uma rotina em uma thread. Dois marcadores de rotina acionada ficam acima de suas instruções, e um painel lateral mostra o agendamento, nos dias úteis às 9h, com uma execução bem-sucedida ontem."
        width={1696}
        height={664}
        mountOn="Como usar o FronBot: configure seu primeiro agente de IA"
        caption="A thread marca quais turnos uma rotina iniciou, para que uma resposta agendada nunca pareça uma resposta que você pediu."
      />

      <h2>Sua equipe, no seu próprio computador</h2>
      <p>
        Você pode convidar pessoas para se conectarem ao mesmo computador ou servidor do FronBot. Compartilhar o acesso
        não inicia uma segunda instância. Chats e arquivos trafegam por uma conexão criptografada até esse computador,
        diretamente quando possível ou por um relay criptografado. Nessa conexão, o Signal cuida da configuração.
      </p>
      <p>
        O serviço de contas do FronBot armazena dados de conta, avatares, configuração do host, associações, convites e
        registros de sessão lógica. O banco de dados dele não armazena os chats, arquivos nem comandos enviados pela
        conexão ao seu computador ou servidor do FronBot.
      </p>

      <h2>Próximos passos</h2>
      <p>
        <Link to="/news">A seção de notícias</Link> é onde escrevo sobre as decisões por trás dessas partes.{" "}
        <Link to="/guides">A seção de guias</Link> é onde as páginas de instruções ficam reunidas. O{" "}
        <a href={BSIBOT_LINKS.repository} target="_blank" rel={EXTERNAL_LINK_REL}>
          repositório
        </a>{" "}
        guarda o código, e{" "}
        <a href={BSIBOT_LINKS.releases} target="_blank" rel={EXTERNAL_LINK_REL}>
          a página de versões
        </a>{" "}
        guarda todas as builds.
      </p>
      <p>
        Se alguma etapa não corresponder ao que você vê, diga-me qual versão do FronBot você usa e onde ficou preso.
      </p>
    </>
  );
}
