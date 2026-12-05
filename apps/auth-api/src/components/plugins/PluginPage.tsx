import { createBsiBotPluginUrl, createWebAppPluginPath, pluginLinkText } from "@bsibot/contracts/plugin-links";
import type { JSX } from "@solidjs/web";
import { Link } from "@tanstack/solid-router";
import { For, onSettled, Show } from "solid-js";
import { findPluginGuide } from "../../content/plugins";
import { landingAnalytics } from "../../lib/analytics";
import { EXTERNAL_LINK_REL } from "../../lib/landing-links";
import { MARKETPLACE_APPS_ROUTE } from "../../lib/marketplace-routes";
import {
  pluginCategoryLabel,
  pluginConnectSteps,
  pluginExternalHref,
  pluginMcpIntro,
  pluginMcpServers,
  pluginPath,
  pluginSkills,
  type SitePlugin,
  type SitePluginConnectStep,
} from "../../lib/plugins";
import { CompareFaq, CompareSources } from "../compare/CompareParts";
import { ArticleGradient } from "../content/ArticleGradient";
import { LandingFooter } from "../landing/LandingFooter";
import { LandingIcon, type LandingIconName } from "../landing/LandingIcon";
import { SiteHeader } from "../landing/SiteHeader";
import { PluginIcon } from "./PluginIcon";
import { PluginLogo } from "./PluginLogo";
import { PluginOpenButtons } from "./PluginOpenButtons";

function PluginSection(props: { id: string; title: string; count: number; children: JSX.Element }) {
  return (
    <section class="plugin-section" aria-labelledby={props.id}>
      <h2 class="plugin-section-title" id={props.id}>
        {props.title}
        <span class="plugin-section-count">{props.count}</span>
      </h2>
      {props.children}
    </section>
  );
}

function PluginRow(props: { icon: LandingIconName; title: string; description: string; media?: JSX.Element }) {
  return (
    <li class="plugin-row">
      <span class="plugin-row-icon">{props.media ?? <LandingIcon name={props.icon} />}</span>
      <div class="plugin-row-text">
        <h3 class="plugin-row-title">{props.title}</h3>
        <p class="plugin-row-copy">{props.description}</p>
      </div>
    </li>
  );
}

function PluginTextSection(props: { id: string; title: string; children: JSX.Element }) {
  return (
    <section class="plugin-section" aria-labelledby={props.id}>
      <h2 class="plugin-section-title" id={props.id}>
        {props.title}
      </h2>
      {props.children}
    </section>
  );
}

function PluginConnectDocsLink(props: { href: string | null; label: string | null }) {
  return (
    <Show when={props.href}>
      {(href) => (
        <p class="provider-step-links">
          <a href={href()} target="_blank" rel={EXTERNAL_LINK_REL}>
            {props.label ?? "Documentation"}
            <LandingIcon name="arrow-up-right" class="provider-step-arrow" />
          </a>
        </p>
      )}
    </Show>
  );
}

function PluginConnectStep(props: { step: SitePluginConnectStep; appCount: number }) {
  const prefix = () => (props.appCount > 1 ? `${props.step.app}: ` : "");
  return (
    <li class="provider-step">
      <Show when={props.step.kind === "link"}>
        <h3 class="provider-step-title">{prefix()}Entrar</h3>
        <p class="provider-step-text">
          Pressione Conectar e conclua o login no seu navegador. O FronBot guarda o token no computador que executa o
          FronBot. Você pode desconectar a qualquer momento.
        </p>
      </Show>
      <Show when={props.step.kind === "key" ? props.step : undefined}>
        {(step) => (
          <>
            <h3 class="provider-step-title">
              {prefix()}Add your {step().fields.length > 1 ? "details" : step().fields[0]?.label}
            </h3>
            <p class="provider-step-text">
              Pressione Conectar e informe {step().fields.length > 1 ? "estes valores" : "este valor"}. O FronBot guarda{" "}
              {step().fields.length > 1 ? "eles" : "ele"} no computador que executa o FronBot.
            </p>
            <ul class="plugin-connect-fields">
              <For each={step().fields}>
                {(field) => (
                  <li>
                    <strong class="plugin-connect-field-label">{field.label}</strong>
                    <Show when={field.optional}> (opcional)</Show>
                    <Show when={field.hint}>{(hint) => <> - {hint()}</>}</Show>
                  </li>
                )}
              </For>
            </ul>
            <PluginConnectDocsLink href={step().docsUrl} label={step().docsLabel} />
          </>
        )}
      </Show>
      <Show when={props.step.kind === "local" ? props.step : undefined}>
        {(step) => (
          <>
            <h3 class="provider-step-title">
              {prefix()}Configure {step().label}
            </h3>
            <p class="provider-step-text">
              O servidor roda no computador que executa o FronBot, então ele precisa de {step().label} antes.
            </p>
            <ol class="plugin-connect-fields">
              <For each={step().steps}>{(line) => <li>{line}</li>}</For>
            </ol>
            <Show when={step().note}>{(note) => <p class="provider-step-text">{note()}</p>}</Show>
            <PluginConnectDocsLink href={step().docsUrl} label={step().docsLabel} />
          </>
        )}
      </Show>
    </li>
  );
}

export interface PluginPageProps {
  plugin: SitePlugin;
}

export function PluginPage(props: PluginPageProps) {
  onSettled(() => landingAnalytics.start(document, window.location.hostname, pluginPath(props.plugin.slug)));

  const skills = () => pluginSkills(props.plugin);
  const guide = () => findPluginGuide(props.plugin.slug);
  const connectSteps = () => pluginConnectSteps(props.plugin);

  const links = () =>
    [
      { label: "Site", href: pluginExternalHref(props.plugin.websiteUrl) },
      { label: "Política de privacidade", href: pluginExternalHref(props.plugin.privacyPolicyUrl) },
      { label: "Termos", href: pluginExternalHref(props.plugin.termsUrl) },
    ].flatMap((link) => (link.href ? [{ label: link.label, href: link.href }] : []));

  return (
    <div class="landing-page post-article">
      <SiteHeader page="content" />

      <main class="post-main">
        <article class="post-container post-article-body">
          <header class="post-article-header" data-enter="post-copy">
            <Link class="post-article-back" to={MARKETPLACE_APPS_ROUTE}>
              Todos os plugins
            </Link>
            <div class="plugin-hero-row">
              <div class="plugin-hero-heading">
                <div class="plugin-hero-mark">
                  <PluginIcon
                    slug={props.plugin.slug}
                    class="plugin-hero-mark-icon"
                    fallback={
                      <>
                        <ArticleGradient title={props.plugin.name} mode="live" />
                        <PluginLogo slug={props.plugin.slug} name={props.plugin.name} class="plugin-hero-mark-logo" />
                      </>
                    }
                  />
                </div>
                <div class="plugin-hero-text">
                  <h1 class="post-article-title">{props.plugin.name}</h1>
                  <p class="post-article-standfirst plugin-hero-standfirst">{props.plugin.tagline}</p>
                </div>
              </div>
              <PluginOpenButtons
                href={createBsiBotPluginUrl(props.plugin.slug)}
                browserHref={createWebAppPluginPath(props.plugin.slug)}
                label="Abrir no FronBot"
                downloadCopy={`${props.plugin.name} é instalado dentro do FronBot. Instale o app e depois abra este plugin pela aba Apps.`}
              />
            </div>
          </header>

          <div class="post-article-art" data-enter="post-art">
            <ArticleGradient title={props.plugin.name} mode="live" />
            <PluginLogo slug={props.plugin.slug} name={props.plugin.name} class="plugin-hero-logo" />
          </div>

          <div class="plugin-body" data-enter="post-prose">
            <p class="plugin-description">{props.plugin.description}</p>

            <Show when={props.plugin.apps.length > 0}>
              <PluginTextSection id="plugin-mcp-title" title={`${props.plugin.name} MCP server`}>
                <p class="plugin-description">{pluginMcpIntro(props.plugin)}</p>
                <ul class="plugin-connect-fields">
                  <For each={pluginMcpServers(props.plugin)}>
                    {(server) => (
                      <li>
                        <strong class="plugin-connect-field-label">{server.app}</strong>: {server.where}{" "}
                        <code class="plugin-mcp-address">{server.address}</code>
                      </li>
                    )}
                  </For>
                </ul>
              </PluginTextSection>
            </Show>

            <Show when={guide()}>
              {(written) => (
                <PluginTextSection id="plugin-uses-title" title={`O que um agente pode fazer com ${props.plugin.name}`}>
                  <ul class="provider-adds-grid plugin-uses">
                    <For each={written().uses}>
                      {(use) => (
                        <li class="provider-add">
                          <h3 class="provider-add-title">{use.title}</h3>
                          <p class="provider-add-text">{use.text}</p>
                        </li>
                      )}
                    </For>
                  </ul>
                </PluginTextSection>
              )}
            </Show>

            <PluginTextSection id="plugin-connect-title" title={`Como conectar ${props.plugin.name} ao FronBot`}>
              <ol class="provider-steps plugin-connect">
                <li class="provider-step">
                  <h3 class="provider-step-title">Open {props.plugin.name} in FronBot</h3>
                  <p class="provider-step-text">
                    Clique em Abrir no FronBot nesta página, ou encontre {props.plugin.name} na aba Apps do app. Instale
                    o app antes, se ele não estiver neste computador.
                  </p>
                </li>
                <For each={connectSteps()}>
                  {(step) => <PluginConnectStep step={step} appCount={props.plugin.apps.length} />}
                </For>
                <li class="provider-step">
                  <h3 class="provider-step-title">Dê uma tarefa a um agente</h3>
                  <p class="provider-step-text">
                    {connectSteps().length === 0
                      ? `O FronBot não pede login nem chave para ${props.plugin.name}. `
                      : ""}
                    Peça a um agente um trabalho que precise de {props.plugin.name}
                    {props.plugin.prompts.length > 0 ? ", como um dos exemplos abaixo" : ""}. O agente usa as
                    ferramentas do plugin para fazer isso.
                  </p>
                </li>
              </ol>
            </PluginTextSection>

            <Show when={props.plugin.prompts.length > 0}>
              <PluginSection id="plugin-prompts-title" title="Exemplos de pedidos" count={props.plugin.prompts.length}>
                <div class="plugin-prompts-card">
                  <ArticleGradient title={props.plugin.name} mode="live" />
                  <ul class="plugin-prompts">
                    <For each={props.plugin.prompts}>
                      {(prompt) => (
                        <li class="plugin-prompt">
                          <span class="plugin-prompt-chip">
                            <PluginIcon
                              slug={props.plugin.slug}
                              class="plugin-prompt-icon"
                              fallback={
                                <PluginLogo
                                  slug={props.plugin.slug}
                                  name={props.plugin.name}
                                  class="plugin-prompt-mark"
                                />
                              }
                            />
                            {props.plugin.name}
                          </span>
                          <span class="plugin-prompt-text">{prompt.text}</span>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              </PluginSection>
            </Show>

            <Show when={props.plugin.apps.length > 0}>
              <PluginSection id="plugin-apps-title" title="Apps" count={props.plugin.apps.length}>
                <ul class="plugin-rows">
                  <For each={props.plugin.apps}>
                    {(app) => (
                      <PluginRow
                        icon="puzzle"
                        title={app.name}
                        description={app.description}
                        media={
                          <PluginIcon
                            slug={props.plugin.slug}
                            appId={app.id}
                            fallback={<LandingIcon name="puzzle" />}
                          />
                        }
                      />
                    )}
                  </For>
                </ul>
              </PluginSection>
            </Show>

            <Show when={skills().length > 0}>
              <PluginSection id="plugin-skills-title" title="Habilidades" count={skills().length}>
                <ul class="plugin-rows">
                  <For each={skills()}>
                    {(skill) => <PluginRow icon="blocks" title={skill.slug} description={skill.description} />}
                  </For>
                </ul>
              </PluginSection>
            </Show>

            <PluginSection id="plugin-information-title" title="Informações" count={3 + links().length}>
              <dl class="plugin-facts">
                <div class="plugin-fact">
                  <dt>Desenvolvedor</dt>
                  <dd>{props.plugin.creatorName}</dd>
                </div>
                <div class="plugin-fact">
                  <dt>Categoria</dt>
                  <dd>{pluginCategoryLabel(props.plugin.category)}</dd>
                </div>
                <div class="plugin-fact">
                  <dt>Versão</dt>
                  <dd>{props.plugin.version}</dd>
                </div>
                <For each={links()}>
                  {(link) => (
                    <div class="plugin-fact">
                      <dt>{link.label}</dt>
                      <dd>
                        <a class="plugin-fact-link" href={link.href} target="_blank" rel={EXTERNAL_LINK_REL}>
                          {pluginLinkText(link.href)}
                        </a>
                      </dd>
                    </div>
                  )}
                </For>
              </dl>
            </PluginSection>

            <Show when={guide()}>
              {(written) => (
                <>
                  <CompareFaq faq={written().faq} />
                  <CompareSources subject={props.plugin.name} page={written()} />
                </>
              )}
            </Show>
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
