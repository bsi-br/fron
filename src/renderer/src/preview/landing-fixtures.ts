import type {
  AccountUsage,
  AgentContextState,
  AgentProviderStatus,
  AgentRuntimeSnapshot,
  AgentStatus,
  AttachmentSummary,
  ChannelMessage,
  ClientAgentSummary,
  ConversationMessage,
  ConversationReadState,
  ConversationSnapshot,
  DirectConversationSnapshot,
  DirectMessage,
  DirectThreadSummary,
  Routine,
  RoutineRun,
  RoutineSchedule,
  ServerSummary,
  SidebarLayoutSnapshot,
  TeamPresenceSnapshot,
  UpdateStatus,
} from "@bsibot/contracts/ipc";
import { SIDEBAR_UNASSIGNED_SECTION_ID } from "@bsibot/contracts/ipc";
import { TEAM_CURRENT_CAPABILITIES } from "@bsibot/contracts/team-protocol/current";
import { TEAM_PROTOCOL_V6 } from "@bsibot/contracts/team-protocol/v6";
import developmentLogoUrl from "../assets/bsibot-logo-dev.png";
import productionLogoUrl from "../assets/bsibot-logo-production.png";
import { STORY_AGENT_STATUS, STORY_PRESENCE } from "./fixtures";
import type { MockBsiBotOptions } from "./mock-bsibot";
import type { MockChannelSeed } from "./mock-channels";

const LANDING_PREVIEW_EMAIL = "preview@example.com";
const MINUTE_MS = 60_000;

export const LANDING_LEAD_AGENT_ID = "atlas";

export function landingAttachment(
  id: string,
  name: string,
  size: number,
  mimeType = "text/markdown",
): AttachmentSummary {
  return { id: `landing-${id}`, name, size, kind: "file", mimeType, previewKind: "text", previewUrl: null };
}

const LANDING_CONTEXT_WINDOWS: Record<string, number> = {
  atlas: 200_000,
  scout: 1_000_000,
  forge: 400_000,
  pulse: 256_000,
};

export const LANDING_CONTEXT_TOKENS: Record<string, { before: number; after: number }> = {
  atlas: { before: 41_200, after: 96_800 },
  scout: { before: 118_000, after: 212_000 },
  forge: { before: 64_500, after: 121_000 },
  pulse: { before: 22_400, after: 58_600 },
};

function landingContextState(agentId: string, usedTokens: number): AgentContextState {
  const share = (part: number) => Math.round(usedTokens * part);
  return {
    agentId,
    threadId: `thread-${agentId}`,
    usage: {
      usedTokens,
      windowTokens: LANDING_CONTEXT_WINDOWS[agentId] ?? 200_000,
      autoCompactAt: 0.9,
      nativeManaged: true,
      categories: [
        { category: "systemPrompt", tokens: share(0.08) },
        { category: "memoryFiles", tokens: share(0.06) },
        { category: "tools", tokens: share(0.14) },
        { category: "skills", tokens: share(0.04) },
        { category: "toolResults", tokens: share(0.32) },
        { category: "messages", tokens: share(0.36) },
      ],
    },
    compaction: null,
  };
}

export function landingRuntimeSnapshot(
  agents: readonly ClientAgentSummary[],
  contextTokens: Record<string, number>,
): AgentRuntimeSnapshot {
  return {
    contextStates: agents.map((agent) => landingContextState(agent.id, contextTokens[agent.id] ?? 0)),
    agents: agents.map((agent) => ({
      id: agent.id,
      name: agent.name,
      notifications: agent.notifications,
      preview: agent.preview,
      updatedAt: agent.updatedAt,
      avatarSeed: agent.avatarSeed,
      avatarHue: agent.avatarHue ?? null,
      avatarUrl: agent.avatarUrl ?? null,
    })),
    activeTurns: [],
    work: [],
    latestMessages: [],
    attentionComplete: true,
    pendingPrompts: [],
    pendingApprovals: [],
    pendingBrowserTakeovers: [],
    failedTurns: [],
  };
}

type LandingAgentFields = Pick<
  ClientAgentSummary,
  "id" | "provider" | "name" | "title" | "description" | "model" | "reasoningEffort" | "preview"
>;

function landingAgents(at: (minutesAgo: number) => string): ClientAgentSummary[] {
  const agent = (
    fields: LandingAgentFields,
    hue: NonNullable<ClientAgentSummary["avatarHue"]>,
    minutesAgo: number,
  ): ClientAgentSummary => ({
    ...fields,
    notifications: true,
    threadId: `thread-${fields.id}`,
    workspacePath: `/mock/BsiBot/Agents/${fields.id}`,
    updatedAt: at(minutesAgo),
    avatarSeed: fields.id,
    avatarHue: hue,
    avatarUrl: null,
  });
  return [
    agent(
      {
        id: "atlas",
        provider: "claude",
        name: "Atlas",
        title: "Líder da equipe",
        description: "Planeja o trabalho, divide entre a equipe e mantém todas as decisões em um só lugar.",
        model: "claude-opus-5-5",
        reasoningEffort: "high",
        preview:
          "Três coisas precisam de você hoje: o PR de preços, o briefing dos concorrentes e o dia do lançamento.",
      },
      30,
      94,
    ),
    agent(
      {
        id: "scout",
        provider: "antigravity",
        name: "Scout",
        title: "Pesquisa",
        description: "Pesquisa na web, confere cada afirmação com uma fonte e escreve briefings curtos.",
        model: "gemini-3.1-pro",
        reasoningEffort: "high",
        preview: "Dois concorrentes mudaram os preços esta semana. O briefing está anexado.",
      },
      215,
      78,
    ),
    agent(
      {
        id: "forge",
        provider: "codex",
        name: "Forge",
        title: "Desenvolvedor",
        description: "Escreve e publica o código, roda os testes e abre os pull requests.",
        model: "gpt-6-luna",
        reasoningEffort: "medium",
        preview: "O PR #412 está pronto: a página de preços lê seus limites do contrato compartilhado.",
      },
      150,
      66,
    ),
    agent(
      {
        id: "pulse",
        provider: "grok",
        name: "Pulse",
        title: "Sinais",
        description: "Acompanha sinais sociais e de mercado e relata o que mudou e por que importa.",
        model: "grok-4.6",
        reasoningEffort: "medium",
        preview: "As menções a equipes de agentes subiram 34% esta semana.",
      },
      280,
      58,
    ),
  ];
}

function landingHistory(at: (minutesAgo: number) => string): Record<string, ConversationMessage[]> {
  const user = (id: string, text: string, minutesAgo: number): ConversationMessage => ({
    id: `landing-${id}`,
    author: "user",
    source: "user",
    text,
    createdAt: at(minutesAgo),
    status: "completed",
  });
  const reply = (
    id: string,
    text: string,
    minutesAgo: number,
    fields: Pick<ConversationMessage, "attachments" | "reaction"> = {},
  ): ConversationMessage => ({
    id: `landing-${id}`,
    author: "assistant",
    source: "assistant",
    itemType: "final_answer",
    text,
    createdAt: at(minutesAgo),
    status: "completed",
    ...fields,
  });
  return {
    atlas: [
      user("atlas-morning", "Bom dia! O que precisa de mim hoje?", 95),
      reply(
        "atlas-morning-reply",
        [
          "Três coisas precisam de você hoje:",
          "",
          "1. **Revisar** o PR #412 da página de preços do Forge.",
          "2. **Ler** o briefing de concorrentes do Scout. Dois preços mudaram.",
          "3. **Escolher** o dia do lançamento. Sexta funciona para toda a equipe.",
        ].join("\n"),
        94,
        { reaction: "👍" },
      ),
    ],
    scout: [
      user("scout-pricing", "Acompanhe o que mudou nos preços dos concorrentes esta semana.", 80),
      reply(
        "scout-pricing-reply",
        "Dois concorrentes mudaram os preços esta semana. Ambos aumentaram os planos de equipe em US$ 5 por assento. As fontes e a tabela completa estão no briefing.",
        78,
        { attachments: [landingAttachment("competitor-brief", "briefing-concorrentes.md", 4_096)] },
      ),
    ],
    forge: [
      user("forge-pricing", "Corrija os limites dos planos na página de preços.", 70),
      reply(
        "forge-pricing-reply",
        "O PR #412 está pronto: a página de preços lê seus limites do contrato compartilhado, então os dois não divergem mais. Todos os 48 testes passam.",
        66,
      ),
    ],
    pulse: [
      user("pulse-week", "O que as pessoas estão dizendo sobre equipes de agentes esta semana?", 60),
      reply(
        "pulse-week-reply",
        "As menções a equipes de agentes subiram 34% esta semana. O pedido mais comum são agentes que mantêm o contexto ao trocar de ferramenta ou de modelo.",
        58,
        { reaction: "🔥" },
      ),
    ],
  };
}

function landingServers(): ServerSummary[] {
  return [
    {
      id: "local",
      name: "Local",
      logoUrl: developmentLogoUrl,
      notificationsMuted: false,
      notificationsMutedUntil: null,
      notificationLevel: "all",
      kind: "local",
      state: "online",
      apiUrl: null,
      remoteDesktopAvailable: false,
      role: null,
      active: false,
    },
    {
      id: "team",
      name: "Equipe BsiBot",
      logoUrl: productionLogoUrl,
      notificationsMuted: false,
      notificationsMutedUntil: null,
      notificationLevel: "all",
      kind: "remote",
      state: "online",
      apiUrl: "https://team.example.com",
      remoteDesktopAvailable: true,
      role: "owner",
      active: true,
      compatibility: {
        localAppVersion: "preview",
        hostAppVersion: "preview",
        localProtocol: { minimum: TEAM_PROTOCOL_V6, maximum: TEAM_PROTOCOL_V6 },
        hostProtocol: { minimum: TEAM_PROTOCOL_V6, maximum: TEAM_PROTOCOL_V6 },
        negotiatedProtocol: TEAM_PROTOCOL_V6,
        capabilities: [...TEAM_CURRENT_CAPABILITIES],
      },
    },
  ];
}

const LANDING_MEMBER_IDS = new Set(["member-self", "member-alice", "member-maya"]);

function landingPresence(at: (minutesAgo: number) => string): TeamPresenceSnapshot {
  return {
    ...STORY_PRESENCE,
    updatedAt: at(0),
    members: STORY_PRESENCE.members
      .filter((member) => LANDING_MEMBER_IDS.has(member.id))
      .map((member) => ({
        ...member,
        typingAgentId: null,
        ...(member.id === "member-self" ? { email: LANDING_PREVIEW_EMAIL } : {}),
      })),
  };
}

type LandingDirectLine = [sender: "self" | "other", text: string, minutesAgo: number];

function landingDirectSnapshots(at: (minutesAgo: number) => string): Record<string, DirectConversationSnapshot> {
  const thread = (
    memberId: string,
    threadId: string,
    lines: LandingDirectLine[],
    unreadCount: number,
  ): DirectConversationSnapshot => {
    const messages: DirectMessage[] = lines.map(([sender, text, minutesAgo], index) => ({
      id: `landing-${threadId}-${index + 1}`,
      threadId,
      senderMemberId: sender === "self" ? "member-self" : memberId,
      recipientMemberId: sender === "self" ? memberId : "member-self",
      text,
      createdAt: at(minutesAgo),
      sequence: index + 1,
    }));
    return {
      threadId,
      otherMemberId: memberId,
      revision: 1,
      readState: {
        unreadCount,
        firstUnreadMessageId: unreadCount > 0 ? (messages.at(-unreadCount)?.id ?? null) : null,
        throughSequence: messages.length - unreadCount,
      },
      messages,
    };
  };
  return {
    "member-alice": thread(
      "member-alice",
      "direct-alice",
      [
        ["other", "O Atlas disse que sexta funciona para todo mundo. Posso reservar o horário do lançamento?", 34],
        ["self", "Pode, sim. Vou pedir o plano completo ao Atlas hoje de manhã.", 31],
        ["other", "Reservado para as 10:00. Posso cuidar do post do lançamento também.", 12],
      ],
      1,
    ),
    "member-maya": thread(
      "member-maya",
      "direct-maya",
      [
        ["self", "Você consegue cobrir o suporte durante a janela do lançamento?", 52],
        ["other", "Consigo. O Pulse vai me avisar primeiro sobre qualquer urgência.", 49],
      ],
      0,
    ),
  };
}

function landingDirectThreads(snapshots: Record<string, DirectConversationSnapshot>): DirectThreadSummary[] {
  return Object.values(snapshots).map((snapshot) => {
    const lastMessage = snapshot.messages.at(-1);
    if (!lastMessage) throw new Error(`Landing direct thread ${snapshot.threadId} has no messages.`);
    return {
      threadId: snapshot.threadId,
      otherMemberId: snapshot.otherMemberId,
      lastMessage,
      unreadCount: snapshot.readState?.unreadCount ?? 0,
      updatedAt: lastMessage.createdAt,
    };
  });
}

function landingAgentStatus(): AgentStatus {
  const row = (id: AgentProviderStatus["id"], version: string): AgentProviderStatus => ({
    id,
    state: "available" as const,
    version,
    message: null,
    email: LANDING_PREVIEW_EMAIL,
  });
  return {
    ...STORY_AGENT_STATUS,
    auth: { kind: "chatgpt", email: LANDING_PREVIEW_EMAIL },
    providers: [row("claude", "2.1.231"), row("antigravity", "1.3.0"), row("codex", "0.144.1"), row("grok", "0.1.0")],
  };
}

function landingUsage(nowMs: number): AccountUsage {
  const resetsIn = (hours: number) => Math.round((nowMs + hours * 60 * MINUTE_MS) / 1_000);
  return {
    limits: [
      {
        id: "claude",
        primary: { usedPercent: 34, windowDurationMins: 300, resetsAt: resetsIn(3) },
        secondary: { usedPercent: 21, windowDurationMins: 10_080, resetsAt: resetsIn(96) },
      },
      {
        id: "antigravity",
        primary: { usedPercent: 18, windowDurationMins: 300, resetsAt: resetsIn(4) },
        secondary: null,
      },
      {
        id: "codex",
        primary: { usedPercent: 27, windowDurationMins: 300, resetsAt: resetsIn(2) },
        secondary: { usedPercent: 40, windowDurationMins: 10_080, resetsAt: resetsIn(120) },
      },
      {
        id: "grok",
        primary: null,
        secondary: { usedPercent: 12, windowDurationMins: 10_080, resetsAt: resetsIn(140) },
      },
    ],
  };
}

function landingUpdateStatus(at: (minutesAgo: number) => string): UpdateStatus {
  return {
    phase: "idle",
    currentVersion: "0.49.0",
    availableVersion: null,
    progress: null,
    checkedAt: at(5),
    message: null,
    errorCode: null,
  };
}

type LandingRoutines = Required<Pick<MockBsiBotOptions, "routines" | "routineRuns">>;

function landingRoutines(at: (minutesAgo: number) => string, timezone: string): LandingRoutines {
  const createdAt = at(14 * 24 * 60);
  const routine = (
    agentId: string,
    id: string,
    fields: Pick<Routine, "name" | "instruction" | "active"> & { schedule: RoutineSchedule; nextRunInMinutes: number },
  ): Routine => ({
    id,
    agentId,
    name: fields.name,
    instruction: fields.instruction,
    active: fields.active,
    timezone,
    trigger: {
      id: `${id}-trigger`,
      routineId: id,
      schedule: fields.schedule,
      nextRunAt: at(-fields.nextRunInMinutes),
      createdAt,
      updatedAt: createdAt,
    },
    createdAt,
    updatedAt: createdAt,
  });
  const run = (target: Routine, id: string, minutesAgo: number, durationMinutes: number): RoutineRun => ({
    id,
    routineId: target.id,
    agentId: target.agentId,
    triggerId: target.trigger.id,
    deliveryId: `${id}-delivery`,
    routineName: target.name,
    instruction: target.instruction,
    kind: "scheduled",
    status: "succeeded",
    error: null,
    scheduledFor: at(minutesAgo),
    createdAt: at(minutesAgo),
    updatedAt: at(minutesAgo - durationMinutes),
  });
  const brief = routine("atlas", "landing-routine-morning-brief", {
    name: "Briefing matinal do lançamento",
    instruction:
      "Resuma o andamento do lançamento, os bloqueios, os responsáveis e a próxima decisão em cinco tópicos.",
    active: true,
    schedule: { kind: "weekdays", time: "09:00" },
    nextRunInMinutes: 22 * 60,
  });
  const review = routine("atlas", "landing-routine-friday-review", {
    name: "Revisão do lançamento de sexta",
    instruction: "Prepare a revisão semanal do lançamento com decisões, riscos e responsáveis pendentes.",
    active: true,
    schedule: { kind: "weekly", weekday: 5, time: "16:00" },
    nextRunInMinutes: 3 * 24 * 60,
  });
  const scan = routine("scout", "landing-routine-competitor-scan", {
    name: "Varredura diária de concorrentes",
    instruction: "Confira as páginas de preços e de lançamentos dos concorrentes e relate só o que mudou desde ontem.",
    active: true,
    schedule: { kind: "daily", time: "08:30" },
    nextRunInMinutes: 21 * 60,
  });
  const dependencies = routine("forge", "landing-routine-dependency-check", {
    name: "Verificação de saúde das dependências",
    instruction: "Revise a saúde das dependências e prepare um relatório curto de riscos sem alterar o código.",
    active: false,
    schedule: { kind: "weekly", weekday: 1, time: "10:00" },
    nextRunInMinutes: 5 * 24 * 60,
  });
  const signals = routine("pulse", "landing-routine-signals-digest", {
    name: "Resumo de sinais",
    instruction: "Liste as três maiores mudanças em menções, sentimento e pedidos desde o último resumo.",
    active: true,
    schedule: { kind: "weekdays", time: "15:30" },
    nextRunInMinutes: 5 * 60,
  });

  const briefRun = run(brief, "landing-run-morning-brief", 120, 6);
  const scanRun = run(scan, "landing-run-competitor-scan", 150, 3);

  return {
    routines: { atlas: [brief, review], scout: [scan], forge: [dependencies], pulse: [signals] },
    routineRuns: { [brief.id]: [briefRun], [scan.id]: [scanRun] },
  };
}

const LANDING_CHANNEL_ID = "channel-launch";

type LandingChannelLine = [author: "member-self" | "atlas" | "pulse" | "scout", text: string, minutesAgo: number];

function landingChannels(at: (minutesAgo: number) => string): MockChannelSeed[] {
  const authors = {
    "member-self": { kind: "member", id: "member-self", name: "Norbert" },
    atlas: { kind: "agent", id: "atlas", name: "Atlas" },
    pulse: { kind: "agent", id: "pulse", name: "Pulse" },
    scout: { kind: "agent", id: "scout", name: "Scout" },
  } as const;
  const lines: LandingChannelLine[] = [
    ["member-self", "O lançamento é na sexta às 10:00. Vamos manter as atualizações do lançamento neste canal.", 52],
    ["atlas", "Entendido. Vou dividir o trabalho entre a equipe e publicar o plano aqui quando estiver pronto.", 51],
    ["pulse", "Vou acompanhar o que as pessoas dizem no dia do lançamento e publicar um resumo às 12:00.", 49],
    ["scout", "Ninguém mais lança na sexta de manhã. Aviso aqui se isso mudar.", 47],
  ];
  const messages: ChannelMessage[] = lines.map(([authorId, text, minutesAgo], index) => {
    const author = authors[authorId];
    const id = `landing-launch-${index + 1}`;
    return {
      id,
      channelId: LANDING_CHANNEL_ID,
      sequence: index + 1,
      author,
      taskId: null,
      superseded: false,
      message: {
        id,
        author: author.kind === "member" ? "user" : "assistant",
        ...(author.kind === "agent" ? { itemType: "final_answer" } : {}),
        text,
        createdAt: at(minutesAgo),
        status: "completed",
      },
    };
  });
  return [
    {
      channel: {
        id: LANDING_CHANNEL_ID,
        name: "launch",
        title: "Lançamento de sexta",
        instructions: "Planejar e conduzir o lançamento de sexta.",
        members: [{ agentId: "atlas" }, { agentId: "scout" }, { agentId: "forge" }, { agentId: "pulse" }],
        leadAgentId: "atlas",
        archived: false,
        revision: 1,
        createdAt: at(60),
      },
      messages,
    },
  ];
}

function landingSidebarLayout(): SidebarLayoutSnapshot {
  return {
    revision: 1,
    sections: [
      { id: "section-launch", name: "Lançamento" },
      { id: "section-research", name: "Pesquisa" },
    ],
    order: ["section-launch", "section-research", SIDEBAR_UNASSIGNED_SECTION_ID],
    agentAssignments: {
      [LANDING_CHANNEL_ID]: "section-launch",
      atlas: "section-launch",
      forge: "section-launch",
      pulse: "section-launch",
      scout: "section-research",
    },
    agentOrder: [LANDING_CHANNEL_ID, "atlas", "forge", "pulse", "scout"],
  };
}

function landingConversationReads(
  snapshots: Record<string, ConversationSnapshot>,
): Record<string, ConversationReadState> {
  return Object.fromEntries(
    Object.values(snapshots).map((snapshot) => [
      snapshot.agentId,
      { unreadCount: 0, firstUnreadMessageId: null, throughMessageId: snapshot.messages.at(-1)?.id ?? null },
    ]),
  );
}

export function createLandingPreviewOptions(now: Date): MockBsiBotOptions {
  const nowMs = now.getTime();
  const at = (minutesAgo: number) => new Date(nowMs - minutesAgo * MINUTE_MS).toISOString();
  const agents = landingAgents(at);
  const history = landingHistory(at);
  const snapshots: Record<string, ConversationSnapshot> = Object.fromEntries(
    agents.map((agent) => [
      agent.id,
      {
        agentId: agent.id,
        threadId: agent.threadId,
        activeTurnId: null,
        revision: 1,
        messages: history[agent.id] ?? [],
      },
    ]),
  );
  const directSnapshots = landingDirectSnapshots(at);
  const contextBefore = Object.fromEntries(
    Object.entries(LANDING_CONTEXT_TOKENS).map(([agentId, tokens]) => [agentId, tokens.before]),
  );
  return {
    authState: {
      status: "signed_in",
      user: { id: "user-1", email: LANDING_PREVIEW_EMAIL, name: "Norbert", avatarUrl: null },
    },
    agentStatus: landingAgentStatus(),
    usage: landingUsage(nowMs),
    updateStatus: landingUpdateStatus(at),
    storyForeignAgent: false,
    agents,
    snapshots,
    conversationReads: landingConversationReads(snapshots),
    runtimeSnapshot: landingRuntimeSnapshot(agents, contextBefore),
    servers: landingServers(),
    directThreads: landingDirectThreads(directSnapshots),
    directSnapshots,
    presence: landingPresence(at),
    channels: landingChannels(at),
    sidebarLayout: landingSidebarLayout(),
    browserTabs: [],
    browserControlState: { sessions: [] },
    remoteDesktopSessions: [],
    hostUpdate: {
      phase: "idle",
      currentVersion: "0.49.0",
      availableVersion: null,
      progress: null,
      errorCode: null,
      remoteUpdates: "allowed",
      autoDownload: true,
      autoInstall: false,
      restart: null,
    },
    ...landingRoutines(at, Intl.DateTimeFormat().resolvedOptions().timeZone),
  };
}
