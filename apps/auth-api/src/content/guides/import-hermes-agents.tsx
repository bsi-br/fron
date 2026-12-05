import { ArticleImage } from "../../components/content/ArticleMedia";
import importFinished from "./media/import-hermes-agents/import-finished.png";
import importSource from "./media/import-hermes-agents/import-source.png";
import installCommand from "./media/import-hermes-agents/install-command.png";
import manualSetup from "./media/import-hermes-agents/manual-setup.png";
import readFolder from "./media/import-hermes-agents/read-folder.png";
import reviewProfiles from "./media/import-hermes-agents/review-profiles.png";

export function ImportHermesAgents() {
  return (
    <>
      <p>
        Você pode levar a sua configuração do Hermes Agent para o FronBot sem recriar cada agente do zero. Cada perfil
        do Hermes vira um agente do FronBot, com as próprias instruções, as memórias salvas e as skills personalizadas,
        quando houver.
      </p>

      <p>
        O FronBot mostra o que encontrou antes de você importar. Você escolhe os perfis que quer trazer, confere quais
        itens serão movidos e permite os itens opcionais que quiser incluir. Os seus perfis originais do Hermes ficam
        onde estão.
      </p>

      <h2>Antes de começar</h2>

      <p>
        Atualize o FronBot e decida onde os agentes importados devem ficar. Para o método da pasta abaixo, use o app do
        FronBot para desktop no mesmo computador do Hermes e selecione esse computador como destino.
      </p>

      <p>
        Se o Hermes está em outro computador, ou se você usa o FronBot no navegador ou em um servidor conectado, use o
        método de exportação em ZIP mais adiante neste guia.
      </p>

      <h2>1. Abra Importar no FronBot</h2>

      <p>
        Abra <strong>Configurações do servidor → Importar</strong> e escolha <strong>Hermes Agent</strong>.
      </p>
      <ArticleImage
        src={importSource}
        alt="Configurações de importação do FronBot com Hermes Agent, Grok Bot e outro computador FronBot como opções de origem."
        width={1184}
        height={737}
        caption="Escolha Hermes Agent nas configurações de importação."
      />

      <p>Escolha a opção que corresponde ao lugar onde o Hermes roda e a como você quer preparar a importação.</p>

      <h2>2. Escolha uma opção de importação</h2>

      <table>
        <thead>
          <tr>
            <th>Opção no FronBot</th>
            <th>Quando usar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Ler este computador</strong>
            </td>
            <td>O Hermes está no mesmo computador do app do FronBot para desktop. Não precisa de ZIP.</td>
          </tr>
          <tr>
            <td>
              <strong>Instalar com um comando</strong>
            </td>
            <td>Adicione a skill de exportação no Hermes com um comando e depois importe o ZIP dela no FronBot.</td>
          </tr>
          <tr>
            <td>
              <strong>Configurar manualmente</strong>
            </td>
            <td>
              Salve você mesmo o arquivo de skill fornecido no Hermes e depois use o mesmo fluxo de exportação em ZIP.
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Nas duas opções com ZIP, prepare a exportação no computador onde o Hermes roda. Depois você pode importá-la pelo
        app do FronBot para desktop, pelo navegador ou por um servidor conectado.
      </p>

      <h3>Opção 1: Ler este computador</h3>

      <p>
        Selecione <strong>Ler a pasta do Hermes</strong>. O FronBot lê os perfis que encontrar sem alterar a pasta do
        Hermes.
      </p>
      <ArticleImage
        src={readFolder}
        alt="Controles de importação do Hermes com Ler este computador selecionado e o botão Ler a pasta do Hermes."
        width={1184}
        height={430}
        caption="Ler este computador: abra diretamente os perfis locais do Hermes."
      />

      <p>
        A pasta usual é <code>~/.hermes</code>. Se o FronBot não encontrar os seus perfis, use{" "}
        <strong>Escolher a pasta do Hermes</strong> e selecione a pasta que a sua instalação usa. Na prévia dos perfis,{" "}
        <strong>Escolher outra pasta</strong> permite mudá-la.
      </p>

      <p>Você não precisa criar um ZIP neste método. O FronBot leva você direto aos perfis que encontrou.</p>

      <p>Depois que a pasta for lida, continue no passo 3 para revisar os perfis.</p>

      <h3>Opção 2: Instalar com um comando</h3>

      <p>
        Esta opção adiciona a skill de exportação do FronBot ao Hermes. Ela é útil quando o Hermes roda em outro
        computador ou quando você quer importar pelo navegador ou para um servidor FronBot conectado.
      </p>

      <p>
        Em <strong>Configurações do servidor → Importar → Hermes Agent</strong>, escolha{" "}
        <strong>Instalar com um comando</strong>. Copie o comando para um chat do Hermes:
      </p>
      <ArticleImage
        src={installCommand}
        alt="Controles de importação do Hermes com Instalar com um comando selecionado, mostrando o comando de instalação da skill."
        width={1184}
        height={430}
        caption="Instalar com um comando: adicione a skill de exportação a partir de um chat do Hermes."
      />

      <pre>
        <code>/skills install bsi-br/fron/resources/agent-import/hermes-agent</code>
      </pre>

      <p>O Hermes analisa a skill antes de instalá-la. Se preferir o terminal, use:</p>

      <pre>
        <code>hermes skills install bsi-br/fron/resources/agent-import/hermes-agent</code>
      </pre>

      <p>Depois de instalar a skill, siga os passos de exportação em ZIP abaixo.</p>

      <h3>Opção 3: Configurar manualmente</h3>

      <p>
        Use esta opção se preferir adicionar a skill de exportação como um arquivo. Na página de importação do Hermes
        Agent no FronBot, escolha <strong>Configurar manualmente</strong>.
      </p>
      <ArticleImage
        src={manualSetup}
        alt="Controles de importação do Hermes com Configurar manualmente selecionado e as ações Copiar e Salvar arquivo para o SKILL.md."
        width={1184}
        height={430}
        caption="Configurar manualmente: copie ou salve o arquivo da skill de exportação no Hermes."
      />

      <p>
        Selecione <strong>Salvar arquivo…</strong> para salvar o <code>SKILL.md</code> fornecido, ou use{" "}
        <strong>Copiar</strong> e cole o conteúdo completo em um arquivo com esse nome.
      </p>

      <p>
        Salve-o em <code>~/.hermes/skills/bsibot-export/SKILL.md</code>. Se a sua instalação do Hermes usa outra pasta
        base, coloque-o nessa pasta, em <code>skills/bsibot-export/SKILL.md</code>. Crie a pasta{" "}
        <code>bsibot-export</code> se for preciso.
      </p>

      <p>
        Inicie um novo chat do Hermes para que ele encontre a skill. A exportação deixa essa skill auxiliar fora do ZIP.
        Você não precisa executar também o comando de instalação.
      </p>

      <h3>Exporte um ZIP nas opções 2 e 3</h3>

      <p>
        Tanto <strong>Instalar com um comando</strong> quanto <strong>Configurar manualmente</strong> continuam no mesmo
        passo de exportação. No Hermes, envie:
      </p>

      <pre>
        <code>/bsibot-export</code>
      </pre>

      <p>
        Escolha os perfis que você quer exportar e aguarde o ZIP concluído em Downloads. O nome dele será parecido com{" "}
        <code>bsibot-export-hermes-2026-10-28.zip</code>.
      </p>

      <p>
        Esta exportação pode levar a sua persona, as memórias salvas, as skills personalizadas e as tarefas recorrentes
        compatíveis. Ela deixa de fora credenciais, sessões de chat, skills integradas e configurações de servidores
        MCP. A skill de exportação em ZIP também deixa de fora tarefas únicas; leia o resumo dela com os itens
        ignorados.
      </p>

      <p>
        Volte ao FronBot, selecione <strong>Escolher arquivo de exportação</strong> e escolha o ZIP concluído sem
        descompactá-lo. O FronBot abre uma prévia. Continue no passo 3 para revisá-la antes de importar.
      </p>

      <h2>3. Revise o que será movido</h2>

      <p>
        Você pode revisar a importação antes de o FronBot adicionar os agentes. A prévia depende de você ter lido a
        pasta do Hermes ou selecionado um ZIP.
      </p>

      <h3>Se você leu a pasta do Hermes</h3>

      <p>
        Use a caixa de seleção ao lado de cada perfil para escolher quais agentes você quer no FronBot. Você pode
        começar com um perfil e trazer os outros depois. O perfil padrão aparece como <strong>Hermes</strong>; os perfis
        nomeados aparecem separadamente.
      </p>

      <p>
        Expanda a contagem de itens ao lado de um perfil, como <strong>4 itens</strong>, para ver o conteúdo dele. Os
        rótulos explicam o que vai acontecer:
      </p>

      <ul>
        <li>
          <strong>Importações</strong> significa que o item virá junto com o perfil selecionado.
        </li>
        <li>
          <strong>Permitir</strong> significa que o item precisa de uma escolha separada antes de poder ser incluído.
          Por exemplo, uma skill personalizada que executa código precisa da sua aprovação.
        </li>
        <li>
          <strong>Não importado</strong> significa que o item vai ficar para trás. Leia o motivo mostrado embaixo dele.
        </li>
      </ul>

      <p>
        No exemplo abaixo, o <code>SOUL.md</code> vira as instruções do agente. As skills integradas do Hermes, os
        segredos e as sessões anteriores aparecem como <strong>Não importado</strong>. A sua lista pode ter itens e
        contagens diferentes.
      </p>
      <ArticleImage
        src={reviewProfiles}
        alt="Um perfil do Hermes selecionado com o SOUL.md marcado como Importações, as skills integradas, os segredos e as sessões anteriores marcados como Não importado e um botão Importar 1 agente."
        width={1504}
        height={1177}
        caption="Selecione os perfis que você quer e confira o que é importado e o que fica no Hermes."
      />

      <p>
        Se um perfil tem memórias salvas, o FronBot pode trazer as entradas do <code>MEMORY.md</code> e do{" "}
        <code>USER.md</code>. As skills personalizadas também podem vir; as skills integradas ao Hermes ficam de fora.
        Se o perfil só tem o texto de persona inicial do Hermes, o novo agente mantém as instruções iniciais do FronBot.
      </p>

      <p>
        As tarefas agendadas compatíveis viram rotinas do FronBot. Confira os horários e o estado de ativação antes de
        importar: rotinas ativas podem continuar ativas. Tarefas que só executam um script e agendamentos sem suporte
        ficam de fora, com um motivo.
      </p>

      <p>
        Se a lista incluir servidores MCP, eles são conexões com ferramentas e serviços. Você pode permitir que as
        configurações de conexão compatíveis sejam adicionadas. Elas chegam desativadas, com os valores sensíveis de
        conexão apagados, para você conferir antes de usar.
      </p>

      <h3>Se você selecionou um ZIP</h3>

      <p>
        Selecione os agentes que você quer na prévia do ZIP. Confira a contagem de memórias, skills, rotinas e arquivos
        incluídos e leia os avisos sobre itens que não serão movidos.
      </p>

      <p>
        Uma importação por ZIP cria agentes separados. Se um nome já existir, o FronBot pede que você confirme a
        duplicata ao iniciar a importação. Ela não oferece a atualização de perfil vinculado do método da pasta.
      </p>

      <h2>4. Importe os agentes selecionados</h2>

      <p>
        Confira os agentes selecionados e os itens que você permitiu e depois selecione o botão Importar. O rótulo dele
        mostra a sua seleção, como <strong>Importar 1 agente</strong>.
      </p>

      <p>
        Quando o processo terminar, o FronBot mostra <strong>Importação concluída</strong> e lista os agentes
        importados. Leia os avisos ou os resultados <strong>Não importado</strong> e depois abra um agente da lista ou
        selecione <strong>Concluído</strong>.
      </p>
      <ArticleImage
        src={importFinished}
        alt="Resultado da importação do Hermes Agent mostrando Importação concluída, 1 agente importado, o agente Hermes e um botão Concluído."
        width={1504}
        height={669}
        caption="A tela de resultado lista os agentes importados para o FronBot."
      />

      <p>
        Se você ler a mesma pasta do Hermes de novo mais tarde, o FronBot reconhece os perfis que já importou.{" "}
        <strong>Atualizar</strong> atualiza o agente vinculado e mantém os chats dele no FronBot.{" "}
        <strong>Deixar como está</strong> mantém esse agente como ele é.
      </p>

      <h2>5. Confira o agente antes da primeira tarefa</h2>

      <p>
        Abra o agente importado e confira as instruções, as memórias, as skills e as rotinas dele. Escolha o provedor e
        o modelo que você quer que ele use no FronBot e conclua o login de que ele precisar.
      </p>

      <p>
        Se uma persona personalizada era longa demais para o campo de instruções, a importação da pasta salva a versão
        completa em <code>imported/hermes/SOUL.md</code> e deixa uma instrução mais curta apontando para ela.
      </p>

      <p>
        Se você permitiu configurações de MCP, confira-as no FronBot em Marketplace, Apps, informe os valores exigidos e
        ative a conexão quando estiver pronto. As conexões de mensagens e os backends de terminal do Hermes também
        precisam ser configurados para a forma como você trabalha no FronBot.
      </p>

      <p>
        Documentos de projeto e um diretório de trabalho completo não fazem parte da importação padrão de perfil do
        Hermes. Traga separadamente os arquivos de que o seu agente precisa.
      </p>

      <p>Um bom primeiro pedido é:</p>

      <blockquote>
        <p>
          Confira suas instruções, memórias salvas e habilidades instaladas. Diga quais ferramentas e arquivos estão
          disponíveis e quais conexões ainda precisam ser configuradas. Não envie mensagens, não publique conteúdo nem
          altere arquivos do projeto.
        </p>
      </blockquote>

      <h2>O que fica no Hermes?</h2>

      <p>
        O histórico completo dos chats fica no Hermes. O FronBot traz as entradas de memória salvas, dentro dos limites
        de memória dele. Leia os avisos para ver o que não pôde ser incluído.
      </p>

      <p>
        Arquivos de credenciais e sessões de login não são transferidos. Reconecte provedores e serviços no FronBot.
        Confira também qualquer informação sensível que você possa ter escrito nas suas próprias instruções ou memórias.
      </p>

      <p>
        No método da pasta, o leitor deixa os perfis de origem sem alterações. Em uma importação por ZIP para um
        servidor conectado, o arquivo passa pela conexão com o host até o computador que executa esse servidor. Confira
        o destino selecionado antes de importar.
      </p>

      <h2>Perguntas frequentes</h2>

      <p>
        <strong>Cada perfil do Hermes vira um agente separado?</strong> Sim. Selecione os perfis que você quer na tela
        de prévia.
      </p>

      <p>
        <strong>Posso manter a mesma personalidade e as mesmas memórias?</strong> A sua persona personalizada e as
        entradas de memória salvas podem ser trazidas. Um modelo ou um conjunto de ferramentas diferente ainda pode
        mudar o comportamento do agente, então comece com uma tarefa pequena.
      </p>

      <p>
        <strong>Todas as ferramentas vão funcionar de imediato?</strong> Alguns itens precisam da sua aprovação ou de
        uma nova conexão. As configurações de MCP importadas de uma pasta chegam desativadas. Logins de provedores,
        credenciais e conexões de mensagens precisam ser configurados de novo.
      </p>
    </>
  );
}
