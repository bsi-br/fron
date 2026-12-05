import type {
  AgentPromptQuestion,
  AttachmentSummary,
  ConversationPlan,
  ConversationPlanStep,
  ConversationSubagent,
} from "@bsibot/contracts/ipc";
import { LANDING_LEAD_AGENT_ID, landingAttachment } from "./landing-fixtures";

export const LANDING_SCRIPT_MESSAGE_PREFIX = "landing-script:";
export const LANDING_DIRECT_SCRIPT_MESSAGE_PREFIX = "landing-direct-script:";

export type LandingPromptAnswers = Record<string, string[]>;

type LandingSubagent = Omit<ConversationSubagent, "startedAt" | "endedAt" | "error">;

export type LandingSceneStep =
  | { at: number; kind: "user"; text: string }
  | { at: number; kind: "progress"; detail: string }
  | { at: number; kind: "commentary"; text: string }
  | { at: number; kind: "memory"; text: string }
  | { at: number; kind: "plan"; plan: ConversationPlan }
  | { at: number; kind: "subagents"; subagents: LandingSubagent[] }
  | { at: number; kind: "exchange"; text: string; recipientAgentIds: string[] }
  | {
      at: number;
      kind: "teammate-reply";
      agentId: string;
      summary: string;
      answer: string;
      attachments?: AttachmentSummary[];
    }
  | {
      at: number;
      kind: "prompt";
      questions: AgentPromptQuestion[];
      autoAnswers: LandingPromptAnswers;
      autoAnswerAfter: number;
    }
  | {
      at: number;
      kind: "answer";
      text: string | ((answers: LandingPromptAnswers) => string);
      attachments?: AttachmentSummary[];
    }
  | { at: number; kind: "reactions"; reactions: { emoji: string; agentId: string }[] };

export interface LandingDemoScene {
  agentId: string;
  steps: LandingSceneStep[];
}

const LAUNCH_PLAN_STEPS: Omit<ConversationPlanStep, "status">[] = [
  {
    id: "market",
    text: "Verificar os lançamentos dos concorrentes desta semana",
    activeText: "Verificando os lançamentos dos concorrentes",
  },
  { id: "banner", text: "Criar o banner do lançamento", activeText: "Criando o banner do lançamento" },
  {
    id: "post",
    text: "Rascunhar o post do lançamento e as redes sociais",
    activeText: "Rascunhando o post do lançamento",
  },
  { id: "channels", text: "Escolher os canais", activeText: "Escolhendo os canais" },
  { id: "plan", text: "Enviar o plano de lançamento", activeText: "Escrevendo o plano de lançamento" },
];

function launchPlan(done: number): ConversationPlan {
  return {
    explanation: "O lançamento de sexta, dividido entre a equipe.",
    steps: LAUNCH_PLAN_STEPS.map((step, index) => ({
      ...step,
      status: index < done ? "completed" : index === done ? "inProgress" : "pending",
    })),
  };
}

const CHANNEL_QUESTION_ID = "channels";
const CHANNEL_OPTIONS = ["Blog e changelog", "X", "LinkedIn", "Newsletter", "Product Hunt"];
const CHANNEL_AUTO_ANSWERS = ["Blog e changelog", "X", "Newsletter"];

function launchPlanAnswer(answers: LandingPromptAnswers): string {
  const picked = answers[CHANNEL_QUESTION_ID]?.filter((channel) => CHANNEL_OPTIONS.includes(channel)) ?? [];
  const channels = picked.length > 0 ? picked : CHANNEL_AUTO_ANSWERS;
  return [
    "## Plano de lançamento de sexta",
    "",
    "A equipe está pronta. Ninguém mais lança na sexta, então mantemos o horário das 10:00.",
    "",
    "| Canal | Texto | Visual | Agendado |",
    "| --- | --- | --- | --- |",
    ...channels.map((channel) => `| ${channel} | ✓ | ✓ | ${channel === "Product Hunt" ? "—" : "✓"} |`),
    "",
    "```mermaid",
    "flowchart LR",
    "  Scout[Scout: pesquisa de mercado] --> Atlas",
    "  Forge[Forge: banner do lançamento] --> Atlas",
    "  Pulse[Pulse: post e redes sociais] --> Atlas",
    "  Atlas --> Launch((Sexta 10:00))",
    "```",
    "",
    "Pendente: você aprova o banner no PR #418.",
  ].join("\n");
}

const ATLAS_SCENE: LandingDemoScene = {
  agentId: LANDING_LEAD_AGENT_ID,
  steps: [
    {
      at: 300,
      kind: "user",
      text: "Planeje o lançamento de sexta com a equipe: o banner, o post do lançamento e as redes sociais.",
    },
    { at: 900, kind: "progress", detail: "Lendo launch-brief.md" },
    { at: 1_300, kind: "commentary", text: "Lendo o briefing do lançamento e as atualizações da equipe desta semana." },
    { at: 1_800, kind: "memory", text: "Os lançamentos saem na sexta às 10:00 CET, depois da revisão de quinta." },
    { at: 2_200, kind: "plan", plan: launchPlan(0) },
    {
      at: 2_700,
      kind: "subagents",
      subagents: [
        {
          id: "retros",
          title: "Ler as três últimas retros de lançamento",
          agentType: "Explore",
          prompt: "Liste o que deu errado nos três últimos lançamentos.",
          status: "running",
          steps: [{ id: "retros-1", kind: "read", text: "retros/0.47-launch.md" }],
        },
        {
          id: "blockers",
          title: "Reunir os bloqueios abertos do lançamento",
          agentType: "Explore",
          prompt: "Encontre todas as issues abertas que bloqueiam o lançamento.",
          status: "running",
          steps: [{ id: "blockers-1", kind: "search", text: "label:launch-blocker is:open" }],
        },
      ],
    },
    {
      at: 3_200,
      kind: "exchange",
      text: "@Scout verifique os lançamentos dos concorrentes desta semana. @Forge crie o banner do lançamento. @Pulse rascunhe o post do lançamento e as redes sociais.",
      recipientAgentIds: ["scout", "forge", "pulse"],
    },
    {
      at: 3_900,
      kind: "subagents",
      subagents: [
        {
          id: "retros",
          title: "Ler as três últimas retros de lançamento",
          agentType: "Explore",
          prompt: "Liste o que deu errado nos três últimos lançamentos.",
          status: "completed",
          steps: [
            { id: "retros-1", kind: "read", text: "retros/0.47-launch.md" },
            {
              id: "retros-2",
              kind: "text",
              text: "Em dois dos três lançamentos, as redes sociais foram publicadas atrasadas.",
            },
          ],
        },
        {
          id: "blockers",
          title: "Reunir os bloqueios abertos do lançamento",
          agentType: "Explore",
          prompt: "Encontre todas as issues abertas que bloqueiam o lançamento.",
          status: "running",
          steps: [
            { id: "blockers-1", kind: "search", text: "label:launch-blocker is:open" },
            { id: "blockers-2", kind: "read", text: "Issue #409: o texto do banner precisa de aprovação" },
          ],
        },
      ],
    },
    {
      at: 4_700,
      kind: "teammate-reply",
      agentId: "scout",
      summary: "Ninguém mais lança na sexta. Dois rivais lançam na terça, então nosso horário está livre.",
      answer: [
        "## Checagem da semana de lançamento",
        "",
        "| Produto | Próximo lançamento | Conflito com sexta |",
        "| --- | --- | --- |",
        "| Relay | Terça | Não |",
        "| Crewdesk | Terça | Não |",
        "| Taskline | Não anunciado | Baixo |",
        "",
        "Fontes: o changelog da Relay, a página de eventos da Crewdesk e os três últimos posts de lançamento da Taskline.",
      ].join("\n"),
      attachments: [landingAttachment("launch-week", "checagem-semana-lancamento.md", 2_816)],
    },
    { at: 5_000, kind: "plan", plan: launchPlan(1) },
    {
      at: 5_300,
      kind: "subagents",
      subagents: [
        {
          id: "retros",
          title: "Ler as três últimas retros de lançamento",
          agentType: "Explore",
          prompt: "Liste o que deu errado nos três últimos lançamentos.",
          status: "completed",
          steps: [
            { id: "retros-1", kind: "read", text: "retros/0.47-launch.md" },
            {
              id: "retros-2",
              kind: "text",
              text: "Em dois dos três lançamentos, as redes sociais foram publicadas atrasadas.",
            },
          ],
        },
        {
          id: "blockers",
          title: "Reunir os bloqueios abertos do lançamento",
          agentType: "Explore",
          prompt: "Encontre todas as issues abertas que bloqueiam o lançamento.",
          status: "completed",
          steps: [
            { id: "blockers-1", kind: "search", text: "label:launch-blocker is:open" },
            { id: "blockers-2", kind: "read", text: "Issue #409: o texto do banner precisa de aprovação" },
            { id: "blockers-3", kind: "text", text: "Um bloqueio: o texto do banner." },
          ],
        },
      ],
    },
    {
      at: 5_900,
      kind: "teammate-reply",
      agentId: "forge",
      summary:
        "O banner do lançamento está no PR #418. Ele passa nas verificações em telas de computador e de celular.",
      answer: [
        "O banner do lançamento está pronto no **PR #418**.",
        "",
        "- Ele lê o nome da versão do contrato compartilhado.",
        "- Ele se ajusta a 1440 px e a 390 px.",
        "- Todas as 52 verificações passam.",
      ].join("\n"),
    },
    { at: 6_200, kind: "plan", plan: launchPlan(2) },
    {
      at: 6_900,
      kind: "teammate-reply",
      agentId: "pulse",
      summary:
        "O post do lançamento e três rascunhos para as redes sociais estão prontos. O engajamento atinge o pico das 9:30 às 11:00 na sexta.",
      answer: [
        "O post do lançamento e três rascunhos para as redes sociais estão prontos.",
        "",
        "| Rascunho | Tamanho | Melhor horário |",
        "| --- | --- | --- |",
        "| Post do lançamento | 420 palavras | Sexta 10:00 |",
        "| Thread no X | 5 posts | Sexta 10:05 |",
        "| LinkedIn | 1 post | Sexta 10:30 |",
      ].join("\n"),
      attachments: [landingAttachment("social-drafts", "rascunhos-sociais.md", 3_584)],
    },
    { at: 7_200, kind: "plan", plan: launchPlan(3) },
    {
      at: 7_600,
      kind: "prompt",
      questions: [
        {
          id: CHANNEL_QUESTION_ID,
          header: "Canais",
          question: "Quais canais o lançamento deve usar?",
          isSecret: false,
          multiSelect: true,
          options: CHANNEL_OPTIONS.map((label) => ({
            label,
            description:
              label === "Product Hunt"
                ? "Precisa de um hunter, então só pode sair na semana que vem."
                : "O rascunho está pronto.",
          })),
        },
      ],
      autoAnswers: { [CHANNEL_QUESTION_ID]: CHANNEL_AUTO_ANSWERS },
      autoAnswerAfter: 2_800,
    },
    { at: 8_100, kind: "plan", plan: launchPlan(4) },
    { at: 8_400, kind: "progress", detail: "Escrevendo o plano de lançamento" },
    {
      at: 8_800,
      kind: "answer",
      text: launchPlanAnswer,
      attachments: [
        landingAttachment("launch-plan", "plano-de-lancamento.md", 5_120),
        landingAttachment("social-drafts", "rascunhos-sociais.md", 3_584),
      ],
    },
    { at: 9_000, kind: "plan", plan: launchPlan(LAUNCH_PLAN_STEPS.length) },
    {
      at: 9_600,
      kind: "reactions",
      reactions: [
        { emoji: "🚀", agentId: "forge" },
        { emoji: "🔥", agentId: "pulse" },
        { emoji: "👏", agentId: "scout" },
      ],
    },
  ],
};

const SCOUT_SCENE: LandingDemoScene = {
  agentId: "scout",
  steps: [
    { at: 200, kind: "user", text: "Algo pode roubar a cena do nosso anúncio na sexta?" },
    { at: 600, kind: "progress", detail: "Pesquisando na web: eventos de lançamento nesta sexta" },
    {
      at: 1_100,
      kind: "commentary",
      text: "Pesquisei 14 fontes: changelogs, páginas de eventos e posts de lançamento.",
    },
    { at: 1_600, kind: "progress", detail: "Lendo 6 páginas" },
    {
      at: 2_100,
      kind: "answer",
      text: [
        "Só um evento está próximo, e ele não conflita.",
        "",
        "| Evento | Dia | Risco | Fonte |",
        "| --- | --- | --- | --- |",
        "| Atualização de preços da Relay | Terça | Baixo | Changelog da Relay |",
        "| Keynote do DevTools Summit | Quinta | Médio | Programação do Summit |",
        "| Webinar da Crewdesk | Sexta 17:00 | Baixo | Página de eventos da Crewdesk |",
        "",
        "Vou conferir de novo na quinta à noite e aviso o Atlas se algo mudar.",
      ].join("\n"),
    },
  ],
};

const FORGE_SCENE: LandingDemoScene = {
  agentId: "forge",
  steps: [
    { at: 200, kind: "user", text: "Me mostre o banner do lançamento antes de publicar." },
    { at: 600, kind: "progress", detail: "Editando site/sections/launch-banner.html" },
    { at: 1_100, kind: "commentary", text: "Criei o banner e conferi a 1440 px e a 390 px." },
    { at: 1_600, kind: "progress", detail: "Rodei as verificações do site: 52 passaram" },
    {
      at: 2_100,
      kind: "answer",
      text: [
        "Aqui está o banner do PR #418:",
        "",
        "```html",
        '<section style="font-family:system-ui;padding:28px;border-radius:16px;color:#f5f3ff;background:linear-gradient(120deg,#4338ca,#9333ea 55%,#db2777)">',
        '  <p style="margin:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.8">Semana de lançamento</p>',
        '  <h2 style="margin:8px 0 6px;font-size:28px">A versão 2.0 chegou</h2>',
        '  <p style="margin:0 0 18px;opacity:.85">Espaços de trabalho compartilhados, modo offline e sincronização duas vezes mais rápida.</p>',
        '  <a href="#" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#fff;color:#4338ca;font-weight:600;text-decoration:none">Veja as novidades</a>',
        "</section>",
        "```",
        "",
        "Aprove o PR e eu faço o merge na sexta às 9:45.",
      ].join("\n"),
    },
  ],
};

const PULSE_SCENE: LandingDemoScene = {
  agentId: "pulse",
  steps: [
    { at: 200, kind: "user", text: "Como as pessoas reagiram ao teaser?" },
    { at: 600, kind: "progress", detail: "Pesquisando no X: posts sobre o teaser nas últimas 24 horas" },
    { at: 1_100, kind: "commentary", text: "Li 212 posts e respostas sobre o teaser." },
    { at: 1_600, kind: "progress", detail: "Agrupando os posts por assunto" },
    {
      at: 2_100,
      kind: "answer",
      text: [
        "O teaser está indo bem. A maioria das respostas pergunta sobre o modo offline.",
        "",
        "| Sinal | Posts | Variação |",
        "| --- | --- | --- |",
        "| Dúvidas sobre o modo offline | 84 | ↑ 3× |",
        "| Espaços compartilhados | 51 | ↑ 40% |",
        "| Preocupações com preço | 9 | ↓ 20% |",
        "",
        "Sugiro que a thread no X responda à dúvida sobre o modo offline no primeiro post.",
      ].join("\n"),
      attachments: [landingAttachment("teaser-signals", "sinais-do-teaser.csv", 6_144, "text/csv")],
    },
  ],
};

export const LANDING_DEMO_SCENES: Record<string, LandingDemoScene> = {
  [ATLAS_SCENE.agentId]: ATLAS_SCENE,
  [SCOUT_SCENE.agentId]: SCOUT_SCENE,
  [FORGE_SCENE.agentId]: FORGE_SCENE,
  [PULSE_SCENE.agentId]: PULSE_SCENE,
};

export const LANDING_TYPED_REPLIES: Record<string, { progress: string; answer: string }> = {
  atlas: {
    progress: "Conferindo o plano de lançamento de sexta",
    answer:
      "Entendido. Adicionei isso ao plano de lançamento de sexta e vou conferir com a equipe na revisão de quinta.",
  },
  scout: {
    progress: "Pesquisando na web",
    answer: "Anotado. Vou incluir isso na varredura de concorrentes de hoje e enviar as fontes.",
  },
  forge: {
    progress: "Lendo o repositório",
    answer: "Pode deixar. Vou fazer a mudança numa branch e enviar o PR quando as verificações passarem.",
  },
  pulse: {
    progress: "Pesquisando no X",
    answer: "Boa ideia. Vou acompanhar as reações a isso e aviso se algo mudar antes de sexta.",
  },
};

export interface LandingDirectDemoScript {
  memberId: string;
  question: string;
  answer: string;
  followUp: string;
  finalAnswer: string;
}

export const LANDING_DIRECT_DEMO_SCRIPTS: Record<string, LandingDirectDemoScript> = {
  "member-alice": {
    memberId: "member-alice",
    question: "O Atlas enviou o plano de lançamento. Você pode cuidar do post do lançamento?",
    answer: "Posso. O rascunho do Pulse está bom, só preciso incluir a citação do cliente.",
    followUp: "Ótimo. Dá para ficar pronto para a revisão de quinta?",
    finalAnswer: "Fica pronto na quarta. Vou pedir ao Atlas para incluir na revisão.",
  },
  "member-maya": {
    memberId: "member-maya",
    question: "Você ainda consegue cobrir o suporte das 10:00 às 12:00 na sexta?",
    answer: "Consigo. O Pulse me manda primeiro o que for urgente, e o Forge fica de plantão para bugs.",
    followUp: "Você precisa de algo de mim antes disso?",
    finalAnswer: "Só o post final do lançamento, para as respostas do suporte ficarem alinhadas.",
  },
};
