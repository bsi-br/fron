import type { ProviderLogoVariant } from "@bsibot/brand";
import { APP_LANGUAGES } from "@bsibot/contracts/app-language";
import type { RivalMarkName } from "../../components/compare/rival-mark-shapes";
import type { LandingIconName } from "../../components/landing/LandingIcon";

type ComparisonSide = "bsibot" | "rival";
type MatchupSide = "a" | "b";

type ComparisonRow<Side extends string = ComparisonSide> = {
  icon: LandingIconName;
  topic: string;
  better?: Side;
} & Record<Side, string>;

type ComparisonSection<Side extends string = ComparisonSide> = {
  title: string;
  better?: Side;
} & Record<Side, string>;

export interface ComparisonQuestion {
  question: string;
  answer: string;
}

export interface ComparisonSource {
  label: string;
  url: string;
}

export interface BsiBotPlan {
  provider: ProviderLogoVariant | "custom";
  name: string;
  plan: string;
}

export const BSIBOT_PLANS: readonly BsiBotPlan[] = [
  { provider: "codex", name: "ChatGPT", plan: "Seu plano do ChatGPT, pelo Codex." },
  { provider: "claude", name: "Claude", plan: "Seu plano do Claude, pelo Claude Code." },
  { provider: "antigravity", name: "Gemini", plan: "Seu plano Google AI Pro ou Ultra." },
  { provider: "grok", name: "Grok", plan: "Sua conta do Grok ou uma chave de API da xAI." },
  { provider: "cursor", name: "Cursor", plan: "Seu plano do Cursor ou uma chave de API do Cursor." },
  { provider: "opencode", name: "OpenCode", plan: "Modelos gratuitos ou uma chave do OpenCode Go." },
  { provider: "cline", name: "Cline", plan: "Sua conta do Cline ou uma chave de API do Cline." },
  { provider: "muse", name: "Muse Code", plan: "Sua conta da Meta ou uma chave de API da Meta." },
  { provider: "pi", name: "Pi", plan: "Incluído no FronBot. Entre em um provedor com /login no Pi." },
  { provider: "inception", name: "Inception", plan: "Modelos Mercury, com uma chave de API da Inception." },
  { provider: "acp", name: "Agente próprio", plan: "Qualquer agente ACP, como Goose, Qwen Code ou Oh My Pi." },
  {
    provider: "custom",
    name: "Seu próprio modelo",
    plan: "Qualquer servidor compatível com a OpenAI, inclusive um no seu computador.",
  },
];

export const BSIBOT_LANGUAGE_COUNT = APP_LANGUAGES.filter((language) => language !== "system").length;

const BSIBOT_PLANS_TEXT =
  "O FronBot executa as ferramentas dos provedores que você já usa, com os planos que você já paga: o Codex com seu plano do ChatGPT, o Claude Code com seu plano do Claude, o Gemini com seu plano Google AI Pro ou Ultra, o Grok CLI com sua conta do Grok ou uma chave de API da xAI, o Cursor CLI com seu plano do Cursor ou uma chave de API do Cursor, o Cline com sua conta do Cline e o Muse Code com sua conta da Meta ou uma chave de API da Meta. O OpenCode executa modelos gratuitos ou o seu próprio modelo em qualquer servidor compatível com a OpenAI, inclusive um no seu computador. O Pi executa os provedores em que você entra com /login, e os modelos Mercury da Inception rodam com uma chave de API da Inception. Qualquer agente que fale o Agent Client Protocol, como Goose, Qwen Code ou Oh My Pi, roda como agente próprio. Você escolhe o provedor, o modelo e o esforço de raciocínio de cada agente.";

export const BSIBOT_TEXT = {
  models:
    "Use os planos que você já tem: ChatGPT, Claude, Gemini, Grok, Cursor, Cline ou Muse Code. Ou execute os modelos gratuitos do OpenCode, o Pi, os modelos Mercury da Inception, o seu próprio modelo ou qualquer agente que fale o Agent Client Protocol. Escolha um para cada agente e troque depois.",
  offline:
    "Os agentes continuam trabalhando no computador ou servidor que executa o FronBot, e as rotinas os iniciam em um horário marcado. No macOS e no Windows, Manter este computador ativo impede a suspensão enquanto ele está na tomada. Se você não quer manter um computador ligado, use um servidor FronBot hospedado na UE, a partir de €30 ou $36 por mês.",
  remote:
    "Os apps para iPhone e Android e um app web conectam de qualquer lugar. Conversas e arquivos passam por uma conexão criptografada entre os seus dispositivos, sem VPN, e nenhuma nuvem os guarda. O modo de rede privada os mantém no Tailscale ou no seu próprio Wi-Fi.",
  teams:
    "Cada agente é um agente de programação completo, com seu próprio trabalho. Eles passam tarefas uns aos outros em canais compartilhados. Colegas entram em um servidor da equipe, e papéis definem quem pode ver, conversar com ou gerenciar cada agente.",
  regions: `Em qualquer país: o FronBot não tem bloqueio por região. O app de desktop está em ${BSIBOT_LANGUAGE_COUNT} idiomas, do inglês, alemão e espanhol ao japonês, coreano e turco, e os servidores hospedados rodam na UE. Cada provedor de IA define os países do seu próprio plano.`,
  apps: "macOS, Windows e Linux, apps para iPhone e Android e um app web.",
  backupModels:
    "Quando um plano chega ao limite, ou um provedor está sobrecarregado ou fora do ar, um agente pode passar para um modelo reserva em outro provedor. Ele mantém a conversa e o espaço de trabalho, e uma nota na conversa mostra a troca.",
  logins:
    "O Cofre guarda logins, cartões de pagamento e dados de contato no seu computador, criptografados pelo sistema operacional. Os agentes entram e preenchem um cartão por você, mas veem só o nome do cartão e os quatro últimos dígitos, e você aprova o primeiro preenchimento de cartão em cada site. 1Password e Bitwarden também se conectam.",
  voice:
    "Dite uma mensagem ou converse com um agente no painel de Voz e interrompa-o falando. Modelos locais transformam sua fala em texto e leem as respostas em voz alta em 31 idiomas, então só o texto vai para o agente.",
  chatApps:
    "Os agentes respondem no Slack, no Discord e no Telegram, e uma rotina pode enviar suas respostas para lá. Conecte mais de um espaço de trabalho do Slack ou servidor do Discord.",
  plansSection: `${BSIBOT_PLANS_TEXT} Quando um plano chega ao limite ou um provedor está fora do ar, o agente pode passar para um modelo reserva. Quando você muda um agente para outro provedor, ele mantém sua função, espaço de trabalho e conversa.`,
  plansList: BSIBOT_PLANS_TEXT,
  teamSection:
    "No FronBot, cada agente é um agente de programação completo: Codex, Claude Code, Gemini, Grok CLI, Cursor CLI, Cline, OpenCode, Pi, Muse Code ou um agente seu, cada um com seu próprio trabalho e espaço de trabalho. Um agente líder pode passar partes de uma tarefa a outros agentes em um canal compartilhado. Você acompanha o trabalho deles e intervém quando uma decisão precisa de você. Para uma equipe de pessoas, um computador executa o host e os outros entram nele; as conversas e os arquivos ficam no host. Papéis definem quais agentes cada membro pode ver, conversar com ou gerenciar.",
  plansFaq:
    "Sim. O FronBot entra em cada ferramenta de provedor com a sua própria conta: seu plano do ChatGPT no Codex, seu plano do Claude no Claude Code e um plano Google AI Pro ou Ultra no Gemini. O Grok CLI usa sua conta do Grok ou uma chave de API da xAI, o Cursor CLI seu plano do Cursor, o Cline sua conta do Cline e o Muse Code sua conta da Meta. Quando um plano chega ao limite, um agente pode passar para um modelo reserva em outro provedor. O FronBot não cobra nada por conta própria.",
  workSection:
    "O FronBot roda no computador que o hospeda. Espaços de trabalho, conversas e dados do app ficam nesse computador, então ele precisa ficar ligado enquanto os agentes trabalham. Execute-o em um desktop ou em um servidor que fica ligado, e seus agentes continuam trabalhando com o notebook fechado. No macOS e no Windows, Manter este computador ativo impede a suspensão enquanto o computador está na tomada, para que as rotinas rodem no horário. Se você não quer manter um computador ligado, use um servidor FronBot hospedado. É um servidor Linux na UE (Alemanha, Finlândia ou França), a partir de €30 ou $36 por mês, e guarda os espaços de trabalho e as conversas dos seus agentes. Local primeiro não é offline: um agente que usa um provedor hospedado ainda envia suas solicitações a esse provedor.",
  phonesSection:
    "Os apps do FronBot para iPhone e Android e o app web se conectam ao computador que executa seus agentes. De qualquer lugar, você conversa com eles, acompanha o progresso, aprova as ações e envia arquivos, e pelo celular você pode controlar o navegador deles. A conexão vai direto entre os seus dispositivos quando possível, é criptografada e nenhuma nuvem guarda suas conversas ou arquivos. Você não configura VPN nem túnel. Ative a Rede privada, e os dispositivos se conectam só pelo Tailscale ou pelo mesmo Wi-Fi. O app do celular trava com Face ID, Touch ID ou PIN. Os agentes também podem responder no Slack, no Discord e no Telegram. O acesso remoto exige uma conta FronBot.",
} as const;

export interface Comparison {
  kind?: "bsibot";
  rival: {
    name: string;
    mark: RivalMarkName;
  };
  answer: string;
  chooseFronBot: readonly string[];
  chooseRival: readonly string[];
  rivalPlans: string;
  rows: readonly ComparisonRow[];
  intro: string;
  sections: readonly ComparisonSection[];
  faq: readonly ComparisonQuestion[];
  sources: readonly ComparisonSource[];
  checkedAt: string;
}

export const BENCHMARK_URL = "https://artificialanalysis.ai/agents/coding-agents";
export const BENCHMARK_METHOD_URL = "https://artificialanalysis.ai/methodology/coding-agents-benchmarking";

export const BENCHMARK_SOURCES: readonly ComparisonSource[] = [
  { label: "Índice de agentes de programação da Artificial Analysis", url: BENCHMARK_URL },
  { label: "Metodologia de agentes de programação da Artificial Analysis", url: BENCHMARK_METHOD_URL },
];

type BenchmarkAgent = Extract<RivalMarkName, "claude-code" | "codex" | "devin" | "antigravity">;

export interface BenchmarkRow {
  agent: BenchmarkAgent;
  name: string;
  model: string;
  score: number;
  costUsd: number;
  minutes: number;
  note?: string;
}

export interface Benchmark {
  takeaway: string;
  rows: readonly BenchmarkRow[];
  checkedAt: string;
}

interface MatchupProduct {
  name: string;
  mark: RivalMarkName;
  provider: ProviderLogoVariant;
}

export interface MatchupComparison {
  kind: "matchup";
  products: readonly [MatchupProduct, MatchupProduct];
  answer: string;
  chooseA: readonly string[];
  chooseB: readonly string[];
  rows: readonly ComparisonRow<MatchupSide>[];
  intro: string;
  bothInFronBot: string;
  benchmark?: Benchmark;
  sections: readonly ComparisonSection<MatchupSide>[];
  faq: readonly ComparisonQuestion[];
  sources: readonly ComparisonSource[];
  checkedAt: string;
}

export interface RoundupApp {
  name: string;
  mark: RivalMarkName | "bsibot";
  comparisons: readonly string[];
  bestFor: string;
  runsOn: string;
  models: string;
  price: string;
  summary: string;
}

export interface RoundupComparison {
  kind: "roundup";
  answer: string;
  intro: string;
  apps: readonly RoundupApp[];
  benchmark?: Benchmark;
  faq: readonly ComparisonQuestion[];
  sources: readonly ComparisonSource[];
  checkedAt: string;
}

export type ComparePage = Comparison | MatchupComparison | RoundupComparison;

export function comparisonScore<Side extends string>(
  rows: readonly ComparisonRow<Side>[],
  sides: readonly [Side, Side],
): readonly [number, number] {
  const count = (side: Side) => rows.filter((row) => row.better === side).length;
  return [count(sides[0]), count(sides[1])];
}

export function comparisonFaqStructuredData(page: Pick<ComparePage, "faq">) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

export function roundupAppAnchor(app: RoundupApp): string {
  return `app-${app.mark}`;
}

export function roundupItemListStructuredData(
  roundup: RoundupComparison,
  name: string,
  appUrl: (app: RoundupApp) => string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: roundup.apps.map((app, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: app.name,
      url: appUrl(app),
    })),
  };
}
