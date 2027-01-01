import { DocPage, type DocSection } from "../components/layout/DocPage";
import { siteConfig } from "../config";
import { legalEffective } from "../lib/contentDates";
import { REPOSITORY_URL, SOURCE_LICENSE_URL } from "../lib/release";

/** Update whenever the substance of these terms changes. */
const EFFECTIVE = legalEffective.terms;

const sections: readonly DocSection[] = [
  {
    id: "agreement",
    nav: "the agreement",
    title: "these terms cover the website, the downloads, and earlier purchases.",
    body: (
      <>
        <p>
          PatchTray is published by CyR1en (Ethan Bacurio). Installing PatchTray 0.5.7 or older, or using a Pro
          license, means you accept these terms. If you do not accept them, do not install or use those versions.
          Later versions come under the open-source license below, and you may run them without accepting
          anything.
        </p>
        <p>
          You must be able to form a binding contract where you live. If you use PatchTray on behalf of an
          organization, you confirm you are authorized to accept these terms for it.
        </p>
      </>
    ),
  },
  {
    id: "license",
    nav: "the software",
    title: "PatchTray is free and open source.",
    body: (
      <>
        <p>
          The source code in the{" "}
          <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
            repository
          </a>{" "}
          comes under the{" "}
          <a href={SOURCE_LICENSE_URL} target="_blank" rel="noreferrer">
            GNU Affero General Public License, version 3
          </a>
          . That license says what you may do with the code, and nothing in these terms takes away a right it
          gives you.
        </p>
        <p>
          For version 0.5.7 and older, you have a personal, non-exclusive, non-transferable license to install and
          use the software, with a Pro license on the number of devices your plan allows.
        </p>
        <ul className="legal-rows">
          <li>
            <strong>after 0.5.7</strong>
            <span>None of the limits below, and no license key needed.</span>
          </li>
          <li>
            <strong>0.5.7 and older</strong>
            <span>
              Up to 4 VST3 nodes, 1 saved preset, and one input and one output. A Pro key you already have lifts
              these limits.
            </span>
          </li>
        </ul>
        <p>
          PatchTray hosts third-party VST3 plugins that you choose and install. Their licenses are between you and
          their authors.
        </p>
      </>
    ),
  },
  {
    id: "use",
    nav: "acceptable use",
    title: "use the website and its services fairly.",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>automate or script the licensing endpoints, or attempt to exhaust or overload them;</li>
          <li>
            use this website, the download service, or the licensing service in violation of applicable law, or to
            infringe someone else&rsquo;s rights.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "purchases",
    nav: "earlier purchases",
    title: "the rules for a Pro license you already bought.",
    body: (
      <>
        <p>
          This website no longer sells Pro. The publisher named above was the seller of the licenses bought
          earlier, and these rules still apply to them. A Pro key works in PatchTray 0.5.7 and older. Versions
          after 0.5.7 need no license key.
        </p>
        <ul className="legal-rows">
          <li>
            <strong>monthly</strong>
            <span>
              A subscription at the price shown at checkout, plus any tax that Stripe calculates and adds. It
              renews automatically at the end of each billing period until you cancel. Up to 2 activated devices
              at any one time.
            </span>
          </li>
          <li>
            <strong>lifetime</strong>
            <span>
              A single charge that does not renew and cannot be cancelled. Up to 3 activated devices at any one
              time. &ldquo;Lifetime&rdquo; means the lifetime of PatchTray as a product, not a guarantee that the
              software will be published or supported indefinitely.
            </span>
          </li>
          <li>
            <strong>devices</strong>
            <span>
              Deactivate a device inside PatchTray 0.5.7 or older to free its slot for another machine. If you
              lose access to a device, use key recovery in one of those versions: it issues a new key, signs every
              device out, and activates the device that requested it. Recovery is deliberately not offered through
              this website.
            </span>
          </li>
          <li>
            <strong>offline use</strong>
            <span>
              Activation issues an offline lease so Pro runs when the licensing service is unreachable: seven days
              on monthly, thirty days on lifetime. The lease renews whenever the software validates successfully.
              If it expires without that, Pro features stop until the software can validate again. A lease is a
              convenience within the entitlement you bought, not a separate promise of service.
            </span>
          </li>
          <li>
            <strong>cancellation</strong>
            <span>
              Cancel a monthly subscription at any time to stop future renewals: write to{" "}
              <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a> from the email address
              you used at checkout. Your Pro entitlement continues through the period you have already paid for,
              unless that payment is refunded or reversed.
            </span>
          </li>
          <li>
            <strong>refunds</strong>
            <span>
              A monthly charge is refundable only while its license key is unused, and a lifetime purchase is
              refundable within 7 days of the charge. Both are covered in full by the{" "}
              <a href="/refunds">refund policy</a>, and statutory rights apply where they are stronger.
            </span>
          </li>
          <li>
            <strong>your key</strong>
            <span>
              Treat a license key like a password. You are responsible for activity under your key. Do not share,
              publish, resell, rent, or sublicense it, and do not circumvent, disable, or tamper with its
              activation, device limit, or offline lease.
            </span>
          </li>
          <li>
            <strong>suspension and revocation</strong>
            <span>
              An approved refund revokes the license it paid for. A payment dispute may suspend the license while
              the dispute is open, and a dispute resolved against the purchase revokes it. On monthly, Pro
              features end when the paid period ends. Key sharing, circumvention, or attacks on the licensing
              service may suspend or revoke the license.
            </span>
          </li>
        </ul>
        <p>
          Losing Pro does not remove PatchTray from your computer or delete your presets. Version 0.5.7 and older
          return to the limits above.
        </p>
      </>
    ),
  },
  {
    id: "warranty",
    nav: "warranty",
    title: "the software is provided as it is.",
    body: (
      <>
        <p>
          PatchTray is provided &ldquo;as is,&rdquo; without warranties of any kind, whether express or implied,
          including any implied warranty of merchantability, fitness for a particular purpose, or
          non-infringement. The publisher does not warrant that PatchTray will be uninterrupted, error-free, or
          compatible with any particular audio interface, ASIO driver, mixer, or plugin.
        </p>
        <p>
          Some jurisdictions do not allow the exclusion of implied warranties or of statutory consumer rights.
          Where that is the case, those rights apply and nothing here limits them.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    nav: "liability",
    title: "the limit is what you paid.",
    body: (
      <>
        <p>
          To the fullest extent permitted by law, the publisher is not liable for indirect, incidental, special,
          consequential, or punitive damages, or for lost profits, lost recordings, lost audio work, or business
          interruption arising from your use of PatchTray.
        </p>
        <p>
          Total liability for any claim relating to PatchTray is limited to the amount you paid for a Pro license
          in the twelve months before the claim arose.
        </p>
        <div className="legal-note">
          <p>
            PatchTray processes live audio. Do not rely on it as the only safeguard in a broadcast, performance,
            or recording where failure would be costly. Keep a fallback path in your signal chain.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "law",
    nav: "governing law",
    title: "which law applies.",
    body: (
      <>
        <p>
          These Terms shall be governed, construed, and enforced in accordance with the laws of the State of Colorado, 
          without giving effect to any principles of conflicts of law. Any legal suit, action, or proceeding arising out 
          of or related to these Terms shall be instituted exclusively in the state or federal courts located in the 
          City and County of Denver, Colorado, and each party irrevocably submits to the personal jurisdiction and 
          venue of such courts.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    nav: "changes and contact",
    title: "changes carry a new effective date.",
    body: (
      <>
        <p>
          These terms may change. The effective date at the top of the page changes with them, and continuing to
          use version 0.5.7 or older, or a Pro license, after that date means the updated terms apply. If a
          provision is held unenforceable, the rest stays in force.
        </p>
        <div className="legal-contact">
          <p>
            contact · <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
          <p>
            source code ·{" "}
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
              PatchTray on GitHub
            </a>
          </p>
          <p>
            privacy · <a href="/privacy">how data is handled</a>
          </p>
          <p>
            refunds · <a href="/refunds">refund and dispute policy</a>
          </p>
        </div>
      </>
    ),
  },
];

export function TermsPage() {
  return (
    <DocPage
      page="terms"
      label="patchtray / terms"
      heading={
        <>
          the terms
          <br />
          stated plainly.
        </>
      }
      lead="PatchTray is free and open source. These terms cover this website, the PatchTray downloads, and the Pro licenses people already bought."
      effective={EFFECTIVE}
      sections={sections}
    />
  );
}
