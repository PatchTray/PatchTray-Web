/**
 * Release metadata published by the PatchTray download service.
 *
 * The stable channel feed the evergreen installer follows is the source of
 * truth for the version the site advertises. Shape (only the fields the site
 * reads):
 *
 * ```json
 * { "schema_version": 1, "channel": "stable", "payload": { "version": "0.5.7" } }
 * ```
 *
 * The download link is deliberately not taken from `payload.url`. That field
 * points at the versioned offline bundle the launcher acquires and verifies;
 * the site links to the address below, which never changes.
 *
 * This module is shared by the browser bundle and the build-time fetch in
 * `vite.config.ts`, so it must stay free of `import.meta.env` and DOM access.
 * `api/release.js` cannot import it (Vercel's TS compile step breaks on
 * TypeScript 7), so it carries its own copy of the URL below.
 */
export const DOWNLOAD_ORIGIN = "https://download.patchtray.io";

export const LATEST_MANIFEST_URL = `${DOWNLOAD_ORIGIN}/installer/v1/manifest.json`;

/** PatchTray's source code, along with its releases and issue tracker. */
export const REPOSITORY_URL = "https://github.com/PatchTray/PatchTray";

/** The license of the source code, as an SPDX name and as the address of its text. */
export const SOURCE_LICENSE = "AGPL-3.0";
export const SOURCE_LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;

/**
 * The full installer of the latest release, at an address that never changes.
 *
 * The small online installer at `${DOWNLOAD_ORIGIN}/PatchTrayInstaller.exe` runs
 * only while the signed feed above is fresh. The feed expired on 2026-11-14, so
 * the site can go back to that installer only once the feed is renewed weekly.
 */
export const INSTALLER_DOWNLOAD_URL = `${REPOSITORY_URL}/releases/latest/download/PatchTraySetup.exe`;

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
 * Reads a stable-channel feed manifest. Returns `null` for anything unusable —
 * a partial, off-channel, or unexpected manifest must leave the site on its
 * configured fallback rather than render a version that was never published.
 */
export function parseLatestRelease(raw: unknown): LatestRelease | null {
  if (!raw || typeof raw !== "object") return null;

  const feed = raw as { schema_version?: unknown; channel?: unknown; payload?: unknown };
  if (feed.schema_version !== 1 || feed.channel !== "stable") return null;
  if (!feed.payload || typeof feed.payload !== "object") return null;

  const version = (feed.payload as { version?: unknown }).version;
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
  if (!parseLatestRelease(manifest)) throw new Error("manifest is not a stable feed with a published version");
  return manifest;
}
