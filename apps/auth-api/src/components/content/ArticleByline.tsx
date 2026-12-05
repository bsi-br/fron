import { cx } from "@bsibot/ui/utils";
import { type CollectionArticle, type ContentCollection, formatArticleDate } from "../../lib/content-collection";

export interface ArticleBylineProps {
  article: CollectionArticle;
  language?: ContentCollection["language"];
  class?: string;
}

export function ArticleByline(props: ArticleBylineProps) {
  return (
    <span class={cx("post-meta post-byline", props.class)}>
      <time datetime={props.article.publishedAt}>{formatArticleDate(props.article.publishedAt, props.language)}</time>
      <span aria-hidden="true">·</span>
      <span>{props.article.author}</span>
    </span>
  );
}
