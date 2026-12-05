import { Link } from "@tanstack/solid-router";
import { BSIBOT_LINKS } from "../../lib/landing-links";

export function InstallFronBotVPS() {
  return (
    <>
      <p>
        Instalar o FronBot em uma VPS dá aos seus agentes um computador que pode continuar ligado quando você fecha o
        notebook. Os arquivos, as conversas e as ferramentas deles ficam no servidor, e você se conecta pelo app do
        FronBot ou pelo navegador.
      </p>

      <p>
        Você pode instalar o FronBot direto no Ubuntu ou rodar a imagem oficial do Docker. Os dois métodos conectam o
        servidor à sua conta do FronBot. Escolha um e depois siga os mesmos passos para abrir o servidor e configurar
        seu primeiro agente.
      </p>

      <h2>O que você precisa</h2>

      <p>
        Para o método com Ubuntu, use uma VPS de 64 bits com <strong>Ubuntu 24.04 LTS</strong>, com{" "}
        <strong>systemd</strong> e acesso ao <strong>sudo</strong>. O FronBot oferece builds para x86_64 e arm64. O
        Ubuntu 24.04 é a base usada nos testes de instalação completa da documentação do projeto.
      </p>

      <p>
        Tenha em mãos os dados de login SSH, além de acesso ao e-mail que você usa no FronBot. Você também vai precisar
        de acesso a um provedor de IA quando criar um agente. A instalação do servidor não inclui uma assinatura de IA.
      </p>

      <p>
        Escolha RAM e espaço em disco suficientes para o trabalho que seus agentes vão fazer. Sessões de navegador,
        ferramentas de programação e vários agentes podem usar mais memória do que uma única tarefa de texto. Monitore o
        servidor conforme você adiciona trabalho; este guia não define um tamanho mínimo universal de VPS.
      </p>

      <h2>1. Conecte-se à sua VPS</h2>

      <p>Abra um terminal no seu computador e conecte-se usando os dados de SSH fornecidos pelo provedor da sua VPS:</p>

      <pre>
        <code>{"ssh YOUR_USER@YOUR_VPS_IP"}</code>
      </pre>

      <p>
        Troque <code>YOUR_USER</code> e <code>YOUR_VPS_IP</code> pelo seu login e pelo endereço do servidor. Execute os
        comandos de instalação abaixo dentro dessa sessão SSH, na VPS.
      </p>

      <p>Em um servidor Ubuntu novo, instale primeiro as ferramentas de download:</p>

      <pre>
        <code>{"sudo apt-get update\nsudo apt-get install -y curl ca-certificates"}</code>
      </pre>

      <h2>2. Escolha um método de instalação</h2>

      <table>
        <thead>
          <tr>
            <th>Método</th>
            <th>Quando usar</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Instalador para Ubuntu</strong>
            </td>
            <td>Você quer que o FronBot rode como um serviço do sistema na VPS.</td>
          </tr>
          <tr>
            <td>
              <strong>Docker Compose</strong>
            </td>
            <td>Você já gerencia serviços com Docker, ou prefere manter o FronBot em um contêiner.</td>
          </tr>
        </tbody>
      </table>

      <h3>Opção A: instalar direto no Ubuntu</h3>

      <p>Execute o instalador oficial do servidor FronBot:</p>

      <pre>
        <code>
          {
            "curl -fsSL \\\n  https://raw.githubusercontent.com/bsi-br/fron/main/scripts/install-server.sh |\n  sudo bash"
          }
        </code>
      </pre>

      <p>
        O instalador baixa a versão mais recente do build para Linux, verifica o checksum dela e configura o serviço do
        FronBot. Em uma instalação nova, ele cria um usuário de serviço <code>bsibot</code> separado e inicia o FronBot
        em segundo plano.
      </p>

      <p>Entre e dê ao servidor um nome que você reconheça no app:</p>

      <pre>
        <code>{'sudo bsibot login --name "FronBot VPS"'}</code>
      </pre>

      <p>
        Informe o e-mail da sua conta do FronBot e depois o código enviado para ele. Use a mesma conta quando abrir o
        app mais tarde.
      </p>

      <p>Confira o resultado:</p>

      <pre>
        <code>{"sudo bsibot status"}</code>
      </pre>

      <p>
        Procure a versão instalada, a conta e o estado do servidor. Se o comando ainda não conseguir alcançar o FronBot,
        verifique o log do serviço na seção de solução de problemas abaixo.
      </p>

      <p>
        O FronBot roda como um serviço do sistema, então fechar a sessão SSH não o interrompe. Continue para o passo 3.
      </p>

      <h3>Opção B: rodar o FronBot com Docker Compose</h3>

      <p>
        Esta opção precisa do Docker Engine e do plugin Docker Compose na VPS. Se eles não estiverem instalados, siga
        primeiro as{" "}
        <a href={BSIBOT_LINKS.dockerInstallUbuntu} rel="noopener noreferrer" target="_blank">
          instruções de instalação do Docker para Ubuntu
        </a>
        .
      </p>

      <p>Crie uma pasta nova para esta implantação. Mantenha juntos o arquivo Compose e o perfil de segurança:</p>

      <pre>
        <code>
          {
            "mkdir bsibot-vps\ncd bsibot-vps\ncurl -fsSLO \\\n  https://raw.githubusercontent.com/bsi-br/fron/main/docker/compose.yaml\ncurl -fsSLO \\\n  https://raw.githubusercontent.com/bsi-br/fron/main/docker/seccomp.json\nsudo docker compose up -d"
          }
        </code>
      </pre>

      <p>
        Use outro nome de pasta se <code>bsibot-vps</code> já existir. O arquivo Compose oficial usa a imagem da versão
        mais recente e um volume de dados persistente. Ele também inclui o perfil de segurança e a configuração de
        memória compartilhada que o contêiner exige.
      </p>

      <p>
        Mantenha essas configurações. O sandbox do Electron continua ativado; o perfil de segurança fornecido permite
        que ele rode no contêiner. Os comandos e arquivos dos agentes ficam dentro desse contêiner, então monte apenas
        as pastas do host que você pretende que os agentes usem.
      </p>

      <p>Entre no FronBot e verifique o servidor:</p>

      <pre>
        <code>
          {
            'sudo docker compose exec bsibot bsibot login --name "FronBot VPS"\nsudo docker compose exec bsibot bsibot status'
          }
        </code>
      </pre>

      <p>
        Informe o e-mail da sua conta do FronBot e o código de login. Execute os próximos comandos do Compose a partir
        desta mesma pasta de implantação.
      </p>

      <p>
        O contêiner usa um volume persistente para os dados e reinicia conforme a política do Compose. Continue para o
        passo 3.
      </p>

      <h2>3. Abra o servidor no FronBot</h2>

      <p>
        Abra o app para desktop do FronBot ou o <Link to="/app">FronBot no navegador</Link> e entre na mesma conta.
        Encontre <strong>FronBot VPS</strong> na lista de servidores e selecione-o.
      </p>

      <p>
        A configuração padrão se conecta pelos serviços de conta e de acesso remoto que o FronBot já tem. Você usa o app
        para alcançar a VPS; o contêiner do FronBot não publica nenhuma porta web própria.
      </p>

      <p>
        Quando você trabalha neste servidor, os arquivos do espaço de trabalho e as conversas dos seus agentes ficam
        guardados na VPS. Provedores de IA, sites e serviços conectados ainda podem receber os dados da tarefa de que
        precisam para fazer o trabalho deles.
      </p>

      <h2>4. Conecte um provedor e crie um agente</h2>

      <p>
        Escolha o provedor que você quer usar no servidor e siga o fluxo de login ou de chave de API dele no FronBot.
        Uma conexão de provedor no seu notebook não é automaticamente uma conexão que funciona na VPS.
      </p>

      <p>
        Se este for um servidor novo, sem agentes, o FronBot oferece a configuração do provedor antes do formulário do
        primeiro agente. Depois de conectar, crie um agente, dê a ele instruções claras e comece com uma tarefa pequena.
      </p>

      <p>Por exemplo:</p>

      <blockquote>
        <p>
          Crie um arquivo chamado server-check.txt no seu espaço de trabalho. Coloque nele a data de hoje e uma breve
          descrição do que você consegue acessar. Não altere configurações do sistema nem envie nada para fora.
        </p>
      </blockquote>

      <p>
        Abra o arquivo no espaço de trabalho do agente e confira o resultado. O{" "}
        <Link to="/guides/$slug" params={{ slug: "bsibot-101" }}>
          guia do primeiro agente
        </Link>{" "}
        explica a configuração do agente com mais detalhes.
      </p>

      <p>
        Sua VPS pode ficar disponível o dia todo enquanto o serviço, a rede e o acesso ao provedor estiverem
        funcionando. Confira as rotinas e os horários delas antes de deixar um trabalho agendado rodando.
      </p>

      <h3>Use o Hermes Agent no servidor</h3>

      <p>
        Abra as configurações de provedores do servidor e selecione Baixar na linha do Hermes. O FronBot instala o
        Hermes Agent para o usuário de serviço dele, e depois a linha mostra Conectar.
      </p>

      <p>
        Para instalar o Hermes por um terminal, instale-o como o usuário de serviço, e não como o seu login SSH. Com o
        instalador para Ubuntu, execute isto na VPS:
      </p>

      <pre>
        <code>
          {
            "sudo -u bsibot -i bash -c \\\n  'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'\nsudo bsibot restart"
          }
        </code>
      </pre>

      <p>Com Docker, instale-o no contêiner. O Hermes fica no volume de dados quando você substitui o contêiner:</p>

      <pre>
        <code>
          {
            "sudo docker compose exec bsibot bash -c \\\n  'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'\nsudo docker compose restart bsibot"
          }
        </code>
      </pre>

      <p>
        Depois selecione Conectar na linha do Hermes e informe o código do Nous Portal. Você também pode executar{" "}
        <code>hermes setup</code> ou <code>hermes model</code> como esse usuário para escolher outro provedor de modelo.
      </p>

      <h2>5. Leia os logs e mantenha o servidor atualizado</h2>

      <p>Na instalação direta no Ubuntu, estes são os principais comandos:</p>

      <table>
        <thead>
          <tr>
            <th>Tarefa</th>
            <th>Comando</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Verificar o servidor</td>
            <td>
              <code>sudo bsibot status</code>
            </td>
          </tr>
          <tr>
            <td>Acompanhar os logs</td>
            <td>
              <code>sudo bsibot logs -f</code>
            </td>
          </tr>
          <tr>
            <td>Reiniciar o FronBot</td>
            <td>
              <code>sudo bsibot restart</code>
            </td>
          </tr>
          <tr>
            <td>Instalar a atualização mais recente</td>
            <td>
              <code>sudo bsibot update</code>
            </td>
          </tr>
        </tbody>
      </table>

      <p>
        Uma atualização reinicia o FronBot, então execute-a quando uma interrupção for aceitável. Faça antes um backup
        dos dados do servidor. O serviço nativo também verifica atualizações e pode deixá-las preparadas para
        instalação; <code>bsibot status</code> mostra uma atualização preparada.
      </p>

      <p>Com Docker Compose, use estes comandos a partir da pasta da sua implantação:</p>

      <pre>
        <code>{"sudo docker compose logs --tail 100 bsibot\nsudo docker compose exec bsibot bsibot status"}</code>
      </pre>

      <p>Para atualizar depois de conferir as notas da versão e fazer um backup:</p>

      <pre>
        <code>
          {"sudo docker compose pull\nsudo docker compose up -d\nsudo docker compose exec bsibot bsibot status"}
        </code>
      </pre>

      <p>
        A atualização do contêiner substitui a imagem e mantém o volume de dados. A tag <code>latest</code> acompanha as
        versões novas. Se você quiser escolher uma versão específica, defina a tag dessa versão em{" "}
        <code>compose.yaml</code> antes de atualizar. Use o mesmo volume e as mesmas configurações de execução.
      </p>

      <p>
        O FronBot pode migrar o banco de dados durante uma atualização. Ao recuperar, use uma versão compatível com o
        seu backup; voltar um volume ativo já atualizado para uma imagem mais antiga não é uma reversão segura.
      </p>

      <h2>Mantenha um backup da configuração completa</h2>

      <p>
        Na instalação nativa com o usuário de serviço padrão, mantenha juntos o diretório pessoal do usuário de serviço,
        em <code>/var/lib/bsibot</code>, e os dados do chaveiro, em <code>/srv/bsibot-hosted</code>. Se você escolheu
        outro usuário de serviço, faça o backup do diretório pessoal real desse usuário.
      </p>

      <p>
        O FronBot também guarda uma cópia do chaveiro, legível apenas pelo root, em <code>/srv/bsibot-keyring</code>, e
        a restaura se algo no servidor danificar o chaveiro. Seu backup não precisa dela. Antes de restaurar nesta VPS
        um backup de outro servidor, apague <code>/srv/bsibot-keyring</code>.
      </p>

      <p>Pare o FronBot antes de fazer uma cópia consistente e inicie-o de novo quando a cópia terminar:</p>

      <pre>
        <code>{"sudo bsibot stop"}</code>
      </pre>

      <p>Faça o backup dos dois locais com o seu processo de backup normal e depois execute:</p>

      <pre>
        <code>{"sudo bsibot start"}</code>
      </pre>

      <p>
        Com Docker, pare o serviço e faça o backup do volume de dados persistente completo, depois inicie-o de novo. O
        volume inclui os logins dos provedores, o banco de dados e o chaveiro de criptografia dele. Uma cópia apenas dos
        arquivos do espaço de trabalho não é um backup completo.
      </p>

      <p>
        Proteja os backups como credenciais de conta e guarde uma cópia fora da VPS. Um disco persistente ou um volume
        do Docker pode sobreviver a uma reinicialização, mas ainda faz parte do servidor que você gerencia.
      </p>

      <h2>Se o servidor não aparecer</h2>

      <p>
        Confirme que você concluiu o <code>bsibot login</code> na VPS e que o app usa a mesma conta de e-mail. Uma
        instalação bem-sucedida, por si só, não faz o login do servidor.
      </p>

      <p>
        Na instalação nativa, leia <code>sudo bsibot status</code> e <code>sudo bsibot logs -f</code>. Com Docker,
        verifique <code>sudo docker compose ps</code> e os logs do contêiner. Resolva os erros informados antes de
        tentar reinstalar.
      </p>

      <p>
        Se o contêiner informar um problema de user namespace ou de sandbox, confirme que ele usa o perfil de segurança
        oficial. Alguns hosts de VPS restringem user namespaces ou aplicam regras extras do AppArmor. Mantenha o sandbox
        ativado e siga a{" "}
        <a href={BSIBOT_LINKS.dockerDocumentation} rel="noopener noreferrer" target="_blank">
          documentação do contêiner
        </a>{" "}
        para esses limites do host.
      </p>

      <p>
        Se o trabalho começar a esperar quando a memória estiver baixa, veja as informações de memória em{" "}
        <code>bsibot status</code>. Reduza o trabalho simultâneo ou dê mais memória à VPS para as tarefas que você quer
        rodar.
      </p>

      <h2>Perguntas frequentes</h2>

      <p>
        <strong>Os agentes continuam trabalhando quando eu fecho o notebook?</strong> Sim, enquanto o FronBot estiver
        rodando na VPS e os serviços necessários continuarem disponíveis. O notebook é o cliente; a VPS roda os agentes.
      </p>

      <p>
        <strong>Preciso de um domínio para esta configuração?</strong> A configuração padrão usa os serviços de conta e
        o app que o FronBot já tem. Um domínio próprio não é necessário para esta instalação.
      </p>

      <p>
        <strong>A VPS inclui acesso a modelos?</strong> Você conecta um provedor no FronBot. Os custos da VPS e o acesso
        ao provedor são separados.
      </p>

      <p>
        <strong>Posso mover meus agentes atuais para a VPS?</strong> Sim. Se você administra os dois servidores, abra{" "}
        <strong>Transferência</strong> em <strong>Configurações do servidor</strong> no app para desktop e escolha{" "}
        <strong>Copiar para outro servidor</strong>. Escolha o servidor que tem os agentes e selecione esta VPS como
        destino. Você pode copiar os agentes em uma só etapa, sem lidar com um arquivo. A importação de ZIP continua
        funcionando. Para ler uma pasta local do Hermes, use o app para desktop do FronBot no computador onde a pasta
        está guardada.
      </p>
    </>
  );
}
