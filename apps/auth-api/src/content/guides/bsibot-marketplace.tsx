import { ArticleImage } from "../../components/content/ArticleMedia";
import agentDetail from "./media/bsibot-marketplace/agent-detail.png";
import githubPlugin from "./media/bsibot-marketplace/github-plugin.png";
import marketplace from "./media/bsibot-marketplace/marketplace.png";
import marketplaceMenu from "./media/bsibot-marketplace/marketplace-menu.png";

const GUIDE_TITLE = "Como usar o Marketplace do FronBot: agentes, habilidades e plugins";

export function BsiBotMarketplace() {
  return (
    <>
      <p>
        Um agente útil precisa de mais do que um nome. Ele precisa de instruções para o trabalho que faz e pode ter
        habilidades ou rotinas também. O Marketplace do FronBot permite adicionar um agente que outra pessoa
        compartilhou, encontrar plugins e habilidades para os seus agentes ou enviar um agente que você criou.
      </p>

      <h2>Explore o Marketplace</h2>
      <p>
        No app para desktop, clique no ícone de peça de quebra-cabeça no topo da barra lateral do FronBot. O Marketplace
        tem três abas: <strong>Agentes</strong>, <strong>Plugins</strong> e <strong>Habilidades</strong>. Você pode
        navegar pelos itens por categoria ou buscar um criador ou item pelo nome. Abra um item para ver o que ele faz
        antes de adicioná-lo.
      </p>
      <ArticleImage
        src={marketplace}
        alt="Marketplace do FronBot com a aba Agentes selecionada e as abas Plugins e Habilidades visíveis. Os agentes são agrupados por categoria."
        width={2052}
        height={1374}
        mountOn={GUIDE_TITLE}
        caption="Agentes, plugins e habilidades têm, cada um, a sua própria aba no Marketplace."
      />

      <h2>Adicione um agente pelo Marketplace</h2>
      <p>
        Na aba <strong>Agentes</strong>, abra um item e leia as instruções dele. Elas dizem o que o agente deve fazer e
        como ele aborda o trabalho. Um item também pode incluir habilidades (guias para tarefas específicas) e rotinas
        (tarefas que o agente pode executar em um horário programado).
      </p>
      <ArticleImage
        src={agentDetail}
        alt="O item do agente Code Review Partner, mostrando suas instruções, habilidades e o botão Instalar agente."
        width={2086}
        height={1412}
        mountOn={GUIDE_TITLE}
        caption="Leia as instruções do agente e confira as habilidades e rotinas incluídas antes de instalar."
      />
      <p>
        Se a configuração servir, selecione <strong>Instalar agente</strong>. O FronBot adiciona uma cópia da
        configuração do agente, e não as conversas, memórias, configurações de modelo ou arquivos de workspace do
        criador. Escolha o provedor que você quer usar e ajuste as instruções para o seu projeto. Confira também as
        rotinas: as marcadas como ativas na configuração compartilhada continuam ativas depois da instalação.
      </p>

      <h2>Adicione um plugin ou uma habilidade a um agente</h2>
      <p>
        Um plugin conecta um agente a um app ou serviço. Abra um item de plugin para ver o que ele faz e as tarefas de
        exemplo que ele aceita. Escolha um agente e selecione <strong>Instalar plugin</strong>. Se o plugin incluir
        habilidades, elas são adicionadas ao agente que você escolheu. A conexão com o app em si fica salva no
        computador que executa o FronBot. Alguns plugins também exigem que você entre na sua conta ou informe uma
        credencial antes de funcionarem.
      </p>
      <ArticleImage
        src={githubPlugin}
        alt="O item do plugin GitHub, com exemplos de pedidos, um agente selecionado e o botão Instalar plugin."
        width={2086}
        height={1408}
        mountOn={GUIDE_TITLE}
        caption="O item do plugin GitHub mostra tarefas de exemplo e qual agente vai receber as habilidades dele."
      />
      <p>
        Uma habilidade é um conjunto de instruções para um tipo específico de tarefa. Na aba{" "}
        <strong>Habilidades</strong>, abra um item, escolha um agente e selecione <strong>Instalar habilidade</strong>.
        Uma habilidade orienta como o agente trabalha; um plugin dá a ele uma conexão com outro serviço.
      </p>
      <p>
        Confira o acesso que um plugin exige antes de instalá-lo. O plugin GitHub, por exemplo, pode trabalhar com os
        repositórios que o seu token de acesso pessoal alcança. O token fica salvo no seu computador, mas é enviado ao
        serviço remoto do GitHub junto com as solicitações. Dê a ele apenas o acesso que você aceita compartilhar.
      </p>

      <h2>Envie o seu agente ao Marketplace</h2>
      <p>
        Para compartilhar um agente, abra o menu de três pontos no Marketplace e selecione{" "}
        <strong>Adicionar agente</strong>. Antes de enviar, confira as instruções completas, as habilidades e as rotinas
        do agente nas configurações dele. Remova credenciais ou dados privados dessa configuração e confirme que as
        rotinas são adequadas para outra pessoa executar.
      </p>
      <ArticleImage
        src={marketplaceMenu}
        alt="O menu do Marketplace com as opções Descobrir, Meus envios, Adicionar agente e Atualizar."
        width={2322}
        height={1408}
        mountOn={GUIDE_TITLE}
        caption="Use Adicionar agente no menu do Marketplace para iniciar um envio."
      />
      <p>
        Escolha o agente local que você quer compartilhar, revise o nome e a descrição dele e escolha uma categoria. A
        prévia do envio mostra um resumo e a quantidade de habilidades e rotinas incluídas; ela não mostra o conteúdo
        completo. Selecione <strong>Enviar para revisão</strong> quando estiver pronto. Conversas, memórias,
        configurações de modelo e arquivos de workspace não fazem parte do modelo enviado.
      </p>
      <p>
        Você pode acompanhar a revisão em <strong>Meus envios</strong>. Depois que um agente é aprovado, outras pessoas
        podem encontrá-lo e instalá-lo pelo Marketplace. Se precisar revisar um envio, você pode enviar uma nova versão.
      </p>
    </>
  );
}
