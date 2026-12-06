import { Link } from "@tanstack/solid-router";

const CONTACT_EMAIL = "bsisistemaautomacao@gmail.com";
const PRICING_LABEL = "http://bot.bsiautomacao.com.br/pricing";

export function Terms() {
  return (
    <>
      <p>Leia atentamente os Termos e Condições antes de começar a usar a Plataforma.</p>

      <h2>Aceitação dos Termos e Condições</h2>
      <p>
        Estes Termos e Condições ("Termos") regem o uso do FronBot e constituem um contrato juridicamente vinculante
        entre você e o FronBot. Ao acessar ou usar os Serviços, você concorda com estes Termos. Se você estiver agindo
        em nome de uma organização, você declara que tem autoridade para aceitar estes Termos em nome dela.
      </p>

      <h2>Contas e Elegibilidade</h2>
      <p>
        Para acessar ou usar a Plataforma, você deve ter pelo menos 16 anos de idade e capacidade jurídica para celebrar
        um contrato vinculante. Ao usar a Plataforma, você declara que atende a esses requisitos.
      </p>
      <p>
        Você é responsável por manter a confidencialidade e a segurança das credenciais da sua conta e por todas as
        atividades realizadas por meio da sua conta. Você concorda em notificar o FronBot sem demora injustificada caso
        tome conhecimento de qualquer acesso ou uso não autorizado da sua conta ou de qualquer outro incidente de
        segurança que afete a sua conta.
      </p>

      <h2>Descrição dos Serviços</h2>
      <p>
        O FronBot é uma plataforma com código-fonte disponível que permite aos usuários criar, configurar, gerenciar e
        colaborar com agentes de inteligência artificial ("Agentes de IA").
      </p>
      <p>Dependendo da funcionalidade selecionada, os usuários podem:</p>
      <ul>
        <li>criar e personalizar Agentes de IA para tarefas e fluxos de trabalho específicos;</li>
        <li>organizar Agentes de IA em equipes e ambientes de trabalho compartilhados;</li>
        <li>atribuir tarefas, gerenciar filas e agendar atividades recorrentes;</li>
        <li>habilitar a comunicação e a colaboração entre Agentes de IA;</li>
        <li>conectar provedores de IA, aplicativos, ferramentas e serviços externos;</li>
        <li>gerenciar espaços de trabalho de agentes, arquivos e resultados gerados;</li>
        <li>acessar os recursos compatíveis de automação de navegador e de interação com o computador;</li>
        <li>descobrir, instalar e compartilhar agentes, plugins e habilidades por meio do Marketplace;</li>
        <li>colaborar com outros usuários autorizados; e</li>
        <li>
          operar o FronBot em seus próprios dispositivos ou servidores ou por meio de serviços opcionais de servidor
          hospedado.
        </li>
      </ul>
      <p>O FronBot atua como um ambiente de software para acessar e coordenar tecnologias de IA.</p>
      <p>
        A disponibilidade de recursos individuais pode depender do dispositivo do usuário, do sistema operacional, do
        provedor de IA selecionado, dos serviços conectados, da configuração da conta e do plano de assinatura.
      </p>

      <h2>Uso Não Comercial</h2>
      <p>
        O FronBot está disponível gratuitamente para uso pessoal e não comercial, sujeito à licença de software
        aplicável à versão em questão.
      </p>
      <p>
        Os usuários podem operar o FronBot em seus próprios computadores sem adquirir um Servidor Hospedado ou uma
        Licença Comercial.
      </p>

      <h2>Uso Comercial</h2>
      <p>
        O Uso Comercial do FronBot exige uma Licença Comercial válida, salvo quando permitido de outra forma pela
        licença de software aplicável.
      </p>
      <p>O FronBot oferece dois planos de Licença Comercial:</p>
      <ul>
        <li>Licença Starter – destinada a um único usuário individual (um Assento).</li>
        <li>
          Licença Team – destinada a equipes de pelo menos dois usuários individuais (um mínimo de dois Assentos), com a
          opção de adquirir Assentos adicionais.
        </li>
      </ul>
      <p>
        Cada Assento é atribuído a uma pessoa e não pode ser compartilhado entre usuários. Agentes de IA não contam como
        Assentos.
      </p>
      <p>
        As assinaturas de Licença Comercial estão disponíveis com períodos de cobrança mensais ou anuais. Os preços e
        detalhes atuais dos planos estão disponíveis na página <Link to="/pricing">{PRICING_LABEL}</Link>.
      </p>
      <p>
        As regras detalhadas que regem as Licenças Comerciais, incluindo atribuições de Assentos, Assentos adicionais,
        renovações, cancelamentos e direitos de uso comercial, estão estabelecidas no documento separado{" "}
        <Link to="/commercial-license">Contrato de Licença Comercial do FronBot</Link>.
      </p>

      <h2>Serviços de Servidor Hospedado</h2>
      <p>
        O FronBot oferece Serviços de Servidor Hospedado opcionais, que permitem aos usuários operar o FronBot em
        infraestrutura hospedada em vez de em seus próprios computadores ou em servidores gerenciados de forma
        independente.
      </p>
      <p>
        Os planos de Servidor Hospedado disponíveis incluem Starter, Standard e Pro, que diferem quanto ao uso
        pretendido, aos recursos disponíveis, à capacidade de armazenamento, ao desempenho e a outras características
        técnicas.
      </p>
      <p>Aplica-se um limite mensal de transferência de dados de 10 TB por Servidor Hospedado.</p>
      <p>
        Os Serviços de Servidor Hospedado são adquiridos separadamente das Licenças Comerciais. A compra de um Servidor
        Hospedado não concede uma Licença Comercial, e a compra de uma Licença Comercial não inclui um Servidor
        Hospedado.
      </p>
      <p>
        As assinaturas de Servidor Hospedado estão disponíveis com períodos de cobrança mensais ou anuais. Os preços
        atuais, os planos disponíveis e suas especificações técnicas são apresentados na página{" "}
        <Link to="/pricing">{PRICING_LABEL}</Link>.
      </p>

      <h2>Preços e Escolha de Planos</h2>
      <p>
        Os usuários podem selecionar um plano de Servidor Hospedado e um plano de Licença Comercial de forma
        independente, de acordo com o uso pretendido e os requisitos de licenciamento aplicáveis.
      </p>
      <p>
        Podem estar disponíveis descontos para cobrança anual ou para a compra de Serviços de Servidor Hospedado em
        conjunto com Licenças Comerciais. Os descontos aplicáveis e os valores finais são apresentados antes da
        conclusão da compra.
      </p>
      <p>
        Um usuário pode compartilhar um link de convite. Uma conta criada com esse link recebe 10% de desconto no
        primeiro pagamento da sua primeira compra de um Servidor Hospedado ou de uma Licença Comercial. As contas que
        obtiveram o desconto por convite antes de 20 de novembro de 2026 mantêm 10% de desconto em cada pagamento dos
        planos que compraram antes dessa data. Para cada fatura paga dessa conta, o usuário que compartilhou o link
        recebe 10% do valor sem impostos como crédito na conta Stripe do usuário, que é abatido das próximas faturas do
        usuário. Para uma fatura anual, o crédito é concedido em 12 partes iguais, uma parte a cada 30 dias após o
        pagamento. Para as demais faturas, o crédito começa quando essa conta paga pela segunda vez, na primeira
        renovação do seu plano. O crédito referente aos pagamentos anteriores a essa renovação é concedido na renovação,
        e nenhum crédito é concedido se o plano for interrompido antes dela. O crédito se acumula até atingir US$20
        (€17, 67 zł ou R$100) e então vai para a conta Stripe do usuário. O crédito não tem valor em dinheiro e não é
        desembolsado. Quando um pagamento é reembolsado ou uma contestação é perdida, o crédito referente a esse
        pagamento é retirado, até o limite do crédito remanescente. Um usuário não pode usar o próprio link. Uma pessoa
        que faz login também pode informar um link ou código de convite no momento do login; ele só vale quando esse
        login cria a conta. Quando uma conta convidada paga com um cartão que o usuário que compartilhou o link também
        usou, o convite se encerra: a conta perde o desconto, e o crédito proveniente dessa conta que ainda não foi
        concedido não é concedido.
      </p>
      <p>
        Todos os pagamentos de Licenças Comerciais e de assinaturas de Servidor Hospedado são processados por meio da
        Stripe.
      </p>
      <p>
        A renovação, o cancelamento e a rescisão das Licenças Comerciais são regidos pelo Contrato de Licença Comercial.
        As condições correspondentes às assinaturas de Servidor Hospedado são regidas pelas disposições pertinentes
        destes Termos.
      </p>

      <h2>Créditos FronBot</h2>
      <p>
        Os créditos FronBot ("Créditos") são unidades pré-pagas que você compra com um pagamento único. A compra de
        Créditos não é uma assinatura e não é renovada. O preço, a moeda, a quantidade de Créditos e os impostos são
        exibidos antes de você pagar. Todos os pagamentos de Créditos são processados por meio da Stripe.
      </p>
      <p>Os Créditos que você compra não expiram.</p>
      <p>
        Uma licença comercial paga também inclui Créditos gratuitos todos os meses: 50 Créditos para uma licença Starter
        e 100 Créditos para uma licença Team, mais 50 Créditos para cada usuário além do primeiro. Os Créditos gratuitos
        vão para o saldo do titular da licença no início de cada mês pago, inclusive durante uma licença anual. Um
        período de teste gratuito não os inclui. O FronBot usa os Créditos gratuitos antes dos Créditos comprados. Os
        Créditos gratuitos não utilizados expiram no fim do respectivo mês. Quando o titular move Créditos gratuitos
        para um servidor, eles mantêm a mesma data de término. Quando uma licença muda durante um mês, os Créditos
        gratuitos desse mês não mudam. Os Créditos gratuitos não têm valor em dinheiro e não são reembolsados.
      </p>
      <p>
        Você pode comprar Créditos para o seu próprio saldo ou para o saldo de um servidor do qual você seja um membro
        ativo. O proprietário de um servidor pode mover Créditos entre o seu próprio saldo e o saldo desse servidor. Os
        Créditos não podem ser transferidos para outra conta, vendidos ou trocados por dinheiro, e não têm valor em
        dinheiro.
      </p>
      <p>
        Quando um servidor é removido ou excluído, os Créditos em seu saldo vão para o saldo do proprietário do
        servidor. Quando um pagamento para um servidor é concluído depois que esse servidor foi removido, os Créditos
        vão para o saldo do usuário que pagou.
      </p>
      <p>
        Os Créditos não são reembolsados, e a oferta de reembolso em até 2 horas prevista em "Direito de Arrependimento
        do Consumidor" não se aplica aos Créditos. Isso não limita os seus direitos legais obrigatórios. Quando você for
        um consumidor com direito legal de arrependimento, poderá pedir, no checkout, que o FronBot entregue os Créditos
        imediatamente. Nesse caso, você perde o direito de arrependimento quando os Créditos forem entregues ao saldo.
      </p>
      <p>
        Quando um pagamento de Créditos é reembolsado ou uma contestação é perdida, o FronBot retira os Créditos desse
        pagamento do saldo que os recebeu, até o limite dos Créditos que nele restarem.
      </p>

      <h2>Celebração e Duração do Contrato</h2>
      <p>
        Um contrato para o uso da Plataforma FronBot é celebrado quando o Usuário conclui o processo de cadastro e
        aceita estes Termos.
      </p>
      <p>
        O uso do software FronBot está sujeito à licença aplicável à versão do software em questão. O Uso Comercial é
        regido pelo Contrato de Licença Comercial do FronBot, um documento separado que estabelece as condições para a
        obtenção, a renovação e a rescisão de Licenças Comerciais.
      </p>
      <p>
        Um contrato para Serviços de Servidor Hospedado pagos é celebrado mediante a conclusão do processo de compra
        aplicável. A prestação dos Serviços de Servidor Hospedado começa após a confirmação do pagamento bem-sucedido e
        a ativação do servidor correspondente. As assinaturas de Servidor Hospedado são separadas das Licenças
        Comerciais.
      </p>
      <p>
        O contrato de acesso à Plataforma permanece em vigor até ser rescindido de acordo com estes Termos. A duração, a
        renovação e a rescisão das Licenças Comerciais e das assinaturas de Servidor Hospedado são regidas pelas
        respectivas condições contratuais.
      </p>

      <h2>Requisitos Técnicos</h2>
      <p>
        O acesso e o uso do FronBot exigem um dispositivo compatível, um sistema operacional suportado pela versão do
        software em questão e quaisquer componentes técnicos adicionais necessários para as funcionalidades
        selecionadas.
      </p>
      <p>
        É necessária uma conexão com a internet para o cadastro da conta, a autenticação e determinadas funcionalidades
        online, incluindo os Serviços de Servidor Hospedado, o acesso remoto e as integrações com terceiros. Dependendo
        da configuração selecionada, determinadas funcionalidades podem exigir software adicional, modelos de IA
        compatíveis ou acesso a serviços externos.
      </p>
      <p>
        Os usuários que operam o FronBot em seus próprios dispositivos ou em infraestrutura gerenciada de forma
        independente são responsáveis por garantir que o seu ambiente operacional atenda aos requisitos técnicos
        aplicáveis e esteja adequadamente configurado e mantido.
      </p>
      <p>
        Informações sobre sistemas operacionais suportados, compatibilidade, procedimentos de instalação e outros
        requisitos técnicos estão disponíveis no site e na documentação oficiais do FronBot.
      </p>

      <h2>Uso Aceitável e Atividades Proibidas</h2>
      <p>
        Você concorda em usar a Plataforma e os Serviços de acordo com as leis aplicáveis, com estes Termos e com os
        direitos de outros usuários e de terceiros.
      </p>
      <p>Você não deve usar a Plataforma, os Agentes de IA, as integrações ou outras funcionalidades para:</p>
      <ul>
        <li>praticar atividades ilegais, fraudulentas, enganosas ou de outra forma proibidas;</li>
        <li>
          infringir direitos de propriedade intelectual, obrigações de confidencialidade, direitos de privacidade ou
          outros interesses protegidos por lei;
        </li>
        <li>acessar ou tentar acessar contas, sistemas, redes, arquivos ou informações sem a devida autorização;</li>
        <li>introduzir, distribuir ou executar malware, código malicioso ou outro software nocivo;</li>
        <li>
          interferir na segurança, na integridade, na disponibilidade ou no funcionamento adequado da Plataforma ou de
          sistemas conectados;
        </li>
        <li>
          contornar mecanismos de autenticação, controles de acesso ou outras restrições técnicas sem autorização;
        </li>
        <li>passar-se por outra pessoa ou organização ou declarar falsamente ter autoridade para agir em nome dela;</li>
        <li>publicar, transmitir ou de outra forma disponibilizar conteúdo ilegal; ou</li>
        <li>
          instruir ou autorizar Agentes de IA a realizar atividades que seriam ilegais se executadas diretamente pelo
          usuário.
        </li>
      </ul>
      <p>
        Você é responsável por garantir que as atividades realizadas por meio da Plataforma, incluindo tarefas
        automatizadas e interações com sistemas externos, permaneçam dentro do escopo dos seus direitos e autorizações
        legais.
      </p>
      <p>
        O FronBot pode adotar medidas adequadas e proporcionais em resposta a violações destes Termos, observada a lei
        aplicável.
      </p>

      <h2>Licença de Software e Propriedade Intelectual</h2>
      <p>
        O Software é disponibilizado sob a licença aplicável à versão em questão. As licenças de software aplicáveis
        estão disponíveis no repositório oficial de código-fonte do FronBot.
      </p>
      <p>
        O Uso Comercial do FronBot exige uma Licença Comercial válida, salvo quando permitido de outra forma pela
        licença de software aplicável. Os direitos e as condições pertinentes são regidos pelo Contrato de Licença
        Comercial do FronBot, um documento separado.
      </p>
      <p>
        O FronBot é baseado em software com direitos autorais de 2026 da BSI Sistemas de Automação spółka z ograniczoną
        odpowiedzialnością, distribuído sob a <a href="/license">PolyForm Noncommercial License 1.0.0</a>. Os direitos
        sobre o software original pertencem à sua titular, e os componentes de terceiros permanecem sujeitos às
        respectivas licenças.
      </p>
      <p>
        O nome FronBot, os logotipos, as marcas e outros elementos de identidade visual são protegidos pelas leis de
        propriedade intelectual aplicáveis. Os usuários não podem usar esses materiais sem autorização, salvo conforme
        permitido pela lei aplicável ou pela licença pertinente.
      </p>

      <h2>Conteúdo do Usuário e Direitos de Propriedade Intelectual</h2>
      <p>
        Os usuários podem criar, carregar, importar, enviar ou de outra forma disponibilizar documentos, arquivos,
        instruções, código-fonte, configurações de agentes e outros materiais por meio da Plataforma.
      </p>
      <p>
        Os usuários conservam seus direitos sobre o Conteúdo do Usuário na medida em que tais direitos existam segundo a
        lei aplicável.
      </p>
      <p>
        Ao fornecer Conteúdo do Usuário, você declara que detém os direitos ou as autorizações necessários para usar
        esse conteúdo e disponibilizá-lo por meio das funcionalidades que você optar por habilitar.
      </p>
      <p>
        Você é responsável por garantir que o Conteúdo do Usuário não infrinja os direitos de terceiros nem viole as
        leis aplicáveis.
      </p>
      <p>
        Quando você optar por publicar ou compartilhar Conteúdo do Usuário por meio das funcionalidades de
        compartilhamento público do FronBot, você concede ao FronBot uma licença não exclusiva, mundial e isenta de
        royalties para hospedar, reproduzir, exibir, distribuir e adaptar tecnicamente esse conteúdo, exclusivamente na
        medida necessária para fornecer a respectiva funcionalidade de publicação ou compartilhamento.
      </p>
      <p>
        Essa licença não transfere ao FronBot a titularidade do Conteúdo do Usuário. Ela se aplica durante o período em
        que o respectivo conteúdo for disponibilizado por meio dos Serviços, acrescido de qualquer período adicional
        razoavelmente necessário para concluir a sua remoção, observada a lei aplicável.
      </p>
      <p>
        O FronBot não adquire a titularidade do Conteúdo do Usuário somente porque ele é criado, armazenado ou
        processado com o uso da Plataforma.
      </p>

      <h2>Resultados Gerados por IA</h2>
      <p>
        Os Agentes de IA podem gerar textos, documentos, código-fonte, recomendações, análises, imagens ou outros
        resultados usando os provedores de IA e as configurações selecionados pelos usuários.
      </p>
      <p>
        A disponibilidade e o alcance dos direitos sobre os Resultados de IA dependem das leis de propriedade
        intelectual aplicáveis e, quando pertinente, dos termos do provedor de IA selecionado.
      </p>
      <p>
        O FronBot não garante, de forma independente, que os Resultados de IA se qualifiquem para proteção de
        propriedade intelectual, sejam originais ou não se assemelhem a conteúdos gerados para outros usuários.
      </p>
      <p>
        Os usuários são responsáveis por revisar os Resultados de IA e por garantir que o uso pretendido esteja em
        conformidade com as leis aplicáveis e os direitos de terceiros.
      </p>

      <h2>Agentes de IA e Atividades Automatizadas</h2>
      <p>
        O FronBot permite aos usuários criar e configurar Agentes de IA capazes de realizar tarefas, executar
        instruções, interagir com aplicativos e realizar atividades automatizadas.
      </p>
      <p>
        Dependendo das funcionalidades habilitadas, do ambiente operacional e das permissões disponíveis para o
        aplicativo, os Agentes de IA podem acessar e modificar arquivos, executar comandos, interagir com sites e
        aplicativos externos, usar serviços conectados e comunicar-se com outros Agentes de IA.
      </p>
      <p>
        Na atual versão prévia de desenvolvimento, os Agentes de IA podem operar com acesso total ao sistema após o
        consentimento inicial do Usuário, sem exigir aprovação separada para cada ação individual. O acesso deles pode
        se estender além dos espaços de trabalho designados aos agentes, dependendo do ambiente operacional e das
        permissões aplicáveis.
      </p>
      <p>
        Determinadas funcionalidades, incluindo o Computer Use, podem permitir que os Agentes de IA interajam com
        aplicativos e com a interface gráfica do dispositivo do Usuário. Essas funcionalidades podem exigir permissões
        adicionais do sistema operacional.
      </p>
      <p>
        Você reconhece que as ações realizadas por Agentes de IA podem afetar seus arquivos, aplicativos, contas
        conectadas, sistemas e outros recursos acessíveis ao respectivo agente.
      </p>
      <p>Você é responsável por:</p>
      <ul>
        <li>selecionar e configurar os Agentes de IA de acordo com a finalidade pretendida;</li>
        <li>definir instruções, permissões e restrições de acesso adequadas;</li>
        <li>garantir que os Agentes de IA operem somente dentro do escopo da sua autoridade;</li>
        <li>revisar as atividades automatizadas e seus resultados, quando apropriado; e</li>
        <li>
          adotar precauções adequadas, incluindo backups e restrições de acesso a recursos sensíveis ou importantes.
        </li>
      </ul>
      <p>
        Os usuários devem ter especial cuidado ao habilitar funcionalidades que permitam aos Agentes de IA modificar ou
        excluir informações, executar comandos, interagir com sistemas externos ou realizar ações com consequências
        jurídicas, financeiras ou operacionais.
      </p>
      <p>
        Os Agentes de IA operam com tecnologias de inteligência artificial e podem produzir resultados imprecisos,
        incompletos, inesperados ou de outra forma inadequados.
      </p>
      <p>
        O FronBot não garante que os Agentes de IA interpretarão corretamente todas as instruções, concluirão com êxito
        todas as tarefas ou produzirão resultados adequados a uma finalidade específica.
      </p>
      <p>
        Você deve verificar de forma independente os Resultados de IA e as decisões importantes antes de confiar neles.
      </p>
      <p>
        Informações geradas por IA não constituem aconselhamento profissional apenas por serem produzidas por meio da
        Plataforma. Quando apropriado, os usuários devem buscar a orientação de um profissional qualificado.
      </p>
      <p>Nada nesta seção exclui qualquer responsabilidade que o FronBot deva assumir segundo a lei aplicável.</p>

      <h2>Provedores de IA e Integrações de Terceiros</h2>
      <p>
        O FronBot permite aos usuários conectar provedores de IA, aplicativos externos, APIs, ferramentas e outros
        serviços de sua escolha.
      </p>
      <p>
        Determinadas integrações podem exigir contas, assinaturas, chaves de API, credenciais ou permissões separadas.
      </p>
      <p>
        Os usuários são responsáveis por obter e manter as autorizações necessárias para usar os serviços de terceiros
        que selecionarem.
      </p>
      <p>
        Ao conectar um serviço externo, você concorda em cumprir os respectivos termos e condições, requisitos de
        licenciamento e regras de uso aceitável.
      </p>
      <p>
        A disponibilidade, os preços, as funcionalidades e os requisitos técnicos dos serviços de terceiros são
        determinados pelos respectivos provedores.
      </p>
      <p>
        As taxas cobradas por provedores de IA externos ou por serviços conectados são separadas das taxas devidas ao
        FronBot, salvo indicação expressa em contrário.
      </p>
      <p>
        O FronBot não controla o funcionamento independente, as condições comerciais nem a disponibilidade dos serviços
        de terceiros.
      </p>
      <p>
        O FronBot não será responsável por falhas, interrupções, restrições ou alterações atribuíveis exclusivamente a
        serviços de terceiros selecionados de forma independente, exceto na medida em que tal responsabilidade decorra
        da lei aplicável.
      </p>

      <h2>Equipes e Ambientes Compartilhados</h2>
      <p>O FronBot permite aos usuários colaborar em ambientes compartilhados e organizar Agentes de IA em equipes.</p>
      <p>
        Dependendo da respectiva configuração, usuários autorizados podem acessar espaços de trabalho compartilhados,
        gerenciar agentes, atribuir tarefas, trocar informações e interagir com recursos disponibilizados à equipe.
      </p>
      <p>
        Os proprietários e administradores de equipes são responsáveis por gerenciar convites, associações, permissões e
        o acesso aos seus ambientes compartilhados.
      </p>
      <p>
        Os usuários devem garantir que têm a autoridade necessária para convidar outras pessoas, compartilhar recursos e
        conceder acesso a informações ou serviços conectados.
      </p>
      <p>
        Cada usuário é responsável pelas atividades realizadas com a sua própria conta e pelo cumprimento das permissões
        aplicáveis ao respectivo ambiente compartilhado.
      </p>
      <p>
        Os usuários não devem tentar acessar ambientes compartilhados, informações ou recursos além das permissões que
        lhes foram concedidas.
      </p>

      <h2>Marketplace e Materiais Compartilhados</h2>
      <p>
        O Marketplace do FronBot permite aos usuários descobrir, instalar e, quando houver suporte, publicar ou
        compartilhar Agentes de IA, plugins, habilidades e configurações relacionadas.
      </p>
      <p>Os materiais do Marketplace podem ser fornecidos pelo FronBot ou por colaboradores independentes.</p>
      <p>
        Os usuários são responsáveis por analisar a descrição, as instruções, as funcionalidades incluídas e as
        permissões relevantes dos materiais do Marketplace antes de instalá-los ou habilitá-los.
      </p>
      <p>
        Determinados itens do Marketplace podem conter instruções, rotinas ou integrações que permitem aos Agentes de IA
        realizar atividades automatizadas.
      </p>
      <p>
        A instalação de um item do Marketplace não garante que ele será adequado, compatível, seguro ou confiável para
        uma finalidade específica.
      </p>

      <h3>Publicação de Materiais</h3>
      <p>
        Os usuários que enviam ou publicam materiais no Marketplace declaram que detêm os direitos necessários para
        disponibilizar esses materiais e que sua publicação não infringe as leis aplicáveis nem os direitos de
        terceiros.
      </p>
      <p>
        Antes de enviar materiais, os usuários são responsáveis por garantir que o envio não contenha informações
        confidenciais, credenciais ou outro conteúdo que não estejam autorizados a publicar.
      </p>
      <p>
        Os materiais enviados para publicação podem estar sujeitos a análise. O envio não garante aprovação nem
        publicação.
      </p>
      <p>
        O FronBot pode rejeitar, restringir ou remover materiais que violem estes Termos, infrinjam direitos de
        terceiros ou sejam ilegais, observados os requisitos legais aplicáveis.
      </p>
      <p>
        Quando exigido pela lei aplicável, os usuários afetados serão informados dos motivos das restrições impostas ao
        seu conteúdo e dos meios de recurso disponíveis.
      </p>

      <h3>Denúncia de Conteúdo Ilegal</h3>
      <p>
        Usuários e terceiros podem denunciar materiais publicamente disponíveis no Marketplace do FronBot que considerem
        ilegais, incluindo materiais que supostamente infrinjam direitos de propriedade intelectual ou outros direitos
        protegidos por lei.
      </p>
      <p>As denúncias podem ser enviadas por meio do mecanismo eletrônico de denúncia designado pelo FronBot.</p>
      <p>
        A denúncia deve conter informações suficientes para identificar e avaliar o material supostamente ilegal,
        incluindo:
      </p>
      <ul>
        <li>uma explicação do motivo pelo qual o material é considerado ilegal;</li>
        <li>a localização exata do material, como uma URL ou outro identificador relevante;</li>
        <li>
          o nome e o endereço de e-mail da pessoa ou entidade denunciante, salvo disposição em contrário da lei
          aplicável; e
        </li>
        <li>
          uma declaração que confirme que a pessoa denunciante acredita de boa-fé que as informações fornecidas são
          precisas e completas.
        </li>
      </ul>
      <p>
        O FronBot avaliará as denúncias de forma tempestiva, diligente, objetiva e não arbitrária, levando em conta as
        informações fornecidas e os requisitos legais aplicáveis.
      </p>
      <p>O envio de uma denúncia não resulta automaticamente na remoção do material denunciado.</p>
      <p>
        Quando apropriado, o FronBot pode remover materiais ilegais ou materiais que violem estes Termos, ou restringir
        o acesso a eles.
      </p>
      <p>
        Quando forem fornecidos dados de contato eletrônico, o FronBot confirmará o recebimento da denúncia e informará
        a decisão à pessoa ou entidade denunciante sem demora injustificada, incluindo informações sobre os meios de
        recurso disponíveis, conforme exigido pela lei aplicável.
      </p>
      <p>
        Quando o FronBot remover ou restringir materiais, os Usuários afetados receberão informações sobre os motivos da
        decisão e os meios disponíveis para contestá-la, quando exigido pela lei aplicável.
      </p>
      <p>
        O FronBot cumprirá os requisitos aplicáveis do Regulamento (UE) 2022/2065 (Regulamento dos Serviços Digitais),
        incluindo os relativos a mecanismos de notificação e ação, moderação de conteúdo, exposição de motivos e vias de
        recurso disponíveis.
      </p>

      <h2>Uso Local, Auto-Hospedagem e Servidores Hospedados</h2>
      <p>
        O FronBot pode funcionar nos próprios dispositivos dos usuários, em servidores gerenciados de forma independente
        ou em ambientes de servidor opcionais fornecidos pelo FronBot.
      </p>

      <h3>Ambientes Locais e Auto-Hospedados</h3>
      <p>
        Quando os usuários operam o FronBot em seus próprios dispositivos ou infraestrutura, eles são responsáveis por
        garantir que o respectivo ambiente esteja adequadamente configurado e mantido.
      </p>
      <p>
        Isso inclui manter hardware, software, conectividade de rede, permissões de acesso e outros recursos técnicos
        compatíveis e necessários para o uso pretendido.
      </p>
      <p>
        A disponibilidade e o desempenho de ambientes gerenciados de forma independente dependem da infraestrutura e da
        configuração do usuário.
      </p>

      <h3>Servidores Hospedados do FronBot</h3>
      <p>
        O FronBot oferece serviços opcionais de servidor hospedado que fornecem um ambiente no qual os usuários podem
        operar Agentes de IA e colaborar com membros autorizados da equipe.
      </p>
      <p>
        Os Serviços de Servidor Hospedado destinam-se exclusivamente à hospedagem e à operação do aplicativo FronBot e
        não oferecem hospedagem de servidor de uso geral.
      </p>
      <p>
        Os planos de servidor hospedado podem diferir em recursos de processamento, capacidade de armazenamento, tamanho
        de equipe permitido e outras características técnicas.
      </p>
      <p>
        Os recursos e limites aplicáveis a um determinado plano estão descritos nas informações do respectivo serviço e
        na interface de compra.
      </p>
      <p>
        As assinaturas de servidor hospedado abrangem o fornecimento do ambiente de servidor. Elas não incluem acesso a
        modelos ou assinaturas de IA de terceiros, salvo indicação expressa em contrário.
      </p>
      <p>
        Os servidores hospedados podem parar automaticamente após um período de inatividade e reiniciar quando ativados
        por meio das funcionalidades compatíveis. Isso pode resultar em um atraso até que o respectivo ambiente volte a
        ficar disponível.
      </p>
      <p>
        Os usuários são responsáveis por gerenciar o conteúdo e as atividades em seus ambientes hospedados e por manter
        cópias adequadas de informações importantes.
      </p>
      <p>
        A exclusão de um servidor hospedado remove o respectivo ambiente de servidor e o seu conteúdo, observadas
        quaisquer limitações técnicas ou legais descritas na <Link to="/privacy-policy">Política de Privacidade</Link>.
      </p>
      <p>
        Quando o FronBot fornecer arranjos de hospedagem acordados individualmente ou outros serviços empresariais,
        poderão aplicar-se termos contratuais adicionais.
      </p>

      <h2>Taxas, Assinaturas e Pagamentos</h2>
      <p>
        Determinados Serviços do FronBot, incluindo as Licenças Comerciais e os Serviços de Servidor Hospedado, estão
        disponíveis mediante assinatura paga. Os Créditos são comprados com pagamentos únicos, conforme descrito em
        "Créditos FronBot".
      </p>
      <p>
        As taxas aplicáveis, os períodos de cobrança, as características dos planos e quaisquer encargos adicionais são
        apresentados na página <Link to="/pricing">Preços do FronBot</Link> e durante o processo de compra.
      </p>
      <p>
        As Licenças Comerciais são cobradas de acordo com o número de Assentos adquiridos e o período de cobrança
        aplicável, em conformidade com o Contrato de Licença Comercial do FronBot. Os Serviços de Servidor Hospedado são
        cobrados separadamente, de acordo com o plano de hospedagem selecionado.
      </p>
      <p>
        As assinaturas podem ser adquiridas em base mensal ou anual. A menos que sejam canceladas de acordo com as
        condições contratuais aplicáveis, as assinaturas são renovadas automaticamente por períodos de cobrança
        sucessivos.
      </p>
      <p>
        Todos os pagamentos de Licenças Comerciais e de Serviços de Servidor Hospedado são processados por meio da
        Stripe. O valor do pagamento, a moeda, o período de cobrança e os impostos aplicáveis são apresentados antes da
        conclusão da compra.
      </p>
      <p>
        As taxas das Licenças Comerciais são devidas de acordo com o Contrato de Licença Comercial. As taxas dos
        Serviços de Servidor Hospedado são devidas segundo as condições de assinatura aceitas pelo Usuário durante a
        compra.
      </p>
      <p>
        A não realização de um pagamento obrigatório pode resultar na restrição ou no encerramento do respectivo Serviço
        pago ou da respectiva Licença Comercial, observadas as condições contratuais e a lei aplicáveis.
      </p>
      <p>
        As alterações nas taxas de Licença Comercial são regidas pelo Contrato de Licença Comercial. As alterações nas
        taxas de assinatura de Servidor Hospedado são regidas pelas disposições pertinentes destes Termos.
      </p>
      <p>
        O cancelamento de uma Licença Comercial não cancela automaticamente uma assinatura de Servidor Hospedado
        adquirida separadamente, e o cancelamento de uma assinatura de Servidor Hospedado não rescinde automaticamente
        uma Licença Comercial.
      </p>

      <h3>Cancelamento da Assinatura de Servidor Hospedado</h3>
      <p>
        As assinaturas de Servidor Hospedado são renovadas automaticamente por períodos de cobrança sucessivos, mensais
        ou anuais, até serem canceladas pelo Usuário. A taxa de cada período subsequente é cobrada no início desse
        período, de acordo com o plano de assinatura selecionado.
      </p>
      <p>
        Os usuários podem cancelar suas assinaturas a qualquer momento nas configurações de gerenciamento de assinatura.
        O cancelamento desativa a renovação automática, e o Usuário mantém o acesso ao Servidor Hospedado até o fim do
        período de cobrança pago. Depois que a assinatura for cancelada com êxito, nenhuma outra cobrança será feita
        pelos períodos de cobrança subsequentes.
      </p>
      <p>
        Se um pagamento de renovação da assinatura falhar, o acesso ao Servidor Hospedado poderá ser restringido após o
        fim do período de cobrança pago. O Usuário será informado sobre o problema de pagamento e sobre as opções
        disponíveis para resolvê-lo.
      </p>
      <p>
        Em caso de alteração nos preços das assinaturas, o FronBot informará o Usuário com antecedência suficiente em
        relação ao próximo período de cobrança, permitindo que o Usuário aceite as novas condições de preço ou cancele a
        assinatura. Nenhuma alteração de preço afetará um período de assinatura que já tenha sido pago. Se o Usuário não
        aceitar o novo preço, a assinatura terminará no fim do período de cobrança pago.
      </p>
      <p>
        Em caso de cobrança incorreta de uma taxa, o Usuário pode enviar um pedido de reembolso usando os dados de
        contato fornecidos nestes Termos, incluindo o endereço de e-mail associado à sua conta, a data do pagamento e
        uma breve descrição do problema. O FronBot responderá ao pedido em até 14 dias do recebimento.
      </p>

      <h3>Encerramento da Assinatura de Servidor Hospedado</h3>
      <p>
        O cancelamento da renovação automática não constitui, por si só, um pedido de exclusão do Servidor Hospedado ou
        do conteúdo nele armazenado.
      </p>
      <p>
        Os usuários podem gerenciar seus Servidores Hospedados por meio das funcionalidades de cobrança disponíveis,
        incluindo opções para cancelar a renovação, reter os dados do servidor, excluir um servidor imediatamente ou
        agendar sua exclusão para o fim do período de cobrança pago.
      </p>
      <p>Ao expirar a assinatura paga, o Servidor Hospedado será desativado.</p>
      <p>
        Quando o Usuário não tiver solicitado a exclusão, a expiração da assinatura não constitui, por si só, uma
        instrução para excluir os dados do espaço de trabalho associados.
      </p>
      <p>
        Se a assinatura não for renovada, os dados do Servidor Hospedado associado serão retidos por 14 dias após o
        término do período de cobrança pago. Se a assinatura não for renovada ou reativada dentro desse período, os
        dados do Servidor Hospedado associado serão excluídos.
      </p>
      <p>
        Os usuários podem renovar ou reativar uma assinatura elegível por meio das funcionalidades de cobrança
        disponíveis.
      </p>
      <p>
        Quando um Usuário optar por excluir um Servidor Hospedado, o respectivo ambiente de servidor e o seu conteúdo,
        incluindo espaços de trabalho de agentes, conversas, arquivos e materiais relacionados, são removidos de acordo
        com a funcionalidade aplicável.
      </p>
      <p>
        Em caso de reembolso de uma assinatura de Servidor Hospedado, o Servidor Hospedado associado, incluindo o seu
        ambiente e todo o conteúdo armazenado, será excluído imediatamente após a aprovação do pedido de reembolso por
        nós, sem o período de retenção de dados de 14 dias que, de outra forma, se aplicaria após a expiração da
        assinatura. Essa exclusão é permanente, e os dados associados não podem ser recuperados.
      </p>
      <p>
        Em caso de contestação de pagamento ou chargeback de uma assinatura de Servidor Hospedado dentro de 30 dias do
        início dessa assinatura, o Servidor Hospedado associado, incluindo o seu ambiente e todo o conteúdo armazenado,
        será excluído imediatamente, sem o período de retenção de dados de 14 dias. Essa exclusão é permanente, e os
        dados associados não podem ser recuperados.
      </p>
      <p>
        Os usuários são responsáveis por salvar ou exportar qualquer conteúdo que desejem conservar antes de excluir um
        Servidor Hospedado.
      </p>
      <p>
        O encerramento de uma assinatura de Servidor Hospedado não encerra automaticamente a conta FronBot do Usuário
        nem quaisquer contratos separados com prestadores de serviços terceiros.
      </p>

      <h2>Direito de Arrependimento do Consumidor</h2>
      <p>Nada nestes Termos limita ou exclui quaisquer direitos obrigatórios relativos à desistência de um contrato.</p>
      <p>
        Se você enviar um pedido de reembolso por e-mail para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> em
        até 2 horas após a conclusão da sua compra, o FronBot oferece um reembolso de 90% do valor pago, retendo os 10%
        restantes como taxa administrativa de processamento, desde que isso não limite os seus direitos legais
        obrigatórios. Esta oferta não se aplica aos Créditos.
      </p>
      <p>
        Se você for um consumidor residente na União Europeia, no Reino Unido ou na Turquia e exercer o seu direito
        legal de arrependimento em até 14 dias após celebrar um contrato de assinatura, você terá direito a um reembolso
        de acordo com a lei aplicável. Quando a prestação dos Serviços tiver começado a seu pedido expresso durante o
        prazo de arrependimento, o FronBot poderá deduzir um valor proporcional aos Serviços já prestados, observados os
        requisitos legais aplicáveis.
      </p>
      <p>
        Para exercer o direito de arrependimento, o Usuário elegível deve informar o FronBot de sua decisão por meio de
        uma declaração inequívoca enviada para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        A declaração deve identificar o contrato em questão e incluir informações suficientes para identificar o Usuário
        e a respectiva compra.
      </p>
      <p>
        Quando um arrependimento válido for exercido, o FronBot reembolsará os pagamentos devidos segundo a lei
        aplicável sem demora injustificada e, quando se aplicar o prazo legal de reembolso de 14 dias, no máximo 14 dias
        após o recebimento da declaração de arrependimento.
      </p>
      <p>
        O reembolso será feito usando o método de pagamento original, salvo se o Usuário concordar expressamente com
        outro método.
      </p>

      <h2>Reclamações e Direitos do Consumidor</h2>
      <p>
        Os usuários podem apresentar reclamações sobre o funcionamento da Plataforma, a prestação dos Serviços ou o
        cumprimento de obrigações contratuais usando os dados de contato fornecidos nestes Termos.
      </p>
      <p>
        Sempre que possível, a reclamação deve incluir informações suficientes para identificar o respectivo Serviço ou
        conta, uma descrição do problema e a solução solicitada.
      </p>
      <p>O FronBot analisará as reclamações e fornecerá uma resposta de acordo com a lei aplicável.</p>
      <p>
        As reclamações apresentadas por consumidores serão respondidas em até 14 dias do recebimento, salvo se a lei
        aplicável estabelecer um prazo diferente.
      </p>
      <p>A resposta à reclamação será enviada ao usuário por e-mail.</p>
      <p>Nada nestes Termos exclui ou restringe os direitos obrigatórios do consumidor.</p>

      <h2>Suspensão e Encerramento do Acesso</h2>
      <p>
        O FronBot pode suspender, restringir ou encerrar o acesso à Plataforma ou a determinados Serviços quando for
        razoavelmente necessário em relação a:
      </p>
      <ul>
        <li>violações graves ou reiteradas destes Termos;</li>
        <li>atividades ilegais ou uso não autorizado dos Serviços;</li>
        <li>
          atividades que possam prejudicar a Plataforma, comprometer a sua segurança ou integridade ou perturbar o seu
          funcionamento adequado.
        </li>
        <li>
          descumprimento de obrigações de pagamento relativas a Serviços pagos, de acordo com as condições contratuais
          aplicáveis; ou
        </li>
        <li>cumprimento de obrigações legais aplicáveis ou de decisões vinculantes de autoridades competentes.</li>
      </ul>
      <p>Quaisquer medidas adotadas serão adequadas e proporcionais às circunstâncias, observada a lei aplicável.</p>
      <p>
        Quando exigido por lei, o FronBot fornecerá ao usuário afetado informações sobre os motivos da restrição e sobre
        quaisquer vias de recurso disponíveis.
      </p>
      <p>
        Os usuários podem deixar de usar a Plataforma a qualquer momento e podem solicitar a exclusão da conta de acordo
        com os procedimentos aplicáveis.
      </p>
      <p>
        O encerramento do acesso à Plataforma não rescinde automaticamente contratos separados celebrados com provedores
        de IA terceiros ou com serviços externos.
      </p>
      <p>
        O encerramento não afeta os direitos e obrigações constituídos antes da data em que produzir efeitos, incluindo
        obrigações de pagamento pendentes, direitos de propriedade intelectual e disposições que, por sua natureza,
        continuem aplicáveis após o encerramento.
      </p>

      <h2>Disponibilidade dos Serviços e Limitações de Responsabilidade</h2>
      <p>
        O FronBot busca fornecer Serviços funcionais e confiáveis. No entanto, a disponibilidade e o desempenho da
        Plataforma podem depender de condições técnicas, configurações de software, conectividade de rede, serviços de
        terceiros e outros fatores.
      </p>
      <p>
        O FronBot não garante que todas as funcionalidades operarão sem interrupção nem que os Agentes de IA concluirão
        com êxito todas as tarefas solicitadas.
      </p>
      <p>
        Os resultados gerados por IA e as atividades automatizadas podem conter erros ou produzir resultados não
        intencionais. Os usuários devem agir com o devido cuidado ao confiar nesses resultados ou ao autorizar ações que
        possam afetar informações ou recursos importantes.
      </p>
      <p>
        Quando a Plataforma depender de provedores de IA terceiros ou de serviços externos selecionados de forma
        independente, o desempenho e a disponibilidade deles permanecem sujeitos às condições que regem esses serviços.
      </p>
      <p>
        A responsabilidade do FronBot pelo cumprimento de suas próprias obrigações contratuais é determinada de acordo
        com a lei aplicável.
      </p>
      <p>
        Na medida permitida pela lei aplicável, o FronBot não é responsável por perdas resultantes exclusivamente de
        instruções ilegais ou não autorizadas de usuários, de infraestrutura gerenciada de forma independente ou de
        circunstâncias atribuíveis unicamente a serviços externos fora do controle razoável do FronBot.
      </p>
      <p>Nada nestes Termos exclui ou limita responsabilidade que não possa ser legalmente excluída ou restringida.</p>
      <p>
        Em particular, estes Termos não afetam os direitos obrigatórios do consumidor, as vias de reparação previstas em
        lei nem a responsabilidade decorrente de conduta dolosa.
      </p>

      <h2>Privacidade e Proteção de Dados</h2>
      <p>
        Os dados pessoais tratados em conexão com os Serviços são tratados de acordo com a{" "}
        <Link to="/privacy-policy">Política de Privacidade do FronBot</Link>, disponível no site oficial do FronBot.
      </p>
      <p>
        Quando exigido, o tratamento de dados pessoais em nome de um cliente é adicionalmente regido por um{" "}
        <Link to="/dpa">Acordo de Tratamento de Dados</Link> separado.
      </p>
      <p>
        Estes Termos regulam o uso contratual da Plataforma, enquanto a Política de Privacidade fornece informações
        sobre o tratamento de dados pessoais.
      </p>

      <h2>Exportação e Sanções</h2>
      <p>
        Os usuários devem cumprir todas as leis e regulamentos aplicáveis de controle de exportação, comércio,
        alfândega, antiboicote e sanções econômicas ao acessar ou usar a Plataforma e os Serviços.
      </p>
      <p>
        Os usuários declaram que não estão localizados em, não residem habitualmente em, não são constituídos segundo as
        leis de, nem agem em nome de qualquer país, território, entidade ou pessoa sujeitos a sanções, embargos ou
        restrições comerciais impostos por leis aplicáveis, incluindo as da União Europeia, das Nações Unidas, do Reino
        Unido e, quando aplicável, dos Estados Unidos, se tais sanções ou restrições proibirem ou restringirem o acesso
        ou o uso da Plataforma ou dos Serviços.
      </p>
      <p>
        Os usuários não devem acessar, usar, exportar, reexportar, transferir, disponibilizar ou de outra forma negociar
        a Plataforma, os Serviços ou qualquer tecnologia relacionada em violação de quaisquer leis aplicáveis de
        controle de exportação, sanções ou conformidade comercial.
      </p>
      <p>
        O FronBot pode suspender, restringir ou encerrar o acesso à Plataforma ou aos Serviços quando acreditar
        razoavelmente que a continuidade do acesso ou do uso pode violar leis aplicáveis de controle de exportação,
        sanções ou conformidade comercial.
      </p>

      <h2>Lei Aplicável</h2>
      <p>Estes Termos serão regidos e interpretados de acordo com as leis da República Federativa do Brasil.</p>
      <p>
        Se você estiver agindo no exercício de uma atividade empresarial ou profissional, qualquer disputa decorrente
        destes Termos, da Plataforma ou dos Serviços, ou relacionada a eles, estará sujeita à jurisdição exclusiva dos
        tribunais da Comarca de Venâncio Aires/RS, Brasil.
      </p>
      <p>
        Se você for um consumidor, nada nestes Termos limita ou exclui quaisquer direitos ou proteções obrigatórios
        disponíveis a você segundo as leis de proteção ao consumidor aplicáveis. Qualquer disputa que envolva um
        consumidor será resolvida pelos tribunais competentes segundo a lei aplicável.
      </p>

      <h2>Alterações dos Termos</h2>
      <p>O FronBot pode introduzir melhorias, atualizações e novas funcionalidades na Plataforma e nos Serviços.</p>
      <p>
        O FronBot pode alterar estes Termos para refletir mudanças nas leis aplicáveis, nos requisitos de segurança, nas
        práticas operacionais ou a introdução e o desenvolvimento de funcionalidades.
      </p>
      <p>
        Você sempre será informado de quaisquer alterações destes Termos com antecedência razoável, antes que as
        alterações entrem em vigor. Esse aviso será enviado por e-mail e especificará as mudanças e a data de entrada em
        vigor.
      </p>
      <p>
        Se você não concordar com os Termos alterados, poderá deixar de usar a Plataforma e os Serviços. Se você detiver
        uma Licença Comercial, poderá rescindir o seu contrato de licença de acordo com o Contrato de Licença Comercial
        do FronBot e com a lei aplicável.
      </p>
      <p>
        As alterações nas Licenças Comerciais, incluindo taxas de licença, formas de cobrança e condições de
        licenciamento, são regidas pelo Contrato de Licença Comercial do FronBot, um documento separado.
      </p>

      <h2>Disposições Gerais</h2>
      <p>Estes Termos regem o acesso e o uso da Plataforma FronBot e dos Serviços fornecidos nos seus termos.</p>
      <p>
        Os direitos de usar, modificar ou distribuir o Software são regidos pela licença de software aplicável à versão
        em questão e, quando aplicável, pelo Contrato de Licença Comercial do FronBot, um documento separado.
      </p>
      <p>
        As Licenças Comerciais são regidas pelo Contrato de Licença Comercial do FronBot e pelo respectivo Pedido. Os
        Serviços de Servidor Hospedado são regidos pelas disposições aplicáveis destes Termos, salvo se se aplicarem
        termos acordados separadamente.
      </p>
      <p>
        Quando tiver sido celebrado um contrato Enterprise individual ou outro contrato escrito separado, as suas
        disposições prevalecem sobre estes Termos somente em relação à matéria expressamente regida por esse contrato.
      </p>
      <p>
        Em caso de conflito entre estes Termos e o Contrato de Licença Comercial aplicável quanto a direitos de
        licenciamento comercial, atribuições de Assentos, taxas de licença ou rescisão de licença, prevalecerá o
        Contrato de Licença Comercial.
      </p>
      <p>
        Estes Termos não substituem nem se sobrepõem a qualquer licença de software aplicável, Contrato de Licença
        Comercial, <Link to="/dpa">Acordo de Tratamento de Dados</Link> ou contrato negociado individualmente.
      </p>
      <p>
        Se qualquer disposição destes Termos for considerada inválida ou inexequível, as demais disposições permanecerão
        em vigor na medida permitida pela lei aplicável.
      </p>

      <h2>Seus Comentários e Dúvidas</h2>
      <p>A Plataforma é operada pelo FronBot:</p>
      <p>
        BSI Becker Sistemas de Informática
        <br />
        CNPJ 43.685.169/0001-35
        <br />
        Rua Sete de Setembro, sala 102, Centro, Venâncio Aires/RS, CEP 95800-000, Brasil
      </p>
      <p>
        Todas as consultas, opiniões, comentários, solicitações de suporte técnico e outras comunicações relativas à
        Plataforma devem ser enviados para: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </>
  );
}
