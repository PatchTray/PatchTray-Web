import { useEffect } from "react";
import { DocPage, type DocSection } from "../components/layout/DocPage";
import { SupportContactForm } from "../components/SupportContactForm";
import { siteConfig } from "../config";
import { REPOSITORY_URL } from "../lib/release";

const ISSUES_URL = `${REPOSITORY_URL}/issues`;

const sections: readonly DocSection[] = [
  {
    id: "start",
    nav: "before you write",
    title: "a few sentences are enough.",
    body: (
      <>
        <p>
          Tell us what you were doing, what you expected, and what happened instead. Screenshots help for anything
          visual.
        </p>
        <div className="legal-note">
          <p>
            <strong>Never send a license key, a recovery code, a password, or card details.</strong> Support does
            not need them and will never ask for them. A message asking you for any of those did not come from
            PatchTray.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "problems",
    nav: "problems",
    title: "when PatchTray will not install, open, or make sound.",
    body: (
      <>
        <p>
          Start from the <a href="/download">download page</a> for the current build and requirements, and the{" "}
          <a href="/guides/build-your-first-vst3-chain">quick-start guide</a> for first-run setup. PatchTray needs
          Windows and a compatible duplex audio device exposed through a supported backend.
        </p>
        <p>For anything audio-related, these four details resolve most reports:</p>
        <ul>
          <li>your Windows version;</li>
          <li>the audio backend and device you are using;</li>
          <li>the PatchTray version shown in the app;</li>
          <li>exactly what PatchTray reported — the status text or error, word for word.</li>
        </ul>
      </>
    ),
  },
  {
    id: "questions",
    nav: "questions",
    title: "when you want to know how something works.",
    body: (
      <p>
        The <a href="/faq">FAQ</a> has short answers about plugins, audio devices, latency, and limits. The{" "}
        <a href="/guides">guides</a> go through whole setups step by step. If neither has your answer,{" "}
        <a href="#contact">write to us</a>.
      </p>
    ),
  },
  {
    id: "issues",
    nav: "issues on GitHub",
    title: "bugs and ideas belong in the open.",
    body: (
      <>
        <p>
          PatchTray is free and open source, and everyone can read its{" "}
          <a href={ISSUES_URL} target="_blank" rel="noreferrer">
            issue list on GitHub
          </a>
          . Search it first: someone may have reported the same thing already. If nobody has, open a new issue.
        </p>
        <p>
          Everything you write there is public. Leave out license keys, recovery codes, your purchase email
          address, and anything else that is private. GitHub asks for an account. If you do not have one,{" "}
          <a href="#contact">write to us</a> instead.
        </p>
      </>
    ),
  },
  {
    id: "purchases",
    nav: "earlier purchases",
    title: "Pro licenses, keys, and subscriptions.",
    body: (
      <>
        <p>
          This website no longer sells PatchTray Pro. If you already bought it, support looks up your license by the
          email address you used at checkout.
        </p>
        <h3>you just paid</h3>
        <p>
          Your license key comes by email, to the address you entered at checkout. It is sent once the payment is
          confirmed, and some payment methods settle a while after checkout finishes. If it has not arrived after a
          few hours, check two things:
        </p>
        <ol>
          <li>your spam, junk, and promotions folders;</li>
          <li>
            the address you actually typed at checkout — a typo there sends the license somewhere you cannot read.
          </li>
        </ol>
        <p>
          Still nothing? Write to <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a> with the
          address you meant to use, and we will find the order.
        </p>
        <p>
          If you did not mean to buy, write to us before you activate the key. A monthly charge can be refunded
          only while its key is unused, and a lifetime purchase only within 7 days of the charge. The{" "}
          <a href="/refunds">refund policy</a> has the details.
        </p>
        <h3>using your key</h3>
        <p>
          A Pro key works in PatchTray 0.5.7 and older. Enter it in the settings, and the limits lift on that device.
          Versions after 0.5.7 have no limits and need no license key.
        </p>
        <h3>lost key</h3>
        <p>
          Start recovery from within PatchTray 0.5.7 or older on the device you want to use. Recovery issues a new
          key, signs every device out, and activates the device that asked for it.
        </p>
        <p>
          This is deliberately not a web page. Recovery is bound to a real device, so there is nothing to fill in
          here and no way for someone who has your email address alone to take a license from you. Support cannot
          email you an existing key.
        </p>
        <h3>devices</h3>
        <p>
          A monthly license runs on up to 2 devices at a time; lifetime runs on up to 3. Deactivate a device inside
          PatchTray 0.5.7 or older to free its slot for another machine.
        </p>
        <p>
          If a device is gone — reinstalled, sold, or broken — and you cannot deactivate it, use key recovery to
          clear every activation at once. Write in if recovery does not resolve it.
        </p>
        <h3>cancelling, refunds, and disputes</h3>
        <p>
          A monthly subscription renews until you cancel it. To cancel, write to{" "}
          <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a> from the email address you used
          at checkout. Cancelling stops future charges and leaves Pro active through the period you already paid
          for.
        </p>
        <p>
          Refund eligibility, what a refund does to your license, and why emailing beats opening a payment dispute
          are all covered in the <a href="/refunds">refund policy</a>. The rules for renewal, devices, and offline
          use are in the <a href="/terms#purchases">terms</a>.
        </p>
        <p>
          For anything about billing, include the purchase email address. Do not include card numbers — support
          cannot use them and should not receive them.
        </p>
      </>
    ),
  },
  {
    id: "security",
    nav: "security and privacy",
    title: "security reports and privacy requests.",
    body: (
      <>
        <p>
          Report a suspected vulnerability by email rather than in public, and give enough detail to reproduce it.
          Reports are read and acknowledged; PatchTray does not currently run a paid bounty programme.
        </p>
        <p>
          For access, export, or deletion of your data, write from the address you bought with, or the one you wrote
          to support from, and say what you want. The <a href="/privacy">privacy policy</a> covers what is held and
          how long it is kept.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    nav: "write to us",
    title: "send it here.",
    body: (
      <>
        <p>
          Messages go to the support inbox and are answered by email, so use an address you can read replies at. If
          it is about an earlier purchase, use the address you paid with.
        </p>
        <SupportContactForm />
        <div className="legal-contact">
          <p>
            support · <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
          </p>
          <p>
            issues ·{" "}
            <a href={ISSUES_URL} target="_blank" rel="noreferrer">
              PatchTray on GitHub
            </a>
          </p>
          <p>
            refunds · <a href="/refunds">refund and dispute policy</a>
          </p>
          <p>
            privacy · <a href="/privacy">what is stored, and for how long</a>
          </p>
        </div>
      </>
    ),
  },
];

export function SupportPage() {
  useEffect(() => {
    // The redirect from `/checkout/success` keeps Stripe's session id in the
    // query string. Nothing here reads it, so drop it from the address bar, the
    // history entry, and the referrer of anything the visitor clicks next.
    if (window.location.search) {
      window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
  }, []);

  return (
    <DocPage
      page="support"
      label="patchtray / support"
      heading={
        <>
          something wrong?
          <br />
          start here.
        </>
      }
      lead={`Problems, questions, and issues on GitHub: the common paths are below. If you just paid for PatchTray Pro, your license key comes by email, and “earlier purchases” has the next steps. If nothing here fits, write to ${siteConfig.supportEmail}.`}
      sections={sections}
    />
  );
}
