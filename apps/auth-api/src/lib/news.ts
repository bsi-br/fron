import { type ContentCollection, publishedFirst } from "./content-collection";

export const NEWS_AUTHOR = "Norbert Bodziony";

export const NEWS_COLLECTION: ContentCollection<"news"> = {
  id: "news",
  language: "pt-BR",
  indexRoute: "/news",
  articleRoute: "/news/$slug",
  name: "Notícias",
  indexTitle: "Notícias do FronBot: novidades do app local de agentes de IA",
  indexDescription:
    "Notas sobre a construção do FronBot: armazenamento local primeiro, agentes que continuam depois da troca de provedor e como as peças se encaixam.",
  indexSocialImage: {
    path: "/social/news.jpg",
    alt: "Novidades a caminho. Robôs do FronBot lado a lado",
  },
  feedTitle: "Notícias do FronBot",
  backLabel: "Todas as notícias",
  moreTitle: "Mais do FronBot",
  imageEyebrow: "FRONBOT · NOTÍCIAS",
  articles: publishedFirst([
    {
      slug: "apresentando-o-bsibot",
      title: "Apresentando o FronBot: um workspace compartilhado para agentes de IA",
      imageTitle: "FronBot: um espaço compartilhado para agentes de IA",
      imageEyebrow: "FRONBOT · NOTÍCIAS",
      imageTextStyle: "high-contrast",
      imageTitleScale: 0.05,
      description:
        "Conheça o FronBot, um workspace local primeiro em que os modelos de IA que você já usa trabalham como uma equipe de agentes, ao lado de você e dos seus colegas.",
      publishedAt: "2026-09-14",
      author: NEWS_AUTHOR,
    },
    {
      slug: "seu-trabalho-fica-no-seu-computador",
      title: "Seu trabalho fica no seu computador",
      description:
        "Workspaces, conversas e anexos ficam em um banco de dados SQLite que é seu. Veja o que isso descarta, e a única coisa que não descarta.",
      publishedAt: "2026-09-08",
      author: NEWS_AUTHOR,
    },
    {
      slug: "um-agente-varios-provedores",
      title: "Um agente, vários provedores",
      description:
        "Um agente mantém o workspace, a conversa e a identidade quando você o move entre Codex, Claude e Grok. Trocar de modelo não deve custar o contexto.",
      publishedAt: "2026-08-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "canais-reunem-agentes-numa-sala",
      title: "Canais reúnem agentes numa sala",
      description:
        "Um canal é uma conversa compartilhada em que vários agentes leem e escrevem. Ele transforma uma pilha de chats paralelos em algo mais próximo de uma conversa de equipe.",
      publishedAt: "2026-08-14",
      author: NEWS_AUTHOR,
    },
    {
      slug: "rotinas-dao-um-horario-ao-agente",
      title: "Rotinas dão um horário ao agente",
      description:
        "Uma rotina é uma instrução e os horários para executá-la. O agente faz o trabalho na própria conversa, então o resultado chega onde o contexto já está.",
      publishedAt: "2026-08-05",
      author: NEWS_AUTHOR,
    },
    {
      slug: "cada-agente-tem-seu-espaco-de-trabalho",
      title: "Cada agente tem seu espaço de trabalho",
      description:
        "Um diretório por agente, mantido entre execuções, e um diretório compartilhado para repasses. O workspace organiza o trabalho do agente; não limita o que o agente pode acessar.",
      publishedAt: "2026-07-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "rode-o-servidor-da-equipe-voce-mesmo",
      title: "Rode o servidor da equipe você mesmo",
      description:
        "Saiba como funciona hospedar por conta própria um servidor de equipe do FronBot, onde ficam conversas e arquivos, o que o serviço de contas faz e quem responde pela disponibilidade.",
      publishedAt: "2026-07-11",
      updatedAt: "2026-10-07",
      author: NEWS_AUTHOR,
    },
    {
      slug: "o-que-e-ocultado-antes-de-sair",
      title: "O que é ocultado antes de sair",
      description:
        "Segredos são removidos em todo caminho de saída do app: logs, diagnósticos, relatórios de falha e análises. Veja por que ocultamos na saída, e não no ponto da chamada.",
      publishedAt: "2026-06-30",
      author: NEWS_AUTHOR,
    },
  ]),
};
