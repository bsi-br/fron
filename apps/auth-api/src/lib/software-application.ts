import { version } from "../../../../package.json";
import channelScreenshot from "../content/guides/media/bsibot-101/a-channel.webp";
import { BSIBOT_SITE_URL, bsibotSoftwareApplication } from "./site-metadata";

export const BSIBOT_SOFTWARE_APPLICATION = bsibotSoftwareApplication({
  version,
  screenshot: new URL(channelScreenshot, BSIBOT_SITE_URL).toString(),
});
