import { execFileSync } from "node:child_process";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createBsiBotLogger } from "@bsibot/logging";

const logger = createBsiBotLogger("backup-release-to-drive");

const REPOSITORY = "bsi-br/bsiBot";
const DEFAULT_REMOTE = "bsibot-drive";
const TAG_PATTERN = /^v\d+\.\d+\.\d+$/;
const REMOTE_PATTERN = /^[A-Za-z0-9_-]+$/;

function capture(command: string, args: string[]): string {
  return execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function show(command: string, args: string[]): void {
  execFileSync(command, args, { stdio: "inherit" });
}

function option(name: string): string | undefined {
  const prefix = `--${name}=`;
  return process.argv.find((argument) => argument.startsWith(prefix))?.slice(prefix.length);
}

function requireTool(command: string, args: string[], hint: string): void {
  try {
    capture(command, args);
  } catch {
    throw new Error(`${command} is not available. ${hint}`);
  }
}

const dryRun = process.argv.includes("--dry-run");
const remote = option("remote") ?? process.env.BSIBOT_DRIVE_REMOTE ?? DEFAULT_REMOTE;
if (!REMOTE_PATTERN.test(remote)) throw new Error(`Invalid rclone remote name: ${remote}`);

requireTool("gh", ["--version"], "Install the GitHub CLI and run `gh auth login`.");
requireTool("rclone", ["version"], "Install rclone, then run `rclone config` to add the Google Drive remote.");

const remotes = capture("rclone", ["listremotes"]).split("\n");
if (!remotes.includes(`${remote}:`)) {
  throw new Error(`The rclone remote "${remote}" does not exist. Run \`rclone config\` and name the remote ${remote}.`);
}

const tag =
  option("tag") ?? capture("gh", ["release", "view", "-R", REPOSITORY, "--json", "tagName", "--jq", ".tagName"]);
if (!TAG_PATTERN.test(tag)) throw new Error(`Invalid release tag: ${tag}`);

const destination = `${remote}:releases/${tag}`;
const directory = await mkdtemp(join(tmpdir(), "bsibot-release-"));
try {
  show("gh", ["release", "download", tag, "-R", REPOSITORY, "--dir", directory, "--clobber"]);
  const files = await readdir(directory);
  if (files.length === 0) throw new Error(`The release ${tag} has no assets.`);
  logger.info(`Downloaded ${files.length} files of ${tag}.`);

  show("rclone", ["copy", directory, destination, "--checksum", "--progress", ...(dryRun ? ["--dry-run"] : [])]);
  if (dryRun) {
    logger.info(`Dry run: nothing was written to ${destination}.`);
  } else {
    show("rclone", ["check", directory, destination, "--one-way"]);
    logger.info(`Backed up ${files.length} files of ${tag} to ${destination}, and the checksums match.`);
  }
} finally {
  await rm(directory, { recursive: true, force: true });
}
