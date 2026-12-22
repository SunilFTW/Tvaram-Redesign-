import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./privacy.module.css";

export const metadata: Metadata = createMetadata({
  title: "Privacy",
  description:
    "How this independent Tvaram redesign concept handles — and deliberately avoids handling — visitor information. No cookies, no analytics, no stored message content.",
  path: "/privacy",
});

const sections = [
  { id: "what-this-is", label: "What this site is" },
  { id: "what-it-does-not-do", label: "What it doesn’t do" },
  { id: "contact-form", label: "The contact form" },
  { id: "rate-limiting", label: "Rate limiting" },
  { id: "external-links", label: "External links" },
  { id: "fonts-assets", label: "Fonts & assets" },
  { id: "your-choices", label: "Your choices" },
];

const notDone = [
  {
    label: "Analytics & tracking",
    value: "None. No Google Analytics, pixels, session replay, heatmaps or third-party tags.",
  },
  {
    label: "Cookies",
    value: "None set — by this site or by embedded third parties.",
  },
  {
    label: "Browser storage",
    value: "Nothing written to localStorage, sessionStorage or IndexedDB.",
  },
  {
    label: "Accounts",
    value: "No sign-up, login or user profiles.",
  },
  {
    label: "Message storage",
    value: "Contact form entries are validated in memory and returned; nothing is saved to a database.",
  },
  {
    label: "Email sending",
    value: "This site never sends email on your behalf. Your own mail app does, after you choose to send.",
  },
  {
    label: "Advertising or data sales",
    value: "None. No visitor data is shared, sold or used for marketing.",
  },
];

const shortVersion = [
  "No analytics, cookies or browser storage.",
  "No stored contact form messages.",
  "A brief in-memory rate limiter keyed by IP.",
  "Messages are composed in your own mail app.",
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title={
          <>
            Privacy, <span className={styles.titleMuted}>plainly stated.</span>
          </>
        }
        description="What this site does with your information — which is, as little as possible. No tracking, no storage of what you type, no surprises."
        actions={
          <Button href="/contact" withArrow>
            Go to contact
          </Button>
        }
        aside={
          <div className={styles.summaryCard}>
            <p className={styles.summaryEyebrow}>The short version</p>
            <ul className={styles.summaryList}>
              {shortVersion.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.summaryNote}>Last updated: December 2026</p>
          </div>
        }
      />

      <div className={`section ${styles.doc}`}>
        <div className={`container ${styles.layout}`}>
          <nav className={styles.toc} aria-label="On this page">
            <p className={styles.tocTitle}>On this page</p>
            <ol className={styles.tocList}>
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={styles.tocLink}>
                    <span className={styles.tocNum} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className={styles.body}>
            <section
              id="what-this-is"
              className={styles.section}
              aria-labelledby="privacy-what-heading"
            >
              <p className={styles.sectionLabel}>
                <span>01</span> Scope
              </p>
              <h2 id="privacy-what-heading" className={`h2 ${styles.h2}`}>
                What this site is.
              </h2>
              <p className={styles.p}>
                This is an independent redesign concept for Tvaram Private
                Limited (“Tvaram”), created by Sunil Kumar J as a product design
                and engineering demonstration. It is not Tvaram’s official
                website, is not affiliated with or endorsed by Tvaram, and does
                not operate any Tvaram product or service.
              </p>
              <p className={styles.p}>
                In this notice, “this site” means only this concept site. For
                how Tvaram handles information on its own websites and products,
                please refer to Tvaram’s own policies.
              </p>
            </section>

            <section
              id="what-it-does-not-do"
              className={styles.section}
              aria-labelledby="privacy-not-heading"
            >
              <p className={styles.sectionLabel}>
                <span>02</span> By design
              </p>
              <h2 id="privacy-not-heading" className={`h2 ${styles.h2}`}>
                What this site does not do.
              </h2>
              <p className={styles.p}>
                The site was built without analytics, marketing tags or
                persistence — a deliberate constraint.
              </p>
              <dl className={styles.notList}>
                {notDone.map((item) => (
                  <div key={item.label} className={styles.notRow}>
                    <dt className={styles.notLabel}>{item.label}</dt>
                    <dd className={styles.notValue}>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              id="contact-form"
              className={styles.section}
              aria-labelledby="privacy-form-heading"
            >
              <p className={styles.sectionLabel}>
                <span>03</span> The contact form
              </p>
              <h2 id="privacy-form-heading" className={`h2 ${styles.h2}`}>
                What happens when you use the contact form.
              </h2>
              <ol className={styles.flow}>
                <li>
                  <strong>You submit the form.</strong> Your browser sends the
                  fields you entered — name, email, optional company, topic,
                  optional product, message and an invisible anti-spam field —
                  to this site’s <code className={styles.code}>/api/contact</code>{" "}
                  route handler.
                </li>
                <li>
                  <strong>The server checks it.</strong> The handler validates
                  the fields, applies the rate limit described below and
                  composes a subject line, plain-text body and{" "}
                  <code className={styles.code}>mailto:</code> link. Your message
                  is held in memory only for the length of that request and is
                  not written to a database, file or log by this site.
                </li>
                <li>
                  <strong>You review the result.</strong> The composed message
                  is returned to your browser and shown on the page. Nothing has
                  been sent to Tvaram or anyone else at this point.
                </li>
                <li>
                  <strong>You decide what happens next.</strong> “Open in email
                  app” hands the prepared message to your own mail application;
                  “Copy message” copies it to your clipboard. Only if you then
                  press send in your own email service is anything transmitted —
                  under that provider’s terms and privacy policy.
                </li>
              </ol>
              <p className={styles.p}>
                If you would rather not use the form at all, email{" "}
                <a href={`mailto:${site.email}`} className={styles.inlineLink}>
                  {site.email}
                </a>{" "}
                directly from your own email client.
              </p>
            </section>

            <section
              id="rate-limiting"
              className={styles.section}
              aria-labelledby="privacy-rate-heading"
            >
              <p className={styles.sectionLabel}>
                <span>04</span> Abuse prevention
              </p>
              <h2 id="privacy-rate-heading" className={`h2 ${styles.h2}`}>
                Rate limiting, in plain terms.
              </h2>
              <p className={styles.p}>
                To deter automated abuse, the contact route allows up to six
                attempts per client within a rolling ten-minute window. Requests
                beyond that receive an HTTP 429 response with a{" "}
                <code className={styles.code}>Retry-After</code> hint.
              </p>
              <ul className={styles.bullets}>
                <li>
                  The limiter keeps a short-lived list of attempt timestamps in
                  the server process’s memory, keyed by a truncated IP address
                  taken from the{" "}
                  <code className={styles.code}>x-forwarded-for</code> or{" "}
                  <code className={styles.code}>x-real-ip</code> request header.
                </li>
                <li>
                  This in-memory record is not written to disk or a database, is
                  not used to identify or profile anyone, and disappears when the
                  server process restarts.
                </li>
                <li>
                  Like any website, the hosting provider processes standard
                  technical request data — such as IP address, user agent and
                  timestamps — to deliver pages and may retain platform-level
                  logs under its own policies.
                </li>
              </ul>
            </section>

            <section
              id="external-links"
              className={styles.section}
              aria-labelledby="privacy-external-heading"
            >
              <p className={styles.sectionLabel}>
                <span>05</span> Leaving this site
              </p>
              <h2 id="privacy-external-heading" className={`h2 ${styles.h2}`}>
                External links.
              </h2>
              <p className={styles.p}>
                This concept links to third-party destinations: Tvaram’s public
                site, the official InboxValid and Fincapo sites, a Google Maps
                listing for Tvaram’s address, and Google Forms for careers
                applications. Those links open in a new tab and are clearly
                marked. Once you follow them, the destination’s own privacy
                policy applies; this concept has no access to, or control over,
                what those services collect.
              </p>
            </section>

            <section
              id="fonts-assets"
              className={styles.section}
              aria-labelledby="privacy-fonts-heading"
            >
              <p className={styles.sectionLabel}>
                <span>06</span> Typography & visuals
              </p>
              <h2 id="privacy-fonts-heading" className={`h2 ${styles.h2}`}>
                Fonts and assets.
              </h2>
              <p className={styles.p}>
                Geist Sans and Geist Mono are loaded through Next.js font
                optimization and served from this site’s own domain as part of
                the build, so visiting pages does not send requests to Google’s
                font servers. Illustrations, icons and product interface
                previews are drawn in SVG and CSS; the social share image is
                generated at build time. There are no third-party scripts,
                embeds or iframes on this site.
              </p>
            </section>

            <section
              id="your-choices"
              className={styles.section}
              aria-labelledby="privacy-choices-heading"
            >
              <p className={styles.sectionLabel}>
                <span>07</span> Questions
              </p>
              <h2 id="privacy-choices-heading" className={`h2 ${styles.h2}`}>
                Your choices and how to ask.
              </h2>
              <p className={styles.p}>
                Because this site does not store personal information or create
                accounts, there is no stored profile to access, correct or
                delete. If you have a privacy question about this concept site,
                the{" "}
                <Link href="/contact" className={styles.inlineLink}>
                  contact page
                </Link>{" "}
                is the place to start. For anything concerning Tvaram’s actual
                products or services, please contact Tvaram directly through{" "}
                <a
                  href="https://tvaram.com/"
                  className={styles.inlineLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  tvaram.com
                  <span className="srOnly"> (opens in a new tab)</span>
                </a>
                .
              </p>
              <p className={styles.smallNote}>
                This notice describes the behaviour of the code in this concept
                as built. It is not legal advice.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
