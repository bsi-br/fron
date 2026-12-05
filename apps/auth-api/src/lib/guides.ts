import { type ContentCollection, publishedFirst } from "./content-collection";
import { NEWS_AUTHOR } from "./news";

export const GUIDES_COLLECTION: ContentCollection<"guides"> = {
  id: "guides",
  language: "pt-BR",
  indexRoute: "/guides",
  articleRoute: "/guides/$slug",
  name: "Guias",
  indexTitle: "Guias do FronBot: como comandar uma equipe de agentes de IA",
  indexDescription:
    "Como o FronBot funciona e como comandar uma equipe de agentes de IA. Comece pela configuração do primeiro agente e depois explore guias práticos sobre modelos, agentes e o Marketplace.",
  indexSocialImage: {
    path: "/social/guides.jpg",
    alt: "Da ideia ao resultado. Robôs do FronBot lado a lado",
  },
  feedTitle: "Guias do FronBot",
  backLabel: "Todos os guias",
  moreTitle: "Mais guias",
  imageEyebrow: "FRONBOT · GUIAS",
  articles: publishedFirst([
    {
      slug: "o-bsibot-e-de-codigo-aberto",
      title: "O FronBot é de código aberto? Licença, GitHub e uso comercial",
      description:
        "O código-fonte do FronBot é público no GitHub sob a PolyForm Noncommercial License 1.0.0. Veja o que você pode fazer de graça e o que a licença não permite.",
      publishedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "como-corrigir-erros-de-agentes",
      title: "Erros no OpenCode e no Codex: o que significam e como corrigir",
      description:
        "Corrija erros comuns de agentes de programação: response still truncated, CERT_NOT_YET_VALID, paginated_threads is not supported yet e workspace routing discovery unauthorized (401) ou failed.",
      publishedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "produtividade-com-agentes-de-ia",
      title: "Produtividade com agentes de IA: por que a persistência supera um chat em branco",
      description:
        "Veja como agentes persistentes do FronBot ajudam no trabalho recorrente. Acompanhe uma atualização semanal para um cliente e confira se o contexto salvo reduz a preparação e as correções.",
      publishedAt: "2026-11-19",
      author: NEWS_AUTHOR,
    },
    {
      slug: "fluxos-de-trabalho-com-agentes-de-ia",
      title: "Fluxos de trabalho com agentes de IA: 12 processos repetíveis para equipes pequenas",
      description:
        "Monte uma pequena equipe de agentes no FronBot e reutilize-a em 12 fluxos de trabalho práticos. Defina funções, compartilhe arquivos e conecte pesquisa, redação e revisão.",
      publishedAt: "2026-11-17",
      author: NEWS_AUTHOR,
    },
    {
      slug: "fluxo-de-trabalho-com-agente-de-ia",
      title: "Fluxo de trabalho com um agente de IA: da tarefa ao resultado pronto",
      description:
        "Siga um fluxo de trabalho prático com um agente de IA no FronBot. Escreva instruções claras, confira fontes oficiais, salve o resultado e revise antes de compartilhar.",
      publishedAt: "2026-11-12",
      author: NEWS_AUTHOR,
    },
    {
      slug: "colegas-de-ia-vs-chatbots-de-ia",
      title: "Colegas de IA vs chatbots de IA: quando uma conversa só não basta",
      description:
        "Veja quando um chat rápido com IA é suficiente e como dividir pesquisa, redação e revisão entre agentes do FronBot que passam arquivos uns aos outros.",
      publishedAt: "2026-11-10",
      author: NEWS_AUTHOR,
    },
    {
      slug: "espaco-de-trabalho-de-ia-vs-chat",
      title: "Workspace de agente de IA vs histórico de chat: o que muda na prática?",
      description:
        "Compare o workspace de um agente de IA com o histórico de chat no FronBot. Veja como arquivos salvos, trabalho compartilhado e troca de modelo afetam uma pesquisa em andamento.",
      publishedAt: "2026-11-03",
      author: NEWS_AUTHOR,
    },
    {
      slug: "como-instalar-o-bsibot-em-vps",
      title: "Como instalar o FronBot em uma VPS: guia para Ubuntu e Docker",
      description:
        "Instale o FronBot em uma VPS com Ubuntu ou Docker. Conecte o servidor à sua conta, configure um provedor de IA e gerencie atualizações, logs e backups.",
      publishedAt: "2026-10-30",
      author: NEWS_AUTHOR,
    },
    {
      slug: "importar-agentes-hermes",
      title: "Como importar agentes do Hermes para o FronBot",
      description:
        "Importe seus perfis do Hermes Agent para o FronBot. Escolha o que trazer, revise instruções, memórias e habilidades e confira seus agentes depois da importação.",
      publishedAt: "2026-10-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "importar-agentes-do-grok-bot",
      title: "Como importar agentes do Grok Bot para o FronBot",
      description:
        "Leve seus agentes do Grok Bot para o FronBot com uma única exportação em ZIP. Siga os passos para instruções, habilidades, memórias, rotinas e arquivos opcionais.",
      publishedAt: "2026-10-23",
      author: NEWS_AUTHOR,
    },
    {
      slug: "exemplos-de-agentes-de-ia",
      title: "20 exemplos reais de agentes de IA para trabalho e negócios",
      description:
        "Conheça 20 exemplos práticos de agentes de IA para pesquisa, conteúdo, programação e operações diárias. Cada tarefa no FronBot termina com um resultado que você pode revisar.",
      publishedAt: "2026-10-20",
      author: NEWS_AUTHOR,
    },
    {
      slug: "agentes-de-ia-vs-ia-agentica",
      title: "IA agêntica vs agentes de IA: qual é a diferença?",
      description:
        "Agentes de IA vs IA agêntica: o agente de IA é quem trabalha, a IA agêntica é a forma de trabalhar. Veja as principais diferenças em uma tabela, com um exemplo simples no FronBot.",
      publishedAt: "2026-10-16",
      updatedAt: "2026-11-27",
      author: NEWS_AUTHOR,
    },
    {
      slug: "definicao-de-ia-agentica",
      title: "Definição de IA agêntica: em que ela difere dos chatbots",
      description:
        "O que é IA agêntica? Compare os agentes do FronBot com um chatbot comum: tarefas contínuas, arquivos salvos, verificação de fontes e repasses entre agentes.",
      publishedAt: "2026-10-13",
      author: NEWS_AUTHOR,
    },
    {
      slug: "servidores-hospedados-bsibot",
      title: "Servidores hospedados do FronBot: planos, preços e como funcionam",
      description:
        "Compare planos, preços, armazenamento e limites de equipe dos servidores hospedados do FronBot. Saiba como configurar um e quando hospedar por conta própria é a melhor opção.",
      publishedAt: "2026-10-07",
      author: NEWS_AUTHOR,
    },
    {
      slug: "marketplace-do-bsibot",
      title: "Como usar o Marketplace do FronBot: agentes, habilidades e plugins",
      description:
        "Explore o Marketplace do FronBot, instale agentes, plugins e habilidades e envie o seu próprio agente para análise.",
      publishedAt: "2026-09-29",
      author: NEWS_AUTHOR,
    },
    {
      slug: "o-que-sao-agentes-de-ia",
      title: "O que são agentes de IA? Como funcionam e quando usar",
      description:
        "O que são agentes de IA, como funcionam e quando são úteis? Um guia prático sobre as ferramentas, os casos de uso e os limites deles.",
      publishedAt: "2026-09-24",
      author: NEWS_AUTHOR,
    },
    {
      slug: "bsibot-101",
      title: "Como usar o FronBot: configure seu primeiro agente de IA",
      description:
        "O que é o FronBot, o que um agente mantém entre execuções e como colocar um para fazer trabalho de verdade no seu computador. Comece aqui se você ainda não abriu o app.",
      publishedAt: "2026-09-12",
      author: NEWS_AUTHOR,
    },
    {
      slug: "o-que-e-o-bsibot",
      title: "O que é o FronBot? Modelos, provedores e agentes explicados",
      description:
        "Uma explicação prática sobre modelos, provedores, agentes e o workspace local primeiro que reúne tudo isso.",
      publishedAt: "2026-09-15",
      author: NEWS_AUTHOR,
    },
  ]),
};
