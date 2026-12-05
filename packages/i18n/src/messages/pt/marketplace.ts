import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/marketplace";

export const messages = {
  "marketplace.category.coding": "Programação",
  "marketplace.category.design": "Design",
  "marketplace.category.dataAnalytics": "Dados e análise",
  "marketplace.category.documents": "Documentos",
  "marketplace.category.productivity": "Produtividade",
  "marketplace.category.research": "Pesquisa",
  "marketplace.category.automation": "Automação",
  "marketplace.category.other": "Outros",
  "marketplace.loadFailed": "Não foi possível carregar a loja.",
  "marketplace.loading.skills": "Carregando habilidades",
  "marketplace.loading.agents": "Carregando agentes",
  "marketplace.noMatch.skills": "Nenhuma habilidade corresponde a esta busca.",
  "marketplace.noMatch.agents": "Nenhum agente corresponde a esta busca.",
  "marketplace.loadMore": "Carregar mais",
  "marketplace.version": "Versão {version}",
  "marketplace.title": "Loja",
  "marketplace.kinds": "Tipos de conteúdo da loja",
  "marketplace.tab.agents": "Agentes",
  "marketplace.tab.skills": "Habilidades",
  "marketplace.description.apps": "Conecte as ferramentas e os serviços com que seus agentes trabalham.",
  "marketplace.description.agents": "Agentes prontos, com instruções e habilidades próprias.",
  "marketplace.description.skills": "Instruções que ensinam a um agente uma tarefa ou uma ferramenta.",
  "marketplace.plugins.missing": "Este plugin não está no catálogo do FronBot.",
  "marketplace.agents.loadingDetail": "Carregando detalhes do agente…",
  "marketplace.agents.skills": "Habilidades",
  "marketplace.agents.routines": "Rotinas",
  "marketplace.agents.routineInactive": "Inativa",
  "marketplace.agents.by": "por {name}",
  "marketplace.agents.routineCount": { one: "{count} rotina", other: "{count} rotinas" },
  "marketplace.agents.yours": "Seus agentes",
  "marketplace.agents.all": "Todos os agentes",
  "marketplace.agents.missing": "Este agente não está na loja.",
  "marketplace.agents.trust.reviewed": "Criado por outro usuário do FronBot. O FronBot o revisou antes da publicação.",
  "marketplace.agents.trust.reviewedBeforeAdd":
    "Criado por outro usuário do FronBot. O FronBot o revisou antes da publicação. Depois de adicionado, ele pode agir em seu nome.",
  "marketplace.agents.trust.pending": "Compartilhado pelo criador antes da revisão do FronBot.",
  "marketplace.agents.trust.pendingBeforeAdd":
    "Compartilhado pelo criador antes da revisão do FronBot. Depois de adicionado, ele pode agir em seu nome.",
  "marketplace.agents.source.pending": "Ainda não revisado",
  "marketplace.skill.loading": "Carregando habilidade",
  "marketplace.try.readFailed": "O FronBot não conseguiu ler as habilidades deste agente. Tente novamente.",
  "marketplace.try.enable": "Ative esta habilidade nas configurações do agente para testá-la.",
  "marketplace.try.repair": "Repare esta habilidade nas configurações do agente para testá-la.",
  "marketplace.try.update": "Atualize esta habilidade para testar esta versão.",
  "marketplace.try.composerUnavailable": "O campo de mensagem do agente está indisponível.",
  "marketplace.open": "Abrir {name}",
  "marketplace.tab.apps": "Apps",
  "marketplace.crumbs.label": "Localização",
  "marketplace.search.label": "Buscar na loja",
  "marketplace.search.placeholder": "Buscar",
  "marketplace.installs": { one: "{installs} instalação", other: "{installs} instalações" },
  "marketplace.filter.clear": "Limpar filtros",
  "marketplace.noMatch.apps": "Nenhum app corresponde a esta busca.",
  "marketplace.noMatch.filters": "Nada corresponde aos filtros.",
  "marketplace.noMatch.showAgents": { one: "Mostrar {count} agente", other: "Mostrar {count} agentes" },
  "marketplace.noMatch.showApps": { one: "Mostrar {count} app", other: "Mostrar {count} apps" },
  "marketplace.noMatch.showSkills": { one: "Mostrar {count} habilidade", other: "Mostrar {count} habilidades" },
  "marketplace.empty.agents": "Ainda não há agentes na loja.",
  "marketplace.empty.apps": "Ainda não há apps na loja.",
  "marketplace.empty.skills": "Ainda não há habilidades na loja.",
  "marketplace.properties.creator": "Criador",
  "marketplace.properties.category": "Categoria",
  "marketplace.properties.version": "Versão",
  "marketplace.properties.updated": "Atualizado",
  "marketplace.properties.installs": "Instalações",
  "marketplace.agent.add": "Adicionar",
  "marketplace.agent.addNamed": "Adicionar {name}",
  "marketplace.agent.addAgent": "Adicionar agente",
  "marketplace.agent.added": "Adicionado",
  "marketplace.agent.updateAvailable": "Atualização disponível",
  "marketplace.agent.update": "Atualizar",
  "marketplace.agent.openChat": "Abrir chat",
  "marketplace.agentUpdate.title": "Atualizar {name}?",
  "marketplace.agentUpdate.body": {
    one: "{count} skill tem alterações locais. Ela permanece como está, a menos que você escolha Substituir.",
    other: "{count} skills têm alterações locais. Elas permanecem como estão, a menos que você escolha Substituir.",
  },
  "marketplace.agentUpdate.listLabel": "Skills com alterações locais",
  "marketplace.agentUpdate.keep": "Suas alterações permanecem",
  "marketplace.agentUpdate.lost": "Suas alterações serão perdidas",
  "marketplace.agentUpdate.choiceLabel": "Manter ou substituir {name}",
  "marketplace.agentUpdate.keepOption": "Manter",
  "marketplace.agentUpdate.replace": "Substituir",
  "marketplace.agentUpdate.others": {
    one: "{count} outra skill também é atualizada.",
    other: "{count} outras skills também são atualizadas.",
  },
  "marketplace.agentUpdate.confirm": "Atualizar agente",
  "marketplace.app.connect": "Conectar",
  "marketplace.app.reconnect": "Reconectar",
  "marketplace.app.connectNamed": "Conectar {name}",
  "marketplace.app.reconnectNamed": "Reconectar {name}",
  "marketplace.app.connected": "Conectado",
  "marketplace.app.attention": "Precisa de atenção",
  "marketplace.app.partialTitle": "{name} não está completo",
  "marketplace.app.partialDescription":
    "Alguns apps ou habilidades não estão instalados. Reconectar instala esses itens.",
  "marketplace.app.pausedTitle": "{name} está desativado",
  "marketplace.app.pausedDescription": "Os agentes não recebem as ferramentas de {name}. Reconectar ativa o app.",
  "marketplace.app.notConnected": "Não conectado",
  "marketplace.app.paused": "Pausado",
  "marketplace.app.custom": "Servidor MCP",
  "marketplace.app.githubTagline": "Repositórios, issues e pull requests",
  "marketplace.app.onePasswordTagline": "Entre em sites com os logins que você compartilha",
  "marketplace.app.slackTagline": "Menções e mensagens diretas no Slack",
  "marketplace.app.discordTagline": "Menções e mensagens diretas no Discord",
  "marketplace.app.telegramTagline": "Grupos e conversas diretas no Telegram",
  "marketplace.app.whatsappTagline": "Seu próprio chat e as pessoas que você permitir no WhatsApp",
  "marketplace.app.bitwardenTagline": "Entre em sites com logins de uma pasta compartilhada",
  "marketplace.app.protonPassTagline": "Entre em sites com logins de um cofre compartilhado",
  "marketplace.xApp.title": "X",
  "marketplace.xApp.tagline": "Responda a um post no X com @bsibot_ e um agente faz o trabalho",
  "marketplace.xApp.description":
    "O X adiciona um agente, também chamado X, a este servidor. No X, responda a qualquer post e mencione @bsibot_ com o que você quer: resumir, traduzir, rascunhar uma resposta, salvar uma nota ou criar um lembrete. A extensão FronBot para Chrome lê o post e o envia ao agente X, e o X publica sua resposta normalmente. A resposta espera no chat do X no FronBot. O agente X nunca publica, curte, segue nem envia mensagens no X.",
  "marketplace.xApp.developer": "FronBot",
  "marketplace.xApp.notSetUp": "Não configurado",
  "marketplace.xApp.setUp": "Configurar",
  "marketplace.xApp.howTitle": "Como funciona",
  "marketplace.xApp.howReplyTitle": "Responda no X.",
  "marketplace.xApp.howReply":
    "Responda a qualquer post e mencione @bsibot_ com o que você quer, por exemplo “@bsibot_ resuma isto”.",
  "marketplace.xApp.howSendTitle": "A extensão envia.",
  "marketplace.xApp.howSend":
    "O FronBot para Chrome lê o post e os posts acima dele e os envia ao agente X. O X publica sua resposta normalmente.",
  "marketplace.xApp.howWorkTitle": "O X faz o trabalho.",
  "marketplace.xApp.howWork": "A resposta espera no chat do X no FronBot. Nada do FronBot aparece no X.",
  "marketplace.xApp.agentTitle": "Agente",
  "marketplace.xApp.agentDescription": "O X responde em seu próprio chat a cada post que você envia do X.",
  "marketplace.xApp.extensionTitle": "No Chrome",
  "marketplace.xApp.extensionDescription": "O X funciona apenas pela extensão FronBot para Chrome.",
  "marketplace.xApp.extensionName": "FronBot para Chrome",
  "marketplace.xApp.extensionNote":
    "Abra o painel lateral dela e entre neste servidor. Ela só lê um post quando você responde com @bsibot_.",
  "marketplace.xApp.getExtension": "Obter extensão",
  "marketplace.xApp.stepExtension": "Extensão",
  "marketplace.xApp.stepAgent": "Agente",
  "marketplace.xApp.next": "Avançar",
  "marketplace.xApp.extensionStepTitle": "Adicione o FronBot ao Chrome",
  "marketplace.xApp.extensionStepDescription":
    "A extensão lê um post no X quando você responde com @bsibot_ e o envia a este servidor.",
  "marketplace.xApp.extensionStepStore": "Abra a página do FronBot na Chrome Web Store",
  "marketplace.xApp.extensionStepAdd": "Clique em “Usar no Chrome”",
  "marketplace.xApp.extensionStepSignIn": "Abra o painel lateral do FronBot e entre neste servidor",
  "marketplace.xApp.agentStepTitle": "Adicione o agente X",
  "marketplace.xApp.agentStepDescription":
    "O X recebe os posts que você envia do X. O FronBot o adiciona a este servidor.",
  "marketplace.xApp.agentDoesReceive": "Recebe cada post que você responde no X com @bsibot_",
  "marketplace.xApp.agentDoesWork": "Resume, traduz, rascunha respostas, salva notas e cria lembretes",
  "marketplace.xApp.agentDoesNoPost": "Nunca publica no X: a resposta espera no chat dele",
  "marketplace.xApp.addAgent": "Adicionar agente",
  "marketplace.xApp.doneTitle": "O X está pronto",
  "marketplace.xApp.doneDescription": "Responda a um post no X e mencione @bsibot_. A resposta espera no chat do X.",
  "marketplace.app.onePasswordCategory": "Gerenciamento de logins e credenciais",
  "marketplace.app.yourApps": "Seus apps",
  "marketplace.app.addCustom": "Adicionar personalizado",
  "marketplace.app.server": "Servidor",
  "marketplace.app.command": "Comando",
  "marketplace.app.address": "Endereço",
  "marketplace.app.disconnect.title": "Desconectar {name}",
  "marketplace.app.disconnect.description":
    "Remova {name} e suas habilidades deste computador. Você pode conectá-lo novamente depois.",
  "marketplace.app.disconnect.action": "Desconectar",
  "marketplace.app.remove.title": "Remover servidor",
  "marketplace.app.remove.description":
    "Seus agentes não poderão mais usar este servidor. Suas configurações serão excluídas.",
  "marketplace.app.remove.action": "Remover",
  "marketplace.app.remove.confirmTitle": "Remover {name}?",
  "marketplace.app.remove.keep": "Manter",
  "marketplace.app.replace.title": "Substituir {server}?",
  "marketplace.app.replace.description":
    "Você já tem um servidor chamado {server}, mas ele não é {name}. Substituir por {name}? O endereço e as chaves salvas dele serão excluídos.",
  "marketplace.app.replace.action": "Substituir",
  "marketplace.app.connection": "Conexão",
  "marketplace.app.access.use": "Pode usar",
  "marketplace.app.access.noAgents": "Nenhum agente",
  "marketplace.app.access.agentsOf": "Agentes que podem usar {name}",
  "marketplace.app.access.chooseAgents": "{name}: {summary}. Escolher agentes",
  "marketplace.app.access.level": "Acesso de {role} a {name}",
  "marketplace.app.setup.account": "Entre com sua conta do {name} no navegador.",
  "marketplace.app.setup.key": "Precisa de uma chave de API da sua conta do {name}.",
  "marketplace.app.setup.keySaved": "{field} fica em {host}.",
  "marketplace.app.account.removeDescription": "O FronBot apaga o login desta conta em {host}.",
  "marketplace.app.setup.desktop": "Roda no app para desktop do {name} em {address}.",
  "marketplace.app.setup.desktopConnected": "Conectado a {address}.",
  "marketplace.app.setup.open": "Não precisa de login nem de chave.",
  "marketplace.app.blocked.update":
    "{host} usa uma versão antiga do FronBot que não consegue conectar apps. Atualize o FronBot em {host} ou peça ao dono para atualizar.",
  "marketplace.app.blocked.member":
    "Só um dono ou administrador de {host} pode conectar apps lá. Peça a um deles para conectar {name} ou para atualizar o FronBot em {host}, para que membros possam conectar apps.",
  "marketplace.app.blocked.mac": "{name} só funciona em um Mac que executa o FronBot.",
  "marketplace.app.connectAgain": "Conectar de novo",
  "marketplace.app.automation.askOnInstall": "Pedir acesso ao macOS na instalação",
  "marketplace.app.automation.title": "Acesso aos apps da Apple",
  "marketplace.app.automation.description":
    "O macOS mostra um pedido para cada app. Um app fechado abre por um momento e depois fecha.",
  "marketplace.app.automation.request": "Pedir acesso",
  "marketplace.app.automation.allowed": "Agora o FronBot pode controlar todos os apps da Apple.",
  "marketplace.app.automation.refused":
    "O macOS não deu acesso a {apps}. Permita o FronBot em Ajustes do Sistema › Privacidade e Segurança › Automação.",
  "marketplace.app.automation.failed": "O FronBot não conseguiu perguntar ao macOS sobre {apps}. Tente de novo.",
  "marketplace.app.automation.app.calendar": "Calendário",
  "marketplace.app.automation.app.contacts": "Contatos",
  "marketplace.app.automation.app.mail": "Mail",
  "marketplace.app.automation.app.notes": "Notas",
  "marketplace.app.automation.app.reminders": "Lembretes",
  "marketplace.app.automation.app.messages": "Mensagens",
  "marketplace.app.automation.app.safari": "Safari",
  "marketplace.app.signInTitle": "Entre de novo no {name}",
  "marketplace.app.signInDescription":
    "{name} recusou o login salvo. Seus agentes não podem usá-lo até você entrar de novo.",
  "marketplace.plugin.aave.tagline": "Dados e transações da Aave",
  "marketplace.plugin.aave.description":
    "A Aave ajuda usuários a explorar mercados Aave V3 e V4 ao vivo, revisar posições de carteira e governança da DAO, simular ações de empréstimo e preparar transações não custodiais. Toda transação é retornada sem assinatura: o plugin lê os mercados e escreve a chamada, e a carteira fica com o usuário.",
  "marketplace.plugin.aave.app":
    "Mercados V3 e V4 ao vivo, posições de carteira, governança da DAO e transações preparadas, através de um servidor MCP.",
  "marketplace.plugin.aave.prompt.stablecoinYield": "Onde eu ganho mais com stablecoins na Aave agora?",
  "marketplace.plugin.aave.prompt.usdcRates": "O que paga mais por USDC agora, Aave V3 ou V4 na Ethereum?",
  "marketplace.plugin.aave.prompt.healthFactor":
    "Qual é o fator de saúde de 0x0a42b2f3a0d54157dbd7cc346335a4f1909fc02c e a que distância da liquidação?",
  "marketplace.plugin.canva.tagline": "Designs, assets e exportações",
  "marketplace.plugin.canva.description":
    "O Canva permite criar e editar designs com palavras, pesquisar a própria biblioteca de designs, enviar e organizar assets, exportar no formato que um canal precisa e deixar comentários onde está o trabalho. Cada usuário entra com a própria conta Canva, e o agente pode fazer o que essa conta pode fazer.",
  "marketplace.plugin.canva.app":
    "Criação e edição de designs, busca na biblioteca, gestão de assets e marca, exportações e comentários, através de um servidor MCP.",
  "marketplace.plugin.canva.prompt.recentDesign": "Mostre meu design do Canva editado mais recentemente.",
  "marketplace.plugin.canva.prompt.socialResize":
    "Redimensione meu pôster de lançamento para o Instagram e exporte os dois como PNG.",
  "marketplace.plugin.canva.prompt.deckFromNotes":
    "Transforme estas notas de release em uma apresentação de seis slides no Canva.",
  "marketplace.plugin.linear.tagline": "Issues e triagem de projeto",
  "marketplace.plugin.linear.description":
    "O Linear permite que agentes listem issues atribuídas, façam triagem do backlog, atualizem status e rascunhem novas issues no espaço de trabalho da conta conectada. Cada usuário entra com a própria conta Linear pelo navegador.",
  "marketplace.plugin.linear.app":
    "Busca de issues, triagem, atualizações de status e criação de issues, através do servidor MCP do Linear com login pelo navegador.",
  "marketplace.plugin.linear.prompt.myWeek": "O que está atribuído a mim esta semana?",
  "marketplace.plugin.linear.prompt.backlog": "Faça triagem do backlog: o que está parado, bloqueado ou sem dono?",
  "marketplace.plugin.linear.prompt.newIssue":
    "Abra uma issue para o crash na fila de sincronização com passos de reprodução.",
  "marketplace.plugin.notion.tagline": "Docs e base de conhecimento",
  "marketplace.plugin.notion.description":
    "O Notion permite que agentes leiam e escrevam páginas, pesquisem o espaço de trabalho e mantenham notas de reunião e especificações onde a equipe já trabalha. Cada usuário entra com a própria conta Notion pelo navegador.",
  "marketplace.plugin.notion.app":
    "Busca, leitura e escrita de páginas e navegação no espaço de trabalho, através do servidor MCP do Notion com login pelo navegador.",
  "marketplace.plugin.notion.prompt.findSpec":
    "Encontre a especificação atual do lançamento e resuma as questões abertas.",
  "marketplace.plugin.notion.prompt.meetingNotes":
    "Transforme estes tópicos em uma nota de reunião estruturada no espaço da minha equipe.",
  "marketplace.plugin.notion.prompt.updateDoc": "Atualize o doc de onboarding com o novo checklist de release.",
  "marketplace.plugin.cobrain.tagline": "Memória compartilhada para seus agentes de IA",
  "marketplace.plugin.cobrain.description":
    "O Cobrain é uma memória em Markdown que toda IA conectada pode ler e escrever. Os agentes carregam o contexto de um cliente ou projeto antes de trabalhar, buscam notas e decisões anteriores e salvam o que aprendem, para que a próxima conversa comece onde a última terminou. Cada usuário entra na própria conta do Cobrain.",
  "marketplace.plugin.cobrain.app": "Leitura, busca e escrita de notas no seu cérebro do Cobrain, por um servidor MCP.",
  "marketplace.plugin.cobrain.prompt.startSession":
    "Carregue meu contexto do Cobrain para este projeto antes de começarmos.",
  "marketplace.plugin.cobrain.prompt.searchDecision":
    "Busque nas minhas notas do Cobrain o que decidimos sobre preços.",
  "marketplace.plugin.cobrain.prompt.saveNote": "Salve uma nota no Cobrain com o que fizemos hoje e o que falta.",
  "marketplace.plugin.honcho.tagline": "Sua memória em todas as ferramentas de IA",
  "marketplace.plugin.honcho.description":
    "O Honcho, da Plastic Labs, dá aos agentes uma memória de longo prazo sobre você que outras ferramentas de IA conectadas podem compartilhar. Os agentes salvam o que aprendem, e o Honcho raciocina sobre isso para criar um modelo das suas preferências, objetivos e formas de trabalhar. Os agentes fazem perguntas a ele antes de começar. Os agentes do FronBot também têm sua própria memória; o Honcho é a memória que acompanha você em outras ferramentas. As mensagens que os agentes salvam vão para sua conta do Honcho.",
  "marketplace.plugin.honcho.app":
    "Salve e consulte memória de longo prazo nos seus espaços de trabalho do Honcho por um único servidor MCP.",
  "marketplace.plugin.honcho.prompt.recall":
    "Antes de começarmos, pergunte ao Honcho o que ele sabe sobre como gosto de trabalhar.",
  "marketplace.plugin.honcho.prompt.save": "Salve no Honcho as decisões desta conversa.",
  "marketplace.plugin.honcho.prompt.preferences":
    "O que o Honcho diz sobre meu estilo de escrita? Use isso neste rascunho.",
  "marketplace.plugin.honcho.hint.apiKey": "Crie uma chave em app.honcho.dev.",
  "marketplace.plugin.hindsight.tagline": "Memória que aprende com o tempo",
  "marketplace.plugin.hindsight.description":
    "O Hindsight, da Vectorize, dá aos agentes uma memória de longo prazo no Hindsight Cloud. Os agentes retêm fatos e eventos, recuperam-nos por significado, tempo e entidade, e refletem sobre eles para formar modelos mentais. As memórias ficam em bancos, e os agentes podem criar um banco para cada projeto ou pessoa. Os agentes do FronBot também têm sua própria memória; o Hindsight é a memória que outras ferramentas de IA conectadas podem compartilhar. O que os agentes retêm vai para sua conta do Hindsight Cloud.",
  "marketplace.plugin.hindsight.app":
    "Retenha, recupere e reflita sobre memórias nos seus bancos do Hindsight Cloud por um único servidor MCP.",
  "marketplace.plugin.hindsight.prompt.recall":
    "Antes de começarmos, recupere do Hindsight o que sabemos sobre este projeto.",
  "marketplace.plugin.hindsight.prompt.retain":
    "Retenha no Hindsight as decisões e as perguntas em aberto desta conversa.",
  "marketplace.plugin.hindsight.prompt.reflect":
    "Reflita sobre minhas memórias no Hindsight: que padrões você vê no meu trabalho do último mês?",
  "marketplace.plugin.hindsight.hint.apiKey": "Crie uma chave na página Connect do Hindsight Cloud.",
  "marketplace.plugin.figma.tagline": "Designs e protótipos",
  "marketplace.plugin.figma.description":
    "O Figma permite que agentes leiam arquivos de design, inspecionem componentes, estilos e variáveis, e entreguem especificações de produção a engenheiros. Ele se conecta ao servidor MCP no app de desktop do Figma, neste computador. O servidor só lê designs por enquanto; suporte de escrita está em andamento.",
  "marketplace.plugin.figma.app":
    "Contexto de design, metadados, variáveis e screenshots, através do servidor MCP no app de desktop do Figma. Somente leitura por enquanto.",
  "marketplace.plugin.figma.prompt.handoff":
    "Faça o handoff do arquivo de checkout: liste telas, componentes e estilos.",
  "marketplace.plugin.figma.prompt.audit": "Audite este arquivo quanto a uso inconsistente de espaçamento e cores.",
  "marketplace.plugin.figma.prompt.assets": "Extraia os ícones de marketing em 2x para o pacote do app.",
  "marketplace.plugin.paper.tagline": "Canvas de design construído em HTML e CSS",
  "marketplace.plugin.paper.description":
    "O Paper permite que agentes leiam e escrevam o arquivo de design aberto no Paper Desktop: inspecionar artboards, seleções, estilos computados, JSX e tokens, e criar ou mudar frames, textos e estilos. Instale o Paper Desktop, abra-o uma vez e abra um arquivo antes de começar. O FronBot inicia a CLI do Paper que o Paper Desktop instala. O Paper não precisa de chave. As ferramentas de escrita alteram o arquivo aberto, então revise cada escrita antes de aprová-la.",
  "marketplace.plugin.paper.app":
    "Lê e escreve o arquivo aberto do Paper Desktop, através do servidor MCP local que a CLI do Paper retransmite. Precisa do Paper Desktop com um arquivo aberto.",
  "marketplace.plugin.paper.prompt.implement":
    "Implemente o frame do Paper selecionado neste código, seguindo nossas convenções.",
  "marketplace.plugin.paper.prompt.codeToDesign":
    "Use os estilos deste repositório e desenhe uma página de configurações no Paper.",
  "marketplace.plugin.paper.prompt.tokens": "Liste os design tokens do arquivo Paper aberto e compare com nosso tema.",
  "marketplace.plugin.higgsfield.tagline": "Imagens, vídeos e áudio com IA",
  "marketplace.plugin.higgsfield.description":
    "O Higgsfield permite que agentes gerem imagens, vídeos, personagens e áudio com modelos do Higgsfield como Seedance, Kling, Veo e MiniMax Hailuo, consultem o saldo de créditos e naveguem pela Asset Library. Os resultados são salvos nos Assets do Higgsfield do usuário. Cada usuário entra na própria conta do Higgsfield pelo navegador. Cada geração usa créditos dessa conta na tarifa padrão, também em um plano ilimitado.",
  "marketplace.plugin.higgsfield.app":
    "Geração de imagens, vídeos e áudio, personagens, créditos e assets, pelo servidor MCP do Higgsfield com login no navegador.",
  "marketplace.plugin.higgsfield.prompt.credits": "Quantos créditos do Higgsfield eu tenho?",
  "marketplace.plugin.higgsfield.prompt.productShot":
    "Faça no Higgsfield uma foto de produto de uma caneca de cerâmica sobre uma mesa de madeira.",
  "marketplace.plugin.higgsfield.prompt.clip": "Faça no Higgsfield um vídeo de 5 segundos de ondas ao pôr do sol.",
  "marketplace.plugin.sunra.tagline": "Imagens, vídeos, áudio e 3D com IA",
  "marketplace.plugin.sunra.description":
    "O Sunra permite que agentes criem imagens, vídeos, áudio e modelos 3D com modelos como GPT Image, Nano Banana, Seedream, FLUX, Seedance, Kling e Veo, consultem o saldo de créditos e leiam os resultados. Os resultados vão para um projeto na conta do Sunra do usuário. Cada usuário entra na própria conta do Sunra pelo navegador. O Sunra informa primeiro o custo de cada geração e só gasta créditos dessa conta depois da confirmação.",
  "marketplace.plugin.sunra.app":
    "Geração de imagens, vídeos, áudio e 3D, créditos e resultados, pelo servidor MCP do Sunra com login no navegador.",
  "marketplace.plugin.sunra.prompt.balance": "Quantos créditos do Sunra eu tenho?",
  "marketplace.plugin.sunra.prompt.poster":
    "Faça no Sunra um pôster de uma feira noturna na chuva, em formato retrato.",
  "marketplace.plugin.sunra.prompt.clip":
    "Faça no Sunra um vídeo de 5 segundos de um barquinho de papel em um rio. Me diga o custo antes.",
  "marketplace.plugin.elevenlabs.tagline": "Fala, vozes e agentes de voz",
  "marketplace.plugin.elevenlabs.description":
    "O ElevenLabs permite que agentes transformem texto em fala, trabalhem com vozes e criem, testem e revisem agentes de voz do ElevenLabs e suas conversas. O áudio gerado volta como um link de download de curta duração. Cada usuário entra na própria conta do ElevenLabs pelo navegador, e cada geração usa créditos dessa conta.",
  "marketplace.plugin.elevenlabs.app":
    "Texto para fala, vozes e gestão de agentes de voz, pelo servidor MCP do ElevenLabs com login no navegador.",
  "marketplace.plugin.elevenlabs.prompt.speech":
    "Leia este parágrafo em voz alta com uma voz calma do ElevenLabs e me dê o áudio.",
  "marketplace.plugin.elevenlabs.prompt.agents": "Liste meus agentes de voz do ElevenLabs e a voz que cada um usa.",
  "marketplace.plugin.elevenlabs.prompt.conversations":
    "Resuma as últimas dez conversas do meu agente de voz de suporte.",
  "marketplace.plugin.appleApps.tagline": "Mail, Calendário e mais no seu Mac",
  "marketplace.plugin.appleApps.description":
    "Apple apps permite que agentes usem Mail, Calendário, Contatos, Lembretes, Notas, Mensagens e Safari neste Mac. Funciona somente no macOS. O FronBot inicia o mcp-icloud, um servidor da comunidade que não é feito pela Apple nem pelo FronBot. O servidor controla os apps com AppleScript, neste computador, e não precisa de conta nem de chave. Na instalação, o FronBot pode pedir ao macOS acesso a todos esses apps de uma vez, com um pedido para cada app. Se você não fizer isso, o macOS pergunta na primeira vez que um agente usa um app. Para mudar isso depois, abra Ajustes do Sistema › Privacidade e Segurança › Automação. Os agentes podem enviar e-mails e iMessages, e alterar ou excluir eventos, contatos e lembretes, então revise cada gravação antes de aprová-la. O que as ferramentas leem, como o texto dos e-mails, vai para o provedor do modelo do agente.",
  "marketplace.plugin.appleApps.app":
    "Mail, Calendário, Contatos, Lembretes, Notas, Mensagens e Safari, pelo servidor local mcp-icloud. Requer macOS e acesso em Automação.",
  "marketplace.plugin.appleApps.prompt.unread": "Resuma meus e-mails não lidos de hoje no Apple Mail.",
  "marketplace.plugin.appleApps.prompt.today": "O que tem no meu Calendário da Apple hoje e amanhã?",
  "marketplace.plugin.appleApps.prompt.schedule":
    "Encontre o e-mail mais recente sobre a reunião do projeto e adicione a reunião ao meu calendário.",
  "marketplace.plugin.sentry.tagline": "Erros e triagem de crashes",
  "marketplace.plugin.sentry.description":
    "O Sentry permite que agentes pesquisem erros recentes, inspecionem stack traces e releases afetados, e resumam o que quebrou depois de um deploy. Cada usuário entra com a própria conta Sentry pelo navegador.",
  "marketplace.plugin.sentry.app":
    "Busca de erros, inspeção de issues e saúde de releases, através do servidor MCP do Sentry com login pelo navegador.",
  "marketplace.plugin.sentry.prompt.newErrors": "Quais erros novos apareceram desde o deploy de ontem?",
  "marketplace.plugin.sentry.prompt.topCrash": "Explique o principal crash do projeto mobile e sua causa provável.",
  "marketplace.plugin.sentry.prompt.releaseHealth": "Quão saudável está o release atual em comparação com o anterior?",
  "marketplace.plugin.gitlab.tagline": "Issues, merge requests e pipelines",
  "marketplace.plugin.gitlab.description":
    "O GitLab permite que agentes busquem projetos, leiam e criem issues, revisem e atualizem merge requests, leiam arquivos e commits do repositório e verifiquem pipelines e jobs de CI no GitLab.com. Cada usuário entra com a própria conta GitLab pelo navegador. Os agentes têm as mesmas permissões que o usuário: podem enviar commits, alterar issues e merge requests e fazer o merge deles. Para um GitLab auto-hospedado, adicione um servidor MCP com o endereço do seu GitLab seguido de /api/v4/mcp nas configurações de servidores MCP e entre por lá.",
  "marketplace.plugin.gitlab.app":
    "Projetos, issues, merge requests, repositórios e pipelines de CI, através do servidor MCP do GitLab com login pelo navegador.",
  "marketplace.plugin.gitlab.prompt.reviewQueue": "Quais merge requests esperam a minha revisão?",
  "marketplace.plugin.gitlab.prompt.failedPipeline": "Por que o último pipeline no branch padrão falhou?",
  "marketplace.plugin.gitlab.prompt.newIssue":
    "Abra uma issue para o crash na fila de sincronização com passos de reprodução.",
  "marketplace.plugin.vercel.tagline": "Deploys, logs de build e projetos",
  "marketplace.plugin.vercel.description":
    "O Vercel permite que agentes listem projetos e deploys recentes, leiam logs de build e de execução, e descubram por que um build falhou. Cada usuário entra com a própria conta Vercel pelo navegador e escolhe as equipes que os agentes podem usar. Nessas equipes, os agentes têm as mesmas permissões da conta do usuário. Eles também podem alterar variáveis de ambiente, domínios, registros DNS e deploys, e comprar domínios.",
  "marketplace.plugin.vercel.app":
    "Projetos, deploys, logs de build e de execução, através do servidor MCP do Vercel com login pelo navegador.",
  "marketplace.plugin.vercel.prompt.failedBuild": "Por que o último deploy de produção falhou?",
  "marketplace.plugin.vercel.prompt.recentDeployments": "Liste os deploys de hoje e o status de cada um.",
  "marketplace.plugin.vercel.prompt.runtimeErrors": "Quais rotas tiveram erros de execução na última hora?",
  "marketplace.plugin.cloudflare.tagline": "Workers, DNS, armazenamento e logs",
  "marketplace.plugin.cloudflare.description":
    "O Cloudflare permite que os agentes listem e gerenciem Workers, registros DNS, R2, D1 e KV pela API do Cloudflare, consultem os logs dos Workers e pesquisem a documentação do Cloudflare. Cada usuário entra na própria conta do Cloudflare pelo navegador. Na página de consentimento do Cloudflare, escolha Read only: com a opção padrão, Minimal, os agentes não veem Workers, logs nem registros DNS. Com permissões de escrita, os agentes podem implantar e excluir Workers, alterar registros DNS e alterar outras configurações da conta.",
  "marketplace.plugin.cloudflare.app":
    "Workers, DNS, armazenamento e logs, pelo servidor MCP da API do Cloudflare com login no navegador.",
  "marketplace.plugin.cloudflare.prompt.workers": "Quais Workers estão implantados na minha conta do Cloudflare?",
  "marketplace.plugin.cloudflare.prompt.errors": "Quais Workers do Cloudflare registraram erros na última hora?",
  "marketplace.plugin.cloudflare.prompt.dns": "Liste os registros DNS de cada zona da minha conta do Cloudflare.",
  "marketplace.plugin.supabase.tagline": "Bancos de dados, logs e edge functions",
  "marketplace.plugin.supabase.description":
    "O Supabase permite que os agentes listem projetos, executem SQL, leiam esquemas de tabelas e logs, verifiquem as recomendações de segurança e desempenho dos advisors, gerenciem edge functions e branches e pesquisem a documentação do Supabase. Cada usuário entra na própria conta do Supabase pelo navegador e escolhe uma organização. Os agentes têm acesso total: podem executar SQL que altera ou exclui dados, aplicar migrações, implantar edge functions e criar ou pausar projetos.",
  "marketplace.plugin.supabase.app":
    "Bancos de dados, logs e edge functions, pelo servidor MCP do Supabase com login no navegador.",
  "marketplace.plugin.supabase.prompt.projects": "Quais projetos estão na minha organização do Supabase?",
  "marketplace.plugin.supabase.prompt.tables": "Liste as tabelas e colunas do meu banco de dados do Supabase.",
  "marketplace.plugin.supabase.prompt.errors": "Quais erros meu projeto do Supabase registrou na última hora?",
  "marketplace.plugin.context7.tagline": "Documentação atual de bibliotecas",
  "marketplace.plugin.context7.description":
    "O Context7 busca documentação e referências de API atuais para bibliotecas e frameworks, então as respostas usam a versão que o projeto realmente roda. Não precisa de conta nem de chave.",
  "marketplace.plugin.context7.app":
    "Consulta de documentação atual de bibliotecas, através do servidor MCP do Context7 sem login.",
  "marketplace.plugin.context7.prompt.apiCheck": "Qual é a API atual para listas virtualizadas neste framework?",
  "marketplace.plugin.context7.prompt.migrate": "O que mudou entre a v2 e a v3 deste router?",
  "marketplace.plugin.context7.prompt.example": "Mostre um exemplo atual de upload de arquivos autenticado.",
  "marketplace.plugin.stripe.tagline": "Revisão de pagamentos e cobrança",
  "marketplace.plugin.stripe.description":
    "O Stripe permite que agentes consultem pagamentos, clientes e faturas, e rascunhem links de pagamento, na conta a que o usuário conectado tem acesso. Cada usuário entra com a própria conta Stripe pelo navegador.",
  "marketplace.plugin.stripe.app":
    "Consulta de pagamentos, clientes e faturas, através do servidor MCP do Stripe com login pelo navegador.",
  "marketplace.plugin.stripe.prompt.payment": "Consulte este pagamento e explique por que ele falhou.",
  "marketplace.plugin.stripe.prompt.customer": "Resuma as faturas deste cliente e o saldo em aberto.",
  "marketplace.plugin.stripe.prompt.link": "Rascunhe um link de pagamento para o plano Pro a 49 por mês.",
  "marketplace.plugin.revenuecat.tagline": "Assinaturas, produtos e paywalls",
  "marketplace.plugin.revenuecat.description":
    "O RevenueCat permite que os agentes leiam e alterem a configuração das suas assinaturas no app: apps, produtos, entitlements, offerings, pacotes, paywalls e experimentos. Os agentes também podem consultar clientes e suas compras, e ler gráficos e métricas. Uma chave de API secreta do RevenueCat vai em um cabeçalho Authorization. A chave dá acesso a um projeto. Com uma chave somente leitura, os agentes só podem ler. Com uma chave de escrita, os agentes podem enviar produtos para revisão na App Store, conceder entitlements a clientes e excluir pacotes, regras de segmentação e webhooks.",
  "marketplace.plugin.revenuecat.app":
    "Produtos, entitlements, offerings, paywalls e métricas, pelo servidor MCP do RevenueCat com uma chave de API secreta.",
  "marketplace.plugin.revenuecat.prompt.offerings": "Quais offerings e pacotes meu projeto do RevenueCat tem?",
  "marketplace.plugin.revenuecat.prompt.revenue":
    "Como minha receita e minhas assinaturas ativas no RevenueCat mudaram este mês?",
  "marketplace.plugin.revenuecat.prompt.customer":
    "Quais entitlements este cliente do RevenueCat tem, e quando eles expiram?",
  "marketplace.plugin.revenuecat.hint.apiKey":
    "No painel do RevenueCat, abra API keys no seu projeto e crie uma chave de API secreta. Uma chave somente leitura basta para ver os dados.",
  "marketplace.plugin.posthog.tagline": "Analytics de produto e flags",
  "marketplace.plugin.posthog.description":
    "O PostHog permite que agentes consultem eventos e funis, inspecionem feature flags e resumam o que mudou depois de um release. Uma chave de API pessoal das configurações do projeto vai em um header Authorization.",
  "marketplace.plugin.posthog.app":
    "Acesso a eventos, funis e feature flags, através do servidor MCP do PostHog com uma chave de API pessoal.",
  "marketplace.plugin.posthog.prompt.funnel": "Como está o funil de cadastro dos últimos 14 dias?",
  "marketplace.plugin.posthog.prompt.flag": "Quais feature flags estão ativas para este usuário?",
  "marketplace.plugin.posthog.prompt.release": "A ativação mudou depois do release da semana passada?",
  "marketplace.plugin.airtable.tagline": "Bases e registros",
  "marketplace.plugin.airtable.description":
    "O Airtable permite que agentes listem bases, leiam e atualizem registros, e resumam o conteúdo de tabelas. Uma chave de API da página da conta é passada ao servidor local como uma variável de ambiente.",
  "marketplace.plugin.airtable.app":
    "Listagem de bases e acesso a registros, através de um servidor MCP local com uma chave de API do Airtable.",
  "marketplace.plugin.airtable.prompt.bases": "A quais bases eu tenho acesso?",
  "marketplace.plugin.airtable.prompt.records": "Resuma a tabela de acompanhamento do lançamento.",
  "marketplace.plugin.airtable.prompt.update":
    "Marque as funcionalidades entregues como concluídas na base do roadmap.",
  "marketplace.plugin.firecrawl.tagline": "Extração e busca na web",
  "marketplace.plugin.firecrawl.description":
    "O Firecrawl permite que agentes raspem páginas, extraiam dados estruturados e pesquisem a web por uma única API. Uma chave de API do painel do Firecrawl é passada ao servidor local como uma variável de ambiente.",
  "marketplace.plugin.firecrawl.app":
    "Raspagem de páginas, extração e busca na web, através de um servidor MCP local com uma chave de API do Firecrawl.",
  "marketplace.plugin.firecrawl.prompt.scrape": "Extraia a tabela de preços desta página como dados estruturados.",
  "marketplace.plugin.firecrawl.prompt.research": "Pesquise os preços dos concorrentes e cite cada página de origem.",
  "marketplace.plugin.firecrawl.prompt.monitor": "O que mudou na nossa página de changelog este mês?",
  "marketplace.plugin.braveSearch.tagline": "Busca web privada",
  "marketplace.plugin.braveSearch.description":
    "O Brave Search permite que agentes pesquisem resultados web e locais sem rastreamento. Uma chave de API do painel da Brave Search API é passada ao servidor local como uma variável de ambiente.",
  "marketplace.plugin.braveSearch.app":
    "Busca web e local, através de um servidor MCP local com uma chave de API do Brave.",
  "marketplace.plugin.braveSearch.prompt.search": "O que os avaliadores estão dizendo sobre esta versão do framework?",
  "marketplace.plugin.braveSearch.prompt.news": "Encontre os anúncios de hoje nesta área de produto.",
  "marketplace.plugin.braveSearch.prompt.compare": "Compare estes dois fornecedores com fontes citadas.",
  "marketplace.plugin.obsidian.tagline": "Notas do seu cofre",
  "marketplace.plugin.obsidian.description":
    "O Obsidian permite que agentes pesquisem, leiam e escrevam as notas do seu cofre, para que o cofre seja a memória deles. O servidor local se conecta ao plugin Local REST API no app Obsidian deste computador. A chave de API do plugin é passada ao servidor local como uma variável de ambiente. Mantenha o Obsidian aberto enquanto os agentes o usam.",
  "marketplace.plugin.obsidian.app":
    "Pesquisa, leitura e edição de notas, por um servidor MCP local com a chave do plugin Local REST API.",
  "marketplace.plugin.obsidian.prompt.recall": "O que minhas notas dizem sobre as decisões deste projeto?",
  "marketplace.plugin.obsidian.prompt.save": "Salve esta decisão como uma nova nota no meu cofre.",
  "marketplace.plugin.obsidian.prompt.log": "Adicione um resumo do trabalho de hoje à minha nota Registro de trabalho.",
  "marketplace.plugin.obsidian.hint.apiKey": "No Obsidian, abra Settings > Local REST API e copie a chave de API.",
  "marketplace.plugin.resend.tagline": "E-mail transacional",
  "marketplace.plugin.resend.description":
    "O Resend permite que agentes enviem e-mails transacionais e verifiquem a entrega por uma única API. Uma chave de API do painel do Resend é passada ao servidor local como uma variável de ambiente.",
  "marketplace.plugin.resend.app":
    "Envio de e-mails e verificação de entrega, através de um servidor MCP local com uma chave de API do Resend.",
  "marketplace.plugin.resend.prompt.send": "Envie o rascunho do anúncio de lançamento para a lista beta.",
  "marketplace.plugin.resend.prompt.status": "O e-mail da fatura chegou ao cliente?",
  "marketplace.plugin.resend.prompt.template": "Rascunhe um e-mail de redefinição de senha para o novo fluxo.",
  "marketplace.plugin.omnisend.tagline": "Marketing por e-mail e SMS",
  "marketplace.plugin.omnisend.description":
    "O Omnisend permite que os agentes leiam relatórios de campanhas e formulários, encontrem contatos e segmentos, e criem e editem campanhas, automações, modelos de e-mail, formulários e produtos. Cada usuário se conecta com uma chave de API da própria conta do Omnisend. Os agentes podem fazer o que a chave permite, o que pode incluir enviar campanhas e excluir dados.",
  "marketplace.plugin.omnisend.app":
    "Campanhas, automações, contatos, segmentos, formulários e relatórios, pelo servidor MCP do Omnisend com uma chave de API.",
  "marketplace.plugin.omnisend.prompt.lastCampaign":
    "Como foram as campanhas da semana passada em comparação com a semana anterior?",
  "marketplace.plugin.omnisend.prompt.segment": "Quantos contatos há no segmento VIP e como ele mudou este mês?",
  "marketplace.plugin.omnisend.prompt.draftCampaign":
    "Crie um rascunho de campanha para a nova coleção, mas não a envie.",
  "marketplace.plugin.postiz.tagline": "Agendamento de redes sociais",
  "marketplace.plugin.omnisend.hint.apiKey": "No Omnisend, abra Store settings > API keys e crie uma chave.",
  "marketplace.plugin.postiz.description":
    "O Postiz permite que os agentes listem os seus canais de redes sociais e redijam, agendem e publiquem posts em mais de 30 redes, como X, LinkedIn, Instagram e TikTok. Os agentes também podem enviar mídia e criar imagens e vídeos com IA. Entre na sua conta do Postiz pelo navegador ou cole a chave de API de Settings › Developers no Postiz. Todos os planos em nuvem do Postiz incluem acesso à API. Os agentes podem publicar um post na hora, então revise cada post antes de aprová-lo.",
  "marketplace.plugin.postiz.app":
    "Canais, rascunhos, posts agendados e mídia, pelo servidor MCP do Postiz com login no navegador ou uma chave de API.",
  "marketplace.plugin.postiz.prompt.channels": "Quais canais de redes sociais estão conectados ao Postiz?",
  "marketplace.plugin.postiz.prompt.week": "Quais posts estão agendados para a próxima semana?",
  "marketplace.plugin.postiz.prompt.draft": "Redija um post no LinkedIn sobre a nossa nova versão, mas não o agende.",
  "marketplace.plugin.trypost.tagline": "Agendamento de redes sociais",
  "marketplace.plugin.trypost.description":
    "O TryPost permite que os agentes listem os seus canais conectados e redijam, agendem, coloquem na fila e publiquem posts no X, LinkedIn, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky, Mastodon, Pinterest e outras redes. Os agentes também podem ler as análises, gerenciar ideias e aprovações e definir os horários de publicação. Entre na sua conta do TryPost pelo navegador e escolha um workspace. Os agentes podem publicar um post na hora, então revise cada post antes de aprová-lo.",
  "marketplace.plugin.trypost.app":
    "Canais, posts, fila, ideias e análises, pelo servidor MCP do TryPost com login no navegador.",
  "marketplace.plugin.trypost.prompt.week": "Quais posts estão agendados para esta semana?",
  "marketplace.plugin.trypost.prompt.draft": "Redija um post no LinkedIn sobre a nossa nova versão, mas não o agende.",
  "marketplace.plugin.trypost.prompt.analytics": "Quais dos meus posts do mês passado tiveram mais engajamento?",
  "marketplace.plugin.composio.tagline": "Gmail, Slack, GitHub e mais de 1.000 apps",
  "marketplace.plugin.composio.description":
    "O Composio conecta seus agentes ao Gmail, Slack, GitHub e mais de 1.000 outros apps por um único servidor MCP. Entre com sua conta Composio. Quando um agente precisa de um app, ele pede que você o conecte.",
  "marketplace.plugin.composio.app":
    "Os apps que você conecta na sua conta Composio. Um agente pede que você conecte um app quando precisa dele.",
  "marketplace.plugin.composio.prompt.inbox": "Resuma meus e-mails não lidos e rascunhe respostas para os urgentes.",
  "marketplace.plugin.composio.prompt.handoff": "Publique um resumo deste pull request no canal da nossa equipe.",
  "marketplace.plugin.composio.prompt.apps": "Quais apps e ações você pode usar pelo Composio?",
  "marketplace.plugin.composio.hint.apiKey": "Ela fica na sua conta Composio, em Settings > Sessions & API Key.",
  "marketplace.plugin.neon.tagline": "Projetos, branches e migrações de Postgres",
  "marketplace.plugin.neon.description":
    "O Neon permite que agentes listem projetos e branches, executem SQL, leiam esquemas de tabelas, testem mudanças de esquema em uma branch temporária, encontrem consultas lentas e pesquisem a documentação do Neon. Cada usuário entra com a própria conta Neon pelo navegador e pode escolher acesso somente leitura ao autorizar. Com acesso total, os agentes podem executar SQL que altera ou exclui dados, e criar, redefinir ou excluir branches, bancos de dados e projetos. O Neon recomenda seu servidor MCP para desenvolvimento e testes, não para bancos de dados de produção.",
  "marketplace.plugin.neon.app":
    "Projetos, branches, SQL e migrações de Postgres, através do servidor MCP do Neon com login pelo navegador.",
  "marketplace.plugin.neon.prompt.projects": "Quais projetos e branches existem na minha conta Neon?",
  "marketplace.plugin.neon.prompt.slowQueries":
    "Quais consultas são as mais lentas no meu banco de dados Neon, e por quê?",
  "marketplace.plugin.neon.prompt.migration":
    "Adicione um índice à tabela orders em uma branch temporária e me mostre o resultado antes de aplicá-lo.",
  "marketplace.plugin.prisma.tagline": "Bancos de dados Postgres, backups e apps do Compute",
  "marketplace.plugin.prisma.description":
    "O Prisma permite que agentes listem e criem bancos de dados Prisma Postgres, leiam esquemas, executem SQL, listem backups e os restaurem em um novo banco de dados, gerenciem buckets do Object Storage, leiam builds e logs do Compute, e pesquisem a documentação do Prisma. Cada usuário entra com a própria conta Prisma pelo navegador e seleciona um workspace. Os agentes têm acesso total: podem executar SQL que altera ou exclui dados, atualizar esquemas, excluir bancos de dados e buckets, e parar, reverter ou excluir deploys do Compute.",
  "marketplace.plugin.prisma.app":
    "Bancos de dados, SQL, backups e apps do Compute, através do servidor MCP do Prisma com login pelo navegador.",
  "marketplace.plugin.prisma.prompt.databases": "Quais bancos de dados existem no meu workspace do Prisma?",
  "marketplace.plugin.prisma.prompt.backups": "Mostre todos os backups disponíveis do meu banco de dados.",
  "marketplace.plugin.prisma.prompt.logs": "Mostre os logs de execução do meu deploy mais recente do Compute.",
  "marketplace.plugin.netlify.tagline": "Projetos, deploys e logs de requisições",
  "marketplace.plugin.netlify.description":
    "O Netlify permite que agentes listem projetos e deploys, leiam logs de requisições na edge, criem projetos e façam deploy de código em um projeto existente. Cada usuário entra com a própria conta Netlify pelo navegador. Os agentes têm o mesmo acesso da conta do usuário: podem alterar variáveis de ambiente, formulários e o acesso de visitantes, instalar ou remover extensões, e excluir envios de formulários e variáveis de ambiente.",
  "marketplace.plugin.netlify.app":
    "Projetos, deploys, logs de requisições e configurações do site, através do servidor MCP do Netlify com login pelo navegador.",
  "marketplace.plugin.netlify.prompt.latestDeploy":
    "Qual é o status do deploy mais recente de cada um dos meus projetos do Netlify?",
  "marketplace.plugin.netlify.prompt.errors": "Quais URLs do meu site retornaram erros de servidor no último dia?",
  "marketplace.plugin.netlify.prompt.deploy": "Faça o deploy desta pasta no meu projeto existente do Netlify.",
  "marketplace.plugin.railway.tagline": "Projetos, serviços e deploys",
  "marketplace.plugin.railway.description":
    "O Railway permite que agentes listem projetos e serviços, criem projetos, façam novo deploy de serviços e gerenciem feature flags. Os agentes também podem passar trabalho de várias etapas para o Railway Agent, que lê logs, descobre por que um deploy falhou, cria serviços e define variáveis. Cada usuário entra com a própria conta Railway pelo navegador e escolhe os workspaces e projetos que os agentes podem usar. Nesses projetos, os agentes têm acesso total: podem fazer deploy de alterações preparadas, excluir feature flags e alterar serviços, variáveis, bancos de dados e rede através do Railway Agent.",
  "marketplace.plugin.railway.app":
    "Projetos, serviços e deploys, através do servidor MCP do Railway com login pelo navegador.",
  "marketplace.plugin.railway.prompt.projects": "Quais projetos e serviços estão no meu workspace do Railway?",
  "marketplace.plugin.railway.prompt.crash": "Por que meu serviço de backend no Railway falha no deploy?",
  "marketplace.plugin.railway.prompt.redeploy": "Faça um novo deploy do serviço da API no meu projeto do Railway.",
  "marketplace.plugin.render.tagline": "Serviços, deploys e logs",
  "marketplace.plugin.render.description":
    "O Render permite que agentes listem workspaces e serviços, leiam logs, eventos e métricas, vejam o histórico de deploys, iniciem deploys e executem SQL somente leitura no Render Postgres. Uma chave de API do Render vai em um cabeçalho Authorization. A chave alcança todos os workspaces da conta do Render. Os agentes podem criar serviços web, sites estáticos, cron jobs, bancos de dados Postgres e instâncias Key Value, o que pode gerar custos, e podem substituir as variáveis de ambiente de um serviço. O servidor não pode excluir nenhum recurso.",
  "marketplace.plugin.render.app":
    "Serviços, deploys, logs e métricas, através do servidor MCP do Render com uma chave de API.",
  "marketplace.plugin.render.prompt.services": "Quais serviços estão no meu workspace do Render?",
  "marketplace.plugin.render.prompt.logs": "Quais erros meu serviço web no Render registrou na última hora?",
  "marketplace.plugin.render.prompt.deploy": "Por que o último deploy do meu serviço no Render falhou?",
  "marketplace.plugin.atlassian.tagline": "Itens de trabalho do Jira e páginas do Confluence",
  "marketplace.plugin.atlassian.description":
    "O Atlassian permite que agentes pesquisem e leiam itens de trabalho do Jira, páginas do Confluence e pull requests do Bitbucket, e criem ou atualizem itens de trabalho, páginas e comentários. Cada usuário entra com a própria conta Atlassian pelo navegador e aprova o acesso em uma tela de consentimento. Os agentes têm as mesmas permissões do usuário: podem alterar itens de trabalho e páginas, alterar as permissões das páginas e fazer merge de pull requests. As ferramentas que excluem dados do Jira ficam desativadas até que um administrador da organização as ative. Cada chamada de ferramenta consome créditos do Rovo.",
  "marketplace.plugin.atlassian.app":
    "Jira, Confluence e Bitbucket, através do servidor MCP da Atlassian com login pelo navegador.",
  "marketplace.plugin.atlassian.prompt.assigned": "Quais itens de trabalho abertos do Jira estão atribuídos a mim?",
  "marketplace.plugin.atlassian.prompt.releasePage":
    "Encontre a página do Confluence sobre o nosso processo de release e resuma-a.",
  "marketplace.plugin.atlassian.prompt.newItem":
    "Crie um item de trabalho do Jira para o bug de login com os passos para reproduzir.",
  "marketplace.plugin.todoist.tagline": "Tarefas, projetos e lembretes",
  "marketplace.plugin.todoist.description":
    "O Todoist permite que agentes encontrem tarefas por data, texto, etiqueta ou filtro, adicionem e reagendem tarefas e gerenciem projetos, seções, etiquetas, comentários e lembretes. Cada usuário entra na própria conta do Todoist pelo navegador. Os agentes têm acesso de leitura e escrita: podem alterar, concluir e excluir tarefas, projetos e outros itens.",
  "marketplace.plugin.todoist.app":
    "Tarefas, projetos e lembretes, através do servidor MCP do Todoist com login pelo navegador.",
  "marketplace.plugin.todoist.prompt.today": "Quais tarefas do Todoist vencem hoje?",
  "marketplace.plugin.todoist.prompt.capture": "Adicione estes itens de ação à minha Caixa de Entrada do Todoist.",
  "marketplace.plugin.todoist.prompt.overdue": "Mova minhas tarefas atrasadas do Todoist para amanhã.",
  "marketplace.plugin.ticktick.tagline": "Tarefas, listas, hábitos e foco",
  "marketplace.plugin.ticktick.description":
    "O TickTick permite que agentes pesquisem e filtrem tarefas, adicionem e alterem tarefas, e gerenciem listas, seções, pastas, etiquetas e comentários. Os agentes também podem ler e alterar hábitos e registros de foco, e ler eventos dos calendários conectados ao TickTick. Cada usuário entra na própria conta do TickTick pelo navegador. Os agentes recebem acesso de leitura e escrita: podem concluir, mover e excluir tarefas, e excluir etiquetas e registros de foco.",
  "marketplace.plugin.ticktick.app":
    "Tarefas, listas, hábitos e registros de foco, pelo servidor MCP do TickTick com login no navegador.",
  "marketplace.plugin.ticktick.prompt.today": "Quais tarefas do TickTick vencem hoje?",
  "marketplace.plugin.ticktick.prompt.capture": "Adicione estes itens de ação à minha Caixa de entrada do TickTick.",
  "marketplace.plugin.ticktick.prompt.week": "Quais tarefas do TickTick eu concluí na semana passada?",
  "marketplace.plugin.trello.tagline": "Quadros, listas e cartões",
  "marketplace.plugin.trello.description":
    "O Trello permite que os agentes pesquisem e leiam quadros, listas, cartões, checklists e comentários, criem quadros e cartões, movam listas e cartões, marquem cartões como concluídos e adicionem checklists, comentários e etiquetas. Os agentes também podem ler e adicionar cartões na Caixa de Entrada do Trello do usuário e ler eventos do Planner, que podem vir de um calendário Google ou Outlook conectado. Cada usuário entra na própria conta do Trello pelo navegador e escolhe as áreas de trabalho em uma tela de consentimento. Os agentes têm as mesmas permissões que o usuário nessas áreas de trabalho. Eles podem arquivar cartões e listas, mas o servidor não pode excluir nada de forma permanente.",
  "marketplace.plugin.trello.app": "Quadros, listas e cartões, pelo servidor MCP do Trello com login no navegador.",
  "marketplace.plugin.trello.prompt.myCards": "Quais cartões do Trello estão atribuídos a mim?",
  "marketplace.plugin.trello.prompt.board": "Resuma o que está em andamento no meu quadro do Trello.",
  "marketplace.plugin.trello.prompt.newCards": "Adicione estes itens de ação como cartões ao meu quadro do Trello.",
  "marketplace.plugin.clickup.tagline": "Tarefas, documentos e novidades da equipe",
  "marketplace.plugin.clickup.description":
    "O ClickUp permite que os agentes pesquisem tarefas, documentos, comentários e chats, criem e atualizem tarefas, listas e documentos, publiquem comentários, enviem mensagens no chat e registrem tempo. Cada usuário entra na própria conta do ClickUp pelo navegador. Os agentes têm as mesmas permissões que o usuário. Eles podem mover tarefas para a lixeira e excluir comentários.",
  "marketplace.plugin.clickup.app":
    "Tarefas, documentos, comentários, chat e registro de tempo, pelo servidor MCP do ClickUp com login no navegador.",
  "marketplace.plugin.clickup.prompt.findTasks": "Encontre minhas tarefas abertas do ClickUp com prazo nesta semana.",
  "marketplace.plugin.clickup.prompt.createTask":
    "Crie uma tarefa do ClickUp com estes itens de ação e atribua-a a mim.",
  "marketplace.plugin.clickup.prompt.summarizeDoc":
    "Encontre a atualização mais recente do projeto no ClickUp e resuma as perguntas em aberto.",
  "marketplace.plugin.coinbase.tagline": "Preços de cripto, carteiras e negociação",
  "marketplace.plugin.coinbase.description":
    "A Coinbase permite que agentes leiam preços, saldos, carteiras, ordens e taxas no Coinbase Advanced Trade, visualizem e enviem ordens, convertam entre ativos e movam fundos entre carteiras. Cada usuário entra na própria conta Coinbase pelo navegador. Os agentes têm as mesmas permissões do usuário. Ordens e conversões usam fundos reais, e os agentes podem pagar solicitações x402 com o saldo em USDC.",
  "marketplace.plugin.coinbase.app":
    "Preços, saldos, carteiras, ordens e conversões, pelo servidor MCP da Coinbase com login no navegador.",
  "marketplace.plugin.coinbase.prompt.balances": "Quais são meus saldos na Coinbase em cada carteira?",
  "marketplace.plugin.coinbase.prompt.price": "Mostre o preço de BTC-USD na Coinbase e como ele variou nesta semana.",
  "marketplace.plugin.coinbase.prompt.previewOrder":
    "Visualize uma compra a mercado de 50 USD em ETH na Coinbase. Não envie a ordem.",
  "marketplace.plugin.robinhood.tagline": "Contas de corretagem e negociação por agentes",
  "marketplace.plugin.robinhood.description":
    "A Robinhood permite que agentes leiam as contas, posições, saldos, histórico de transações e listas de observação de um cliente Robinhood, leiam dados de mercado e enviem ordens de ações, opções e cripto. Cada usuário entra na própria conta Robinhood pelo navegador. No primeiro login, a Robinhood pede ao usuário que abra uma conta Agentic separada. Os agentes só podem negociar nessa conta e, por padrão, enviam ordens sem pedir ao usuário que aprove cada uma.",
  "marketplace.plugin.robinhood.app":
    "Contas, posições, dados de mercado e negociações, pelo servidor MCP da Robinhood com login no navegador.",
  "marketplace.plugin.robinhood.prompt.positions": "Resuma minhas posições na Robinhood e como elas variaram hoje.",
  "marketplace.plugin.robinhood.prompt.watchlist":
    "Como cada ação da minha lista de observação na Robinhood variou nesta semana?",
  "marketplace.plugin.robinhood.prompt.agenticCash": "Quanto dinheiro há na minha conta Agentic da Robinhood?",
  "marketplace.plugin.huggingface.tagline": "Modelos, datasets e artigos no Hub",
  "marketplace.plugin.huggingface.description":
    "O Hugging Face permite que agentes pesquisem modelos, datasets, Spaces, coleções e artigos no Hugging Face Hub, leiam model cards e arquivos de repositórios, vejam uma prévia de datasets e pesquisem na documentação do Hugging Face. Ele usa dados públicos do Hub e não precisa de conta nem de chave. As ferramentas apenas leem: os agentes não podem criar repositórios nem executar jobs.",
  "marketplace.plugin.huggingface.app":
    "Busca de modelos, datasets, Spaces, artigos e documentação, através do servidor MCP do Hugging Face sem login.",
  "marketplace.plugin.huggingface.prompt.models":
    "Encontre modelos abertos pequenos de reconhecimento de fala no Hugging Face.",
  "marketplace.plugin.huggingface.prompt.papers": "Quais artigos estão em alta no Hugging Face hoje?",
  "marketplace.plugin.huggingface.prompt.dataset":
    "Encontre um dataset de séries temporais de clima e mostre as colunas dele.",
  "marketplace.auth.apiKey": "Chave de API",
  "marketplace.auth.personalApiKey": "Chave de API pessoal",
  "marketplace.auth.createKey": "Criar uma chave",
  "marketplace.skill.doc": "SKILL.md",
  "marketplace.try.in": "Testar em {name}",
  "marketplace.skills.yours": "Suas habilidades",
  "marketplace.skills.seeAll": "Ver tudo",
  "marketplace.skills.seeAllName": "Ver tudo: {name}",
  "marketplace.skills.none": "Nenhum agente tem uma habilidade ainda.",
  "marketplace.skills.noneHint": "Uma habilidade ensina uma tarefa a um agente. Adicione uma abaixo ou crie a sua.",
  "marketplace.skills.sourceLabel": "Origem",
  "marketplace.skills.source.all": "Todas",
  "marketplace.skills.source.verified": "Verificadas",
  "marketplace.skills.source.public": "Públicas",
  "marketplace.skills.source.verifiedLong": "Verificada pelo FronBot",
  "marketplace.skills.source.publicLong": "Revisada pelo FronBot",
  "marketplace.skills.sortLabel": "Ordenar",
  "marketplace.skills.sortName": "Ordenar: {name}",
  "marketplace.skills.sort.installs": "Mais usadas",
  "marketplace.skills.sort.updated": "Atualizadas recentemente",
  "marketplace.skills.sort.name": "Nome",
  "marketplace.skills.featured": "Destaques",
  "marketplace.skills.all": "Todas as habilidades",
  "marketplace.skills.count": { one: "{count} habilidade", other: "{count} habilidades" },
  "marketplace.skills.searchIn": "Pesquisar em {name}",
  "marketplace.skills.missing": "Esta habilidade não está na loja.",
  "marketplace.skills.state.off": "Desativada",
  "marketplace.skills.state.repair": "Precisa de reparo",
  "marketplace.skills.state.update": "Atualização disponível",
  "marketplace.skills.state.modified": "Alterada por você",
  "marketplace.skills.stateOn": "{state} em {agents}",
  "marketplace.skills.version": "Versão {version}",
  "marketplace.skills.origin.local": "Criada neste computador",
  "marketplace.skills.origin.workspace": "Na pasta deste agente",
  "marketplace.skills.origin.marketplace": "Da loja · versão {version}",
  "marketplace.skills.origin.github": "Do GitHub · {repository}",
  "marketplace.skills.github.search": "Busque ou cole um link do GitHub",
  "marketplace.skills.github.reading": "Procurando habilidades no repositório",
  "marketplace.skills.github.trust":
    "O FronBot não revisou as habilidades do GitHub. Leia uma habilidade antes de adicioná-la.",
  "marketplace.skills.github.source": "GitHub · {repository} no commit {commit}",
  "marketplace.skills.github.open": "GitHub",
  "marketplace.skills.github.openName": "Abrir {repository} no GitHub",
  "marketplace.skills.status.notAdded": "Não adicionada",
  "marketplace.skills.status.on": "Ativada em {agents}",
  "marketplace.skills.agentCount": { one: "{count} agente", other: "{count} agentes" },
  "marketplace.skills.allAgents": "todos os agentes",
  "marketplace.skills.agentsTitle": "Agentes · {total}",
  "marketplace.skills.agents.search": "Pesquisar agentes",
  "marketplace.skills.agents.searchName": "Pesquisar os agentes com {name}",
  "marketplace.skills.agents.noMatch": "Nenhum agente corresponde a “{query}”.",
  "marketplace.skills.agents.removeAll": "Remover todos",
  "marketplace.skills.agents.removeAllName": {
    one: "Remover {name} de {count} agente",
    other: "Remover {name} de todos os {count} agentes",
  },
  "marketplace.skills.agent.toggle": "{name} para {agent}",
  "marketplace.skills.agent.remove": "Remover",
  "marketplace.skills.agent.removeName": "Remover {name} de {agent}",
  "marketplace.skills.add": "Adicionar",
  "marketplace.skills.addName": "Adicionar {name} a agentes",
  "marketplace.skills.addToAgents": "Adicionar a agentes",
  "marketplace.skills.onOf": "Ativada em {have} de {total}",
  "marketplace.skills.chooseAgents": "{name} está em {agents}. Escolher agentes",
  "marketplace.skills.dialog.list": "Agentes com {name}",
  "marketplace.skills.dialog.search": { one: "Pesquisar {count} agente", other: "Pesquisar {count} agentes" },
  "marketplace.skills.dialog.all": { one: "{count} agente", other: "Todos os {count} agentes" },
  "marketplace.skills.dialog.allMatches": { one: "{count} resultado", other: "Todos os {count} resultados" },
  "marketplace.skills.dialog.checked": "{checked} de {total}",
  "marketplace.skills.dialog.save": "Salvar",
  "marketplace.skills.dialog.saveBoth": "Salvar: adicionar {added}, remover {removed}",
  "marketplace.skills.dialog.addTo": "Adicionar a {agents}",
  "marketplace.skills.dialog.removeFrom": "Remover de {agents}",
  "marketplace.skills.dialog.full": "Limite de habilidades atingido",
  "marketplace.skills.dialog.unread": "Habilidades não lidas",
  "marketplace.skills.local.gone": "Nenhum agente tem esta habilidade agora.",
  "marketplace.notice.agentAdded": "{name} adicionado.",
  "marketplace.notice.agentUpdated": "{name} atualizado.",
  "marketplace.notice.appConnected": "{name} conectado.",
  "marketplace.notice.appDisconnected": "{name} desconectado.",
  "marketplace.notice.serverRemoved": "{name} removido.",
  "marketplace.notice.skillInstalled": {
    one: "{name} instalada em {count} agente.",
    other: "{name} instalada em {count} agentes.",
  },
  "marketplace.notice.skillRemoved": {
    one: "{name} removida de {count} agente.",
    other: "{name} removida de {count} agentes.",
  },
  "marketplace.error.skillPartial": "{name} não mudou nestes agentes: {agents}. {reason}",
  "marketplace.error.openLink": "Não foi possível abrir o link.",
  "marketplace.error.copyLink": "Não foi possível copiar o link.",
  "marketplace.error.connectNoServer": "Selecione um servidor local para conectar este app.",
  "marketplace.error.installNoServer": "Selecione um servidor local para instalar um plugin.",
  "marketplace.error.installNoAgent": "Escolha um agente para instalar as habilidades deste plugin.",
  "marketplace.error.installLocalOnHost":
    "Instale {name} no computador que executa estes agentes: o app executa seu servidor nesse computador.",
  "marketplace.error.installOnHost":
    "Instale {name} no computador que executa estes agentes: o app precisa de login pelo navegador.",
  "marketplace.error.appInvalid": "Não é possível adicionar {name}: {reason}",
  "marketplace.error.appNotConnected": "Não foi possível conectar {name}: {reason}",
  "marketplace.error.uninstallNoServer": "Selecione um servidor local para desinstalar um plugin.",
  "marketplace.error.uninstallPartial": "Não foi possível remover todas as partes de {name}. {failures}",
  "marketplace.error.actionFailed": "Não foi possível concluir a ação na loja. Tente novamente.",
  "marketplace.thisAgent": "este agente",
  "marketplace.plugin.1inch.tagline": "Documentação da API e exemplos de SDK",
  "marketplace.plugin.1inch.description":
    "O 1inch permite que os agentes pesquisem a documentação da API 1inch Business e leiam exemplos de código de SDK para swaps, ordens limitadas e outras integrações. A pesquisa na documentação e os exemplos de SDK não exigem conta nem chave.",
  "marketplace.plugin.1inch.app.app-1inch-mcp":
    "Pesquisa na documentação do 1inch e exemplos de SDK, pelo servidor MCP do 1inch, sem login.",
  "marketplace.plugin.1inch.prompt.prompt-swap-api":
    "Como obtenho uma cotação de swap com a API do 1inch? Mostre os parâmetros da requisição.",
  "marketplace.plugin.1inch.prompt.prompt-sdk-example": "Mostre o exemplo de SDK para criar uma ordem limitada.",
  "marketplace.plugin.1inch.prompt.prompt-chains": "Quais redes a API Swap do 1inch suporta?",
  "marketplace.plugin.21st.tagline": "Catálogo de componentes de UI em React",
  "marketplace.plugin.21st.description":
    "O 21st permite que os agentes pesquisem um catálogo de componentes de UI em React e adicionem ao projeto os componentes escolhidos. Cada usuário entra na própria conta do 21st pelo navegador.",
  "marketplace.plugin.21st.app.app-21st-mcp":
    "Pesquisa e instalação de componentes de UI, pelo servidor MCP do 21st, com login pelo navegador.",
  "marketplace.plugin.21st.prompt.prompt-pricing-table":
    "Encontre um componente de tabela de preços que combine com esta landing page.",
  "marketplace.plugin.21st.prompt.prompt-navbar":
    "Adicione ao cabeçalho um componente de barra de navegação responsiva.",
  "marketplace.plugin.21st.prompt.prompt-compare": "Mostre três componentes de seletor de data e compare suas props.",
  "marketplace.plugin.2chat.tagline": "WhatsApp, SMS e voz",
  "marketplace.plugin.2chat.description":
    "O 2Chat permite que os agentes leiam conversas de WhatsApp e SMS, consultem e adicionem contatos e redijam respostas nos números 2Chat da conta conectada. Cada usuário entra na própria conta do 2Chat pelo navegador.",
  "marketplace.plugin.2chat.app.app-2chat-mcp":
    "Ferramentas de WhatsApp, SMS, contatos e chamadas, pelo servidor MCP do 2Chat, com login pelo navegador.",
  "marketplace.plugin.2chat.prompt.prompt-unread": "Resuma as conversas do WhatsApp que ainda não tiveram resposta.",
  "marketplace.plugin.2chat.prompt.prompt-contact":
    "Adicione um contato para Ana Ruiz com o número de telefone e a empresa dela.",
  "marketplace.plugin.2chat.prompt.prompt-draft-reply":
    "Redija uma resposta à última mensagem deste cliente sobre a data de entrega.",
  "marketplace.plugin.adobe-analytics.tagline": "Relatórios e segmentos de análise web",
  "marketplace.plugin.adobe-analytics.description":
    "O Adobe Analytics permite que os agentes encontrem report suites, dimensões, métricas, segmentos e projetos do Workspace e executem relatórios ranqueados e de tendência. Cada usuário entra com o próprio Adobe ID pelo navegador e seleciona uma organização. Um administrador da Adobe precisa antes conceder à conta MCP Read-only Access ou MCP Full Access. Com o MCP Full Access, os agentes também podem criar e atualizar segmentos, métricas calculadas, intervalos de datas e projetos do Workspace.",
  "marketplace.plugin.adobe-analytics.app.app-adobe-analytics-mcp":
    "Report suites, relatórios, segmentos e projetos do Workspace, pelo servidor MCP da Adobe, com login pelo navegador.",
  "marketplace.plugin.adobe-analytics.prompt.prompt-top-pages": "Quais páginas tiveram mais visitas na semana passada?",
  "marketplace.plugin.adobe-analytics.prompt.prompt-trend":
    "Mostre os pedidos diários deste mês e compare com o mês passado.",
  "marketplace.plugin.adobe-analytics.prompt.prompt-segment":
    "Quais segmentos temos para visitantes de dispositivos móveis e como eles são definidos?",
  "marketplace.plugin.adspirer.tagline": "Relatórios de campanhas de anúncios",
  "marketplace.plugin.adspirer.description":
    "O Adspirer permite que os agentes leiam o desempenho de campanhas e redijam alterações de campanha em contas de Google Ads, Meta Ads, LinkedIn Ads e TikTok Ads que o usuário conecta no Adspirer. Cada usuário entra na própria conta do Adspirer pelo navegador.",
  "marketplace.plugin.adspirer.app.app-adspirer-mcp":
    "Relatórios de contas de anúncios e gestão de campanhas, pelo servidor MCP do Adspirer, com login pelo navegador.",
  "marketplace.plugin.adspirer.prompt.prompt-weekly":
    "Como foi o desempenho das minhas campanhas do Google Ads na semana passada em comparação com a semana anterior?",
  "marketplace.plugin.adspirer.prompt.prompt-waste":
    "Quais palavras-chave gastaram mais este mês sem gerar conversões?",
  "marketplace.plugin.adspirer.prompt.prompt-draft-ads":
    "Redija três novos títulos de anúncio para a campanha de vendas de primavera.",
  "marketplace.plugin.affinity.tagline": "CRM de relacionamento para fechar negócios",
  "marketplace.plugin.affinity.description":
    "O Affinity permite que os agentes pesquisem pessoas, empresas e oportunidades, leiam notas e histórico de interações e atualizem listas no CRM da conta conectada. Cada usuário entra na própria conta do Affinity pelo navegador.",
  "marketplace.plugin.affinity.app.app-affinity-mcp":
    "Pesquisa no CRM, notas e atualizações de listas, pelo servidor MCP do Affinity, com login pelo navegador.",
  "marketplace.plugin.affinity.prompt.prompt-who-knows":
    "Quem da minha equipe tem a conexão mais forte com esta empresa?",
  "marketplace.plugin.affinity.prompt.prompt-pipeline":
    "Resuma os negócios da minha lista de pipeline que ficaram 30 dias sem contato.",
  "marketplace.plugin.affinity.prompt.prompt-meeting-prep":
    "Prepare um resumo sobre este fundador a partir das nossas notas e e-mails anteriores.",
  "marketplace.plugin.agentmail.tagline": "Caixas de e-mail para agentes",
  "marketplace.plugin.agentmail.description":
    "O AgentMail permite que os agentes criem caixas de e-mail, leiam conversas e redijam e enviem mensagens a partir dessas caixas. Cada usuário entra na própria conta do AgentMail pelo navegador.",
  "marketplace.plugin.agentmail.app.app-agentmail-mcp":
    "Ferramentas de caixas, conversas e mensagens, pelo servidor MCP do AgentMail, com login pelo navegador.",
  "marketplace.plugin.agentmail.prompt.prompt-new-inbox": "Crie uma caixa de entrada para o agente de suporte.",
  "marketplace.plugin.agentmail.prompt.prompt-summarize": "Resuma as conversas não lidas na caixa de suporte.",
  "marketplace.plugin.agentmail.prompt.prompt-draft":
    "Redija uma resposta à mensagem mais recente na conversa de cobrança.",
  "marketplace.plugin.ahrefs.tagline": "Dados de SEO e palavras-chave",
  "marketplace.plugin.ahrefs.description":
    "O Ahrefs permite que os agentes pesquisem palavras-chave, backlinks, tráfego orgânico e sites concorrentes com dados do Ahrefs. Cada usuário entra na própria conta do Ahrefs pelo navegador.",
  "marketplace.plugin.ahrefs.app.app-ahrefs-mcp":
    "Pesquisa de palavras-chave, backlinks e sites, pelo servidor MCP do Ahrefs, com login pelo navegador.",
  "marketplace.plugin.ahrefs.prompt.prompt-keywords":
    "Encontre palavras-chave de baixa dificuldade sobre máquinas de espresso domésticas.",
  "marketplace.plugin.ahrefs.prompt.prompt-competitors":
    "Quais páginas trazem mais tráfego orgânico para este concorrente?",
  "marketplace.plugin.ahrefs.prompt.prompt-backlinks":
    "Liste os novos backlinks para o nosso site nos últimos 30 dias.",
  "marketplace.plugin.airwallex.tagline": "Contas e cartões empresariais",
  "marketplace.plugin.airwallex.description":
    "O Airwallex permite que os agentes leiam saldos e transações, criem relatórios de fluxo de caixa, cadastrem beneficiários e emitam cartões na conta de produção do usuário conectado. Cada usuário entra na própria conta do Airwallex pelo navegador.",
  "marketplace.plugin.airwallex.app.app-airwallex-mcp":
    "Saldos, transações, relatórios, beneficiários e cartões, pelo servidor MCP do Airwallex, com login pelo navegador.",
  "marketplace.plugin.airwallex.prompt.prompt-balances": "Quais são meus saldos em cada moeda hoje?",
  "marketplace.plugin.airwallex.prompt.prompt-cashflow": "Crie um relatório de fluxo de caixa do mês passado.",
  "marketplace.plugin.airwallex.prompt.prompt-card-spend": "Quais cartões tiveram mais gastos neste trimestre?",
  "marketplace.plugin.akiflow.tagline": "Planejamento de tarefas e agenda",
  "marketplace.plugin.akiflow.description":
    "O Akiflow permite que os agentes leiam e adicionem tarefas, planejem o dia e consultem eventos da agenda na conta conectada. Cada usuário entra na própria conta do Akiflow pelo navegador.",
  "marketplace.plugin.akiflow.app.app-akiflow-mcp":
    "Ferramentas de tarefas, agenda e planejamento, pelo servidor MCP do Akiflow, com login pelo navegador.",
  "marketplace.plugin.akiflow.prompt.prompt-today": "O que tenho no meu plano para hoje?",
  "marketplace.plugin.akiflow.prompt.prompt-add-task":
    "Adicione uma tarefa para revisar o rascunho do contrato na sexta de manhã.",
  "marketplace.plugin.akiflow.prompt.prompt-free-time":
    "Onde tenho duas horas livres esta semana para trabalho focado?",
  "marketplace.plugin.aleph.tagline": "Dados financeiros para FP&A",
  "marketplace.plugin.aleph.description":
    "O Aleph permite que os agentes consultem os dados financeiros, relatórios e modelos do workspace Aleph do usuário conectado. Cada usuário entra na própria conta do Aleph pelo navegador.",
  "marketplace.plugin.aleph.app.app-aleph-mcp":
    "Consultas a dados financeiros e relatórios, pelo servidor MCP do Aleph, com login pelo navegador.",
  "marketplace.plugin.aleph.prompt.prompt-variance":
    "Explique a variação entre orçado e realizado no último trimestre.",
  "marketplace.plugin.aleph.prompt.prompt-burn":
    "Qual é a nossa taxa de consumo de caixa mensal nos últimos seis meses?",
  "marketplace.plugin.aleph.prompt.prompt-board-summary":
    "Redija um resumo das tendências de receita e margem para o material do conselho.",
  "marketplace.plugin.algolia.tagline": "Gestão de índices de busca",
  "marketplace.plugin.algolia.description":
    "O Algolia permite que os agentes pesquisem índices, leiam e atualizem configurações de índice e consultem a análise de buscas nos aplicativos que o usuário conectado pode acessar. Cada usuário entra na própria conta do Algolia pelo navegador.",
  "marketplace.plugin.algolia.app.app-algolia-mcp":
    "Busca em índices, configurações e análises, pelo servidor MCP do Algolia, com login pelo navegador.",
  "marketplace.plugin.algolia.prompt.prompt-no-results": "Quais buscas não retornaram resultados na semana passada?",
  "marketplace.plugin.algolia.prompt.prompt-settings":
    "Mostre os atributos pesquisáveis e as configurações de ranking do índice de produtos.",
  "marketplace.plugin.algolia.prompt.prompt-test-query":
    "Pesquise 'tênis de corrida' no índice de produtos e explique o ranking.",
  "marketplace.plugin.allo.tagline": "Telefone e SMS empresariais",
  "marketplace.plugin.allo.description":
    "O Allo permite que os agentes leiam transcrições de chamadas e SMS, consultem e atualizem contatos e redijam mensagens de texto no workspace conectado. Cada usuário entra na própria conta do Allo pelo navegador.",
  "marketplace.plugin.allo.app.app-allo-mcp":
    "Ferramentas de chamadas, SMS e contatos, pelo servidor MCP do Allo, com login pelo navegador.",
  "marketplace.plugin.allo.prompt.prompt-missed": "Quais chamadas perdi hoje e o que os interlocutores queriam?",
  "marketplace.plugin.allo.prompt.prompt-transcript": "Resuma minha última chamada com este cliente.",
  "marketplace.plugin.allo.prompt.prompt-contact": "Atualize o contato de Tom Becker com o novo nome da empresa dele.",
  "marketplace.plugin.alphavantage.tagline": "Dados de ações e mercado",
  "marketplace.plugin.alphavantage.description":
    "O Alpha Vantage permite que os agentes consultem preços de ações, fundamentos de empresas, cotações de forex e cripto, indicadores econômicos e indicadores técnicos. Cada usuário entra na própria conta do Alpha Vantage pelo navegador.",
  "marketplace.plugin.alphavantage.app.app-alphavantage-mcp":
    "Preços de mercado, fundamentos e indicadores, pelo servidor MCP do Alpha Vantage, com login pelo navegador.",
  "marketplace.plugin.alphavantage.prompt.prompt-quote": "Qual é o preço mais recente e a variação diária de MSFT?",
  "marketplace.plugin.alphavantage.prompt.prompt-earnings":
    "Compare os resultados dos últimos quatro trimestres de AAPL e GOOGL.",
  "marketplace.plugin.alphavantage.prompt.prompt-rsi": "Mostre o RSI de 14 dias de NVDA no último mês.",
  "marketplace.plugin.amplemarket.tagline": "Prospecção e enriquecimento de vendas",
  "marketplace.plugin.amplemarket.description":
    "O Amplemarket permite que os agentes encontrem e pesquisem leads, enriqueçam empresas e contatos, revisem a atividade de outbound e adicionem leads a listas na conta conectada. Cada usuário entra na própria conta do Amplemarket pelo navegador.",
  "marketplace.plugin.amplemarket.app.app-amplemarket-mcp":
    "Busca de leads, enriquecimento e dados de outbound, pelo servidor MCP do Amplemarket, com login pelo navegador.",
  "marketplace.plugin.amplemarket.prompt.prompt-find-leads":
    "Encontre diretores financeiros de empresas de logística na Alemanha com 200 a 1.000 funcionários.",
  "marketplace.plugin.amplemarket.prompt.prompt-account":
    "Pesquise esta empresa: stack de tecnologia, contratações recentes e investimento.",
  "marketplace.plugin.amplemarket.prompt.prompt-touchpoints":
    "Quais foram nossos contatos anteriores com este endereço de e-mail?",
  "marketplace.plugin.amplitude.tagline": "Análise de produto",
  "marketplace.plugin.amplitude.description":
    "O Amplitude permite que os agentes consultem eventos, gráficos, dashboards e experimentos nos projetos que o usuário conectado pode acessar. Cada usuário entra na própria conta do Amplitude pelo navegador.",
  "marketplace.plugin.amplitude.app.app-amplitude-mcp":
    "Consultas e gráficos de análise de produto, pelo servidor MCP do Amplitude, com login pelo navegador.",
  "marketplace.plugin.amplitude.prompt.prompt-retention":
    "Como a retenção da primeira semana mudou após o último lançamento?",
  "marketplace.plugin.amplitude.prompt.prompt-funnel": "Em que ponto os usuários desistem no funil de cadastro?",
  "marketplace.plugin.amplitude.prompt.prompt-experiment":
    "Resuma os resultados do experimento de checkout em andamento.",
  "marketplace.plugin.ando.tagline": "Chat de equipe com agentes",
  "marketplace.plugin.ando.description":
    "O Ando permite que os agentes entrem em um workspace como membros, leiam canais e conversas e publiquem mensagens. Cada usuário entra na própria conta do Ando pelo navegador.",
  "marketplace.plugin.ando.app.app-ando-mcp":
    "Ferramentas de canais, conversas e mensagens, pelo servidor MCP do Ando, com login pelo navegador.",
  "marketplace.plugin.ando.prompt.prompt-catch-up": "Resuma o que aconteceu hoje no canal de produto.",
  "marketplace.plugin.ando.prompt.prompt-mentions": "Quais conversas me mencionam e ainda precisam de resposta?",
  "marketplace.plugin.ando.prompt.prompt-draft-update":
    "Redija uma atualização de status para a conversa do lançamento.",
  "marketplace.plugin.apify.tagline": "Web scraping e automação",
  "marketplace.plugin.apify.description":
    "O Apify permite que os agentes pesquisem na Apify Store, executem Actors que fazem scraping e extraem dados da web e leiam os resultados. Cada usuário entra na própria conta do Apify pelo navegador.",
  "marketplace.plugin.apify.app.app-apify-mcp":
    "Busca de Actors, execuções e resultados de datasets, pelo servidor MCP do Apify, com login pelo navegador.",
  "marketplace.plugin.apify.prompt.prompt-find-actor": "Encontre um Actor que extraia avaliações do Google Maps.",
  "marketplace.plugin.apify.prompt.prompt-scrape": "Extraia os nomes e preços dos produtos desta página de categoria.",
  "marketplace.plugin.apify.prompt.prompt-last-run": "Mostre os resultados da minha última execução de Actor.",
  "marketplace.plugin.apollo.tagline": "Contatos B2B e prospecção",
  "marketplace.plugin.apollo.description":
    "O Apollo permite que os agentes pesquisem contatos e empresas B2B, enriqueçam registros e revisem sequências na conta conectada. Cada usuário entra na própria conta do Apollo pelo navegador.",
  "marketplace.plugin.apollo.app.app-apollo-mcp":
    "Busca de contatos, enriquecimento e sequências, pelo servidor MCP do Apollo, com login pelo navegador.",
  "marketplace.plugin.apollo.prompt.prompt-find-contacts":
    "Encontre VPs de engenharia de empresas de fintech em Londres.",
  "marketplace.plugin.apollo.prompt.prompt-enrich": "Enriqueça esta lista de empresas com porte, setor e localização.",
  "marketplace.plugin.apollo.prompt.prompt-sequences":
    "Qual das minhas sequências teve a melhor taxa de resposta este mês?",
  "marketplace.plugin.appsignal.tagline": "Erros, desempenho e logs",
  "marketplace.plugin.appsignal.description":
    "O AppSignal permite que os agentes pesquisem incidentes de erro e stack traces, encontrem ações e traces lentos, leiam logs, métricas, check-ins e monitores de uptime e criem dashboards. Cada usuário entra na própria conta do AppSignal pelo navegador. O login concede todas as ferramentas de leitura e escrita, então os agentes também podem alterar o estado, a gravidade e o responsável por um incidente e adicionar notas.",
  "marketplace.plugin.appsignal.app.app-appsignal-mcp":
    "Incidentes de erro, desempenho, logs, métricas e dashboards, pelo servidor MCP do AppSignal, com login pelo navegador.",
  "marketplace.plugin.appsignal.prompt.prompt-new-errors":
    "Quais novos erros meu app em produção teve desde o último deploy?",
  "marketplace.plugin.appsignal.prompt.prompt-slow-actions": "Quais ações foram as mais lentas esta semana e por quê?",
  "marketplace.plugin.appsignal.prompt.prompt-uptime":
    "Algum monitor de uptime ou check-in falhou nas últimas 24 horas?",
  "marketplace.plugin.artie.tagline": "Pipelines de dados em tempo real",
  "marketplace.plugin.artie.description":
    "O Artie permite que os agentes criem, verifiquem e gerenciem os pipelines de replicação de banco de dados em tempo real da conta conectada. Cada usuário entra na própria conta do Artie pelo navegador.",
  "marketplace.plugin.artie.app.app-artie-mcp":
    "Configuração, status e gestão de pipelines, pelo servidor MCP do Artie, com login pelo navegador.",
  "marketplace.plugin.artie.prompt.prompt-status": "Quais dos meus pipelines têm erros ou atraso agora?",
  "marketplace.plugin.artie.prompt.prompt-tables":
    "Liste as tabelas que o pipeline do Postgres replica para o Snowflake.",
  "marketplace.plugin.artie.prompt.prompt-new-pipeline":
    "Ajude-me a configurar um pipeline do nosso banco de dados MySQL para o BigQuery.",
  "marketplace.plugin.atlan.tagline": "Catálogo de dados e linhagem",
  "marketplace.plugin.atlan.description":
    "O Atlan permite que os agentes pesquisem ativos de dados, leiam linhagem e responsáveis e atualizem metadados de ativos com as permissões do usuário conectado. Cada usuário entra na própria conta do Atlan pelo navegador.",
  "marketplace.plugin.atlan.app.app-atlan-mcp":
    "Busca de ativos, linhagem e metadados, pelo servidor MCP do Atlan, com login pelo navegador.",
  "marketplace.plugin.atlan.prompt.prompt-find-table": "Qual tabela contém os números de receita certificados?",
  "marketplace.plugin.atlan.prompt.prompt-lineage": "Mostre a linhagem de origem do dashboard mensal de churn.",
  "marketplace.plugin.atlan.prompt.prompt-owner":
    "Quem é o responsável pela tabela de pedidos e quais dashboards a usam?",
  "marketplace.plugin.attio.tagline": "Registros de CRM e negócios",
  "marketplace.plugin.attio.description":
    "O Attio permite que os agentes pesquisem registros, atualizem negócios, registrem notas e criem tarefas no workspace da conta conectada. Cada usuário entra na própria conta do Attio pelo navegador.",
  "marketplace.plugin.attio.app.app-attio-mcp":
    "Busca de registros, atualizações de negócios, notas e tarefas, pelo servidor MCP do Attio, com login pelo navegador.",
  "marketplace.plugin.attio.prompt.prompt-stale-deals":
    "Quais negócios abertos ficaram sem atividade nas últimas duas semanas?",
  "marketplace.plugin.attio.prompt.prompt-log-note":
    "Registre uma nota no negócio da Acme com os pontos da ligação de hoje.",
  "marketplace.plugin.attio.prompt.prompt-follow-up":
    "Crie uma tarefa para dar seguimento a este contato na próxima terça.",
  "marketplace.plugin.aws-knowledge.tagline": "Consulta à documentação da AWS",
  "marketplace.plugin.aws-knowledge.description":
    "O AWS Knowledge permite que os agentes pesquisem e leiam a documentação atual da AWS e verifiquem quais serviços e recursos estão disponíveis em cada Região da AWS. Não exige conta nem chave.",
  "marketplace.plugin.aws-knowledge.app.app-aws-knowledge-mcp":
    "Pesquisa na documentação da AWS e disponibilidade regional, pelo servidor MCP do AWS Knowledge, sem login.",
  "marketplace.plugin.aws-knowledge.prompt.prompt-region": "O Amazon Bedrock está disponível em eu-central-1?",
  "marketplace.plugin.aws-knowledge.prompt.prompt-best-practice":
    "O que a documentação da AWS recomenda para o controle de acesso a buckets do S3?",
  "marketplace.plugin.aws-knowledge.prompt.prompt-limits":
    "Quais são os limites padrão de concorrência do Lambda e como faço para aumentá-los?",
  "marketplace.plugin.base44.tagline": "Criador de apps com IA",
  "marketplace.plugin.base44.description":
    "O Base44 permite que os agentes criem e gerenciem projetos do Base44, editem o código de um app em seu sandbox e chamem a API da plataforma Base44. Cada usuário entra na própria conta do Base44 pelo navegador.",
  "marketplace.plugin.base44.app.app-base44-mcp":
    "Ferramentas de projetos, código de apps e plataforma, pelo servidor MCP do Base44, com login pelo navegador.",
  "marketplace.plugin.base44.prompt.prompt-list-apps":
    "Liste meus apps do Base44 e quando cada um foi alterado pela última vez.",
  "marketplace.plugin.base44.prompt.prompt-new-app": "Crie um app do Base44 para reservar salas de reunião.",
  "marketplace.plugin.base44.prompt.prompt-fix": "Corrija a validação do formulário na página de cadastro do meu app.",
  "marketplace.plugin.basecamp.tagline": "Projetos, tarefas e mensagens",
  "marketplace.plugin.basecamp.description":
    "O Basecamp permite que os agentes leiam projetos e conversas, adicionem tarefas e publiquem atualizações com o acesso que o usuário conectado já tem. Cada usuário entra na própria conta do Basecamp pelo navegador.",
  "marketplace.plugin.basecamp.app.app-basecamp-mcp":
    "Ferramentas de projetos, tarefas e mensagens, pelo servidor MCP do Basecamp, com login pelo navegador.",
  "marketplace.plugin.basecamp.prompt.prompt-catch-up": "Atualize-me sobre o projeto de redesign do site nesta semana.",
  "marketplace.plugin.basecamp.prompt.prompt-overdue": "Quais tarefas atribuídas a mim estão atrasadas?",
  "marketplace.plugin.basecamp.prompt.prompt-add-todo":
    "Adicione uma tarefa para revisar a checklist de lançamento até quinta.",
  "marketplace.plugin.beehiiv.tagline": "Posts e assinantes de newsletter",
  "marketplace.plugin.beehiiv.description":
    "O beehiiv permite que os agentes leiam posts, assinantes e dados de desempenho e redijam posts nas publicações da conta conectada. Cada usuário entra na própria conta do beehiiv pelo navegador.",
  "marketplace.plugin.beehiiv.app.app-beehiiv-mcp":
    "Ferramentas de posts, assinantes e análises, pelo servidor MCP do beehiiv, com login pelo navegador.",
  "marketplace.plugin.beehiiv.prompt.prompt-top-posts":
    "Qual dos meus últimos dez posts teve as melhores taxas de abertura e de cliques?",
  "marketplace.plugin.beehiiv.prompt.prompt-growth": "Como o número de assinantes mudou este mês e de quais origens?",
  "marketplace.plugin.beehiiv.prompt.prompt-draft-post": "Redija um post anunciando nossos novos preços.",
  "marketplace.plugin.betterstack.tagline": "Uptime, logs e incidentes",
  "marketplace.plugin.betterstack.description":
    "O Better Stack permite que os agentes verifiquem monitores e incidentes, consultem logs e métricas e leiam escalas de plantão na equipe conectada. Cada usuário entra na própria conta do Better Stack pelo navegador.",
  "marketplace.plugin.betterstack.app.app-betterstack-mcp":
    "Ferramentas de monitores, incidentes e logs, pelo servidor MCP do Better Stack, com login pelo navegador.",
  "marketplace.plugin.betterstack.prompt.prompt-incidents": "Quais incidentes estão abertos e o que os causou?",
  "marketplace.plugin.betterstack.prompt.prompt-errors":
    "Encontre os erros mais frequentes nos logs da API na última hora.",
  "marketplace.plugin.betterstack.prompt.prompt-on-call": "Quem está de plantão neste fim de semana?",
  "marketplace.plugin.bird.tagline": "APIs de e-mail, SMS e WhatsApp",
  "marketplace.plugin.bird.description":
    "O Bird permite que os agentes enviem mensagens de e-mail, SMS e WhatsApp, verifiquem domínios, gerenciem números e inspecionem a entrega de mensagens no workspace da conta conectada. Cada usuário entra na própria conta do Bird pelo navegador.",
  "marketplace.plugin.bird.app.app-bird-mcp":
    "Ferramentas de mensagens, domínios, números e entregas, pelo servidor MCP do Bird, com login pelo navegador.",
  "marketplace.plugin.bird.prompt.prompt-delivery":
    "Por que o último e-mail de redefinição de senha para este endereço falhou?",
  "marketplace.plugin.bird.prompt.prompt-domain":
    "Verifique os registros DNS do nosso domínio de envio e diga o que está faltando.",
  "marketplace.plugin.bird.prompt.prompt-test-sms":
    "Envie um SMS de teste para o meu próprio número com o novo template.",
  "marketplace.plugin.blotato.tagline": "Publicação em redes sociais",
  "marketplace.plugin.blotato.description":
    "O Blotato permite que os agentes redijam, agendem e publiquem posts nas contas sociais que o usuário conecta no Blotato. Cada usuário entra na própria conta do Blotato pelo navegador.",
  "marketplace.plugin.blotato.app.app-blotato-mcp":
    "Redação, agendamento e publicação de posts, pelo servidor MCP do Blotato, com login pelo navegador.",
  "marketplace.plugin.blotato.prompt.prompt-draft-thread":
    "Redija um post para o LinkedIn a partir deste artigo do blog.",
  "marketplace.plugin.blotato.prompt.prompt-schedule": "Agende este post para terça às 9h na minha conta do X.",
  "marketplace.plugin.blotato.prompt.prompt-queue": "Quais posts estão agendados para esta semana?",
  "marketplace.plugin.brex.tagline": "Despesas, cartões e contas",
  "marketplace.plugin.brex.description":
    "O Brex permite que os agentes consultem despesas, usuários, cartões, transações bancárias e contas a pagar na conta do usuário conectado. Cada usuário entra na própria conta do Brex pelo navegador.",
  "marketplace.plugin.brex.app.app-brex-mcp":
    "Consulta de despesas, cartões, transações e contas a pagar, pelo servidor MCP do Brex, com login pelo navegador.",
  "marketplace.plugin.brex.prompt.prompt-missing-receipts":
    "Quais das minhas despesas deste mês estão sem comprovante?",
  "marketplace.plugin.brex.prompt.prompt-team-spend": "Resuma os gastos de cartão por equipe no último trimestre.",
  "marketplace.plugin.brex.prompt.prompt-bills": "Quais contas vencem nas próximas duas semanas?",
  "marketplace.plugin.brightdata.tagline": "Busca e scraping na web",
  "marketplace.plugin.brightdata.description":
    "O Bright Data permite que os agentes pesquisem na web, leiam páginas como Markdown e coletem dados estruturados de sites públicos pela infraestrutura de desbloqueio e de navegadores do Bright Data. Cada usuário entra na própria conta do Bright Data pelo navegador, e as requisições usam a cota dessa conta.",
  "marketplace.plugin.brightdata.app.app-brightdata-mcp":
    "Busca na web, scraping de páginas e dados web estruturados, pelo servidor MCP do Bright Data, com login pelo navegador.",
  "marketplace.plugin.brightdata.prompt.prompt-search":
    "Pesquise na web avaliações recentes deste produto e resuma-as.",
  "marketplace.plugin.brightdata.prompt.prompt-scrape":
    "Leia esta página como Markdown e liste os preços que ela mostra.",
  "marketplace.plugin.brightdata.prompt.prompt-compare":
    "Colete as páginas públicas de preços destes três concorrentes e compare os planos.",
  "marketplace.plugin.browserless.tagline": "Navegadores na nuvem para agentes",
  "marketplace.plugin.browserless.description":
    "O Browserless permite que os agentes abram páginas em um navegador hospedado, leiam o conteúdo, tirem capturas de tela e gerem PDFs, inclusive em sites que exigem JavaScript. Cada usuário entra na própria conta do Browserless pelo navegador.",
  "marketplace.plugin.browserless.app.app-browserless-mcp":
    "Sessões de navegador hospedado, conteúdo de páginas, capturas de tela e PDFs, pelo servidor MCP do Browserless, com login pelo navegador.",
  "marketplace.plugin.browserless.prompt.prompt-read-page":
    "Abra esta página em um navegador e me dê o texto principal dela.",
  "marketplace.plugin.browserless.prompt.prompt-screenshot":
    "Tire uma captura de tela da página inteira da nossa página de preços.",
  "marketplace.plugin.browserless.prompt.prompt-pdf": "Gere um PDF deste artigo.",
  "marketplace.plugin.buffer.tagline": "Agendamento de redes sociais",
  "marketplace.plugin.buffer.description":
    "O Buffer permite que os agentes leiam canais conectados, a fila de posts, rascunhos e ideias, leiam análises de posts e redijam, agendem ou editem posts. Cada usuário entra na própria conta do Buffer pelo navegador.",
  "marketplace.plugin.buffer.app.app-buffer-mcp":
    "Canais, fila, rascunhos, ideias e análises de posts, pelo servidor MCP do Buffer, com login pelo navegador.",
  "marketplace.plugin.buffer.prompt.prompt-queue": "O que há na minha fila do Buffer para esta semana?",
  "marketplace.plugin.buffer.prompt.prompt-draft":
    "Redija um post para o LinkedIn sobre o nosso novo lançamento e salve como rascunho no Buffer.",
  "marketplace.plugin.buffer.prompt.prompt-analytics": "Quais dos meus posts do mês passado tiveram mais engajamento?",
  "marketplace.plugin.buildkite.tagline": "Pipelines e builds de CI",
  "marketplace.plugin.buildkite.description":
    "O Buildkite permite que os agentes leiam pipelines, builds, jobs, logs e resultados de testes e descubram por que um build falhou, nas organizações da conta conectada. Cada usuário entra na própria conta do Buildkite pelo navegador.",
  "marketplace.plugin.buildkite.app.app-buildkite-mcp":
    "Pipelines, builds, logs de jobs e resultados de testes, pelo servidor MCP do Buildkite, com login pelo navegador.",
  "marketplace.plugin.buildkite.prompt.prompt-failed-build": "Por que o último build na main falhou?",
  "marketplace.plugin.buildkite.prompt.prompt-flaky": "Quais testes mais falharam nos builds da última semana?",
  "marketplace.plugin.buildkite.prompt.prompt-status": "Mostre o status dos builds abertos desta branch.",
  "marketplace.plugin.calendly.tagline": "Agendamento e disponibilidade",
  "marketplace.plugin.calendly.description":
    "O Calendly permite que os agentes verifiquem a disponibilidade, consultem eventos agendados e convidados e gerenciem tipos de evento e links de agendamento. Cada usuário entra na própria conta do Calendly pelo navegador.",
  "marketplace.plugin.calendly.app.app-calendly-mcp":
    "Disponibilidade, eventos agendados e links de agendamento, pelo servidor MCP do Calendly, com login pelo navegador.",
  "marketplace.plugin.calendly.prompt.prompt-week": "Quais reuniões do Calendly tenho esta semana?",
  "marketplace.plugin.calendly.prompt.prompt-availability":
    "Quando estou livre para uma reunião de 30 minutos na quinta?",
  "marketplace.plugin.calendly.prompt.prompt-link":
    "Dê-me o link de agendamento do meu tipo de evento de chamada introdutória.",
  "marketplace.plugin.cartesia.tagline": "Fala e vozes",
  "marketplace.plugin.cartesia.description":
    "O Cartesia permite que os agentes transformem texto em fala, transcrevam áudio e listem, clonem e localizem vozes. Cada usuário entra na própria conta do Cartesia pelo navegador, e cada geração usa créditos dessa conta.",
  "marketplace.plugin.cartesia.app.app-cartesia-mcp":
    "Texto para fala, transcrição e gestão de vozes, pelo servidor MCP do Cartesia, com login pelo navegador.",
  "marketplace.plugin.cartesia.prompt.prompt-speech":
    "Leia este parágrafo em voz alta com uma voz calorosa do Cartesia e me entregue o áudio.",
  "marketplace.plugin.cartesia.prompt.prompt-voices": "Liste as vozes do Cartesia que falam alemão.",
  "marketplace.plugin.cartesia.prompt.prompt-transcribe": "Transcreva este arquivo de áudio.",
  "marketplace.plugin.circleback.tagline": "Notas e transcrições de reuniões",
  "marketplace.plugin.circleback.description":
    "O Circleback permite que os agentes pesquisem reuniões, leiam notas, transcrições e itens de ação e consultem as pessoas e empresas que aparecem nelas. Cada usuário entra na própria conta do Circleback pelo navegador.",
  "marketplace.plugin.circleback.app.app-circleback-mcp":
    "Reuniões, notas, transcrições e itens de ação, pelo servidor MCP do Circleback, com login pelo navegador.",
  "marketplace.plugin.circleback.prompt.prompt-last-meeting":
    "Resuma minha última reunião com a Acme e seus itens de ação.",
  "marketplace.plugin.circleback.prompt.prompt-mentions":
    "Encontre onde preços foram mencionados nas transcrições das reuniões deste mês.",
  "marketplace.plugin.circleback.prompt.prompt-open-items": "Quais itens de ação atribuídos a mim ainda estão abertos?",
  "marketplace.plugin.clarify.tagline": "Dados e sinais industriais",
  "marketplace.plugin.clarify.description":
    "O Clarify permite que os agentes leiam sinais, séries temporais e eventos dos dados industriais da organização Clarify conectada. Cada usuário entra na própria conta do Clarify pelo navegador.",
  "marketplace.plugin.clarify.app.app-clarify-mcp":
    "Sinais industriais, séries temporais e eventos, pelo servidor MCP do Clarify, com login pelo navegador.",
  "marketplace.plugin.clarify.prompt.prompt-trend":
    "Como os sinais de temperatura desta unidade mudaram nas últimas 24 horas?",
  "marketplace.plugin.clarify.prompt.prompt-anomalies": "Quais sinais saíram da faixa normal esta semana?",
  "marketplace.plugin.clarify.prompt.prompt-find": "Encontre os sinais que medem a pressão da bomba.",
  "marketplace.plugin.clerk.tagline": "Autenticação e usuários",
  "marketplace.plugin.clerk.description":
    "O Clerk permite que os agentes criem e configurem aplicações do Clerk, vejam configurações de autenticação, gerenciem usuários e verifiquem os registros DNS de instâncias de produção. Cada usuário entra na própria conta do Clerk pelo navegador.",
  "marketplace.plugin.clerk.app.app-clerk-mcp":
    "Aplicações, configurações de autenticação e usuários, pelo servidor MCP do Clerk, com login pelo navegador.",
  "marketplace.plugin.clerk.prompt.prompt-apps": "Liste minhas aplicações do Clerk e suas instâncias.",
  "marketplace.plugin.clerk.prompt.prompt-signups":
    "Quem se cadastrou na minha instância de desenvolvimento esta semana?",
  "marketplace.plugin.clerk.prompt.prompt-dns": "Quais registros DNS minha instância de produção ainda precisa?",
  "marketplace.plugin.clickhouse.tagline": "Consultas somente leitura no ClickHouse Cloud",
  "marketplace.plugin.clickhouse.description":
    "O ClickHouse Cloud permite que os agentes listem serviços, bancos de dados e tabelas, executem consultas SELECT somente leitura e leiam backups, ClickPipes e custos. Cada usuário entra na própria conta do ClickHouse Cloud pelo navegador, e o servidor MCP remoto precisa ser ativado para cada serviço.",
  "marketplace.plugin.clickhouse.app.app-clickhouse-mcp":
    "Serviços, esquemas, consultas somente leitura e custos, pelo servidor MCP do ClickHouse Cloud, com login pelo navegador.",
  "marketplace.plugin.clickhouse.prompt.prompt-tables":
    "Quais tabelas estão no banco de dados analytics do meu serviço de produção?",
  "marketplace.plugin.clickhouse.prompt.prompt-query": "Quantos eventos por dia armazenamos na semana passada?",
  "marketplace.plugin.clickhouse.prompt.prompt-cost":
    "Quanto minha organização do ClickHouse Cloud custou no mês passado?",
  "marketplace.plugin.close.tagline": "CRM de vendas",
  "marketplace.plugin.close.description":
    "O Close permite que os agentes pesquisem leads, contatos e oportunidades, leiam o histórico de atividades e registrem notas e tarefas. Cada usuário entra na própria conta do Close pelo navegador e escolhe os escopos de acesso no login.",
  "marketplace.plugin.close.app.app-close-mcp":
    "Leads, contatos, oportunidades e atividades, pelo servidor MCP do Close, com login pelo navegador.",
  "marketplace.plugin.close.prompt.prompt-stale":
    "Quais oportunidades abertas ficaram sem atividade nas últimas duas semanas?",
  "marketplace.plugin.close.prompt.prompt-lead": "Resuma o histórico do lead da Acme.",
  "marketplace.plugin.close.prompt.prompt-note": "Registre uma nota neste lead com os pontos da ligação de hoje.",
  "marketplace.plugin.cloud66.tagline": "Aplicações, deploys e servidores",
  "marketplace.plugin.cloud66.description":
    "O Cloud 66 permite que os agentes listem contas, aplicações, servidores e clouds, leiam deploys e seus logs, iniciem deploys, gerenciem perfis de deploy e criem clusters Deploy v3. Cada usuário entra na própria conta do Cloud 66 pelo navegador e seleciona as permissões na página de consentimento. Os agentes não podem fazer mais do que o papel do usuário no Cloud 66 permite. Fazer deploys e criar servidores pode gerar custos. Para excluir uma aplicação ou um perfil de deploy, ou para adicionar uma cloud, o Cloud 66 pede que o agente mostre um link de confirmação. Quando o chat não puder mostrá-lo, faça essas ações no painel do Cloud 66.",
  "marketplace.plugin.cloud66.app.app-cloud66-mcp":
    "Aplicações, deploys, servidores, clouds e clusters, pelo servidor MCP do Cloud 66, com login pelo navegador.",
  "marketplace.plugin.cloud66.prompt.prompt-applications": "Quais aplicações estão nas minhas contas do Cloud 66?",
  "marketplace.plugin.cloud66.prompt.prompt-failed-deploy": "Por que o último deploy do meu app falhou? Leia os logs.",
  "marketplace.plugin.cloud66.prompt.prompt-deploy":
    "Faça o deploy da minha aplicação de staging e avise quando terminar.",
  "marketplace.plugin.cloudinary.tagline": "Ativos de imagem e vídeo",
  "marketplace.plugin.cloudinary.description":
    "O Cloudinary permite que os agentes pesquisem, enviem, etiquetem e organizem imagens, vídeos e arquivos e criem URLs de transformação. Cada usuário entra na própria conta do Cloudinary pelo navegador.",
  "marketplace.plugin.cloudinary.app.app-cloudinary-mcp":
    "Busca, upload, etiquetas e pastas de ativos, pelo servidor MCP do Cloudinary, com login pelo navegador.",
  "marketplace.plugin.cloudinary.prompt.prompt-find":
    "Encontre as imagens de produtos com a tag summer na minha conta do Cloudinary.",
  "marketplace.plugin.cloudinary.prompt.prompt-upload": "Envie esta imagem para a pasta de marketing.",
  "marketplace.plugin.cloudinary.prompt.prompt-resize":
    "Dê-me uma URL para esta imagem redimensionada para 800 pixels de largura.",
  "marketplace.plugin.coda.tagline": "Docs, páginas e tabelas",
  "marketplace.plugin.coda.description":
    "O Coda permite que os agentes leiam e escrevam docs, páginas e tabelas no workspace da conta conectada. Cada usuário entra na própria conta do Coda pelo navegador.",
  "marketplace.plugin.coda.app.app-coda-mcp":
    "Docs, páginas e tabelas, pelo servidor MCP do Coda, com login pelo navegador.",
  "marketplace.plugin.coda.prompt.prompt-summary": "Resuma o doc do plano do projeto no Coda.",
  "marketplace.plugin.coda.prompt.prompt-table":
    "Quais linhas da tabela de acompanhamento do lançamento ainda estão abertas?",
  "marketplace.plugin.coda.prompt.prompt-page": "Redija uma nova página neste doc com as notas da reunião de hoje.",
  "marketplace.plugin.coingecko.tagline": "Dados do mercado cripto",
  "marketplace.plugin.coingecko.description":
    "O CoinGecko permite que os agentes leiam preços de cripto atuais e históricos, capitalização de mercado, volume de negociação e dados de tokens da API do CoinGecko. O servidor público não exige conta nem chave.",
  "marketplace.plugin.coingecko.app.app-coingecko-mcp":
    "Preços e dados de mercado de cripto, pelo servidor MCP do CoinGecko, sem login.",
  "marketplace.plugin.coingecko.prompt.prompt-price": "Quais são os preços atuais de Bitcoin e Ethereum em EUR?",
  "marketplace.plugin.coingecko.prompt.prompt-top-movers":
    "Qual das 100 maiores moedas mais se moveu nas últimas 24 horas?",
  "marketplace.plugin.coingecko.prompt.prompt-history":
    "Mostre o preço de fechamento diário de Solana nos últimos 30 dias.",
  "marketplace.plugin.coinmarketcap.tagline": "Dados e notícias do mercado cripto",
  "marketplace.plugin.coinmarketcap.description":
    "O CoinMarketCap permite que os agentes leiam preços de cripto, dados de mercado, indicadores técnicos, métricas on-chain, sentimento de mercado e notícias de cripto do CoinMarketCap. Cada usuário entra na própria conta do CoinMarketCap pelo navegador ou conecta com uma chave de API. Uma conta gratuita inclui créditos mensais. As ferramentas apenas leem dados: não podem negociar nem movimentar fundos.",
  "marketplace.plugin.coinmarketcap.app.app-coinmarketcap-mcp":
    "Preços de cripto, dados de mercado, indicadores e notícias, pelo servidor MCP do CoinMarketCap, com login pelo navegador ou chave de API.",
  "marketplace.plugin.coinmarketcap.prompt.prompt-price":
    "Quais são os preços atuais de Bitcoin e Ethereum e como mudaram nos últimos 7 dias?",
  "marketplace.plugin.coinmarketcap.prompt.prompt-market":
    "Dê-me uma visão geral do mercado: capitalização total, dominância do Bitcoin e o índice Fear and Greed.",
  "marketplace.plugin.coinmarketcap.prompt.prompt-rsi":
    "Mostre o RSI de 14 dias e o MACD de Solana e diga o que sugerem.",
  "marketplace.plugin.convex.tagline": "Guia de configuração de apps Convex",
  "marketplace.plugin.convex.description":
    "O Convex oferece aos agentes o runbook do Convex para iniciar um novo app ou adicionar o Convex a um projeto existente, além de orientações sobre índices, paginação e escalabilidade. Essas ferramentas de orientação não exigem conta nem chave.",
  "marketplace.plugin.convex.app.app-convex-mcp":
    "Orientações de configuração e escalabilidade de apps Convex, pelo servidor MCP do Convex, sem login.",
  "marketplace.plugin.convex.prompt.prompt-new-app":
    "Inicie um novo app Convex para uma lista de tarefas compartilhada com login.",
  "marketplace.plugin.convex.prompt.prompt-add-convex": "Adicione o Convex como backend deste projeto React existente.",
  "marketplace.plugin.convex.prompt.prompt-scaling":
    "Como devo indexar e paginar uma tabela de mensagens que cresce para milhões de linhas?",
  "marketplace.plugin.craft.tagline": "Notas, docs e tarefas",
  "marketplace.plugin.craft.description":
    "O Craft permite que os agentes leiam, pesquisem e atualizem documentos e tarefas no espaço do Craft que o usuário aprova. Cada usuário entra na própria conta do Craft pelo navegador.",
  "marketplace.plugin.craft.app.app-craft-mcp":
    "Documentos, busca e tarefas, pelo servidor MCP do Craft, com login pelo navegador.",
  "marketplace.plugin.craft.prompt.prompt-search": "Encontre minhas notas do Craft sobre o roadmap do 3º trimestre.",
  "marketplace.plugin.craft.prompt.prompt-summary": "Resuma as notas diárias desta semana.",
  "marketplace.plugin.craft.prompt.prompt-tasks": "Adicione estes itens de ação como tarefas no Craft.",
  "marketplace.plugin.crustdata.tagline": "Dados de empresas e pessoas",
  "marketplace.plugin.crustdata.description":
    "O Crustdata permite que os agentes pesquisem e enriqueçam empresas e pessoas, pesquisem vagas e acompanhem posts sociais. Cada usuário entra na própria conta do Crustdata pelo navegador, e cada requisição usa créditos dessa conta.",
  "marketplace.plugin.crustdata.app.app-crustdata-mcp":
    "Busca e enriquecimento de empresas e pessoas, vagas e posts, pelo servidor MCP do Crustdata, com login pelo navegador.",
  "marketplace.plugin.crustdata.prompt.prompt-companies":
    "Encontre empresas de fintech em Série A em Berlim com 50 a 200 funcionários.",
  "marketplace.plugin.crustdata.prompt.prompt-profile":
    "Dê-me um perfil desta empresa: número de funcionários, investimento e contratações recentes.",
  "marketplace.plugin.crustdata.prompt.prompt-jobs":
    "Para quais vagas de engenharia esta empresa está contratando agora?",
  "marketplace.plugin.customerio.tagline": "Dados de mensagens para clientes",
  "marketplace.plugin.customerio.description":
    "O Customer.io permite que os agentes leiam pessoas, segmentos, campanhas, broadcasts e métricas de mensagens nos workspaces que o usuário escolhe. Cada usuário entra na própria conta do Customer.io pelo navegador, e um administrador precisa ativar o MCP na conta antes.",
  "marketplace.plugin.customerio.app.app-customerio-mcp":
    "Pessoas, segmentos, campanhas e métricas de mensagens, pelo servidor MCP do Customer.io, com login pelo navegador.",
  "marketplace.plugin.customerio.prompt.prompt-campaigns":
    "Como foi o desempenho das minhas campanhas ativas do Customer.io no mês passado?",
  "marketplace.plugin.customerio.prompt.prompt-segment":
    "Quantas pessoas há no segmento de usuários em período de teste?",
  "marketplace.plugin.customerio.prompt.prompt-person": "Mostre o perfil e as mensagens recentes deste cliente.",
  "marketplace.plugin.dart.tagline": "Tarefas e documentos de projetos",
  "marketplace.plugin.dart.description":
    "O Dart permite que os agentes leiam, criem e atualizem tarefas, projetos e documentos no workspace da conta conectada. Cada usuário entra na própria conta Dart pelo navegador.",
  "marketplace.plugin.dart.app.app-dart-mcp":
    "Tarefas, projetos e documentos, pelo servidor MCP do Dart com login pelo navegador.",
  "marketplace.plugin.dart.prompt.prompt-mine": "Quais tarefas do Dart estão atribuídas a mim esta semana?",
  "marketplace.plugin.dart.prompt.prompt-create": "Crie tarefas no Dart para cada etapa deste plano.",
  "marketplace.plugin.dart.prompt.prompt-doc": "Resuma o documento de briefing do projeto no Dart.",
  "marketplace.plugin.datadog.tagline": "Monitoramento, logs e traces",
  "marketplace.plugin.datadog.description":
    "O Datadog permite que os agentes pesquisem logs, métricas, traces, monitores, dashboards e incidentes na organização da conta conectada. Cada usuário entra na própria conta Datadog no site US1 pelo navegador.",
  "marketplace.plugin.datadog.app.app-datadog-mcp":
    "Logs, métricas, traces, monitores e incidentes, pelo servidor MCP do Datadog com login pelo navegador.",
  "marketplace.plugin.datadog.prompt.prompt-errors": "Quais serviços tiveram mais erros na última hora?",
  "marketplace.plugin.datadog.prompt.prompt-monitor": "Por que o monitor de latência do checkout está alertando?",
  "marketplace.plugin.datadog.prompt.prompt-incident": "Resuma os incidentes abertos e o status deles.",
  "marketplace.plugin.datadog-eu.tagline": "Monitoramento, logs e traces",
  "marketplace.plugin.datadog-eu.description":
    "O Datadog EU permite que os agentes pesquisem logs, métricas, traces, monitores, dashboards e incidentes na organização da conta conectada. Cada usuário entra na própria conta Datadog no site da UE (datadoghq.eu) pelo navegador.",
  "marketplace.plugin.datadog-eu.app.app-datadog-eu-mcp":
    "Logs, métricas, traces, monitores e incidentes, pelo servidor MCP do Datadog EU com login pelo navegador.",
  "marketplace.plugin.datadog-eu.prompt.prompt-errors": "Quais serviços tiveram mais erros na última hora?",
  "marketplace.plugin.datadog-eu.prompt.prompt-monitor": "Por que o monitor de latência do checkout está alertando?",
  "marketplace.plugin.datadog-eu.prompt.prompt-incident": "Resuma os incidentes abertos e o status deles.",
  "marketplace.plugin.dataforseo.tagline": "Dados de SEO e busca",
  "marketplace.plugin.dataforseo.description":
    "O DataForSEO permite que os agentes leiam resultados de busca, volumes de palavras-chave, backlinks, rankings e dados on-page. Cada usuário entra na própria conta DataForSEO pelo navegador, e cada requisição é paga com o saldo dessa conta.",
  "marketplace.plugin.dataforseo.app.app-dataforseo-mcp":
    "Resultados de busca, palavras-chave, backlinks e rankings, pelo servidor MCP do DataForSEO com login pelo navegador.",
  "marketplace.plugin.dataforseo.prompt.prompt-keywords":
    "Qual é o volume mensal de buscas destas palavras-chave nos EUA?",
  "marketplace.plugin.dataforseo.prompt.prompt-serp": "Quem está entre os dez primeiros no Google para esta consulta?",
  "marketplace.plugin.dataforseo.prompt.prompt-backlinks": "Resuma o perfil de backlinks deste domínio.",
  "marketplace.plugin.dealroom.tagline": "Dados de startups e investidores",
  "marketplace.plugin.dealroom.description":
    "O Dealroom permite que os agentes pesquisem empresas, investidores, rodadas de investimento e fundadores, e analisem investidores e coinvestidores. Cada usuário entra na própria conta Dealroom pelo navegador, e o acesso por MCP exige uma licença Dealroom Premium.",
  "marketplace.plugin.dealroom.app.app-dealroom-mcp":
    "Empresas, investidores, rodadas de investimento e fundadores, pelo servidor MCP do Dealroom com login pelo navegador.",
  "marketplace.plugin.dealroom.prompt.prompt-rounds":
    "Quais startups de climate tech na Europa levantaram uma Series A neste trimestre?",
  "marketplace.plugin.dealroom.prompt.prompt-investor":
    "Em quais empresas este investidor apostou nos últimos dois anos?",
  "marketplace.plugin.dealroom.prompt.prompt-company":
    "Faça um perfil desta startup: investimentos, investidores e número de funcionários.",
  "marketplace.plugin.deepledger.tagline": "Contabilidade para QuickBooks e Xero",
  "marketplace.plugin.deepledger.description":
    "O DeepLedger permite que os agentes leiam e registrem transações, relatórios, contas a receber e contas a pagar no QuickBooks Online, Xero e Bill.com, e ajudem na conciliação e no fechamento do mês. Cada usuário entra na própria conta DeepLedger pelo navegador.",
  "marketplace.plugin.deepledger.app.app-deepledger-mcp":
    "Contabilidade, relatórios e fechamento do mês, pelo servidor MCP do DeepLedger com login pelo navegador.",
  "marketplace.plugin.deepledger.prompt.prompt-pnl": "Mostre o relatório de lucros e perdas do mês passado.",
  "marketplace.plugin.deepledger.prompt.prompt-uncategorized": "Quais transações bancárias ainda estão sem categoria?",
  "marketplace.plugin.deepledger.prompt.prompt-receivables": "Quais faturas estão vencidas há mais de 30 dias?",
  "marketplace.plugin.deepwiki.tagline": "Documentação de repositórios públicos do GitHub",
  "marketplace.plugin.deepwiki.description":
    "O DeepWiki permite que os agentes leiam a documentação gerada de repositórios públicos do GitHub e façam perguntas sobre o código deles. Não precisa de conta nem de chave.",
  "marketplace.plugin.deepwiki.app.app-deepwiki-mcp":
    "Documentação de repositórios e perguntas sobre código, pelo servidor MCP do DeepWiki sem login.",
  "marketplace.plugin.deepwiki.prompt.prompt-architecture": "Explique a arquitetura do repositório facebook/react.",
  "marketplace.plugin.deepwiki.prompt.prompt-where-defined":
    "Em vercel/next.js, onde o cache do roteador é implementado?",
  "marketplace.plugin.deepwiki.prompt.prompt-topics": "Liste os tópicos de documentação do repositório tokio-rs/tokio.",
  "marketplace.plugin.dida365.tagline": "Tarefas e listas",
  "marketplace.plugin.dida365.description":
    "O DIDA (滴答清单) permite que os agentes leiam, adicionem e atualizem tarefas e listas. Cada usuário entra na própria conta DIDA pelo navegador.",
  "marketplace.plugin.dida365.app.app-dida365-mcp":
    "Tarefas e listas, pelo servidor MCP do DIDA com login pelo navegador.",
  "marketplace.plugin.dida365.prompt.prompt-today": "Quais tarefas do DIDA vencem hoje?",
  "marketplace.plugin.dida365.prompt.prompt-capture": "Adicione estes itens de ação à minha Caixa de entrada do DIDA.",
  "marketplace.plugin.dida365.prompt.prompt-week": "Quais tarefas do DIDA concluí na semana passada?",
  "marketplace.plugin.digitalocean.tagline": "Recursos de nuvem e apps",
  "marketplace.plugin.digitalocean.description":
    "O DigitalOcean permite que os agentes encontrem e executem ferramentas do App Platform, Droplets, bancos de dados, Kubernetes, Spaces e redes por um único endereço roteador. Cada usuário entra na própria conta DigitalOcean pelo navegador.",
  "marketplace.plugin.digitalocean.app.app-digitalocean-mcp":
    "Apps, Droplets, bancos de dados e outros recursos de nuvem, pelo servidor MCP do DigitalOcean com login pelo navegador.",
  "marketplace.plugin.digitalocean.prompt.prompt-droplets": "Liste meus Droplets com suas regiões e tamanhos.",
  "marketplace.plugin.digitalocean.prompt.prompt-deploy": "Por que o último deploy do meu app no App Platform falhou?",
  "marketplace.plugin.digitalocean.prompt.prompt-databases":
    "Quais bancos de dados gerenciados eu tenho e qual plano cada um usa?",
  "marketplace.plugin.dropbox.tagline": "Arquivos e pastas",
  "marketplace.plugin.dropbox.description":
    "O Dropbox permite que os agentes listem, pesquisem, leiam e enviem arquivos e pastas, e criem links de compartilhamento. Cada usuário entra na própria conta Dropbox pelo navegador.",
  "marketplace.plugin.dropbox.app.app-dropbox-mcp":
    "Busca, leitura, envio e compartilhamento de arquivos, pelo servidor MCP do Dropbox com login pelo navegador.",
  "marketplace.plugin.dropbox.prompt.prompt-find":
    "Encontre a versão mais recente do relatório do 3º trimestre no meu Dropbox.",
  "marketplace.plugin.dropbox.prompt.prompt-summary": "Resuma os PDFs da minha pasta Contratos.",
  "marketplace.plugin.dropbox.prompt.prompt-save": "Salve este rascunho na minha pasta Rascunhos do Dropbox.",
  "marketplace.plugin.eden.tagline": "Conteúdo e posts de criadores",
  "marketplace.plugin.eden.description":
    "O Eden permite que os agentes pesquisem posts sociais, leiam análises de várias plataformas, e criem rascunhos e agendem posts, que aguardam a aprovação do usuário. Cada usuário entra na própria conta Eden pelo navegador.",
  "marketplace.plugin.eden.app.app-eden-mcp":
    "Pesquisa de posts, análises, rascunhos e agendamento, pelo servidor MCP do Eden com login pelo navegador.",
  "marketplace.plugin.eden.prompt.prompt-trends": "Quais posts do meu nicho tiveram o melhor desempenho esta semana?",
  "marketplace.plugin.eden.prompt.prompt-analytics":
    "Como foi o desempenho dos meus posts nas plataformas no mês passado?",
  "marketplace.plugin.eden.prompt.prompt-draft": "Crie três ideias de post a partir deste artigo e salve-as no Eden.",
  "marketplace.plugin.era.tagline": "Finanças pessoais",
  "marketplace.plugin.era.description":
    "O Era permite que os agentes leiam as contas, transações e insights das contas bancárias que o usuário conecta ao Era. Cada usuário entra na própria conta Era pelo navegador.",
  "marketplace.plugin.era.app.app-era-mcp":
    "Contas, transações e insights, pelo servidor MCP do Era com login pelo navegador.",
  "marketplace.plugin.era.prompt.prompt-spending": "Quanto gastei em restaurantes no mês passado?",
  "marketplace.plugin.era.prompt.prompt-subscriptions": "Quais assinaturas recorrentes estou pagando?",
  "marketplace.plugin.era.prompt.prompt-balances": "Resuma os saldos das minhas contas.",
  "marketplace.plugin.etoro.tagline": "Carteira e dados de mercado",
  "marketplace.plugin.etoro.description":
    "O eToro permite que os agentes leiam a carteira, as posições e os dados de mercado do usuário pela API Pública do eToro, e consultem as rotas da API. Cada usuário entra na própria conta eToro pelo navegador, e o servidor também pode chamar rotas da API que alteram a conta, como ordens.",
  "marketplace.plugin.etoro.app.app-etoro-mcp":
    "Carteira, posições e rotas da API Pública, pelo servidor MCP do eToro com login pelo navegador.",
  "marketplace.plugin.etoro.prompt.prompt-portfolio": "Resuma minha carteira do eToro e como ela se movimentou hoje.",
  "marketplace.plugin.etoro.prompt.prompt-copied": "Quais traders eu copio e como eles estão se saindo?",
  "marketplace.plugin.etoro.prompt.prompt-routes": "Quais rotas da API Pública do eToro retornam dados de mercado?",
  "marketplace.plugin.evernote.tagline": "Notas e cadernos",
  "marketplace.plugin.evernote.description":
    "O Evernote permite que os agentes leiam, pesquisem e criem notas. Cada usuário entra na própria conta Evernote pelo navegador.",
  "marketplace.plugin.evernote.app.app-evernote-mcp":
    "Busca, leitura e criação de notas, pelo servidor MCP do Evernote com login pelo navegador.",
  "marketplace.plugin.evernote.prompt.prompt-search": "Encontre minhas notas do Evernote sobre a reforma da cozinha.",
  "marketplace.plugin.evernote.prompt.prompt-summary": "Resuma as notas que salvei na semana passada.",
  "marketplace.plugin.evernote.prompt.prompt-create": "Crie uma nota no Evernote com estas anotações da reunião.",
  "marketplace.plugin.exa.tagline": "Busca na web para agentes",
  "marketplace.plugin.exa.description":
    "O Exa permite que os agentes pesquisem na web e leiam páginas como texto limpo. Não precisa de conta nem de chave.",
  "marketplace.plugin.exa.app.app-exa-mcp": "Busca na web e leitura de páginas, pelo servidor MCP do Exa sem login.",
  "marketplace.plugin.exa.prompt.prompt-find-papers":
    "Encontre artigos recentes sobre avaliação de geração aumentada por recuperação.",
  "marketplace.plugin.exa.prompt.prompt-company-research":
    "Encontre as páginas da documentação oficial da API Stripe Billing.",
  "marketplace.plugin.exa.prompt.prompt-read-page": "Leia este post de blog e liste os pontos principais.",
  "marketplace.plugin.excalidraw.tagline": "Diagramas desenhados à mão",
  "marketplace.plugin.excalidraw.description":
    "O Excalidraw permite que os agentes desenhem diagramas em estilo feito à mão no chat e os exportem para excalidraw.com como um link compartilhável. Não precisa de conta nem de chave.",
  "marketplace.plugin.excalidraw.app.app-excalidraw-mcp":
    "Desenho e exportação de diagramas, pelo servidor MCP do Excalidraw sem login.",
  "marketplace.plugin.excalidraw.prompt.prompt-architecture":
    "Desenhe um diagrama de um app web com um balanceador de carga, dois servidores de API e um banco de dados.",
  "marketplace.plugin.excalidraw.prompt.prompt-flow":
    "Esboce o fluxo de cadastro, da página inicial até o primeiro login.",
  "marketplace.plugin.excalidraw.prompt.prompt-export": "Exporte este diagrama para o Excalidraw e me dê o link.",
  "marketplace.plugin.extend.tagline": "Cartões virtuais e gastos",
  "marketplace.plugin.extend.description":
    "O Extend permite que os agentes consultem cartões virtuais, transações de cartão e recibos na conta Extend conectada. Cada usuário entra na própria conta Extend pelo navegador.",
  "marketplace.plugin.extend.app.app-extend-mcp":
    "Consulta de cartões virtuais, transações e recibos, pelo servidor MCP do Extend com login pelo navegador.",
  "marketplace.plugin.extend.prompt.prompt-card-spend": "Quais cartões virtuais tiveram mais gastos neste mês?",
  "marketplace.plugin.extend.prompt.prompt-missing-receipts":
    "Liste as transações da semana passada que não têm recibo.",
  "marketplace.plugin.extend.prompt.prompt-card-summary":
    "Resuma os limites e o saldo restante dos meus cartões virtuais ativos.",
  "marketplace.plugin.fal.tagline": "Modelos de mídia generativa",
  "marketplace.plugin.fal.description":
    "O fal permite que os agentes encontrem modelos de geração de imagem, vídeo e áudio e os executem com a conta fal conectada. Cada usuário entra na própria conta fal pelo navegador.",
  "marketplace.plugin.fal.app.app-fal-mcp":
    "Busca de modelos e geração de imagem, vídeo e áudio, pelo servidor MCP do fal com login pelo navegador.",
  "marketplace.plugin.fal.prompt.prompt-find-model":
    "Quais modelos do fal podem transformar uma foto de produto em um vídeo curto?",
  "marketplace.plugin.fal.prompt.prompt-generate-image":
    "Gere uma imagem quadrada de um farol ao amanhecer em estilo de ilustração plana.",
  "marketplace.plugin.fal.prompt.prompt-model-inputs": "Quais entradas e opções o modelo de imagem FLUX aceita no fal?",
  "marketplace.plugin.fanvue.tagline": "Insights de conta de criador",
  "marketplace.plugin.fanvue.description":
    "O Fanvue permite que os agentes leiam ganhos, assinantes, mensagens e posts na conta de criador Fanvue conectada. Cada usuário entra na própria conta Fanvue pelo navegador.",
  "marketplace.plugin.fanvue.app.app-fanvue-mcp":
    "Acesso a ganhos, assinantes, mensagens e posts, pelo servidor MCP do Fanvue com login pelo navegador.",
  "marketplace.plugin.fanvue.prompt.prompt-earnings": "Como meus ganhos deste mês se comparam aos do mês passado?",
  "marketplace.plugin.fanvue.prompt.prompt-unread": "Quais mensagens de assinantes ainda aguardam resposta?",
  "marketplace.plugin.fanvue.prompt.prompt-draft-post":
    "Crie uma legenda para um post que anuncia minha nova programação semanal.",
  "marketplace.plugin.fastmail.tagline": "E-mail, agenda e contatos",
  "marketplace.plugin.fastmail.description":
    "O Fastmail permite que os agentes pesquisem e leiam e-mails, consultem agendas e busquem contatos na conta Fastmail conectada. Cada usuário entra pelo navegador e escolhe qual acesso dar, incluindo o envio.",
  "marketplace.plugin.fastmail.app.app-fastmail-mcp":
    "Acesso a e-mail, agenda e contatos, pelo servidor MCP do Fastmail com login pelo navegador.",
  "marketplace.plugin.fastmail.prompt.prompt-inbox-summary":
    "Resuma os e-mails não lidos de hoje na minha caixa de entrada.",
  "marketplace.plugin.fastmail.prompt.prompt-calendar": "O que tenho na agenda para amanhã?",
  "marketplace.plugin.fastmail.prompt.prompt-draft-reply": "Escreva uma resposta ao último e-mail do meu senhorio.",
  "marketplace.plugin.fathom.tagline": "Notas e transcrições de reuniões",
  "marketplace.plugin.fathom.description":
    "O Fathom permite que os agentes pesquisem reuniões gravadas e leiam seus resumos, transcrições e itens de ação na conta Fathom conectada. Cada usuário entra na própria conta Fathom pelo navegador.",
  "marketplace.plugin.fathom.app.app-fathom-mcp":
    "Busca de reuniões, resumos, transcrições e itens de ação, pelo servidor MCP do Fathom com login pelo navegador.",
  "marketplace.plugin.fathom.prompt.prompt-last-call":
    "Resuma minha última chamada com cliente e liste os itens de ação.",
  "marketplace.plugin.fathom.prompt.prompt-search-meetings":
    "Encontre as reuniões deste mês em que se falou de preços.",
  "marketplace.plugin.fathom.prompt.prompt-follow-up":
    "Escreva um e-mail de acompanhamento da reunião de ontem com a equipe de design.",
  "marketplace.plugin.feishu.tagline": "Documentos, mensagens e grupos",
  "marketplace.plugin.feishu.description":
    "O Feishu permite que os agentes leiam e editem documentos na nuvem e leiam mensagens e grupos na conta Feishu conectada. Cada usuário entra na própria conta Feishu pelo navegador.",
  "marketplace.plugin.feishu.app.app-feishu-mcp":
    "Acesso a documentos na nuvem, mensagens e grupos, pelo servidor MCP do Feishu com login pelo navegador.",
  "marketplace.plugin.feishu.prompt.prompt-doc-summary":
    "Resuma o documento do Feishu sobre o plano de lançamento do 3º trimestre.",
  "marketplace.plugin.feishu.prompt.prompt-group-catchup": "O que o grupo do projeto discutiu hoje?",
  "marketplace.plugin.feishu.prompt.prompt-draft-doc":
    "Crie um documento do Feishu com a pauta da reunião de equipe da próxima semana.",
  "marketplace.plugin.fellow.tagline": "Notas e ações de reuniões",
  "marketplace.plugin.fellow.description":
    "O Fellow permite que os agentes pesquisem reuniões e leiam seus resumos, transcrições e itens de ação no workspace Fellow conectado. Um administrador do workspace precisa ativar o servidor MCP, e cada usuário entra pelo navegador.",
  "marketplace.plugin.fellow.app.app-fellow-mcp":
    "Resumos de reuniões, transcrições e itens de ação, pelo servidor MCP do Fellow com login pelo navegador.",
  "marketplace.plugin.fellow.prompt.prompt-open-actions":
    "Quais itens de ação das minhas reuniões desta semana ainda estão em aberto?",
  "marketplace.plugin.fellow.prompt.prompt-meeting-summary": "Resuma a última reunião de revisão de produto.",
  "marketplace.plugin.fellow.prompt.prompt-prep":
    "Prepare tópicos de conversa para minha próxima reunião individual com base nas reuniões anteriores.",
  "marketplace.plugin.fireflies.tagline": "Transcrições e busca de reuniões",
  "marketplace.plugin.fireflies.description":
    "O Fireflies.ai permite que os agentes pesquisem transcrições de reuniões e leiam resumos e itens de ação na conta Fireflies conectada. Cada usuário entra na própria conta Fireflies pelo navegador.",
  "marketplace.plugin.fireflies.app.app-fireflies-mcp":
    "Busca de transcrições, resumos e itens de ação, pelo servidor MCP do Fireflies.ai com login pelo navegador.",
  "marketplace.plugin.fireflies.prompt.prompt-recent-meetings":
    "Liste minhas reuniões desta semana com um resumo de uma linha de cada.",
  "marketplace.plugin.fireflies.prompt.prompt-search-topic":
    "Encontre o que foi dito sobre a data de renovação nas minhas chamadas com a Acme.",
  "marketplace.plugin.fireflies.prompt.prompt-action-items":
    "Reúna os itens de ação atribuídos a mim nas reuniões de ontem.",
  "marketplace.plugin.floot.tagline": "Crie e edite apps web",
  "marketplace.plugin.floot.description":
    "O Floot permite que os agentes criem, editem, executem e publiquem apps Floot na conta Floot conectada. Cada usuário entra na própria conta Floot pelo navegador.",
  "marketplace.plugin.floot.app.app-floot-mcp":
    "Criação, edição, execução e publicação de apps, pelo servidor MCP do Floot com login pelo navegador.",
  "marketplace.plugin.floot.prompt.prompt-new-app":
    "Crie um app Floot que acompanhe as metas semanais da minha equipe.",
  "marketplace.plugin.floot.prompt.prompt-list-apps":
    "Liste meus apps Floot e quando cada um foi alterado pela última vez.",
  "marketplace.plugin.floot.prompt.prompt-edit-app":
    "Adicione um botão de modo escuro ao meu app de acompanhamento de hábitos.",
  "marketplace.plugin.folk.tagline": "CRM de relacionamentos",
  "marketplace.plugin.folk.description":
    "O folk permite que os agentes pesquisem e atualizem pessoas, empresas, notas e negócios no workspace folk conectado. Cada usuário entra na própria conta folk pelo navegador.",
  "marketplace.plugin.folk.app.app-folk-mcp":
    "Acesso a pessoas, empresas, notas e negócios, pelo servidor MCP do folk com login pelo navegador.",
  "marketplace.plugin.folk.prompt.prompt-find-contact":
    "Encontre as pessoas da Acme no meu workspace folk e quando falei com elas pela última vez.",
  "marketplace.plugin.folk.prompt.prompt-add-note":
    "Adicione ao perfil de Jane Doe no folk uma nota sobre a conversa de apresentação de hoje.",
  "marketplace.plugin.folk.prompt.prompt-stale-deals": "Quais negócios estão sem atividade há mais de 30 dias?",
  "marketplace.plugin.freee.tagline": "Contabilidade, RH e faturas",
  "marketplace.plugin.freee.description":
    "O freee permite que os agentes leiam e atualizem dados de contabilidade, faturas, RH e folha de pagamento e controle de horas na conta freee conectada. Cada usuário entra na própria conta freee pelo navegador.",
  "marketplace.plugin.freee.app.app-freee-mcp":
    "Acesso a contabilidade, faturas, RH e controle de horas, pelo servidor MCP do freee com login pelo navegador.",
  "marketplace.plugin.freee.prompt.prompt-monthly-pl":
    "Resuma as receitas e despesas deste mês na contabilidade do freee.",
  "marketplace.plugin.freee.prompt.prompt-unpaid-invoices": "Liste as faturas que passaram do vencimento.",
  "marketplace.plugin.freee.prompt.prompt-draft-invoice":
    "Crie um rascunho de fatura para 10 horas de consultoria para a Example Co.",
  "marketplace.plugin.futu.tagline": "Dados de mercado e carteira",
  "marketplace.plugin.futu.description":
    "O Futu permite que os agentes leiam cotações de ações, dados de mercado e posições da carteira na conta Futu conectada. Cada usuário entra na própria conta Futu pelo navegador.",
  "marketplace.plugin.futu.app.app-futu-mcp":
    "Acesso a cotações, dados de mercado e carteira, pelo servidor MCP do Futu com login pelo navegador.",
  "marketplace.plugin.futu.prompt.prompt-quote":
    "Qual é a cotação mais recente e a variação do dia da Tencent (00700)?",
  "marketplace.plugin.futu.prompt.prompt-positions": "Resuma minhas posições atuais e seus lucros e perdas.",
  "marketplace.plugin.futu.prompt.prompt-watchlist":
    "Compare o desempenho de 30 dias das ações da minha lista de observação.",
  "marketplace.plugin.gitbook.tagline": "Espaços de documentação",
  "marketplace.plugin.gitbook.description":
    "O GitBook permite que os agentes pesquisem e leiam páginas nos espaços de documentação da organização GitBook conectada. Cada usuário entra na própria conta GitBook pelo navegador.",
  "marketplace.plugin.gitbook.app.app-gitbook-mcp":
    "Busca de documentação e acesso a páginas, pelo servidor MCP do GitBook com login pelo navegador.",
  "marketplace.plugin.gitbook.prompt.prompt-search-docs":
    "Pesquise na nossa documentação do GitBook como as chaves de API são rotacionadas.",
  "marketplace.plugin.gitbook.prompt.prompt-outdated":
    "Quais páginas do espaço de referência da API mencionam os endpoints antigos da v1?",
  "marketplace.plugin.gitbook.prompt.prompt-draft-page":
    "Crie uma página de primeiros passos a partir da documentação de instalação existente.",
  "marketplace.plugin.godaddy.tagline": "Busca de nomes de domínio",
  "marketplace.plugin.godaddy.description":
    "O GoDaddy permite que os agentes verifiquem se nomes de domínio estão disponíveis e sugiram nomes a partir de palavras-chave ou da descrição de um negócio. Ele lê apenas dados públicos de domínios e não pode comprar domínios nem alterar o DNS. Não precisa de conta nem de chave.",
  "marketplace.plugin.godaddy.app.app-godaddy-mcp":
    "Verificação de disponibilidade de domínios e sugestões de nomes, pelo servidor MCP do GoDaddy sem login.",
  "marketplace.plugin.godaddy.prompt.prompt-availability":
    "O northwind-bakery.com está disponível? Verifique também os nomes .com, .co e .shop.",
  "marketplace.plugin.godaddy.prompt.prompt-suggest":
    "Sugira dez nomes de domínio curtos para um negócio de banho e tosa de cães a domicílio.",
  "marketplace.plugin.godaddy.prompt.prompt-compare":
    "Quais destes cinco nomes ainda estão disponíveis: brightdesk, deskly, workbay, tasknest, plannr?",
  "marketplace.plugin.gojiberry.tagline": "Sinais de leads B2B",
  "marketplace.plugin.gojiberry.description":
    "O Gojiberry permite que os agentes leiam sinais de leads B2B, dados enriquecidos de leads e resultados de campanhas na conta Gojiberry conectada. Cada usuário entra na própria conta Gojiberry pelo navegador.",
  "marketplace.plugin.gojiberry.app.app-gojiberry-mcp":
    "Acesso a sinais de leads, enriquecimento e campanhas, pelo servidor MCP do Gojiberry com login pelo navegador.",
  "marketplace.plugin.gojiberry.prompt.prompt-new-leads": "Quais leads mostraram sinais de compra esta semana?",
  "marketplace.plugin.gojiberry.prompt.prompt-lead-profile": "Resuma o que o Gojiberry sabe sobre os leads da Acme.",
  "marketplace.plugin.gojiberry.prompt.prompt-campaign-results":
    "Como minhas campanhas ativas estão se saindo em respostas?",
  "marketplace.plugin.grafana.tagline": "Dashboards, métricas e logs",
  "marketplace.plugin.grafana.description":
    "O Grafana Cloud permite que os agentes pesquisem dashboards, consultem métricas e logs e leiam alertas e incidentes no stack Grafana Cloud conectado. O usuário precisa da função Cloud MCP User e entra pelo navegador.",
  "marketplace.plugin.grafana.app.app-grafana-mcp":
    "Acesso a dashboards, métricas, logs e alertas, pelo servidor MCP da Grafana Labs com login pelo navegador.",
  "marketplace.plugin.grafana.prompt.prompt-firing-alerts": "Quais alertas estão disparados agora e desde quando?",
  "marketplace.plugin.grafana.prompt.prompt-error-logs":
    "Mostre os logs de erro do serviço de checkout da última hora.",
  "marketplace.plugin.grafana.prompt.prompt-find-dashboard":
    "Encontre o dashboard de latência da API e resuma as últimas 24 horas.",
  "marketplace.plugin.granola.tagline": "Busca de notas de reuniões",
  "marketplace.plugin.granola.description":
    "O Granola permite que os agentes pesquisem e leiam notas e transcrições de reuniões na conta Granola conectada. Cada usuário entra na própria conta Granola pelo navegador.",
  "marketplace.plugin.granola.app.app-granola-mcp":
    "Busca de notas e transcrições de reuniões, pelo servidor MCP do Granola com login pelo navegador.",
  "marketplace.plugin.granola.prompt.prompt-week-recap":
    "Faça um resumo das minhas reuniões desta semana e das decisões que tomamos.",
  "marketplace.plugin.granola.prompt.prompt-find-note":
    "Encontre minhas notas da chamada em que discutimos o plano de contratação.",
  "marketplace.plugin.granola.prompt.prompt-follow-up":
    "Escreva um e-mail de acompanhamento com base nas notas da minha última reunião.",
  "marketplace.plugin.greenhouse.tagline": "Recrutamento e candidatos",
  "marketplace.plugin.greenhouse.description":
    "O Greenhouse permite que os agentes leiam vagas, candidatos, candidaturas e feedback de entrevistas na conta Greenhouse conectada. Cada usuário entra na própria conta Greenhouse pelo navegador.",
  "marketplace.plugin.greenhouse.app.app-greenhouse-mcp":
    "Acesso a vagas, candidatos, candidaturas e feedback, pelo servidor MCP do Greenhouse com login pelo navegador.",
  "marketplace.plugin.greenhouse.prompt.prompt-open-jobs":
    "Liste minhas vagas abertas e quantos candidatos ativos cada uma tem.",
  "marketplace.plugin.greenhouse.prompt.prompt-candidate-summary":
    "Resuma o feedback das entrevistas do candidato mais recente a engenheiro backend.",
  "marketplace.plugin.greenhouse.prompt.prompt-stuck":
    "Quais candidaturas estão na mesma etapa há mais de duas semanas?",
  "marketplace.plugin.guru.tagline": "Busca de conhecimento da empresa",
  "marketplace.plugin.guru.description":
    "O Guru permite que os agentes pesquisem o conhecimento verificado da empresa, respondam perguntas a partir dele e criem rascunhos de novos cartões no workspace Guru conectado. Cada usuário entra na própria conta Guru pelo navegador.",
  "marketplace.plugin.guru.app.app-guru-mcp":
    "Busca de conhecimento, respostas e rascunhos de cartões, pelo servidor MCP do Guru com login pelo navegador.",
  "marketplace.plugin.guru.prompt.prompt-policy": "Qual é a nossa política de despesas de viagem segundo o Guru?",
  "marketplace.plugin.guru.prompt.prompt-onboarding":
    "Encontre os cartões do Guru que um novo agente de suporte deve ler primeiro.",
  "marketplace.plugin.guru.prompt.prompt-draft-card":
    "Crie um cartão do Guru que explique como redefinir a senha de um cliente.",
  "marketplace.plugin.harmonic.tagline": "Dados de empresas e investidores",
  "marketplace.plugin.harmonic.description":
    "O Harmonic permite que os agentes pesquisem empresas, pessoas e investidores e leiam seus dados de investimento e de número de funcionários com a conta Harmonic conectada. Cada usuário entra na própria conta Harmonic pelo navegador.",
  "marketplace.plugin.harmonic.app.app-harmonic-mcp":
    "Busca de empresas, pessoas e investidores, pelo servidor MCP do Harmonic com login pelo navegador.",
  "marketplace.plugin.harmonic.prompt.prompt-find-startups":
    "Encontre startups de climate tech em estágio seed na Europa que levantaram capital nos últimos seis meses.",
  "marketplace.plugin.harmonic.prompt.prompt-company-profile":
    "Resuma o histórico de investimentos e o crescimento do número de funcionários da Acme Robotics.",
  "marketplace.plugin.harmonic.prompt.prompt-founders":
    "Quem são os fundadores da Acme Robotics e onde eles trabalhavam antes?",
  "marketplace.plugin.helium10.tagline": "Pesquisa para vendedores da Amazon",
  "marketplace.plugin.helium10.description":
    "O Helium 10 permite que os agentes pesquisem produtos e palavras-chave da Amazon e leiam dados de vendedores com a conta Helium 10 conectada. Cada usuário entra na própria conta Helium 10 pelo navegador.",
  "marketplace.plugin.helium10.app.app-helium10-mcp":
    "Acesso a dados de produtos, palavras-chave e vendedores, pelo servidor MCP do Helium 10 com login pelo navegador.",
  "marketplace.plugin.helium10.prompt.prompt-keywords":
    "Encontre palavras-chave de alto volume para uma garrafa de água de aço inoxidável na Amazon EUA.",
  "marketplace.plugin.helium10.prompt.prompt-product-research":
    "Compare os 10 principais anúncios de tapetes de ioga por vendas e avaliações.",
  "marketplace.plugin.helium10.prompt.prompt-listing-draft":
    "Crie um título de produto e cinco tópicos para a minha tábua de corte de bambu.",
  "marketplace.plugin.helpscout.tagline": "Conversas de suporte e relatórios",
  "marketplace.plugin.helpscout.description":
    "O Help Scout permite que os agentes pesquisem conversas de suporte, gerem relatórios e pesquisem artigos do Docs na conta Help Scout conectada. O acesso é somente leitura, e cada usuário entra pelo navegador.",
  "marketplace.plugin.helpscout.app.app-helpscout-mcp":
    "Busca de conversas, relatórios e busca no Docs, pelo servidor MCP do Help Scout com login pelo navegador.",
  "marketplace.plugin.helpscout.prompt.prompt-top-issues":
    "Quais foram os problemas mais comuns dos clientes esta semana?",
  "marketplace.plugin.helpscout.prompt.prompt-report": "Gere o relatório de tempo de resposta do mês passado.",
  "marketplace.plugin.helpscout.prompt.prompt-find-conversation":
    "Encontre as conversas em que clientes perguntaram sobre reembolsos de planos anuais.",
  "marketplace.plugin.hex.tagline": "Projetos e análises de dados",
  "marketplace.plugin.hex.description":
    "O Hex permite que os agentes pesquisem projetos, leiam seus resultados e façam perguntas sobre dados no workspace Hex conectado. Exige um plano Team ou Enterprise, e cada usuário entra pelo navegador.",
  "marketplace.plugin.hex.app.app-hex-mcp":
    "Busca de projetos, resultados e perguntas sobre dados, pelo servidor MCP do Hex com login pelo navegador.",
  "marketplace.plugin.hex.prompt.prompt-find-project":
    "Encontre o projeto do Hex que acompanha os usuários ativos semanais.",
  "marketplace.plugin.hex.prompt.prompt-question": "Como a receita por região mudou no último trimestre?",
  "marketplace.plugin.hex.prompt.prompt-explain":
    "Explique o que o projeto de análise de churn calcula e quais tabelas ele usa.",
  "marketplace.plugin.heyreach.tagline": "Campanhas de prospecção no LinkedIn",
  "marketplace.plugin.heyreach.description":
    "O HeyReach permite que os agentes leiam campanhas de prospecção no LinkedIn, listas de leads e conversas no workspace HeyReach conectado. Cada usuário entra na própria conta HeyReach pelo navegador.",
  "marketplace.plugin.heyreach.app.app-heyreach-mcp":
    "Acesso a campanhas, listas de leads e conversas, pelo servidor MCP do HeyReach com login pelo navegador.",
  "marketplace.plugin.heyreach.prompt.prompt-campaign-stats":
    "Como estão minhas campanhas ativas em taxas de aceitação e de resposta?",
  "marketplace.plugin.heyreach.prompt.prompt-replies":
    "Liste os leads que responderam esta semana e o que eles disseram.",
  "marketplace.plugin.heyreach.prompt.prompt-draft-message":
    "Escreva um acompanhamento curto no LinkedIn para um lead que aceitou, mas não respondeu.",
  "marketplace.plugin.highlevel.tagline": "Workspace de CRM e marketing",
  "marketplace.plugin.highlevel.description":
    "O HighLevel permite que os agentes leiam e atualizem contatos, conversas, oportunidades e agendas em uma subconta do HighLevel. Cada usuário se conecta com um token de Private Integration e o ID de location da própria subconta.",
  "marketplace.plugin.highlevel.app.app-highlevel-mcp":
    "Acesso a contatos, conversas, oportunidades e agendas, pelo servidor MCP do HighLevel com um token de Private Integration.",
  "marketplace.plugin.highlevel.prompt.prompt-new-leads": "Liste os contatos adicionados esta semana.",
  "marketplace.plugin.highlevel.prompt.prompt-pipeline": "Resuma as oportunidades do meu funil de vendas por etapa.",
  "marketplace.plugin.highlevel.prompt.prompt-appointments":
    "Quais compromissos estão marcados na minha agenda para amanhã?",
  "marketplace.plugin.hospitable.tagline": "Operação de aluguel por temporada",
  "marketplace.plugin.hospitable.description":
    "O Hospitable permite que os agentes leiam imóveis, reservas, calendários e transações, e criem rascunhos de respostas a mensagens de hóspedes na conta de anfitrião conectada. Cada usuário entra na própria conta Hospitable pelo navegador.",
  "marketplace.plugin.hospitable.app.app-hospitable-mcp":
    "Imóveis, reservas, calendários e mensagens de hóspedes, pelo servidor MCP do Hospitable com login pelo navegador.",
  "marketplace.plugin.hospitable.prompt.prompt-check-ins":
    "Quais hóspedes fazem check-in esta semana e em quais imóveis?",
  "marketplace.plugin.hospitable.prompt.prompt-guest-inbox":
    "Resuma as mensagens de hóspedes que ainda precisam de resposta.",
  "marketplace.plugin.hospitable.prompt.prompt-draft-reply":
    "Escreva uma resposta à última pergunta de um hóspede sobre estacionamento.",
  "marketplace.plugin.hostinger.tagline": "Hospedagem, domínios e DNS",
  "marketplace.plugin.hostinger.description":
    "A Hostinger permite que os agentes leiam e gerenciem sites, domínios, registros DNS e instâncias de VPS na conta Hostinger conectada. Cada usuário entra na própria conta Hostinger pelo navegador.",
  "marketplace.plugin.hostinger.app.app-hostinger-mcp":
    "Gerenciamento de hospedagem, domínios, DNS e VPS, pelo servidor MCP da Hostinger com login pelo navegador.",
  "marketplace.plugin.hostinger.prompt.prompt-domains":
    "Liste meus domínios e mostre quais expiram nos próximos 60 dias.",
  "marketplace.plugin.hostinger.prompt.prompt-dns": "Mostre os registros DNS do meu domínio principal.",
  "marketplace.plugin.hostinger.prompt.prompt-vps":
    "Qual é o status e o plano de cada uma das minhas instâncias de VPS?",
  "marketplace.plugin.hubspot.tagline": "Registros de CRM, negócios e notas",
  "marketplace.plugin.hubspot.description":
    "O HubSpot permite que os agentes pesquisem e leiam contatos, empresas, negócios e tickets, e criem ou atualizem registros, associações, notas e tarefas. O servidor local do próprio HubSpot roda com uma service key da sua conta HubSpot. Os escopos da chave definem o que os agentes podem ler e alterar. O servidor não tem ferramentas de exclusão.",
  "marketplace.plugin.hubspot.app.app-hubspot-mcp":
    "Busca no CRM, atualização de registros e associações, notas e tarefas, pelo servidor MCP local do HubSpot com uma service key.",
  "marketplace.plugin.hubspot.prompt.prompt-deals": "Resuma meus negócios abertos por etapa e valor.",
  "marketplace.plugin.hubspot.prompt.prompt-contact": "O que sabemos sobre os contatos desta empresa?",
  "marketplace.plugin.hubspot.prompt.prompt-note":
    "Adicione uma nota sobre a ligação de hoje a este contato no HubSpot.",
  "marketplace.plugin.ibkr.tagline": "Dados da conta de corretora",
  "marketplace.plugin.ibkr.description":
    "O IBKR permite que os agentes leiam posições, saldos, ordens e dados de mercado da conta Interactive Brokers conectada. Cada usuário entra na própria conta Interactive Brokers pelo navegador.",
  "marketplace.plugin.ibkr.app.app-ibkr-mcp":
    "Posições, saldos, ordens e dados de mercado, pelo servidor MCP da Interactive Brokers com login pelo navegador.",
  "marketplace.plugin.ibkr.prompt.prompt-positions":
    "Resuma minhas posições atuais e seus lucros e perdas não realizados.",
  "marketplace.plugin.ibkr.prompt.prompt-balances": "Qual é meu saldo em dinheiro e meu poder de compra?",
  "marketplace.plugin.ibkr.prompt.prompt-quote": "Mostre a cotação mais recente e a variação diária de AAPL.",
  "marketplace.plugin.ifttt.tagline": "Conecte apps e dispositivos",
  "marketplace.plugin.ifttt.description":
    "O IFTTT permite que os agentes executem ações nos serviços e dispositivos conectados à conta IFTTT, como uma mensagem no Slack ou luzes inteligentes, e criem applets. Cada usuário entra na própria conta IFTTT pelo navegador.",
  "marketplace.plugin.ifttt.app.app-ifttt-mcp":
    "Ações em serviços conectados e criação de applets, pelo servidor MCP do IFTTT com login pelo navegador.",
  "marketplace.plugin.ifttt.prompt.prompt-services": "Quais dos meus serviços conectados você pode usar pelo IFTTT?",
  "marketplace.plugin.ifttt.prompt.prompt-ideas":
    "Sugira applets que salvem novos anexos de e-mail no armazenamento em nuvem.",
  "marketplace.plugin.ifttt.prompt.prompt-draft-applet":
    "Configure um applet que acenda a luz da minha varanda ao pôr do sol.",
  "marketplace.plugin.incidentio.tagline": "Incidentes e plantão",
  "marketplace.plugin.incidentio.description":
    "O incident.io permite que os agentes leiam incidentes, alertas, escalas de plantão e entradas do catálogo, e atualizem incidentes na organização conectada. Um administrador precisa ativar o servidor MCP em Configurações, e cada usuário entra pelo navegador.",
  "marketplace.plugin.incidentio.app.app-incidentio-mcp":
    "Incidentes, alertas, escalas de plantão e catálogo, pelo servidor MCP do incident.io com login pelo navegador.",
  "marketplace.plugin.incidentio.prompt.prompt-open-incidents": "Liste os incidentes abertos e a gravidade de cada um.",
  "marketplace.plugin.incidentio.prompt.prompt-on-call": "Quem está de plantão na equipe de plataforma agora?",
  "marketplace.plugin.incidentio.prompt.prompt-incident-summary":
    "Escreva um resumo do incidente de ontem no banco de dados para o postmortem.",
  "marketplace.plugin.instantly.tagline": "Campanhas de cold email",
  "marketplace.plugin.instantly.description":
    "O Instantly permite que os agentes leiam campanhas, leads e análises, e criem rascunhos de campanhas e listas de leads no workspace conectado. Cada usuário entra na própria conta Instantly pelo navegador.",
  "marketplace.plugin.instantly.app.app-instantly-mcp":
    "Campanhas, leads e análises, pelo servidor MCP do Instantly com login pelo navegador.",
  "marketplace.plugin.instantly.prompt.prompt-campaign-stats":
    "Compare as taxas de abertura e de resposta das minhas campanhas ativas.",
  "marketplace.plugin.instantly.prompt.prompt-leads": "Quais leads responderam esta semana e a qual campanha?",
  "marketplace.plugin.instantly.prompt.prompt-draft-sequence":
    "Crie um rascunho de sequência de acompanhamento em três etapas para a nova lista de leads de SaaS, mas não a lance.",
  "marketplace.plugin.intercom.tagline": "Conversas de suporte ao cliente",
  "marketplace.plugin.intercom.description":
    "O Intercom permite que os agentes pesquisem e leiam conversas, tickets e contatos no workspace conectado. Cada usuário entra na própria conta Intercom pelo navegador; este endereço é para workspaces hospedados nos EUA.",
  "marketplace.plugin.intercom.app.app-intercom-mcp":
    "Busca de conversas, tickets e contatos, pelo servidor MCP do Intercom com login pelo navegador.",
  "marketplace.plugin.intercom.prompt.prompt-open-conversations": "Resuma as conversas abertas das últimas 24 horas.",
  "marketplace.plugin.intercom.prompt.prompt-customer":
    "Mostre as conversas e os tickets recentes do e-mail deste cliente.",
  "marketplace.plugin.intercom.prompt.prompt-themes":
    "Quais são os assuntos mais comuns nas conversas de suporte desta semana?",
  "marketplace.plugin.invideo.tagline": "Geração de vídeo com IA",
  "marketplace.plugin.invideo.description":
    "O invideo permite que os agentes gerem vídeos a partir de um roteiro ou de um prompt na conta invideo conectada. Cada usuário entra na própria conta invideo pelo navegador.",
  "marketplace.plugin.invideo.app.app-invideo-mcp":
    "Geração de vídeo a partir de roteiros e prompts, pelo servidor MCP do invideo com login pelo navegador.",
  "marketplace.plugin.invideo.prompt.prompt-explainer":
    "Crie um vídeo explicativo de 60 segundos sobre como nosso app sincroniza arquivos.",
  "marketplace.plugin.invideo.prompt.prompt-script": "Transforme este post de blog em um vídeo curto com narração.",
  "marketplace.plugin.invideo.prompt.prompt-social":
    "Crie um vídeo vertical de 30 segundos que anuncie nossa liquidação de primavera.",
  "marketplace.plugin.jobtread.tagline": "Gestão de obras de construção",
  "marketplace.plugin.jobtread.description":
    "O JobTread permite que os agentes leiam e atualizem obras, orçamentos, diários de obra, tarefas e documentos na organização JobTread conectada. Cada usuário entra na própria conta JobTread pelo navegador.",
  "marketplace.plugin.jobtread.app.app-jobtread-mcp":
    "Obras, orçamentos, diários de obra e tarefas, pelo servidor MCP do JobTread com login pelo navegador.",
  "marketplace.plugin.jobtread.prompt.prompt-active-jobs": "Liste minhas obras ativas e o status atual de cada uma.",
  "marketplace.plugin.jobtread.prompt.prompt-budget":
    "Compare o orçamento e os custos reais da reforma da cozinha dos Smith.",
  "marketplace.plugin.jobtread.prompt.prompt-daily-log":
    "Escreva o diário de obra de hoje da obra da Main Street a partir destas notas.",
  "marketplace.plugin.kajabi.tagline": "Cursos e negócios de criadores",
  "marketplace.plugin.kajabi.description":
    "O Kajabi permite que os agentes leiam e gerenciem produtos, cursos, contatos e ofertas no site Kajabi conectado. Ele não pode processar pagamentos nem enviar broadcasts de e-mail.",
  "marketplace.plugin.kajabi.app.app-kajabi-mcp":
    "Produtos, cursos, contatos e ofertas, pelo servidor MCP do Kajabi com login pelo navegador.",
  "marketplace.plugin.kajabi.prompt.prompt-products": "Liste meus produtos e cursos e quantos membros cada um tem.",
  "marketplace.plugin.kajabi.prompt.prompt-contacts": "Quais contatos entraram nos últimos 30 dias?",
  "marketplace.plugin.kajabi.prompt.prompt-course-outline":
    "Crie um esboço para um novo módulo de curso sobre precificação.",
  "marketplace.plugin.kensho.tagline": "Dados financeiros da S&P Global",
  "marketplace.plugin.kensho.description":
    "O Kensho permite que os agentes leiam dados financeiros de empresas da S&P Global, transcrições de teleconferências de resultados e dados de mercado pela API Kensho LLM-ready. Exige uma assinatura S&P Global ou Kensho, e cada usuário entra pelo navegador.",
  "marketplace.plugin.kensho.app.app-kensho-mcp":
    "Dados financeiros de empresas, transcrições e dados de mercado, pelo servidor MCP do Kensho com login pelo navegador.",
  "marketplace.plugin.kensho.prompt.prompt-financials":
    "Mostre a receita e a margem operacional da Microsoft nos últimos cinco anos.",
  "marketplace.plugin.kensho.prompt.prompt-transcript": "Resuma a última teleconferência de resultados da Nvidia.",
  "marketplace.plugin.kensho.prompt.prompt-compare":
    "Compare a dívida líquida das três maiores companhias aéreas dos EUA.",
  "marketplace.plugin.kit.tagline": "Newsletters por e-mail para criadores",
  "marketplace.plugin.kit.description":
    "O Kit permite que os agentes leiam assinantes, tags, segmentos, sequências e broadcasts, gerenciem assinantes e criem rascunhos de broadcasts na conta Kit conectada. Ele nunca envia um broadcast e exige um plano pago do Kit.",
  "marketplace.plugin.kit.app.app-kit-mcp":
    "Assinantes, tags, sequências e rascunhos de broadcasts, pelo servidor MCP do Kit com login pelo navegador.",
  "marketplace.plugin.kit.prompt.prompt-growth": "Quantos assinantes ganhei neste mês e de quais formulários?",
  "marketplace.plugin.kit.prompt.prompt-broadcast-stats":
    "Compare as taxas de abertura e de clique dos meus últimos cinco broadcasts.",
  "marketplace.plugin.kit.prompt.prompt-draft-broadcast":
    "Crie um rascunho de broadcast que anuncie meu novo workshop.",
  "marketplace.plugin.klaviyo.tagline": "Marketing por e-mail e SMS",
  "marketplace.plugin.klaviyo.description":
    "O Klaviyo permite que os agentes leiam campanhas, fluxos, listas, segmentos, perfis e relatórios de desempenho, e criem rascunhos de campanhas na conta Klaviyo conectada. Cada usuário entra pelo navegador com a função de Owner, Admin ou Manager.",
  "marketplace.plugin.klaviyo.app.app-klaviyo-mcp":
    "Campanhas, fluxos, segmentos e relatórios, pelo servidor MCP do Klaviyo com login pelo navegador.",
  "marketplace.plugin.klaviyo.prompt.prompt-campaign-report":
    "Quais campanhas de e-mail tiveram a maior receita no mês passado?",
  "marketplace.plugin.klaviyo.prompt.prompt-flows":
    "Resuma o desempenho dos meus fluxos de boas-vindas e de carrinho abandonado.",
  "marketplace.plugin.klaviyo.prompt.prompt-draft-campaign":
    "Crie um rascunho de campanha de e-mail para a nova coleção de verão, mas não a agende.",
  "marketplace.plugin.knowify.tagline": "Gestão de obras para empreiteiros",
  "marketplace.plugin.knowify.description":
    "O Knowify permite que os agentes leiam obras, clientes, orçamentos, faturas e registros de horas na conta Knowify conectada. Cada usuário entra na própria conta Knowify pelo navegador.",
  "marketplace.plugin.knowify.app.app-knowify-mcp":
    "Obras, clientes, orçamentos e faturas, pelo servidor MCP do Knowify com login pelo navegador.",
  "marketplace.plugin.knowify.prompt.prompt-active-jobs":
    "Liste minhas obras ativas e quanto do orçamento de cada uma já foi usado.",
  "marketplace.plugin.knowify.prompt.prompt-unpaid": "Quais faturas estão vencidas e de quais clientes?",
  "marketplace.plugin.knowify.prompt.prompt-estimate":
    "Crie um rascunho de orçamento para a reforma de um banheiro a partir destas notas.",
  "marketplace.plugin.krisp.tagline": "Notas e transcrições de reuniões",
  "marketplace.plugin.krisp.description":
    "O Krisp permite que os agentes pesquisem e leiam transcrições de reuniões, resumos, itens de ação e próximas reuniões na conta Krisp conectada. Cada usuário entra na própria conta Krisp pelo navegador.",
  "marketplace.plugin.krisp.app.app-krisp-mcp":
    "Transcrições, resumos e itens de ação de reuniões, pelo servidor MCP da Krisp, com login pelo navegador.",
  "marketplace.plugin.krisp.prompt.prompt-action-items": "Liste os itens de ação das minhas reuniões desta semana.",
  "marketplace.plugin.krisp.prompt.prompt-meeting-summary": "Resuma a call de ontem com a equipe de design.",
  "marketplace.plugin.krisp.prompt.prompt-upcoming":
    "Quais reuniões tenho amanhã e o que discutimos da última vez com cada grupo?",
  "marketplace.plugin.lark.tagline": "Documentos e mensagens da equipe",
  "marketplace.plugin.lark.description":
    "O Lark permite que os agentes pesquisem, leiam, criem e comentem documentos, leiam chats em grupo e mensagens e encontrem usuários no workspace do Lark conectado. Cada usuário entra na própria conta do Lark pelo navegador.",
  "marketplace.plugin.lark.app.app-lark-mcp":
    "Documentos, chats em grupo e busca de usuários, pelo servidor MCP do Lark, com login pelo navegador.",
  "marketplace.plugin.lark.prompt.prompt-find-doc":
    "Encontre o documento mais recente do roadmap do produto e resuma-o.",
  "marketplace.plugin.lark.prompt.prompt-chat-summary": "Resuma as mensagens de hoje no chat em grupo do projeto.",
  "marketplace.plugin.lark.prompt.prompt-draft-doc":
    "Crie um documento com as anotações da reunião a partir destes tópicos.",
  "marketplace.plugin.launchdarkly.tagline": "Feature flags e experimentos",
  "marketplace.plugin.launchdarkly.description":
    "O LaunchDarkly permite que os agentes leiam, criem e atualizem feature flags, segmentos e AI configs na conta do LaunchDarkly conectada. Cada usuário entra pelo navegador; instâncias EU e Federal não são compatíveis.",
  "marketplace.plugin.launchdarkly.app.app-launchdarkly-mcp":
    "Feature flags, segmentos e AI configs, pelo servidor MCP do LaunchDarkly, com login pelo navegador.",
  "marketplace.plugin.launchdarkly.prompt.prompt-stale-flags":
    "Quais feature flags não mudam há 90 dias e podem ser removidas com segurança?",
  "marketplace.plugin.launchdarkly.prompt.prompt-flag-status":
    "Mostre as regras de segmentação da flag new-checkout em produção.",
  "marketplace.plugin.launchdarkly.prompt.prompt-new-flag":
    "Crie uma flag booleana para o lançamento do modo escuro, desativada em todos os ambientes.",
  "marketplace.plugin.lemlist.tagline": "Campanhas de prospecção de vendas",
  "marketplace.plugin.lemlist.description":
    "O lemlist permite que os agentes leiam campanhas, leads e estatísticas de campanhas e criem rascunhos de sequências e listas de leads na equipe conectada. Cada usuário entra na própria conta do lemlist pelo navegador.",
  "marketplace.plugin.lemlist.app.app-lemlist-mcp":
    "Campanhas, leads e estatísticas, pelo servidor MCP do lemlist, com login pelo navegador.",
  "marketplace.plugin.lemlist.prompt.prompt-campaign-stats":
    "Compare as taxas de resposta das minhas campanhas ativas.",
  "marketplace.plugin.lemlist.prompt.prompt-interested": "Quais leads foram marcados como interessados esta semana?",
  "marketplace.plugin.lemlist.prompt.prompt-draft-sequence":
    "Crie o rascunho de uma sequência de quatro etapas para fundadores de agências, mas não a inicie.",
  "marketplace.plugin.littlebird.tagline": "Memória pessoal de trabalho",
  "marketplace.plugin.littlebird.description":
    "O Littlebird permite que os agentes pesquisem a memória do Littlebird do usuário conectado, com reuniões, decisões e trabalhos anteriores. Exige o plano Power ou superior do Littlebird, e cada usuário entra pelo navegador.",
  "marketplace.plugin.littlebird.app.app-littlebird-mcp":
    "Busca em reuniões, decisões e trabalhos anteriores, pelo servidor MCP do Littlebird, com login pelo navegador.",
  "marketplace.plugin.littlebird.prompt.prompt-decisions":
    "O que decidimos sobre a mudança de preços na semana passada?",
  "marketplace.plugin.littlebird.prompt.prompt-recap": "Resuma no que trabalhei ontem.",
  "marketplace.plugin.littlebird.prompt.prompt-context":
    "Encontre o que discuti com a Anna sobre o plano de lançamento.",
  "marketplace.plugin.localmcp.tagline": "Apps no seu computador",
  "marketplace.plugin.localmcp.description":
    "O LMCP permite que os agentes usem e-mail, agenda, arquivos e outros apps no próprio Mac ou computador Windows do usuário, pelo relay do LMCP. O usuário precisa instalar o app LMCP, ativar o Cloud Data Forwarding e entrar pelo navegador.",
  "marketplace.plugin.localmcp.app.app-localmcp-mcp":
    "E-mail, agenda e arquivos no computador do usuário, pelo servidor MCP da Colibird, com login pelo navegador.",
  "marketplace.plugin.localmcp.prompt.prompt-calendar": "O que tenho na agenda amanhã?",
  "marketplace.plugin.localmcp.prompt.prompt-unread-mail": "Resuma meus e-mails não lidos de hoje.",
  "marketplace.plugin.localmcp.prompt.prompt-draft-mail":
    "Escreva o rascunho de uma resposta ao último e-mail do meu gestor, mas não o envie.",
  "marketplace.plugin.longbridge.tagline": "Corretora e dados de mercado",
  "marketplace.plugin.longbridge.description":
    "A Longbridge permite que os agentes leiam cotações, dados de mercado, posições e saldos da conta Longbridge conectada. Cada usuário entra na própria conta da Longbridge pelo navegador.",
  "marketplace.plugin.longbridge.app.app-longbridge-mcp":
    "Cotações, dados de mercado, posições e saldos, pelo servidor MCP da Longbridge, com login pelo navegador.",
  "marketplace.plugin.longbridge.prompt.prompt-positions":
    "Resuma minhas posições e o lucro e prejuízo de cada uma hoje.",
  "marketplace.plugin.longbridge.prompt.prompt-quote":
    "Mostre a cotação mais recente e o volume de negociação de TSLA.",
  "marketplace.plugin.longbridge.prompt.prompt-watch": "Compare a variação de preço neste mês de AAPL, MSFT e NVDA.",
  "marketplace.plugin.lovable.tagline": "Crie apps a partir de prompts",
  "marketplace.plugin.lovable.description":
    "O Lovable permite que os agentes criem projetos, enviem pedidos de construção, leiam as análises do projeto e publiquem projetos no workspace do Lovable conectado. Cada usuário entra na própria conta do Lovable pelo navegador.",
  "marketplace.plugin.lovable.app.app-lovable-mcp":
    "Criação de projetos, pedidos de construção e análises, pelo servidor MCP do Lovable, com login pelo navegador.",
  "marketplace.plugin.lovable.prompt.prompt-projects":
    "Liste meus projetos do Lovable e quando cada um foi alterado pela última vez.",
  "marketplace.plugin.lovable.prompt.prompt-new-app":
    "Inicie um novo projeto de um rastreador de hábitos simples com página de login.",
  "marketplace.plugin.lovable.prompt.prompt-change":
    "No meu projeto de landing page, adicione uma seção de preços com três planos.",
  "marketplace.plugin.lusha.tagline": "Dados de contatos e empresas B2B",
  "marketplace.plugin.lusha.description":
    "O Lusha permite que os agentes pesquisem e enriqueçam contatos e empresas com dados B2B da conta Lusha conectada. O enriquecimento usa os créditos Lusha da conta.",
  "marketplace.plugin.lusha.app.app-lusha-mcp":
    "Busca e enriquecimento de contatos e empresas, pelo servidor MCP do Lusha, com login pelo navegador.",
  "marketplace.plugin.lusha.prompt.prompt-company":
    "Descubra o tamanho, o setor e a localização da empresa Acme Robotics.",
  "marketplace.plugin.lusha.prompt.prompt-prospects":
    "Encontre diretores de marketing de empresas de software em Berlim com 50 a 200 funcionários.",
  "marketplace.plugin.lusha.prompt.prompt-enrich": "Enriqueça esta lista de cinco contatos com cargos e empresas.",
  "marketplace.plugin.magicpatterns.tagline": "Protótipos de UI com IA",
  "marketplace.plugin.magicpatterns.description":
    "O Magic Patterns permite que os agentes criem e leiam designs e protótipos de UI na conta do Magic Patterns conectada. Cada usuário entra na própria conta do Magic Patterns pelo navegador.",
  "marketplace.plugin.magicpatterns.app.app-magicpatterns-mcp":
    "Geração de designs e protótipos de UI, pelo servidor MCP do Magic Patterns, com login pelo navegador.",
  "marketplace.plugin.magicpatterns.prompt.prompt-dashboard":
    "Crie o design de uma página de configurações para um app de gerenciamento de projetos.",
  "marketplace.plugin.magicpatterns.prompt.prompt-iterate":
    "Deixe o design de onboarding mais simples e com menos etapas.",
  "marketplace.plugin.magicpatterns.prompt.prompt-code":
    "Pegue o código do meu design mais recente para eu adicioná-lo ao app.",
  "marketplace.plugin.magnific.tagline": "Ferramentas de imagem e vídeo com IA",
  "marketplace.plugin.magnific.description":
    "O Magnific permite que os agentes gerem, ampliem e editem imagens e vídeos com a conta Magnific conectada. Exige um plano pago do Magnific e usa os créditos da conta.",
  "marketplace.plugin.magnific.app.app-magnific-mcp":
    "Geração e ampliação de imagens e vídeos, pelo servidor MCP do Magnific, com login pelo navegador.",
  "marketplace.plugin.magnific.prompt.prompt-hero-image":
    "Gere uma imagem de destaque de um espaço de trabalho tranquilo ao nascer do sol.",
  "marketplace.plugin.magnific.prompt.prompt-upscale": "Amplie esta foto de produto para 4K.",
  "marketplace.plugin.magnific.prompt.prompt-variations": "Crie três variações de estilo deste esboço de logo.",
  "marketplace.plugin.mailerlite.tagline": "E-mail marketing",
  "marketplace.plugin.mailerlite.description":
    "O MailerLite permite que os agentes leiam assinantes, grupos, campanhas e automações e criem rascunhos de campanhas na conta do MailerLite conectada. Cada usuário entra na própria conta do MailerLite pelo navegador.",
  "marketplace.plugin.mailerlite.app.app-mailerlite-mcp":
    "Assinantes, grupos, campanhas e automações, pelo servidor MCP do MailerLite, com login pelo navegador.",
  "marketplace.plugin.mailerlite.prompt.prompt-campaign-stats":
    "Compare as taxas de abertura e de cliques das minhas últimas cinco campanhas.",
  "marketplace.plugin.mailerlite.prompt.prompt-groups": "Quantos assinantes ativos há em cada grupo?",
  "marketplace.plugin.mailerlite.prompt.prompt-draft-campaign":
    "Escreva o rascunho de uma newsletter sobre nossos novos recursos, mas não a envie.",
  "marketplace.plugin.make.tagline": "Automação visual de fluxos de trabalho",
  "marketplace.plugin.make.description":
    "O Make permite que os agentes listem, leiam e executem os cenários da organização Make conectada. Cada usuário entra na própria conta do Make pelo navegador.",
  "marketplace.plugin.make.app.app-make-mcp":
    "Busca e execução de cenários, pelo servidor MCP do Make, com login pelo navegador.",
  "marketplace.plugin.make.prompt.prompt-scenarios": "Liste meus cenários ativos e quais falharam esta semana.",
  "marketplace.plugin.make.prompt.prompt-explain": "Explique o que meu cenário de entrada de leads faz, passo a passo.",
  "marketplace.plugin.make.prompt.prompt-inputs": "Quais entradas meu cenário de relatório semanal precisa?",
  "marketplace.plugin.massive.tagline": "Dados de mercado de ações e cripto",
  "marketplace.plugin.massive.description":
    "O Massive permite que os agentes leiam dados de mercado de ações, opções, forex e cripto, como preços, agregados e detalhes de empresas, com a conta Massive conectada. Cada usuário entra na própria conta do Massive pelo navegador.",
  "marketplace.plugin.massive.app.app-massive-mcp":
    "Dados de mercado de ações, opções, forex e cripto, pelo servidor MCP do Massive, com login pelo navegador.",
  "marketplace.plugin.massive.prompt.prompt-daily-bars":
    "Mostre os preços de fechamento diários de AAPL no último mês.",
  "marketplace.plugin.massive.prompt.prompt-compare": "Compare os retornos no ano de SPY, QQQ e IWM.",
  "marketplace.plugin.massive.prompt.prompt-crypto": "Qual é o preço atual e o volume em 24 horas do Bitcoin?",
  "marketplace.plugin.mem.tagline": "Notas e coleções",
  "marketplace.plugin.mem.description":
    "O Mem permite que os agentes pesquisem, leiam e criem notas e as organizem em coleções. Cada usuário entra na própria conta do Mem pelo navegador.",
  "marketplace.plugin.mem.app.app-mem-mcp":
    "Busca, leitura e criação de notas e coleções, pelo servidor MCP do Mem, com login pelo navegador.",
  "marketplace.plugin.mem.prompt.prompt-find-notes":
    "Encontre minhas notas sobre a reunião de planejamento do Q3 e resuma-as.",
  "marketplace.plugin.mem.prompt.prompt-new-note": "Crie uma nota com os itens de ação desta conversa.",
  "marketplace.plugin.mem.prompt.prompt-collection": "Liste as notas da minha coleção Research do último mês.",
  "marketplace.plugin.mem0.tagline": "Camada de memória para agentes de IA",
  "marketplace.plugin.mem0.description":
    "O Mem0 dá aos agentes uma memória de longo prazo na sua conta do Mem0. Os agentes adicionam fatos e preferências, pesquisam por significado e os atualizam ou excluem. Outras ferramentas de IA que você conecta ao Mem0 compartilham as mesmas memórias. Para tornar o Mem0 a única memória de um agente, desative a memória do FronBot nas configurações do agente. O que os agentes salvam vai para a sua conta do Mem0.",
  "marketplace.plugin.mem0.app.app-mem0-mcp":
    "Adicione, pesquise, atualize e exclua memórias na sua conta do Mem0 pelo servidor MCP do Mem0, com login pelo navegador.",
  "marketplace.plugin.mem0.prompt.prompt-recall":
    "Pesquise no Mem0 o que você sabe sobre meus projetos atuais antes de começarmos.",
  "marketplace.plugin.mem0.prompt.prompt-save":
    "Adicione ao Mem0 que prefiro atualizações de status curtas, com as perguntas em aberto primeiro.",
  "marketplace.plugin.mem0.prompt.prompt-clean":
    "Liste minhas memórias do Mem0 sobre o escritório antigo e exclua as que estão desatualizadas.",
  "marketplace.plugin.mercury.tagline": "Contas bancárias empresariais e transações",
  "marketplace.plugin.mercury.description":
    "O Mercury permite que os agentes leiam saldos, transações, cartões e destinatários e criem rascunhos de solicitações de pagamento que precisam de aprovação no Mercury. Cada usuário entra na própria conta do Mercury pelo navegador.",
  "marketplace.plugin.mercury.app.app-mercury-mcp":
    "Saldos, transações, cartões e solicitações de pagamento, pelo servidor MCP do Mercury, com login pelo navegador.",
  "marketplace.plugin.mercury.prompt.prompt-balances": "Quais são os saldos atuais das minhas contas do Mercury?",
  "marketplace.plugin.mercury.prompt.prompt-spend": "Resuma os gastos com cartão do mês passado por categoria.",
  "marketplace.plugin.mercury.prompt.prompt-receipts": "Quais transações deste mês estão sem comprovante ou nota?",
  "marketplace.plugin.meta-ads.tagline": "Campanhas de anúncios no Facebook e Instagram",
  "marketplace.plugin.meta-ads.description":
    "O Meta Ads permite que os agentes leiam o desempenho de campanhas, conjuntos de anúncios e anúncios e criem rascunhos de alterações nas campanhas das contas de anúncios que o usuário pode gerenciar. Cada usuário entra na própria conta da Meta pelo navegador.",
  "marketplace.plugin.meta-ads.app.app-meta-ads-mcp":
    "Relatórios e gerenciamento de campanhas, pelo servidor MCP da Meta, com login pelo navegador.",
  "marketplace.plugin.meta-ads.prompt.prompt-performance":
    "Como minhas campanhas foram na semana passada? Mostre gasto, resultados e custo por resultado.",
  "marketplace.plugin.meta-ads.prompt.prompt-underperform":
    "Quais conjuntos de anúncios têm o maior custo por resultado neste mês?",
  "marketplace.plugin.meta-ads.prompt.prompt-draft-ad":
    "Escreva o rascunho de três opções de título e texto principal para um novo anúncio de liquidação de primavera.",
  "marketplace.plugin.metricool.tagline": "Análises e planejamento de redes sociais",
  "marketplace.plugin.metricool.description":
    "O Metricool permite que os agentes leiam análises de redes sociais e anúncios das marcas conectadas e planejem posts no calendário de conteúdo. Cada usuário entra na própria conta do Metricool pelo navegador.",
  "marketplace.plugin.metricool.app.app-metricool-mcp":
    "Análises de redes sociais e planejamento de posts, pelo servidor MCP do Metricool, com login pelo navegador.",
  "marketplace.plugin.metricool.prompt.prompt-best-posts":
    "Quais dos meus posts do Instagram tiveram mais engajamento no mês passado?",
  "marketplace.plugin.metricool.prompt.prompt-best-time":
    "Quais são os melhores horários para postar no LinkedIn para a minha marca?",
  "marketplace.plugin.metricool.prompt.prompt-draft-post":
    "Escreva o rascunho de um post para a próxima terça-feira sobre a atualização do nosso produto, mas não o agende.",
  "marketplace.plugin.miro.tagline": "Quadros, diagramas e documentos",
  "marketplace.plugin.miro.description":
    "O Miro permite que os agentes leiam o conteúdo de quadros e criem diagramas, documentos e tabelas nos quadros a que o usuário tem acesso. Cada usuário entra na própria conta do Miro pelo navegador.",
  "marketplace.plugin.miro.app.app-miro-mcp":
    "Leitura de quadros e criação de diagramas, pelo servidor MCP do Miro, com login pelo navegador.",
  "marketplace.plugin.miro.prompt.prompt-summarize-board": "Resuma as notas adesivas do meu quadro de retrospectiva.",
  "marketplace.plugin.miro.prompt.prompt-flowchart":
    "Crie um fluxograma do processo de cadastro de usuários em um novo quadro.",
  "marketplace.plugin.miro.prompt.prompt-board-to-spec":
    "Transforme as ideias deste quadro em uma especificação curta de produto.",
  "marketplace.plugin.mixpanel.tagline": "Análises e relatórios de produto",
  "marketplace.plugin.mixpanel.description":
    "O Mixpanel permite que os agentes consultem eventos, funis, retenção e relatórios salvos nos projetos a que o usuário tem acesso. Cada usuário entra na própria conta do Mixpanel pelo navegador.",
  "marketplace.plugin.mixpanel.app.app-mixpanel-mcp":
    "Consultas de eventos, funis e retenção, pelo servidor MCP do Mixpanel, com login pelo navegador.",
  "marketplace.plugin.mixpanel.prompt.prompt-signups": "Quantos cadastros tivemos em cada semana deste trimestre?",
  "marketplace.plugin.mixpanel.prompt.prompt-funnel": "Em que ponto os usuários desistem no funil de onboarding?",
  "marketplace.plugin.mixpanel.prompt.prompt-retention":
    "Compare a retenção em 30 dias dos usuários das duas últimas versões.",
  "marketplace.plugin.mobbin.tagline": "Referências reais de UI de apps",
  "marketplace.plugin.mobbin.description":
    "O Mobbin permite que os agentes pesquisem telas, fluxos e elementos de UI de apps móveis e web reais como referência de design. Cada usuário entra na própria conta do Mobbin pelo navegador.",
  "marketplace.plugin.mobbin.app.app-mobbin-mcp":
    "Busca de telas, fluxos e elementos de UI, pelo servidor MCP do Mobbin, com login pelo navegador.",
  "marketplace.plugin.mobbin.prompt.prompt-onboarding": "Mostre fluxos de onboarding de apps financeiros populares.",
  "marketplace.plugin.mobbin.prompt.prompt-paywall": "Encontre exemplos de telas de paywall no iOS.",
  "marketplace.plugin.mobbin.prompt.prompt-compare": "Compare como três apps de viagem desenham sua tela de busca.",
  "marketplace.plugin.monarch.tagline": "Finanças pessoais e orçamentos",
  "marketplace.plugin.monarch.description":
    "O Monarch permite que os agentes leiam contas, transações, orçamentos e fluxo de caixa na conta do Monarch do usuário. Cada usuário entra na própria conta do Monarch pelo navegador.",
  "marketplace.plugin.monarch.app.app-monarch-mcp":
    "Contas, transações, orçamentos e fluxo de caixa, pelo servidor MCP do Monarch, com login pelo navegador.",
  "marketplace.plugin.monarch.prompt.prompt-spending": "Quanto gastei comendo fora no mês passado?",
  "marketplace.plugin.monarch.prompt.prompt-budget":
    "Em quais categorias do orçamento estou acima do limite neste mês?",
  "marketplace.plugin.monarch.prompt.prompt-cash-flow": "Resuma minhas receitas e despesas dos últimos três meses.",
  "marketplace.plugin.monday.tagline": "Quadros, itens e atualizações",
  "marketplace.plugin.monday.description":
    "O monday.com permite que os agentes leiam quadros e itens, criem e atualizem itens e publiquem atualizações nos workspaces a que o usuário tem acesso. Pode ser necessário que um administrador da conta instale primeiro o app MCP do monday.",
  "marketplace.plugin.monday.app.app-monday-mcp":
    "Leitura de quadros e itens, criação de itens e atualizações, pelo servidor MCP do monday.com, com login pelo navegador.",
  "marketplace.plugin.monday.prompt.prompt-my-items": "Quais itens estão atribuídos a mim e vencem esta semana?",
  "marketplace.plugin.monday.prompt.prompt-stuck": "Quais itens do quadro de roadmap do produto estão travados?",
  "marketplace.plugin.monday.prompt.prompt-new-item":
    "Crie um item no quadro de marketing para o lançamento da newsletter com prazo para sexta-feira.",
  "marketplace.plugin.moomoo.tagline": "Cotações de mercado e conta de corretora",
  "marketplace.plugin.moomoo.description":
    "O moomoo permite que os agentes leiam cotações de mercado, posições e ordens e façam ordens na conta de corretora conectada. As ordens usam dinheiro real.",
  "marketplace.plugin.moomoo.app.app-moomoo-mcp":
    "Dados de mercado, posições e ordens, pelo servidor MCP do moomoo, com login pelo navegador.",
  "marketplace.plugin.moomoo.prompt.prompt-quote": "Qual é a cotação mais recente de AAPL e como ela se moveu hoje?",
  "marketplace.plugin.moomoo.prompt.prompt-positions":
    "Resuma minhas posições atuais e o lucro e prejuízo não realizado de cada uma.",
  "marketplace.plugin.moomoo.prompt.prompt-orders": "Liste minhas ordens abertas e as execuções recentes.",
  "marketplace.plugin.mural.tagline": "Telas, notas adesivas e diagramas",
  "marketplace.plugin.mural.description":
    "O Mural permite que os agentes leiam murais e adicionem notas adesivas, texto e diagramas a eles nos workspaces a que o usuário tem acesso. Cada usuário entra na própria conta do Mural pelo navegador.",
  "marketplace.plugin.mural.app.app-mural-mcp":
    "Leitura de murais e edição de telas, pelo servidor MCP do Mural, com login pelo navegador.",
  "marketplace.plugin.mural.prompt.prompt-summarize": "Resuma as ideias do meu mural de brainstorming.",
  "marketplace.plugin.mural.prompt.prompt-cluster": "Agrupe as notas adesivas deste mural por temas.",
  "marketplace.plugin.mural.prompt.prompt-journey":
    "Crie um mapa da jornada do cliente no nosso checkout em um novo mural.",
  "marketplace.plugin.navan.tagline": "Dados de viagens e despesas",
  "marketplace.plugin.navan.description":
    "A Navan permite que os agentes leiam dados de viagens e despesas, como resumos de gastos, transações e detalhes da política. Cada usuário entra na própria conta da Navan pelo navegador.",
  "marketplace.plugin.navan.app.app-navan-mcp":
    "Relatórios de viagens e despesas, pelo servidor MCP da Navan, com login pelo navegador.",
  "marketplace.plugin.navan.prompt.prompt-travel-spend": "Quanto nossa equipe gastou com viagens no último trimestre?",
  "marketplace.plugin.navan.prompt.prompt-out-of-policy":
    "Liste as despesas do mês passado que estão fora da política.",
  "marketplace.plugin.navan.prompt.prompt-top-vendors": "Em quais hotéis e companhias aéreas mais gastamos este ano?",
  "marketplace.plugin.northbeam.tagline": "Dados de atribuição de marketing",
  "marketplace.plugin.northbeam.description":
    "O Northbeam permite que os agentes leiam receita atribuída, gastos e retorno sobre o investimento em anúncios nos canais e campanhas de marketing. Cada usuário entra na própria conta do Northbeam pelo navegador.",
  "marketplace.plugin.northbeam.app.app-northbeam-mcp":
    "Relatórios de atribuição e desempenho por canal, pelo servidor MCP do Northbeam, com login pelo navegador.",
  "marketplace.plugin.northbeam.prompt.prompt-roas": "Qual foi o ROAS por canal nos últimos 30 dias?",
  "marketplace.plugin.northbeam.prompt.prompt-campaigns":
    "Quais campanhas da Meta geraram mais receita atribuída na semana passada?",
  "marketplace.plugin.northbeam.prompt.prompt-spend-trend":
    "Compare os gastos e a receita deste mês com os do mês passado.",
  "marketplace.plugin.omneky.tagline": "Geração de criativos de anúncios com IA",
  "marketplace.plugin.omneky.description":
    "O Omneky permite que os agentes leiam dados da marca e gerem criativos de anúncios em imagem e vídeo. A geração usa créditos do Omneky.",
  "marketplace.plugin.omneky.app.app-omneky-mcp":
    "Dados da marca e geração de criativos de anúncios, pelo servidor MCP do Omneky, com login pelo navegador.",
  "marketplace.plugin.omneky.prompt.prompt-brand": "Resuma as diretrizes da marca salvas na minha conta do Omneky.",
  "marketplace.plugin.omneky.prompt.prompt-image-ads":
    "Gere três opções de anúncio em imagem para a nossa liquidação de verão.",
  "marketplace.plugin.omneky.prompt.prompt-ad-copy":
    "Escreva títulos para um anúncio em vídeo sobre nosso novo produto.",
  "marketplace.plugin.openart.tagline": "Imagens e vídeos com IA",
  "marketplace.plugin.openart.description":
    "O OpenArt permite que os agentes gerem e editem imagens e vídeos com modelos de IA. A geração usa créditos do OpenArt.",
  "marketplace.plugin.openart.app.app-openart-mcp":
    "Geração de imagens e vídeos, pelo servidor MCP do OpenArt, com login pelo navegador.",
  "marketplace.plugin.openart.prompt.prompt-image": "Gere uma ilustração em aquarela de um farol ao pôr do sol.",
  "marketplace.plugin.openart.prompt.prompt-video": "Faça um vídeo curto desta foto de produto girando devagar.",
  "marketplace.plugin.openart.prompt.prompt-variations": "Crie três variações de estilo da minha última imagem.",
  "marketplace.plugin.opusclip.tagline": "Clipes curtos de vídeos longos",
  "marketplace.plugin.opusclip.description":
    "O OpusClip permite que os agentes transformem vídeos longos em clipes curtos e leiam os clipes e projetos da conta do usuário. Cada usuário entra na própria conta do OpusClip pelo navegador.",
  "marketplace.plugin.opusclip.app.app-opusclip-mcp":
    "Geração de clipes e acesso a projetos, pelo servidor MCP do OpusClip, com login pelo navegador.",
  "marketplace.plugin.opusclip.prompt.prompt-clip": "Crie clipes curtos a partir do link deste episódio de podcast.",
  "marketplace.plugin.opusclip.prompt.prompt-projects": "Liste meus projetos recentes e o status de cada um.",
  "marketplace.plugin.opusclip.prompt.prompt-best-clips":
    "Quais clipes do meu último projeto têm a maior pontuação de viralidade?",
  "marketplace.plugin.otter.tagline": "Transcrições e notas de reuniões",
  "marketplace.plugin.otter.description":
    "O Otter.ai permite que os agentes pesquisem e leiam transcrições e resumos de reuniões na conta do Otter do usuário. O acesso é somente leitura.",
  "marketplace.plugin.otter.app.app-otter-mcp":
    "Busca de reuniões e leitura de transcrições, pelo servidor MCP do Otter.ai, com login pelo navegador.",
  "marketplace.plugin.otter.prompt.prompt-last-meeting": "Resuma minha última reunião e liste os itens de ação.",
  "marketplace.plugin.otter.prompt.prompt-search": "Encontre as reuniões deste mês em que se falou de preços.",
  "marketplace.plugin.otter.prompt.prompt-follow-up":
    "Escreva o rascunho de um e-mail de acompanhamento da call de ontem com o cliente.",
  "marketplace.plugin.pandadoc.tagline": "Documentos, propostas e assinaturas eletrônicas",
  "marketplace.plugin.pandadoc.description":
    "O PandaDoc permite que os agentes listem documentos e modelos, verifiquem o status de documentos e criem documentos a partir de modelos. Cada usuário entra na própria conta do PandaDoc pelo navegador.",
  "marketplace.plugin.pandadoc.app.app-pandadoc-mcp":
    "Acesso a documentos e modelos e criação de documentos, pelo servidor MCP do PandaDoc, com login pelo navegador.",
  "marketplace.plugin.pandadoc.prompt.prompt-status": "Quais dos meus documentos estão aguardando assinatura?",
  "marketplace.plugin.pandadoc.prompt.prompt-templates": "Liste meus modelos de proposta.",
  "marketplace.plugin.pandadoc.prompt.prompt-draft":
    "Crie um rascunho de proposta para a Acme Corp a partir do meu modelo padrão.",
  "marketplace.plugin.parallel.tagline": "Busca e extração na web",
  "marketplace.plugin.parallel.description":
    "O Parallel permite que os agentes pesquisem na web, extraiam conteúdo de páginas e respondam perguntas com base em evidências atuais da web. A busca e a extração de páginas não exigem conta nem chave.",
  "marketplace.plugin.parallel.app.app-parallel-mcp":
    "Busca na web, extração de páginas e respostas baseadas na web, pelo servidor MCP do Parallel, sem login.",
  "marketplace.plugin.parallel.prompt.prompt-search":
    "Encontre as notas de versão mais recentes do PostgreSQL e resuma os novos recursos.",
  "marketplace.plugin.parallel.prompt.prompt-extract": "Extraia a tabela de preços desta página.",
  "marketplace.plugin.parallel.prompt.prompt-question":
    "Quais países europeus já adotaram a carteira digital eIDAS 2.0? Cite as fontes.",
  "marketplace.plugin.pennylane.tagline": "Contabilidade e faturas",
  "marketplace.plugin.pennylane.description":
    "O Pennylane permite que os agentes leiam dados contábeis, como faturas, transações e lançamentos do razão. O acesso é somente leitura.",
  "marketplace.plugin.pennylane.app.app-pennylane-mcp":
    "Leitura de faturas, transações e razão, pelo servidor MCP do Pennylane, com login pelo navegador.",
  "marketplace.plugin.pennylane.prompt.prompt-unpaid": "Liste as faturas de clientes que estão vencidas.",
  "marketplace.plugin.pennylane.prompt.prompt-expenses":
    "Resuma as despesas com fornecedores por categoria no último trimestre.",
  "marketplace.plugin.pennylane.prompt.prompt-revenue":
    "Como a receita deste mês se compara à do mesmo mês do ano passado?",
  "marketplace.plugin.picsart.tagline": "Ferramentas de imagem, vídeo e áudio com IA",
  "marketplace.plugin.picsart.description":
    "O Picsart permite que os agentes gerem e editem imagens, vídeos e áudio com ferramentas de IA, como remoção de fundo e ampliação. Algumas ferramentas usam créditos do Picsart.",
  "marketplace.plugin.picsart.app.app-picsart-mcp":
    "Geração e edição de imagens, vídeos e áudio, pelo servidor MCP do Picsart, com login pelo navegador.",
  "marketplace.plugin.picsart.prompt.prompt-remove-bg": "Remova o fundo desta foto de produto.",
  "marketplace.plugin.picsart.prompt.prompt-upscale": "Amplie esta imagem para o dobro do tamanho.",
  "marketplace.plugin.picsart.prompt.prompt-generate": "Gere uma imagem de banner para a inauguração de uma cafeteria.",
  "marketplace.plugin.pipedrive.tagline": "Negócios e contatos do CRM de vendas",
  "marketplace.plugin.pipedrive.description":
    "O Pipedrive permite que os agentes pesquisem e leiam negócios, contatos e atividades e criem e atualizem registros no CRM do usuário. Cada usuário entra na própria conta do Pipedrive pelo navegador.",
  "marketplace.plugin.pipedrive.app.app-pipedrive-mcp":
    "Gerenciamento de negócios, contatos e atividades, pelo servidor MCP do Pipedrive, com login pelo navegador.",
  "marketplace.plugin.pipedrive.prompt.prompt-pipeline": "Resuma meus negócios em aberto por etapa e valor.",
  "marketplace.plugin.pipedrive.prompt.prompt-stale": "Quais negócios não tiveram atividade nas últimas duas semanas?",
  "marketplace.plugin.pipedrive.prompt.prompt-activity":
    "Adicione uma atividade de ligação de acompanhamento para o negócio da Acme na próxima segunda-feira.",
  "marketplace.plugin.planetscale.tagline": "Bancos de dados, branches e insights de consultas",
  "marketplace.plugin.planetscale.description":
    "O PlanetScale permite que os agentes listem bancos de dados e branches, leiam esquemas e insights de consultas e executem consultas conforme o administrador da organização permitir. Cada usuário entra na própria conta do PlanetScale pelo navegador.",
  "marketplace.plugin.planetscale.app.app-planetscale-mcp":
    "Acesso a bancos de dados, branches, esquemas e insights de consultas, pelo servidor MCP do PlanetScale, com login pelo navegador.",
  "marketplace.plugin.planetscale.prompt.prompt-databases": "Liste meus bancos de dados e seus branches.",
  "marketplace.plugin.planetscale.prompt.prompt-slow-queries":
    "Quais consultas foram as mais lentas no branch main esta semana?",
  "marketplace.plugin.planetscale.prompt.prompt-schema": "Mostre o esquema da tabela users no branch main.",
  "marketplace.plugin.planningcenter.tagline": "Pessoas, cultos e grupos da igreja",
  "marketplace.plugin.planningcenter.description":
    "O Planning Center permite que os agentes leiam pessoas, planos de culto, grupos, inscrições, check-ins, calendário e dados de contribuições na organização do usuário. Cada usuário entra na própria conta do Planning Center pelo navegador.",
  "marketplace.plugin.planningcenter.app.app-planningcenter-mcp":
    "Pessoas, cultos, grupos e dados de contribuições, pelo servidor MCP do Planning Center, com login pelo navegador.",
  "marketplace.plugin.planningcenter.prompt.prompt-sunday":
    "Quem está escalado para servir neste domingo e quem ainda não confirmou?",
  "marketplace.plugin.planningcenter.prompt.prompt-checkins":
    "Como a frequência de check-ins mudou nos últimos dois meses?",
  "marketplace.plugin.planningcenter.prompt.prompt-groups": "Liste os grupos que se reúnem em noites de dias úteis.",
  "marketplace.plugin.plaud.tagline": "Gravações, transcrições e resumos",
  "marketplace.plugin.plaud.description":
    "O Plaud permite que os agentes pesquisem gravações e leiam transcrições e resumos de IA da conta do Plaud do usuário. Cada usuário entra na própria conta do Plaud pelo navegador.",
  "marketplace.plugin.plaud.app.app-plaud-mcp":
    "Busca de gravações, transcrições e resumos, pelo servidor MCP do Plaud, com login pelo navegador.",
  "marketplace.plugin.plaud.prompt.prompt-latest": "Resuma minha gravação mais recente.",
  "marketplace.plugin.plaud.prompt.prompt-search": "Encontre as gravações desta semana que mencionam o orçamento.",
  "marketplace.plugin.plaud.prompt.prompt-notes":
    "Escreva o rascunho de notas de reunião a partir da gravação de ontem, com decisões e itens de ação.",
  "marketplace.plugin.postman.tagline": "Coleções de API e workspaces",
  "marketplace.plugin.postman.description":
    "O Postman permite que os agentes leiam e atualizem workspaces, coleções, ambientes e especificações de API na conta do Postman do usuário. Cada usuário entra na própria conta do Postman pelo navegador.",
  "marketplace.plugin.postman.app.app-postman-mcp":
    "Acesso a workspaces, coleções, ambientes e especificações, pelo servidor MCP do Postman, com login pelo navegador.",
  "marketplace.plugin.postman.prompt.prompt-collections": "Liste as coleções do workspace da minha equipe.",
  "marketplace.plugin.postman.prompt.prompt-document":
    "Escreva a documentação das requisições da minha coleção Payments API.",
  "marketplace.plugin.postman.prompt.prompt-new-request":
    "Adicione uma requisição GET para buscar um usuário pelo ID na minha coleção Users.",
  "marketplace.plugin.profound.tagline": "Análises de visibilidade em buscas com IA",
  "marketplace.plugin.profound.description":
    "O Profound permite que os agentes leiam como uma marca aparece em mecanismos de resposta de IA, incluindo visibilidade, citações e dados de prompts. Cada usuário entra na própria conta do Profound pelo navegador.",
  "marketplace.plugin.profound.app.app-profound-mcp":
    "Relatórios de visibilidade, citações e prompts, pelo servidor MCP do Profound, com login pelo navegador.",
  "marketplace.plugin.profound.prompt.prompt-visibility":
    "Como mudou a visibilidade da nossa marca nas respostas de IA neste mês?",
  "marketplace.plugin.profound.prompt.prompt-citations":
    "Quais domínios são mais citados nas respostas sobre a nossa categoria?",
  "marketplace.plugin.profound.prompt.prompt-competitors":
    "Compare nossa visibilidade com a dos nossos três principais concorrentes.",
  "marketplace.plugin.public.tagline": "Contas de corretora e negociação",
  "marketplace.plugin.public.description":
    "O Public permite que os agentes leiam as contas, a carteira, o histórico de ordens e as cotações de mercado de um cliente do Public e visualizem e façam ordens. Cada usuário entra na própria conta do Public pelo navegador, e uma ordem feita por ele é uma ordem real, com dinheiro real.",
  "marketplace.plugin.public.app.app-public-mcp":
    "Contas, carteira, dados de mercado e ordens, pelo servidor MCP do Public, com login pelo navegador.",
  "marketplace.plugin.public.prompt.prompt-portfolio": "Resuma minha carteira do Public e como ela se moveu hoje.",
  "marketplace.plugin.public.prompt.prompt-quotes": "Quais são as cotações mais recentes de AAPL e MSFT?",
  "marketplace.plugin.public.prompt.prompt-orders": "Quais das minhas ordens foram executadas esta semana?",
  "marketplace.plugin.pylon.tagline": "Tickets de suporte ao cliente",
  "marketplace.plugin.pylon.description":
    "O Pylon permite que os agentes consultem e atualizem tickets de suporte, contas e contatos no workspace do Pylon do usuário conectado. Um administrador do Pylon precisa ativar antes o acesso MCP do workspace.",
  "marketplace.plugin.pylon.app.app-pylon-mcp":
    "Tickets de suporte, contas e contatos, pelo servidor MCP do Pylon, com login pelo navegador.",
  "marketplace.plugin.pylon.prompt.prompt-waiting": "Quais tickets de alta prioridade ainda aguardam nossa resposta?",
  "marketplace.plugin.pylon.prompt.prompt-account-issues": "Resuma os tickets em aberto da conta Acme.",
  "marketplace.plugin.pylon.prompt.prompt-draft-reply":
    "Escreva o rascunho de uma resposta ao ticket mais recente sobre erros de login.",
  "marketplace.plugin.qonto.tagline": "Banco empresarial e cartões",
  "marketplace.plugin.qonto.description":
    "O Qonto permite que os agentes leiam contas empresariais, saldos, cartões e transações e ajam sobre os dados do Qonto dentro das permissões do usuário conectado. Cada usuário entra na própria conta do Qonto pelo navegador.",
  "marketplace.plugin.qonto.app.app-qonto-mcp":
    "Contas, cartões e transações, pelo servidor MCP do Qonto, com login pelo navegador.",
  "marketplace.plugin.qonto.prompt.prompt-balances": "Qual é o saldo de cada uma das minhas contas do Qonto?",
  "marketplace.plugin.qonto.prompt.prompt-missing-receipts":
    "Liste as transações de cartão do mês passado que não têm comprovante.",
  "marketplace.plugin.qonto.prompt.prompt-spend-categories": "Resuma nossos gastos por categoria neste trimestre.",
  "marketplace.plugin.quo.tagline": "Ligações e mensagens de texto empresariais",
  "marketplace.plugin.quo.description":
    "O Quo (antigo OpenPhone) permite que os agentes leiam ligações, mensagens de texto, transcrições de ligações e contatos no workspace do Quo do usuário conectado e enviem mensagens. Cada usuário entra na própria conta do Quo pelo navegador.",
  "marketplace.plugin.quo.app.app-quo-mcp":
    "Ligações, mensagens, transcrições e contatos, pelo servidor MCP do Quo, com login pelo navegador.",
  "marketplace.plugin.quo.prompt.prompt-missed-calls": "Resuma as ligações que perdi ontem.",
  "marketplace.plugin.quo.prompt.prompt-last-call": "O que o cliente disse na minha última ligação com o Jordan?",
  "marketplace.plugin.quo.prompt.prompt-draft-text":
    "Escreva o rascunho de uma resposta por texto à mensagem não lida mais recente.",
  "marketplace.plugin.raindrop.tagline": "Favoritos e destaques",
  "marketplace.plugin.raindrop.description":
    "O Raindrop.io permite que os agentes pesquisem, salvem e organizem os favoritos, coleções, tags e destaques do usuário conectado. O servidor MCP está em beta e exige o plano Raindrop.io Pro.",
  "marketplace.plugin.raindrop.app.app-raindrop-mcp":
    "Favoritos, coleções, tags e destaques, pelo servidor MCP do Raindrop.io, com login pelo navegador.",
  "marketplace.plugin.raindrop.prompt.prompt-find-saved":
    "Encontre meus artigos salvos sobre desempenho do TypeScript.",
  "marketplace.plugin.raindrop.prompt.prompt-untagged": "Quais favoritos da minha coleção Unsorted não têm tags?",
  "marketplace.plugin.raindrop.prompt.prompt-highlights": "Resuma os destaques que salvei neste mês.",
  "marketplace.plugin.ramp.tagline": "Gastos, cartões e contas a pagar",
  "marketplace.plugin.ramp.description":
    "O Ramp permite que os agentes trabalhem com dados de gastos, como transações, cartões e contas a pagar, como o usuário conectado, dentro das permissões desse usuário. No login, o usuário escolhe acesso total ou somente leitura.",
  "marketplace.plugin.ramp.app.app-ramp-mcp":
    "Transações, cartões e contas a pagar, pelo servidor MCP do Ramp, com login pelo navegador.",
  "marketplace.plugin.ramp.prompt.prompt-missing-receipts":
    "Quais das minhas transações de cartão deste mês estão sem comprovante?",
  "marketplace.plugin.ramp.prompt.prompt-department-spend":
    "Resuma os gastos com o cartão corporativo por departamento no último trimestre.",
  "marketplace.plugin.ramp.prompt.prompt-bills": "Quais contas vencem nas próximas duas semanas?",
  "marketplace.plugin.readai.tagline": "Relatórios e transcrições de reuniões",
  "marketplace.plugin.readai.description":
    "O Read AI permite que os agentes pesquisem e leiam os relatórios, resumos, transcrições e itens de ação de reuniões do usuário conectado. Cada usuário entra na própria conta do Read AI pelo navegador.",
  "marketplace.plugin.readai.app.app-readai-mcp":
    "Relatórios, transcrições e itens de ação de reuniões, pelo servidor MCP do Read AI, com login pelo navegador.",
  "marketplace.plugin.readai.prompt.prompt-yesterday": "Resuma minhas reuniões de ontem.",
  "marketplace.plugin.readai.prompt.prompt-action-items": "Quais itens de ação foram atribuídos a mim esta semana?",
  "marketplace.plugin.readai.prompt.prompt-decision":
    "O que decidimos sobre a data de lançamento na última reunião de alinhamento de produto?",
  "marketplace.plugin.readwise.tagline": "Destaques e leituras salvas",
  "marketplace.plugin.readwise.description":
    "O Readwise permite que os agentes pesquisem os destaques do usuário conectado e leiam os documentos salvos no Readwise Reader. Cada usuário entra na própria conta do Readwise pelo navegador.",
  "marketplace.plugin.readwise.app.app-readwise-mcp":
    "Destaques e documentos do Reader, pelo servidor MCP do Readwise, com login pelo navegador.",
  "marketplace.plugin.readwise.prompt.prompt-topic-highlights": "Encontre meus destaques sobre formação de hábitos.",
  "marketplace.plugin.readwise.prompt.prompt-unread": "O que salvei no Reader esta semana que ainda não li?",
  "marketplace.plugin.readwise.prompt.prompt-book-summary": "Resuma os destaques do último livro que terminei.",
  "marketplace.plugin.refero.tagline": "Referências de design de UI",
  "marketplace.plugin.refero.description":
    "O Refero permite que os agentes pesquisem uma biblioteca de telas, fluxos e estilos de apps e sites reais como referência de design. Exige uma assinatura Refero Pro.",
  "marketplace.plugin.refero.app.app-refero-mcp":
    "Busca de referências de design, pelo servidor MCP do Refero, com login pelo navegador.",
  "marketplace.plugin.refero.prompt.prompt-onboarding": "Encontre telas de onboarding de apps de fintech.",
  "marketplace.plugin.refero.prompt.prompt-pricing":
    "Mostre páginas de preços que têm alternância entre mensal e anual.",
  "marketplace.plugin.refero.prompt.prompt-empty-states":
    "Encontre designs de estado vazio para um gerenciador de tarefas.",
  "marketplace.plugin.restream.tagline": "Transmissões ao vivo e gravações",
  "marketplace.plugin.restream.description":
    "O Restream permite que os agentes leiam e gerenciem eventos de transmissão, destinos, gravações, clipes e análises de transmissões na conta do usuário conectado. Cada usuário entra na própria conta do Restream pelo navegador.",
  "marketplace.plugin.restream.app.app-restream-mcp":
    "Eventos, destinos, gravações e análises, pelo servidor MCP do Restream, com login pelo navegador.",
  "marketplace.plugin.restream.prompt.prompt-upcoming": "Liste minhas próximas transmissões agendadas.",
  "marketplace.plugin.restream.prompt.prompt-viewers":
    "Qual dos meus destinos teve mais espectadores na minha última transmissão?",
  "marketplace.plugin.restream.prompt.prompt-recordings":
    "Encontre as gravações das minhas transmissões da semana passada.",
  "marketplace.plugin.riverside.tagline": "Gravações, clipes e transcrições",
  "marketplace.plugin.riverside.description":
    "O Riverside permite que os agentes pesquisem transcrições de gravações, criem clipes e editem gravações nos estúdios do usuário conectado. Exige o plano Riverside Grow ou superior.",
  "marketplace.plugin.riverside.app.app-riverside-mcp":
    "Gravações, clipes e transcrições, pelo servidor MCP do Riverside, com login pelo navegador.",
  "marketplace.plugin.riverside.prompt.prompt-find-topic":
    "Encontre onde meu convidado falou sobre preços no episódio da semana passada.",
  "marketplace.plugin.riverside.prompt.prompt-clip-ideas": "Sugira três clipes curtos da minha gravação mais recente.",
  "marketplace.plugin.riverside.prompt.prompt-transcript-summary":
    "Resuma a transcrição da minha gravação mais recente.",
  "marketplace.plugin.roam.tagline": "Notas e páginas em grafo",
  "marketplace.plugin.roam.description":
    "O Roam Research permite que os agentes pesquisem, leiam e adicionem blocos e páginas nos grafos do Roam do usuário conectado. Cada usuário entra na própria conta do Roam pelo navegador.",
  "marketplace.plugin.roam.app.app-roam-mcp":
    "Busca no grafo, páginas e blocos, pelo servidor MCP do Roam Research, com login pelo navegador.",
  "marketplace.plugin.roam.prompt.prompt-daily-notes": "O que escrevi nas minhas notas diárias esta semana?",
  "marketplace.plugin.roam.prompt.prompt-backlinks": "Encontre todos os blocos que apontam para [[Project Atlas]].",
  "marketplace.plugin.roam.prompt.prompt-add-notes":
    "Adicione um bloco com as notas da reunião de hoje à minha página diária.",
  "marketplace.plugin.runpod.tagline": "Pods de GPU e serverless",
  "marketplace.plugin.runpod.description":
    "O Runpod permite que os agentes listem e gerenciem pods, endpoints serverless, modelos e volumes de rede na conta do usuário conectado. Pods e endpoints que um agente cria usam o crédito da conta.",
  "marketplace.plugin.runpod.app.app-runpod-mcp":
    "Pods, endpoints serverless, modelos e volumes, pelo servidor MCP do Runpod, com login pelo navegador.",
  "marketplace.plugin.runpod.prompt.prompt-running-pods": "Liste meus pods em execução e seus tipos de GPU.",
  "marketplace.plugin.runpod.prompt.prompt-volumes": "Quais volumes de rede eu tenho e em quais data centers?",
  "marketplace.plugin.runpod.prompt.prompt-templates": "Mostre os modelos que criei.",
  "marketplace.plugin.runway.tagline": "Geração de imagens e vídeos com IA",
  "marketplace.plugin.runway.description":
    "O Runway permite que os agentes gerem imagens e vídeos com modelos do Runway na conta do usuário conectado. Cada geração usa créditos da conta.",
  "marketplace.plugin.runway.app.app-runway-mcp":
    "Geração de imagens e vídeos, pelo servidor MCP do Runway, com login pelo navegador.",
  "marketplace.plugin.runway.prompt.prompt-product-image":
    "Gere uma imagem quadrada de produto de uma caneca de cerâmica sobre uma mesa de madeira.",
  "marketplace.plugin.runway.prompt.prompt-short-video":
    "Faça um vídeo de 5 segundos de um barquinho de papel na chuva.",
  "marketplace.plugin.runway.prompt.prompt-image-to-video":
    "Transforme esta imagem em um vídeo curto com um movimento lento de câmera.",
  "marketplace.plugin.ryze.tagline": "Análises de campanhas de anúncios",
  "marketplace.plugin.ryze.description":
    "O Ryze AI permite que os agentes leiam e analisem o desempenho de campanhas do Google Ads e do Meta Ads nas contas de anúncios que o usuário conectado vincula ao Ryze AI.",
  "marketplace.plugin.ryze.app.app-ryze-mcp":
    "Análises do Google Ads e do Meta Ads, pelo servidor MCP do Ryze AI, com login pelo navegador.",
  "marketplace.plugin.ryze.prompt.prompt-cost-per-conversion":
    "Quais campanhas do Google Ads tiveram o maior custo por conversão na semana passada?",
  "marketplace.plugin.ryze.prompt.prompt-meta-roas": "Compare o gasto e o ROAS do Meta Ads nos últimos 30 dias.",
  "marketplace.plugin.ryze.prompt.prompt-low-performers":
    "Quais conjuntos de anúncios têm desempenho ruim o bastante para eu revisar?",
  "marketplace.plugin.salesloft.tagline": "Funil de vendas e cadências",
  "marketplace.plugin.salesloft.description":
    "O Salesloft permite que os agentes leiam pessoas, contas, cadências, ligações e negócios no workspace do Salesloft do usuário conectado. Cada usuário entra na própria conta do Salesloft pelo navegador.",
  "marketplace.plugin.salesloft.app.app-salesloft-mcp":
    "Pessoas, contas, cadências, ligações e negócios, pelo servidor MCP do Salesloft, com login pelo navegador.",
  "marketplace.plugin.salesloft.prompt.prompt-stale-deals":
    "Quais dos meus negócios ficaram sem atividade por duas semanas?",
  "marketplace.plugin.salesloft.prompt.prompt-call-summary": "Resuma minha última ligação com a conta Acme.",
  "marketplace.plugin.salesloft.prompt.prompt-replies": "Quais pessoas das minhas cadências responderam esta semana?",
  "marketplace.plugin.sanity.tagline": "Consultas de conteúdo e documentos",
  "marketplace.plugin.sanity.description":
    "O Sanity permite que os agentes executem consultas GROQ, leiam e editem documentos e pesquisem a documentação do Sanity nos projetos do usuário conectado. Cada usuário entra na própria conta do Sanity pelo navegador.",
  "marketplace.plugin.sanity.app.app-sanity-mcp":
    "Consultas GROQ, documentos e busca na documentação, pelo servidor MCP do Sanity, com login pelo navegador.",
  "marketplace.plugin.sanity.prompt.prompt-recent-posts":
    "Liste os posts de blog publicados neste mês no meu dataset de produção.",
  "marketplace.plugin.sanity.prompt.prompt-groq":
    "Escreva uma consulta GROQ para todos os produtos que não têm imagem.",
  "marketplace.plugin.sanity.prompt.prompt-draft-doc":
    'Crie o rascunho de um novo documento de artigo com o título "Notas da versão de primavera".',
  "marketplace.plugin.scrapecreators.tagline": "Dados públicos de redes sociais",
  "marketplace.plugin.scrapecreators.description":
    "O Scrape Creators permite que os agentes leiam perfis, posts e comentários públicos de plataformas sociais como TikTok, Instagram e YouTube. No login, o usuário informa no navegador uma chave de API do Scrape Creators, e cada solicitação consome créditos da conta.",
  "marketplace.plugin.scrapecreators.app.app-scrapecreators-mcp":
    "Perfis e posts públicos de redes sociais, pelo servidor MCP do Scrape Creators com login pelo navegador.",
  "marketplace.plugin.scrapecreators.prompt.prompt-latest-posts":
    "Busque os 10 posts mais recentes da conta @nasa no Instagram.",
  "marketplace.plugin.scrapecreators.prompt.prompt-followers":
    "Compare o número de seguidores de @nike e @adidas no TikTok.",
  "marketplace.plugin.scrapecreators.prompt.prompt-channel-videos":
    "Resuma os vídeos mais recentes do canal MKBHD no YouTube.",
  "marketplace.plugin.searchatlas.tagline": "Dados de SEO, conteúdo e anúncios",
  "marketplace.plugin.searchatlas.description":
    "O Search Atlas permite que os agentes leiam dados de SEO, auditoria de site, conteúdo e PPC na conta do Search Atlas do usuário conectado.",
  "marketplace.plugin.searchatlas.app.app-searchatlas-mcp":
    "Dados de SEO, auditoria de site, conteúdo e PPC, pelo servidor MCP do Search Atlas com login pelo navegador.",
  "marketplace.plugin.searchatlas.prompt.prompt-lost-rank":
    "Quais palavras-chave do meu site perderam posição esta semana?",
  "marketplace.plugin.searchatlas.prompt.prompt-audit":
    "Resuma os principais problemas da minha última auditoria de site.",
  "marketplace.plugin.searchatlas.prompt.prompt-outline": "Crie o esboço de um post de blog sobre SEO local.",
  "marketplace.plugin.semrush.tagline": "Dados de SEO e tráfego",
  "marketplace.plugin.semrush.description":
    "O Semrush permite que os agentes leiam dados de palavras-chave, domínios, backlinks e tráfego com a conta do Semrush do usuário conectado. As solicitações usam as unidades de API dessa conta.",
  "marketplace.plugin.semrush.app.app-semrush-mcp":
    "Dados de palavras-chave, domínios, backlinks e tráfego, pelo servidor MCP do Semrush com login pelo navegador.",
  "marketplace.plugin.semrush.prompt.prompt-competitors": "Quais domínios concorrem com notion.so na busca orgânica?",
  "marketplace.plugin.semrush.prompt.prompt-long-tail":
    "Encontre palavras-chave de cauda longa sobre tênis de corrida com baixa dificuldade.",
  "marketplace.plugin.semrush.prompt.prompt-backlinks": "Compare os perfis de backlinks de asana.com e monday.com.",
  "marketplace.plugin.seranking.tagline": "Dados de SEO e auditorias de site",
  "marketplace.plugin.seranking.description":
    "O SE Ranking permite que os agentes leiam dados de palavras-chave, backlinks, concorrentes e auditoria de site com a conta do SE Ranking do usuário conectado.",
  "marketplace.plugin.seranking.app.app-seranking-mcp":
    "Dados de palavras-chave, backlinks, concorrentes e auditoria, pelo servidor MCP do SE Ranking com login pelo navegador.",
  "marketplace.plugin.seranking.prompt.prompt-rankings":
    "Como as palavras-chave que eu acompanho se moveram esta semana?",
  "marketplace.plugin.seranking.prompt.prompt-competitor-keywords":
    "Para quais palavras-chave meu principal concorrente se posiciona e eu não?",
  "marketplace.plugin.seranking.prompt.prompt-audit-errors":
    "Liste os erros mais graves da minha última auditoria de site.",
  "marketplace.plugin.servicem8.tagline": "Serviços de campo",
  "marketplace.plugin.servicem8.description":
    "O ServiceM8 permite que os agentes consultem e atualizem trabalhos, clientes, orçamentos e agendas na conta do ServiceM8 do usuário conectado.",
  "marketplace.plugin.servicem8.app.app-servicem8-mcp":
    "Trabalhos, clientes, orçamentos e agendamento, pelo servidor MCP do ServiceM8 com login pelo navegador.",
  "marketplace.plugin.servicem8.prompt.prompt-tomorrow": "Quais trabalhos estão agendados para amanhã?",
  "marketplace.plugin.servicem8.prompt.prompt-open-quotes":
    "Liste os orçamentos enviados neste mês que ainda não foram aceitos.",
  "marketplace.plugin.servicem8.prompt.prompt-job-note":
    "Escreva o rascunho de uma nota de trabalho para o reparo hidráulico na 12 King Street.",
  "marketplace.plugin.smartlead.tagline": "Campanhas de cold email",
  "marketplace.plugin.smartlead.description":
    "O Smartlead permite que os agentes leiam e gerenciem campanhas de e-mail, leads e contas de envio, e consultem estatísticas de campanhas e entregabilidade, na conta do Smartlead do usuário conectado.",
  "marketplace.plugin.smartlead.app.app-smartlead-mcp":
    "Campanhas, leads e entregabilidade, pelo servidor MCP do Smartlead com login pelo navegador.",
  "marketplace.plugin.smartlead.prompt.prompt-reply-rates":
    "Quais campanhas tiveram a maior taxa de resposta na semana passada?",
  "marketplace.plugin.smartlead.prompt.prompt-warmup":
    "Quais das minhas contas de e-mail têm problemas de aquecimento?",
  "marketplace.plugin.smartlead.prompt.prompt-draft-sequence":
    "Crie o rascunho de uma sequência de follow-up de três etapas para uma nova campanha, mas não a inicie.",
  "marketplace.plugin.snaptrade.tagline": "Dados de carteira em corretoras",
  "marketplace.plugin.snaptrade.description":
    "O SnapTrade permite que os agentes leiam saldos, posições, ordens e atividade das contas de corretora que o usuário conectado vincula ao SnapTrade. Este servidor é somente leitura e não pode executar negociações.",
  "marketplace.plugin.snaptrade.app.app-snaptrade-mcp":
    "Saldos, posições, ordens e atividade, pelo servidor MCP do SnapTrade com login pelo navegador.",
  "marketplace.plugin.snaptrade.prompt.prompt-positions":
    "Resuma minhas posições em todas as contas de corretora conectadas.",
  "marketplace.plugin.snaptrade.prompt.prompt-balances":
    "Quanto há em caixa em cada uma das minhas contas de corretora?",
  "marketplace.plugin.snaptrade.prompt.prompt-activity": "Quais dividendos recebi no mês passado?",
  "marketplace.plugin.sonarqube.tagline": "Problemas de qualidade e segurança do código",
  "marketplace.plugin.sonarqube.description":
    "O SonarQube Cloud permite que os agentes leiam problemas, hotspots de segurança, status do quality gate e métricas de projetos nas organizações do usuário conectado. Este endereço é da região da UE do SonarQube Cloud.",
  "marketplace.plugin.sonarqube.app.app-sonarqube-mcp":
    "Problemas, hotspots de segurança e quality gates, pelo servidor MCP do SonarQube Cloud com login pelo navegador.",
  "marketplace.plugin.sonarqube.prompt.prompt-quality-gate":
    "O quality gate passou na branch principal do meu projeto?",
  "marketplace.plugin.sonarqube.prompt.prompt-critical-issues":
    "Liste os problemas críticos do meu projeto que ainda estão abertos.",
  "marketplace.plugin.sonarqube.prompt.prompt-hotspot":
    "Explique o hotspot de segurança mais recente do meu projeto e sugira uma correção.",
  "marketplace.plugin.spacefast.tagline": "Publique páginas como Spaces",
  "marketplace.plugin.spacefast.description":
    "O Spacefast permite que os agentes publiquem sites, relatórios e painéis como Spaces, além de listar e atualizar os Spaces do usuário conectado.",
  "marketplace.plugin.spacefast.app.app-spacefast-mcp":
    "Publicação e atualização de Spaces, pelo servidor MCP do Spacefast com login pelo navegador.",
  "marketplace.plugin.spacefast.prompt.prompt-publish-report": "Publique este relatório como um Space.",
  "marketplace.plugin.spacefast.prompt.prompt-list-spaces":
    "Liste meus Spaces e quando cada um foi atualizado pela última vez.",
  "marketplace.plugin.spacefast.prompt.prompt-bakery-site":
    "Crie um site de uma página para a minha padaria e publique-o como um Space.",
  "marketplace.plugin.speko.tagline": "Agentes de IA de voz",
  "marketplace.plugin.speko.description":
    "O Speko permite que os agentes criem e gerenciem agentes de IA de voz, e leiam suas chamadas, sessões, bases de conhecimento e avaliações, na conta do Speko do usuário conectado.",
  "marketplace.plugin.speko.app.app-speko-mcp":
    "Agentes de voz, chamadas e bases de conhecimento, pelo servidor MCP do Speko com login pelo navegador.",
  "marketplace.plugin.speko.prompt.prompt-list-agents": "Liste meus agentes de voz e seus números de telefone.",
  "marketplace.plugin.speko.prompt.prompt-today-calls": "Resuma as chamadas que meu agente de suporte atendeu hoje.",
  "marketplace.plugin.speko.prompt.prompt-draft-prompt":
    "Escreva o rascunho de um prompt de sistema para um agente de voz que agenda consultas odontológicas.",
  "marketplace.plugin.square.tagline": "Pagamentos, pedidos e catálogo",
  "marketplace.plugin.square.description":
    "O Square permite que os agentes leiam e gerenciem pagamentos, pedidos, itens de catálogo, clientes e estoque na conta do Square do vendedor conectado.",
  "marketplace.plugin.square.app.app-square-mcp":
    "Pagamentos, pedidos, catálogo e clientes, pelo servidor MCP do Square com login pelo navegador.",
  "marketplace.plugin.square.prompt.prompt-sales": "Qual foi o total das minhas vendas de ontem?",
  "marketplace.plugin.square.prompt.prompt-low-stock": "Quais itens do catálogo estão com estoque baixo?",
  "marketplace.plugin.square.prompt.prompt-regulars": "Quais clientes visitaram mais de cinco vezes neste mês?",
  "marketplace.plugin.statsig.tagline": "Feature gates e experimentos",
  "marketplace.plugin.statsig.description":
    "O Statsig permite que os agentes consultem feature gates, configurações dinâmicas, experimentos e métricas em um projeto do Statsig, e criem rascunhos de alterações que continuam sujeitas às regras de revisão do projeto. Cada usuário entra na própria conta do Statsig pelo navegador.",
  "marketplace.plugin.statsig.app.app-statsig-mcp":
    "Consulta e edição de feature gates, experimentos e métricas, pelo servidor MCP do Statsig com login pelo navegador.",
  "marketplace.plugin.statsig.prompt.prompt-stale-gates":
    "Quais feature gates estão totalmente liberados há mais de um mês e podem ser removidos?",
  "marketplace.plugin.statsig.prompt.prompt-experiment-results":
    "Resuma os resultados do experimento de checkout até agora.",
  "marketplace.plugin.statsig.prompt.prompt-gate-draft":
    "Crie o rascunho de um novo feature gate para a página de busca beta, voltado apenas para usuários internos.",
  "marketplace.plugin.sunsama.tagline": "Planejamento diário e tarefas",
  "marketplace.plugin.sunsama.description":
    "O Sunsama permite que os agentes leiam o plano do dia, criem e atualizem tarefas e subtarefas, e as organizem em canais. Cada usuário entra na própria conta do Sunsama pelo navegador.",
  "marketplace.plugin.sunsama.app.app-sunsama-mcp":
    "Gerenciamento de plano diário, tarefas e subtarefas, pelo servidor MCP do Sunsama com login pelo navegador.",
  "marketplace.plugin.sunsama.prompt.prompt-today": "O que está no meu plano de hoje e quanto tempo está planejado?",
  "marketplace.plugin.sunsama.prompt.prompt-backlog": "Quais tarefas do meu backlog não têm estimativa de tempo?",
  "marketplace.plugin.sunsama.prompt.prompt-add-task":
    "Adicione para amanhã uma tarefa de revisar o orçamento trimestral, com estimativa de 30 minutos.",
  "marketplace.plugin.superhuman.tagline": "E-mail e calendário",
  "marketplace.plugin.superhuman.description":
    "O Superhuman Mail permite que os agentes pesquisem a caixa de entrada, leiam conversas, redijam respostas e consultem eventos do calendário na conta do Superhuman conectada. Os rascunhos aparecem no Superhuman Mail para o usuário revisar.",
  "marketplace.plugin.superhuman.app.app-superhuman-mcp":
    "Busca na caixa de entrada, leitura de conversas, rascunhos de resposta e consulta ao calendário, pelo servidor MCP do Superhuman com login pelo navegador.",
  "marketplace.plugin.superhuman.prompt.prompt-inbox-summary":
    "Resuma os e-mails não lidos desta manhã que precisam de resposta.",
  "marketplace.plugin.superhuman.prompt.prompt-find-thread":
    "Encontre a conversa mais recente com a agência de design sobre a data de lançamento.",
  "marketplace.plugin.superhuman.prompt.prompt-draft-reply":
    "Escreva o rascunho de uma resposta para a Anna propondo uma reunião na quinta-feira à tarde.",
  "marketplace.plugin.superme.tagline": "Conselhos de pessoas experientes",
  "marketplace.plugin.superme.description":
    "O SuperMe permite que os agentes façam perguntas a perfis de IA que profissionais treinam com seus próprios textos e trabalhos, e recebam respostas baseadas na experiência deles. Cada usuário entra na própria conta do SuperMe pelo navegador.",
  "marketplace.plugin.superme.app.app-superme-mcp":
    "Perguntas aos perfis de IA de especialistas, pelo servidor MCP do SuperMe com login pelo navegador.",
  "marketplace.plugin.superme.prompt.prompt-pricing-advice":
    "Pergunte a pessoas que já tiveram startups B2B como definiram seus primeiros preços.",
  "marketplace.plugin.superme.prompt.prompt-hiring":
    "O que gerentes de engenharia experientes dizem sobre contratar o primeiro engenheiro de plataforma?",
  "marketplace.plugin.superme.prompt.prompt-fundraise":
    "Encontre pessoas que já captaram uma rodada seed e resuma os conselhos delas sobre atualizações para investidores.",
  "marketplace.plugin.supermemory.tagline": "Memória entre conversas",
  "marketplace.plugin.supermemory.description":
    "O Supermemory permite que os agentes salvem fatos e preferências e os recuperem depois, em outras conversas e ferramentas. Cada usuário entra na própria conta do Supermemory pelo navegador.",
  "marketplace.plugin.supermemory.app.app-supermemory-mcp":
    "Salvar e recuperar memórias, pelo servidor MCP do Supermemory com login pelo navegador.",
  "marketplace.plugin.supermemory.prompt.prompt-recall":
    "O que você lembra sobre minhas preferências para revisões de código?",
  "marketplace.plugin.supermemory.prompt.prompt-save":
    "Lembre-se de que o banco de dados de staging será movido para a nova região na semana que vem.",
  "marketplace.plugin.supermemory.prompt.prompt-project":
    "O que decidimos sobre o projeto de onboarding no mês passado?",
  "marketplace.plugin.svelte.tagline": "Documentação do Svelte e SvelteKit",
  "marketplace.plugin.svelte.description":
    "O Svelte oferece aos agentes a documentação atual do Svelte 5 e do SvelteKit, verifica problemas em componentes Svelte e gera links do Playground. Não precisa de conta nem de chave.",
  "marketplace.plugin.svelte.app.app-svelte-mcp":
    "Documentação do Svelte, verificação de componentes e links do Playground, pelo servidor MCP do Svelte sem login.",
  "marketplace.plugin.svelte.prompt.prompt-runes": "Como migro este componente de stores para runes?",
  "marketplace.plugin.svelte.prompt.prompt-autofix": "Verifique problemas neste componente Svelte e sugira correções.",
  "marketplace.plugin.svelte.prompt.prompt-load": "Como carrego dados no servidor em uma página do SvelteKit?",
  "marketplace.plugin.syncro.tagline": "Tickets e ativos de MSP",
  "marketplace.plugin.syncro.description":
    "O Syncro permite que os agentes leiam e atualizem tickets, clientes, ativos e faturas na conta do Syncro PSA e RMM. Cada usuário entra na própria conta do Syncro pelo navegador.",
  "marketplace.plugin.syncro.app.app-syncro-mcp":
    "Acesso a tickets, clientes, ativos e faturas, pelo servidor MCP do Syncro com login pelo navegador.",
  "marketplace.plugin.syncro.prompt.prompt-open-tickets": "Quais tickets abertos estão sem atualização há três dias?",
  "marketplace.plugin.syncro.prompt.prompt-customer-assets":
    "Liste os ativos do cliente Acme Dental e o último check-in de cada um.",
  "marketplace.plugin.syncro.prompt.prompt-ticket-note":
    "Escreva o rascunho de uma nota no ticket da impressora resumindo as etapas realizadas até agora.",
  "marketplace.plugin.tableau.tagline": "Análises do Tableau Cloud",
  "marketplace.plugin.tableau.description":
    "O Tableau permite que os agentes encontrem fontes de dados publicadas, façam consultas nelas e leiam pastas de trabalho, visualizações e métricas do Pulse no Tableau Cloud, com as permissões do usuário conectado. Cada usuário entra no próprio site do Tableau Cloud pelo navegador.",
  "marketplace.plugin.tableau.app.app-tableau-mcp":
    "Consultas a fontes de dados, busca de pastas de trabalho e visualizações e métricas do Pulse, pelo servidor MCP do Tableau com login pelo navegador.",
  "marketplace.plugin.tableau.prompt.prompt-sales-region":
    "Qual região teve as maiores vendas no último trimestre na fonte de dados Superstore?",
  "marketplace.plugin.tableau.prompt.prompt-find-dashboard":
    "Encontre os painéis sobre churn de clientes e diga quem é o responsável por eles.",
  "marketplace.plugin.tableau.prompt.prompt-metric-trend":
    "Como a métrica de usuários ativos semanais mudou no último mês?",
  "marketplace.plugin.tavily.tagline": "Busca na web para agentes",
  "marketplace.plugin.tavily.description":
    "O Tavily permite que os agentes pesquisem na web, extraiam o conteúdo de páginas e rastreiem ou mapeiem um site. Cada usuário entra na própria conta do Tavily pelo navegador, e as buscas usam os créditos dessa conta.",
  "marketplace.plugin.tavily.app.app-tavily-mcp":
    "Busca na web, extração de páginas e rastreamento de sites, pelo servidor MCP do Tavily com login pelo navegador.",
  "marketplace.plugin.tavily.prompt.prompt-news":
    "Pesquise as notícias desta semana sobre a regulamentação de IA da UE e resuma com as fontes.",
  "marketplace.plugin.tavily.prompt.prompt-extract": "Extraia a tabela de preços da página de preços do fornecedor.",
  "marketplace.plugin.tavily.prompt.prompt-site-map":
    "Mapeie o site de documentação e liste as páginas sobre autenticação.",
  "marketplace.plugin.tessie.tagline": "Dados de veículos Tesla",
  "marketplace.plugin.tessie.description":
    "O Tessie permite que os agentes leiam o estado dos veículos Tesla do usuário, como bateria, carregamento, localização e histórico de viagens, e enviem comandos ao veículo que a conta permitir. Cada usuário se conecta com um token de acesso da própria conta do Tessie. O token pode controlar os veículos, então entregue-o apenas a agentes em que você confia.",
  "marketplace.plugin.tessie.app.app-tessie-mcp":
    "Estado do veículo, histórico de viagens e comandos ao veículo, pelo servidor MCP do Tessie com token de acesso.",
  "marketplace.plugin.tessie.prompt.prompt-battery": "Qual é o nível de bateria e a autonomia do meu carro agora?",
  "marketplace.plugin.tessie.prompt.prompt-drives":
    "Resuma minhas viagens da semana passada, com distância e energia usada.",
  "marketplace.plugin.tessie.prompt.prompt-charging": "Quanto carreguei em casa neste mês?",
  "marketplace.plugin.tinyfish.tagline": "Busca e navegação na web",
  "marketplace.plugin.tinyfish.description":
    "O TinyFish permite que os agentes pesquisem na web, busquem páginas e executem agentes de navegador que navegam em sites e extraem dados. Cada usuário entra na própria conta do TinyFish pelo navegador, e as execuções de navegador e de agentes usam os créditos dessa conta.",
  "marketplace.plugin.tinyfish.app.app-tinyfish-mcp":
    "Busca na web, obtenção de páginas e agentes de navegador, pelo servidor MCP do TinyFish com login pelo navegador.",
  "marketplace.plugin.tinyfish.prompt.prompt-compare-prices":
    "Compare os preços anunciados deste modelo de notebook em três sites de varejo.",
  "marketplace.plugin.tinyfish.prompt.prompt-extract-list":
    "Reúna os nomes e as datas dos próximos eventos deste site de conferência.",
  "marketplace.plugin.tinyfish.prompt.prompt-search":
    "Pesquise avaliações recentes de mesas ajustáveis para trabalhar em pé e resuma-as.",
  "marketplace.plugin.tradingview.tagline": "Dados e análises de mercado",
  "marketplace.plugin.tradingview.description":
    "O TradingView permite que os agentes leiam dados e análises de mercado de símbolos, como preços e indicadores técnicos, com a conta do TradingView conectada. Não executa negociações.",
  "marketplace.plugin.tradingview.app.app-tradingview-mcp":
    "Dados de mercado e análise técnica, pelo servidor MCP do TradingView com login pelo navegador.",
  "marketplace.plugin.tradingview.prompt.prompt-symbol-overview":
    "Faça uma visão geral do comportamento do preço da AAPL no último mês.",
  "marketplace.plugin.tradingview.prompt.prompt-indicators":
    "O que o RSI e as médias móveis mostram para BTCUSD no gráfico diário?",
  "marketplace.plugin.tradingview.prompt.prompt-compare": "Compare o desempenho no ano do S&P 500 e do Nasdaq 100.",
  "marketplace.plugin.transcriptapi.tagline": "Transcrições do YouTube",
  "marketplace.plugin.transcriptapi.description":
    "O TranscriptAPI permite que os agentes obtenham transcrições de vídeos do YouTube e pesquisem vídeos e canais do YouTube. Cada usuário entra na própria conta do TranscriptAPI pelo navegador, e as solicitações usam os créditos dessa conta.",
  "marketplace.plugin.transcriptapi.app.app-transcriptapi-mcp":
    "Transcrições do YouTube e busca de vídeos, pelo servidor MCP do TranscriptAPI com login pelo navegador.",
  "marketplace.plugin.transcriptapi.prompt.prompt-summarize-video":
    "Obtenha a transcrição deste vídeo do YouTube e resuma os pontos principais.",
  "marketplace.plugin.transcriptapi.prompt.prompt-quotes":
    "Encontre o que o palestrante diz sobre preços nesta palestra, com marcações de tempo.",
  "marketplace.plugin.transcriptapi.prompt.prompt-channel-videos":
    "Liste os vídeos mais recentes deste canal e seus temas.",
  "marketplace.plugin.truthifi.tagline": "Informações sobre contas de investimento",
  "marketplace.plugin.truthifi.description":
    "O Truthifi permite que os agentes leiam as contas de investimento vinculadas do usuário, suas posições, taxas e desempenho. O acesso é somente leitura, e cada usuário entra na própria conta do Truthifi pelo navegador.",
  "marketplace.plugin.truthifi.app.app-truthifi-mcp":
    "Dados de contas de investimento somente leitura, pelo servidor MCP do Truthifi com login pelo navegador.",
  "marketplace.plugin.truthifi.prompt.prompt-allocation": "Qual é a minha alocação de ativos atual em todas as contas?",
  "marketplace.plugin.truthifi.prompt.prompt-fees": "Quais dos meus fundos têm as taxas mais altas?",
  "marketplace.plugin.truthifi.prompt.prompt-performance":
    "Como foi o desempenho da minha carteira neste ano em comparação com o ano passado?",
  "marketplace.plugin.turso.tagline": "Bancos de dados do Turso Cloud",
  "marketplace.plugin.turso.description":
    "O Turso permite que os agentes listem e gerenciem bancos de dados em uma conta do Turso Cloud e executem SQL neles. Cada usuário entra na própria conta do Turso pelo navegador.",
  "marketplace.plugin.turso.app.app-turso-mcp":
    "Gerenciamento de bancos de dados e consultas SQL, pelo servidor MCP do Turso com login pelo navegador.",
  "marketplace.plugin.turso.prompt.prompt-list-dbs":
    "Liste meus bancos de dados do Turso e as regiões em que eles rodam.",
  "marketplace.plugin.turso.prompt.prompt-schema": "Mostre o esquema das tabelas do banco de dados do app.",
  "marketplace.plugin.turso.prompt.prompt-query":
    "Quantos usuários se cadastraram nos últimos sete dias, a partir da tabela users?",
  "marketplace.plugin.twilio-docs.tagline": "Documentação da API do Twilio",
  "marketplace.plugin.twilio-docs.description":
    "O Twilio Docs permite que os agentes pesquisem a documentação do Twilio e leiam os esquemas completos de parâmetros das operações da API do Twilio, como Messaging, Voice e Verify. Não precisa de conta nem de chave.",
  "marketplace.plugin.twilio-docs.app.app-twilio-docs-mcp":
    "Consulta à documentação do Twilio e aos esquemas da API, pelo servidor MCP do Twilio sem login.",
  "marketplace.plugin.twilio-docs.prompt.prompt-send-sms":
    "Quais parâmetros a API do Twilio exige para enviar um SMS com callback de status?",
  "marketplace.plugin.twilio-docs.prompt.prompt-verify":
    "Como inicio e verifico uma verificação de telefone com o Twilio Verify?",
  "marketplace.plugin.twilio-docs.prompt.prompt-a2p": "O que preciso registrar para mensagens A2P 10DLC nos EUA?",
  "marketplace.plugin.typeform.tagline": "Formulários e respostas",
  "marketplace.plugin.typeform.description":
    "O Typeform permite que os agentes criem e editem formulários, e leiam e analisem as respostas dos formulários na conta conectada. Cada usuário entra na própria conta do Typeform pelo navegador.",
  "marketplace.plugin.typeform.app.app-typeform-mcp":
    "Criação de formulários e análise de respostas, pelo servidor MCP do Typeform com login pelo navegador.",
  "marketplace.plugin.typeform.prompt.prompt-summarize-responses":
    "Resuma as respostas do formulário de feedback de clientes deste mês.",
  "marketplace.plugin.typeform.prompt.prompt-draft-form":
    "Crie o rascunho de um formulário de inscrição em evento com cinco perguntas.",
  "marketplace.plugin.typeform.prompt.prompt-low-scores":
    "Quais respondentes deram nota abaixo de 6 e o que eles disseram?",
  "marketplace.plugin.typefully.tagline": "Rascunhos de posts sociais",
  "marketplace.plugin.typefully.description":
    "O Typefully permite que os agentes escrevam e editem rascunhos, gerenciem a fila de publicação e agendem posts para as contas sociais do usuário conectado. Cada usuário entra na própria conta do Typefully pelo navegador.",
  "marketplace.plugin.typefully.app.app-typefully-mcp":
    "Escrita de rascunhos, gerenciamento de fila e agendamento, pelo servidor MCP do Typefully com login pelo navegador.",
  "marketplace.plugin.typefully.prompt.prompt-thread-draft":
    "Escreva o rascunho de uma thread sobre o que lançamos esta semana, com base nestas notas da versão.",
  "marketplace.plugin.typefully.prompt.prompt-queue": "Quais posts estão na minha fila para os próximos sete dias?",
  "marketplace.plugin.typefully.prompt.prompt-rewrite":
    "Reescreva meu rascunho mais recente para ficar mais curto e mais claro.",
  "marketplace.plugin.ubersuggest.tagline": "Pesquisa de palavras-chave para SEO",
  "marketplace.plugin.ubersuggest.description":
    "O Ubersuggest permite que os agentes leiam ideias de palavras-chave, volume de busca, tráfego de domínios, backlinks e dados de auditoria de site. O acesso é somente leitura, e cada usuário entra na própria conta do Ubersuggest pelo navegador.",
  "marketplace.plugin.ubersuggest.app.app-ubersuggest-mcp":
    "Dados de palavras-chave, tráfego, backlinks e auditoria de site, pelo servidor MCP da NP Digital com login pelo navegador.",
  "marketplace.plugin.ubersuggest.prompt.prompt-keywords":
    "Encontre ideias de palavras-chave para software de gerenciamento de projetos, com o volume de busca.",
  "marketplace.plugin.ubersuggest.prompt.prompt-competitor":
    "Quais são as páginas principais do domínio de um concorrente por tráfego estimado?",
  "marketplace.plugin.ubersuggest.prompt.prompt-backlinks":
    "Resuma os backlinks do meu site e os domínios de referência mais fortes.",
  "marketplace.plugin.upwork.tagline": "Vagas e talentos freelancers",
  "marketplace.plugin.upwork.description":
    "O Upwork permite que os agentes pesquisem vagas e freelancers, redijam anúncios de vagas e revisem propostas e contratos na conta do Upwork conectada. Cada usuário entra na própria conta do Upwork pelo navegador.",
  "marketplace.plugin.upwork.app.app-upwork-mcp":
    "Busca de vagas e talentos, rascunhos de anúncios e revisão de propostas, pelo servidor MCP do Upwork com login pelo navegador.",
  "marketplace.plugin.upwork.prompt.prompt-find-talent":
    "Encontre desenvolvedores React freelancers com boas avaliações e valor abaixo de $80 por hora.",
  "marketplace.plugin.upwork.prompt.prompt-draft-job":
    "Escreva o rascunho de um anúncio de vaga para um projeto de design de logo de duas semanas.",
  "marketplace.plugin.upwork.prompt.prompt-proposals":
    "Resuma as propostas da minha vaga de entrada de dados e classifique-as.",
  "marketplace.plugin.videogen.tagline": "Criação de vídeo com IA",
  "marketplace.plugin.videogen.description":
    "O VideoGen permite que os agentes criem vídeos, imagens, locuções e músicas a partir de um roteiro ou prompt na conta do VideoGen conectada. Cada usuário entra na própria conta do VideoGen pelo navegador.",
  "marketplace.plugin.videogen.app.app-videogen-mcp":
    "Geração de vídeo, imagem e locução, pelo servidor MCP do VideoGen com login pelo navegador.",
  "marketplace.plugin.videogen.prompt.prompt-explainer":
    "Crie um vídeo explicativo de 60 segundos a partir desta descrição de produto.",
  "marketplace.plugin.videogen.prompt.prompt-voiceover":
    "Crie uma locução para este roteiro com uma voz calma e clara.",
  "marketplace.plugin.videogen.prompt.prompt-social-clip":
    "Transforme este post de blog em um vídeo vertical curto para redes sociais.",
  "marketplace.plugin.vidiq.tagline": "Pesquisa e análises do YouTube",
  "marketplace.plugin.vidiq.description":
    "O vidIQ permite que os agentes leiam estatísticas de canais e vídeos do YouTube, dados de palavras-chave e tendências. O acesso é somente leitura, e cada usuário entra na própria conta do vidIQ pelo navegador.",
  "marketplace.plugin.vidiq.app.app-vidiq-mcp":
    "Análises de canais do YouTube e pesquisa de palavras-chave, pelo servidor MCP do vidIQ com login pelo navegador.",
  "marketplace.plugin.vidiq.prompt.prompt-top-videos":
    "Quais dos meus vídeos tiveram mais visualizações nos últimos 90 dias?",
  "marketplace.plugin.vidiq.prompt.prompt-keywords":
    "Encontre ideias de palavras-chave para um vídeo sobre espresso caseiro, com o nível de concorrência.",
  "marketplace.plugin.vidiq.prompt.prompt-competitors":
    "Compare o crescimento do meu canal com o de dois canais semelhantes.",
  "marketplace.plugin.webflow.tagline": "Sites e conteúdo de CMS",
  "marketplace.plugin.webflow.description":
    "O Webflow permite que os agentes leiam e atualizem sites, páginas e coleções de CMS nos workspaces do Webflow que o usuário conectado autorizar. Cada usuário entra na própria conta do Webflow pelo navegador.",
  "marketplace.plugin.webflow.app.app-webflow-mcp":
    "Gerenciamento de sites, páginas e CMS, pelo servidor MCP do Webflow com login pelo navegador.",
  "marketplace.plugin.webflow.prompt.prompt-cms-items":
    "Liste os itens em rascunho da coleção do blog e quando foram editados pela última vez.",
  "marketplace.plugin.webflow.prompt.prompt-seo-check": "Quais páginas do meu site não têm meta description?",
  "marketplace.plugin.webflow.prompt.prompt-draft-post":
    "Crie no CMS um rascunho de post de blog a partir destas notas.",
  "marketplace.plugin.wellnessproject.tagline": "Dados de fitness e saúde",
  "marketplace.plugin.wellnessproject.description":
    "O Wellness Project permite que os agentes leiam e registrem treinos, nutrição, sono, medidas corporais e dados de dispositivos vestíveis na conta conectada. Cada usuário entra na própria conta do Wellness Project pelo navegador.",
  "marketplace.plugin.wellnessproject.app.app-wellnessproject-mcp":
    "Dados de treino, nutrição, sono e dispositivos vestíveis, pelo servidor MCP do Wellness Project com login pelo navegador.",
  "marketplace.plugin.wellnessproject.prompt.prompt-training-week":
    "Resuma meu volume de treino desta semana em comparação com a semana passada.",
  "marketplace.plugin.wellnessproject.prompt.prompt-sleep-trend": "Como meu sono mudou no último mês?",
  "marketplace.plugin.wellnessproject.prompt.prompt-log-workout":
    "Registre o treino de hoje: 5 séries de 5 agachamentos com 100 kg.",
  "marketplace.plugin.whop.tagline": "Produtos digitais e assinaturas",
  "marketplace.plugin.whop.description":
    "O Whop permite que os agentes leiam e alterem dados em tempo real na conta do Whop conectada, como produtos, assinaturas e pagamentos, e pesquisem a documentação para desenvolvedores do Whop. Cada usuário entra na própria conta do Whop pelo navegador.",
  "marketplace.plugin.whop.app.app-whop-mcp":
    "Dados do Whop em tempo real e busca na documentação, pelo servidor MCP do Whop com login pelo navegador.",
  "marketplace.plugin.whop.prompt.prompt-members": "Quantas assinaturas ativas cada um dos meus produtos tem?",
  "marketplace.plugin.whop.prompt.prompt-revenue": "Resuma os pagamentos dos últimos 30 dias por produto.",
  "marketplace.plugin.whop.prompt.prompt-api-docs":
    "Como verifico um webhook do Whop no meu app? Consulte a documentação.",
  "marketplace.plugin.windsor.tagline": "Dados de marketing de várias fontes",
  "marketplace.plugin.windsor.description":
    "O Windsor.ai permite que os agentes consultem dados de marketing e análise das fontes conectadas à conta do Windsor.ai do usuário, como Google Ads, Meta Ads, GA4 e HubSpot. Cada usuário entra na própria conta do Windsor.ai pelo navegador.",
  "marketplace.plugin.windsor.app.app-windsor-mcp":
    "Consultas a dados de marketing e análise, pelo servidor MCP do Windsor.ai com login pelo navegador.",
  "marketplace.plugin.windsor.prompt.prompt-ad-spend":
    "Compare o gasto com anúncios e as conversões entre Google Ads e Meta Ads no mês passado.",
  "marketplace.plugin.windsor.prompt.prompt-campaigns":
    "Quais campanhas tiveram o maior custo por aquisição neste trimestre?",
  "marketplace.plugin.windsor.prompt.prompt-traffic": "Resuma as sessões do GA4 por canal nos últimos 30 dias.",
  "marketplace.plugin.withings.tagline": "Medições de saúde",
  "marketplace.plugin.withings.description":
    "O Withings permite que os agentes leiam os dados de peso, composição corporal, pressão arterial, sono e atividade do usuário, e registrem medições depois que o usuário aprovar. Exige uma assinatura Withings+ ativa, e cada usuário entra na própria conta do Withings pelo navegador.",
  "marketplace.plugin.withings.app.app-withings-mcp":
    "Dados de peso, pressão arterial, sono e atividade, pelo servidor MCP do Withings com login pelo navegador.",
  "marketplace.plugin.withings.prompt.prompt-weight-trend": "Como meu peso mudou nos últimos três meses?",
  "marketplace.plugin.withings.prompt.prompt-blood-pressure":
    "Resuma minhas medições de pressão arterial do último mês para o meu médico.",
  "marketplace.plugin.withings.prompt.prompt-sleep-steps":
    "Eu dormi melhor nos dias em que caminhei mais de 8.000 passos?",
  "marketplace.plugin.wix.tagline": "Sites Wix e documentação para desenvolvedores",
  "marketplace.plugin.wix.description":
    "O Wix permite que os agentes pesquisem a documentação para desenvolvedores do Wix, listem os sites da conta conectada e chamem APIs do Wix em um site selecionado. Cada usuário entra na própria conta do Wix pelo navegador.",
  "marketplace.plugin.wix.app.app-wix-mcp":
    "Busca na documentação do Wix, consulta de sites e chamadas de API do site, pelo servidor MCP do Wix com login pelo navegador.",
  "marketplace.plugin.wix.prompt.prompt-list-sites":
    "Liste os sites da minha conta Wix e quando cada um foi publicado pela última vez.",
  "marketplace.plugin.wix.prompt.prompt-api-docs":
    "Como consulto produtos da loja com a API REST do Wix? Mostre um exemplo de solicitação.",
  "marketplace.plugin.wix.prompt.prompt-bookings":
    "Quais serviços do Bookings meu site oferece e quanto cada um custa?",
  "marketplace.plugin.wordpress.tagline": "Sites e posts do WordPress.com",
  "marketplace.plugin.wordpress.description":
    "O WordPress.com permite que os agentes leiam posts, páginas, comentários e configurações do site, e redijam conteúdo nos sites da conta conectada. Cada usuário entra na própria conta do WordPress.com pelo navegador e escolhe acesso total ou somente leitura.",
  "marketplace.plugin.wordpress.app.app-wordpress-mcp":
    "Acesso a sites, posts e comentários, pelo servidor MCP do WordPress.com com login pelo navegador.",
  "marketplace.plugin.wordpress.prompt.prompt-recent-posts":
    "Liste meus dez posts mais recentes e o status de publicação de cada um.",
  "marketplace.plugin.wordpress.prompt.prompt-comments": "Quais comentários do meu site estão aguardando moderação?",
  "marketplace.plugin.wordpress.prompt.prompt-draft-post":
    "Escreva o rascunho de um post sobre nosso horário de funcionamento na primavera, mas não o publique.",
  "marketplace.plugin.workable.tagline": "Pipeline de contratação e RH",
  "marketplace.plugin.workable.description":
    "O Workable permite que os agentes consultem vagas, candidatos e etapas do pipeline, e leiam registros de funcionários e de folgas na conta conectada. As permissões do usuário conectado no Workable limitam o que o agente pode ver e fazer.",
  "marketplace.plugin.workable.app.app-workable-mcp":
    "Acesso a vagas, candidatos e registros de RH, pelo servidor MCP do Workable com login pelo navegador.",
  "marketplace.plugin.workable.prompt.prompt-open-jobs":
    "Liste nossas vagas abertas e quantos candidatos há em cada etapa.",
  "marketplace.plugin.workable.prompt.prompt-candidate-summary":
    "Resuma os candidatos na etapa de entrevista para a vaga de engenheiro de backend.",
  "marketplace.plugin.workable.prompt.prompt-time-off": "Quem da equipe estará de folga na semana que vem?",
  "marketplace.plugin.workos.tagline": "Administração de autenticação e SSO",
  "marketplace.plugin.workos.description":
    "O WorkOS permite que os agentes gerenciem organizações, usuários, conexões SSO e diretórios, e revisem a atividade recente de login no workspace do WorkOS conectado. O agente age com o papel do próprio usuário no painel e usa o ambiente sandbox por padrão.",
  "marketplace.plugin.workos.app.app-workos-mcp":
    "Gerenciamento de organizações, usuários, SSO e diretórios, pelo servidor MCP do WorkOS com login pelo navegador.",
  "marketplace.plugin.workos.prompt.prompt-draft-sso":
    "Quais conexões SSO ainda estão em rascunho e de quais organizações?",
  "marketplace.plugin.workos.prompt.prompt-directory-sync": "Quais diretórios não sincronizaram na última semana?",
  "marketplace.plugin.workos.prompt.prompt-sign-in-activity":
    "Mostre as tentativas de login suspeitas das últimas 24 horas.",
  "marketplace.plugin.wpvibe.tagline": "Gerenciamento de WordPress auto-hospedado",
  "marketplace.plugin.wpvibe.description":
    "O WPVibe permite que os agentes leiam e editem posts, mídia, campos de SEO, dados do WooCommerce e arquivos de tema em um site WordPress auto-hospedado que executa o plugin WPVibe. Cada usuário entra na própria conta do WPVibe pelo navegador e autoriza o seu site.",
  "marketplace.plugin.wpvibe.app.app-wpvibe-mcp":
    "Acesso a conteúdo, mídia e loja do WordPress, pelo servidor MCP do WPVibe com login pelo navegador.",
  "marketplace.plugin.wpvibe.prompt.prompt-seo-audit": "Quais posts publicados não têm meta description?",
  "marketplace.plugin.wpvibe.prompt.prompt-draft-page":
    "Escreva uma página Sobre a partir destas notas e salve-a como rascunho.",
  "marketplace.plugin.wpvibe.prompt.prompt-low-stock":
    "Liste os produtos do WooCommerce com menos de cinco itens em estoque.",
  "marketplace.plugin.ynab.tagline": "Revisão de orçamento e gastos",
  "marketplace.plugin.ynab.description":
    "O YNAB permite que os agentes leiam os orçamentos, categorias, contas e transações da conta conectada, para responder perguntas sobre gastos e planos. Cada usuário entra na própria conta do YNAB pelo navegador.",
  "marketplace.plugin.ynab.app.app-ynab-mcp":
    "Consulta de orçamentos, categorias e transações, pelo servidor MCP do YNAB com login pelo navegador.",
  "marketplace.plugin.ynab.prompt.prompt-overspent": "Quais categorias estouraram o orçamento neste mês?",
  "marketplace.plugin.ynab.prompt.prompt-dining": "Quanto gastei comendo fora em cada um dos últimos três meses?",
  "marketplace.plugin.ynab.prompt.prompt-uncategorized":
    "Liste as transações das últimas duas semanas que não têm categoria.",
  "marketplace.plugin.you.tagline": "Busca e pesquisa na web",
  "marketplace.plugin.you.description":
    "O You.com permite que os agentes pesquisem na web, leiam o conteúdo de páginas e executem pesquisas em várias etapas com fontes citadas. Cada usuário entra na própria conta do You.com pelo navegador.",
  "marketplace.plugin.you.app.app-you-mcp":
    "Busca na web, conteúdo de páginas e pesquisa, pelo servidor MCP do You.com com login pelo navegador.",
  "marketplace.plugin.you.prompt.prompt-news": "O que mudou na regulamentação de IA da UE neste mês? Cite as fontes.",
  "marketplace.plugin.you.prompt.prompt-compare":
    "Compare os preços atuais dos três maiores provedores de Postgres gerenciado.",
  "marketplace.plugin.you.prompt.prompt-read-page": "Leia este artigo e resuma suas principais afirmações.",
  "marketplace.plugin.zapier.tagline": "Ações em apps conectados",
  "marketplace.plugin.zapier.description":
    "O Zapier permite que os agentes executem ações nos apps que o usuário conectado ligou no Zapier, como encontrar uma linha de planilha ou redigir um e-mail. Cada usuário entra na própria conta do Zapier pelo navegador e escolhe as ações que o agente pode usar.",
  "marketplace.plugin.zapier.app.app-zapier-mcp":
    "Ações em apps conectados, pelo servidor MCP do Zapier com login pelo navegador.",
  "marketplace.plugin.zapier.prompt.prompt-list-actions": "Quais ações do Zapier você pode usar para mim agora?",
  "marketplace.plugin.zapier.prompt.prompt-find-row": "Encontre a linha do pedido 1042 na minha planilha de pedidos.",
  "marketplace.plugin.zapier.prompt.prompt-draft-email":
    "Escreva o rascunho de uma resposta no Gmail à mensagem mais recente da equipe de design, mas não a envie.",
  "marketplace.plugin.zoominfo.tagline": "Dados de empresas e contatos B2B",
  "marketplace.plugin.zoominfo.description":
    "O ZoomInfo permite que os agentes consultem empresas e contatos, enriqueçam registros de contas e encontrem sinais de compra nos dados do ZoomInfo. Cada usuário entra na própria conta do ZoomInfo pelo navegador, e o plano e os direitos da conta limitam os dados.",
  "marketplace.plugin.zoominfo.app.app-zoominfo-mcp":
    "Busca e enriquecimento de empresas e contatos, pelo servidor MCP do ZoomInfo com login pelo navegador.",
  "marketplace.plugin.zoominfo.prompt.prompt-company-profile":
    "Faça um perfil da Acme Robotics: porte, setor e financiamento recente.",
  "marketplace.plugin.zoominfo.prompt.prompt-find-contacts":
    "Encontre os responsáveis por TI em empresas de logística na Polônia com mais de 500 funcionários.",
  "marketplace.plugin.zoominfo.prompt.prompt-intent":
    "Quais contas da minha lista mostram intenção de compra para ferramentas de data warehouse?",
} as const satisfies PartialTranslation<typeof source>;
