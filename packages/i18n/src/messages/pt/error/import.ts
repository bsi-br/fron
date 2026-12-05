import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/import";

export const messages = {
  "error.import.manifestNotJson": "{manifest} não é um JSON válido.",
  "error.import.notAgentExport": "{manifest} não é uma exportação de agente do FronBot.",
  "error.import.newerExportSkill":
    "Esta exportação foi feita por uma habilidade de exportação mais recente. Atualize o FronBot e tente novamente.",
  "error.import.noAgents": "A exportação não contém agentes.",
  "error.import.tooManyAgents": "A exportação contém mais de {limit} agentes.",
  "error.import.tooManyChannels": "A exportação contém mais de {limit} canais.",
  "error.import.channelSkipped": "{name}: o canal é ignorado porque nenhum de seus agentes está na exportação.",
  "error.import.membersLeftOut": "{name}: os membros que não são agentes nesta exportação são deixados de fora.",
  "error.import.leadNotMember": "{name}: o líder não é um membro, por isso o canal fica sem líder.",
  "error.import.routineLimit": "{name}: somente as primeiras {limit} rotinas são importadas.",
  "error.import.routineInvalid":
    '{name}: a rotina "{routine}" é ignorada porque seu nome, texto ou agendamento é inválido.',
  "error.import.memoriesSkipped":
    "{name}: {skipped} memórias são ignoradas porque estão vazias ou têm mais de {limit} caracteres.",
  "error.import.memoryLimit": "{name}: somente as primeiras {limit} memórias são importadas.",
  "error.import.manifestMissing": "A exportação deve conter {manifest}.",
  "error.import.skillFolderMissing": "{name}: a pasta da habilidade {skill} não tem SKILL.md.",
  "error.import.avatarSkipped":
    "{name}: o avatar é ignorado porque não é uma imagem PNG, JPEG ou WebP com menos de 512 KB.",
  "error.import.exportClosed": "A exportação não está mais aberta. Escolha-a novamente.",
  "error.import.agentNotInExport": "A seleção indica um agente que não está na exportação.",
  "error.import.channelNotInExport": "A seleção indica um canal que não está na exportação.",
  "error.import.serverAgentLimit": "Um servidor pode ter no máximo {limit} agentes.",
  "error.import.exportChanged": "A exportação mudou depois de ser verificada. Escolha-a novamente.",
  "error.import.noMembersImported": "Nenhum de seus agentes foi importado.",
  "error.import.leadNotImported": "{name}: seu líder não foi importado, por isso fica sem líder.",
  "error.import.routineSkipped": '{name}: a rotina "{routine}" é ignorada. {reason}',
  "error.import.fileRenamed": "{name}: {file} já existe, por isso esta cópia é salva como {saved}.",
  "error.import.fileSkipped": "{name}: o arquivo {file} é ignorado. {reason}",
  "error.import.chooseZip": "Escolha um arquivo .zip.",
  "error.import.unsafeFile": "A exportação contém um arquivo inseguro: {name}",
  "error.import.tooManyFiles": "A exportação deve ter no máximo {limit} arquivos.",
  "error.import.diskSpace":
    "{name}: os arquivos precisam de {size} GB de espaço livre em disco, e há {free} GB livres. Libere espaço e importe o agente novamente.",
  "error.import.remoteExpandedTooLarge":
    "A exportação descompactada deve ter menos de 500 MB e menos de {limit} arquivos.",
  "error.import.zipInvalid":
    "O arquivo selecionado não é um .zip válido. Se o Grok Bot ainda estiver salvando o arquivo, aguarde e escolha-o novamente.",
  "error.import.entryDamaged": "O arquivo está danificado na exportação.",
  "error.import.foldersSkipped":
    "{number} arquivos nas pastas .git e node_modules ficam de fora. Uma ferramenta pode criá-los de novo.",
  "error.import.empty": "A exportação está vazia.",
  "error.import.remoteZipTooLarge":
    "Para importar em um servidor ao qual você se conectou, a exportação deve ser um .zip com menos de 100 MB.",
  "error.import.hostBusy": "O servidor está lendo outras exportações. Tente novamente em alguns minutos.",
  "error.import.uploadDiskSpace":
    "A exportação precisa de {size} GB de espaço livre no servidor, e há {free} GB livres. Libere espaço no servidor e escolha a exportação novamente.",
  "error.import.remoteZipTooLargeOldHost":
    "Este servidor aceita uma exportação de até 100 MB. Atualize o FronBot no servidor para importar uma exportação maior.",
  "error.import.skillKept":
    '{name}: o servidor já tem a habilidade "{skill}", por isso o agente usa essa habilidade. Peça a um administrador para atualizá-la.',
  "error.import.skillRenamed":
    '{name}: o nome da habilidade "{skill}" é parecido demais com o de outra habilidade, por isso ela é salva como "{renamed}".',
  "error.import.hermesNoProfiles":
    "Esta pasta não tem perfis do Hermes. Escolha a pasta do Hermes, que contém config.yaml ou SOUL.md.",
  "error.import.hermesClosed": "Os perfis do Hermes não estão mais abertos. Leia-os novamente.",
  "error.import.hermesProfileMissing": "A seleção indica um perfil do Hermes que não foi lido.",
  "error.import.hermesSoulLong":
    "{name}: o SOUL.md tem mais de {limit} caracteres, então as instruções mantêm só o início. O arquivo completo está em imported/hermes/SOUL.md.",
  "error.import.hermesSkillSkipped": '{name}: a skill "{skill}" foi ignorada. {reason}',
  "error.import.hermesSkillCodeAdded":
    "Ela tem código que não tinha quando os perfis foram lidos. Leia-os novamente para permitir.",
  "error.import.hermesLinkNotSaved":
    "{name}: o FronBot não conseguiu salvar qual agente veio deste perfil, então a próxima importação o adiciona como um novo agente.",
  "error.import.transferRemoteTooLarge":
    "Um arquivo de transferência para um servidor ao qual você se conectou deve ter menos de 100 MB. Desative os arquivos do espaço de trabalho ou exporte menos agentes.",
  "error.import.transferNotFile": "Este arquivo não é um arquivo de transferência do FronBot.",
  "error.import.transferNewer":
    "Uma versão mais nova do FronBot criou este arquivo. Atualize o FronBot e tente de novo.",
  "error.import.transferEmpty": "O arquivo não contém agentes nem configurações.",
  "error.import.transferTooLarge":
    "Um arquivo de transferência deve ter menos de 2 GB e de 50.000 arquivos. Desative os arquivos do espaço de trabalho ou exporte menos agentes.",
  "error.import.transferAgentInvalid": "O agente {number} no arquivo é inválido e por isso foi ignorado.",
  "error.import.transferSettingsInvalid":
    "As configurações do app no arquivo são inválidas e por isso não foram importadas.",
  "error.import.transferModelMissing":
    "{name}: o modelo “{model}” ainda não está disponível aqui, então o agente usa o modelo padrão. Escolha o modelo de novo quando o provedor dele estiver pronto.",
  "error.import.transferAgentSettingSkipped": "{name}: uma configuração do agente não foi aplicada. {reason}",
  "error.import.transferChannelInstructionsCut":
    "{name}: só os primeiros {limit} caracteres das instruções do canal estão no arquivo, porque um novo canal pode ter {limit}.",
  "error.import.transferSettingSkipped": "{name} não foi importado. {reason}",
  "error.import.transferRunsSkipped": '{name}: o histórico de execuções da rotina "{routine}" não é importado.',
  "error.import.transferSharedSkillsSkipped":
    "Não foi possível ler as habilidades compartilhadas, então elas não estão no arquivo.",
  "error.import.transferSharedSkillsNotAdded":
    "Não foi possível adicionar a este servidor as habilidades compartilhadas do arquivo.",
  "error.import.transferMemberPreferencesSkipped": {
    one: "Não foi possível salvar as escolhas de {count} membro.",
    other: "Não foi possível salvar as escolhas de {count} membros.",
  },
  "error.import.transferSharedSkillExists":
    "Já existe neste servidor uma habilidade compartilhada com este nome e outros arquivos.",
  "error.import.transferServerPreferencesSkipped": {
    one: "{count} preferência do servidor no arquivo não é válida aqui, então não é importada.",
    other: "{count} preferências do servidor no arquivo não são válidas aqui, então não são importadas.",
  },
  "error.import.transferRoutineFlowSkipped": "A importação deixou de fora um fluxo de rotina. {reason}",
  "error.import.transferCustomAgentCommand":
    "{name}: agentes personalizados não são importados, porque executam um comando. Verifique o comando “{command}” e adicione o agente de novo em Configurações.",
  "error.import.transferSkillLimit":
    "{name}: só as primeiras {limit} de suas {total} habilidades estão no arquivo, porque um agente pode ter {limit} habilidades.",
  "error.import.transferFilesGone":
    "{number} arquivos foram excluídos durante a exportação, então não estão no arquivo.",
  "error.import.transferProviderKey": "{name}: digite a chave de API de novo em Configurações.",
  "error.import.transferAgentEnv": "{name}: digite os valores de {names} de novo em Configurações.",
  "error.import.transferMcpValues":
    "{name}: o servidor MCP foi adicionado desativado. Verifique o comando, digite os valores e o endereço completo de novo e ative-o na Loja, Apps.",
  "error.import.transferMcpSignIn":
    "{name}: o app foi adicionado desativado. Conecte-o de novo e ative-o na Loja, Apps.",
  "error.import.transferValuesCleared":
    "{name}: valores que podem conter um segredo foram removidos dos argumentos ou do endereço. Digite-os de novo em Configurações.",
  "error.import.transferSharedKept": "{number} arquivos da pasta Shared já estão aqui, então são mantidos como estão.",
  "error.import.transferPartSkipped":
    "Algumas partes do arquivo não puderam ser importadas. As outras partes estão neste servidor, então não importe o arquivo de novo.",
  "error.import.transferChannelInvalid": "O canal {number} do arquivo é inválido, então foi ignorado.",
  "error.import.transferChannelLimit": "Só os primeiros {limit} canais estão no arquivo.",
  "error.import.transferWorkflowInvalid": "Um fluxo de trabalho do arquivo é inválido, então foi ignorado.",
  "error.import.transferRoutineWebhook":
    "{name}: a rotina “{routine}” tem um novo endereço de webhook. Abra-a, crie um novo segredo e entregue os dois a quem envia.",
  "error.import.transferWorkflowWebhook":
    "{name}: o fluxo de trabalho precisa de um novo endereço de webhook. Abra-o, crie o endereço novamente e entregue-o a quem envia.",
  "error.import.transferWorkflowConnection":
    "{name}: escolha novamente a conexão do Slack, Discord ou Telegram do fluxo de trabalho depois de conectá-la aqui.",
  "error.import.transferWorkflowNewer":
    "{name}: algumas etapas precisam de uma versão mais nova do FronBot. Elas são mantidas como notas bloqueadas.",
  "error.import.transferWorkflowNewerSettings":
    "{name}: algumas configurações precisam de uma versão mais nova do FronBot. Abra o fluxo de trabalho e examine as etapas.",
  "error.import.transferWorkflowPaused":
    "Os fluxos de trabalho importados estão pausados. Examine cada um e depois retome-o.",
  "error.import.transferHistorySkipped":
    "{name}: o histórico de conversas do arquivo é inválido, então não foi importado.",
  "error.import.transferChatsSkipped": {
    one: "{name}: {count} conversa não foi importada.",
    other: "{name}: {count} conversas não foram importadas.",
  },
  "error.import.transferLocalScripts":
    "{name}: “Scripts locais” estava ativado para este agente. Ative-o novamente nas configurações dele se você confia no arquivo.",
  "error.import.transferAgentNewChats":
    "{name}: “Agente inicia novas conversas” estava ativado para este agente. Ative-o novamente nas configurações dele se você confia no arquivo.",
  "error.import.transferAlwaysAllow":
    "{name}: você sempre permitia este agente no outro computador. Aqui ele pergunta primeiro até você permitir novamente.",
  "error.import.transferFolders":
    "{name}: ele usava {number} pastas fora do espaço de trabalho. Adicione-as novamente nas configurações dele, em Pastas.",
  "error.import.transferPartsClosed": "A transferência com o servidor foi interrompida. Tente novamente.",
  "error.import.transferPartInvalid": "Parte do arquivo de transferência não chegou corretamente. Tente novamente.",
  "error.import.transferStepFailed": "Este servidor não salvou.",
  "error.import.transferNoSpace":
    "Não há espaço livre suficiente em disco no servidor para este arquivo de transferência.",
} as const satisfies PartialTranslation<typeof source>;
