import type { AppTextKey } from "./index";

export interface PluginTextKeys {
  tagline: AppTextKey;
  description: AppTextKey;
  apps: Readonly<Record<string, AppTextKey>>;
  prompts: Readonly<Record<string, AppTextKey>>;
}

export const MARKETPLACE_PLUGIN_TEXT_KEYS = {
  aave: {
    tagline: "marketplace.plugin.aave.tagline",
    description: "marketplace.plugin.aave.description",
    apps: {
      "app-aave-mcp": "marketplace.plugin.aave.app",
    },
    prompts: {
      "prompt-stablecoin-yield": "marketplace.plugin.aave.prompt.stablecoinYield",
      "prompt-usdc-rates": "marketplace.plugin.aave.prompt.usdcRates",
      "prompt-health-factor": "marketplace.plugin.aave.prompt.healthFactor",
    },
  },
  canva: {
    tagline: "marketplace.plugin.canva.tagline",
    description: "marketplace.plugin.canva.description",
    apps: {
      "app-canva-mcp": "marketplace.plugin.canva.app",
    },
    prompts: {
      "prompt-recent-design": "marketplace.plugin.canva.prompt.recentDesign",
      "prompt-social-resize": "marketplace.plugin.canva.prompt.socialResize",
      "prompt-deck-from-notes": "marketplace.plugin.canva.prompt.deckFromNotes",
    },
  },
  linear: {
    tagline: "marketplace.plugin.linear.tagline",
    description: "marketplace.plugin.linear.description",
    apps: {
      "app-linear-mcp": "marketplace.plugin.linear.app",
    },
    prompts: {
      "prompt-my-week": "marketplace.plugin.linear.prompt.myWeek",
      "prompt-backlog": "marketplace.plugin.linear.prompt.backlog",
      "prompt-new-issue": "marketplace.plugin.linear.prompt.newIssue",
    },
  },
  notion: {
    tagline: "marketplace.plugin.notion.tagline",
    description: "marketplace.plugin.notion.description",
    apps: {
      "app-notion-mcp": "marketplace.plugin.notion.app",
    },
    prompts: {
      "prompt-find-spec": "marketplace.plugin.notion.prompt.findSpec",
      "prompt-meeting-notes": "marketplace.plugin.notion.prompt.meetingNotes",
      "prompt-update-doc": "marketplace.plugin.notion.prompt.updateDoc",
    },
  },
  cobrain: {
    tagline: "marketplace.plugin.cobrain.tagline",
    description: "marketplace.plugin.cobrain.description",
    apps: {
      "app-cobrain-mcp": "marketplace.plugin.cobrain.app",
    },
    prompts: {
      "prompt-start-session": "marketplace.plugin.cobrain.prompt.startSession",
      "prompt-search-decision": "marketplace.plugin.cobrain.prompt.searchDecision",
      "prompt-save-note": "marketplace.plugin.cobrain.prompt.saveNote",
    },
  },
  honcho: {
    tagline: "marketplace.plugin.honcho.tagline",
    description: "marketplace.plugin.honcho.description",
    apps: {
      "app-honcho-mcp": "marketplace.plugin.honcho.app",
    },
    prompts: {
      "prompt-recall": "marketplace.plugin.honcho.prompt.recall",
      "prompt-save": "marketplace.plugin.honcho.prompt.save",
      "prompt-preferences": "marketplace.plugin.honcho.prompt.preferences",
    },
  },
  hindsight: {
    tagline: "marketplace.plugin.hindsight.tagline",
    description: "marketplace.plugin.hindsight.description",
    apps: {
      "app-hindsight-mcp": "marketplace.plugin.hindsight.app",
    },
    prompts: {
      "prompt-recall": "marketplace.plugin.hindsight.prompt.recall",
      "prompt-retain": "marketplace.plugin.hindsight.prompt.retain",
      "prompt-reflect": "marketplace.plugin.hindsight.prompt.reflect",
    },
  },
  figma: {
    tagline: "marketplace.plugin.figma.tagline",
    description: "marketplace.plugin.figma.description",
    apps: {
      "app-figma-mcp": "marketplace.plugin.figma.app",
    },
    prompts: {
      "prompt-handoff": "marketplace.plugin.figma.prompt.handoff",
      "prompt-audit": "marketplace.plugin.figma.prompt.audit",
      "prompt-assets": "marketplace.plugin.figma.prompt.assets",
    },
  },
  paper: {
    tagline: "marketplace.plugin.paper.tagline",
    description: "marketplace.plugin.paper.description",
    apps: {
      "app-paper-mcp": "marketplace.plugin.paper.app",
    },
    prompts: {
      "prompt-implement": "marketplace.plugin.paper.prompt.implement",
      "prompt-code-to-design": "marketplace.plugin.paper.prompt.codeToDesign",
      "prompt-tokens": "marketplace.plugin.paper.prompt.tokens",
    },
  },
  higgsfield: {
    tagline: "marketplace.plugin.higgsfield.tagline",
    description: "marketplace.plugin.higgsfield.description",
    apps: {
      "app-higgsfield-mcp": "marketplace.plugin.higgsfield.app",
    },
    prompts: {
      "prompt-credits": "marketplace.plugin.higgsfield.prompt.credits",
      "prompt-product-shot": "marketplace.plugin.higgsfield.prompt.productShot",
      "prompt-clip": "marketplace.plugin.higgsfield.prompt.clip",
    },
  },
  sunra: {
    tagline: "marketplace.plugin.sunra.tagline",
    description: "marketplace.plugin.sunra.description",
    apps: {
      "app-sunra-mcp": "marketplace.plugin.sunra.app",
    },
    prompts: {
      "prompt-balance": "marketplace.plugin.sunra.prompt.balance",
      "prompt-poster": "marketplace.plugin.sunra.prompt.poster",
      "prompt-clip": "marketplace.plugin.sunra.prompt.clip",
    },
  },
  elevenlabs: {
    tagline: "marketplace.plugin.elevenlabs.tagline",
    description: "marketplace.plugin.elevenlabs.description",
    apps: {
      "app-elevenlabs-mcp": "marketplace.plugin.elevenlabs.app",
    },
    prompts: {
      "prompt-speech": "marketplace.plugin.elevenlabs.prompt.speech",
      "prompt-agents": "marketplace.plugin.elevenlabs.prompt.agents",
      "prompt-conversations": "marketplace.plugin.elevenlabs.prompt.conversations",
    },
  },
  "apple-apps": {
    tagline: "marketplace.plugin.appleApps.tagline",
    description: "marketplace.plugin.appleApps.description",
    apps: {
      "app-apple-apps-mcp": "marketplace.plugin.appleApps.app",
    },
    prompts: {
      "prompt-unread": "marketplace.plugin.appleApps.prompt.unread",
      "prompt-today": "marketplace.plugin.appleApps.prompt.today",
      "prompt-schedule": "marketplace.plugin.appleApps.prompt.schedule",
    },
  },
  sentry: {
    tagline: "marketplace.plugin.sentry.tagline",
    description: "marketplace.plugin.sentry.description",
    apps: {
      "app-sentry-mcp": "marketplace.plugin.sentry.app",
    },
    prompts: {
      "prompt-new-errors": "marketplace.plugin.sentry.prompt.newErrors",
      "prompt-top-crash": "marketplace.plugin.sentry.prompt.topCrash",
      "prompt-release-health": "marketplace.plugin.sentry.prompt.releaseHealth",
    },
  },
  gitlab: {
    tagline: "marketplace.plugin.gitlab.tagline",
    description: "marketplace.plugin.gitlab.description",
    apps: {
      "app-gitlab-mcp": "marketplace.plugin.gitlab.app",
    },
    prompts: {
      "prompt-review-queue": "marketplace.plugin.gitlab.prompt.reviewQueue",
      "prompt-failed-pipeline": "marketplace.plugin.gitlab.prompt.failedPipeline",
      "prompt-new-issue": "marketplace.plugin.gitlab.prompt.newIssue",
    },
  },
  vercel: {
    tagline: "marketplace.plugin.vercel.tagline",
    description: "marketplace.plugin.vercel.description",
    apps: {
      "app-vercel-mcp": "marketplace.plugin.vercel.app",
    },
    prompts: {
      "prompt-failed-build": "marketplace.plugin.vercel.prompt.failedBuild",
      "prompt-recent-deployments": "marketplace.plugin.vercel.prompt.recentDeployments",
      "prompt-runtime-errors": "marketplace.plugin.vercel.prompt.runtimeErrors",
    },
  },
  cloudflare: {
    tagline: "marketplace.plugin.cloudflare.tagline",
    description: "marketplace.plugin.cloudflare.description",
    apps: {
      "app-cloudflare-mcp": "marketplace.plugin.cloudflare.app",
    },
    prompts: {
      "prompt-workers": "marketplace.plugin.cloudflare.prompt.workers",
      "prompt-errors": "marketplace.plugin.cloudflare.prompt.errors",
      "prompt-dns": "marketplace.plugin.cloudflare.prompt.dns",
    },
  },
  supabase: {
    tagline: "marketplace.plugin.supabase.tagline",
    description: "marketplace.plugin.supabase.description",
    apps: {
      "app-supabase-mcp": "marketplace.plugin.supabase.app",
    },
    prompts: {
      "prompt-projects": "marketplace.plugin.supabase.prompt.projects",
      "prompt-tables": "marketplace.plugin.supabase.prompt.tables",
      "prompt-errors": "marketplace.plugin.supabase.prompt.errors",
    },
  },
  context7: {
    tagline: "marketplace.plugin.context7.tagline",
    description: "marketplace.plugin.context7.description",
    apps: {
      "app-context7-mcp": "marketplace.plugin.context7.app",
    },
    prompts: {
      "prompt-api-check": "marketplace.plugin.context7.prompt.apiCheck",
      "prompt-migrate": "marketplace.plugin.context7.prompt.migrate",
      "prompt-example": "marketplace.plugin.context7.prompt.example",
    },
  },
  stripe: {
    tagline: "marketplace.plugin.stripe.tagline",
    description: "marketplace.plugin.stripe.description",
    apps: {
      "app-stripe-mcp": "marketplace.plugin.stripe.app",
    },
    prompts: {
      "prompt-payment": "marketplace.plugin.stripe.prompt.payment",
      "prompt-customer": "marketplace.plugin.stripe.prompt.customer",
      "prompt-link": "marketplace.plugin.stripe.prompt.link",
    },
  },
  revenuecat: {
    tagline: "marketplace.plugin.revenuecat.tagline",
    description: "marketplace.plugin.revenuecat.description",
    apps: {
      "app-revenuecat-mcp": "marketplace.plugin.revenuecat.app",
    },
    prompts: {
      "prompt-offerings": "marketplace.plugin.revenuecat.prompt.offerings",
      "prompt-revenue": "marketplace.plugin.revenuecat.prompt.revenue",
      "prompt-customer": "marketplace.plugin.revenuecat.prompt.customer",
    },
  },
  posthog: {
    tagline: "marketplace.plugin.posthog.tagline",
    description: "marketplace.plugin.posthog.description",
    apps: {
      "app-posthog-mcp": "marketplace.plugin.posthog.app",
    },
    prompts: {
      "prompt-funnel": "marketplace.plugin.posthog.prompt.funnel",
      "prompt-flag": "marketplace.plugin.posthog.prompt.flag",
      "prompt-release": "marketplace.plugin.posthog.prompt.release",
    },
  },
  airtable: {
    tagline: "marketplace.plugin.airtable.tagline",
    description: "marketplace.plugin.airtable.description",
    apps: {
      "app-airtable-mcp": "marketplace.plugin.airtable.app",
    },
    prompts: {
      "prompt-bases": "marketplace.plugin.airtable.prompt.bases",
      "prompt-records": "marketplace.plugin.airtable.prompt.records",
      "prompt-update": "marketplace.plugin.airtable.prompt.update",
    },
  },
  firecrawl: {
    tagline: "marketplace.plugin.firecrawl.tagline",
    description: "marketplace.plugin.firecrawl.description",
    apps: {
      "app-firecrawl-mcp": "marketplace.plugin.firecrawl.app",
    },
    prompts: {
      "prompt-scrape": "marketplace.plugin.firecrawl.prompt.scrape",
      "prompt-research": "marketplace.plugin.firecrawl.prompt.research",
      "prompt-monitor": "marketplace.plugin.firecrawl.prompt.monitor",
    },
  },
  "brave-search": {
    tagline: "marketplace.plugin.braveSearch.tagline",
    description: "marketplace.plugin.braveSearch.description",
    apps: {
      "app-brave-search-mcp": "marketplace.plugin.braveSearch.app",
    },
    prompts: {
      "prompt-search": "marketplace.plugin.braveSearch.prompt.search",
      "prompt-news": "marketplace.plugin.braveSearch.prompt.news",
      "prompt-compare": "marketplace.plugin.braveSearch.prompt.compare",
    },
  },
  obsidian: {
    tagline: "marketplace.plugin.obsidian.tagline",
    description: "marketplace.plugin.obsidian.description",
    apps: {
      "app-obsidian-mcp": "marketplace.plugin.obsidian.app",
    },
    prompts: {
      "prompt-recall": "marketplace.plugin.obsidian.prompt.recall",
      "prompt-save": "marketplace.plugin.obsidian.prompt.save",
      "prompt-log": "marketplace.plugin.obsidian.prompt.log",
    },
  },
  resend: {
    tagline: "marketplace.plugin.resend.tagline",
    description: "marketplace.plugin.resend.description",
    apps: {
      "app-resend-mcp": "marketplace.plugin.resend.app",
    },
    prompts: {
      "prompt-send": "marketplace.plugin.resend.prompt.send",
      "prompt-status": "marketplace.plugin.resend.prompt.status",
      "prompt-template": "marketplace.plugin.resend.prompt.template",
    },
  },
  omnisend: {
    tagline: "marketplace.plugin.omnisend.tagline",
    description: "marketplace.plugin.omnisend.description",
    apps: {
      "app-omnisend-mcp": "marketplace.plugin.omnisend.app",
    },
    prompts: {
      "prompt-last-campaign": "marketplace.plugin.omnisend.prompt.lastCampaign",
      "prompt-segment": "marketplace.plugin.omnisend.prompt.segment",
      "prompt-draft-campaign": "marketplace.plugin.omnisend.prompt.draftCampaign",
    },
  },
  postiz: {
    tagline: "marketplace.plugin.postiz.tagline",
    description: "marketplace.plugin.postiz.description",
    apps: {
      "app-postiz-mcp": "marketplace.plugin.postiz.app",
    },
    prompts: {
      "prompt-channels": "marketplace.plugin.postiz.prompt.channels",
      "prompt-week": "marketplace.plugin.postiz.prompt.week",
      "prompt-draft": "marketplace.plugin.postiz.prompt.draft",
    },
  },
  trypost: {
    tagline: "marketplace.plugin.trypost.tagline",
    description: "marketplace.plugin.trypost.description",
    apps: {
      "app-trypost-mcp": "marketplace.plugin.trypost.app",
    },
    prompts: {
      "prompt-week": "marketplace.plugin.trypost.prompt.week",
      "prompt-draft": "marketplace.plugin.trypost.prompt.draft",
      "prompt-analytics": "marketplace.plugin.trypost.prompt.analytics",
    },
  },
  composio: {
    tagline: "marketplace.plugin.composio.tagline",
    description: "marketplace.plugin.composio.description",
    apps: {
      "app-composio-mcp": "marketplace.plugin.composio.app",
    },
    prompts: {
      "prompt-inbox": "marketplace.plugin.composio.prompt.inbox",
      "prompt-handoff": "marketplace.plugin.composio.prompt.handoff",
      "prompt-apps": "marketplace.plugin.composio.prompt.apps",
    },
  },
  neon: {
    tagline: "marketplace.plugin.neon.tagline",
    description: "marketplace.plugin.neon.description",
    apps: {
      "app-neon-mcp": "marketplace.plugin.neon.app",
    },
    prompts: {
      "prompt-projects": "marketplace.plugin.neon.prompt.projects",
      "prompt-slow-queries": "marketplace.plugin.neon.prompt.slowQueries",
      "prompt-migration": "marketplace.plugin.neon.prompt.migration",
    },
  },
  prisma: {
    tagline: "marketplace.plugin.prisma.tagline",
    description: "marketplace.plugin.prisma.description",
    apps: {
      "app-prisma-mcp": "marketplace.plugin.prisma.app",
    },
    prompts: {
      "prompt-databases": "marketplace.plugin.prisma.prompt.databases",
      "prompt-backups": "marketplace.plugin.prisma.prompt.backups",
      "prompt-logs": "marketplace.plugin.prisma.prompt.logs",
    },
  },
  netlify: {
    tagline: "marketplace.plugin.netlify.tagline",
    description: "marketplace.plugin.netlify.description",
    apps: {
      "app-netlify-mcp": "marketplace.plugin.netlify.app",
    },
    prompts: {
      "prompt-latest-deploy": "marketplace.plugin.netlify.prompt.latestDeploy",
      "prompt-errors": "marketplace.plugin.netlify.prompt.errors",
      "prompt-deploy": "marketplace.plugin.netlify.prompt.deploy",
    },
  },
  railway: {
    tagline: "marketplace.plugin.railway.tagline",
    description: "marketplace.plugin.railway.description",
    apps: {
      "app-railway-mcp": "marketplace.plugin.railway.app",
    },
    prompts: {
      "prompt-projects": "marketplace.plugin.railway.prompt.projects",
      "prompt-crash": "marketplace.plugin.railway.prompt.crash",
      "prompt-redeploy": "marketplace.plugin.railway.prompt.redeploy",
    },
  },
  render: {
    tagline: "marketplace.plugin.render.tagline",
    description: "marketplace.plugin.render.description",
    apps: {
      "app-render-mcp": "marketplace.plugin.render.app",
    },
    prompts: {
      "prompt-services": "marketplace.plugin.render.prompt.services",
      "prompt-logs": "marketplace.plugin.render.prompt.logs",
      "prompt-deploy": "marketplace.plugin.render.prompt.deploy",
    },
  },
  atlassian: {
    tagline: "marketplace.plugin.atlassian.tagline",
    description: "marketplace.plugin.atlassian.description",
    apps: {
      "app-atlassian-mcp": "marketplace.plugin.atlassian.app",
    },
    prompts: {
      "prompt-assigned": "marketplace.plugin.atlassian.prompt.assigned",
      "prompt-release-page": "marketplace.plugin.atlassian.prompt.releasePage",
      "prompt-new-item": "marketplace.plugin.atlassian.prompt.newItem",
    },
  },
  todoist: {
    tagline: "marketplace.plugin.todoist.tagline",
    description: "marketplace.plugin.todoist.description",
    apps: {
      "app-todoist-mcp": "marketplace.plugin.todoist.app",
    },
    prompts: {
      "prompt-today": "marketplace.plugin.todoist.prompt.today",
      "prompt-capture": "marketplace.plugin.todoist.prompt.capture",
      "prompt-overdue": "marketplace.plugin.todoist.prompt.overdue",
    },
  },
  ticktick: {
    tagline: "marketplace.plugin.ticktick.tagline",
    description: "marketplace.plugin.ticktick.description",
    apps: {
      "app-ticktick-mcp": "marketplace.plugin.ticktick.app",
    },
    prompts: {
      "prompt-today": "marketplace.plugin.ticktick.prompt.today",
      "prompt-capture": "marketplace.plugin.ticktick.prompt.capture",
      "prompt-week": "marketplace.plugin.ticktick.prompt.week",
    },
  },
  trello: {
    tagline: "marketplace.plugin.trello.tagline",
    description: "marketplace.plugin.trello.description",
    apps: {
      "app-trello-mcp": "marketplace.plugin.trello.app",
    },
    prompts: {
      "prompt-my-cards": "marketplace.plugin.trello.prompt.myCards",
      "prompt-board": "marketplace.plugin.trello.prompt.board",
      "prompt-new-cards": "marketplace.plugin.trello.prompt.newCards",
    },
  },
  clickup: {
    tagline: "marketplace.plugin.clickup.tagline",
    description: "marketplace.plugin.clickup.description",
    apps: {
      "app-clickup-mcp": "marketplace.plugin.clickup.app",
    },
    prompts: {
      "prompt-find-tasks": "marketplace.plugin.clickup.prompt.findTasks",
      "prompt-create-task": "marketplace.plugin.clickup.prompt.createTask",
      "prompt-summarize-doc": "marketplace.plugin.clickup.prompt.summarizeDoc",
    },
  },
  coinbase: {
    tagline: "marketplace.plugin.coinbase.tagline",
    description: "marketplace.plugin.coinbase.description",
    apps: {
      "app-coinbase-mcp": "marketplace.plugin.coinbase.app",
    },
    prompts: {
      "prompt-balances": "marketplace.plugin.coinbase.prompt.balances",
      "prompt-price": "marketplace.plugin.coinbase.prompt.price",
      "prompt-preview-order": "marketplace.plugin.coinbase.prompt.previewOrder",
    },
  },
  robinhood: {
    tagline: "marketplace.plugin.robinhood.tagline",
    description: "marketplace.plugin.robinhood.description",
    apps: {
      "app-robinhood-mcp": "marketplace.plugin.robinhood.app",
    },
    prompts: {
      "prompt-positions": "marketplace.plugin.robinhood.prompt.positions",
      "prompt-watchlist": "marketplace.plugin.robinhood.prompt.watchlist",
      "prompt-agentic-cash": "marketplace.plugin.robinhood.prompt.agenticCash",
    },
  },
  huggingface: {
    tagline: "marketplace.plugin.huggingface.tagline",
    description: "marketplace.plugin.huggingface.description",
    apps: {
      "app-huggingface-mcp": "marketplace.plugin.huggingface.app",
    },
    prompts: {
      "prompt-models": "marketplace.plugin.huggingface.prompt.models",
      "prompt-papers": "marketplace.plugin.huggingface.prompt.papers",
      "prompt-dataset": "marketplace.plugin.huggingface.prompt.dataset",
    },
  },
  "1inch": {
    tagline: "marketplace.plugin.1inch.tagline",
    description: "marketplace.plugin.1inch.description",
    apps: {
      "app-1inch-mcp": "marketplace.plugin.1inch.app.app-1inch-mcp",
    },
    prompts: {
      "prompt-swap-api": "marketplace.plugin.1inch.prompt.prompt-swap-api",
      "prompt-sdk-example": "marketplace.plugin.1inch.prompt.prompt-sdk-example",
      "prompt-chains": "marketplace.plugin.1inch.prompt.prompt-chains",
    },
  },
  "21st": {
    tagline: "marketplace.plugin.21st.tagline",
    description: "marketplace.plugin.21st.description",
    apps: {
      "app-21st-mcp": "marketplace.plugin.21st.app.app-21st-mcp",
    },
    prompts: {
      "prompt-pricing-table": "marketplace.plugin.21st.prompt.prompt-pricing-table",
      "prompt-navbar": "marketplace.plugin.21st.prompt.prompt-navbar",
      "prompt-compare": "marketplace.plugin.21st.prompt.prompt-compare",
    },
  },
  "2chat": {
    tagline: "marketplace.plugin.2chat.tagline",
    description: "marketplace.plugin.2chat.description",
    apps: {
      "app-2chat-mcp": "marketplace.plugin.2chat.app.app-2chat-mcp",
    },
    prompts: {
      "prompt-unread": "marketplace.plugin.2chat.prompt.prompt-unread",
      "prompt-contact": "marketplace.plugin.2chat.prompt.prompt-contact",
      "prompt-draft-reply": "marketplace.plugin.2chat.prompt.prompt-draft-reply",
    },
  },
  "adobe-analytics": {
    tagline: "marketplace.plugin.adobe-analytics.tagline",
    description: "marketplace.plugin.adobe-analytics.description",
    apps: {
      "app-adobe-analytics-mcp": "marketplace.plugin.adobe-analytics.app.app-adobe-analytics-mcp",
    },
    prompts: {
      "prompt-top-pages": "marketplace.plugin.adobe-analytics.prompt.prompt-top-pages",
      "prompt-trend": "marketplace.plugin.adobe-analytics.prompt.prompt-trend",
      "prompt-segment": "marketplace.plugin.adobe-analytics.prompt.prompt-segment",
    },
  },
  adspirer: {
    tagline: "marketplace.plugin.adspirer.tagline",
    description: "marketplace.plugin.adspirer.description",
    apps: {
      "app-adspirer-mcp": "marketplace.plugin.adspirer.app.app-adspirer-mcp",
    },
    prompts: {
      "prompt-weekly": "marketplace.plugin.adspirer.prompt.prompt-weekly",
      "prompt-waste": "marketplace.plugin.adspirer.prompt.prompt-waste",
      "prompt-draft-ads": "marketplace.plugin.adspirer.prompt.prompt-draft-ads",
    },
  },
  affinity: {
    tagline: "marketplace.plugin.affinity.tagline",
    description: "marketplace.plugin.affinity.description",
    apps: {
      "app-affinity-mcp": "marketplace.plugin.affinity.app.app-affinity-mcp",
    },
    prompts: {
      "prompt-who-knows": "marketplace.plugin.affinity.prompt.prompt-who-knows",
      "prompt-pipeline": "marketplace.plugin.affinity.prompt.prompt-pipeline",
      "prompt-meeting-prep": "marketplace.plugin.affinity.prompt.prompt-meeting-prep",
    },
  },
  agentmail: {
    tagline: "marketplace.plugin.agentmail.tagline",
    description: "marketplace.plugin.agentmail.description",
    apps: {
      "app-agentmail-mcp": "marketplace.plugin.agentmail.app.app-agentmail-mcp",
    },
    prompts: {
      "prompt-new-inbox": "marketplace.plugin.agentmail.prompt.prompt-new-inbox",
      "prompt-summarize": "marketplace.plugin.agentmail.prompt.prompt-summarize",
      "prompt-draft": "marketplace.plugin.agentmail.prompt.prompt-draft",
    },
  },
  ahrefs: {
    tagline: "marketplace.plugin.ahrefs.tagline",
    description: "marketplace.plugin.ahrefs.description",
    apps: {
      "app-ahrefs-mcp": "marketplace.plugin.ahrefs.app.app-ahrefs-mcp",
    },
    prompts: {
      "prompt-keywords": "marketplace.plugin.ahrefs.prompt.prompt-keywords",
      "prompt-competitors": "marketplace.plugin.ahrefs.prompt.prompt-competitors",
      "prompt-backlinks": "marketplace.plugin.ahrefs.prompt.prompt-backlinks",
    },
  },
  airwallex: {
    tagline: "marketplace.plugin.airwallex.tagline",
    description: "marketplace.plugin.airwallex.description",
    apps: {
      "app-airwallex-mcp": "marketplace.plugin.airwallex.app.app-airwallex-mcp",
    },
    prompts: {
      "prompt-balances": "marketplace.plugin.airwallex.prompt.prompt-balances",
      "prompt-cashflow": "marketplace.plugin.airwallex.prompt.prompt-cashflow",
      "prompt-card-spend": "marketplace.plugin.airwallex.prompt.prompt-card-spend",
    },
  },
  akiflow: {
    tagline: "marketplace.plugin.akiflow.tagline",
    description: "marketplace.plugin.akiflow.description",
    apps: {
      "app-akiflow-mcp": "marketplace.plugin.akiflow.app.app-akiflow-mcp",
    },
    prompts: {
      "prompt-today": "marketplace.plugin.akiflow.prompt.prompt-today",
      "prompt-add-task": "marketplace.plugin.akiflow.prompt.prompt-add-task",
      "prompt-free-time": "marketplace.plugin.akiflow.prompt.prompt-free-time",
    },
  },
  aleph: {
    tagline: "marketplace.plugin.aleph.tagline",
    description: "marketplace.plugin.aleph.description",
    apps: {
      "app-aleph-mcp": "marketplace.plugin.aleph.app.app-aleph-mcp",
    },
    prompts: {
      "prompt-variance": "marketplace.plugin.aleph.prompt.prompt-variance",
      "prompt-burn": "marketplace.plugin.aleph.prompt.prompt-burn",
      "prompt-board-summary": "marketplace.plugin.aleph.prompt.prompt-board-summary",
    },
  },
  algolia: {
    tagline: "marketplace.plugin.algolia.tagline",
    description: "marketplace.plugin.algolia.description",
    apps: {
      "app-algolia-mcp": "marketplace.plugin.algolia.app.app-algolia-mcp",
    },
    prompts: {
      "prompt-no-results": "marketplace.plugin.algolia.prompt.prompt-no-results",
      "prompt-settings": "marketplace.plugin.algolia.prompt.prompt-settings",
      "prompt-test-query": "marketplace.plugin.algolia.prompt.prompt-test-query",
    },
  },
  allo: {
    tagline: "marketplace.plugin.allo.tagline",
    description: "marketplace.plugin.allo.description",
    apps: {
      "app-allo-mcp": "marketplace.plugin.allo.app.app-allo-mcp",
    },
    prompts: {
      "prompt-missed": "marketplace.plugin.allo.prompt.prompt-missed",
      "prompt-transcript": "marketplace.plugin.allo.prompt.prompt-transcript",
      "prompt-contact": "marketplace.plugin.allo.prompt.prompt-contact",
    },
  },
  alphavantage: {
    tagline: "marketplace.plugin.alphavantage.tagline",
    description: "marketplace.plugin.alphavantage.description",
    apps: {
      "app-alphavantage-mcp": "marketplace.plugin.alphavantage.app.app-alphavantage-mcp",
    },
    prompts: {
      "prompt-quote": "marketplace.plugin.alphavantage.prompt.prompt-quote",
      "prompt-earnings": "marketplace.plugin.alphavantage.prompt.prompt-earnings",
      "prompt-rsi": "marketplace.plugin.alphavantage.prompt.prompt-rsi",
    },
  },
  amplemarket: {
    tagline: "marketplace.plugin.amplemarket.tagline",
    description: "marketplace.plugin.amplemarket.description",
    apps: {
      "app-amplemarket-mcp": "marketplace.plugin.amplemarket.app.app-amplemarket-mcp",
    },
    prompts: {
      "prompt-find-leads": "marketplace.plugin.amplemarket.prompt.prompt-find-leads",
      "prompt-account": "marketplace.plugin.amplemarket.prompt.prompt-account",
      "prompt-touchpoints": "marketplace.plugin.amplemarket.prompt.prompt-touchpoints",
    },
  },
  amplitude: {
    tagline: "marketplace.plugin.amplitude.tagline",
    description: "marketplace.plugin.amplitude.description",
    apps: {
      "app-amplitude-mcp": "marketplace.plugin.amplitude.app.app-amplitude-mcp",
    },
    prompts: {
      "prompt-retention": "marketplace.plugin.amplitude.prompt.prompt-retention",
      "prompt-funnel": "marketplace.plugin.amplitude.prompt.prompt-funnel",
      "prompt-experiment": "marketplace.plugin.amplitude.prompt.prompt-experiment",
    },
  },
  ando: {
    tagline: "marketplace.plugin.ando.tagline",
    description: "marketplace.plugin.ando.description",
    apps: {
      "app-ando-mcp": "marketplace.plugin.ando.app.app-ando-mcp",
    },
    prompts: {
      "prompt-catch-up": "marketplace.plugin.ando.prompt.prompt-catch-up",
      "prompt-mentions": "marketplace.plugin.ando.prompt.prompt-mentions",
      "prompt-draft-update": "marketplace.plugin.ando.prompt.prompt-draft-update",
    },
  },
  apify: {
    tagline: "marketplace.plugin.apify.tagline",
    description: "marketplace.plugin.apify.description",
    apps: {
      "app-apify-mcp": "marketplace.plugin.apify.app.app-apify-mcp",
    },
    prompts: {
      "prompt-find-actor": "marketplace.plugin.apify.prompt.prompt-find-actor",
      "prompt-scrape": "marketplace.plugin.apify.prompt.prompt-scrape",
      "prompt-last-run": "marketplace.plugin.apify.prompt.prompt-last-run",
    },
  },
  apollo: {
    tagline: "marketplace.plugin.apollo.tagline",
    description: "marketplace.plugin.apollo.description",
    apps: {
      "app-apollo-mcp": "marketplace.plugin.apollo.app.app-apollo-mcp",
    },
    prompts: {
      "prompt-find-contacts": "marketplace.plugin.apollo.prompt.prompt-find-contacts",
      "prompt-enrich": "marketplace.plugin.apollo.prompt.prompt-enrich",
      "prompt-sequences": "marketplace.plugin.apollo.prompt.prompt-sequences",
    },
  },
  appsignal: {
    tagline: "marketplace.plugin.appsignal.tagline",
    description: "marketplace.plugin.appsignal.description",
    apps: {
      "app-appsignal-mcp": "marketplace.plugin.appsignal.app.app-appsignal-mcp",
    },
    prompts: {
      "prompt-new-errors": "marketplace.plugin.appsignal.prompt.prompt-new-errors",
      "prompt-slow-actions": "marketplace.plugin.appsignal.prompt.prompt-slow-actions",
      "prompt-uptime": "marketplace.plugin.appsignal.prompt.prompt-uptime",
    },
  },
  artie: {
    tagline: "marketplace.plugin.artie.tagline",
    description: "marketplace.plugin.artie.description",
    apps: {
      "app-artie-mcp": "marketplace.plugin.artie.app.app-artie-mcp",
    },
    prompts: {
      "prompt-status": "marketplace.plugin.artie.prompt.prompt-status",
      "prompt-tables": "marketplace.plugin.artie.prompt.prompt-tables",
      "prompt-new-pipeline": "marketplace.plugin.artie.prompt.prompt-new-pipeline",
    },
  },
  atlan: {
    tagline: "marketplace.plugin.atlan.tagline",
    description: "marketplace.plugin.atlan.description",
    apps: {
      "app-atlan-mcp": "marketplace.plugin.atlan.app.app-atlan-mcp",
    },
    prompts: {
      "prompt-find-table": "marketplace.plugin.atlan.prompt.prompt-find-table",
      "prompt-lineage": "marketplace.plugin.atlan.prompt.prompt-lineage",
      "prompt-owner": "marketplace.plugin.atlan.prompt.prompt-owner",
    },
  },
  attio: {
    tagline: "marketplace.plugin.attio.tagline",
    description: "marketplace.plugin.attio.description",
    apps: {
      "app-attio-mcp": "marketplace.plugin.attio.app.app-attio-mcp",
    },
    prompts: {
      "prompt-stale-deals": "marketplace.plugin.attio.prompt.prompt-stale-deals",
      "prompt-log-note": "marketplace.plugin.attio.prompt.prompt-log-note",
      "prompt-follow-up": "marketplace.plugin.attio.prompt.prompt-follow-up",
    },
  },
  "aws-knowledge": {
    tagline: "marketplace.plugin.aws-knowledge.tagline",
    description: "marketplace.plugin.aws-knowledge.description",
    apps: {
      "app-aws-knowledge-mcp": "marketplace.plugin.aws-knowledge.app.app-aws-knowledge-mcp",
    },
    prompts: {
      "prompt-region": "marketplace.plugin.aws-knowledge.prompt.prompt-region",
      "prompt-best-practice": "marketplace.plugin.aws-knowledge.prompt.prompt-best-practice",
      "prompt-limits": "marketplace.plugin.aws-knowledge.prompt.prompt-limits",
    },
  },
  base44: {
    tagline: "marketplace.plugin.base44.tagline",
    description: "marketplace.plugin.base44.description",
    apps: {
      "app-base44-mcp": "marketplace.plugin.base44.app.app-base44-mcp",
    },
    prompts: {
      "prompt-list-apps": "marketplace.plugin.base44.prompt.prompt-list-apps",
      "prompt-new-app": "marketplace.plugin.base44.prompt.prompt-new-app",
      "prompt-fix": "marketplace.plugin.base44.prompt.prompt-fix",
    },
  },
  basecamp: {
    tagline: "marketplace.plugin.basecamp.tagline",
    description: "marketplace.plugin.basecamp.description",
    apps: {
      "app-basecamp-mcp": "marketplace.plugin.basecamp.app.app-basecamp-mcp",
    },
    prompts: {
      "prompt-catch-up": "marketplace.plugin.basecamp.prompt.prompt-catch-up",
      "prompt-overdue": "marketplace.plugin.basecamp.prompt.prompt-overdue",
      "prompt-add-todo": "marketplace.plugin.basecamp.prompt.prompt-add-todo",
    },
  },
  beehiiv: {
    tagline: "marketplace.plugin.beehiiv.tagline",
    description: "marketplace.plugin.beehiiv.description",
    apps: {
      "app-beehiiv-mcp": "marketplace.plugin.beehiiv.app.app-beehiiv-mcp",
    },
    prompts: {
      "prompt-top-posts": "marketplace.plugin.beehiiv.prompt.prompt-top-posts",
      "prompt-growth": "marketplace.plugin.beehiiv.prompt.prompt-growth",
      "prompt-draft-post": "marketplace.plugin.beehiiv.prompt.prompt-draft-post",
    },
  },
  betterstack: {
    tagline: "marketplace.plugin.betterstack.tagline",
    description: "marketplace.plugin.betterstack.description",
    apps: {
      "app-betterstack-mcp": "marketplace.plugin.betterstack.app.app-betterstack-mcp",
    },
    prompts: {
      "prompt-incidents": "marketplace.plugin.betterstack.prompt.prompt-incidents",
      "prompt-errors": "marketplace.plugin.betterstack.prompt.prompt-errors",
      "prompt-on-call": "marketplace.plugin.betterstack.prompt.prompt-on-call",
    },
  },
  bird: {
    tagline: "marketplace.plugin.bird.tagline",
    description: "marketplace.plugin.bird.description",
    apps: {
      "app-bird-mcp": "marketplace.plugin.bird.app.app-bird-mcp",
    },
    prompts: {
      "prompt-delivery": "marketplace.plugin.bird.prompt.prompt-delivery",
      "prompt-domain": "marketplace.plugin.bird.prompt.prompt-domain",
      "prompt-test-sms": "marketplace.plugin.bird.prompt.prompt-test-sms",
    },
  },
  blotato: {
    tagline: "marketplace.plugin.blotato.tagline",
    description: "marketplace.plugin.blotato.description",
    apps: {
      "app-blotato-mcp": "marketplace.plugin.blotato.app.app-blotato-mcp",
    },
    prompts: {
      "prompt-draft-thread": "marketplace.plugin.blotato.prompt.prompt-draft-thread",
      "prompt-schedule": "marketplace.plugin.blotato.prompt.prompt-schedule",
      "prompt-queue": "marketplace.plugin.blotato.prompt.prompt-queue",
    },
  },
  brex: {
    tagline: "marketplace.plugin.brex.tagline",
    description: "marketplace.plugin.brex.description",
    apps: {
      "app-brex-mcp": "marketplace.plugin.brex.app.app-brex-mcp",
    },
    prompts: {
      "prompt-missing-receipts": "marketplace.plugin.brex.prompt.prompt-missing-receipts",
      "prompt-team-spend": "marketplace.plugin.brex.prompt.prompt-team-spend",
      "prompt-bills": "marketplace.plugin.brex.prompt.prompt-bills",
    },
  },
  brightdata: {
    tagline: "marketplace.plugin.brightdata.tagline",
    description: "marketplace.plugin.brightdata.description",
    apps: {
      "app-brightdata-mcp": "marketplace.plugin.brightdata.app.app-brightdata-mcp",
    },
    prompts: {
      "prompt-search": "marketplace.plugin.brightdata.prompt.prompt-search",
      "prompt-scrape": "marketplace.plugin.brightdata.prompt.prompt-scrape",
      "prompt-compare": "marketplace.plugin.brightdata.prompt.prompt-compare",
    },
  },
  browserless: {
    tagline: "marketplace.plugin.browserless.tagline",
    description: "marketplace.plugin.browserless.description",
    apps: {
      "app-browserless-mcp": "marketplace.plugin.browserless.app.app-browserless-mcp",
    },
    prompts: {
      "prompt-read-page": "marketplace.plugin.browserless.prompt.prompt-read-page",
      "prompt-screenshot": "marketplace.plugin.browserless.prompt.prompt-screenshot",
      "prompt-pdf": "marketplace.plugin.browserless.prompt.prompt-pdf",
    },
  },
  buffer: {
    tagline: "marketplace.plugin.buffer.tagline",
    description: "marketplace.plugin.buffer.description",
    apps: {
      "app-buffer-mcp": "marketplace.plugin.buffer.app.app-buffer-mcp",
    },
    prompts: {
      "prompt-queue": "marketplace.plugin.buffer.prompt.prompt-queue",
      "prompt-draft": "marketplace.plugin.buffer.prompt.prompt-draft",
      "prompt-analytics": "marketplace.plugin.buffer.prompt.prompt-analytics",
    },
  },
  buildkite: {
    tagline: "marketplace.plugin.buildkite.tagline",
    description: "marketplace.plugin.buildkite.description",
    apps: {
      "app-buildkite-mcp": "marketplace.plugin.buildkite.app.app-buildkite-mcp",
    },
    prompts: {
      "prompt-failed-build": "marketplace.plugin.buildkite.prompt.prompt-failed-build",
      "prompt-flaky": "marketplace.plugin.buildkite.prompt.prompt-flaky",
      "prompt-status": "marketplace.plugin.buildkite.prompt.prompt-status",
    },
  },
  calendly: {
    tagline: "marketplace.plugin.calendly.tagline",
    description: "marketplace.plugin.calendly.description",
    apps: {
      "app-calendly-mcp": "marketplace.plugin.calendly.app.app-calendly-mcp",
    },
    prompts: {
      "prompt-week": "marketplace.plugin.calendly.prompt.prompt-week",
      "prompt-availability": "marketplace.plugin.calendly.prompt.prompt-availability",
      "prompt-link": "marketplace.plugin.calendly.prompt.prompt-link",
    },
  },
  cartesia: {
    tagline: "marketplace.plugin.cartesia.tagline",
    description: "marketplace.plugin.cartesia.description",
    apps: {
      "app-cartesia-mcp": "marketplace.plugin.cartesia.app.app-cartesia-mcp",
    },
    prompts: {
      "prompt-speech": "marketplace.plugin.cartesia.prompt.prompt-speech",
      "prompt-voices": "marketplace.plugin.cartesia.prompt.prompt-voices",
      "prompt-transcribe": "marketplace.plugin.cartesia.prompt.prompt-transcribe",
    },
  },
  circleback: {
    tagline: "marketplace.plugin.circleback.tagline",
    description: "marketplace.plugin.circleback.description",
    apps: {
      "app-circleback-mcp": "marketplace.plugin.circleback.app.app-circleback-mcp",
    },
    prompts: {
      "prompt-last-meeting": "marketplace.plugin.circleback.prompt.prompt-last-meeting",
      "prompt-mentions": "marketplace.plugin.circleback.prompt.prompt-mentions",
      "prompt-open-items": "marketplace.plugin.circleback.prompt.prompt-open-items",
    },
  },
  clarify: {
    tagline: "marketplace.plugin.clarify.tagline",
    description: "marketplace.plugin.clarify.description",
    apps: {
      "app-clarify-mcp": "marketplace.plugin.clarify.app.app-clarify-mcp",
    },
    prompts: {
      "prompt-trend": "marketplace.plugin.clarify.prompt.prompt-trend",
      "prompt-anomalies": "marketplace.plugin.clarify.prompt.prompt-anomalies",
      "prompt-find": "marketplace.plugin.clarify.prompt.prompt-find",
    },
  },
  clerk: {
    tagline: "marketplace.plugin.clerk.tagline",
    description: "marketplace.plugin.clerk.description",
    apps: {
      "app-clerk-mcp": "marketplace.plugin.clerk.app.app-clerk-mcp",
    },
    prompts: {
      "prompt-apps": "marketplace.plugin.clerk.prompt.prompt-apps",
      "prompt-signups": "marketplace.plugin.clerk.prompt.prompt-signups",
      "prompt-dns": "marketplace.plugin.clerk.prompt.prompt-dns",
    },
  },
  clickhouse: {
    tagline: "marketplace.plugin.clickhouse.tagline",
    description: "marketplace.plugin.clickhouse.description",
    apps: {
      "app-clickhouse-mcp": "marketplace.plugin.clickhouse.app.app-clickhouse-mcp",
    },
    prompts: {
      "prompt-tables": "marketplace.plugin.clickhouse.prompt.prompt-tables",
      "prompt-query": "marketplace.plugin.clickhouse.prompt.prompt-query",
      "prompt-cost": "marketplace.plugin.clickhouse.prompt.prompt-cost",
    },
  },
  close: {
    tagline: "marketplace.plugin.close.tagline",
    description: "marketplace.plugin.close.description",
    apps: {
      "app-close-mcp": "marketplace.plugin.close.app.app-close-mcp",
    },
    prompts: {
      "prompt-stale": "marketplace.plugin.close.prompt.prompt-stale",
      "prompt-lead": "marketplace.plugin.close.prompt.prompt-lead",
      "prompt-note": "marketplace.plugin.close.prompt.prompt-note",
    },
  },
  cloud66: {
    tagline: "marketplace.plugin.cloud66.tagline",
    description: "marketplace.plugin.cloud66.description",
    apps: {
      "app-cloud66-mcp": "marketplace.plugin.cloud66.app.app-cloud66-mcp",
    },
    prompts: {
      "prompt-applications": "marketplace.plugin.cloud66.prompt.prompt-applications",
      "prompt-failed-deploy": "marketplace.plugin.cloud66.prompt.prompt-failed-deploy",
      "prompt-deploy": "marketplace.plugin.cloud66.prompt.prompt-deploy",
    },
  },
  cloudinary: {
    tagline: "marketplace.plugin.cloudinary.tagline",
    description: "marketplace.plugin.cloudinary.description",
    apps: {
      "app-cloudinary-mcp": "marketplace.plugin.cloudinary.app.app-cloudinary-mcp",
    },
    prompts: {
      "prompt-find": "marketplace.plugin.cloudinary.prompt.prompt-find",
      "prompt-upload": "marketplace.plugin.cloudinary.prompt.prompt-upload",
      "prompt-resize": "marketplace.plugin.cloudinary.prompt.prompt-resize",
    },
  },
  coda: {
    tagline: "marketplace.plugin.coda.tagline",
    description: "marketplace.plugin.coda.description",
    apps: {
      "app-coda-mcp": "marketplace.plugin.coda.app.app-coda-mcp",
    },
    prompts: {
      "prompt-summary": "marketplace.plugin.coda.prompt.prompt-summary",
      "prompt-table": "marketplace.plugin.coda.prompt.prompt-table",
      "prompt-page": "marketplace.plugin.coda.prompt.prompt-page",
    },
  },
  coingecko: {
    tagline: "marketplace.plugin.coingecko.tagline",
    description: "marketplace.plugin.coingecko.description",
    apps: {
      "app-coingecko-mcp": "marketplace.plugin.coingecko.app.app-coingecko-mcp",
    },
    prompts: {
      "prompt-price": "marketplace.plugin.coingecko.prompt.prompt-price",
      "prompt-top-movers": "marketplace.plugin.coingecko.prompt.prompt-top-movers",
      "prompt-history": "marketplace.plugin.coingecko.prompt.prompt-history",
    },
  },
  coinmarketcap: {
    tagline: "marketplace.plugin.coinmarketcap.tagline",
    description: "marketplace.plugin.coinmarketcap.description",
    apps: {
      "app-coinmarketcap-mcp": "marketplace.plugin.coinmarketcap.app.app-coinmarketcap-mcp",
    },
    prompts: {
      "prompt-price": "marketplace.plugin.coinmarketcap.prompt.prompt-price",
      "prompt-market": "marketplace.plugin.coinmarketcap.prompt.prompt-market",
      "prompt-rsi": "marketplace.plugin.coinmarketcap.prompt.prompt-rsi",
    },
  },
  convex: {
    tagline: "marketplace.plugin.convex.tagline",
    description: "marketplace.plugin.convex.description",
    apps: {
      "app-convex-mcp": "marketplace.plugin.convex.app.app-convex-mcp",
    },
    prompts: {
      "prompt-new-app": "marketplace.plugin.convex.prompt.prompt-new-app",
      "prompt-add-convex": "marketplace.plugin.convex.prompt.prompt-add-convex",
      "prompt-scaling": "marketplace.plugin.convex.prompt.prompt-scaling",
    },
  },
  craft: {
    tagline: "marketplace.plugin.craft.tagline",
    description: "marketplace.plugin.craft.description",
    apps: {
      "app-craft-mcp": "marketplace.plugin.craft.app.app-craft-mcp",
    },
    prompts: {
      "prompt-search": "marketplace.plugin.craft.prompt.prompt-search",
      "prompt-summary": "marketplace.plugin.craft.prompt.prompt-summary",
      "prompt-tasks": "marketplace.plugin.craft.prompt.prompt-tasks",
    },
  },
  crustdata: {
    tagline: "marketplace.plugin.crustdata.tagline",
    description: "marketplace.plugin.crustdata.description",
    apps: {
      "app-crustdata-mcp": "marketplace.plugin.crustdata.app.app-crustdata-mcp",
    },
    prompts: {
      "prompt-companies": "marketplace.plugin.crustdata.prompt.prompt-companies",
      "prompt-profile": "marketplace.plugin.crustdata.prompt.prompt-profile",
      "prompt-jobs": "marketplace.plugin.crustdata.prompt.prompt-jobs",
    },
  },
  customerio: {
    tagline: "marketplace.plugin.customerio.tagline",
    description: "marketplace.plugin.customerio.description",
    apps: {
      "app-customerio-mcp": "marketplace.plugin.customerio.app.app-customerio-mcp",
    },
    prompts: {
      "prompt-campaigns": "marketplace.plugin.customerio.prompt.prompt-campaigns",
      "prompt-segment": "marketplace.plugin.customerio.prompt.prompt-segment",
      "prompt-person": "marketplace.plugin.customerio.prompt.prompt-person",
    },
  },
  dart: {
    tagline: "marketplace.plugin.dart.tagline",
    description: "marketplace.plugin.dart.description",
    apps: {
      "app-dart-mcp": "marketplace.plugin.dart.app.app-dart-mcp",
    },
    prompts: {
      "prompt-mine": "marketplace.plugin.dart.prompt.prompt-mine",
      "prompt-create": "marketplace.plugin.dart.prompt.prompt-create",
      "prompt-doc": "marketplace.plugin.dart.prompt.prompt-doc",
    },
  },
  datadog: {
    tagline: "marketplace.plugin.datadog.tagline",
    description: "marketplace.plugin.datadog.description",
    apps: {
      "app-datadog-mcp": "marketplace.plugin.datadog.app.app-datadog-mcp",
    },
    prompts: {
      "prompt-errors": "marketplace.plugin.datadog.prompt.prompt-errors",
      "prompt-monitor": "marketplace.plugin.datadog.prompt.prompt-monitor",
      "prompt-incident": "marketplace.plugin.datadog.prompt.prompt-incident",
    },
  },
  "datadog-eu": {
    tagline: "marketplace.plugin.datadog-eu.tagline",
    description: "marketplace.plugin.datadog-eu.description",
    apps: {
      "app-datadog-eu-mcp": "marketplace.plugin.datadog-eu.app.app-datadog-eu-mcp",
    },
    prompts: {
      "prompt-errors": "marketplace.plugin.datadog-eu.prompt.prompt-errors",
      "prompt-monitor": "marketplace.plugin.datadog-eu.prompt.prompt-monitor",
      "prompt-incident": "marketplace.plugin.datadog-eu.prompt.prompt-incident",
    },
  },
  dataforseo: {
    tagline: "marketplace.plugin.dataforseo.tagline",
    description: "marketplace.plugin.dataforseo.description",
    apps: {
      "app-dataforseo-mcp": "marketplace.plugin.dataforseo.app.app-dataforseo-mcp",
    },
    prompts: {
      "prompt-keywords": "marketplace.plugin.dataforseo.prompt.prompt-keywords",
      "prompt-serp": "marketplace.plugin.dataforseo.prompt.prompt-serp",
      "prompt-backlinks": "marketplace.plugin.dataforseo.prompt.prompt-backlinks",
    },
  },
  dealroom: {
    tagline: "marketplace.plugin.dealroom.tagline",
    description: "marketplace.plugin.dealroom.description",
    apps: {
      "app-dealroom-mcp": "marketplace.plugin.dealroom.app.app-dealroom-mcp",
    },
    prompts: {
      "prompt-rounds": "marketplace.plugin.dealroom.prompt.prompt-rounds",
      "prompt-investor": "marketplace.plugin.dealroom.prompt.prompt-investor",
      "prompt-company": "marketplace.plugin.dealroom.prompt.prompt-company",
    },
  },
  deepledger: {
    tagline: "marketplace.plugin.deepledger.tagline",
    description: "marketplace.plugin.deepledger.description",
    apps: {
      "app-deepledger-mcp": "marketplace.plugin.deepledger.app.app-deepledger-mcp",
    },
    prompts: {
      "prompt-pnl": "marketplace.plugin.deepledger.prompt.prompt-pnl",
      "prompt-uncategorized": "marketplace.plugin.deepledger.prompt.prompt-uncategorized",
      "prompt-receivables": "marketplace.plugin.deepledger.prompt.prompt-receivables",
    },
  },
  deepwiki: {
    tagline: "marketplace.plugin.deepwiki.tagline",
    description: "marketplace.plugin.deepwiki.description",
    apps: {
      "app-deepwiki-mcp": "marketplace.plugin.deepwiki.app.app-deepwiki-mcp",
    },
    prompts: {
      "prompt-architecture": "marketplace.plugin.deepwiki.prompt.prompt-architecture",
      "prompt-where-defined": "marketplace.plugin.deepwiki.prompt.prompt-where-defined",
      "prompt-topics": "marketplace.plugin.deepwiki.prompt.prompt-topics",
    },
  },
  dida365: {
    tagline: "marketplace.plugin.dida365.tagline",
    description: "marketplace.plugin.dida365.description",
    apps: {
      "app-dida365-mcp": "marketplace.plugin.dida365.app.app-dida365-mcp",
    },
    prompts: {
      "prompt-today": "marketplace.plugin.dida365.prompt.prompt-today",
      "prompt-capture": "marketplace.plugin.dida365.prompt.prompt-capture",
      "prompt-week": "marketplace.plugin.dida365.prompt.prompt-week",
    },
  },
  digitalocean: {
    tagline: "marketplace.plugin.digitalocean.tagline",
    description: "marketplace.plugin.digitalocean.description",
    apps: {
      "app-digitalocean-mcp": "marketplace.plugin.digitalocean.app.app-digitalocean-mcp",
    },
    prompts: {
      "prompt-droplets": "marketplace.plugin.digitalocean.prompt.prompt-droplets",
      "prompt-deploy": "marketplace.plugin.digitalocean.prompt.prompt-deploy",
      "prompt-databases": "marketplace.plugin.digitalocean.prompt.prompt-databases",
    },
  },
  dropbox: {
    tagline: "marketplace.plugin.dropbox.tagline",
    description: "marketplace.plugin.dropbox.description",
    apps: {
      "app-dropbox-mcp": "marketplace.plugin.dropbox.app.app-dropbox-mcp",
    },
    prompts: {
      "prompt-find": "marketplace.plugin.dropbox.prompt.prompt-find",
      "prompt-summary": "marketplace.plugin.dropbox.prompt.prompt-summary",
      "prompt-save": "marketplace.plugin.dropbox.prompt.prompt-save",
    },
  },
  eden: {
    tagline: "marketplace.plugin.eden.tagline",
    description: "marketplace.plugin.eden.description",
    apps: {
      "app-eden-mcp": "marketplace.plugin.eden.app.app-eden-mcp",
    },
    prompts: {
      "prompt-trends": "marketplace.plugin.eden.prompt.prompt-trends",
      "prompt-analytics": "marketplace.plugin.eden.prompt.prompt-analytics",
      "prompt-draft": "marketplace.plugin.eden.prompt.prompt-draft",
    },
  },
  era: {
    tagline: "marketplace.plugin.era.tagline",
    description: "marketplace.plugin.era.description",
    apps: {
      "app-era-mcp": "marketplace.plugin.era.app.app-era-mcp",
    },
    prompts: {
      "prompt-spending": "marketplace.plugin.era.prompt.prompt-spending",
      "prompt-subscriptions": "marketplace.plugin.era.prompt.prompt-subscriptions",
      "prompt-balances": "marketplace.plugin.era.prompt.prompt-balances",
    },
  },
  etoro: {
    tagline: "marketplace.plugin.etoro.tagline",
    description: "marketplace.plugin.etoro.description",
    apps: {
      "app-etoro-mcp": "marketplace.plugin.etoro.app.app-etoro-mcp",
    },
    prompts: {
      "prompt-portfolio": "marketplace.plugin.etoro.prompt.prompt-portfolio",
      "prompt-copied": "marketplace.plugin.etoro.prompt.prompt-copied",
      "prompt-routes": "marketplace.plugin.etoro.prompt.prompt-routes",
    },
  },
  evernote: {
    tagline: "marketplace.plugin.evernote.tagline",
    description: "marketplace.plugin.evernote.description",
    apps: {
      "app-evernote-mcp": "marketplace.plugin.evernote.app.app-evernote-mcp",
    },
    prompts: {
      "prompt-search": "marketplace.plugin.evernote.prompt.prompt-search",
      "prompt-summary": "marketplace.plugin.evernote.prompt.prompt-summary",
      "prompt-create": "marketplace.plugin.evernote.prompt.prompt-create",
    },
  },
  exa: {
    tagline: "marketplace.plugin.exa.tagline",
    description: "marketplace.plugin.exa.description",
    apps: {
      "app-exa-mcp": "marketplace.plugin.exa.app.app-exa-mcp",
    },
    prompts: {
      "prompt-find-papers": "marketplace.plugin.exa.prompt.prompt-find-papers",
      "prompt-company-research": "marketplace.plugin.exa.prompt.prompt-company-research",
      "prompt-read-page": "marketplace.plugin.exa.prompt.prompt-read-page",
    },
  },
  excalidraw: {
    tagline: "marketplace.plugin.excalidraw.tagline",
    description: "marketplace.plugin.excalidraw.description",
    apps: {
      "app-excalidraw-mcp": "marketplace.plugin.excalidraw.app.app-excalidraw-mcp",
    },
    prompts: {
      "prompt-architecture": "marketplace.plugin.excalidraw.prompt.prompt-architecture",
      "prompt-flow": "marketplace.plugin.excalidraw.prompt.prompt-flow",
      "prompt-export": "marketplace.plugin.excalidraw.prompt.prompt-export",
    },
  },
  extend: {
    tagline: "marketplace.plugin.extend.tagline",
    description: "marketplace.plugin.extend.description",
    apps: {
      "app-extend-mcp": "marketplace.plugin.extend.app.app-extend-mcp",
    },
    prompts: {
      "prompt-card-spend": "marketplace.plugin.extend.prompt.prompt-card-spend",
      "prompt-missing-receipts": "marketplace.plugin.extend.prompt.prompt-missing-receipts",
      "prompt-card-summary": "marketplace.plugin.extend.prompt.prompt-card-summary",
    },
  },
  fal: {
    tagline: "marketplace.plugin.fal.tagline",
    description: "marketplace.plugin.fal.description",
    apps: {
      "app-fal-mcp": "marketplace.plugin.fal.app.app-fal-mcp",
    },
    prompts: {
      "prompt-find-model": "marketplace.plugin.fal.prompt.prompt-find-model",
      "prompt-generate-image": "marketplace.plugin.fal.prompt.prompt-generate-image",
      "prompt-model-inputs": "marketplace.plugin.fal.prompt.prompt-model-inputs",
    },
  },
  fanvue: {
    tagline: "marketplace.plugin.fanvue.tagline",
    description: "marketplace.plugin.fanvue.description",
    apps: {
      "app-fanvue-mcp": "marketplace.plugin.fanvue.app.app-fanvue-mcp",
    },
    prompts: {
      "prompt-earnings": "marketplace.plugin.fanvue.prompt.prompt-earnings",
      "prompt-unread": "marketplace.plugin.fanvue.prompt.prompt-unread",
      "prompt-draft-post": "marketplace.plugin.fanvue.prompt.prompt-draft-post",
    },
  },
  fastmail: {
    tagline: "marketplace.plugin.fastmail.tagline",
    description: "marketplace.plugin.fastmail.description",
    apps: {
      "app-fastmail-mcp": "marketplace.plugin.fastmail.app.app-fastmail-mcp",
    },
    prompts: {
      "prompt-inbox-summary": "marketplace.plugin.fastmail.prompt.prompt-inbox-summary",
      "prompt-calendar": "marketplace.plugin.fastmail.prompt.prompt-calendar",
      "prompt-draft-reply": "marketplace.plugin.fastmail.prompt.prompt-draft-reply",
    },
  },
  fathom: {
    tagline: "marketplace.plugin.fathom.tagline",
    description: "marketplace.plugin.fathom.description",
    apps: {
      "app-fathom-mcp": "marketplace.plugin.fathom.app.app-fathom-mcp",
    },
    prompts: {
      "prompt-last-call": "marketplace.plugin.fathom.prompt.prompt-last-call",
      "prompt-search-meetings": "marketplace.plugin.fathom.prompt.prompt-search-meetings",
      "prompt-follow-up": "marketplace.plugin.fathom.prompt.prompt-follow-up",
    },
  },
  feishu: {
    tagline: "marketplace.plugin.feishu.tagline",
    description: "marketplace.plugin.feishu.description",
    apps: {
      "app-feishu-mcp": "marketplace.plugin.feishu.app.app-feishu-mcp",
    },
    prompts: {
      "prompt-doc-summary": "marketplace.plugin.feishu.prompt.prompt-doc-summary",
      "prompt-group-catchup": "marketplace.plugin.feishu.prompt.prompt-group-catchup",
      "prompt-draft-doc": "marketplace.plugin.feishu.prompt.prompt-draft-doc",
    },
  },
  fellow: {
    tagline: "marketplace.plugin.fellow.tagline",
    description: "marketplace.plugin.fellow.description",
    apps: {
      "app-fellow-mcp": "marketplace.plugin.fellow.app.app-fellow-mcp",
    },
    prompts: {
      "prompt-open-actions": "marketplace.plugin.fellow.prompt.prompt-open-actions",
      "prompt-meeting-summary": "marketplace.plugin.fellow.prompt.prompt-meeting-summary",
      "prompt-prep": "marketplace.plugin.fellow.prompt.prompt-prep",
    },
  },
  fireflies: {
    tagline: "marketplace.plugin.fireflies.tagline",
    description: "marketplace.plugin.fireflies.description",
    apps: {
      "app-fireflies-mcp": "marketplace.plugin.fireflies.app.app-fireflies-mcp",
    },
    prompts: {
      "prompt-recent-meetings": "marketplace.plugin.fireflies.prompt.prompt-recent-meetings",
      "prompt-search-topic": "marketplace.plugin.fireflies.prompt.prompt-search-topic",
      "prompt-action-items": "marketplace.plugin.fireflies.prompt.prompt-action-items",
    },
  },
  floot: {
    tagline: "marketplace.plugin.floot.tagline",
    description: "marketplace.plugin.floot.description",
    apps: {
      "app-floot-mcp": "marketplace.plugin.floot.app.app-floot-mcp",
    },
    prompts: {
      "prompt-new-app": "marketplace.plugin.floot.prompt.prompt-new-app",
      "prompt-list-apps": "marketplace.plugin.floot.prompt.prompt-list-apps",
      "prompt-edit-app": "marketplace.plugin.floot.prompt.prompt-edit-app",
    },
  },
  folk: {
    tagline: "marketplace.plugin.folk.tagline",
    description: "marketplace.plugin.folk.description",
    apps: {
      "app-folk-mcp": "marketplace.plugin.folk.app.app-folk-mcp",
    },
    prompts: {
      "prompt-find-contact": "marketplace.plugin.folk.prompt.prompt-find-contact",
      "prompt-add-note": "marketplace.plugin.folk.prompt.prompt-add-note",
      "prompt-stale-deals": "marketplace.plugin.folk.prompt.prompt-stale-deals",
    },
  },
  freee: {
    tagline: "marketplace.plugin.freee.tagline",
    description: "marketplace.plugin.freee.description",
    apps: {
      "app-freee-mcp": "marketplace.plugin.freee.app.app-freee-mcp",
    },
    prompts: {
      "prompt-monthly-pl": "marketplace.plugin.freee.prompt.prompt-monthly-pl",
      "prompt-unpaid-invoices": "marketplace.plugin.freee.prompt.prompt-unpaid-invoices",
      "prompt-draft-invoice": "marketplace.plugin.freee.prompt.prompt-draft-invoice",
    },
  },
  futu: {
    tagline: "marketplace.plugin.futu.tagline",
    description: "marketplace.plugin.futu.description",
    apps: {
      "app-futu-mcp": "marketplace.plugin.futu.app.app-futu-mcp",
    },
    prompts: {
      "prompt-quote": "marketplace.plugin.futu.prompt.prompt-quote",
      "prompt-positions": "marketplace.plugin.futu.prompt.prompt-positions",
      "prompt-watchlist": "marketplace.plugin.futu.prompt.prompt-watchlist",
    },
  },
  gitbook: {
    tagline: "marketplace.plugin.gitbook.tagline",
    description: "marketplace.plugin.gitbook.description",
    apps: {
      "app-gitbook-mcp": "marketplace.plugin.gitbook.app.app-gitbook-mcp",
    },
    prompts: {
      "prompt-search-docs": "marketplace.plugin.gitbook.prompt.prompt-search-docs",
      "prompt-outdated": "marketplace.plugin.gitbook.prompt.prompt-outdated",
      "prompt-draft-page": "marketplace.plugin.gitbook.prompt.prompt-draft-page",
    },
  },
  godaddy: {
    tagline: "marketplace.plugin.godaddy.tagline",
    description: "marketplace.plugin.godaddy.description",
    apps: {
      "app-godaddy-mcp": "marketplace.plugin.godaddy.app.app-godaddy-mcp",
    },
    prompts: {
      "prompt-availability": "marketplace.plugin.godaddy.prompt.prompt-availability",
      "prompt-suggest": "marketplace.plugin.godaddy.prompt.prompt-suggest",
      "prompt-compare": "marketplace.plugin.godaddy.prompt.prompt-compare",
    },
  },
  gojiberry: {
    tagline: "marketplace.plugin.gojiberry.tagline",
    description: "marketplace.plugin.gojiberry.description",
    apps: {
      "app-gojiberry-mcp": "marketplace.plugin.gojiberry.app.app-gojiberry-mcp",
    },
    prompts: {
      "prompt-new-leads": "marketplace.plugin.gojiberry.prompt.prompt-new-leads",
      "prompt-lead-profile": "marketplace.plugin.gojiberry.prompt.prompt-lead-profile",
      "prompt-campaign-results": "marketplace.plugin.gojiberry.prompt.prompt-campaign-results",
    },
  },
  grafana: {
    tagline: "marketplace.plugin.grafana.tagline",
    description: "marketplace.plugin.grafana.description",
    apps: {
      "app-grafana-mcp": "marketplace.plugin.grafana.app.app-grafana-mcp",
    },
    prompts: {
      "prompt-firing-alerts": "marketplace.plugin.grafana.prompt.prompt-firing-alerts",
      "prompt-error-logs": "marketplace.plugin.grafana.prompt.prompt-error-logs",
      "prompt-find-dashboard": "marketplace.plugin.grafana.prompt.prompt-find-dashboard",
    },
  },
  granola: {
    tagline: "marketplace.plugin.granola.tagline",
    description: "marketplace.plugin.granola.description",
    apps: {
      "app-granola-mcp": "marketplace.plugin.granola.app.app-granola-mcp",
    },
    prompts: {
      "prompt-week-recap": "marketplace.plugin.granola.prompt.prompt-week-recap",
      "prompt-find-note": "marketplace.plugin.granola.prompt.prompt-find-note",
      "prompt-follow-up": "marketplace.plugin.granola.prompt.prompt-follow-up",
    },
  },
  greenhouse: {
    tagline: "marketplace.plugin.greenhouse.tagline",
    description: "marketplace.plugin.greenhouse.description",
    apps: {
      "app-greenhouse-mcp": "marketplace.plugin.greenhouse.app.app-greenhouse-mcp",
    },
    prompts: {
      "prompt-open-jobs": "marketplace.plugin.greenhouse.prompt.prompt-open-jobs",
      "prompt-candidate-summary": "marketplace.plugin.greenhouse.prompt.prompt-candidate-summary",
      "prompt-stuck": "marketplace.plugin.greenhouse.prompt.prompt-stuck",
    },
  },
  guru: {
    tagline: "marketplace.plugin.guru.tagline",
    description: "marketplace.plugin.guru.description",
    apps: {
      "app-guru-mcp": "marketplace.plugin.guru.app.app-guru-mcp",
    },
    prompts: {
      "prompt-policy": "marketplace.plugin.guru.prompt.prompt-policy",
      "prompt-onboarding": "marketplace.plugin.guru.prompt.prompt-onboarding",
      "prompt-draft-card": "marketplace.plugin.guru.prompt.prompt-draft-card",
    },
  },
  harmonic: {
    tagline: "marketplace.plugin.harmonic.tagline",
    description: "marketplace.plugin.harmonic.description",
    apps: {
      "app-harmonic-mcp": "marketplace.plugin.harmonic.app.app-harmonic-mcp",
    },
    prompts: {
      "prompt-find-startups": "marketplace.plugin.harmonic.prompt.prompt-find-startups",
      "prompt-company-profile": "marketplace.plugin.harmonic.prompt.prompt-company-profile",
      "prompt-founders": "marketplace.plugin.harmonic.prompt.prompt-founders",
    },
  },
  helium10: {
    tagline: "marketplace.plugin.helium10.tagline",
    description: "marketplace.plugin.helium10.description",
    apps: {
      "app-helium10-mcp": "marketplace.plugin.helium10.app.app-helium10-mcp",
    },
    prompts: {
      "prompt-keywords": "marketplace.plugin.helium10.prompt.prompt-keywords",
      "prompt-product-research": "marketplace.plugin.helium10.prompt.prompt-product-research",
      "prompt-listing-draft": "marketplace.plugin.helium10.prompt.prompt-listing-draft",
    },
  },
  helpscout: {
    tagline: "marketplace.plugin.helpscout.tagline",
    description: "marketplace.plugin.helpscout.description",
    apps: {
      "app-helpscout-mcp": "marketplace.plugin.helpscout.app.app-helpscout-mcp",
    },
    prompts: {
      "prompt-top-issues": "marketplace.plugin.helpscout.prompt.prompt-top-issues",
      "prompt-report": "marketplace.plugin.helpscout.prompt.prompt-report",
      "prompt-find-conversation": "marketplace.plugin.helpscout.prompt.prompt-find-conversation",
    },
  },
  hex: {
    tagline: "marketplace.plugin.hex.tagline",
    description: "marketplace.plugin.hex.description",
    apps: {
      "app-hex-mcp": "marketplace.plugin.hex.app.app-hex-mcp",
    },
    prompts: {
      "prompt-find-project": "marketplace.plugin.hex.prompt.prompt-find-project",
      "prompt-question": "marketplace.plugin.hex.prompt.prompt-question",
      "prompt-explain": "marketplace.plugin.hex.prompt.prompt-explain",
    },
  },
  heyreach: {
    tagline: "marketplace.plugin.heyreach.tagline",
    description: "marketplace.plugin.heyreach.description",
    apps: {
      "app-heyreach-mcp": "marketplace.plugin.heyreach.app.app-heyreach-mcp",
    },
    prompts: {
      "prompt-campaign-stats": "marketplace.plugin.heyreach.prompt.prompt-campaign-stats",
      "prompt-replies": "marketplace.plugin.heyreach.prompt.prompt-replies",
      "prompt-draft-message": "marketplace.plugin.heyreach.prompt.prompt-draft-message",
    },
  },
  highlevel: {
    tagline: "marketplace.plugin.highlevel.tagline",
    description: "marketplace.plugin.highlevel.description",
    apps: {
      "app-highlevel-mcp": "marketplace.plugin.highlevel.app.app-highlevel-mcp",
    },
    prompts: {
      "prompt-new-leads": "marketplace.plugin.highlevel.prompt.prompt-new-leads",
      "prompt-pipeline": "marketplace.plugin.highlevel.prompt.prompt-pipeline",
      "prompt-appointments": "marketplace.plugin.highlevel.prompt.prompt-appointments",
    },
  },
  hospitable: {
    tagline: "marketplace.plugin.hospitable.tagline",
    description: "marketplace.plugin.hospitable.description",
    apps: {
      "app-hospitable-mcp": "marketplace.plugin.hospitable.app.app-hospitable-mcp",
    },
    prompts: {
      "prompt-check-ins": "marketplace.plugin.hospitable.prompt.prompt-check-ins",
      "prompt-guest-inbox": "marketplace.plugin.hospitable.prompt.prompt-guest-inbox",
      "prompt-draft-reply": "marketplace.plugin.hospitable.prompt.prompt-draft-reply",
    },
  },
  hostinger: {
    tagline: "marketplace.plugin.hostinger.tagline",
    description: "marketplace.plugin.hostinger.description",
    apps: {
      "app-hostinger-mcp": "marketplace.plugin.hostinger.app.app-hostinger-mcp",
    },
    prompts: {
      "prompt-domains": "marketplace.plugin.hostinger.prompt.prompt-domains",
      "prompt-dns": "marketplace.plugin.hostinger.prompt.prompt-dns",
      "prompt-vps": "marketplace.plugin.hostinger.prompt.prompt-vps",
    },
  },
  hubspot: {
    tagline: "marketplace.plugin.hubspot.tagline",
    description: "marketplace.plugin.hubspot.description",
    apps: {
      "app-hubspot-mcp": "marketplace.plugin.hubspot.app.app-hubspot-mcp",
    },
    prompts: {
      "prompt-deals": "marketplace.plugin.hubspot.prompt.prompt-deals",
      "prompt-contact": "marketplace.plugin.hubspot.prompt.prompt-contact",
      "prompt-note": "marketplace.plugin.hubspot.prompt.prompt-note",
    },
  },
  ibkr: {
    tagline: "marketplace.plugin.ibkr.tagline",
    description: "marketplace.plugin.ibkr.description",
    apps: {
      "app-ibkr-mcp": "marketplace.plugin.ibkr.app.app-ibkr-mcp",
    },
    prompts: {
      "prompt-positions": "marketplace.plugin.ibkr.prompt.prompt-positions",
      "prompt-balances": "marketplace.plugin.ibkr.prompt.prompt-balances",
      "prompt-quote": "marketplace.plugin.ibkr.prompt.prompt-quote",
    },
  },
  ifttt: {
    tagline: "marketplace.plugin.ifttt.tagline",
    description: "marketplace.plugin.ifttt.description",
    apps: {
      "app-ifttt-mcp": "marketplace.plugin.ifttt.app.app-ifttt-mcp",
    },
    prompts: {
      "prompt-services": "marketplace.plugin.ifttt.prompt.prompt-services",
      "prompt-ideas": "marketplace.plugin.ifttt.prompt.prompt-ideas",
      "prompt-draft-applet": "marketplace.plugin.ifttt.prompt.prompt-draft-applet",
    },
  },
  incidentio: {
    tagline: "marketplace.plugin.incidentio.tagline",
    description: "marketplace.plugin.incidentio.description",
    apps: {
      "app-incidentio-mcp": "marketplace.plugin.incidentio.app.app-incidentio-mcp",
    },
    prompts: {
      "prompt-open-incidents": "marketplace.plugin.incidentio.prompt.prompt-open-incidents",
      "prompt-on-call": "marketplace.plugin.incidentio.prompt.prompt-on-call",
      "prompt-incident-summary": "marketplace.plugin.incidentio.prompt.prompt-incident-summary",
    },
  },
  instantly: {
    tagline: "marketplace.plugin.instantly.tagline",
    description: "marketplace.plugin.instantly.description",
    apps: {
      "app-instantly-mcp": "marketplace.plugin.instantly.app.app-instantly-mcp",
    },
    prompts: {
      "prompt-campaign-stats": "marketplace.plugin.instantly.prompt.prompt-campaign-stats",
      "prompt-leads": "marketplace.plugin.instantly.prompt.prompt-leads",
      "prompt-draft-sequence": "marketplace.plugin.instantly.prompt.prompt-draft-sequence",
    },
  },
  intercom: {
    tagline: "marketplace.plugin.intercom.tagline",
    description: "marketplace.plugin.intercom.description",
    apps: {
      "app-intercom-mcp": "marketplace.plugin.intercom.app.app-intercom-mcp",
    },
    prompts: {
      "prompt-open-conversations": "marketplace.plugin.intercom.prompt.prompt-open-conversations",
      "prompt-customer": "marketplace.plugin.intercom.prompt.prompt-customer",
      "prompt-themes": "marketplace.plugin.intercom.prompt.prompt-themes",
    },
  },
  invideo: {
    tagline: "marketplace.plugin.invideo.tagline",
    description: "marketplace.plugin.invideo.description",
    apps: {
      "app-invideo-mcp": "marketplace.plugin.invideo.app.app-invideo-mcp",
    },
    prompts: {
      "prompt-explainer": "marketplace.plugin.invideo.prompt.prompt-explainer",
      "prompt-script": "marketplace.plugin.invideo.prompt.prompt-script",
      "prompt-social": "marketplace.plugin.invideo.prompt.prompt-social",
    },
  },
  jobtread: {
    tagline: "marketplace.plugin.jobtread.tagline",
    description: "marketplace.plugin.jobtread.description",
    apps: {
      "app-jobtread-mcp": "marketplace.plugin.jobtread.app.app-jobtread-mcp",
    },
    prompts: {
      "prompt-active-jobs": "marketplace.plugin.jobtread.prompt.prompt-active-jobs",
      "prompt-budget": "marketplace.plugin.jobtread.prompt.prompt-budget",
      "prompt-daily-log": "marketplace.plugin.jobtread.prompt.prompt-daily-log",
    },
  },
  kajabi: {
    tagline: "marketplace.plugin.kajabi.tagline",
    description: "marketplace.plugin.kajabi.description",
    apps: {
      "app-kajabi-mcp": "marketplace.plugin.kajabi.app.app-kajabi-mcp",
    },
    prompts: {
      "prompt-products": "marketplace.plugin.kajabi.prompt.prompt-products",
      "prompt-contacts": "marketplace.plugin.kajabi.prompt.prompt-contacts",
      "prompt-course-outline": "marketplace.plugin.kajabi.prompt.prompt-course-outline",
    },
  },
  kensho: {
    tagline: "marketplace.plugin.kensho.tagline",
    description: "marketplace.plugin.kensho.description",
    apps: {
      "app-kensho-mcp": "marketplace.plugin.kensho.app.app-kensho-mcp",
    },
    prompts: {
      "prompt-financials": "marketplace.plugin.kensho.prompt.prompt-financials",
      "prompt-transcript": "marketplace.plugin.kensho.prompt.prompt-transcript",
      "prompt-compare": "marketplace.plugin.kensho.prompt.prompt-compare",
    },
  },
  kit: {
    tagline: "marketplace.plugin.kit.tagline",
    description: "marketplace.plugin.kit.description",
    apps: {
      "app-kit-mcp": "marketplace.plugin.kit.app.app-kit-mcp",
    },
    prompts: {
      "prompt-growth": "marketplace.plugin.kit.prompt.prompt-growth",
      "prompt-broadcast-stats": "marketplace.plugin.kit.prompt.prompt-broadcast-stats",
      "prompt-draft-broadcast": "marketplace.plugin.kit.prompt.prompt-draft-broadcast",
    },
  },
  klaviyo: {
    tagline: "marketplace.plugin.klaviyo.tagline",
    description: "marketplace.plugin.klaviyo.description",
    apps: {
      "app-klaviyo-mcp": "marketplace.plugin.klaviyo.app.app-klaviyo-mcp",
    },
    prompts: {
      "prompt-campaign-report": "marketplace.plugin.klaviyo.prompt.prompt-campaign-report",
      "prompt-flows": "marketplace.plugin.klaviyo.prompt.prompt-flows",
      "prompt-draft-campaign": "marketplace.plugin.klaviyo.prompt.prompt-draft-campaign",
    },
  },
  knowify: {
    tagline: "marketplace.plugin.knowify.tagline",
    description: "marketplace.plugin.knowify.description",
    apps: {
      "app-knowify-mcp": "marketplace.plugin.knowify.app.app-knowify-mcp",
    },
    prompts: {
      "prompt-active-jobs": "marketplace.plugin.knowify.prompt.prompt-active-jobs",
      "prompt-unpaid": "marketplace.plugin.knowify.prompt.prompt-unpaid",
      "prompt-estimate": "marketplace.plugin.knowify.prompt.prompt-estimate",
    },
  },
  krisp: {
    tagline: "marketplace.plugin.krisp.tagline",
    description: "marketplace.plugin.krisp.description",
    apps: {
      "app-krisp-mcp": "marketplace.plugin.krisp.app.app-krisp-mcp",
    },
    prompts: {
      "prompt-action-items": "marketplace.plugin.krisp.prompt.prompt-action-items",
      "prompt-meeting-summary": "marketplace.plugin.krisp.prompt.prompt-meeting-summary",
      "prompt-upcoming": "marketplace.plugin.krisp.prompt.prompt-upcoming",
    },
  },
  lark: {
    tagline: "marketplace.plugin.lark.tagline",
    description: "marketplace.plugin.lark.description",
    apps: {
      "app-lark-mcp": "marketplace.plugin.lark.app.app-lark-mcp",
    },
    prompts: {
      "prompt-find-doc": "marketplace.plugin.lark.prompt.prompt-find-doc",
      "prompt-chat-summary": "marketplace.plugin.lark.prompt.prompt-chat-summary",
      "prompt-draft-doc": "marketplace.plugin.lark.prompt.prompt-draft-doc",
    },
  },
  launchdarkly: {
    tagline: "marketplace.plugin.launchdarkly.tagline",
    description: "marketplace.plugin.launchdarkly.description",
    apps: {
      "app-launchdarkly-mcp": "marketplace.plugin.launchdarkly.app.app-launchdarkly-mcp",
    },
    prompts: {
      "prompt-stale-flags": "marketplace.plugin.launchdarkly.prompt.prompt-stale-flags",
      "prompt-flag-status": "marketplace.plugin.launchdarkly.prompt.prompt-flag-status",
      "prompt-new-flag": "marketplace.plugin.launchdarkly.prompt.prompt-new-flag",
    },
  },
  lemlist: {
    tagline: "marketplace.plugin.lemlist.tagline",
    description: "marketplace.plugin.lemlist.description",
    apps: {
      "app-lemlist-mcp": "marketplace.plugin.lemlist.app.app-lemlist-mcp",
    },
    prompts: {
      "prompt-campaign-stats": "marketplace.plugin.lemlist.prompt.prompt-campaign-stats",
      "prompt-interested": "marketplace.plugin.lemlist.prompt.prompt-interested",
      "prompt-draft-sequence": "marketplace.plugin.lemlist.prompt.prompt-draft-sequence",
    },
  },
  littlebird: {
    tagline: "marketplace.plugin.littlebird.tagline",
    description: "marketplace.plugin.littlebird.description",
    apps: {
      "app-littlebird-mcp": "marketplace.plugin.littlebird.app.app-littlebird-mcp",
    },
    prompts: {
      "prompt-decisions": "marketplace.plugin.littlebird.prompt.prompt-decisions",
      "prompt-recap": "marketplace.plugin.littlebird.prompt.prompt-recap",
      "prompt-context": "marketplace.plugin.littlebird.prompt.prompt-context",
    },
  },
  localmcp: {
    tagline: "marketplace.plugin.localmcp.tagline",
    description: "marketplace.plugin.localmcp.description",
    apps: {
      "app-localmcp-mcp": "marketplace.plugin.localmcp.app.app-localmcp-mcp",
    },
    prompts: {
      "prompt-calendar": "marketplace.plugin.localmcp.prompt.prompt-calendar",
      "prompt-unread-mail": "marketplace.plugin.localmcp.prompt.prompt-unread-mail",
      "prompt-draft-mail": "marketplace.plugin.localmcp.prompt.prompt-draft-mail",
    },
  },
  longbridge: {
    tagline: "marketplace.plugin.longbridge.tagline",
    description: "marketplace.plugin.longbridge.description",
    apps: {
      "app-longbridge-mcp": "marketplace.plugin.longbridge.app.app-longbridge-mcp",
    },
    prompts: {
      "prompt-positions": "marketplace.plugin.longbridge.prompt.prompt-positions",
      "prompt-quote": "marketplace.plugin.longbridge.prompt.prompt-quote",
      "prompt-watch": "marketplace.plugin.longbridge.prompt.prompt-watch",
    },
  },
  lovable: {
    tagline: "marketplace.plugin.lovable.tagline",
    description: "marketplace.plugin.lovable.description",
    apps: {
      "app-lovable-mcp": "marketplace.plugin.lovable.app.app-lovable-mcp",
    },
    prompts: {
      "prompt-projects": "marketplace.plugin.lovable.prompt.prompt-projects",
      "prompt-new-app": "marketplace.plugin.lovable.prompt.prompt-new-app",
      "prompt-change": "marketplace.plugin.lovable.prompt.prompt-change",
    },
  },
  lusha: {
    tagline: "marketplace.plugin.lusha.tagline",
    description: "marketplace.plugin.lusha.description",
    apps: {
      "app-lusha-mcp": "marketplace.plugin.lusha.app.app-lusha-mcp",
    },
    prompts: {
      "prompt-company": "marketplace.plugin.lusha.prompt.prompt-company",
      "prompt-prospects": "marketplace.plugin.lusha.prompt.prompt-prospects",
      "prompt-enrich": "marketplace.plugin.lusha.prompt.prompt-enrich",
    },
  },
  magicpatterns: {
    tagline: "marketplace.plugin.magicpatterns.tagline",
    description: "marketplace.plugin.magicpatterns.description",
    apps: {
      "app-magicpatterns-mcp": "marketplace.plugin.magicpatterns.app.app-magicpatterns-mcp",
    },
    prompts: {
      "prompt-dashboard": "marketplace.plugin.magicpatterns.prompt.prompt-dashboard",
      "prompt-iterate": "marketplace.plugin.magicpatterns.prompt.prompt-iterate",
      "prompt-code": "marketplace.plugin.magicpatterns.prompt.prompt-code",
    },
  },
  magnific: {
    tagline: "marketplace.plugin.magnific.tagline",
    description: "marketplace.plugin.magnific.description",
    apps: {
      "app-magnific-mcp": "marketplace.plugin.magnific.app.app-magnific-mcp",
    },
    prompts: {
      "prompt-hero-image": "marketplace.plugin.magnific.prompt.prompt-hero-image",
      "prompt-upscale": "marketplace.plugin.magnific.prompt.prompt-upscale",
      "prompt-variations": "marketplace.plugin.magnific.prompt.prompt-variations",
    },
  },
  mailerlite: {
    tagline: "marketplace.plugin.mailerlite.tagline",
    description: "marketplace.plugin.mailerlite.description",
    apps: {
      "app-mailerlite-mcp": "marketplace.plugin.mailerlite.app.app-mailerlite-mcp",
    },
    prompts: {
      "prompt-campaign-stats": "marketplace.plugin.mailerlite.prompt.prompt-campaign-stats",
      "prompt-groups": "marketplace.plugin.mailerlite.prompt.prompt-groups",
      "prompt-draft-campaign": "marketplace.plugin.mailerlite.prompt.prompt-draft-campaign",
    },
  },
  make: {
    tagline: "marketplace.plugin.make.tagline",
    description: "marketplace.plugin.make.description",
    apps: {
      "app-make-mcp": "marketplace.plugin.make.app.app-make-mcp",
    },
    prompts: {
      "prompt-scenarios": "marketplace.plugin.make.prompt.prompt-scenarios",
      "prompt-explain": "marketplace.plugin.make.prompt.prompt-explain",
      "prompt-inputs": "marketplace.plugin.make.prompt.prompt-inputs",
    },
  },
  massive: {
    tagline: "marketplace.plugin.massive.tagline",
    description: "marketplace.plugin.massive.description",
    apps: {
      "app-massive-mcp": "marketplace.plugin.massive.app.app-massive-mcp",
    },
    prompts: {
      "prompt-daily-bars": "marketplace.plugin.massive.prompt.prompt-daily-bars",
      "prompt-compare": "marketplace.plugin.massive.prompt.prompt-compare",
      "prompt-crypto": "marketplace.plugin.massive.prompt.prompt-crypto",
    },
  },
  mem: {
    tagline: "marketplace.plugin.mem.tagline",
    description: "marketplace.plugin.mem.description",
    apps: {
      "app-mem-mcp": "marketplace.plugin.mem.app.app-mem-mcp",
    },
    prompts: {
      "prompt-find-notes": "marketplace.plugin.mem.prompt.prompt-find-notes",
      "prompt-new-note": "marketplace.plugin.mem.prompt.prompt-new-note",
      "prompt-collection": "marketplace.plugin.mem.prompt.prompt-collection",
    },
  },
  mem0: {
    tagline: "marketplace.plugin.mem0.tagline",
    description: "marketplace.plugin.mem0.description",
    apps: {
      "app-mem0-mcp": "marketplace.plugin.mem0.app.app-mem0-mcp",
    },
    prompts: {
      "prompt-recall": "marketplace.plugin.mem0.prompt.prompt-recall",
      "prompt-save": "marketplace.plugin.mem0.prompt.prompt-save",
      "prompt-clean": "marketplace.plugin.mem0.prompt.prompt-clean",
    },
  },
  mercury: {
    tagline: "marketplace.plugin.mercury.tagline",
    description: "marketplace.plugin.mercury.description",
    apps: {
      "app-mercury-mcp": "marketplace.plugin.mercury.app.app-mercury-mcp",
    },
    prompts: {
      "prompt-balances": "marketplace.plugin.mercury.prompt.prompt-balances",
      "prompt-spend": "marketplace.plugin.mercury.prompt.prompt-spend",
      "prompt-receipts": "marketplace.plugin.mercury.prompt.prompt-receipts",
    },
  },
  "meta-ads": {
    tagline: "marketplace.plugin.meta-ads.tagline",
    description: "marketplace.plugin.meta-ads.description",
    apps: {
      "app-meta-ads-mcp": "marketplace.plugin.meta-ads.app.app-meta-ads-mcp",
    },
    prompts: {
      "prompt-performance": "marketplace.plugin.meta-ads.prompt.prompt-performance",
      "prompt-underperform": "marketplace.plugin.meta-ads.prompt.prompt-underperform",
      "prompt-draft-ad": "marketplace.plugin.meta-ads.prompt.prompt-draft-ad",
    },
  },
  metricool: {
    tagline: "marketplace.plugin.metricool.tagline",
    description: "marketplace.plugin.metricool.description",
    apps: {
      "app-metricool-mcp": "marketplace.plugin.metricool.app.app-metricool-mcp",
    },
    prompts: {
      "prompt-best-posts": "marketplace.plugin.metricool.prompt.prompt-best-posts",
      "prompt-best-time": "marketplace.plugin.metricool.prompt.prompt-best-time",
      "prompt-draft-post": "marketplace.plugin.metricool.prompt.prompt-draft-post",
    },
  },
  miro: {
    tagline: "marketplace.plugin.miro.tagline",
    description: "marketplace.plugin.miro.description",
    apps: {
      "app-miro-mcp": "marketplace.plugin.miro.app.app-miro-mcp",
    },
    prompts: {
      "prompt-summarize-board": "marketplace.plugin.miro.prompt.prompt-summarize-board",
      "prompt-flowchart": "marketplace.plugin.miro.prompt.prompt-flowchart",
      "prompt-board-to-spec": "marketplace.plugin.miro.prompt.prompt-board-to-spec",
    },
  },
  mixpanel: {
    tagline: "marketplace.plugin.mixpanel.tagline",
    description: "marketplace.plugin.mixpanel.description",
    apps: {
      "app-mixpanel-mcp": "marketplace.plugin.mixpanel.app.app-mixpanel-mcp",
    },
    prompts: {
      "prompt-signups": "marketplace.plugin.mixpanel.prompt.prompt-signups",
      "prompt-funnel": "marketplace.plugin.mixpanel.prompt.prompt-funnel",
      "prompt-retention": "marketplace.plugin.mixpanel.prompt.prompt-retention",
    },
  },
  mobbin: {
    tagline: "marketplace.plugin.mobbin.tagline",
    description: "marketplace.plugin.mobbin.description",
    apps: {
      "app-mobbin-mcp": "marketplace.plugin.mobbin.app.app-mobbin-mcp",
    },
    prompts: {
      "prompt-onboarding": "marketplace.plugin.mobbin.prompt.prompt-onboarding",
      "prompt-paywall": "marketplace.plugin.mobbin.prompt.prompt-paywall",
      "prompt-compare": "marketplace.plugin.mobbin.prompt.prompt-compare",
    },
  },
  monarch: {
    tagline: "marketplace.plugin.monarch.tagline",
    description: "marketplace.plugin.monarch.description",
    apps: {
      "app-monarch-mcp": "marketplace.plugin.monarch.app.app-monarch-mcp",
    },
    prompts: {
      "prompt-spending": "marketplace.plugin.monarch.prompt.prompt-spending",
      "prompt-budget": "marketplace.plugin.monarch.prompt.prompt-budget",
      "prompt-cash-flow": "marketplace.plugin.monarch.prompt.prompt-cash-flow",
    },
  },
  monday: {
    tagline: "marketplace.plugin.monday.tagline",
    description: "marketplace.plugin.monday.description",
    apps: {
      "app-monday-mcp": "marketplace.plugin.monday.app.app-monday-mcp",
    },
    prompts: {
      "prompt-my-items": "marketplace.plugin.monday.prompt.prompt-my-items",
      "prompt-stuck": "marketplace.plugin.monday.prompt.prompt-stuck",
      "prompt-new-item": "marketplace.plugin.monday.prompt.prompt-new-item",
    },
  },
  moomoo: {
    tagline: "marketplace.plugin.moomoo.tagline",
    description: "marketplace.plugin.moomoo.description",
    apps: {
      "app-moomoo-mcp": "marketplace.plugin.moomoo.app.app-moomoo-mcp",
    },
    prompts: {
      "prompt-quote": "marketplace.plugin.moomoo.prompt.prompt-quote",
      "prompt-positions": "marketplace.plugin.moomoo.prompt.prompt-positions",
      "prompt-orders": "marketplace.plugin.moomoo.prompt.prompt-orders",
    },
  },
  mural: {
    tagline: "marketplace.plugin.mural.tagline",
    description: "marketplace.plugin.mural.description",
    apps: {
      "app-mural-mcp": "marketplace.plugin.mural.app.app-mural-mcp",
    },
    prompts: {
      "prompt-summarize": "marketplace.plugin.mural.prompt.prompt-summarize",
      "prompt-cluster": "marketplace.plugin.mural.prompt.prompt-cluster",
      "prompt-journey": "marketplace.plugin.mural.prompt.prompt-journey",
    },
  },
  navan: {
    tagline: "marketplace.plugin.navan.tagline",
    description: "marketplace.plugin.navan.description",
    apps: {
      "app-navan-mcp": "marketplace.plugin.navan.app.app-navan-mcp",
    },
    prompts: {
      "prompt-travel-spend": "marketplace.plugin.navan.prompt.prompt-travel-spend",
      "prompt-out-of-policy": "marketplace.plugin.navan.prompt.prompt-out-of-policy",
      "prompt-top-vendors": "marketplace.plugin.navan.prompt.prompt-top-vendors",
    },
  },
  northbeam: {
    tagline: "marketplace.plugin.northbeam.tagline",
    description: "marketplace.plugin.northbeam.description",
    apps: {
      "app-northbeam-mcp": "marketplace.plugin.northbeam.app.app-northbeam-mcp",
    },
    prompts: {
      "prompt-roas": "marketplace.plugin.northbeam.prompt.prompt-roas",
      "prompt-campaigns": "marketplace.plugin.northbeam.prompt.prompt-campaigns",
      "prompt-spend-trend": "marketplace.plugin.northbeam.prompt.prompt-spend-trend",
    },
  },
  omneky: {
    tagline: "marketplace.plugin.omneky.tagline",
    description: "marketplace.plugin.omneky.description",
    apps: {
      "app-omneky-mcp": "marketplace.plugin.omneky.app.app-omneky-mcp",
    },
    prompts: {
      "prompt-brand": "marketplace.plugin.omneky.prompt.prompt-brand",
      "prompt-image-ads": "marketplace.plugin.omneky.prompt.prompt-image-ads",
      "prompt-ad-copy": "marketplace.plugin.omneky.prompt.prompt-ad-copy",
    },
  },
  openart: {
    tagline: "marketplace.plugin.openart.tagline",
    description: "marketplace.plugin.openart.description",
    apps: {
      "app-openart-mcp": "marketplace.plugin.openart.app.app-openart-mcp",
    },
    prompts: {
      "prompt-image": "marketplace.plugin.openart.prompt.prompt-image",
      "prompt-video": "marketplace.plugin.openart.prompt.prompt-video",
      "prompt-variations": "marketplace.plugin.openart.prompt.prompt-variations",
    },
  },
  opusclip: {
    tagline: "marketplace.plugin.opusclip.tagline",
    description: "marketplace.plugin.opusclip.description",
    apps: {
      "app-opusclip-mcp": "marketplace.plugin.opusclip.app.app-opusclip-mcp",
    },
    prompts: {
      "prompt-clip": "marketplace.plugin.opusclip.prompt.prompt-clip",
      "prompt-projects": "marketplace.plugin.opusclip.prompt.prompt-projects",
      "prompt-best-clips": "marketplace.plugin.opusclip.prompt.prompt-best-clips",
    },
  },
  otter: {
    tagline: "marketplace.plugin.otter.tagline",
    description: "marketplace.plugin.otter.description",
    apps: {
      "app-otter-mcp": "marketplace.plugin.otter.app.app-otter-mcp",
    },
    prompts: {
      "prompt-last-meeting": "marketplace.plugin.otter.prompt.prompt-last-meeting",
      "prompt-search": "marketplace.plugin.otter.prompt.prompt-search",
      "prompt-follow-up": "marketplace.plugin.otter.prompt.prompt-follow-up",
    },
  },
  pandadoc: {
    tagline: "marketplace.plugin.pandadoc.tagline",
    description: "marketplace.plugin.pandadoc.description",
    apps: {
      "app-pandadoc-mcp": "marketplace.plugin.pandadoc.app.app-pandadoc-mcp",
    },
    prompts: {
      "prompt-status": "marketplace.plugin.pandadoc.prompt.prompt-status",
      "prompt-templates": "marketplace.plugin.pandadoc.prompt.prompt-templates",
      "prompt-draft": "marketplace.plugin.pandadoc.prompt.prompt-draft",
    },
  },
  parallel: {
    tagline: "marketplace.plugin.parallel.tagline",
    description: "marketplace.plugin.parallel.description",
    apps: {
      "app-parallel-mcp": "marketplace.plugin.parallel.app.app-parallel-mcp",
    },
    prompts: {
      "prompt-search": "marketplace.plugin.parallel.prompt.prompt-search",
      "prompt-extract": "marketplace.plugin.parallel.prompt.prompt-extract",
      "prompt-question": "marketplace.plugin.parallel.prompt.prompt-question",
    },
  },
  pennylane: {
    tagline: "marketplace.plugin.pennylane.tagline",
    description: "marketplace.plugin.pennylane.description",
    apps: {
      "app-pennylane-mcp": "marketplace.plugin.pennylane.app.app-pennylane-mcp",
    },
    prompts: {
      "prompt-unpaid": "marketplace.plugin.pennylane.prompt.prompt-unpaid",
      "prompt-expenses": "marketplace.plugin.pennylane.prompt.prompt-expenses",
      "prompt-revenue": "marketplace.plugin.pennylane.prompt.prompt-revenue",
    },
  },
  picsart: {
    tagline: "marketplace.plugin.picsart.tagline",
    description: "marketplace.plugin.picsart.description",
    apps: {
      "app-picsart-mcp": "marketplace.plugin.picsart.app.app-picsart-mcp",
    },
    prompts: {
      "prompt-remove-bg": "marketplace.plugin.picsart.prompt.prompt-remove-bg",
      "prompt-upscale": "marketplace.plugin.picsart.prompt.prompt-upscale",
      "prompt-generate": "marketplace.plugin.picsart.prompt.prompt-generate",
    },
  },
  pipedrive: {
    tagline: "marketplace.plugin.pipedrive.tagline",
    description: "marketplace.plugin.pipedrive.description",
    apps: {
      "app-pipedrive-mcp": "marketplace.plugin.pipedrive.app.app-pipedrive-mcp",
    },
    prompts: {
      "prompt-pipeline": "marketplace.plugin.pipedrive.prompt.prompt-pipeline",
      "prompt-stale": "marketplace.plugin.pipedrive.prompt.prompt-stale",
      "prompt-activity": "marketplace.plugin.pipedrive.prompt.prompt-activity",
    },
  },
  planetscale: {
    tagline: "marketplace.plugin.planetscale.tagline",
    description: "marketplace.plugin.planetscale.description",
    apps: {
      "app-planetscale-mcp": "marketplace.plugin.planetscale.app.app-planetscale-mcp",
    },
    prompts: {
      "prompt-databases": "marketplace.plugin.planetscale.prompt.prompt-databases",
      "prompt-slow-queries": "marketplace.plugin.planetscale.prompt.prompt-slow-queries",
      "prompt-schema": "marketplace.plugin.planetscale.prompt.prompt-schema",
    },
  },
  planningcenter: {
    tagline: "marketplace.plugin.planningcenter.tagline",
    description: "marketplace.plugin.planningcenter.description",
    apps: {
      "app-planningcenter-mcp": "marketplace.plugin.planningcenter.app.app-planningcenter-mcp",
    },
    prompts: {
      "prompt-sunday": "marketplace.plugin.planningcenter.prompt.prompt-sunday",
      "prompt-checkins": "marketplace.plugin.planningcenter.prompt.prompt-checkins",
      "prompt-groups": "marketplace.plugin.planningcenter.prompt.prompt-groups",
    },
  },
  plaud: {
    tagline: "marketplace.plugin.plaud.tagline",
    description: "marketplace.plugin.plaud.description",
    apps: {
      "app-plaud-mcp": "marketplace.plugin.plaud.app.app-plaud-mcp",
    },
    prompts: {
      "prompt-latest": "marketplace.plugin.plaud.prompt.prompt-latest",
      "prompt-search": "marketplace.plugin.plaud.prompt.prompt-search",
      "prompt-notes": "marketplace.plugin.plaud.prompt.prompt-notes",
    },
  },
  postman: {
    tagline: "marketplace.plugin.postman.tagline",
    description: "marketplace.plugin.postman.description",
    apps: {
      "app-postman-mcp": "marketplace.plugin.postman.app.app-postman-mcp",
    },
    prompts: {
      "prompt-collections": "marketplace.plugin.postman.prompt.prompt-collections",
      "prompt-document": "marketplace.plugin.postman.prompt.prompt-document",
      "prompt-new-request": "marketplace.plugin.postman.prompt.prompt-new-request",
    },
  },
  profound: {
    tagline: "marketplace.plugin.profound.tagline",
    description: "marketplace.plugin.profound.description",
    apps: {
      "app-profound-mcp": "marketplace.plugin.profound.app.app-profound-mcp",
    },
    prompts: {
      "prompt-visibility": "marketplace.plugin.profound.prompt.prompt-visibility",
      "prompt-citations": "marketplace.plugin.profound.prompt.prompt-citations",
      "prompt-competitors": "marketplace.plugin.profound.prompt.prompt-competitors",
    },
  },
  public: {
    tagline: "marketplace.plugin.public.tagline",
    description: "marketplace.plugin.public.description",
    apps: {
      "app-public-mcp": "marketplace.plugin.public.app.app-public-mcp",
    },
    prompts: {
      "prompt-portfolio": "marketplace.plugin.public.prompt.prompt-portfolio",
      "prompt-quotes": "marketplace.plugin.public.prompt.prompt-quotes",
      "prompt-orders": "marketplace.plugin.public.prompt.prompt-orders",
    },
  },
  pylon: {
    tagline: "marketplace.plugin.pylon.tagline",
    description: "marketplace.plugin.pylon.description",
    apps: {
      "app-pylon-mcp": "marketplace.plugin.pylon.app.app-pylon-mcp",
    },
    prompts: {
      "prompt-waiting": "marketplace.plugin.pylon.prompt.prompt-waiting",
      "prompt-account-issues": "marketplace.plugin.pylon.prompt.prompt-account-issues",
      "prompt-draft-reply": "marketplace.plugin.pylon.prompt.prompt-draft-reply",
    },
  },
  qonto: {
    tagline: "marketplace.plugin.qonto.tagline",
    description: "marketplace.plugin.qonto.description",
    apps: {
      "app-qonto-mcp": "marketplace.plugin.qonto.app.app-qonto-mcp",
    },
    prompts: {
      "prompt-balances": "marketplace.plugin.qonto.prompt.prompt-balances",
      "prompt-missing-receipts": "marketplace.plugin.qonto.prompt.prompt-missing-receipts",
      "prompt-spend-categories": "marketplace.plugin.qonto.prompt.prompt-spend-categories",
    },
  },
  quo: {
    tagline: "marketplace.plugin.quo.tagline",
    description: "marketplace.plugin.quo.description",
    apps: {
      "app-quo-mcp": "marketplace.plugin.quo.app.app-quo-mcp",
    },
    prompts: {
      "prompt-missed-calls": "marketplace.plugin.quo.prompt.prompt-missed-calls",
      "prompt-last-call": "marketplace.plugin.quo.prompt.prompt-last-call",
      "prompt-draft-text": "marketplace.plugin.quo.prompt.prompt-draft-text",
    },
  },
  raindrop: {
    tagline: "marketplace.plugin.raindrop.tagline",
    description: "marketplace.plugin.raindrop.description",
    apps: {
      "app-raindrop-mcp": "marketplace.plugin.raindrop.app.app-raindrop-mcp",
    },
    prompts: {
      "prompt-find-saved": "marketplace.plugin.raindrop.prompt.prompt-find-saved",
      "prompt-untagged": "marketplace.plugin.raindrop.prompt.prompt-untagged",
      "prompt-highlights": "marketplace.plugin.raindrop.prompt.prompt-highlights",
    },
  },
  ramp: {
    tagline: "marketplace.plugin.ramp.tagline",
    description: "marketplace.plugin.ramp.description",
    apps: {
      "app-ramp-mcp": "marketplace.plugin.ramp.app.app-ramp-mcp",
    },
    prompts: {
      "prompt-missing-receipts": "marketplace.plugin.ramp.prompt.prompt-missing-receipts",
      "prompt-department-spend": "marketplace.plugin.ramp.prompt.prompt-department-spend",
      "prompt-bills": "marketplace.plugin.ramp.prompt.prompt-bills",
    },
  },
  readai: {
    tagline: "marketplace.plugin.readai.tagline",
    description: "marketplace.plugin.readai.description",
    apps: {
      "app-readai-mcp": "marketplace.plugin.readai.app.app-readai-mcp",
    },
    prompts: {
      "prompt-yesterday": "marketplace.plugin.readai.prompt.prompt-yesterday",
      "prompt-action-items": "marketplace.plugin.readai.prompt.prompt-action-items",
      "prompt-decision": "marketplace.plugin.readai.prompt.prompt-decision",
    },
  },
  readwise: {
    tagline: "marketplace.plugin.readwise.tagline",
    description: "marketplace.plugin.readwise.description",
    apps: {
      "app-readwise-mcp": "marketplace.plugin.readwise.app.app-readwise-mcp",
    },
    prompts: {
      "prompt-topic-highlights": "marketplace.plugin.readwise.prompt.prompt-topic-highlights",
      "prompt-unread": "marketplace.plugin.readwise.prompt.prompt-unread",
      "prompt-book-summary": "marketplace.plugin.readwise.prompt.prompt-book-summary",
    },
  },
  refero: {
    tagline: "marketplace.plugin.refero.tagline",
    description: "marketplace.plugin.refero.description",
    apps: {
      "app-refero-mcp": "marketplace.plugin.refero.app.app-refero-mcp",
    },
    prompts: {
      "prompt-onboarding": "marketplace.plugin.refero.prompt.prompt-onboarding",
      "prompt-pricing": "marketplace.plugin.refero.prompt.prompt-pricing",
      "prompt-empty-states": "marketplace.plugin.refero.prompt.prompt-empty-states",
    },
  },
  restream: {
    tagline: "marketplace.plugin.restream.tagline",
    description: "marketplace.plugin.restream.description",
    apps: {
      "app-restream-mcp": "marketplace.plugin.restream.app.app-restream-mcp",
    },
    prompts: {
      "prompt-upcoming": "marketplace.plugin.restream.prompt.prompt-upcoming",
      "prompt-viewers": "marketplace.plugin.restream.prompt.prompt-viewers",
      "prompt-recordings": "marketplace.plugin.restream.prompt.prompt-recordings",
    },
  },
  riverside: {
    tagline: "marketplace.plugin.riverside.tagline",
    description: "marketplace.plugin.riverside.description",
    apps: {
      "app-riverside-mcp": "marketplace.plugin.riverside.app.app-riverside-mcp",
    },
    prompts: {
      "prompt-find-topic": "marketplace.plugin.riverside.prompt.prompt-find-topic",
      "prompt-clip-ideas": "marketplace.plugin.riverside.prompt.prompt-clip-ideas",
      "prompt-transcript-summary": "marketplace.plugin.riverside.prompt.prompt-transcript-summary",
    },
  },
  roam: {
    tagline: "marketplace.plugin.roam.tagline",
    description: "marketplace.plugin.roam.description",
    apps: {
      "app-roam-mcp": "marketplace.plugin.roam.app.app-roam-mcp",
    },
    prompts: {
      "prompt-daily-notes": "marketplace.plugin.roam.prompt.prompt-daily-notes",
      "prompt-backlinks": "marketplace.plugin.roam.prompt.prompt-backlinks",
      "prompt-add-notes": "marketplace.plugin.roam.prompt.prompt-add-notes",
    },
  },
  runpod: {
    tagline: "marketplace.plugin.runpod.tagline",
    description: "marketplace.plugin.runpod.description",
    apps: {
      "app-runpod-mcp": "marketplace.plugin.runpod.app.app-runpod-mcp",
    },
    prompts: {
      "prompt-running-pods": "marketplace.plugin.runpod.prompt.prompt-running-pods",
      "prompt-volumes": "marketplace.plugin.runpod.prompt.prompt-volumes",
      "prompt-templates": "marketplace.plugin.runpod.prompt.prompt-templates",
    },
  },
  runway: {
    tagline: "marketplace.plugin.runway.tagline",
    description: "marketplace.plugin.runway.description",
    apps: {
      "app-runway-mcp": "marketplace.plugin.runway.app.app-runway-mcp",
    },
    prompts: {
      "prompt-product-image": "marketplace.plugin.runway.prompt.prompt-product-image",
      "prompt-short-video": "marketplace.plugin.runway.prompt.prompt-short-video",
      "prompt-image-to-video": "marketplace.plugin.runway.prompt.prompt-image-to-video",
    },
  },
  ryze: {
    tagline: "marketplace.plugin.ryze.tagline",
    description: "marketplace.plugin.ryze.description",
    apps: {
      "app-ryze-mcp": "marketplace.plugin.ryze.app.app-ryze-mcp",
    },
    prompts: {
      "prompt-cost-per-conversion": "marketplace.plugin.ryze.prompt.prompt-cost-per-conversion",
      "prompt-meta-roas": "marketplace.plugin.ryze.prompt.prompt-meta-roas",
      "prompt-low-performers": "marketplace.plugin.ryze.prompt.prompt-low-performers",
    },
  },
  salesloft: {
    tagline: "marketplace.plugin.salesloft.tagline",
    description: "marketplace.plugin.salesloft.description",
    apps: {
      "app-salesloft-mcp": "marketplace.plugin.salesloft.app.app-salesloft-mcp",
    },
    prompts: {
      "prompt-stale-deals": "marketplace.plugin.salesloft.prompt.prompt-stale-deals",
      "prompt-call-summary": "marketplace.plugin.salesloft.prompt.prompt-call-summary",
      "prompt-replies": "marketplace.plugin.salesloft.prompt.prompt-replies",
    },
  },
  sanity: {
    tagline: "marketplace.plugin.sanity.tagline",
    description: "marketplace.plugin.sanity.description",
    apps: {
      "app-sanity-mcp": "marketplace.plugin.sanity.app.app-sanity-mcp",
    },
    prompts: {
      "prompt-recent-posts": "marketplace.plugin.sanity.prompt.prompt-recent-posts",
      "prompt-groq": "marketplace.plugin.sanity.prompt.prompt-groq",
      "prompt-draft-doc": "marketplace.plugin.sanity.prompt.prompt-draft-doc",
    },
  },
  scrapecreators: {
    tagline: "marketplace.plugin.scrapecreators.tagline",
    description: "marketplace.plugin.scrapecreators.description",
    apps: {
      "app-scrapecreators-mcp": "marketplace.plugin.scrapecreators.app.app-scrapecreators-mcp",
    },
    prompts: {
      "prompt-latest-posts": "marketplace.plugin.scrapecreators.prompt.prompt-latest-posts",
      "prompt-followers": "marketplace.plugin.scrapecreators.prompt.prompt-followers",
      "prompt-channel-videos": "marketplace.plugin.scrapecreators.prompt.prompt-channel-videos",
    },
  },
  searchatlas: {
    tagline: "marketplace.plugin.searchatlas.tagline",
    description: "marketplace.plugin.searchatlas.description",
    apps: {
      "app-searchatlas-mcp": "marketplace.plugin.searchatlas.app.app-searchatlas-mcp",
    },
    prompts: {
      "prompt-lost-rank": "marketplace.plugin.searchatlas.prompt.prompt-lost-rank",
      "prompt-audit": "marketplace.plugin.searchatlas.prompt.prompt-audit",
      "prompt-outline": "marketplace.plugin.searchatlas.prompt.prompt-outline",
    },
  },
  semrush: {
    tagline: "marketplace.plugin.semrush.tagline",
    description: "marketplace.plugin.semrush.description",
    apps: {
      "app-semrush-mcp": "marketplace.plugin.semrush.app.app-semrush-mcp",
    },
    prompts: {
      "prompt-competitors": "marketplace.plugin.semrush.prompt.prompt-competitors",
      "prompt-long-tail": "marketplace.plugin.semrush.prompt.prompt-long-tail",
      "prompt-backlinks": "marketplace.plugin.semrush.prompt.prompt-backlinks",
    },
  },
  seranking: {
    tagline: "marketplace.plugin.seranking.tagline",
    description: "marketplace.plugin.seranking.description",
    apps: {
      "app-seranking-mcp": "marketplace.plugin.seranking.app.app-seranking-mcp",
    },
    prompts: {
      "prompt-rankings": "marketplace.plugin.seranking.prompt.prompt-rankings",
      "prompt-competitor-keywords": "marketplace.plugin.seranking.prompt.prompt-competitor-keywords",
      "prompt-audit-errors": "marketplace.plugin.seranking.prompt.prompt-audit-errors",
    },
  },
  servicem8: {
    tagline: "marketplace.plugin.servicem8.tagline",
    description: "marketplace.plugin.servicem8.description",
    apps: {
      "app-servicem8-mcp": "marketplace.plugin.servicem8.app.app-servicem8-mcp",
    },
    prompts: {
      "prompt-tomorrow": "marketplace.plugin.servicem8.prompt.prompt-tomorrow",
      "prompt-open-quotes": "marketplace.plugin.servicem8.prompt.prompt-open-quotes",
      "prompt-job-note": "marketplace.plugin.servicem8.prompt.prompt-job-note",
    },
  },
  smartlead: {
    tagline: "marketplace.plugin.smartlead.tagline",
    description: "marketplace.plugin.smartlead.description",
    apps: {
      "app-smartlead-mcp": "marketplace.plugin.smartlead.app.app-smartlead-mcp",
    },
    prompts: {
      "prompt-reply-rates": "marketplace.plugin.smartlead.prompt.prompt-reply-rates",
      "prompt-warmup": "marketplace.plugin.smartlead.prompt.prompt-warmup",
      "prompt-draft-sequence": "marketplace.plugin.smartlead.prompt.prompt-draft-sequence",
    },
  },
  snaptrade: {
    tagline: "marketplace.plugin.snaptrade.tagline",
    description: "marketplace.plugin.snaptrade.description",
    apps: {
      "app-snaptrade-mcp": "marketplace.plugin.snaptrade.app.app-snaptrade-mcp",
    },
    prompts: {
      "prompt-positions": "marketplace.plugin.snaptrade.prompt.prompt-positions",
      "prompt-balances": "marketplace.plugin.snaptrade.prompt.prompt-balances",
      "prompt-activity": "marketplace.plugin.snaptrade.prompt.prompt-activity",
    },
  },
  sonarqube: {
    tagline: "marketplace.plugin.sonarqube.tagline",
    description: "marketplace.plugin.sonarqube.description",
    apps: {
      "app-sonarqube-mcp": "marketplace.plugin.sonarqube.app.app-sonarqube-mcp",
    },
    prompts: {
      "prompt-quality-gate": "marketplace.plugin.sonarqube.prompt.prompt-quality-gate",
      "prompt-critical-issues": "marketplace.plugin.sonarqube.prompt.prompt-critical-issues",
      "prompt-hotspot": "marketplace.plugin.sonarqube.prompt.prompt-hotspot",
    },
  },
  spacefast: {
    tagline: "marketplace.plugin.spacefast.tagline",
    description: "marketplace.plugin.spacefast.description",
    apps: {
      "app-spacefast-mcp": "marketplace.plugin.spacefast.app.app-spacefast-mcp",
    },
    prompts: {
      "prompt-publish-report": "marketplace.plugin.spacefast.prompt.prompt-publish-report",
      "prompt-list-spaces": "marketplace.plugin.spacefast.prompt.prompt-list-spaces",
      "prompt-bakery-site": "marketplace.plugin.spacefast.prompt.prompt-bakery-site",
    },
  },
  speko: {
    tagline: "marketplace.plugin.speko.tagline",
    description: "marketplace.plugin.speko.description",
    apps: {
      "app-speko-mcp": "marketplace.plugin.speko.app.app-speko-mcp",
    },
    prompts: {
      "prompt-list-agents": "marketplace.plugin.speko.prompt.prompt-list-agents",
      "prompt-today-calls": "marketplace.plugin.speko.prompt.prompt-today-calls",
      "prompt-draft-prompt": "marketplace.plugin.speko.prompt.prompt-draft-prompt",
    },
  },
  square: {
    tagline: "marketplace.plugin.square.tagline",
    description: "marketplace.plugin.square.description",
    apps: {
      "app-square-mcp": "marketplace.plugin.square.app.app-square-mcp",
    },
    prompts: {
      "prompt-sales": "marketplace.plugin.square.prompt.prompt-sales",
      "prompt-low-stock": "marketplace.plugin.square.prompt.prompt-low-stock",
      "prompt-regulars": "marketplace.plugin.square.prompt.prompt-regulars",
    },
  },
  statsig: {
    tagline: "marketplace.plugin.statsig.tagline",
    description: "marketplace.plugin.statsig.description",
    apps: {
      "app-statsig-mcp": "marketplace.plugin.statsig.app.app-statsig-mcp",
    },
    prompts: {
      "prompt-stale-gates": "marketplace.plugin.statsig.prompt.prompt-stale-gates",
      "prompt-experiment-results": "marketplace.plugin.statsig.prompt.prompt-experiment-results",
      "prompt-gate-draft": "marketplace.plugin.statsig.prompt.prompt-gate-draft",
    },
  },
  sunsama: {
    tagline: "marketplace.plugin.sunsama.tagline",
    description: "marketplace.plugin.sunsama.description",
    apps: {
      "app-sunsama-mcp": "marketplace.plugin.sunsama.app.app-sunsama-mcp",
    },
    prompts: {
      "prompt-today": "marketplace.plugin.sunsama.prompt.prompt-today",
      "prompt-backlog": "marketplace.plugin.sunsama.prompt.prompt-backlog",
      "prompt-add-task": "marketplace.plugin.sunsama.prompt.prompt-add-task",
    },
  },
  superhuman: {
    tagline: "marketplace.plugin.superhuman.tagline",
    description: "marketplace.plugin.superhuman.description",
    apps: {
      "app-superhuman-mcp": "marketplace.plugin.superhuman.app.app-superhuman-mcp",
    },
    prompts: {
      "prompt-inbox-summary": "marketplace.plugin.superhuman.prompt.prompt-inbox-summary",
      "prompt-find-thread": "marketplace.plugin.superhuman.prompt.prompt-find-thread",
      "prompt-draft-reply": "marketplace.plugin.superhuman.prompt.prompt-draft-reply",
    },
  },
  superme: {
    tagline: "marketplace.plugin.superme.tagline",
    description: "marketplace.plugin.superme.description",
    apps: {
      "app-superme-mcp": "marketplace.plugin.superme.app.app-superme-mcp",
    },
    prompts: {
      "prompt-pricing-advice": "marketplace.plugin.superme.prompt.prompt-pricing-advice",
      "prompt-hiring": "marketplace.plugin.superme.prompt.prompt-hiring",
      "prompt-fundraise": "marketplace.plugin.superme.prompt.prompt-fundraise",
    },
  },
  supermemory: {
    tagline: "marketplace.plugin.supermemory.tagline",
    description: "marketplace.plugin.supermemory.description",
    apps: {
      "app-supermemory-mcp": "marketplace.plugin.supermemory.app.app-supermemory-mcp",
    },
    prompts: {
      "prompt-recall": "marketplace.plugin.supermemory.prompt.prompt-recall",
      "prompt-save": "marketplace.plugin.supermemory.prompt.prompt-save",
      "prompt-project": "marketplace.plugin.supermemory.prompt.prompt-project",
    },
  },
  svelte: {
    tagline: "marketplace.plugin.svelte.tagline",
    description: "marketplace.plugin.svelte.description",
    apps: {
      "app-svelte-mcp": "marketplace.plugin.svelte.app.app-svelte-mcp",
    },
    prompts: {
      "prompt-runes": "marketplace.plugin.svelte.prompt.prompt-runes",
      "prompt-autofix": "marketplace.plugin.svelte.prompt.prompt-autofix",
      "prompt-load": "marketplace.plugin.svelte.prompt.prompt-load",
    },
  },
  syncro: {
    tagline: "marketplace.plugin.syncro.tagline",
    description: "marketplace.plugin.syncro.description",
    apps: {
      "app-syncro-mcp": "marketplace.plugin.syncro.app.app-syncro-mcp",
    },
    prompts: {
      "prompt-open-tickets": "marketplace.plugin.syncro.prompt.prompt-open-tickets",
      "prompt-customer-assets": "marketplace.plugin.syncro.prompt.prompt-customer-assets",
      "prompt-ticket-note": "marketplace.plugin.syncro.prompt.prompt-ticket-note",
    },
  },
  tableau: {
    tagline: "marketplace.plugin.tableau.tagline",
    description: "marketplace.plugin.tableau.description",
    apps: {
      "app-tableau-mcp": "marketplace.plugin.tableau.app.app-tableau-mcp",
    },
    prompts: {
      "prompt-sales-region": "marketplace.plugin.tableau.prompt.prompt-sales-region",
      "prompt-find-dashboard": "marketplace.plugin.tableau.prompt.prompt-find-dashboard",
      "prompt-metric-trend": "marketplace.plugin.tableau.prompt.prompt-metric-trend",
    },
  },
  tavily: {
    tagline: "marketplace.plugin.tavily.tagline",
    description: "marketplace.plugin.tavily.description",
    apps: {
      "app-tavily-mcp": "marketplace.plugin.tavily.app.app-tavily-mcp",
    },
    prompts: {
      "prompt-news": "marketplace.plugin.tavily.prompt.prompt-news",
      "prompt-extract": "marketplace.plugin.tavily.prompt.prompt-extract",
      "prompt-site-map": "marketplace.plugin.tavily.prompt.prompt-site-map",
    },
  },
  tessie: {
    tagline: "marketplace.plugin.tessie.tagline",
    description: "marketplace.plugin.tessie.description",
    apps: {
      "app-tessie-mcp": "marketplace.plugin.tessie.app.app-tessie-mcp",
    },
    prompts: {
      "prompt-battery": "marketplace.plugin.tessie.prompt.prompt-battery",
      "prompt-drives": "marketplace.plugin.tessie.prompt.prompt-drives",
      "prompt-charging": "marketplace.plugin.tessie.prompt.prompt-charging",
    },
  },
  tinyfish: {
    tagline: "marketplace.plugin.tinyfish.tagline",
    description: "marketplace.plugin.tinyfish.description",
    apps: {
      "app-tinyfish-mcp": "marketplace.plugin.tinyfish.app.app-tinyfish-mcp",
    },
    prompts: {
      "prompt-compare-prices": "marketplace.plugin.tinyfish.prompt.prompt-compare-prices",
      "prompt-extract-list": "marketplace.plugin.tinyfish.prompt.prompt-extract-list",
      "prompt-search": "marketplace.plugin.tinyfish.prompt.prompt-search",
    },
  },
  tradingview: {
    tagline: "marketplace.plugin.tradingview.tagline",
    description: "marketplace.plugin.tradingview.description",
    apps: {
      "app-tradingview-mcp": "marketplace.plugin.tradingview.app.app-tradingview-mcp",
    },
    prompts: {
      "prompt-symbol-overview": "marketplace.plugin.tradingview.prompt.prompt-symbol-overview",
      "prompt-indicators": "marketplace.plugin.tradingview.prompt.prompt-indicators",
      "prompt-compare": "marketplace.plugin.tradingview.prompt.prompt-compare",
    },
  },
  transcriptapi: {
    tagline: "marketplace.plugin.transcriptapi.tagline",
    description: "marketplace.plugin.transcriptapi.description",
    apps: {
      "app-transcriptapi-mcp": "marketplace.plugin.transcriptapi.app.app-transcriptapi-mcp",
    },
    prompts: {
      "prompt-summarize-video": "marketplace.plugin.transcriptapi.prompt.prompt-summarize-video",
      "prompt-quotes": "marketplace.plugin.transcriptapi.prompt.prompt-quotes",
      "prompt-channel-videos": "marketplace.plugin.transcriptapi.prompt.prompt-channel-videos",
    },
  },
  truthifi: {
    tagline: "marketplace.plugin.truthifi.tagline",
    description: "marketplace.plugin.truthifi.description",
    apps: {
      "app-truthifi-mcp": "marketplace.plugin.truthifi.app.app-truthifi-mcp",
    },
    prompts: {
      "prompt-allocation": "marketplace.plugin.truthifi.prompt.prompt-allocation",
      "prompt-fees": "marketplace.plugin.truthifi.prompt.prompt-fees",
      "prompt-performance": "marketplace.plugin.truthifi.prompt.prompt-performance",
    },
  },
  turso: {
    tagline: "marketplace.plugin.turso.tagline",
    description: "marketplace.plugin.turso.description",
    apps: {
      "app-turso-mcp": "marketplace.plugin.turso.app.app-turso-mcp",
    },
    prompts: {
      "prompt-list-dbs": "marketplace.plugin.turso.prompt.prompt-list-dbs",
      "prompt-schema": "marketplace.plugin.turso.prompt.prompt-schema",
      "prompt-query": "marketplace.plugin.turso.prompt.prompt-query",
    },
  },
  "twilio-docs": {
    tagline: "marketplace.plugin.twilio-docs.tagline",
    description: "marketplace.plugin.twilio-docs.description",
    apps: {
      "app-twilio-docs-mcp": "marketplace.plugin.twilio-docs.app.app-twilio-docs-mcp",
    },
    prompts: {
      "prompt-send-sms": "marketplace.plugin.twilio-docs.prompt.prompt-send-sms",
      "prompt-verify": "marketplace.plugin.twilio-docs.prompt.prompt-verify",
      "prompt-a2p": "marketplace.plugin.twilio-docs.prompt.prompt-a2p",
    },
  },
  typeform: {
    tagline: "marketplace.plugin.typeform.tagline",
    description: "marketplace.plugin.typeform.description",
    apps: {
      "app-typeform-mcp": "marketplace.plugin.typeform.app.app-typeform-mcp",
    },
    prompts: {
      "prompt-summarize-responses": "marketplace.plugin.typeform.prompt.prompt-summarize-responses",
      "prompt-draft-form": "marketplace.plugin.typeform.prompt.prompt-draft-form",
      "prompt-low-scores": "marketplace.plugin.typeform.prompt.prompt-low-scores",
    },
  },
  typefully: {
    tagline: "marketplace.plugin.typefully.tagline",
    description: "marketplace.plugin.typefully.description",
    apps: {
      "app-typefully-mcp": "marketplace.plugin.typefully.app.app-typefully-mcp",
    },
    prompts: {
      "prompt-thread-draft": "marketplace.plugin.typefully.prompt.prompt-thread-draft",
      "prompt-queue": "marketplace.plugin.typefully.prompt.prompt-queue",
      "prompt-rewrite": "marketplace.plugin.typefully.prompt.prompt-rewrite",
    },
  },
  ubersuggest: {
    tagline: "marketplace.plugin.ubersuggest.tagline",
    description: "marketplace.plugin.ubersuggest.description",
    apps: {
      "app-ubersuggest-mcp": "marketplace.plugin.ubersuggest.app.app-ubersuggest-mcp",
    },
    prompts: {
      "prompt-keywords": "marketplace.plugin.ubersuggest.prompt.prompt-keywords",
      "prompt-competitor": "marketplace.plugin.ubersuggest.prompt.prompt-competitor",
      "prompt-backlinks": "marketplace.plugin.ubersuggest.prompt.prompt-backlinks",
    },
  },
  upwork: {
    tagline: "marketplace.plugin.upwork.tagline",
    description: "marketplace.plugin.upwork.description",
    apps: {
      "app-upwork-mcp": "marketplace.plugin.upwork.app.app-upwork-mcp",
    },
    prompts: {
      "prompt-find-talent": "marketplace.plugin.upwork.prompt.prompt-find-talent",
      "prompt-draft-job": "marketplace.plugin.upwork.prompt.prompt-draft-job",
      "prompt-proposals": "marketplace.plugin.upwork.prompt.prompt-proposals",
    },
  },
  videogen: {
    tagline: "marketplace.plugin.videogen.tagline",
    description: "marketplace.plugin.videogen.description",
    apps: {
      "app-videogen-mcp": "marketplace.plugin.videogen.app.app-videogen-mcp",
    },
    prompts: {
      "prompt-explainer": "marketplace.plugin.videogen.prompt.prompt-explainer",
      "prompt-voiceover": "marketplace.plugin.videogen.prompt.prompt-voiceover",
      "prompt-social-clip": "marketplace.plugin.videogen.prompt.prompt-social-clip",
    },
  },
  vidiq: {
    tagline: "marketplace.plugin.vidiq.tagline",
    description: "marketplace.plugin.vidiq.description",
    apps: {
      "app-vidiq-mcp": "marketplace.plugin.vidiq.app.app-vidiq-mcp",
    },
    prompts: {
      "prompt-top-videos": "marketplace.plugin.vidiq.prompt.prompt-top-videos",
      "prompt-keywords": "marketplace.plugin.vidiq.prompt.prompt-keywords",
      "prompt-competitors": "marketplace.plugin.vidiq.prompt.prompt-competitors",
    },
  },
  webflow: {
    tagline: "marketplace.plugin.webflow.tagline",
    description: "marketplace.plugin.webflow.description",
    apps: {
      "app-webflow-mcp": "marketplace.plugin.webflow.app.app-webflow-mcp",
    },
    prompts: {
      "prompt-cms-items": "marketplace.plugin.webflow.prompt.prompt-cms-items",
      "prompt-seo-check": "marketplace.plugin.webflow.prompt.prompt-seo-check",
      "prompt-draft-post": "marketplace.plugin.webflow.prompt.prompt-draft-post",
    },
  },
  wellnessproject: {
    tagline: "marketplace.plugin.wellnessproject.tagline",
    description: "marketplace.plugin.wellnessproject.description",
    apps: {
      "app-wellnessproject-mcp": "marketplace.plugin.wellnessproject.app.app-wellnessproject-mcp",
    },
    prompts: {
      "prompt-training-week": "marketplace.plugin.wellnessproject.prompt.prompt-training-week",
      "prompt-sleep-trend": "marketplace.plugin.wellnessproject.prompt.prompt-sleep-trend",
      "prompt-log-workout": "marketplace.plugin.wellnessproject.prompt.prompt-log-workout",
    },
  },
  whop: {
    tagline: "marketplace.plugin.whop.tagline",
    description: "marketplace.plugin.whop.description",
    apps: {
      "app-whop-mcp": "marketplace.plugin.whop.app.app-whop-mcp",
    },
    prompts: {
      "prompt-members": "marketplace.plugin.whop.prompt.prompt-members",
      "prompt-revenue": "marketplace.plugin.whop.prompt.prompt-revenue",
      "prompt-api-docs": "marketplace.plugin.whop.prompt.prompt-api-docs",
    },
  },
  windsor: {
    tagline: "marketplace.plugin.windsor.tagline",
    description: "marketplace.plugin.windsor.description",
    apps: {
      "app-windsor-mcp": "marketplace.plugin.windsor.app.app-windsor-mcp",
    },
    prompts: {
      "prompt-ad-spend": "marketplace.plugin.windsor.prompt.prompt-ad-spend",
      "prompt-campaigns": "marketplace.plugin.windsor.prompt.prompt-campaigns",
      "prompt-traffic": "marketplace.plugin.windsor.prompt.prompt-traffic",
    },
  },
  withings: {
    tagline: "marketplace.plugin.withings.tagline",
    description: "marketplace.plugin.withings.description",
    apps: {
      "app-withings-mcp": "marketplace.plugin.withings.app.app-withings-mcp",
    },
    prompts: {
      "prompt-weight-trend": "marketplace.plugin.withings.prompt.prompt-weight-trend",
      "prompt-blood-pressure": "marketplace.plugin.withings.prompt.prompt-blood-pressure",
      "prompt-sleep-steps": "marketplace.plugin.withings.prompt.prompt-sleep-steps",
    },
  },
  wix: {
    tagline: "marketplace.plugin.wix.tagline",
    description: "marketplace.plugin.wix.description",
    apps: {
      "app-wix-mcp": "marketplace.plugin.wix.app.app-wix-mcp",
    },
    prompts: {
      "prompt-list-sites": "marketplace.plugin.wix.prompt.prompt-list-sites",
      "prompt-api-docs": "marketplace.plugin.wix.prompt.prompt-api-docs",
      "prompt-bookings": "marketplace.plugin.wix.prompt.prompt-bookings",
    },
  },
  wordpress: {
    tagline: "marketplace.plugin.wordpress.tagline",
    description: "marketplace.plugin.wordpress.description",
    apps: {
      "app-wordpress-mcp": "marketplace.plugin.wordpress.app.app-wordpress-mcp",
    },
    prompts: {
      "prompt-recent-posts": "marketplace.plugin.wordpress.prompt.prompt-recent-posts",
      "prompt-comments": "marketplace.plugin.wordpress.prompt.prompt-comments",
      "prompt-draft-post": "marketplace.plugin.wordpress.prompt.prompt-draft-post",
    },
  },
  workable: {
    tagline: "marketplace.plugin.workable.tagline",
    description: "marketplace.plugin.workable.description",
    apps: {
      "app-workable-mcp": "marketplace.plugin.workable.app.app-workable-mcp",
    },
    prompts: {
      "prompt-open-jobs": "marketplace.plugin.workable.prompt.prompt-open-jobs",
      "prompt-candidate-summary": "marketplace.plugin.workable.prompt.prompt-candidate-summary",
      "prompt-time-off": "marketplace.plugin.workable.prompt.prompt-time-off",
    },
  },
  workos: {
    tagline: "marketplace.plugin.workos.tagline",
    description: "marketplace.plugin.workos.description",
    apps: {
      "app-workos-mcp": "marketplace.plugin.workos.app.app-workos-mcp",
    },
    prompts: {
      "prompt-draft-sso": "marketplace.plugin.workos.prompt.prompt-draft-sso",
      "prompt-directory-sync": "marketplace.plugin.workos.prompt.prompt-directory-sync",
      "prompt-sign-in-activity": "marketplace.plugin.workos.prompt.prompt-sign-in-activity",
    },
  },
  wpvibe: {
    tagline: "marketplace.plugin.wpvibe.tagline",
    description: "marketplace.plugin.wpvibe.description",
    apps: {
      "app-wpvibe-mcp": "marketplace.plugin.wpvibe.app.app-wpvibe-mcp",
    },
    prompts: {
      "prompt-seo-audit": "marketplace.plugin.wpvibe.prompt.prompt-seo-audit",
      "prompt-draft-page": "marketplace.plugin.wpvibe.prompt.prompt-draft-page",
      "prompt-low-stock": "marketplace.plugin.wpvibe.prompt.prompt-low-stock",
    },
  },
  ynab: {
    tagline: "marketplace.plugin.ynab.tagline",
    description: "marketplace.plugin.ynab.description",
    apps: {
      "app-ynab-mcp": "marketplace.plugin.ynab.app.app-ynab-mcp",
    },
    prompts: {
      "prompt-overspent": "marketplace.plugin.ynab.prompt.prompt-overspent",
      "prompt-dining": "marketplace.plugin.ynab.prompt.prompt-dining",
      "prompt-uncategorized": "marketplace.plugin.ynab.prompt.prompt-uncategorized",
    },
  },
  you: {
    tagline: "marketplace.plugin.you.tagline",
    description: "marketplace.plugin.you.description",
    apps: {
      "app-you-mcp": "marketplace.plugin.you.app.app-you-mcp",
    },
    prompts: {
      "prompt-news": "marketplace.plugin.you.prompt.prompt-news",
      "prompt-compare": "marketplace.plugin.you.prompt.prompt-compare",
      "prompt-read-page": "marketplace.plugin.you.prompt.prompt-read-page",
    },
  },
  zapier: {
    tagline: "marketplace.plugin.zapier.tagline",
    description: "marketplace.plugin.zapier.description",
    apps: {
      "app-zapier-mcp": "marketplace.plugin.zapier.app.app-zapier-mcp",
    },
    prompts: {
      "prompt-list-actions": "marketplace.plugin.zapier.prompt.prompt-list-actions",
      "prompt-find-row": "marketplace.plugin.zapier.prompt.prompt-find-row",
      "prompt-draft-email": "marketplace.plugin.zapier.prompt.prompt-draft-email",
    },
  },
  zoominfo: {
    tagline: "marketplace.plugin.zoominfo.tagline",
    description: "marketplace.plugin.zoominfo.description",
    apps: {
      "app-zoominfo-mcp": "marketplace.plugin.zoominfo.app.app-zoominfo-mcp",
    },
    prompts: {
      "prompt-company-profile": "marketplace.plugin.zoominfo.prompt.prompt-company-profile",
      "prompt-find-contacts": "marketplace.plugin.zoominfo.prompt.prompt-find-contacts",
      "prompt-intent": "marketplace.plugin.zoominfo.prompt.prompt-intent",
    },
  },
} as const satisfies Record<string, PluginTextKeys>;
