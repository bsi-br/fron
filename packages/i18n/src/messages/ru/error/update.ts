import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Обновления доступны в установленных сборках для компьютера.",
  "error.update.notReady": "Обновление не готово к установке.",
  "error.update.restartFailed": "FronBot не смог перезапуститься для установки обновления.",
  "error.update.downloadStalled": "Загрузка обновления перестала отвечать. Повторите попытку.",
  "error.update.installFailed":
    "Не удалось установить обновление. Закройте и снова откройте FronBot, затем повторите попытку.",
  "error.update.notInstalled": "Последний перезапуск не установил обновление. Перезапустите, чтобы повторить попытку.",
  "error.update.downloadFailed": "Не удалось загрузить обновление. Повторите попытку.",
  "error.update.signatureNotConfirmed":
    "FronBot не удалось проверить обновление. Повторите попытку. Если ошибка повторяется, скачайте FronBot на bot.bsiautomacao.com.br/download.",
  "error.update.checkFailed": "Не удалось проверить обновления. Повторите попытку.",
  "error.update.checkStalled": "Проверка обновлений перестала отвечать. Повторите попытку.",
  "error.update.checkOffline":
    "Не удалось связаться со службой обновлений. Проверьте подключение к интернету и повторите попытку.",
  "error.update.checkUnavailable": "Служба обновлений не ответила. FronBot сам повторит попытку через несколько минут.",
  "error.update.checkNoRelease":
    "Для этой платформы не найдено опубликованных обновлений. FronBot сам повторит попытку через несколько минут.",
  "error.update.managedByNix": "Обновления этой копии FronBot устанавливает Nix. Обновите её через Nix.",
  "error.update.managedByHost":
    "Обновления на этом Mac устанавливает хост. Обновление остаётся готовым до начала обслуживания хоста.",
  "error.update.siblingSession":
    "Из этого приложения всё ещё запущена другая сессия FronBot. Сначала закройте FronBot во всех других учётных записях macOS, затем установите обновление снова.",
  "error.update.siblingSessionSameAccount":
    "В этой учётной записи всё ещё работает другой процесс FronBot. Завершите его, затем установите обновление снова.",
  "error.update.siblingCheckFailed": "Не удалось проверить другие сессии FronBot. Повторите попытку перед установкой.",
  "error.update.readOnlyLocation":
    "FronBot не может устанавливать обновления из этого места. Закройте FronBot. В Finder перетащите FronBot в папку «Программы» (если он уже там, перетащите его наружу и обратно). Затем откройте FronBot и установите обновление снова.",
  "error.update.appImageMissing":
    "FronBot не может установить обновление, потому что его файл AppImage был перемещён, переименован или заменён. Закройте FronBot, затем снова откройте файл AppImage.",
  "error.update.appImageReadOnly":
    "FronBot не может устанавливать обновления в папку своего файла AppImage. Закройте FronBot, переместите файл AppImage в папку внутри домашней папки, затем откройте его и снова установите обновление.",
  "error.update.remoteDisabled": "Обновления от администраторов сервера отключены на этом компьютере.",
  "error.update.restartStarted": "FronBot уже перезапускается для установки обновления.",
  "error.update.alreadyRestarting": "FronBot уже перезапускается.",
} as const satisfies PartialTranslation<typeof source>;
