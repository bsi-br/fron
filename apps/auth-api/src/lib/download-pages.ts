import { ANDROID_APK_AVAILABLE } from "./android-apk";
import { DOWNLOAD_PLATFORM_ORDER, type DownloadPlatform } from "./download-platforms";
import { faqStructuredData, type LandingQuestion } from "./landing-faq";
import {
  BSIBOT_ALTERNATE_DOWNLOAD_LINKS,
  BSIBOT_ANDROID_APK_LINK,
  BSIBOT_DOWNLOAD_LINKS,
  BSIBOT_DOWNLOAD_PAGE_LINKS,
} from "./landing-links";
import { MOBILE_APP_ORDER, MOBILE_APPS, type MobilePlatform } from "./mobile-apps";
import { BSIBOT_SITE_URL, BSIBOT_X_HANDLE, type PageSocialImage, pageSocialImageMeta } from "./site-metadata";
import { BSIBOT_SOFTWARE_APPLICATION } from "./software-application";

export const DOWNLOAD_PAGES_UPDATED_AT = "2026-10-15";

export type DownloadPagePlatform = DownloadPlatform | MobilePlatform;

export const DOWNLOAD_PAGE_ORDER: readonly DownloadPagePlatform[] = [...DOWNLOAD_PLATFORM_ORDER, ...MOBILE_APP_ORDER];

export interface DownloadInstaller {
  label: string;
  shortLabel: string;
  detail: string;
  href: string;
  external?: boolean;
}

interface DownloadSpec {
  label: string;
  value: string;
}

export interface DownloadStep {
  text: string;
  code?: string;
}

interface DownloadPageSection {
  title: string;
  steps: readonly DownloadStep[];
}

export interface DownloadPageContent {
  platform: DownloadPagePlatform;
  name: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  installers: readonly DownloadInstaller[];
  specs: readonly DownloadSpec[];
  installSteps: readonly DownloadStep[];
  extraSections: readonly DownloadPageSection[];
  notes: readonly string[];
  faq: readonly LandingQuestion[];
  operatingSystem: string;
}

const PROVIDERS_ANSWER =
  "Codex, Claude Code, Gemini, Grok, OpenCode, Cursor, Cline, Muse Code e Pi, além dos modelos Mercury da Inception. Você também pode executar qualquer agente compatível com o Agent Client Protocol, como Goose ou Qwen Code, conectar qualquer endpoint compatível com a OpenAI e usar modelos locais no Ollama ou no LM Studio.";
const LICENSE_ANSWER =
  "O FronBot é licenciado sob a PolyForm Noncommercial License 1.0.0. O uso é limitado por essa licença. Os termos dos provedores de IA e de outros serviços externos se aplicam separadamente.";
const CONNECT_STEP: DownloadStep = {
  text: "Conecte um provedor, como o Codex com seu plano do ChatGPT ou o Claude Code com seu plano do Claude. Depois, descreva o agente que você quer em um único prompt e salve.",
};
const UPDATES_NOTE = "O FronBot verifica se há novas versões e se atualiza sozinho.";
const NETWORK_NOTE =
  "O provedor de IA que você escolher precisa de conexão com a internet. Um modelo local não precisa.";
const UPDATES_SPEC: DownloadSpec = { label: "Atualizações", value: "Automáticas" };

const COMPUTER_STEP: DownloadStep = {
  text: "Instale o FronBot no computador Mac, Windows ou Linux que executa seus agentes e entre na sua conta FronBot.",
};
const GENERATE_CODE_STEP: DownloadStep = {
  text: "No computador, abra Configurações, depois Conectar celular, e selecione Gerar código QR. O código expira em dois minutos e vale para um único login.",
};
const PHONE_NOTES = [
  "Suas conversas e seus arquivos ficam no computador que executa seus agentes. O celular se conecta a ele por uma conexão criptografada, diretamente entre os seus dispositivos quando possível, e nenhuma nuvem armazena suas conversas ou arquivos.",
  "Você não precisa configurar VPN nem túnel. O acesso remoto exige uma conta FronBot.",
  "O computador precisa estar ligado e com o FronBot em execução para o celular alcançar seus agentes.",
  "Para remover um celular, abra Configurações, depois Conectar celular, no computador e desconecte-o. O acesso dele é encerrado imediatamente.",
];
const PHONE_COMPUTER_QUESTION: LandingQuestion = {
  question: "Preciso de um computador para usar o app para celular?",
  answer:
    "Sim. O app controla os agentes executados no FronBot no seu computador Mac, Windows ou Linux, ou em um servidor com o FronBot. Suas conversas e seus arquivos ficam lá.",
};
const PHONE_LICENSE_ANSWER =
  "O FronBot é licenciado sob a PolyForm Noncommercial License 1.0.0. O uso é limitado por essa licença. Os termos dos provedores de IA e de outros serviços externos se aplicam separadamente.";

const ANDROID_APK = {
  installer: {
    label: "Baixar o APK",
    shortLabel: "APK",
    detail: "Para um celular sem Google Play",
    href: BSIBOT_ANDROID_APK_LINK,
  },
  section: {
    title: "Instalar pelo APK",
    steps: [
      {
        text: "Use o APK quando seu celular não tiver o Google Play. No celular, abra esta página no navegador e selecione Baixar o APK.",
      },
      {
        text: "Abra o arquivo baixado. O Android pede que você permita que o navegador instale apps: permita e selecione Instalar.",
      },
      { text: "Abra o FronBot e conecte-o ao seu computador com o código QR, como mostram os passos acima." },
    ],
  },
  notes: [
    "O APK é o mesmo build disponível no Google Play, com a mesma assinatura.",
    "Com o APK, o app avisa quando há uma nova versão. Baixe o APK nesta página novamente e instale por cima do app. Seu login é mantido.",
    "As notificações chegam pelo serviço de push do Google. Um celular sem o Google Play Services não recebe nenhuma.",
  ],
  question: {
    question: "Posso instalar o FronBot para Android sem o Google Play?",
    answer: "Sim. Baixe o APK nesta página e abra-o no seu celular. É o mesmo build disponível no Google Play.",
  },
} satisfies {
  installer: DownloadInstaller;
  section: DownloadPageSection;
  notes: readonly string[];
  question: LandingQuestion;
};

function providersQuestion(system: string): LandingQuestion {
  return {
    question: `Quais agentes de IA posso executar ${system}?`,
    answer: PROVIDERS_ANSWER,
  };
}

export const DOWNLOAD_PAGES: Record<DownloadPagePlatform, DownloadPageContent> = {
  macos: {
    platform: "macos",
    name: "macOS",
    title: "Baixar o FronBot para Mac: app de agentes de IA para macOS",
    description:
      "Baixe o FronBot para macOS 13 ou posterior, em Apple silicon ou Intel. Execute agentes Codex, Claude Code, Gemini e Grok em equipe no seu Mac.",
    heading: "FronBot para Mac",
    intro:
      "Execute uma equipe de agentes de IA no seu Mac com o plano do ChatGPT, Claude, Gemini ou Grok que você já paga, ou com seu próprio modelo. Suas conversas e seus arquivos ficam no seu Mac.",
    installers: [
      {
        label: "Baixar para Apple silicon",
        shortLabel: "Apple silicon",
        detail: "Para um Mac com M1 ou mais recente",
        href: BSIBOT_DOWNLOAD_LINKS.macos,
      },
      {
        label: "Baixar para Mac com Intel",
        shortLabel: "Intel",
        detail: "Para um Mac com processador Intel",
        href: BSIBOT_ALTERNATE_DOWNLOAD_LINKS.macos,
      },
    ],
    specs: [
      { label: "Sistema", value: "macOS 13 Ventura ou posterior" },
      { label: "Processador", value: "Apple silicon ou Intel" },
      { label: "Arquivo", value: "DMG, autenticado pela Apple" },
      UPDATES_SPEC,
    ],
    installSteps: [
      {
        text: "Baixe o DMG para o seu Mac. Para saber de qual você precisa, abra o menu Apple e escolha Sobre Este Mac: uma linha “Chip” indica Apple silicon; uma linha “Processador” indica Intel.",
      },
      { text: "Abra o DMG e arraste o FronBot para a pasta Aplicativos." },
      {
        text: "Abra o FronBot na pasta Aplicativos. O app é assinado pelo desenvolvedor e autenticado pela Apple, por isso o macOS pede apenas uma vez que você confirme que quer abrir um app baixado da internet.",
      },
      CONNECT_STEP,
    ],
    extraSections: [],
    notes: [
      UPDATES_NOTE,
      NETWORK_NOTE,
      "O Uso do computador precisa das permissões de Gravação de Tela e Acessibilidade. O macOS as solicita, e o FronBot não contorna esses avisos.",
    ],
    faq: [
      { question: "Qual licença se aplica ao FronBot?", answer: LICENSE_ANSWER },
      {
        question: "O FronBot funciona em um Mac com Intel?",
        answer: "Sim. Baixe o instalador para Intel. Ele exige macOS 13 ou posterior, assim como o de Apple silicon.",
      },
      providersQuestion("em um Mac"),
    ],
    operatingSystem: "macOS 13 ou posterior (Apple silicon ou Intel)",
  },
  windows: {
    platform: "windows",
    name: "Windows",
    title: "Baixar o FronBot para Windows: app de agentes de IA para Windows 10 e 11",
    description:
      "Baixe o FronBot para Windows 10 ou 11 em x64. Execute agentes Codex, Claude Code, Gemini e Grok em equipe no seu PC.",
    heading: "FronBot para Windows",
    intro:
      "Execute uma equipe de agentes de IA no seu PC com o plano do ChatGPT, Claude, Gemini ou Grok que você já paga, ou com seu próprio modelo. Suas conversas e seus arquivos ficam no seu PC.",
    installers: [
      {
        label: "Baixar para Windows",
        shortLabel: "Windows x64",
        detail: "Para um PC com processador Intel ou AMD de 64 bits",
        href: BSIBOT_DOWNLOAD_LINKS.windows,
      },
    ],
    specs: [
      { label: "Sistema", value: "Windows 10 ou 11" },
      { label: "Processador", value: "x64, Intel ou AMD" },
      { label: "Arquivo", value: "Instalador (.exe)" },
      UPDATES_SPEC,
    ],
    installSteps: [
      { text: "Baixe o instalador." },
      {
        text: "Execute o instalador. Em uma versão recém-lançada, o Windows pode mostrar “O Windows protegeu o computador”. Selecione Mais informações, confirme que o editor é SYNTHETIFY LABS e selecione Executar assim mesmo.",
      },
      { text: "O instalador instala o FronBot para o seu usuário e o abre. Depois, abra-o pelo menu Iniciar." },
      CONNECT_STEP,
    ],
    extraSections: [],
    notes: [
      UPDATES_NOTE,
      NETWORK_NOTE,
      "Ainda não há versão para Windows em Arm.",
      "Para verificar o instalador antes de executá-lo, compare o checksum dele com o da versão publicada no GitHub ou verifique o atestado de build do GitHub.",
    ],
    faq: [
      { question: "Qual licença se aplica ao FronBot?", answer: LICENSE_ANSWER },
      {
        question: "Por que o Windows exibe um aviso sobre o instalador?",
        answer:
          "O instalador tem assinatura de código da SYNTHETIFY LABS, mas o SmartScreen pode emitir um aviso sobre uma versão nova até que pessoas suficientes a baixem. Selecione Mais informações, confirme que o editor é SYNTHETIFY LABS e selecione Executar assim mesmo. O código-fonte e os builds de todas as versões são públicos no GitHub, onde você pode verificar o checksum e o atestado de build.",
      },
      providersQuestion("no Windows"),
    ],
    operatingSystem: "Windows 10 ou posterior (x64)",
  },
  linux: {
    platform: "linux",
    name: "Linux",
    title: "Baixar o FronBot para Linux: app de agentes de IA em AppImage",
    description:
      "Baixe o FronBot para Linux como AppImage para x64 ou arm64. Execute agentes Codex, Claude Code, Gemini e Grok em equipe no seu computador.",
    heading: "FronBot para Linux",
    intro:
      "Execute uma equipe de agentes de IA no seu computador Linux com o plano do ChatGPT, Claude, Gemini ou Grok que você já paga, ou com seu próprio modelo. Suas conversas e seus arquivos ficam no seu computador.",
    installers: [
      {
        label: "Baixar para Linux x64",
        shortLabel: "x64",
        detail: "Quando uname -m mostrar x86_64",
        href: BSIBOT_DOWNLOAD_LINKS.linux,
      },
      {
        label: "Baixar para Linux arm64",
        shortLabel: "arm64",
        detail: "Quando uname -m mostrar aarch64",
        href: BSIBOT_ALTERNATE_DOWNLOAD_LINKS.linux,
      },
    ],
    specs: [
      { label: "Sistema", value: "Qualquer distribuição de 64 bits" },
      { label: "Processador", value: "x64 ou arm64" },
      { label: "Arquivo", value: "AppImage" },
      UPDATES_SPEC,
    ],
    installSteps: [
      {
        text: "Baixe o AppImage para o seu processador. Para saber de qual você precisa, execute este comando: x86_64 significa x64 e aarch64 significa arm64.",
        code: "uname -m",
      },
      { text: "Torne o AppImage executável.", code: "chmod +x FronBot-*.AppImage" },
      {
        text: "Execute-o. Na primeira inicialização, o FronBot se adiciona ao seu lançador de aplicativos, para que os links bsibot:// o abram.",
        code: "./FronBot-*.AppImage",
      },
      CONNECT_STEP,
    ],
    extraSections: [
      {
        title: "Ubuntu 23.10 ou mais recente e Debian 13",
        steps: [
          {
            text: "Essas distribuições restringem os namespaces de usuário que o sandbox do Electron exige, por isso o FronBot fecha durante a inicialização até que você instale o perfil AppArmor dele. Extraia o perfil do AppImage:",
            code: "./FronBot-*.AppImage --appimage-extract resources/linux/bsibot.apparmor",
          },
          {
            text: "Instale o perfil e recarregue o AppArmor:",
            code: "sudo install -m 0644 squashfs-root/resources/linux/bsibot.apparmor /etc/apparmor.d/bsibot\nsudo systemctl reload apparmor",
          },
          {
            text: "O perfil se aplica a um AppImage em ~/Applications, ~/Desktop, ~/Downloads, ~/.local/bin ou /opt/FronBot. Mantenha-o em uma dessas pastas ou edite o caminho no perfil antes de instalá-lo. Não inicie o FronBot com --no-sandbox: o sandbox é a barreira entre uma página da web e o restante do seu computador.",
          },
        ],
      },
      {
        title: "Um servidor sem tela",
        steps: [
          {
            text: "No Ubuntu 24.04 ou 26.04 com systemd, instale o FronBot como um servidor sempre ativo da sua conta e entre com um código enviado por e-mail:",
            code: "curl -fsSL https://raw.githubusercontent.com/bsi-br/fron/main/scripts/install-server.sh | sudo bash\nsudo bsibot login",
          },
          { text: "Depois, use-o pelo app para computador, pelo app para celular ou em bot.bsiautomacao.com.br/app." },
        ],
      },
    ],
    notes: [
      "Cada versão é testada no Ubuntu 24.04 em x64. O FronBot também funciona no Ubuntu 26.04.",
      UPDATES_NOTE,
      NETWORK_NOTE,
      "A área de trabalho remota funciona com o AppImage x64 em uma sessão X11, como Xorg ou Xvfb. Ela não funciona no Wayland, e o AppImage arm64 não a inclui.",
    ],
    faq: [
      {
        question: "Existe um app de agentes de IA para Linux?",
        answer:
          "Sim. O FronBot funciona no Linux como AppImage para x64 e arm64. Ele executa agentes Codex, Claude Code, Gemini, Grok e OpenCode em equipe, com os planos que você já paga ou com um modelo local.",
      },
      {
        question: "Por que o FronBot fecha imediatamente no Ubuntu?",
        answer:
          "O Ubuntu 23.10 e posteriores, assim como o Debian 13, restringem os namespaces de usuário que o sandbox do Electron exige. Instale o perfil AppArmor incluído no AppImage, como mostram os passos desta página.",
      },
      {
        question: "O FronBot funciona em Linux arm64?",
        answer: "Sim. Baixe o AppImage arm64. Ele tem os recursos do AppImage x64, exceto a área de trabalho remota.",
      },
    ],
    operatingSystem: "Linux (x64 ou arm64)",
  },
  ios: {
    platform: "ios",
    name: "iPhone",
    title: "Baixar o FronBot para iPhone: seus agentes de IA no celular",
    description:
      "Baixe o FronBot para iPhone na App Store. Converse com os agentes de IA do seu computador, acompanhe o trabalho deles e envie arquivos de qualquer lugar.",
    heading: "FronBot para iPhone",
    intro:
      "Converse com os agentes do seu computador de qualquer lugar, acompanhe o progresso deles e envie arquivos. Baixe o app na App Store.",
    installers: [
      {
        label: "Baixar na App Store",
        shortLabel: "App Store",
        detail: "Para um iPhone com iOS 16.4 ou posterior",
        href: MOBILE_APPS.ios.href,
        external: true,
      },
    ],
    specs: [
      { label: "Sistema", value: "iOS 16.4 ou posterior" },
      { label: "Loja", value: "App Store" },
      { label: "Requer", value: "FronBot em um computador" },
      { label: "Atualizações", value: "Pela App Store" },
    ],
    installSteps: [
      COMPUTER_STEP,
      { text: "No seu iPhone, instale o FronBot pela App Store." },
      GENERATE_CODE_STEP,
      { text: "Abra o FronBot no iPhone, escolha Ler código QR e aponte a câmera para o código." },
    ],
    extraSections: [],
    notes: PHONE_NOTES,
    faq: [{ question: "Qual licença se aplica ao FronBot?", answer: PHONE_LICENSE_ANSWER }, PHONE_COMPUTER_QUESTION],
    operatingSystem: "iOS 16.4 ou posterior",
  },
  android: {
    platform: "android",
    name: "Android",
    title: "Baixar o FronBot para Android: seus agentes de IA no celular",
    description: ANDROID_APK_AVAILABLE
      ? "Baixe o FronBot para Android no Google Play ou como APK. Converse com os agentes de IA do seu computador, acompanhe o trabalho deles e envie arquivos de qualquer lugar."
      : "Baixe o FronBot para Android no Google Play. Converse com os agentes de IA do seu computador, acompanhe o trabalho deles e envie arquivos de qualquer lugar.",
    heading: "FronBot para Android",
    intro: ANDROID_APK_AVAILABLE
      ? "Converse com os agentes do seu computador de qualquer lugar, acompanhe o progresso deles e envie arquivos. Baixe o app no Google Play ou baixe o APK."
      : "Converse com os agentes do seu computador de qualquer lugar, acompanhe o progresso deles e envie arquivos. Baixe o app no Google Play.",
    installers: [
      {
        label: "Disponível no Google Play",
        shortLabel: "Google Play",
        detail: "Para um celular com Android 7.0 ou posterior",
        href: MOBILE_APPS.android.href,
        external: true,
      },
      ...(ANDROID_APK_AVAILABLE ? [ANDROID_APK.installer] : []),
    ],
    specs: [
      { label: "Sistema", value: "Android 7.0 ou posterior" },
      { label: "Loja", value: ANDROID_APK_AVAILABLE ? "Google Play ou APK" : "Google Play" },
      { label: "Requer", value: "FronBot em um computador" },
      { label: "Atualizações", value: ANDROID_APK_AVAILABLE ? "Google Play ou um novo APK" : "Pelo Google Play" },
    ],
    installSteps: [
      COMPUTER_STEP,
      { text: "No seu celular, instale o FronBot pelo Google Play." },
      GENERATE_CODE_STEP,
      { text: "Abra o FronBot no celular, escolha Ler código QR e aponte a câmera para o código." },
    ],
    extraSections: ANDROID_APK_AVAILABLE ? [ANDROID_APK.section] : [],
    notes: [
      ...PHONE_NOTES,
      "O app não pede acesso a todas as suas fotos e vídeos. Você escolhe fotos e arquivos pelo seletor do sistema.",
      ...(ANDROID_APK_AVAILABLE ? ANDROID_APK.notes : []),
    ],
    faq: [
      { question: "Qual licença se aplica ao FronBot?", answer: PHONE_LICENSE_ANSWER },
      PHONE_COMPUTER_QUESTION,
      ...(ANDROID_APK_AVAILABLE ? [ANDROID_APK.question] : []),
    ],
    operatingSystem: "Android 7.0 ou posterior",
  },
};

export const DOWNLOAD_HUB = {
  title: "Baixar o FronBot para Mac, Windows e Linux",
  description:
    "Baixe o FronBot, o app que executa agentes de IA em equipe no seu computador. Para macOS 13 ou posterior, Windows 10 ou posterior e Linux em x64 ou arm64.",
  heading: "Baixar o FronBot",
  intro:
    "Disponível para Mac, Windows e Linux, com apps para iPhone e Android. Baixe o instalador para este computador ou escolha um sistema abaixo para ver os requisitos e os passos de instalação.",
} as const;

const DOWNLOAD_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/download.jpg",
  alt: "Trabalho em equipe. Instalando. Três agentes do FronBot lado a lado",
};

export function downloadPagePath(platform: DownloadPagePlatform | "hub"): string {
  return BSIBOT_DOWNLOAD_PAGE_LINKS[platform];
}

export function downloadPageUrl(platform: DownloadPagePlatform | "hub", siteUrl: string = BSIBOT_SITE_URL): string {
  return new URL(downloadPagePath(platform), siteUrl).toString();
}

function breadcrumbData(platform: DownloadPagePlatform | "hub", siteUrl: string) {
  const trail = [
    { name: "FronBot", url: siteUrl },
    { name: "Baixar", url: downloadPageUrl("hub", siteUrl) },
    ...(platform === "hub" ? [] : [{ name: DOWNLOAD_PAGES[platform].name, url: downloadPageUrl(platform, siteUrl) }]),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function downloadPageHead(platform: DownloadPagePlatform | "hub", siteUrl: string) {
  const page = platform === "hub" ? undefined : DOWNLOAD_PAGES[platform];
  const title = page?.title ?? DOWNLOAD_HUB.title;
  const description = page?.description ?? DOWNLOAD_HUB.description;
  const url = downloadPageUrl(platform, siteUrl);
  const application = page
    ? {
        ...BSIBOT_SOFTWARE_APPLICATION,
        operatingSystem: page.operatingSystem,
        downloadUrl: page.installers.map((installer) => new URL(installer.href, siteUrl).toString()),
      }
    : BSIBOT_SOFTWARE_APPLICATION;
  const image = pageSocialImageMeta(DOWNLOAD_SOCIAL_IMAGE, siteUrl);

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "FronBot" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...image.openGraph,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: BSIBOT_X_HANDLE },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...image.twitter,
      { "script:ld+json": application },
      { "script:ld+json": breadcrumbData(platform, siteUrl) },
      ...(page ? [{ "script:ld+json": faqStructuredData(page.faq) }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
