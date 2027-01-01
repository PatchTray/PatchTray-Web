import { REPOSITORY_URL, SOURCE_LICENSE } from "../lib/release";
import { ArrowMark } from "./marks";
import { SectionRule } from "./SectionRule";

export function OpenSourceStatement() {
  return (
    <section className="open-source content-width" aria-labelledby="open-source-title">
      <SectionRule>open source</SectionRule>
      <div className="open-source__grid">
        <h2 id="open-source-title">
          The route is visible.
          <br />
          So is the code.
        </h2>
        <div>
          <p>
            PatchTray is free and open source, under the {SOURCE_LICENSE} license. Read how it handles your audio,
            build it yourself, or report a problem on GitHub.
          </p>
          <a className="button button--text" href={REPOSITORY_URL} target="_blank" rel="noreferrer">
            [ view the source code ] <ArrowMark />
          </a>
        </div>
      </div>
    </section>
  );
}
