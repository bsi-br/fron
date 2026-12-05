import type { ArticleBody } from "../body";
import { AgenticAIDefinition } from "./agentic-ai-definition";
import { AIAgentProductivity } from "./ai-agent-productivity";
import { AIAgentWorkflow } from "./ai-agent-workflow";
import { AIAgentWorkflows } from "./ai-agent-workflows";
import { AIAgentsExamples } from "./ai-agents-examples";
import { AIAgentsVsAgenticAI } from "./ai-agents-vs-agentic-ai";
import { AITeammatesVsAIChatbots } from "./ai-teammates-vs-ai-chatbots";
import { AIWorkspaceVsChat } from "./ai-workspace-vs-chat";
import { FronBot101 } from "./bsibot-101";
import { FronBotHostedServers } from "./bsibot-hosted-servers";
import { BsiBotMarketplace } from "./bsibot-marketplace";
import { FixAgentErrors } from "./fix-agent-errors";
import { ImportGrokBotAgents } from "./import-grok-bot-agents";
import { ImportHermesAgents } from "./import-hermes-agents";
import { InstallFronBotVPS } from "./install-bsibot-vps";
import { IsFronBotOpenSource } from "./is-bsibot-open-source";
import { WhatAreAIAgents } from "./what-are-ai-agents";
import { WtfIsFronBot } from "./wtf-is-bsibot";

export const GUIDE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "o-bsibot-e-de-codigo-aberto": IsFronBotOpenSource,
  "como-corrigir-erros-de-agentes": FixAgentErrors,
  "fluxos-de-trabalho-com-agentes-de-ia": AIAgentWorkflows,
  "produtividade-com-agentes-de-ia": AIAgentProductivity,
  "fluxo-de-trabalho-com-agente-de-ia": AIAgentWorkflow,
  "colegas-de-ia-vs-chatbots-de-ia": AITeammatesVsAIChatbots,
  "espaco-de-trabalho-de-ia-vs-chat": AIWorkspaceVsChat,
  "como-instalar-o-bsibot-em-vps": InstallFronBotVPS,
  "importar-agentes-hermes": ImportHermesAgents,
  "importar-agentes-do-grok-bot": ImportGrokBotAgents,
  "exemplos-de-agentes-de-ia": AIAgentsExamples,
  "agentes-de-ia-vs-ia-agentica": AIAgentsVsAgenticAI,
  "definicao-de-ia-agentica": AgenticAIDefinition,
  "o-que-sao-agentes-de-ia": WhatAreAIAgents,
  "bsibot-101": FronBot101,
  "servidores-hospedados-bsibot": FronBotHostedServers,
  "marketplace-do-bsibot": BsiBotMarketplace,
  "o-que-e-o-bsibot": WtfIsFronBot,
};
