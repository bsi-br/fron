import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/auth";

export const messages = {
  "error.auth.serviceUnavailable":
    "O FronBot não conseguiu acessar o serviço de contas. Verifique se a API está em execução e tente novamente.",
  "error.auth.sessionTimeout":
    "O FronBot não respondeu a tempo. Verifique sua conexão com a internet e tente novamente.",
  "error.auth.networkBlocked":
    "Um firewall ou proxy desta rede impediu o FronBot de acessar {host}. Peça ao administrador da rede para permitir {host} e tente novamente.",
  "error.auth.signInFirst": "Entre no FronBot primeiro.",
  "error.auth.signInRequired": "É necessário entrar.",
  "error.auth.chatColorUnavailable":
    "O serviço de contas ainda não oferece suporte a cores de chat. Tente de novo mais tarde.",
  "error.auth.accountChangedDuringRegister": "A conta conectada mudou durante o registro deste servidor.",
  "error.auth.hostCredentialUnavailable":
    "A credencial do computador anfitrião remoto está indisponível. Registre o computador anfitrião novamente.",
  "error.auth.codeNotVerified": "Não foi possível verificar o código de login.",
  "error.auth.serviceError": "O serviço de contas retornou um erro.",
  "error.auth.serviceUnreachable":
    "O FronBot não conseguiu acessar o serviço de contas. Verifique sua conexão e tente novamente.",
  "error.auth.serviceTimeout": "O serviço de contas não respondeu a tempo. Tente novamente.",
  "error.auth.serviceStatus": "O serviço de contas retornou um erro ({status}). Tente novamente mais tarde.",
  "error.auth.invalidHostedServer": "O serviço de contas retornou um servidor hospedado inválido.",
  "error.auth.invalidServerClaim": "O serviço de contas retornou um código de servidor inválido.",
  "error.auth.codeNotSent": "O FronBot não conseguiu enviar o código de login.",
  "error.auth.deliveryTimeout":
    "O FronBot não conseguiu confirmar a entrega a tempo. O código ainda pode chegar; verifique a entrega antes de enviar novamente.",
  "error.auth.deliveryInterrupted":
    "A conexão terminou antes de o FronBot confirmar a entrega. Verifique a entrega para evitar o envio de outro código.",
  "error.auth.deliveryUnknown":
    "O FronBot não conseguiu confirmar se o código de login foi enviado. Verifique a entrega antes de enviar novamente.",
  "error.auth.companySignInFailed": "O login da empresa não foi concluído. Tente novamente.",
  "error.auth.companySignInCancelled": "O login da empresa foi cancelado.",
  "error.auth.companySignInTimeout": "O login da empresa demorou demais. Abra a página de login novamente.",
  "error.auth.companySignInRefused": "O login na sua empresa foi cancelado ou recusado.",
  "error.auth.companySignInDomainMismatch":
    "A conta da empresa tem um e-mail em um domínio que não está na configuração.",
  "error.auth.companySignInAccountDisabled": "Sua empresa desativou esta conta. Fale com o administrador.",
  "error.auth.companySignInOff": "O login da empresa está desativado para este e-mail.",
  "error.auth.companySignInEmailMissing": "Sua conta da empresa não informou um endereço de e-mail verificado.",
  "error.auth.companySignInUnavailable": "Este FronBot não consegue abrir um navegador para o login da empresa.",
  "error.auth.companySignInProviderRejected": "O provedor não aceitou o ID do cliente ou o segredo.",
  "error.auth.companySignInTokenInvalid": "O provedor enviou um login que o FronBot não consegue verificar.",
  "error.auth.companySignInProviderUnreachable": "O provedor de login da empresa não respondeu.",
  "error.auth.companySignInDomainTaken": "Um destes domínios já entra por outro servidor.",
  "error.auth.companySignInNoServer": "Inicie este servidor antes de configurar o login da empresa.",
} as const satisfies PartialTranslation<typeof source>;
