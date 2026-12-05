import { Link } from "@tanstack/solid-router";
import { For, Show } from "solid-js";
import { BSIBOT_PLANS, type BsiBotPlan } from "../../content/compare/comparison";
import { BSIBOT_ADDS, type ProviderPage } from "../../content/providers/provider-page";
import { COMPARE_COLLECTION } from "../../lib/compare";
import {
  type CollectionArticle,
  type ContentCollection,
  findArticle,
  formatArticleDate,
} from "../../lib/content-collection";
import { DOWNLOAD_PLATFORM_ORDER, DOWNLOAD_PLATFORMS } from "../../lib/download-platforms";
import { PRODUCT_SURFACES_ENABLED } from "../../lib/public-surfaces";
import { CheckedMeta, CompareFaq, CompareSources, PlanCard, RevealSection } from "../compare/CompareParts";
import { ArticleGradient } from "../content/ArticleGradient";
import { DataArticleFrame } from "../content/DataArticleFrame";
import { LandingIcon } from "../landing/LandingIcon";
import { ProviderMarks } from "./ProviderMarks";

export interface ProviderArticlePageProps {
  collection: ContentCollection<"providers">;
  article: CollectionArticle;
  page: ProviderPage;
}

export function ProviderArticlePage(props: ProviderArticlePageProps) {
  const isThisProvider = (plan: BsiBotPlan) => plan.provider === props.page.provider;
  const plans = () => [...BSIBOT_PLANS.filter(isThisProvider), ...BSIBOT_PLANS.filter((plan) => !isThisProvider(plan))];
  const adds = () => [...props.page.adds, ...BSIBOT_ADDS];
  const comparisons = () =>
    props.page.comparisons.flatMap((slug) => {
      const article = findArticle(COMPARE_COLLECTION, slug);
      return article ? [article] : [];
    });

  return (
    <DataArticleFrame collection={props.collection} article={props.article}>
      <header class="compare-hero">
        <div class="compare-hero-copy" data-enter="post-copy">
          <Link class="post-article-back" to={props.collection.indexRoute}>
            {props.collection.backLabel}
          </Link>
          <p class="compare-eyebrow">Provedor</p>
          <h1 class="compare-title">{props.article.title}</h1>
          <p class="compare-standfirst">{props.page.answer}</p>
          <CheckedMeta checkedAt={props.page.checkedAt} />
        </div>

        <div class="compare-stage" aria-hidden="true">
          <ArticleGradient
            title={props.article.title}
            art={{ collection: props.collection, slug: props.article.slug, shape: "featured" }}
            mode="live"
            class="compare-stage-art"
          />
          <ProviderMarks page={props.page} />
        </div>
      </header>

      <RevealSection class="provider-setup" titleId="provider-setup-title" title="Como configurar">
        <ol class="provider-steps">
          <Show when={PRODUCT_SURFACES_ENABLED}>
            <li class="provider-step">
              <h3 class="provider-step-title">Baixe o FronBot</h3>
              <p class="provider-step-text">
                Para macOS 13 ou superior em Apple silicon ou Intel, Windows 10 ou superior em x64, ou Linux x64 ou
                arm64.
              </p>
              <p class="provider-step-links">
                <For each={DOWNLOAD_PLATFORM_ORDER}>
                  {(platform) => (
                    <Link to="/download/$platform" params={{ platform }}>
                      {DOWNLOAD_PLATFORMS[platform].label}
                      <LandingIcon name="arrow-right" class="provider-step-arrow" />
                    </Link>
                  )}
                </For>
              </p>
            </li>
          </Show>
          <li class="provider-step">
            <h3 class="provider-step-title">Conecte {props.page.name}</h3>
            <p class="provider-step-text">
              <WithCode text={props.page.connect} />
            </p>
          </li>
          <li class="provider-step">
            <h3 class="provider-step-title">Dê uma tarefa ao seu agente</h3>
            <p class="provider-step-text">
              Crie um agente com {props.page.name}, escolha o modelo e dê a ele uma tarefa. O FronBot cria uma pasta de
              workspace para ele. Quando o trabalho crescer, adicione agentes de outros provedores ao mesmo canal.
            </p>
          </li>
        </ol>
      </RevealSection>

      <RevealSection class="provider-adds" titleId="provider-adds-title" title="O que o FronBot acrescenta">
        <ul class="provider-adds-grid">
          <For each={adds()}>
            {(add, index) => (
              <li class="provider-add" style={{ "--compare-index": index() }}>
                <LandingIcon name={add.icon} class="provider-add-icon" />
                <h3 class="provider-add-title">{add.title}</h3>
                <p class="provider-add-text">{add.text}</p>
              </li>
            )}
          </For>
        </ul>
      </RevealSection>

      <RevealSection class="provider-official" titleId="provider-official-title" title="Apps oficiais">
        <p class="compare-plans-lead">
          Os apps oferecidos por {props.page.vendor} e onde eles rodam. O FronBot executa o mesmo agente, então você
          pode usar os dois.
        </p>
        <div class="compare-table-frame">
          <table class="compare-table provider-table">
            <caption class="landing-visually-hidden">
              Apps oferecidos por {props.page.vendor}, verificados em{" "}
              {formatArticleDate(props.page.checkedAt, props.collection.language)}
            </caption>
            <thead>
              <tr>
                <th scope="col">App</th>
                <th scope="col">Onde roda</th>
                <th scope="col">O que é</th>
              </tr>
            </thead>
            <tbody>
              <For each={props.page.officialApps}>
                {(app, index) => (
                  <tr style={{ "--compare-index": index() }}>
                    <th scope="row">{app.name}</th>
                    <td>{app.platforms}</td>
                    <td>
                      <WithCode text={app.note} />
                    </td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
      </RevealSection>

      <RevealSection
        class="compare-plans"
        titleId="compare-plans-title"
        title="Todos os planos que um agente pode usar"
      >
        <p class="compare-plans-lead">
          Entre eles: {props.page.name}. Escolha um provedor para cada agente e troque depois: o agente mantém a função,
          o workspace e a conversa.
        </p>
        <ul class="compare-plans-grid">
          <For each={plans()}>
            {(plan, index) => <PlanCard plan={plan} index={index()} highlighted={isThisProvider(plan)} />}
          </For>
        </ul>
      </RevealSection>

      <Show when={comparisons().length > 0}>
        <RevealSection class="provider-related" titleId="provider-related-title" title="Comparações">
          <ul class="provider-related-list">
            <For each={comparisons()}>
              {(article) => (
                <li>
                  <Link to={COMPARE_COLLECTION.articleRoute} params={{ slug: article.slug }}>
                    {article.title}
                    <LandingIcon name="arrow-right" class="provider-step-arrow provider-related-arrow" />
                  </Link>
                </li>
              )}
            </For>
          </ul>
        </RevealSection>
      </Show>

      <CompareFaq faq={props.page.faq} />

      <CompareSources subject={props.page.name} page={props.page} />
    </DataArticleFrame>
  );
}

function WithCode(props: { text: string }) {
  const parts = () => props.text.split("`").map((text, index) => ({ text, code: index % 2 === 1 }));
  return <For each={parts()}>{(part) => (part.code ? <code>{part.text}</code> : part.text)}</For>;
}
