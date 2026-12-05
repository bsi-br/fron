import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/vault";

export const messages = {
  "error.vault.unavailable": "Este computador não tem armazenamento de segredos, então o Cofre não pode salvar itens.",
  "error.vault.unreadable": "O arquivo do Vault não pode ser lido. Redefina o Vault para usá-lo novamente.",
  "error.vault.tooLarge": "O Vault está cheio. Exclua alguns itens e tente novamente.",
  "error.vault.itemMissing": "Este item não está mais no Vault.",
  "error.vault.valueTooLong": "Um valor é longo demais.",
  "error.vault.websiteInvalid": "Digite um endereço de site HTTP ou HTTPS.",
  "error.vault.passwordRequired": "Digite uma senha.",
  "error.vault.twoStepKeyInvalid":
    "Esta não é uma chave de duas etapas. Digite a chave de configuração ou o link otpauth:// do site.",
  "error.vault.cardNumberInvalid": "Digite um número de cartão válido.",
  "error.vault.securityCodeInvalid": "Digite um código de segurança de 3 ou 4 dígitos.",
  "error.vault.expiryInvalid": "Digite um mês e um ano de validade válidos.",
  "error.vault.contactEmpty": "Digite um nome, um endereço, um telefone ou um e-mail.",
  "error.vault.contactMissing": "O contato de cobrança não está mais no Vault.",
  "error.vault.apiKeyRequired": "Digite uma chave de API.",
  "error.vault.apiKeyNameInvalid":
    "Digite um nome de variável com letras maiúsculas A–Z, dígitos e _, começando com uma letra, como OPENAI_API_KEY.",
  "error.vault.apiKeyNameTaken": "O Vault já tem uma chave de API com este nome de variável.",
  "error.vault.apiKeyAgentTaken": "Um agente que você escolheu já tem uma chave de API com este nome de variável.",
  "error.vault.agentsRequired": "Escolha pelo menos um agente.",
  "error.vault.csvInvalid": "Este arquivo não é uma exportação de senhas em formato CSV.",
  "error.vault.csvTooLarge": "O arquivo CSV é grande demais.",
} as const satisfies PartialTranslation<typeof source>;
