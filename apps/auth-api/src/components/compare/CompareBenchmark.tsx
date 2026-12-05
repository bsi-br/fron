import { For, Show } from "solid-js";
import {
  BENCHMARK_METHOD_URL,
  BENCHMARK_URL,
  type Benchmark,
  type BenchmarkRow,
} from "../../content/compare/comparison";
import { formatArticleDate } from "../../lib/content-collection";
import { EXTERNAL_LINK_REL } from "../../lib/landing-links";
import { RevealSection } from "./CompareParts";
import { RivalMark } from "./RivalMark";

type Measure = "score" | "costUsd" | "minutes";

const MEASURES: readonly { key: Measure; label: string; hint: string; format: (value: number) => string }[] = [
  { key: "score", label: "Pontuação no índice", hint: "Maior é melhor", format: (value) => `${value}` },
  {
    key: "costUsd",
    label: "Custo de API por tarefa",
    hint: "Menor é melhor",
    format: (value) => `$${value.toFixed(2)}`,
  },
  { key: "minutes", label: "Tempo por tarefa", hint: "Menor é melhor", format: (value) => `${Math.round(value)} min` },
];

export function CompareBenchmark(props: { benchmark: Benchmark }) {
  const largest = (key: Measure) => Math.max(...props.benchmark.rows.map((row) => row[key]));
  const share = (row: BenchmarkRow, key: Measure) => row[key] / largest(key);

  return (
    <RevealSection class="compare-bench" titleId="compare-bench-title" title="Em números">
      <p class="compare-bench-takeaway">{props.benchmark.takeaway}</p>
      <div class="compare-table-frame">
        <table class="compare-table compare-bench-table">
          <caption class="landing-visually-hidden">
            {`Índice de agentes de programação da Artificial Analysis, lido em ${formatArticleDate(props.benchmark.checkedAt, "pt-BR")}`}
          </caption>
          <thead>
            <tr>
              <th scope="col">Agente e modelo</th>
              <For each={MEASURES}>
                {(measure) => (
                  <th scope="col">
                    {measure.label}
                    <span class="compare-bench-hint">{measure.hint}</span>
                  </th>
                )}
              </For>
            </tr>
          </thead>
          <tbody>
            <For each={props.benchmark.rows}>
              {(row, index) => (
                <tr data-agent={row.agent} style={{ "--compare-index": index() }}>
                  <th scope="row">
                    <span class="compare-bench-agent">
                      <RivalMark name={row.agent} class="compare-table-logo compare-mark-rival" />
                      <span>
                        <span class="compare-bench-name">{row.name}</span>
                        <span class="compare-bench-model">{row.model}</span>
                        <Show when={row.note}>{(note) => <span class="compare-bench-note">{note()}</span>}</Show>
                      </span>
                    </span>
                  </th>
                  <For each={MEASURES}>
                    {(measure) => (
                      <td>
                        <span class="compare-bench-cell">
                          <span
                            class="compare-bench-bar"
                            style={{ "--compare-bench-share": share(row, measure.key) }}
                            aria-hidden="true"
                          />
                          <span class="compare-bench-value">{measure.format(row[measure.key])}</span>
                        </span>
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
      <p class="compare-bench-credit">
        Dados do{" "}
        <a href={BENCHMARK_URL} target="_blank" rel={EXTERNAL_LINK_REL}>
          índice de agentes de programação da Artificial Analysis
        </a>
        , lido em{" "}
        <time datetime={props.benchmark.checkedAt}>{formatArticleDate(props.benchmark.checkedAt, "pt-BR")}</time>. O
        custo é o preço de uma tarefa na API com pagamento por token, não o preço de um plano. Cada linha é um agente
        com um modelo, testado{" "}
        <a href={BENCHMARK_METHOD_URL} target="_blank" rel={EXTERNAL_LINK_REL}>
          como a Artificial Analysis descreve
        </a>
        .
      </p>
    </RevealSection>
  );
}
