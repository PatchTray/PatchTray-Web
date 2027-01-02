/**
 * Deployment-owned destinations and release metadata.
 *
 * Values may be overridden through Vite's build-time environment.
 *
 * An empty / missing destination means it is not published yet; the UI
 * intentionally renders an honest unavailable state via hasValue().
 *
 * Only genuinely deployment-owned values belong here. This site's own routes do
 * not — they are fixed by `src/lib/routes.ts`, and an env override pointing one
 * elsewhere would leave the real route live as a second source of truth.
 */
import { INSTALLER_DOWNLOAD_URL } from "./lib/release";

function env(key: keyof ImportMetaEnv, fallback = ""): string {
  const value = import.meta.env[key];
  return typeof value === "string" ? value.trim() : fallback;
}

export const siteConfig = {
  /**
   * Origin for canonical URLs. Override on preview deployments so they do not
   * claim the production canonical. Trailing slashes are stripped so
   * `siteOrigin + canonicalPath` is always well formed.
   */
  siteOrigin: env("VITE_SITE_ORIGIN", "https://www.patchtray.io").replace(/\/+$/, ""),

  /**
   * The version is read live from the release manifest — see
   * `src/lib/release.ts` and `useLatestRelease()`. This value is only the
   * fallback for when the manifest cannot be reached.
   */
  releaseVersion: env("VITE_RELEASE_VERSION", "0.1.0"),
  /**
   * The installer of the latest release, at a fixed address. Overridable so
   * a deployment can point elsewhere, or blank it to render the pending state.
   */
  downloadUrl: env("VITE_DOWNLOAD_URL", INSTALLER_DOWNLOAD_URL),
  /** Where the browser reads the manifest from; `/api/release` passes on the one from GitHub, which has no CORS headers. */
  releaseManifestUrl: env("VITE_RELEASE_MANIFEST_URL", "/api/release"),

  releaseState: env("VITE_RELEASE_STATE", "public beta"),

  /** Published contact for support, privacy requests, and security reports. */
  supportEmail: env("VITE_SUPPORT_EMAIL", "support@patchtray.io"),

  /**
   * Cloudflare Turnstile site key for the /support form. Empty hides the form
   * and leaves the mailto path, since there is no safe way to accept
   * submissions without the verification the server requires.
   */
  turnstileSiteKey: env("VITE_TURNSTILE_SITE_KEY"),

  requirementsText: env(
    "VITE_REQUIREMENTS_TEXT",
    "PatchTray requires Windows, a compatible duplex audio device, and compatible VST3 effects. It supports compatible duplex ASIO and DirectSound devices, plus Windows Audio in Shared, Exclusive, and Low Latency modes. One logical duplex device can be active at a time.",
  ),
};

export const hasValue = (value: string) => value.trim().length > 0;
