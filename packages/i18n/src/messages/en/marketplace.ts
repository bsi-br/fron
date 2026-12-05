import { defineMessages } from "../../message";

export const messages = defineMessages("marketplace", {
  "marketplace.category.coding": "Coding",
  "marketplace.category.design": "Design",
  "marketplace.category.dataAnalytics": "Data & Analytics",
  "marketplace.category.documents": "Documents",
  "marketplace.category.productivity": "Productivity",
  "marketplace.category.research": "Research",
  "marketplace.category.automation": "Automation",
  "marketplace.category.other": "Other",
  "marketplace.loadFailed": "Could not load the marketplace.",
  "marketplace.loading.skills": "Loading skills",
  "marketplace.loading.agents": "Loading agents",
  "marketplace.noMatch.skills": "No skills match this search.",
  "marketplace.noMatch.agents": "No agents match this search.",
  "marketplace.loadMore": "Load more",
  "marketplace.version": "Version {version}",

  "marketplace.title": "Marketplace",
  "marketplace.kinds": "Marketplace content types",
  "marketplace.tab.agents": "Agents",
  "marketplace.tab.skills": "Skills",
  "marketplace.description.apps": "Connect the tools and services that your agents work with.",
  "marketplace.description.agents": "Ready-made agents with their own instructions and skills.",
  "marketplace.description.skills": "Instructions that teach an agent a task or a tool.",

  "marketplace.plugins.missing": "This plugin is not in the FronBot catalog.",

  "marketplace.agents.loadingDetail": "Loading agent details…",
  "marketplace.agents.skills": "Skills",
  "marketplace.agents.routines": "Routines",
  "marketplace.agents.routineInactive": "Inactive",
  "marketplace.agents.by": "by {name}",
  "marketplace.agents.routineCount": { one: "{count} routine", other: "{count} routines" },
  "marketplace.agents.yours": "Your agents",
  "marketplace.agents.all": "All agents",
  "marketplace.agents.missing": "This agent is not in the Marketplace.",
  "marketplace.agents.trust.reviewed": "Made by another FronBot user. FronBot reviewed it before it went live.",
  "marketplace.agents.trust.reviewedBeforeAdd":
    "Made by another FronBot user. FronBot reviewed it before it went live. It can act on your behalf once added.",
  "marketplace.agents.trust.pending": "Shared by its creator before FronBot reviewed it.",
  "marketplace.agents.trust.pendingBeforeAdd":
    "Shared by its creator before FronBot reviewed it. It can act on your behalf once added.",
  "marketplace.agents.source.pending": "Not reviewed yet",

  "marketplace.skill.loading": "Loading skill",
  "marketplace.try.readFailed": "FronBot could not read this agent's skills. Try again.",
  "marketplace.try.enable": "Enable this skill in agent settings to try it.",
  "marketplace.try.repair": "Repair this skill in agent settings to try it.",
  "marketplace.try.update": "Update this skill to try this version.",
  "marketplace.try.composerUnavailable": "The agent composer is unavailable.",

  "marketplace.open": "Open {name}",
  "marketplace.tab.apps": "Apps",
  "marketplace.crumbs.label": "Location",
  "marketplace.search.label": "Search the marketplace",
  "marketplace.search.placeholder": "Search",
  "marketplace.installs": { one: "{installs} install", other: "{installs} installs" },
  "marketplace.filter.clear": "Clear filters",
  "marketplace.noMatch.apps": "No apps match this search.",
  "marketplace.noMatch.filters": "Nothing matches the filters.",
  "marketplace.noMatch.showAgents": { one: "Show {count} agent", other: "Show {count} agents" },
  "marketplace.noMatch.showApps": { one: "Show {count} app", other: "Show {count} apps" },
  "marketplace.noMatch.showSkills": { one: "Show {count} skill", other: "Show {count} skills" },
  "marketplace.empty.agents": "No agents are in the marketplace yet.",
  "marketplace.empty.apps": "No apps are in the marketplace yet.",
  "marketplace.empty.skills": "No skills are in the marketplace yet.",
  "marketplace.properties.creator": "Creator",
  "marketplace.properties.category": "Category",
  "marketplace.properties.version": "Version",
  "marketplace.properties.updated": "Updated",
  "marketplace.properties.installs": "Installs",

  "marketplace.agent.add": "Add",
  "marketplace.agent.addNamed": "Add {name}",
  "marketplace.agent.addAgent": "Add agent",
  "marketplace.agent.added": "Added",
  "marketplace.agent.updateAvailable": "Update available",
  "marketplace.agent.update": "Update",
  "marketplace.agent.openChat": "Open chat",

  "marketplace.agentUpdate.title": "Update {name}?",
  "marketplace.agentUpdate.body": {
    one: "{count} skill has local changes. It stays as it is unless you choose Replace.",
    other: "{count} skills have local changes. They stay as they are unless you choose Replace.",
  },
  "marketplace.agentUpdate.listLabel": "Skills with local changes",
  "marketplace.agentUpdate.keep": "Your changes stay",
  "marketplace.agentUpdate.lost": "Your changes will be lost",
  "marketplace.agentUpdate.choiceLabel": "Keep or replace {name}",
  "marketplace.agentUpdate.keepOption": "Keep",
  "marketplace.agentUpdate.replace": "Replace",
  "marketplace.agentUpdate.others": {
    one: "{count} other skill also updates.",
    other: "{count} other skills also update.",
  },
  "marketplace.agentUpdate.confirm": "Update agent",

  "marketplace.app.connect": "Connect",
  "marketplace.app.reconnect": "Reconnect",
  "marketplace.app.connectNamed": "Connect {name}",
  "marketplace.app.reconnectNamed": "Reconnect {name}",
  "marketplace.app.connected": "Connected",
  "marketplace.app.attention": "Needs attention",
  "marketplace.app.partialTitle": "{name} is not complete",
  "marketplace.app.partialDescription": "Some of its apps or skills are not installed. Reconnect installs them.",
  "marketplace.app.pausedTitle": "{name} is turned off",
  "marketplace.app.pausedDescription": "Agents do not get the tools of {name}. Reconnect turns it on.",
  "marketplace.app.notConnected": "Not connected",
  "marketplace.app.paused": "Paused",
  "marketplace.app.custom": "MCP server",
  "marketplace.app.githubTagline": "Repositories, issues and pull requests",
  "marketplace.app.onePasswordTagline": "Sign in to sites with logins you share",
  "marketplace.app.slackTagline": "Mentions and direct messages in Slack",
  "marketplace.app.discordTagline": "Mentions and direct messages in Discord",
  "marketplace.app.telegramTagline": "Groups and direct chats in Telegram",
  "marketplace.app.whatsappTagline": "Your own chat and the people you allow in WhatsApp",
  "marketplace.app.bitwardenTagline": "Sign in to sites with logins from a shared folder",
  "marketplace.app.protonPassTagline": "Sign in to sites with logins from a shared vault",
  "marketplace.xApp.title": "X",
  "marketplace.xApp.tagline": "Reply to a post on X with @bsibot_, and an agent does the work",
  "marketplace.xApp.description":
    "X adds one agent, also called X, to this server. On X, reply to any post and mention @bsibot_ with what you want: summarize it, translate it, draft a reply, save a note or set a reminder. The FronBot extension for Chrome reads the post and sends it to the X agent, and X posts your reply as usual. The answer waits in the X chat in FronBot. The X agent never posts, likes, follows or sends messages on X.",
  "marketplace.xApp.developer": "FronBot",
  "marketplace.xApp.notSetUp": "Not set up",
  "marketplace.xApp.setUp": "Set up",
  "marketplace.xApp.howTitle": "How it works",
  "marketplace.xApp.howReplyTitle": "Reply on X.",
  "marketplace.xApp.howReply":
    "Reply to any post and mention @bsibot_ with what you want, for example “@bsibot_ summarize this”.",
  "marketplace.xApp.howSendTitle": "The extension sends it.",
  "marketplace.xApp.howSend":
    "FronBot for Chrome reads the post and the posts above it and sends them to the X agent. X posts your reply as usual.",
  "marketplace.xApp.howWorkTitle": "X does the work.",
  "marketplace.xApp.howWork": "The answer waits in the X chat in FronBot. Nothing from FronBot shows on X.",
  "marketplace.xApp.agentTitle": "Agent",
  "marketplace.xApp.agentDescription": "X answers each post that you send from X in its own chat.",
  "marketplace.xApp.extensionTitle": "In Chrome",
  "marketplace.xApp.extensionDescription": "X works only through the FronBot extension for Chrome.",
  "marketplace.xApp.extensionName": "FronBot for Chrome",
  "marketplace.xApp.extensionNote":
    "Open its side panel and sign in to this server. It reads a post only when you reply with @bsibot_.",
  "marketplace.xApp.getExtension": "Get the extension",
  "marketplace.xApp.stepExtension": "Extension",
  "marketplace.xApp.stepAgent": "Agent",
  "marketplace.xApp.next": "Next",
  "marketplace.xApp.extensionStepTitle": "Add FronBot to Chrome",
  "marketplace.xApp.extensionStepDescription":
    "The extension reads a post on X when you reply with @bsibot_ and sends it to this server.",
  "marketplace.xApp.extensionStepStore": "Open the FronBot page in the Chrome Web Store",
  "marketplace.xApp.extensionStepAdd": "Click Add to Chrome",
  "marketplace.xApp.extensionStepSignIn": "Open the FronBot side panel and sign in to this server",
  "marketplace.xApp.agentStepTitle": "Add the X agent",
  "marketplace.xApp.agentStepDescription": "X gets the posts that you send from X. FronBot adds it to this server.",
  "marketplace.xApp.agentDoesReceive": "Gets each post that you answer on X with @bsibot_",
  "marketplace.xApp.agentDoesWork": "Summarizes, translates, drafts replies, saves notes and sets reminders",
  "marketplace.xApp.agentDoesNoPost": "Never posts on X: the answer waits in its chat",
  "marketplace.xApp.addAgent": "Add agent",
  "marketplace.xApp.doneTitle": "X is ready",
  "marketplace.xApp.doneDescription": "Reply to a post on X and mention @bsibot_. The answer waits in the X chat.",
  "marketplace.app.onePasswordCategory": "Login and Credential Management",
  "marketplace.app.yourApps": "Your apps",
  "marketplace.app.addCustom": "Add custom",
  "marketplace.app.server": "Server",
  "marketplace.app.command": "Command",
  "marketplace.app.address": "Address",
  "marketplace.app.disconnect.title": "Disconnect {name}",
  "marketplace.app.disconnect.description":
    "Remove {name} and its skills from this computer. You can connect it again later.",
  "marketplace.app.disconnect.action": "Disconnect",
  "marketplace.app.remove.title": "Remove server",
  "marketplace.app.remove.description": "Your agents can no longer use this server. Its settings are deleted.",
  "marketplace.app.remove.action": "Remove",
  "marketplace.app.remove.confirmTitle": "Remove {name}?",
  "marketplace.app.remove.keep": "Keep",
  "marketplace.app.replace.title": "Replace {server}?",
  "marketplace.app.replace.description":
    "You already have a server named {server}, but it is not {name}. Replace it with {name}? Its address and saved keys are deleted.",
  "marketplace.app.replace.action": "Replace",
  "marketplace.app.connection": "Connection",
  "marketplace.app.access.use": "Can use",
  "marketplace.app.access.noAgents": "No agents",
  "marketplace.app.access.agentsOf": "Agents that can use {name}",
  "marketplace.app.access.chooseAgents": "{name}: {summary}. Choose agents",
  "marketplace.app.access.level": "Access of {role} to {name}",
  "marketplace.app.setup.account": "Sign in with your {name} account in the browser.",
  "marketplace.app.setup.key": "Needs an API key from your {name} account.",
  "marketplace.app.setup.keySaved": "{field} saved on {host}.",
  "marketplace.app.account.removeDescription": "FronBot deletes the sign-in of this account on {host}.",
  "marketplace.app.setup.desktop": "Runs in the {name} desktop app at {address}.",
  "marketplace.app.setup.desktopConnected": "Connected to {address}.",
  "marketplace.app.setup.open": "No sign-in or key needed.",
  "marketplace.app.blocked.update":
    "{host} runs an older FronBot version that cannot connect apps. Update FronBot on {host}, or ask its owner to update it.",
  "marketplace.app.blocked.member":
    "Only an owner or admin of {host} can connect apps there. Ask one of them to connect {name}, or to update FronBot on {host} so that members can connect apps.",
  "marketplace.app.blocked.mac": "{name} works only on a Mac that runs FronBot.",
  "marketplace.app.connectAgain": "Connect again",
  "marketplace.app.automation.askOnInstall": "Ask macOS for access at install",
  "marketplace.app.automation.title": "Access to Apple apps",
  "marketplace.app.automation.description":
    "macOS shows one prompt for each app. A closed app opens for a moment, then quits.",
  "marketplace.app.automation.request": "Ask for access",
  "marketplace.app.automation.allowed": "FronBot can now control all of the Apple apps.",
  "marketplace.app.automation.refused":
    "macOS did not give access to {apps}. Allow FronBot in System Settings › Privacy & Security › Automation.",
  "marketplace.app.automation.failed": "FronBot could not ask macOS about {apps}. Try again.",
  "marketplace.app.automation.app.calendar": "Calendar",
  "marketplace.app.automation.app.contacts": "Contacts",
  "marketplace.app.automation.app.mail": "Mail",
  "marketplace.app.automation.app.notes": "Notes",
  "marketplace.app.automation.app.reminders": "Reminders",
  "marketplace.app.automation.app.messages": "Messages",
  "marketplace.app.automation.app.safari": "Safari",
  "marketplace.app.signInTitle": "Sign in to {name} again",
  "marketplace.app.signInDescription":
    "{name} refused the saved sign-in. Your agents cannot use it until you sign in again.",

  "marketplace.plugin.aave.tagline": "Aave data and transactions",
  "marketplace.plugin.aave.description":
    "Aave helps users explore live Aave V3 and V4 markets, review wallet positions and DAO governance, simulate lending actions, and prepare non-custodial transactions. Every transaction is returned unsigned: the plugin reads the markets and writes the call, and the wallet stays with the user.",
  "marketplace.plugin.aave.app":
    "Live V3 and V4 markets, wallet positions, DAO governance, and prepared transactions, over one MCP server.",
  "marketplace.plugin.aave.prompt.stablecoinYield": "Where can I earn the most on stablecoins across Aave right now?",
  "marketplace.plugin.aave.prompt.usdcRates": "Which pays more for USDC right now, Aave V3 or V4 on Ethereum?",
  "marketplace.plugin.aave.prompt.healthFactor":
    "What's the health factor of 0x0a42b2f3a0d54157dbd7cc346335a4f1909fc02c, and how far from liquidation?",
  "marketplace.plugin.canva.tagline": "Designs, assets and exports",
  "marketplace.plugin.canva.description":
    "Canva lets users create and edit designs in words, search their own design library, upload and organize assets, export in the format a channel needs, and leave comments where the work is. Each user signs in to their own Canva account, and the agent can do what that account can do.",
  "marketplace.plugin.canva.app":
    "Design creation and editing, library search, asset and brand management, exports, and comments, over one MCP server.",
  "marketplace.plugin.canva.prompt.recentDesign": "Show me my most recently edited Canva design.",
  "marketplace.plugin.canva.prompt.socialResize": "Resize my launch poster for Instagram and export both as PNG.",
  "marketplace.plugin.canva.prompt.deckFromNotes": "Turn these release notes into a six-slide Canva presentation.",
  "marketplace.plugin.linear.tagline": "Issues and project triage",
  "marketplace.plugin.linear.description":
    "Linear lets agents list assigned issues, triage the backlog, update statuses, and draft new issues in the workspace the signed-in account belongs to. Each user signs in to their own Linear account through the browser.",
  "marketplace.plugin.linear.app":
    "Issue search, triage, status updates, and issue creation, over Linear's MCP server with browser sign-in.",
  "marketplace.plugin.linear.prompt.myWeek": "What is assigned to me this week?",
  "marketplace.plugin.linear.prompt.backlog": "Triage the backlog: what is stale, blocked, or missing an owner?",
  "marketplace.plugin.linear.prompt.newIssue": "File an issue for the crash in the sync queue with reproduction steps.",
  "marketplace.plugin.notion.tagline": "Docs and knowledge base",
  "marketplace.plugin.notion.description":
    "Notion lets agents read and write pages, search the workspace, and keep meeting notes and specs where the team already works. Each user signs in to their own Notion account through the browser.",
  "marketplace.plugin.notion.app":
    "Page search, reading, writing, and workspace navigation, over Notion's MCP server with browser sign-in.",
  "marketplace.plugin.notion.prompt.findSpec": "Find the current launch spec and summarize the open questions.",
  "marketplace.plugin.notion.prompt.meetingNotes":
    "Turn these bullets into a structured meeting note in my team space.",
  "marketplace.plugin.notion.prompt.updateDoc": "Update the onboarding doc with the new release checklist.",
  "marketplace.plugin.cobrain.tagline": "Shared memory for your AI agents",
  "marketplace.plugin.cobrain.description":
    "Cobrain is a Markdown memory that every AI you connect can read and write. Agents load the context of a client or project before working, search past notes and decisions, and save what they learn so the next thread starts where the last one ended. Each user signs in to their own Cobrain account.",
  "marketplace.plugin.cobrain.app": "Read, search and write notes in your Cobrain brain over one MCP server.",
  "marketplace.plugin.cobrain.prompt.startSession": "Load my Cobrain context for this project before we start.",
  "marketplace.plugin.cobrain.prompt.searchDecision": "Search my Cobrain notes for what we decided about pricing.",
  "marketplace.plugin.cobrain.prompt.saveNote": "Save a note in Cobrain with what we did today and what is left.",
  "marketplace.plugin.honcho.tagline": "Your memory across AI tools",
  "marketplace.plugin.honcho.description":
    "Honcho by Plastic Labs gives agents a long-term memory of you that other AI tools you connect can share. Agents save what they learn, and Honcho reasons over it to build a model of your preferences, goals and ways of working. Agents ask it questions before they start. FronBot agents keep their own memory too; Honcho is the memory that follows you to other tools. Messages that agents save go to your Honcho account.",
  "marketplace.plugin.honcho.app": "Save and query long-term memory in your Honcho workspaces over one MCP server.",
  "marketplace.plugin.honcho.prompt.recall": "Ask Honcho what it knows about how I like to work before we start.",
  "marketplace.plugin.honcho.prompt.save": "Save the decisions from this thread to Honcho.",
  "marketplace.plugin.honcho.prompt.preferences": "What does Honcho say about my writing style? Use it for this draft.",
  "marketplace.plugin.honcho.hint.apiKey": "Create a key at app.honcho.dev.",
  "marketplace.plugin.hindsight.tagline": "Memory that learns over time",
  "marketplace.plugin.hindsight.description":
    "Hindsight by Vectorize gives agents a long-term memory in Hindsight Cloud. Agents retain facts and events, recall them by meaning, time and entity, and reflect on them to form mental models. Memories are kept in banks, and agents can make a bank for each project or person. FronBot agents keep their own memory too; Hindsight is the memory that other AI tools you connect can share. What agents retain goes to your Hindsight Cloud account.",
  "marketplace.plugin.hindsight.app":
    "Retain, recall and reflect on memories in your Hindsight Cloud banks over one MCP server.",
  "marketplace.plugin.hindsight.prompt.recall":
    "Recall from Hindsight what we know about this project before we start.",
  "marketplace.plugin.hindsight.prompt.retain":
    "Retain the decisions and open questions from this thread in Hindsight.",
  "marketplace.plugin.hindsight.prompt.reflect":
    "Reflect on my Hindsight memories: what patterns do you see in my last month of work?",
  "marketplace.plugin.hindsight.hint.apiKey": "Create a key on the Connect page of Hindsight Cloud.",
  "marketplace.plugin.figma.tagline": "Designs and prototypes",
  "marketplace.plugin.figma.description":
    "Figma lets agents read design files, inspect components, styles and variables, and hand production specs to engineers. It connects to the MCP server in the Figma desktop app, on this computer. The server can read designs only; write support is in progress.",
  "marketplace.plugin.figma.app":
    "Design context, metadata, variables and screenshots, over the MCP server in the Figma desktop app. Read-only for now.",
  "marketplace.plugin.figma.prompt.handoff": "Hand off the checkout file: list screens, components, and styles.",
  "marketplace.plugin.figma.prompt.audit": "Audit this file for inconsistent spacing and color use.",
  "marketplace.plugin.figma.prompt.assets": "Extract the marketing icons at 2x for the app bundle.",
  "marketplace.plugin.paper.tagline": "Design canvas built on HTML and CSS",
  "marketplace.plugin.paper.description":
    "Paper lets agents read and write the design file that is open in Paper Desktop: inspect artboards, selections, computed styles, JSX and tokens, and create or change frames, text and styles. Install Paper Desktop, open it once, and open a file before you start. FronBot starts the Paper CLI that Paper Desktop installs. Paper needs no key. Write tools change the open file, so review each write before you approve it.",
  "marketplace.plugin.paper.app":
    "Reads and writes the open Paper Desktop file, over the local MCP server that the Paper CLI relays. Needs Paper Desktop with a file open.",
  "marketplace.plugin.paper.prompt.implement":
    "Implement the selected Paper frame in this codebase, with our code conventions.",
  "marketplace.plugin.paper.prompt.codeToDesign":
    "Use the styles in this repository and design a settings page in Paper.",
  "marketplace.plugin.paper.prompt.tokens":
    "List the design tokens in the open Paper file and compare them with our theme.",
  "marketplace.plugin.higgsfield.tagline": "AI images, videos and audio",
  "marketplace.plugin.higgsfield.description":
    "Higgsfield lets agents generate images, videos, characters and audio with Higgsfield models such as Seedance, Kling, Veo and MiniMax Hailuo, check the credit balance, and browse the Asset Library. Results are saved to the user's Higgsfield Assets. Each user signs in to their own Higgsfield account through the browser. Every generation uses credits of that account at standard rates, also on an unlimited plan.",
  "marketplace.plugin.higgsfield.app":
    "Image, video and audio generation, characters, credits and assets, over Higgsfield's MCP server with browser sign-in.",
  "marketplace.plugin.higgsfield.prompt.credits": "How many Higgsfield credits do I have?",
  "marketplace.plugin.higgsfield.prompt.productShot":
    "Make a Higgsfield product photo of a ceramic mug on a wooden table.",
  "marketplace.plugin.higgsfield.prompt.clip": "Make a 5-second Higgsfield video of waves at sunset.",
  "marketplace.plugin.sunra.tagline": "AI images, videos, audio and 3D",
  "marketplace.plugin.sunra.description":
    "Sunra lets agents make images, videos, audio and 3D models with models such as GPT Image, Nano Banana, Seedream, FLUX, Seedance, Kling and Veo, check the credit balance, and read the results. Results go to a project in the user's Sunra account. Each user signs in to their own Sunra account through the browser. Sunra first quotes the cost of each generation, and spends credits of that account only after it is confirmed.",
  "marketplace.plugin.sunra.app":
    "Image, video, audio and 3D generation, credits and results, over Sunra's MCP server with browser sign-in.",
  "marketplace.plugin.sunra.prompt.balance": "How many Sunra credits do I have?",
  "marketplace.plugin.sunra.prompt.poster": "Make a Sunra poster of a night market in the rain, in portrait format.",
  "marketplace.plugin.sunra.prompt.clip":
    "Make a 5-second Sunra video of a paper boat on a river. Tell me the cost first.",
  "marketplace.plugin.elevenlabs.tagline": "Speech, voices and voice agents",
  "marketplace.plugin.elevenlabs.description":
    "ElevenLabs lets agents turn text into speech, work with voices, and create, test and review ElevenLabs voice agents and their conversations. Generated audio comes back as a short-lived download link. Each user signs in to their own ElevenLabs account through the browser, and each generation uses credits of that account.",
  "marketplace.plugin.elevenlabs.app":
    "Text to speech, voices, and voice agent management, over ElevenLabs' MCP server with browser sign-in.",
  "marketplace.plugin.elevenlabs.prompt.speech":
    "Read this paragraph aloud with a calm ElevenLabs voice and give me the audio.",
  "marketplace.plugin.elevenlabs.prompt.agents": "List my ElevenLabs voice agents and the voice each one uses.",
  "marketplace.plugin.elevenlabs.prompt.conversations":
    "Summarize the last ten conversations of my support voice agent.",
  "marketplace.plugin.appleApps.tagline": "Mail, Calendar and more on your Mac",
  "marketplace.plugin.appleApps.description":
    "Apple apps lets agents use Mail, Calendar, Contacts, Reminders, Notes, Messages and Safari on this Mac. It works on macOS only. FronBot starts mcp-icloud, a community server that is not made by Apple or FronBot. The server controls the apps through AppleScript, on this computer, and needs no account and no key. When you install it, FronBot can ask macOS for access to all of these apps at once, with one prompt for each app. If you do not, macOS asks the first time an agent uses an app. To change this later, open System Settings › Privacy & Security › Automation. Agents can send email and iMessages, and change or delete events, contacts and reminders, so review each write before you approve it. What the tools read, such as email text, goes to the model provider of the agent.",
  "marketplace.plugin.appleApps.app":
    "Mail, Calendar, Contacts, Reminders, Notes, Messages and Safari, over the local mcp-icloud server. Needs macOS and Automation access.",
  "marketplace.plugin.appleApps.prompt.unread": "Summarize my unread email in Apple Mail from today.",
  "marketplace.plugin.appleApps.prompt.today": "What is on my Apple Calendar today and tomorrow?",
  "marketplace.plugin.appleApps.prompt.schedule":
    "Find the latest email about the project meeting and add the meeting to my calendar.",
  "marketplace.plugin.sentry.tagline": "Errors and crash triage",
  "marketplace.plugin.sentry.description":
    "Sentry lets agents search recent errors, inspect stack traces and affected releases, and summarize what broke after a deploy. Each user signs in to their own Sentry account through the browser.",
  "marketplace.plugin.sentry.app":
    "Error search, issue inspection, and release health, over Sentry's MCP server with browser sign-in.",
  "marketplace.plugin.sentry.prompt.newErrors": "What new errors appeared since yesterday's deploy?",
  "marketplace.plugin.sentry.prompt.topCrash": "Explain the top crash in the mobile project and its likely cause.",
  "marketplace.plugin.sentry.prompt.releaseHealth": "How healthy is the current release compared to the last one?",
  "marketplace.plugin.gitlab.tagline": "Issues, merge requests and pipelines",
  "marketplace.plugin.gitlab.description":
    "GitLab lets agents search projects, read and create issues, review and update merge requests, read repository files and commits, and check CI pipelines and jobs on GitLab.com. Each user signs in to their own GitLab account through the browser. Agents get the same permissions as the user: they can push commits, change issues and merge requests, and merge them. For a self-hosted GitLab, add an MCP server with your GitLab address followed by /api/v4/mcp in the MCP servers settings, and sign in there.",
  "marketplace.plugin.gitlab.app":
    "Projects, issues, merge requests, repositories and CI pipelines, over GitLab's MCP server with browser sign-in.",
  "marketplace.plugin.gitlab.prompt.reviewQueue": "Which merge requests wait for my review?",
  "marketplace.plugin.gitlab.prompt.failedPipeline": "Why did the last pipeline on the default branch fail?",
  "marketplace.plugin.gitlab.prompt.newIssue": "File an issue for the crash in the sync queue with reproduction steps.",
  "marketplace.plugin.vercel.tagline": "Deployments, build logs and projects",
  "marketplace.plugin.vercel.description":
    "Vercel lets agents list projects and recent deployments, read build and runtime logs, and find why a build failed. Each user signs in to their own Vercel account through the browser and chooses the teams that agents can use. In those teams, agents get the same rights as the user's account. They can also change environment variables, domains, DNS records and deployments, and buy domains.",
  "marketplace.plugin.vercel.app":
    "Projects, deployments, build logs, and runtime logs, over Vercel's MCP server with browser sign-in.",
  "marketplace.plugin.vercel.prompt.failedBuild": "Why did the last production deployment fail?",
  "marketplace.plugin.vercel.prompt.recentDeployments": "List the deployments from today and their status.",
  "marketplace.plugin.vercel.prompt.runtimeErrors": "Which routes had runtime errors in the last hour?",
  "marketplace.plugin.cloudflare.tagline": "Workers, DNS, storage and logs",
  "marketplace.plugin.cloudflare.description":
    "Cloudflare lets agents list and manage Workers, DNS records, R2, D1 and KV through the Cloudflare API, query Workers logs, and search the Cloudflare docs. Each user signs in to their own Cloudflare account through the browser. On Cloudflare's consent page, choose Read only: the default, Minimal, does not let agents see Workers, logs or DNS records. With write permissions, agents can deploy and delete Workers, change DNS records and change other account settings.",
  "marketplace.plugin.cloudflare.app":
    "Workers, DNS, storage, and logs, over Cloudflare's API MCP server with browser sign-in.",
  "marketplace.plugin.cloudflare.prompt.workers": "Which Workers are deployed in my Cloudflare account?",
  "marketplace.plugin.cloudflare.prompt.errors": "Which Cloudflare Workers logged errors in the last hour?",
  "marketplace.plugin.cloudflare.prompt.dns": "List the DNS records of each zone in my Cloudflare account.",
  "marketplace.plugin.supabase.tagline": "Databases, logs and edge functions",
  "marketplace.plugin.supabase.description":
    "Supabase lets agents list projects, run SQL, read table schemas and logs, check security and performance advisors, manage edge functions and branches, and search the Supabase docs. Each user signs in to their own Supabase account through the browser and chooses an organization. Agents get full access: they can run SQL that changes or deletes data, apply migrations, deploy edge functions, and create or pause projects.",
  "marketplace.plugin.supabase.app":
    "Databases, logs, and edge functions, over Supabase's MCP server with browser sign-in.",
  "marketplace.plugin.supabase.prompt.projects": "Which projects are in my Supabase organization?",
  "marketplace.plugin.supabase.prompt.tables": "List the tables and columns of my Supabase database.",
  "marketplace.plugin.supabase.prompt.errors": "Which errors did my Supabase project log in the last hour?",
  "marketplace.plugin.context7.tagline": "Current library documentation",
  "marketplace.plugin.context7.description":
    "Context7 fetches current documentation and API references for libraries and frameworks, so answers use the version the project actually runs. It needs no account and no key.",
  "marketplace.plugin.context7.app":
    "Current library documentation lookup, over the Context7 MCP server with no sign-in.",
  "marketplace.plugin.context7.prompt.apiCheck": "What is the current API for virtualized lists in this framework?",
  "marketplace.plugin.context7.prompt.migrate": "What changed between v2 and v3 of this router?",
  "marketplace.plugin.context7.prompt.example": "Show a current example for authenticated file uploads.",
  "marketplace.plugin.stripe.tagline": "Payments and billing review",
  "marketplace.plugin.stripe.description":
    "Stripe lets agents look up payments, customers, and invoices, and draft payment links, in the account the signed-in user can reach. Each user signs in to their own Stripe account through the browser.",
  "marketplace.plugin.stripe.app":
    "Payment, customer, and invoice lookup, over Stripe's MCP server with browser sign-in.",
  "marketplace.plugin.stripe.prompt.payment": "Look up this payment and explain why it failed.",
  "marketplace.plugin.stripe.prompt.customer": "Summarize this customer's invoices and outstanding balance.",
  "marketplace.plugin.stripe.prompt.link": "Draft a payment link for the Pro plan at 49 per month.",
  "marketplace.plugin.revenuecat.tagline": "Subscriptions, products and paywalls",
  "marketplace.plugin.revenuecat.description":
    "RevenueCat lets agents read and change the setup of your in-app subscriptions: apps, products, entitlements, offerings, packages, paywalls and experiments. Agents can also look up customers and their purchases, and read charts and metrics. A RevenueCat secret API key goes into one Authorization header. The key reaches one project. With a read-only key, agents can only read. With a write key, agents can submit products to the App Store for review, grant entitlements to customers, and delete packages, targeting rules and webhooks.",
  "marketplace.plugin.revenuecat.app":
    "Products, entitlements, offerings, paywalls and metrics, over RevenueCat's MCP server with a secret API key.",
  "marketplace.plugin.revenuecat.prompt.offerings": "Which offerings and packages does my RevenueCat project have?",
  "marketplace.plugin.revenuecat.prompt.revenue":
    "How did my RevenueCat revenue and active subscriptions change this month?",
  "marketplace.plugin.revenuecat.prompt.customer":
    "Which entitlements does this RevenueCat customer have, and when do they expire?",
  "marketplace.plugin.revenuecat.hint.apiKey":
    "In the RevenueCat dashboard, open API keys in your project and create a secret API key. A read-only key is enough to view data.",
  "marketplace.plugin.posthog.tagline": "Product analytics and flags",
  "marketplace.plugin.posthog.description":
    "PostHog lets agents query events and funnels, inspect feature flags, and summarize what changed after a release. A personal API key from the project settings goes into one Authorization header.",
  "marketplace.plugin.posthog.app":
    "Event, funnel, and feature-flag access, over PostHog's MCP server with a personal API key.",
  "marketplace.plugin.posthog.prompt.funnel": "How does the signup funnel look for the last 14 days?",
  "marketplace.plugin.posthog.prompt.flag": "Which feature flags are enabled for this user?",
  "marketplace.plugin.posthog.prompt.release": "Did activation change after last week's release?",
  "marketplace.plugin.airtable.tagline": "Bases and records",
  "marketplace.plugin.airtable.description":
    "Airtable lets agents list bases, read and update records, and summarize table contents. An API key from the account page is passed to the local server as one environment variable.",
  "marketplace.plugin.airtable.app":
    "Base listing and record access, over a local MCP server with an Airtable API key.",
  "marketplace.plugin.airtable.prompt.bases": "What bases do I have access to?",
  "marketplace.plugin.airtable.prompt.records": "Summarize the launch tracker table.",
  "marketplace.plugin.airtable.prompt.update": "Mark the shipped features as done in the roadmap base.",
  "marketplace.plugin.firecrawl.tagline": "Web extraction and search",
  "marketplace.plugin.firecrawl.description":
    "Firecrawl lets agents scrape pages, extract structured data, and search the web through one API. An API key from the Firecrawl dashboard is passed to the local server as one environment variable.",
  "marketplace.plugin.firecrawl.app":
    "Page scraping, extraction, and web search, over a local MCP server with a Firecrawl API key.",
  "marketplace.plugin.firecrawl.prompt.scrape": "Extract the pricing table from this page as structured data.",
  "marketplace.plugin.firecrawl.prompt.research": "Research competitor pricing and cite each source page.",
  "marketplace.plugin.firecrawl.prompt.monitor": "What changed on our changelog page this month?",
  "marketplace.plugin.braveSearch.tagline": "Private web search",
  "marketplace.plugin.braveSearch.description":
    "Brave Search lets agents search the web and local results without tracking. An API key from the Brave Search API dashboard is passed to the local server as one environment variable.",
  "marketplace.plugin.braveSearch.app": "Web and local search, over a local MCP server with a Brave API key.",
  "marketplace.plugin.braveSearch.prompt.search": "What are reviewers saying about this framework version?",
  "marketplace.plugin.braveSearch.prompt.news": "Find today's announcements for this product area.",
  "marketplace.plugin.braveSearch.prompt.compare": "Compare these two vendors with cited sources.",
  "marketplace.plugin.obsidian.tagline": "Notes in your vault",
  "marketplace.plugin.obsidian.description":
    "Obsidian lets agents search, read and write the notes in your vault, so the vault can be their memory. The local server connects to the Local REST API plugin in the Obsidian app on this computer. The plugin's API key is passed to the local server as one environment variable. Keep Obsidian open while agents use it.",
  "marketplace.plugin.obsidian.app":
    "Note search, reading and editing, over a local MCP server with the Local REST API plugin key.",
  "marketplace.plugin.obsidian.prompt.recall": "What do my notes say about the decisions on this project?",
  "marketplace.plugin.obsidian.prompt.save": "Save this decision as a new note in my vault.",
  "marketplace.plugin.obsidian.prompt.log": "Add a summary of today's work to my Work log note.",
  "marketplace.plugin.obsidian.hint.apiKey": "In Obsidian, open Settings > Local REST API and copy the API key.",
  "marketplace.plugin.resend.tagline": "Transactional email",
  "marketplace.plugin.resend.description":
    "Resend lets agents send transactional email and check delivery through one API. An API key from the Resend dashboard is passed to the local server as one environment variable.",
  "marketplace.plugin.resend.app": "Email sending and delivery checks, over a local MCP server with a Resend API key.",
  "marketplace.plugin.resend.prompt.send": "Send the launch announcement draft to the beta list.",
  "marketplace.plugin.resend.prompt.status": "Did the invoice email reach the customer?",
  "marketplace.plugin.resend.prompt.template": "Draft a password-reset email for the new flow.",
  "marketplace.plugin.omnisend.tagline": "Email and SMS marketing",
  "marketplace.plugin.omnisend.description":
    "Omnisend lets agents read campaign and form reports, find contacts and segments, and create and edit campaigns, automations, email templates, forms and products. Each user connects with an API key from their own Omnisend account. Agents can do what the key allows, which can include sending campaigns and deleting data.",
  "marketplace.plugin.omnisend.app":
    "Campaigns, automations, contacts, segments, forms and reports, over Omnisend's MCP server with an API key.",
  "marketplace.plugin.omnisend.prompt.lastCampaign":
    "How did last week's campaigns perform compared to the week before?",
  "marketplace.plugin.omnisend.prompt.segment":
    "How many contacts are in the VIP segment, and how did it change this month?",
  "marketplace.plugin.omnisend.prompt.draftCampaign": "Draft a campaign for the new collection, but do not send it.",
  "marketplace.plugin.postiz.tagline": "Social media scheduling",
  "marketplace.plugin.omnisend.hint.apiKey": "In Omnisend, open Store settings > API keys and create a key.",
  "marketplace.plugin.postiz.description":
    "Postiz lets agents list your social media channels, and draft, schedule and publish posts on more than 30 networks, such as X, LinkedIn, Instagram and TikTok. Agents can also upload media and make AI images and videos. Sign in to your Postiz account through the browser, or paste the API key from Settings › Developers in Postiz. All Postiz cloud plans include API access. Agents can publish a post immediately, so review each post before you approve it.",
  "marketplace.plugin.postiz.app":
    "Channels, drafts, scheduled posts and media, over Postiz's MCP server with browser sign-in or an API key.",
  "marketplace.plugin.postiz.prompt.channels": "Which social media channels are connected to Postiz?",
  "marketplace.plugin.postiz.prompt.week": "Which posts are scheduled for next week?",
  "marketplace.plugin.postiz.prompt.draft": "Draft a LinkedIn post about our new release, but do not schedule it.",
  "marketplace.plugin.trypost.tagline": "Social media scheduling",
  "marketplace.plugin.trypost.description":
    "TryPost lets agents list your connected channels, and draft, schedule, queue and publish posts on X, LinkedIn, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky, Mastodon, Pinterest and more. Agents can also read analytics, manage ideas and approvals, and set posting times. Sign in to your TryPost account through the browser and choose a workspace. Agents can publish a post immediately, so review each post before you approve it.",
  "marketplace.plugin.trypost.app":
    "Channels, posts, queue, ideas and analytics, over TryPost's MCP server with browser sign-in.",
  "marketplace.plugin.trypost.prompt.week": "Which posts are scheduled for this week?",
  "marketplace.plugin.trypost.prompt.draft": "Draft a LinkedIn post about our new release, but do not schedule it.",
  "marketplace.plugin.trypost.prompt.analytics": "Which of my posts from last month had the most engagement?",
  "marketplace.plugin.composio.tagline": "Gmail, Slack, GitHub and 1,000+ more apps",
  "marketplace.plugin.composio.description":
    "Composio connects your agents to Gmail, Slack, GitHub and more than 1,000 other apps through one MCP server. Sign in with your Composio account. When an agent needs an app, it asks you to connect that app.",
  "marketplace.plugin.composio.app":
    "The apps you connect in your Composio account. An agent asks you to connect an app when it needs it.",
  "marketplace.plugin.composio.prompt.inbox": "Summarize my unread email and draft replies to the urgent ones.",
  "marketplace.plugin.composio.prompt.handoff": "Post a summary of this pull request to our team channel.",
  "marketplace.plugin.composio.prompt.apps": "Which apps and actions can you use through Composio?",
  "marketplace.plugin.composio.hint.apiKey": "Find it in your Composio account, in Settings > Sessions & API Key.",
  "marketplace.plugin.neon.tagline": "Postgres projects, branches and migrations",
  "marketplace.plugin.neon.description":
    "Neon lets agents list projects and branches, run SQL, read table schemas, test schema changes on a temporary branch, find slow queries, and search the Neon docs. Each user signs in to their own Neon account through the browser and can choose read-only access when they authorize. With full access, agents can run SQL that changes or deletes data, and create, reset or delete branches, databases and projects. Neon recommends its MCP server for development and testing, not for production databases.",
  "marketplace.plugin.neon.app":
    "Postgres projects, branches, SQL, and migrations, over Neon's MCP server with browser sign-in.",
  "marketplace.plugin.neon.prompt.projects": "Which projects and branches are in my Neon account?",
  "marketplace.plugin.neon.prompt.slowQueries": "Which queries are the slowest on my Neon database, and why?",
  "marketplace.plugin.neon.prompt.migration":
    "Add an index on the orders table in a temporary branch, and show me the result before you apply it.",
  "marketplace.plugin.prisma.tagline": "Postgres databases, backups and Compute apps",
  "marketplace.plugin.prisma.description":
    "Prisma lets agents list and create Prisma Postgres databases, read schemas, run SQL, list backups and restore them to a new database, manage Object Storage buckets, read Compute builds and logs, and search the Prisma docs. Each user signs in to their own Prisma account through the browser and selects a workspace. Agents get full access: they can run SQL that changes or deletes data, update schemas, delete databases and buckets, and stop, roll back or delete Compute deployments.",
  "marketplace.plugin.prisma.app":
    "Databases, SQL, backups, and Compute apps, over Prisma's MCP server with browser sign-in.",
  "marketplace.plugin.prisma.prompt.databases": "Which databases are in my Prisma workspace?",
  "marketplace.plugin.prisma.prompt.backups": "Show me all available backups of my database.",
  "marketplace.plugin.prisma.prompt.logs": "Show the runtime logs of my latest Compute deployment.",
  "marketplace.plugin.netlify.tagline": "Projects, deploys and request logs",
  "marketplace.plugin.netlify.description":
    "Netlify lets agents list projects and deploys, read edge request logs, create projects, and deploy code to an existing project. Each user signs in to their own Netlify account through the browser. Agents get the same access as the user's account: they can change environment variables, forms and visitor access, install or remove extensions, and delete form submissions and environment variables.",
  "marketplace.plugin.netlify.app":
    "Projects, deploys, request logs, and site settings, over Netlify's MCP server with browser sign-in.",
  "marketplace.plugin.netlify.prompt.latestDeploy":
    "What is the status of the latest deploy of each of my Netlify projects?",
  "marketplace.plugin.netlify.prompt.errors": "Which URLs of my site returned server errors in the last day?",
  "marketplace.plugin.netlify.prompt.deploy": "Deploy this folder to my existing Netlify project.",
  "marketplace.plugin.railway.tagline": "Projects, services and deployments",
  "marketplace.plugin.railway.description":
    "Railway lets agents list projects and services, create projects, redeploy services, and manage feature flags. Agents can also give multi-step work to the Railway Agent, which reads logs, finds why a deploy failed, creates services and sets variables. Each user signs in to their own Railway account through the browser and chooses the workspaces and projects that agents can use. Agents get full access in those projects: they can deploy staged changes, delete feature flags, and change services, variables, databases and networking through the Railway Agent.",
  "marketplace.plugin.railway.app":
    "Projects, services, and deployments, over Railway's MCP server with browser sign-in.",
  "marketplace.plugin.railway.prompt.projects": "Which projects and services are in my Railway workspace?",
  "marketplace.plugin.railway.prompt.crash": "Why does my backend service on Railway crash on deploy?",
  "marketplace.plugin.railway.prompt.redeploy": "Redeploy the API service in my Railway project.",
  "marketplace.plugin.render.tagline": "Services, deploys and logs",
  "marketplace.plugin.render.description":
    "Render lets agents list workspaces and services, read logs, events and metrics, see the deploy history, trigger deploys, and run read-only SQL on Render Postgres. A Render API key goes into one Authorization header. The key reaches every workspace of the Render account. Agents can create web services, static sites, cron jobs, Postgres databases and Key Value instances, which can cost money, and they can replace the environment variables of a service. The server cannot delete a resource.",
  "marketplace.plugin.render.app": "Services, deploys, logs, and metrics, over Render's MCP server with an API key.",
  "marketplace.plugin.render.prompt.services": "Which services are in my Render workspace?",
  "marketplace.plugin.render.prompt.logs": "Which errors did my Render web service log in the last hour?",
  "marketplace.plugin.render.prompt.deploy": "Why did the last deploy of my Render service fail?",
  "marketplace.plugin.atlassian.tagline": "Jira work items and Confluence pages",
  "marketplace.plugin.atlassian.description":
    "Atlassian lets agents search and read Jira work items, Confluence pages and Bitbucket pull requests, and create or update work items, pages and comments. Each user signs in to their own Atlassian account through the browser and approves the access on a consent screen. Agents get the same permissions as the user: they can change work items and pages, change page permissions, and merge pull requests. Tools that delete Jira data stay off until an organization admin turns them on. Each tool call uses Rovo credits.",
  "marketplace.plugin.atlassian.app":
    "Jira, Confluence, and Bitbucket, over Atlassian's MCP server with browser sign-in.",
  "marketplace.plugin.atlassian.prompt.assigned": "Which open Jira work items are assigned to me?",
  "marketplace.plugin.atlassian.prompt.releasePage":
    "Find the Confluence page about our release process and summarize it.",
  "marketplace.plugin.atlassian.prompt.newItem": "Create a Jira work item for the login bug with steps to reproduce.",
  "marketplace.plugin.todoist.tagline": "Tasks, projects and reminders",
  "marketplace.plugin.todoist.description":
    "Todoist lets agents find tasks by date, text, label or filter, add and reschedule tasks, and manage projects, sections, labels, comments and reminders. Each user signs in to their own Todoist account through the browser. Agents get read and write access: they can change, complete and delete tasks, projects and other items.",
  "marketplace.plugin.todoist.app": "Tasks, projects, and reminders, over Todoist's MCP server with browser sign-in.",
  "marketplace.plugin.todoist.prompt.today": "Which Todoist tasks are due today?",
  "marketplace.plugin.todoist.prompt.capture": "Add these action items to my Todoist Inbox.",
  "marketplace.plugin.todoist.prompt.overdue": "Move my overdue Todoist tasks to tomorrow.",
  "marketplace.plugin.ticktick.tagline": "Tasks, lists, habits and focus",
  "marketplace.plugin.ticktick.description":
    "TickTick lets agents search and filter tasks, add and update tasks, and manage lists, sections, folders, tags and comments. Agents can also read and change habits and focus records, and read events from the calendars connected to TickTick. Each user signs in to their own TickTick account through the browser. Agents get read and write access: they can complete, move and delete tasks, and delete tags and focus records.",
  "marketplace.plugin.ticktick.app":
    "Tasks, lists, habits and focus records, over TickTick's MCP server with browser sign-in.",
  "marketplace.plugin.ticktick.prompt.today": "Which TickTick tasks are due today?",
  "marketplace.plugin.ticktick.prompt.capture": "Add these action items to my TickTick Inbox.",
  "marketplace.plugin.ticktick.prompt.week": "Which TickTick tasks did I complete last week?",
  "marketplace.plugin.trello.tagline": "Boards, lists and cards",
  "marketplace.plugin.trello.description":
    "Trello lets agents search and read boards, lists, cards, checklists and comments, create boards and cards, move lists and cards, mark cards done, and add checklists, comments and labels. Agents can also read and add cards in the user's Trello Inbox, and read Planner events, which can come from a connected Google or Outlook calendar. Each user signs in to their own Trello account through the browser and chooses the workspaces on a consent screen. Agents get the same permissions as the user in those workspaces. They can archive cards and lists, but the server cannot delete anything permanently.",
  "marketplace.plugin.trello.app": "Boards, lists, and cards, over Trello's MCP server with browser sign-in.",
  "marketplace.plugin.trello.prompt.myCards": "Which Trello cards are assigned to me?",
  "marketplace.plugin.trello.prompt.board": "Summarize what is in progress on my Trello board.",
  "marketplace.plugin.trello.prompt.newCards": "Add these action items as cards to my Trello board.",
  "marketplace.plugin.clickup.tagline": "Tasks, docs and team updates",
  "marketplace.plugin.clickup.description":
    "ClickUp lets agents search tasks, docs, comments and chat, create and update tasks, lists and docs, post comments, send chat messages and track time. Each user signs in to their own ClickUp account through the browser. Agents get the same permissions as the user. They can move tasks to the trash and delete comments.",
  "marketplace.plugin.clickup.app":
    "Tasks, docs, comments, chat and time tracking, over ClickUp's MCP server with browser sign-in.",
  "marketplace.plugin.clickup.prompt.findTasks": "Find my open ClickUp tasks due this week.",
  "marketplace.plugin.clickup.prompt.createTask": "Create a ClickUp task for these action items and assign it to me.",
  "marketplace.plugin.clickup.prompt.summarizeDoc":
    "Find the latest project update in ClickUp and summarize the open questions.",
  "marketplace.plugin.coinbase.tagline": "Crypto prices, portfolios and trading",
  "marketplace.plugin.coinbase.description":
    "Coinbase lets agents read prices, balances, portfolios, orders and fees in Coinbase Advanced Trade, preview and place orders, convert between assets, and move funds between portfolios. Each user signs in to their own Coinbase account through the browser. Agents get the same permissions as the user. Orders and conversions use real funds, and agents can pay for x402 requests from the USDC balance.",
  "marketplace.plugin.coinbase.app":
    "Prices, balances, portfolios, orders and conversions, over Coinbase's MCP server with browser sign-in.",
  "marketplace.plugin.coinbase.prompt.balances": "What are my Coinbase balances in each portfolio?",
  "marketplace.plugin.coinbase.prompt.price": "Show the BTC-USD price on Coinbase and how it moved this week.",
  "marketplace.plugin.coinbase.prompt.previewOrder":
    "Preview a 50 USD market buy of ETH on Coinbase. Do not place the order.",
  "marketplace.plugin.robinhood.tagline": "Brokerage accounts and agentic trading",
  "marketplace.plugin.robinhood.description":
    "Robinhood lets agents read the accounts, positions, balances, transaction history and watchlists of a Robinhood customer, read market data, and place stock, options and crypto orders. Each user signs in to their own Robinhood account through the browser. At the first sign-in, Robinhood asks the user to open a separate Agentic account. Agents can trade only in that account, and by default they place orders without asking the user to approve each one.",
  "marketplace.plugin.robinhood.app":
    "Accounts, positions, market data and trades, over Robinhood's MCP server with browser sign-in.",
  "marketplace.plugin.robinhood.prompt.positions": "Summarize my Robinhood positions and how they moved today.",
  "marketplace.plugin.robinhood.prompt.watchlist": "How did each stock on my Robinhood watchlist move this week?",
  "marketplace.plugin.robinhood.prompt.agenticCash": "How much cash is in my Robinhood Agentic account?",
  "marketplace.plugin.huggingface.tagline": "Models, datasets and papers on the Hub",
  "marketplace.plugin.huggingface.description":
    "Hugging Face lets agents search models, datasets, Spaces, collections and papers on the Hugging Face Hub, read model cards and repository files, preview datasets, and search the Hugging Face documentation. It uses public Hub data and needs no account and no key. The tools only read: agents cannot create repositories or run jobs.",
  "marketplace.plugin.huggingface.app":
    "Model, dataset, Space, paper, and docs search, over Hugging Face's MCP server with no sign-in.",
  "marketplace.plugin.huggingface.prompt.models": "Find small open models for speech recognition on Hugging Face.",
  "marketplace.plugin.huggingface.prompt.papers": "Which papers are trending on Hugging Face today?",
  "marketplace.plugin.huggingface.prompt.dataset": "Find a dataset of weather time series and show its columns.",
  "marketplace.auth.apiKey": "API key",
  "marketplace.auth.personalApiKey": "Personal API key",
  "marketplace.auth.createKey": "Create a key",

  "marketplace.skill.doc": "SKILL.md",
  "marketplace.try.in": "Try in {name}",

  "marketplace.skills.yours": "Your skills",
  "marketplace.skills.seeAll": "See all",
  "marketplace.skills.seeAllName": "See all: {name}",
  "marketplace.skills.none": "No agent has a skill yet.",
  "marketplace.skills.noneHint": "A skill teaches an agent one task. Add one below, or create your own.",
  "marketplace.skills.sourceLabel": "Source",
  "marketplace.skills.source.all": "All",
  "marketplace.skills.source.verified": "Verified",
  "marketplace.skills.source.public": "Public",
  "marketplace.skills.source.verifiedLong": "Verified by FronBot",
  "marketplace.skills.source.publicLong": "Reviewed by FronBot",
  "marketplace.skills.sortLabel": "Sort",
  "marketplace.skills.sortName": "Sort: {name}",
  "marketplace.skills.sort.installs": "Most used",
  "marketplace.skills.sort.updated": "Recently updated",
  "marketplace.skills.sort.name": "Name",
  "marketplace.skills.featured": "Featured",
  "marketplace.skills.all": "All skills",
  "marketplace.skills.count": { one: "{count} skill", other: "{count} skills" },
  "marketplace.skills.searchIn": "Search {name}",
  "marketplace.skills.missing": "This skill is not in the Marketplace.",
  "marketplace.skills.state.off": "Off",
  "marketplace.skills.state.repair": "Needs repair",
  "marketplace.skills.state.update": "Update available",
  "marketplace.skills.state.modified": "Changed by you",
  "marketplace.skills.stateOn": "{state} on {agents}",
  "marketplace.skills.version": "Version {version}",
  "marketplace.skills.origin.local": "Made on this computer",
  "marketplace.skills.origin.workspace": "In this agent's folder",
  "marketplace.skills.origin.marketplace": "From the Marketplace · version {version}",
  "marketplace.skills.origin.github": "From GitHub · {repository}",
  "marketplace.skills.github.search": "Search, or paste a GitHub link",
  "marketplace.skills.github.reading": "Looking for skills in the repository",
  "marketplace.skills.github.trust": "FronBot did not review skills from GitHub. Read a skill before you add it.",
  "marketplace.skills.github.source": "GitHub · {repository} at {commit}",
  "marketplace.skills.github.open": "GitHub",
  "marketplace.skills.github.openName": "Open {repository} on GitHub",
  "marketplace.skills.status.notAdded": "Not added",
  "marketplace.skills.status.on": "On {agents}",
  "marketplace.skills.agentCount": { one: "{count} agent", other: "{count} agents" },
  "marketplace.skills.allAgents": "all agents",
  "marketplace.skills.agentsTitle": "Agents · {total}",
  "marketplace.skills.agents.search": "Search agents",
  "marketplace.skills.agents.searchName": "Search the agents with {name}",
  "marketplace.skills.agents.noMatch": "No agent matches “{query}”.",
  "marketplace.skills.agents.removeAll": "Remove all",
  "marketplace.skills.agents.removeAllName": {
    one: "Remove {name} from {count} agent",
    other: "Remove {name} from all {count} agents",
  },
  "marketplace.skills.agent.toggle": "{name} for {agent}",
  "marketplace.skills.agent.remove": "Remove",
  "marketplace.skills.agent.removeName": "Remove {name} from {agent}",
  "marketplace.skills.add": "Add",
  "marketplace.skills.addName": "Add {name} to agents",
  "marketplace.skills.addToAgents": "Add to agents",
  "marketplace.skills.onOf": "On {have} of {total}",
  "marketplace.skills.chooseAgents": "{name} is on {agents}. Choose agents",
  "marketplace.skills.dialog.list": "Agents with {name}",
  "marketplace.skills.dialog.search": { one: "Search {count} agent", other: "Search {count} agents" },
  "marketplace.skills.dialog.all": { one: "All {count} agent", other: "All {count} agents" },
  "marketplace.skills.dialog.allMatches": { one: "All {count} match", other: "All {count} matches" },
  "marketplace.skills.dialog.checked": "{checked} of {total}",
  "marketplace.skills.dialog.save": "Save",
  "marketplace.skills.dialog.saveBoth": "Save: add {added}, remove {removed}",
  "marketplace.skills.dialog.addTo": "Add to {agents}",
  "marketplace.skills.dialog.removeFrom": "Remove from {agents}",
  "marketplace.skills.dialog.full": "Skill limit reached",
  "marketplace.skills.dialog.unread": "Skills not read",
  "marketplace.skills.local.gone": "No agent has this skill now.",

  "marketplace.notice.agentAdded": "{name} added.",
  "marketplace.notice.agentUpdated": "{name} updated.",
  "marketplace.notice.appConnected": "{name} connected.",
  "marketplace.notice.appDisconnected": "{name} disconnected.",
  "marketplace.notice.serverRemoved": "{name} removed.",
  "marketplace.notice.skillInstalled": {
    one: "{name} installed on {count} agent.",
    other: "{name} installed on {count} agents.",
  },
  "marketplace.notice.skillRemoved": {
    one: "{name} removed from {count} agent.",
    other: "{name} removed from {count} agents.",
  },
  "marketplace.error.skillPartial": "{name} did not change on these agents: {agents}. {reason}",

  "marketplace.error.openLink": "Could not open the link.",
  "marketplace.error.copyLink": "Could not copy the link.",
  "marketplace.error.connectNoServer": "Select a local server to connect this app.",
  "marketplace.error.installNoServer": "Select a local server to install a plugin.",
  "marketplace.error.installNoAgent": "Choose an agent to install this plugin's skills.",
  "marketplace.error.installLocalOnHost":
    "Install {name} on the computer that runs these agents: its app runs its server on that computer.",
  "marketplace.error.installOnHost":
    "Install {name} on the computer that runs these agents: its app needs a browser sign-in.",
  "marketplace.error.appInvalid": "{name} cannot be added: {reason}",
  "marketplace.error.appNotConnected": "Could not connect {name}: {reason}",
  "marketplace.error.uninstallNoServer": "Select a local server to uninstall a plugin.",
  "marketplace.error.uninstallPartial": "Some of {name} could not be removed. {failures}",
  "marketplace.error.actionFailed": "Could not complete the marketplace action. Try again.",
  "marketplace.thisAgent": "this agent",
  "marketplace.plugin.1inch.tagline": "API docs and SDK examples",
  "marketplace.plugin.1inch.description":
    "1inch lets agents search the 1inch Business API documentation and read SDK code examples for swaps, limit orders, and other integrations. Documentation search and SDK examples need no account and no key.",
  "marketplace.plugin.1inch.app.app-1inch-mcp":
    "1inch documentation search and SDK examples, over the 1inch MCP server with no sign-in.",
  "marketplace.plugin.1inch.prompt.prompt-swap-api":
    "How do I get a swap quote with the 1inch API? Show the request parameters.",
  "marketplace.plugin.1inch.prompt.prompt-sdk-example": "Show the SDK example for creating a limit order.",
  "marketplace.plugin.1inch.prompt.prompt-chains": "Which chains does the 1inch Swap API support?",
  "marketplace.plugin.21st.tagline": "React UI component catalog",
  "marketplace.plugin.21st.description":
    "21st lets agents search a catalog of React UI components and add the chosen components to the project. Each user signs in to their own 21st account through the browser.",
  "marketplace.plugin.21st.app.app-21st-mcp":
    "UI component search and install, over 21st's MCP server with browser sign-in.",
  "marketplace.plugin.21st.prompt.prompt-pricing-table": "Find a pricing table component that fits this landing page.",
  "marketplace.plugin.21st.prompt.prompt-navbar": "Add a responsive navigation bar component to the header.",
  "marketplace.plugin.21st.prompt.prompt-compare": "Show three date picker components and compare their props.",
  "marketplace.plugin.2chat.tagline": "WhatsApp, SMS, and voice",
  "marketplace.plugin.2chat.description":
    "2Chat lets agents read WhatsApp and SMS conversations, look up and add contacts, and draft replies on the 2Chat numbers of the signed-in account. Each user signs in to their own 2Chat account through the browser.",
  "marketplace.plugin.2chat.app.app-2chat-mcp":
    "WhatsApp, SMS, contact, and call tools, over 2Chat's MCP server with browser sign-in.",
  "marketplace.plugin.2chat.prompt.prompt-unread": "Summarize the WhatsApp conversations that have no reply yet.",
  "marketplace.plugin.2chat.prompt.prompt-contact": "Add a contact for Ana Ruiz with her phone number and company.",
  "marketplace.plugin.2chat.prompt.prompt-draft-reply":
    "Draft a reply to the last message from this customer about the delivery date.",
  "marketplace.plugin.adobe-analytics.tagline": "Web analytics reports and segments",
  "marketplace.plugin.adobe-analytics.description":
    "Adobe Analytics lets agents find report suites, dimensions, metrics, segments and Workspace projects, and run ranked and trended reports. Each user signs in with their own Adobe ID through the browser and selects an organization. An Adobe administrator must first give the account MCP Read-only Access or MCP Full Access. With MCP Full Access, agents can also create and update segments, calculated metrics, date ranges and Workspace projects.",
  "marketplace.plugin.adobe-analytics.app.app-adobe-analytics-mcp":
    "Report suites, reports, segments and Workspace projects, over Adobe's MCP server with browser sign-in.",
  "marketplace.plugin.adobe-analytics.prompt.prompt-top-pages": "Which pages had the most visits last week?",
  "marketplace.plugin.adobe-analytics.prompt.prompt-trend":
    "Show the daily orders for this month and compare them with last month.",
  "marketplace.plugin.adobe-analytics.prompt.prompt-segment":
    "Which segments do we have for mobile visitors, and how are they defined?",
  "marketplace.plugin.adspirer.tagline": "Ad campaign reporting",
  "marketplace.plugin.adspirer.description":
    "Adspirer lets agents read campaign performance and draft campaign changes across Google Ads, Meta Ads, LinkedIn Ads, and TikTok Ads accounts that the user connects in Adspirer. Each user signs in to their own Adspirer account through the browser.",
  "marketplace.plugin.adspirer.app.app-adspirer-mcp":
    "Ad account reporting and campaign management, over Adspirer's MCP server with browser sign-in.",
  "marketplace.plugin.adspirer.prompt.prompt-weekly":
    "How did my Google Ads campaigns perform last week compared to the week before?",
  "marketplace.plugin.adspirer.prompt.prompt-waste": "Which keywords spent the most this month with no conversions?",
  "marketplace.plugin.adspirer.prompt.prompt-draft-ads": "Draft three new ad headlines for the spring sale campaign.",
  "marketplace.plugin.affinity.tagline": "Relationship CRM for dealmaking",
  "marketplace.plugin.affinity.description":
    "Affinity lets agents search people, companies, and opportunities, read notes and interaction history, and update lists in the CRM of the signed-in account. Each user signs in to their own Affinity account through the browser.",
  "marketplace.plugin.affinity.app.app-affinity-mcp":
    "CRM search, notes, and list updates, over Affinity's MCP server with browser sign-in.",
  "marketplace.plugin.affinity.prompt.prompt-who-knows": "Who on my team has the strongest connection to this company?",
  "marketplace.plugin.affinity.prompt.prompt-pipeline":
    "Summarize the deals in my pipeline list that had no contact in 30 days.",
  "marketplace.plugin.affinity.prompt.prompt-meeting-prep":
    "Prepare a brief on this founder from our notes and past emails.",
  "marketplace.plugin.agentmail.tagline": "Email inboxes for agents",
  "marketplace.plugin.agentmail.description":
    "AgentMail lets agents create email inboxes, read threads, and draft and send messages from those inboxes. Each user signs in to their own AgentMail account through the browser.",
  "marketplace.plugin.agentmail.app.app-agentmail-mcp":
    "Inbox, thread, and message tools, over AgentMail's MCP server with browser sign-in.",
  "marketplace.plugin.agentmail.prompt.prompt-new-inbox": "Create an inbox for the support agent.",
  "marketplace.plugin.agentmail.prompt.prompt-summarize": "Summarize the unread threads in the support inbox.",
  "marketplace.plugin.agentmail.prompt.prompt-draft": "Draft a reply to the latest message in the billing thread.",
  "marketplace.plugin.ahrefs.tagline": "SEO and keyword data",
  "marketplace.plugin.ahrefs.description":
    "Ahrefs lets agents research keywords, backlinks, organic traffic, and competitor sites with Ahrefs data. Each user signs in to their own Ahrefs account through the browser.",
  "marketplace.plugin.ahrefs.app.app-ahrefs-mcp":
    "Keyword, backlink, and site research, over Ahrefs's MCP server with browser sign-in.",
  "marketplace.plugin.ahrefs.prompt.prompt-keywords": "Find low-difficulty keywords about home espresso machines.",
  "marketplace.plugin.ahrefs.prompt.prompt-competitors":
    "Which pages bring the most organic traffic to this competitor?",
  "marketplace.plugin.ahrefs.prompt.prompt-backlinks": "List the new backlinks to our site in the last 30 days.",
  "marketplace.plugin.airwallex.tagline": "Business accounts and cards",
  "marketplace.plugin.airwallex.description":
    "Airwallex lets agents read balances and transactions, build cashflow reports, create beneficiaries, and issue cards in the production account of the signed-in user. Each user signs in to their own Airwallex account through the browser.",
  "marketplace.plugin.airwallex.app.app-airwallex-mcp":
    "Balances, transactions, reports, beneficiaries, and cards, over Airwallex's MCP server with browser sign-in.",
  "marketplace.plugin.airwallex.prompt.prompt-balances": "What are my balances in each currency today?",
  "marketplace.plugin.airwallex.prompt.prompt-cashflow": "Build a cashflow report for last month.",
  "marketplace.plugin.airwallex.prompt.prompt-card-spend": "Which cards had the most spend this quarter?",
  "marketplace.plugin.akiflow.tagline": "Tasks and calendar planning",
  "marketplace.plugin.akiflow.description":
    "Akiflow lets agents read and add tasks, plan the day, and check calendar events in the signed-in account. Each user signs in to their own Akiflow account through the browser.",
  "marketplace.plugin.akiflow.app.app-akiflow-mcp":
    "Task, calendar, and planning tools, over Akiflow's MCP server with browser sign-in.",
  "marketplace.plugin.akiflow.prompt.prompt-today": "What is on my plan for today?",
  "marketplace.plugin.akiflow.prompt.prompt-add-task": "Add a task to review the contract draft on Friday morning.",
  "marketplace.plugin.akiflow.prompt.prompt-free-time": "Where do I have two free hours this week for deep work?",
  "marketplace.plugin.aleph.tagline": "Financial data for FP&A",
  "marketplace.plugin.aleph.description":
    "Aleph lets agents query the financial data, reports, and models of the signed-in user's Aleph workspace. Each user signs in to their own Aleph account through the browser.",
  "marketplace.plugin.aleph.app.app-aleph-mcp":
    "Financial data and report queries, over Aleph's MCP server with browser sign-in.",
  "marketplace.plugin.aleph.prompt.prompt-variance":
    "Explain the variance between budget and actuals for last quarter.",
  "marketplace.plugin.aleph.prompt.prompt-burn": "What is our monthly burn rate for the last six months?",
  "marketplace.plugin.aleph.prompt.prompt-board-summary":
    "Draft a summary of revenue and margin trends for the board pack.",
  "marketplace.plugin.algolia.tagline": "Search index management",
  "marketplace.plugin.algolia.description":
    "Algolia lets agents search indices, read and update index settings, and check search analytics in the applications that the signed-in user can access. Each user signs in to their own Algolia account through the browser.",
  "marketplace.plugin.algolia.app.app-algolia-mcp":
    "Index search, settings, and analytics, over Algolia's MCP server with browser sign-in.",
  "marketplace.plugin.algolia.prompt.prompt-no-results": "Which search queries returned no results last week?",
  "marketplace.plugin.algolia.prompt.prompt-settings":
    "Show the searchable attributes and ranking settings of the products index.",
  "marketplace.plugin.algolia.prompt.prompt-test-query":
    "Search the products index for 'running shoes' and explain the ranking.",
  "marketplace.plugin.allo.tagline": "Business phone and SMS",
  "marketplace.plugin.allo.description":
    "Allo lets agents read call transcripts and SMS, look up and update contacts, and draft text messages in the signed-in workspace. Each user signs in to their own Allo account through the browser.",
  "marketplace.plugin.allo.app.app-allo-mcp":
    "Call, SMS, and contact tools, over Allo's MCP server with browser sign-in.",
  "marketplace.plugin.allo.prompt.prompt-missed": "Which calls did I miss today, and what did the callers want?",
  "marketplace.plugin.allo.prompt.prompt-transcript": "Summarize my last call with this customer.",
  "marketplace.plugin.allo.prompt.prompt-contact": "Update the contact for Tom Becker with his new company name.",
  "marketplace.plugin.alphavantage.tagline": "Stock and market data",
  "marketplace.plugin.alphavantage.description":
    "Alpha Vantage lets agents look up stock prices, company fundamentals, forex and crypto rates, economic indicators, and technical indicators. Each user signs in to their own Alpha Vantage account through the browser.",
  "marketplace.plugin.alphavantage.app.app-alphavantage-mcp":
    "Market prices, fundamentals, and indicators, over Alpha Vantage's MCP server with browser sign-in.",
  "marketplace.plugin.alphavantage.prompt.prompt-quote": "What is the latest price and daily change for MSFT?",
  "marketplace.plugin.alphavantage.prompt.prompt-earnings":
    "Compare the last four quarters of earnings for AAPL and GOOGL.",
  "marketplace.plugin.alphavantage.prompt.prompt-rsi": "Show the 14-day RSI for NVDA over the last month.",
  "marketplace.plugin.amplemarket.tagline": "Sales prospecting and enrichment",
  "marketplace.plugin.amplemarket.description":
    "Amplemarket lets agents find and research leads, enrich companies and contacts, review outreach activity, and add leads to lists in the signed-in account. Each user signs in to their own Amplemarket account through the browser.",
  "marketplace.plugin.amplemarket.app.app-amplemarket-mcp":
    "Lead search, enrichment, and outreach data, over Amplemarket's MCP server with browser sign-in.",
  "marketplace.plugin.amplemarket.prompt.prompt-find-leads":
    "Find heads of finance at logistics companies in Germany with 200 to 1,000 employees.",
  "marketplace.plugin.amplemarket.prompt.prompt-account":
    "Research this company: tech stack, recent hires, and funding.",
  "marketplace.plugin.amplemarket.prompt.prompt-touchpoints": "What were our past touchpoints with this email address?",
  "marketplace.plugin.amplitude.tagline": "Product analytics",
  "marketplace.plugin.amplitude.description":
    "Amplitude lets agents query events, charts, dashboards, and experiments in the projects that the signed-in user can access. Each user signs in to their own Amplitude account through the browser.",
  "marketplace.plugin.amplitude.app.app-amplitude-mcp":
    "Product analytics queries and charts, over Amplitude's MCP server with browser sign-in.",
  "marketplace.plugin.amplitude.prompt.prompt-retention": "How did week-one retention change after the last release?",
  "marketplace.plugin.amplitude.prompt.prompt-funnel": "Where do users drop off in the signup funnel?",
  "marketplace.plugin.amplitude.prompt.prompt-experiment": "Summarize the results of the running checkout experiment.",
  "marketplace.plugin.ando.tagline": "Team chat with agents",
  "marketplace.plugin.ando.description":
    "Ando lets agents join a workspace as a member, read channels and threads, and post messages. Each user signs in to their own Ando account through the browser.",
  "marketplace.plugin.ando.app.app-ando-mcp":
    "Channel, thread, and message tools, over Ando's MCP server with browser sign-in.",
  "marketplace.plugin.ando.prompt.prompt-catch-up": "Summarize what happened in the product channel today.",
  "marketplace.plugin.ando.prompt.prompt-mentions": "Which threads mention me and still need an answer?",
  "marketplace.plugin.ando.prompt.prompt-draft-update": "Draft a status update for the launch thread.",
  "marketplace.plugin.apify.tagline": "Web scraping and automation",
  "marketplace.plugin.apify.description":
    "Apify lets agents search the Apify Store, run Actors that scrape and extract web data, and read the results. Each user signs in to their own Apify account through the browser.",
  "marketplace.plugin.apify.app.app-apify-mcp":
    "Actor search, runs, and dataset results, over Apify's MCP server with browser sign-in.",
  "marketplace.plugin.apify.prompt.prompt-find-actor": "Find an Actor that extracts reviews from Google Maps.",
  "marketplace.plugin.apify.prompt.prompt-scrape": "Scrape the product names and prices from this category page.",
  "marketplace.plugin.apify.prompt.prompt-last-run": "Show the results of my last Actor run.",
  "marketplace.plugin.apollo.tagline": "B2B contacts and prospecting",
  "marketplace.plugin.apollo.description":
    "Apollo lets agents search B2B contacts and companies, enrich records, and review sequences in the signed-in account. Each user signs in to their own Apollo account through the browser.",
  "marketplace.plugin.apollo.app.app-apollo-mcp":
    "Contact search, enrichment, and sequences, over Apollo's MCP server with browser sign-in.",
  "marketplace.plugin.apollo.prompt.prompt-find-contacts": "Find VPs of engineering at fintech companies in London.",
  "marketplace.plugin.apollo.prompt.prompt-enrich": "Enrich this list of companies with size, industry, and location.",
  "marketplace.plugin.apollo.prompt.prompt-sequences": "Which of my sequences had the best reply rate this month?",
  "marketplace.plugin.appsignal.tagline": "Errors, performance and logs",
  "marketplace.plugin.appsignal.description":
    "AppSignal lets agents search error incidents and stack traces, find slow actions and traces, read logs, metrics, check-ins and uptime monitors, and build dashboards. Each user signs in to their own AppSignal account through the browser. The sign-in gives all read and write tools, so agents can also change the state, severity and assignee of an incident and add notes.",
  "marketplace.plugin.appsignal.app.app-appsignal-mcp":
    "Error incidents, performance, logs, metrics and dashboards, over AppSignal's MCP server with browser sign-in.",
  "marketplace.plugin.appsignal.prompt.prompt-new-errors":
    "Which new errors did my production app get since the last deploy?",
  "marketplace.plugin.appsignal.prompt.prompt-slow-actions": "Which actions were the slowest this week, and why?",
  "marketplace.plugin.appsignal.prompt.prompt-uptime": "Did any uptime monitor or check-in fail in the last 24 hours?",
  "marketplace.plugin.artie.tagline": "Real-time data pipelines",
  "marketplace.plugin.artie.description":
    "Artie lets agents create, check, and manage the real-time database replication pipelines of the signed-in account. Each user signs in to their own Artie account through the browser.",
  "marketplace.plugin.artie.app.app-artie-mcp":
    "Pipeline setup, status, and management, over Artie's MCP server with browser sign-in.",
  "marketplace.plugin.artie.prompt.prompt-status": "Which of my pipelines have errors or lag right now?",
  "marketplace.plugin.artie.prompt.prompt-tables":
    "List the tables that the Postgres pipeline replicates to Snowflake.",
  "marketplace.plugin.artie.prompt.prompt-new-pipeline":
    "Help me set up a pipeline from our MySQL database to BigQuery.",
  "marketplace.plugin.atlan.tagline": "Data catalog and lineage",
  "marketplace.plugin.atlan.description":
    "Atlan lets agents search data assets, read lineage and ownership, and update asset metadata with the signed-in user's permissions. Each user signs in to their own Atlan account through the browser.",
  "marketplace.plugin.atlan.app.app-atlan-mcp":
    "Asset search, lineage, and metadata, over Atlan's MCP server with browser sign-in.",
  "marketplace.plugin.atlan.prompt.prompt-find-table": "Which table holds the certified revenue numbers?",
  "marketplace.plugin.atlan.prompt.prompt-lineage": "Show the upstream lineage of the monthly churn dashboard.",
  "marketplace.plugin.atlan.prompt.prompt-owner": "Who owns the orders table, and which dashboards use it?",
  "marketplace.plugin.attio.tagline": "CRM records and deals",
  "marketplace.plugin.attio.description":
    "Attio lets agents search records, update deals, log notes, and create tasks in the workspace of the signed-in account. Each user signs in to their own Attio account through the browser.",
  "marketplace.plugin.attio.app.app-attio-mcp":
    "Record search, deal updates, notes, and tasks, over Attio's MCP server with browser sign-in.",
  "marketplace.plugin.attio.prompt.prompt-stale-deals": "Which open deals had no activity in the last two weeks?",
  "marketplace.plugin.attio.prompt.prompt-log-note": "Log a note on the Acme deal with the points from today's call.",
  "marketplace.plugin.attio.prompt.prompt-follow-up": "Create a task to follow up with this contact next Tuesday.",
  "marketplace.plugin.aws-knowledge.tagline": "AWS documentation lookup",
  "marketplace.plugin.aws-knowledge.description":
    "AWS Knowledge lets agents search and read current AWS documentation, and check which services and features are available in each AWS Region. It needs no account and no key.",
  "marketplace.plugin.aws-knowledge.app.app-aws-knowledge-mcp":
    "AWS documentation search and regional availability, over the AWS Knowledge MCP server with no sign-in.",
  "marketplace.plugin.aws-knowledge.prompt.prompt-region": "Is Amazon Bedrock available in eu-central-1?",
  "marketplace.plugin.aws-knowledge.prompt.prompt-best-practice":
    "What does the AWS documentation recommend for S3 bucket access control?",
  "marketplace.plugin.aws-knowledge.prompt.prompt-limits":
    "What are the default Lambda concurrency limits, and how do I raise them?",
  "marketplace.plugin.base44.tagline": "AI app builder",
  "marketplace.plugin.base44.description":
    "Base44 lets agents create and manage Base44 projects, edit an app's code in its sandbox, and call the Base44 platform API. Each user signs in to their own Base44 account through the browser.",
  "marketplace.plugin.base44.app.app-base44-mcp":
    "Project, app code, and platform tools, over Base44's MCP server with browser sign-in.",
  "marketplace.plugin.base44.prompt.prompt-list-apps": "List my Base44 apps and when each one changed last.",
  "marketplace.plugin.base44.prompt.prompt-new-app": "Create a Base44 app for booking meeting rooms.",
  "marketplace.plugin.base44.prompt.prompt-fix": "Fix the form validation on the signup page of my app.",
  "marketplace.plugin.basecamp.tagline": "Projects, to-dos, and messages",
  "marketplace.plugin.basecamp.description":
    "Basecamp lets agents read projects and message threads, add to-dos, and post updates with the access the signed-in user already has. Each user signs in to their own Basecamp account through the browser.",
  "marketplace.plugin.basecamp.app.app-basecamp-mcp":
    "Project, to-do, and message tools, over Basecamp's MCP server with browser sign-in.",
  "marketplace.plugin.basecamp.prompt.prompt-catch-up": "Catch me up on the website redesign project this week.",
  "marketplace.plugin.basecamp.prompt.prompt-overdue": "Which to-dos assigned to me are overdue?",
  "marketplace.plugin.basecamp.prompt.prompt-add-todo": "Add a to-do to review the launch checklist by Thursday.",
  "marketplace.plugin.beehiiv.tagline": "Newsletter posts and subscribers",
  "marketplace.plugin.beehiiv.description":
    "beehiiv lets agents read posts, subscribers, and performance data, and draft posts in the publications of the signed-in account. Each user signs in to their own beehiiv account through the browser.",
  "marketplace.plugin.beehiiv.app.app-beehiiv-mcp":
    "Post, subscriber, and analytics tools, over beehiiv's MCP server with browser sign-in.",
  "marketplace.plugin.beehiiv.prompt.prompt-top-posts": "Which of my last ten posts had the best open and click rates?",
  "marketplace.plugin.beehiiv.prompt.prompt-growth":
    "How did my subscriber count change this month, and from which sources?",
  "marketplace.plugin.beehiiv.prompt.prompt-draft-post": "Draft a post that announces our new pricing.",
  "marketplace.plugin.betterstack.tagline": "Uptime, logs, and incidents",
  "marketplace.plugin.betterstack.description":
    "Better Stack lets agents check monitors and incidents, query logs and metrics, and read on-call schedules in the signed-in team. Each user signs in to their own Better Stack account through the browser.",
  "marketplace.plugin.betterstack.app.app-betterstack-mcp":
    "Monitor, incident, and log tools, over Better Stack's MCP server with browser sign-in.",
  "marketplace.plugin.betterstack.prompt.prompt-incidents": "Which incidents are open, and what caused them?",
  "marketplace.plugin.betterstack.prompt.prompt-errors":
    "Find the most frequent errors in the API logs in the last hour.",
  "marketplace.plugin.betterstack.prompt.prompt-on-call": "Who is on call this weekend?",
  "marketplace.plugin.bird.tagline": "Email, SMS, and WhatsApp APIs",
  "marketplace.plugin.bird.description":
    "Bird lets agents send email, SMS, and WhatsApp messages, verify domains, manage numbers, and inspect message delivery in the workspace of the signed-in account. Each user signs in to their own Bird account through the browser.",
  "marketplace.plugin.bird.app.app-bird-mcp":
    "Messaging, domain, number, and delivery tools, over Bird's MCP server with browser sign-in.",
  "marketplace.plugin.bird.prompt.prompt-delivery": "Why did the last password reset email to this address fail?",
  "marketplace.plugin.bird.prompt.prompt-domain":
    "Check the DNS records for our sending domain and tell me what is missing.",
  "marketplace.plugin.bird.prompt.prompt-test-sms": "Send a test SMS to my own number with the new template.",
  "marketplace.plugin.blotato.tagline": "Social media publishing",
  "marketplace.plugin.blotato.description":
    "Blotato lets agents draft, schedule, and publish posts to the social accounts that the user connects in Blotato. Each user signs in to their own Blotato account through the browser.",
  "marketplace.plugin.blotato.app.app-blotato-mcp":
    "Post drafting, scheduling, and publishing, over Blotato's MCP server with browser sign-in.",
  "marketplace.plugin.blotato.prompt.prompt-draft-thread": "Draft a LinkedIn post from this blog article.",
  "marketplace.plugin.blotato.prompt.prompt-schedule": "Schedule this post for Tuesday at 9:00 on my X account.",
  "marketplace.plugin.blotato.prompt.prompt-queue": "What posts are scheduled for this week?",
  "marketplace.plugin.brex.tagline": "Expenses, cards, and bills",
  "marketplace.plugin.brex.description":
    "Brex lets agents look up expenses, users, cards, banking transactions, and bills in the account of the signed-in user. Each user signs in to their own Brex account through the browser.",
  "marketplace.plugin.brex.app.app-brex-mcp":
    "Expense, card, transaction, and bill lookup, over Brex's MCP server with browser sign-in.",
  "marketplace.plugin.brex.prompt.prompt-missing-receipts": "Which of my expenses this month are missing receipts?",
  "marketplace.plugin.brex.prompt.prompt-team-spend": "Summarize card spend by team for last quarter.",
  "marketplace.plugin.brex.prompt.prompt-bills": "Which bills are due in the next two weeks?",
  "marketplace.plugin.brightdata.tagline": "Web search and scraping",
  "marketplace.plugin.brightdata.description":
    "Bright Data lets agents search the web, read pages as Markdown, and collect structured data from public sites through Bright Data's unblocking and browser infrastructure. Each user signs in to their own Bright Data account through the browser, and requests use that account's quota.",
  "marketplace.plugin.brightdata.app.app-brightdata-mcp":
    "Web search, page scraping, and structured web data, over Bright Data's MCP server with browser sign-in.",
  "marketplace.plugin.brightdata.prompt.prompt-search":
    "Search the web for recent reviews of this product and summarize them.",
  "marketplace.plugin.brightdata.prompt.prompt-scrape": "Read this page as Markdown and list the prices it shows.",
  "marketplace.plugin.brightdata.prompt.prompt-compare":
    "Collect the public pricing pages of these three competitors and compare the plans.",
  "marketplace.plugin.browserless.tagline": "Cloud browsers for agents",
  "marketplace.plugin.browserless.description":
    "Browserless lets agents open pages in a hosted browser, read their content, take screenshots, and make PDFs, also on sites that need JavaScript. Each user signs in to their own Browserless account through the browser.",
  "marketplace.plugin.browserless.app.app-browserless-mcp":
    "Hosted browser sessions, page content, screenshots, and PDFs, over Browserless' MCP server with browser sign-in.",
  "marketplace.plugin.browserless.prompt.prompt-read-page": "Open this page in a browser and give me its main text.",
  "marketplace.plugin.browserless.prompt.prompt-screenshot": "Take a full-page screenshot of our pricing page.",
  "marketplace.plugin.browserless.prompt.prompt-pdf": "Make a PDF of this article.",
  "marketplace.plugin.buffer.tagline": "Social media scheduling",
  "marketplace.plugin.buffer.description":
    "Buffer lets agents read connected channels, the post queue, drafts and ideas, read post analytics, and draft, schedule or edit posts. Each user signs in to their own Buffer account through the browser.",
  "marketplace.plugin.buffer.app.app-buffer-mcp":
    "Channels, queue, drafts, ideas, and post analytics, over Buffer's MCP server with browser sign-in.",
  "marketplace.plugin.buffer.prompt.prompt-queue": "What is in my Buffer queue for this week?",
  "marketplace.plugin.buffer.prompt.prompt-draft":
    "Draft a LinkedIn post about our new release and save it as a Buffer draft.",
  "marketplace.plugin.buffer.prompt.prompt-analytics": "Which of my posts from last month had the most engagement?",
  "marketplace.plugin.buildkite.tagline": "CI pipelines and builds",
  "marketplace.plugin.buildkite.description":
    "Buildkite lets agents read pipelines, builds, jobs, logs and test results, and find why a build failed, in the organizations of the signed-in account. Each user signs in to their own Buildkite account through the browser.",
  "marketplace.plugin.buildkite.app.app-buildkite-mcp":
    "Pipelines, builds, job logs, and test results, over Buildkite's MCP server with browser sign-in.",
  "marketplace.plugin.buildkite.prompt.prompt-failed-build": "Why did the latest build on main fail?",
  "marketplace.plugin.buildkite.prompt.prompt-flaky": "Which tests failed most often in the last week of builds?",
  "marketplace.plugin.buildkite.prompt.prompt-status": "Show the status of the open builds for this branch.",
  "marketplace.plugin.calendly.tagline": "Scheduling and availability",
  "marketplace.plugin.calendly.description":
    "Calendly lets agents check availability, look up scheduled events and invitees, and manage event types and booking links. Each user signs in to their own Calendly account through the browser.",
  "marketplace.plugin.calendly.app.app-calendly-mcp":
    "Availability, scheduled events, and booking links, over Calendly's MCP server with browser sign-in.",
  "marketplace.plugin.calendly.prompt.prompt-week": "Which Calendly meetings do I have this week?",
  "marketplace.plugin.calendly.prompt.prompt-availability": "When am I free for a 30-minute meeting on Thursday?",
  "marketplace.plugin.calendly.prompt.prompt-link": "Give me the booking link for my intro call event type.",
  "marketplace.plugin.cartesia.tagline": "Speech and voices",
  "marketplace.plugin.cartesia.description":
    "Cartesia lets agents turn text into speech, transcribe audio, and list, clone and localize voices. Each user signs in to their own Cartesia account through the browser, and each generation uses credits of that account.",
  "marketplace.plugin.cartesia.app.app-cartesia-mcp":
    "Text to speech, transcription, and voice management, over Cartesia's MCP server with browser sign-in.",
  "marketplace.plugin.cartesia.prompt.prompt-speech":
    "Read this paragraph aloud with a warm Cartesia voice and give me the audio.",
  "marketplace.plugin.cartesia.prompt.prompt-voices": "List the Cartesia voices that speak German.",
  "marketplace.plugin.cartesia.prompt.prompt-transcribe": "Transcribe this audio file.",
  "marketplace.plugin.circleback.tagline": "Meeting notes and transcripts",
  "marketplace.plugin.circleback.description":
    "Circleback lets agents search meetings, read notes, transcripts and action items, and look up the people and companies in them. Each user signs in to their own Circleback account through the browser.",
  "marketplace.plugin.circleback.app.app-circleback-mcp":
    "Meetings, notes, transcripts, and action items, over Circleback's MCP server with browser sign-in.",
  "marketplace.plugin.circleback.prompt.prompt-last-meeting":
    "Summarize my last meeting with Acme and its action items.",
  "marketplace.plugin.circleback.prompt.prompt-mentions":
    "Find where pricing came up in this month's meeting transcripts.",
  "marketplace.plugin.circleback.prompt.prompt-open-items": "Which action items assigned to me are still open?",
  "marketplace.plugin.clarify.tagline": "Industrial data and signals",
  "marketplace.plugin.clarify.description":
    "Clarify lets agents read signals, time series and events from the industrial data of the signed-in Clarify organization. Each user signs in to their own Clarify account through the browser.",
  "marketplace.plugin.clarify.app.app-clarify-mcp":
    "Industrial signals, time series, and events, over Clarify's MCP server with browser sign-in.",
  "marketplace.plugin.clarify.prompt.prompt-trend":
    "How did the temperature signals at this site change over the last 24 hours?",
  "marketplace.plugin.clarify.prompt.prompt-anomalies": "Which signals moved outside their normal range this week?",
  "marketplace.plugin.clarify.prompt.prompt-find": "Find the signals that measure pump pressure.",
  "marketplace.plugin.clerk.tagline": "Authentication and users",
  "marketplace.plugin.clerk.description":
    "Clerk lets agents create and configure Clerk applications, view authentication settings, manage users, and check the DNS records of production instances. Each user signs in to their own Clerk account through the browser.",
  "marketplace.plugin.clerk.app.app-clerk-mcp":
    "Applications, authentication settings, and users, over Clerk's MCP server with browser sign-in.",
  "marketplace.plugin.clerk.prompt.prompt-apps": "List my Clerk applications and their instances.",
  "marketplace.plugin.clerk.prompt.prompt-signups": "Who signed up to my development instance this week?",
  "marketplace.plugin.clerk.prompt.prompt-dns": "Which DNS records does my production instance still need?",
  "marketplace.plugin.clickhouse.tagline": "Read-only ClickHouse Cloud queries",
  "marketplace.plugin.clickhouse.description":
    "ClickHouse Cloud lets agents list services, databases and tables, run read-only SELECT queries, and read backups, ClickPipes and costs. Each user signs in to their own ClickHouse Cloud account through the browser, and the remote MCP server must be turned on for each service.",
  "marketplace.plugin.clickhouse.app.app-clickhouse-mcp":
    "Services, schemas, read-only queries, and costs, over ClickHouse Cloud's MCP server with browser sign-in.",
  "marketplace.plugin.clickhouse.prompt.prompt-tables":
    "Which tables are in the analytics database of my production service?",
  "marketplace.plugin.clickhouse.prompt.prompt-query": "How many events per day did we store last week?",
  "marketplace.plugin.clickhouse.prompt.prompt-cost": "What did my ClickHouse Cloud organization cost last month?",
  "marketplace.plugin.close.tagline": "Sales CRM",
  "marketplace.plugin.close.description":
    "Close lets agents search leads, contacts and opportunities, read activity history, and log notes and tasks. Each user signs in to their own Close account through the browser, and the user chooses the access scopes at sign-in.",
  "marketplace.plugin.close.app.app-close-mcp":
    "Leads, contacts, opportunities, and activities, over Close's MCP server with browser sign-in.",
  "marketplace.plugin.close.prompt.prompt-stale": "Which open opportunities had no activity in the last two weeks?",
  "marketplace.plugin.close.prompt.prompt-lead": "Summarize the history of the Acme lead.",
  "marketplace.plugin.close.prompt.prompt-note": "Log a note on this lead with the points from today's call.",
  "marketplace.plugin.cloud66.tagline": "Applications, deploys and servers",
  "marketplace.plugin.cloud66.description":
    "Cloud 66 lets agents list accounts, applications, servers and clouds, read deployments and their logs, start deployments, manage deployment profiles, and create Deploy v3 clusters. Each user signs in to their own Cloud 66 account through the browser and selects the permissions on the consent page. Agents cannot do more than the user's Cloud 66 role permits. Deploying and creating servers can cost money. To delete an application or a deployment profile, or to add a cloud, Cloud 66 asks the agent to show a confirmation link. When the chat cannot show it, do these actions in the Cloud 66 dashboard.",
  "marketplace.plugin.cloud66.app.app-cloud66-mcp":
    "Applications, deployments, servers, clouds and clusters, over Cloud 66's MCP server with browser sign-in.",
  "marketplace.plugin.cloud66.prompt.prompt-applications": "Which applications are in my Cloud 66 accounts?",
  "marketplace.plugin.cloud66.prompt.prompt-failed-deploy":
    "Why did the last deployment of my app fail? Read its logs.",
  "marketplace.plugin.cloud66.prompt.prompt-deploy": "Deploy my staging application and tell me when it is done.",
  "marketplace.plugin.cloudinary.tagline": "Image and video assets",
  "marketplace.plugin.cloudinary.description":
    "Cloudinary lets agents search, upload, tag and organize images, videos and files, and build transformation URLs. Each user signs in to their own Cloudinary account through the browser.",
  "marketplace.plugin.cloudinary.app.app-cloudinary-mcp":
    "Asset search, upload, tagging, and folders, over Cloudinary's MCP server with browser sign-in.",
  "marketplace.plugin.cloudinary.prompt.prompt-find": "Find the product images tagged summer in my Cloudinary account.",
  "marketplace.plugin.cloudinary.prompt.prompt-upload": "Upload this image to the marketing folder.",
  "marketplace.plugin.cloudinary.prompt.prompt-resize": "Give me a URL for this image resized to 800 pixels wide.",
  "marketplace.plugin.coda.tagline": "Docs, pages and tables",
  "marketplace.plugin.coda.description":
    "Coda lets agents read and write docs, pages and tables in the workspace of the signed-in account. Each user signs in to their own Coda account through the browser.",
  "marketplace.plugin.coda.app.app-coda-mcp": "Docs, pages, and tables, over Coda's MCP server with browser sign-in.",
  "marketplace.plugin.coda.prompt.prompt-summary": "Summarize the project plan doc in Coda.",
  "marketplace.plugin.coda.prompt.prompt-table": "Which rows in the launch tracker table are still open?",
  "marketplace.plugin.coda.prompt.prompt-page": "Draft a new page in this doc with the notes from today's meeting.",
  "marketplace.plugin.coingecko.tagline": "Crypto market data",
  "marketplace.plugin.coingecko.description":
    "CoinGecko lets agents read current and historical crypto prices, market capitalization, trading volume, and token data from the CoinGecko API. The public server needs no account and no key.",
  "marketplace.plugin.coingecko.app.app-coingecko-mcp":
    "Crypto prices and market data, over the CoinGecko MCP server with no sign-in.",
  "marketplace.plugin.coingecko.prompt.prompt-price": "What are the current prices of Bitcoin and Ethereum in EUR?",
  "marketplace.plugin.coingecko.prompt.prompt-top-movers":
    "Which of the top 100 coins moved the most in the last 24 hours?",
  "marketplace.plugin.coingecko.prompt.prompt-history": "Show the daily closing price of Solana for the last 30 days.",
  "marketplace.plugin.coinmarketcap.tagline": "Crypto market data and news",
  "marketplace.plugin.coinmarketcap.description":
    "CoinMarketCap lets agents read crypto prices, market data, technical indicators, on-chain metrics, market sentiment, and crypto news from CoinMarketCap. Each user signs in to their own CoinMarketCap account through the browser, or connects with an API key. A free account includes monthly credits. The tools only read data: they cannot trade or move funds.",
  "marketplace.plugin.coinmarketcap.app.app-coinmarketcap-mcp":
    "Crypto prices, market data, indicators and news, over CoinMarketCap's MCP server with browser sign-in or an API key.",
  "marketplace.plugin.coinmarketcap.prompt.prompt-price":
    "What are the current prices of Bitcoin and Ethereum, and how did they change in the last 7 days?",
  "marketplace.plugin.coinmarketcap.prompt.prompt-market":
    "Give me a market overview: total market cap, Bitcoin dominance, and the Fear and Greed index.",
  "marketplace.plugin.coinmarketcap.prompt.prompt-rsi":
    "Show the 14-day RSI and MACD for Solana, and tell me what they suggest.",
  "marketplace.plugin.convex.tagline": "Convex app setup guidance",
  "marketplace.plugin.convex.description":
    "Convex gives agents the Convex runbook for starting a new app or adding Convex to an existing project, plus guidance on indexes, pagination, and scaling. These guidance tools need no account and no key.",
  "marketplace.plugin.convex.app.app-convex-mcp":
    "Convex app setup and scaling guidance, over the Convex MCP server with no sign-in.",
  "marketplace.plugin.convex.prompt.prompt-new-app": "Start a new Convex app for a shared to-do list with sign-in.",
  "marketplace.plugin.convex.prompt.prompt-add-convex": "Add Convex as the backend of this existing React project.",
  "marketplace.plugin.convex.prompt.prompt-scaling":
    "How should I index and paginate a messages table that grows to millions of rows?",
  "marketplace.plugin.craft.tagline": "Notes, docs and tasks",
  "marketplace.plugin.craft.description":
    "Craft lets agents read, search and update documents and tasks in the Craft space that the user approves. Each user signs in to their own Craft account through the browser.",
  "marketplace.plugin.craft.app.app-craft-mcp":
    "Documents, search, and tasks, over Craft's MCP server with browser sign-in.",
  "marketplace.plugin.craft.prompt.prompt-search": "Find my Craft notes about the Q3 roadmap.",
  "marketplace.plugin.craft.prompt.prompt-summary": "Summarize this week's daily notes.",
  "marketplace.plugin.craft.prompt.prompt-tasks": "Add these action items as tasks in Craft.",
  "marketplace.plugin.crustdata.tagline": "Company and people data",
  "marketplace.plugin.crustdata.description":
    "Crustdata lets agents search and enrich companies and people, search job listings, and track social posts. Each user signs in to their own Crustdata account through the browser, and each request uses credits of that account.",
  "marketplace.plugin.crustdata.app.app-crustdata-mcp":
    "Company and people search, enrichment, jobs, and posts, over Crustdata's MCP server with browser sign-in.",
  "marketplace.plugin.crustdata.prompt.prompt-companies":
    "Find Series A fintech companies in Berlin with 50 to 200 employees.",
  "marketplace.plugin.crustdata.prompt.prompt-profile":
    "Give me a profile of this company: headcount, funding, and recent hires.",
  "marketplace.plugin.crustdata.prompt.prompt-jobs": "Which engineering roles is this company hiring for now?",
  "marketplace.plugin.customerio.tagline": "Customer messaging data",
  "marketplace.plugin.customerio.description":
    "Customer.io lets agents read people, segments, campaigns, broadcasts and message metrics in the workspaces the user chooses. Each user signs in to their own Customer.io account through the browser, and an admin must turn on MCP for the account first.",
  "marketplace.plugin.customerio.app.app-customerio-mcp":
    "People, segments, campaigns, and message metrics, over Customer.io's MCP server with browser sign-in.",
  "marketplace.plugin.customerio.prompt.prompt-campaigns":
    "How did my active Customer.io campaigns perform last month?",
  "marketplace.plugin.customerio.prompt.prompt-segment": "How many people are in the trial users segment?",
  "marketplace.plugin.customerio.prompt.prompt-person": "Show the profile and recent messages of this customer.",
  "marketplace.plugin.dart.tagline": "Tasks and project docs",
  "marketplace.plugin.dart.description":
    "Dart lets agents read, create and update tasks, projects and docs in the workspace of the signed-in account. Each user signs in to their own Dart account through the browser.",
  "marketplace.plugin.dart.app.app-dart-mcp": "Tasks, projects, and docs, over Dart's MCP server with browser sign-in.",
  "marketplace.plugin.dart.prompt.prompt-mine": "Which Dart tasks are assigned to me this week?",
  "marketplace.plugin.dart.prompt.prompt-create": "Create Dart tasks for each step of this plan.",
  "marketplace.plugin.dart.prompt.prompt-doc": "Summarize the project brief doc in Dart.",
  "marketplace.plugin.datadog.tagline": "Monitoring, logs and traces",
  "marketplace.plugin.datadog.description":
    "Datadog lets agents search logs, metrics, traces, monitors, dashboards and incidents in the organization of the signed-in account. Each user signs in to their own Datadog account on the US1 site through the browser.",
  "marketplace.plugin.datadog.app.app-datadog-mcp":
    "Logs, metrics, traces, monitors, and incidents, over Datadog's MCP server with browser sign-in.",
  "marketplace.plugin.datadog.prompt.prompt-errors": "Which services had the most errors in the last hour?",
  "marketplace.plugin.datadog.prompt.prompt-monitor": "Why is the checkout latency monitor alerting?",
  "marketplace.plugin.datadog.prompt.prompt-incident": "Summarize the open incidents and their status.",
  "marketplace.plugin.datadog-eu.tagline": "Monitoring, logs and traces",
  "marketplace.plugin.datadog-eu.description":
    "Datadog EU lets agents search logs, metrics, traces, monitors, dashboards and incidents in the organization of the signed-in account. Each user signs in to their own Datadog account on the EU site (datadoghq.eu) through the browser.",
  "marketplace.plugin.datadog-eu.app.app-datadog-eu-mcp":
    "Logs, metrics, traces, monitors, and incidents, over Datadog's EU MCP server with browser sign-in.",
  "marketplace.plugin.datadog-eu.prompt.prompt-errors": "Which services had the most errors in the last hour?",
  "marketplace.plugin.datadog-eu.prompt.prompt-monitor": "Why is the checkout latency monitor alerting?",
  "marketplace.plugin.datadog-eu.prompt.prompt-incident": "Summarize the open incidents and their status.",
  "marketplace.plugin.dataforseo.tagline": "SEO and search data",
  "marketplace.plugin.dataforseo.description":
    "DataForSEO lets agents read search results, keyword volumes, backlinks, rankings and on-page data. Each user signs in to their own DataForSEO account through the browser, and each request is paid from that account's balance.",
  "marketplace.plugin.dataforseo.app.app-dataforseo-mcp":
    "Search results, keywords, backlinks, and rankings, over DataForSEO's MCP server with browser sign-in.",
  "marketplace.plugin.dataforseo.prompt.prompt-keywords":
    "What is the monthly search volume for these keywords in the US?",
  "marketplace.plugin.dataforseo.prompt.prompt-serp": "Who ranks in the top ten on Google for this query?",
  "marketplace.plugin.dataforseo.prompt.prompt-backlinks": "Summarize the backlink profile of this domain.",
  "marketplace.plugin.dealroom.tagline": "Startup and investor data",
  "marketplace.plugin.dealroom.description":
    "Dealroom lets agents search companies, investors, funding rounds and founders, and analyze investors and co-investors. Each user signs in to their own Dealroom account through the browser, and MCP access needs a Dealroom Premium seat.",
  "marketplace.plugin.dealroom.app.app-dealroom-mcp":
    "Companies, investors, funding rounds, and founders, over Dealroom's MCP server with browser sign-in.",
  "marketplace.plugin.dealroom.prompt.prompt-rounds":
    "Which climate tech startups in Europe raised a Series A this quarter?",
  "marketplace.plugin.dealroom.prompt.prompt-investor": "Which companies did this investor back in the last two years?",
  "marketplace.plugin.dealroom.prompt.prompt-company":
    "Give me a profile of this startup: funding, investors, and headcount.",
  "marketplace.plugin.deepledger.tagline": "Bookkeeping for QuickBooks and Xero",
  "marketplace.plugin.deepledger.description":
    "DeepLedger lets agents read and record transactions, reports, receivables and payables in QuickBooks Online, Xero and Bill.com, and help with reconciliation and month-end close. Each user signs in to their own DeepLedger account through the browser.",
  "marketplace.plugin.deepledger.app.app-deepledger-mcp":
    "Bookkeeping, reports, and month-end close, over DeepLedger's MCP server with browser sign-in.",
  "marketplace.plugin.deepledger.prompt.prompt-pnl": "Show the profit and loss report for last month.",
  "marketplace.plugin.deepledger.prompt.prompt-uncategorized": "Which bank transactions are still uncategorized?",
  "marketplace.plugin.deepledger.prompt.prompt-receivables": "Which invoices are more than 30 days overdue?",
  "marketplace.plugin.deepwiki.tagline": "Docs for public GitHub repos",
  "marketplace.plugin.deepwiki.description":
    "DeepWiki lets agents read generated documentation for public GitHub repositories and ask questions about their code. It needs no account and no key.",
  "marketplace.plugin.deepwiki.app.app-deepwiki-mcp":
    "Repository documentation and code questions, over the DeepWiki MCP server with no sign-in.",
  "marketplace.plugin.deepwiki.prompt.prompt-architecture":
    "Explain the architecture of the facebook/react repository.",
  "marketplace.plugin.deepwiki.prompt.prompt-where-defined":
    "In vercel/next.js, where is the router cache implemented?",
  "marketplace.plugin.deepwiki.prompt.prompt-topics":
    "List the documentation topics for the tokio-rs/tokio repository.",
  "marketplace.plugin.dida365.tagline": "Tasks and lists",
  "marketplace.plugin.dida365.description":
    "DIDA (滴答清单) lets agents read, add and update tasks and lists. Each user signs in to their own DIDA account through the browser.",
  "marketplace.plugin.dida365.app.app-dida365-mcp": "Tasks and lists, over DIDA's MCP server with browser sign-in.",
  "marketplace.plugin.dida365.prompt.prompt-today": "Which DIDA tasks are due today?",
  "marketplace.plugin.dida365.prompt.prompt-capture": "Add these action items to my DIDA Inbox.",
  "marketplace.plugin.dida365.prompt.prompt-week": "Which DIDA tasks did I complete last week?",
  "marketplace.plugin.digitalocean.tagline": "Cloud resources and apps",
  "marketplace.plugin.digitalocean.description":
    "DigitalOcean lets agents find and run tools for App Platform, Droplets, databases, Kubernetes, Spaces and networking through one router address. Each user signs in to their own DigitalOcean account through the browser.",
  "marketplace.plugin.digitalocean.app.app-digitalocean-mcp":
    "Apps, Droplets, databases, and other cloud resources, over DigitalOcean's MCP server with browser sign-in.",
  "marketplace.plugin.digitalocean.prompt.prompt-droplets": "List my Droplets and their regions and sizes.",
  "marketplace.plugin.digitalocean.prompt.prompt-deploy": "Why did the last deployment of my App Platform app fail?",
  "marketplace.plugin.digitalocean.prompt.prompt-databases":
    "Which managed databases do I have, and what plan does each use?",
  "marketplace.plugin.dropbox.tagline": "Files and folders",
  "marketplace.plugin.dropbox.description":
    "Dropbox lets agents list, search, read and upload files and folders, and create share links. Each user signs in to their own Dropbox account through the browser.",
  "marketplace.plugin.dropbox.app.app-dropbox-mcp":
    "File search, reading, upload, and sharing, over Dropbox's MCP server with browser sign-in.",
  "marketplace.plugin.dropbox.prompt.prompt-find": "Find the latest version of the Q3 report in my Dropbox.",
  "marketplace.plugin.dropbox.prompt.prompt-summary": "Summarize the PDFs in my Contracts folder.",
  "marketplace.plugin.dropbox.prompt.prompt-save": "Save this draft to my Dropbox Drafts folder.",
  "marketplace.plugin.eden.tagline": "Creator content and posts",
  "marketplace.plugin.eden.description":
    "Eden lets agents research social posts, read cross-platform analytics, and draft and schedule posts, which wait for the user's approval. Each user signs in to their own Eden account through the browser.",
  "marketplace.plugin.eden.app.app-eden-mcp":
    "Post research, analytics, drafts, and scheduling, over Eden's MCP server with browser sign-in.",
  "marketplace.plugin.eden.prompt.prompt-trends": "Which posts in my niche performed best this week?",
  "marketplace.plugin.eden.prompt.prompt-analytics": "How did my posts perform across platforms last month?",
  "marketplace.plugin.eden.prompt.prompt-draft": "Draft three post ideas from this article and save them in Eden.",
  "marketplace.plugin.era.tagline": "Personal finance",
  "marketplace.plugin.era.description":
    "Era lets agents read the accounts, transactions and insights of the bank accounts that the user connects to Era. Each user signs in to their own Era account through the browser.",
  "marketplace.plugin.era.app.app-era-mcp":
    "Accounts, transactions, and insights, over Era's MCP server with browser sign-in.",
  "marketplace.plugin.era.prompt.prompt-spending": "How much did I spend on restaurants last month?",
  "marketplace.plugin.era.prompt.prompt-subscriptions": "Which recurring subscriptions am I paying for?",
  "marketplace.plugin.era.prompt.prompt-balances": "Summarize my account balances.",
  "marketplace.plugin.etoro.tagline": "Portfolio and market data",
  "marketplace.plugin.etoro.description":
    "eToro lets agents read the user's portfolio, positions and market data through the eToro Public API, and look up the API's routes. Each user signs in to their own eToro account through the browser, and the server can also call API routes that change the account, such as orders.",
  "marketplace.plugin.etoro.app.app-etoro-mcp":
    "Portfolio, positions, and Public API routes, over eToro's MCP server with browser sign-in.",
  "marketplace.plugin.etoro.prompt.prompt-portfolio": "Summarize my eToro portfolio and how it moved today.",
  "marketplace.plugin.etoro.prompt.prompt-copied": "Which traders do I copy, and how are they doing?",
  "marketplace.plugin.etoro.prompt.prompt-routes": "Which eToro Public API routes return market data?",
  "marketplace.plugin.evernote.tagline": "Notes and notebooks",
  "marketplace.plugin.evernote.description":
    "Evernote lets agents read, search and create notes. Each user signs in to their own Evernote account through the browser.",
  "marketplace.plugin.evernote.app.app-evernote-mcp":
    "Note search, reading, and creation, over Evernote's MCP server with browser sign-in.",
  "marketplace.plugin.evernote.prompt.prompt-search": "Find my Evernote notes about the kitchen renovation.",
  "marketplace.plugin.evernote.prompt.prompt-summary": "Summarize the notes I saved last week.",
  "marketplace.plugin.evernote.prompt.prompt-create": "Create an Evernote note with these meeting notes.",
  "marketplace.plugin.exa.tagline": "Web search for agents",
  "marketplace.plugin.exa.description":
    "Exa lets agents search the web and read pages as clean text. It needs no account and no key.",
  "marketplace.plugin.exa.app.app-exa-mcp": "Web search and page reading, over the Exa MCP server with no sign-in.",
  "marketplace.plugin.exa.prompt.prompt-find-papers":
    "Find recent papers on retrieval-augmented generation evaluation.",
  "marketplace.plugin.exa.prompt.prompt-company-research":
    "Find the official documentation pages for the Stripe Billing API.",
  "marketplace.plugin.exa.prompt.prompt-read-page": "Read this blog post and list its key points.",
  "marketplace.plugin.excalidraw.tagline": "Hand-drawn diagrams",
  "marketplace.plugin.excalidraw.description":
    "Excalidraw lets agents draw hand-drawn style diagrams in the chat and export them to excalidraw.com as a shareable link. It needs no account and no key.",
  "marketplace.plugin.excalidraw.app.app-excalidraw-mcp":
    "Diagram drawing and export, over the Excalidraw MCP server with no sign-in.",
  "marketplace.plugin.excalidraw.prompt.prompt-architecture":
    "Draw a diagram of a web app with a load balancer, two API servers, and a database.",
  "marketplace.plugin.excalidraw.prompt.prompt-flow": "Sketch the sign-up flow from landing page to first login.",
  "marketplace.plugin.excalidraw.prompt.prompt-export": "Export this diagram to Excalidraw and give me the link.",
  "marketplace.plugin.extend.tagline": "Virtual cards and spend",
  "marketplace.plugin.extend.description":
    "Extend lets agents look up virtual cards, card transactions, and receipts in the signed-in Extend account. Each user signs in to their own Extend account through the browser.",
  "marketplace.plugin.extend.app.app-extend-mcp":
    "Virtual card, transaction, and receipt lookups, over Extend's MCP server with browser sign-in.",
  "marketplace.plugin.extend.prompt.prompt-card-spend": "Which virtual cards had the most spend this month?",
  "marketplace.plugin.extend.prompt.prompt-missing-receipts":
    "List the transactions from last week that have no receipt.",
  "marketplace.plugin.extend.prompt.prompt-card-summary":
    "Summarize the limits and remaining balance of my active virtual cards.",
  "marketplace.plugin.fal.tagline": "Generative media models",
  "marketplace.plugin.fal.description":
    "fal lets agents find image, video, and audio generation models and run them with the signed-in fal account. Each user signs in to their own fal account through the browser.",
  "marketplace.plugin.fal.app.app-fal-mcp":
    "Model search and image, video, and audio generation, over fal's MCP server with browser sign-in.",
  "marketplace.plugin.fal.prompt.prompt-find-model": "Which fal models can turn a product photo into a short video?",
  "marketplace.plugin.fal.prompt.prompt-generate-image":
    "Generate a square image of a lighthouse at dawn in a flat illustration style.",
  "marketplace.plugin.fal.prompt.prompt-model-inputs": "What inputs and options does the FLUX image model take on fal?",
  "marketplace.plugin.fanvue.tagline": "Creator account insights",
  "marketplace.plugin.fanvue.description":
    "Fanvue lets agents read earnings, subscribers, messages, and posts in the signed-in Fanvue creator account. Each user signs in to their own Fanvue account through the browser.",
  "marketplace.plugin.fanvue.app.app-fanvue-mcp":
    "Earnings, subscriber, message, and post access, over Fanvue's MCP server with browser sign-in.",
  "marketplace.plugin.fanvue.prompt.prompt-earnings": "How did my earnings this month compare with last month?",
  "marketplace.plugin.fanvue.prompt.prompt-unread": "Which subscriber messages are still waiting for a reply?",
  "marketplace.plugin.fanvue.prompt.prompt-draft-post":
    "Draft a caption for a post that announces my new weekly schedule.",
  "marketplace.plugin.fastmail.tagline": "Mail, calendar, and contacts",
  "marketplace.plugin.fastmail.description":
    "Fastmail lets agents search and read email, check calendars, and look up contacts in the signed-in Fastmail account. Each user signs in through the browser and chooses which access to give, sending included.",
  "marketplace.plugin.fastmail.app.app-fastmail-mcp":
    "Mail, calendar, and contacts access, over Fastmail's MCP server with browser sign-in.",
  "marketplace.plugin.fastmail.prompt.prompt-inbox-summary": "Summarize the unread email in my inbox from today.",
  "marketplace.plugin.fastmail.prompt.prompt-calendar": "What is on my calendar for tomorrow?",
  "marketplace.plugin.fastmail.prompt.prompt-draft-reply": "Draft a reply to the latest email from my landlord.",
  "marketplace.plugin.fathom.tagline": "Meeting notes and transcripts",
  "marketplace.plugin.fathom.description":
    "Fathom lets agents search recorded meetings and read their summaries, transcripts, and action items in the signed-in Fathom account. Each user signs in to their own Fathom account through the browser.",
  "marketplace.plugin.fathom.app.app-fathom-mcp":
    "Meeting search, summaries, transcripts, and action items, over Fathom's MCP server with browser sign-in.",
  "marketplace.plugin.fathom.prompt.prompt-last-call": "Summarize my last customer call and list the action items.",
  "marketplace.plugin.fathom.prompt.prompt-search-meetings": "Find the meetings this month where pricing came up.",
  "marketplace.plugin.fathom.prompt.prompt-follow-up":
    "Draft a follow-up email from yesterday's meeting with the design team.",
  "marketplace.plugin.feishu.tagline": "Docs, messages, and groups",
  "marketplace.plugin.feishu.description":
    "Feishu lets agents read and edit cloud documents and read messages and groups in the signed-in Feishu account. Each user signs in to their own Feishu account through the browser.",
  "marketplace.plugin.feishu.app.app-feishu-mcp":
    "Cloud document, message, and group access, over Feishu's MCP server with browser sign-in.",
  "marketplace.plugin.feishu.prompt.prompt-doc-summary": "Summarize the Feishu document about the Q3 launch plan.",
  "marketplace.plugin.feishu.prompt.prompt-group-catchup": "What did the project group discuss today?",
  "marketplace.plugin.feishu.prompt.prompt-draft-doc":
    "Draft a Feishu document with the agenda for next week's team meeting.",
  "marketplace.plugin.fellow.tagline": "Meeting notes and actions",
  "marketplace.plugin.fellow.description":
    "Fellow lets agents search meetings and read their summaries, transcripts, and action items in the signed-in Fellow workspace. A workspace admin must turn on the MCP server, and each user signs in through the browser.",
  "marketplace.plugin.fellow.app.app-fellow-mcp":
    "Meeting summaries, transcripts, and action items, over Fellow's MCP server with browser sign-in.",
  "marketplace.plugin.fellow.prompt.prompt-open-actions":
    "Which action items from my meetings this week are still open?",
  "marketplace.plugin.fellow.prompt.prompt-meeting-summary": "Summarize the last product review meeting.",
  "marketplace.plugin.fellow.prompt.prompt-prep":
    "Prepare talking points for my next one-on-one from our past meetings.",
  "marketplace.plugin.fireflies.tagline": "Meeting transcripts and search",
  "marketplace.plugin.fireflies.description":
    "Fireflies.ai lets agents search meeting transcripts and read summaries and action items in the signed-in Fireflies account. Each user signs in to their own Fireflies account through the browser.",
  "marketplace.plugin.fireflies.app.app-fireflies-mcp":
    "Transcript search, summaries, and action items, over Fireflies.ai's MCP server with browser sign-in.",
  "marketplace.plugin.fireflies.prompt.prompt-recent-meetings":
    "List my meetings from this week with a one-line summary of each.",
  "marketplace.plugin.fireflies.prompt.prompt-search-topic":
    "Find what was said about the renewal date in my calls with Acme.",
  "marketplace.plugin.fireflies.prompt.prompt-action-items":
    "Collect the action items assigned to me in yesterday's meetings.",
  "marketplace.plugin.floot.tagline": "Build and edit web apps",
  "marketplace.plugin.floot.description":
    "Floot lets agents create, edit, run, and publish Floot apps in the signed-in Floot account. Each user signs in to their own Floot account through the browser.",
  "marketplace.plugin.floot.app.app-floot-mcp":
    "App creation, edits, runs, and publishing, over Floot's MCP server with browser sign-in.",
  "marketplace.plugin.floot.prompt.prompt-new-app": "Build a Floot app that tracks my team's weekly goals.",
  "marketplace.plugin.floot.prompt.prompt-list-apps": "List my Floot apps and when each was last changed.",
  "marketplace.plugin.floot.prompt.prompt-edit-app": "Add a dark mode toggle to my habit tracker app.",
  "marketplace.plugin.folk.tagline": "Relationship CRM",
  "marketplace.plugin.folk.description":
    "folk lets agents search and update people, companies, notes, and deals in the signed-in folk workspace. Each user signs in to their own folk account through the browser.",
  "marketplace.plugin.folk.app.app-folk-mcp":
    "People, company, note, and deal access, over folk's MCP server with browser sign-in.",
  "marketplace.plugin.folk.prompt.prompt-find-contact":
    "Find the people at Acme in my folk workspace and when I last talked to them.",
  "marketplace.plugin.folk.prompt.prompt-add-note": "Add a note to Jane Doe's folk profile about today's intro call.",
  "marketplace.plugin.folk.prompt.prompt-stale-deals": "Which deals have had no activity for more than 30 days?",
  "marketplace.plugin.freee.tagline": "Accounting, HR, and invoices",
  "marketplace.plugin.freee.description":
    "freee lets agents read and update accounting, invoice, HR and payroll, and time-tracking data in the signed-in freee account. Each user signs in to their own freee account through the browser.",
  "marketplace.plugin.freee.app.app-freee-mcp":
    "Accounting, invoice, HR, and time-tracking access, over freee's MCP server with browser sign-in.",
  "marketplace.plugin.freee.prompt.prompt-monthly-pl":
    "Summarize this month's income and expenses in freee accounting.",
  "marketplace.plugin.freee.prompt.prompt-unpaid-invoices": "List the invoices that are past their due date.",
  "marketplace.plugin.freee.prompt.prompt-draft-invoice": "Draft an invoice for 10 hours of consulting to Example Co.",
  "marketplace.plugin.futu.tagline": "Market data and portfolio",
  "marketplace.plugin.futu.description":
    "Futu lets agents read stock quotes, market data, and portfolio positions in the signed-in Futu account. Each user signs in to their own Futu account through the browser.",
  "marketplace.plugin.futu.app.app-futu-mcp":
    "Quotes, market data, and portfolio access, over Futu's MCP server with browser sign-in.",
  "marketplace.plugin.futu.prompt.prompt-quote": "What is the latest quote and day range for Tencent (00700)?",
  "marketplace.plugin.futu.prompt.prompt-positions": "Summarize my current positions and their profit and loss.",
  "marketplace.plugin.futu.prompt.prompt-watchlist": "Compare the 30-day performance of the stocks in my watchlist.",
  "marketplace.plugin.gitbook.tagline": "Documentation spaces",
  "marketplace.plugin.gitbook.description":
    "GitBook lets agents search and read pages in the documentation spaces of the signed-in GitBook organization. Each user signs in to their own GitBook account through the browser.",
  "marketplace.plugin.gitbook.app.app-gitbook-mcp":
    "Documentation search and page access, over GitBook's MCP server with browser sign-in.",
  "marketplace.plugin.gitbook.prompt.prompt-search-docs": "Search our GitBook docs for how API keys are rotated.",
  "marketplace.plugin.gitbook.prompt.prompt-outdated":
    "Which pages in the API reference space mention the old v1 endpoints?",
  "marketplace.plugin.gitbook.prompt.prompt-draft-page":
    "Draft a getting started page from the existing installation docs.",
  "marketplace.plugin.godaddy.tagline": "Domain name search",
  "marketplace.plugin.godaddy.description":
    "GoDaddy lets agents check whether domain names are available and suggest names from keywords or a business description. It reads public domain data only and cannot buy domains or change DNS. It needs no account and no key.",
  "marketplace.plugin.godaddy.app.app-godaddy-mcp":
    "Domain availability checks and name suggestions, over the GoDaddy MCP server with no sign-in.",
  "marketplace.plugin.godaddy.prompt.prompt-availability":
    "Is northwind-bakery.com available? Check the .com, .co, and .shop names too.",
  "marketplace.plugin.godaddy.prompt.prompt-suggest":
    "Suggest ten short domain names for a mobile dog grooming business.",
  "marketplace.plugin.godaddy.prompt.prompt-compare":
    "Which of these five names are still available: brightdesk, deskly, workbay, tasknest, plannr?",
  "marketplace.plugin.gojiberry.tagline": "B2B lead signals",
  "marketplace.plugin.gojiberry.description":
    "Gojiberry lets agents read B2B lead signals, enriched lead data, and campaign results in the signed-in Gojiberry account. Each user signs in to their own Gojiberry account through the browser.",
  "marketplace.plugin.gojiberry.app.app-gojiberry-mcp":
    "Lead signal, enrichment, and campaign access, over Gojiberry's MCP server with browser sign-in.",
  "marketplace.plugin.gojiberry.prompt.prompt-new-leads": "Which leads showed buying signals this week?",
  "marketplace.plugin.gojiberry.prompt.prompt-lead-profile":
    "Summarize what Gojiberry knows about the leads from Acme.",
  "marketplace.plugin.gojiberry.prompt.prompt-campaign-results": "How are my active campaigns performing on replies?",
  "marketplace.plugin.grafana.tagline": "Dashboards, metrics, and logs",
  "marketplace.plugin.grafana.description":
    "Grafana Cloud lets agents search dashboards, query metrics and logs, and read alerts and incidents in the signed-in Grafana Cloud stack. The user needs the Cloud MCP User role and signs in through the browser.",
  "marketplace.plugin.grafana.app.app-grafana-mcp":
    "Dashboard, metric, log, and alert access, over Grafana Labs' MCP server with browser sign-in.",
  "marketplace.plugin.grafana.prompt.prompt-firing-alerts": "Which alerts are firing right now and since when?",
  "marketplace.plugin.grafana.prompt.prompt-error-logs":
    "Show the error logs for the checkout service from the last hour.",
  "marketplace.plugin.grafana.prompt.prompt-find-dashboard":
    "Find the dashboard for API latency and summarize the last 24 hours.",
  "marketplace.plugin.granola.tagline": "Meeting notes search",
  "marketplace.plugin.granola.description":
    "Granola lets agents search and read meeting notes and transcripts in the signed-in Granola account. Each user signs in to their own Granola account through the browser.",
  "marketplace.plugin.granola.app.app-granola-mcp":
    "Meeting note and transcript search, over Granola's MCP server with browser sign-in.",
  "marketplace.plugin.granola.prompt.prompt-week-recap": "Recap my meetings this week and the decisions we made.",
  "marketplace.plugin.granola.prompt.prompt-find-note":
    "Find my notes from the call where we discussed the hiring plan.",
  "marketplace.plugin.granola.prompt.prompt-follow-up": "Draft a follow-up email from my last meeting notes.",
  "marketplace.plugin.greenhouse.tagline": "Recruiting and candidates",
  "marketplace.plugin.greenhouse.description":
    "Greenhouse lets agents read jobs, candidates, applications, and interview feedback in the signed-in Greenhouse account. Each user signs in to their own Greenhouse account through the browser.",
  "marketplace.plugin.greenhouse.app.app-greenhouse-mcp":
    "Job, candidate, application, and feedback access, over Greenhouse's MCP server with browser sign-in.",
  "marketplace.plugin.greenhouse.prompt.prompt-open-jobs": "List my open jobs and how many active candidates each has.",
  "marketplace.plugin.greenhouse.prompt.prompt-candidate-summary":
    "Summarize the interview feedback for the latest backend engineer candidate.",
  "marketplace.plugin.greenhouse.prompt.prompt-stuck":
    "Which applications have stayed in the same stage for more than two weeks?",
  "marketplace.plugin.guru.tagline": "Company knowledge search",
  "marketplace.plugin.guru.description":
    "Guru lets agents search verified company knowledge, answer questions from it, and draft new cards in the signed-in Guru workspace. Each user signs in to their own Guru account through the browser.",
  "marketplace.plugin.guru.app.app-guru-mcp":
    "Knowledge search, answers, and card drafts, over Guru's MCP server with browser sign-in.",
  "marketplace.plugin.guru.prompt.prompt-policy": "What is our travel expense policy according to Guru?",
  "marketplace.plugin.guru.prompt.prompt-onboarding": "Find the Guru cards a new support agent should read first.",
  "marketplace.plugin.guru.prompt.prompt-draft-card":
    "Draft a Guru card that explains how to reset a customer's password.",
  "marketplace.plugin.harmonic.tagline": "Company and investor data",
  "marketplace.plugin.harmonic.description":
    "Harmonic lets agents search companies, people, and investors and read their funding and headcount data with the signed-in Harmonic account. Each user signs in to their own Harmonic account through the browser.",
  "marketplace.plugin.harmonic.app.app-harmonic-mcp":
    "Company, people, and investor search, over Harmonic's MCP server with browser sign-in.",
  "marketplace.plugin.harmonic.prompt.prompt-find-startups":
    "Find seed-stage climate startups in Europe that raised in the last six months.",
  "marketplace.plugin.harmonic.prompt.prompt-company-profile":
    "Summarize the funding history and headcount growth of Acme Robotics.",
  "marketplace.plugin.harmonic.prompt.prompt-founders":
    "Who are the founders of Acme Robotics and where did they work before?",
  "marketplace.plugin.helium10.tagline": "Amazon seller research",
  "marketplace.plugin.helium10.description":
    "Helium 10 lets agents research Amazon products and keywords and read seller data with the signed-in Helium 10 account. Each user signs in to their own Helium 10 account through the browser.",
  "marketplace.plugin.helium10.app.app-helium10-mcp":
    "Product, keyword, and seller data access, over Helium 10's MCP server with browser sign-in.",
  "marketplace.plugin.helium10.prompt.prompt-keywords":
    "Find high-volume keywords for a stainless steel water bottle on Amazon US.",
  "marketplace.plugin.helium10.prompt.prompt-product-research":
    "Compare the top 10 listings for yoga mats by sales and reviews.",
  "marketplace.plugin.helium10.prompt.prompt-listing-draft":
    "Draft a product title and five bullet points for my bamboo cutting board.",
  "marketplace.plugin.helpscout.tagline": "Support conversations and reports",
  "marketplace.plugin.helpscout.description":
    "Help Scout lets agents search support conversations, pull reports, and search Docs articles in the signed-in Help Scout account. Access is read-only, and each user signs in through the browser.",
  "marketplace.plugin.helpscout.app.app-helpscout-mcp":
    "Conversation search, reports, and Docs search, over Help Scout's MCP server with browser sign-in.",
  "marketplace.plugin.helpscout.prompt.prompt-top-issues": "What were the most common customer issues this week?",
  "marketplace.plugin.helpscout.prompt.prompt-report": "Pull the response time report for last month.",
  "marketplace.plugin.helpscout.prompt.prompt-find-conversation":
    "Find the conversations where customers asked about refunds for annual plans.",
  "marketplace.plugin.hex.tagline": "Data projects and analysis",
  "marketplace.plugin.hex.description":
    "Hex lets agents search projects, read their results, and ask data questions in the signed-in Hex workspace. It needs a Team or Enterprise plan, and each user signs in through the browser.",
  "marketplace.plugin.hex.app.app-hex-mcp":
    "Project search, results, and data questions, over Hex's MCP server with browser sign-in.",
  "marketplace.plugin.hex.prompt.prompt-find-project": "Find the Hex project that tracks weekly active users.",
  "marketplace.plugin.hex.prompt.prompt-question": "How did revenue by region change last quarter?",
  "marketplace.plugin.hex.prompt.prompt-explain":
    "Explain what the churn analysis project calculates and which tables it uses.",
  "marketplace.plugin.heyreach.tagline": "LinkedIn outreach campaigns",
  "marketplace.plugin.heyreach.description":
    "HeyReach lets agents read LinkedIn outreach campaigns, lead lists, and conversations in the signed-in HeyReach workspace. Each user signs in to their own HeyReach account through the browser.",
  "marketplace.plugin.heyreach.app.app-heyreach-mcp":
    "Campaign, lead list, and conversation access, over HeyReach's MCP server with browser sign-in.",
  "marketplace.plugin.heyreach.prompt.prompt-campaign-stats":
    "How are my active campaigns doing on acceptance and reply rates?",
  "marketplace.plugin.heyreach.prompt.prompt-replies": "List the leads who replied this week and what they said.",
  "marketplace.plugin.heyreach.prompt.prompt-draft-message":
    "Draft a short LinkedIn follow-up for a lead who accepted but did not reply.",
  "marketplace.plugin.highlevel.tagline": "CRM and marketing workspace",
  "marketplace.plugin.highlevel.description":
    "HighLevel lets agents read and update contacts, conversations, opportunities, and calendars in one HighLevel sub-account. Each user connects with a Private Integration token and the location ID of their own sub-account.",
  "marketplace.plugin.highlevel.app.app-highlevel-mcp":
    "Contact, conversation, opportunity, and calendar access, over HighLevel's MCP server with a Private Integration token.",
  "marketplace.plugin.highlevel.prompt.prompt-new-leads": "List the contacts that were added this week.",
  "marketplace.plugin.highlevel.prompt.prompt-pipeline": "Summarize the opportunities in my sales pipeline by stage.",
  "marketplace.plugin.highlevel.prompt.prompt-appointments": "What appointments are booked on my calendar tomorrow?",
  "marketplace.plugin.hospitable.tagline": "Short-term rental operations",
  "marketplace.plugin.hospitable.description":
    "Hospitable lets agents read properties, reservations, calendars, and transactions, and draft replies to guest messages in the signed-in host account. Each user signs in to their own Hospitable account through the browser.",
  "marketplace.plugin.hospitable.app.app-hospitable-mcp":
    "Properties, reservations, calendars, and guest messages, over Hospitable's MCP server with browser sign-in.",
  "marketplace.plugin.hospitable.prompt.prompt-check-ins": "Which guests check in this week, and at which properties?",
  "marketplace.plugin.hospitable.prompt.prompt-guest-inbox": "Summarize the guest messages that still need a reply.",
  "marketplace.plugin.hospitable.prompt.prompt-draft-reply":
    "Draft a reply to the latest guest question about parking.",
  "marketplace.plugin.hostinger.tagline": "Hosting, domains and DNS",
  "marketplace.plugin.hostinger.description":
    "Hostinger lets agents read and manage websites, domains, DNS records, and VPS instances in the signed-in Hostinger account. Each user signs in to their own Hostinger account through the browser.",
  "marketplace.plugin.hostinger.app.app-hostinger-mcp":
    "Hosting, domains, DNS, and VPS management, over Hostinger's MCP server with browser sign-in.",
  "marketplace.plugin.hostinger.prompt.prompt-domains":
    "List my domains and show which ones expire in the next 60 days.",
  "marketplace.plugin.hostinger.prompt.prompt-dns": "Show the DNS records for my main domain.",
  "marketplace.plugin.hostinger.prompt.prompt-vps": "What is the status and plan of each of my VPS instances?",
  "marketplace.plugin.hubspot.tagline": "CRM records, deals and notes",
  "marketplace.plugin.hubspot.description":
    "HubSpot lets agents search and read contacts, companies, deals and tickets, and create or update records, associations, notes and tasks. HubSpot's own local server runs with a service key from your HubSpot account. The scopes of the key set what agents can read and change. The server has no delete tools.",
  "marketplace.plugin.hubspot.app.app-hubspot-mcp":
    "CRM search, record and association updates, notes and tasks, over HubSpot's local MCP server with a service key.",
  "marketplace.plugin.hubspot.prompt.prompt-deals": "Summarize my open deals by stage and amount.",
  "marketplace.plugin.hubspot.prompt.prompt-contact": "What do we know about the contacts at this company?",
  "marketplace.plugin.hubspot.prompt.prompt-note": "Add a note about today's call to this contact in HubSpot.",
  "marketplace.plugin.ibkr.tagline": "Brokerage account data",
  "marketplace.plugin.ibkr.description":
    "IBKR lets agents read positions, balances, orders, and market data for the signed-in Interactive Brokers account. Each user signs in to their own Interactive Brokers account through the browser.",
  "marketplace.plugin.ibkr.app.app-ibkr-mcp":
    "Positions, balances, orders, and market data, over Interactive Brokers' MCP server with browser sign-in.",
  "marketplace.plugin.ibkr.prompt.prompt-positions":
    "Summarize my current positions and their unrealized profit and loss.",
  "marketplace.plugin.ibkr.prompt.prompt-balances": "What are my cash balance and buying power?",
  "marketplace.plugin.ibkr.prompt.prompt-quote": "Show the latest quote and daily range for AAPL.",
  "marketplace.plugin.ifttt.tagline": "Connect apps and devices",
  "marketplace.plugin.ifttt.description":
    "IFTTT lets agents run actions in the services and devices connected to the signed-in IFTTT account, such as a Slack message or smart lights, and create applets. Each user signs in to their own IFTTT account through the browser.",
  "marketplace.plugin.ifttt.app.app-ifttt-mcp":
    "Actions in connected services and applet creation, over IFTTT's MCP server with browser sign-in.",
  "marketplace.plugin.ifttt.prompt.prompt-services": "Which of my connected services can you use through IFTTT?",
  "marketplace.plugin.ifttt.prompt.prompt-ideas": "Suggest applets that save new email attachments to cloud storage.",
  "marketplace.plugin.ifttt.prompt.prompt-draft-applet": "Set up an applet that turns on my porch light at sunset.",
  "marketplace.plugin.incidentio.tagline": "Incidents and on-call",
  "marketplace.plugin.incidentio.description":
    "incident.io lets agents read incidents, alerts, on-call schedules, and catalog entries, and update incidents in the signed-in organization. An admin must turn on the MCP server in Settings, and each user signs in through the browser.",
  "marketplace.plugin.incidentio.app.app-incidentio-mcp":
    "Incidents, alerts, on-call schedules, and catalog, over incident.io's MCP server with browser sign-in.",
  "marketplace.plugin.incidentio.prompt.prompt-open-incidents": "List the open incidents and their severity.",
  "marketplace.plugin.incidentio.prompt.prompt-on-call": "Who is on call for the platform team right now?",
  "marketplace.plugin.incidentio.prompt.prompt-incident-summary":
    "Draft a summary of yesterday's database incident for the postmortem.",
  "marketplace.plugin.instantly.tagline": "Cold email campaigns",
  "marketplace.plugin.instantly.description":
    "Instantly lets agents read campaigns, leads, and analytics, and draft campaigns and lead lists in the signed-in workspace. Each user signs in to their own Instantly account through the browser.",
  "marketplace.plugin.instantly.app.app-instantly-mcp":
    "Campaigns, leads, and analytics, over Instantly's MCP server with browser sign-in.",
  "marketplace.plugin.instantly.prompt.prompt-campaign-stats":
    "Compare the open and reply rates of my active campaigns.",
  "marketplace.plugin.instantly.prompt.prompt-leads": "Which leads replied this week, and to which campaign?",
  "marketplace.plugin.instantly.prompt.prompt-draft-sequence":
    "Draft a three-step follow-up sequence for the new SaaS lead list, but do not launch it.",
  "marketplace.plugin.intercom.tagline": "Customer support conversations",
  "marketplace.plugin.intercom.description":
    "Intercom lets agents search and read conversations, tickets, and contacts in the signed-in workspace. Each user signs in to their own Intercom account through the browser; this address is for US-hosted workspaces.",
  "marketplace.plugin.intercom.app.app-intercom-mcp":
    "Conversation, ticket, and contact search, over Intercom's MCP server with browser sign-in.",
  "marketplace.plugin.intercom.prompt.prompt-open-conversations":
    "Summarize the open conversations from the last 24 hours.",
  "marketplace.plugin.intercom.prompt.prompt-customer":
    "Show the recent conversations and tickets for this customer email.",
  "marketplace.plugin.intercom.prompt.prompt-themes":
    "What are the most common topics in this week's support conversations?",
  "marketplace.plugin.invideo.tagline": "AI video generation",
  "marketplace.plugin.invideo.description":
    "invideo lets agents generate videos from a script or a prompt in the signed-in invideo account. Each user signs in to their own invideo account through the browser.",
  "marketplace.plugin.invideo.app.app-invideo-mcp":
    "Video generation from scripts and prompts, over invideo's MCP server with browser sign-in.",
  "marketplace.plugin.invideo.prompt.prompt-explainer":
    "Make a 60-second explainer video about how our app syncs files.",
  "marketplace.plugin.invideo.prompt.prompt-script": "Turn this blog post into a short video with voiceover.",
  "marketplace.plugin.invideo.prompt.prompt-social":
    "Create a 30-second vertical video that announces our spring sale.",
  "marketplace.plugin.jobtread.tagline": "Construction job management",
  "marketplace.plugin.jobtread.description":
    "JobTread lets agents read and update jobs, budgets, daily logs, tasks, and documents in the signed-in JobTread organization. Each user signs in to their own JobTread account through the browser.",
  "marketplace.plugin.jobtread.app.app-jobtread-mcp":
    "Jobs, budgets, daily logs, and tasks, over JobTread's MCP server with browser sign-in.",
  "marketplace.plugin.jobtread.prompt.prompt-active-jobs": "List my active jobs and their current status.",
  "marketplace.plugin.jobtread.prompt.prompt-budget":
    "Compare the budget and actual costs for the Smith kitchen remodel.",
  "marketplace.plugin.jobtread.prompt.prompt-daily-log":
    "Draft today's daily log for the Main Street job from these notes.",
  "marketplace.plugin.kajabi.tagline": "Courses and creator business",
  "marketplace.plugin.kajabi.description":
    "Kajabi lets agents read and manage products, courses, contacts, and offers in the signed-in Kajabi site. It cannot take payments or send email broadcasts.",
  "marketplace.plugin.kajabi.app.app-kajabi-mcp":
    "Products, courses, contacts, and offers, over Kajabi's MCP server with browser sign-in.",
  "marketplace.plugin.kajabi.prompt.prompt-products": "List my products and courses and how many members each one has.",
  "marketplace.plugin.kajabi.prompt.prompt-contacts": "Which contacts joined in the last 30 days?",
  "marketplace.plugin.kajabi.prompt.prompt-course-outline": "Draft an outline for a new course module about pricing.",
  "marketplace.plugin.kensho.tagline": "S&P Global financial data",
  "marketplace.plugin.kensho.description":
    "Kensho lets agents read S&P Global company financials, earnings call transcripts, and market data through the Kensho LLM-ready API. It needs an S&P Global or Kensho subscription, and each user signs in through the browser.",
  "marketplace.plugin.kensho.app.app-kensho-mcp":
    "Company financials, transcripts, and market data, over Kensho's MCP server with browser sign-in.",
  "marketplace.plugin.kensho.prompt.prompt-financials":
    "Show the revenue and operating margin of Microsoft for the last five years.",
  "marketplace.plugin.kensho.prompt.prompt-transcript": "Summarize the latest earnings call of Nvidia.",
  "marketplace.plugin.kensho.prompt.prompt-compare": "Compare the net debt of the three largest US airlines.",
  "marketplace.plugin.kit.tagline": "Email newsletters for creators",
  "marketplace.plugin.kit.description":
    "Kit lets agents read subscribers, tags, segments, sequences, and broadcasts, manage subscribers, and draft broadcasts in the signed-in Kit account. It never sends a broadcast, and it needs a paid Kit plan.",
  "marketplace.plugin.kit.app.app-kit-mcp":
    "Subscribers, tags, sequences, and broadcast drafts, over Kit's MCP server with browser sign-in.",
  "marketplace.plugin.kit.prompt.prompt-growth": "How many subscribers did I gain this month, and from which forms?",
  "marketplace.plugin.kit.prompt.prompt-broadcast-stats":
    "Compare the open and click rates of my last five broadcasts.",
  "marketplace.plugin.kit.prompt.prompt-draft-broadcast": "Draft a broadcast that announces my new workshop.",
  "marketplace.plugin.klaviyo.tagline": "Email and SMS marketing",
  "marketplace.plugin.klaviyo.description":
    "Klaviyo lets agents read campaigns, flows, lists, segments, profiles, and performance reports, and draft campaigns in the signed-in Klaviyo account. Each user signs in through the browser with an Owner, Admin, or Manager role.",
  "marketplace.plugin.klaviyo.app.app-klaviyo-mcp":
    "Campaigns, flows, segments, and reports, over Klaviyo's MCP server with browser sign-in.",
  "marketplace.plugin.klaviyo.prompt.prompt-campaign-report":
    "Which email campaigns had the highest revenue last month?",
  "marketplace.plugin.klaviyo.prompt.prompt-flows": "Summarize the performance of my welcome and abandoned cart flows.",
  "marketplace.plugin.klaviyo.prompt.prompt-draft-campaign":
    "Draft an email campaign for the new summer collection, but do not schedule it.",
  "marketplace.plugin.knowify.tagline": "Contractor job management",
  "marketplace.plugin.knowify.description":
    "Knowify lets agents read jobs, clients, estimates, invoices, and time entries in the signed-in Knowify account. Each user signs in to their own Knowify account through the browser.",
  "marketplace.plugin.knowify.app.app-knowify-mcp":
    "Jobs, clients, estimates, and invoices, over Knowify's MCP server with browser sign-in.",
  "marketplace.plugin.knowify.prompt.prompt-active-jobs": "List my active jobs and how much of each budget is used.",
  "marketplace.plugin.knowify.prompt.prompt-unpaid": "Which invoices are past due, and for which clients?",
  "marketplace.plugin.knowify.prompt.prompt-estimate": "Draft an estimate for a bathroom remodel from these notes.",
  "marketplace.plugin.krisp.tagline": "Meeting notes and transcripts",
  "marketplace.plugin.krisp.description":
    "Krisp lets agents search and read meeting transcripts, summaries, action items, and upcoming meetings in the signed-in Krisp account. Each user signs in to their own Krisp account through the browser.",
  "marketplace.plugin.krisp.app.app-krisp-mcp":
    "Meeting transcripts, summaries, and action items, over Krisp's MCP server with browser sign-in.",
  "marketplace.plugin.krisp.prompt.prompt-action-items": "List the action items from my meetings this week.",
  "marketplace.plugin.krisp.prompt.prompt-meeting-summary": "Summarize yesterday's call with the design team.",
  "marketplace.plugin.krisp.prompt.prompt-upcoming":
    "What meetings do I have tomorrow, and what did we discuss last time with each group?",
  "marketplace.plugin.lark.tagline": "Docs and team messaging",
  "marketplace.plugin.lark.description":
    "Lark lets agents search, read, create, and comment on docs, read group chats and messages, and find users in the signed-in Lark workspace. Each user signs in to their own Lark account through the browser.",
  "marketplace.plugin.lark.app.app-lark-mcp":
    "Docs, group chats, and user search, over Lark's MCP server with browser sign-in.",
  "marketplace.plugin.lark.prompt.prompt-find-doc": "Find the latest product roadmap doc and summarize it.",
  "marketplace.plugin.lark.prompt.prompt-chat-summary": "Summarize today's messages in the project group chat.",
  "marketplace.plugin.lark.prompt.prompt-draft-doc": "Create a doc with meeting notes from these bullet points.",
  "marketplace.plugin.launchdarkly.tagline": "Feature flags and experiments",
  "marketplace.plugin.launchdarkly.description":
    "LaunchDarkly lets agents read, create, and update feature flags, segments, and AI configs in the signed-in LaunchDarkly account. Each user signs in through the browser; EU and Federal instances are not supported.",
  "marketplace.plugin.launchdarkly.app.app-launchdarkly-mcp":
    "Feature flags, segments, and AI configs, over LaunchDarkly's MCP server with browser sign-in.",
  "marketplace.plugin.launchdarkly.prompt.prompt-stale-flags":
    "Which feature flags have not changed in 90 days and are safe to clean up?",
  "marketplace.plugin.launchdarkly.prompt.prompt-flag-status":
    "Show the targeting rules of the new-checkout flag in production.",
  "marketplace.plugin.launchdarkly.prompt.prompt-new-flag":
    "Create a boolean flag for the dark mode rollout, turned off in every environment.",
  "marketplace.plugin.lemlist.tagline": "Sales outreach campaigns",
  "marketplace.plugin.lemlist.description":
    "lemlist lets agents read campaigns, leads, and campaign statistics, and draft sequences and lead lists in the signed-in team. Each user signs in to their own lemlist account through the browser.",
  "marketplace.plugin.lemlist.app.app-lemlist-mcp":
    "Campaigns, leads, and statistics, over lemlist's MCP server with browser sign-in.",
  "marketplace.plugin.lemlist.prompt.prompt-campaign-stats": "Compare the reply rates of my active campaigns.",
  "marketplace.plugin.lemlist.prompt.prompt-interested": "Which leads were marked as interested this week?",
  "marketplace.plugin.lemlist.prompt.prompt-draft-sequence":
    "Draft a four-step sequence for agency founders, but do not launch it.",
  "marketplace.plugin.littlebird.tagline": "Personal work memory",
  "marketplace.plugin.littlebird.description":
    "Littlebird lets agents search the signed-in user's Littlebird memory of meetings, decisions, and past work. It needs a Littlebird Power plan or higher, and each user signs in through the browser.",
  "marketplace.plugin.littlebird.app.app-littlebird-mcp":
    "Search of meetings, decisions, and past work, over Littlebird's MCP server with browser sign-in.",
  "marketplace.plugin.littlebird.prompt.prompt-decisions": "What did we decide about the pricing change last week?",
  "marketplace.plugin.littlebird.prompt.prompt-recap": "Summarize what I worked on yesterday.",
  "marketplace.plugin.littlebird.prompt.prompt-context": "Find what I discussed with Anna about the launch plan.",
  "marketplace.plugin.localmcp.tagline": "Apps on your computer",
  "marketplace.plugin.localmcp.description":
    "LMCP lets agents use mail, calendar, files, and other apps on the user's own Mac or Windows computer through the LMCP relay. The user must install the LMCP app and turn on Cloud Data Forwarding, then sign in through the browser.",
  "marketplace.plugin.localmcp.app.app-localmcp-mcp":
    "Mail, calendar, and files on the user's computer, over Colibird's MCP server with browser sign-in.",
  "marketplace.plugin.localmcp.prompt.prompt-calendar": "What is on my calendar tomorrow?",
  "marketplace.plugin.localmcp.prompt.prompt-unread-mail": "Summarize my unread emails from today.",
  "marketplace.plugin.localmcp.prompt.prompt-draft-mail":
    "Draft a reply to the last email from my manager, but do not send it.",
  "marketplace.plugin.longbridge.tagline": "Brokerage and market data",
  "marketplace.plugin.longbridge.description":
    "Longbridge lets agents read quotes, market data, positions, and account balances for the signed-in Longbridge account. Each user signs in to their own Longbridge account through the browser.",
  "marketplace.plugin.longbridge.app.app-longbridge-mcp":
    "Quotes, market data, positions, and balances, over Longbridge's MCP server with browser sign-in.",
  "marketplace.plugin.longbridge.prompt.prompt-positions": "Summarize my positions and their profit and loss today.",
  "marketplace.plugin.longbridge.prompt.prompt-quote": "Show the latest quote and trading volume for TSLA.",
  "marketplace.plugin.longbridge.prompt.prompt-watch": "Compare the price change this month for AAPL, MSFT, and NVDA.",
  "marketplace.plugin.lovable.tagline": "Build apps from prompts",
  "marketplace.plugin.lovable.description":
    "Lovable lets agents create projects, send build requests, read project analytics, and publish projects in the signed-in Lovable workspace. Each user signs in to their own Lovable account through the browser.",
  "marketplace.plugin.lovable.app.app-lovable-mcp":
    "Project creation, build requests, and analytics, over Lovable's MCP server with browser sign-in.",
  "marketplace.plugin.lovable.prompt.prompt-projects": "List my Lovable projects and when each one was last changed.",
  "marketplace.plugin.lovable.prompt.prompt-new-app":
    "Start a new project for a simple habit tracker with a login page.",
  "marketplace.plugin.lovable.prompt.prompt-change":
    "In my landing page project, add a pricing section with three plans.",
  "marketplace.plugin.lusha.tagline": "B2B contact and company data",
  "marketplace.plugin.lusha.description":
    "Lusha lets agents search and enrich contacts and companies with B2B data from the signed-in Lusha account. Enrichment uses the account's Lusha credits.",
  "marketplace.plugin.lusha.app.app-lusha-mcp":
    "Contact and company search and enrichment, over Lusha's MCP server with browser sign-in.",
  "marketplace.plugin.lusha.prompt.prompt-company":
    "Find the size, industry, and location of the company Acme Robotics.",
  "marketplace.plugin.lusha.prompt.prompt-prospects":
    "Find heads of marketing at software companies in Berlin with 50 to 200 employees.",
  "marketplace.plugin.lusha.prompt.prompt-enrich": "Enrich this list of five contacts with job titles and companies.",
  "marketplace.plugin.magicpatterns.tagline": "AI UI prototypes",
  "marketplace.plugin.magicpatterns.description":
    "Magic Patterns lets agents create and read UI designs and prototypes in the signed-in Magic Patterns account. Each user signs in to their own Magic Patterns account through the browser.",
  "marketplace.plugin.magicpatterns.app.app-magicpatterns-mcp":
    "UI design and prototype generation, over Magic Patterns' MCP server with browser sign-in.",
  "marketplace.plugin.magicpatterns.prompt.prompt-dashboard": "Design a settings page for a project management app.",
  "marketplace.plugin.magicpatterns.prompt.prompt-iterate": "Make the onboarding design simpler and use fewer steps.",
  "marketplace.plugin.magicpatterns.prompt.prompt-code": "Get the code of my latest design so I can add it to the app.",
  "marketplace.plugin.magnific.tagline": "AI image and video tools",
  "marketplace.plugin.magnific.description":
    "Magnific lets agents generate, upscale, and edit images and videos with the signed-in Magnific account. It needs a paid Magnific plan and uses the account's credits.",
  "marketplace.plugin.magnific.app.app-magnific-mcp":
    "Image and video generation and upscaling, over Magnific's MCP server with browser sign-in.",
  "marketplace.plugin.magnific.prompt.prompt-hero-image": "Generate a hero image of a calm workspace at sunrise.",
  "marketplace.plugin.magnific.prompt.prompt-upscale": "Upscale this product photo to 4K.",
  "marketplace.plugin.magnific.prompt.prompt-variations": "Make three style variations of this logo sketch.",
  "marketplace.plugin.mailerlite.tagline": "Email marketing",
  "marketplace.plugin.mailerlite.description":
    "MailerLite lets agents read subscribers, groups, campaigns, and automations, and draft campaigns in the signed-in MailerLite account. Each user signs in to their own MailerLite account through the browser.",
  "marketplace.plugin.mailerlite.app.app-mailerlite-mcp":
    "Subscribers, groups, campaigns, and automations, over MailerLite's MCP server with browser sign-in.",
  "marketplace.plugin.mailerlite.prompt.prompt-campaign-stats":
    "Compare the open and click rates of my last five campaigns.",
  "marketplace.plugin.mailerlite.prompt.prompt-groups": "How many active subscribers are in each group?",
  "marketplace.plugin.mailerlite.prompt.prompt-draft-campaign":
    "Draft a newsletter about our new features, but do not send it.",
  "marketplace.plugin.make.tagline": "Visual workflow automation",
  "marketplace.plugin.make.description":
    "Make lets agents list, read, and run the scenarios in the signed-in Make organization. Each user signs in to their own Make account through the browser.",
  "marketplace.plugin.make.app.app-make-mcp": "Scenario search and runs, over Make's MCP server with browser sign-in.",
  "marketplace.plugin.make.prompt.prompt-scenarios": "List my active scenarios and which ones failed this week.",
  "marketplace.plugin.make.prompt.prompt-explain": "Explain what my lead intake scenario does, step by step.",
  "marketplace.plugin.make.prompt.prompt-inputs": "Which inputs does my weekly report scenario need?",
  "marketplace.plugin.massive.tagline": "Stock and crypto market data",
  "marketplace.plugin.massive.description":
    "Massive lets agents read stock, options, forex, and crypto market data, such as prices, aggregates, and company details, with the signed-in Massive account. Each user signs in to their own Massive account through the browser.",
  "marketplace.plugin.massive.app.app-massive-mcp":
    "Stock, options, forex, and crypto market data, over Massive's MCP server with browser sign-in.",
  "marketplace.plugin.massive.prompt.prompt-daily-bars": "Show the daily closing prices of AAPL for the last month.",
  "marketplace.plugin.massive.prompt.prompt-compare": "Compare the year-to-date returns of SPY, QQQ, and IWM.",
  "marketplace.plugin.massive.prompt.prompt-crypto": "What are the current price and 24-hour volume of Bitcoin?",
  "marketplace.plugin.mem.tagline": "Notes and collections",
  "marketplace.plugin.mem.description":
    "Mem lets agents search, read, and create notes and organize them in collections. Each user signs in to their own Mem account through the browser.",
  "marketplace.plugin.mem.app.app-mem-mcp":
    "Note search, reading, note creation, and collections, over Mem's MCP server with browser sign-in.",
  "marketplace.plugin.mem.prompt.prompt-find-notes": "Find my notes about the Q3 planning meeting and summarize them.",
  "marketplace.plugin.mem.prompt.prompt-new-note": "Create a note with the action items from this conversation.",
  "marketplace.plugin.mem.prompt.prompt-collection": "List the notes in my Research collection from the last month.",
  "marketplace.plugin.mem0.tagline": "Memory layer for AI agents",
  "marketplace.plugin.mem0.description":
    "Mem0 gives agents a long-term memory in your Mem0 account. Agents add facts and preferences, search them by meaning, and update or delete them. Other AI tools that you connect to Mem0 share the same memories. To make Mem0 the only memory of an agent, turn off FronBot memory in the agent's settings. What agents save goes to your Mem0 account.",
  "marketplace.plugin.mem0.app.app-mem0-mcp":
    "Add, search, update and delete memories in your Mem0 account over Mem0's MCP server with browser sign-in.",
  "marketplace.plugin.mem0.prompt.prompt-recall":
    "Search Mem0 for what you know about my current projects before we start.",
  "marketplace.plugin.mem0.prompt.prompt-save":
    "Add to Mem0 that I prefer short status updates with the open questions first.",
  "marketplace.plugin.mem0.prompt.prompt-clean":
    "List my Mem0 memories about the old office and delete the ones that are out of date.",
  "marketplace.plugin.mercury.tagline": "Business bank accounts and transactions",
  "marketplace.plugin.mercury.description":
    "Mercury lets agents read account balances, transactions, cards, and recipients, and draft payment requests that need approval in Mercury. Each user signs in to their own Mercury account through the browser.",
  "marketplace.plugin.mercury.app.app-mercury-mcp":
    "Balances, transactions, cards, and payment requests, over Mercury's MCP server with browser sign-in.",
  "marketplace.plugin.mercury.prompt.prompt-balances": "What are the current balances of my Mercury accounts?",
  "marketplace.plugin.mercury.prompt.prompt-spend": "Summarize last month's card spending by category.",
  "marketplace.plugin.mercury.prompt.prompt-receipts": "Which transactions this month are missing a receipt or a note?",
  "marketplace.plugin.meta-ads.tagline": "Facebook and Instagram ad campaigns",
  "marketplace.plugin.meta-ads.description":
    "Meta Ads lets agents read campaign, ad set, and ad performance and draft changes to campaigns in the ad accounts the user can manage. Each user signs in to their own Meta account through the browser.",
  "marketplace.plugin.meta-ads.app.app-meta-ads-mcp":
    "Campaign reporting and campaign management, over Meta's MCP server with browser sign-in.",
  "marketplace.plugin.meta-ads.prompt.prompt-performance":
    "How did my campaigns perform last week? Show spend, results, and cost per result.",
  "marketplace.plugin.meta-ads.prompt.prompt-underperform":
    "Which ad sets have the highest cost per result this month?",
  "marketplace.plugin.meta-ads.prompt.prompt-draft-ad":
    "Draft three headline and primary text options for a new spring sale ad.",
  "marketplace.plugin.metricool.tagline": "Social media analytics and planning",
  "marketplace.plugin.metricool.description":
    "Metricool lets agents read social media and ads analytics for connected brands and plan posts in the content calendar. Each user signs in to their own Metricool account through the browser.",
  "marketplace.plugin.metricool.app.app-metricool-mcp":
    "Social analytics and post planning, over Metricool's MCP server with browser sign-in.",
  "marketplace.plugin.metricool.prompt.prompt-best-posts":
    "Which of my Instagram posts had the most engagement last month?",
  "marketplace.plugin.metricool.prompt.prompt-best-time": "What are the best times to post on LinkedIn for my brand?",
  "marketplace.plugin.metricool.prompt.prompt-draft-post":
    "Draft a post for next Tuesday about our product update, but do not schedule it.",
  "marketplace.plugin.miro.tagline": "Boards, diagrams and docs",
  "marketplace.plugin.miro.description":
    "Miro lets agents read board content and create diagrams, documents, and tables on boards the user can access. Each user signs in to their own Miro account through the browser.",
  "marketplace.plugin.miro.app.app-miro-mcp":
    "Board reading and diagram creation, over Miro's MCP server with browser sign-in.",
  "marketplace.plugin.miro.prompt.prompt-summarize-board": "Summarize the sticky notes on my retrospective board.",
  "marketplace.plugin.miro.prompt.prompt-flowchart": "Create a flowchart of the user sign-up process on a new board.",
  "marketplace.plugin.miro.prompt.prompt-board-to-spec": "Turn the ideas on this board into a short product spec.",
  "marketplace.plugin.mixpanel.tagline": "Product analytics and reports",
  "marketplace.plugin.mixpanel.description":
    "Mixpanel lets agents query events, funnels, retention, and saved reports in the projects the user can access. Each user signs in to their own Mixpanel account through the browser.",
  "marketplace.plugin.mixpanel.app.app-mixpanel-mcp":
    "Event, funnel, and retention queries, over Mixpanel's MCP server with browser sign-in.",
  "marketplace.plugin.mixpanel.prompt.prompt-signups": "How many sign-ups did we get each week this quarter?",
  "marketplace.plugin.mixpanel.prompt.prompt-funnel": "Where do users drop off in the onboarding funnel?",
  "marketplace.plugin.mixpanel.prompt.prompt-retention":
    "Compare 30-day retention for users from the last two releases.",
  "marketplace.plugin.mobbin.tagline": "Real app UI references",
  "marketplace.plugin.mobbin.description":
    "Mobbin lets agents search screens, flows, and UI elements from real mobile and web apps for design reference. Each user signs in to their own Mobbin account through the browser.",
  "marketplace.plugin.mobbin.app.app-mobbin-mcp":
    "Screen, flow, and UI element search, over Mobbin's MCP server with browser sign-in.",
  "marketplace.plugin.mobbin.prompt.prompt-onboarding": "Show me onboarding flows from popular finance apps.",
  "marketplace.plugin.mobbin.prompt.prompt-paywall": "Find examples of paywall screens on iOS.",
  "marketplace.plugin.mobbin.prompt.prompt-compare": "Compare how three travel apps design their search screen.",
  "marketplace.plugin.monarch.tagline": "Personal finances and budgets",
  "marketplace.plugin.monarch.description":
    "Monarch lets agents read accounts, transactions, budgets, and cash flow in the user's Monarch account. Each user signs in to their own Monarch account through the browser.",
  "marketplace.plugin.monarch.app.app-monarch-mcp":
    "Accounts, transactions, budgets, and cash flow, over Monarch's MCP server with browser sign-in.",
  "marketplace.plugin.monarch.prompt.prompt-spending": "How much did I spend on dining out last month?",
  "marketplace.plugin.monarch.prompt.prompt-budget": "Which budget categories am I over this month?",
  "marketplace.plugin.monarch.prompt.prompt-cash-flow": "Summarize my income and expenses for the last three months.",
  "marketplace.plugin.monday.tagline": "Boards, items and updates",
  "marketplace.plugin.monday.description":
    "monday.com lets agents read boards and items, create and update items, and post updates in the workspaces the user can access. An account admin may need to install the monday MCP app first.",
  "marketplace.plugin.monday.app.app-monday-mcp":
    "Board and item reading, item creation, and updates, over monday.com's MCP server with browser sign-in.",
  "marketplace.plugin.monday.prompt.prompt-my-items": "What items are assigned to me and due this week?",
  "marketplace.plugin.monday.prompt.prompt-stuck": "Which items on the product roadmap board are stuck?",
  "marketplace.plugin.monday.prompt.prompt-new-item":
    "Create an item on the marketing board for the newsletter launch with a due date of Friday.",
  "marketplace.plugin.moomoo.tagline": "Market quotes and brokerage account",
  "marketplace.plugin.moomoo.description":
    "moomoo lets agents read market quotes, positions, and orders, and place orders in the signed-in brokerage account. Orders use real funds.",
  "marketplace.plugin.moomoo.app.app-moomoo-mcp":
    "Market data, positions, and orders, over moomoo's MCP server with browser sign-in.",
  "marketplace.plugin.moomoo.prompt.prompt-quote": "What is the latest quote for AAPL and how did it move today?",
  "marketplace.plugin.moomoo.prompt.prompt-positions":
    "Summarize my current positions and their unrealized profit and loss.",
  "marketplace.plugin.moomoo.prompt.prompt-orders": "List my open orders and recent fills.",
  "marketplace.plugin.mural.tagline": "Canvases, stickies and diagrams",
  "marketplace.plugin.mural.description":
    "Mural lets agents read murals and add sticky notes, text, and diagrams to them in the workspaces the user can access. Each user signs in to their own Mural account through the browser.",
  "marketplace.plugin.mural.app.app-mural-mcp":
    "Mural reading and canvas editing, over Mural's MCP server with browser sign-in.",
  "marketplace.plugin.mural.prompt.prompt-summarize": "Summarize the ideas on my brainstorming mural.",
  "marketplace.plugin.mural.prompt.prompt-cluster": "Group the sticky notes on this mural into themes.",
  "marketplace.plugin.mural.prompt.prompt-journey": "Create a customer journey map for our checkout on a new mural.",
  "marketplace.plugin.navan.tagline": "Travel and expense data",
  "marketplace.plugin.navan.description":
    "Navan lets agents read travel and expense data such as spend summaries, transactions, and policy details. Each user signs in to their own Navan account through the browser.",
  "marketplace.plugin.navan.app.app-navan-mcp":
    "Travel and expense reporting, over Navan's MCP server with browser sign-in.",
  "marketplace.plugin.navan.prompt.prompt-travel-spend": "What did our team spend on travel last quarter?",
  "marketplace.plugin.navan.prompt.prompt-out-of-policy": "List expenses from last month that are out of policy.",
  "marketplace.plugin.navan.prompt.prompt-top-vendors": "Which hotels and airlines did we spend the most on this year?",
  "marketplace.plugin.northbeam.tagline": "Marketing attribution data",
  "marketplace.plugin.northbeam.description":
    "Northbeam lets agents read attributed revenue, spend, and return on ad spend across marketing channels and campaigns. Each user signs in to their own Northbeam account through the browser.",
  "marketplace.plugin.northbeam.app.app-northbeam-mcp":
    "Attribution and channel performance reporting, over Northbeam's MCP server with browser sign-in.",
  "marketplace.plugin.northbeam.prompt.prompt-roas": "What was ROAS by channel over the last 30 days?",
  "marketplace.plugin.northbeam.prompt.prompt-campaigns":
    "Which Meta campaigns drove the most attributed revenue last week?",
  "marketplace.plugin.northbeam.prompt.prompt-spend-trend": "Compare spend and revenue this month with last month.",
  "marketplace.plugin.omneky.tagline": "AI ad creative generation",
  "marketplace.plugin.omneky.description":
    "Omneky lets agents read brand data and generate image and video ad creatives. Generation uses Omneky credits.",
  "marketplace.plugin.omneky.app.app-omneky-mcp":
    "Brand data and ad creative generation, over Omneky's MCP server with browser sign-in.",
  "marketplace.plugin.omneky.prompt.prompt-brand": "Summarize the brand guidelines saved in my Omneky account.",
  "marketplace.plugin.omneky.prompt.prompt-image-ads": "Generate three image ad options for our summer sale.",
  "marketplace.plugin.omneky.prompt.prompt-ad-copy": "Draft headlines for a video ad about our new product.",
  "marketplace.plugin.openart.tagline": "AI images and videos",
  "marketplace.plugin.openart.description":
    "OpenArt lets agents generate and edit images and videos with AI models. Generation uses OpenArt credits.",
  "marketplace.plugin.openart.app.app-openart-mcp":
    "Image and video generation, over OpenArt's MCP server with browser sign-in.",
  "marketplace.plugin.openart.prompt.prompt-image": "Generate a watercolor illustration of a lighthouse at sunset.",
  "marketplace.plugin.openart.prompt.prompt-video": "Make a short video of this product photo rotating slowly.",
  "marketplace.plugin.openart.prompt.prompt-variations": "Create three style variations of my last image.",
  "marketplace.plugin.opusclip.tagline": "Short clips from long videos",
  "marketplace.plugin.opusclip.description":
    "OpusClip lets agents turn long videos into short clips and read the clips and projects in the user's account. Each user signs in to their own OpusClip account through the browser.",
  "marketplace.plugin.opusclip.app.app-opusclip-mcp":
    "Clip generation and project access, over OpusClip's MCP server with browser sign-in.",
  "marketplace.plugin.opusclip.prompt.prompt-clip": "Make short clips from this podcast episode link.",
  "marketplace.plugin.opusclip.prompt.prompt-projects": "List my recent projects and their status.",
  "marketplace.plugin.opusclip.prompt.prompt-best-clips":
    "Which clips from my last project have the highest virality score?",
  "marketplace.plugin.otter.tagline": "Meeting transcripts and notes",
  "marketplace.plugin.otter.description":
    "Otter.ai lets agents search and read meeting transcripts and summaries in the user's Otter account. Access is read-only.",
  "marketplace.plugin.otter.app.app-otter-mcp":
    "Meeting search and transcript reading, over Otter.ai's MCP server with browser sign-in.",
  "marketplace.plugin.otter.prompt.prompt-last-meeting": "Summarize my last meeting and list the action items.",
  "marketplace.plugin.otter.prompt.prompt-search": "Find meetings this month where pricing was discussed.",
  "marketplace.plugin.otter.prompt.prompt-follow-up": "Draft a follow-up email from yesterday's customer call.",
  "marketplace.plugin.pandadoc.tagline": "Documents, proposals and e-signatures",
  "marketplace.plugin.pandadoc.description":
    "PandaDoc lets agents list documents and templates, check document status, and create documents from templates. Each user signs in to their own PandaDoc account through the browser.",
  "marketplace.plugin.pandadoc.app.app-pandadoc-mcp":
    "Document and template access and document creation, over PandaDoc's MCP server with browser sign-in.",
  "marketplace.plugin.pandadoc.prompt.prompt-status": "Which of my documents are waiting for a signature?",
  "marketplace.plugin.pandadoc.prompt.prompt-templates": "List my proposal templates.",
  "marketplace.plugin.pandadoc.prompt.prompt-draft": "Create a draft proposal for Acme Corp from my standard template.",
  "marketplace.plugin.parallel.tagline": "Web search and extraction",
  "marketplace.plugin.parallel.description":
    "Parallel lets agents search the web, extract content from pages, and answer questions from current web evidence. Search and page extraction need no account and no key.",
  "marketplace.plugin.parallel.app.app-parallel-mcp":
    "Web search, page extraction, and web-grounded answers, over the Parallel MCP server with no sign-in.",
  "marketplace.plugin.parallel.prompt.prompt-search":
    "Find the latest release notes for PostgreSQL and summarize the new features.",
  "marketplace.plugin.parallel.prompt.prompt-extract": "Extract the pricing table from this page.",
  "marketplace.plugin.parallel.prompt.prompt-question":
    "Which European countries have adopted the eIDAS 2.0 digital wallet so far? Cite sources.",
  "marketplace.plugin.pennylane.tagline": "Accounting and invoices",
  "marketplace.plugin.pennylane.description":
    "Pennylane lets agents read accounting data such as invoices, transactions, and ledger entries. Access is read-only.",
  "marketplace.plugin.pennylane.app.app-pennylane-mcp":
    "Invoice, transaction, and ledger reading, over Pennylane's MCP server with browser sign-in.",
  "marketplace.plugin.pennylane.prompt.prompt-unpaid": "List customer invoices that are overdue.",
  "marketplace.plugin.pennylane.prompt.prompt-expenses": "Summarize supplier expenses by category for last quarter.",
  "marketplace.plugin.pennylane.prompt.prompt-revenue":
    "How did revenue this month compare with the same month last year?",
  "marketplace.plugin.picsart.tagline": "AI image, video and audio tools",
  "marketplace.plugin.picsart.description":
    "Picsart lets agents generate and edit images, videos, and audio with AI tools such as background removal and upscaling. Some tools use Picsart credits.",
  "marketplace.plugin.picsart.app.app-picsart-mcp":
    "Image, video, and audio generation and editing, over Picsart's MCP server with browser sign-in.",
  "marketplace.plugin.picsart.prompt.prompt-remove-bg": "Remove the background from this product photo.",
  "marketplace.plugin.picsart.prompt.prompt-upscale": "Upscale this image to twice its size.",
  "marketplace.plugin.picsart.prompt.prompt-generate": "Generate a banner image for a coffee shop opening.",
  "marketplace.plugin.pipedrive.tagline": "Sales CRM deals and contacts",
  "marketplace.plugin.pipedrive.description":
    "Pipedrive lets agents search and read deals, contacts, and activities, and create and update records in the user's CRM. Each user signs in to their own Pipedrive account through the browser.",
  "marketplace.plugin.pipedrive.app.app-pipedrive-mcp":
    "Deal, contact, and activity management, over Pipedrive's MCP server with browser sign-in.",
  "marketplace.plugin.pipedrive.prompt.prompt-pipeline": "Summarize my open deals by stage and value.",
  "marketplace.plugin.pipedrive.prompt.prompt-stale": "Which deals have had no activity in the last two weeks?",
  "marketplace.plugin.pipedrive.prompt.prompt-activity": "Add a follow-up call activity for the Acme deal next Monday.",
  "marketplace.plugin.planetscale.tagline": "Databases, branches and query insights",
  "marketplace.plugin.planetscale.description":
    "PlanetScale lets agents list databases and branches, read schemas and query insights, and run queries as the organization admin allows. Each user signs in to their own PlanetScale account through the browser.",
  "marketplace.plugin.planetscale.app.app-planetscale-mcp":
    "Database, branch, schema, and query insight access, over PlanetScale's MCP server with browser sign-in.",
  "marketplace.plugin.planetscale.prompt.prompt-databases": "List my databases and their branches.",
  "marketplace.plugin.planetscale.prompt.prompt-slow-queries":
    "Which queries were the slowest on the main branch this week?",
  "marketplace.plugin.planetscale.prompt.prompt-schema": "Show the schema of the users table on the main branch.",
  "marketplace.plugin.planningcenter.tagline": "Church people, services and groups",
  "marketplace.plugin.planningcenter.description":
    "Planning Center lets agents read people, service plans, groups, registrations, check-ins, calendar, and giving data in the user's organization. Each user signs in to their own Planning Center account through the browser.",
  "marketplace.plugin.planningcenter.app.app-planningcenter-mcp":
    "People, services, groups, and giving data, over Planning Center's MCP server with browser sign-in.",
  "marketplace.plugin.planningcenter.prompt.prompt-sunday":
    "Who is scheduled to serve this Sunday, and who has not confirmed?",
  "marketplace.plugin.planningcenter.prompt.prompt-checkins":
    "How did check-in attendance change over the last two months?",
  "marketplace.plugin.planningcenter.prompt.prompt-groups": "List the groups that meet on weekday evenings.",
  "marketplace.plugin.plaud.tagline": "Recordings, transcripts and summaries",
  "marketplace.plugin.plaud.description":
    "Plaud lets agents search recordings and read transcripts and AI summaries from the user's Plaud account. Each user signs in to their own Plaud account through the browser.",
  "marketplace.plugin.plaud.app.app-plaud-mcp":
    "Recording search, transcripts, and summaries, over Plaud's MCP server with browser sign-in.",
  "marketplace.plugin.plaud.prompt.prompt-latest": "Summarize my most recent recording.",
  "marketplace.plugin.plaud.prompt.prompt-search": "Find recordings from this week that mention the budget.",
  "marketplace.plugin.plaud.prompt.prompt-notes":
    "Draft meeting notes from yesterday's recording with decisions and action items.",
  "marketplace.plugin.postman.tagline": "API collections and workspaces",
  "marketplace.plugin.postman.description":
    "Postman lets agents read and update workspaces, collections, environments, and API specifications in the user's Postman account. Each user signs in to their own Postman account through the browser.",
  "marketplace.plugin.postman.app.app-postman-mcp":
    "Workspace, collection, environment, and spec access, over Postman's MCP server with browser sign-in.",
  "marketplace.plugin.postman.prompt.prompt-collections": "List the collections in my team workspace.",
  "marketplace.plugin.postman.prompt.prompt-document":
    "Write documentation for the requests in my Payments API collection.",
  "marketplace.plugin.postman.prompt.prompt-new-request": "Add a GET request for a user by ID to my Users collection.",
  "marketplace.plugin.profound.tagline": "AI search visibility analytics",
  "marketplace.plugin.profound.description":
    "Profound lets agents read how a brand appears in AI answer engines, including visibility, citations, and prompt data. Each user signs in to their own Profound account through the browser.",
  "marketplace.plugin.profound.app.app-profound-mcp":
    "Visibility, citation, and prompt reporting, over Profound's MCP server with browser sign-in.",
  "marketplace.plugin.profound.prompt.prompt-visibility":
    "How did our brand visibility in AI answers change this month?",
  "marketplace.plugin.profound.prompt.prompt-citations":
    "Which domains are cited most often in answers about our category?",
  "marketplace.plugin.profound.prompt.prompt-competitors": "Compare our visibility with our top three competitors.",
  "marketplace.plugin.public.tagline": "Brokerage accounts and trading",
  "marketplace.plugin.public.description":
    "Public lets agents read the accounts, portfolio, order history and market quotes of a Public customer, and preview and place orders. Each user signs in to their own Public account through the browser, and an order placed through it is a real order with real money.",
  "marketplace.plugin.public.app.app-public-mcp":
    "Accounts, portfolio, market data and orders, over Public's MCP server with browser sign-in.",
  "marketplace.plugin.public.prompt.prompt-portfolio": "Summarize my Public portfolio and how it moved today.",
  "marketplace.plugin.public.prompt.prompt-quotes": "What are the latest quotes for AAPL and MSFT?",
  "marketplace.plugin.public.prompt.prompt-orders": "Which of my orders filled this week?",
  "marketplace.plugin.pylon.tagline": "Customer support issues",
  "marketplace.plugin.pylon.description":
    "Pylon lets agents look up and update support issues, accounts, and contacts in the signed-in user's Pylon workspace. A Pylon admin must turn on MCP access for the workspace first.",
  "marketplace.plugin.pylon.app.app-pylon-mcp":
    "Support issues, accounts, and contacts, over Pylon's MCP server with browser sign-in.",
  "marketplace.plugin.pylon.prompt.prompt-waiting": "Which high-priority issues are still waiting on our reply?",
  "marketplace.plugin.pylon.prompt.prompt-account-issues": "Summarize the open issues for the Acme account.",
  "marketplace.plugin.pylon.prompt.prompt-draft-reply": "Draft a reply to the newest issue about login errors.",
  "marketplace.plugin.qonto.tagline": "Business banking and cards",
  "marketplace.plugin.qonto.description":
    "Qonto lets agents read business accounts, balances, cards, and transactions, and act on Qonto data within the permissions of the signed-in user. Each user signs in to their own Qonto account through the browser.",
  "marketplace.plugin.qonto.app.app-qonto-mcp":
    "Accounts, cards, and transactions, over Qonto's MCP server with browser sign-in.",
  "marketplace.plugin.qonto.prompt.prompt-balances": "What is the balance of each of my Qonto accounts?",
  "marketplace.plugin.qonto.prompt.prompt-missing-receipts":
    "List last month's card transactions that have no receipt.",
  "marketplace.plugin.qonto.prompt.prompt-spend-categories": "Summarize our spending by category this quarter.",
  "marketplace.plugin.quo.tagline": "Business phone calls and texts",
  "marketplace.plugin.quo.description":
    "Quo (formerly OpenPhone) lets agents read calls, texts, call transcripts, and contacts in the signed-in user's Quo workspace, and send messages. Each user signs in to their own Quo account through the browser.",
  "marketplace.plugin.quo.app.app-quo-mcp":
    "Calls, messages, transcripts, and contacts, over Quo's MCP server with browser sign-in.",
  "marketplace.plugin.quo.prompt.prompt-missed-calls": "Summarize the calls I missed yesterday.",
  "marketplace.plugin.quo.prompt.prompt-last-call": "What did the customer say in my last call with Jordan?",
  "marketplace.plugin.quo.prompt.prompt-draft-text": "Draft a text reply to the newest unread message.",
  "marketplace.plugin.raindrop.tagline": "Bookmarks and highlights",
  "marketplace.plugin.raindrop.description":
    "Raindrop.io lets agents search, save, and organize the bookmarks, collections, tags, and highlights of the signed-in user. The MCP server is in beta and needs a Raindrop.io Pro plan.",
  "marketplace.plugin.raindrop.app.app-raindrop-mcp":
    "Bookmarks, collections, tags, and highlights, over Raindrop.io's MCP server with browser sign-in.",
  "marketplace.plugin.raindrop.prompt.prompt-find-saved": "Find my saved articles about TypeScript performance.",
  "marketplace.plugin.raindrop.prompt.prompt-untagged": "Which bookmarks in my Unsorted collection have no tags?",
  "marketplace.plugin.raindrop.prompt.prompt-highlights": "Summarize the highlights I saved this month.",
  "marketplace.plugin.ramp.tagline": "Spend, cards, and bills",
  "marketplace.plugin.ramp.description":
    "Ramp lets agents work with spend data such as transactions, cards, and bills as the signed-in user, within that user's permissions. At sign-in the user chooses full or read-only access.",
  "marketplace.plugin.ramp.app.app-ramp-mcp":
    "Transactions, cards, and bills, over Ramp's MCP server with browser sign-in.",
  "marketplace.plugin.ramp.prompt.prompt-missing-receipts":
    "Which of my card transactions this month are missing receipts?",
  "marketplace.plugin.ramp.prompt.prompt-department-spend":
    "Summarize company card spend by department for last quarter.",
  "marketplace.plugin.ramp.prompt.prompt-bills": "Which bills are due in the next two weeks?",
  "marketplace.plugin.readai.tagline": "Meeting reports and transcripts",
  "marketplace.plugin.readai.description":
    "Read AI lets agents search and read the meeting reports, summaries, transcripts, and action items of the signed-in user. Each user signs in to their own Read AI account through the browser.",
  "marketplace.plugin.readai.app.app-readai-mcp":
    "Meeting reports, transcripts, and action items, over Read AI's MCP server with browser sign-in.",
  "marketplace.plugin.readai.prompt.prompt-yesterday": "Summarize my meetings from yesterday.",
  "marketplace.plugin.readai.prompt.prompt-action-items": "What action items were assigned to me this week?",
  "marketplace.plugin.readai.prompt.prompt-decision":
    "What did we decide about the launch date in the last product sync?",
  "marketplace.plugin.readwise.tagline": "Highlights and saved reading",
  "marketplace.plugin.readwise.description":
    "Readwise lets agents search the highlights of the signed-in user and read the documents saved in Readwise Reader. Each user signs in to their own Readwise account through the browser.",
  "marketplace.plugin.readwise.app.app-readwise-mcp":
    "Highlights and Reader documents, over Readwise's MCP server with browser sign-in.",
  "marketplace.plugin.readwise.prompt.prompt-topic-highlights": "Find my highlights about habit formation.",
  "marketplace.plugin.readwise.prompt.prompt-unread": "What did I save to Reader this week that I have not read yet?",
  "marketplace.plugin.readwise.prompt.prompt-book-summary": "Summarize the highlights from the last book I finished.",
  "marketplace.plugin.refero.tagline": "UI design references",
  "marketplace.plugin.refero.description":
    "Refero lets agents search a library of screens, flows, and styles from real apps and websites for design reference. It needs a Refero Pro subscription.",
  "marketplace.plugin.refero.app.app-refero-mcp":
    "Design reference search, over Refero's MCP server with browser sign-in.",
  "marketplace.plugin.refero.prompt.prompt-onboarding": "Find onboarding screens from fintech apps.",
  "marketplace.plugin.refero.prompt.prompt-pricing": "Show me pricing pages that have a monthly and yearly toggle.",
  "marketplace.plugin.refero.prompt.prompt-empty-states": "Find empty state designs for a task manager.",
  "marketplace.plugin.restream.tagline": "Live streams and recordings",
  "marketplace.plugin.restream.description":
    "Restream lets agents read and manage streaming events, destinations, recordings, clips, and stream analytics in the account of the signed-in user. Each user signs in to their own Restream account through the browser.",
  "marketplace.plugin.restream.app.app-restream-mcp":
    "Events, destinations, recordings, and analytics, over Restream's MCP server with browser sign-in.",
  "marketplace.plugin.restream.prompt.prompt-upcoming": "List my upcoming scheduled streams.",
  "marketplace.plugin.restream.prompt.prompt-viewers":
    "Which of my destinations had the most viewers on my last stream?",
  "marketplace.plugin.restream.prompt.prompt-recordings": "Find the recordings of my streams from last week.",
  "marketplace.plugin.riverside.tagline": "Recordings, clips, and transcripts",
  "marketplace.plugin.riverside.description":
    "Riverside lets agents search recording transcripts, make clips, and edit recordings in the studios of the signed-in user. It needs a Riverside Grow plan or higher.",
  "marketplace.plugin.riverside.app.app-riverside-mcp":
    "Recordings, clips, and transcripts, over Riverside's MCP server with browser sign-in.",
  "marketplace.plugin.riverside.prompt.prompt-find-topic":
    "Find where my guest talked about pricing in last week's episode.",
  "marketplace.plugin.riverside.prompt.prompt-clip-ideas": "Suggest three short clips from my latest recording.",
  "marketplace.plugin.riverside.prompt.prompt-transcript-summary":
    "Summarize the transcript of my most recent recording.",
  "marketplace.plugin.roam.tagline": "Graph notes and pages",
  "marketplace.plugin.roam.description":
    "Roam Research lets agents search, read, and add blocks and pages in the Roam graphs of the signed-in user. Each user signs in to their own Roam account through the browser.",
  "marketplace.plugin.roam.app.app-roam-mcp":
    "Graph search, pages, and blocks, over Roam Research's MCP server with browser sign-in.",
  "marketplace.plugin.roam.prompt.prompt-daily-notes": "What did I write in my daily notes this week?",
  "marketplace.plugin.roam.prompt.prompt-backlinks": "Find all blocks that link to [[Project Atlas]].",
  "marketplace.plugin.roam.prompt.prompt-add-notes": "Add a block with today's meeting notes to my daily page.",
  "marketplace.plugin.runpod.tagline": "GPU pods and serverless",
  "marketplace.plugin.runpod.description":
    "Runpod lets agents list and manage pods, serverless endpoints, templates, and network volumes in the account of the signed-in user. Pods and endpoints that an agent creates use account credit.",
  "marketplace.plugin.runpod.app.app-runpod-mcp":
    "Pods, serverless endpoints, templates, and volumes, over Runpod's MCP server with browser sign-in.",
  "marketplace.plugin.runpod.prompt.prompt-running-pods": "List my running pods and their GPU types.",
  "marketplace.plugin.runpod.prompt.prompt-volumes": "Which network volumes do I have, and in which data centers?",
  "marketplace.plugin.runpod.prompt.prompt-templates": "Show the templates I have created.",
  "marketplace.plugin.runway.tagline": "AI image and video generation",
  "marketplace.plugin.runway.description":
    "Runway lets agents generate images and videos with Runway models in the account of the signed-in user. Each generation uses account credits.",
  "marketplace.plugin.runway.app.app-runway-mcp":
    "Image and video generation, over Runway's MCP server with browser sign-in.",
  "marketplace.plugin.runway.prompt.prompt-product-image":
    "Generate a square product image of a ceramic mug on a wooden table.",
  "marketplace.plugin.runway.prompt.prompt-short-video": "Make a 5-second video of a paper boat in the rain.",
  "marketplace.plugin.runway.prompt.prompt-image-to-video":
    "Turn this image into a short video with a slow camera pan.",
  "marketplace.plugin.ryze.tagline": "Ad campaign analytics",
  "marketplace.plugin.ryze.description":
    "Ryze AI lets agents read and analyze Google Ads and Meta Ads campaign performance in the ad accounts that the signed-in user connects to Ryze AI.",
  "marketplace.plugin.ryze.app.app-ryze-mcp":
    "Google Ads and Meta Ads analytics, over Ryze AI's MCP server with browser sign-in.",
  "marketplace.plugin.ryze.prompt.prompt-cost-per-conversion":
    "Which Google Ads campaigns had the highest cost per conversion last week?",
  "marketplace.plugin.ryze.prompt.prompt-meta-roas": "Compare Meta Ads spend and ROAS for the last 30 days.",
  "marketplace.plugin.ryze.prompt.prompt-low-performers":
    "Which ad sets perform poorly enough that I should review them?",
  "marketplace.plugin.salesloft.tagline": "Sales pipeline and cadences",
  "marketplace.plugin.salesloft.description":
    "Salesloft lets agents read people, accounts, cadences, calls, and deals in the Salesloft workspace of the signed-in user. Each user signs in to their own Salesloft account through the browser.",
  "marketplace.plugin.salesloft.app.app-salesloft-mcp":
    "People, accounts, cadences, calls, and deals, over Salesloft's MCP server with browser sign-in.",
  "marketplace.plugin.salesloft.prompt.prompt-stale-deals": "Which of my deals have had no activity in two weeks?",
  "marketplace.plugin.salesloft.prompt.prompt-call-summary": "Summarize my last call with the Acme account.",
  "marketplace.plugin.salesloft.prompt.prompt-replies": "Which people in my cadences replied this week?",
  "marketplace.plugin.sanity.tagline": "Content queries and documents",
  "marketplace.plugin.sanity.description":
    "Sanity lets agents run GROQ queries, read and edit documents, and search the Sanity docs in the projects of the signed-in user. Each user signs in to their own Sanity account through the browser.",
  "marketplace.plugin.sanity.app.app-sanity-mcp":
    "GROQ queries, documents, and docs search, over Sanity's MCP server with browser sign-in.",
  "marketplace.plugin.sanity.prompt.prompt-recent-posts":
    "List the blog posts published this month in my production dataset.",
  "marketplace.plugin.sanity.prompt.prompt-groq": "Write a GROQ query for all products that have no image.",
  "marketplace.plugin.sanity.prompt.prompt-draft-doc": 'Draft a new article document titled "Spring release notes".',
  "marketplace.plugin.scrapecreators.tagline": "Public social media data",
  "marketplace.plugin.scrapecreators.description":
    "Scrape Creators lets agents read public profiles, posts, and comments from social platforms such as TikTok, Instagram, and YouTube. At sign-in the user enters a Scrape Creators API key in the browser, and each request uses account credits.",
  "marketplace.plugin.scrapecreators.app.app-scrapecreators-mcp":
    "Public social media profiles and posts, over Scrape Creators' MCP server with browser sign-in.",
  "marketplace.plugin.scrapecreators.prompt.prompt-latest-posts":
    "Get the latest 10 posts from the @nasa Instagram account.",
  "marketplace.plugin.scrapecreators.prompt.prompt-followers":
    "Compare the TikTok follower counts of @nike and @adidas.",
  "marketplace.plugin.scrapecreators.prompt.prompt-channel-videos":
    "Summarize the latest videos on the MKBHD YouTube channel.",
  "marketplace.plugin.searchatlas.tagline": "SEO, content, and ads data",
  "marketplace.plugin.searchatlas.description":
    "Search Atlas lets agents read SEO, site audit, content, and PPC data in the Search Atlas account of the signed-in user.",
  "marketplace.plugin.searchatlas.app.app-searchatlas-mcp":
    "SEO, site audit, content, and PPC data, over Search Atlas' MCP server with browser sign-in.",
  "marketplace.plugin.searchatlas.prompt.prompt-lost-rank": "Which keywords for my site lost rank this week?",
  "marketplace.plugin.searchatlas.prompt.prompt-audit": "Summarize the top issues from my latest site audit.",
  "marketplace.plugin.searchatlas.prompt.prompt-outline": "Draft an outline for a blog post about local SEO.",
  "marketplace.plugin.semrush.tagline": "SEO and traffic data",
  "marketplace.plugin.semrush.description":
    "Semrush lets agents read keyword, domain, backlink, and traffic data with the Semrush account of the signed-in user. Requests use the API units of that account.",
  "marketplace.plugin.semrush.app.app-semrush-mcp":
    "Keyword, domain, backlink, and traffic data, over Semrush's MCP server with browser sign-in.",
  "marketplace.plugin.semrush.prompt.prompt-competitors": "Which domains compete with notion.so in organic search?",
  "marketplace.plugin.semrush.prompt.prompt-long-tail":
    "Find long-tail keywords about running shoes that have low difficulty.",
  "marketplace.plugin.semrush.prompt.prompt-backlinks": "Compare the backlink profiles of asana.com and monday.com.",
  "marketplace.plugin.seranking.tagline": "SEO data and site audits",
  "marketplace.plugin.seranking.description":
    "SE Ranking lets agents read keyword, backlink, competitor, and site audit data with the SE Ranking account of the signed-in user.",
  "marketplace.plugin.seranking.app.app-seranking-mcp":
    "Keyword, backlink, competitor, and audit data, over SE Ranking's MCP server with browser sign-in.",
  "marketplace.plugin.seranking.prompt.prompt-rankings": "How did my tracked keywords move this week?",
  "marketplace.plugin.seranking.prompt.prompt-competitor-keywords":
    "Which keywords does my top competitor rank for that I do not?",
  "marketplace.plugin.seranking.prompt.prompt-audit-errors": "List the most serious errors from my latest site audit.",
  "marketplace.plugin.servicem8.tagline": "Field service jobs",
  "marketplace.plugin.servicem8.description":
    "ServiceM8 lets agents look up and update jobs, clients, quotes, and schedules in the ServiceM8 account of the signed-in user.",
  "marketplace.plugin.servicem8.app.app-servicem8-mcp":
    "Jobs, clients, quotes, and scheduling, over ServiceM8's MCP server with browser sign-in.",
  "marketplace.plugin.servicem8.prompt.prompt-tomorrow": "Which jobs are scheduled for tomorrow?",
  "marketplace.plugin.servicem8.prompt.prompt-open-quotes":
    "List the quotes sent this month that are not accepted yet.",
  "marketplace.plugin.servicem8.prompt.prompt-job-note": "Draft a job note for the plumbing repair at 12 King Street.",
  "marketplace.plugin.smartlead.tagline": "Cold email campaigns",
  "marketplace.plugin.smartlead.description":
    "Smartlead lets agents read and manage email campaigns, leads, and sending accounts, and check campaign statistics and deliverability, in the Smartlead account of the signed-in user.",
  "marketplace.plugin.smartlead.app.app-smartlead-mcp":
    "Campaigns, leads, and deliverability, over Smartlead's MCP server with browser sign-in.",
  "marketplace.plugin.smartlead.prompt.prompt-reply-rates": "Which campaigns had the highest reply rate last week?",
  "marketplace.plugin.smartlead.prompt.prompt-warmup": "Which of my email accounts have warmup problems?",
  "marketplace.plugin.smartlead.prompt.prompt-draft-sequence":
    "Draft a three-step follow-up sequence for a new campaign, but do not start it.",
  "marketplace.plugin.snaptrade.tagline": "Brokerage portfolio data",
  "marketplace.plugin.snaptrade.description":
    "SnapTrade lets agents read balances, positions, orders, and account activity from the brokerage accounts that the signed-in user connects to SnapTrade. This server is read-only and cannot place trades.",
  "marketplace.plugin.snaptrade.app.app-snaptrade-mcp":
    "Balances, positions, orders, and activity, over SnapTrade's MCP server with browser sign-in.",
  "marketplace.plugin.snaptrade.prompt.prompt-positions":
    "Summarize my positions across all my connected brokerage accounts.",
  "marketplace.plugin.snaptrade.prompt.prompt-balances": "How much cash is in each of my brokerage accounts?",
  "marketplace.plugin.snaptrade.prompt.prompt-activity": "What dividends did I receive last month?",
  "marketplace.plugin.sonarqube.tagline": "Code quality and security issues",
  "marketplace.plugin.sonarqube.description":
    "SonarQube Cloud lets agents read issues, security hotspots, quality gate status, and metrics for projects in the organizations of the signed-in user. This address is for the EU region of SonarQube Cloud.",
  "marketplace.plugin.sonarqube.app.app-sonarqube-mcp":
    "Issues, security hotspots, and quality gates, over SonarQube Cloud's MCP server with browser sign-in.",
  "marketplace.plugin.sonarqube.prompt.prompt-quality-gate":
    "Did the quality gate pass on the main branch of my project?",
  "marketplace.plugin.sonarqube.prompt.prompt-critical-issues":
    "List the critical issues in my project that are still open.",
  "marketplace.plugin.sonarqube.prompt.prompt-hotspot":
    "Explain the newest security hotspot in my project and suggest a fix.",
  "marketplace.plugin.spacefast.tagline": "Publish pages as Spaces",
  "marketplace.plugin.spacefast.description":
    "Spacefast lets agents publish websites, reports, and dashboards as Spaces, and list and update the Spaces of the signed-in user.",
  "marketplace.plugin.spacefast.app.app-spacefast-mcp":
    "Space publishing and updates, over Spacefast's MCP server with browser sign-in.",
  "marketplace.plugin.spacefast.prompt.prompt-publish-report": "Publish this report as a Space.",
  "marketplace.plugin.spacefast.prompt.prompt-list-spaces": "List my Spaces and when each was last updated.",
  "marketplace.plugin.spacefast.prompt.prompt-bakery-site":
    "Make a one-page website for my bakery and publish it as a Space.",
  "marketplace.plugin.speko.tagline": "Voice AI agents",
  "marketplace.plugin.speko.description":
    "Speko lets agents build and manage voice AI agents, and read their calls, sessions, knowledge bases, and evaluations, in the Speko account of the signed-in user.",
  "marketplace.plugin.speko.app.app-speko-mcp":
    "Voice agents, calls, and knowledge bases, over Speko's MCP server with browser sign-in.",
  "marketplace.plugin.speko.prompt.prompt-list-agents": "List my voice agents and their phone numbers.",
  "marketplace.plugin.speko.prompt.prompt-today-calls": "Summarize the calls my support agent handled today.",
  "marketplace.plugin.speko.prompt.prompt-draft-prompt":
    "Draft a system prompt for a voice agent that books dental appointments.",
  "marketplace.plugin.square.tagline": "Payments, orders, and catalog",
  "marketplace.plugin.square.description":
    "Square lets agents read and manage payments, orders, catalog items, customers, and inventory in the Square account of the signed-in seller.",
  "marketplace.plugin.square.app.app-square-mcp":
    "Payments, orders, catalog, and customers, over Square's MCP server with browser sign-in.",
  "marketplace.plugin.square.prompt.prompt-sales": "What were my total sales yesterday?",
  "marketplace.plugin.square.prompt.prompt-low-stock": "Which catalog items are low in stock?",
  "marketplace.plugin.square.prompt.prompt-regulars": "Which customers visited more than five times this month?",
  "marketplace.plugin.statsig.tagline": "Feature gates and experiments",
  "marketplace.plugin.statsig.description":
    "Statsig lets agents look up feature gates, dynamic configs, experiments, and metrics in a Statsig project, and draft changes that the project's review rules still apply to. Each user signs in to their own Statsig account through the browser.",
  "marketplace.plugin.statsig.app.app-statsig-mcp":
    "Feature gate, experiment, and metric lookup and edits, over Statsig's MCP server with browser sign-in.",
  "marketplace.plugin.statsig.prompt.prompt-stale-gates":
    "Which feature gates have been fully rolled out for more than a month and can be cleaned up?",
  "marketplace.plugin.statsig.prompt.prompt-experiment-results":
    "Summarize the results of the checkout experiment so far.",
  "marketplace.plugin.statsig.prompt.prompt-gate-draft":
    "Draft a new feature gate for the beta search page that targets internal users only.",
  "marketplace.plugin.sunsama.tagline": "Daily planning and tasks",
  "marketplace.plugin.sunsama.description":
    "Sunsama lets agents read the daily plan, create and update tasks and subtasks, and organize them into channels. Each user signs in to their own Sunsama account through the browser.",
  "marketplace.plugin.sunsama.app.app-sunsama-mcp":
    "Daily plan, task, and subtask management, over Sunsama's MCP server with browser sign-in.",
  "marketplace.plugin.sunsama.prompt.prompt-today": "What is on my plan for today, and how much time is planned?",
  "marketplace.plugin.sunsama.prompt.prompt-backlog": "Which tasks in my backlog have no time estimate?",
  "marketplace.plugin.sunsama.prompt.prompt-add-task":
    "Add a task for tomorrow to review the quarterly budget, with a 30 minute estimate.",
  "marketplace.plugin.superhuman.tagline": "Email and calendar",
  "marketplace.plugin.superhuman.description":
    "Superhuman Mail lets agents search the inbox, read threads, draft replies, and look up calendar events in the signed-in Superhuman account. Drafts appear in Superhuman Mail for the user to review.",
  "marketplace.plugin.superhuman.app.app-superhuman-mcp":
    "Inbox search, thread reading, reply drafts, and calendar lookup, over Superhuman's MCP server with browser sign-in.",
  "marketplace.plugin.superhuman.prompt.prompt-inbox-summary":
    "Summarize the unread emails from this morning that need a reply.",
  "marketplace.plugin.superhuman.prompt.prompt-find-thread":
    "Find the latest thread with the design agency about the launch date.",
  "marketplace.plugin.superhuman.prompt.prompt-draft-reply":
    "Draft a reply to Anna that proposes a meeting on Thursday afternoon.",
  "marketplace.plugin.superme.tagline": "Advice from experienced people",
  "marketplace.plugin.superme.description":
    "SuperMe lets agents ask questions to AI profiles that professionals train on their own writing and work, and get answers based on their experience. Each user signs in to their own SuperMe account through the browser.",
  "marketplace.plugin.superme.app.app-superme-mcp":
    "Questions to experts' AI profiles, over SuperMe's MCP server with browser sign-in.",
  "marketplace.plugin.superme.prompt.prompt-pricing-advice":
    "Ask people who have run B2B startups how they set their first prices.",
  "marketplace.plugin.superme.prompt.prompt-hiring":
    "What do experienced engineering managers say about hiring the first platform engineer?",
  "marketplace.plugin.superme.prompt.prompt-fundraise":
    "Find people who have raised a seed round and summarize their advice on investor updates.",
  "marketplace.plugin.supermemory.tagline": "Memory across conversations",
  "marketplace.plugin.supermemory.description":
    "Supermemory lets agents save facts and preferences, and recall them later in other conversations and tools. Each user signs in to their own Supermemory account through the browser.",
  "marketplace.plugin.supermemory.app.app-supermemory-mcp":
    "Memory save and recall, over Supermemory's MCP server with browser sign-in.",
  "marketplace.plugin.supermemory.prompt.prompt-recall": "What do you remember about my preferences for code reviews?",
  "marketplace.plugin.supermemory.prompt.prompt-save":
    "Remember that the staging database moves to the new region next week.",
  "marketplace.plugin.supermemory.prompt.prompt-project": "What did we decide about the onboarding project last month?",
  "marketplace.plugin.svelte.tagline": "Svelte and SvelteKit docs",
  "marketplace.plugin.svelte.description":
    "Svelte gives agents the current Svelte 5 and SvelteKit documentation, checks Svelte components for issues, and makes Playground links. It needs no account and no key.",
  "marketplace.plugin.svelte.app.app-svelte-mcp":
    "Svelte documentation, component checks, and Playground links, over the Svelte MCP server with no sign-in.",
  "marketplace.plugin.svelte.prompt.prompt-runes": "How do I migrate this component from stores to runes?",
  "marketplace.plugin.svelte.prompt.prompt-autofix": "Check this Svelte component for problems and suggest fixes.",
  "marketplace.plugin.svelte.prompt.prompt-load": "How do I load data on the server in a SvelteKit page?",
  "marketplace.plugin.syncro.tagline": "MSP tickets and assets",
  "marketplace.plugin.syncro.description":
    "Syncro lets agents read and update tickets, customers, assets, and invoices in the Syncro PSA and RMM account. Each user signs in to their own Syncro account through the browser.",
  "marketplace.plugin.syncro.app.app-syncro-mcp":
    "Ticket, customer, asset, and invoice access, over Syncro's MCP server with browser sign-in.",
  "marketplace.plugin.syncro.prompt.prompt-open-tickets": "Which open tickets have had no update for three days?",
  "marketplace.plugin.syncro.prompt.prompt-customer-assets":
    "List the assets for the customer Acme Dental and their last check-in.",
  "marketplace.plugin.syncro.prompt.prompt-ticket-note":
    "Draft a note on the printer ticket that summarizes the steps taken so far.",
  "marketplace.plugin.tableau.tagline": "Tableau Cloud analytics",
  "marketplace.plugin.tableau.description":
    "Tableau lets agents find published data sources, query them, and read workbooks, views, and Pulse metrics on Tableau Cloud with the permissions of the signed-in user. Each user signs in to their own Tableau Cloud site through the browser.",
  "marketplace.plugin.tableau.app.app-tableau-mcp":
    "Data source queries, workbook and view lookup, and Pulse metrics, over Tableau's MCP server with browser sign-in.",
  "marketplace.plugin.tableau.prompt.prompt-sales-region":
    "Which region had the highest sales last quarter in the Superstore data source?",
  "marketplace.plugin.tableau.prompt.prompt-find-dashboard":
    "Find the dashboards about customer churn and tell me who owns them.",
  "marketplace.plugin.tableau.prompt.prompt-metric-trend":
    "How did the weekly active users metric change over the last month?",
  "marketplace.plugin.tavily.tagline": "Web search for agents",
  "marketplace.plugin.tavily.description":
    "Tavily lets agents search the web, extract the content of pages, and crawl or map a site. Each user signs in to their own Tavily account through the browser, and searches use that account's credits.",
  "marketplace.plugin.tavily.app.app-tavily-mcp":
    "Web search, page extraction, and site crawling, over Tavily's MCP server with browser sign-in.",
  "marketplace.plugin.tavily.prompt.prompt-news":
    "Search for this week's news about EU AI regulation and summarize it with sources.",
  "marketplace.plugin.tavily.prompt.prompt-extract": "Extract the pricing table from the vendor's pricing page.",
  "marketplace.plugin.tavily.prompt.prompt-site-map":
    "Map the documentation site and list the pages about authentication.",
  "marketplace.plugin.tessie.tagline": "Tesla vehicle data",
  "marketplace.plugin.tessie.description":
    "Tessie lets agents read the state of the user's Tesla vehicles, such as battery, charging, location, and drive history, and send vehicle commands that the account allows. Each user connects with an access token from their own Tessie account. The token can control the vehicles, so give it only to agents that you trust.",
  "marketplace.plugin.tessie.app.app-tessie-mcp":
    "Vehicle state, drive history, and vehicle commands, over Tessie's MCP server with an access token.",
  "marketplace.plugin.tessie.prompt.prompt-battery": "What is my car's battery level and range right now?",
  "marketplace.plugin.tessie.prompt.prompt-drives":
    "Summarize my drives from last week, with distance and energy used.",
  "marketplace.plugin.tessie.prompt.prompt-charging": "How much did I charge at home this month?",
  "marketplace.plugin.tinyfish.tagline": "Web search and browsing",
  "marketplace.plugin.tinyfish.description":
    "TinyFish lets agents search the web, fetch pages, and run browser agents that navigate sites and extract data. Each user signs in to their own TinyFish account through the browser, and browser and agent runs use that account's credits.",
  "marketplace.plugin.tinyfish.app.app-tinyfish-mcp":
    "Web search, page fetch, and browser agents, over TinyFish's MCP server with browser sign-in.",
  "marketplace.plugin.tinyfish.prompt.prompt-compare-prices":
    "Compare the listed prices for this laptop model on three retail sites.",
  "marketplace.plugin.tinyfish.prompt.prompt-extract-list":
    "Collect the names and dates of upcoming events from this conference site.",
  "marketplace.plugin.tinyfish.prompt.prompt-search": "Search for recent reviews of standing desks and summarize them.",
  "marketplace.plugin.tradingview.tagline": "Market data and analytics",
  "marketplace.plugin.tradingview.description":
    "TradingView lets agents read market data and analytics for symbols, such as prices and technical indicators, with the signed-in TradingView account. It does not place trades.",
  "marketplace.plugin.tradingview.app.app-tradingview-mcp":
    "Market data and technical analysis, over TradingView's MCP server with browser sign-in.",
  "marketplace.plugin.tradingview.prompt.prompt-symbol-overview":
    "Give me an overview of AAPL's price action over the last month.",
  "marketplace.plugin.tradingview.prompt.prompt-indicators":
    "What do the RSI and moving averages show for BTCUSD on the daily chart?",
  "marketplace.plugin.tradingview.prompt.prompt-compare":
    "Compare the year-to-date performance of the S&P 500 and the Nasdaq 100.",
  "marketplace.plugin.transcriptapi.tagline": "YouTube transcripts",
  "marketplace.plugin.transcriptapi.description":
    "TranscriptAPI lets agents get the transcripts of YouTube videos and search YouTube videos and channels. Each user signs in to their own TranscriptAPI account through the browser, and requests use that account's credits.",
  "marketplace.plugin.transcriptapi.app.app-transcriptapi-mcp":
    "YouTube transcripts and video search, over TranscriptAPI's MCP server with browser sign-in.",
  "marketplace.plugin.transcriptapi.prompt.prompt-summarize-video":
    "Get the transcript of this YouTube video and summarize the main points.",
  "marketplace.plugin.transcriptapi.prompt.prompt-quotes":
    "Find what the speaker says about pricing in this talk, with timestamps.",
  "marketplace.plugin.transcriptapi.prompt.prompt-channel-videos":
    "List the latest videos from this channel and their topics.",
  "marketplace.plugin.truthifi.tagline": "Investment account insights",
  "marketplace.plugin.truthifi.description":
    "Truthifi lets agents read the user's linked investment accounts, holdings, fees, and performance. Access is read-only, and each user signs in to their own Truthifi account through the browser.",
  "marketplace.plugin.truthifi.app.app-truthifi-mcp":
    "Read-only investment account data, over Truthifi's MCP server with browser sign-in.",
  "marketplace.plugin.truthifi.prompt.prompt-allocation": "What is my current asset allocation across all accounts?",
  "marketplace.plugin.truthifi.prompt.prompt-fees": "Which of my funds have the highest fees?",
  "marketplace.plugin.truthifi.prompt.prompt-performance":
    "How did my portfolio perform this year compared with last year?",
  "marketplace.plugin.turso.tagline": "Turso Cloud databases",
  "marketplace.plugin.turso.description":
    "Turso lets agents list and manage databases in a Turso Cloud account and run SQL against them. Each user signs in to their own Turso account through the browser.",
  "marketplace.plugin.turso.app.app-turso-mcp":
    "Database management and SQL queries, over Turso's MCP server with browser sign-in.",
  "marketplace.plugin.turso.prompt.prompt-list-dbs": "List my Turso databases and the regions they run in.",
  "marketplace.plugin.turso.prompt.prompt-schema": "Show the schema of the tables in the app database.",
  "marketplace.plugin.turso.prompt.prompt-query":
    "How many users signed up in the last seven days, from the users table?",
  "marketplace.plugin.twilio-docs.tagline": "Twilio API documentation",
  "marketplace.plugin.twilio-docs.description":
    "Twilio Docs lets agents search the Twilio documentation and read full parameter schemas for Twilio API operations, such as Messaging, Voice, and Verify. It needs no account and no key.",
  "marketplace.plugin.twilio-docs.app.app-twilio-docs-mcp":
    "Twilio documentation and API schema lookup, over the Twilio MCP server with no sign-in.",
  "marketplace.plugin.twilio-docs.prompt.prompt-send-sms":
    "What parameters does the Twilio API need to send an SMS with a status callback?",
  "marketplace.plugin.twilio-docs.prompt.prompt-verify":
    "How do I start and check a phone verification with Twilio Verify?",
  "marketplace.plugin.twilio-docs.prompt.prompt-a2p": "What do I need to register for A2P 10DLC messaging in the US?",
  "marketplace.plugin.typeform.tagline": "Forms and responses",
  "marketplace.plugin.typeform.description":
    "Typeform lets agents create and edit forms, and read and analyze form responses in the signed-in account. Each user signs in to their own Typeform account through the browser.",
  "marketplace.plugin.typeform.app.app-typeform-mcp":
    "Form creation and response analysis, over Typeform's MCP server with browser sign-in.",
  "marketplace.plugin.typeform.prompt.prompt-summarize-responses":
    "Summarize the responses to the customer feedback form from this month.",
  "marketplace.plugin.typeform.prompt.prompt-draft-form": "Draft a five-question event registration form.",
  "marketplace.plugin.typeform.prompt.prompt-low-scores":
    "Which respondents gave a score below 6, and what did they say?",
  "marketplace.plugin.typefully.tagline": "Social post drafts",
  "marketplace.plugin.typefully.description":
    "Typefully lets agents write and edit drafts, manage the posting queue, and schedule posts for the signed-in user's social accounts. Each user signs in to their own Typefully account through the browser.",
  "marketplace.plugin.typefully.app.app-typefully-mcp":
    "Draft writing, queue management, and scheduling, over Typefully's MCP server with browser sign-in.",
  "marketplace.plugin.typefully.prompt.prompt-thread-draft":
    "Draft a thread about what we shipped this week from these release notes.",
  "marketplace.plugin.typefully.prompt.prompt-queue": "What posts are in my queue for the next seven days?",
  "marketplace.plugin.typefully.prompt.prompt-rewrite": "Rewrite my latest draft to be shorter and clearer.",
  "marketplace.plugin.ubersuggest.tagline": "SEO keyword research",
  "marketplace.plugin.ubersuggest.description":
    "Ubersuggest lets agents read keyword ideas, search volume, domain traffic, backlinks, and site audit data. Access is read-only, and each user signs in to their own Ubersuggest account through the browser.",
  "marketplace.plugin.ubersuggest.app.app-ubersuggest-mcp":
    "Keyword, traffic, backlink, and site audit data, over NP Digital's MCP server with browser sign-in.",
  "marketplace.plugin.ubersuggest.prompt.prompt-keywords":
    "Find keyword ideas for project management software with their search volume.",
  "marketplace.plugin.ubersuggest.prompt.prompt-competitor":
    "What are the top pages of a competitor's domain by estimated traffic?",
  "marketplace.plugin.ubersuggest.prompt.prompt-backlinks":
    "Summarize the backlinks of my site and the strongest referring domains.",
  "marketplace.plugin.upwork.tagline": "Freelance jobs and talent",
  "marketplace.plugin.upwork.description":
    "Upwork lets agents search jobs and freelancers, draft job posts, and review proposals and contracts in the signed-in Upwork account. Each user signs in to their own Upwork account through the browser.",
  "marketplace.plugin.upwork.app.app-upwork-mcp":
    "Job and talent search, job post drafts, and proposal review, over Upwork's MCP server with browser sign-in.",
  "marketplace.plugin.upwork.prompt.prompt-find-talent":
    "Find freelance React developers with strong reviews and a rate under $80 per hour.",
  "marketplace.plugin.upwork.prompt.prompt-draft-job": "Draft a job post for a two-week logo design project.",
  "marketplace.plugin.upwork.prompt.prompt-proposals": "Summarize the proposals on my data entry job and rank them.",
  "marketplace.plugin.videogen.tagline": "AI video creation",
  "marketplace.plugin.videogen.description":
    "VideoGen lets agents create videos, images, voiceovers, and music from a script or prompt in the signed-in VideoGen account. Each user signs in to their own VideoGen account through the browser.",
  "marketplace.plugin.videogen.app.app-videogen-mcp":
    "Video, image, and voiceover generation, over VideoGen's MCP server with browser sign-in.",
  "marketplace.plugin.videogen.prompt.prompt-explainer":
    "Make a 60-second explainer video from this product description.",
  "marketplace.plugin.videogen.prompt.prompt-voiceover": "Create a voiceover for this script in a calm, clear voice.",
  "marketplace.plugin.videogen.prompt.prompt-social-clip":
    "Turn this blog post into a short vertical video for social media.",
  "marketplace.plugin.vidiq.tagline": "YouTube research and analytics",
  "marketplace.plugin.vidiq.description":
    "vidIQ lets agents read YouTube channel and video statistics, keyword data, and trends. Access is read-only, and each user signs in to their own vidIQ account through the browser.",
  "marketplace.plugin.vidiq.app.app-vidiq-mcp":
    "YouTube channel analytics and keyword research, over vidIQ's MCP server with browser sign-in.",
  "marketplace.plugin.vidiq.prompt.prompt-top-videos": "Which of my videos got the most views in the last 90 days?",
  "marketplace.plugin.vidiq.prompt.prompt-keywords":
    "Find keyword ideas for a video about home espresso with their competition.",
  "marketplace.plugin.vidiq.prompt.prompt-competitors": "Compare my channel's growth with two similar channels.",
  "marketplace.plugin.webflow.tagline": "Sites and CMS content",
  "marketplace.plugin.webflow.description":
    "Webflow lets agents read and update sites, pages, and CMS collections in the Webflow workspaces the signed-in user authorizes. Each user signs in to their own Webflow account through the browser.",
  "marketplace.plugin.webflow.app.app-webflow-mcp":
    "Site, page, and CMS management, over Webflow's MCP server with browser sign-in.",
  "marketplace.plugin.webflow.prompt.prompt-cms-items":
    "List the draft items in the blog collection and when they were last edited.",
  "marketplace.plugin.webflow.prompt.prompt-seo-check": "Which pages on my site have no meta description?",
  "marketplace.plugin.webflow.prompt.prompt-draft-post": "Create a draft blog post in the CMS from these notes.",
  "marketplace.plugin.wellnessproject.tagline": "Fitness and health data",
  "marketplace.plugin.wellnessproject.description":
    "Wellness Project lets agents read and log workouts, nutrition, sleep, body metrics, and wearable data in the signed-in account. Each user signs in to their own Wellness Project account through the browser.",
  "marketplace.plugin.wellnessproject.app.app-wellnessproject-mcp":
    "Workout, nutrition, sleep, and wearable data, over Wellness Project's MCP server with browser sign-in.",
  "marketplace.plugin.wellnessproject.prompt.prompt-training-week":
    "Summarize my training volume this week compared with last week.",
  "marketplace.plugin.wellnessproject.prompt.prompt-sleep-trend": "How has my sleep changed over the last month?",
  "marketplace.plugin.wellnessproject.prompt.prompt-log-workout": "Log today's workout: 5 sets of 5 squats at 100 kg.",
  "marketplace.plugin.whop.tagline": "Digital products and memberships",
  "marketplace.plugin.whop.description":
    "Whop lets agents read and change live data in the signed-in Whop account, such as products, memberships, and payments, and search the Whop developer documentation. Each user signs in to their own Whop account through the browser.",
  "marketplace.plugin.whop.app.app-whop-mcp":
    "Live Whop data and documentation search, over Whop's MCP server with browser sign-in.",
  "marketplace.plugin.whop.prompt.prompt-members": "How many active memberships does each of my products have?",
  "marketplace.plugin.whop.prompt.prompt-revenue": "Summarize payments from the last 30 days by product.",
  "marketplace.plugin.whop.prompt.prompt-api-docs": "How do I verify a Whop webhook in my app? Check the docs.",
  "marketplace.plugin.windsor.tagline": "Marketing data from many sources",
  "marketplace.plugin.windsor.description":
    "Windsor.ai lets agents query marketing and analytics data from the sources connected to the user's Windsor.ai account, such as Google Ads, Meta Ads, GA4, and HubSpot. Each user signs in to their own Windsor.ai account through the browser.",
  "marketplace.plugin.windsor.app.app-windsor-mcp":
    "Marketing and analytics data queries, over Windsor.ai's MCP server with browser sign-in.",
  "marketplace.plugin.windsor.prompt.prompt-ad-spend":
    "Compare ad spend and conversions across Google Ads and Meta Ads last month.",
  "marketplace.plugin.windsor.prompt.prompt-campaigns":
    "Which campaigns had the highest cost per acquisition this quarter?",
  "marketplace.plugin.windsor.prompt.prompt-traffic": "Summarize GA4 sessions by channel for the last 30 days.",
  "marketplace.plugin.withings.tagline": "Health measurements",
  "marketplace.plugin.withings.description":
    "Withings lets agents read the user's weight, body composition, blood pressure, sleep, and activity data, and log measurements after the user approves. It needs an active Withings+ membership, and each user signs in to their own Withings account through the browser.",
  "marketplace.plugin.withings.app.app-withings-mcp":
    "Weight, blood pressure, sleep, and activity data, over Withings's MCP server with browser sign-in.",
  "marketplace.plugin.withings.prompt.prompt-weight-trend": "How has my weight changed over the last three months?",
  "marketplace.plugin.withings.prompt.prompt-blood-pressure":
    "Summarize my blood pressure readings from the last month for my doctor.",
  "marketplace.plugin.withings.prompt.prompt-sleep-steps":
    "Did I sleep better on days when I walked more than 8,000 steps?",
  "marketplace.plugin.wix.tagline": "Wix sites and developer docs",
  "marketplace.plugin.wix.description":
    "Wix lets agents search the Wix developer documentation, list the sites in the signed-in account, and call Wix APIs on a selected site. Each user signs in to their own Wix account through the browser.",
  "marketplace.plugin.wix.app.app-wix-mcp":
    "Wix documentation search, site lookup, and site API calls, over Wix's MCP server with browser sign-in.",
  "marketplace.plugin.wix.prompt.prompt-list-sites":
    "List the sites in my Wix account and when each one was last published.",
  "marketplace.plugin.wix.prompt.prompt-api-docs":
    "How do I query store products with the Wix REST API? Show an example request.",
  "marketplace.plugin.wix.prompt.prompt-bookings":
    "Which Bookings services does my site offer, and what does each one cost?",
  "marketplace.plugin.wordpress.tagline": "WordPress.com sites and posts",
  "marketplace.plugin.wordpress.description":
    "WordPress.com lets agents read posts, pages, comments, and site settings, and draft content on the sites of the signed-in account. Each user signs in to their own WordPress.com account through the browser and chooses full or read-only access.",
  "marketplace.plugin.wordpress.app.app-wordpress-mcp":
    "Site, post, and comment access, over WordPress.com's MCP server with browser sign-in.",
  "marketplace.plugin.wordpress.prompt.prompt-recent-posts": "List my ten most recent posts and their publish status.",
  "marketplace.plugin.wordpress.prompt.prompt-comments": "Which comments on my site are waiting for moderation?",
  "marketplace.plugin.wordpress.prompt.prompt-draft-post":
    "Draft a post about our spring opening hours, but do not publish it.",
  "marketplace.plugin.workable.tagline": "Hiring pipeline and HR",
  "marketplace.plugin.workable.description":
    "Workable lets agents look up jobs, candidates, and pipeline stages, and read employee and time-off records in the signed-in account. The signed-in user's Workable permissions limit what the agent can see and do.",
  "marketplace.plugin.workable.app.app-workable-mcp":
    "Job, candidate, and HR record access, over Workable's MCP server with browser sign-in.",
  "marketplace.plugin.workable.prompt.prompt-open-jobs":
    "List our open jobs and how many candidates are in each stage.",
  "marketplace.plugin.workable.prompt.prompt-candidate-summary":
    "Summarize the candidates in the interview stage for the backend engineer job.",
  "marketplace.plugin.workable.prompt.prompt-time-off": "Who on the team is on time off next week?",
  "marketplace.plugin.workos.tagline": "Auth and SSO administration",
  "marketplace.plugin.workos.description":
    "WorkOS lets agents manage organizations, users, SSO connections, and directories, and review recent sign-in activity in the signed-in WorkOS workspace. The agent acts with the user's own dashboard role and uses the sandbox environment by default.",
  "marketplace.plugin.workos.app.app-workos-mcp":
    "Organization, user, SSO, and directory management, over WorkOS's MCP server with browser sign-in.",
  "marketplace.plugin.workos.prompt.prompt-draft-sso":
    "Which SSO connections are still in draft, and for which organizations?",
  "marketplace.plugin.workos.prompt.prompt-directory-sync": "Which directories have not synced in the last week?",
  "marketplace.plugin.workos.prompt.prompt-sign-in-activity":
    "Show suspicious sign-in attempts from the last 24 hours.",
  "marketplace.plugin.wpvibe.tagline": "Self-hosted WordPress management",
  "marketplace.plugin.wpvibe.description":
    "WPVibe lets agents read and edit posts, media, SEO fields, WooCommerce data, and theme files on a self-hosted WordPress site that runs the WPVibe plugin. Each user signs in to their WPVibe account through the browser and authorizes their site.",
  "marketplace.plugin.wpvibe.app.app-wpvibe-mcp":
    "WordPress content, media, and store access, over WPVibe's MCP server with browser sign-in.",
  "marketplace.plugin.wpvibe.prompt.prompt-seo-audit": "Which published posts have no meta description?",
  "marketplace.plugin.wpvibe.prompt.prompt-draft-page": "Draft an About page from these notes and save it as a draft.",
  "marketplace.plugin.wpvibe.prompt.prompt-low-stock": "List WooCommerce products with fewer than five items in stock.",
  "marketplace.plugin.ynab.tagline": "Budget and spending review",
  "marketplace.plugin.ynab.description":
    "YNAB lets agents read the budgets, categories, accounts, and transactions of the signed-in account, so they can answer questions about spending and plans. Each user signs in to their own YNAB account through the browser.",
  "marketplace.plugin.ynab.app.app-ynab-mcp":
    "Budget, category, and transaction lookup, over YNAB's MCP server with browser sign-in.",
  "marketplace.plugin.ynab.prompt.prompt-overspent": "Which categories are overspent this month?",
  "marketplace.plugin.ynab.prompt.prompt-dining":
    "How much did I spend on dining out in each of the last three months?",
  "marketplace.plugin.ynab.prompt.prompt-uncategorized":
    "List transactions from the last two weeks that have no category.",
  "marketplace.plugin.you.tagline": "Web search and research",
  "marketplace.plugin.you.description":
    "You.com lets agents search the web, read page contents, and run multi-step research with cited sources. Each user signs in to their own You.com account through the browser.",
  "marketplace.plugin.you.app.app-you-mcp":
    "Web search, page contents, and research, over You.com's MCP server with browser sign-in.",
  "marketplace.plugin.you.prompt.prompt-news": "What changed in EU AI regulation this month? Cite the sources.",
  "marketplace.plugin.you.prompt.prompt-compare":
    "Compare the current pricing of the three largest managed Postgres providers.",
  "marketplace.plugin.you.prompt.prompt-read-page": "Read this article and summarize its main claims.",
  "marketplace.plugin.zapier.tagline": "Actions across connected apps",
  "marketplace.plugin.zapier.description":
    "Zapier lets agents run actions in the apps that the signed-in user connected in Zapier, such as finding a spreadsheet row or drafting an email. Each user signs in to their own Zapier account through the browser and picks the actions the agent can use.",
  "marketplace.plugin.zapier.app.app-zapier-mcp":
    "Actions in connected apps, over Zapier's MCP server with browser sign-in.",
  "marketplace.plugin.zapier.prompt.prompt-list-actions": "Which Zapier actions can you use for me right now?",
  "marketplace.plugin.zapier.prompt.prompt-find-row": "Find the row for order 1042 in my orders spreadsheet.",
  "marketplace.plugin.zapier.prompt.prompt-draft-email":
    "Draft a Gmail reply to the latest message from the design team, but do not send it.",
  "marketplace.plugin.zoominfo.tagline": "B2B company and contact data",
  "marketplace.plugin.zoominfo.description":
    "ZoomInfo lets agents look up companies and contacts, enrich account records, and find buying signals in ZoomInfo data. Each user signs in to their own ZoomInfo account through the browser, and the account's plan and entitlements limit the data.",
  "marketplace.plugin.zoominfo.app.app-zoominfo-mcp":
    "Company and contact search and enrichment, over ZoomInfo's MCP server with browser sign-in.",
  "marketplace.plugin.zoominfo.prompt.prompt-company-profile":
    "Give me a profile of Acme Robotics: size, industry, and recent funding.",
  "marketplace.plugin.zoominfo.prompt.prompt-find-contacts":
    "Find the heads of IT at logistics companies in Poland with more than 500 employees.",
  "marketplace.plugin.zoominfo.prompt.prompt-intent": "Which accounts on my list show intent for data warehouse tools?",
});
