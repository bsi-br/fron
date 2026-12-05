import { Link } from "@tanstack/solid-router";

const PRIVACY_EMAIL = "privacy@bsiautomacao.com.br";

function PrivacyEmail() {
  return <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;
}

export function PrivacyPolicy() {
  return (
    <>
      <p>
        Esta Política de Privacidade descreve como a Synthetify Labs sp. z o.o., uma sociedade de responsabilidade
        limitada constituída segundo as leis da Polônia, com sede registrada em Trzebunia 513, 32-438 Trzebunia,
        Polônia, registrada no Registro Judicial Nacional da Polônia (KRS) sob o número 0000895882, Número de
        Identificação Fiscal (NIP) 6812085952 ("BsiBot", "nós" ou "nosso"), trata dados pessoais em conexão com os
        Serviços.
      </p>
      <p>
        O BsiBot é operado a partir da Polônia e está disponível para usuários no mundo todo. Ele fornece uma plataforma
        que permite aos usuários criar e gerenciar agentes de IA, atribuir tarefas a eles e colaborar com eles em uma
        ampla variedade de atividades, incluindo pesquisa, criação de conteúdo, desenvolvimento de software,
        gerenciamento de projetos e automação de fluxos de trabalho. Os usuários podem organizar agentes em equipes,
        permitindo que eles se comuniquem, compartilhem informações e trabalhem juntos em tarefas complexas.
      </p>
      <p>
        Esta Política de Privacidade se aplica ao site do BsiBot em{" "}
        <a href="https://bot.bsiautomacao.com.br">https://bot.bsiautomacao.com.br</a>, aos seus aplicativos e aos
        serviços relacionados (em conjunto, os "Serviços").
      </p>
      <p>
        Ao acessar ou usar os Serviços, você reconhece que leu e compreendeu esta Política de Privacidade. Se você não
        concordar com os seus termos, deverá interromper o uso dos Serviços.
      </p>
      <p>
        Contato: <PrivacyEmail />
        <br />
        Site: <a href="https://bot.bsiautomacao.com.br">https://bot.bsiautomacao.com.br</a>
      </p>

      <h2>Sobre os Nossos Serviços</h2>
      <p>
        O BsiBot fornece uma plataforma com código-fonte disponível que permite aos usuários criar, personalizar e
        gerenciar agentes de IA para auxiliar em diversas tarefas, incluindo pesquisa, criação de conteúdo,
        desenvolvimento de software, gerenciamento de projetos e automação de fluxos de trabalho. Os usuários podem
        atribuir funções específicas aos agentes, organizá-los em equipes colaborativas e automatizar atividades
        recorrentes.
      </p>
      <p>
        A plataforma oferece suporte a integrações com provedores de IA terceiros e aplicativos externos, bem como a um
        marketplace onde os usuários podem descobrir, instalar e compartilhar agentes, plugins e habilidades. Os
        usuários podem acessar seus agentes por meio de dispositivos compatíveis, colaborar com outros usuários e
        escolher entre executar o BsiBot em seus próprios computadores ou usar servidores hospedados opcionais.
      </p>
      <p>
        O BsiBot segue uma abordagem local-first, segundo a qual conversas, arquivos, espaços de trabalho de agentes e
        conteúdos relacionados são armazenados no computador ou servidor que executa o aplicativo. Determinados recursos
        exigem o tratamento de dados pessoais por meio da infraestrutura do BsiBot ou de serviços de terceiros, conforme
        descrito nesta Política de Privacidade.
      </p>

      <h2>Papéis e Responsabilidades</h2>
      <p>
        Dependendo da natureza dos dados pessoais tratados por meio dos Serviços, o BsiBot pode atuar como controlador
        ou como operador de dados, conforme definido no Regulamento Geral sobre a Proteção de Dados (GDPR).
      </p>
      <ul>
        <li>
          <strong>BsiBot como Operador de Dados</strong> – o BsiBot atua como Operador de Dados quando trata dados
          pessoais em nome de clientes que atuam como Controladores de Dados, especialmente em conexão com os serviços
          de servidores hospedados. Nesses casos, o BsiBot trata os dados pessoais de acordo com as instruções
          documentadas do cliente e com as leis de proteção de dados aplicáveis.
        </li>
        <li>
          <strong>BsiBot como Controlador de Dados</strong> – o BsiBot atua como Controlador de Dados quando determina
          as finalidades e os meios do tratamento de dados pessoais em conexão com a operação e a prestação dos
          Serviços. Isso inclui o gerenciamento de contas de usuário, autenticação, assinaturas, pagamentos, suporte ao
          cliente, segurança da plataforma e análise do serviço.
        </li>
      </ul>
      <p>
        Quando os usuários operam o BsiBot em seus próprios dispositivos ou em servidores gerenciados de forma
        independente, suas conversas, seus arquivos e os dados de seus espaços de trabalho permanecem no ambiente
        escolhido por eles. O BsiBot não atua como Operador de Dados apenas por fornecer o software usado para tratar
        esses dados.
      </p>
      <p>
        Quando exigido pelo Artigo 28 do GDPR, o BsiBot celebra com os clientes um{" "}
        <Link to="/dpa">Acordo de Tratamento de Dados (DPA)</Link> que rege o tratamento de dados pessoais em nome
        deles. Quaisquer transferências internacionais realizadas nessa qualidade estão sujeitas aos requisitos
        contratuais aplicáveis e a salvaguardas adequadas de proteção de dados.
      </p>

      <h2>Dados que Coletamos</h2>
      <p>
        O BsiBot trata diferentes categorias de dados pessoais, dependendo de como os usuários acessam os Serviços e
        interagem com eles. Algumas informações são fornecidas diretamente pelos usuários, enquanto outras são geradas
        automaticamente por meio do gerenciamento de contas, da operação da plataforma, da análise e dos serviços
        conectados.
      </p>

      <h3>Informações que coletamos automaticamente</h3>
      <p>
        Quando os usuários acessam os Serviços ou interagem com eles, o BsiBot pode tratar as seguintes informações:
      </p>
      <ul>
        <li>
          <strong>Informações técnicas e do dispositivo</strong> – versão do aplicativo, sistema operacional, tipo de
          dispositivo, informações do navegador, status da conexão e outras informações técnicas necessárias para a
          operação e a segurança dos Serviços.
        </li>
        <li>
          <strong>Informações de uso e desempenho</strong> – informações sobre atividade no aplicativo, uso de recursos,
          operações de agentes, execução de tarefas, desempenho do sistema, categorias de erro, tempos de resposta e
          outros eventos operacionais.
        </li>
        <li>
          <strong>Informações de conta e sessão</strong> – identificadores de conta, identificadores de sessão, status
          de autenticação, registros de data e hora de login, eventos de segurança e informações necessárias para manter
          o acesso seguro aos Serviços.
        </li>
        <li>
          <strong>Informações de análise e atribuição do site</strong> – páginas públicas visitadas, interações
          selecionadas, eventos de download, parâmetros de campanha, domínios de referência e informações sobre como os
          usuários descobrem o site do BsiBot e interagem com ele.
        </li>
        <li>
          <strong>Informações de segurança</strong> – endereços IP e outras informações de rede tratadas quando
          necessário para autenticação, proteção contra acesso não autorizado, prevenção de abusos e segurança do
          serviço.
        </li>
      </ul>
      <p>
        O BsiBot usa serviços de análise para coletar dados de uso do produto das versões de produção do seu site e dos
        seus aplicativos.
      </p>
      <p>
        Os eventos de análise contêm metadados operacionais, incluindo uso de recursos, tipos de evento, identificadores
        de provedor e de modelo, informações de tempo, métricas de desempenho e versões do aplicativo. Quando um usuário
        faz login, o ID da sua conta BsiBot e o seu endereço de e-mail são tratados para fins de análise, permitindo que
        determinadas atividades sejam associadas à sua conta. Informações adicionais sobre o dispositivo, o navegador, o
        sistema operacional, a rede e a localização geográfica aproximada do usuário também podem ser inferidas.
      </p>
      <p>
        Os eventos de análise de produto não contêm conteúdo de conversas, prompts, respostas geradas por IA, conteúdo
        de arquivos, consultas de pesquisa, credenciais nem comandos brutos do aplicativo.
      </p>
      <p>
        Os usuários podem gerenciar as preferências de análise separadamente nos aplicativos para desktop, dispositivos
        móveis e web. No entanto, determinados eventos gerados pelo serviço central de contas, incluindo eventos de
        assinatura, pagamento e ciclo de vida de servidores hospedados, são coletados independentemente dessas
        preferências.
      </p>
      <p>
        Esses eventos no nível da conta podem incluir identificadores de conta, detalhes de assinatura, status de
        pagamento, valores, moedas e informações operacionais relacionadas, mas não incluem dados de cartão de
        pagamento.
      </p>

      <h3>Informações que Você Fornece</h3>
      <p>O BsiBot pode coletar e tratar dados pessoais fornecidos diretamente pelos usuários, incluindo:</p>
      <ul>
        <li>
          <strong>Informações da conta</strong> – endereço de e-mail, nome de exibição, foto de perfil opcional e outras
          informações necessárias para criar e gerenciar uma conta BsiBot.
        </li>
        <li>
          <strong>Informações de autenticação</strong> – informações necessárias para verificar a identidade, incluindo
          solicitações de verificação de e-mail, códigos de autenticação, registros de sessão e informações de segurança
          relacionadas.
        </li>
        <li>
          <strong>Informações de equipe e colaboração</strong> – participação em equipes, funções atribuídas, convites,
          associações a servidores e informações necessárias para gerenciar o acesso a ambientes compartilhados.
        </li>
        <li>
          <strong>Informações de assinatura e faturamento</strong> – planos de assinatura, períodos de faturamento,
          status de pagamento, referências de transações e informações necessárias para administrar os Serviços pagos.
        </li>
        <li>
          <strong>Informações de suporte e comunicação</strong> – informações fornecidas voluntariamente ao entrar em
          contato com o BsiBot, solicitar assistência, relatar um problema ou comunicar-se conosco.
        </li>
        <li>
          <strong>Informações do marketplace e compartilhadas publicamente</strong> – modelos de agentes, descrições,
          instruções, habilidades, detalhes de publicação, informações de perfil e outros conteúdos que os usuários
          escolhem publicar ou compartilhar por meio de recursos compatíveis.
        </li>
      </ul>
      <p>
        As transações de pagamento são processadas pela Stripe. O BsiBot não coleta nem armazena números completos de
        cartões de pagamento inseridos nas páginas de pagamento da Stripe.
      </p>
      <p>
        Quando os usuários escolhem publicar conteúdo por meio do Marketplace ou compartilhar modelos públicos de
        agentes, determinadas informações podem ficar acessíveis a outros usuários ou a qualquer pessoa que possua o
        respectivo link público.
      </p>

      <h3>Dados do Cliente</h3>
      <p>
        "Dados do Cliente" refere-se a informações, conteúdos, materiais e arquivos que os usuários enviam, criam,
        carregam, importam, conectam ou de outra forma disponibilizam por meio dos Serviços.
      </p>
      <p>Os Dados do Cliente podem incluir:</p>
      <ul>
        <li>conversas, mensagens, prompts e instruções;</li>
        <li>documentos, anexos, imagens e outros arquivos;</li>
        <li>código-fonte, bancos de dados e materiais de projetos;</li>
        <li>configurações, memórias, rotinas e históricos de tarefas de agentes de IA;</li>
        <li>informações obtidas por meio de aplicativos conectados e serviços externos;</li>
        <li>conteúdo do navegador e informações acessadas durante atividades automatizadas;</li>
        <li>dados pessoais relativos a usuários ou terceiros; e</li>
        <li>qualquer outro conteúdo tratado por agentes de IA ou funcionalidades relacionadas.</li>
      </ul>
      <p>
        Os Dados do Cliente são armazenados no computador ou servidor que executa o BsiBot e não são armazenados no
        banco de dados central de contas do BsiBot.
      </p>
      <p>
        Quando os usuários operam seus próprios computadores ou servidores, eles mantêm o controle sobre o ambiente de
        armazenamento. Quando usam serviços de servidores hospedados, os Dados do Cliente são armazenados na
        infraestrutura alocada ao respectivo servidor.
      </p>
      <p>
        Dependendo da funcionalidade selecionada, os Dados do Cliente podem ser transmitidos a provedores de IA
        terceiros, aplicativos conectados ou outros serviços externos para executar tarefas solicitadas pelos usuários.
      </p>
      <p>
        O BsiBot não exige que os Dados do Cliente contenham qualquer tipo específico de informação, e os usuários são
        os únicos responsáveis pelo conteúdo que escolhem disponibilizar por meio dos Serviços e por garantir que tenham
        os direitos e a base legal necessários para fazê-lo.
      </p>

      <h3>Informações Obtidas de Terceiros</h3>
      <p>
        O BsiBot pode tratar dados pessoais obtidos de serviços de terceiros quando os usuários habilitam integrações ou
        autorizam agentes de IA a acessar aplicativos e plataformas externos.
      </p>
      <p>
        Dependendo do serviço conectado e da funcionalidade usada, essas informações podem incluir identificadores de
        conta, nomes, mensagens, arquivos, detalhes do espaço de trabalho, informações de repositórios e outros
        conteúdos disponibilizados por meio da respectiva integração.
      </p>
      <p>
        Por exemplo, integrações com plataformas de comunicação como Slack, Discord e Telegram podem envolver o
        tratamento de mensagens, anexos e informações relativas a pessoas que participam de conversas ou espaços de
        trabalho conectados. Essas pessoas não são necessariamente usuários registrados do BsiBot.
      </p>
      <p>
        As informações obtidas por meio de integrações externas são tratadas para fornecer as funcionalidades
        solicitadas pelos usuários e geralmente são armazenadas no computador ou servidor que opera o respectivo
        ambiente BsiBot.
      </p>
      <p>
        Quando o BsiBot trata essas informações em nome de um cliente que atua como Controlador de Dados, o cliente é
        responsável por garantir que o tratamento tenha uma base legal adequada e que as obrigações de informação
        aplicáveis em relação às pessoas envolvidas sejam cumpridas. O BsiBot auxilia os clientes no cumprimento de suas
        obrigações quando exigido por lei ou por disposições contratuais.
      </p>

      <h2>Como Usamos as Informações</h2>
      <p>O BsiBot trata dados pessoais para as seguintes finalidades:</p>
      <ul>
        <li>fornecer, operar, manter e proteger os Serviços;</li>
        <li>criar, autenticar e gerenciar contas de usuário;</li>
        <li>permitir que agentes de IA executem tarefas e colaborem em ambientes definidos pelo usuário;</li>
        <li>oferecer suporte ao gerenciamento de equipes, convites, permissões e acesso remoto;</li>
        <li>fornecer serviços opcionais de servidores hospedados e gerenciar configurações de servidores;</li>
        <li>administrar assinaturas, pagamentos, registros de faturamento e transações relacionadas;</li>
        <li>habilitar integrações com provedores de IA terceiros e aplicativos externos;</li>
        <li>
          fornecer a funcionalidade do Marketplace e facilitar a publicação e o compartilhamento de modelos de agentes,
          plugins e habilidades;
        </li>
        <li>comunicar-se com os usuários sobre contas, atualizações do serviço, questões de segurança e suporte;</li>
        <li>
          monitorar o funcionamento da plataforma, diagnosticar problemas técnicos, prevenir abusos e manter a segurança
          do serviço;
        </li>
        <li>
          analisar o uso, o desempenho e as tendências operacionais do serviço a fim de melhorar e desenvolver os
          Serviços;
        </li>
        <li>
          cumprir obrigações legais aplicáveis, resolver disputas, fazer cumprir acordos e proteger os direitos e
          interesses legítimos do BsiBot, de seus usuários e de terceiros.
        </li>
      </ul>
      <p>
        Quando o BsiBot trata Dados do Cliente em nome de um cliente que atua como Controlador de Dados, esse tratamento
        é limitado às finalidades especificadas nas disposições contratuais aplicáveis e nas instruções documentadas.
      </p>

      <h2>Base Legal para o Tratamento</h2>
      <p>
        Quando se aplicam o Regulamento Geral sobre a Proteção de Dados (GDPR) ou outras leis de proteção de dados
        aplicáveis, o BsiBot trata dados pessoais com base em um fundamento legal válido. Dependendo da finalidade e das
        circunstâncias do tratamento, nos apoiamos em uma ou mais das seguintes bases legais:
      </p>
      <ul>
        <li>
          <strong>Execução de um Contrato – Artigo 6(1)(b) do GDPR</strong> – quando o tratamento é necessário para
          fornecer os Serviços, gerenciar contas de usuário, permitir a autenticação e o acesso às funcionalidades da
          plataforma, administrar assinaturas e pagamentos ou cumprir nossas obrigações contratuais.
        </li>
        <li>
          <strong>Interesses Legítimos – Artigo 6(1)(f) do GDPR</strong> – quando o tratamento é necessário para operar,
          manter, proteger, melhorar e desenvolver os Serviços, prevenir fraudes e acessos não autorizados, monitorar o
          desempenho técnico, responder a consultas, proteger nossos interesses legais ou gerar estatísticas
          operacionais anonimizadas, desde que tais interesses não sejam superados pelos seus direitos e liberdades.
        </li>
        <li>
          <strong>Consentimento – Artigo 6(1)(a) do GDPR</strong> – quando o tratamento exige o seu consentimento
          prévio, incluindo tecnologias de análise não essenciais, comunicações de marketing ou outras atividades de
          tratamento opcionais. Você pode retirar o seu consentimento a qualquer momento, sem afetar a licitude do
          tratamento realizado antes da retirada.
        </li>
        <li>
          <strong>Obrigações Legais – Artigo 6(1)(c) do GDPR</strong> – quando o tratamento é necessário para cumprir
          requisitos legais, regulatórios, fiscais ou contábeis aplicáveis.
        </li>
      </ul>
      <p>
        Quando o BsiBot atua como Operador de Dados, o respectivo cliente que atua como Controlador de Dados é
        responsável por determinar a base legal aplicável ao tratamento dos Dados do Cliente. O BsiBot trata esses dados
        de acordo com as instruções documentadas do cliente e com as leis de proteção de dados aplicáveis.
      </p>

      <h2>Fornecimento de Dados Pessoais</h2>
      <p>
        O fornecimento de determinados dados pessoais é necessário para criar e gerenciar uma conta BsiBot, acessar
        funcionalidades relacionadas à conta e usar os Serviços pagos. Isso inclui informações exigidas para
        autenticação, administração da conta e gerenciamento de assinaturas.
      </p>
      <p>
        Deixar de fornecer as informações necessárias para essas finalidades pode impedir que os usuários criem uma
        conta, acessem determinadas funcionalidades ou adquiram Serviços pagos.
      </p>
      <p>
        Outras informações, incluindo detalhes opcionais do perfil, conteúdo enviado a agentes de IA e informações
        compartilhadas por meio de integrações externas, são fornecidas a critério do usuário e dependem das
        funcionalidades que ele escolhe usar.
      </p>
      <p>
        Os usuários não são obrigados a fornecer dados pessoais que não tenham relação com os Serviços ou as
        funcionalidades que desejam acessar, a menos que esse tratamento seja exigido pela legislação aplicável.
      </p>

      <h2>Uso de Inteligência Artificial</h2>
      <p>
        O BsiBot permite que os usuários acessem e operem tecnologias de inteligência artificial fornecidas por
        diferentes provedores, incluindo OpenAI, Anthropic, Google, xAI e outros serviços compatíveis ou modelos
        configurados localmente.
      </p>
      <p>
        Os usuários podem selecionar e configurar provedores de IA de acordo com suas preferências, as assinaturas
        disponíveis e os requisitos de suas tarefas.
      </p>
      <p>
        Quando um agente executa uma tarefa usando um provedor de IA externo, as informações necessárias para concluir
        essa tarefa são transmitidas ao provedor selecionado. Dependendo da atividade, isso pode incluir prompts,
        contexto da conversa, instruções, documentos, conteúdo de arquivos, resultados de ferramentas e outras
        informações disponibilizadas ao agente.
      </p>
      <p>
        Quando um agente usa a funcionalidade Computer Use com um provedor de IA externo, as informações obtidas da tela
        do usuário e das interfaces de aplicativos são transmitidas a esse provedor para executar a tarefa solicitada.
      </p>
      <p>
        Quando os usuários usam o ditado por voz, o áudio é processado para converter fala em texto. Dependendo da
        funcionalidade selecionada e dos recursos do dispositivo, esse processamento pode ocorrer localmente ou por meio
        de serviços externos de reconhecimento de fala. Quando serviços externos são usados, os dados de áudio são
        transmitidos ao respectivo provedor e tratados de acordo com a política de privacidade e os termos aplicáveis
        dele.
      </p>
      <p>
        Os agentes de IA também podem recuperar contexto de conversas, memórias ou informações relevantes de tarefas
        armazenados anteriormente, quando necessário para concluir uma solicitação. Quando os usuários mudam o provedor
        de IA de um agente, o histórico relevante da conversa e o contexto de trabalho salvo podem ser transmitidos ao
        provedor recém-selecionado.
      </p>
      <p>
        O BsiBot não transmite automaticamente todos os Dados do Cliente armazenados localmente a todos os provedores de
        IA disponíveis. As informações transferidas dependem do provedor, da configuração do agente, da funcionalidade
        solicitada e da atividade do usuário.
      </p>
      <p>
        Os usuários também podem conectar modelos de IA hospedados localmente ou endpoints configurados de forma
        independente; nesse caso, o tratamento aplicável depende da infraestrutura e da configuração selecionadas pelo
        usuário.
      </p>
      <p>
        Os provedores de IA terceiros tratam informações de acordo com seus termos, políticas de privacidade e
        disposições contratuais aplicáveis. A retenção de dados, as práticas de segurança e o possível uso de
        informações para melhoria ou treinamento de modelos podem variar entre eles.
      </p>
      <p>
        O BsiBot não determina as políticas de tratamento de dados de provedores de IA selecionados de forma
        independente. Os usuários devem analisar os termos do respectivo provedor antes de transmitir informações
        pessoais, confidenciais ou de outra forma sensíveis.
      </p>

      <h2>Tomada de Decisão Automatizada</h2>
      <p>
        O BsiBot permite que os usuários criem e configurem agentes de IA capazes de executar tarefas, analisar
        informações e realizar atividades automatizadas com base em suas instruções.
      </p>
      <p>
        Dependendo de como os Serviços são usados, essas atividades podem envolver o tratamento de dados pessoais e
        decisões automatizadas que afetam pessoas. Se esse tratamento se enquadra no âmbito do Artigo 22 do GDPR depende
        da natureza, da finalidade e das consequências das decisões envolvidas.
      </p>
      <p>
        Quando os clientes usam os Serviços para tratar dados pessoais como Controladores de Dados, eles são
        responsáveis por garantir que o uso de decisões automatizadas esteja em conformidade com as leis de proteção de
        dados aplicáveis, incluindo os requisitos relativos à transparência, à supervisão humana e à proteção dos
        direitos das pessoas.
      </p>
      <p>
        O BsiBot continua responsável pelo cumprimento de suas próprias obrigações nos termos das leis de proteção de
        dados aplicáveis, inclusive quando atua como Controlador de Dados ou Operador de Dados.
      </p>

      <h2>Compartilhamento de Dados</h2>
      <p>
        Podemos compartilhar dados pessoais, incluindo Dados do Cliente quando aplicável, somente quando necessário para
        fornecer os Serviços, habilitar funcionalidades solicitadas, cumprir obrigações legais ou proteger nossos
        interesses legítimos. Dependendo de como você usa os Serviços, seus dados pessoais podem ser compartilhados com
        as seguintes categorias de destinatários:
      </p>
      <ul>
        <li>
          <strong>Prestadores de Serviços</strong> – provedores terceiros que apoiam a operação, a manutenção e a
          segurança dos Serviços, incluindo infraestrutura em nuvem, servidores hospedados, autenticação, processamento
          de pagamentos, entrega de e-mails, suporte técnico e serviços de comunicação. Esses provedores incluem
          Cloudflare, Dedale AI, Corp. (operando como boat), Leaseweb, Backblaze e Stripe.
        </li>
        <li>
          <strong>Provedores de IA Terceiros</strong> – provedores de IA externos, incluindo OpenAI, Anthropic, Google,
          xAI e outros provedores compatíveis selecionados ou configurados pelos usuários. Os Dados do Cliente
          necessários para executar as tarefas solicitadas podem ser transmitidos a esses provedores, incluindo prompts,
          contexto da conversa, documentos e outras informações relevantes. Essas informações são tratadas de acordo com
          as disposições contratuais e as políticas de privacidade aplicáveis dos respectivos provedores.
        </li>
        <li>
          <strong>Integrações de Terceiros</strong> – aplicativos, plataformas ou serviços externos que os usuários
          escolhem conectar ao BsiBot, incluindo Slack, Discord, Telegram, GitHub e outras integrações compatíveis. As
          informações compartilhadas com esses serviços dependem das funcionalidades habilitadas pelos usuários e estão
          sujeitas aos termos e políticas de privacidade aplicáveis dos respectivos provedores.
        </li>
        <li>
          <strong>Usuários Autorizados e Membros da Equipe</strong> – quando os usuários habilitam a colaboração ou o
          acesso compartilhado, determinadas informações, incluindo conversas, arquivos, atividades de agentes e
          conteúdo do espaço de trabalho, podem ficar acessíveis a outros usuários autorizados, de acordo com as funções
          e permissões atribuídas a eles.
        </li>
        <li>
          <strong>Consultores Profissionais</strong> – consultores jurídicos, fiscais, contábeis, de auditoria e outros
          consultores profissionais vinculados a obrigações de confidencialidade aplicáveis.
        </li>
        <li>
          <strong>Autoridades Competentes</strong> – tribunais, autoridades regulatórias, órgãos de segurança pública ou
          outros órgãos públicos, quando a divulgação for exigida pela legislação aplicável ou for necessária para
          constituir, exercer ou defender direitos em processos judiciais.
        </li>
        <li>
          <strong>Transações Societárias</strong> – compradores potenciais ou efetivos, investidores, credores ou outras
          partes envolvidas em uma fusão, aquisição, financiamento, reestruturação ou venda da totalidade ou de parte do
          nosso negócio, sujeitos a salvaguardas adequadas de confidencialidade e proteção de dados.
        </li>
      </ul>
      <p>
        Não vendemos nem alugamos dados pessoais a terceiros. Quando contratamos prestadores de serviços terceiros para
        tratar dados pessoais em nosso nome, eles são obrigados a tratar esses dados de acordo com nossas instruções
        documentadas, com as disposições contratuais aplicáveis e com as leis de proteção de dados, incluindo a
        implementação de medidas de segurança técnicas e organizacionais adequadas.
      </p>
      <p>
        Quando os usuários selecionam ou conectam de forma independente provedores de IA terceiros ou serviços externos,
        esses provedores podem tratar dados pessoais segundo seus próprios termos e políticas de privacidade. O BsiBot
        não determina as finalidades e os meios do tratamento realizado de forma independente por esses provedores.
      </p>

      <h2>Prestadores de Serviços Terceirizados</h2>
      <p>
        O BsiBot usa os seguintes prestadores de serviços terceirizados em conexão com a operação e a prestação dos
        Serviços:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> – fornece serviços de infraestrutura e segurança que apoiam a operação do site do
          BsiBot e das funcionalidades on-line relacionadas.
        </li>
        <li>
          <strong>Dedale AI, Corp. (operando como boat)</strong> – fornece infraestrutura de servidores virtuais em
          nuvem usada para hospedar os ambientes de Servidor Hospedado do BsiBot.
        </li>
        <li>
          <strong>Leaseweb Netherlands B.V. e Leaseweb USA, Inc.</strong> – fornecem servidores virtuais nos Países
          Baixos e nos Estados Unidos usados para hospedar os ambientes de Servidor Hospedado do BsiBot.
        </li>
        <li>
          <strong>Backblaze, Inc.</strong> – armazena arquivos criptografados de Servidores Hospedados cuja assinatura
          terminou, em sua região da União Europeia, até que o arquivo seja excluído. A Backblaze não recebe a chave do
          arquivo.
        </li>
        <li>
          <strong>Stripe</strong> – processa pagamentos e gerencia assinaturas dos Serviços pagos.
        </li>
      </ul>
      <p>
        Esses provedores tratam dados pessoais de acordo com suas respectivas políticas de privacidade, disposições
        contratuais e Leis de Proteção de Dados aplicáveis.
      </p>
      <p>
        Os dados do cartão de pagamento e de faturamento são fornecidos diretamente à Stripe por meio de suas páginas de
        pagamento. O BsiBot recebe apenas as informações necessárias para administrar assinaturas e transações
        relacionadas, incluindo planos de assinatura, períodos de faturamento, status de pagamento, valores e
        referências de transações. O BsiBot não coleta nem armazena números completos de cartões de pagamento.
      </p>

      <h2>Provedores de IA e Integrações Opcionais</h2>
      <p>
        O BsiBot permite que os usuários selecionem e configurem provedores de IA terceiros e conectem aplicativos,
        plataformas, ferramentas e serviços externos de acordo com suas necessidades e preferências individuais. A gama
        de integrações disponíveis depende dos serviços e das configurações selecionados pelos usuários e não se limita
        a uma lista predefinida de provedores.
      </p>
      <p>
        Quando os usuários habilitam provedores de IA externos ou integrações, dados pessoais podem ser transmitidos aos
        respectivos serviços para executar as funcionalidades solicitadas. Dependendo da integração e das tarefas
        executadas, isso pode incluir prompts, contexto da conversa, documentos, arquivos e outras informações
        disponibilizadas por meio dos serviços conectados.
      </p>
      <p>
        Os provedores terceiros tratam dados pessoais de acordo com seus termos, políticas de privacidade e disposições
        contratuais aplicáveis. Dependendo da natureza do serviço e das atividades de tratamento envolvidas, esses
        provedores podem atuar como Controladores de Dados ou Operadores de Dados independentes. Quando um provedor
        terceiro trata dados pessoais em nome do BsiBot, aplicam-se disposições contratuais e salvaguardas de proteção
        de dados adequadas.
      </p>
      <p>O BsiBot não vende nem aluga dados pessoais a terceiros.</p>

      <h2>Dados de Usuário do Google</h2>
      <p>
        O BsiBot permite que os usuários conectem suas contas Google e autorizem agentes de IA a acessar serviços do
        Google por meio das APIs do Google. Esta seção descreve como o BsiBot acessa, usa, armazena e compartilha
        informações recebidas das APIs do Google ("Dados de Usuário do Google") e complementa as demais disposições
        desta Política de Privacidade.
      </p>

      <h3>Dados de Usuário do Google que Acessamos</h3>
      <p>
        O BsiBot acessa Dados de Usuário do Google somente depois que o usuário conecta uma conta Google e concede as
        permissões exibidas na tela de consentimento do Google. Dependendo das permissões concedidas e das
        funcionalidades usadas, o BsiBot pode acessar as seguintes informações:
      </p>
      <ul>
        <li>
          Gmail – mensagens de e-mail, anexos, marcadores, conversas e metadados relacionados, incluindo informações de
          remetente, destinatário, assunto e data.
        </li>
        <li>
          Google Drive – arquivos e pastas armazenados no Google Drive do usuário, juntamente com seus nomes, tipos e
          metadados relacionados.
        </li>
        <li>
          Google Docs, Google Sheets e Google Slides – o conteúdo de documentos, planilhas e apresentações, incluindo
          texto, dados e comentários.
        </li>
        <li>
          Google Calendar – agendas, eventos, descrições de eventos, participantes, lembretes e informações de
          disponibilidade.
        </li>
        <li>
          Informações da conta Google – o endereço de e-mail e o nome associados à conta Google conectada, usados para
          identificar a conexão.
        </li>
      </ul>
      <p>
        Os usuários decidem quais serviços do Google conectar e podem usar os Serviços sem conectar uma conta Google.
      </p>

      <h3>Como Usamos os Dados de Usuário do Google</h3>
      <p>
        O BsiBot usa os Dados de Usuário do Google exclusivamente para fornecer as funcionalidades solicitadas pelos
        usuários, incluindo:
      </p>
      <ul>
        <li>
          permitir que agentes de IA leiam, pesquisem, resumam e organizem e-mails, arquivos, documentos e eventos da
          agenda a pedido do usuário;
        </li>
        <li>
          criar e editar rascunhos de e-mail, documentos e eventos da agenda, e enviar mensagens, quando o usuário
          instruir um agente a fazê-lo;
        </li>
        <li>executar rotinas e automações configuradas pelo usuário;</li>
        <li>exibir os Dados de Usuário do Google ao usuário dentro do aplicativo;</li>
        <li>
          manter a conexão com os serviços do Google, garantir a segurança dos Serviços e diagnosticar problemas
          técnicos.
        </li>
      </ul>
      <p>O BsiBot não usa os Dados de Usuário do Google para fins de publicidade, marketing ou criação de perfis.</p>

      <h3>Armazenamento dos Dados de Usuário do Google</h3>
      <p>
        Os Dados de Usuário do Google e os tokens de acesso usados para conectar-se aos serviços do Google são
        armazenados no computador ou servidor que executa o respectivo ambiente BsiBot. Quando os usuários usam serviços
        de servidores hospedados, essas informações são armazenadas na infraestrutura alocada ao respectivo servidor.
      </p>
      <p>
        O serviço central de contas do BsiBot apenas retransmite a troca de códigos de autorização e tokens de acesso
        entre o ambiente BsiBot do usuário e o Google. Ele não armazena tokens de acesso, tokens de atualização nem
        quaisquer outros Dados de Usuário do Google, e os Dados de Usuário do Google não são armazenados no banco de
        dados central de contas do BsiBot.
      </p>
      <p>
        Os Dados de Usuário do Google não são incluídos em eventos de análise de produto nem em relatórios de
        diagnóstico. Os tokens de acesso são protegidos de acordo com as medidas descritas na seção Segurança de Dados.
      </p>

      <h3>Compartilhamento dos Dados de Usuário do Google</h3>
      <p>
        O BsiBot não vende nem aluga Dados de Usuário do Google e não os transfere para plataformas de publicidade,
        corretores de dados ou revendedores de informações.
      </p>
      <p>
        Os Dados de Usuário do Google são transmitidos ao provedor de IA terceiro selecionado pelo usuário somente
        quando um agente de IA executa uma tarefa que exige essas informações, e apenas na medida necessária para
        concluir essa tarefa. O BsiBot não transmite Dados de Usuário do Google a provedores de IA em segundo plano nem
        para finalidades não relacionadas à tarefa solicitada. Essas informações são tratadas pelo provedor selecionado
        conforme descrito na seção Uso de Inteligência Artificial.
      </p>
      <p>
        Quando os usuários habilitam a colaboração ou o acesso compartilhado, os resultados de tarefas executadas com
        Dados de Usuário do Google podem ficar acessíveis a outros usuários autorizados, de acordo com as funções e
        permissões atribuídas a eles.
      </p>
      <p>
        Em outros casos, os Dados de Usuário do Google somente podem ser divulgados quando necessário para cumprir a
        legislação aplicável, proteger a segurança dos Serviços ou em conexão com uma transação societária descrita na
        seção Compartilhamento de Dados, sujeitos a salvaguardas adequadas de confidencialidade e proteção de dados.
      </p>

      <h3>Conformidade com a Política de Dados do Usuário dos Serviços de API do Google</h3>
      <p>
        O uso e a transferência, pelo BsiBot, para qualquer outro aplicativo, de informações recebidas das APIs do
        Google obedecerão à{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Política de Dados do Usuário dos Serviços de API do Google
        </a>
        , incluindo os requisitos de Uso Limitado.
      </p>
      <p lang="en">
        BsiBot's use and transfer to any other app of information received from Google APIs will adhere to the{" "}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>Em particular, o BsiBot:</p>
      <ul>
        <li>
          usa os Dados de Usuário do Google somente para fornecer ou melhorar recursos voltados ao usuário que sejam
          visíveis e proeminentes no aplicativo;
        </li>
        <li>
          transfere Dados de Usuário do Google a terceiros somente quando necessário para fornecer ou melhorar esses
          recursos, para cumprir a legislação aplicável, para fins de segurança ou em conexão com uma fusão, aquisição
          ou venda de ativos;
        </li>
        <li>
          não usa nem transfere Dados de Usuário do Google para veicular anúncios, incluindo publicidade personalizada,
          de redirecionamento ou baseada em interesses;
        </li>
        <li>
          não permite que seres humanos leiam Dados de Usuário do Google, a menos que o usuário tenha dado consentimento
          afirmativo para dados específicos, que isso seja necessário para fins de segurança ou para cumprir a
          legislação aplicável, ou que os dados tenham sido agregados e anonimizados para operações internas;
        </li>
        <li>
          não usa nem transfere Dados de Usuário do Google para determinar a capacidade de crédito ou para fins de
          concessão de empréstimos; e
        </li>
        <li>
          não usa Dados de Usuário do Google para desenvolver, melhorar ou treinar modelos generalizados de inteligência
          artificial ou de aprendizado de máquina.
        </li>
      </ul>

      <h3>Retenção e Exclusão dos Dados de Usuário do Google</h3>
      <p>
        Os Dados de Usuário do Google são retidos no ambiente BsiBot do usuário pelo tempo necessário para fornecer as
        funcionalidades solicitadas ou até que sejam excluídos pelo usuário.
      </p>
      <p>
        Os usuários podem desconectar uma conta Google nas configurações do aplicativo a qualquer momento. Desconectar
        uma conta Google exclui os tokens de acesso associados e interrompe novos acessos aos Dados de Usuário do
        Google. Os usuários também podem revogar o acesso do BsiBot nas configurações da sua Conta do Google em{" "}
        <a href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</a>.
      </p>
      <p>
        A revogação do acesso não exclui automaticamente os Dados de Usuário do Google anteriormente recuperados e
        armazenados no ambiente BsiBot do usuário, incluindo conversas, históricos de tarefas e memórias de agentes que
        contenham essas informações. Os usuários podem excluir essas informações dentro do aplicativo ou remover o
        respectivo ambiente, conforme descrito na seção Exclusão da Conta e Remoção de Dados.
      </p>
      <p>
        Os usuários podem entrar em contato com o BsiBot pelo e-mail <PrivacyEmail /> para solicitar informações sobre o
        tratamento de Dados de Usuário do Google ou a sua exclusão.
      </p>

      <h2>Armazenamento de Dados e Processamento Local</h2>
      <p>
        O BsiBot permite que os usuários armazenem e gerenciem suas conversas, seus arquivos e outros conteúdos em seus
        próprios dispositivos ou em servidores hospedados, dependendo de como escolhem usar os Serviços. Informações da
        conta e outros dados necessários para a operação dos Serviços podem ser tratados por meio da infraestrutura
        central do BsiBot, conforme descrito nesta Política de Privacidade.
      </p>

      <h2>Análise de Produto e Anonimização</h2>
      <p>
        O BsiBot usa um serviço de análise auto-hospedado para monitorar o desempenho, o funcionamento e o uso dos
        Serviços. As informações coletadas incluem uso de recursos, atividade no aplicativo, desempenho técnico,
        categorias de erro e outras estatísticas operacionais necessárias para manter e melhorar os Serviços.
      </p>
      <p>
        Os dados de análise de produto são anonimizados e separados das contas individuais de usuário, exceto pelas
        informações relativas a autenticação e login, localização geográfica aproximada e gerenciamento de pagamentos ou
        assinaturas.
      </p>
      <p>
        Os dados de análise anonimizados incluem informações sobre uso de recursos, atividade no aplicativo, desempenho
        técnico, categorias de erro e outras estatísticas operacionais. Essas informações são tratadas sem identificar
        usuários individuais.
      </p>
      <p>
        Determinadas informações permanecem identificáveis quando necessário para a autenticação da conta, a segurança e
        o gerenciamento de pagamentos ou assinaturas. Os dados do cartão de pagamento são processados pela Stripe e não
        são armazenados pelo BsiBot.
      </p>
      <p>
        O BsiBot não inclui conteúdo de conversas, prompts, respostas geradas por IA, conteúdo de arquivos, credenciais
        ou outros Dados do Cliente em eventos de análise de produto.
      </p>
      <p>
        Os usuários podem gerenciar as preferências de análise de produto disponíveis nas respectivas configurações do
        aplicativo. Determinados eventos relacionados à conta e a pagamentos ou assinaturas são tratados
        independentemente dessas preferências.
      </p>

      <h2>Segurança de Dados</h2>
      <p>
        O BsiBot implementa medidas técnicas e organizacionais adequadas para garantir um nível de segurança apropriado
        aos riscos associados ao tratamento de dados pessoais. Essas medidas são projetadas para proteger os dados
        pessoais contra destruição, perda, alteração, divulgação não autorizada ou acesso, de forma acidental ou
        ilícita.
      </p>
      <p>Nossas medidas de segurança incluem, quando aplicável:</p>
      <ul>
        <li>controles de autenticação e acesso;</li>
        <li>conexões criptografadas para comunicação remota;</li>
        <li>
          armazenamento seguro e proteção de credenciais de autenticação, tokens de acesso e outras informações
          sensíveis;
        </li>
        <li>separação entre as informações de conta armazenadas centralmente e os Dados do Cliente locais;</li>
        <li>minimização de dados e restrições às informações incluídas em relatórios de análise e diagnóstico;</li>
        <li>monitoramento técnico e medidas para prevenir o acesso não autorizado e o uso indevido; e</li>
        <li>avaliação e aprimoramento regulares das práticas de segurança.</li>
      </ul>
      <p>
        O BsiBot permite que os usuários armazenem e gerenciem Dados do Cliente em seus próprios dispositivos ou em
        servidores hospedados. A segurança dos dados armazenados em ambientes gerenciados pelo usuário também depende do
        sistema operacional, da configuração do dispositivo, das permissões de acesso e das medidas de segurança
        implementadas pelo respectivo usuário ou organização.
      </p>
      <p>
        Os agentes de IA que operam por meio do BsiBot podem acessar e modificar arquivos locais, executar comandos,
        interagir com aplicativos externos e realizar outras atividades usando as permissões disponíveis ao aplicativo.
        Os usuários são informados sobre esses recursos e devem considerar cuidadosamente as informações e os recursos
        que tornam acessíveis aos agentes.
      </p>
      <p>
        Recomendamos que os usuários configurem integrações de forma responsável, restrinjam o acesso a informações
        sensíveis sempre que possível e mantenham backups e medidas de segurança adequados.
      </p>
      <p>
        Embora o BsiBot adote medidas adequadas para proteger os dados pessoais, nenhum método de transmissão ou
        armazenamento eletrônico pode garantir segurança absoluta.
      </p>

      <h2>Transferências Internacionais de Dados</h2>
      <p>
        O BsiBot está estabelecido na Polônia e trata dados pessoais principalmente dentro do Espaço Econômico Europeu
        (EEE), incluindo dados armazenados em servidores hospedados localizados na União Europeia. Um servidor hospedado
        comprado em dólares americanos ou reais brasileiros pode estar localizado nos Estados Unidos.
      </p>
      <p>
        No entanto, a prestação dos Serviços pode envolver transferências de dados pessoais para fora do EEE,
        especialmente quando provedores de infraestrutura terceiros, serviços de pagamento, provedores de IA ou
        integrações externas tratam informações em outras jurisdições.
      </p>
      <p>
        Quando o BsiBot transfere dados pessoais para fora do EEE, garantimos que essas transferências estejam em
        conformidade com as leis de proteção de dados aplicáveis, incluindo o Capítulo V do GDPR.
      </p>
      <p>
        Quando exigido, implementamos salvaguardas adequadas, incluindo decisões de adequação emitidas pela Comissão
        Europeia, Cláusulas Contratuais Padrão (SCCs) ou outros mecanismos lícitos de transferência reconhecidos pelo
        GDPR. Quando necessário, medidas técnicas e organizacionais complementares são implementadas para garantir um
        nível adequado de proteção.
      </p>
      <p>
        Os usuários podem entrar em contato conosco usando os dados de contato fornecidos nesta Política de Privacidade
        para obter mais informações sobre as salvaguardas de transferência aplicáveis e como acessá-las.
      </p>
      <p>
        Quando os usuários conectam de forma independente provedores de IA terceiros ou serviços externos, o tratamento
        e a transferência internacional de dados pessoais por esses provedores estão sujeitos às disposições
        contratuais, políticas de privacidade e obrigações de proteção de dados aplicáveis a eles.
      </p>

      <h2>Retenção de Dados</h2>
      <p>
        O BsiBot retém dados pessoais somente pelo tempo necessário para cumprir as finalidades para as quais foram
        coletados, incluindo fornecer os Serviços, manter a segurança das contas, gerenciar assinaturas, cumprir
        obrigações legais aplicáveis, resolver disputas e proteger nossos interesses legítimos.
      </p>
      <p>Os períodos de retenção dependem da natureza dos dados, da finalidade do tratamento e dos Serviços usados:</p>
      <ul>
        <li>
          <strong>Dados de Conta e Perfil</strong> – retidos enquanto o usuário mantiver uma conta ativa. Após a
          exclusão da conta, os dados pessoais associados a ela são excluídos, a menos que uma retenção adicional seja
          necessária para cumprir obrigações legais ou proteger interesses legítimos.
        </li>
        <li>
          <strong>Dados de Autenticação e Segurança</strong> – retidos pelo tempo necessário para manter o acesso seguro
          aos Serviços. Registros de autenticação expirados ou consumidos geralmente são excluídos em até 24 horas após
          se tornarem inativos. As sessões ativas permanecem válidas até serem encerradas ou revogadas.
        </li>
        <li>
          <strong>Dados de Assinatura e Pagamento</strong> – retidos pelo tempo necessário para gerenciar assinaturas,
          manter registros de faturamento, cumprir obrigações contábeis e fiscais e resolver disputas relacionadas a
          pagamentos. As informações de pagamento processadas de forma independente pela Stripe estão sujeitas às
          políticas de retenção aplicáveis da Stripe.
        </li>
        <li>
          <strong>Dados Analíticos e Técnicos</strong> – os dados pessoais coletados para fins analíticos e técnicos são
          retidos somente pelo tempo necessário para as respectivas atividades de tratamento. Os dados de análise de
          produto são anonimizados e separados das identidades individuais dos usuários, exceto pelas informações
          necessárias para autenticação, dados de localização aproximada e gerenciamento de pagamentos ou assinaturas.
          Uma vez efetivamente anonimizadas, essas informações deixam de constituir dados pessoais nos termos do GDPR.
        </li>
        <li>
          <strong>Conteúdo Compartilhado Publicamente</strong> – modelos de agentes e outros conteúdos publicados por
          meio dos Serviços permanecem disponíveis até serem removidos ou despublicados pelo usuário. Registros técnicos
          limitados podem ser retidos quando necessário para manter a integridade e a segurança dos Serviços.
        </li>
        <li>
          <strong>Dados de Suporte e Comunicação</strong> – retidos pelo tempo necessário para responder a consultas,
          resolver problemas relatados e cumprir quaisquer obrigações legais aplicáveis.
        </li>
      </ul>
      <p>
        Quando o BsiBot trata dados pessoais em nome de clientes que atuam como Controladores de Dados, a retenção e a
        exclusão desses dados são regidas pelas instruções documentadas deles, pelas disposições contratuais aplicáveis
        e pelos requisitos legais.
      </p>
      <p>
        Ao término do período de retenção aplicável, os dados pessoais são excluídos ou anonimizados, a menos que uma
        retenção adicional seja exigida ou permitida pela legislação aplicável.
      </p>

      <h2>Exclusão da Conta e Remoção de Dados</h2>
      <p>
        Os usuários podem solicitar a exclusão da sua conta BsiBot e dos dados pessoais associados, de acordo com as
        leis de proteção de dados aplicáveis.
      </p>
      <p>
        Após a exclusão da conta, o BsiBot remove os dados pessoais associados a ela dos seus serviços centrais de
        contas, exceto quando a retenção continuada for necessária para cumprir obrigações legais, proteger interesses
        legítimos ou manter registros essenciais de segurança e operação.
      </p>
      <p>
        Como o BsiBot permite que os usuários armazenem Dados do Cliente em seus próprios dispositivos ou em servidores
        gerenciados de forma independente, a exclusão de uma conta não remove automaticamente conversas, arquivos,
        espaços de trabalho de agentes ou outras informações armazenadas nesses ambientes. Os usuários são responsáveis
        por gerenciar e excluir esses dados armazenados localmente.
      </p>
      <p>
        Os usuários que operam servidores hospedados podem remover os respectivos ambientes de servidor por meio da
        funcionalidade de serviço disponível. A exclusão de um servidor hospedado remove o ambiente de armazenamento
        associado, incluindo conversas, anexos e dados do espaço de trabalho. Registros administrativos limitados podem
        permanecer quando necessário para manter a integridade e a segurança dos Serviços.
      </p>
      <p>
        O conteúdo publicado por meio das funcionalidades de compartilhamento do BsiBot, incluindo modelos de agentes
        disponíveis publicamente, pode ser despublicado ou removido. Determinados identificadores e registros técnicos
        podem ser retidos para impedir que links públicos usados anteriormente sejam reatribuídos.
      </p>
      <p>
        As informações tratadas de forma independente por provedores terceiros, incluindo serviços de pagamento e
        provedores de IA externos, estão sujeitas às políticas de retenção e exclusão aplicáveis desses provedores.
      </p>
      <p>
        Os usuários podem entrar em contato com o BsiBot usando os dados de contato fornecidos nesta Política de
        Privacidade para solicitar informações sobre a exclusão de seus dados pessoais ou exercer os direitos de
        privacidade aplicáveis.
      </p>

      <h2>Seus Direitos de Privacidade</h2>
      <p>
        Dependendo das leis de proteção de dados aplicáveis, incluindo o Regulamento Geral sobre a Proteção de Dados
        (GDPR), você pode ter o direito de:
      </p>
      <ul>
        <li>acessar os dados pessoais que mantemos sobre você;</li>
        <li>solicitar a correção de dados pessoais inexatos ou incompletos;</li>
        <li>solicitar a exclusão dos seus dados pessoais, quando permitido por lei;</li>
        <li>solicitar a restrição do tratamento dos seus dados pessoais;</li>
        <li>
          opor-se ao tratamento dos seus dados pessoais quando o tratamento se basear em nossos interesses legítimos;
        </li>
        <li>
          receber os seus dados pessoais em um formato estruturado, de uso comum e legível por máquina e solicitar a sua
          transferência para outro controlador de dados quando as condições legais aplicáveis forem atendidas;
        </li>
        <li>
          retirar o seu consentimento a qualquer momento quando o tratamento se basear em consentimento, sem afetar a
          licitude do tratamento realizado antes da retirada;
        </li>
        <li>
          não ficar sujeito a decisões baseadas exclusivamente em tratamento automatizado, incluindo a criação de
          perfis, que produzam efeitos jurídicos ou efeitos significativos semelhantes, exceto quando permitido pela
          legislação aplicável.
        </li>
      </ul>
      <p>
        Para exercer qualquer um desses direitos, entre em contato conosco usando os dados de contato fornecidos nesta
        Política de Privacidade. Podemos solicitar informações adicionais quando necessário para verificar a sua
        identidade antes de processar a sua solicitação. Responderemos sem demora injustificada e, em geral, no prazo de
        um mês, sujeito a quaisquer prorrogações permitidas pela legislação aplicável.
      </p>
      <p>
        Quando o BsiBot trata dados pessoais exclusivamente em nome de um cliente como Operador de Dados, as
        solicitações relativas a esses dados pessoais devem, em geral, ser direcionadas ao respectivo cliente que atua
        como Controlador de Dados. O BsiBot auxiliará seus clientes a responder a essas solicitações quando exigido pela
        legislação aplicável ou por disposições contratuais.
      </p>
      <p>
        Se você acredita que os seus dados pessoais foram tratados em violação das leis de proteção de dados aplicáveis,
        você tem o direito de apresentar uma reclamação à autoridade supervisora competente.
      </p>
      <p>
        Dependendo do seu país de residência, você também pode ter direitos de privacidade adicionais segundo as leis
        locais aplicáveis. O BsiBot respeitará esses direitos quando exigido e processará as solicitações relacionadas
        de acordo com os requisitos legais aplicáveis na sua jurisdição.
      </p>

      <h2>Uso de cookies</h2>
      <p>
        O BsiBot não usa cookies ou tecnologias semelhantes para publicidade, marketing, criação de perfis
        comportamentais, análise ou rastreamento entre sites.
      </p>
      <p>
        A Plataforma usa apenas cookies estritamente necessários para autenticar usuários, manter sessões de usuário
        seguras e garantir o funcionamento e a segurança adequados dos Serviços. Esses cookies são essenciais para o
        funcionamento da Plataforma e não podem ser desativados sem afetar a sua funcionalidade principal.
      </p>
      <p>
        Quando você escolhe um idioma no site bot.bsiautomacao.com.br, o site salva essa escolha no cookie{" "}
        <code>bsibot_lang</code> por um ano, para que as próximas páginas sejam abertas no mesmo idioma. O cookie contém
        apenas o código do idioma. Para removê-lo, limpe os dados do site bot.bsiautomacao.com.br.
      </p>

      <h2>Privacidade de Crianças</h2>
      <p>
        Nossos Serviços não se destinam a pessoas com menos de 16 anos, ou qualquer idade mínima superior exigida pela
        legislação aplicável. Não coletamos nem tratamos conscientemente Dados do Cliente de crianças. Se tomarmos
        conhecimento de que informações de Cliente foram coletadas de uma criança em violação desta Política, adotaremos
        as medidas apropriadas para excluir essas informações sem demora injustificada.
      </p>

      <h2>Serviços externos</h2>
      <p>
        A Plataforma pode se integrar a serviços externos ou fornecer acesso a eles. A coleta e o tratamento de
        informações por esses serviços são regidos pelas próprias políticas de privacidade e termos deles. O BsiBot não
        é responsável pelas práticas de privacidade nem pelo conteúdo de quaisquer serviços externos.
      </p>

      <h2>Alterações e Atualizações</h2>
      <p>
        Reservamo-nos o direito de modificar ou atualizar esta Política de Privacidade a qualquer momento para refletir
        alterações em nossos Serviços, requisitos legais ou práticas comerciais. Quaisquer atualizações serão publicadas
        nesta página, juntamente com uma data de "Última atualização" revisada. Quando exigido pela legislação
        aplicável, forneceremos um aviso adicional sobre alterações significativas. O uso continuado dos Serviços depois
        que a Política de Privacidade revisada entrar em vigor constitui o seu reconhecimento e a sua concordância com
        os termos atualizados.
      </p>

      <h2>Contato</h2>
      <p>
        Para quaisquer dúvidas sobre esta Política de Privacidade, o tratamento de dados pessoais ou o exercício dos
        seus direitos de proteção de dados, entre em contato com o BsiBot usando os seguintes dados de contato:
      </p>
      <p>
        E-mail: <PrivacyEmail />
      </p>
    </>
  );
}
