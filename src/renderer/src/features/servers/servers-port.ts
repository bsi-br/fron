import type { BsiBotDesktopApi, ServerSummary } from "@bsibot/contracts/ipc";

export interface ServersPort {
  agent: Pick<
    BsiBotDesktopApi["agent"],
    | "getStatus"
    | "listAgents"
    | "listConversationReads"
    | "listHiddenAgents"
    | "listAgentNotificationLevels"
    | "listMcpServers"
    | "listModels"
    | "removeMcpServer"
    | "saveMcpServer"
    | "setMcpServerEnabled"
    | "testMcpServer"
    | "signInMcpServer"
    | "mcpSignInPage"
    | "mcpSignInRelay"
    | "openMcpSignInRelay"
    | "completeMcpSignInRelay"
    | "cancelMcpSignIn"
    | "signOutMcpServer"
    | "listMcpSignIns"
    | "mcpSignInApp"
    | "saveMcpSignInApp"
    | "removeMcpSignInApp"
  >;
  events: BsiBotDesktopApi["events"];
  auth: Pick<BsiBotDesktopApi["auth"], "onEvent">;
  browser: Pick<BsiBotDesktopApi["browser"], "setVisible">;
  hostAdmin: Pick<
    BsiBotDesktopApi["hostAdmin"],
    "cancelUpdate" | "getUpdateStatus" | "restartHost" | "rotateHostKey" | "startUpdate" | "updateIdentity"
  >;
  hostedServers: Pick<
    BsiBotDesktopApi["hostedServers"],
    "list" | "openCheckout" | "openCustomCheckout" | "restart" | "wake"
  >;
  localServers: BsiBotDesktopApi["localServers"];
  host: Pick<
    BsiBotDesktopApi["host"],
    | "configure"
    | "getRemoteControlPolicy"
    | "getStatus"
    | "onEvent"
    | "recheckScreenRecording"
    | "rotateIdentityKey"
    | "setRemoteControlPolicy"
    | "start"
    | "stop"
    | "stopRemoteControl"
    | "updateIdentity"
  >;
  notifications: Pick<BsiBotDesktopApi["notifications"], "onOpened" | "onWorkflowOpened">;
  remoteDesktop: Pick<
    BsiBotDesktopApi["remoteDesktop"],
    "checkSetup" | "connect" | "disconnect" | "list" | "openSetup" | "test"
  >;
  servers: Pick<
    BsiBotDesktopApi["servers"],
    | "getPresenceFor"
    | "join"
    | "list"
    | "onEvent"
    | "onPresence"
    | "refreshIdentity"
    | "remove"
    | "reorder"
    | "retryConnection"
    | "select"
    | "setHidden"
    | "setMuted"
    | "setNotificationLevel"
  >;
}

export function serversPort(): ServersPort {
  return window.bsibot;
}

export type ServerAdminPort = Pick<
  BsiBotDesktopApi["host"],
  "getPresence" | "listMembers" | "listInvites" | "createInvite" | "updateMember" | "removeMember" | "revokeInvite"
>;

export function serverAdminPort(server: Pick<ServerSummary, "id" | "kind">): ServerAdminPort {
  if (server.kind === "local") return window.bsibot.host;
  const serverId = server.id;
  return {
    getPresence: () => window.bsibot.servers.getPresenceFor(serverId),
    listMembers: () => window.bsibot.servers.listMembers(serverId),
    listInvites: () => window.bsibot.servers.listInvites(serverId),
    createInvite: (input) => window.bsibot.servers.createInvite(input, serverId),
    updateMember: (input) => window.bsibot.servers.updateMember(input, serverId),
    removeMember: (memberId) => window.bsibot.servers.removeMember(memberId, serverId),
    revokeInvite: (inviteId) => window.bsibot.servers.revokeInvite(inviteId, serverId),
  };
}

export async function activeServerId(): Promise<string> {
  if (!window.bsibot) return "local";
  return (await window.bsibot.servers.list()).find((item) => item.active)?.id ?? "local";
}
