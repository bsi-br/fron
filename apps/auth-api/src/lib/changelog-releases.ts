import changelogSource from "../../../../CHANGELOG.md?raw";
import mobileChangelogSource from "../../../mobile/CHANGELOG.md?raw";
import { type ChangelogPlatform, type ChangelogRelease, parseChangelog } from "./changelog";

const FIRST_FRONBOT_RELEASE_DATE = "2026-12-01";

const fromFronBot = (releases: readonly ChangelogRelease[]) =>
  releases.filter((release) => release.date >= FIRST_FRONBOT_RELEASE_DATE);

export const CHANGELOG_RELEASES: Readonly<Record<ChangelogPlatform, readonly ChangelogRelease[]>> = {
  desktop: fromFronBot(parseChangelog(changelogSource)),
  mobile: fromFronBot(parseChangelog(mobileChangelogSource, { anchorPrefix: "mobile-", stores: true })),
};

export const CHANGELOG_UPDATED_AT = CHANGELOG_RELEASES.desktop.find((release) => release.date)?.date ?? "";
