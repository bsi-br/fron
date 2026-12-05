import { ArticleImage } from "../../components/content/ArticleMedia";
import addMigrator from "./media/import-grok-bot-agents/add-migrator.png";
import exportInstructions from "./media/import-grok-bot-agents/export-instructions.png";
import importSource from "./media/import-grok-bot-agents/import-source.png";

export function ImportGrokBotAgents() {
  return (
    <>
      <p>
        Você pode trazer os seus agentes do Grok Bot para o FronBot sem refazer a configuração de cada um. Um agente de
        exportação no Grok Bot reúne os agentes que você escolher em um arquivo ZIP. O FronBot lê esse arquivo, mostra
        uma prévia e cria os agentes selecionados.
      </p>

      <p>
        A importação pode levar instruções, avatares, skills, rotinas, memórias e, opcionalmente, arquivos do workspace.
        Conversas em grupo podem virar canais do FronBot. As transcrições originais das conversas não são transferidas:
        em vez disso, o agente de exportação salva os fatos importantes delas como memórias.
      </p>

      <h2>Antes de começar</h2>

      <p>
        Atualize o FronBot e decida onde os agentes devem ficar: neste computador ou em um servidor FronBot em que você
        entrou. A importação vai para o servidor cujas configurações você abrir.
      </p>

      <p>
        Você também vai precisar de acesso aos seus agentes no Grok Bot e de um lugar para salvar o arquivo de
        exportação. Você pode continuar usando os originais enquanto confere as cópias no FronBot.
      </p>

      <h2>1. Abra Importar no FronBot</h2>

      <p>
        Abra <strong>Configurações do servidor → Importar</strong> e escolha <strong>Grok Bot</strong>.
      </p>
      <ArticleImage
        src={importSource}
        alt="Configurações de importação do FronBot mostrando o Grok Bot como origem da importação."
        width={1184}
        height={737}
        caption="Escolha o Grok Bot como origem da importação no FronBot."
      />

      <p>
        A página mostra as instruções de exportação e um cartão de <strong>exportação do FronBot</strong>. Selecione{" "}
        <strong>Abrir o agente de exportação</strong>. Isso abre a página do Grok Bot para o{" "}
        <strong>Migrator by FronBot</strong>, o agente preparado para esta tarefa.
      </p>

      <p>
        Adicione-o ao Grok Bot. Ele é um agente de exportação separado; você não precisa substituir as instruções de um
        agente que já usa.
      </p>
      <ArticleImage
        src={addMigrator}
        alt="Migrator by FronBot no Grok Bot, com o botão Add Bot."
        width={880}
        height={962}
        caption="Adicione o Migrator by FronBot ao Grok Bot."
      />

      <h2>2. Peça ao agente de exportação que prepare os seus agentes</h2>

      <p>Envie esta mensagem na conversa do agente de exportação no Grok Bot:</p>

      <blockquote>
        <p>Export my agents for FronBot</p>
      </blockquote>
      <ArticleImage
        src={exportInstructions}
        alt="Instruções do FronBot para adicionar o agente de exportação do Grok Bot, pedir uma exportação e escolher o arquivo ZIP."
        width={1184}
        height={1127}
        caption="Use a mensagem de exportação mostrada no FronBot e volte com o arquivo ZIP pronto."
      />

      <p>
        Ele deve listar os agentes e as conversas em grupo que encontrar e depois perguntar quais você quer e se deve
        incluir arquivos do workspace. Escolha um conjunto pequeno na primeira importação se quiser conferir o resultado
        antes de mover o restante.
      </p>

      <p>
        Incluir arquivos leva junto os documentos de trabalho selecionados. Deixá-los de fora gera uma exportação menor.
        A skill de exportação orienta o agente a excluir arquivos de credenciais, senhas, tokens e outros segredos;
        mantenha esses itens fora de qualquer material que você incluir.
      </p>

      <p>
        O agente de exportação deixa a si mesmo fora do arquivo. Ele também deixa de fora a própria skill de exportação.
      </p>

      <h2>3. Salve o arquivo ZIP</h2>

      <p>
        Quando a exportação terminar, o agente deve entregar um arquivo em <strong>Downloads</strong>, com nome parecido
        com <code>bsibot-export-2026-10-27.zip</code>. A data no nome depende de quando você exporta.
      </p>

      <p>
        Use o arquivo ZIP concluído. Não o descompacte nem selecione um arquivo temporário <code>.zip.part</code>.
      </p>

      <p>
        Leia o resumo do agente de exportação sobre o que ele incluiu e o que não conseguiu ler. Se faltar um agente ou
        arquivo importante, peça que ele corrija a exportação antes de continuar.
      </p>

      <h2>4. Revise a exportação no FronBot</h2>

      <p>
        Volte para <strong>Configurações do servidor → Importar → Grok Bot</strong> e selecione{" "}
        <strong>Escolher arquivo de exportação</strong>.
      </p>

      <p>
        O FronBot mostra os agentes antes de importá-los, com a contagem de itens como skills, rotinas, memórias e
        arquivos. Se a exportação incluir conversas em grupo, revise os canais também. Para um canal ser importado, ao
        menos um dos agentes dele precisa estar selecionado.
      </p>

      <p>
        Selecione os agentes e os canais que você quer. Leia os avisos sobre itens que não serão movidos e depois use o
        botão Importar, que mostra a contagem selecionada.
      </p>

      <p>
        Se já existir um agente com o mesmo nome, o FronBot pede que você confirme a duplicata. Uma importação por ZIP
        cria um agente separado; ela não atualiza o existente.
      </p>

      <h2>5. Confira o resultado</h2>

      <p>
        A tela <strong>Importação concluída</strong> lista o que foi importado e o que foi ignorado. Abra um agente
        importado e confira as instruções, as memórias, as skills e as rotinas dele.
      </p>

      <p>
        Os arquivos do workspace incluídos na exportação ficam em uma pasta <code>imported/</code> dentro do workspace
        do agente no FronBot. Se as instruções originais eram longas, a exportação pode manter uma versão curta nas
        instruções e colocar o texto completo em <code>imported/INSTRUCTIONS.md</code>.
      </p>

      <p>
        Escolha o provedor e o modelo que você quer usar no FronBot e conclua o login que ele exigir. Mover a
        configuração de um agente não transfere uma assinatura nem uma sessão de login do Grok Bot.
      </p>

      <p>
        Revise as rotinas ativas e os horários delas antes de confiar nelas. Depois, dê ao agente uma tarefa pequena,
        como:
      </p>

      <blockquote>
        <p>
          Leia as instruções e memórias importadas, liste os arquivos que você encontrar em imported/ e me diga o que
          precisa ser configurado antes de continuar o meu trabalho. Não envie nem publique nada.
        </p>
      </blockquote>

      <h2>O que é movido e o que fica para trás?</h2>

      <p>
        A exportação foi pensada para levar o nome, a função, as instruções, o avatar, as skills, as rotinas compatíveis
        e as memórias do agente. Os arquivos de trabalho selecionados são opcionais. A configuração, os membros e os
        fatos salvos de uma conversa em grupo podem virar canais e memórias de canal.
      </p>

      <p>
        As conversas originais não viram histórico de chat do FronBot. As memórias são um resumo de fatos selecionados,
        então confira se as preferências, as decisões e o trabalho em andamento que importam para você estão
        representados corretamente. O acesso a provedores e a serviços externos pode precisar ser conectado de novo.
      </p>

      <p>
        Em uma importação para este computador, o FronBot lê o ZIP localmente. Em um servidor conectado, o ZIP é enviado
        pela conexão criptografada com o host até o computador que executa esse servidor. Se uma exportação remota for
        grande demais, tente com menos agentes ou deixe os arquivos do workspace de fora.
      </p>

      <h2>Se a importação não funcionar</h2>

      <p>
        Se você não encontra a origem Grok Bot, confira se o FronBot está atualizado e se você abriu as configurações do
        servidor certo.
      </p>

      <p>
        Se o ZIP for rejeitado, peça ao agente de exportação que o refaça usando a skill de exportação do FronBot. Ele
        precisa do formato de importação do FronBot; um backup geral do workspace do Grok Bot não é o mesmo arquivo.
      </p>

      <p>
        Se só parte da importação der certo, leia <strong>Não importado</strong> e os avisos antes de tentar de novo.
        Selecione os agentes que faltam na nova tentativa para não criar cópias extras de agentes que já chegaram.
      </p>

      <h2>Perguntas frequentes</h2>

      <p>
        <strong>Vou manter todo o meu histórico de chat?</strong> Não. O agente de exportação transforma fatos
        importantes em memórias. As mensagens originais e o histórico completo das conversas não são importados.
      </p>

      <p>
        <strong>Posso mover só um agente?</strong> Sim. Escolha-o ao preparar a exportação ou selecione só esse agente
        na prévia do FronBot.
      </p>

      <p>
        <strong>E se eu não conseguir instalar o agente de exportação pronto?</strong> O FronBot também oferece{" "}
        <strong>Configurar manualmente</strong>. Copie ou salve o <code>SKILL.md</code> fornecido, adicione-o a um
        agente de exportação separado no Grok Bot e envie a mesma mensagem de exportação.
      </p>
    </>
  );
}
