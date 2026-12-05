import type { ArticleBody } from "../body";
import { ChannelsPutAgentsInOneRoom } from "./channels-put-agents-in-one-room";
import { EveryAgentGetsAWorkspace } from "./every-agent-gets-a-workspace";
import { IntroducingFronBot } from "./introducing-bsibot";
import { OneAgentManyProviders } from "./one-agent-many-providers";
import { RoutinesGiveAnAgentASchedule } from "./routines-give-an-agent-a-schedule";
import { RunTheTeamServerYourself } from "./run-the-team-server-yourself";
import { WhatGetsRedactedBeforeItLeaves } from "./what-gets-redacted-before-it-leaves";
import { YourWorkStaysOnYourComputer } from "./your-work-stays-on-your-computer";

export const NEWS_ARTICLE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "apresentando-o-bsibot": IntroducingFronBot,
  "seu-trabalho-fica-no-seu-computador": YourWorkStaysOnYourComputer,
  "um-agente-varios-provedores": OneAgentManyProviders,
  "canais-reunem-agentes-numa-sala": ChannelsPutAgentsInOneRoom,
  "rotinas-dao-um-horario-ao-agente": RoutinesGiveAnAgentASchedule,
  "cada-agente-tem-seu-espaco-de-trabalho": EveryAgentGetsAWorkspace,
  "rode-o-servidor-da-equipe-voce-mesmo": RunTheTeamServerYourself,
  "o-que-e-ocultado-antes-de-sair": WhatGetsRedactedBeforeItLeaves,
};
