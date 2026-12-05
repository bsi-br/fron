import type { LandingIconName } from "../../components/landing/LandingIcon";
import type { BsiBotPlan, ComparisonQuestion, ComparisonSource } from "../compare/comparison";

export interface ProviderAdd {
  icon: LandingIconName;
  title: string;
  text: string;
}

interface ProviderOfficialApp {
  name: string;
  platforms: string;
  note: string;
}

export interface ProviderPage {
  provider: BsiBotPlan["provider"];
  name: string;
  answer: string;
  connect: string;
  adds: readonly ProviderAdd[];
  vendor: string;
  officialApps: readonly ProviderOfficialApp[];
  comparisons: readonly string[];
  faq: readonly ComparisonQuestion[];
  sources: readonly ComparisonSource[];
  checkedAt: string;
}

const BSIBOT_PHONE_ADD: ProviderAdd = {
  icon: "phone",
  title: "Seus agentes no celular",
  text: "Os apps do FronBot para iPhone e Android se conectam ao computador que executa seus agentes, por uma conexão criptografada, sem VPN. O acesso remoto exige uma conta FronBot.",
};

export const BSIBOT_ADDS: readonly ProviderAdd[] = [
  {
    icon: "users",
    title: "Uma equipe, não um chat só",
    text: "Cada agente tem o próprio trabalho e o próprio workspace. Um agente líder repassa partes de uma tarefa a outros agentes em um canal compartilhado, e você entra quando uma decisão precisa de você.",
  },
  BSIBOT_PHONE_ADD,
  {
    icon: "blocks",
    title: "Troque o provedor, mantenha o trabalho",
    text: "Mude um agente para outro provedor e ele mantém a função, o workspace e a conversa. Agentes de provedores diferentes trabalham no mesmo canal. Quando um plano atinge o limite, um agente pode passar para um modelo reserva.",
  },
  {
    icon: "lock",
    title: "Seus dados no seu computador",
    text: "Workspaces, chats e arquivos ficam no computador que executa o FronBot. O provedor que você escolhe recebe as solicitações que você envia.",
  },
  {
    icon: "tag",
    title: "Use seus planos de IA",
    text: "O FronBot é grátis para uso não comercial. Seus agentes usam os planos que você já paga.",
  },
];
