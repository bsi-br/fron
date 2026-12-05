import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const PROVIDERS_COLLECTION: ContentCollection<"providers"> = {
  id: "providers",
  language: "pt-BR",
  indexRoute: "/providers",
  articleRoute: "/providers/$slug",
  name: "Provedores",
  indexTitle: "Agentes de programação com IA que o FronBot executa",
  indexDescription:
    "Claude Code, Codex, Gemini, Grok, Cursor, OpenCode, Cline, Muse Code, Pi, Inception, agentes ACP e modelos locais em um único app de desktop: como configurar cada um e o que o FronBot acrescenta.",
  indexSocialImage: {
    path: "/social/providers.jpg",
    alt: "Aberto a possibilidades. Robôs do FronBot lado a lado",
  },
  feedTitle: "Provedores do FronBot",
  backLabel: "Todos os provedores",
  moreTitle: "Mais provedores",
  imageEyebrow: "FRONBOT · PROVEDORES",
  articles: publishedFirst([
    {
      slug: "claude-code",
      title: "Interface gráfica para o Claude Code: use o Claude Code em um app de desktop",
      description:
        "Execute o Claude Code no FronBot no macOS, no Windows ou no Linux. Entre com seu plano do Claude e dê a ele uma equipe, canais compartilhados e um app no celular.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "codex",
      title: "App de desktop do Codex para macOS, Windows e Linux",
      description:
        "Execute o OpenAI Codex no FronBot no macOS, no Windows ou no Linux. Entre com o ChatGPT e dê ao Codex uma equipe, canais compartilhados e um app no celular.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "gemini",
      title: "App de desktop do agente Gemini: use o Gemini no FronBot",
      description:
        "Execute o agente de programação Gemini no FronBot no macOS, no Windows ou no Linux. Entre com o Google e dê a ele uma equipe, canais compartilhados e um app no celular.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "grok",
      title: "Interface gráfica para o Grok CLI: use o agente de programação Grok no FronBot",
      description:
        "Execute o agente de programação Grok no FronBot no macOS, no Windows ou no Linux. Entre com a xAI e dê a ele uma equipe, canais compartilhados e um app no celular.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cursor",
      title: "Interface gráfica para o Cursor CLI: use o agente do Cursor no FronBot",
      description:
        "Execute o agente do Cursor fora do editor, no FronBot no macOS, no Windows ou no Linux. Dê a ele uma equipe e canais compartilhados com agentes de outros provedores.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "opencode",
      title: "Interface gráfica para o OpenCode: use o OpenCode e seus modelos gratuitos no FronBot",
      description:
        "Execute o OpenCode no FronBot no macOS, no Windows ou no Linux, com os modelos gratuitos e sem conta. Dê a ele uma equipe e canais compartilhados com agentes de outros provedores.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cline",
      title: "App de desktop do Cline: use o Cline sem um editor no FronBot",
      description:
        "Execute o agente Cline sem um editor, no FronBot no macOS, no Windows ou no Linux. Dê a ele uma equipe e canais compartilhados com agentes de outros provedores.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "local-models",
      title: "App de agentes para Ollama e LM Studio: modelos locais no FronBot",
      description:
        "Execute um agente de programação com um modelo do Ollama ou do LM Studio, no FronBot no macOS, no Windows ou no Linux. O modelo e os arquivos ficam no seu computador.",
      publishedAt: "2026-10-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "muse-code",
      title: "Interface gráfica para o Muse Code: o agente de programação da Meta no FronBot",
      description:
        "Execute o Muse Code no FronBot no macOS, no Windows ou no Linux. Entre com sua conta da Meta e dê a ele uma equipe, canais compartilhados e um app no celular.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "pi",
      title: "Interface gráfica para o agente de programação Pi: use o Pi no FronBot",
      description:
        "Execute o agente de programação Pi no FronBot no macOS, no Windows ou no Linux, com os provedores em que você entra. Dê a ele uma equipe e canais compartilhados com agentes de outros provedores.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "inception",
      title: "App de agentes Mercury: use os modelos Mercury da Inception no FronBot",
      description:
        "Execute um agente de programação com os modelos de difusão Mercury da Inception, no FronBot no macOS, no Windows ou no Linux. Dê a ele uma equipe e canais compartilhados com agentes de outros provedores.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "custom-agents",
      title: "Interface gráfica para agentes ACP: use Goose, Qwen Code e Oh My Pi no FronBot",
      description:
        "Execute qualquer agente do Agent Client Protocol no FronBot no macOS, no Windows ou no Linux, como Goose, Qwen Code ou Oh My Pi. Dê a ele uma equipe e um app no celular.",
      publishedAt: "2026-10-24",
      author: NEWS_AUTHOR,
    },
  ]),
};
