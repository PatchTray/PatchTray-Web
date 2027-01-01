import { siteConfig } from "../config";
import { ArrowMark, WindowsMark } from "../components/marks";
import { CaptureImage } from "../components/CaptureImage";
import { DownloadBuildButton } from "../components/DownloadBuildButton";
import { SectionRule } from "../components/SectionRule";
import { PageFrame } from "../components/layout/PageFrame";
import { useLatestRelease } from "../hooks/useLatestRelease";
import { isLimitedVersion, LAST_LIMITED_VERSION, REPOSITORY_URL } from "../lib/release";

export function DownloadPage() {
  const release = useLatestRelease();

  return (
    <PageFrame current="download">
      <section className="page-hero content-width page-hero--download">
        <p className="terminal-label">patchtray / release channel</p>
        <h1>
          get PatchTray
          <br />
          for Windows.
        </h1>
        <p className="page-lead">
          Download the public beta and build a live VST3 chain around one compatible duplex audio device.
          PatchTray is free and open source.
        </p>
      </section>

      <section className="release-module content-width" aria-labelledby="release-title">
        <div className="release-module__top">
          <h2 id="release-title">available build</h2>
          <span>[ {siteConfig.releaseState} ]</span>
        </div>
        <div className="release-module__body">
          <div className="release-mark">
            <WindowsMark />
          </div>
          <div>
            <h3>PatchTray {release.version}</h3>
            <p>Windows build · public beta</p>
          </div>
          <DownloadBuildButton />
        </div>
        {isLimitedVersion(release.version) ? (
          <div className="release-module__foot">
            <span>limits</span>
            <p>
              PatchTray {release.version} still has the old Free limits: up to 4 VST3 nodes, 1 saved preset, and
              one input and one output. Versions after {LAST_LIMITED_VERSION} have no limits and need no license
              key.
            </p>
          </div>
        ) : null}
        <div className="release-module__foot">
          <span>Pro</span>
          <p>
            This website no longer sells PatchTray Pro. A key you already have still works in {LAST_LIMITED_VERSION}{" "}
            and older. Versions after {LAST_LIMITED_VERSION} need no license key. More under{" "}
            <a href="/support#purchases">earlier purchases</a>.
          </p>
        </div>
        <div className="release-module__foot">
          <span>requirements</span>
          <p>{siteConfig.requirementsText}</p>
        </div>
      </section>

      <section className="download-details content-width">
        <div className="download-details__main">
          <SectionRule>before you start</SectionRule>
          <h2>
            begin with the route,
            <br />
            not the plugin list.
          </h2>
          <div className="check-lines">
            <p>
              <i aria-hidden="true">✓</i>
              <span>
                <strong>choose a compatible duplex audio device</strong> through ASIO, Windows Audio, or
                DirectSound. PatchTray uses one logical device at a time.
              </span>
            </p>
            <p>
              <i aria-hidden="true">✓</i>
              <span>
                <strong>set up the input and output ports</strong> exposed by that device for the route you want
                to build.
              </span>
            </p>
            <p>
              <i aria-hidden="true">✓</i>
              <span>
                <strong>then add VST3 processors</strong> and connect the nodes in the order you want to hear
                them.
              </span>
            </p>
          </div>
          <div className="download-details__actions">
            <a className="button button--text" href="/guides/build-your-first-vst3-chain">
              [ read the setup guide ] <ArrowMark />
            </a>
            <a className="button button--text" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
              [ view the source code ] <ArrowMark />
            </a>
          </div>
        </div>
        <figure className="app-capture app-capture--ports">
          <CaptureImage
            baseName="patchtray-ports"
            sourceWidths={[640, 1280]}
            width={1280}
            height={720}
            sizes="(max-width: 980px) calc(100vw - 32px), 42vw"
            alt="PatchTray's ASIO input port dialog with a stereo pair selected, as one supported duplex-device configuration example."
          />
          <figcaption>
            <span>current app view</span>
            <strong>[ ASIO example / one supported backend ]</strong>
          </figcaption>
        </figure>
      </section>
    </PageFrame>
  );
}
