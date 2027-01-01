import type { ReactNode } from "react";
import { siteConfig } from "../../config";
import { useLatestRelease } from "../../hooks/useLatestRelease";
import { newTabProps } from "../../lib/links";
import { REPOSITORY_URL } from "../../lib/release";
import { Mark } from "../marks";

function FooterLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a className="footer-link" href={url} {...newTabProps(url)}>
      {children}
    </a>
  );
}

export function SiteFooter() {
  const release = useLatestRelease();

  return (
    <footer className="site-footer">
      <div className="content-width footer-grid">
        <div className="footer-brand">
          <Mark className="footer-mark" />
          <p>
            patchtray <span>— a visual VST3 host for live audio.</span>
          </p>
        </div>
        <nav className="footer-links" aria-label="Support and legal">
          <FooterLink url={REPOSITORY_URL}>source code</FooterLink>
          <FooterLink url="/guides">guides</FooterLink>
          {__BLOG_ENABLED__ ? <FooterLink url="/blog">blog</FooterLink> : null}
          <FooterLink url="/faq">faq</FooterLink>
          <FooterLink url="/support">support</FooterLink>
          <FooterLink url="/privacy">privacy</FooterLink>
          <FooterLink url="/terms">terms</FooterLink>
        </nav>
        <p className="footer-status">
          <span className="state-square state-square--green" aria-hidden="true" />
          {release.version} / {siteConfig.releaseState}
        </p>
      </div>
    </footer>
  );
}
