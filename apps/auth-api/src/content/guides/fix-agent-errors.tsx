import { Link } from "@tanstack/solid-router";

export function FixAgentErrors() {
  return (
    <>
      <p>
        Agentes de código como OpenCode e Codex às vezes param com um erro técnico curto. O texto vem do programa do
        próprio agente, então muitas vezes ele não diz o que fazer em seguida. Este guia explica cinco erros que as
        pessoas pesquisam, a causa de cada um e como corrigi-lo.
      </p>

      <p>
        As versões mais novas do FronBot mostram uma mensagem clara para a maioria desses erros. Se você ainda vê o
        texto original, atualize o FronBot primeiro. Em um servidor conectado, o servidor também precisa estar na versão
        nova.
      </p>

      <h2>Referência rápida</h2>

      <table>
        <thead>
          <tr>
            <th>Texto do erro</th>
            <th>Agente</th>
            <th>Causa</th>
            <th>Solução</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>Response still truncated after two output token limit continuations</code>
            </td>
            <td>OpenCode</td>
            <td>A resposta passou três vezes do limite de saída do modelo.</td>
            <td>Escolha um esforço menor ou outro modelo, ou defina uma Saída máxima maior.</td>
          </tr>
          <tr>
            <td>
              <code>CERT_NOT_YET_VALID: certificate is not yet valid</code>
            </td>
            <td>Todos</td>
            <td>A data ou a hora do computador está errada.</td>
            <td>Corrija a data e a hora.</td>
          </tr>
          <tr>
            <td>
              <code>paginated_threads is not supported yet</code>
            </td>
            <td>Codex (ChatGPT)</td>
            <td>A nova sessão ainda não tem nenhum turno salvo.</td>
            <td>Nada. Você pode ignorar.</td>
          </tr>
          <tr>
            <td>
              <code>workspace routing discovery unauthorized (401)</code>
            </td>
            <td>Codex (ChatGPT)</td>
            <td>O seu login no ChatGPT expirou.</td>
            <td>Entre no ChatGPT de novo.</td>
          </tr>
          <tr>
            <td>
              <code>workspace routing discovery failed</code>
            </td>
            <td>Codex (ChatGPT)</td>
            <td>O Codex não conseguiu se conectar ao serviço dele.</td>
            <td>Verifique a rede e tente de novo.</td>
          </tr>
        </tbody>
      </table>

      <h2>"Response still truncated after two output token limit continuations"</h2>

      <p>
        O erro completo é{" "}
        <code>Internal error: Response still truncated after two output token limit continuations</code>. Cada modelo
        tem um comprimento máximo para uma resposta, o limite de saída. Quando a resposta chega a ele, o OpenCode pede
        ao modelo que continue. Depois de duas continuações, o OpenCode encerra o turno.
      </p>

      <p>
        Isso costuma acontecer com uma resposta muito longa ou com um esforço de raciocínio alto, que usa a maior parte
        do limite.
      </p>

      <ol>
        <li>Escolha um esforço menor para o agente ou escolha outro modelo.</li>
        <li>
          Se você usa um endpoint personalizado, abra Configurações e depois Provedor personalizado. Clique em Editar no
          endpoint e defina uma Saída máxima maior para este modelo. Use um valor que o modelo aceite.
        </li>
        <li>Envie a mensagem de novo. Para uma tarefa grande, peça o resultado em partes menores ou em um arquivo.</li>
      </ol>

      <h2>"CERT_NOT_YET_VALID: certificate is not yet valid"</h2>

      <p>
        O erro completo é <code>Internal error: CERT_NOT_YET_VALID: certificate is not yet valid</code>. Cada conexão
        segura usa um certificado com uma data de início. Quando o relógio do seu computador está antes dessa data, a
        conexão falha. O certificado está correto; o relógio está errado.
      </p>

      <ol>
        <li>Abra as configurações de data e hora do computador que executa o FronBot.</li>
        <li>Ative a data e hora automáticas ou defina a data, a hora e o fuso horário corretos.</li>
        <li>Envie a mensagem de novo.</li>
      </ol>

      <p>
        Em um servidor, verifique também o relógio do servidor. No Linux, <code>timedatectl</code> mostra a hora e se a
        sincronização de hora está ativada.
      </p>

      <h2>"paginated_threads is not supported yet"</h2>

      <p>
        Este erro pode aparecer quando um agente ChatGPT (Codex) inicia uma nova sessão, por exemplo depois de passar
        para um modelo de reserva. O Codex não consegue ler uma sessão antes de salvar o primeiro turno. O erro é
        inofensivo: o seu agente, os arquivos dele e o histórico estão seguros.
      </p>

      <p>
        Você não precisa fazer nada. Desde a versão 0.53.0, o FronBot não mostra isso como erro. Se você ainda o vê,
        atualize o FronBot.
      </p>

      <h2>"workspace routing discovery unauthorized (401)"</h2>

      <p>
        O Codex mostra este erro quando o seu login no ChatGPT expirou. O código 401 significa que o serviço não aceitou
        o seu login.
      </p>

      <ol>
        <li>Abra o seletor de modelo do agente ou o provedor ChatGPT em Configurações.</li>
        <li>Clique na ação de login e entre no ChatGPT de novo.</li>
        <li>Envie a mensagem de novo. O agente mantém o workspace e a conversa.</li>
      </ol>

      <h2>"workspace routing discovery failed"</h2>

      <p>
        Este erro, ou "workspace routing discovery timed out", significa que o Codex não conseguiu se conectar ao
        serviço dele ao iniciar. A causa comum é uma rede que ainda não está pronta, uma VPN, um proxy ou um firewall.
        No Windows, alguns certificados raiz que o Codex não consegue ler também podem causá-lo.
      </p>

      <ol>
        <li>Verifique se o computador está online e se consegue abrir chatgpt.com.</li>
        <li>Atualize o FronBot. As versões mais novas iniciam o ChatGPT de novo sozinhas depois de alguns segundos.</li>
        <li>Se o erro continuar, desative a VPN ou o proxy para testar e depois envie a mensagem de novo.</li>
      </ol>

      <h2>Quando o erro não está nesta lista</h2>

      <p>
        Leia a mensagem completa no chat. O FronBot avisa quando a causa é o seu login, um limite de uso ou o serviço do
        provedor. Se um agente não consegue continuar com um provedor, você pode escolher outro provedor ou um modelo de
        reserva para ele. O agente mantém o workspace, a conversa e a identidade. Para saber mais sobre provedores e
        modelos, leia{" "}
        <Link to="/guides/$slug" params={{ slug: "bsibot-101" }}>
          FronBot 101
        </Link>
        .
      </p>

      <h2>Perguntas frequentes</h2>

      <h3>Esses erros apagam o meu trabalho?</h3>
      <p>
        Não. Eles interrompem um turno. Os arquivos e a conversa do agente ficam no computador que executa o FronBot, e
        você pode enviar a mensagem de novo.
      </p>

      <h3>Por que o erro começa com "Internal error"?</h3>
      <p>
        "Internal error" é o tipo de erro geral do protocolo que os programas de agente usam para falar com o FronBot. O
        texto depois dele dá a causa real, como nos erros acima.
      </p>

      <h3>Onde posso ver o que mudou em cada versão?</h3>
      <p>
        O <Link to="/changelog">changelog</Link> lista as correções e as novas mensagens de cada versão do FronBot.
      </p>
    </>
  );
}
