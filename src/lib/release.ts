/**
 * Release metadata of PatchTray, from its latest release on GitHub.
 *
 * Every release has a `latest.json`, in which installed copies of PatchTray
 * look for updates. The site reads the same file, and its download link leads
 * to the same release, so the two always agree. Shape (only the field the site
 * reads):
 *
 * ```json
 * { "version": "0.5.7" }
 * ```
 *
 * This module is shared by the browser bundle and the build-time fetch in
 * `vite.config.ts`, so it must stay free of `import.meta.env` and DOM access.
 * `api/release.js` cannot import it (Vercel's TS compile step breaks on
 * TypeScript 7), so it carries its own copy of `LATEST_MANIFEST_URL`.
 */

/** PatchTray's source code, along with its releases and issue tracker. */
export const REPOSITORY_URL = "https://github.com/PatchTray/PatchTray";

/** The license of the source code, as an SPDX name and as the address of its text. */
export const SOURCE_LICENSE = "AGPL-3.0";
export const SOURCE_LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;

/** GitHub forwards this address to the files of the release marked as latest. */
const LATEST_RELEASE_FILES = `${REPOSITORY_URL}/releases/latest/download`;

export const LATEST_MANIFEST_URL = `${LATEST_RELEASE_FILES}/latest.json`;

/** The installer of the latest release. Every release has one with this name. */
export const INSTALLER_DOWNLOAD_URL = `${LATEST_RELEASE_FILES}/PatchTraySetup.exe`;

export type LatestRelease = {
  /** Stable version without a leading `v`, e.g. `0.5.7`. */
  version: string;
};

/** Canonical stable semver: no leading zeroes, no prerelease or build metadata. */
const STABLE_VERSION = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

/**
 * The last version with the old Free limits: up to 4 VST3 nodes, 1 saved
 * preset, and one input and one output. Versions after it have no limits.
 */
export const LAST_LIMITED_VERSION = "0.5.7";

/**
 * Whether `version` still has those limits. Text that is not a stable version
 * counts as limited, so a page never promises more than the download can do.
 */
export function isLimitedVersion(version: string): boolean {
  if (!STABLE_VERSION.test(version)) return true;

  const parts = version.split(".").map(Number);
  const last = LAST_LIMITED_VERSION.split(".").map(Number);
  for (let index = 0; index < last.length; index += 1) {
    if (parts[index] !== last[index]) return parts[index] < last[index];
  }
  return true;
}

/**
 * Reads the manifest of a release. Returns `null` for anything unusable — a
 * partial or unexpected manifest must leave the site on its configured fallback
 * rather than render a version that was never published.
 */
export function parseLatestRelease(raw: unknown): LatestRelease | null {
  if (!raw || typeof raw !== "object") return null;

  const { version } = raw as { version?: unknown };
  if (typeof version !== "string" || !STABLE_VERSION.test(version)) return null;

  return { version };
}

/** Fetches and validates the published manifest. Rejects on network/parse failure. */
export async function fetchLatestManifest(timeoutMs = 8000): Promise<unknown> {
  const response = await fetch(LATEST_MANIFEST_URL, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!response.ok) throw new Error(`manifest request failed: HTTP ${response.status}`);

  const manifest: unknown = await response.json();
  if (!parseLatestRelease(manifest)) throw new Error("manifest has no stable version");
  return manifest;
}
