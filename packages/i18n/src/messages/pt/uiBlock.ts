import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/uiBlock";

export const messages = {
  "uiBlock.status.answered": "Respondido",
  "uiBlock.status.waiting": "Aguardando você",
  "uiBlock.outcome.expired": "Nenhuma resposta foi dada a tempo",
  "uiBlock.outcome.closed": "Fechado sem resposta",
  "uiBlock.outcome.autoAnswered": "{outcome} (ninguém respondeu a tempo)",
  "uiBlock.confirm.holdHint":
    "Mantenha o botão pressionado para confirmar, ou toque nele para confirmar em uma segunda etapa",
  "uiBlock.confirm.prompt": "Confirmar: {action}?",
  "uiBlock.confirm.accept": "Confirmar",
  "uiBlock.confirm.autoActionLabel": "{action} · {seconds} s",
  "uiBlock.confirm.autoActionClock": "{action} · {time}",
  "uiBlock.confirm.previewLabel": "Prévia",
  "uiBlock.confirm.showFullPreview": "Mostrar tudo",
  "uiBlock.confirm.hideFullPreview": "Mostrar menos",
  "uiBlock.choice.submit": "Enviar",
  "uiBlock.choice.shortcutHint": "Pressione {first} a {last} para escolher",
  "uiBlock.quick.label": "Respostas rápidas",
  "uiBlock.form.submit": "Enviar",
  "uiBlock.form.required": "Este campo é obrigatório",
  "uiBlock.form.choose": "Escolha uma opção",
  "uiBlock.form.notSet": "Não definido",
  "uiBlock.form.invalid": "Algumas respostas não estão corretas. Confira e tente novamente.",
  "uiBlock.form.hiddenValue": "Oculto",
  "uiBlock.skip": "Pular",
  "uiBlock.error.answerFailed": "Não foi possível enviar sua resposta. Tente novamente.",
} as const satisfies PartialTranslation<typeof source>;
