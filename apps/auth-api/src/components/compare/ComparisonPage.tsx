import { Link } from "@tanstack/solid-router";
import { For } from "solid-js";
import { BSIBOT_PLANS, type Comparison, comparisonScore } from "../../content/compare/comparison";
import { type CollectionArticle, type ContentCollection, formatArticleDate } from "../../lib/content-collection";
import { ArticleGradient } from "../content/ArticleGradient";
import { DataArticleFrame } from "../content/DataArticleFrame";
import { LandingIcon } from "../landing/LandingIcon";
import {
  CheckedMeta,
  ChoiceCard,
  CompareFaq,
  CompareMarks,
  CompareSources,
  PlanCard,
  RevealSection,
  SideCard,
  SideMark,
  type SideProps,
  UnbrokenName,
  ValueCell,
} from "./CompareParts";
import { RivalMark } from "./RivalMark";

export interface ComparisonPageProps {
  collection: ContentCollection<"compare">;
  article: CollectionArticle;
  comparison: Comparison;
}

export function ComparisonPage(props: ComparisonPageProps) {
  const rival = () => props.comparison.rival;
  const bsibot: SideProps = { side: "bsibot", name: "FronBot" };
  const rivalSide = (): SideProps => ({ side: "rival", name: rival().name, mark: rival().mark });
  const score = () => comparisonScore(props.comparison.rows, ["bsibot", "rival"]);
  const topics = () => props.comparison.rows.length;

  return (
    <DataArticleFrame collection={props.collection} article={props.article}>
      <header class="compare-hero">
        <div class="compare-hero-copy" data-enter="post-copy">
          <Link class="post-article-back" to={props.collection.indexRoute}>
            {props.collection.backLabel}
          </Link>
          <p class="compare-eyebrow">Comparação</p>
          <h1 class="compare-title">
            <UnbrokenName text={props.article.title} names={[rival().name]} />
          </h1>
          <p class="compare-standfirst">{props.article.description}</p>
          <CheckedMeta checkedAt={props.comparison.checkedAt} />
        </div>

        <div class="compare-stage" aria-hidden="true">
          <ArticleGradient
            title={props.article.title}
            art={{ collection: props.collection, slug: props.article.slug, shape: "featured" }}
            mode="live"
            class="compare-stage-art"
          />
          <CompareMarks sides={[bsibot, rivalSide()]} />
        </div>
      </header>

      <RevealSection class="compare-answer" titleId="compare-answer-title" title="A resposta curta">
        <p class="compare-answer-text">{props.comparison.answer}</p>
        <div class="compare-pair">
          <ChoiceCard {...bsibot} points={props.comparison.chooseFronBot} recommended />
          <ChoiceCard {...rivalSide()} points={props.comparison.chooseRival} />
        </div>
      </RevealSection>

      <RevealSection class="compare-plans" titleId="compare-plans-title" title="Use os planos que você já paga">
        <p class="compare-plans-lead">
          O FronBot não vende modelos. Entre com os planos de IA que você já tem, ou conecte o seu próprio modelo, e dê
          a cada agente o que combina com a função dele.
        </p>
        <ul class="compare-plans-grid">
          <For each={BSIBOT_PLANS}>{(plan, index) => <PlanCard plan={plan} index={index()} />}</For>
        </ul>
        <p class="compare-plans-rival">
          <RivalMark name={rival().mark} class="compare-plans-rival-logo compare-mark-rival" />
          <span>
            <strong>{rival().name}:</strong> {props.comparison.rivalPlans}
          </span>
        </p>
      </RevealSection>

      <RevealSection class="compare-glance" titleId="compare-glance-title" title="Visão geral">
        <p class="compare-glance-summary">
          {`O FronBot é melhor em ${score()[0]} de ${topics()} tópicos, e o ${rival().name} em ${score()[1]}.`}
        </p>
        <div class="compare-table-frame">
          <table class="compare-table">
            <caption class="landing-visually-hidden">
              {`FronBot e ${rival().name} comparados, verificado em ${formatArticleDate(props.comparison.checkedAt, "pt-BR")}`}
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <span class="landing-visually-hidden">Tópico</span>
                </th>
                <For each={[bsibot, rivalSide()]}>
                  {(side) => (
                    <th scope="col" data-side={side.side}>
                      <span class="compare-table-brand">
                        <SideMark mark={side.mark} class="compare-table-logo" />
                        {side.name}
                      </span>
                    </th>
                  )}
                </For>
              </tr>
            </thead>
            <tbody>
              <For each={props.comparison.rows}>
                {(row, index) => (
                  <tr style={{ "--compare-index": index() }}>
                    <th scope="row">
                      <span class="compare-topic">
                        <LandingIcon name={row.icon} class="compare-topic-icon" />
                        {row.topic}
                      </span>
                    </th>
                    <ValueCell side="bsibot" better={row.better} text={row.bsibot} />
                    <ValueCell side="rival" better={row.better} text={row.rival} />
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
      </RevealSection>

      <p class="compare-intro">{props.comparison.intro}</p>

      <For each={props.comparison.sections}>
        {(section, index) => (
          <RevealSection class="compare-depth" titleId={`compare-depth-${index()}`} title={section.title}>
            <div class="compare-pair">
              <SideCard {...bsibot} text={section.bsibot} better={section.better} />
              <SideCard {...rivalSide()} text={section.rival} better={section.better} />
            </div>
          </RevealSection>
        )}
      </For>

      <CompareFaq faq={props.comparison.faq} />

      <CompareSources subject={rival().name} page={props.comparison} />
    </DataArticleFrame>
  );
}
