import type { JSX } from "@solidjs/web";
import { createSignal, For, onSettled } from "solid-js";
import { landingAnalytics } from "../../lib/analytics";
import { BRAND_LOCKUPS, BRAND_ROBOTS, type BrandAsset, type BrandSpace, brandAssetPath } from "../../lib/brand-assets";
import { BRAND_ROUTE } from "../../lib/brand-page";
import { LandingFooter } from "../landing/LandingFooter";
import { SiteHeader } from "../landing/SiteHeader";
import { copyBrandSvg, saveBrandPng, saveBrandZip } from "./brand-files";

const COPIED_MS = 1600;
const STAGE_ROBOTS = [BRAND_ROBOTS[4], BRAND_ROBOTS[0], BRAND_ROBOTS[9]].filter((robot) => robot !== undefined);

export function BrandPage() {
  onSettled(() => landingAnalytics.start(document, window.location.hostname, BRAND_ROUTE));

  return (
    <div class="landing-page brand-page">
      <SiteHeader page="content" />
      <main class="download-main brand-main" lang="pt-BR">
        <header class="brand-hero" data-enter="post-copy">
          <BrandStage />
          <div class="brand-hero-row">
            <div class="brand-hero-text">
              <h1 class="post-article-title brand-hero-title">Marca</h1>
              <p class="post-article-standfirst brand-hero-intro">
                Os 12 robôs e o logotipo do FronBot. Baixe um arquivo ou o pacote completo.
              </p>
            </div>
            <DownloadAllButton />
          </div>
        </header>
        <BrandAssetGroups />
      </main>
      <LandingFooter />
    </div>
  );
}

function BrandStage() {
  return (
    <div class="brand-stage brand-stage-robots" aria-hidden="true">
      <For each={STAGE_ROBOTS}>{(robot) => <img src={robot.path} alt="" width="300" height="300" />}</For>
    </div>
  );
}

function DownloadAllButton() {
  const [busy, setBusy] = createSignal(false);
  const download = async () => {
    setBusy(true);
    try {
      await saveBrandZip();
    } catch {
    } finally {
      setBusy(false);
    }
  };
  return (
    <button
      type="button"
      class="landing-button landing-button-primary landing-button-md"
      data-icon="download"
      disabled={busy()}
      onClick={() => void download()}
    >
      {busy() ? "Preparando arquivos…" : "Baixar tudo"}
    </button>
  );
}

function BrandAssetGroups() {
  const [space, setSpace] = createSignal<BrandSpace>("tight");
  return (
    <div class="brand-groups">
      <BrandRobotGroup />
      <BrandAssetGroup title="Logo com nome" assets={BRAND_LOCKUPS[space()]} wide>
        <fieldset class="plugin-filters brand-space-toggle">
          <legend class="landing-visually-hidden">Área de respiro</legend>
          <button
            type="button"
            class="plugin-tag-button"
            aria-pressed={space() === "tight" ? "true" : "false"}
            onClick={() => setSpace("tight")}
          >
            Sem área de respiro
          </button>
          <button
            type="button"
            class="plugin-tag-button"
            aria-pressed={space() === "safe" ? "true" : "false"}
            onClick={() => setSpace("safe")}
          >
            Com área de respiro
          </button>
        </fieldset>
      </BrandAssetGroup>
    </div>
  );
}

function BrandRobotGroup() {
  return (
    <section class="brand-group">
      <div class="brand-group-head">
        <h2 class="brand-group-title">Robôs</h2>
      </div>
      <ul class="brand-cards">
        <For each={BRAND_ROBOTS}>
          {(robot) => (
            <li class="brand-card">
              <div class="brand-card-art" data-surface="dark">
                <img
                  class="brand-card-image"
                  src={robot.path}
                  alt={`FronBot ${robot.label}`}
                  width="300"
                  height="300"
                />
              </div>
              <div class="brand-card-body">
                <h3 class="brand-card-name">{robot.label}</h3>
                <div class="brand-card-actions">
                  <a
                    class="landing-button landing-button-secondary landing-button-sm"
                    data-icon="download"
                    href={robot.path}
                    download={`${robot.file}.webp`}
                  >
                    WebP
                  </a>
                </div>
              </div>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}

function BrandAssetGroup(props: {
  title: string;
  assets: readonly BrandAsset[];
  wide?: boolean;
  children?: JSX.Element;
}) {
  return (
    <section class="brand-group">
      <div class="brand-group-head">
        <h2 class="brand-group-title">{props.title}</h2>
        {props.children}
      </div>
      <ul class="brand-cards" data-wide={props.wide ? "true" : undefined}>
        <For each={props.assets}>{(asset) => <BrandAssetCard asset={asset} />}</For>
      </ul>
    </section>
  );
}

function BrandAssetCard(props: { asset: BrandAsset }) {
  return (
    <li class="brand-card">
      <div class="brand-card-art" data-surface={props.asset.surface}>
        <img
          class="brand-card-image"
          src={brandAssetPath(props.asset)}
          alt={`FronBot ${props.asset.label}`}
          width={props.asset.width}
          height={props.asset.height}
        />
      </div>
      <div class="brand-card-body">
        <h3 class="brand-card-name">{props.asset.label}</h3>
        <div class="brand-card-actions">
          <a
            class="landing-button landing-button-secondary landing-button-sm"
            data-icon="download"
            href={brandAssetPath(props.asset)}
            download={`${props.asset.file}.svg`}
          >
            SVG
          </a>
          <button
            type="button"
            class="landing-button landing-button-secondary landing-button-sm"
            data-icon="download"
            onClick={() => void saveBrandPng(props.asset).catch(() => undefined)}
          >
            PNG
          </button>
          <CopySvgButton asset={props.asset} />
        </div>
      </div>
    </li>
  );
}

function CopySvgButton(props: { asset: BrandAsset }) {
  const [copied, setCopied] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const copy = async () => {
    try {
      await copyBrandSvg(props.asset);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer);
    timer = setTimeout(() => setCopied(false), COPIED_MS);
  };
  onSettled(() => () => clearTimeout(timer));
  return (
    <button
      type="button"
      class="landing-button landing-button-secondary landing-button-sm"
      data-icon={copied() ? "check" : "copy"}
      onClick={() => void copy()}
    >
      {copied() ? "Copiado" : "Copiar SVG"}
    </button>
  );
}
