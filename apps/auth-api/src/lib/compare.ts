import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const COMPARE_COLLECTION: ContentCollection<"compare"> = {
  id: "compare",
  language: "pt-BR",
  indexRoute: "/compare",
  articleRoute: "/compare/$slug",
  name: "Comparar",
  indexTitle: "Compare o FronBot com outros apps de agentes de IA",
  indexDescription:
    "Como os apps de agentes de IA se comparam: o FronBot diante de outros apps, os agentes de programação entre si, onde os agentes rodam, quais modelos usam e quanto custam.",
  indexSocialImage: {
    path: "/social/compare.jpg",
    alt: "Melhores juntos. Robôs do FronBot lado a lado",
  },
  feedTitle: "Comparações do FronBot",
  backLabel: "Todas as comparações",
  moreTitle: "Mais comparações",
  imageEyebrow: "FRONBOT · COMPARAR",
  articles: publishedFirst([
    {
      slug: "paperclip",
      title: "FronBot vs Paperclip: um app, não um servidor para configurar",
      description:
        "FronBot vs Paperclip: um app de desktop com apps para iPhone e Android e sem VPN, ou um servidor Node.js com organograma e orçamentos. Configuração, celular, preço e licença.",
      publishedAt: "2026-10-23",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "viktor",
      title: "FronBot vs Viktor: uma alternativa local e privada",
      description:
        "O FronBot é uma alternativa gratuita e privada ao Viktor: uma equipe de agentes de IA no seu computador, com os planos de IA que você já paga, sem créditos, e os dados guardados nele.",
      publishedAt: "2026-10-23",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "instinct",
      title: "FronBot vs Instinct: uma alternativa local e privada",
      description:
        "O FronBot é uma alternativa gratuita e privada ao Instinct: uma equipe de agentes de IA no seu computador, com os dados guardados nele e sua aprovação antes de cada envio de mensagem.",
      publishedAt: "2026-10-15",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "melhores-apps-de-agentes-de-ia",
      title: "Melhores apps de agentes de IA em 2026: 13 apps comparados",
      description:
        "O que é um app de agentes de IA, e 13 deles comparados: FronBot, Claude Code, Codex, Cursor, Antigravity, Devin, Manus e outros. Onde rodam, modelos, preço e pontuação em benchmarks.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "codex-vs-claude-code",
      title: "Codex vs Claude Code: benchmarks, custo e planos",
      description:
        "Codex vs Claude Code: pontuação em benchmarks, custo por tarefa, planos do ChatGPT e do Claude, o app de desktop do Codex para Mac, sandboxes e privacidade, com fontes oficiais. Ou use os dois como uma equipe no FronBot.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "claude-code-vs-antigravity",
      title: "Claude Code vs Antigravity: agente Claude ou Gemini",
      description:
        "Claude Code vs Google Antigravity: pontuação em benchmarks, custo por tarefa, planos, apps e privacidade, com fontes oficiais. Ou use os dois no FronBot.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cursor-vs-claude-code",
      title: "Cursor vs Claude Code: editor ou agente de terminal",
      description:
        "Cursor vs Claude Code: um editor com muitos modelos, ou o agente do Claude no seu terminal. Planos, agentes na nuvem e privacidade, com fontes oficiais.",
      publishedAt: "2026-10-03",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "chatgpt-dots",
      title: "FronBot vs ChatGPT dots: uma alternativa local",
      description:
        "O FronBot é uma alternativa gratuita e local ao ChatGPT dots: uma equipe de agentes de IA no seu computador, em qualquer país, com o plano do ChatGPT que você já paga.",
      publishedAt: "2026-10-02",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "devin",
      title: "FronBot vs Devin: uma alternativa local ao Devin",
      description:
        "O FronBot é uma alternativa gratuita e local ao Devin: Codex, Claude Code, Gemini e Grok como uma equipe de programação no seu computador, com os planos que você já tem.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "claude-cowork",
      title: "FronBot vs Claude Cowork: uma alternativa local",
      description:
        "FronBot vs Claude Cowork: Claude Code, Codex, Gemini e Grok como uma equipe no seu computador, com os planos de IA que você já paga. Compare os dois.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "manus",
      title: "FronBot vs Manus: uma alternativa local ao Manus",
      description:
        "O FronBot é uma alternativa gratuita e local ao Manus: uma equipe de agentes de IA no seu computador, com o plano do ChatGPT, Claude, Gemini ou Grok que você já paga.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "openclaw",
      title: "FronBot vs OpenClaw: uma alternativa ao OpenClaw",
      description:
        "FronBot vs OpenClaw (antes Clawdbot e Moltbot): Codex, Claude Code, Gemini e Grok como uma equipe no seu computador, com acesso pelo celular.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "hermes-agent",
      title: "FronBot vs Hermes Agent: uma alternativa ao Hermes Agent",
      description:
        "FronBot vs Hermes Agent: Codex, Claude Code, Gemini e Grok como uma equipe no seu computador, com os planos de IA que você já paga. Compare os dois.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "muse",
      title: "FronBot vs Muse: uma alternativa local ao Muse da Meta",
      description:
        "O FronBot é uma alternativa gratuita e local ao Muse da Meta: Muse Code, Codex, Claude Code e Gemini como uma equipe no seu computador, com os planos que você tem.",
      publishedAt: "2026-09-27",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "grok-bot",
      title: "FronBot vs Grok Bot: uma alternativa local ao Grok Bot",
      description:
        "O FronBot é uma alternativa gratuita e local ao Grok Bot: agentes de IA no seu computador, com o plano do ChatGPT, Claude, Gemini ou Grok que você já paga.",
      publishedAt: "2026-09-24",
      updatedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
  ]),
};
